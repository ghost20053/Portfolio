# Eye for an Eye — historical Darkpine prototype

> Review draft, 10 December 2026. Not applied to the game repository. Resolve the review items before replacing its README.

## Overview and development context

A survival horror prototype set in a forest inspired by Celtic mythology, combining stealth, exploration and resource management. Third-year capstone · Collaborative game.

## Holden Phillips — role and individual contributions

Level design and programming across the capstone’s development, including forest generation, enemy behaviour, progression, interface integration and player onboarding.

## Systems and implementation evidence

Players explore a hostile forest, gather runes and uncover memories while avoiding a pursuing threat. The project brings together environmental storytelling and survival-focused play.

The portfolio case study separates project-level systems from individual responsibility. A file in this repository does not establish sole authorship.

## Engine, language and dependencies

Unity **6000.0.25f1**, C#. Exact editor version checked against public `ProjectSettings/ProjectVersion.txt`. Key packages in the inspected checkout: AI Navigation 2.0.4, Input System 1.11.2 and URP 17.0.3. Restore the complete `Packages/manifest.json` and lock file; do not upgrade dependencies merely to open the project.

## Clone and open

```sh
git clone https://github.com/ghost20053/Darkpine.git
cd Darkpine
```

Install the recorded editor in Unity Hub, add the repository directory containing `Assets`, `Packages` and `ProjectSettings`, and let package import finish. Open `Assets/Scenes/SampleScene.unity` and enter Play. Resolve import/compile errors before assessing gameplay. These source-derived instructions are not a fresh-clone acceptance test.

## Git LFS

No root LFS filter rules were found in the public root inventory. This is not a whole-history LFS audit. If the selected revision contains asset files that are LFS pointer text, install Git LFS and run `git lfs install` and `git lfs pull` before opening Unity. Preserve original assets and notices.

## Build preparation

Install Windows build support for the exact Unity version. Review the build settings/profile, select Windows and output to a directory outside `Assets` and source control. SampleScene is enabled in the inspected EditorBuildSettings.

These steps are proposed instructions, not a newly verified build recipe. Check startup, controls, scene changes and exit/restart in the resulting build before distribution.

## Controls

Bindings for this historical Unity stage require confirmation. The later Unreal demo is a separate build.

## Screenshots, video and availability

- [Portfolio case study and media](https://ghost20053.github.io/Portfolio/projects/eye-for-eye.html)
- [Play the demo and read the team credits](https://library-fae.itch.io/eye-for-an-eye)

## Known limitations

Early Unity stage only. This is not the later Unreal PCG forest, final demo or complete final source. No current playability claim is made.

## Team and third-party credits

Collaborative capstone. Holden contributed level design and programming across development. Final stamina and moon-cycle work belonged to another programmer. Full release credits are on the team itch.io page.

## Review before applying

- Confirm the chosen revision, input bindings and final scene list.
- Record a fresh-clone import/build result rather than reusing historical gameplay claims.
- Complete named team, tutorial and asset credits without guessing.
