---
title: Always-on servers: virtual machines and bare metal
description: Ask for a virtual machine that runs 24/7 for your backend, or a bare metal server on demand. Sizes, prices per hour and per month, what is and is not included, and how to ask.
group: Developers
order: 19
lastReviewed: 2026-12-26
tags: [developers, servers, virtual-machines, bare-metal, pricing]
---

Enterprised projects run on serverless by default, and that suits most apps and sites. If your **backend** needs a server that stays on, 24 hours a day, you can ask for a virtual machine instead. For a whole physical server to yourself, ask for bare metal.

These are for backends, not for your website's pages. Both are **available on request**: there is no button for them in the dashboard yet, so you ask us and we set one up.

## How to ask

1. Open [Pricing](/pricing) and use the calculator under **Always-on servers for your backend** to pick a type, a size and how many servers.
2. Select **Ask for a virtual machine** (or **Ask for a bare metal server**). It opens the [contact page](/contact).
3. Tell us the size you picked, how many servers, and what it will run.

## Virtual machines

Every virtual machine runs all the time. Prices are in US dollars. Indian bills are in rupees with 18% GST added (the pricing page works the rupees out at ₹85 to the dollar). A month is 730 hours.

Virtual machines are priced at AWS's own on-demand rate for Linux in Mumbai (ap-south-1), checked 26 December 2026. The same date is shown on the pricing page.

Pick a type by what your backend needs:

### Lightweight

Small and cheap, for light work with the odd spike: bots, small APIs, cron jobs, side projects.

| Size | vCPU | Memory | Per hour | Per month |
| --- | --- | --- | --- | --- |
| t3.nano | 2 | 0.5 GB | $0.0056 | $4.09 |
| t3.micro | 2 | 1 GB | $0.0112 | $8.18 |
| t3.small | 2 | 2 GB | $0.0224 | $16.35 |
| t3.medium | 2 | 4 GB | $0.0448 | $32.70 |
| t3.large | 2 | 8 GB | $0.0896 | $65.41 |
| t3.xlarge | 4 | 16 GB | $0.1792 | $130.82 |
| t3.2xlarge | 8 | 32 GB | $0.3584 | $261.63 |

### Lightweight, ARM

About half the price of Lightweight, on ARM processors. Your software has to run on ARM.

| Size | vCPU | Memory | Per hour | Per month |
| --- | --- | --- | --- | --- |
| t4g.nano | 2 | 0.5 GB | $0.0028 | $2.04 |
| t4g.micro | 2 | 1 GB | $0.0056 | $4.09 |
| t4g.small | 2 | 2 GB | $0.0112 | $8.18 |
| t4g.medium | 2 | 4 GB | $0.0224 | $16.35 |
| t4g.large | 2 | 8 GB | $0.0448 | $32.70 |
| t4g.xlarge | 4 | 16 GB | $0.0896 | $65.41 |
| t4g.2xlarge | 8 | 32 GB | $0.1792 | $130.82 |

### General purpose

4 GB of memory for each vCPU. A good default for most backends.

| Size | vCPU | Memory | Per hour | Per month |
| --- | --- | --- | --- | --- |
| m7i.large | 2 | 8 GB | $0.1061 | $77.42 |
| m7i.xlarge | 4 | 16 GB | $0.2121 | $154.83 |
| m7i.2xlarge | 8 | 32 GB | $0.4242 | $309.67 |
| m7i.4xlarge | 16 | 64 GB | $0.8484 | $619.33 |
| m7i.8xlarge | 32 | 128 GB | $1.6968 | $1,238.66 |
| m7i.12xlarge | 48 | 192 GB | $2.5452 | $1,858.00 |
| m7i.16xlarge | 64 | 256 GB | $3.3936 | $2,477.33 |
| m7i.24xlarge | 96 | 384 GB | $5.0904 | $3,715.99 |

### Compute

2 GB for each vCPU, for busy CPUs: game servers, encoding, heavy APIs.

