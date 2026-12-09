// The white pill with an arrow: on hover or keyboard focus it only changes colour, to neutral-50.
export default function ArrowFillButton({ href, children }: { href: string; children: string }) {
	return (
		<a href={href} className="inline-flex w-fit shrink-0 items-center justify-center gap-1.5 rounded-full bg-white px-4 py-[9px] leading-tight font-medium whitespace-nowrap text-ink shadow-[0_0_0_0.5px_rgb(0_0_0/0.075),0_1px_1px_rgb(0_0_0/0.04),0_2px_4px_rgb(0_0_0/0.04)] transition-colors duration-200 hover:bg-[#fafafa] focus-visible:bg-[#fafafa]">
			{children}
			<svg aria-hidden viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
		</a>
	);
}
