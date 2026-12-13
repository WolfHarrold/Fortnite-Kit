# Changelog

## 0.8.0 — 13 Dec 2026
New season: Fortnite Infinite Season 1 (v44.00, Barrier Bay). Treasure Hunters ended on 5 Dec 2026.
- LOOT tabs are now GUIDE, RESULTS, METHOD. ODDS and PLANNER are removed (no drop-odds event this season).
- LOOT > GUIDE: new `data/guide-infinite-s1.json`, checked 13 Dec 2026. Sections: This Season (timeline: season start, Mjolnir, Sprite returns, Infinite Hours, Pirate Shop deadline, Winterfest, season end), Infinite Runs, Where To Land (chest counts), Quieter Routes, Weapons And Healing, Sprites, Modes, Myths And Rumours, Sources. Upcoming items show first. Date-only items show the date as written.
- LOOT > RESULTS: Treasure Hunters final chances from whole-season numbers (`seasonResults` in `src/treasure.js`). Starts from the last reading for LilAvlis (3 Dec: 642 matches, 7,537 alive minutes). Inputs: alive minutes, matches (FUNAGLET method), minutes in the final Treasure Hour (token ×10), squad size 1–4 (treasure was shared with the party). Pirate Shop Access deadline alert (15 Dec, 7 pm US Eastern time). What Happened summary.
- New `data/season-infinite-s1.json` and `src/season.js` (`seasonProgress`). STAT > SEASON shows the season clock in place of the treasure block. LOOT footer: SEASON / DAY / LEFT.
- Overlay: TOKEN cell removed; default cells wins, kd, winrate, kills. Old links with `token` still work.
- `/api/health` adds `season` and `eventStatus`.
- HCD-100 / ASD-100 pass on the new parts: 44 × 44 px targets, `aria-live` results, `aria-pressed` squad buttons, plain text (no contractions, active voice, "7 pm" times).
- Tests: 46 (new `test/season.test.js`).

## 0.7.2 — 3 Dec 2026
- Amber is the default theme (page and `/overlay`). AMBER is first in SYS > SETTINGS > THEME. A theme already saved on a device stays.

## 0.7.1 — 3 Dec 2026
- Live address is now `fortnite-kit.wolfharrold.workers.dev` (account subdomain renamed from davidasilva67). `wrangler.toml` sets `workers_dev = true`.
- Sample-data note with the live link on STAT, SHOP, MAP, ODDS, PLANNER and SYS > STATUS (sample status shows SAMPLE, not the time) when the page runs in DEMO mode (for example the claude.ai copy).
- Rarest job: runs every 4 hours (GitHub started the daily run 7–21 hours late, so RARE lagged a day). The script writes `data/rarest.json` only when the shop or rarity changed, so there is no commit or deploy for nothing.

## 0.7.0 — 3 Dec 2026
- Treasure Hunters final days. `data/treasure-hunters-2026.json`: final Treasure Hour, Sat 5 Dec 16:20–18:20 UTC (official; token ×10, gold outfit ×20, vehicle ×10). 14 Nov session end fixed (23:00 UTC). 21 and 28 Nov sessions marked `reported`; 28 Nov boosts added. New `endsAt` (18:20 UTC, token reported to stop) and `boosts` (Golden Week, gold outfit ×2, 28 Nov 14:00 UTC to the end).
- LOOT > GUIDE: new **Last Days** section with a timeline in local time (Golden Week, Golden Community Day, Golden Jonesy Twitch Drop, final Treasure Hour, Out of Time doors and event, Fortnite Infinite Season 1). Treasure Hours, Sprites, Modes and Sources text updated.
- LOOT > PLANNER: session buttons come from the Treasure Hours that are still to come, with each session's own boosts. Live boosts (Golden Week) apply to planned normal play.
- LOOT > ODDS: NOW card shows boosted odds while a boost is live. After the event ends, ODDS and PLANNER say the odds no longer apply (season stats move to the new season).
- `src/treasure.js`: `eventEnd`, `activeBoosts`, `boostMultiplier`, `timedStates`; `planTreasure` takes `session` (object or index) and `now`. `/api/plan` takes `?session=<index>` (checked; bad values ignored).

