-- Table privileges for the API roles.
--
-- Supabase grants these automatically for tables created from the dashboard, but a migration
-- run in the SQL editor creates them as `postgres` with no grants for `anon` / `authenticated`.
-- Without this, every request fails with:
--   42501 permission denied for table <name>
-- Row level security still decides which rows a visitor may see — these grants only let the
-- roles reach the table at all. Safe to run more than once.

grant usage on schema public to anon, authenticated;

grant select, insert, update, delete on public.profiles        to authenticated;
grant select, insert, update, delete on public.habits          to authenticated;
grant select, insert, update, delete on public.habit_logs      to authenticated;
grant select, insert, update, delete on public.notifications   to authenticated;
grant select, insert, update, delete on public.weekly_reports  to authenticated;

-- The contact form is open to signed-out visitors: insert only, never read.
grant insert on public.contact_messages to anon, authenticated;

-- Staff read contact messages and count activity, so those need select too (RLS limits the rows).
grant select on public.contact_messages to authenticated;

-- Sequences (only relevant if any table gains a serial column later).
grant usage, select on all sequences in schema public to authenticated;
