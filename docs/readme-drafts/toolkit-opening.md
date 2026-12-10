# Physical–Virtual Correspondence Design Toolkit

> Proposed README introduction and navigation. Retain the existing detailed archive, checksum, resource-generation and media instructions underneath it.

A practitioner toolkit and research appendix by Holden Phillips, derived from First Class Honours research into tangible interaction in hand-tracked VR. The original artefact and later QUBED C04 extension are distinct projects.

- [Use the toolkit](https://ghost20053.github.io/PV-Correspondence-Toolkit/)
- [Research case study](https://ghost20053.github.io/Portfolio/projects/honours-research.html)
- [Original prototype and setup](https://ghost20053.github.io/PV-Correspondence-Toolkit/prototype.html#download)
- [QUBED extension](https://ghost20053.github.io/PV-Correspondence-Toolkit/qubed.html)

## Website development

HTML, CSS and JavaScript with published practitioner resources. No game engine is required to preview the static site. [Unreal prototype source](https://github.com/ghost20053/VR_HandTracking) is separate.

```sh
git clone https://github.com/ghost20053/PV-Correspondence-Toolkit.git
cd PV-Correspondence-Toolkit
python -m http.server 8000
```

Open `http://localhost:8000`. Python 3 is a suggested local server; no exact Python patch requirement was established. Browsing the existing pages requires no build. Keyboard/pointer navigation and user-initiated video playback use ordinary browser controls.

The existing README documents reportlab, svglib and pypdf for rebuilding/checking QUBED print resources. Preserve its commands and editable JSON descriptions. Do not regenerate archived research materials during a documentation update.

Retain regular-file web videos rather than introducing Git LFS for GitHub Pages, as the existing README specifies. Preserve the archived release checksum and distinguish file integrity from tested VR behaviour.

## Role, credits and limitations

Holden: research, interaction design and practitioner resource creation. Preserve existing sample/plugin/third-party attribution. QUBED adaptable print layouts require physical/headset verification and are not exact conference-cloth reproductions. No additional itch.io publication is implied.
