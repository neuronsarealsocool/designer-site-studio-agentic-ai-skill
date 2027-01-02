# Scroll Site Studio 0.5.68

A portable high-end website skill and template library for Codex or Claude Code. Scroll effects are optional. Built from the
Alder & Form workflow, with complete Scroll World, Scroll Craft and Replicate Media
instruction sets bundled locally. The original site's photos, paid footage, source,
hosting identity, database, enquiries and credentials are not included.

## Install

Extract the archive and open a terminal in this folder, using Python 3.10+:

```text
python scripts/install.py --agent codex
python scripts/install.py --agent claude
```

Choose your agent; both are not required. The installer copies this whole folder to
`~/.codex/skills/scroll-site-studio` (respects CODEX_HOME) or
`~/.claude/skills/scroll-site-studio`. Add `--project /path/to/project` to target
project-local `.agents/skills` or `.claude/skills`. Existing installs are never
overwritten; explicitly move an old copy to a backup before updating. Manual copying
also works.

Codex: use `$scroll-site-studio` on the next turn. Claude Code: invoke
`/scroll-site-studio` or ask it to read this folder's SKILL.md. Plain Claude chat
without file/terminal/browser access cannot execute the workflow by itself.

## Use DemoLab with Replicate

Ask Codex or Claude Code to use Scroll Site Studio with DemoLab for frontend
design, research or a layered parallax scene. For example,

> Plan one coastal cabin hero with DemoLab. Use Replicate Nano Banana 3 for
> a background, a transparent terrace and a foreground branch. Show the price
> before generating and let me approve the images in chat before publishing.

[DemoLab guide](vendor/demolab/SKILL.md) includes offline planning,
the Replicate playground and optional Node 22+ tools. Generation uses
[google/nano-banana-3](https://replicate.com/google/nano-banana-3) on Replicate
with a connected tool or REPLICATE_API_TOKEN. The website needs no API key.

## Dependencies

```text
python scripts/doctor.py
python scripts/setup.py --plan
python scripts/setup.py --install ffmpeg
```

FFmpeg and ffprobe are installed as a pair through WinGet, Homebrew, apt, dnf or
pacman when available. The package includes setup helpers, not OS-specific binaries.
Windows Gyan builds are GPLv3; copying their executables into a public release also
requires satisfying corresponding distribution/source obligations. This package
leaves that distribution with the package-manager provider. See THIRD_PARTY.md.
Python/Node runtimes are not embedded. Setup prints commands when a manager is
missing; it does not execute downloaded shell scripts or accept license prompts.

The vanilla starters need no Node packages. Scroll Craft needs Node 18+; its optional
browser harness additionally needs Chrome and playwright-core in the **build project**.
The agent's supported browser tools can instead perform acceptance checks. No paid
generation runs during installation or testing. Accounts/keys are needed only when
generating or publishing through the chosen service.

## Creative direction and media approval

Use supplied prompts, templates and assets verbatim, as adaptable guidelines, or
in a hybrid with named locked elements. Follow other user ideas and references;
do not force scroll effects, uniqueness rules or a single style on every site.
Replicate is always the default for media generation. A different provider needs
an explicit user choice. Show actual new/selected media in this chat and obtain
approval before uploading it to websites, previews, CDNs or public repositories.
Use local/native chat previews while approval is pending. See references/media.md
and references/creative-direction.md. Existing approved unchanged media stays approved.

## Start

```text
python scripts/catalog.py list
python scripts/catalog.py init bounded-walkthrough --dest ../my-scroll-site
python scripts/serve.py --root ../my-scroll-site --port 4500
```

Open http://127.0.0.1:4500. The starter is a local static layout with an original
SVG placeholder and motion disabled until clips are supplied. To qualify mechanics
without spending credits, generate an offline technical demo:

```text
python scripts/media.py demo ../my-scroll-site
```

It creates synthetic moving test patterns, matched posters, native landscape/portrait
files and enables the film. These are not architectural renders. It refuses existing
film assets and requires the bundled starter. It never calls a generation provider.

## Maintain and share

catalog.json indexes two starters and source references. See references/maintaining.md
for adding entries. The validator checks manifests, relative references, licensing,
hashes and accidental private state. release.py creates a ZIP plus SHA-256 after
validation and never uploads. Keep runtime files in site projects, not this skill.

Example prompt:

> Use Scroll Site Studio to build a studio website. Keep a walkthrough in the hero,
> use separate portrait footage, propose the camera route first, and let me approve
> videos before publication. My media budget is US$10.

Templates are starting points. They do not make every backend or business workflow
production-ready. Publishing uses the recipient's own chosen host and credentials.

## Reference packs

Eight neutral working packs include direct hosted asset maps. Use their prompts as
written, adapt them, or combine selected parts with other ideas. WordPress remains
optional. New media defaults to Replicate and still requires in-chat approval.

- [Alpine editorial retreat](references/packs/alpine-editorial.md): 19 media files.
- [Coffee product carousel](references/packs/coffee-product-carousel.md): 15 media files.
- [Architectural landscape journey](references/packs/architectural-landscape.md): 15 media files.
- [Orbital portal experience](references/packs/orbital-portals.md): 6 media files.
- [Electric vehicle explorer](references/packs/electric-vehicle-explorer.md): 20 media files.
- [Kopi Coffee - A Site Made By Giving Codex This YouTube Video Link](references/packs/cinematic-site-workflow.md): 1 media files.
- [The Visual Story Method - Not Actually A Website - Watch YouTube Video First](references/packs/desktop-mobile-workflow.md): 1 media files.
- [Tower and room tours](references/packs/tower-room-tours.md): 12 media files.

[Browse the hosted library](https://lapis-slate-xvar.here.now/library/browse.html). The release includes working prompts,
asset manifests and required notices; media bytes are hosted separately. Originals
and private working backups are outside the public package. Required notices and
recognizable imagery can identify a source; neutral naming is not full anonymity.

## Expanded reference library

Seventy-five packs cover architecture, hospitality, commerce, aviation, racing, film, particle interfaces, archives, natural-history viewers and production workflows. The catalog links 494 media and support files, including the eight user-hosted resources for [Rainy harbour penthouse](references/packs/rainy-harbour-penthouse.md). The Alder & Form pack includes its approved live-site screenshot and a detailed media brief; the Point-cloud companion pack now includes its approved exact geometry and required notice. Detailed neutral source documents are maintained privately when public redistribution terms are unclear.


## Kasumi Mountain Retreat

[Visit Kasumi](https://kasumi-mountain-retreat.neuronsarealsocool.chatgpt.site/) · [Working prompt](references/packs/kasumi-mountain-retreat.md)

Made with Nano Banana 3 via Replicate. Explore five scenes with separate desktop and mobile compositions, a gentle forest walk and sliding shoji screens. The pack includes all 28 images and runnable source with font notices.

## Clothes Rack Showroom

[Clothes Rack Showroom](references/packs/clothes-rack-showroom.md) includes a full working prompt, an approved preview and a ready-to-run Three.js source archive. Two perpendicular clothing walls, pointer-controlled camera views, collection navigation, product details and a demo bag are included. The library now has 84 packs and 494 linked media/support files.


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
