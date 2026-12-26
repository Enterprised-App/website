// COD loss maths for /tools/cod-loss-calculator. Every input is the seller's own number; nothing here is a benchmark.
const num = (v: number) => (Number.isFinite(v) && v > 0 ? v : 0);
const pct = (v: number) => Math.min(100, num(v)) / 100;

export type CodInput = { orders: number; codShare: number; returnRate: number; forward: number; back: number; packaging: number; productLoss: number };

export function codLoss(i: CodInput) {
	const orders = num(i.orders), cod = orders * pct(i.codShare);
	const returned = cod * pct(i.returnRate);
	const deliveredCod = cod - returned;
	const delivered = orders - returned; // prepaid orders are counted as delivered
	const perReturn = num(i.forward) + num(i.back) + num(i.packaging) + num(i.productLoss);
	const loss = returned * perReturn;
	return { returned, deliveredCod, delivered, perReturn, loss, perDelivered: delivered > 0 ? loss / delivered : 0, perDeliveredCod: deliveredCod > 0 ? loss / deliveredCod : 0 };
}

