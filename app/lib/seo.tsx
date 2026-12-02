export function JsonLd({ data }: { data: object }) {
	return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
export const faqLd = (items: { q: string; a: string }[]) => ({
	"@context": "https://schema.org",
	"@type": "FAQPage",
	mainEntity: items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
});
