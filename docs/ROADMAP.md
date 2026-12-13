# Roadmap

Davi's chosen order (18 Nov 2026). Tick items when they ship. Keep `CHANGELOG.md` for the details.

## Done
- [x] Data engine, Worker proxy, Loot Terminal page (0.1–0.2)
- [x] API guard (0.3)
- [x] LOOT > GUIDE with Treasure Hours schedule (0.4)
- [x] SHOP > RARE, daily GitHub Action (0.5)
- [x] STAT > SQUAD leaderboard (0.6)
- [x] Stream overlay `/overlay` for OBS (0.6)
- [x] Treasure Hunters final days: Last Days timeline, Golden Week boost, final Treasure Hour (0.7)
- [x] Infinite Season 1 guide, Treasure Hunters RESULTS page, season clock (0.8)
- [x] Squad size in RESULTS (0.8)

## Next (needs a small setup from Davi)
1. **Session tracker** — snapshot stats before and after play; real session and weekly numbers.
   - Needs: a Cloudflare KV namespace (Workers & Pages > KV > Create). Send the namespace ID; add `[[kv_namespaces]] binding = "FN_CACHE"` to `wrangler.toml`.
   - Plan: daily cron snapshot of saved players into KV; page shows deltas.
2. **Shop wishlist alerts** — daily check of the shop against a wishlist.
   - Needs: alert channel choice. ntfy (recommended, free phone push), Discord webhook (Secret), or email (needs domain on Cloudflare).
   - Uses the same KV namespace for the wishlist.
3. **Own address** `loot.wolfharrold.com`.
   - Needs: domain DNS moved to Cloudflare (nameserver change at Tailor Brands). One CNAME is not enough for Workers.
   - First check: does Tailor Brands allow custom nameservers?

## Ideas (not scheduled)
- **Next drop-odds event** — none in Infinite Season 1 (checked 13 Dec 2026). If Epic adds one, add `data/<event>.json` and a guide, and bring back an ODDS view from git history (0.7.2). Keep `data/treasure-hunters-2026.json` for RESULTS.
- **Season refresh** — at each new season: new `data/season-<id>.json` and `data/guide-<id>.json`, switch the imports in `ui/app.js` and `worker/worker.js`, check the end date. Infinite Season 1 ends about 3 Mar 2027.
- **Infinite Hours schedule** — Saturday boost sessions (like Treasure Hours). Add them to the This Season timeline when Epic posts them.
- **Last-season stats** — season stats reset at each new season. A daily KV snapshot (session tracker) would keep final numbers for RESULTS.
- **Weapon comparator** — damage, DPS, fire rate, magazine, reload. Source: fortniteapi.io `/weapons/list` and `/loot/list` (needs a free fortniteapi.io key as a Secret). The Fandom Weapon Comparator cannot be read from the sandbox.
- **Rarest list: match the wiki's exclusions** — the wiki moves some items to Limited Time Cosmetics and bundles. Try gameplay tags (`responseFlags=2`) to spot starter packs and promos.
- **Wrist mode** for the Galaxy S10 (compact layout, Add to Home screen).
- **Island analytics** tab (Epic Ecosystem API).
- **OliTracker** Build / Zero Build / ranked split (read its API docs in Chrome first).
