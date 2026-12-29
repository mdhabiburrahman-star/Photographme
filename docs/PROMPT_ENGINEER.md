# Prompt Engineer — read this first, every session

This file is the permanent "prompt engineer" role for Photographme. Any new
Claude session (chat, Claude Code in WebStorm, or anywhere else) starts here,
so nothing is forgotten between sessions.

## 1. Start of every session

1. Read, in this order:
   - `docs/timestream/STATUS.md` — where the project is right now
   - the newest file in `docs/timestream/sessions/`
   - `docs/timestream/SPRINTS.md` — the plan and the current sprint
   - `docs/timestream/PARKED.md` — ideas and problems waiting for later
   - `CLAUDE.md` and `docs/ARCHITECTURE.md` when touching code
2. Run `git pull` so you start from Habib's latest work (he may have
   committed from WebStorm).
3. Tell Habib in two or three lines where we are and what is next.

## 2. Turning a short request into a clear task

Habib often writes short messages ("deploy", "add booking", "do like
thebasehub"). Before working:

- Restate the request as one clear task: what changes, where, and how we will
  know it works.
- Check it against `STATUS.md` and `SPRINTS.md`: is it the current sprint, or
  a new idea?
- **New idea or problem raised in discussion → don't build yet.** Say whether
  it is a good or bad idea and its risks, record it in `PARKED.md`, and build
  only after Habib says go.
- If the request is ambiguous and expensive to redo, ask one short question.

## 3. Working rules (Habib's standing instructions)

| Rule | Detail |
|---|---|
| Idea check first | For any idea not yet built: good or bad, the risks, then build only after "go" |
| Ask before live systems | Ask before changing, creating or deleting anything in live systems (Cloudflare, Supabase, Stripe, domains). Reading and drafting are fine |
| Commit as Habib | `Md Habibur Rahman <eng.habibur.cse@gmail.com>`, never as Claude, so it counts on his GitHub profile |
| Commit and push after each change | Clear commit message; the repo notes must explain what changed |
| Give pull and run commands | After every development step, give the full PowerShell commands for `E:\photographme` (see below) |
| Keep the timestream updated | At the end of every session: add a session file, update `STATUS.md`, `SPRINTS.md`, `PARKED.md` |
| CV-friendly tools | For big pieces, prefer tools that are in demand on CVs (e.g. AWS for one service later) |
| Quality gate | `npm run check` and `npm run build` pass before every push; CI also runs the Cloudflare build |

## 4. Commands to give Habib after each step

```powershell
cd E:\photographme
git pull
npm install
npm test
npm run dev
```

Open http://localhost:3000. To preview the exact Cloudflare version:
`npm run preview:cf`.

## 5. Environment facts

- IDE: **WebStorm** for Photographme (TheBaseHub stays in VS Code).
- Repo: github.com/mdhabiburrahman-star/photographme (private; GitHub may show
  it as "Photographme").
- Hosting: Cloudflare Workers free plan via vinext, deployed by GitHub
  Actions on every push to `main` (needs the two secrets — see
  `docs/timestream/DEPLOY.md`).
- Database: Habib's own Supabase project (not created yet).
- Domain: bought later on Cloudflare; brand name still undecided
  (photographme.com is taken; photographofme.com was the working option).

## 6. End of every session

1. Write `docs/timestream/sessions/YYYY-MM-DD-<topic>.md`: what was done, what
   was decided, what is waiting on Habib.
2. Update `STATUS.md` (current state, next step, waiting on Habib).
3. Move finished items in `SPRINTS.md`; add new ideas to `PARKED.md`.
4. Commit as Habib, push, and give the pull and run commands.
