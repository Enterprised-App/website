import type { Route } from "./+types/legal";
import { data } from "react-router";
import { site } from "../config/site";
import { LEGAL_BANNER, Page } from "../components/page";

const docs: Record<string, { title: string; sections: [string, string][] }> = {
	terms: { title: "Terms of service", sections: [["Who we are", `${site.name} is run by ${site.legalName}. ${site.address}`], ["The service", "[Describe plans, acceptable use.]"], ["Payments", "Customer payments settle directly into your own Razorpay or Cashfree account. We do not hold or settle customer money."], ["Liability and termination", "[To be drafted.]"], ["Governing law", "[To be drafted: India, jurisdiction.]"]] },
	refunds: { title: "Refund policy", sections: [["Subscription fees", "You can ask for a refund of a paid plan's subscription fee within 3 days of paying it, as long as you have used no more than 5% of the compute. After 3 days, or once you have used more than 5% of the compute, the fee is not refunded."], ["Free plan", "The Free plan costs nothing, so there is nothing to refund."], ["Customer refunds on your store", "You refund your own customers through your payment gateway. We add no fee."], ["How to ask", "Email the support address with your store name."]] },
	privacy: { title: "Privacy policy", sections: [["What we collect", "Account details (name, email, phone), store data you add, billing details, and, if you accept cookies on our website, how you use it, through Google Analytics (via Google Tag Manager). We don't use cookies for ads."], ["Why we collect it", "To run your store, bill you, send order emails and support you."], ["How long we keep it", "While your account is active and as the law requires (for example 8 years for tax records), then deleted. [CONFIRM RETENTION]"], ["Your rights under the DPDP Act, 2023", "You can ask to access, correct or erase your personal data, and to withdraw consent. Email the grievance contact below."], ["Grievance contact", `[GRIEVANCE OFFICER NAME], [EMAIL], ${site.address}. We reply within [CONFIRM] days.`], ["Voice on stores", "Voice is coming soon. On a store that has it turned on, what a shopper records after pressing Voice is sent to Sarvam to be turned into text, using the seller's Sarvam account. For voice orders, that text is then sent to Google (Gemini) to match it to products. We don't save the recording or the text. Sarvam and Google handle them under their own terms."], ["AI chat on stores", "The chat is coming soon. On a store that has it, what a shopper types is sent to Google (Gemini), or to OpenRouter and the model the seller chose, to write a reply. If the shopper turns on spoken replies, the reply text is sent to ElevenLabs. These providers handle it under their own terms."], ["Processors", "We use Cloudflare for hosting and Google (Tag Manager and Analytics) for website analytics, only with your consent. For AI features on stores we use Sarvam (speech to text), Google (Gemini), OpenRouter and ElevenLabs. [LIST OTHER PROCESSORS]"]] },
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
