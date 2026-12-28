// Vendor Terra Engine packages into the game so it runs standalone
// (GitHub Pages staging) with no workspace-only imports at runtime.
// Run after engine changes: node scripts-build.mjs
import { cpSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const here = dirname(fileURLToPath(import.meta.url));
const engine = join(here, "..", "terra-engine");
if (!existsSync(engine)) { console.error("terra-engine not found beside hell-creek"); process.exit(1); }
const pkgs = [
  ["packages/engine-core/src", "vendor/terra/engine-core"],
  ["packages/engine-state/src", "vendor/terra/engine-state"],
  ["packages/engine-ui/src", "vendor/terra/engine-ui"],
  ["packages/engine-entities/src", "vendor/terra/engine-entities"],
  ["plugins/plugin-naturalist/src", "vendor/terra/plugin-naturalist"],
];
for (const [src, dst] of pkgs) {
  mkdirSync(join(here, dst), { recursive: true });
  cpSync(join(engine, src), join(here, dst), { recursive: true });
  console.log("vendored", src, "->", dst);
}
