import assert from 'node:assert/strict';
import { writeFile } from 'node:fs/promises';
import { setTimeout as sleep } from 'node:timers/promises';

const [endpoint, url = 'http://127.0.0.1:8765/', screenshot] = process.argv.slice(2);
if (!endpoint) throw new Error('Usage: node check-webmcp.mjs <DevTools HTTP endpoint> [board URL] [screenshot path]');

const browser = await (await fetch(endpoint + '/json/version')).json();
const targets = await (await fetch(endpoint + '/json/list')).json();
const page = targets.find(target => target.type === 'page' && (target.url === 'about:blank' || target.url === url));
assert(page, 'Open an about:blank tab in the isolated Chrome profile');

const socket = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((resolve, reject) => {
  socket.addEventListener('open', resolve, { once: true });
  socket.addEventListener('error', reject, { once: true });
});

let id = 0;
const pending = new Map();
const events = [];
socket.addEventListener('message', ({ data }) => {
  const message = JSON.parse(data);
  if (!message.id) {
    events.push(message);
    return;
  }
  pending.get(message.id)?.(message);
});

function send(method, params = {}) {
  const commandId = ++id;
  return new Promise((resolve, reject) => {
    const timeout = setTimeout(() => {
      pending.delete(commandId);
      reject(new Error('Timed out: ' + method));
    }, 5000);
    pending.set(commandId, message => {
      clearTimeout(timeout);
      pending.delete(commandId);
      if (message.error) reject(new Error(method + ': ' + message.error.message));
      else resolve(message.result);
    });
    socket.send(JSON.stringify({ id: commandId, method, params }));
  });
}

async function until(get, label) {
  for (let attempt = 0; attempt < 100; attempt++) {
    const value = await get();
    if (value) return value;
    await sleep(50);
  }
  throw new Error('Timed out: ' + label);
}

async function evaluate(expression) {
  const result = await send('Runtime.evaluate', { expression, returnByValue: true });
  assert(!result.exceptionDetails, result.exceptionDetails?.text);
  return result.result.value;
}

