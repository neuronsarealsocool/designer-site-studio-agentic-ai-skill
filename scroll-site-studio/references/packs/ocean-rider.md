# Ocean rider — immersive live 3D hero

Build a polished, responsive one-screen site for a fictional personal-watercraft experience. The first impression is a continuous live 3D ride through large turquoise breaking waves. Start with an animated hero and a minimal interface, then let the visitor take over the craft. Do not use pre-rendered animation or add music.

## Deliverable and media

Choose a frontend compatible with the host project. For a standalone example, use a semantic HTML page, CSS, and a JavaScript module with Three.js 0.170.0, GLTFLoader and MeshoptDecoder. The attached reference implementation is a starting point; keep the licensed dependency notices. The four visual assets belong to this pack:

| Asset | Verified hosted media URL | Role |
|---|---|---|
| Blue horizon sky | https://lapis-slate-xvar.here.now/library/ocean-rider/media/sky-e674c1e160ea32.webp | Sky sphere and water reflection |
| Volcanic coast on magenta | https://lapis-slate-xvar.here.now/library/ocean-rider/media/coast-9bba7a377d69c6.webp | Keyed distant shoreline |
| Rider mesh | https://lapis-slate-xvar.here.now/library/ocean-rider/media/rider-7b6789aa9fdb7b.glb | Articulated rider |
| Watercraft mesh | https://lapis-slate-xvar.here.now/library/ocean-rider/media/watercraft-05f585e3ef60aa.glb | Jet ski |

Use the 2048×1360 images; crop the coast to its horizontal band at y=700–990 and key magenta with a smooth alpha mask, not a hard edge. Retain the compressed meshes and textures. Fonts: Mona Sans Black extended for the headline; Figtree for text and controls. Use the hosted WOFF2 files in the asset map below; retain their applicable license notices. Use the approved hosted media URLs in this guide or the included local copies in the runnable ZIP.

## Visual hierarchy

Fill the safe viewport with an actual real-time canvas. Over it place a simple readable wordmark at upper left, three quiet navigation items (Ride, Spots, Crew) at upper right, a huge white lower-right heading such as “Full Throttle”, a yellow rounded Play button, and one short lower-left sentence. Use deep navy #0b2f4a, daylight white and warm yellow #f2c230, with subtle text shadows against the wave. At desktop 1440×900 use proportionate padding around 45px, headline around 112px, and a 70px high button aligned to the start of the heading. Avoid other badges, counters, logos and ornaments. Use meaningful, accessible HTML controls with visible focus.

Portrait layouts have the rider above the UI, headline in two lines, button followed by small copy stacked near the lower-left safe area. Landscape phone layouts tighten navigation and button positions. Verify 1440×900, 768×1024, 390×844, 844×390 and intermediate widths. Nothing may be cropped or overlapped by the craft.

## Simulation

Use a fixed simulation timestep of 1/120s. World coordinates: x across the waves, y up, z along the crests. Build a morphable wave section using five states (open face, pitching lip, barrel, collapse, whitewater), each from 19 compatible control points. Use the matching sampling/profile table for both rendered mesh and hull contact; interpolate with Catmull-Rom into a 128×64 float data texture including arc length. Use the source implementation's supplied profiles as a starting point. Establish consistent 14-height repeat length and a five-wave train at 12.5 heights apart, advancing 7.5m/s. Raise and lower distant waves smoothly, vary crest shape along z with layered sines and shoulder falloff, and morph the breaking portion along the crest. Default height 13m. Add gentle periodic swell to flat water, subdued across the steep face.

Develop shader-based turquoise water with deep navy at the base and green-lit thin lip. Combine tiled multiscale noise, long face ripples, sky reflection and Fresnel, warm directional sun glitter, organic cellular foam on the lip, barrel, impact line and wakes; do not turn foam into solid white sheets. Use soft contact shadow and atmospheric horizon blend. Use the sky image on an inside-facing sphere and a mirrored, keyed coast strip at the horizon. Sun and fill lights give the hull a glossy finish and the suit a matte finish. Add edge smoothing and short, unobtrusive lens droplets if useful.

The automatic tour should run endlessly through varied rides. Use 22.5m/s plus up to 10m/s throttle, smooth acceleration, tilt with slope and turn. At the crest transition from wave contact to ballistic flight (18m/s² gravity); blend velocity and carry rotation through tricks. Land behind the wave, spring back to the surface and emit spray. One ride approximately 5.2 seconds. Vary across eight launch profiles, with turns and choices of flat spin, backflip, roll or whip; first ride predictable and later rides shuffled, no immediate repeats, mirror alternating waves. Keep physics stable across frame rates and ensure the automatic craft never clips through the water.

