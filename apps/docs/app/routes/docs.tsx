import type { Route } from "./+types/docs";
import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { DocsBody, DocsDescription, DocsPage, DocsTitle } from "fumadocs-ui/layouts/docs/page";
import defaultMdxComponents from "fumadocs-ui/mdx";
import { useFumadocsLoader } from "fumadocs-core/source/client";
import browserCollections from "collections/browser";
import { source } from "~/lib/source";
import { baseOptions } from "~/lib/layout.shared";

export async function loader({ params }: Route.LoaderArgs) {
	const slugs = params["*"].split("/").filter((v) => v.length > 0);
	const page = source.getPage(slugs);
	if (!page) throw new Response("Not found", { status: 404 });
	return { path: page.path, title: page.data.title, description: page.data.description, pageTree: await source.serializePageTree(source.getPageTree()) };
}

export function meta({ data }: Route.MetaArgs) {
	return data ? [{ title: `${data.title} | Enterprised Docs` }, { name: "description", content: data.description }] : [];
}

const clientLoader = browserCollections.docs.createClientLoader({
	component({ toc, frontmatter, default: Mdx }) {
		return (
			<DocsPage toc={toc}>
				<DocsTitle>{frontmatter.title}</DocsTitle>
				<DocsDescription>{frontmatter.description}</DocsDescription>
				<DocsBody><Mdx components={{ ...defaultMdxComponents }} /></DocsBody>
			</DocsPage>
		);
	},
});

export default function Page({ loaderData }: Route.ComponentProps) {
	const { path, pageTree } = useFumadocsLoader(loaderData);
	return <DocsLayout {...baseOptions()} tree={pageTree}>{clientLoader.useContent(path)}</DocsLayout>;
}
