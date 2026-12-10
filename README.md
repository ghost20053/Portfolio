# Holden Phillips — portfolio

Static HTML, CSS and JavaScript for GitHub Pages. Holden approved publishing the dedicated-page refinement on `Experiment` on 10 December 2026. Main remains unchanged in this pass.

## Build and preview

```sh
node scripts/build-projects.mjs
node scripts/check-site.mjs --release
node scripts/serve.mjs
```

Open `http://127.0.0.1:4173/Portfolio/`. The preview binds only to localhost. Set `PORT` if 4173 is in use. Stop it with Ctrl+C. Generated HTML is committed with the sources; hosting needs no Node or backend. Do not edit generated HTML directly.

## Structure and editing

| Source | Purpose |
| --- | --- |
| `data/projects.json` | Project facts, contributions, resources, media and classifications |
| `scripts/build-pages.mjs` | Homepage, catalogue and dedicated-page composition |
| `scripts/build-projects.mjs` | Case-study generation and build entry point |
| `scripts/site-shared.mjs` | Navigation, page shell, cards and asset cache versions |
| `templates/*.html` | About, skills, research and contact content |
| `css/style.css` | Shared navy/cyan design |
| `js/navigation.js` | Mobile navigation and legacy bookmarks |
| `js/catalogue.js` | Optional filtering and browser-history support |

Routes: `/Portfolio/`, `/Portfolio/projects/`, `/Portfolio/research/`, `/Portfolio/about/`, `/Portfolio/resume/`, `/Portfolio/contact/`. Existing `/Portfolio/projects/*.html` URLs remain unchanged. Relative links also support a future custom-domain root.

Old homepage `#about`, `#completed`, `#development`, `#research` and `#skills` bookmarks forward to the corresponding page with JavaScript. `#home` and `#contact` remain on the homepage. Without JavaScript, navigation and the full catalogue remain available.

## Adding projects

1. Add a unique lowercase, hyphenated `slug` to `data/projects.json`.
2. Supply title, summary, verified role/context/status, engine (`unity` or `unrealengine`), facts and relevant sections. Omit unknown durations and team sizes.
3. Set overlapping `classifications`: `university`, `capstone`, `personal`, `collaborative`, `jam`, `technical`, `research`, `development`.
4. Add authentic cover metadata: `image`, `imageWidth`, `imageHeight`, `imageAlt`, `imageCaption`. Optional WebP previews use `previewImage`, `previewWidth`, `previewHeight`. Missing media is omitted.
5. Section `media` needs `image`, `width`, `height`, `alt`, `caption` and optional preview fields. Label editor views and historical footage.
6. Add verified HTTPS `resources`. Up to two may be `prominent`, with concise `actionLabel` text. Link existing publications for downloads/credits. Never add private repositories or unpublished builds.
7. Optional `sourceGuide` contains a title, paragraphs and attributed `code` block. Source inspection is not a fresh-clone test.
8. Regenerate and test. The catalogue updates automatically; the homepage featured list is explicit in `build-pages.mjs`.

Set `listed: false` to omit a project from the catalogue and related cards while preserving its existing case-study URL. Enemy AI Experiment is currently unlisted at Holden's request; the catalogue contains 10 projects.

## Resume and privacy

Stable download: `assets/Holden_Phillips_Resume.pdf`. Only add the approved public PDF. The generator shows download/browser-view actions when it exists; otherwise Resume offers an email request.

The supplied Word resume already links to `https://ghost20053.github.io/Portfolio/`. Branch selection happens in Pages settings, not the resume URL. Holden approved retaining the mobile number and adding the public PDF on 10 December 2026. The approved export is included at the stable path above.

Holden reconfirmed willingness to relocate on 10 December 2026. The general itch.io profile link is omitted; project links remain. Raw journals, student identifiers, assessment feedback and private archive paths stay outside the repository.

## Validation

```sh
node scripts/check-site.mjs --release
node scripts/preview-check.mjs multipage-after
node scripts/check-external-links.mjs
```

The browser check uses installed Chrome in an isolated headless profile. It tests four widths (1440, 768, 390, 320), images, overflow, source guides, menus, skip links, directory routes, refresh, filters/history, legacy bookmarks and no-JavaScript catalogue under `/Portfolio/`. External checks establish HTTP reachability, not gameplay, video playback or redistribution rights. Review artifacts are ignored.

## Review and deployment

Recovery checkpoint: `ad4ac8c471b66b208b6ed901823740c24753f2cb`. Before captures: `artifacts/multipage-before/`; after: `artifacts/multipage-after/`.

Holden approved pushing this refinement to Experiment on 10 December 2026. Pages currently publishes that branch. Main and the publishing settings remain unchanged; a future merge or publishing-source change requires approval.

After approval:

1. Confirm the public resume choice, add the PDF and rebuild/check.
2. Review the diff, commit on Experiment and fetch without overwriting others' changes.
3. Merge the approved revision into main non-destructively; keep Experiment.
4. Configure Pages to publish main/root, or use a reviewed workflow targeting main. A merge does not change the publishing source.
5. Push the approved revision, wait for success, and verify live routes, old case-study URLs and the PDF.
6. Return to Experiment for future work; do not delete it.

See [review and outstanding items](docs/multipage-review.md), [source audit](docs/source-accessibility-review.md) and [comparative review](docs/industry-presentation-review.md). External game README drafts remain proposals until their unresolved controls, dependencies and attribution are reviewed.
