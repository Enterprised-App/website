// Cookieless analytics (Plausible-compatible). Props must never contain form text, emails or phones.
export function track(name: string, props?: Record<string, string | number>) {
	if (typeof window === "undefined" || localStorage.getItem("consent") !== "yes") return;
	(window as any).plausible?.(name, { props });
}
