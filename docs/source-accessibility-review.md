# Source accessibility and professional evidence review

Reviewed 10 December 2026 on `Experiment`. Website changes are local and reviewable; no game repository, visibility setting, release or deployment was changed. This report supersedes the unresolved project mappings in the 9 December audit where newer academic evidence is available.

## Public accessibility

Anonymous GitHub API checks returned 16 public repositories for ghost20053. The following resource choices were verified using public metadata, root inventories and README/source reads. Public availability does not establish buildability, asset rights or personal authorship.

| Project | Visitor-facing resource | Decision |
| --- | --- | --- |
| Pigeon City | [View Source Code](https://github.com/ghost20053/Group_8_Games_Level_Design_Assignment_03) and existing team itch.io | Added a direct source action on the homepage and case study. Historical coursework source includes supplied examples; not asserted to match the released binary. Academic evidence confirms the project association. |
| Eye for an Eye | Existing team demo; [early Darkpine source](https://github.com/ghost20053/Darkpine) | Added a clearly labelled historical link, not a final-source claim. Public EyeForEye contains only README, licence and gitignore, so it is not advertised as source. |
| AI & Physics | [View Source Code](https://github.com/ghost20053/AI_-_Physics) | Standardised action label and added a linked implementation excerpt. Earlier AI/physics repository remains a development stage, not a duplicate project. |
| Enemy AI | [View Source Code](https://github.com/ghost20053/AI_Enemy_Testing_Unity) | Standardised action label; retain source-only status and control-testing limitation. |
| Honours | [Unreal source](https://github.com/ghost20053/VR_HandTracking), [toolkit repository](https://github.com/ghost20053/PV-Correspondence-Toolkit), existing demonstration/download | Added distinct source links; current source and archived artefact are not assumed identical. |
| QUBED | [Published C04 documentation](https://ghost20053.github.io/PV-Correspondence-Toolkit/qubed.html) | Added a useful accessible resource without linking non-public game source. The live page returned HTTP 200. |
| Forest Retreat, Office Game, Butterfly | Case studies and authentic screenshots | Anonymous candidate-repository checks returned 404; no private URL added. Office Game's team-owned origin was checked separately from ghost20053's list. A 404 alone does not distinguish private, renamed or absent repositories. |
| Peddle Radio | Existing itch.io build/manual and playthrough | No new public source established. Retain the working publication route. |
| Maze Escape | Existing demonstration and case study | Recovered local source does not establish a public source URL. No student-identifier path published. |

## README audit and proposed changes

Remote READMEs were read through the GitHub connector on the public default branches. Project descriptors/package lists and build-scene settings were inspected read-only. Drafts are in [readme-drafts](readme-drafts/); they have not replaced any game README.

| Repository | Finding | Prepared draft |
| --- | --- | --- |
| AI_-_Physics | Title plus assignment description; lacks setup, role, controls and limitations | [AI & Physics](readme-drafts/ai-physics.md) |
| AI_Enemy_Testing_Unity | Title plus generic testing sentence; no reproducible run guide or attribution | [Enemy AI](readme-drafts/enemy-ai.md) |
| Group_8_Games_Level_Design_Assignment_03 | Assignment-only description; does not identify Pigeon City or team contributions | [Pigeon City](readme-drafts/pigeon-city.md) |
| Darkpine | Title and course context only; does not distinguish historical Unity stage from final Unreal game | [Historical Darkpine](readme-drafts/eye-for-eye.md) |
| EyeForEye | Title only; no actual game source on the public default branch | [Repository status notice](readme-drafts/eye-for-eye-repository-notice.md) |
| VR_HandTracking | Title and Honours label only; no hardware, setup or source/archive distinction | [Honours](readme-drafts/honours-research.md) |
| PV-Correspondence-Toolkit | Substantial instructions, but opens with extension change history instead of purpose and visitor routes | [Proposed opening](readme-drafts/toolkit-opening.md); retain all existing archive/resource commands and checksums |

The Unity drafts record exact editor versions: Pigeon City 2023.2.19f1, AI & Physics 6000.0.38f1, Enemy AI and Darkpine 6000.0.25f1. Honours source records Unreal 5.7 but not the patch. No patch number or compatible Meta package version was invented. No root LFS filter rules were found in the inspected public inventories; this is not an all-history/nested-attributes audit. Drafts explain how to handle actual LFS pointers rather than declaring every project LFS-ready.

### Other documentation opportunities

These repositories are not linked as public source, and were not edited:

- Butterfly: local README has useful witness/report instructions but lags later restitution, trust and combat work. Proposed update should lead with design/testing versus Codex implementation ownership, then version 6000.6.4f1, the saved prototype scene, WASD/mouse/E/F/R controls, session-only limits and separate code/runtime validation. Keep combat/autonomy acceptance pending where recorded.
- Office Game: no root README found in the inspected checkout. Prepare a team-reviewed guide around Unity 2022.3.62f3, character switching, email/printer systems, scene selection and known scene/display issues. Team permissions and final controls/build scene need confirmation before publication.
- Forest Retreat: local README is title-only. Proposed guide should state Unity 2022.3.19f1, the six-person credits and Holden's Day 2/support role. Document the saved Day 2 scene and three-level flow; do not label him primary programmer.
- QUBED: use the published C04 setup/report as the initial documentation route. The documented conference revision is UE 5.8.4 / Meta XR-ISDK 1.207.0; preserve manual restart and physical verification limits. No public game-source or build release is newly approved.
- Peddle Radio and Maze Escape: add project-specific build/controls instructions only after selecting the correct complete source revision. Current evidence supports the roles and demonstrated systems, not a guessed Blueprint graph or fresh-clone recipe.

## Technical evidence and verified contributions

| Project | Evidence now emphasised | Attribution / remaining limit |
| --- | --- | --- |
| Peddle Radio | Branching dialogue as the central jam problem, Lead Programmer role, existing playthrough | Dialogue-tree responsibility confirmed; graph-level design choices and branch-test record still need evidence. Team booklet/narrative/art are not credited to Holden. |
| Maze Escape | Patrol/pursuit, three-person playtesting, scope cuts, packaged floor/cursor fixes | Individual assignment with peer/tutor help for jumpscare integration; rare camera issue remains documented. |
| Eye for an Eye | Procedural ordinary trees versus manually placed eye trees, tutorial and asset integration | Collaborative; final stamina/moon cycle excluded from Holden's credit. Historical source is not the final Unreal implementation. |
| Pigeon City | Middle rooftop/balcony route, bounce/jump iteration, scene/respawn/menu fixes | Three-person team with supplied starter project; no sole-authorship claim for all source. |
| AI & Physics | Real `ChooseNewPatrolPoint` excerpt linked to public `Prospector_AI.cs`; navigation versus distance-based hearing | Individual coursework with tutorial-supported learning/integration; not an original pathfinding algorithm or simulated acoustics claim. |
| Honours | Two-hand calibration, untracked props, passthrough onboarding, three Action Research cycles | Independent research; sample/plugin dependencies remain credited; researcher-led evaluation only. |
| QUBED | Published calibration/measurement/physical setup documentation | Separate post-Honours experiment with AI-assisted implementation; physical verification and reliable runtime are not implied by a source audit. |
| Forest Retreat | Existing Day 2 gameplay and layout figures beside iteration/testing explanation | Day 2 designer/supporting programmer, not primary programmer. Existing prose already captures this accurately. |
| Butterfly | New case study: event provenance, witnessed versus received information, HUD evidence and validation boundaries | Holden's design direction and gameplay testing; Codex-generated implementation; Starter Assets controller. No persistent world, multiplayer or machine-learning claim. |
| Office Game | Existing early dialogue/printer media and supported contribution summary | Team project, ongoing development. Current environment capture and reliable packaged flow still needed. |

The source excerpt was compared with the connector-returned public file (blob `6b94c1978079831c1e56f13645ff198265015e9c`). It is escaped as text in the generator and horizontally scrollable within its container. Public source links may evolve; they are not represented as immutable release revisions.

## Coordination and privacy

Read the latest updates in **Recover academic project evidence** and **Recover and build game projects**, plus the sanitised contribution summaries. Both chats were idle at review; no task was restarted or game file changed. Build findings distinguish basic play, launch-only results and outstanding interaction tests. Forest Retreat has basic-play evidence; Office Game has scene/display issues; the AI/physics maze has a navigation issue to investigate. Earlier source recovery is not a new public release.

Raw academic records, reflective journals, feedback, grades, student identifiers and local archive paths were not copied into the portfolio. Exclusions remain: Meat Factory, CGI/animation classes, The Ducks and the unfinished zombie jam. Existing authorised public research resources are linked, not copied or expanded into a private-record dump.

## Professional visibility

The existing education panel now also identifies the 2026 conference presentation, QUBED demonstration and committee contribution. Peddle Radio's lead role and the team-project roles remain at project level. A new Butterfly case study explains generative-AI assistance separately from gameplay AI. No location or relocation wording was added. The existing resume-by-email and contact routes remain; no missing resume download is fabricated.

## Comparative review

Read the reference [homepage](https://samuelschatzportfolio.weebly.com/), [RingLight](https://samuelschatzportfolio.weebly.com/ringlight.html), [Artemis](https://samuelschatzportfolio.weebly.com/artemis.html) and [Portal](https://samuelschatzportfolio.weebly.com/portal.html) pages. Review covered public text, document links and embedded-media placement; it did not verify the claims by playing every embedded video.

- RingLight places individual system explanations beside relevant clips rather than relying on one general trailer.
- Artemis presents prototype stages and explains the relationship between flight behaviour and player feedback.
- Portal connects a focused mechanic with level design and onboarding.
- Apply those principles through specific problem/implementation/iteration sections and authentic evidence. Keep Holden's existing navy/cyan design and concise role summaries. Do not copy the reference's wording, game mechanics, media or branding.

The next high-value material is a readable Peddle Radio graph and a short narrated system comparison, not more unverified feature claims or another visual redesign.

## Delivery and review status

Before captures are retained under `artifacts/butterfly-layout/`; after captures and machine-readable viewport results are under `artifacts/evidence-refinement/`. These ignored local artefacts are review material, not public site assets. The generator now includes Butterfly and supports attributed code excerpts. No video player or fake gameplay was introduced. See [showreel and missing-media plan](showreel-plan.md).

README drafts contain explicit unresolved setup/credit checks. They are proposals, not proof of a clean import, successful build or release clearance. No game repository was edited, committed or pushed by this refinement pass.

### Validation results

- Generated 11 project pages plus the homepage; content/HTML/image checks passed for all 12 pages and 305 local links/assets.
- Browser checks passed on all 12 pages at 1440, 768, 390 and 320 CSS-pixel viewports: image decoding, page overflow, skip links, mobile navigation and Escape behaviour. No JavaScript exceptions were reported.
- Visually reviewed the desktop homepage, Pigeon City's before/after source actions, and the AI & Physics and Butterfly mobile pages. Code overflow stays within its scrollable panel; captions and links remain legible.
- Before/after comparison images: `artifacts/evidence-refinement/pigeon-source-before-after-desktop.jpg` and `pigeon-source-before-after-mobile.jpg`. Full before and after page captures remain in the directories noted above.
- UTF-8 text and whitespace checks passed. No game runtime/build, fresh-clone validation or complete third-party licence audit was performed in this website pass.
