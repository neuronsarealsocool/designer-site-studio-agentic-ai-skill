---
name: studio-demolab
description: Use DemoLab design, research and layered parallax within Scroll Site Studio, with Replicate image generation.
---

# DemoLab in Scroll Site Studio

Use the parent Studio brief, platform, budget, and media review rules. Load only
the relevant guide. Paths here are relative to this folder.

- Read [frontend design](gemini-frontend-design.md) for art direction, opening
  screen composition, visual hierarchy and critique. Start here for a general
  DemoLab request. Keep exact references and existing brand decisions.
- Read [deep research](deep-research.md) for a requested research brief, such
  as comparing competitors' public product positioning. Use direct research
  tracks unless delegation is permitted. Cite sources and separate observations
  from recommendations. Research doesn't authorize reuse of media.
- Read [parallax](parallax.md) and [prompt recipes](references/prompt-recipes.md)
  for depth from separate stills. For a continuous camera flight use the parent
  walkthrough guide. For other media/models follow the parent Replicate workflow.

## Try it in chat

> Use $scroll-site-studio with DemoLab parallax for a coastal cabin. Plan one
> hero with a bay at dawn, a timber terrace and a foreground branch. Reserve the
> sky for the heading. Show the desktop and phone plan and Replicate estimate
> before generating. Show the actual layers and composition here before publishing.

Plan a single opening scene first unless the brief specifies more. Map the
composition, scale, focal point, clear text area, overscan, layer order and
mobile treatment. Each generated plate, foreground, wipe or distinct phone
layer is a separate prediction. Three layers for each of two devices can mean
six images. Reuse suitable assets, and keep the reduced-motion version legible.
No new media or credentials are needed for design guidance or existing layers.

## Replicate workflow

Read the parent `references/media.md` and `vendor/replicate-media/SKILL.md`.
The optional CLI targets [google/nano-banana-3](https://replicate.com/google/nano-banana-3)
on Replicate. With connected Replicate tools, use the same model inputs directly.
No Google SDK or Gemini key is required. Never substitute these parameters for a
different model without checking its schema.

From the skill root, run `python scripts/doctor.py --mode demolab`, then
`python scripts/demolab.py --dest <new-private-tools-directory>`. Choose a folder
outside the skill, public site and Git repository. In that folder use Node 22+
and `npm ci`. All examples below run in that folder. The browser harness is
optional. Only where the host allows Playwright, install Chromium with
`npx playwright install chromium` if needed. Otherwise use supported browser
tools and the standalone contrast check. To verify the adapter locally, run
`node verify.mjs --offline` in the private tools directory. It uses simulated
requests and writes a new folder with small test fixtures.

```text
node layer_pipeline.mjs generate --prompt "Wide coastal bay at dawn, open sky left, clear lower edge" --background opaque --size 1K --ratio 16:9 --out work/bay.png
```

The default prints an offline plan. Append `--check` for a read-only live schema
check with an existing REPLICATE_API_TOKEN. It sends no prompt or reference.
Check current pricing on the model page, then confirm count, resolution,
estimate, budget and retries with the user. Only for an authorized image,
replace `--check` with `--submit`. This uploads the listed local references and
submits one paid prediction. The tool does not enforce a dollar cap. Keep a
running budget across calls. Use private output paths. A saved image is pending
chat approval. Inspect framing before requesting the next layer.

```text
node layer_pipeline.mjs generate --prompt "Only a timber terrace along the lower edge, matching the bay camera and dawn light. Leave the rest transparent." --ref work/bay.png --background transparent --size 1K --ratio 16:9 --out work/terrace.png --check
```

Use the same process for a near branch. Repeat `--ref` for additional references.
The adapter maps local inputs to `image_input`, requests PNG and sets
`transparent_background` for cutouts. It supports `--thinking minimal` or
`high`. Use `--ratio 9:16` for separately planned portrait images. Preserve
the actual output dimensions and inspect alignment before compositing.

For manual use, open the model playground, paste the prompt, set the same
aspect ratio and resolution, choose PNG, upload authorized references and
enable transparent background only for cutouts. Save the PNGs privately and
give the agent their local paths. This also works without a local API token.

```text
node layer_pipeline.mjs export-base --src work/bay.png --out review/bay.webp
node layer_pipeline.mjs clean-rgba --src work/terrace.png --out review/terrace.webp
node layer_pipeline.mjs inspect-alpha --src review/terrace.webp
```

Inspect actual edges, sightlines, text contrast, transitions, reduced motion
and phone framing. Show final images and the composite locally in chat for
explicit publication approval. Keep source outputs, prediction records, tools
and QA captures outside deployment. No provider code runs in the visitor's browser.

For interrupted jobs, `node layer_pipeline.mjs resume --out work/bay.png`
reads the adjacent .prediction.json and only polls/downloads the existing ID.
A reservation without an ID means submission is uncertain. Check the account's
prediction history before doing anything billable. Keep the reservation and
recover the original output where possible. Never buy an automatic retry.

