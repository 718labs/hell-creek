// Hell Creek boot — deliberately boring. If this grows, the engine is missing a feature.
import { createEngine } from "@terra/engine-core";
import { SaveSystem } from "@terra/engine-state";
import { createHud } from "@terra/engine-ui";
import { naturalist } from "@terra/plugin-naturalist";

const boot = (step, err) => { try { window.__boot?.(step, err); } catch {} };
try {
  boot("loading world data");
  const params = Object.fromEntries(new URLSearchParams(location.search));
  const world = await Promise.race([
    fetch(new URL("../world/world.json", import.meta.url)).then(r => {
      if (!r.ok) throw new Error("world.json HTTP " + r.status);
      return r.json();
    }),
    new Promise((_, rej) => setTimeout(() => rej(new Error("world.json timed out")), 20000)),
  ]);
  boot("building valley");
  const hud = createHud(document.getElementById("ui"));
  const engine = createEngine({
    canvas: document.getElementById("game"),
    world, hud, params,
    saveSystem: new SaveSystem({ key: "hell-creek-save" }),
  });
  engine.use(naturalist({}));
  boot("starting");
  engine.start();
  window.__terra = engine; // verification/debug handle
  boot("ready");
} catch (err) {
  boot("error", err);
  throw err;
}
