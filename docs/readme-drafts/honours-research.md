# Physical–Virtual Correspondence research prototype

> Review draft, 10 December 2026. Preserve existing notices and the archived artefact.

## Overview and role

Independent practice-led research by Holden Phillips, researcher, interaction designer and developer. Three reflective Action Research cycles explored tabletop calibration, passthrough onboarding and pairing untracked physical props with virtual counterparts using hand tracking. The degree outcome was First Class Honours. QUBED is a separate later application.

## Engine and dependencies

The public `MetaTest.uproject` associates with Unreal Engine **5.7**; its exact patch is not recorded. This is current source metadata, not the verified engine version of the archived build. The project is presented as Blueprint implementation; no C++ module requirement has been established.

Enabled plugins: OpenXR, OpenXREyeTracker, OpenXRHandTracking, OculusXR, HPMotionController, OpenXRMsftHandInteraction and OculusInteraction. Compatible Meta plugin versions still need confirmation. A TargetPlatforms list does not prove deployment on every listed platform.

## Clone, open and run

```sh
git clone https://github.com/ghost20053/VR_HandTracking.git
cd VR_HandTracking
```

Observed default branch: `EXEGEISIS-PROJECT-FINALISING`. Install compatible Unreal/Meta dependencies and open `MetaTest.uproject`. Resolve missing plugins before VR Preview; do not silently upgrade the project. No root LFS rules were found in the public root inventory; if the chosen revision has LFS pointer assets, use `git lfs install` and `git lfs pull`.

For hardware, physical props, calibration and hand controls, follow the [prototype setup guide](https://ghost20053.github.io/PV-Correspondence-Toolkit/prototype.html). The research uses Meta Quest 3, tracked hands and untracked props in a controlled starting arrangement. Do not substitute the later QUBED QR workflow.

## Build preparation

Confirm the exact editor/plugin versions, entry map and compatible Windows toolchain before packaging. Package Windows using the chosen revision's settings, then test calibration, interactions, reset and startup with the actual headset and props. The archived download does not establish that a new source build is validated. A reproducible recipe remains to be recorded.

## Media and resources

- [Case study and contribution](https://ghost20053.github.io/Portfolio/projects/honours-research.html)
- [Published toolkit](https://ghost20053.github.io/PV-Correspondence-Toolkit/)
- [Narrated demonstration](https://youtu.be/ANQCv5A1SBs)
- [Archived Windows build and requirements](https://ghost20053.github.io/PV-Correspondence-Toolkit/prototype.html#download)

## Credits and limitations

Retain Unreal/Meta sample and dependency attribution. Research ownership does not mean personal authorship of every dependency. Evaluation was researcher-led development and demonstration, not an independent participant trial. No quantified immersion or tracking-accuracy benefit is claimed. No itch.io release is established.
