// CI check: fails if a docs page was not reviewed in 180 days, or an internal /docs link is broken.
import fs from "node:fs";
import path from "node:path";
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const files = walk("content/docs").filter((f) => f.endsWith(".md"));
const slugs = new Set(files.map((f) => f.replace("content/docs/", "").replace(/\.md$/, "")));
let bad = 0;
for (const f of files) {
	const s = fs.readFileSync(f, "utf8");
	const d = s.match(/lastReviewed: (\S+)/)?.[1];
	if (!d || (Date.now() - Date.parse(d)) / 864e5 > 180) { console.error(`STALE ${f}`); bad++; }
	for (const m of s.matchAll(/\]\(\/docs\/([^)#]+)\)/g)) if (!slugs.has(m[1]) && !["changelog"].includes(m[1])) { console.error(`BROKEN ${f} -> /docs/${m[1]}`); bad++; }
}
console.log(`${files.length} docs checked, ${bad} problems`);
process.exit(bad ? 1 : 0);
