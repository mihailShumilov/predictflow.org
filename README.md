# predictflow.org

Marketing website for [PredictFlow](https://app.predictflow.org) — a non-custodial trading terminal for prediction markets on Solana.

- **Framework:** [Astro](https://astro.build) (SSG) + Tailwind
- **Output:** fully static HTML — zero JS runtime (unless a component opts in; none do here)
- **Deploy target:** Cloudflare Pages
- **Domain:** https://predictflow.org

## Project layout

```
predictflow.org/
├── astro.config.mjs        SSG config, sitemap integration, base URL
├── tailwind.config.mjs     terminal-* palette matching the app
├── src/
│   ├── layouts/
│   │   └── BaseLayout.astro    wraps every page (SEO meta, JSON-LD, nav, footer)
│   ├── components/
│   │   ├── SEO.astro           meta + OG + Twitter + canonical + robots
│   │   ├── JsonLd.astro        inline <script type="application/ld+json">
│   │   ├── Nav.astro
│   │   ├── Footer.astro
│   │   ├── Logo.astro
│   │   ├── Icon.astro          inline SVG icon set (no icon library)
│   │   ├── Hero.astro
│   │   ├── FeatureCard.astro
│   │   ├── CTA.astro
│   │   └── Stat.astro
│   ├── data/
│   │   ├── site.ts         site-wide config (URLs, nav, footer links)
│   │   ├── features.ts     feature catalog with slugs + details
│   │   └── faq.ts          FAQ (drives both /faq page + FAQPage JSON-LD)
│   ├── pages/
│   │   ├── index.astro
│   │   ├── features.astro
│   │   ├── how-it-works.astro
│   │   ├── security.astro
│   │   ├── faq.astro
│   │   ├── terms.astro
│   │   ├── privacy.astro
│   │   ├── risk.astro
│   │   └── 404.astro
│   └── styles/
│       └── global.css
└── public/
    ├── _headers            Cloudflare Pages security + cache headers
    ├── _redirects          /app/* → app subdomain
    ├── favicon.svg
    ├── og-image.svg        1200×630 social card
    ├── site.webmanifest
    ├── robots.txt          allowlist for LLM crawlers
    ├── llms.txt            structured LLM-friendly site summary
    ├── humans.txt
    └── .well-known/
        └── security.txt    RFC 9116
```

## Local development

Requirements: Node.js ≥ 20, npm.

```bash
npm install
npm run dev          # http://localhost:4321
npm run build        # → dist/ (static HTML + assets)
npm run preview      # serve dist/ locally
npm run check        # Astro type-check
```

## SEO / AI discoverability

Every page ships:

- full `<title>`, meta description, keywords, canonical URL
- Open Graph + Twitter card meta (image = `/og-image.svg`)
- `robots` directive (defaults to index+follow; 404 flips to noindex)
- JSON-LD structured data:
  - `Organization` + `WebSite` on every page
  - page-specific: `SoftwareApplication` (home), `ItemList` (features), `HowTo` (how-it-works), `TechArticle` (security), `FAQPage` (FAQ)
- auto-generated `sitemap-index.xml` via `@astrojs/sitemap`
- LLM-friendly:
  - `/robots.txt` explicitly allows GPTBot, ClaudeBot, PerplexityBot, Google-Extended, Applebot-Extended, CCBot, and others
  - `/llms.txt` (emerging standard) — a concise, LLM-parseable summary of the site

## Deploy to Cloudflare Pages

The site is designed to deploy to Cloudflare Pages on the `predictflow.org` apex domain. The trading terminal lives separately at `app.predictflow.org` (see the main PredictFlow repo).

```
┌──────────────────────────┐    ┌──────────────────────────┐
│ predictflow.org          │    │ app.predictflow.org      │
│ ─ this repo              │    │ ─ eitherway-predictflow  │
│ ─ Astro SSG              │    │ ─ React SPA              │
│ ─ marketing + SEO        │    │ ─ trading terminal       │
└──────────────────────────┘    └──────────────────────────┘
        Cloudflare Pages                Cloudflare Pages
```

### Step 1 — Create the Pages project

1. Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Select the `predictflow.org` repository.
3. Project name: `predictflow-org`.
4. Production branch: `main`.

### Step 2 — Build settings

| Setting | Value |
| --- | --- |
| Framework preset | **Astro** |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | *(empty)* |

### Step 3 — Environment variables

Under **Settings → Variables and Secrets → Production**:

| Variable | Value |
| --- | --- |
| `NODE_VERSION` | `20` |

No other variables are required — this is a pure static site with no runtime secrets.

### Step 4 — Deploy

Click **Save and Deploy**. First build takes ~60–90 seconds and publishes to `https://predictflow-org.pages.dev`.

### Step 5 — Custom domain: `predictflow.org`

1. Project → **Custom domains** → **Set up a custom domain** → enter `predictflow.org`.
2. Add a second custom domain for the `www` subdomain: `www.predictflow.org` (Cloudflare will redirect it to apex).
3. If the zone is on Cloudflare, DNS records are added automatically; otherwise add:

   ```
   predictflow.org       CNAME    predictflow-org.pages.dev
   www.predictflow.org   CNAME    predictflow-org.pages.dev
   ```

4. Cloudflare issues the TLS cert within ~1 minute.

### Step 6 — App subdomain wiring

The trading terminal deploys as a separate Pages project (`predictflow`) on `app.predictflow.org`. In the app project:
- Custom domain: `app.predictflow.org`
- Same DNS pattern (CNAME to `<project>.pages.dev`)

The marketing site's `_redirects` forwards `/app` and `/app/*` to `https://app.predictflow.org` so stale links still land correctly.

### Step 7 — Post-deploy smoke test

```bash
# 1. Homepage loads with security headers
curl -sI https://predictflow.org/ | grep -E 'HTTP|strict-transport|x-frame|content-security'

# 2. Sitemap is discoverable
curl -s https://predictflow.org/sitemap-index.xml | head -c 200

# 3. robots.txt lists LLM bots
curl -s https://predictflow.org/robots.txt | grep -E 'GPTBot|ClaudeBot'

# 4. llms.txt is served as text/plain
curl -sI https://predictflow.org/llms.txt | grep -i content-type

# 5. /app redirect
curl -sI https://predictflow.org/app | grep -E 'HTTP|location'
# → HTTP/2 301
# → location: https://app.predictflow.org
```

Then manually:
- Lighthouse audit — SEO, Best Practices, and Accessibility should all score 95+.
- Validate structured data: https://validator.schema.org/ (paste the rendered URL).
- Rich-result test: https://search.google.com/test/rich-results

### Step 8 — Submit to search engines

Once the domain is live:

- **Google Search Console** — add property, verify via DNS TXT record, submit `sitemap-index.xml`.
- **Bing Webmaster Tools** — import from Google SC.
- **IndexNow** — optional; Cloudflare offers one-click IndexNow publishing in the dashboard.

### Step 9 — Rollback

Project → **Deployments** → pick a known-good deploy → **⋯ → Rollback**. Instant, no rebuild.

## Content updates

All marketing copy lives in three files:

- `src/data/site.ts` — site-level strings (tagline, description, nav, footer)
- `src/data/features.ts` — feature catalog (drives home, features page, JSON-LD)
- `src/data/faq.ts` — FAQ (drives /faq page + FAQPage JSON-LD)

Edit these, commit, and push — Cloudflare rebuilds automatically.

## Performance budget

Target Lighthouse scores on the deployed site:

| Metric | Target |
| --- | --- |
| Performance | ≥ 95 |
| Accessibility | ≥ 95 |
| Best Practices | ≥ 95 |
| SEO | 100 |

The site ships zero client-side JS by default (Astro SSG), so hitting these is mostly about image optimization and font loading — both handled.

## License

Code: MIT. Content (copy, marketing assets): all rights reserved by PredictFlow.
