---
title: Build apps with the Enterprised CLI and your coding agent
description: Sign in once from the terminal, build and test your project on your own computer, then deploy it. Made for Claude Code, Codex and other coding agents.
group: Developers
order: 15
lastReviewed: 2026-12-26
tags: [developers, cli, sdk, agents, projects]
---

The `enterprised` command in the `enterprised-sdk` package builds **projects**: your own tables, functions and live queries, with a dashboard, hosted on Enterprised. You, or your coding agent, build and test the project on your own computer first, and deploy it when it works.

> [!NOTE]
> **Release status.** The server side described here is live. In the `enterprised-sdk` package on npm, version 0.3.0 has `init`, `dev`, `create` and `deploy`. `login`, `whoami`, `logout`, `doctor`, `test-call`, `--json`, the exit codes, the agent files written by `init` and `init --template` are in the next release, which is not published yet. Until then you can use `ENTERPRISED_TOKEN` as shown below.

## Sign in from the terminal

```sh
npx enterprised login
```

The command prints a link and a short code, and opens the link in your browser if you are at a terminal. Check that the code on the page matches the one in your terminal, choose **Full access** or **Read only**, and click **Allow**. The terminal then saves a token. You do not copy anything by hand.

- The token is saved in `~/.config/enterprised/config.json`, readable only by you. It is sent only to the Enterprised server it came from.
- `npx enterprised whoami` shows who you are signed in as and what the token may do.
- `npx enterprised logout` removes the saved token from your computer. To stop the token working everywhere, revoke it at [app.enterprised.app/agent](https://app.enterprised.app/agent).
- `--no-browser` only prints the link. `--read` asks for a read-only token.
- On a server or in CI, where nobody can click a link, create a token at [app.enterprised.app/agent](https://app.enterprised.app/agent) and set `ENTERPRISED_TOKEN`. That takes priority over the saved token.

## The loop for a coding agent

`npx enterprised init` makes an `enterprised/` folder with `schema.ts`, `functions.ts` and `worker.ts`. It also writes `AGENTS.md` and `CLAUDE.md` (the same text) into the project. They tell Claude Code, Codex and other agents how the project is laid out and the loop to follow. It never overwrites a file that exists, unless you pass `--force`.

1. `npx enterprised dev --json` runs the project on your computer and prints one line when it is ready, with the local address, the dashboard address and the port.
2. `npx enterprised test-call addTask '{"text":"hello"}'` calls a function on that local server, so the agent can check what it built without writing `curl` commands. Add `--kind query`, `mutation` or `action` to be exact.
3. `npx enterprised doctor` checks Node, the project files, a TypeScript check, `wrangler` and your sign-in, and prints a fix for each problem.
4. `npx enterprised create my-app`, once, makes the hosted project. `npx enterprised deploy my-app` puts your functions on it. Your data stays. Deploy prints the live address and the dashboard address, and refuses when the TypeScript check fails, unless you pass `--force`.

Nothing is deployed until you run `deploy`. Local runs use a local database and never touch your live data.

## For scripts and agents

- `--json` on `init`, `create`, `deploy` and `doctor` prints one JSON object on standard output. Errors look like `{"ok":false,"error":"…","code":4,"reason":"not_signed_in","fix":"…"}`.
- The CLI never waits for an answer when there is no terminal, when `CI` is set, or when you pass `--yes`.
- Exit codes: `0` done, `1` failed, `2` wrong usage, `3` conflict, `4` not signed in or not allowed.
- Do not print the token or commit it. The `AGENTS.md` that `init` writes tells agents the same.

## Other things the CLI can start from

`npx enterprised init --template social` starts from a working social app. See [Build a social app](/docs/developers/social-app-template).

## Frequently asked questions

### Can my agent sign in without me?

No. The first sign-in needs you to approve a code in your browser, so the token is always one you chose. After that the agent uses the saved token, with the access you picked.

### Is this the same as the MCP server?

They share the same tokens but do different jobs. The [MCP server](/docs/developers/mcp-server) lets an agent manage your stores and projects from inside Claude or Codex. The CLI is for building the project's code on your computer and deploying it.

### Does `dev` need an Enterprised account?

No. `init` and `dev` work without signing in. You need to sign in for `create` and `deploy`.

### Where do I see what my agent changed?

Open the project in your dashboard. For stores, every change an agent makes is in the Agents log. See [Authentication and scopes](/docs/developers/authentication-and-scopes) for what each access level can do.
