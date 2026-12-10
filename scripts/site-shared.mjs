import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const escape = (text) => String(text).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[character]);
export const asset = (file, prefix = '') => `${prefix}${file}?v=${createHash('sha256')
  .update(fs.readFileSync(path.join(root, file))).digest('hex').slice(0, 10)}`;
export const engineBadge = (project, prefix = '') => `<span class="engine-badge"><img src="${prefix}assets/icons/${project.engine}.svg" width="22" height="22" alt="">${project.engine === 'unity' ? 'Unity' : 'Unreal Engine'}</span>`;
export const navigationItems = [['home', 'Home', 'index.html'], ['projects', 'Projects', 'projects/'],
  ['research', 'Research', 'research/'], ['about', 'About', 'about/'],
  ['resume', 'Resume', 'resume/'], ['contact', 'Contact', 'contact/']];

export function header(active, prefix = '') {
  return `    <header class="site-header">
      <nav aria-label="Main navigation">
        <a class="brand" href="${prefix}index.html" aria-label="Holden Phillips, home">
          <span class="brand-mark" aria-hidden="true">HP</span>
          <span class="brand-copy"><span>Holden Phillips</span><small>Game Designer &amp; Developer</small></span>
        </a>
        <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="navigation-links" hidden>
          Menu <span aria-hidden="true">+</span>
        </button>
        <div class="links" id="navigation-links">
${navigationItems.map(([id, label, href]) => `          <a href="${prefix}${href}"${id === active ? ' aria-current="page"' : ''}>${label}</a>`).join('\n')}
        </div>
      </nav>
    </header>`;
}

export function card(project, prefix = '', catalogue = false) {
  const link = `${prefix}projects/${project.slug}.html`;
  return `          <article class="card"${catalogue ? ` data-categories="${project.classifications.join(' ')}"` : ''}>
${project.image ? `            <a class="project-media" href="${link}">
              <img src="${prefix}assets/images/${escape(project.previewImage || project.image)}" width="${project.previewWidth || project.imageWidth}" height="${project.previewHeight || project.imageHeight}" loading="lazy" alt="${escape(project.imageAlt)}">
            </a>` : ''}
            <span class="tag">${escape(project.status)}</span>
            <h3><a href="${link}">${escape(project.title)}</a></h3>
            ${engineBadge(project, prefix)}
            <div class="meta">${escape(project.facts['My role'] || project.facts['My contributions'] || 'Technical experiment')}</div>
            <p class="small">${escape(project.category)}</p>
            <p>${escape(project.cardSummary || project.summary)}</p>
            <a href="${link}">Explore the project →</a>
          </article>`;
}

export function page({ title, description, active, prefix = '', content, scripts = [] }) {
  return `<!DOCTYPE html>
<html lang="en-AU">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#0b1120">
    <title>${escape(title)} | Holden Phillips</title>
    <meta name="description" content="${escape(description)}">
    <meta property="og:type" content="website">
    <meta property="og:title" content="${escape(title)} | Holden Phillips">
    <meta property="og:description" content="${escape(description)}">
    <link rel="stylesheet" href="${asset('css/style.css', prefix)}">
    <script src="${asset('js/navigation.js', prefix)}" defer></script>
${scripts.map(file => `    <script src="${asset(file, prefix)}" defer></script>`).join('\n')}
  </head>
  <body data-page="${active}">
    <a class="skip-link" href="#main-content">Skip to content</a>
${header(active, prefix)}
    <main id="main-content" tabindex="-1">
${content}
      <footer class="footer">
        <span>© 2026 Holden Phillips · Game Designer &amp; Developer</span>
        <a href="${prefix}contact/">Contact Holden →</a>
      </footer>
    </main>
  </body>
</html>
`;
}

export const sitePages = () => ['index.html', ...['projects', 'research', 'about', 'resume', 'contact']
  .filter(dir => fs.existsSync(path.join(root, dir, 'index.html'))).map(dir => `${dir}/index.html`),
...fs.readdirSync(path.join(root, 'projects')).filter(name => name.endsWith('.html') && name !== 'index.html').map(name => `projects/${name}`)];
