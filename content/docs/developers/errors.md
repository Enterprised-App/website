---
title: Errors
description: What API errors mean and how to handle them.
group: Developers
order: 5
lastReviewed: 2026-12-15
tags: [developers]
---

## REST

Errors are JSON with the reason in words, and the field when one is at fault:

```json
{ "error": "price must be number" }
```

| Status | Meaning |
| --- | --- |
| 400 | Invalid input. Fix what the message names. |
| 401 | Missing or wrong key. |
| 403 | The key's access is too low. |
| 404 | No such thing. |
| 409 | It changed, or it clashes. Read again before retrying. |
| 502 | An outside service (payment gateway, courier) failed. |
| 503 | Not switched on, for example publishing or payments. |

## MCP

A failed tool returns text starting with a kind: `invalid_input`, `not_found`, `conflict`, `limit_reached`, `upstream_error`, `unavailable` or `confirm_required`.

## Retrying money

If a refund or a shipment times out, check the order or shipment list before you try again.

## Related

- [API reference](/docs/developers/api-reference)
