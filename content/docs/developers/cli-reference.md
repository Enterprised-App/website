---
title: CLI reference for agents
description: Every command of the enterprised command line tool: flags, what it prints, exit codes, JSON output, signing in from an agent and the errors you will meet.
group: Developers
order: 15.5
lastReviewed: 2026-12-26
tags: [developers, cli, ai, agents, reference]
---

Every command of the `enterprised` command line tool, with its flags, what it prints, its exit codes and the mistakes agents make most. Written for coding agents such as Claude Code and Codex, and for the people who work with them.

**Release status.** The sign-in steps (`login --start` and `login --wait`), `chat`, and `deploy` for a static site are in the next release of the `enterprised-sdk` package. Version 0.3.0 on npm does not have them yet. Everything else here is in 0.3.0.

## The rules, in order of how often they matter

1. **Run it with `npx enterprised <command> --json` when you are an agent.** With `--json`, a command prints exactly one JSON line on standard output and nothing else you need to parse. Success is `{"ok":true, ...}`. Failure is `{"ok":false,"error":"…","code":<exit code>,"reason":"snake_case","fix":"…"}`. Do what `fix` says.
2. **The exit code tells you what kind of failure it was.** 0 done, 1 failed, 2 wrong usage, 3 conflict (for example the name is taken), 4 not signed in.
3. **The CLI never asks a question.** It does not prompt when there is no terminal, when `CI` is set, or when `--yes` is given.
4. **Signing in needs a person.** They must open a link and approve. Do it in two steps so you can show them the link at once (see `login` below). Never run plain `login` as an agent: it waits up to 15 minutes and you see no output until it ends.
5. **Test locally before you deploy.** `dev` and `test-call` use a local database and never touch live data. Nothing is live until `deploy`.
6. **Never print a token or commit it.** Keep `enterprised/.dev.vars` and `.enterprised/` out of git as well.

## Commands

### login, whoami, logout

Account-level sign-in. The token is stored in `~/.config/enterprised/config.json` (mode 600). Set `ENTERPRISED_CONFIG_DIR` to use another folder. `ENTERPRISED_TOKEN` overrides the stored token.

For an agent, sign in in two steps:

```sh
npx enterprised login --start --json
```

This prints the approval link and code and returns at once:

```json
{"ok":true,"pending":true,"url":"https://app.enterprised.app/cli/authorize?code=ABCD-2345","code":"ABCD-2345","expiresInMinutes":15,"next":"Tell the user to open this link now and approve it, then run `enterprised login --wait`."}
```

**Put the link and the code in your reply to the user straight away.** Then run:

```sh
npx enterprised login --wait --json
```

It waits for the approval and answers `{"ok":true,"server":"…","email":"…","access":"full"}`. If the user has not signed in to the Enterprised dashboard in their browser, the link sends them to the login page first and then on to the approval page. The code works for 15 minutes. After that, run `login --start` again.

For a person at a terminal, `npx enterprised login` opens the browser and waits in one step.

| Flag | What it does |
| --- | --- |
| `--start` | Print the link and return at once. |
| `--wait` | Finish a login that `--start` began. |
| `--read` | Ask for a read-only token. |
| `--no-browser` | Do not open the browser. |
| `--name <text>` | The token's name in Settings. Defaults to the computer's name. |
| `--server <url>` | Another server. Also `ENTERPRISED_URL`. |
| `--json` | One JSON line. |

`whoami` shows the email, token name and access (`{"ok":true,"server":"…","email":"…","tokenName":"…","access":"full"}`). It exits 4 when you are not signed in. `logout` removes the stored token from this computer; to disable the token everywhere, revoke it at https://app.enterprised.app/agent.

### init

Adds an `enterprised/` folder to the app in the current folder: `schema.ts` (the tables), `functions.ts` (queries and mutations), `worker.ts` and `wrangler.jsonc`, plus a local admin key in `enterprised/.dev.vars`. It also writes `AGENTS.md` and `CLAUDE.md` with instructions for agents. It never overwrites a file unless you pass `--force`.

`init --template social` writes a working social app instead (profiles, posts, follows, likes, comments, notifications and photos, with a web app). It stops if `enterprised/` already exists.

Output: `{"ok":true,"written":["…"],"skipped":["…"]}`. Next, run `npm i enterprised-sdk wrangler` and then `dev`.

### dev

Runs the project on your computer with wrangler. The admin panel is at the printed address plus `/admin`. Run it in the background. With `--json` it prints one line when it is ready:

```json
{"ready":true,"url":"http://localhost:8787","adminUrl":"http://localhost:8787/admin","port":8787}
```

Wrangler's own output goes to standard error in that mode. `--port <number>` picks the port. The address is saved in `.enterprised/dev.json` so `test-call` can find it. Fails with `no_project` when there is no `enterprised/` folder.

### test-call

```sh
npx enterprised test-call <function> '<json arguments>' [--kind query|mutation|action] [--url <address>]
```

Calls a function on the running dev server, so you do not need curl. Without `--kind` it tries query, then mutation, then action. The result is one JSON line: `{"ok":true,"kind":"query", …}`. The arguments must be valid JSON in quotes, or it exits 2. If the dev server is not running it fails with `dev_not_running`.

### doctor

Checks the project and your sign-in and gives a fix for each problem. Checks: `node` (20 or newer), `project` (the four files exist), `typecheck` (schema and functions compile, needs `typescript` installed), `wrangler`, `token` and `token-valid`.

With `--json`: `{"ok":true|false,"checks":[{"name","status":"ok"|"warn"|"fail","message","fix"}], …}`. Exit 0 when nothing failed, 4 when the only failures are about the token, otherwise 1. A `warn` is not a failure.

