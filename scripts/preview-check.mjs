// Optional local visual review. Uses installed Chrome; no website dependencies.
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import os from 'node:os';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const label = process.argv[2] || 'review';
if (!/^[a-z-]+$/.test(label)) throw new Error('Use a simple review label');
const output = path.join(root, 'artifacts', label);
fs.mkdirSync(output, { recursive: true });
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml' };
const server = http.createServer((request, response) => {
  const relative = decodeURIComponent(new URL(request.url, 'http://localhost').pathname).replace(/^\//, '') || 'index.html';
  const file = path.resolve(root, relative);
  if (!file.startsWith(root + path.sep) || !types[path.extname(file)] || !fs.existsSync(file)) {
    response.writeHead(404).end();
    return;
  }
  response.writeHead(200, { 'Content-Type': types[path.extname(file)] });
  fs.createReadStream(file).pipe(response);
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const origin = `http://127.0.0.1:${server.address().port}`;
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'portfolio-review-'));
const chrome = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const child = spawn(chrome, ['--headless=new', '--disable-gpu', '--no-first-run', '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank'], { windowsHide: true, stdio: 'ignore' });
let socket;
const results = [];
try {
  const portFile = path.join(profile, 'DevToolsActivePort');
  for (let i = 0; !fs.existsSync(portFile) && i < 100; i++) await new Promise((resolve) => setTimeout(resolve, 100));
  const port = fs.readFileSync(portFile, 'utf8').split('\n')[0];
  const tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
  socket = new WebSocket(tabs[0].webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { socket.onopen = resolve; socket.onerror = reject; });
  let id = 0;
  const pending = new Map();
  const errors = [];
  socket.onmessage = ({ data }) => {
    const message = JSON.parse(data);
    if (message.method === 'Runtime.exceptionThrown') errors.push(message.params.exceptionDetails.text);
    const handler = pending.get(message.id);
    if (handler) { pending.delete(message.id); message.error ? handler.reject(message.error) : handler.resolve(message.result); }
  };
  const call = (method, params = {}) => new Promise((resolve, reject) => {
    pending.set(++id, { resolve, reject });
    socket.send(JSON.stringify({ id, method, params }));
  });
  const evaluate = async (expression) => (await call('Runtime.evaluate', { expression, returnByValue: true })).result.value;
  await call('Page.enable');
  await call('Runtime.enable');
  const pages = ['index.html', ...fs.readdirSync(path.join(root, 'projects')).filter((name) => name.endsWith('.html')).map((name) => `projects/${name}`)];
  for (const [size, width, height] of [['desktop', 1440, 1000], ['tablet', 768, 1024], ['mobile', 390, 844], ['small-mobile', 320, 740]]) {
    await call('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
    for (const page of pages) {
      await call('Page.navigate', { url: `${origin}/${page}` });
      for (let i = 0; i < 100; i++) {
        if (await evaluate(`location.pathname === '/${page}' && document.readyState === 'complete'`)) break;
        await new Promise((resolve) => setTimeout(resolve, 50));
      }
      await call('Runtime.evaluate', { expression: `Promise.all([...document.images].map(image => { image.loading = 'eager'; return image.decode().catch(() => {}); }))`, awaitPromise: true });
      const state = await evaluate(`({title: document.title, width: innerWidth, scrollWidth: document.documentElement.scrollWidth, background: getComputedStyle(document.body).backgroundImage, font: getComputedStyle(document.body).fontFamily, accent: getComputedStyle(document.documentElement).getPropertyValue('--accent'), imagesLoaded: [...document.images].every(image => image.complete && image.naturalWidth > 0)})`);
      state.sourceGuideFits = await evaluate(`(() => {
        const guide = document.querySelector('.source-guide');
        if (!guide) return true;
        guide.open = true;
        const fits = document.documentElement.scrollWidth <= innerWidth;
        guide.open = false;
        return fits;
      })()`);
      await call('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
      await call('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
      state.skipLinkFirst = await evaluate(`document.activeElement.classList.contains('skip-link')`);
      await call('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 });
      await call('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 });
      state.skipLinkWorks = await evaluate(`document.activeElement.id === 'main-content'`);
      if (width <= 1000) {
        state.menuOpens = await evaluate(`document.querySelector('.menu-toggle').click(); document.querySelector('.menu-toggle').getAttribute('aria-expanded') === 'true' && getComputedStyle(document.querySelector('.links')).display !== 'none'`);
        await call('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
        state.escapeCloses = await evaluate(`document.querySelector('.menu-toggle').getAttribute('aria-expanded') === 'false' && document.activeElement === document.querySelector('.menu-toggle')`);
      }
      if (page === 'index.html' || ['maze-escape.html', 'pigeon-city.html', 'eye-for-eye.html', 'qubed.html', 'office-game.html', 'peddle-radio.html', 'forest-retreat.html', 'ai-physics.html', 'project-butterfly.html'].some((name) => page.endsWith(name))) {
        const shot = await call('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true });
        fs.writeFileSync(path.join(output, `${page.replaceAll('/', '-').replace('.html', '')}-${size}.png`), Buffer.from(shot.data, 'base64'));
      }
      results.push({ page, size, ...state });
    }
  }
  fs.writeFileSync(path.join(output, 'results.json'), JSON.stringify({ results, errors }, null, 2) + '\n');
  const failures = results.filter((item) => item.scrollWidth > item.width || !item.sourceGuideFits || !item.imagesLoaded || !item.skipLinkFirst || !item.skipLinkWorks || item.menuOpens === false || item.escapeCloses === false);
  console.log(JSON.stringify({ pages: pages.length, viewports: 4, failures, errors, output }, null, 2));
  if (failures.length || errors.length) process.exitCode = 1;
} finally {
  socket?.close();
  child.kill();
  server.close();
}
