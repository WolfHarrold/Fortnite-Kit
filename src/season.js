// Season clock: day number, days left and share done, from a data/season-*.json file.
const DAY = 864e5;

export function seasonProgress(season, now = new Date()) {
  const start = Date.parse(season.start);
  const end = Date.parse(season.end);
  const t = +now;
  const totalDays = Math.max(1, Math.round((end - start) / DAY));
  const day = Math.min(totalDays, Math.max(1, Math.floor((t - start) / DAY) + 1));
  return {
    started: t >= start,
    ended: t >= end,
    day,
    totalDays,
    daysLeft: Math.max(0, Math.ceil((end - t) / DAY)),
    share: Math.min(1, Math.max(0, (t - start) / (end - start))),
  };
}
