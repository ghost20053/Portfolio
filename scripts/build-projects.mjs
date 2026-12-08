import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const projects = JSON.parse(fs.readFileSync(path.join(root, 'data/projects.json'), 'utf8'));
assert.equal(new Set(projects.map((project) => project.slug)).size, projects.length, 'Project slugs must be unique');
for (const project of projects) {
  assert(/^[a-z0-9-]+$/.test(project.slug), 'Use lowercase, hyphenated project slugs');
  for (const link of project.resources) {
    assert(new URL(link.url).protocol === 'https:', `${project.slug}: resource links must use HTTPS`);
  }
  if (project.image) {
    assert(project.imageAlt && project.imageCaption && project.imageWidth > 0 && project.imageHeight > 0,
      `${project.slug}: image needs alternative text, caption and dimensions`);
  }
  for (const section of project.sections) {
    for (const media of section.media || []) {
      assert(media.image && media.alt && media.caption && media.width > 0 && media.height > 0,
        `${project.slug}: section images need dimensions, alternative text and captions`);
    }
  }
}
let homepage = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
for (const asset of ['css/style.css', 'js/navigation.js']) {
  const version = createHash('sha256').update(fs.readFileSync(path.join(root, asset)))
    .digest('hex').slice(0, 10);
  const oldReference = new RegExp(asset.replaceAll('.', '\\.') + '(?:\\?v=[^"\\s]+)?');
  homepage = homepage.replace(oldReference, `${asset}?v=${version}`);
}
fs.writeFileSync(path.join(root, 'index.html'), homepage);
const escape = (text) => String(text).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[character]);
const header = homepage.match(/    <header[\s\S]*?<\/header>/)[0]
  .replace(/href="#([^"]+)"/g, 'href="../index.html#$1"');
const stylesheet = homepage.match(/href="(css\/style.css[^"]*)"/)[1];
const navigation = homepage.match(/src="(js\/navigation.js[^"]*)"/)[1];

fs.mkdirSync(path.join(root, 'projects'), { recursive: true });
for (const project of projects) {
  const facts = Object.entries(project.facts).map(([label, value]) => `          <div>
            <dt>${escape(label)}</dt>
            <dd>${escape(value)}</dd>
          </div>`).join('\n');
  const sections = project.sections.map((section) => `      <section class="case-section">
        <h2>${escape(section.title)}</h2>
${section.paragraphs.map((text) => `        <p>${escape(text)}</p>`).join('\n')}
${(section.media || []).map((media) => `        <figure class="case-image">
          <a href="../assets/images/${escape(media.image)}" target="_blank" rel="noopener">
            <img src="../assets/images/${escape(media.image)}" width="${media.width}" height="${media.height}"
              loading="lazy" alt="${escape(media.alt)}">
          </a>
          <figcaption>${escape(media.caption)}</figcaption>
        </figure>`).join('\n')}
${section.points ? `        <ul>\n${section.points.map((text) => `          <li>${escape(text)}</li>`).join('\n')}\n        </ul>\n` : ''}      </section>`).join('\n\n');
  const resources = project.resources.length ? `      <section class="case-section">
        <h2>Explore the project</h2>
        <ul class="resource-links">
${project.resources.map((link) => `          <li><a href="${escape(link.url)}" target="_blank" rel="noopener noreferrer">${escape(link.label)} ↗</a></li>`).join('\n')}
        </ul>
      </section>\n` : '';
  const image = project.image ? `        <figure class="case-image">
          <a href="../assets/images/${escape(project.image)}" target="_blank" rel="noopener">
            <img src="../assets/images/${escape(project.image)}" width="${project.imageWidth}" height="${project.imageHeight}"
              alt="${escape(project.imageAlt)}">
          </a>
          <figcaption>${escape(project.imageCaption)} Select the image to view it full size.</figcaption>
        </figure>\n` : `        <div class="media-placeholder case-placeholder" role="img"
          aria-label="Development placeholder: ${escape(project.title)} gameplay image pending">
          <span>Development placeholder</span>
          <strong>${escape(project.title)} gameplay</strong>
          <small>Real project screenshot or video to be added</small>
        </div>\n`;
  const pending = project.pending?.length ? `      <aside class="draft-notice">
        <h2>Case-study details to add</h2>
        <p>Development placeholder — this section is being prepared for the portfolio.</p>
        <ul>
${project.pending.map((text) => `          <li>${escape(text)}</li>`).join('\n')}
        </ul>
      </aside>\n\n` : '';
  const related = projects.filter((entry) => entry.slug !== project.slug && entry.image).slice(0, 3).map((entry) =>
    `          <article class="card">
            <a class="project-media" href="${entry.slug}.html">
              <img src="../assets/images/${escape(entry.image)}" width="${entry.imageWidth}" height="${entry.imageHeight}"
                loading="lazy" alt="${escape(entry.imageAlt)}">
            </a>
            <span class="tag">${escape(entry.status)}</span>
            <h3>${escape(entry.title)}</h3>
            <a href="${entry.slug}.html">Explore the project →</a>
          </article>`).join('\n');
  fs.writeFileSync(path.join(root, 'projects', `${project.slug}.html`), `<!DOCTYPE html>
<html lang="en-AU">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#0b1120">
    <title>${escape(project.title)} | Holden Phillips</title>
    <meta name="description" content="${escape(project.summary)}">
    <meta property="og:type" content="website">
    <meta property="og:title" content="${escape(project.title)} | Holden Phillips">
    <meta property="og:description" content="${escape(project.summary)}">
    <link rel="stylesheet" href="../${stylesheet}">
    <script src="../${navigation}" defer></script>
  </head>
  <body>
    <a class="skip-link" href="#main-content">Skip to content</a>
${header}
    <main id="main-content" class="case-study" tabindex="-1">
      <section class="hero">
        <a class="back-link" href="../index.html#completed">← Back to portfolio</a>
        <div class="eyebrow">${escape(project.category)}</div>
        <h1>${escape(project.title)}</h1>
        <p class="lead">${escape(project.summary)}</p>
        <span class="tag">${escape(project.status)}</span>
        <dl class="project-facts">
${facts}
        </dl>
${image}      </section>

${sections}

${resources}${pending}      <section class="case-section related-projects">
        <h2>More projects</h2>
        <div class="grid">
${related}
        </div>
      </section>
      <footer class="footer">
        <span>© 2026 Holden Phillips · Game Designer &amp; Developer</span>
        <a href="mailto:holdenjp1@outlook.com">Contact Holden ↗</a>
      </footer>
    </main>
  </body>
</html>
`);
}
console.log(`Built ${projects.length} project pages.`);
