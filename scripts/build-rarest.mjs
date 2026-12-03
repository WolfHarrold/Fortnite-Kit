// Build data/rarest.json from live fortnite-api.com data. Run by the GitHub Action every day.
//   node scripts/build-rarest.mjs
// No API key needed (cosmetics and shop are public endpoints).

import { writeFileSync, readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createFortniteApiCom, RESPONSE_FLAGS } from '../src/sources/fortniteApiCom.js';
import { computeRarity } from '../src/rarity.js';

const out = fileURLToPath(new URL('../data/rarest.json', import.meta.url));
const api = createFortniteApiCom({ timeoutMs: 60000 });

// Shop history only comes with responseFlags = 4.
const [all, shop] = await Promise.all([api.cosmeticsAll({ responseFlags: RESPONSE_FLAGS.SHOP_HISTORY }), api.shop()]);
const withHistory = (all?.br ?? []).filter((x) => x.shopHistory?.length).length;
console.log(`br items: ${all?.br?.length ?? 0}, with shop history: ${withHistory}; shop entries: ${shop?.entries?.length ?? 0}`);
const result = computeRarity(all, shop, { now: new Date() });

if (!result.categories.length) {
  console.error('No categories built. Not writing the file. (Is shopHistory in the response? It needs responseFlags=4.)');
  process.exit(1);
}
// Skip the write when only generatedAt changed, so runs every few hours do not commit (and deploy) for nothing.
const strip = (r) => JSON.stringify({ ...r, generatedAt: undefined });
if (existsSync(out)) {
  try {
    if (strip(JSON.parse(readFileSync(out, 'utf8'))) === strip(result)) {
      console.log('No change since the last run (shop and rarity the same). File not written.');
      process.exit(0);
    }
  } catch { /* old file unreadable: write a new one */ }
}
writeFileSync(out, `${JSON.stringify(result, null, 1)}\n`);
console.log(`rarest.json: ${result.categories.length} categories, top12[0]=${result.top12[0]?.name} (${result.top12[0]?.daysAway} days), today=${result.today.length}`);