| Size | vCPU | Memory | Per hour | Per month |
| --- | --- | --- | --- | --- |
| c7i.large | 2 | 4 GB | $0.0893 | $65.15 |
| c7i.xlarge | 4 | 8 GB | $0.1785 | $130.31 |
| c7i.2xlarge | 8 | 16 GB | $0.3570 | $260.61 |
| c7i.4xlarge | 16 | 32 GB | $0.7140 | $521.22 |
| c7i.8xlarge | 32 | 64 GB | $1.4280 | $1,042.44 |
| c7i.12xlarge | 48 | 96 GB | $2.1420 | $1,563.66 |
| c7i.16xlarge | 64 | 128 GB | $2.8560 | $2,084.88 |
| c7i.24xlarge | 96 | 192 GB | $4.2840 | $3,127.32 |

### Memory

8 GB for each vCPU, for big datasets and caches.

| Size | vCPU | Memory | Per hour | Per month |
| --- | --- | --- | --- | --- |
| r6i.large | 2 | 16 GB | $0.1300 | $94.90 |
| r6i.xlarge | 4 | 32 GB | $0.2600 | $189.80 |
| r6i.2xlarge | 8 | 64 GB | $0.5200 | $379.60 |
| r6i.4xlarge | 16 | 128 GB | $1.0400 | $759.20 |
| r6i.8xlarge | 32 | 256 GB | $2.0800 | $1,518.40 |
| r6i.12xlarge | 48 | 384 GB | $3.1200 | $2,277.60 |
| r6i.16xlarge | 64 | 512 GB | $4.1600 | $3,036.80 |
| r6i.24xlarge | 96 | 768 GB | $6.2400 | $4,555.20 |

### Graphics (GPU)

One GPU each, for graphics, game streaming, video and machine learning.

| Size | vCPU | Memory | GPU | Per hour | Per month |
| --- | --- | --- | --- | --- | --- |
| g4dn.xlarge | 4 | 16 GB | 1 | $0.5790 | $422.67 |
| g4dn.2xlarge | 8 | 32 GB | 1 | $0.8280 | $604.44 |
| g4dn.4xlarge | 16 | 64 GB | 1 | $1.3250 | $967.25 |
| g4dn.8xlarge | 32 | 128 GB | 1 | $2.3950 | $1,748.35 |

## Bare metal, on demand

A bare metal server is a whole physical machine that only you use. The Starter servers start at $5 a month. Ask us for the current Starter options. The two larger servers are set up on demand, and priced per hour and per month.


| Server | vCPU | Memory | Per hour | Per month |
| --- | --- | --- | --- | --- |
| Starter | Ask us | Ask us | n/a | From $5.00 |
| Large | 96 | 384 GB | $5.09 | $3,715.99 |
| Extra large | 192 | 768 GB | $10.18 | $7,431.98 |

## What the prices do not include

- **Storage and data transfer** are not in these prices. Tell us what you need when you ask.
- Prices exclude GST. Indian bills add 18%.

## Which one should I choose?

| If your backend is... | Choose |
| --- | --- |
| A small bot, API or scheduled job | Lightweight, or Lightweight, ARM if your software runs on ARM |
| A typical app backend | General purpose |
| CPU-heavy: game servers, encoding, busy APIs | Compute |
| Memory-heavy: large datasets or caches | Memory |
| Graphics, game streaming, video or machine learning | Graphics (GPU) |
| Needs a whole physical machine | Bare metal |

## Frequently asked questions

### Is this the same as serverless?

No. Serverless runs your code only when something calls it, and you pay for usage. A virtual machine runs all the time, so what it costs depends on its size and not on how many requests you get. Prices are quoted per hour and per month.

### Can I use a virtual machine for my website's pages?

These are meant for backends. Your site's pages are served by your project or store as usual.

### Why does the Lightweight, ARM type cost less?

It runs on ARM processors, which cost less. Your software has to run on ARM.

## Related

- [Serverless or an always-on server: which does your backend need?](/guides/serverless-vs-always-on-server)
- [Plans and limits](/docs/account-and-billing/plans-and-limits)
- [Build apps with the CLI](/docs/developers/build-apps-with-the-cli)
- [Connect services to a project](/docs/developers/connect-services-to-a-project)
- [Pricing](/pricing)
- [Contact support](/docs/trust/contact-support)
