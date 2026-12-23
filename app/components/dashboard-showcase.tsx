// A picture of the product: an agent chat beside a dashboard it just built. Everything in it is example data.
const NAV = ["Home", "Enquiries", "Bookings", "Clients", "Pages", "Payments"];
const ROWS: [string, string, string, string][] = [
	["Mon 10:00", "Biscuit", "Full groom · Anita", "Confirmed"],
	["Mon 14:30", "Mochi", "Nail trim · Rahul", "Confirmed"],
	["Tue 11:00", "Pepper", "Bath and brush · Meera", "Confirmed"],
	["Wed 09:30", "Luna", "Full groom · Kabir", "Waiting"],
	["Thu 16:00", "Gizmo", "Puppy intro · Isha", "Waiting"],
];
const DAYS = [5, 8, 6, 9, 7, 3, 0]; // bookings a day, for the little chart
const Bubble = ({ me, children }: { me?: boolean; children: React.ReactNode }) => (
	<div className={`max-w-[88%] rounded-2xl px-4 py-2.5 text-[14px] leading-snug ${me ? "ml-auto bg-[#2a14c4] text-white" : "bg-white text-ink ring-1 ring-black/5"}`}>{children}</div>
);

export function DashboardShowcase() {
	return (
		<section className="wrap w-full max-w-[1180px]" aria-label="An agent builds a bookings dashboard">
			<div className="rounded-[28px] bg-[#3a14e0] p-3 sm:p-5 md:p-7">
				<div className="grid gap-3 overflow-hidden rounded-[22px] bg-white p-3 md:grid-cols-[minmax(0,.9fr)_minmax(0,1.6fr)]" aria-hidden>
					{/* the agent */}
					<div className="flex flex-col gap-3 rounded-2xl bg-[#f3f1ff] p-4">
						<div className="flex items-center gap-2 text-[15px] font-semibold"><span className="grid size-7 place-items-center rounded-full bg-white ring-1 ring-black/10"><img src="/claude.svg" alt="" width="16" height="16" /></span>Your agent</div>
						<Bubble>12 new enquiries came in this week. Want a way for people to book?</Bubble>
						<Bubble me>Yes. Add a Bookings dashboard with this week's bookings, and a booking form on my site.</Bubble>
						<Bubble>Done. Bookings has a form, a list, a count and a chart.</Bubble>
						<div className="flex items-center gap-3 rounded-2xl bg-white p-3 ring-1 ring-black/5">
							<span className="grid size-9 place-items-center rounded-xl bg-[#3a14e0] text-[13px] font-semibold text-white">P&amp;C</span>
							<div className="text-[14px] leading-tight"><div className="font-semibold">Paws &amp; Co</div><div className="text-muted">Bookings · Clients · Enquiries</div></div>
						</div>
						<div className="mt-auto rounded-full bg-white px-4 py-2.5 text-[14px] text-muted ring-1 ring-black/5">Ask anything…</div>
					</div>
					{/* the dashboard it built */}
					<div className="grid min-w-0 rounded-2xl bg-white ring-1 ring-black/5 md:grid-cols-[170px_minmax(0,1fr)]">
						<ul className="hidden flex-col gap-0.5 p-3 md:flex">
							<li className="mb-3 flex items-center gap-2 px-2 text-[14px] font-semibold"><span className="grid size-6 place-items-center rounded-md bg-[#3a14e0] text-[10px] text-white">P&amp;C</span>Paws &amp; Co</li>
							{NAV.map((n) => <li key={n} className={`rounded-lg px-3 py-1.5 text-[14px] ${n === "Bookings" ? "bg-[#e4dfff] font-medium text-[#2a14c4]" : "text-ink"}`}>{n}</li>)}
						</ul>
						<div className="min-w-0 p-4 md:p-5">
							<div className="flex items-start justify-between gap-3">
								<div><div className="text-2xl font-extrabold uppercase tracking-tight text-[#2a14c4]">Bookings</div><div className="text-[13px] text-muted">This week</div></div>
								<span className="whitespace-nowrap rounded-full bg-[#2a14c4] px-4 py-1.5 text-[13px] font-medium text-white">New booking</span>
							</div>
							<div className="mt-4 grid grid-cols-2 gap-3">
								<div className="rounded-2xl bg-[#2a14c4] p-4 text-white"><div className="text-[13px] opacity-80">Booked</div><div className="text-3xl font-semibold">38</div></div>
								<div className="rounded-2xl bg-[#eaf2ff] p-4"><div className="text-[13px] text-muted">Waiting for you</div><div className="text-3xl font-semibold">2</div></div>
							</div>
							<div className="mt-3 rounded-2xl bg-[#f6f4ff] p-4">
								<div className="text-[13px] text-muted">Bookings a day</div>
								<div className="mt-2 flex h-16 items-end gap-2">{DAYS.map((v, i) => <span key={i} className="flex-1 rounded-t-md bg-[#3a14e0]" style={{ height: `${Math.max(6, v * 10)}%` }} />)}</div>
								<div className="mt-1 flex gap-2 text-center text-[11px] text-muted">{["M", "T", "W", "T", "F", "S", "S"].map((d, i) => <span key={i} className="flex-1">{d}</span>)}</div>
							</div>
							<ul className="mt-3 divide-y divide-black/5 rounded-2xl ring-1 ring-black/5">
								{ROWS.map(([when, who, what, status]) => (
									<li key={when} className="flex items-center gap-3 px-4 py-2.5 text-[14px]">
										<span className="w-20 shrink-0 text-muted">{when}</span>
										<span className="min-w-0 flex-1 truncate"><span className="font-medium">{who}</span> <span className="text-muted">{what}</span></span>
										<span className={`rounded-full px-2.5 py-0.5 text-[12px] ${status === "Confirmed" ? "bg-[#d9f7e3] text-[#14653a]" : "bg-[#fdf0c8] text-[#7a5600]"}`}>{status}</span>
									</li>
								))}
							</ul>
						</div>
					</div>
				</div>
			</div>
			<p className="mt-3 text-center text-[13px] text-muted">Example data. Ask your agent for the dashboard you need.</p>
		</section>
	);
}
