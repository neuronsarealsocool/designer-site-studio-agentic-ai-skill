# Cellular Observatory — interactive fictional laboratory concept

Construct a polished, responsive single-page visual design study around procedural red blood cells. The subject is a stylized scientific visualization, not a real laboratory, diagnosis tool, or clinical advice. Use a deep plum-black hero with a central ruby cell and a field of tumbling smaller biconcave cells streaming toward the camera. Overlay a restrained focus frame and labels; use a large elegant serif heading, compact pill navigation, translucent sample-profile card with clearly fictional demonstration values and a small animated column chart. Move the camera gently in response to pointer location and scroll; keep the hero stage sticky through the first 160vh of the document, scale the scene out and inset the hero into a white frame as the visitor scrolls. Respect reduced motion and provide an independently authored canvas fallback if WebGL is unavailable.

Use a locally pinned Three.js module to model a smooth biconcave lathed disc. Create shared geometry and physical materials, red edge light, soft key and blue-grey rim lighting, varying rotations/depth, subtle dust. Use a seeded distribution of around 50 cells; reuse cells when they pass out of camera range. Avoid allocating meshes per frame. The hero cell should remain recognizable and behind text, and UI should stay readable. Use Instrument Serif for display and Manrope for body; locally supplied licensed WOFF2 assets. Use the supplied 4×4 test icon atlas as CSS background sprites. 
Continue into a bright paper-like white editorial About section, 15 example catalogue cards grouped by category, live client-side search/filter, two illustrative membership plan cards and keyboard-accessible FAQ using details/summary. Example cards must not recommend medical tests or make medical accuracy claims; selecting a test only shows a nonclinical explanation of the prototype interaction. No booking, personal data, payment or network submission. Preserve clear demo notices and contrast in both directions. Responsive design: compact top nav, stack hero profile under main heading on narrow screens, cards two or one columns, no horizontal overflow. Verify desktop/mobile, hero pointer and scroll, filter, reset, plan details, FAQ, WebGL/fallback, keyboard focus and assets. 

## Live demonstration and provenance

Public rebuilt Site: https://cellular-observatory.neuronsarealsocool.chatgpt.site
Source design reference: https://motionsites.ai/design/blood-lab
Extract the runnable ZIP and serve its root over HTTP. Original template is privately preserved, not redistributed.

## Linked assets

- rebuilt public Site thumbnail: https://lapis-slate-xvar.here.now/library/cellular-observatory/media/rebuilt-site-preview-0c86876261d314.jpg
- independently rebuilt runnable Site source: https://lapis-slate-xvar.here.now/library/cellular-observatory/media/source-c079b5c1c61967.zip
- Test icon atlas WebP: https://lapis-slate-xvar.here.now/library/cellular-observatory/media/test-icon-atlas-7a61beece378e6.webp
- Instrument Serif WOFF2 font: https://lapis-slate-xvar.here.now/library/cellular-observatory/media/instrument-serif-5eb09b5ac0e28b.woff2
- Manrope Latin WOFF2 font: https://lapis-slate-xvar.here.now/library/cellular-observatory/media/manrope-latin-8c2def024c1bf3.woff2
- Manrope Cyrillic WOFF2 font: https://lapis-slate-xvar.here.now/library/cellular-observatory/media/manrope-cyrillic-447c49583b1b73.woff2

Component notices: https://lapis-slate-xvar.here.now/library/cellular-observatory/notices.txt
