# Pearl Hearing Studio — an interactive product story

Build a premium fictional consumer-product concept, not a real medical-device advertisement. Make the visitor inspect the material, precision and shape of two hearing aids as a continuous visual journey. Use a 3D model made entirely in code, not a rendered video. Preserve accurate contrast and mobile usability. Use the target's platform-neutral stack; the supplied source is a self-contained static reference with locally pinned Three.js r170.

## Composition and art direction

Make a near-black espresso stage (#211817) with subtle copper concentric rings and restrained grain. Pearl ceramic shell #e7dbcf, champagne seam #c89b76, silicone #ddcbc0, dark tray #75625b, warm core #fbc485; text ivory #f7efe6, secondary #c9b5a7. Use Manrope for display/body with close tracking and Azeret Mono for small technical labels. Headline 37–75px on desktop, 33–49px portrait; body 15–19px and legible technical labels. One full-screen stage, left editorial copy, product centered, small brand and menu along top, quiet chapter dots and specification/FAQ actions below. Keep shadows soft and material reflections warm. No unnecessary visible license links; preserve required notices in project files.

## Five real scroll chapters

Create 500 screen-heights of scroll distance with the stage fixed, and derive target progress from scrollY / scrollable distance. Smooth toward target with a damped interpolation, clamp to [0,1], stop at both ends. Anchor chapter navigation to 0, .30, .56, .82, 1, with accessible real buttons and keyboard next/previous (arrow, page keys, space); user input must remain in control. Chapter UI changes around nearest rest point. Do not create geometry in the animation loop.

1. Case: near-center open pearl rectangular soft-corner case, inset dark charging tray, two slightly smaller mirrored aids seated in it. A restrained round highlight and warm front indicator. Headline 'Sound, considered.' Introduce the fictional product study.
2. Craft: withdraw the case downward as the devices rise and turn around their shared axis; rotate smoothly through a complete orbit between 0 and .30 with carefully separated depth. The case becomes invisible offstage. Both devices remain whole, exposing ceramic, metal seam, curved wire and earbud.
3. Controls: scale and tilt the leading device to make the three controls clear; partner sits farther back and smaller. Show real volume, room mode and phone link buttons with labels that change: 3/5 to 4/5 to 5/5 to 1/5, room/cafe/music modes, linked/unlinked. This is a simulation rather than control of a real hearing aid. Optional quiet non-musical test tone (180Hz, low amplitude, user opt-in; volume and filter modes change the tone, stop/suspend when hidden). No music or music recording.
4. Core: move the partner out of sight, turn and enlarge the hero. Separate the lower cap and illustrate stacked metallic discs, small chip and glowing lens, with a local warm light. Avoid intersections and UI overlap; the source uses a stylized exploded view, not a physically validated engineering diagram.
5. Reunion: close the separation, bring both devices together and reduce scale; show a Restart action that returns to the first chapter.

## Procedural modelling and lighting

Use a 34-degree perspective camera at (0,0,15), scene root scaled by viewport, no fixed camera movement. Mesh the ear body via a beveled extruded closed Bezier outline with curvature at the neck and lower shell, three layered pearl/metal shapes, curved silicone wire via Catmull–Rom tube (48 segments, radius ~0.055) and a tapered oval silicone bud. Add tiny warm status/touch spheres. Make the charging case from rounded extruded rect profiles about 4.5 x 2.9 world units with bowl, champagne rim, soft cradle wells and hinged lid. Render with physical shell roughness around .32, metal roughness .25 and metalness .75, warm directional key/rim/fill and hemisphere light; cap devicePixelRatio at 1.5. Use one renderer, alpha background, antialiasing and tone mapping. The optional core group consists of a glow sphere, five thin copper/dark discs, gold chip and cap; scale/translate together as progress enters .6-.8 and contract by .97.

Use a true independent SVG fallback with the same chapter progress and controls if WebGL fails. Hide the SVG with an actual hidden attribute when canvas succeeds (verify only one product renderer is visible). Render the SVG from authored gradients and outline paths, not a screenshot. No video, external model, or stock image is required. Preserve the title below rendered thumbnail only in the Studio listing, not on the product stage.

## Interaction, layout, access

Menu expands into Home, Craft, Controls and Core links. Specifications dialog lists concept details, not unsupported medical claims; Ask panel offers three local factual concept questions. Close by button or Escape, restore focus. Use real buttons, visible focus ring and label states; no hidden keyboard targets. Landscape compact layout at <=500px height, portrait stage uses upper 65% and text below; avoid overlap of controls, copy and product. Respect reduced motion by disabling smoothing and floating. Hide native scrollbar without disabling real scrolling; custom progress indicator. Keep the product in view on 390x844 and 844x390. Load fonts and Three.js locally from the exact runnable source or approved hosted asset paths; no analytics or network demands. Check actual public WebGL canvas, SVG-only fallback, scroll chapters, volume/mode/link state, specification/FAQ and restart, responsive text and keyboard; physical phone and real hearing functions are explicitly outside this illustrative demo.

## Provenance and exact runnable example

Independently built from the rewritten source brief. The primary live example is [Pearl Hearing Studio](https://pearl-hearing-studio.neuronsarealsocool.chatgpt.site). The source ZIP is the exact v2 independently built public static implementation, not the downloaded source template. Launch locally with a basic HTTP server from the extracted folder (for example python -m http.server 5188). Preserve OFL font and Three.js MIT notices. The original Auvane reference remains separate for provenance: https://motionsites.ai/design/auvane-hearing-aids.

## Linked assets

- rebuilt public Site thumbnail: https://lapis-slate-xvar.here.now/library/pearl-hearing-studio/media/rebuilt-site-preview-03d255fe2660cf.jpg
- independently rebuilt runnable Site source: https://lapis-slate-xvar.here.now/library/pearl-hearing-studio/media/source-944231a23f6f69.zip
- Manrope WOFF2 font: https://lapis-slate-xvar.here.now/library/pearl-hearing-studio/media/manrope-8c2def024c1bf3.woff2
- Azeret Mono WOFF2 font: https://lapis-slate-xvar.here.now/library/pearl-hearing-studio/media/azeret-mono-d090ca8b908009.woff2

Component notices: https://lapis-slate-xvar.here.now/library/pearl-hearing-studio/notices.txt
