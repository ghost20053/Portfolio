# Pigeon City

> Review draft, 10 December 2026. Not applied to the game repository. Resolve the review items before replacing its README.

## Overview and development context

A platforming game about a pigeon finding its way home by jumping and climbing through the city while avoiding predators. Group project · Unity.

## Holden Phillips — role and individual contributions

Middle rooftop and balcony section, jump and bounce-pad refinement, menus, gameplay fixes and Unity/GitHub setup in a three-person team.

## Systems and implementation evidence

- Level design: the middle rooftop/balcony route, bounce-pad configuration and jump-distance refinement.
- Programming: spike-damage, scene-exit and respawn fixes, plus the main menu, credits and pause interface.
- Team setup: Unity project configuration and GitHub version control.

The portfolio case study separates project-level systems from individual responsibility. A file in this repository does not establish sole authorship.

## Engine, language and dependencies

Unity **2023.2.19f1**, C#. Exact editor version checked against public `ProjectSettings/ProjectVersion.txt`. Key packages in the inspected checkout: 2D SpriteShape 10.0.3, Cinemachine 2.9.5 and existing standard/cross-platform input scripts. Restore the complete `Packages/manifest.json` and lock file; do not upgrade dependencies merely to open the project.

## Clone and open

```sh
git clone https://github.com/ghost20053/Group_8_Games_Level_Design_Assignment_03.git
cd Group_8_Games_Level_Design_Assignment_03
```

Install the recorded editor in Unity Hub, add the repository directory containing `Assets`, `Packages` and `ProjectSettings`, and let package import finish. Open `Assets/Scenes/PlatformerMenu.unity` and enter Play. Resolve import/compile errors before assessing gameplay. These source-derived instructions are not a fresh-clone acceptance test.

## Git LFS

No root LFS filter rules were found in the public root inventory. This is not a whole-history LFS audit. If the selected revision contains asset files that are LFS pointer text, install Git LFS and run `git lfs install` and `git lfs pull` before opening Unity. Preserve original assets and notices.

## Build preparation

Install Windows build support for the exact Unity version. Review the build settings/profile, select Windows and output to a directory outside `Assets` and source control. The historical scene list includes coursework examples. Confirm the intended release scenes before packaging; do not assume the whole list belongs in the final game.

These steps are proposed instructions, not a newly verified build recipe. Check startup, controls, scene changes and exit/restart in the resulting build before distribution.

## Controls

The controller uses Horizontal, Jump and Fire3 mappings, plus Left Control for crouch. Confirm Input Manager bindings and the published control screen before replacing action names with a keyboard guide.

## Screenshots, video and availability

- [Portfolio case study and media](https://ghost20053.github.io/Portfolio/projects/pigeon-city.html)
- [View the game and download on itch.io](https://krystallos-aurora.itch.io/pigeon-city)

## Known limitations

Historical team coursework source; not a guaranteed reconstruction of the itch.io release. Includes supplied examples.

## Team and third-party credits

Three-person team. Holden: middle rooftop/balcony route, movement-related fixes, menus and setup. Teammates: art, animation, cutscenes and sound. Preserve supplied example attribution and use the published game credits for names.

## Review before applying

- Confirm the chosen revision, input bindings and final scene list.
- Record a fresh-clone import/build result rather than reusing historical gameplay claims.
- Complete named team, tutorial and asset credits without guessing.
