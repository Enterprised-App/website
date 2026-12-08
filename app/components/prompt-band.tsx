// A slow drift of small pictures, right to left: what you can ask your admin (or your agent) for, and the thing it makes.
// Tiles sit at uneven heights and sizes; each carries its request as a sticker across one corner. The row is shown twice and slid
// by half its length, so it loops without a jump and new tiles keep coming in from the right. Decorative mock-ups: the
// labels, cities and the one figure are sample content, not a real customer or result.
// Reusable on any page: <PromptBand /> fills its container's width.
import type { CSSProperties, ReactNode } from "react";

const INK = "#111111", ORANGE = "#ff4f01", PURPLE = "#ad54ff", LILAC = "#d9b3ff", SAND = "#f3efec", LINE = "#e6dfdb";
const SPECTRUM = `linear-gradient(135deg, ${LILAC} 0%, ${PURPLE} 38%, ${ORANGE} 78%, ${INK} 130%)`;
const SPECTRUM_BACK = `linear-gradient(315deg, ${LILAC} 0%, ${PURPLE} 45%, ${ORANGE} 100%)`;

const bar = (w: number, h = 6, color = LINE, extra?: CSSProperties) => <i style={{ display: "block", width: w, height: h, borderRadius: h, background: color, ...extra }} />;
const dots = (c = INK) => <span className="flex gap-1.5">{[c, LINE, LINE].map((x, i) => <i key={i} style={{ width: 8, height: 8, borderRadius: 8, background: x }} />)}</span>;

type Tile = { w: number; h: number; top: number; ground?: string; round?: number; ask: string; dot: string; stickerAt: "tl" | "br" | "bl"; art: ReactNode };

// Sample content only, kept deliberately vague: short labels, no real names or prices.
const row = (dot: string, title: string, sub: string) => (
	<div className="flex items-center gap-2 rounded-xl px-2.5 py-2" style={{ background: SAND }}>
		<i className="shrink-0" style={{ width: 20, height: 20, borderRadius: 20, background: dot }} />
		<div className="min-w-0"><p className="truncate text-[12px] font-medium leading-tight text-ink">{title}</p><p className="truncate text-[11px] leading-tight text-muted">{sub}</p></div>
	</div>
);

