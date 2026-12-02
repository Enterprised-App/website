import { AnimatePresence, motion } from "framer-motion";
import { Building2, KeyRound, Loader2, Lock, Mail, Smartphone } from "lucide-react";
import { useState } from "react";

// UI preview only: nothing here talks to a backend yet. Wire the handlers to your auth provider later.
const SITE = "https://enterprised.app";
const spring = { type: "spring", stiffness: 500, damping: 30 } as const;
const ease = [0.4, 0, 0.2, 1] as const;

function Logo({ size }: { size: number }) {
	return (
		<span className="inline-flex items-center justify-center rounded-[22%] border border-neutral-200 bg-white shadow-sm" style={{ width: size, height: size }}>
			<img src="/logo.svg" alt="" width={size * 0.62} height={size * 0.62} />
		</span>
	);
}

const GoogleIcon = () => (
	<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
		<path fill="#4285F4" d="M22.5 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h5.9a5.05 5.05 0 0 1-2.19 3.31v2.75h3.55c2.07-1.91 3.24-4.72 3.24-8.3Z" />
		<path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.67l-3.55-2.75c-.98.66-2.24 1.05-3.73 1.05-2.87 0-5.3-1.94-6.17-4.55H2.17v2.84A11 11 0 0 0 12 23Z" />
		<path fill="#FBBC05" d="M5.83 14.08a6.6 6.6 0 0 1 0-4.16V7.08H2.17a11 11 0 0 0 0 9.84l3.66-2.84Z" />
		<path fill="#EA4335" d="M12 5.37c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.17 7.08l3.66 2.84C6.7 7.31 9.13 5.37 12 5.37Z" />
	</svg>
);

