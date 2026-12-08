// The orange pill with an arrow: on hover or keyboard focus it only changes colour, to near-black (#111).
export default function ArrowFillButton({ href, children }: { href: string; children: string }) {
	return (
		<a href={href} className="inline-flex h-11 w-fit shrink-0 items-center justify-center gap-2 rounded-full bg-accent px-5 font-medium whitespace-nowrap text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.25),0_1px_2px_rgb(0_0_0/0.25),0_4px_10px_-2px_rgb(255_79_1/0.45)] transition-colors duration-200 hover:bg-[#111] focus-visible:bg-[#111]">
			{children}
			<svg aria-hidden viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
		</a>
	);
}