Use a damped follow camera around 57° (66° upright and tighter ultrawide), roughly 8.6m behind craft, following less and later than the hull so the rider travels across the frame. In portrait increase distance and centre the rider in the upper scene. For barrel rides dip beside the wave; on jumps rise smoothly and look toward landing. Keep camera above the water and avoid hiding text.

## Rider, craft and particles

Use a rigged rider with hips, spine, chest, neck, head, arms, forearms, hands, thighs, shins, feet and finger joints. Two-bone inverse kinematics keep hands on grips and boots on deck; adjust hips when necessary. Blend ride, climb, tuck, prelanding and landing poses. Tilt the rider toward turns and use the original compressed geometry. Provide crew colours yellow, coral and teal; recolour the craft and wetsuit in sync.

Add particle clusters at curves and impacts: desktop around 2400 craft spray particles, mobile around 900; reduce distant crest spray. Use gravity and finite lifetimes; add a short burst at takeoff and bigger burst at landing. A foam ribbon follows contact on the water for around 4s, absent in the air. Respect device capability and pixel ratio.

## Interactions

- Play or Ride: move hero interface away, fade to a Back control and steering hint, without resetting the simulation. Arrow keys or A/D steer and Up/W throttles; sideways dragging steers and applies throttle on touch. Use bounded turn rate, heading clamp and steering recovery. Airborne steering produces spin instead of a sharp surface turn.
- Back or Escape: restore the auto tour and hero, focus Play. Hide irrelevant controls from keyboard focus.
- Spots: three mutually exclusive wave sizes around 9, 13 and 17m, smoothly interpolate the wave field without reload.
- Crew: three mutually exclusive colour choices; update rider and hull together. Menu overlays close with Escape, outside click, or selecting the active control. Only one menu open at a time.
- Respect `prefers-reduced-motion`: default to a still opening frame, keep options functional, animate only on Play, stop again on Back.
- Loading: stage initial scene until assets are ready, then present the rider already climbing the first wave. Fade canvas, stagger header, title, CTA and copy. No artificial wait after assets load.
- Pause the simulation in hidden tabs. Choose rendering resolution from actual frame-time measurements; lower expensive particle counts and distant mesh detail on slow devices. Include a readable fallback when WebGL/asset loading fails.

## Acceptance

Verify automatic ride, play, steering, throttle, jump/landing, Back, menu switching, keyboard focus, drag and portrait/landscape layout. Include reduced-motion and loading/error states. Test the runnable example on a WebGL-capable desktop and phone; report any environment limitations honestly. Keep the supplied source untouched and record hashes of each asset. For publication, substitute verified approved asset URLs, retain licenses and required notices, include a preview, clean runnable ZIP and complete copyable working prompt in the existing Designer Site Studio library — do not overwrite an unrelated pack.

Reference implementation supplied with permission. Keep attribution and component notices intact.


## Approved media and portable source

- approved source preview: https://lapis-slate-xvar.here.now/library/ocean-rider/media/preview-1e7d5e8bd7356b.webp
- sky dome image: https://lapis-slate-xvar.here.now/library/ocean-rider/media/sky-e674c1e160ea32.webp
- keyed coastline source image: https://lapis-slate-xvar.here.now/library/ocean-rider/media/coast-9bba7a377d69c6.webp
- rider mesh: https://lapis-slate-xvar.here.now/library/ocean-rider/media/rider-7b6789aa9fdb7b.glb
- personal watercraft mesh: https://lapis-slate-xvar.here.now/library/ocean-rider/media/watercraft-05f585e3ef60aa.glb
- Mona Sans font: https://lapis-slate-xvar.here.now/library/ocean-rider/media/mona-sans-35659912e356cf.woff2
- Figtree font: https://lapis-slate-xvar.here.now/library/ocean-rider/media/figtree-4ba7d3d0966958.woff2
- ready-to-run source archive: https://lapis-slate-xvar.here.now/library/ocean-rider/media/source-2806d2d5ab36ef.zip

Notices: https://lapis-slate-xvar.here.now/library/ocean-rider/notices.txt

## Rebuilt live example

- Public rebuilt Site: https://ocean-rider.neuronsarealsocool.chatgpt.site
- Actual rebuilt Site thumbnail: https://lapis-slate-xvar.here.now/library/ocean-rider/media/rebuilt-site-preview-d3de0bc665674d.jpg
- Original reference retained in the asset map and source notices.
