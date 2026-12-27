# Getting Enterprised into Astro's deploy guides

Astro is selective: a new service is asked to keep its own guide, open a discussion to gauge interest, and only then add a stub page. Full guides without a stub or approval are refused. Rules: https://contribute.docs.astro.build/guides/new-third-party-guide/

Do these in order, and only after the first three are true:

1. The app change (POST /api/sites) is deployed, and project sites are switched on (PROJECTS_DOMAIN set, wildcard DNS and route added).
2. `enterprised-sdk` with `enterprised deploy` for static sites is published to npm, and `npx enterprised deploy` works from a fresh Astro project.
3. The docs page is live: https://docs.enterprised.app/docs/developers/deploy-an-astro-site (remove its "Release status" note).
4. Open a Discussion in withastro/docs with `discussion.md`.
5. If they agree, open a PR adding three things: `public/logos/enterprised.svg` (this folder's `enterprised.svg`), the line in `logos-entry.txt` added alphabetically to `src/data/logos.ts`, and `src/content/docs/en/guides/deploy/enterprised.mdx` (from `stub-enterprised.mdx`).
6. Do not write more than the stub until it is published.
