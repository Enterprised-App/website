---
name: deploy-with-enterprised
description: Deploy the current project (website, web app or backend) to Enterprised. Use when asked to "deploy this project with enterprised.app/SKILL.md".
---

# Deploy this project with Enterprised

Enterprised hosts a project's frontend, database and server functions. Follow these steps in the user's project folder.

## 1. Get a token

Ask the user to open https://app.enterprised.app/agent, create a token and give it to you. It starts with `ent_`.
Never write it into the project's files or commit it.

## 2. Publish a website or web app

Build the project if it needs building. Only static output (HTML, CSS, JS, images) can be served: server-side rendering
and Node servers can't run as they are.

Choose a name (3-40 lowercase letters, numbers or dashes; it becomes `<name>.enterprised.dev`). Then, with the token in
`ENTERPRISED_TOKEN`, send the build folder (here `dist`):

```sh
node -e '
const fs = require("fs"), path = require("path");
const [dir, name, spa] = process.argv.slice(1);
const files = fs.readdirSync(dir, { recursive: true }).filter((f) => fs.statSync(path.join(dir, f)).isFile())
  .map((f) => ({ path: f.split(path.sep).join("/"), content: fs.readFileSync(path.join(dir, f), "base64"), encoding: "base64" }));
fetch("https://app.enterprised.app/api/sites", { method: "POST",
  headers: { authorization: "Bearer " + process.env.ENTERPRISED_TOKEN, "content-type": "application/json" },
  body: JSON.stringify({ name, files, spa: spa === "spa" }) })
  .then(async (r) => { console.log(r.status, await r.text()); process.exitCode = r.ok ? 0 : 1; });
' dist my-project
```

Add `spa` as a last argument for a single-page app with its own routing. Check the folder holds no secrets first:
every file in it becomes public. The same name replaces the whole site next time. A 409 means the name is taken.

## 3. Add a database (only if the project needs one)

Connect the MCP server: URL `https://app.enterprised.app/mcp`, header `Authorization: Bearer <token>`. In Claude Code:

```sh
claude mcp add --transport http enterprised https://app.enterprised.app/mcp --header "Authorization: Bearer <token>"
```

Call `read_docs` with page `agents`, then `define_table` on the project. The site reaches it on its own address
(`/api/query`, `/api/mutation`). Tables are private until `set_project_access` makes them public; ask the user first.

For your own server functions (TypeScript), use the CLI instead. It replaces the tables' stock runtime:

```sh
npm i enterprised-sdk wrangler
npx enterprised init          # adds enterprised/: schema.ts, functions.ts, worker.ts
npx enterprised deploy <name>
```

## 4. Report

Give the user the `siteUrl` from the answer and open it to check it loads. If the request failed or there is no
`siteUrl`, say it isn't live and show the error.

Docs: https://docs.enterprised.app/docs/developers/mcp-server