## 0.6.0 — 18 Nov 2026
- STAT > SQUAD: squad leaderboard (up to 8 names, saved on the device). Rank by wins, K/D, win %, kills, time alive or matches. `src/squad.js` (`rankSquad`, `cleanSquadNames`).
- Stream overlay at `/overlay` (OBS Browser source): transparent Phosphor panel, options name, acct, theme, fields, refresh, scale, bg. Link builder with COPY in SYS > SETTINGS.
- Sub-tab row: safe centring and tighter spacing on narrow phones (first label no longer cut off).
- `docs/ROADMAP.md` with the agreed next steps and ideas.

## 0.5.1 — 18 Nov 2026
- Rarest job fixed: shop history needs `responseFlags=4`. First live run: 16,850 cosmetics, 26 categories.
- RARE details show the cosmetic SERIES (collab series such as Marvel or Icon).
- GUIDE: Power Hours pattern line and wiki sources.
- Checked against the Fortnite Wiki (18 Nov 2026 copy): days-away match (Fresh 2,919, Reflex 2,816). Most category counts match within a few items. Our Top 12 and Outfits include items the wiki puts in Limited Time Cosmetics or bundles (for example Mako, Codename E.L.F., Rogue Agent).

## 0.5.0 — 18 Nov 2026
- SHOP > RARE: rarest Item Shop cosmetics, Fortnite Wiki rules (500+ days away; Top 12 skips Back Blings bundled with listed Outfits). Views: BACK TODAY (today's rare returns) and RAREST (Top 12 + one list per category).
- `src/rarity.js` engine; `scripts/build-rarest.mjs` + daily GitHub Action (`.github/workflows/rarest.yml`, 00:20 UTC) writes `data/rarest.json`; Worker serves `/api/rarest`.
- Square item pictures capped at 11rem on phones.

## 0.4.0 — 18 Nov 2026
- LOOT > GUIDE: field guide from research (game plan, chest routes, quiet routes, Sprites, Treasure Hours, modes, myths, sources). Each line is tagged EPIC, REPORTED, TIP, MYTH or RUMOUR.
- Treasure Hours schedule in the viewer's local time, with LIVE / NEXT countdown (`treasureHourSessions()` in `src/treasure.js`).
- Guide text in `data/guide-treasure-hunters-2026.json`; schedule in `data/treasure-hunters-2026.json` (`treasureHours`).

## 0.3.0 — 18 Nov 2026
- API guard (`worker/guard.js`): no CORS by default; cross-site browser calls refused; bad player names refused before any upstream call; 30 player lookups per IP per 5 minutes.
- Private / not-found lookups cached for 10 minutes (no repeat calls on the key).
- Query values checked (account type, window, news mode, island interval, page size).

## 0.2.4 — 18 Nov 2026
- Real footer fix: the footer used the class `bar`, which is also the progress-bar style (height 0.55rem). Renamed to `foot`.

## 0.2.3 — 18 Nov 2026
- Screen height from window.visualViewport (the area Chrome really shows).
- SYS > SETTINGS shows a SCREEN line (viewport, safe area, footer position) for layout checks.

## 0.2.2 — 18 Nov 2026
- viewport-fit=cover + safe-area padding: footer sits above the phone's button bar (Android edge-to-edge).

## 0.2.1 — 18 Nov 2026
- Screen pinned to the visible area (position: fixed), so the footer shows on phones.
- Placement tiles show the two placements that have data. TOP 25 = 0 no longer shows for squad players.
- First live scan from a phone worked (yagerstrike67).

## 0.2.0 — 18 Nov 2026
- Loot Terminal page (Phosphor design): STAT, LOOT, SHOP, MAP, SYS. Served by the Worker at `/`.
- Chest estimate = alive minutes × 2 (default). FUNAGLET 50-per-match kept as a preset.
- Shop, news and map normalisers (`src/content.js`).
- Page fits the visible phone screen (footer no longer cut off).
- `wrangler.toml` at the repo root. Cloudflare Workers Builds deploys every push to `main`.
- `/api/health` reports the version.
- First live test passed: stats, career, treasure, shop and server status.

## 0.1.0 — 18 Nov 2026
- fortnite-kit: API clients, PlayerStats normaliser, Epic raw key parser, treasure odds engine, Worker proxy, tests, docs.
