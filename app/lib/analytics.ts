// Events go to Google Tag Manager's dataLayer; Consent Mode (root.tsx) keeps them cookieless until the visitor accepts.
// Props must never contain form text, emails or phones.
export function track(name: string, props?: Record<string, string | number>) {
	if (typeof window === "undefined" || localStorage.getItem("consent") !== "yes") return;
	((window as any).dataLayer ||= []).push({ event: name, ...props });
}
