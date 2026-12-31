# Winter Letterhouse — build brief

Create an original responsive, single-page illustrated interactive winter story for a fictional coastal village, not a Christmas brand or a replica of a reference. The emotional premise is that the last ferry of the year needs a visible beacon in the snowy dusk. The visitor helps the village letterhouse deliver a small message to the lighthouse keeper, restores the beacon, and sees the harbour light up. Make the visitors' progress legible without relying on external media. Use an original hand-built collage of ink-blue mountains, rose-coloured snow, pale paper, warm copper accents and tiny stars; create all illustrated elements yourself as clean SVG shapes, CSS textures and gradients. No source imagery, audio, videos, fonts, or source code.

## Experience
- Cover: a midnight harbour viewed from a snowy headland, with a tall striped lighthouse, tiny village and bright moon. Big editorial serif title, a quiet invitation to start, restrained motion and a visual chapter navigation. Establish atmosphere through depth rather than animations that run forever.
- Dispatch: a daylight-paper section, decorated with an original illustrated envelope and three illustrated seals. Choose one message and seal the letter. The envelope lifts and carries the selected seal. Completion uses an explicit local interaction, with text feedback; never send data anywhere.
- Lighthouse: a dusk scene with a huge lens and a brass rotating switch. A keyboard accessible switch lights the lens, changing the illustration and beam as well as updating a status. This is an imaginative light, not real machinery.
- Harbour arrival: show the ferry as a small glowing silhouette and a warm coast; the message from the previous section appears on a paper card alongside the visitor's progress. Give controls to revisit chapters or start over.
- Scroll drives subtle reversible parallax and scene interpolation (lamp light depends on visitor action). Provide visible chapter navigation, previous/next links, and no forced scrolling or snap; movement must be reduced or disabled for reduced-motion users. Use responsive layouts with all controls usable at 320px width and keyboard focus. Browser-local state only; no backend and no remote dependencies.
- Make every section a distinct phone-friendly editorial scene with original vector art, semantic markup and strong contrast. Live interactive state, no placeholder controls; ensure the chosen letter, lamp toggle, final status, restart and navigation work.

Deliver a static index.html with embedded original artwork/script and this independently authored brief. Include required original authorship and source provenance in the separate NOTICE file, not an on-screen badge.

## Live demonstration and provenance

Public rebuilt Site: https://winter-letterhouse.neuronsarealsocool.chatgpt.site
Source design reference: https://www.getlayers.ai/layer/christmas
Extract the runnable ZIP and serve its root over HTTP. Original template is privately preserved, not redistributed.

## Linked assets

- rebuilt public Site thumbnail: https://lapis-slate-xvar.here.now/library/winter-letterhouse/media/rebuilt-site-preview-27e5259d893d30.jpg
- independently rebuilt runnable Site source: https://lapis-slate-xvar.here.now/library/winter-letterhouse/media/source-d9339d1b025592.zip

Component notices: https://lapis-slate-xvar.here.now/library/winter-letterhouse/notices.txt
