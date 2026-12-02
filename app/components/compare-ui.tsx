import type { ReactNode } from "react";

// Styling modelled on getdeploying.com comparison pages: quiet tables in a bordered card, provider dots,
// big price figures with small detail lines, green ticks and grey dashes.
export const SHOPIFY = { name: "Shopify", logo: "/logos/shopify.svg", dot: "#7ab55c" };
export const ENT = { name: "Enterprised", logo: "/logos/enterprised.svg", dot: "#ff4f01" };

export function Heading({ title, sub }: { title: string; sub?: string }) {
	return (
		<div className="mb-5 mt-14">
			<h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
			{sub && <p className="mt-1 text-muted">{sub}</p>}
		</div>
	);
}

export function Dot({ color, children }: { color: string; children: ReactNode }) {
	return <span className="inline-flex items-center gap-1.5"><span aria-hidden className="size-2 rounded-full" style={{ background: color }} />{children}</span>;
}

export function Card({ children }: { children: ReactNode }) {
	return <div className="overflow-x-auto rounded-xl border border-neutral-200 bg-white" tabIndex={0} role="region" aria-label="Comparison table">{children}</div>;
}

export const Th = ({ children, right }: { children?: ReactNode; right?: boolean }) =>
	<th scope="col" className={`whitespace-nowrap bg-neutral-50 px-4 py-2.5 text-xs font-semibold text-neutral-500 ${right ? "text-right" : "text-left"}`}>{children}</th>;
export const Td = ({ children, right, className = "" }: { children?: ReactNode; right?: boolean; className?: string }) =>
	<td className={`border-t border-neutral-100 px-4 py-3 align-middle ${right ? "text-right" : ""} ${className}`}>{children}</td>;

export function Price({ value, unit = "/mo", detail }: { value: string; unit?: string; detail?: string }) {
	return (
		<div className="tabular min-w-[9rem]">
			<p><span className="text-xl font-semibold">{value}</span> <span className="text-xs text-neutral-500">{unit}</span></p>
			{detail && <p className="mt-0.5 text-xs text-neutral-500">{detail}</p>}
		</div>
	);
}

export const Tick = () => <svg role="img" aria-label="Yes" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>;
export const DashMark = () => <span role="img" aria-label="No" className="inline-block h-0.5 w-3 rounded bg-neutral-300" />;
export const NotChecked = () => <span className="text-xs text-neutral-400">Not verified</span>;

export function Logo({ src, name, size = 28 }: { src: string; name: string; size?: number }) {
	return <img src={src} alt={`${name} logo`} width={size} height={size} className="shrink-0" />;
}

export function Heads({ children }: { children: ReactNode }) {
	return <p className="mt-3 text-xs text-neutral-500"><b className="font-semibold">Heads up:</b> {children}</p>;
}
