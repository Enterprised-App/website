---
title: Serverless or an always-on server: which does your backend need?
seoTitle: Serverless vs always-on server: which backend fits?
description: Serverless vs always-on server for your backend: a decision table, how each is billed, where connections and cold starts matter, and what you manage yourself.
date: 2026-12-26
author: The Enterprised team
---

Pick **serverless** if your backend gets occasional or spiky traffic and every request finishes in seconds. Pick an **always-on server** if it must hold connections open, run background workers, or keep state in memory for hours. If your traffic is steady all day, work out both bills before you choose.

This is the serverless vs always-on server question in plain terms. *Serverless* means a platform starts your code when a request arrives and you pay for usage. An *always-on server*, such as a virtual machine, runs all the time, and you pay for the machine whether or not anyone is using it.

## Serverless vs always-on server: the decision table

| Your workload | Usually fits | Why |
| --- | --- | --- |
| Website with occasional API calls | Serverless | You pay for use, and nothing runs while nobody calls it. |
| Traffic that spikes and then stops | Serverless | The platform adds capacity for the spike and removes it after. |
| Long-lived connections, such as chat or games | Always-on | A server process can hold a connection for as long as it needs to. |
| Background workers and queues | Always-on | A worker that polls or processes all day suits a process that never stops. |
| Steady traffic all day | Compare both bills | A machine that is busy all day can cost less than per-request billing, or more. Work it out. |
| Small team with no server experience | Serverless or a managed platform | You do not patch, restart or size anything yourself. |

These are starting points, not rules. The sections below explain each row, so you can judge your own case.

## How each one is billed

**Serverless** bills for what your code uses. Platforms measure it differently:

- On Vercel, usage includes Active CPU, Provisioned Memory and Invocations. Waiting for a database or another service does not count as Active CPU time.
- On Cloudflare Workers, waiting on network requests such as `fetch()` does not count towards CPU time.
- On AWS Lambda, you are charged for the initialisation phase of a cold start as well as the invocation.

**An always-on server** bills for time. On AWS EC2, an on-demand Linux instance is billed per second, with a minimum of 60 seconds, from the time it is launched until it is stopped or terminated. The bill does not change with the number of requests. Storage and data transfer are usually billed separately.

So the cheaper choice depends on how busy the code is. Code that is idle most of the day favours serverless. Code that is busy most of the day may favour a machine. Neither is cheaper in every case.

## Where serverless works well

- **Short requests.** Lambda is, in AWS's words, designed for short-lived compute tasks that do not retain or rely upon state between invocations. Most website APIs fit that.
- **Spiky traffic.** The platform scales up on its own, and you do not pay for idle hours.
- **No machine to look after.** There is no operating system for you to patch or restart.

## Where serverless needs care

- **Cold starts.** When no warm copy of your function is ready, the platform must prepare one first. AWS says a Lambda cold start varies from under 100 ms to over 1 second, and that cold starts typically occur in under 1% of invocations. It also offers provisioned concurrency to reduce them. Other platforms handle this differently, so check yours.
- **Time limits.** A request cannot run forever. On Vercel with Fluid compute, the default maximum duration is 300 seconds. Pro and Enterprise plans can set up to 800 seconds, with 1,800 seconds as a beta extended maximum. AWS Lambda's function timeout is up to 30 minutes. Work that takes longer needs to be split up, queued or moved to a server.
- **State.** Do not keep important data in memory between requests. Vercel's own WebSocket guide says to keep room membership and counters in an external data store, because a reconnect can reach a different instance.
- **Long-lived connections.** This is the most misunderstood part, so it gets its own section.

## WebSockets and long-lived connections

Serverless platforms can hold WebSocket connections. Vercel Functions can serve them on all plans, with Fluid compute. The difference is how long they last and how they are billed:

- On Vercel, a WebSocket connection closes when the function reaches its maximum duration. Your client must reconnect, resubscribe and reload its state.
- On Vercel, even an idle WebSocket counts towards Provisioned Memory usage until the last in-flight request finishes.
- On Cloudflare, Durable Objects can keep WebSocket clients connected while the object sleeps, using the Hibernation API, and idle time is not billed as duration while it hibernates. A forced code update still disconnects WebSockets attached to the running instance.

An always-on server also drops connections when you restart it or deploy new code, so every real-time app needs reconnect logic whichever model it uses. The question is how often connections drop and how much work each drop causes.

If your app is a chat room, a multiplayer game or a live feed, and many connections stay open for long periods, an always-on server is usually the simpler model. A single process holds the connections and the state together.

