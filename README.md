# RIGFORGE — PC Building Simulator

[![Open in StackBlitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/shuterok09-hash/Mkxdd)


A browser-based PC building game built with React, TypeScript, Three.js and React Three Fiber.

## Current playable systems

- Interactive Three.js PC preview with mouse orbit and zoom; GPU accent and selected case update the preview labels.
- Searchable hardware categories with local pagination.
- 126 curated CPU, GPU, motherboard, RAM, storage, PSU and case records, plus three initial cooler options.
- A live TechAPI catalog index for thousands of additional CPU and GPU chip models. Compact indexes load on startup; full specifications are fetched only when a model is selected.
- Persistent current build and saved builds in browser storage. Saved builds can be reloaded and deleted.
- Compatibility checks for CPU socket and supported chipset, RAM generation, PSU headroom, GPU length, motherboard/case form factor and cooler socket/height where source data exists.
- Power draw estimate and suggested PSU wattage with overhead.
- FPS model across Cyberpunk 2077, Call of Duty: Warzone, Red Dead Redemption 2, Counter-Strike 2 and Hogwarts Legacy, with 1080p/1440p/4K and Low/High/Ultra settings.
- Average FPS and a clearly labelled modelled 1% low estimate.
- Saved build comparison.

## Hardware data and attribution

### Curated component data

The 126 base hardware records are adapted from the **TechFuelHQ PC Builder Parts Dataset v2.1.1**, licensed under **Creative Commons Attribution 4.0 International (CC BY 4.0)**.

Attribution: TechFuelHQ PC Builder Parts Dataset (CC BY 4.0), https://techfuelhq.com/tools/pc-builder/

Original dataset: https://github.com/iBlessi/pc-builder-parts

The original dataset does not provide prices. RIGFORGE uses clearly labelled **in-game balance values** for the prototype. They are not current retailer prices or purchase recommendations. The source records retain their verification dates and specification-page URLs where supplied.

The CC BY 4.0 license text is preserved at `licenses/TECHFUELHQ-CC-BY-4.0.txt`.

### Large CPU/GPU model index

RIGFORGE also reads CPU and GPU search indexes and selected full records from **TechAPI**, https://github.com/GetTechAPI/TechAPI. TechAPI publishes over 9,000 CPU and GPU records across its CPU and GPU collections, including historical, desktop, laptop and professional chips. RIGFORGE filters the compact indexes to entries with socket metadata (CPU) or VRAM metadata (GPU), then fetches an individual specification record when the player chooses it.

Attribution: **Data from TechAPI (https://github.com/GetTechAPI/TechAPI), CC BY-SA 4.0**.

The source data is licensed CC BY-SA 4.0. Any redistributed adaptations of those records must retain attribution and the same share-alike licence. The licence text is preserved at `licenses/TECHAPI-CC-BY-SA-4.0.md`. TechAPI's own notice states that images linked from its records are separate Wikimedia Commons files with their own individual licences; those images must retain their own attribution/licence when displayed.

The large catalog is fetched from TechAPI's static JSON API at runtime. The app remains usable with the bundled curated records if that external API is unavailable.

### Product imagery

A small set of featured product images is loaded from the linked product/source pages. They remain hosted by their respective publishers; they are not included in the repository as image files. Image availability and third-party rights are controlled by those publishers.

## Run locally

Requirements: Node.js 20+.

```bash
npm install
npm run dev
```

Create a production build:

```bash
npm run build
```

## Important benchmark note

FPS values are model-based gameplay estimates, not measured results from launching the named games. The external catalog's CPU/GPU scores provide a better-informed relative performance signal, but they are not per-game FPS captures. The 1% low figure is a derived estimate, not a measured frame-time capture. The next benchmark milestone is to replace tier-based estimates with per-game, per-resolution source measurements and to record graphics presets, upscaling and ray tracing separately.

## Roadmap

- Expand the curated motherboard, RAM, storage, PSU, cooling and case inventory with real, source-backed product models.
- Add product photos and detailed component pages with source links.
- Improve physical compatibility (radiators, fan positions, connector count, PSU cable support, NVMe slots, BIOS version and RAM QVL).
- Add visual assembly stages: motherboard mounting, CPU/socket, RAM, M.2, GPU, cooler, cable routing and POST.
- Replace FPS estimates with per-game, per-resolution measurements from reputable benchmark datasets.
- Add benchmark presets, 1% lows, comparison history and measured dataset imports.
- Add mobile-friendly assembly controls.
