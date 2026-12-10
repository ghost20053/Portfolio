# Enemy AI Experiment

> Review draft, 10 December 2026. Not applied to the game repository. Resolve the review items before replacing its README.

## Overview and development context

A Unity prototype exploring enemy patrol, line-of-sight detection, pursuit and hiding interactions. Technical experiment · Unity.

## Holden Phillips — role and individual contributions

Technical experiment; personal authorship and tutorial attribution need confirmation.

## Systems and implementation evidence

The source uses NavMesh navigation for patrol and pursuit, a raycast to detect the player, timed transitions and a catch sequence. A companion hiding script supports interactions with hiding places.

The portfolio case study separates project-level systems from individual responsibility. A file in this repository does not establish sole authorship.

## Engine, language and dependencies

Unity **6000.0.25f1**, C#. Exact editor version checked against public `ProjectSettings/ProjectVersion.txt`. Key packages in the inspected checkout: AI Navigation 2.0.6, Cinemachine 2.10.1, Input System 1.11.2 and URP 17.0.3. Restore the complete `Packages/manifest.json` and lock file; do not upgrade dependencies merely to open the project.

## Clone and open

```sh
git clone https://github.com/ghost20053/AI_Enemy_Testing_Unity.git
cd AI_Enemy_Testing_Unity
```

Install the recorded editor in Unity Hub, add the repository directory containing `Assets`, `Packages` and `ProjectSettings`, and let package import finish. Open `Assets/Scenes/SampleScene.unity` and enter Play. Resolve import/compile errors before assessing gameplay. These source-derived instructions are not a fresh-clone acceptance test.

## Git LFS

No root LFS filter rules were found in the public root inventory. This is not a whole-history LFS audit. If the selected revision contains asset files that are LFS pointer text, install Git LFS and run `git lfs install` and `git lfs pull` before opening Unity. Preserve original assets and notices.

## Build preparation

Install Windows build support for the exact Unity version. Review the build settings/profile, select Windows and output to a directory outside `Assets` and source control. SampleScene is enabled in the inspected EditorBuildSettings.

These steps are proposed instructions, not a newly verified build recipe. Check startup, controls, scene changes and exit/restart in the resulting build before distribution.

## Controls

Player-controller and hiding bindings require confirmation; do not publish an assumed control table.

## Screenshots, video and availability

- [Portfolio case study and media](https://ghost20053.github.io/Portfolio/projects/enemy-ai.html)
- No approved public playable download is linked for this experiment.

## Known limitations

Player controls did not work reliably during the capture attempt and further gameplay testing was deferred. This is source for inspection, not a verified playable release.

## Team and third-party credits

Retain Unity Starter Assets and other third-party notices. Personal implementation versus tutorial attribution remains unresolved; do not claim sole authorship.

## Review before applying

- Confirm the chosen revision, input bindings and final scene list.
- Record a fresh-clone import/build result rather than reusing historical gameplay claims.
- Complete named team, tutorial and asset credits without guessing.