function Social({ icon, label, disabled, hint, onClick }: { icon: React.ReactNode; label: string; disabled?: boolean; hint?: string; onClick?: () => void }) {
	return (
		<div className="group relative flex-1">
			<button type="button" disabled={disabled} onClick={onClick}
				className="flex h-12 w-full items-center justify-center gap-2 rounded-lg border border-neutral-200 bg-white font-semibold shadow-xs transition-colors hover:bg-neutral-50 disabled:cursor-not-allowed disabled:opacity-60">
				{icon}{label}
			</button>
			{hint && <span role="tooltip" className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-neutral-900 px-3 py-1.5 text-xs text-neutral-50 opacity-0 transition-opacity group-hover:opacity-100">{hint}</span>}
		</div>
	);
}

export default function App() {
	const path = location.pathname;
	const signup = path.startsWith("/signup");
	const params = new URLSearchParams(location.search);
	const plan = params.get("plan");
	const theme = params.get("theme");

	const [email, setEmail] = useState("");
	const [otp, setOtp] = useState("");
	const [step, setStep] = useState<"email" | "otp">("email");
	const [busy, setBusy] = useState(false);
	const [error, setError] = useState("");
	const [info, setInfo] = useState("");
	const [more, setMore] = useState(false);

	const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

	async function sendCode(e: React.FormEvent) {
		e.preventDefault();
		if (!email.trim()) return setError("Please enter your email address");
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setError("Please enter a valid email address");
		setError(""); setBusy(true);
		await wait(700); // placeholder for the real "send code" call
		setBusy(false); setStep("otp");
	}

	async function verify(e: React.FormEvent) {
		e.preventDefault();
		if (!/^\d{6}$/.test(otp)) return setError("Please enter the 6-digit code");
		setError(""); setBusy(true);
		await wait(700); // placeholder for the real "verify code" call
		setBusy(false); setInfo("Sign-in is not live yet. This screen is a preview.");
	}

	const title = signup ? "Create your Enterprised account" : "Log in to Enterprised";
	const input = "h-12 w-full rounded-md border border-neutral-200 bg-white pl-10 pr-3 shadow-xs placeholder:text-neutral-500 disabled:opacity-60";
	const primary = "flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-brand font-semibold text-white shadow-[0_6px_0_0_#ad54ff] transition-all active:translate-y-[3px] active:shadow-[0_3px_0_0_#ad54ff] disabled:opacity-70";

	return (
		<div className="flex min-h-dvh flex-col">
			<header className="p-6">
				<a href={SITE} className="inline-flex items-center gap-3 font-semibold"><Logo size={40} />Enterprised</a>
			</header>

			<main className="flex flex-1 flex-col items-center px-4 pb-24 pt-8 sm:pt-16">
				<motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease }} className="w-full max-w-[336px] text-center">
					<div className="flex justify-center"><Logo size={48} /></div>
					<h1 className="mt-5 text-[28px] font-bold leading-tight tracking-tight text-neutral-900">{title}</h1>
					{(plan || theme) && (
						<p className="mt-2 text-sm text-neutral-500">
							{plan && <>Starting on the <b className="capitalize text-neutral-900">{plan}</b> plan</>}{plan && theme && " with "}{theme && <>the <b className="capitalize text-neutral-900">{theme}</b> theme</>}
						</p>
					)}

					<div className="mt-10 text-left">
						{step === "email" ? (
							<motion.form key="email" onSubmit={sendCode} layout transition={spring} className="space-y-4" noValidate>
								<div className="relative">
									<label htmlFor="email" className="absolute -top-3 left-1 z-10 rounded-md border border-neutral-200 bg-neutral-50 px-2 py-0.5 text-xs font-semibold text-neutral-600">Email</label>
									<Mail aria-hidden className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-neutral-500" />
									<input id="email" type="email" autoComplete="email" placeholder="Enter your email" value={email} disabled={busy}
										onChange={(e) => { setEmail(e.target.value); setError(""); }} className={input} />
								</div>
								<Err msg={error} />
								<button type="submit" disabled={busy} className={primary}>{busy && <Loader2 className="size-4 animate-spin" />}Continue with Email</button>
							</motion.form>
						) : (
							<motion.form key="otp" onSubmit={verify} layout transition={spring} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} className="space-y-4" noValidate>
								<div className="relative">
									<label htmlFor="otp" className="absolute -top-3 left-1 z-10 rounded-md border border-neutral-200 bg-neutral-50 px-2 py-0.5 text-xs font-semibold text-neutral-600">Verification code</label>
									<Lock aria-hidden className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-neutral-500" />
									<input id="otp" inputMode="numeric" autoComplete="one-time-code" maxLength={6} placeholder="6-digit code" value={otp} disabled={busy}
										onChange={(e) => { setOtp(e.target.value.replace(/\D/g, "")); setError(""); setInfo(""); }} className={`${input} text-center text-lg tracking-[0.4em]`} />
								</div>
								<p className="text-sm text-neutral-500">We sent a code to {email}</p>
								<Err msg={error} />
								<Err msg={info} tone="info" />
								<button type="submit" disabled={busy} className={primary}>{busy && <Loader2 className="size-4 animate-spin" />}Continue</button>
								<button type="button" onClick={() => { setStep("email"); setOtp(""); setError(""); setInfo(""); }} className="h-10 w-full rounded-lg text-neutral-500 hover:bg-neutral-200/40 hover:text-neutral-900">Back to email</button>
							</motion.form>
						)}

						<p className="mt-6 text-xs font-medium text-neutral-500">
							By continuing, you agree to Enterprised's <a className="text-neutral-900 underline" href={`${SITE}/legal/terms`}>terms of service</a> and <a className="text-neutral-900 underline" href={`${SITE}/legal/privacy`}>privacy policy</a>.
						</p>

						<div className="mt-5 space-y-3">
							<div className="flex"><Social icon={<GoogleIcon />} label="Continue with Google" onClick={() => setInfo("Google sign-in is not live yet.")} /></div>
							<div className="flex"><Social icon={<Smartphone className="size-[18px]" />} label="Continue with phone" onClick={() => setInfo("Phone sign-in is not live yet.")} /></div>
						</div>

						<AnimatePresence initial={false} mode="wait">
							{!more ? (
								<motion.div key="btn" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.5, ease }} className="overflow-hidden text-center">
									<button type="button" onClick={() => setMore(true)} className="mt-4 h-10 rounded-lg px-4 text-neutral-500 hover:bg-neutral-200/40 hover:text-neutral-900">Show other options</button>
								</motion.div>
							) : (
								<motion.div key="more" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.5, ease }}>
									<div className="flex gap-2 pt-4">
										<Social icon={<KeyRound className="size-[18px]" />} label="Passkey" onClick={() => setInfo("Passkeys are not live yet.")} />
										<Social icon={<Building2 className="size-[18px]" />} label="SAML SSO" disabled hint="Work in progress" />
									</div>
								</motion.div>
							)}
						</AnimatePresence>

						<AnimatePresence>
							{info && step === "email" && <Err msg={info} tone="info" />}
						</AnimatePresence>

						<p className="mt-8 text-center text-sm text-neutral-500">
							{signup ? <>Already have an account? <a className="font-semibold text-neutral-900 underline" href="/login">Log in</a></> : <>New to Enterprised? <a className="font-semibold text-neutral-900 underline" href={`/signup${location.search}`}>Create an account</a></>}
						</p>
					</div>
				</motion.div>
			</main>
		</div>
	);
}

function Err({ msg, tone = "error" }: { msg: string; tone?: "error" | "info" }) {
	return (
		<AnimatePresence>
			{msg && (
				<motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2, ease: "easeInOut" }} className="overflow-hidden" role={tone === "error" ? "alert" : "status"}>
					<p className={`mt-2 rounded-md p-2 text-sm ${tone === "error" ? "bg-red-50 text-red-700" : "bg-[#f3e8ff] text-[#5b21b6]"}`}>{msg}</p>
				</motion.div>
			)}
		</AnimatePresence>
	);
}
