const builder = document.querySelector('#builder')
const start = document.querySelector('#start-select')
const prompt = document.querySelector('#prompt')
const status = document.querySelector('#copy-status')
const criteria = new Map([...builder.querySelectorAll('[data-criterion]')].map(row => {
  const toggle = row.querySelector('input')
  return [toggle.id, { toggle, text: row.querySelector('template').content.textContent }]
}))
const starters = new Map([...builder.querySelectorAll('template[data-starter]')].map(template => [
  template.dataset.starter, template.content.textContent,
]))

const starterDrafts = new Map()
const ranges = new Map([['starter', { start: 0, end: prompt.value.length }]])
let lastValue = prompt.value
let selectedStarter = '0'
let statusTimer

function textFor(range) {
  return prompt.value.slice(range.start, range.end)
}

// Keep edited text linked to its block while edits stay within that block.
// A cross-block rewrite belongs to the user and is left in the prompt.
function trackEdit(start, end, insertedLength) {
  const delta = insertedLength - (end - start)
  for (const [id, range] of ranges) {
    if (end <= range.start) {
      range.start += delta
      range.end += delta
    } else if (start < range.end) {
      if (start >= range.start && end <= range.end && range.end + delta > range.start) {
        range.end += delta
      } else {
        ranges.delete(id)
        const criterion = criteria.get(id)
        if (criterion) criterion.toggle.checked = false
      }
    }
  }
  lastValue = prompt.value
}

function replaceText(start, end, text) {
  prompt.setRangeText(text, start, end, 'preserve')
  trackEdit(start, end, text.length)
}

prompt.addEventListener('input', () => {
  const next = prompt.value
  let start = 0
  while (start < lastValue.length && start < next.length && lastValue[start] === next[start]) {
    start++
  }
  let end = lastValue.length
  let nextEnd = next.length
  while (end > start && nextEnd > start && lastValue[end - 1] === next[nextEnd - 1]) {
    end--
    nextEnd--
  }
  trackEdit(start, end, nextEnd - start)
  const starter = ranges.get('starter')
  if (starter) {
    const paragraphEnd = next.indexOf('\n\n', starter.start)
    if (paragraphEnd >= 0) starter.end = Math.min(starter.end, paragraphEnd)
  }
})

start.addEventListener('starwind:value-change', event => {
  const previous = ranges.get('starter')
  if (previous) starterDrafts.set(selectedStarter, textFor(previous))
  selectedStarter = event.detail.value
  const text = starterDrafts.get(selectedStarter) ?? starters.get(selectedStarter)
  ranges.delete('starter')
  if (previous) {
    replaceText(previous.start, previous.end, text)
    ranges.set('starter', { start: previous.start, end: previous.start + text.length })
  } else {
    replaceText(0, 0, text + (prompt.value ? '\n\n' : ''))
    ranges.set('starter', { start: 0, end: text.length })
  }
})

for (const [id, { toggle, text }] of criteria) {
  toggle.addEventListener('change', () => {
    if (toggle.checked) {
      const current = prompt.value
      const existing = current.indexOf(text)
      if (existing >= 0) {
        ranges.set(id, { start: existing, end: existing + text.length })
        return
      }
      const separator = !current || current.endsWith('\n\n') ? '' : current.endsWith('\n') ? '\n' : '\n\n'
      const start = current.length + separator.length
      replaceText(current.length, current.length, separator + text)
      ranges.set(id, { start, end: start + text.length })
    } else {
      const range = ranges.get(id)
      if (!range) return
      ranges.delete(id)
      const before = prompt.value.slice(0, range.start)
      const after = prompt.value.slice(range.end)
      const start = before.endsWith('\n\n') ? range.start - 2 : range.start
      const end = start === 0 && after.startsWith('\n\n') ? range.end + 2 : range.end
      replaceText(start, end, '')
    }
  })
}

function announce(message) {
  clearTimeout(statusTimer)
  status.textContent = message
  statusTimer = setTimeout(() => { status.textContent = '' }, 3000)
}

for (const button of builder.querySelectorAll('[data-copy]')) {
  button.addEventListener('click', async () => {
    const id = button.dataset.copy
    const range = id === 'prompt' ? { start: 0, end: prompt.value.length } : ranges.get(id)
    const text = (range ? textFor(range) : criteria.get(id).text).trim()
    if (!text) {
      announce(builder.dataset.empty)
      return
    }

    try {
      await navigator.clipboard.writeText(text)
      announce(builder.dataset.copied)
    } catch {
      if (range) {
        prompt.focus()
        prompt.setSelectionRange(range.start, range.end)
      }
      announce(range ? builder.dataset.copyFailed : builder.dataset.blockCopyFailed)
    }
  })
}
