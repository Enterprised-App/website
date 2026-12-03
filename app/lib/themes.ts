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
