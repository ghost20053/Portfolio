# Portfolio audit and publication roadmap

Reviewed 9 December 2026. No game repository was changed, built or published.
The portfolio checkout was clean at `6e05792`; a recovery tag now preserves it.

## Scope

Inspected the portfolio, 16 repositories returned by the connected account search,
public default-branch trees, recent five commits and up to five releases. Selected
source files, local project descriptors and recent local history were also read.
`repository-evidence.json` records remote metadata. This is not an exhaustive
all-branch history, runtime test or asset-licence audit. Repository ownership and
the presence of scripts do not establish sole authorship or working gameplay.

## Inventory and decisions

| Project / repository | Evidence | Decision / uncertainty |
| --- | --- | --- |
| Eye for an Eye / EyeForEye / Darkpine | User confirms third-year group capstone; published Unreal Windows demo credits level design and programming. EyeForEye has three default-branch files; Darkpine contains earlier Unity content. | One case study. No inferred engine continuity; specific authored levels and systems still needed. |
| GameStudioTeam1 | Three default-branch files | Possible capstone relationship remains unverified; no duplicate entry. |
| Pigeon City | User confirms second-year group project and roles; released itch.io page | Reuse existing publication; do not attribute other publisher games. |
| Group_8_Games_Level_Design_Assignment_03 | Unity 2023.2.19f1; README says Assignment 3 platformer | Pigeon City relationship not established by README; no confirmed source link. |
| Peddle Radio / Team-Mistfits | UE 5.4 nested local project, RFDS jam README, seven published credits. User confirms Lead Programmer/dialogue-tree system. Holden commits include UI/dialogue/main-level edits. | Expanded case study. Published title and no-generative-AI declaration preserved. Exact jam dates not inferred from June commits/November publication. |
| QUBED / ExperimentalConference2026 | User confirms EGC booth. Current association 5.8; packaging record says 5.8.4. Local inspection records calibration, gravity, energy/orbit, endings and reset. | Dedicated case study with authentic laboratory image. No public build or measured performance claimed. |
| ExperimentalConference2026 5.8 | Separate local copy with custom engine association and shared history | Another development copy, not another portfolio project. |
| Honours / VR_HandTracking | Current source UE 5.7, established archive/release. User confirms First Class Honours. | Preserve useful evidence; update assessment outcome. Current engine may differ from original packaged artefact. |
| PV-Correspondence-Toolkit | Existing static archive and one prototype release with ZIP/checksum | Link to resource; no duplicate release or copied archive. |
| Office Game / BlindOfficeJobREPO | Unity 2022.3.62f3. User roles and Holden commits for switching, email UI/minigame, camera, health and completion | Add supported contributions; credits, runtime demo and assisted/authored breakdown still needed. |
| Maze Escape | User confirms individual assignment; existing behaviour-tree/stamina description | Exact repository/build unidentified; do not map to 24HourGameJam. |
| AI_Enemy_Testing_Unity | Unity 6000.0.25f1. EnemyAi.cs: NavMesh, raycast, patrol/chase, catch routine | Technical draft; original vs tutorial attribution still needed. |
| AI_-_Physics | Unity 6000.0.38f1. Prospector_AI.cs: patrol, range reactions, projectile attack and ragdoll handoff | Technical draft; reaction range is not acoustic simulation. Context/authorship still to document. |
| AI_-_Physics_Programming | Unity 6000.0.45f1, enemy movement/state scripts | Inventory only until relationship to the other prototype is established. |
| AdvancedProgrammingV2 | UE 5.4 Dungeon_Run project, C++ coin/testing files | Coursework candidate; no advanced-proficiency or build-readiness claim. |
| GameJam2025-TheZombies2.0 | Unity 6000.0.38f1, enemy/wave/player scripts | Final title, role and tested gameplay needed. |
| 24HourGameJam | UE 5.4, maps and AI assets | Separate jam candidate, not Maze Escape. |
| 24GameJameUnity | Unity 2022.3.19f1, hammer/rune/pickup/timer scripts | Final title and team responsibilities needed. |
| PCG_Experimental_prac | Three default-branch files | Insufficient evidence for implemented procedural-generation claims. |
| Project-Butterfly-Unity | Unity 6000.6.4f1; NPC/combat history | Preserve brief authorised experiment entry. |
| Ad-LivingStories | UE 5.7; Holden history refers to swimming, physics-volume and island work | Additional candidate; identity and original contribution require review. |
| Rage | UE 5.8; recent initial/character commits and shooter-variant source | Early candidate; distinguish starter code first. |
| ringlight | UE 5.4; recent commits by another contributor | Role unverified; no individual feature claims. |
| VR_Archery | No working project files found; Git reports broken current branch | Cannot audit implementation; no repair attempted. |
| 2D_RPG | Assets/Library directories; no useful source found in targeted scan | Incomplete evidence, no public entry added. |
| MetaProject / Unreal-InteractionSDK-Sample | UE 5.6 sample modules, upstream sample-bot history | Sample-based; not original achievements without documented changes. |
| Unreal-MRUtilityKitSample | Public Meta sample content | Exclude as an original system. |
| Dark Matter | Prior exclusion | Remains excluded. |
| Serious Game, city/dungeon generation, Quest Locator, VR hack-and-slash, BattleBots, multiplayer | No verified mapping in this pass | Leads to investigate, not implemented features or duplicate entries. |

