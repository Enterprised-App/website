// Home hero illustration: the three things you own with Enterprised (your dashboard, your payment gateway, your domain)
// as board columns, with the people and tools working on them as floating name pills. Decorative; the hero text says it all.
// Inline SVG so the text uses the site's font.

const INK = "#3B2B2B";
const ROW = "#F3EFEC";
const LINE = "#E6DFDB";

type Row = { y: number; h?: number; label?: string; value?: string; tone?: string };

function Column({ x, title, rows }: { x: number; title: string; rows: Row[] }) {
	return (
		<g>
			<rect x={x} y="80" width="420" height="992" rx="32" fill="white" stroke={LINE} strokeWidth="3" />
			<text x={x + 48} y="190" fill={INK} fontSize="60" fontWeight="500">{title}</text>
			{rows.map((r) => (
				<g key={r.y}>
					<rect x={x + 16} y={r.y} width="388" height={r.h ?? 72} rx="16" fill={r.tone ?? ROW} />
					{r.label && <text x={x + 44} y={r.y + 46} fill={INK} fillOpacity="0.8" fontSize="30">{r.label}</text>}
					{r.value && <text x={x + 376} y={r.y + 46} fill={INK} fontSize="30" fontWeight="600" textAnchor="end">{r.value}</text>}
				</g>
			))}
		</g>
	);
}

function Dashed({ x }: { x: number }) {
	return (
		<g>
			<rect x={x} y="80" width="420" height="992" rx="32" fill="white" fillOpacity="0.5" />
			<rect x={x + 2} y="82" width="416" height="988" rx="30" fill="none" stroke={INK} strokeOpacity="0.5" strokeWidth="4" strokeDasharray="12 12" />
		</g>
	);
}

/** A floating name pill: avatar circle with a glyph, a name and a role. */
function Pill({ x, y, rotate, width = 460, color, glyph, name, role }: { x: number; y: number; rotate: number; width?: number; color: string; glyph: React.ReactNode; name: string; role: string }) {
	return (
		<g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(1.4)`} filter="url(#hb-pill)">
			<rect width={width} height="130" rx="65" fill="white" stroke={INK} strokeOpacity="0.1" strokeWidth="2.5" />
			<circle cx="65" cy="65" r="52" fill={color} />
			<g transform="translate(65, 65)">{glyph}</g>
			<text x="135" y="57" fill={INK} fontSize="40" fontWeight="500">{name}</text>
			<text x="135" y="97" fill={INK} fillOpacity="0.55" fontSize="32">{role}</text>
		</g>
	);
}

/** A cursor; flip it to point the other way. */
function Pointer({ x, y, flip }: { x: number; y: number; flip?: boolean }) {
	return (
		<g transform={`translate(${x}, ${y}) scale(${flip ? -1.76 : 1.76}, 1.76)`} filter="url(#hb-pointer)">
			<path d="M9.88 23.71 52.59 3.87 42.43 49.85 31.1 30.63 9.88 23.71Z" fill="#222" stroke="white" strokeWidth="3.7" strokeLinejoin="round" />
		</g>
	);
}

const glyph = { fill: "none", stroke: INK, strokeWidth: 5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export function HeroBoard({ className = "" }: { className?: string }) {
	return (
		<svg viewBox="0 0 2228 1152" className={`pointer-events-none select-none ${className}`} role="img" aria-label="Your Enterprised dashboard, your own payment gateway and your own domain, side by side" style={{ fontFamily: "inherit" }}>
			<Column x={0} title="Dashboard" rows={[
				{ y: 264, label: "Orders today", value: "12" },
				{ y: 376, label: "Products", value: "48" },
				{ y: 488, label: "Customers", value: "1,204" },
				{ y: 600, label: "GST invoices", value: "Auto" },
				{ y: 712, h: 192, label: "This week", value: "₹86,400" },
			]} />
			<Dashed x={452} />
			<Column x={904} title="Payments" rows={[
				{ y: 264, h: 192, label: "Settled", value: "₹12,499", tone: "#E8F3EE" },
				{ y: 496, label: "Razorpay", value: "Connected" },
				{ y: 608, label: "Platform fee", value: "₹0" },
			]} />
			<Column x={1356} title="Domain" rows={[
				{ y: 264, h: 192, label: "yourbrand.in", value: "Live" , tone: "#EEF0FA" },
				{ y: 496, label: "SSL", value: "On" },
				{ y: 608, label: "DNS", value: "Connected" },
				{ y: 720, h: 192, label: "Store pages", value: "Fast" },
				{ y: 952, label: "Subdomain", value: "Free" },
			]} />
			<Dashed x={1808} />

			<Pill x={50} y={310} rotate={-3} color="#FFC0AC" name="You" role="Store owner"
				glyph={<g {...glyph}><circle cx="0" cy="-10" r="12" /><path d="M-22 26c2-14 11-20 22-20s20 6 22 20" /></g>} />
			<Pointer x={248} y={488} />

			<Pill x={560} y={470} rotate={-1.5} width={480} color="#BFD8FF" name="Razorpay" role="Your gateway"
				glyph={<text x="0" y="17" textAnchor="middle" fontSize="52" fontWeight="600" fill={INK}>₹</text>} />
			<Pointer x={950} y={640} flip />

			<Pill x={1340} y={300} rotate={2} width={500} color="#D4C5E2" name="yourbrand.in" role="Your domain"
				glyph={<g {...glyph}><circle r="22" /><path d="M-22 0h44M0-22c-10 12-10 32 0 44M0-22c10 12 10 32 0 44" /></g>} />
			<Pointer x={1560} y={470} />

			<Pill x={1540} y={600} rotate={2} color="#F4C7B5" name="Claude" role="Assistant"
				glyph={<g {...glyph}><path d="M0-24v48M-24 0h48M-17-17l34 34M17-17l-34 34" /></g>} />
			<Pointer x={1890} y={770} />

			<Pill x={900} y={790} rotate={-2} width={500} color="#B8E0D2" name="Customer" role="Paying by UPI"
				glyph={<g {...glyph}><path d="M-22-14h44l-6 26h-32z" /><circle cx="-12" cy="22" r="3" /><circle cx="12" cy="22" r="3" /></g>} />
			<Pointer x={1290} y={958} flip />

			<defs>
				<filter id="hb-pill" x="-50" y="-40" width="800" height="300" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
					<feDropShadow dx="4" dy="8" stdDeviation="18" floodColor="#3B2B2B" floodOpacity="0.12" />
				</filter>
				<filter id="hb-pointer" x="-6" y="-4" width="70" height="72" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
					<feDropShadow dx="-2" dy="4" stdDeviation="3" floodColor="#000" floodOpacity="0.37" />
				</filter>
			</defs>
		</svg>
	);
}
