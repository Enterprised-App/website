const files = import.meta.glob("../../content/themes/*.json", { eager: true, import: "default" }) as Record<string, Theme>;

export type Theme = {
	slug: string; name: string; tagline: string; category: string; bestFor: string; tags: string[]; exampleProducts: string[]; popularity: number; price: "free" | "paid"; priceInr: number | null;
	styles: { name: string; colors: { bg: string; ink: string; accent: string }; fonts: string }[];
	sections: string[]; screenshots: { src: string; alt: string }[]; previewUrl: string;
	performance: { score: number; date: string } | null; version: string; updatedAt: string;
	changelog: { version: string; date: string; note: string }[];
};
export const themes = Object.values(files).sort((a, b) => b.popularity - a.popularity);
export const categories = ["Fashion", "Beauty", "Food", "Home and gifts", "Electronics", "General"];
export const getTheme = (slug: string) => themes.find((t) => t.slug === slug);
