import fs from 'node:fs';
import path from 'node:path';
import { root, sitePages } from './site-shared.mjs';

const urls = new Set(sitePages().flatMap(file => [...fs.readFileSync(path.join(root, file), 'utf8')
  .matchAll(/href="(https:\/\/[^"#]+)(?:#[^"]*)?"/g)].map(match => match[1].replaceAll('&amp;', '&'))));
const results = await Promise.all([...urls].map(async url => {
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(20000), headers: { 'User-Agent': 'PortfolioLinkCheck/1.0' } });
    await response.body?.cancel();
    return { url, status: response.status, destination: response.url };
  } catch (error) {
    return { url, error: error.message };
  }
}));
fs.mkdirSync(path.join(root, 'artifacts/link-check'), { recursive: true });
fs.writeFileSync(path.join(root, 'artifacts/link-check/results.json'), JSON.stringify(results, null, 2) + '\n');
console.log(JSON.stringify({ checked: results.length, needsReview: results.filter(result => result.error || result.status >= 400) }, null, 2));
