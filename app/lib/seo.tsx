export function JsonLd({ data }: { data: object }) {
	return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
export const faqLd = (items: { q: string; a: string }[]) => ({
	"@context": "https://schema.org",
	"@type": "FAQPage",
	mainEntity: items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
});

/** BreadcrumbList for a page. Items are [name, path] from the home page down; the last is the page itself. Must match the breadcrumb shown on the page. */
export const breadcrumbLd = (domain: string, items: [string, string][]) => ({
	"@context": "https://schema.org",
	"@type": "BreadcrumbList",
	itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `https://${domain}${path}` })),
});

/** Organization for the whole site. Based in India, serves customers in India (billed in rupees) and elsewhere (billed in US dollars): areaServed lists only IN; "worldwide" is said in visible text. */
export const orgLd = (site: { name: string; legalName: string; domain: string; addressLd?: object; supportEmail?: string; sameAs?: string[]; alternateName?: string[] }, description: string) => ({
	"@type": "Organization", "@id": `https://${site.domain}/#org`, name: site.name, legalName: site.legalName, url: `https://${site.domain}`, logo: `https://${site.domain}/logo.svg`, description, areaServed: "IN",
	...(site.addressLd ? { address: site.addressLd } : {}),
	...(site.sameAs?.length ? { sameAs: site.sameAs } : {}),
	...(site.alternateName?.length ? { alternateName: site.alternateName } : {}),
	...(site.supportEmail ? { contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: site.supportEmail} } : {}),
	// What the homepage says the product does, so a search for the brand and these terms finds the right thing.
	knowsAbout: ["building websites with AI agents", "online store software", "web apps and dashboards without code", "MCP server for stores and websites"],
});
/** SoftwareApplication with the Free plan only (price 0). No ratings or reviews: we have none to show. */
export const appLd = (site: { name: string; domain: string }, description: string) => ({
	"@type": "SoftwareApplication", name: site.name, applicationCategory: "BusinessApplication", operatingSystem: "Web", url: `https://${site.domain}`, description,
	offers: { "@type": "Offer", name: "Free plan", price: "0", priceCurrency: "USD" },
});
