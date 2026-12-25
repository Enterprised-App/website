// Builds app/lib/llms-full.ts and checks it: every page is in it, plan prices match plans.ts, and nothing unconfirmed leaks out.
import { build } from "esbuild";
import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
import { writeFileSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const dir = mkdtempSync(join(tmpdir(), "llms-"));
const outfile = join(dir, "llms-full.mjs");
await build({ entryPoints: ["app/lib/llms-full.ts"], bundle: true, format: "esm", platform: "node", outfile, logLevel: "silent" });
const { llmsFull } = await import(pathToFileURL(outfile).href);
const { useCases } = await import(pathToFileURL((await build({ entryPoints: ["content/use-cases.ts"], bundle: true, format: "esm", platform: "node", outfile: join(dir, "uc.mjs"), logLevel: "silent" }), join(dir, "uc.mjs"))).href);
const { features } = await import(pathToFileURL((await build({ entryPoints: ["content/features.ts"], bundle: true, format: "esm", platform: "node", outfile: join(dir, "f.mjs"), logLevel: "silent" }), join(dir, "f.mjs"))).href);
const { alternatives } = await import(pathToFileURL((await build({ entryPoints: ["content/alternatives.ts"], bundle: true, format: "esm", platform: "node", outfile: join(dir, "a.mjs"), logLevel: "silent" }), join(dir, "a.mjs"))).href);
const { plans, inr } = await import(pathToFileURL((await build({ entryPoints: ["app/config/plans.ts"], bundle: true, format: "esm", platform: "node", outfile: join(dir, "p.mjs"), logLevel: "silent" }), join(dir, "p.mjs"))).href);

const text = llmsFull("https://enterprised.app");
const problems = [];
const need = (cond, msg) => { if (!cond) problems.push(msg); };
for (const u of useCases) need(text.includes(`/use-cases/${u.slug}`) && text.includes(u.name), `use case ${u.slug} is missing`);
for (const f of features) need(text.includes(`/features/${f.slug}`), `feature ${f.slug} is missing`);
for (const a of alternatives) need(text.includes(`/alternatives/${a.slug}`), `alternative ${a.slug} is missing`);
for (const p of plans) need(text.includes(p.monthly ? `${inr(p.monthly)} a month` : "free"), `plan ${p.id} price is missing`);
need(!/\[CONFIRM/i.test(text), "an unconfirmed marker leaked into the file");
need(!/undefined|\[object Object\]/.test(text), "a field printed as undefined");
need(text.startsWith("# Enterprised: full text"), "wrong heading");
need(text.length > 5000 && text.length < 600_000, `unexpected size ${text.length}`);
writeFileSync(join(dir, "out.txt"), text);
if (problems.length) { console.error(problems.join("\n")); process.exit(1); }
console.log(`llms-full.txt ok: ${text.length} characters, ${useCases.length} use cases, ${features.length} features, ${alternatives.length} alternatives, ${plans.length} plans`);
