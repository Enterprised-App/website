// "Set up Enterprised with your agent": a light panel with a copyable setup prompt, the one command that connects
// Claude Code to our MCP server, and a typing box of things to ask for. Everything here works today: the MCP server,
// tokens at app.enterprised.app/agent, and the command from docs/developers/mcp-server.
import { useEffect, useState } from "react";
import { GeistChevronRight } from "./icons/geist";

const MCP = "https://app.enterprised.app/mcp";
const DOCS = "https://docs.enterprised.app/docs/developers/mcp-server";
const COMMAND = `claude mcp add --transport http enterprised ${MCP} --header "Authorization: Bearer <your token>"`;
const PROMPT = `Set up Enterprised for me.
1. Ask me to open https://app.enterprised.app/agent, create a token and paste it here. It starts with ent_.
2. Connect the Enterprised MCP server at ${MCP} with the header "Authorization: Bearer <token>". In Claude Code: ${COMMAND}
3. List my stores, then ask me what I want to build or change.
Docs: ${DOCS}`;
const ASKS = ["Open a store for my bakery", "Add a page for every city we serve", "Show this month's enquiries", "Change my theme colours to match my logo", "Draft replies to the new quote requests"];

const INK = "#111111", LINE = "#e6dfdb", SAND = "#f3efec", MUTED = "#6b6460";

function useCopy() {
	const [done, setDone] = useState<string | null>(null);
	return {
		done,
		copy: (id: string, text: string) => {
			void navigator.clipboard?.writeText(text);
			setDone(id);
			setTimeout(() => setDone((d) => (d === id ? null : d)), 1600);
		},
	};
}

function useTyping(lines: string[]) {
	const [text, setText] = useState(lines[0]);
	useEffect(() => {
		if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		let li = 0, ci = 0, del = false, t: ReturnType<typeof setTimeout>;
		const step = () => {
			const line = lines[li];
			if (!del) { ci++; setText(line.slice(0, ci)); if (ci === line.length) { del = true; t = setTimeout(step, 1600); return; } t = setTimeout(step, 55); }
			else { ci -= 3; if (ci <= 0) { ci = 0; del = false; li = (li + 1) % lines.length; setText(""); t = setTimeout(step, 300); return; } setText(line.slice(0, ci)); t = setTimeout(step, 20); }
		};
		setText(""); t = setTimeout(step, 500);
		return () => clearTimeout(t);
	}, [lines]);
	return text;
}

const CopyIcon = ({ done }: { done: boolean }) => done
	? <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7" /></svg>
	: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2.5" /><path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8" /></svg>;

const Label = ({ children }: { children: string }) => <p className="font-mono text-[12.5px] uppercase tracking-[0.12em]" style={{ color: MUTED }}>{children}</p>;
const Box = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => <div className={`min-w-0 rounded-2xl bg-white p-4 md:p-5 ${className}`} style={{ boxShadow: `inset 0 0 0 1px ${LINE}` }}>{children}</div>;

const SAYS = ["open a store for my bakery", "build a dashboard for my orders", "add a page for every city we serve", "set up a booking site", "write and publish a blog post", "show this month's enquiries", "build an internal tool for my team"];

/** A line above the set-up panel whose last words keep changing. Plain first phrase when scripts are off or motion is reduced. */
export function AgentHeadline() {
	const text = useTyping(SAYS);
	return (
		<h2 className="mb-6 grid min-h-[4rem] place-items-center text-center text-2xl font-medium md:min-h-[5rem] md:text-4xl lg:min-h-[2.5rem]" aria-label="Ask your agent to build anything">
			<span aria-hidden>Ask your agent to <span className="text-[#cc3f00]">{text}<span className="animate-pulse">|</span></span></span>
		</h2>
	);
}

// The one line someone pastes into their coding agent. public/SKILL.md is what the agent then reads.
const SKILL_LINE = "Deploy this project with enterprised.app/SKILL.md";

