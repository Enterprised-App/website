---
title: Sign-in for the people who use your app
description: Every Enterprised project has built-in sign-in by email code. No Clerk or Auth0 account needed. How it works, its limits, and how you manage your app's users.
group: Developers
order: 16
lastReviewed: 2026-12-26
tags: [developers, auth, projects, sign-in]
---

If you build an app on an Enterprised project, such as a members area, a tracker or a social app, the people who use it need to sign in. Every project has sign-in built in: a person types their email, gets a six-digit code, types it in, and is signed in. There are no passwords to store or reset.

Your functions then know who is calling, so you can keep each person's data to themselves.

> [!NOTE]
> **Release status.** The sign-in service is live for every project. The ready-made client methods (`db.auth`) and the `ctx.auth` types arrive with the next `enterprised-sdk` release, which is not on npm yet. You can call the service over HTTP today, as shown below. Projects you uploaded before this release need one more `deploy` before their functions can see built-in sessions.

## How it works

The address of your project's sign-in is `https://app.enterprised.app/p/<project>/auth`. If your project has its own site address, the same paths also work there under `/auth`.

1. Ask for a code: `POST /p/<project>/auth/request` with `{ "email": "asha@example.com" }`. Enterprised emails a six-digit code.
2. Check the code: `POST /p/<project>/auth/verify` with `{ "email": "…", "code": "123456" }`. The first time, this also creates the user. The answer has a `token`, when it expires, and the user.
3. Send the token on later calls as `Authorization: Bearer <token>`.
4. `GET /p/<project>/auth/me` says who the token belongs to. `POST /p/<project>/auth/signout` ends the session. `DELETE /p/<project>/auth/me` lets a person delete their own account.

In a function, `ctx.auth.getUserIdentity()` returns `null` for a signed-out caller. For a signed-in one it returns an object with `subject`, `issuer`, `tokenIdentifier` and `email`. It has the same shape as sign-in through an outside provider, so code you write for one works with the other. Use `tokenIdentifier` as the owner of a row, and never take "who is acting" from something the caller sends.

## Limits and safety

- A code works for 10 minutes and once. Five wrong tries cancel it.
- Each email can ask for 5 codes an hour, each internet address 20, and each project 300.
- A session lasts 30 days.
- A project can have up to 50,000 users.
- Codes and session tokens are stored only as one-way hashes. The answer to "send me a code" is the same whether or not the address is known or disabled.
- A disabled person cannot sign in, and their open sessions end.

Sign-in emails go out from Enterprised's sending address, and count towards the shared mail limit for the platform. Google sign-in and passwords are not built.

## Manage your app's users

Open **Projects**, then **Users** on the project, or go to `app.enterprised.app/projects/<project>/users`. You can search, disable or enable a person, delete them, and download the list as a CSV file. Deleting a person ends their sessions. They can sign up again with the same email.

Agents with access to your account have three tools for this: `list_project_users`, `disable_project_user` and `delete_project_user`. Deleting needs the agent to confirm with you first. The same operations are in the owner API for store keys. See the [MCP server](/docs/developers/mcp-server) and the [API reference](/docs/developers/api-reference).

## Using your own provider instead

Built-in sign-in does not stop you using Clerk, Auth0, Google, Firebase or any OpenID Connect provider. Add the provider on the project's **Sign-in and access** page, and `ctx.auth.getUserIdentity()` works the same for both. If you set a provider token in the client, it is used instead of the built-in session.

## Frequently asked questions

### Can I use my own email address and design for the sign-in email?

Not yet. Sign-in emails are sent by Enterprised.

### Can people sign in with Google?

Not through built-in sign-in. If you need Google, connect it as your own provider.

### What happens to a person's data when they delete their account?

Their sign-in record and sessions are deleted. Rows your functions saved with their `tokenIdentifier` are yours to handle: write a function that removes or anonymises them.

### Where is this used?

The [social app template](/docs/developers/social-app-template) uses it for its sign-in screen. Also see [Build apps with the CLI](/docs/developers/build-apps-with-the-cli).
