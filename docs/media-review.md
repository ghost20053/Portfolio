# Local project media review

Reviewed 9 December 2026 on `Experiment`. No source game files were modified.

## Maze Escape — original portfolio demonstration

The [original portfolio](https://sites.google.com/view/practice-resume1/home)
contains an embedded video titled `s5340515_H_Phillips_Interactive_Character_Video.mp4`.
The video itself shows the Maze Escape title screen and matching gameplay.
Source: `https://drive.google.com/file/d/19a4Yp5fV73-f10UpED7n7C5bUW_pwTrC/view`.

Visually inspected frames at 5, 10, 15, 20, 25 and 35 seconds. Added the 10-second
running/maze frame as `maze-escape-gameplay.jpg` and the 15-second encounter as
`maze-escape-guards.jpg`, both 1280 × 720. These are uncomposited JPEG frame exports;
no generated or unrelated game imagery was substituted. The homepage and case
study now show genuine media, and the case study links to the original video.
The standalone image on that original homepage is Pigeon City's title screen,
so it was not used for Maze Escape. The full video remains outside website assets.

Confirmed exactly one Eye for an Eye project heading/card on the current homepage.
Its skills link and related-project links point to the same case study. The old
duplicate draft aside was removed in the preceding visual-card update. Keeping
the detailed case study does not create a second project entry.

## More visual project presentation

Homepage project cards now lead with their existing verified images. Standard
cards use a consistent 16:9 preview area with `object-fit: contain` to avoid
cropping gameplay or title-screen content. Existing palette, typography, card
backgrounds and responsive breakpoints remain. Related-project links are now
image cards using the same project metadata. Removed the stale duplicate
EyeForEye draft aside because the capstone already has a current featured card.

Added two genuine in-page images:

- `eye-for-eye-forest.png`: additional forest scene from the existing published
  screenshot gallery, copied unchanged. Source:
  `https://img.itch.zone/aW1hZ2UvMzkwOTYwMi8yMzUzOTE0OC5wbmc=/original/M1WXl4.png`.
- `qubed-cubes.jpg`: virtual cube presentation image from local
  `ExperimentalConference2026/PosterScreenshots/Previews/05_Cube_Controls.jpg`,
  copied unchanged. It is not presented as a physical-prop photograph.

Section media is stored in `data/projects.json`; no fabricated screenshots are
used for projects still missing verified media. Static checks cover 10 pages and
234 local links/assets. Visual review artifacts: `artifacts/visual-project-cards`.
These branch changes are not automatically reflected on the published site.

## Eye for an Eye and Pigeon City — published images

At Holden's request, checked both existing team publications and replaced their
homepage and case-study image placeholders using visually inspected originals:

- `assets/images/eye-for-eye-gameplay.png`: 1920 × 1080, 2,632,613 bytes.
  Creature and lantern-lit cabin gameplay image from
  [Eye for an Eye](https://library-fae.itch.io/eye-for-an-eye).
  Source: `https://img.itch.zone/aW1hZ2UvMzkwOTYwMi8yMzUzOTE1OC5wbmc=/original/5uBRvO.png`.
- `assets/images/pigeon-city-title-screen.png`: 2758 × 1546, 1,825,007 bytes.
  Title-screen image from [Pigeon City](https://krystallos-aurora.itch.io/pigeon-city),
  labelled as a title screen rather than a platforming gameplay capture.
  Source: `https://img.itch.zone/aW1nLzE2MzU4MjY2LnBuZw==/original/wnDc28.png`.

Images are copied unchanged, with actual dimensions and descriptive alternative
text. Homepage images use lazy loading and the existing project-media styling.
These team images do not imply Holden authored every visible asset or level.
Contribution-detail notices remain; Pigeon City still needs platforming footage.
The earlier local-search findings below are historical and superseded for these
two image slots. CSS and navigation behaviour remain unchanged.

## Published Peddle Radio screenshot — final selection

After Holden pointed out the existing itch.io screenshots, replaced the initial
local debug-frame selection with `assets/images/peddle-radio-gameplay.png`.
It is the unmodified 1920 × 1080 screenshot (1,469,279 bytes) from the team's
[Peddle Radio publication](https://ghostrider20053.itch.io/pedel-radio), showing
the radio desk and incoming-caller dialogue without the debug overlay.

Source: `https://img.itch.zone/aW1hZ2UvNTMyNzQ4MC8zMjAxNzExNS5wbmc=/original/C22RyA.png`.
Both published screenshots were inspected; the other showed an ending/menu overlay.
The superseded local debug image is removed from website assets. The history below
records the initial search, not the final Peddle Radio image choice. Office Game
continues to use its verified local recording frame.

## Added media

| Portfolio asset | Local source | Selection and treatment |
| --- | --- | --- |
| `assets/images/office-game-dialogue.jpg` | `Videos/Screen Recordings/Screen Recording 2026-10-03 155714.mp4` | Frame at 5 seconds, 950 × 470. Shows coworker dialogue during Unity play mode. Caption identifies early prototype and temporary visuals. |
| `assets/images/peddle-radio-prototype.jpg` | `Videos/Captures/Team_Mistfits Preview [NetMode_ Standalone 0]  (64-bit_PC D3D SM6) 2026-06-26 01-46-22.mp4` | Frame at 5 seconds, 1920 × 1020. Shows dispatcher desk. Caption retains context that debug output is visible. |

Frames were decoded from the user's local recordings and saved as JPEG at the
source resolution, without cropping, compositing or generated replacements. Both
were visually inspected. Combined new image payload is about 253 KiB. Homepage
images load lazily; case studies use the established full-image presentation.

Office Game's homepage and case-study image placeholders are replaced. Peddle
Radio's case-study image placeholder is replaced and its homepage card gains the
same genuine capture. Remaining editorial draft notices still apply.

## Search coverage and rejected candidates

Searched media filenames in local GitHub projects, Documents game-development
folders, identified project downloads and relevant OneDrive project folders.
Expanded to Videos/Captures and Screen Recordings after finding few screenshots
inside the project repositories. Generic texture/sprite collections, generated
engine caches and unrelated personal recordings were not used as gameplay evidence.

- Peddle Radio's saved editor thumbnail is only 192 × 192; not used as a cover.
- Office Game's asset named `Screenshot 2026-01-22 192302.png` is a standalone
  character sprite, not a gameplay screenshot. Not used.
- `BlindOfficeJob Gameplay.mp4` contains early black-background/debug scenes and
  a Unity busy dialog in sampled frames. The later dialogue recording was clearer.
- A second Peddle Radio recording from 00:58:39 shows an earlier scene and a black
  ending; the later recording supplies the selected desk view.
- QUBED poster images were found and inspected. The current hero image already
  represents that set well; extra similar images were not added just to fill space.
- Honours recordings are already represented by the existing demonstration link
  and toolkit archive. The 92.6 MB local demonstration was not duplicated here.
- No confidently matched local gameplay media was found for Eye for an Eye,
  Pigeon City, Maze Escape, Enemy AI or AI & Physics in the folders checked.
  This is not a claim that no media exists elsewhere.

Full recordings were sampled visually rather than reviewed end to end with audio.
They are therefore not embedded or copied into the site. Current clean gameplay
clips remain useful follow-up material, especially for the office environment and
radio dialogue system. No remote media was downloaded.

## Location wording

Removed geographic location and relocation availability from the hero, biography,
education sidebar, contact details and description metadata at Holden's request.
No replacement availability claim was added. All generated pages use the updated
homepage header. CSS, colours, typography and navigation behaviour are unchanged.

## Checks

Static check: 10 pages, 169 local links/assets. All source images have real
dimensions and alternative text. Browser results/screenshots are under ignored
`artifacts/media-review`. Existing release blocking draft notices remain intentional.
## Preview delivery refinement — 10 December 2026

Created WebP previews from the ten existing authentic project images using browser
canvas encoding at quality 0.85, capped at 1280 pixels wide. No image content was
generated or replaced. The original files remain unchanged and are still linked
from project figures for full-size inspection.

Original image bytes across the ten files: 8,681,646. Preview bytes: 514,858
(94.1% smaller). The homepage’s seven image sources total 389,148 bytes instead of
6,330,272 bytes. These are file-size comparisons, not measured load-time or Core
Web Vitals improvements. Preview dimensions are recorded in project metadata.

The published Peddle Radio playthrough was verified through its existing itch.io
page and linked as an external video resource. No videos or game builds were
downloaded for this refinement. Reference-portfolio media was not reused.
