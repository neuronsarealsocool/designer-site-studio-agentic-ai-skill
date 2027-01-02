---
updated_at: 2026-10-20T20:19:58.285+11:00
edited_seconds: 30
created: 2026-10-20T17:48
updated: 2026-10-24T16:33
---
# Scroll Site Studio

A reusable skill for building high-end responsive websites with **Codex or
Claude Code**, and growing a library of templates and design references over time. Scroll effects and video are optional.

## Use DemoLab with Replicate

Ask Codex or Claude Code to use Scroll Site Studio with DemoLab for frontend
design, research or a layered parallax scene. For example,

> Plan one coastal cabin hero with DemoLab. Use Replicate Nano Banana 3 for
> a background, a transparent terrace and a foreground branch. Show the price
> before generating and let me approve the images in chat before publishing.

[DemoLab guide](scroll-site-studio/vendor/demolab/SKILL.md) includes offline planning,
the Replicate playground and optional Node 22+ tools. Generation uses
[google/nano-banana-3](https://replicate.com/google/nano-banana-3) on Replicate
with a connected tool or REPLICATE_API_TOKEN. The website needs no API key.

## Install

Download and extract the [v0.5.68 release](https://github.com/neuronsarealsocool/designer-site-studio-agentic-ai-skill/releases/tag/v0.5.68),
then open a terminal inside the extracted `scroll-site-studio` folder. With Python 3.10+:

```text
python scripts/install.py --agent codex
```

Or, for Claude Code:

```text
python scripts/install.py --agent claude
```

If you cloned this repository instead, the skill is one folder deeper:

```text
python scroll-site-studio/scripts/install.py --agent codex
python scroll-site-studio/scripts/install.py --agent claude
```

Choose the agent you use; both are not required. Existing installations are never
overwritten. Add `--project /path/to/project` for a project-local installation.

Codex: invoke `$scroll-site-studio` on the next turn. Claude Code: invoke
`/scroll-site-studio` or ask it to read the installed `SKILL.md`.

## Design and media defaults

- Build high-end websites with the interaction that suits the brief; scroll is optional.
- Default to Replicate for generated media. Switch providers only when explicitly chosen.
- Show new/selected media here in chat and get approval before putting it anywhere on
  the web, including staging, CDNs and public repositories. Use local/chat previews
  while approval is pending. Existing approved unchanged media retains approval.
- Use prompts, templates and assets verbatim, as guidelines, or in a hybrid. Respect
  the user's other ideas/references and record what must stay exact.

## What's included

- A main workflow combining camera walkthroughs and varied editorial scroll design.
- Bundled Scroll World, Scroll Craft and Replicate Media skills with license notices.
- Two framework-free starters: a bounded walkthrough and a layered editorial page.
- FFmpeg/ffprobe dependency checks, encoding helpers and an offline synthetic demo.
- A template/reference catalog with import, validation and release tools.
- Media budget, mandatory in-chat media approval and mobile verification guidance.

FFmpeg executables, Python/Node runtimes, paid media, API keys and publishing accounts
are not embedded. Setup helpers use the recipient's OS package manager. Sites is an
optional separately installed connector; ordinary static hosting is also supported.
Read [third-party notices](scroll-site-studio/THIRD_PARTY.md) for component provenance.

## Start a project

From the skill folder:

```text
python scripts/doctor.py
python scripts/setup.py --plan
python scripts/catalog.py list
python scripts/catalog.py init bounded-walkthrough --dest ../my-website
python scripts/serve.py --root ../my-website --port 4500
```

The default starter uses original placeholder art. To test video mechanics for free,
run `python scripts/media.py demo ../my-website` with FFmpeg installed. It generates
synthetic test patterns, not architectural footage, and never calls a paid model.

## Grow the library

Add reusable sites under `assets/templates` through the catalog importer, and add
public source URLs with notes as design references. Keep client secrets and media
rights separate from template code. The [maintenance guide](scroll-site-studio/references/maintaining.md)
explains updates, checksums and releases.

Example request:

```
Use Scroll Site Studio to build my studio website. Propose the camera route first,
use separate portrait footage, and let me approve videos before publication. My
generation budget is US$10.
```

## Validation and limits

The original 0.1.0 starters were tested on Windows for template creation, local media preparation,
installer targets, archive integrity and desktop/portrait browser behaviour. macOS,
Linux, real-phone decoders and an end-to-end Claude Code run remain unverified.
See [the validation record](scroll-site-studio/TESTED.md). Starter layouts do not
include a connected business backend. Use real licensed assets and test your result.

## License

MIT for original package work. Bundled components retain their own MIT licenses;
FFmpeg and other external dependencies retain their own licenses. This project is
independent of OpenAI, Anthropic, Replicate and the upstream skill authors.

## Neutral reference library

- [Alpine editorial retreat](scroll-site-studio/references/packs/alpine-editorial.md): 19 media files.
- [Coffee product carousel](scroll-site-studio/references/packs/coffee-product-carousel.md): 15 media files.
- [Architectural landscape journey](scroll-site-studio/references/packs/architectural-landscape.md): 15 media files.
- [Orbital portal experience](scroll-site-studio/references/packs/orbital-portals.md): 6 media files.
- [Electric vehicle explorer](scroll-site-studio/references/packs/electric-vehicle-explorer.md): 20 media files.
- [Kopi Coffee - A Site Made By Giving Codex This YouTube Video Link](scroll-site-studio/references/packs/cinematic-site-workflow.md): 1 media files.
- [The Visual Story Method - Not Actually A Website - Watch YouTube Video First](scroll-site-studio/references/packs/desktop-mobile-workflow.md): 1 media files.
- [Tower and room tours](scroll-site-studio/references/packs/tower-room-tours.md): 12 media files.

[Browse prompts and assets](https://lapis-slate-xvar.here.now/library/browse.html). Direct hosted URLs replace original
asset locations in these working packs. The sixteen prompts can be reused as written
or adapted. All packs and future additions use neutral names, with WordPress optional,
Replicate for new media and approval in chat before new media is published.

Required licenses and recognizable media remain; this does not erase Git history
or grant new rights over third-party assets. [Prompt-pack backups](https://github.com/neuronsarealsocool/designer-site-studio-prompt-packs) are public.

## Recovered prompt packs

Version 0.4.1 includes seven independently worded working specifications recovered from the chat audit: lake cabin retreat, private aviation journey, racing driver profile, cinematic wipe studio, point-cloud companion, curved film archive and bird species atlas. The library includes eighty-four packs and 494 linked media/support files. [Rainy harbour penthouse](scroll-site-studio/references/packs/rainy-harbour-penthouse.md) includes eight user-hosted resources and an Inter font license. Detailed neutral source documents are retained in the public prompt-pack repository. The Alder & Form pack includes its approved screenshot and a media brief, and the Point-cloud companion pack includes its approved exact geometry and required notice.


## Kasumi Mountain Retreat

[Visit Kasumi](https://kasumi-mountain-retreat.neuronsarealsocool.chatgpt.site/) · [Working prompt](scroll-site-studio/references/packs/kasumi-mountain-retreat.md)

Made with Nano Banana 3 via Replicate. Explore five scenes with separate desktop and mobile compositions, a gentle forest walk and sliding shoji screens. The pack includes all 28 images and runnable source with font notices.

## Clothes Rack Showroom

[Clothes Rack Showroom](scroll-site-studio/references/packs/clothes-rack-showroom.md) adds the full build prompt, approved two-wall showroom preview and a portable source archive, including required Three.js and Outfit notices. The collection now contains 84 packs and 494 linked media/support files.


## Ocean Rider

A real-time 3D ocean ride with a rewritten full build prompt, approved source preview, model and image assets, portable source archive, and component notices.


## Pearl Hearing Studio

A procedural 3D hearing-aid product journey with independently rebuilt live demo, actual screenshot, licensed fonts and runnable source ZIP.


## Winterglass Atelier

Scroll-led seasonal ornament storefront with independently rebuilt public 3D demo, local basket, actual screenshot and runnable source.


## Cellular Observatory

Procedural 3D cell stream and interactive fictional catalogue, actual screenshot, licensed fonts and runnable source.


## Marginalia Book Archive

Interactive 3D hardback archive, hinged covers, silent reading samples, actual screenshot, licensed fonts and runnable source.


## Potting Shed Workwear

Swaying garment rail, six interactive outfits, animated demo tote, actual screenshot, licensed font and runnable source.


## Silvergrain Photo Lab

Six photo prints, an interactive darkroom reveal and handwritten notes, real screenshot, licensed fonts and runnable source.


## Willowglass Memory Pond

Spiral 3D photo gallery, interactive koi pond, collectible prints, actual screenshot, licensed fonts and runnable source.


## Softwave Sound Studio

Procedural furry ring, four colour palettes, responsive controls, actual screenshot, licensed fonts and runnable source.


## Thread & Bloom

Six crochet bouquets, knitted ribbon transitions, scroll gathering, actual screenshot, licensed fonts and runnable source.


## Marblelight Gallery

Three rotatable relief studies, room expansion, study book, actual screenshot, licensed fonts and runnable source.


## Kinetic Brief Studio

Ten illustrated product concepts, tactile carousel, local creative brief, actual screenshot and runnable source.


## Morrow Korea

Five authored landscapes, layered dawn parallax, interactive itinerary, actual screenshot and runnable source.


## Formshift Studio

Seven authored graphic studies, layered sculptural hero, project cards, local brief builder, actual screenshot and runnable source.


## Velum Roadworks

Five original SVG bicycle and detail studies, scroll chapters, finish selector, actual screenshot and runnable source.


## Prismline Optics

Five original SVG optical illustrations, scroll chapters, tint selector, actual screenshot and runnable source.


## Fieldmark Harvest

Two original SVG landscape illustrations, interactive map, synchronized local work orders, actual screenshot and runnable source.


## Emberform Lighting

Six original SVG pendant and detail illustrations, construction toggle, light configurator, actual screenshot and runnable source.


## Lantern Ledger

Three original SVG maps, moving lens, interactive evidence and locally saved solutions, actual screenshot and runnable source.


## Bloomfield Morphology

Procedural point-cloud morphing, one original SVG motif, manual and scroll controls, actual screenshot and runnable source.


## Copper & Noodle

Six original SVG food and carton illustrations, scroll-led chapters, local basket, actual screenshot and runnable source.


## Serein Field

Six original SVG bottle illustrations, family navigation, local collection, actual screenshot and runnable source.


## Amberfield

Original vector material study, three selectable specimens, pauseable ambient motion, actual screenshot and runnable source.


## Cinder & Crumb

Original five-layer vector illustration, four scroll chapters, two garnishes, local recipe saving, actual screenshot and runnable source.


## Juniper & Steel

Three original architectural illustrations, reversible scene navigation, local service preference, actual screenshot and runnable source.


## Moss & Mill

Four original tea ritual illustrations, interactive stage controls, ceramic selection, local saving and reset, actual screenshot and runnable source.


## Tide & Still

Three original procedural ocean forms, point-morphing, silent timer, local scene memory, actual screenshot and runnable source.


## Clearbrook Service Co.

Original interactive water illustration, service finder, selectable coverage map, local request storage, actual screenshot and runnable source.


## Daybreak Roastery

Original adjustable dawn illustration, local bag, interactive brew calculator and timer, delivery preference, actual screenshot and runnable source.


## Northmere Field Lodges

Original illustrated lodge scene, day/night toggle, shelter selection, quiet rituals and locally saved stay planner, actual screenshot and runnable source.


## Winter Letterhouse

Original four-chapter illustrated winter story, message selection, seal, beacon switch and local story memory, actual screenshot and runnable source.


## Spritz Signal

Original procedural projected can and wrap label, pointer-reactive ornaments, three flavour choices, local quantity and basket controls, actual screenshot and runnable source.


## Rallyfield Tennis Club

Original court illustration, responsive scroll-linked ball path, surface selection, and local practice plan, actual screenshot and runnable source.


## Anvil Continuum

Original projected sculptural knot, scroll-linked orbit controls, three metallic materials and local material memory, actual screenshot and runnable source.


## Flowmark Ledger

Original synthetic cashflow chart, period and activity filters, local illustrative spending goals, actual screenshot and runnable source.


## Harborline Cargo

Original SVG transport route atlas, three modes and local downloadable shipment brief, actual screenshot and runnable source.


## Meridian Relay

Original mathematical globe illustration, selectable regional nodes and locally saved fictional traffic scenarios, actual screenshot and runnable source.


## Foldline Cycles

Original vector bicycle illustration, model and component options, fold toggle and locally saved demo bag, actual screenshot and runnable source.


## Kinetic Kiln

Original procedural ceramic field, selectable geometry, gravity and motion controls, locally saved settings, actual screenshot and runnable source.


## Pebble Desk Pal

Original interactive SVG desk companion with responsive gaze, mood controls and locally saved finishes, actual screenshot and runnable source.


## Fieldnote Atlas

Original interactive SVG regional atlas with illustrated fictional stories, local reading list, actual screenshot and runnable source.


## Strata Object Lab

Original interactive sectional vessel with selectable material layers, rotation and cut depth, actual screenshot and runnable source.


## Sundown Coach Routes

Original illustrated scenic coach journey with route and seat selection, actual screenshot and runnable source.


## Signal Loom Studio

Original procedural motion field with adjustable patterns and intensity, actual screenshot and runnable source.


## Northbank Founder Journal

Original illustrated founder timeline and local venture collection, actual screenshot and runnable source.


## Aerie Trust Studio

Original illustrated resilience concept with mock signal flow and local checklist, actual screenshot and runnable source.


## Opal Motion Desk

Original illustrated motion design workbench with two moods and saved project studies, actual screenshot and runnable source.


## Stillpoint Workspace

Original quiet productivity workspace with animated ribbons, focus timer and local task plan, actual screenshot and runnable source.


## Wordbloom Atelier

Original typographic garden with phrase-driven vector flowers, palette and petal controls, actual screenshot and runnable source.


## Halflight Editions

Original monochrome generative print exhibition with three procedural artworks, density controls and saved studies, actual screenshot and runnable source.


## Lingo Fern Academy

Illustrated language practice landing page with an original animated bird guide, phrase cards and saved progress, actual screenshot and runnable source.


## Moonlit Menagerie

Nighttime illustrated toy boutique with five original characters, story panels and local demonstration bag, actual screenshot and runnable source.


## Snowline Portfolio

An illustrated alpine design portfolio with a continuous scroll-driven snowboard and local saved briefs, actual screenshot and runnable source.


## Resin & Relic

An interactive illustrated natural-history specimen cabinet with a rotating resin sculpture and saved studies, actual screenshot and runnable source.


## Verdant Metrics Studio

An interactive botanical data garden with linked sample charts and a local design brief, actual screenshot and runnable source.


## Drape Vector Atelier

A vector garment fitting lab with adjustable silhouettes, textile colors and a local design study, actual screenshot and runnable source.


## Rippleprint Studio

An interactive graphic-print atelier with three procedural prints and decaying ripple motion, actual screenshot and runnable source.


## Sundial Portrait Atelier

An interactive portrait atelier with three light palettes, actual screenshot and runnable source.


## Pocket Grove Club

An interactive mascot-led practice goal board with three fictional rewards, actual screenshot and runnable source.


## Copperbeam Computer Club

A retro computing workbench with three original interactive screen experiments, actual screenshot and runnable source.


## Longlight Shot Lab

A single-take film workshop with three original procedural scenes, actual screenshot and runnable source.


## Pantry Frame Studio

A tactile illustrated food journal with six selectable magnetic prints, actual screenshot and runnable source.


## Orchard Signal Desk

A sample revenue-intelligence console with derived metrics, actual screenshot and runnable source.


## Chamelle Tea Garden

A colour-changing illustrated garden guide, four tea selections, actual screenshot and runnable source.


## Curbline Drop Club

A split-type skater hero, draggable product lineup, actual screenshot and runnable source.


## Glyph Grove

A procedural wildlife field, seven species, adjustable flock and local observation journal; actual screenshot and runnable source.
