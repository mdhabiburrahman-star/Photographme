# Deploying the live website (Cloudflare Workers, free plan)

How it works: every push to `main` runs the checks in GitHub Actions
(`.github/workflows/ci.yml`). If they pass, the **Deploy to Cloudflare** job
builds the site with vinext and uploads it as the Worker `photographme`.
Details and limits: `../decisions/0004-cloudflare-workers.md`.

## One-time setup (Habib, logged in to Cloudflare and GitHub)

1. **API token** — dash.cloudflare.com → profile icon → My Profile →
   API Tokens → Create Token → template **Edit Cloudflare Workers** →
   Account Resources: your account → Create Token. Copy it (shown once).
2. **Account ID** — Cloudflare home → your account → Account ID on the right
   (also shown in Workers & Pages).
3. **GitHub secrets** — repo → Settings → Secrets and variables → Actions →
   New repository secret:
   - `CLOUDFLARE_API_TOKEN`
   - `CLOUDFLARE_ACCOUNT_ID`
   Never paste the token into chat or commit it.
4. **First deploy** — repo → Actions → latest CI run → Re-run all jobs.
   The site appears at `https://photographme.<your-subdomain>.workers.dev`
   (Workers & Pages asks you to choose the subdomain the first time).

## After that
Every push to `main` deploys automatically. If a check fails, nothing is
deployed and the live site stays on the last good version.

## Preview before pushing
```powershell
npm run preview:cf
```

## Adding the domain (next month)
1. Buy the domain on Cloudflare (Domain Registration → Register Domains).
2. Workers & Pages → `photographme` → Settings → Domains & Routes → Add →
   Custom domain → enter the domain.
3. No code change is needed.
