// Infinite Season 1 data, the season clock, and last season's results maths.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { seasonResults } from '../src/treasure.js';
import { seasonProgress } from '../src/season.js';
import { chanceAtLeastOne } from '../src/odds.js';
import { event } from './helpers.js';

const json = (p) => JSON.parse(readFileSync(new URL(p, import.meta.url), 'utf8'));
const season = json('../data/season-infinite-s1.json');
const guide = json('../data/guide-infinite-s1.json');

test('season clock: day 8 of 87 on 13 Dec 2026', () => {
  const p = seasonProgress(season, new Date('2026-12-13T11:00:00Z'));
  assert.equal(p.totalDays, 87);
  assert.equal(p.day, 8);
  assert.equal(p.daysLeft, 80);
  assert.equal(p.started, true);
  assert.equal(p.ended, false);
  assert.equal(seasonProgress(season, new Date('2027-03-04T00:00:00Z')).ended, true);
  assert.equal(seasonProgress(season, new Date('2026-12-01T00:00:00Z')).started, false);
});

test('guide: every item has a known tag, and timeline items have a time or a date', () => {
  const tags = Object.keys(guide.tags);
  for (const s of guide.sections) {
    for (const l of s.lines ?? []) assert.ok(tags.includes(l.tag), `${s.id}: ${l.t}`);
    for (const x of s.timeline ?? []) {
      assert.ok(tags.includes(x.tag), x.t);
      assert.ok(x.start ? !Number.isNaN(Date.parse(x.start)) : /^\d{4}-\d{2}-\d{2}$/.test(x.date), x.t);
    }
    for (const l of s.links ?? []) assert.match(l.url, /^https:\/\//);
  }
});

test('results: last reading for LilAvlis, 2 chests per alive minute', () => {
  const r0 = event.results.lastReadings[0];
  const r = seasonResults({ event, minutesPlayed: r0.minutesPlayed, matches: r0.matches });
  assert.equal(r.method, 'minutes');
  assert.equal(r.chests, 15074);
  assert.equal(r.rewards[0].id, 'pirate-shop-access');
  assert.equal(r.rewards[0].chance, chanceAtLeastOne(137500, 15074));
  // Gizmo is repeatable: expected count, not only a chance.
  const g = r.rewards.find((w) => w.id === 'gizmo');
  assert.ok(Math.abs(g.expected - 15074 / 127) < 1e-9);
});

test('results: final Treasure Hour minutes use that session (token x10) and stay inside the total', () => {
  const base = seasonResults({ event, minutesPlayed: 1000 });
  const hour = seasonResults({ event, minutesPlayed: 1000, finalHourMinutes: 120 });
  assert.equal(hour.finalHourChests, 240);
  assert.equal(hour.rewards[0].finalHourMultiplier, 10);
  assert.ok(hour.rewards[0].chance > base.rewards[0].chance);
  // Rewards with no boost in the final session stay the same.
  const jam = (r) => r.rewards.find((w) => w.id === 'weekly-jam-track').chance;
  assert.equal(jam(hour), jam(base));
  // Boosted minutes can't exceed the season total.
  assert.equal(seasonResults({ event, minutesPlayed: 30, finalHourMinutes: 120 }).finalHourChests, 60);
});

test('results: squad size adds party chests (1 to 4 only)', () => {
  const solo = seasonResults({ event, minutesPlayed: 1000 });
  const sq = seasonResults({ event, minutesPlayed: 1000, squad: 4 });
  assert.equal(sq.partyChests, 8000);
  assert.equal(sq.rewards[0].chance, chanceAtLeastOne(137500, 8000));
  assert.ok(sq.rewards[0].chance > solo.rewards[0].chance);
  assert.equal(seasonResults({ event, minutesPlayed: 1000, squad: 9 }).squad, 4);
  assert.equal(seasonResults({ event, minutesPlayed: 1000, squad: 0 }).squad, 1);
});

test('results: FUNAGLET method uses matches', () => {
  const r = seasonResults({ event, minutesPlayed: 4055, matches: 350, chestsPerMatch: 'funaglet' });
  assert.equal(r.chests, 17500);
  assert.equal(r.rewards[0].chance, chanceAtLeastOne(137500, 17500));
});

test('event data: Treasure Hunters marked ended, Pirate Shop deadline after the end', () => {
  assert.equal(event.results.status, 'ended');
  assert.ok(Date.parse(event.results.pirateShop.deadline2026) > Date.parse(event.results.endedAt));
});
