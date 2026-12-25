---
title: Connect services to your project without pasting keys into code
description: Connect Claude, Codex, Gemini, Sarvam or Stripe to a project from its dashboard or through your agent, then call them from your functions without holding the key.
group: Developers
order: 17
lastReviewed: 2026-12-26
tags: [developers, integrations, projects, agents]
---

A project's functions often need to call another service: an AI model, or Stripe. Instead of pasting a secret key into your code or environment variables, you connect the service once. Your function then asks Enterprised to make the call, and Enterprised adds the key. The key never reaches your code, your logs or your agent.

> [!NOTE]
> **Release status.** Connecting services, the dashboard page and the agent tools are live. The `ctx.integrations` helper works in projects you deploy now. Its TypeScript types arrive with the next `enterprised-sdk` release, which is not on npm yet. Projects uploaded before this release need one more `deploy` to get it.

## Connect a service

1. Open **Projects**, choose the project, then **Integrations**. The address is `app.enterprised.app/projects/<project>/integrations`.
2. Pick a service, paste its key and click **Connect**. Enterprised checks the key with the service first, and refuses one that does not work.
3. To change a key, connect again. A blank field keeps the saved one. **Test** checks the saved key. **Disconnect** removes it, and your functions can no longer use that service.

Saved keys are never shown again, on the page or to an agent.

## Services you can connect

| Service | Calls go to |
| --- | --- |
| Claude | `api.anthropic.com` |
| Codex (OpenAI) | `api.openai.com` |
| Gemini | `generativelanguage.googleapis.com` |
| Sarvam | `api.sarvam.ai` |
| Stripe | `api.stripe.com` |

These are the services where one key goes to one fixed address. There is no email-sending service in this list yet, and Slack and Discord are not offered, because their secret is the address itself.

## Use it from a function

In an action, call the service with `ctx.integrations.fetch`. It takes the service name, a path and the usual `fetch` options:

```ts
export const makeCustomer = action({
	args: { email: v.string() },
	handler: async (ctx, { email }) => {
		const res = await ctx.integrations.fetch("stripe", "/v1/customers", {
			method: "POST",
			headers: { "content-type": "application/x-www-form-urlencoded" },
			body: new URLSearchParams({ email }),
		});
		return await res.json();
	},
});
```

The call is limited on purpose:

- The path must start with a single `/`, and the call can only go to the service's own address from the table. Anything else is refused.
- Redirects are not followed.
- Your own `Authorization`, cookie and key headers are dropped, and the saved key is used.
- A request body over 1 MB is refused.
- If the service repeats your key back in its answer, it is replaced with `[hidden]`.

## Let your agent do it

Agents with access to your account have four tools: `list_project_integrations`, `connect_project_integration`, `disconnect_project_integration` and `test_project_integration`. The key you give an agent goes in once when it connects, and is not sent back. The list tool works with a read-only key. See the [MCP server](/docs/developers/mcp-server).

## Frequently asked questions

### Is this the same as the integrations for my store?

No. Store integrations, such as Razorpay or Delhivery, belong to a store. These belong to a project. They are connected separately.

### Can I use a service that is not in the list?

For now, put its key in the project's environment variables, which your functions read from `ctx.env`. Those are visible to your code, so keep them out of anything you share. The agent tool `get_project_env` is not available to read-only keys because of that.

### Where do I see who connected what?

Connecting and disconnecting from the dashboard are recorded in your audit log. Calls an agent makes are recorded too, with the key hidden.

Also see [Build apps with the CLI](/docs/developers/build-apps-with-the-cli) and [Sign-in for your apps](/docs/developers/sign-in-for-your-apps).
