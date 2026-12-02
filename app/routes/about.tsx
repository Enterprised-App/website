import type { Route } from "./+types/about";
import { site } from "../config/site";
import { Page } from "../components/page";
export const meta = (_: Route.MetaArgs) => [{ title: `About – ${site.name}` }];
export default function About() {
	return <Page title="About">
		<p>[WHY THIS EXISTS — paragraph 1. Indian sellers pay a fee on every sale and juggle apps for GST and COD. We think a flat price and your own payment account is simpler.]</p>
		<p>[WHO RUNS IT — paragraph 2. FOUNDER NAMES]</p>
		<h2>Company details</h2>
		<ul><li>Legal name: {site.legalName}</li><li>Registered address: [REGISTERED ADDRESS]</li><li>GSTIN: [GSTIN]</li></ul>
	</Page>;
}
