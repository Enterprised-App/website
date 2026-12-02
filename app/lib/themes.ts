const files = import.meta.glob("../../content/themes/*.json", { eager: true, import: "default" }) as Record<string, Theme>;

export type Theme = {
	slug: string; name: string; tagline: string; category: string; bestFor: string; tags: string[]; exampleProducts: string[]; popularity: number; frameworks: string[]; price: "free" | "paid"; priceInr: number | null;
	styles: { name: string; colors: { bg: string; ink: string; accent: string }; fonts: string }[];
	sections: string[]; screenshots: { src: string; alt: string }[]; previewUrl: string;
	performance: { score: number; date: string } | null; version: string; updatedAt: string;
	changelog: { version: string; date: string; note: string }[];
};
export const themes = Object.values(files).sort((a, b) => b.popularity - a.popularity);
export const categories = ["Fashion", "Beauty", "Food", "Home and gifts", "Electronics", "General"];
export const getTheme = (slug: string) => themes.find((t) => t.slug === slug);

export const frameworks = [
	{ id: "nextjs", name: "Next.js", logo: "/frameworks/nextdotjs.svg" },
	{ id: "astro", name: "Astro", logo: "/frameworks/astro.svg" },
	{ id: "sveltekit", name: "Svelte", logo: "/frameworks/svelte.svg" },
	{ id: "react-router", name: "React Router", logo: "/frameworks/reactrouter.svg" },
];