## Where an always-on server works well

- **Connections that stay open** for as long as the user is there.
- **Background workers and queues** that run all day, such as sending emails or processing uploads.
- **Programs that expect to keep running**, such as game servers, bots and anything with in-memory caches.
- **Steady, predictable load**, where you can size a machine once and know the monthly cost.

## What you manage yourself on an always-on server

A server that is always on is also a server that is always yours to look after. Unless your provider says it handles a task, expect to own these:

- **Operating system updates and security patches.**
- **Restarts and recovery** when your process crashes or the machine fails.
- **Sizing.** If traffic grows past one machine, you add more and spread the load yourself.
- **Backups** of anything stored on the machine.
- **Certificates and firewall rules.**
- **Monitoring**, so you hear about a problem before your users do.

Ask any provider which of these they do before you rely on them. Providers differ, and this is the part of the bill that does not show up on a price page.

## When to compare both bills

If your traffic is steady, do a quick sum:

1. Estimate your requests, or connection-hours, in a month.
2. Price them on your serverless platform's own pricing page.
3. Price the machine that could carry the same load, including storage and data transfer.
4. Add the time you will spend looking after the server.

For the server side, a virtual machine on AWS runs 730 hours in an average month, so the monthly figure is the hourly rate times 730. The serverless side depends on the platform's pricing at the time you check, so use their pricing page and not a number from an article.

## How Enterprised fits

Enterprised projects run on serverless by default, which suits most sites and apps. If your backend needs a server that stays on, you can ask for a virtual machine or a bare metal server. These are available by request only: there is no button for them in the dashboard yet.

Virtual machines are priced at AWS's on-demand Linux rate for Mumbai, shown in US dollars per hour. For example, a `t3.small` (2 vCPU, 2 GB) is $0.0224 an hour, about $16.35 a month, and an `m7i.large` (2 vCPU, 8 GB) is $0.1061 an hour, about $77.42 a month. Storage, data transfer and GST are extra. See the full table and how to ask in [Always-on servers: virtual machines and bare metal](/docs/developers/always-on-servers), and use the calculator on [Pricing](/pricing).

If you are weighing Enterprised against another backend platform, see [Backend platform comparisons](/compare/backend) and the [developers page](/developers).

[See server sizes and prices](/docs/developers/always-on-servers) [Compare backend platforms](/compare/backend) [Pricing](/pricing)

## Frequently asked questions

### Is serverless cheaper than a server?

Not always. Serverless usually costs less when your code is idle for much of the day, because you pay for use. A server that is busy most of the day can cost less than the same load billed per request. Price both with your own numbers.

### Can serverless handle WebSockets?

Yes, on some platforms. Vercel serves WebSockets on all plans, and Cloudflare supports them through Workers and Durable Objects. On Vercel the connection closes when the function reaches its maximum duration, so your client must reconnect. Check your platform's limits before you design around it.

### What is a cold start?

A cold start is the extra time taken when a platform has to prepare a new copy of your function before it can run your code. AWS says Lambda cold starts typically occur in under 1% of invocations and vary from under 100 ms to over 1 second. A server that is always on has no such step per request.

### Do I need to know Linux to run an always-on server?

Usually yes, at least the basics: logging in, installing your software, keeping it updated and restarting it. If you do not want that work, serverless or a fully managed platform is the safer start.

### Can I start on serverless and move to a server later?

Yes, if you keep state in a database or storage service and not in memory. That makes the code easier to move in either direction.

## Sources and date checked

Written by The Enterprised team. Platform facts checked on 26 December 2026 against each vendor's own documentation:

- Vercel, [Serving WebSockets with Vercel Functions](https://vercel.com/docs/functions/websockets) (page updated 16 December 2026)
- Vercel, [Vercel Functions limits](https://vercel.com/docs/functions/limitations) (page updated 11 December 2026)
- Cloudflare, [Workers limits](https://developers.cloudflare.com/workers/platform/limits/)
- Cloudflare, [Durable Objects WebSocket best practices](https://developers.cloudflare.com/durable-objects/best-practices/websockets/)
- AWS, [Lambda execution environment lifecycle](https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html) and [Lambda quotas](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html)
- AWS, [EC2 on-demand pricing](https://aws.amazon.com/ec2/pricing/on-demand/)
- Enterprised, [Always-on servers](/docs/developers/always-on-servers) (prices checked 26 December 2026)

Platform limits and prices change. Check the vendor's page before you decide.
