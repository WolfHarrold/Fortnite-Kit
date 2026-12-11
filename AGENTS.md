# AGENTS.md: fortnite-kit (Loot Terminal)

This file tells AI coding agents (Claude Code, Codex, Cursor, Copilot, Gemini CLI and others) how to work on this repo. People read README.md. Format: https://agents.md

## Project Overview

Davi's Fortnite data engine and the Loot Terminal page. Read `README.md`, `docs/DATA-CATALOG.md` and `docs/HOW-FUNAGLET-WORKS.md` first.

## Build And Test

1. `npm install`
2. `npm test`: builds the page first, then runs the tests. All tests must pass.
3. `npm run build`: run it after a change to `src/`, `ui/`, `data/` or `worker/`. Commit the new built files (see rule 3).

## Repo Rules

1. Never write an API key into any file. This repo can be public. Keys go in Cloudflare as a **Secret** (`FORTNITE_API_COM_KEY`) only.
2. Run `npm install` then `npm test` before and after every change. `npm test` builds first (`ui/build.mjs`). All tests must pass.
3. After a change to `src/`, `ui/`, `data/` or `worker/`, run `npm run build` and commit the new `dist/` and `worker/page.generated.js`. Cloudflare Workers Builds deploys every push to `main` (config: `wrangler.toml` at the repo root). Pasting `dist/worker.js` into the Cloudflare editor is the manual fallback.
4. Chest estimate = alive minutes played × 2 (Davi's rule). Keep the FUNAGLET preset (50 per match) for comparison only.
5. Event odds, dates and Treasure Hours live in `data/<event>.json`; guide text lives in `data/guide-<event>.json`. Never in code. When Epic posts Treasure Hour times, set `status` to `official` and add `multipliers`.
6. The sandbox cannot reach the Fortnite APIs. Test with fixtures and mock fetch. Davi does the live check on the Worker.
7. The page uses Davi's Phosphor design system (one hue, four tiers, fixed zones). Keep new views in that style.
8. Write replies to Davi in short, plain ASD-STE100 style.
9. Every new `/api` route that can call fortnite-api.com goes in `PLAYER_ROUTES` (name check + rate limit). Check every query value against a fixed list.
10. `data/rarest.json` is written by the daily GitHub Action. Do not edit it by hand. Rules match the Fortnite Wiki page (500+ days; checks in `src/rarity.js`).
11. Read `docs/ROADMAP.md` for what is next. Tick items there when they ship.

## Lessons

- **Footer bug, v0.2.4 (18 Nov 2026).** The footer was cut off on Davi's phone (Chrome). The cause: the footer used the CSS class `bar`, which was also the progress-bar class (height 0.55rem). The footer box was 8 px tall and its cells spilled off-screen. It was hard to find because headless tests measured the footer box, not the cells inside it, and three fixes guessed at viewport causes (100dvh, position fixed, safe-area insets). The SCREEN readout in SYS > SETTINGS (INNER, VISUAL, SAFE, FOOTER, DPR) showed the real cause.
  1. Give each layout zone a unique class name. Search for the name before you use it.
  2. In layout tests, measure the visible child elements, not only the container.
  3. For a device-only bug, ask Davi for the SCREEN line before you change code.

## Rules For Every Agent

- **Owner:** Davi (Wolf Harrold). He is a beginner coder. After each change, explain what you did in short, plain steps.
- **Writing:** Write replies and page text in short, plain ASD-STE100 style (ASD-100). Use Australian spelling and English only. Use Title Case for titles.
- **Access:** Meet WCAG 2.1 AA (HCD-100). Make each page work on a phone first. Keep text contrast at 4.5:1 or more and touch targets at 44 px or more. Keep a visible keyboard focus. Stop animation when the device asks for reduced motion.
- **Facts:** Do not invent facts. If a fact is missing, ask Davi. On a public page, link each fact to its source.
- **Secrets:** Never write an API key, password or token in a file or a commit.
- **Privacy:** Keep home and work separate. Put no Employment Plus data and no personal details in this repo. In screenshots, hide names, emails, IDs and exact times.
- **Scope:** Change only what the task needs. Ask Davi before you delete a file, add a dependency or rename the repo.
- **Commands:** You can run the commands in "Build And Test". Do not run deploy commands.

## Commits And Pull Requests

- Work on a new branch. Open a pull request. Davi reviews and merges it.
- Write a short commit message that says what changed and why.
- Do the checks in "Build And Test" before you commit.

## About This File

- This file is the master set of agent rules for this repo. If a CLAUDE.md file exists, it only imports this file.
- When a rule changes, update this file in the same pull request.
- If a sub-folder needs different rules, add an AGENTS.md file in that folder. The nearest file wins.
