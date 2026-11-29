/** Local calendar day as YYYY-MM-DD (the learner's day, not UTC). */
export function dayKey(d: Date = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

const kyivDate = new Intl.DateTimeFormat("en", {
  timeZone: "Europe/Kyiv",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

export function weekKey(now: Date = new Date()): string {
  const { year, month, day } = Object.fromEntries(
    kyivDate.formatToParts(now).map(({ type, value }) => [type, value]),
  );
  const monday = new Date(`${year}-${month}-${day}T00:00:00Z`);
  monday.setUTCDate(monday.getUTCDate() - ((monday.getUTCDay() + 6) % 7));
  return monday.toISOString().slice(0, 10);
}

/** Consecutive active days ending today or yesterday. */
export function streak(days: string[], today: Date = new Date()): number {
  const set = new Set(days);
  const cursor = new Date(today);
  if (!set.has(dayKey(cursor))) cursor.setDate(cursor.getDate() - 1);
  let n = 0;
  while (set.has(dayKey(cursor))) {
    n++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return n;
}
