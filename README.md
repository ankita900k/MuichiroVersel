# Muichiro Portfolio (Vercel / Next.js)

Interactive frosted-folder portfolio featuring **4 clickable dossier files**:

1. **File 01 — About Me**: Fully editable via environment variables (`.env.local` / Vercel Env Vars).
2. **File 02 — Experience**: Designed vertical timeline, editable via environment variables (`EXP_1_*` to `EXP_4_*`).
3. **File 03 — MuichiroXMusic**: Complete bot dossier with 70+ commands across 7 modules, search & category filters, all 15 FastAPI/Muichiro HQ endpoints, 512 MB RAM tuning parameters, and project structure.
4. **File 04 — Skills**: Designed proficiency matrix with bars and tags, editable via environment variables (`SKILL_GROUP_1_*` to `SKILL_GROUP_6_*`).

## Local Setup

```bash
cp .env.example .env.local
# Edit .env.local with your own details
npm install
npm run dev
```

## Deploy to Vercel

1. Push `portfolio/` to a GitHub repository (either its own repo or inside this repo).
2. Go to [vercel.com/new](https://vercel.com/new) and import your repository.
3. If this folder is inside a larger repo, set **Root Directory** to `portfolio`.
4. Under **Environment Variables**, paste the keys you want to customize from `.env.example`.
5. Click **Deploy**.

> Whenever you update any Environment Variable in Vercel, trigger a **Redeploy** so the changes go live immediately.