const calls = [];
const snapshots = {};
try {
  await send('Page.enable');
  await send('Page.navigate', { url });
  await until(() => events.find(event => event.method === 'Page.loadEventFired'), 'Page.loadEventFired');
  await send('WebMCP.enable');
  const tools = await until(() => {
    const discovered = events.filter(event => event.method === 'WebMCP.toolsAdded')
      .flatMap(event => event.params.tools);
    return new Set(discovered.map(tool => tool.name)).size === 3 && discovered;
  }, 'WebMCP.toolsAdded');
  const byName = new Map(tools.map(tool => [tool.name, tool]));
  assert.deepEqual([...byName.keys()].sort(), ['explain_waiting', 'read_board', 'stage_assignment']);

  async function invoke(name, input = {}) {
    const { frameId, toolId } = byName.get(name);
    const { invocationId } = await send('WebMCP.invokeTool', { frameId, toolId, input });
    const responded = await until(() => events.find(event => event.method === 'WebMCP.toolResponded' && event.params.invocationId === invocationId), name);
    const invoked = events.find(event => event.method === 'WebMCP.toolInvoked' && event.params.invocationId === invocationId);
    assert.deepEqual(JSON.parse(invoked.params.input), input);
    assert.equal(responded.params.status, 'Completed', responded.params.errorText);
    const output = typeof responded.params.output === 'string' ? JSON.parse(responded.params.output) : responded.params.output;
    calls.push({ name, input, invocationId, transportStatus: responded.params.status, output });
    return output;
  }

  snapshots.initial = await invoke('read_board');
  assert.equal(snapshots.initial.requests.length, 4);
  assert.equal(snapshots.initial.volunteers.length, 3);
  assert.equal((await invoke('stage_assignment', { request_id: 'R2', volunteer_id: 'chen' })).code, 'skill_mismatch');
  assert.equal((await invoke('stage_assignment', { request_id: 'R3', volunteer_id: 'chen' })).status, 'proposed');
  snapshots.afterBike = await invoke('read_board');

  const toaster = { request_id: 'R2', volunteer_id: 'ben' };
  const lamp = { request_id: 'R4', volunteer_id: 'ben' };
  assert.deepEqual(await invoke('stage_assignment', toaster), { ok: false, code: 'volunteer_busy', message: 'Волонтёр занят' });
  assert.deepEqual(await invoke('read_board'), snapshots.afterBike);

  await evaluate("document.querySelector('#availability-ben').click()");
  snapshots.benFree = await invoke('read_board');
  const freeBen = snapshots.benFree.volunteers.find(person => person.id === 'ben');
  assert.equal(freeBen.busy, false);
  assert.equal(freeBen.reservedRequest, null);

  assert.deepEqual(await invoke('stage_assignment', lamp), { ok: false, code: 'waiting_for_part', message: 'Нужна деталь' });
  assert.deepEqual(await invoke('read_board'), snapshots.benFree);
  assert.equal((await invoke('explain_waiting', { request_id: 'R4' })).message, 'Нужна деталь');
  await evaluate("document.querySelector('#manual [name=request_id]').value = 'R4'; document.querySelector('#manual [name=volunteer_id]').value = 'ben'; document.querySelector('#manual').requestSubmit()");
  assert.match(await evaluate("document.querySelector('#feedback').textContent"), /Сотрудник.*Нужна деталь/);
  assert.deepEqual(await invoke('read_board'), snapshots.benFree);

  assert.deepEqual(await invoke('stage_assignment', toaster), { ok: true, ...toaster, status: 'proposed', message: 'Назначение предложено' });
  snapshots.afterRetry = await invoke('read_board');
  assert.equal(snapshots.afterRetry.volunteers.find(person => person.id === 'ben').reservedRequest, 'R2');
  assert.deepEqual(snapshots.afterRetry.requests.find(request => request.id === 'R4'), snapshots.initial.requests.find(request => request.id === 'R4'));
  for (const request of snapshots.afterRetry.requests.filter(item => item.assignment)) {
    const volunteer = snapshots.afterRetry.volunteers.find(person => person.id === request.assignment.volunteerId);
    assert.equal(request.skill, volunteer.skill);
    assert.equal(volunteer.reservedRequest, request.id);
  }
  assert.deepEqual(snapshots.afterRetry.requests[0].assignment, snapshots.initial.requests[0].assignment);
  assert.match(await evaluate("document.querySelector('[data-request-card=R2]').innerText"), /Предложение · Бен/);
  assert.match(await evaluate("document.querySelector('[data-request-card=R4]').innerText"), /Нужна деталь/);
  assert.match(await evaluate("document.querySelector('#history').innerText"), /WebMCP · R4 → Бен · Нужна деталь/);

  if (screenshot) {
    const { data } = await send('Page.captureScreenshot', { format: 'png' });
    await writeFile(screenshot, Buffer.from(data, 'base64'));
  }

  const guided = [];
  async function press(selector, message) {
    await evaluate('document.querySelector(' + JSON.stringify(selector) + ').click()');
    const text = await until(async () => {
      const current = await evaluate("document.querySelector('#feedback').textContent");
      return current.includes(message) && current;
    }, message);
    guided.push(text);
  }

  await press('#reset', 'Доска сброшена');
  await press('#scenario [data-request=R2]', 'Волонтёр занят');
  await press('#free-ben', 'Бен свободен');
  await press('#scenario [data-request=R4]', 'Нужна деталь');
  await press('#scenario [data-request=R2]:last-child', 'Назначение предложено');
  assert.match(await evaluate("document.querySelector('[data-request-card=R2]').innerText"), /Предложение · Бен/);

  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  assert(await evaluate('document.documentElement.scrollWidth <= window.innerWidth'), 'No horizontal overflow at 390px');

  console.log(JSON.stringify({ browser: browser.Browser, url, tools: [...byName.keys()], calls, snapshots, guided }, null, 2));
} finally {
  socket.close();
}
