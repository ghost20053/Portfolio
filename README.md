# Holden Phillips — portfolio

Static HTML, CSS and JavaScript, compatible with GitHub Pages. The current
development work is on `Experiment`; review before merging or publishing.

## Editing

- Edit the homepage in `index.html`.
- Edit project content in `data/projects.json`.
- Keep outstanding project details in [project notes](docs/project-notes.md), separate from the public pages.
- See [content and media checklist](docs/content-checklist.md) for capture priorities, resume approval and progressive build integration.
- Edit the shared project-page template in `scripts/build-projects.mjs`.
- Run `node scripts/build-projects.mjs` to regenerate `projects/*.html`.
- Run `node scripts/check-site.mjs` before reviewing or committing.
- Keep the generated HTML in Git so hosting does not require Node.

The project pages reuse the homepage header and versioned CSS/JavaScript links.
The build refreshes CSS/JavaScript cache versions automatically on every page.

## Confirmed attribution and scope

- Professional identity: Game Designer & Developer.
- Supporting areas: technical design, level design, gameplay programming and systems design.
- No public location or relocation wording, following Holden’s latest preference.
- Programming and level design recur across the user's projects. This is not
  blanket attribution of every feature or asset in a repository.
- Office Game and Pigeon City are group projects. Holden's confirmed contributions
  to both are programming and level design.
- Office Game is a personal project, not coursework; retain its collaborative attribution.
- Eye for an Eye is the published title of the group project previously called Darkpine.
  The repository was recreated when the name changed; treat Darkpine as historical
  development evidence, not a separate project. Holden is credited as Level Designer and Programmer.
- Maze Escape is an individual assignment, separate from the game-jam projects.
- Project Butterfly is a brief Unity NPC-AI experiment in progress.
- First Class Honours confirmed by Holden on 9 December 2026; conferral date is not claimed.
- Peddle Radio: Lead Programmer, responsible for the Unreal dialogue-tree system.
- EGC 2026: research presentation, QUBED booth, creative exhibition and organisational help.
- QUBED: demo/prototype experiment, with active development paused for now; listed under Selected projects.
- Dark Matter stays excluded.

## Evidence and remaining editorial work

The Honours image is copied from the user's existing research toolkit demonstration
poster. It is actual project evidence, not generated artwork. Source:
`PV-Correspondence-Toolkit/assets/videos/final-demonstration-poster.jpg`.
The source image is 1260 × 540 and is used without modification.

Before expanding the next iteration:

- Review the professional reference portfolio when supplied.
- Confirm LinkedIn URL and obtain the approved CV.
- Obtain current gameplay demonstrations for Office Game and Pigeon City; Maze Escape now includes frames from its original demonstration.
- Confirm team sizes, dates and feature-level contributions for group projects.
- Obtain feature-level contribution examples for Eye for an Eye and its earlier Darkpine repository.
- Identify the correct Maze Escape assignment repository; do not link it to `24HourGameJam`.
- Add reflections and playtest outcomes only when supported by the user's evidence.
- Check rendered desktop/mobile layouts, keyboard navigation and zoom before merge.

Do not insert fabricated screenshots, unconfirmed results, placeholder downloads,
or a private repository link into public-facing pages. Existing external project
resources remain available; this iteration does not build or upload games.

## Editorial notes and project media

Outstanding case-study details are tracked in [project notes](docs/project-notes.md)
and are not rendered on the portfolio. Projects without verified images omit the
image area; outstanding captures remain on the checklist. Run
`node scripts/check-site.mjs --release` before merging; it rejects any development
placeholders introduced into public pages. Eye for an Eye is a single entry covering
the former Darkpine project.

## December review and maintenance

See [portfolio audit](docs/portfolio-review.md), [content checklist](docs/content-checklist.md)
and [technical review](docs/technical-review.md). Remote repository evidence is
recorded in `docs/repository-evidence.json`.

The current overhaul preserves `css/style.css` and `js/navigation.js`. QUBED's real
1600 × 900 laboratory capture comes from the local conference project's
`PosterScreenshots/Previews/01_Laboratory_Hero.jpg`, copied unchanged.

Add projects by copying a `data/projects.json` object with a unique lowercase,
hyphenated slug, then add a homepage card or link using the existing classes.
Add verified itch.io, GitHub or video URLs to `resources`. Omit unavailable links.
Set `prominent: true` on up to two verified resources to show buttons near the
project introduction. Use `actionLabel` for concise button text and `note` for
platform or setup context. Keep the publication page as the download destination
so credits, instructions and updated files remain available. `contributionSummary`
is a concise, verified statement of Holden's work; omit it when attribution is
unresolved. `homeSection` controls the return link (`completed`, `development`
or `skills`).
For images in `assets/images`, supply `image`, `imageAlt`, `imageCaption`,
`imageWidth` and `imageHeight` using the real dimensions. Keep missing evidence
in `docs/project-notes.md` until resolved; do not edit generated HTML directly.

Keep authentic full-size originals in `image`. For smaller rendered previews, add
`previewImage`, `previewWidth` and `previewHeight` to the project or section-media
entry. Current WebP previews use quality 0.85 and are capped at 1280 pixels wide; figure links still open
the original. Match homepage card sources and dimensions when changing a preview.
Check image clarity after compression, especially interface text and technical graphs.

For images within a case-study section, add a `media` array to that section. Each
entry needs `image` (filename under `assets/images`), `width`, `height`, `alt` and
`caption`. They render as lazy-loaded, clickable figures using existing styling.
Homepage project cards lead with their images; related-project cards reuse the
verified cover metadata. Preview frames contain the entire image without cropping.

No resume file exists here. The contact section offers an email request. After
approval, place the current PDF at `assets/holden-phillips-resume.pdf` and replace
that link. Add LinkedIn only after the profile URL is verified. Update skills in
the homepage and connect them to supporting projects.

Run `node scripts/preview-check.mjs review` for an installed-Chrome review at four
viewport sizes. Screenshots and results are saved under ignored `artifacts/review`.
Set `CHROME_PATH` if needed. No npm installation is required. The temporary local
server and isolated headless browser close at completion. The preview server
supports HTML, CSS, JavaScript, JPEG, PNG and WebP; extend its MIME map for other media types.

Recovery tags: `portfolio-before-overhaul-2026-12-09` at `6e05792` and
`portfolio-before-refinement-2026-12-10` at `27bd8e5`.
Inspect old content with `git show portfolio-before-overhaul-2026-12-09:path/to/file`.
Revert a specific change commit if needed; avoid resetting away later work.
Before deployment, review the changes against `main` and the project notes,
pass `--release`, and obtain Holden's review approval. No automatic publishing
workflow has been added.
