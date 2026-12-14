import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useRouteLoaderData } from "react-router";
import type { loader as rootLoader } from "../root";
import { site, nav, footerCols } from "../config/site";
import { Button, DiscordButton } from "./ui";
import ArrowFillButton from "./ui/arrow-fill-button";
import { Rail, RibbonEnd } from "./bits";
import { useMoney } from "../lib/currency";

export function Header() {
	const [open, setOpen] = useState(false);
	// The menu opens just under the header, wherever the header is (below the announcement bar until it scrolls away).
	const headerRef = useRef<HTMLElement>(null);
	const [menuTop, setMenuTop] = useState(64);
	const toggle = () => { setMenuTop(Math.max(0, headerRef.current?.getBoundingClientRect().bottom ?? 64)); setOpen(!open); };
	useEffect(() => {
		if (!open) return;
		const close = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
		document.body.style.overflow = "hidden"; // the page behind doesn't scroll under the menu
		window.addEventListener("keydown", close);
		return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", close); };
	}, [open]);
	// Once the bar scrolls away the navbar sticks to the top: square corners and no top border then.
	const [stuck, setStuck] = useState(false);
	useEffect(() => {
		const on = () => setStuck(window.scrollY > 40);
		on(); window.addEventListener("scroll", on, { passive: true });
		return () => window.removeEventListener("scroll", on);
	}, []);
	const money = useMoney();
	// The mobile menu sits outside <header>: the header's backdrop-blur makes it the containing block for fixed children,
	// which squashed the menu to the header's height (invisible).
	return (
		<>
		<div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 bg-[#e9dcfb] px-4 pb-7 pt-3 text-base">
			<p>{site.name} has a free plan: {money(0)} a month, with enough usage to test the platform</p>
			<a href={site.signupUrl} className="btn btn-light !px-4 !py-2 text-sm">Start free</a>
		</div>
		<header ref={headerRef} className={`sticky top-0 z-40 -mt-4 bg-white/95 backdrop-blur transition-[border-radius] ${stuck ? "" : "rounded-t-[28px] border-t border-black/10"}`}>
			<div className="wrap flex h-16 items-center justify-between gap-4">
				<Link to="/" className="flex items-center gap-2 font-display text-xl font-semibold"><img src="/logo.svg" alt="" width="32" height="32" />{site.name}</Link>
				<nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
					{nav.map((n) => <Link key={n.href} to={n.href} className="font-medium hover:text-accent-text">{n.label}</Link>)}
				</nav>
				<div className="hidden items-center gap-4 lg:flex">
					<ArrowFillButton href={site.demoUrl}>Live demo</ArrowFillButton>
					<Button href={site.loginUrl}>Log in</Button>
				</div>
				<button
					type="button"
					className="min-h-11 min-w-11 rounded-full border border-line lg:hidden"
					aria-label={open ? "Close menu" : "Open menu"}
					aria-expanded={open}
					aria-controls="mobile-menu"
					onClick={toggle}
				>
					<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden className="mx-auto">
						{open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
					</svg>
				</button>
			</div>
		</header>
			{open && (
				<nav id="mobile-menu" aria-label="Mobile" style={{ top: menuTop }} className="fixed inset-x-0 bottom-0 z-40 flex flex-col gap-2 overflow-auto bg-bg p-4 lg:hidden">
					{nav.map((n) => (
						<Link key={n.href} to={n.href} onClick={() => setOpen(false)} className="flex min-h-11 items-center text-2xl font-display">{n.label}</Link>
					))}
					<ArrowFillButton href={site.demoUrl}>Live demo</ArrowFillButton>
					<Button href={site.loginUrl}>Log in</Button>
				</nav>
			)}
		</>
	);
}

// Every page ends with the ribbon running into the footer. These pages draw their own ribbon ending (and pick a palette,
// see app.css); every other page gets the default brown one from the footer itself.
export const RIBBON_PAGES: Record<string, "brown" | "lilac" | "orange" | "purple"> = { "/": "brown", "/features": "orange", "/pricing": "lilac", "/templates": "purple" };

// Offered by both Razorpay and Cashfree checkouts.
const PAYMENT_LOGOS = [["upi", "UPI"], ["googlepay", "Google Pay"], ["phonepe", "PhonePe"], ["paytm", "Paytm"], ["amazonpay", "Amazon Pay"], ["visa", "Visa"], ["mastercard", "Mastercard"], ["rupay", "RuPay"], ["amex", "American Express"], ["dinersclub", "Diners Club"]];
const PAYMENT_TEXT = ["Net banking", "Wallets", "EMI", "Pay Later"];

export function Footer() {
	const { pathname } = useLocation();
	const india = useRouteLoaderData<typeof rootLoader>("root")?.india ?? true;
	// Per-page Markdown exists for the home page and every docs page.
	const md = pathname === "/" ? "/index.md" : pathname.startsWith("/docs/") ? `${pathname.replace(/\/$/, "")}.md` : null;
	const own = pathname in RIBBON_PAGES; // the page draws its own ribbon ending
	const a = "underline underline-offset-2 hover:text-ink";
	return (
		<>
			{!own && (
				<RibbonEnd title="Your online store, ready today" text="Start free on a subdomain. Charged per order, never a % of your sales. Questions? Ask us on Discord.">
					<Button href={site.signupUrl} size="lg">Start free</Button><DiscordButton size="lg" />
				</RibbonEnd>
			)}
			<div className="sheet-end relative bg-white">
				<Rail />
				<div className="px-4 pb-14 pt-6"><p className="mx-auto max-w-[960px] rounded-2xl bg-surface px-6 py-4 text-center text-sm text-muted">
					For agents: {md && <><a className={a} href={md}>this page as Markdown</a> at {md}, plus </>}
					<a className={a} href="/llms.txt">/llms.txt</a> and <a className={a} href="/AGENTS.md">/AGENTS.md</a>.
				</p></div>
			</div>
			<div className="footer-rings">
			<footer className={`relative bg-[var(--rib-1)] text-[var(--fg)] home-footer`}>
				<div className="wrap flex flex-wrap items-end justify-between gap-6 py-14">
					<div>
						<h2 className="text-2xl sm:text-3xl font-medium md:text-4xl">Start your website today</h2>
						<p className="mt-2 text-[var(--fg)]/70">An online store, a personal website with a blog, or a B2B lead website, on your own domain, with an admin your agents can use too.</p>
						<p className="mt-3 max-w-xl text-sm text-[var(--fg)]/60">{site.name} is an agentic platform for everyone: an admin panel, CMS and backend that also builds online stores, personal websites with a blog and B2B lead websites, with enquiry forms, analytics and an admin your agents can use. <a className="underline" href="/about">About us</a></p>
					</div>
					<div className="flex flex-wrap gap-3">
						<Button href={site.signupUrl} variant="primary">Start free</Button>
						<DiscordButton variant="secondary" />
					</div>
				</div>
				<div className="wrap grid grid-cols-2 gap-6 border-t border-[var(--fg)]/15 py-10 lg:grid-cols-4">
					{footerCols.map((c) => (
						<div key={c.title}>
							<h3 className="mb-3 text-[14px] font-medium text-[var(--fg)]/60">{c.title}</h3>
							<ul className="space-y-1.5">
								{c.links.map(([label, href]) => (
									<li key={label}>{/^https?:/.test(href) ? <a href={href} className="hover:underline">{label}</a> : <Link to={href} className="hover:underline">{label}</Link>}</li>
								))}
								{c.title === "Product" && india && <li><Link to="/in/gst" className="hover:underline">GST and invoices (India)</Link></li>}
							</ul>
						</div>
					))}
				</div>
				<ul aria-label="Payment methods" className="wrap flex flex-wrap gap-2 border-t border-[var(--fg)]/15 py-5">
					{PAYMENT_LOGOS.map(([file, name]) => (
						<li key={file} className="grid h-9 w-16 place-items-center rounded-md bg-white px-2"><img src={`/logos/${file}.svg`} alt={name} loading="lazy" className="max-h-5 w-full object-contain" /></li>
					))}
					{PAYMENT_TEXT.map((t) => <li key={t} className="grid h-9 place-items-center rounded-md bg-white px-3 text-xs font-semibold text-ink">{t}</li>)}
				</ul>
				<div className="wrap flex flex-wrap gap-3 border-t border-[var(--fg)]/15 py-5">
					{[["Razorpay", "https://rzp.io/rzp/H1ZX2aqo", "/logos/razorpay-partner.svg"], ["Cashfree", "https://merchant.cashfree.com/merchants/signup?referrer=partner&refCode=CFPGY768561", "/logos/cashfree-partner.png"]].map(([name, href, src]) => (
						<a key={name} href={href} target="_blank" rel="noopener sponsored"><img src={src} alt={`${name} partner`} width="151" height="44" loading="lazy" /></a>
					))}
				</div>
				<div className="wrap flex flex-wrap justify-between gap-2 border-t border-[var(--fg)]/15 py-5 text-sm text-[var(--fg)]/60">
					<p>© {new Date().getFullYear()} {site.legalName}{india ? ` · GSTIN ${site.gstin}` : ""} · {site.address}</p>
					<p className="flex flex-wrap gap-x-4"><Link to="/legal/privacy" className="hover:underline">Privacy</Link><Link to="/legal/terms" className="hover:underline">Terms</Link><Link to="/legal/refunds" className="hover:underline">Refunds</Link><span>{site.name} is run by {site.legalName}.</span></p>
				</div>
			</footer>
			</div>
		</>
	);
}
