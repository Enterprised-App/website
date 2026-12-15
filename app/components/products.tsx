import { useState } from "react";
import { Link } from "react-router";
import { BuildingStorefront, Buildings, ChevronRightMini, CreditCard, DocumentText, MagnifyingGlass, Phone, ReceiptPercent, ServerStack, Sparkles, SquaresPlus, Tag, TruckFast } from "@medusajs/icons";

const TABS = ["All", "Websites", "Selling", "Admin", "Developers"] as const;

// Each tile is a real page. All of them stay in the HTML, whichever tab is open, so search engines read every one.
const ITEMS = [
	["Websites", BuildingStorefront, "Online store", "/features", "A tax-ready store on your own domain, priced per order."],
	["Websites", DocumentText, "Personal website with a blog", "/personal-website/templates", "Your own pages and a blog, on your own domain."],
	["Websites", Buildings, "B2B lead website", "/b2b-catalogue/templates", "A page for every service and city, with an enquiry form."],
	["Selling", CreditCard, "Payments", "/features/payments", "Straight into your own Razorpay or Cashfree account."],
	["Selling", TruckFast, "Shipping", "/features/shipping", "Pincode checks, labels and tracking with Delhivery."],
	["Selling", ReceiptPercent, "GST invoices", "/in/gst", "HSN codes, tax split, credit notes and GSTR-1 export."],
	["Selling", Tag, "Coupons and referrals", "/features/coupons-and-referrals", "Offers by pincode, state, product or first order."],
	["Websites", MagnifyingGlass, "SEO", "/features/seo", "Sitemap, meta tags, product schema and a Merchant feed."],
	["Admin", SquaresPlus, "Dashboard", "/features/dashboard", "Orders as they arrive, arranged the way you like."],
	["Admin", Phone, "Android and iOS app", "/features/mobile-app", "Your own shopping app, ₹5,000 one-time."],
	["Developers", Sparkles, "Claude and MCP", "/features/claude-and-mcp", "Run orders, coupons and code from your agent."],
	["Developers", ServerStack, "Store API", "/features/store-api", "A headless API for apps and custom websites."],
] as const;

export function Products() {
	const [tab, setTab] = useState<(typeof TABS)[number]>("All");
	return (
		<section className="section wrap">
			<h2 className="text-balance text-center text-3xl font-medium md:text-5xl">The admin, and the site on top of it</h2>
			<p className="mx-auto mt-4 max-w-2xl text-center text-lg text-muted">An online store, a personal website with a blog or a B2B lead website, all on the same admin and backend.</p>
			<div className="mx-auto mt-8 flex w-fit max-w-full gap-1 overflow-x-auto rounded-full bg-(--surface) p-1.5">
				{TABS.map((t) => <button key={t} type="button" aria-pressed={tab === t} onClick={() => setTab(t)} className="cursor-pointer whitespace-nowrap rounded-full px-3 py-1.5 text-muted transition-colors hover:text-ink aria-pressed:bg-(--brand) aria-pressed:text-white md:px-5">{t}</button>)}
			</div>
			<ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-6">
				{ITEMS.map(([group, Icon, name, href, text]) => (
					<li key={name} hidden={tab !== "All" && tab !== group}>
						<Link to={href} className="group block">
							<span className="grid aspect-square place-items-center rounded-2xl bg-(--surface) text-muted transition-colors group-hover:bg-[#ffeadd] group-hover:text-(--accent)"><Icon className="size-12 md:size-14" /></span>
							<h3 className="mt-3 flex items-center gap-1 font-medium">{name}<ChevronRightMini className="shrink-0" /></h3>
							<p className="mt-1 text-[14px] leading-snug text-muted">{text}</p>
						</Link>
					</li>
				))}
			</ul>
		</section>
	);
}
