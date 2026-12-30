# BlueFox Mind, bluefoxmind.com

The website of **BlueFox Mind**, an AI company in Tunis founded by Amine Bouzoffara.
*AI that works, and proves it.*

Static site built with **Astro + Tailwind CSS + TypeScript**, in **English** (`/`) and **French** (`/fr/`),
with dark/light mode, no client framework, and 3 to 10 KB of JavaScript in a page.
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
| `npm run preview` | Serve the built `dist/` locally (check the French spacing and the final styles here, not in `dev`) |
| `npm run todos` | List every `TODO(amine)` and placeholder still to fill in |
| `npm run og` | Redraw the share pictures (`src/assets/share/`) and the phone icon; needs Chrome or Edge |
| `node scripts/mp3-length.mjs <file>` | Run once on a new MP3 in `public/audio/`, so a click on a sentence starts in the right place |

## Where things live

```
src/
  config.ts              ← email, links, booking URL, form endpoint, prices
  i18n/ui.ts             ← shared EN/FR interface strings + locale helpers
  data/services.ts       ← the 3 services + workshop, EN and FR
  content/projects/
    en/<slug>.md         ← one case study per file (required)
    fr/<slug>.md         ← French version (optional: falls back to English)
  content.config.ts      ← the case-study schema
  views/                 ← page templates (Home, Projects, ProjectPage, Services, About, Research, Contact)
  pages/                 ← thin routes: /… for English, /fr/… for French
  components/            ← header, footer, cards, booking, contact form, and the things visitors can try:
                           AudiobookDemo, CitationDemo, Cases, CountGrid, CompareSlider
  integrations/          ← last build step: removes our notes from the pages, sets French spacing
  assets/projects/       ← screenshots (optimised to WebP at build time)
  assets/cases/          ← pictures of the three cases and of the photo/map slider
  styles/global.css      ← design tokens (colours, fonts) and shared components
DESIGN.md                ← design decisions and the research behind them: read it before changing the look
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
   tagline: One line, what it does and for whom.
   kind: client            # client | personal | research
   status: completed       # live | in-progress | completed
   year: 2027
   tags: [RAG]             # RAG | MLOps | Speech | Research | Tools
   featured: false         # true → shown on the home page (keep 3)
   order: 10               # lower comes first
   cover: ../../../assets/projects/my-screenshot.png
   coverAlt: What the screenshot shows.
   plain:                  # the version everyone reads first: no technical words
     what: What it is, in one sentence.
     why: Why it matters to the person who uses it.
     built: What we built.
     proof: How we know it works, with a count ("23 of 26").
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

Titles are in plain words too ("Early warning: customers about to leave"). Write "we", and keep the technical details in
the story below the fields. When the page is shared, its cover is the picture people see.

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

## Still to fill in

Run `npm run todos` for the full list. The essentials:

- [ ] Create a Cal.com event, "Intro call, 30 min", and set `BOOKING_URL`.
- [ ] Create a form endpoint (Formspree, Web3Forms…) and set `FORM_ENDPOINT`.
- [ ] Send a test message to `hello@bluefoxmind.com` and check that it arrives.
- [ ] Decide prices (`PRICES`), or keep "a fixed quote after a free call".
- [ ] Confirm the Soni2 client wording, the paper venue/link, education, language levels and service commitments.

## Design

See [DESIGN.md](DESIGN.md): colours, typeface, voice, what each piece is for, and what to check after a change.

## Going back to version 1

The first version of the site (December 2026, centred on the founder) is kept as the tag `v1.0-founder` and the branch
`v1-founder`. To look at it without changing anything:

```bash
git switch v1-founder && npm install && npm run dev      # git switch main && npm install to come back
```

To put it back online, run this on the server. The image of version 1 is kept there under its own name:

```bash
cd ~/BlueFoxMind && docker tag bluefoxmind/web:v1 bluefoxmind/web:latest && docker compose up -d --no-build
```

The usual update command brings version 2 back.
