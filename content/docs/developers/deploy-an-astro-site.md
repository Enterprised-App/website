---
title: Deploy an Astro site on Enterprised
description: Deploy an Astro site on Enterprised with two commands: npm run build, then npx enterprised deploy. Steps, options, what works and what does not yet.
group: Developers
order: 20
lastReviewed: 2026-12-26
tags: [developers, astro, deploy, static-site, cli]
---

Deploying an Astro site on Enterprised takes two commands: build it, then publish it.

```sh
npm run build
npx enterprised deploy
```

`deploy` finds your build folder (`dist/` for Astro), signs you in the first time through your browser, and publishes the files. Run the same command again to update the site.

**Release status.** This page describes the next release of the `enterprised` command; version 0.3.0 on npm does not have it yet. Publishing a site also needs Enterprised's project sites switched on. Until they are, `deploy` uploads your files and tells you the site is not being served yet. We will remove this note when both are live.

## What you need

- An Astro project that builds to static files. This is Astro's default, so a new project already does.
- Node.js and the `enterprised` command (`npx` fetches it, nothing to install).
- An Enterprised account. You can have up to 20 projects, and a published site is one of them.

## Deploy your Astro site

1. **Build.** Run `npm run build`. Astro writes the site to `dist/`.
2. **Deploy.** Run `npx enterprised deploy`. The first time, your browser opens so you can approve the sign-in, and the command carries on by itself.
3. **Open it.** The command prints the site's address. Run `npx enterprised deploy` again after any change to replace the files.

The site is named after the `name` in your `package.json`, without an `@scope`. To choose the name, use `--name`:

```sh
npx enterprised deploy --name my-blog
```

If the name is already used by another account, the command says so and exits; pick another with `--name`. To publish a folder other than `dist/`, `build/` or `out/`, use `--site <folder>`.

## What works

- Every page, image, stylesheet and script in the build folder, with clean addresses such as `/about/`.
- Your own `404.html`, shown for pages that do not exist.
- Up to 2,000 files, 25 MB for each file and 50 MB in all.

## What does not work yet

Only the built static files are published. Pages that need a server at the moment someone visits, which is Astro's on-demand rendering with an adapter or `output: "server"`, do not work. The command warns you when your Astro configuration uses it.

## Use it with your coding agent

The command never asks questions when it has no terminal, so Claude Code, Codex and other agents can run it. Sign in once with `npx enterprised login`, or set `ENTERPRISED_TOKEN` (create one at the [agent page](https://app.enterprised.app/agent)). With `--json` it prints one line:

```json
{"ok":true,"site":"my-blog","siteUrl":"https://…","files":42,"created":true}
```

Errors are `{"ok":false,"error":"…","code":…}`. Exit codes: 0 done, 1 failed, 3 name taken, 4 not signed in.

## Frequently asked questions

### Can I deploy other static sites the same way?

Yes. The command publishes any folder that has an `index.html`, so a build from another static site tool works. This page is about Astro because that is what we have written down and checked.

### Does it support Astro on-demand rendering?

Not yet. Build a static site, or use a host that runs a server for the pages that need one.

### How do I update my site?

Build again and run `npx enterprised deploy`. The same name replaces the old files.

### Can I use my own domain?

Custom domains for stores are available. We have not yet written down how they work for published sites, so this page makes no promise about them.

## Related

- [Build apps with the Enterprised CLI and your coding agent](/docs/developers/build-apps-with-the-cli)
- [MCP server](/docs/developers/mcp-server)
- [Authentication and scopes](/docs/developers/authentication-and-scopes)
- [Contact support](/docs/trust/contact-support)
