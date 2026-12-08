---
title: A home server that hosts this site
tagline: A 2011 laptop running Ubuntu Server and Docker serves this website and a personal AI agent, behind CGNAT, with zero open ports.
kind: personal
status: live
year: 2026
tags: [Tools, MLOps]
featured: false
order: 9
cover: ../../../assets/projects/homelab-cover.png
coverAlt: "Cover: real terminal output from the home server (a 2011 Dell Inspiron N7110) showing the healthy site container using 8.7 MB of RAM and an active Cloudflare Tunnel, next to how a visit reaches it with zero open ports."
problem: >-
  Small services do not need a cloud bill. But a home connection behind CGNAT has no public IP and cannot accept
  incoming connections, and exposing a home machine to the internet is a security risk.
solution: >-
  An old laptop turned into a Docker host. This site is served by nginx in a container and published through a
  Cloudflare Tunnel, an outbound-only connection, so the router opens no ports. Admin access goes through
  Tailscale. The same host runs a Telegram AI agent that uses long polling for the same reason.
results:
  - value: '0'
    label: ports opened on the home router
  - value: '$0'
    label: hosting cost for the website (domain aside)
  - value: '$1–3'
    label: per month of LLM API usage for the personal AI agent
stack: [Ubuntu Server, Docker Compose, nginx, Cloudflare Tunnel, Tailscale, GitHub Actions, Cloudflare Pages (mirror)]
architecture:
  - title: Public traffic (outbound only)
    steps:
      - label: Visitor
      - label: Cloudflare edge
        note: TLS, caching, DDoS protection
      - label: cloudflared container
        note: outbound tunnel from the laptop
      - label: nginx container
        note: static site, gzip, cache headers
  - title: Administration
    steps:
      - label: My PC / phone
      - label: Tailscale
        note: private mesh VPN
      - label: SSH to the server
links:
  github: https://github.com/Med00amine/telegram-ai-secretary
---

**The machine.** A 2011 Dell Inspiron (2nd-gen Core i-series, 8 GB RAM, an old HDD) running Ubuntu Server and Docker
Compose. Too weak for a language model, which is fine: everything that needs a model calls a cheap API, and
everything else, including the databases, stays local.

**Publishing without opening a port.** The connection is a 5G home router behind CGNAT. The website is a static Astro
build served by `nginx:alpine` with gzip and long-lived cache headers for fingerprinted assets. A `cloudflared`
container opens an outbound tunnel to Cloudflare, which terminates TLS and serves the domain. The compose file
publishes no host ports at all, except an optional `127.0.0.1:8080` for local checks.

**A backup that costs nothing.** GitHub Actions builds the site on every push, and can deploy the same build to
Cloudflare Pages as a mirror, so the site stays up if the laptop is off.

**What else runs there.** A Telegram AI agent with tool calling that plans my day around my calendar, tracks expenses,
summarises email (it drafts replies, never sends) and answers questions about PDFs I send it. It uses long polling
(outgoing connections only), and its container also publishes zero ports. 44 tests, SQLite, MIT-licensed.

**Why this is on a client site.** The same setup (Docker Compose, outbound-only tunnels, a private admin network)
is how I deploy private AI assistants on a client's own hardware when their documents must not leave the building.
