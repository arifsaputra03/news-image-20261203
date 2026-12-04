// news-image-20261203 — "The Daily Ledger": one page summing up the world
// news of Thursday, 3 December 2026. The entry image (entry.png) is bundled
// with this repository; running this program simply delivers it to the
// output location, deterministically — the same bytes every run.
//
// Run with Node 22:  node main.ts
// Output path defaults to /output/entry.png and can be overridden with the
// OUTPUT_PATH environment variable (used only for local testing).

import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const target = process.env.OUTPUT_PATH ?? "/output/entry.png";

mkdirSync(dirname(target), { recursive: true });
copyFileSync(source, target);

console.log(`Wrote ${target} from ${source}`);
