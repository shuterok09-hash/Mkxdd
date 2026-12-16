# RIGFORGE — PC Building Simulator

A browser-based PC building game built with React, TypeScript, Three.js and React Three Fiber.

## Current playable systems

- 3D PC showcase with mouse orbit and zoom. The preview updates its accent based on the selected graphics card.
- Real-world hardware catalogue: 126 CPUs, GPUs, motherboards, RAM kits, SSDs, PSUs and cases, plus three cooler options.
- Searchable component categories and one installed slot per component category.
- Build persistence in browser storage, including saved builds that can be reloaded or deleted.
- Compatibility checks for CPU socket, supported chipset, memory generation, PSU headroom, GPU length, motherboard/case form factor and cooler socket/height.
- Power draw estimate and suggested PSU wattage with overhead.
- FPS model across Cyberpunk 2077, Call of Duty: Warzone, Red Dead Redemption 2, Counter-Strike 2 and Hogwarts Legacy, with 1080p/1440p/4K and Low/High/Ultra settings.
- Average FPS and a clearly labelled modelled 1% low estimate.
- Saved build comparison.

## Hardware data and attribution

The 126 base hardware records are adapted from the **TechFuelHQ PC Builder Parts Dataset v2.1.1**, licensed under **Creative Commons Attribution 4.0 International (CC BY 4.0)**.

Attribution: TechFuelHQ PC Builder Parts Dataset (CC BY 4.0), https://techfuelhq.com/tools/pc-builder/

Original dataset: https://github.com/iBlessi/pc-builder-parts

The original dataset does not provide prices. RIGFORGE therefore uses clearly labelled **in-game balance values** for the prototype. They are not current retailer prices or purchase recommendations. The source records retain their verification dates and specification-page URLs where supplied.

The dataset's CC BY 4.0 license text is preserved at `licenses/TECHFUELHQ-CC-BY-4.0.txt`.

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

FPS values are model-based gameplay estimates, not measured results from launching the named games. The 1% low figure is a derived estimate, not a measured frame-time capture. The next benchmark milestone is to replace tier-based estimates with per-game, per-resolution source measurements and to record graphics presets, upscaling and ray tracing separately.

## Roadmap

- Expand the curated catalogue beyond the initial 126 records toward 1,000+ verified variants.
- Add licensed or manufacturer-hosted product photography for the catalogue cards.
- Add per-component detail pages and source links.
- Improve physical compatibility (radiators, fan positions, connector count, PSU cable support, NVMe slots and RAM QVL).
- Add visual assembly stages: motherboard mounting, CPU/socket, RAM, M.2, GPU, cooler, cable routing and POST.
- Add benchmark presets, 1% lows, comparison history and measured dataset imports.
- Add mobile-friendly assembly controls and deployment preview.
