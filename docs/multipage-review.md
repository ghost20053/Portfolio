# Dedicated-page refinement

Experiment refinement, 10 December 2026. Baseline: `ad4ac8c`. Holden subsequently approved the resume PDF with mobile number and a push to Experiment. No main merge or publishing-source change is authorised in this pass.

## Changes

- Shorter homepage with four featured projects, core capabilities, First Class Honours, conference experience and contact access.
- Dedicated Projects, Research, About, Resume and Contact pages, alongside all 11 existing case studies.
- Shared navigation and cards; typography, colours, backgrounds, buttons and effects retained.
- Catalogue filters for verified overlapping contexts, with shareable filter URLs, back/forward behaviour and a complete no-JavaScript fallback.
- Existing case-study URLs retained. Old homepage bookmarks forward to the relevant page where practical.
- Employment history taken from the supplied current resume; willingness to relocate explicitly reconfirmed.
- General itch.io account link removed at Holden’s request. Published project links remain.

## References and evidence

The preceding comparison is in `industry-presentation-review.md`: Nic’s concise project facts and responsibility grouping, Samuel’s system-specific explanations, and Holden’s visual foundation. No reference assets or prose were copied.

The structure reuses the verified case studies and academic/build chat findings. Team work, tutorial-supported implementation, AI assistance, individual assignments and researcher-led demonstration remain distinguished. No unconfirmed publication or accepted-paper claim was added. Real research media is retained; no conference photograph is fabricated.

## Resume

The actual Portfolio hyperlink in the supplied current Word resume already targets `https://ghost20053.github.io/Portfolio/`. Word export produced two pages, both visually inspected, with portfolio/GitHub links retained.

Holden approved retaining the mobile number. The reviewed two-page PDF is included at `assets/Holden_Phillips_Resume.pdf`, with download actions on Home and Resume and a browser-view action on Resume.

## Missing media and documentation

These items do not block website review:

- Peddle Radio: dialogue graph and short implementation demonstration.
- Eye for an Eye: attributable PCG/tutorial captures from the final Unreal stage.
- Forest Retreat: additional iteration examples if separately approved.
- Office Game: current gameplay after scene/display issues are resolved.
- Enemy AI: gameplay remains deferred because the controller was unreliable.
- Conference: approved booth/presentation photograph, if available.
- Game READMEs: review existing proposals for source/runtime details and attribution before applying them to external repositories.

No unapproved builds, raw journals, assessment feedback or private source URLs were added.

## Review and checks

Before: `artifacts/multipage-before/`. After: `artifacts/multipage-after/`. Local preview: `http://127.0.0.1:4173/Portfolio/` while `node scripts/serve.mjs` runs.

- Static checks: 17 pages, 470 local links/assets, structure and consistent navigation, including the approved PDF.
- Four viewport checks: 1440, 768, 390 and 320 pixels; no image failures, page overflow or JavaScript exceptions.
- Directory routes/refresh, filter deep links/back/forward, old bookmarks and no-JavaScript catalogue passed.
- All 19 public resource URLs responded successfully. This verifies reachability, not complete playback or gameplay.
- Both resume pages inspected and hyperlinks checked; public PDF integration approved, including the mobile number.

Deployment and maintenance instructions are in the root README. Select main as the Pages source after approval; merging branches alone does not do that.
