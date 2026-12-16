# RIGFORGE — PC Building Simulator

A browser-based PC building game prototype built with React, TypeScript, Three.js and React Three Fiber.

## Features in the current prototype

- Interactive 3D PC case preview (drag to rotate, scroll to zoom).
- Hardware catalog with CPU, GPU, motherboard, RAM, storage, PSU, case and cooling categories.
- Install parts into a build and see the configuration update immediately.
- Estimated component cost and power draw.
- Basic compatibility checks for CPU socket, memory type and PSU capacity.
- A lightweight FPS estimation model across several games and resolutions.
- Save build snapshots and compare the saved configurations.

## Run locally

Requirements: Node.js 20+.

```bash
npm install
npm run dev
```

Create a production build with:

```bash
npm run build
```

## Important note about benchmark values

FPS figures are model-based estimates for the prototype, not results from running the actual games. They are intentionally labelled as estimates in the interface. A future benchmark data layer should use sourced CPU/GPU benchmark records, game settings, quality presets and per-resolution measurements.

## Roadmap

- Expand the hardware dataset to 1,000+ components.
- Add manufacturer product photography and detailed component pages.
- Improve physical compatibility (form factor, clearances, connectors, cooler support and power headroom).
- Build a richer assembly mode with selectable installation points.
- Add benchmark presets, 1% lows, comparison charts and saved build persistence.
