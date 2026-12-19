import { type ClassValue, clsx } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

/** Local YYYY-MM-DD (never UTC — a habit belongs to the user's own day). */
export function toISODate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function fromISODate(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function addDays(iso: string, delta: number): string {
  const d = fromISODate(iso);
  d.setDate(d.getDate() + delta);
  return toISODate(d);
}

/** Monday-start week containing `iso`. */
export function startOfWeek(iso: string): string {
  const d = fromISODate(iso);
  const shift = (d.getDay() + 6) % 7;
  d.setDate(d.getDate() - shift);
  return toISODate(d);
}

export function weekDates(startIso: string): string[] {
  return Array.from({ length: 7 }, (_, i) => addDays(startIso, i));
}

export const WEEKDAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
export const WEEKDAY_LETTERS = ["S", "M", "T", "W", "T", "F", "S"];
/** Full names, for anything a screen reader announces (single letters repeat). */
export const WEEKDAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export function prettyDate(iso: string): string {
  return fromISODate(iso).toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

export function shortDate(iso: string): string {
  return fromISODate(iso).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
  });
}

export function isToday(iso: string) {
  return iso === toISODate(new Date());
}

export function weekOfLabel(startIso: string) {
  const end = addDays(startIso, 6);
  const a = fromISODate(startIso);
  const b = fromISODate(end);
  const sameMonth = a.getMonth() === b.getMonth();
  const left = a.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
  });
  const right = b.toLocaleDateString(
    undefined,
    sameMonth ? { day: "numeric" } : { month: "short", day: "numeric" },
  );
  return `${left} – ${right}`;
}

export function uid(prefix = "id") {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36).slice(-4)}`;
}

/** Warm, non-judgemental copy. No streaks, no "don't break the chain". */
export function encouragementFor(completed: number, planned: number): string {
  if (planned === 0) return "A quiet day is a fine day. Add a small thing whenever you feel like it.";
  if (completed === 0) return "Nothing done yet — that's okay. The day is still yours.";
  if (completed === 1) return "One is a real win. That's genuinely enough for today.";
  if (completed < planned) return "Look at you go. Everything you did today counts, whatever's left can wait.";
  return "You did everything you planned today. Take a moment to feel good about that.";
}

/**
 * Streak length for one habit, ending at the most recent scheduled day.
 *
 * Only days the habit is actually planned for can break a streak — a rest day in between
 * is skipped, not counted as a miss. Today is forgiving: if the habit is planned for today
 * and not done yet, the streak is measured up to yesterday, so the number doesn't look
 * lost first thing in the morning. Returns 0 when nothing has been done yet.
 */
export function streakFor({
  dates,
  weekdays,
  today,
  lookBackDays = 730,
}: {
  /** Completed days (YYYY-MM-DD) for the habit. */
  dates: Iterable<string>;
  /** Weekdays the habit is planned for, 0 = Sunday. */
  weekdays: number[];
  /** Today, YYYY-MM-DD in the user's own day. */
  today: string;
  lookBackDays?: number;
}): number {
  const done = dates instanceof Set ? (dates as Set<string>) : new Set(dates);
  if (done.size === 0) return 0;
  const planned = weekdays.length ? new Set(weekdays) : new Set([0, 1, 2, 3, 4, 5, 6]);

  let streak = 0;
  let cursor = today;

  for (let step = 0; step < lookBackDays; step += 1) {
    const weekday = fromISODate(cursor).getDay();
    if (!planned.has(weekday)) {
      cursor = addDays(cursor, -1);
      continue;
    }
    if (done.has(cursor)) {
      streak += 1;
      cursor = addDays(cursor, -1);
      continue;
    }
    if (step === 0) {
      // not done yet today — the streak runs up to yesterday
      cursor = addDays(cursor, -1);
      continue;
    }
    break;
  }

  return streak;
}
