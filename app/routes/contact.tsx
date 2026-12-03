import type { Route } from "./+types/contact";
import { site } from "../config/site";
import { Page } from "../components/page";
import { ApiForm } from "../components/forms";
export const meta = (_: Route.MetaArgs) => [{ title: `Contact | ${site.name} online store builder` }];
export default function Contact() {
	return <Page title="Contact us">
		<p>Email <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a> or <a href="https://wa.me/[WHATSAPP_NUMBER]">WhatsApp [WHATSAPP LINK — replace]</a>. We reply within [CONFIRM RESPONSE TIME].</p>
		<ApiForm kind="contact" submit="Send message" fields={[{ name: "name", label: "Name", required: true }, { name: "email", label: "Email", type: "email", required: true }, { name: "phone", label: "Phone", type: "tel" },
			{ name: "topic", label: "Topic", type: "select", required: true, options: ["Sales", "Support", "Migration", "Billing", "Other"] }, { name: "message", label: "Message", type: "textarea", required: true }]} />
	</Page>;
}
