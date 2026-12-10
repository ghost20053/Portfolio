import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { root } from './site-shared.mjs';

const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml',
  '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.pdf': 'application/pdf' };
const port = Number(process.env.PORT || 4173);
http.createServer((request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname)
      .replace(/^\/Portfolio(?=\/)/, '').replace(/^\//, '');
    let file = path.resolve(root, pathname || 'index.html');
    if (!file.startsWith(root + path.sep) && file !== root) {
      response.writeHead(403).end();
      return;
    }
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) {
      if (!request.url.split('?')[0].endsWith('/')) {
        response.writeHead(301, { Location: new URL(request.url, 'http://localhost').pathname + '/' }).end();
        return;
      }
      file = path.join(file, 'index.html');
    }
    if (!types[path.extname(file)] || !fs.existsSync(file)) {
      response.writeHead(404).end('Not found');
      return;
    }
    response.writeHead(200, { 'Content-Type': types[path.extname(file)], 'Cache-Control': 'no-store' });
    fs.createReadStream(file).pipe(response);
  } catch {
    response.writeHead(400).end('Invalid request');
  }
}).listen(port, '127.0.0.1', () => console.log(`Local review: http://127.0.0.1:${port}/Portfolio/`));
