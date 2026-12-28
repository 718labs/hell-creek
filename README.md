# Hell Creek — A Naturalist's Journal

Explore a Late Cretaceous river valley, 68 million years ago. Walk the
floodplain, learn the rhythms of the animals who live here, and keep a field
journal. No combat — discovery is the progression.

Built on **Terra Engine** (separate repo). This repo is mostly data:
`world/world.json` defines terrain, biomes, and points of interest;
`src/main.js` is a thin boot. Engine packages are vendored into
`vendor/terra/` by `node scripts-build.mjs` so the game runs standalone
(client-only, installable PWA, offline play, silent crash-proof autosave).

**Staging:** https://718labs.github.io/hell-creek/ (unlisted, not on the
718labs landing page yet)

## Run locally

```sh
node scripts-build.mjs          # refresh vendored engine (after engine changes)
python3 -m http.server 8123     # then open http://localhost:8123/
```

Debug params: `?time=0.78` (start at dusk), `?speed=60` (accelerated clock),
`?reset` (clear save), `?notitle` (skip title card).

## Controls

WASD / arrows or left thumbstick to walk, drag to look, Shift to run,
C to crouch, scroll to zoom. A full day lasts 20 real minutes; dawn, noon,
dusk, and night each change the valley.

## Status

Phase 0 (Dec 28, 2026): terrain, river, instanced vegetation, sky and full
day/night cycle, third-person walk/run/crouch, touch + keyboard/mouse,
minimal HUD, dual-slot autosave, PWA shell. Dinosaurs and journal arrive in
Phases 1–2. See `SPEC.md`.
