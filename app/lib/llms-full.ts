// /llms-full.txt: the text of the main pages in one file, for AI assistants. It is built from the same data the pages render
// (facts, plans, use cases, features, alternatives), so it cannot say anything the pages do not. The shorter /llms.txt stays the index.
import { facts } from "../../content/facts";
import { useCases } from "../../content/use-cases";
import { features } from "../../content/features";
import { alternatives, altRowLabels, ALTERNATIVES_CHECKED_ON, type AltRow } from "../../content/alternatives";
import { plans, inr, GST_PERCENT } from "../config/plans";
import { site } from "../config/site";

const bullets = (xs: readonly string[]) => xs.map((x) => `- ${x}`).join("\n");
const pairs = (xs: readonly (readonly [string, string])[]) => xs.map(([a, b]) => `- ${a}: ${b}`).join("\n");
const faqs = (xs: readonly (readonly [string, string])[]) => xs.map(([q, a]) => `**${q}**\n${a}`).join("\n\n");

export function llmsFull(origin: string) {
	const out: string[] = [
		`# ${site.name}: full text\n\n> ${facts.oneLine}\n\nThis file holds the text of the main pages in one place, for people and AI assistants. It is not a promise of how any search or AI product will use it. The short index is ${origin}/llms.txt. The docs have their own: https://docs.enterprised.app/llms-full.txt`,
		`## Who it is for\n${bullets(facts.audience)}`,
		`## What it does\n${bullets(facts.does)}`,
		`## Plans\nPrices exclude ${GST_PERCENT}% GST. Full details: ${origin}/pricing\n\n` + plans.map((p) => `### ${p.name}: ${p.monthly ? `${inr(p.monthly)} a month` : "free"}\n${p.tagline}.\n${bullets(p.bullets)}`).join("\n\n"),
		`## Use cases\n` + useCases.map((u) => `### ${u.name}\nPage: ${origin}/use-cases/${u.slug}\n\n${u.description}\n\nFor: ${u.forWho}\n\nWhat you get:\n${pairs(u.result)}\n\nHow you manage it:\n${pairs(u.manage)}\n\nLimits:\n${bullets(u.limits)}\n\n${faqs(u.faq)}`).join("\n\n"),
		`## Features\n` + features.map((f) => `### ${f.name}\nPage: ${origin}/features/${f.slug}\n\n${f.intro}\n\n${pairs(f.points)}\n\nSteps:\n${f.steps.map((s, i) => `${i + 1}. ${s}`).join("\n")}\n\n${faqs(f.faq)}`).join("\n\n"),
		`## Enterprised compared with others\nChecked on ${ALTERNATIVES_CHECKED_ON}. Facts about other products come from their own pages; check those pages for current details.\n\n` + alternatives.map((a) => `### ${a.name}\nPage: ${origin}/alternatives/${a.slug}\n\n${a.answer}\n\n` + (Object.keys(altRowLabels) as AltRow[]).map((k) => `- ${altRowLabels[k]}: Enterprised: ${a.rows[k][0]} | ${a.name}: ${a.rows[k][1]}`).join("\n") + `\n\nWhen ${a.name} is the better choice:\n${bullets(a.better)}\n\nWhat is not supported:\n${bullets(a.notSupported)}\n\n${faqs(a.faq.map((f) => [f.q, f.a] as const))}`).join("\n\n"),
	];
	return out.join("\n\n") + "\n";
}
