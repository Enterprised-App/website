// Navbar-sized version of the Hyperiux Vault arrow-fill button: https://vault.hyperiux.com
const move = "transition-all duration-450 ease-[cubic-bezier(0.785,0.135,0.15,0.86)]";

export default function ArrowFillButton({ href, children }: { href: string; children: string }) {
	const label = "flex h-full items-center pl-5 pr-12 whitespace-nowrap";
	return (
		<a href={href} className="group relative inline-flex h-11 w-fit shrink-0 overflow-hidden rounded-full border border-accent-text bg-accent-text font-medium text-white">
			<span className={label}>{children}</span>
			{/* white circle that grows to fill the button */}
			<span aria-hidden className={`absolute inset-[3px_3px_3px_calc(100%-39px)] rounded-full bg-white group-hover:inset-0 group-focus-visible:inset-0 ${move}`} />
			<span aria-hidden className={`absolute inset-0 text-accent-text [clip-path:inset(3px_3px_3px_calc(100%-39px)_round_999px)] group-hover:[clip-path:inset(0_round_999px)] group-focus-visible:[clip-path:inset(0_round_999px)] ${move}`}>
				<span className={label}>{children}</span>
			</span>
			<svg aria-hidden viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={`absolute right-[12px] top-1/2 -translate-y-1/2 text-accent-text group-hover:translate-x-0.5 ${move}`}>
				<path d="M5 12h14M12 5l7 7-7 7" />
			</svg>
		</a>
	);
}
