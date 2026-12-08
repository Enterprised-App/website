// Store themes, one JSON file each in content/themes. Every theme is a Cloudflare Worker from the Enterprised-App/themes repo.
const files = import.meta.glob("../../content/themes/*.json", { eager: true, import: "default" }) as Record<string, Theme>;

export type Theme = {
	slug: string; name: string; tagline: string; category: string; bestFor: string; tags: string[]; exampleProducts: string[]; popularity: number;
	price: "free" | "paid"; priceInr: number | null;
	sections: string[]; screenshots: { src: string; alt: string }[]; previewUrl: string;
	version: string; updatedAt: string; changelog: { version: string; date: string; note: string }[];
};
export const themes = Object.values(files).sort((a, b) => b.popularity - a.popularity);
export const categories = [...new Set(themes.map((t) => t.category))];
export const getTheme = (slug: string) => themes.find((t) => t.slug === slug);

/** The five template hubs. A template belongs to one by its category; email tools has none yet. */
export const GROUPS = {
	ecommerce: { name: "Ecommerce", title: "Free ecommerce templates", intro: "Online store templates with product pages, a cart and checkout. Pick one, open your store and change the look any time." },
	"b2b-catalogue": { name: "B2B catalogue", title: "B2B catalogue website templates", intro: "Catalogue and lead websites that collect enquiries instead of payments: a form, a WhatsApp button and a page for every service." },
	"email-tools": { name: "Email tools", title: "Email tools templates", intro: "Templates for email tools." },
	"docs-website": { name: "Docs website", title: "Documentation website templates", intro: "Documentation templates with a sidebar, search and a table of contents. Write pages in the admin and publish them as a docs site." },
	"personal-website": { name: "Personal website", title: "Personal website and portfolio templates", intro: "Portfolio and personal website templates with case studies, a blog and a contact form." },
} as const;
export type Group = keyof typeof GROUPS;
const B2B = ["Local services", "Professional services", "B2B and wholesale"];
export const groupOf = (t: Theme): Group => (t.category === "Documentation" ? "docs-website" : t.category === "Portfolio" ? "personal-website" : B2B.includes(t.category) ? "b2b-catalogue" : "ecommerce");
