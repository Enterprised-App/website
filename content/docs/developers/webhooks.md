---
title: Webhooks and events
description: Get a signed call to your own https address for every order, refund, return, dispute, product, stock and customer event, with retries, replay and an event feed you can poll.
group: Developers
order: 3
lastReviewed: 2026-12-18
tags: [developers]
---

A webhook tells your system the moment something happens in your store. Enterprised calls an `https` address you choose with a signed JSON message. If your server is down, it tries again later, and you can send any message again.

## Add a webhook

1. In your store admin, click **Webhooks** at the bottom of the sidebar.
2. Under **Address to send to**, enter your `https://` address.
3. Choose **Anything happens (every event, including new ones)**, or tick the events you want.
4. Click **Add webhook**.
5. Copy the signing secret. It is shown once. Use **Send a test** to check your server answers.

A store can have up to 5 webhooks. The address must be a public `https` domain name: no IP addresses, no `localhost`, no internal names, no username or password, and only the standard port.

You can **Pause** a webhook. A paused one holds its deliveries, and sends them when you **Resume**. **Make a new secret** (see below) replaces the secret.

## Events

| Event | When it happens |
| --- | --- |
| `order.created` | An order is placed. Online ones may still be unpaid |
| `order.paid` | An order is paid |
| `order.updated` | An order's status, confirmation or refunded total changes |
| `order.cancelled` | An order is cancelled |
| `order.fulfilled` | An order is fulfilled |
| `order.refunded` | A refund is made on an order |
| `refund.created`, `refund.processed`, `refund.failed` | A refund is started, completed by the gateway, or refused |
| `return.requested`, `return.approved`, `return.rejected`, `return.refunded` | A return request moves along |
| `dispute.created`, `dispute.updated` | A payment is disputed, or a dispute changes status |
| `cart.abandoned` | An online order is still unpaid after an hour |
| `product.created`, `product.updated`, `product.deleted` | A product is added, changed or removed |
| `inventory.low`, `inventory.out`, `inventory.adjusted` | Stock falls to its warning level, sells out, or is changed by hand or import |
| `customer.created`, `customer.updated` | A new customer checks out, or a customer's name or phone changes |
| `entry.created` | A visitor submits one of your collection forms |
| `lead.created` | An enquiry comes in |
| `member.created` | Someone signs up as a member |
| `newsletter.subscribed` | Someone confirms the newsletter |

`cart.abandoned` is for orders started online and left unpaid. It is not the email list of the [cart reminders](/docs/email-and-whatsapp/cart-reminders).

## What you receive

Each call is a `POST` with a JSON body:

```json
{
  "id": "2c1f…",
  "event": "order.paid",
  "apiVersion": "…",
  "sequence": 1042,
  "createdAt": "2026-12-18T09:30:00.000Z",
  "store": "your-store",
  "data": { }
}
```

- `id` is the event's own id. A resend has the same `id`, so your system can skip one it already has.
- `sequence` always grows, so you can see gaps.
- The headers are `x-enterprised-event` (the event name) and `x-enterprised-signature`. The user agent is `Enterprised-Webhooks/2`.

## Check the signature

The signature header looks like `t=1766050200,v1=<hex>`. The `v1` value is an HMAC-SHA256, in hex, of the text `<t>.<raw body>` with your signing secret as the key. Compute it on the exact bytes you received and compare. Reject the call if the signature doesn't match or `t` is too old, for example over 5 minutes, so an old call can't be replayed at you.

While you are changing a secret, the header holds two `v1` values. Accept the call if any of them matches.

## Answers, timeouts and retries

- Answer with any `2xx` status. Anything else, or no answer within 5 seconds, is a failure. Redirects are not followed.
- A failed delivery is tried again after 1 minute, 5 minutes, 30 minutes, 2 hours, 8 hours and 24 hours: seven tries in about 35 hours. After the last it is marked **failed** and kept.
- Only the first part of your server's answer is saved, so you can see what it said.

## See deliveries and send them again

Open **Webhooks**. The list shows every delivery with its event, address, status, the number of tries, how long your server took and what it answered. Filter by address, event or status. Click **Replay** on one to send it again with fresh retries.

To send many past events again, for example after your server was down or to fill a new system, use `replay_events` (see below).

## Change the secret without missing anything

Click **Make a new secret**. The old secret also keeps signing for 24 hours, so your server can switch over without missing a call. Through the API you can choose the overlap from 0 to 168 hours.

## Poll instead

If you can't receive calls, read the same events yourself. `list_events` (`GET /events`) returns what happened in your store, oldest first, kept for 30 days. Pass the `cursor` it returns as `after` on the next call and you only get what is new, so polling misses nothing. You can filter by event type. See [Building with AI agents](/docs/developers/ai-agents) and the [API reference](/docs/developers/api-reference) once they list these routes.

## For AI agents and your own code

| Operation | What it does |
| --- | --- |
| `list_webhooks` | Webhooks with their recent deliveries and counts. Secrets are never returned |
| `add_webhook`, `update_webhook`, `delete_webhook` | Make, pause or change events of, and remove a webhook |
| `rotate_webhook_secret` | New secret, shown once, with an overlap |
| `test_webhook` | Send a test event and report the answer |
| `list_failed_deliveries` | Deliveries that gave up, or those in another state |
| `replay_delivery` | Send one delivery again |
| `list_events`, `replay_events` | Read the event feed, and send a range of past events to your webhooks again, up to 1,000 deliveries a call |

## If something goes wrong

- **The test fails.** Check that the address is `https`, publicly reachable and answers within 5 seconds. A redirect counts as a failure.
- **Calls stop coming.** Check the webhook is not paused, and look in the delivery list for the answer your server gave.
- **Your server saw the same event twice.** That is possible after a retry or a replay. Use `id` to skip ones you have.

## Related

- [Authentication and scopes](/docs/developers/authentication-and-scopes)
- [Rate limits](/docs/developers/rate-limits)
- [Errors](/docs/developers/errors)