## Publication readiness

No newly audited prototype is labelled “packaging only” without a clean build and
test of its release revision. No GitHub release does not mean no build exists.
Effort is preparation scope, not an unsupported hours estimate.

| Priority | Project | Category | Preparation / testing |
| --- | --- | --- | --- |
| 1 | Eye for an Eye, Pigeon City, Peddle Radio | Already published | Reuse URLs; capture contributions; manually test downloads on intended platforms. Small editorial scope. |
| 1 | Honours / toolkit | Already showcased elsewhere; published build | Preserve archive, requirements and release; no repackaging needed for portfolio. |
| 2 | QUBED | Technical demo; final packaging status unresolved | Recorded UE 5.8.4, Win64 + Quest 3 over Link. Local packaging notes document compiler mismatch and deprecated cooking-setting corrections, not verified final package. Confirm Meta plugins, map, QR/hand tracking, calibration, reset, comfort and frame timing on release hardware. Medium-to-large verification scope. |
| 3 | Office Game | Prototype; fixes/packaging scope unresolved | Unity 2022.3.62f3. Confirm target, scenes and dependencies; test dialogue, minigames, switching, combat, completion/restart. Medium scope until clean build shown. |
| 3 | Maze Escape | Unassessed | Locate source/build/version, then test detection, stamina and outcomes. Effort unknown. |
| 4 | Enemy AI / AI & Physics / AI & Physics Programming | Technical demonstration candidates | Use exact versions above; test scene references, NavMesh, collisions, inputs and reset; verify attribution. Medium scope. |
| 4 | Dungeon Run | Coursework demonstration candidate | UE 5.4 plus C++ toolchain; validate loop and dependencies. Blockers unknown. |
| 4 | 2025 and 24-hour jams | Readiness unresolved | Confirm team approval, credits, actual target/scenes and complete playthrough. No releases returned; packaged files elsewhere not exhaustively searched. |
| 5 | Butterfly, Ad-LivingStories, Rage | Early experiments / further development | Identify a bounded tested demo before estimating release effort. |
| Hold | PCG, VR Archery, 2D_RPG, unmapped titles | Insufficient evidence | Find correct source/revision before classification. |
| Exclude | Unmodified samples / excluded projects | Unsuitable as original distributions | Retain upstream attribution; do not publish as personal systems. |

For new releases, inspect asset licences, third-party code notices, private content
and team ownership. No complete licensing clearance or game uploads were performed.

## External evidence

- [Eye for an Eye](https://library-fae.itch.io/eye-for-an-eye): title, engine, demo,
  roles and no-generative-AI declaration.
- [Peddle Radio](https://ghostrider20053.itch.io/pedel-radio): spelling, jam context,
  credits, prototype disclaimer, Windows download and AI declaration.
- [Pigeon City](https://krystallos-aurora.itch.io/pigeon-city): release and premise.
- Toolkit release verified through GitHub. Web-reader requests to toolkit pages,
  YouTube and legacy Google Sites could not complete. Existing links retained;
  inability to access them with that tool does not prove they are broken.
