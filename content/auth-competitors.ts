// /compare/auth and /compare/auth/:slug: sign-in for your app's users. Their facts come from each company's own pricing
// page or docs (sources below), checked on AUTH_CHECKED_ON; anything we could not confirm says "Check their site".
// Our column comes from enterprised-sdk's README ("Signed-in users", "Not yet") and the stock project runtime in the app
// (workers/lib/project-runtime.txt: verifyToken): projects trust OpenID Connect tokens from providers you bring; there is
// no Enterprised sign-in of its own yet. BACKEND_LIVE (config/site.ts) switches the wording.
import { backendStatus, BACKEND_LIVE } from "../app/config/site";

export const AUTH_CHECKED_ON = "11 December 2026";

type Cell = { v: "yes" | "no" | "partial" | "check"; note: string };
const yes = (note = "Yes"): Cell => ({ v: "yes", note }), partial = (note: string): Cell => ({ v: "partial", note }),
	check = (note = "Check their site"): Cell => ({ v: "check", note });

export const authRowLabels = {
	status: "Status", pricing: "Pricing", free: "Free tier", signIn: "Sign-in for your users", mfa: "Multi-factor authentication",
	sso: "Enterprise SSO (SAML or OIDC)", sms: "Phone (SMS) sign-in", withUs: "Works with an Enterprised backend",
} as const;
export type AuthRowKey = keyof typeof authRowLabels;

const viaProvider = partial("Through the provider you bring");
export const authUs: Record<AuthRowKey, Cell> = {
	status: BACKEND_LIVE ? yes(backendStatus()) : partial(backendStatus()),
	pricing: partial("Not announced yet"), free: partial("Not announced yet"),
	signIn: partial("Not yet our own: bring Clerk, Auth0, Firebase, Supabase or another OpenID Connect provider"),
	mfa: viaProvider, sso: viaProvider, sms: viaProvider,
	withUs: yes("Built in: functions see the signed-in user from the provider's token (RS256 or ES256)"),
};

export type AuthCompetitor = {
	slug: string; name: string; logo?: string; sources: string[];
	kind: string;          // one line: what it is
	pricing: string;       // short pricing summary, their currency
	rows: Record<AuthRowKey, Cell>;
	betterFit: string;     // when they are the better choice
};

const works = yes("Yes: send its ID token to your project and trust it as a provider");

export const authCompetitors: AuthCompetitor[] = [
	{ slug: "clerk", name: "Clerk", logo: "clerk", sources: ["https://clerk.com/pricing"],
		kind: "Hosted sign-in and user management, with prebuilt screens for sign-up, sign-in and user profiles.",
		pricing: "Hobby free; Pro $20 a month and Business $250 a month, billed annually",
		rows: { status: yes("Live"), pricing: partial("Free, then Pro from $20 a month (billed annually)"), free: yes("50,000 monthly retained users per app"),
			signIn: yes("APIs and prebuilt UIs for sign-up, sign-in and user profile"), mfa: partial("On Pro and above"),
			sso: partial("1 SSO connection on Pro, then $75 a month each"), sms: partial("Available on Pro"), withUs: works },
		betterFit: "You want ready-made sign-up, sign-in and profile screens working today, B2B organisations (included free on every plan) and a free tier of 50,000 monthly retained users per app." },
	{ slug: "auth0", name: "Auth0", logo: "auth0", sources: ["https://auth0.com/pricing"],
		kind: "Okta's identity platform for apps and AI agents, from the first user to large enterprises.",
		pricing: "Free up to 25,000 monthly active users; Essentials $35 and Professional $240 a month at 500 users (B2C)",
		rows: { status: yes("Live"), pricing: partial("Free, then Essentials from $35 a month"), free: yes("Up to 25,000 monthly active users"),
			signIn: yes("Passwordless and unlimited social connections on the free plan"), mfa: partial("Pro MFA on Essentials; Enterprise MFA on Professional"),
			sso: yes("1 enterprise connection on the free plan"), sms: check(), withUs: works },
		betterFit: "You need enterprise sign-in early: an enterprise connection, self-service SSO and SCIM are on Auth0's free plan, and its Enterprise plan has a 99.99% SLA." },
	{ slug: "supabase-auth", name: "Supabase Auth", logo: "supabase", sources: ["https://supabase.com/pricing", "https://supabase.com/docs/guides/auth/signing-keys"],
		kind: "The sign-in part of Supabase, included in every Supabase project alongside its database.",
		pricing: "Free plan with 50,000 monthly active users; Pro from $25 a month with 100,000, then $0.00325 per user",
		rows: { status: yes("Live"), pricing: partial("Free, then Pro from $25 a month (the whole Supabase platform)"),
			free: yes("50,000 monthly active users; free projects pause after 1 week of inactivity"), signIn: yes("Included in every plan"),
			mfa: check(), sso: check(), sms: check(),
			withUs: partial("Yes, with Supabase's asymmetric signing keys: Enterprised accepts only RS256 or ES256 tokens") },
		betterFit: "You want sign-in and a database from one company you can ship on today, with 50,000 monthly active users on the free plan and 100,000 on Pro." },
	{ slug: "firebase-authentication", name: "Firebase Authentication", logo: "firebase", sources: ["https://firebase.google.com/pricing"],
		kind: "Google's sign-in service for Firebase apps, with more features through Identity Platform.",
		pricing: "No cost up to 50,000 monthly active users with Identity Platform, then Google Cloud pricing; phone sign-in billed per SMS",
		rows: { status: yes("Live"), pricing: partial("No cost up to 50,000 monthly active users, then Google Cloud pricing"),
			free: yes("50,000 monthly active users (50 for SAML or OIDC sign-in)"), signIn: yes("Included on the no-cost plan"), mfa: check(),
			sso: partial("SAML or OIDC: 50 monthly active users at no cost, then Google Cloud pricing"), sms: partial("Blaze plan, billed per SMS sent"), withUs: works },
		betterFit: "Your app already runs on Firebase or Google Cloud, you need phone (SMS) sign-in, or you want 50,000 monthly active users at no cost." },
];
export const authBySlug = (slug?: string) => authCompetitors.find((c) => c.slug === slug);
export const authPath = (slug: string) => `/compare/auth/${slug}`;
