# Silvergrain Photo Lab — working design brief
Build a self-contained interactive fictional film photography studio, not a functional booking service. Make the visual language feel analogue and tactile: graphite-black background, restrained warm white text, tiny crimson lamp accents, bold geometric headline and clear Hanken copy. Use actual portrait images and one friendly film canister mascot. Compose a spacious headline and editorial story above six overlapping framed photographs, which rise from an implied pocket over a crisp straight divider. Below this, provide a compact lab index and a strong second headline, keeping the page readable and coherent at desktop and phone widths. Use CSS transforms for rotation/raise, subtle shadow and a short arrival transition. Each print must be a semantic button with its own name, description and note; focus or hover updates the story and lifts the print. Use horizontal swipe/scroll on mobile, desktop drag-and-drop to reorder and arrow keys to navigate. Do not require hover or dragging for access.

Click/tap/keyboard activation opens the selected photograph in a full-screen modal darkroom. Preserve the selected print and return focus when it closes. Display a tilted paper with a cream/red border under warm red falloff, a concise explanation and a progress indicator. Implement the local developing mechanism using a 2D canvas and a soft radial brush into an alpha mask; accumulate/interpolate stamps as a pointer or finger travels over the printable area, use the mask to show desaturated warm-toned image details against unexposed paper, and keep the exposed portions persistent. An explicit Develop photo action finishes the remaining mask and transitions the lighting to neutral, full-color paper, then enables a reverse-side note. Keyboard Enter/Space should also develop or flip. The contact card opens directly with the mascot, a playful hop on tap, and an optional note. Accessible controls include close, return, turn over, visible focus, live progress and reduced-motion immediate development. Avoid overscroll and horizontal page overflow. Keep all image and font files local; include licensed-font notices; use no audio/video, payments, tracking or external services. Test the first print from pocket to partial development to finished photograph, then flip and close, with mouse and phone controls. Test all other prints and non-drag alternatives, and capture a real mid-reveal screenshot after the deployed site has fully loaded.

## Live demonstration and provenance

Public rebuilt Site: https://silvergrain-photo-lab.neuronsarealsocool.chatgpt.site
Source design reference: https://motionsites.ai/design/photo-pocket-pop
Extract the runnable ZIP and serve its root over HTTP. Original template is privately preserved, not redistributed.

## Linked assets

- rebuilt public Site thumbnail: https://lapis-slate-xvar.here.now/library/silvergrain-photo-lab/media/rebuilt-site-preview-2ca82783e1c2dc.jpg
- independently rebuilt runnable Site source: https://lapis-slate-xvar.here.now/library/silvergrain-photo-lab/media/source-7c2a1ae2f00a77.zip
- Darkroom photo asset: https://lapis-slate-xvar.here.now/library/silvergrain-photo-lab/media/darkroom-2643b1aef68e05.webp
- Camera photo asset: https://lapis-slate-xvar.here.now/library/silvergrain-photo-lab/media/camera-b7f69200f5a421.webp
- Negatives photo asset: https://lapis-slate-xvar.here.now/library/silvergrain-photo-lab/media/negatives-2a41d9be5d8328.webp
- Portrait photo asset: https://lapis-slate-xvar.here.now/library/silvergrain-photo-lab/media/portrait-8369e038993eef.webp
- Friends photo asset: https://lapis-slate-xvar.here.now/library/silvergrain-photo-lab/media/friends-8c2ed6b82da55b.webp
- Mascot photo asset: https://lapis-slate-xvar.here.now/library/silvergrain-photo-lab/media/mascot-120dedc69e1d2c.webp
- Montserrat bold licensed WOFF2 font: https://lapis-slate-xvar.here.now/library/silvergrain-photo-lab/media/montserrat-bold-f9d9e65b15372c.woff2
- Hanken regular licensed WOFF2 font: https://lapis-slate-xvar.here.now/library/silvergrain-photo-lab/media/hanken-regular-787b3fdd0b7e6d.woff2
- Hanken semibold licensed WOFF2 font: https://lapis-slate-xvar.here.now/library/silvergrain-photo-lab/media/hanken-semibold-58f23b7ae3e13b.woff2
- Handwritten licensed WOFF2 font: https://lapis-slate-xvar.here.now/library/silvergrain-photo-lab/media/handwritten-84e79a16406aaa.woff2

Component notices: https://lapis-slate-xvar.here.now/library/silvergrain-photo-lab/notices.txt
