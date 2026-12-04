import type { Route } from "./+types/legal";
import { data } from "react-router";
import { site } from "../config/site";
import { LEGAL_BANNER, Page } from "../components/page";

const docs: Record<string, { title: string; sections: [string, string][] }> = {
	terms: { title: "Terms of service", sections: [["Who we are", `${site.name} is run by ${site.legalName}. [ADDRESS]`], ["The service", "[Describe plans, trial, acceptable use.]"], ["Payments", "Customer payments settle directly into your own Razorpay or Cashfree account. We do not hold or settle customer money."], ["Liability and termination", "[To be drafted.]"], ["Governing law", "[To be drafted: India, jurisdiction.]"]] },
	refunds: { title: "Refund policy", sections: [["Subscription fees", "[CONFIRM REFUND TERMS]"], ["Free trial", "14 days free. Cancel before it ends to pay nothing."], ["Customer refunds on your store", "You refund your own customers through your payment gateway. We add no fee."], ["How to ask", "Email the support address with your store name."]] },
	privacy: { title: "Privacy policy", sections: [["What we collect", "Account details (name, email, phone), store data you add, billing details, and, if you accept cookies on our website, how you use it, through Google Analytics (via Google Tag Manager). We don't use cookies for ads."], ["Why we collect it", "To run your store, bill you, send order emails and support you."], ["How long we keep it", "While your account is active and as the law requires (for example 8 years for tax records), then deleted. [CONFIRM RETENTION]"], ["Your rights under the DPDP Act, 2023", "You can ask to access, correct or erase your personal data, and to withdraw consent. Email the grievance contact below."], ["Grievance contact", "[GRIEVANCE OFFICER NAME], [EMAIL], [ADDRESS]. We reply within [CONFIRM] days."], ["Processors", "We use Cloudflare for hosting and Google (Tag Manager and Analytics) for website analytics, only with your consent. [LIST OTHER PROCESSORS]"]] },
};

export function loader({ params }: Route.LoaderArgs) {
	if (!docs[params.doc]) throw data("Not found", { status: 404 });
	return { doc: params.doc };
}
export const meta = ({ data }: Route.MetaArgs) => [{ title: `${docs[data?.doc ?? "terms"].title} | ${site.name}` }];
export default function Legal({ loaderData }: Route.ComponentProps) {
	const d = docs[loaderData.doc];
	return <Page title={d.title} banner={LEGAL_BANNER}>{d.sections.map(([h, t]) => <div key={h}><h2>{h}</h2><p>{t}</p></div>)}</Page>;
}
