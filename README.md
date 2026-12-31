# Muichiro Portfolio (Vercel / Next.js)

Interactive **Agenciy + Frosted Folder** portfolio featuring:

- **Editorial Hero** with particle wave, faceted dark chrome sphere (pointer + scroll parallax), marquee, and featured card
- **Frosted Folder Dossier** with 4 clickable sheets (`About Me`, `Skills`, `MuichiroXMusic`, `Experience`) mapped via `SHEET_N_VIEW`
- **Services, Scroll-Illuminated About Statement, Count-Up Metrics, Featured Projects, Process, Milestones, Community Notes, FAQs, Contact Form & Oversized Wordmark Footer**
- **Vercel Preview Environment (Pre-Production)** awareness (`VERCEL_ENV`, SEO blocking, dismissible `PRE-PROD` banner, and `/api/env` check)

## Local Setup

```bash
cp .env.example .env.local # or edit .env
npm install
npm run dev
```

## Vercel Preview (Pre-Production) Workflow

1. **Create / switch to a preview branch** (never push untested changes straight to `main`):
   ```bash
   git checkout -b preview
   git push -u origin preview
   ```
2. **Vercel auto-creates a Preview URL** for every non-`main` branch push and every Pull Request.
   - Preview deployments automatically show a dismissible **`PRE-PROD`** badge with the branch name, short commit hash, and quick link back to your live site.
   - Search engines are blocked on Preview via `robots.txt` (`Disallow: /`), `<meta name="robots" content="noindex, nofollow">`, and `X-Robots-Tag: noindex, nofollow, noarchive`.
   - Page titles are prefixed with `[Preview]`.
   - Visit `/api/env` on any deployment URL to confirm `{ environment, isPreview, branch, commit }`.
3. **Preview-only Environment Variables** (optional):
   - In Vercel → **Project Settings → Environment Variables**, select **Preview** (or a specific branch like `preview`) when testing alternate copy, colors, or links without touching **Production**.
4. **Promote to Production**:
   - Open a Pull Request from `preview` → `main` on GitHub and click **Merge**. Vercel immediately promotes the verified build to your live Production URL (without the banner and with indexing allowed).

> Whenever you update Environment Variables in Vercel, trigger a **Redeploy** so changes take effect immediately.
