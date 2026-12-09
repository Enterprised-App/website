// Instagram posts (1080x1350) in the "minimal" (dark) and "ads" (beige) styles. Usage: node scripts/gen-instagram.mjs [outDir]
// Renders each slide with headless Chrome. Only say what the site says: prices from app/config/plans.ts, features from the home page.
import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { join } from "node:path";

const out = process.argv[2] ?? join(homedir(), "Downloads/enterprised-instagram/more");
const tmp = join(tmpdir(), "enterprised-ig");
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
mkdirSync(out, { recursive: true }); mkdirSync(tmp, { recursive: true });
copyFileSync("public/fonts/inter-latin.woff2", join(tmp, "inter.woff2"));
const logo = readFileSync("public/logo.svg", "utf8").replace(/width="800" height="741"/, 'width="64" height="60"');

const css = `@font-face{font-family:Inter;src:url(inter.woff2);font-weight:100 900}
*{box-sizing:border-box;margin:0}body{width:1080px;height:1350px;font-family:Inter,sans-serif;overflow:hidden}
.brand{display:flex;align-items:center;gap:20px;font-size:36px;font-weight:700;letter-spacing:-.03em}
.dark{background:#111111;color:#fff;padding:96px}.dark h1{font-size:140px;line-height:1.02;letter-spacing:-.05em;font-weight:800}
.dark h1 b{color:#ff4f01}.dark .sub{font-size:40px;margin-top:56px;letter-spacing:-.01em}.dark .fine{font-size:24px;margin-top:40px}
.dark .wrap{position:absolute;left:96px;right:96px;bottom:96px}
.beige{background:#f4f2f0;color:#111111;padding:96px;position:relative}
.beige svg.tex{position:absolute;inset:0;width:100%;height:100%;opacity:1}.beige>*{position:relative}
.beige h1{font-size:84px;line-height:1.15;letter-spacing:-.04em;font-weight:800;margin-top:150px}
.beige h1 mark{background:#ff4f01;color:#111111;padding:0 20px;margin-left:-20px}
.beige ul{list-style:none;padding:0;margin-top:80px}.beige li{display:flex;gap:24px;align-items:center;font-size:38px;margin-bottom:36px}
.beige li i{width:40px;height:40px;border-radius:50%;background:#111111;color:#f4f2f0;font-style:normal;font-size:24px;display:grid;place-items:center}
.btn{display:inline-block;background:#111111;color:#f4f2f0;font-size:36px;font-weight:700;padding:34px 46px;border-radius:12px;margin-top:30px}
.beige .fine{position:absolute;left:96px;right:96px;bottom:70px;font-size:24px;line-height:1.4}`;
const tex = `<svg class="tex"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 .55  0 0 0 0 .47  0 0 0 0 .35  0 0 0 1.4 -.2"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>`;

const dark = (h, sub, fine) => `<body class="dark"><div class="brand">${logo}Enterprised</div><div class="wrap"><h1>${h}</h1><p class="sub">${sub}</p><p class="fine">${fine}</p></div></body>`;
const beige = (h, items, fine) => `<body class="beige">${tex}<div class="brand">${logo}Enterprised</div><h1>${h}</h1><ul>${items.map((i) => `<li><i>✓</i>${i}</li>`).join("")}</ul><span class="btn">Get started</span><p class="fine">${fine}</p></body>`;

const slides = {
	"1-run-with-ai": dark("Run your store with <b>AI.</b>", "Ask Claude or Codex to change your products and theme.", "From your admin, or the tools you already use."),
	"2-badge-save": dark("Show a badge. Save <b>₹50</b> a month.", "“Built with Enterprised”, in your footer.", "On any paid plan. Before 18% GST."),
	"3-which-state": dark("Which state <b>pays</b> you most?", "Orders and revenue by state, in your dashboard.", "Revenue is what customers paid, not profit."),
	"4-free-themes": dark("Eight free <b>themes.</b>", "Preview them live. Built for Indian checkout.", "enterprised.app/themes"),
	"5-ai-search": dark("Be easy for <b>AI</b> to read.", "Structured data, llms.txt and an MCP server on every store.", "We can’t promise what an assistant will cite."),
	"6-ads-badge": beige("<mark>Save ₹50 a month</mark><br>with a footer badge.", ["A small “Built with Enterprised” badge", "On any paid plan", "Turn it off any time"], "₹50 off before GST. Plans from ₹599 a month + 18% GST. Gateway charges apply."),
	"7-ads-agentic": beige("<mark>Agentic commerce</mark><br>for Indian stores.", ["Ask Claude or Codex to edit your store", "GST, UPI and COD built in", "No percentage on your sales"], "Stores from ₹599 a month + 18% GST. Payment gateway charges apply."),
};
for (const [name, body] of Object.entries(slides)) {
	const f = join(tmp, `${name}.html`);
	writeFileSync(f, `<!doctype html><meta charset="utf-8"><style>${css}</style>${body}`);
	execFileSync(CHROME, ["--headless=new", "--hide-scrollbars", `--screenshot=${join(out, name + ".png")}`, "--window-size=1080,1350", "--force-device-scale-factor=1", `file://${f}`], { stdio: "ignore" });
	console.log(name);
}
