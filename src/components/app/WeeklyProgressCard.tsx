"use client";

import { useMemo } from "react";
import Link from "next/link";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ArrowRight, ChartColumn, Flame } from "lucide-react";
import type { Habit, HabitLog } from "@/lib/types";
import { streakFor, toISODate, weekOfLabel, weekDates, startOfWeek, addDays } from "@/lib/utils";

const TIP = {
  borderRadius: 16,
  border: "1px solid rgb(var(--line))",
  background: "rgb(var(--surface))",
  color: "rgb(var(--ink))",
  fontSize: 12,
};

const COLORS = ["#E879F9", "#38BDF8", "#FBBF24", "#C084FC"];

/**
 * A small weekly chart for the profile page — the same numbers the Insights page shows,
 * without leaving your own space. Read-only: it never scores or ranks anything.
 */
export function WeeklyProgressCard({ habits, logs }: { habits: Habit[]; logs: HabitLog[] }) {
  const today = toISODate(new Date());
  const weekStart = startOfWeek(today);

  const doneSet = useMemo(
    () => new Set(logs.filter((l) => l.completed).map((l) => `${l.habit_id}|${l.log_date}`)),
    [logs],
  );

  const plannedFor = (habit: Habit, iso: string) =>
    habit.weekdays.length === 0 || habit.weekdays.includes(new Date(`${iso}T12:00:00`).getDay() as never);

  const week = useMemo(() => {
    const days = weekDates(weekStart);
    const rows = days.map((iso) => {
      const plannedHabits = habits.filter((h) => plannedFor(h, iso));
      const done = plannedHabits.filter((h) => doneSet.has(`${h.id}|${iso}`)).length;
      return {
        iso,
        label: new Date(`${iso}T12:00:00`).toLocaleDateString(undefined, { weekday: "short" }),
        done,
        planned: plannedHabits.length,
        isToday: iso === today,
        isFuture: iso > today,
      };
    });
    const done = rows.reduce((s, r) => s + r.done, 0);
    const planned = rows.reduce((s, r) => s + r.planned, 0);
    return { rows, done, planned };
  }, [habits, doneSet, weekStart, today]);

  const streaks = useMemo(
    () =>
      habits
        .filter((h) => h.show_streak)
        .map((h) => ({
          habit: h,
          streak: streakFor({
            dates: new Set(logs.filter((l) => l.habit_id === h.id && l.completed).map((l) => l.log_date)),
            weekdays: h.weekdays,
            today,
          }),
        }))
        .sort((a, b) => b.streak - a.streak)
        .slice(0, 4),
    [habits, logs, today],
  );

  const axisColor = "rgb(var(--ink-muted))";
  const pct = week.planned ? Math.round((week.done / week.planned) * 100) : 0;

  return (
    <section aria-labelledby="weekly-progress-heading" className="card p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 id="weekly-progress-heading" className="flex items-center gap-2 text-lg font-extrabold">
            <ChartColumn aria-hidden="true" className="h-5 w-5 text-rabbit-primary-ink" />
            Your week so far
          </h2>
          <p className="mt-1 text-sm muted">
            Week of {weekOfLabel(weekStart)} · {week.done} of {week.planned} moments done.
          </p>
        </div>
        <Link
          href="/insights"
          className="btn-secondary shrink-0 text-xs"
          aria-label="Open the full insights page"
        >
          More charts
          <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="mt-4 h-44 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={week.rows} margin={{ top: 4, right: 4, left: -22, bottom: 0 }}>
            <CartesianGrid strokeDasharray="4 4" stroke="rgb(var(--line))" vertical={false} />
            <XAxis
              dataKey="label"
              tick={{ fontSize: 11, fill: axisColor }}
              stroke="rgb(var(--line))"
            />
            <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: axisColor }} stroke="rgb(var(--line))" />
            <Tooltip
              contentStyle={TIP}
              formatter={(value, name) => [value as number, name === "done" ? "Checked off" : "Planned"]}
              labelFormatter={(label, payload) => {
                const row = payload?.[0]?.payload as { iso?: string; isToday?: boolean } | undefined;
                return row?.iso ? `${label}${row.isToday ? " (today)" : ""}` : String(label);
              }}
            />
            <Legend
              wrapperStyle={{ fontSize: 11 }}
              formatter={(v) => (v === "done" ? "Checked off" : "Planned")}
            />
            <Bar dataKey="planned" fill="#38BDF8" opacity={0.25} radius={[6, 6, 0, 0]} name="planned" />
            <Bar dataKey="done" radius={[6, 6, 0, 0]} name="done">
              {week.rows.map((row, i) => (
                <Cell
                  key={i}
                  fill={row.isFuture ? "rgb(var(--line))" : COLORS[i % COLORS.length]}
                  opacity={row.isToday ? 1 : 0.9}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-3 flex items-center gap-3">
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-[rgb(var(--line))]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-rabbit-primary to-rabbit-secondary transition-all duration-500"
            style={{ width: `${pct}%` }}
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={pct}
            aria-label="This week's progress"
          />
        </div>
        <span className="shrink-0 text-xs font-bold muted">{pct}%</span>
      </div>

      {streaks.length > 0 && (
        <div className="mt-4 border-t border-[rgb(var(--line))] pt-3">
          <h3 className="text-xs font-bold uppercase tracking-wider muted">Counters you turned on</h3>
          <ul className="mt-2 flex flex-wrap gap-2">
            {streaks.map(({ habit, streak }) => (
              <li
                key={habit.id}
                className="inline-flex items-center gap-1.5 rounded-full border border-rabbit-accent/40 bg-rabbit-accent/[.10] px-2.5 py-1 text-xs font-semibold"
              >
                <Flame aria-hidden="true" className="h-3.5 w-3.5 text-rabbit-accent-ink" />
                <span aria-hidden="true">{habit.emoji}</span>
                <span className="max-w-32 truncate">{habit.title}</span>
                <span className="text-rabbit-accent-ink">
                  {streak > 0 ? `${streak} ${streak === 1 ? "day" : "days"}` : "fresh"}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <p className="mt-4 text-xs muted">
        Bars are just a mirror, not a scoreboard. A shorter bar is a week that needed something else from you —
        nothing is lost.{" "}
        <Link href="/insights" className="font-semibold text-rabbit-secondary-ink underline-offset-4 hover:underline">
          See four weeks and every habit
        </Link>
        .
      </p>
    </section>
  );
}
