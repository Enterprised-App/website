import type { Migration } from "../../content/migrations";

// How a move from a platform works: a one-click importer, an assisted move, or starting fresh.
export const HowTag = ({ how }: { how: Migration["how"] }) => how === "importer"
	? <span className="rounded-full bg-[#dcfce7] px-2.5 py-1 text-xs font-medium text-[#15803d]">One-click importer</span>
	: how === "fresh" ? <span className="rounded-full bg-[#f3e8ff] px-2.5 py-1 text-xs font-medium text-[#6b21c8]">Start fresh</span>
		: <span className="rounded-full bg-[#ffeadd] px-2.5 py-1 text-xs font-medium text-[#cc3f00]">Assisted move</span>;