// `top` is how far down each tile sits (px): uneven on purpose.
const TILES: Tile[] = [
	{ w: 300, h: 200, top: 40, ground: SPECTRUM, ask: "Open an online store on my own domain", dot: ORANGE, stickerAt: "bl", art: <>
		<div className="flex items-center justify-between p-4 text-[12px] text-white/85"><span className="font-semibold text-white">Your store</span><span className="flex gap-3"><span>Shop</span><span>Cart</span></span></div>
		<img src="/logo.svg" alt="" width="54" height="50" className="absolute right-6 top-12 opacity-95" />
		<div className="absolute bottom-6 left-5"><p className="text-[24px] font-medium leading-tight text-white">New arrivals</p><span className="mt-3 inline-block rounded-full bg-white px-4 py-1.5 text-[12px] font-medium text-ink">Shop now</span></div></> },
	{ w: 170, h: 120, top: 250, ground: INK, ask: "Show this month's enquiries", dot: PURPLE, stickerAt: "tl", art: <>
		<div className="p-4 pt-6"><p className="text-[12px] leading-none text-white/60">New enquiries</p><p className="mt-2 text-[32px] font-medium leading-none tracking-tight text-white">48</p></div>
		<svg viewBox="0 0 140 40" className="absolute bottom-3 left-4 w-[138px]"><defs><linearGradient id="pb-line" x1="0" x2="1"><stop stopColor={LILAC} /><stop offset=".5" stopColor={PURPLE} /><stop offset="1" stopColor={ORANGE} /></linearGradient></defs><path d="M2 36 C16 34 24 28 38 30 S60 20 76 22 S100 10 116 12 S132 5 138 2" fill="none" stroke="url(#pb-line)" strokeWidth="3" strokeLinecap="round" /></svg></> },
	{ w: 150, h: 250, top: 0, ground: SAND, round: 26, ask: "Today's orders, on my phone", dot: LILAC, stickerAt: "br", art: <>
		<i className="absolute left-1/2 top-2.5 h-3.5 w-10 -translate-x-1/2 rounded-full" style={{ background: INK }} />
		<p className="mt-9 px-3.5 text-[14px] font-semibold leading-tight text-ink">Orders</p>
		<div className="mt-3 space-y-2 px-3">{[["#1042", "Paid", ORANGE], ["#1041", "Packed", PURPLE], ["#1040", "Shipped", LILAC]].map(([n, st, c]) => (
			<div key={n} className="flex items-center gap-2 rounded-xl bg-white px-2.5 py-2.5" style={{ boxShadow: `inset 0 0 0 1px ${LINE}` }}><i className="shrink-0" style={{ width: 11, height: 11, borderRadius: 11, background: c }} /><div><p className="text-[12px] font-medium leading-tight text-ink">{n}</p><p className="text-[11px] leading-tight text-muted">{st}</p></div></div>))}</div></> },
	{ w: 210, h: 100, top: 110, ask: "Change my theme colours", dot: INK, stickerAt: "tl", art: <>
		<p className="px-4 pt-6 text-[12px] font-medium text-ink">Colours</p>
		<div className="flex items-center gap-2.5 px-4 pt-2.5">{[INK, ORANGE, PURPLE, LILAC].map((c) => <i key={c} style={{ width: 38, height: 38, borderRadius: 13, background: c }} />)}</div></> },
	{ w: 240, h: 230, top: 70, ground: SAND, ask: "Add a page for every city we serve", dot: PURPLE, stickerAt: "bl", art: <>
		<div className="flex items-center justify-between p-4">{dots()}<span className="rounded-full bg-[#111111] px-3 py-1 text-[11px] font-medium text-white">Publish</span></div>
		<p className="px-5 text-[16px] font-medium leading-tight text-ink">City pages</p>
		<div className="mt-4 grid grid-cols-2 gap-2 px-5">{[["Pune", LILAC], ["Mumbai", "#fff"], ["Delhi", "#fff"], ["Jaipur", LILAC]].map(([c, bg]) => <span key={c} className="grid place-items-center rounded-[10px] text-[12px] font-medium text-ink" style={{ height: 34, background: bg, boxShadow: bg === "#fff" ? `inset 0 0 0 1px ${LINE}` : undefined }}>{c}</span>)}</div></> },
	{ w: 200, h: 195, top: 250, ask: "Reply to the new quote requests", dot: ORANGE, stickerAt: "br", art: <>
		<p className="px-3 pt-3 text-[12px] font-medium text-ink">Enquiries</p>
		<div className="space-y-1.5 p-3 pt-2">{row(ORANGE, "Quote request", "Pune")}{row(PURPLE, "Bulk order", "Surat")}{row(LILAC, "Site visit", "Delhi")}</div></> },
	{ w: 210, h: 170, top: 20, ground: INK, ask: "Let Claude draft the replies", dot: LILAC, stickerAt: "tl", art: <>
		<div className="flex items-center justify-between p-4">{dots("#fff")}<span className="text-[11px] text-white/60">Draft reply</span></div>
		<p className="px-4 text-[13px] leading-snug text-white/90">Thanks for your enquiry. Here is your quote.</p>
		<span className="absolute bottom-4 left-4 rounded-full px-4 py-1.5 text-[12px] font-medium text-white" style={{ background: SPECTRUM_BACK }}>Send reply</span></> },
	{ w: 190, h: 150, top: 230, ask: "Send customers their invoice with GST", dot: PURPLE, stickerAt: "bl", art: <>
		<div className="p-4 text-[12px] text-ink"><p className="text-[14px] font-semibold">Invoice</p>
			<div className="mt-3 space-y-2">{[["Items", 70], ["GST", 40]].map(([l, w]) => <div key={l} className="flex items-center justify-between"><span className="text-muted">{l}</span>{bar(Number(w), 6)}</div>)}
				<div className="flex items-center justify-between border-t pt-2 font-semibold" style={{ borderColor: LINE }}><span>Total</span>{bar(56, 8, ORANGE)}</div></div></div></> },
	{ w: 230, h: 120, top: 100, ground: SPECTRUM_BACK, ask: "Print a shipping label", dot: INK, stickerAt: "br", art: <>
		<div className="absolute left-5 top-4 text-white"><p className="text-[11px] uppercase tracking-wide text-white/75">Ship to</p><p className="mt-1 text-[14px] font-semibold leading-tight">Customer name</p><p className="text-[12px] text-white/85">City</p></div>
		<div className="absolute bottom-4 right-5 flex gap-[3px]">{[10, 16, 8, 18, 12, 16, 9, 14, 18, 10].map((h, k) => <i key={k} style={{ width: 3, height: h, background: "#fff", opacity: 0.9 }} />)}</div></> },
];

const GAP = 44; // between tiles
const stickerPos = { tl: "-top-3 left-3", bl: "-bottom-3 left-4", br: "-bottom-3 left-8" };

function TileView({ t }: { t: Tile }) {
	return (
		<div className="relative shrink-0 transition-transform duration-300 hover:-translate-y-1" style={{ width: t.w, height: t.h, marginTop: t.top }}>
			<div className="absolute inset-0 overflow-hidden" style={{ background: t.ground ?? "#fff", borderRadius: t.round ?? 16, boxShadow: t.ground ? undefined : `inset 0 0 0 1px ${LINE}` }}>{t.art}</div>
			<p className={`absolute ${stickerPos[t.stickerAt]} z-10 flex w-max items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-2.5 py-1.5 text-[12.5px] leading-tight text-ink shadow-[0_1px_2px_rgba(59,43,43,.14),0_0_0_1px_#e6dfdb]`}><i className="size-2 shrink-0 rounded-full" style={{ background: t.dot }} /><span>{t.ask}</span></p>
		</div>
	);
}

export function PromptBand({ className = "" }: { className?: string }) {
	// The first row is real; the copy is hidden from screen readers. Both are the same width, so -50% lands exactly on the start again.
	const row = (hidden: boolean) => <div aria-hidden={hidden || undefined} className="flex shrink-0 items-start pr-[44px]" style={{ gap: GAP }}>{TILES.map((t) => <TileView key={t.ask} t={t} />)}</div>;
	return (
		<div className={`relative h-[440px] w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_7%,#000_93%,transparent)] max-md:h-[420px] ${className}`} role="img" aria-label="Examples of requests to an Enterprised admin and the pages, inboxes and stores they produce">
			<div className="absolute left-0 top-3 origin-top-left scale-[.86]"><div className="prompt-drift flex w-max">{row(false)}{row(true)}</div></div>
		</div>
	);
}
