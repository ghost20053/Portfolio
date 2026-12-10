// Optional local visual review. Uses installed Chrome; no website dependencies.
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import os from 'node:os';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { sitePages } from './site-shared.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const label = process.argv[2] || 'review';
if (!/^[a-z-]+$/.test(label)) throw new Error('Use a simple review label');
const output = path.join(root, 'artifacts', label);
fs.mkdirSync(output, { recursive: true });
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.pdf': 'application/pdf' };
const server = http.createServer((request, response) => {
  const relative = decodeURIComponent(new URL(request.url, 'http://localhost').pathname).replace(/^\/Portfolio(?=\/)/, '').replace(/^\//, '') || 'index.html';
  let file = path.resolve(root, relative);
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
  if (!file.startsWith(root + path.sep) || !types[path.extname(file)] || !fs.existsSync(file)) {
    response.writeHead(404).end();
    return;
  }
  response.writeHead(200, { 'Content-Type': types[path.extname(file)] });
  fs.createReadStream(file).pipe(response);
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const origin = `http://127.0.0.1:${server.address().port}/Portfolio`;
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
  const pages = sitePages();
  const listedProjectCount = JSON.parse(fs.readFileSync(path.join(root, 'data/projects.json'), 'utf8'))
    .filter(project => project.listed !== false).length;
  for (const [size, width, height] of [['desktop', 1440, 1000], ['tablet', 768, 1024], ['mobile', 390, 844], ['small-mobile', 320, 740]]) {
    await call('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
    for (const page of pages) {
      await call('Page.navigate', { url: `${origin}/${page}` });
      for (let i = 0; i < 100; i++) {
        if (await evaluate(`location.pathname === '/Portfolio/${page}' && document.readyState === 'complete'`)) break;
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
      if (page.endsWith('index.html') || ['maze-escape.html', 'pigeon-city.html', 'eye-for-eye.html', 'qubed.html', 'office-game.html', 'peddle-radio.html', 'forest-retreat.html', 'ai-physics.html', 'project-butterfly.html'].some((name) => page.endsWith(name))) {
        const shot = await call('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true });
        fs.writeFileSync(path.join(output, `${page.replaceAll('/', '-').replace('.html', '')}-${size}.png`), Buffer.from(shot.data, 'base64'));
      }
      results.push({ page, size, ...state });
    }
  }
  const routes = [];
  const waitFor = async (expression) => {
    for (let i = 0; i < 100; i++) {
      if (await evaluate(expression)) return true;
      await new Promise(resolve => setTimeout(resolve, 50));
    }
    return false;
  };
  for (const route of ['projects/', 'research/', 'about/', 'resume/', 'contact/']) {
    await call('Page.navigate', { url: `${origin}/${route}` });
    const loaded = await waitFor(`location.pathname === '/Portfolio/${route}' && document.readyState === 'complete'`);
    await call('Page.reload');
    const refreshed = await waitFor(`document.readyState === 'complete' && !!document.querySelector('h1')`);
    routes.push({ route, passed: loaded && refreshed });
  }
  await call('Page.navigate', { url: `${origin}/projects/?category=development` });
  routes.push({ route: 'Development filter deep link', passed: await waitFor(`document.querySelector('#project-filter')?.value === 'development' && document.querySelectorAll('#project-catalogue .card:not([hidden])').length === 2`) });
  await evaluate(`document.querySelector('#project-filter').value = 'collaborative'; document.querySelector('#project-filter').dispatchEvent(new Event('change'));`);
  routes.push({ route: 'Collaboration filter', passed: await evaluate(`location.search === '?category=collaborative' && document.querySelectorAll('#project-catalogue .card:not([hidden])').length === 5`) });
  await evaluate('history.back()');
  routes.push({ route: 'Filter back navigation', passed: await waitFor(`document.querySelector('#project-filter').value === 'development'`) });
  await evaluate('history.forward()');
  routes.push({ route: 'Filter forward navigation', passed: await waitFor(`document.querySelector('#project-filter').value === 'collaborative'`) });
  await call('Emulation.setScriptExecutionDisabled', { value: true });
  await call('Page.navigate', { url: `${origin}/projects/` });
  routes.push({ route: 'Catalogue without JavaScript', passed: await waitFor(`location.pathname === '/Portfolio/projects/' && document.readyState === 'complete' && document.querySelectorAll('#project-catalogue .card:not([hidden])').length === ${listedProjectCount}`) });
  await call('Emulation.setScriptExecutionDisabled', { value: false });
  for (const [hash, target] of [['about', 'about/'], ['completed', 'projects/'], ['development', 'projects/?category=development'], ['research', 'research/'], ['skills', 'about/#skills']]) {
    await call('Page.navigate', { url: `${origin}/index.html#${hash}` });
    routes.push({ route: `Legacy #${hash}`, passed: await waitFor(`location.href === '${origin}/${target}' && document.readyState === 'complete'`) });
  }
  fs.writeFileSync(path.join(output, 'results.json'), JSON.stringify({ results, routes, errors }, null, 2) + '\n');
  const failures = results.filter((item) => item.scrollWidth > item.width || !item.sourceGuideFits || !item.imagesLoaded || !item.skipLinkFirst || !item.skipLinkWorks || item.menuOpens === false || item.escapeCloses === false);
  const routeFailures = routes.filter(route => !route.passed);
  console.log(JSON.stringify({ pages: pages.length, viewports: 4, failures, routeFailures, errors, output }, null, 2));
  if (failures.length || routeFailures.length || errors.length) process.exitCode = 1;
} finally {
  socket?.close();
  child.kill();
  server.close();
}
