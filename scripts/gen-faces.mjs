// Draws the landing page's faces into public/faces/*.svg with @blobz/avatar-core (MIT, https://github.com/lirena00/blobz).
// The seeds are arbitrary words, not people. Run: node scripts/gen-faces.mjs
import { createAvatar } from "@blobz/avatar-core";
import { mkdirSync, writeFileSync } from "node:fs";

// [tile tint, body colour]: the card tints and logo colours from DESIGN.md
const PALETTES = [["#f3e8ff", "#ad54ff"], ["#ffeadd", "#ff4f01"], ["#f6f4f2", "#3a292b"], ["#f1ebe6", "#d9b3ff"]];
const SEEDS = ["harbour", "lantern", "monsoon", "saffron", "kite", "chai", "marigold", "river", "tiffin"];
mkdirSync("public/faces", { recursive: true });
SEEDS.forEach((name, i) => writeFileSync(`public/faces/${i + 1}.svg`, createAvatar({ name, palette: PALETTES[i % PALETTES.length], frame: "circle" }).svg));
console.log(`${SEEDS.length} faces written to public/faces`);
