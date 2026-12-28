// Hell Creek boot — deliberately boring. If this grows, the engine is missing a feature.
import { createEngine } from "@terra/engine-core";
import { SaveSystem } from "@terra/engine-state";
import { createHud } from "@terra/engine-ui";
import { naturalist } from "@terra/plugin-naturalist";

const params = Object.fromEntries(new URLSearchParams(location.search));
const world = await fetch(new URL("../world/world.json", import.meta.url)).then(r => r.json());
const hud = createHud(document.getElementById("ui"));
const engine = createEngine({
  canvas: document.getElementById("game"),
  world, hud, params,
  saveSystem: new SaveSystem({ key: "hell-creek-save" }),
});
engine.use(naturalist({}));
engine.start();
window.__terra = engine; // verification/debug handle
