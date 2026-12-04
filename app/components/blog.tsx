import type { ReactNode } from "react";
import { site } from "../config/site";
import { Calculator } from "./calculator";
import { PlanCards } from "./pricing";
import { Button, DiscordButton } from "./ui";

// Cover art for a post, drawn in code (sharp at any size, nothing to upload): a tinted card with the ribbon snaking
// across it and the logo at its head, plus a topic label. The tint and the snake's shape come from the slug, so every
// post looks different but stays the same between visits. The ribbon draws itself in once (.cover-draw in app.css).
const TINTS = ["#f3e8ff", "#ffeadd", "#f1ebe6", "#f6f4f2"];
const SNAKES = [
	"M-40 250 H220 C300 250 300 120 380 120 H560 C640 120 640 330 720 330 H860",
	"M-40 120 H160 C240 120 240 300 320 300 H500 C580 300 580 160 660 160 H860",
	"M-40 300 C120 300 140 110 300 110 S480 300 620 300 S740 140 860 140",
	"M-40 180 H260 C330 180 330 320 400 320 H600 C680 320 680 110 760 110 H860",
];
const BAND = [["#d9b3ff", 64], ["#ad54ff", 48], ["#ff4f01", 32], ["#3a292b", 16]] as const;
const TOPICS: [RegExp, string][] = [
	[/gst|tax/i, "GST"], [/seo|sitemap|schema|robots|google|chatgpt|meta/i, "SEO"], [/shopify/i, "Shopify alternatives"],
	[/cod|cash on delivery|shipping|dropship/i, "Shipping"], [/razorpay|cashfree|payment/i, "Payments"], [/coupon/i, "Marketing"],
	[/b2b/i, "B2B"], [/cost|free|cheap|price/i, "Costs"], [/builder|platform|wordpress|website|development/i, "Building a store"],
];
const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
export const topicOf = (title: string) => TOPICS.find(([r]) => r.test(title))?.[1] ?? "Guide";

export function PostCover({ slug, title, minutes, big }: { slug: string; title: string; minutes?: number; big?: boolean }) {
	const h = hash(slug), d = SNAKES[h % SNAKES.length];
	return (
		<div className="relative aspect-[1200/630] overflow-hidden rounded-card select-none" style={{ background: TINTS[h % TINTS.length] }} aria-hidden>
			<svg viewBox="0 0 800 420" className="cover-draw absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
				{BAND.map(([c, w]) => <path key={c} d={d} fill="none" stroke={c} strokeWidth={w} />)}
			</svg>
			<span className={`absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 font-medium ${big ? "text-sm" : "text-xs"}`}>{topicOf(title)}</span>
			{minutes && <span className={`absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-muted ${big ? "text-sm" : "text-xs"}`}>{minutes} min read</span>}
			<span className={`absolute bottom-4 right-4 grid place-items-center rounded-full bg-white shadow-[0_2px_10px_rgba(0,0,0,0.15)] ${big ? "size-14" : "size-10"}`}><img src="/logo.svg" alt="" className={big ? "size-8" : "size-6"} /></span>
		</div>
	);
}

// The in-article sign-up block: start free or sign in without leaving the page.
export function PostCta({ children }: { children?: ReactNode }) {
	return (
		<aside className="my-10 flex flex-col items-start gap-4 rounded-card bg-[var(--panel)] p-6 sm:flex-row sm:items-center sm:justify-between md:p-8">
			<div className="flex items-center gap-4">
				<span className="grid size-12 shrink-0 place-items-center rounded-full bg-white"><img src="/logo.svg" alt="" className="size-7" /></span>
				<div><p className="!my-0 text-xl font-semibold md:text-2xl">{children ?? "Start your online store free"}</p><p className="!my-1 text-base text-muted">Free for 25 orders a month. Charged per order after that, never a % of your sales.</p></div>
			</div>
			<div className="flex shrink-0 flex-wrap gap-2"><Button href={site.signupUrl}>Start free</Button><Button href={site.loginUrl} variant="secondary">Sign in</Button></div>
		</aside>
	);
}

// <div data-embed="…"></div> in a post's Markdown becomes one of these.
export const EMBEDS: Record<string, () => ReactNode> = {
	cta: () => <PostCta />,
	calculator: () => <div className="embed my-10 text-base"><Calculator stacked /></div>,
	plans: () => <div className="embed my-10 text-base"><PlanCards /></div>,
	discord: () => <div className="my-8"><DiscordButton /></div>,
};
