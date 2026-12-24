import fs from 'node:fs';
import path from 'node:path';
import { root, page, card, asset } from './site-shared.mjs';

export function buildPages(projects) {
  projects = projects.filter(project => project.listed !== false);
  const template = name => fs.readFileSync(path.join(root, 'templates', `${name}.html`), 'utf8');
  const find = slug => projects.find(project => project.slug === slug);
  const hero = (title, description, eyebrow = 'Holden Phillips') => `      <section class="hero page-intro">
        <div class="eyebrow">${eyebrow}</div>
        <h1>${title}</h1>
        <p class="lead">${description}</p>
      </section>`;
  const resumeFile = 'assets/Holden_Phillips_Resume.pdf';
  const resumeAvailable = fs.existsSync(path.join(root, resumeFile));
  const resumeUrl = resumeAvailable ? asset(resumeFile) : null;
  const resumeAction = (prefix = '') => resumeAvailable
    ? `<a class="btn secondary" href="${prefix}${resumeUrl}" download>Download resume · PDF ↓</a>`
    : `<a class="btn secondary" href="${prefix}resume/">View professional overview →</a>`;
  const write = (file, settings) => {
    fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
    fs.writeFileSync(path.join(root, file), page(settings));
  };

  write('index.html', {
    title: 'Game Designer & Developer', active: 'home',
    description: 'Holden Phillips — Game Designer & Developer. Technical design, level design, gameplay programming and systems design.',
    content: `      <section class="hero" id="home">
        <div class="eyebrow">Technical Design · Level Design · Gameplay Programming · Systems Design</div>
        <h1>Holden <span>Phillips</span></h1>
        <p class="professional-title">Game Designer &amp; Developer</p>
        <p class="lead">I design levels and program gameplay in Unreal Engine and Unity. I build quick prototypes, watch how people play and use what I learn to refine the mechanics.</p>
        <div class="actions">
          <a class="btn" href="projects/">Explore projects →</a>
          ${resumeAction()}
          <a class="btn secondary" href="contact/">Get in touch →</a>
        </div>
        <div class="hero-summary" aria-label="Areas of practice">
          <div><span>01 / Systems</span><strong>Unreal Engine &amp; Unity</strong></div>
          <div><span>02 / Design</span><strong>Gameplay &amp; level design</strong></div>
          <div><span>03 / Iteration</span><strong>Prototyping &amp; research</strong></div>
        </div>
      </section>
      <section id="featured">
        <div class="eyebrow">Selected work</div>
        <h2>Featured projects</h2>
        <p class="section-intro">From forest landmarks and rooftop jumps to branching conversations and hands-on VR experiments.</p>
        <div class="grid">
${['eye-for-eye', 'peddle-radio', 'pigeon-city', 'qubed'].map(slug => card(find(slug))).join('\n')}
        </div>
        <div class="actions"><a class="btn secondary" href="projects/">View all ${projects.length} projects →</a></div>
      </section>
      <section>
        <div class="eyebrow">Professional highlights</div>
        <h2>Design, development &amp; research</h2>
        <div class="cols">
          <div>
            <h3>First Class Honours</h3>
            <p>I earned First Class Honours in Cinematic Arts at Griffith University in 2026. My research explored how to align physical props with virtual objects in hand-tracked VR.</p>
            <a href="research/">Explore my research and toolkit →</a>
          </div>
          <div>
            <h3>Experimental Games Conference 2026</h3>
            <p>I presented my Honours research and demonstrated QUBED. As a committee member, I helped plan the paper track, supported the creative exhibition and reached out to alumni.</p>
            <a href="about/">Read about my experience →</a>
          </div>
        </div>
      </section>
      <section>
        <div class="eyebrow">Capabilities</div>
        <h2>From design idea to playable prototype</h2>
        <p class="section-intro">I use Unreal Engine Blueprints and Unity C# to turn level blockouts into playable encounters. I test enemy behaviour, movement and interactions, then document what changed and why.</p>
        <div class="actions"><a class="btn secondary" href="about/#skills">Skills and development approach →</a></div>
      </section>
      <section id="contact">
        <div class="eyebrow">Get in touch</div>
        <h2>Contact Holden</h2>
        <p>For professional enquiries, contact me by email.</p>
        <a class="btn" href="mailto:holdenjp1@outlook.com">holdenjp1@outlook.com</a>
      </section>`
  });

  const categories = [['all', 'All projects'], ['university', 'University projects'], ['capstone', 'University capstone'],
    ['personal', 'Personal projects'], ['collaborative', 'Collaborative projects'], ['jam', 'Game jams'],
    ['technical', 'Technical demonstrations'], ['research', 'Research projects'], ['development', 'In development']];
  write('projects/index.html', {
    title: 'Projects', active: 'projects', prefix: '../', scripts: ['js/catalogue.js'],
    description: 'Explore Holden Phillips’s game projects, research prototypes and technical experiments, with individual contributions and gameplay evidence.',
    content: hero('Projects', 'Explore my work in level design, gameplay programming, systems design and VR across university, game jam and personal projects.') + `
      <section aria-labelledby="catalogue-heading">
        <h2 id="catalogue-heading">Project catalogue</h2>
        <div class="catalogue-controls" hidden>
          <label for="project-filter">Show projects</label>
          <select id="project-filter">
${categories.map(([value, label]) => `            <option value="${value}">${label}</option>`).join('\n')}
          </select>
        </div>
        <p class="small" id="project-count" role="status">${projects.length} projects</p>
        <div class="grid" id="project-catalogue">
${projects.map(project => card(project, '../', true)).join('\n')}
        </div>
      </section>`
  });

  write('about/index.html', {
    title: 'About', active: 'about', prefix: '../',
    description: 'Holden Phillips’s education, design and programming capabilities, collaborative development and professional experience.',
    content: hero('About me', 'I design levels and gameplay systems, then test how they feel in play.') + '\n' + template('about') + '\n' + template('skills') + `
      <section>
        <h2>Professional employment</h2>
        <h3>BIG W · Casual Team Member</h3>
        <p class="small">2022–present</p>
        <p>I supervise checkouts on rostered shifts and provide acting supervisor cover at short notice.
          I support colleagues, handle customer enquiries and assist with technology counter sales,
          stock processing and replenishment.</p>
        <p><a href="../resume/">View my professional overview and resume →</a></p>
      </section>`
  });

  write('research/index.html', {
    title: 'Research', active: 'research', prefix: '../',
    description: 'First Class Honours research, the Physical–Virtual Correspondence Design Toolkit and the QUBED conference demonstration.',
    content: hero('Research &amp; interaction design', 'First Class Honours, tangible VR interaction and practice-led development.') + `
      <section aria-labelledby="research-projects">
        <h2 id="research-projects">Research and demonstrations</h2>
        <div class="grid">
${['honours-research', 'qubed'].map(slug => card(find(slug), '../')).join('\n')}
        </div>
      </section>\n` + template('research')
  });

  write('resume/index.html', {
    title: 'Resume', active: 'resume', prefix: '../',
    description: 'Professional overview for Holden Phillips: Game Designer & Developer, First Class Honours graduate and conference presenter.',
    content: hero('Resume', 'Game Designer &amp; Developer · Technical Design · Level Design · Gameplay Programming · Systems Design') + `
      <section>
        <h2>Professional overview</h2>
        <p>I’m a Griffith University Games Design graduate with First Class Honours in Cinematic Arts.
          I build gameplay prototypes in Unreal Engine and Unity using Blueprints and C#, with a focus
          on level design, gameplay AI and systems design. I use rapid prototyping and playtesting
          to refine mechanics and document what changes.</p>
        <div class="actions">
${resumeAvailable ? `          ${resumeAction('../')}
          <a class="btn secondary" href="../${resumeUrl}" target="_blank" rel="noopener">View PDF in browser ↗</a>` : `          <a class="btn" href="mailto:holdenjp1@outlook.com?subject=Resume%20request">Request resume by email →</a>`}
        </div>
        <h3>Selected projects</h3>
        <ul>
          <li><a href="../projects/eye-for-eye.html">Eye for an Eye</a> · Level Designer &amp; Programmer.
            I combined procedural forest generation with hand-placed landmarks and built a sequenced tutorial.</li>
          <li><a href="../projects/peddle-radio.html">Peddle Radio</a> · Lead Programmer.
            I built the branching dialogue system in Unreal Engine for a 48-hour game jam in 2026.</li>
          <li><a href="../projects/pigeon-city.html">Pigeon City</a> · Level Designer &amp; Programmer.
            I designed the rooftop route, refined jumps through playtesting and fixed respawn issues.</li>
          <li><a href="../projects/maze-escape.html">Maze Escape</a> · Individual coursework.
            I used behaviour trees to make guards patrol the maze and pursue players on sight.</li>
          <li><a href="../projects/forest-retreat.html">Forest Retreat</a> · Level Designer &amp; Supporting Programmer.
            I adapted Day 2 as controls changed and playtested all three levels.</li>
        </ul>
        <h3>VR research &amp; conference experience</h3>
        <p>After building a VR archery prototype with a teammate, I explored hand tracking and tabletop
          calibration in my <a href="../projects/honours-research.html">Honours research</a>.
          I produced the Physical–Virtual Correspondence Design Toolkit and presented my findings
          at Experimental Games Conference 2026.</p>
        <p>I also served on the conference committee and demonstrated
          <a href="../projects/qubed.html">QUBED</a>, a separate Meta Quest 3 prototype that pairs
          physical cubes with virtual experiments in gravity, energy and magnetism.</p>
        <p><a href="../about/">Education, technical skills and employment history →</a></p>
      </section>`
  });
  write('contact/index.html', {
    title: 'Contact', active: 'contact', prefix: '../',
    description: 'Contact Holden Phillips about game design, technical design and gameplay programming opportunities.',
    content: hero('Contact', 'I’m open to relocation for game design, gameplay programming and generalist development roles.') + '\n' + template('contact')
  });
}
