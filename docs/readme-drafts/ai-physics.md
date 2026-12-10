# AI & Physics Prototype

> Review draft, 10 December 2026. Not applied to the game repository. Resolve the review items before replacing its README.

## Overview and development context

A Unity coursework prototype exploring enemy navigation, projectile behaviour, ragdoll responses and destructible environments. Individual coursework · Unity.

## Holden Phillips — role and individual contributions

Individual coursework in enemy navigation, projectile physics, player ragdoll responses, gameplay UI and destructible environments.

## Systems and implementation evidence

- NavMesh patrol with sampled destinations and timed pauses.
- Radius-based hearing approximation, turning response and projectile attacks with a cooldown.
- Player/enemy ragdoll responses, damage and lose/reset flow.
- Weapon selection, ammunition feedback and survival UI.
- Projectile physics variations and health-based destructible walls with ProBuilder debris.

The portfolio case study separates project-level systems from individual responsibility. A file in this repository does not establish sole authorship.

## Engine, language and dependencies

Unity **6000.0.38f1**, C#. Exact editor version checked against public `ProjectSettings/ProjectVersion.txt`. Key packages in the inspected checkout: AI Navigation 2.0.8, Input System 1.14.1, ProBuilder 6.0.7 and URP 17.0.4. Restore the complete `Packages/manifest.json` and lock file; do not upgrade dependencies merely to open the project.

## Clone and open

```sh
git clone https://github.com/ghost20053/AI_-_Physics.git
cd AI_-_Physics
```

Install the recorded editor in Unity Hub, add the repository directory containing `Assets`, `Packages` and `ProjectSettings`, and let package import finish. Open `Assets/Scenes/Menu.unity` and enter Play. Resolve import/compile errors before assessing gameplay. These source-derived instructions are not a fresh-clone acceptance test.

## Git LFS

No root LFS filter rules were found in the public root inventory. This is not a whole-history LFS audit. If the selected revision contains asset files that are LFS pointer text, install Git LFS and run `git lfs install` and `git lfs pull` before opening Unity. Preserve original assets and notices.

## Build preparation

Install Windows build support for the exact Unity version. Review the build settings/profile, select Windows and output to a directory outside `Assets` and source control. Menu, Instructions and MAZE are enabled in the inspected EditorBuildSettings. Preserve that order.

These steps are proposed instructions, not a newly verified build recipe. Check startup, controls, scene changes and exit/restart in the resulting build before distribution.

## Controls

WASD moves; mouse looks; Space jumps; left mouse fires; R reloads; 1/2/3 or the mouse wheel selects ammunition. These bindings were inspected in Player.cs.

## Screenshots, video and availability

- [Portfolio case study and media](https://ghost20053.github.io/Portfolio/projects/ai-physics.html)
- No approved public playable download is linked for this experiment.

## Known limitations

Hearing is approximated by distance, not acoustic propagation. The separate build review flagged enemy navigation for investigation. The public checkout is not proven identical to the rebuilt capture revision.

## Team and third-party credits

Individual coursework by Holden Phillips, with tutorial-supported projectile work, Unity packages and third-party assets. Retain notices and confirm exact tutorial and asset credits before redistribution.

## Review before applying

- Confirm the chosen revision, input bindings and final scene list.
- Record a fresh-clone import/build result rather than reusing historical gameplay claims.
- Complete named team, tutorial and asset credits without guessing.
