
function fitCanvas(canvas) {
  const scale = Math.min(window.devicePixelRatio || 1, 2);
  const {width, height} = canvas.getBoundingClientRect();
  canvas.width = width * scale;
  canvas.height = height * scale;
  const ctx = canvas.getContext('2d');
  ctx.scale(scale, scale);
  return {ctx, width, height};
}

function line(ctx, x1, y1, x2, y2, color, size = 1) {
  ctx.strokeStyle = color;
  ctx.lineWidth = size;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

function dot(ctx, x, y, radius, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
}

function drawScene() {
  const {ctx, width, height} = fitCanvas(document.querySelector('.scene'));
  const step = width > 900 ? 75 : 60;
  const grid = [];
  for (let row = -1; row <= Math.ceil(height / step); row += 1) {
    const points = [];
    for (let col = -1; col <= Math.ceil(width / step); col += 1) {
      const dx = Math.sin(row * 2.2 + col * 1.8) * 15;
      const dy = Math.cos(row * 1.7 + col * 2.3) * 17;
      points.push([col * step + dx + (row % 2) * step / 3, row * step + dy]);
    }
    grid.push(points);
  }

  for (const [row, points] of grid.entries()) {
    for (const [col, point] of points.entries()) {
      const [x, y] = point;
      const ratio = x / width;
      const edge = Math.max(0, (ratio - .28) / .72);
      const alpha = edge * (0.32 - 0.11 * Math.max(0, y / height));
      const rgb = '92,164,203';
      const stroke = 'rgba(' + rgb + ',' + (alpha * .69) + ')';
      if (points[col + 1]) line(ctx, x, y, ...points[col + 1], stroke);
      if (grid[row + 1]?.[col]) line(ctx, x, y, ...grid[row + 1][col], stroke);
      if ((row + col) % 2 === 0 && grid[row + 1]?.[col + 1]) line(ctx, x, y, ...grid[row + 1][col + 1], stroke);
      dot(ctx, x, y, (row * 3 + col) % 6 === 0 ? 2.7 : 1.3, 'rgba(' + rgb + ',' + Math.min(.82, alpha * 2.5) + ')');
    }
  }
}

function drawRoute() {
  const canvas = document.querySelector('.route-map');
  if (!canvas) return;
  const {ctx, width, height} = fitCanvas(canvas);
  const stations = [[.19,.45,.77],[.23,.57,.83],[.16,.41,.69],[.53]];
  const path = [1,1,1,0];
  const x = col => width * (.125 + .25 * col);
  const y = (col, row) => stations[col][row] * height;
  const connect = (col, row, next, color, weight) => {
    ctx.beginPath();
    ctx.strokeStyle = color;
    ctx.lineWidth = weight;
    ctx.moveTo(x(col), y(col, row));
    const bend = (x(col) + x(col + 1)) / 2;
    ctx.bezierCurveTo(bend, y(col, row), bend, y(col + 1, next), x(col + 1), y(col + 1, next));
    ctx.stroke();
  };
  stations.forEach((rows, col) => {
    if (col === stations.length - 1) return;
    rows.forEach((_, row) => {
      stations[col + 1].forEach((_, next) => {
        if (Math.abs(row - next) < 2) connect(col, row, next, '#335a71', 1);
      });
    });
  });
  path.slice(0, -1).forEach((row, col) => connect(col, row, path[col + 1], '#7dd3fc44', 6));
  path.slice(0, -1).forEach((row, col) => connect(col, row, path[col + 1], '#9bddff', 1.6));
  stations.forEach((rows, col) => {
    rows.forEach((_, row) => {
      const end = col === 3;
      const picked = path[col] === row;
      dot(ctx, x(col), y(col, row), picked ? 8 : 4.5, picked ? '#7dd3fc37' : '#395d74');
      if (picked) dot(ctx, x(col), y(col, row), 4, '#a4e5ff');
      if (end) {
        ctx.save();
        ctx.translate(x(col), y(col, row));
        ctx.rotate(Math.PI / 4);
        ctx.strokeStyle = '#b7ebff';
        ctx.strokeRect(-7,-7,14,14);
        ctx.restore();
      }
    });
  });
}

function drawPreview() { drawScene(); drawRoute(); }
window.addEventListener('resize', drawPreview);
drawPreview();
