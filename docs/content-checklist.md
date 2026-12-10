# Contributions, media and resume checklist

Updated 10 December 2026. Missing items are editorial tasks, not completed work.

| Project | Confirmed contribution | Evidence/media still needed |
| --- | --- | --- |
| Eye for an Eye | 2025 capstone; verified stage-specific AI, forest/level, interface and tutorial contributions | Capture an authored level walkthrough and a readable forest-generation or tutorial breakdown. Annotate personal work and team art separately. |
| Pigeon City | 2024 collaborative level-design assessment, team of three; middle rooftop/balcony section, menus and gameplay fixes | Rooftop and jumping gameplay stills added from the recovered Windows submission. A specifically attributed middle-section walkthrough, layout overview and jump/bounce-pad comparison remain optional. |
| Forest Retreat | 2024 collaborative Serious Games assessment; Day 2 level design, controls/layout iteration, testing all three levels and supporting programming | Day 2 Play-mode still and Scene-view layout excerpt added. Traversal video remains optional; retain teammate primary-programmer credit. No public build link approved. |
| Peddle Radio | Lead Programmer; Unreal dialogue-tree system; user | Published screenshot and playthrough linked. Capture a readable dialogue-tree example and the booklet alongside the resulting choices. |
| Office Game | Personal group project; programming/level design; commits support switching, camera, email and completion flow | Early dialogue and printer combat stills added from October 2026 recordings. Still need current gameplay loop, group credits, authored/assisted breakdown. |
| QUBED | Research extension and conference booth; user | Physical cubes + headset video, approved booth photo, feedback and feature-level authorship |
| Honours | First Class Honours; user | Formal conferral date only if needed; existing genuine image and demonstration retained |
| EGC 2026 | Research presentation, QUBED booth, creative-exhibition and organisational help | Talk title/date, programme link, approved event photograph; no formal committee title or publication inferred |
| Maze Escape | 2024 Interactive Characters individual assessment; maze, patrol/pursuit, menus and build fixes; assistance attributed | Original demonstration linked. Capture a readable behaviour tree beside pursuit footage; confirm any future public build through the build workflow. |
| AI & Physics | 2025 individual coursework; navigation, projectile physics, player ragdoll, UI and destructible walls | Maze/interface and projectile gameplay stills added from the rebuilt coursework prototype. A longer sequence and physics/logic diagram remain optional; the captures do not establish release readiness. |
| Enemy AI | Source implementation inspected; individual attribution still unresolved | Capture deferred at Holden’s request because the player controller appeared not to work. Original vs tutorial/third-party contribution breakdown still needed. |
| Other candidates | Not yet attributed | Establish identity, scope and original work before media/publication |

QUBED's laboratory image was copied unchanged from the local project's poster
screenshots (1600 × 900, 261,044 bytes). It is labelled a presentation capture,
not a headset photograph. Honours' existing 1260 × 540 demonstration image remains.
Published itch.io screenshots and original demonstration frames are genuine project media.

## Resume review

No resume file or valid download was present in the portfolio checkout. The contact
section offers an email request. File-level review requires a current approved CV.

Update identity, Games Design degree, First Class Honours, lead programming on
Peddle Radio, group-project roles and EGC presentation/demo/organisational work.
Confirm employment names/dates and transferable responsibilities before adding them.
Include email, portfolio, itch.io and a verified LinkedIn URL; omit home address.
Describe C++ as developing proficiency. Distinguish qualification outcome from
formal conferral and conference presentation from published proceedings.

After approval, add `assets/holden-phillips-resume.pdf` and replace the resume-request
link. No newly generated resume should be published without Holden's approval.

## Capture guide for recovered builds

- Record the project name, tested build revision, engine version and platform in the build handover. Keep private paths and academic records outside the portfolio.
- Capture 20–45 seconds of one clear interaction per clip; show the starting state, player input and resulting feedback. Record longer walkthroughs separately.
- Capture a clean 16:9 gameplay still, a level overview and one relevant implementation view. Use authentic footage; retain early-development labels where appropriate.
- Include readable subtitles or a concise text description when narration explains essential information. Avoid autoplay and large video files in the Git repository.
- Explain the design decision with an approved before/after example. Do not invent improvement percentages or reuse private assessment feedback verbatim.
- For QUBED, show physical cubes and headset response together, with the verified setup. Use conference photos only with appropriate permission from identifiable participants.

## Progressive build integration

1. Reuse existing Eye for an Eye, Pigeon City and Peddle Radio itch.io publications. Do not create duplicate releases or use guessed file-download URLs.
2. A recovered local build is not a public release. Wait for the build handover to confirm the tested version, platform, controls, requirements, known limitations and approved publication URL.
3. Add the verified URL to `resources` in `data/projects.json`. `prominent: true` makes it an introduction button (maximum two); `actionLabel` gives a short button label and `note` supplies platform/setup context.
4. For browser-playable releases, link to the approved playable page. For Windows releases, prefer the maintained publication page with instructions. For VR, link setup and hardware requirements beside the download.
5. Add approved video URLs as resources with descriptive labels. Existing videos open on their host; no third-party player is loaded automatically.
6. Rebuild, run release checks, inspect desktop/mobile screenshots and obtain review before merging or publishing. Test downloads and gameplay in the build workflow; an HTTP 200 alone does not verify playability.

Forest Retreat now has a user-approved entry. Other archival coursework is not
automatically featured, and no new public game distributions have been approved.
