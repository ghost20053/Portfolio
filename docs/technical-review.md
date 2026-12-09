# Technical and visual review

9 December 2026. Development branch: `Experiment`.

## Architecture and checkpoint

Static HTML/CSS/JavaScript; no framework, npm dependencies or custom deployment
workflow found. Node generates checked-in project HTML, so GitHub Pages needs no
runtime build service. Initial checkout was clean at `6e05792`, tagged locally as
`portfolio-before-overhaul-2026-12-09`. `main` has a separate commit to reconcile
before a future merge. No merge, push or live deployment was performed.

## Design preservation

The CSS and navigation JavaScript are unchanged. Existing navy backgrounds,
cyan accents, Segoe UI typography, card styles, centred headings, responsive
breakpoints, sticky navigation and reduced-motion rules are retained. Case studies
reuse the same header, facts, image, content and resource patterns.

Baseline: `artifacts/baseline`; updated: `artifacts/updated`. These local review
artifacts are ignored by Git. Both contain desktop, tablet, mobile and small-mobile
screenshots and machine-readable results. The same 28 pre-existing page/viewport
combinations retain identical computed font, accent and body-background values.
The baseline mobile page and updated QUBED desktop/Eye for an Eye mobile captures
were visually inspected. This is not an exhaustive pixel-diff or device-lab audit.

Intentional visual differences are content-driven: the broader identity, promoted
capstone card, real QUBED image, longer case studies, skill links and additional
contact methods. No palette or layout redesign was introduced.

## Validation

- Static checker passes: 10 pages and 161 local links/assets; HTML nesting, unique
  IDs, one H1, image alternative text/dimensions, cache versions and nav order.
- Headless installed Chrome: 40 page/viewport combinations at widths 1440, 768,
  390 and 320. No horizontal overflow, missing images or JavaScript exceptions.
  Mobile menu opens and Escape closes it and returns focus to the toggle.
- Baseline checker initially counted unloaded lazy images as failures; the checker
  was corrected to await image decoding. The repeated baseline passed all 28 cases.
- `git diff --check` and Node syntax checks passed.
- Release mode intentionally exits 1 because authorised media placeholders and
  draft notices remain. This is a merge/publication blocker, not a passing release.
- External itch.io pages were read successfully. Some existing toolkit/video/legacy
  links could not be verified with the web reader; see the audit report.

Not tested: real touch devices, screen-reader output, all keyboard-tab paths,
200% browser zoom, automated accessibility coverage, formal performance budgets or
any downloadable game's runtime. Existing focus and semantic structure are retained.
No claim of complete WCAG compliance or playable-build certification is made.

## Change summary

- `index.html`: broader professional identity, verified education/conference and
  programming roles, stronger project cards, technical-project links, itch.io and
  resume contact access.
- `data/projects.json`: refined six existing case studies; QUBED, Enemy AI and
  AI & Physics added. First Class Honours replaces the earlier assessment status.
- `scripts/build-projects.mjs`: per-image dimensions/captions, metadata safeguards,
  broader footer identity and a maximum of three related-project links.
- `projects/*.html`: generated content and refreshed navigation cache version;
  fixes the stale JavaScript reference that caused the initial check to fail.
- `assets/images/qubed-laboratory.jpg`: authentic project presentation image,
  copied unchanged; approximately 255 KiB. Homepage image loads lazily.
- `scripts/check-site.mjs`: current identity/outcome assertions.
- `scripts/preview-check.mjs`: dependency-free optional local visual check using
  installed Chrome, isolated profile and temporary loopback server.
- `.gitattributes`: consistent LF for source text, matching `.editorconfig`.
  `.gitignore`: excludes local screenshot artifacts.
- `README.md` and `docs/`: maintenance, evidence inventory, publication roadmap,
  contribution/media checklist, resume review and this validation report.

## Before merging

Resolve or remove each draft placeholder deliberately; review the actual resume
before publishing it. Confirm the remaining external links in a normal browser,
review final desktop/mobile screenshots and test keyboard/zoom behaviour. Reconcile
the separate `main` change without overwriting either branch's content. Run build,
static and release checks, then obtain Holden's approval before live deployment.
