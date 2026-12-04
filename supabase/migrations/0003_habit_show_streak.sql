-- Per-habit streak counter, opt-in.
--
-- Habit Rabbit is streak-free by default: existing habits get false, and a habit only
-- shows a streak when its owner switches it on in the habit's settings.

alter table public.habits
  add column if not exists show_streak boolean not null default false;

comment on column public.habits.show_streak is
  'When true the owner has asked to see a streak counter for this habit. Off by default.';
