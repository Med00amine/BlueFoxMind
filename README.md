# BlueFox Mind — bluefoxmind.com

The website of **BlueFox Mind**, the founder-led AI studio of Mohamed Amine Bouzoffara.
*AI assistants that cite their sources.*

Static site built with **Astro + Tailwind CSS + TypeScript**, in **English** (`/`) and **French** (`/fr/`),
with dark/light mode, no client framework, and a few hundred bytes of JavaScript per page.
It is served by **nginx** in Docker on a home server and published through a **Cloudflare Tunnel**.

---

## Run it locally

Requirements: Node 22+.

```bash
npm install
npm run dev          # http://localhost:4321
```

| Command | What it does |
|---|---|
| `npm run dev` | Dev server with hot reload (draft projects are visible here) |
| `npm run build` | Type-check (`astro check`) and build to `dist/` |
| `npm run build:fast` | Build without the type-check (used by Docker) |
| `npm run preview` | Serve the built `dist/` locally |
| `npm run todos` | List every `TODO(amine)` and placeholder still to fill in |
| `npm run og` | Regenerate `public/og.png` and `public/apple-touch-icon.png` |

## Where things live

```
src/
  config.ts              ← email, links, booking URL, form endpoint, prices, photo switch
  i18n/ui.ts             ← shared EN/FR interface strings + locale helpers
  data/services.ts       ← the 3 services + workshop, EN and FR
  content/projects/
    en/<slug>.md         ← one case study per file (required)
    fr/<slug>.md         ← French version (optional — falls back to English)
  content.config.ts      ← the case-study schema
  views/                 ← page templates (Home, Projects, ProjectPage, Services, About, Research, Contact)
  pages/                 ← thin routes: /… for English, /fr/… for French
  components/            ← header, footer, cards, architecture diagram, booking, contact form
  assets/projects/       ← screenshots (optimised to WebP at build time)
  styles/global.css      ← design tokens (colours, fonts) and shared components
deploy/nginx.conf        ← gzip, cache headers, security headers
Dockerfile               ← Node build → nginx:alpine
docker-compose.yml       ← web + cloudflared
```

## Add a new project

1. Put screenshots in `src/assets/projects/` (PNG or JPG; they are resized and converted automatically).
2. Create `src/content/projects/en/<slug>.md`:

   ```markdown
   ---
   title: My new project
   tagline: One line — what it does, for whom.
   kind: client            # client | personal | research
   status: completed       # live | in-progress | completed
   year: 2027
   tags: [RAG]             # RAG | MLOps | Speech | Research | Tools
   featured: false         # true → shown on the home page (keep 3)
   order: 10               # lower comes first
   cover: ../../../assets/projects/my-screenshot.png
   coverAlt: What the screenshot shows.
   problem: The client's problem, in business terms.
   solution: What you built, in one or two sentences.
   results:
     - value: '42 %'
       label: what the number measures
   stack: [Python, FastAPI]
   architecture:            # optional diagram: lanes of steps
     - title: Optional lane title
       steps:
         - label: Input
         - label: Model
           note: optional detail
   links:
     github: https://github.com/…
     demo: https://…
   ---

   The detailed "What I built" story, in Markdown.
   ```

3. Optionally copy it to `src/content/projects/fr/<slug>.md` and translate it.
4. `npm run dev` to check it, then commit. The build validates every field and fails on a typo.

Set `draft: true` to keep a project out of the production build while you write it.

## Deploy on the home server

The live site runs on the home server (Ubuntu, behind 5G CGNAT, reached over Tailscale). No router port is
open: Cloudflare reaches the site through an **outbound** tunnel.

### Current setup: tunnel on the host

`cloudflared` already runs on the host as a systemd service (locally-managed, `/etc/cloudflared/config.yml`)
and routes `bluefoxmind.com → http://localhost:8080`. The compose stack only has to publish the site on the
loopback port 8080, and the bundled `cloudflared` container stays off.

One-time setup on the server:

```bash
cd ~ && git clone https://github.com/Med00amine/BlueFoxMind.git && cd BlueFoxMind
echo "TUNNEL_TOKEN=unused-host-tunnel" > .env     # compose requires the variable; the host tunnel ignores it
cat > docker-compose.override.yml <<'YAML'
services:
  web:
    ports: ["127.0.0.1:8080:80"]     # loopback only: reachable by the host tunnel, not from the network
  cloudflared:
    profiles: ["token-tunnel"]       # never started unless that profile is asked for
YAML
docker compose up -d --build
```

`.env` and `docker-compose.override.yml` stay on the server and are not committed.

Update after a change (run on the server):

```bash
cd ~/BlueFoxMind && git pull && docker compose up -d --build
```

Check it:

```bash
docker compose ps                          # web should be "healthy"
curl -s http://127.0.0.1:8080/healthz      # ok
curl -sI http://127.0.0.1:8080/ | head -1  # HTTP/1.1 200 OK
```

The `web` container runs read-only, with a health check on `/healthz`.

### Alternative: tunnel in Docker (token)

On a server without a host tunnel, let compose run `cloudflared` itself:

1. In **Cloudflare Zero Trust → Networks → Tunnels**, create a tunnel (type *cloudflared*) and copy its token.
2. Add a **Public hostname**: `bluefoxmind.com` → Service **HTTP** → `web:80`
   (and `www.bluefoxmind.com` → same, or a redirect rule to the apex).
3. `cp .env.example .env`, paste `TUNNEL_TOKEN=…`, then `docker compose up -d --build`
   (no override file needed). The tunnel starts only once the site is healthy.

### Backup mirror on Cloudflare Pages (optional)

GitHub Actions builds the site on every push. To also deploy it to Cloudflare Pages:

1. Create a Pages project (Direct Upload), e.g. `bluefoxmind`.
2. In the GitHub repo: **Settings → Secrets → Actions** add `CLOUDFLARE_API_TOKEN` (Pages: Edit) and
   `CLOUDFLARE_ACCOUNT_ID`; under **Variables** add `CF_PAGES_PROJECT=bluefoxmind`.

The mirror is reachable at `bluefoxmind.pages.dev`; you can point the domain to it if the server is down.

## Before going live — checklist

Run `npm run todos` for the full list. The essentials:

- [ ] Buy `bluefoxmind.com`; check `SITE.url` (`src/config.ts`), `site` (`astro.config.mjs`), `public/robots.txt`.
- [ ] Create `hello@bluefoxmind.com` (Cloudflare Email Routing → your inbox is free).
- [ ] Create a Cal.com “Intro call — 30 min” event and set `BOOKING_URL`.
- [ ] Create a form endpoint (Formspree, Web3Forms…) and set `FORM_ENDPOINT`.
- [ ] Add your photo as `src/assets/founder.jpg` and set `HAS_FOUNDER_PHOTO = true`.
- [ ] Decide prices (`PRICES`) — or keep “fixed quote after a call”.
- [ ] Confirm the Soni2 client wording, the paper venue/link, education, language levels and service commitments.
- [ ] Run Lighthouse on the live URL (target 95+ in every category).

## Design notes

- **Colours:** one accent, deep blue (`#1e3fb8` light / `#8ea6ff` dark). Tokens are CSS variables in
  `src/styles/global.css`.
- **Type:** Inter (UI and body) + Instrument Serif (headlines), self-hosted via Fontsource.
- **Motion:** fade/slide on scroll with `IntersectionObserver`, disabled for `prefers-reduced-motion`; content stays
  visible without JavaScript.
- **Diagrams:** case-study architecture diagrams are plain HTML/CSS (`ArchFlow.astro`), not Mermaid, to keep pages
  free of a heavy diagram runtime.
