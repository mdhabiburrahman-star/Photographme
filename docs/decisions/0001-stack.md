# 0001 — Build with code we own: Next.js + TypeScript, not Lovable

Date: 25 December 2026 · Status: accepted

## Context
Photographme is planned as a global platform (capture, vault, AI studio,
marketplace). Lovable produced a quick prototype (London SnapShare) but ran out
of credits twice and limits architectural control.

## Decision
Custom code in a private GitHub repository, developed with Claude Code in
VS Code. Next.js 16 with React 19 and TypeScript for the website and admin;
shared business rules in `packages/core`; npm workspaces for the monorepo.

## Consequences
- Full ownership, tests, code review and a professional workflow.
- Slower first screens than an AI builder; foundations come first.
- The Locations page design from London SnapShare is kept as the visual reference.