### create

`npx enterprised create <name>` makes a hosted project and prints `{"ok":true,"project":"<slug>","apiUrl":"…","dashboardUrl":"…"}`. Needs a token. You can have up to 20 projects. A name that is taken exits with an error naming the address.

### deploy a project

`npx enterprised deploy <project>` bundles `enterprised/` and runs it on Enterprised. It checks the token first, then typechecks `schema.ts` and `functions.ts` (a type error stops it with `type_errors`; `--force` skips that check, so do not use it unless asked), then builds with esbuild, then uploads.

| Flag | What it does |
| --- | --- |
| `--site <folder>` | Also publish a built frontend (for example `dist`) at the project's site address. |
| `--spa` | A single-page app: unknown paths get `index.html`. |
| `--force` | Deploy even with type errors. |

Output: `{"ok":true,"project":"…","apiUrl":"…","dashboardUrl":"…","siteUrl":"…","siteFiles":42}`. Your data stays between deploys.

### deploy a static site

`npx enterprised deploy` in a folder with no `enterprised/` backend publishes a built static site, such as an Astro build, in one command. There is no project to create first.

```sh
npm run build
npx enterprised deploy
```

It finds `dist/`, `build/` or `out/` (the first with an `index.html`), signs you in the first time when it has a terminal, and publishes. The site is named after `name` in `package.json` without an `@scope`, and the same name again replaces the files. Output: `{"ok":true,"site":"my-blog","siteUrl":"https://my-blog.enterprised.dev","files":42,"created":true}`.

| Flag | What it does |
| --- | --- |
| `--site <folder>` | Publish this folder instead of the auto-detected one. |
| `--name <name>` | The site's name and address: 3 to 40 lowercase letters, numbers or dashes. |
| `--spa` | A single-page app: unknown paths get `index.html`. |

Limits: 2,000 files, 25 MB for each file and 50 MB in all. Dot-files and dot-folders are left out. A name used by another account, by a store, or reserved (for example `www` or `app`) exits 3 with the reason `name_taken`; pick another with `--name`. Without a token and without a terminal it exits 4. An Astro project that uses an adapter or `output: "server"` is warned about: only the built static files are published, so pages that need a server do not work.

### chat

`npx enterprised chat` (or just `enterprised` in a terminal) opens a chat with Enterprised AI about one of your stores. It needs a token with full access. Ask mode only reads the store. Build mode edits its files and shows each change as a diff; changes go live when published. Inside the chat: `/build`, `/ask`, `/new`, `/store`, `/help`, `/exit`.

For an agent, send one message and exit:

```sh
npx enterprised chat "<message>" --store <slug> [--build] --json
```

`--json` prints one JSON event per line: `text` (a piece of the answer), `tool` and `tool_input` (a step it is taking), `changed` (a file changed, with `before` and `after`), `error`, and `done`. A read-only token can only ask.

## Environment variables

| Variable | What it does |
| --- | --- |
| `ENTERPRISED_TOKEN` | A token to use instead of the stored one. Make one at https://app.enterprised.app/agent. |
| `ENTERPRISED_URL` | Another server. Defaults to `https://app.enterprised.app`. |
| `ENTERPRISED_CONFIG_DIR` | Where the stored sign-in lives. Defaults to `~/.config/enterprised`. |
| `CI` | Marks a non-interactive run. |
| `NO_COLOR` | Turns off colour in `chat`. |

## Errors and what to do

| Reason | Exit | What it means and the fix |
| --- | --- | --- |
| `not_logged_in` | 4 | No token, or the server rejected it. Run `login --start`, show the user the link, then `login --wait`. Or set `ENTERPRISED_TOKEN`. |
| `usage` | 2 | A missing or wrong argument. The message says what to give. |
| `no_project` | 1 | There is no `enterprised/` folder. Run `init`. |
| `type_errors` | 1 | `schema.ts` or `functions.ts` do not compile. Fix them. |
| `build_failed` | 1 | esbuild failed. Fix the errors it printed. |
| `no_site_files` | 1 | The build folder is missing or empty. Build your site first. |
| `name_taken` | 3 | Another account, a store, or a reserved word uses that name. Pass `--name`. |
| `dev_not_running` | 1 | `test-call` could not reach the dev server. Start `dev` in the background. |
| `network` | 1 | The server could not be reached. Check the network or `ENTERPRISED_URL`. |
| `api_error` | 1 | The server refused. The message is its own. |

## Frequently asked questions

### How does an agent sign in?

In two steps: `login --start`, show the user the link it prints, then `login --wait`. See login above. Or give it a token in `ENTERPRISED_TOKEN`.

### What is the difference between the CLI and the MCP server?

They share the same tokens but do different jobs. The [MCP server](/docs/developers/mcp-server) lets an agent manage your stores and projects from inside Claude or Codex, and every tool is listed in the [MCP tools reference](/docs/developers/mcp-tools-reference). The CLI builds, tests and deploys code on your own computer.

### Can I deploy without a terminal?

Yes. Use the `deploy_site` MCP tool for a site, or the REST API in the [API reference](/docs/developers/api-reference).

### Where is the project's data stored?

On Enterprised. Local runs use a separate local database, so testing never touches live data.

## Related

- [Build apps with the Enterprised CLI and your coding agent](/docs/developers/build-apps-with-the-cli)
- [MCP tools reference](/docs/developers/mcp-tools-reference)
- [MCP server](/docs/developers/mcp-server)
- [Authentication and scopes](/docs/developers/authentication-and-scopes)
- [Contact support](/docs/trust/contact-support)
