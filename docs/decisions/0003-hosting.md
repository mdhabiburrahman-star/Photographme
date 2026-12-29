# 0003 — Hosting: Render for the app, Cloudflare for domain and photos

Date: 25 December 2026 · Status: updated by 0004 (website now on Cloudflare Workers)

- Render runs the Next.js app and the always-on camera upload service (FTP needs
  a server that keeps listening), deployed from GitHub — the same workflow as TheBaseHub.
- Cloudflare holds the domain, DNS and R2 photo storage.
- Domain: the global brand name and .com are still to be chosen.
