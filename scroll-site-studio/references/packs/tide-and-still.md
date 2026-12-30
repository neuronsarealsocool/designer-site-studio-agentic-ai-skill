# Tide & Still — an underwater pause

Design a self-contained editorial wellbeing experience where the visitor explores three ocean-inspired visual states, not a medical treatment or streamed audio product. The central feature is a drawing built entirely from seeded, independently generated points: a translucent jellyfish bell with streaming tendrils, a chambered spiral shell, and a branched fan coral. Use a 2D canvas and mathematical shapes with depth-like brightness, gentle drift, and a continuous interpolation from one shape to the next. No source imagery, audio, video, or third-party scripts. Use a dramatic deep-green and petrol-blue underwater palette with luminous ivory and aqua particles; an elegant warm cream editorial panel and large serif typography complement the living drawing. Include a small brand masthead and three named chapter tabs, an active chapter indicator with numerical progress, and a clear label explaining the simulation.

On large screens make the canvas the dominant left scene and the narrative panel the right third; create a generous portrait view with the scene first and a fully readable panel beneath, and a short landscape mode with scrollable text. Three chapters (Surface, Spiral, Reef) use unique words and colors. Navigate with tabs, previous/next, arrow keys and an ordinary wheel gesture over the canvas, with a threshold and no page-scroll trapping. Change shapes smoothly using the same points with a seeded layout and short transition; the cursor gently displaces nearby particles. Use DPR and particle count caps, precompute the target sets and avoid allocating per-frame objects. With reduced motion, switch directly and avoid continuous drift. Canvas has a descriptive accessible label and readable fallback.

Provide a quiet four-second inhale and six-second exhale timer driven by user-initiated start/pause/reset, with on-screen countdown and text. Offer a visual motion option, save the user's chosen chapter locally when they press Remember this scene, and restore it on reload. Do not imply recorded sounds, personalized health advice, external accounts or purchases. Verify navigation, pause/resume/reset, local memory, canvas and layout on desktop, small portrait and landscape. Supply a complete runnable static HTML/CSS/JS package, an actual finished-site screenshot for the pack preview, and separate source/provenance and notices; no visible corner attribution badge unless required.

## Live demonstration and provenance

Public rebuilt Site: https://tide-and-still.neuronsarealsocool.chatgpt.site
Source design reference: https://motionsites.ai/design/breathwork-particle-landing
Extract the runnable ZIP and serve its root over HTTP. Original template is privately preserved, not redistributed.

## Linked assets

- rebuilt public Site thumbnail: https://lapis-slate-xvar.here.now/library/tide-and-still/media/rebuilt-site-preview-dbe6d69d550e87.jpg
- independently rebuilt runnable Site source: https://lapis-slate-xvar.here.now/library/tide-and-still/media/source-db4cadd9fc2a39.zip

Component notices: https://lapis-slate-xvar.here.now/library/tide-and-still/notices.txt
