// Writes the API reference and the agent guide from what the app serves, so the docs can't fall behind it.
//   npm run gen:api                     from https://app.enterprised.app
//   npm run gen:api -- <folder>         from openapi.json and agent-guide.md saved there
import { readFileSync, writeFileSync } from "node:fs";

const from = process.argv[2];
const get = async (name) => {
	if (from) return readFileSync(`${from}/${name}`, "utf8");
	const res = await fetch(`https://app.enterprised.app/api/v1/${name}`);
	if (!res.ok) throw new Error(`${name}: ${res.status}`);
	return res.text();
};
const spec = JSON.parse(await get("openapi.json"));
const guide = await get("agent-guide.md");
const today = new Date().toISOString().slice(0, 10);

// MDX reads {…} and <…> outside code as code.
const mdxSafe = (s) => s.split(/(```[\s\S]*?```|`[^`]*`)/).map((part, i) => (i % 2 ? part : part.replace(/[{}<]/g, (c) => `\\${c}`))).join("");
// The app's local address must not end up in the docs.
const clean = (s) => s.replace(/http:\/\/localhost:\d+/g, "https://app.enterprised.app");

function page(slug, title, description, order, body) {
	writeFileSync(`content/docs/developers/${slug}.md`, `---\ntitle: ${title}\ndescription: ${description}\ngroup: Developers\norder: ${order}\nlastReviewed: ${today}\ntags: [developers, api, ai]\n---\n\n${body}\n`);
	writeFileSync(`apps/docs/content/docs/developers/${slug}.mdx`, `---\ntitle: "${title}"\ndescription: "${description}"\n---\n\n_Last reviewed ${today}_\n\n${mdxSafe(body)}\n`);
}

const type = (s = {}) => (s.enum ? s.enum.map((v) => `\`${v}\``).join(" or ") : [s.type].flat().join(" or "));
const field = (name, schema, required, where) => `  - \`${name}\` (${type(schema)}${where ? `, ${where}` : ""}${required ? ", required" : ""})${schema.description ? `: ${schema.description}` : ""}`;
function operation([path, method, op]) {
	const fields = [
		...(op.parameters ?? []).map((p) => field(p.name, p.schema, p.required, p.in === "path" ? "in the path" : "query")),
		...Object.entries(op.requestBody?.content["application/json"].schema.properties ?? {}).map(([n, s]) => field(n, s, op.requestBody.content["application/json"].schema.required.includes(n))),
	];
	const access = op["x-key-scope"] ? ` · ${op["x-key-scope"] === "orders" ? "orders or full access key" : "full access key"}${op["x-destructive"] ? " · can't be undone" : ""}` : "";
	return `### ${op.operationId ?? `${method.toUpperCase()} ${path.replace("/api/v1/stores/{slug}", "") || "/"}`}\n\n\`${method.toUpperCase()} ${path}\`${access}\n\n${op.summary}${fields.length ? `\n\n${fields.join("\n")}` : ""}`;
}
const all = Object.entries(spec.paths).flatMap(([path, methods]) => Object.entries(methods).map(([method, op]) => [path, method, op]));
const tags = [...new Set(all.map(([, , op]) => op.tags[0]))];

page("api-reference", "API reference", `All ${all.length} endpoints: the owner API, the public storefront API and the platform.`, 3,
	clean(`All ${all.length} endpoints, at \`https://app.enterprised.app\`. The same list as [OpenAPI](https://app.enterprised.app/api/v1/openapi.json). Money is in paise unless a field says rupees.\n\nOwner operations need \`Authorization: Bearer sk_…\`. See [authentication](/docs/developers/authentication-and-scopes).\n\n${tags.map((t) => `## ${t}\n\n${all.filter(([, , op]) => op.tags[0] === t).map(operation).join("\n\n")}`).join("\n\n")}`));
page("ai-agents", "Building with AI agents", "What an AI agent needs to manage a store: how to connect, the rules, common jobs and every operation.", 1,
	clean(guide.replace(/^# .*\n+/, "")));
console.log(`${all.length} endpoints written`);