export function SkillLine() {
	const { done, copy } = useCopy();
	return (
		<div className="mt-8">
			<p className="text-[15px] font-medium" style={{ color: INK }}>Your software factory: ship things really fast.</p>
			<button type="button" onClick={() => copy("skill", SKILL_LINE)} aria-label="Copy the line for your agent"
				className="mx-auto mt-3 flex max-w-full cursor-pointer items-center gap-4 rounded-xl px-5 py-4 text-left font-mono text-[13px] transition-colors hover:bg-[#ebe5e1] md:text-[16px]" style={{ background: SAND, color: INK, boxShadow: `inset 0 0 0 1px ${LINE}` }}>
				<span>{SKILL_LINE}</span>
				<span className="shrink-0" style={{ color: MUTED }}><CopyIcon done={done === "skill"} /></span>
			</button>
			<p className="mt-2 text-[13px]" style={{ color: MUTED }} aria-live="polite">
				{done === "skill" ? "Copied. Paste it into your agent." : "Paste it into Claude Code, Codex or any coding agent."}
			</p>
		</div>
	);
}

export function AgentSetup() {
	const { done, copy } = useCopy();
	const typed = useTyping(ASKS);
	return (
		<div className="rounded-[22px] p-2.5 md:p-3" style={{ background: SAND, boxShadow: `inset 0 0 0 1px ${LINE}` }}>
			<Box>
				<Label>Set up Enterprised with your agent</Label>
				<button type="button" onClick={() => copy("prompt", PROMPT)} aria-label="Copy the setup prompt for your agent"
					className="group mt-3 flex w-full cursor-pointer items-center gap-3 rounded-full py-2 pl-2 pr-4 text-left transition-colors hover:bg-[#ebe5e1]" style={{ background: SAND, boxShadow: `inset 0 0 0 1px ${LINE}` }}>
					<span className="flex shrink-0 -space-x-2">
						{["claude", "codex"].map((l) => <span key={l} className="grid size-9 place-items-center rounded-full bg-white" style={{ boxShadow: `0 0 0 2px ${SAND}, inset 0 0 0 1px ${LINE}` }}><img src={`/logos/${l}.svg`} alt="" className="size-5 object-contain" /></span>)}
					</span>
					<span className="min-w-0 flex-1 text-[16px] font-medium md:text-[18px]" style={{ color: INK }}>{done === "prompt" ? "Copied. Paste it into your agent." : "Copy the setup prompt for your agent"}</span>
					<span style={{ color: INK }}><CopyIcon done={done === "prompt"} /></span>
				</button>
				<a href={DOCS} className="mt-3 inline-flex items-center gap-1.5 text-[14.5px] transition-colors hover:underline" style={{ color: INK }}>Works with Claude Code, Cursor and any MCP client <GeistChevronRight className="size-3.5" /></a>
			</Box>
			<div className="mt-2.5 grid grid-cols-1 gap-2.5 md:mt-3 md:grid-cols-2 md:gap-3">
				<Box>
					<Label>Connect from your terminal</Label>
					<div className="mt-3 flex items-center gap-2 rounded-xl px-3 py-2.5 font-mono text-[14px]" style={{ background: SAND, color: INK }}>
						<GeistChevronRight className="size-3.5 shrink-0" style={{ color: MUTED }} />
						<code className="min-w-0 flex-1 truncate" title={COMMAND}>claude mcp add <span style={{ color: "#b34700" }}>enterprised</span> {MCP}</code>
						<button type="button" onClick={() => copy("cmd", COMMAND)} aria-label="Copy the command" className="shrink-0 cursor-pointer rounded-md p-1 transition-colors hover:bg-white"><CopyIcon done={done === "cmd"} /></button>
					</div>
					<p className="mt-2 text-[13px]" style={{ color: MUTED }}>Get your token at <a className="underline underline-offset-2 hover:text-[#111]" href="https://app.enterprised.app/agent">app.enterprised.app/agent</a>.</p>
				</Box>
				<Box>
					<Label>Build anything with Enterprised</Label>
					<div className="mt-3 flex items-center gap-2 rounded-xl px-3 py-2.5 font-mono text-[14px]" style={{ background: SAND, color: INK }} aria-live="off">
						<GeistChevronRight className="size-3.5 shrink-0" style={{ color: MUTED }} />
						<span className="min-w-0 flex-1 truncate">{typed}<i className="ml-px inline-block h-[1.1em] w-[2px] translate-y-[3px] animate-pulse" style={{ background: INK }} /></span>
					</div>
					<p className="mt-2 text-[13px]" style={{ color: MUTED }}>Ask in your agent, or in Claude inside your admin.</p>
				</Box>
			</div>
		</div>
	);
}
