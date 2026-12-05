// On hover or keyboard focus a colour sweeps in from the left, and the arrow leaves to the right as a new one arrives from the left.
const move = "transition-[translate] duration-300 ease-out motion-reduce:transition-none";

function Arrow({ className }: { className: string }) {
	return (
		<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`absolute inset-0 ${move} ${className}`}>
			<path d="M5 12h14M12 5l7 7-7 7" />
		</svg>
	);
}

export default function ArrowFillButton({ href, children }: { href: string; children: string }) {
	return (
		<a href={href} className="group relative isolate inline-flex h-11 w-fit shrink-0 items-center justify-center gap-2 overflow-hidden rounded-full bg-accent px-5 font-medium whitespace-nowrap text-white">
			<span aria-hidden className={`absolute inset-0 -z-10 -translate-x-full bg-brand group-hover:translate-x-0 group-focus-visible:translate-x-0 ${move}`} />
			{children}
			<span aria-hidden className="relative size-[18px] overflow-hidden">
				<Arrow className="group-hover:translate-x-full group-focus-visible:translate-x-full" />
				<Arrow className="-translate-x-full group-hover:translate-x-0 group-focus-visible:translate-x-0" />
			</span>
		</a>
	);
}
