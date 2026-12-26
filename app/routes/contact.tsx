import type { Route } from "./+types/contact";
import { site } from "../config/site";
import { Page } from "../components/page";
import { ApiForm } from "../components/forms";
export const meta = (_: Route.MetaArgs) => [{ title: `Contact | ${site.name}` }];
export default function Contact() {
	return <Page title="Contact us">
		<p>Email <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>, or use the form below.</p>
		<ApiForm kind="contact" submit="Send message" fields={[{ name: "name", label: "Name", required: true }, { name: "email", label: "Email", type: "email", required: true }, { name: "phone", label: "Phone", type: "tel" },
			{ name: "topic", label: "Topic", type: "select", required: true, options: ["Sales", "Support", "Migration", "Billing", "Other"] }, { name: "message", label: "Message", type: "textarea", required: true }]} />
	</Page>;
}
