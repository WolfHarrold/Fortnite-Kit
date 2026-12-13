# fortnite-kit — notes for Claude

Davi's Fortnite data engine and the Loot Terminal page. Read `README.md`, `docs/DATA-CATALOG.md` and `docs/HOW-FUNAGLET-WORKS.md` first.

## Rules

1. Never write an API key into any file. This repo can be public. Keys go in Cloudflare as a **Secret** (`FORTNITE_API_COM_KEY`) only.
2. Run `npm install` then `npm test` before and after every change. `npm test` builds first (`ui/build.mjs`). All tests must pass.
3. After a change to `src/`, `ui/`, `data/` or `worker/`, run `npm run build` and commit the new `dist/` and `worker/page.generated.js`. Cloudflare Workers Builds deploys every push to `main` (config: `wrangler.toml` at the repo root). Pasting `dist/worker.js` into the Cloudflare editor is the manual fallback.
4. Chest estimate = alive minutes played × 2 (Davi's rule). Keep the FUNAGLET preset (50 per match) for comparison only.
5. Season dates live in `data/season-<id>.json`; guide text lives in `data/guide-<id>.json` (now `infinite-s1`). Event odds and boost hours live in `data/<event>.json` (Treasure Hunters is ended and feeds LOOT > RESULTS only). Never put this data in code. Tag every guide line EPIC, REPORTED, TIP, MYTH or RUMOUR, and update `checked`.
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
