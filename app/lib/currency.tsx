// Prices are written in ₹ in config/plans.ts. Other currencies are worked out from them: ₹ ÷ rate × parity.
// shortcut: rates and parity are set by hand, so review them each quarter (see PRICES_CHECKED_ON in config/plans.ts).
import { createContext, useContext, useState } from "react";
import { inr } from "../config/plans";

export type Cur = "INR" | "USD" | "EUR" | "GBP";
export const CURS: Cur[] = ["INR", "USD", "EUR", "GBP"];
export const LABEL: Record<Cur, string> = { INR: "₹ INR", USD: "$ USD", EUR: "€ EUR", GBP: "£ GBP" };
// ₹ per 1 unit, and how much dearer than the straight conversion (a little more outside India, for price parity).
export const FX: Record<Exclude<Cur, "INR">, { rate: number; parity: number; locale: string }> = {
	USD: { rate: 85, parity: 1.4, locale: "en-US" }, EUR: { rate: 92, parity: 1.4, locale: "en-IE" }, GBP: { rate: 108, parity: 1.4, locale: "en-GB" },
};
const EURO = "AT BE HR CY EE FI FR DE GR IE IT LV LT LU MT NL PT SK SI ES".split(" ");

export const curOf = (country?: string | null): Cur => (!country || country === "IN" ? "INR" : country === "GB" ? "GBP" : EURO.includes(country) ? "EUR" : "USD");

/** Whether to show India-only content (GST): the visitor is in India, or Cloudflare could not tell (like the currency default). */
export const indiaOf = (request: Request) => { const c = (request as { cf?: { country?: string } }).cf?.country; return !c || c === "IN"; };

/** The visitor's currency: their saved choice, else the one for their country (Cloudflare gives it). */
export function pickCurrency(request: Request): Cur {
	const saved = /(?:^|; )cur=(INR|USD|EUR|GBP)/.exec(request.headers.get("cookie") ?? "")?.[1] as Cur | undefined;
	return saved ?? curOf((request as { cf?: { country?: string } }).cf?.country);
}

export function format(amountInr: number, cur: Cur) {
	if (cur === "INR") return inr(amountInr);
	const { rate, parity, locale } = FX[cur];
	const v = (amountInr / rate) * parity;
	const whole = v >= 5 ? Math.round(v) : Math.round(v * 100) / 100; // ₹2 an order becomes $0.03, a ₹599 plan becomes $10
	return new Intl.NumberFormat(locale, { style: "currency", currency: cur, minimumFractionDigits: Number.isInteger(whole) ? 0 : 2 }).format(whole);
}

const Ctx = createContext<{ cur: Cur; set: (c: Cur) => void }>({ cur: "INR", set: () => {} });
export function CurrencyProvider({ initial, children }: { initial: Cur; children: React.ReactNode }) {
	const [cur, setCur] = useState(initial);
	const set = (c: Cur) => { setCur(c); document.cookie = `cur=${c}; path=/; max-age=31536000; samesite=lax`; };
	return <Ctx.Provider value={{ cur, set }}>{children}</Ctx.Provider>;
}
export const useCurrency = () => useContext(Ctx);
/** money(₹ amount) in the visitor's currency. */
export function useMoney() { const { cur } = useCurrency(); return (n: number) => format(n, cur); }

export function CurrencySwitch({ className = "" }: { className?: string }) {
	const { cur, set } = useCurrency();
	return (
		<select aria-label="Currency" value={cur} onChange={(e) => set(e.target.value as Cur)} className={`cursor-pointer rounded-full border border-line bg-transparent px-3 py-1.5 text-sm font-medium ${className}`}>
			{CURS.map((c) => <option key={c} value={c}>{LABEL[c]}</option>)}
		</select>
	);
}
