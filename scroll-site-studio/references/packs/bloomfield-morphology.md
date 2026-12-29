# Bloomfield Morphology — a procedural botanical field study
Build an independently authored responsive single-page interactive exhibit about change in natural forms. Use the broad idea of scroll-controlled particle transitions, but do not copy existing models, anatomical forms, text, code, assets, or branding. Design a quiet contemporary scientific gallery: nearly black forest-toned backdrop, luminous jade and amber pinpoints, warm pale lettering, a two-column scene and field-note panel. Three chapters: Dormancy (elongated ridged seed), Emergence (frond made of a curved stem and pairs of leaflets), and Open Bloom (five curled petals around an amber center). These are artistic, not scientific simulations. Use a deterministic set of 2,400 points per stage, independently generated from parametric surfaces and continuous interpolation. Make a lightweight Canvas 2D renderer using rotated 3D coordinates and perspective projection, depth-varying brightness and point sizes, no external 3D dependencies, models or network. Recalculate resolution using device pixel ratio capped at 2; fit the scene to the container. Add a diagrammatic grid, quiet orbit rings and specimen index, not decorative interface clutter.
Use a scroll-linked scene: as the three distinct chapter panels meet the viewport, interpolate along a continuous normalized parameter between seed, frond and bloom; make the desktop specimen card sticky within its chapter journey. Also provide an explicit range slider and three named phase buttons, so the entire change works without scrolling and works by keyboard, pointer and touch. Manual input should override scroll until the visitor scrolls again; changing the slider must update phase label, progress readout and real rendered point cloud. A small rotation button toggles slow camera motion; keyboard-accessible, pointer tilt optional, and pause by default if reduced motion requested. Avoid excessive animation and stop drawing on hidden tabs. Use a compact mobile layout with specimen controls within reach, no horizontal overflow on 320 px. Include an independently drawn three-form educational motif SVG as supporting asset; all main particles are code-generated. No external media, audio, network or login. Test each phase, slider extremes, scrolling forward and reverse, rotation toggle and mobile layout; capture the finished live bloom stage for cover.

## Live demonstration and provenance

Public rebuilt Site: https://bloomfield-morphology.neuronsarealsocool.chatgpt.site
Source design reference: https://github.com/amj1994/scrollhaus-free/tree/main/sites/morphos
Extract the runnable ZIP and serve its root over HTTP. Original template is privately preserved, not redistributed.

## Linked assets

- rebuilt public Site thumbnail: https://lapis-slate-xvar.here.now/library/bloomfield-morphology/media/rebuilt-site-preview-af6a491f3275f3.jpg
- independently rebuilt runnable Site source: https://lapis-slate-xvar.here.now/library/bloomfield-morphology/media/source-92bb7716adfa56.zip
- Original three-form botanical line diagram: https://lapis-slate-xvar.here.now/library/bloomfield-morphology/media/phase-motif-a7aff2dc1e908d.svg

Component notices: https://lapis-slate-xvar.here.now/library/bloomfield-morphology/notices.txt
