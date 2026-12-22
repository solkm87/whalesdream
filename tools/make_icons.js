'use strict';
// Makes the launcher icons from the app's own pixel whale (Sprites.html), in headless Chrome.
//   node tools/make_icons.js "<path to Whales Dream>/Sprites.html"
// Writes icons/icon-192.png, icon-512.png, maskable-512.png, apple-touch-icon.png (180), favicon-32.png
const fs = require('fs');
const path = require('path');
const os = require('os');
const { spawn } = require('child_process');

const SPRITES = process.argv[2];
if (!SPRITES || !fs.existsSync(SPRITES)) { console.error('Give the path to Sprites.html'); process.exit(1); }
const ROOT = path.join(__dirname, '..');
const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const PORT = 9351;

const compose = `
function bbox(cv) {
  var d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data, x0 = 99, y0 = 99, x1 = -1, y1 = -1;
  for (var y = 0; y < cv.height; y++) for (var x = 0; x < cv.width; x++) if (d[(y * cv.width + x) * 4 + 3]) {
    if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  return { x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1 };
}
// size: output px; fill: share of the width the whale may use
function icon(size, fill) {
  var w = Sprites.whale(false), b = bbox(w);
  var s = Math.max(1, Math.floor(size * fill / b.w));
  var cv = document.createElement('canvas'); cv.width = cv.height = size;
  var g = cv.getContext('2d'); g.imageSmoothingEnabled = false;
  // sky, in pixel-sized steps
  var sky = ['#EAF4F8', '#DDEDF4', '#CFE5EF', '#BFDDEA'];
  var wx = Math.round((size - b.w * s) / 2), wy = Math.round((size - b.h * s) / 2 - s);
  var sea = wy + Math.round(b.h * s * 0.72);
  sea = Math.round(sea / s) * s;
  var band = Math.ceil(sea / sky.length / s) * s;
  for (var i = 0; i < sky.length; i++) { g.fillStyle = sky[i]; g.fillRect(0, i * band, size, band + 1); }
  // sea with a stepped wave edge
  g.fillStyle = '#5E93C2'; g.fillRect(0, sea, size, size - sea);
  g.fillStyle = '#8FBFD9';
  for (var x = 0; x < size; x += s) { var up = ((x / s) % 8 < 3) ? s : 0; g.fillRect(x, sea - up, s, s); }
  g.fillStyle = '#2E4E7E'; g.fillRect(0, size - Math.max(s * 2, Math.round(size * 0.08)), size, size);
  // sparkles (same cream as the whale's stars)
  g.fillStyle = '#F3EEE6';
  [[0.18, 0.2], [0.8, 0.14], [0.86, 0.36]].forEach(function (p) {
    var cx = Math.round(size * p[0] / s) * s, cy = Math.round(sea * p[1] / 0.6 * 0.6 / s) * s;
    if (s >= 2) { g.fillRect(cx, cy - s, s, s * 3); g.fillRect(cx - s, cy, s * 3, s); } else g.fillRect(cx, cy, 1, 1);
  });
  g.drawImage(w, b.x, b.y, b.w, b.h, wx, wy, b.w * s, b.h * s);
  return cv.toDataURL('image/png');
}
window.ICONS = {
  'icon-192.png': icon(192, 0.68), 'icon-512.png': icon(512, 0.68), 'maskable-512.png': icon(512, 0.5),
  'apple-touch-icon.png': icon(180, 0.66), 'favicon-32.png': icon(32, 0.95)
};
`;

// Chrome will not start from a folder whose path has non-ASCII characters, so use an ASCII temp folder.
const base = process.env.ICON_TMP || (process.platform === 'win32' ? 'C:/Users/Public' : os.tmpdir());
const tmp = fs.mkdtempSync(path.join(base, 'wdicon-'));
const page = path.join(tmp, 'icons.html');
fs.writeFileSync(page, '<!DOCTYPE html><html><body>' + fs.readFileSync(SPRITES, 'utf8') + '<script>' + compose + '</script></body></html>');

const chrome = spawn(CHROME, ['--headless=new', '--disable-gpu', '--remote-debugging-port=' + PORT,
  '--user-data-dir=' + path.join(tmp, 'prof'), '--no-first-run', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  let ws;
  for (let i = 0; i < 60 && !ws; i++) {
    if (i === 59) throw new Error('Chrome did not start');
    try { const l = await (await fetch('http://127.0.0.1:' + PORT + '/json')).json(); const p = l.find(x => x.type === 'page'); if (p) ws = new WebSocket(p.webSocketDebuggerUrl); } catch (e) { /* starting */ }
    await sleep(200);
  }
  if (ws.readyState !== 1) await new Promise(r => ws.addEventListener('open', r));
  let id = 0; const pend = {};
  ws.addEventListener('message', ev => { const m = JSON.parse(ev.data); if (m.id && pend[m.id]) { pend[m.id](m); delete pend[m.id]; } });
  const send = (method, params) => new Promise(r => { const i = ++id; pend[i] = r; ws.send(JSON.stringify({ id: i, method, params: params || {} })); });
  await send('Page.enable');
  await send('Page.navigate', { url: 'file:///' + page.replace(/\\/g, '/') });
  await sleep(1500);
  const r = await send('Runtime.evaluate', { expression: 'JSON.stringify(window.ICONS)', returnByValue: true });
  const icons = JSON.parse(r.result.result.value);
  for (const [name, url] of Object.entries(icons)) {
    fs.writeFileSync(path.join(ROOT, 'icons', name), Buffer.from(url.split(',')[1], 'base64'));
    console.log('wrote icons/' + name);
  }
  ws.close(); chrome.kill();
  await sleep(500); fs.rmSync(tmp, { recursive: true, force: true });
  process.exit(0);
})().catch(e => { console.error(e); chrome.kill(); process.exit(1); });
