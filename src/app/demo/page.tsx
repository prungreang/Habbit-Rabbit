import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, Flame, Lock, ShieldCheck, Sparkles } from "lucide-react";
import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Rabbit } from "@/components/Rabbit";
import { getSession } from "@/lib/data";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Save Your Progress",
  description:
    "Where your habits are saved, what survives a refresh, and how to keep your progress for good.",
  alternates: { canonical: "/demo" },
  robots: { index: true, follow: true },
};

/**
 * Honest page about where demo progress is stored.
 * Rendered on the server so it can say what the current browser is actually using.
 */
export default async function DemoPage() {
  const session = await getSession();
  const mode = session?.mode ?? "none";
  const signedIn = Boolean(session);

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="flex items-center justify-between px-4 py-4 sm:px-6">
        <Logo />
        <div className="flex items-center gap-2">
          <Link href="/" className="btn-ghost hidden sm:inline-flex">
            Home
          </Link>
          <ThemeToggle />
        </div>
      </header>

      <main id="main" className="mx-auto w-full max-w-3xl flex-1 px-4 pb-20 pt-4 sm:px-6">
        <Reveal first>
        <div className="flex items-center gap-4">
          <Rabbit mood="happy" size={68} className="shrink-0 animate-float-slow" />
          <div>
            <h1 className="text-3xl font-extrabold sm:text-4xl">Save your progress</h1>
            <p className="mt-1 text-sm muted">Where your habits live, in plain words.</p>
          </div>
        </div>

        <div
          className={`card mt-6 flex items-start gap-3 p-4 ${
            mode === "supabase" ? "" : "border-rabbit-accent/40 bg-rabbit-accent/[.08]"
          }`}
        >
          {mode === "supabase" ? (
            <ShieldCheck aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-rabbit-secondary-ink" />
          ) : (
            <Clock aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-rabbit-accent-ink" />
          )}
          <div>
            <p className="text-sm font-bold">
              {mode === "supabase"
                ? "You're on a real account — progress is saved for good."
                : mode === "demo"
                  ? "You're in demo mode — progress is saved on this server."
                  : "You're not signed in yet."}
            </p>
            <p className="mt-0.5 text-sm muted">
              {mode === "supabase"
                ? "Your habits and check-offs are stored in a database and come back on any device you sign in from."
                : mode === "demo"
                  ? "Your habits and check-offs are written to a file on the computer running the app, tied to a cookie in this browser. Refreshing, closing the tab and coming back all keep your progress."
                  : "Start a demo session and everything you tick is saved straight away."}
            </p>
          </div>
        </div>

        <div className="mt-8 space-y-8">
          <Section title="It survives a refresh — and a restart">
            <p>
              Every action is written to storage the moment you take it: adding or editing a habit, ticking a day on
              the Week page, switching a streak counter on, sending a contact message, saving a weekly report. There
              is no &ldquo;unsaved&rdquo; state to lose.
            </p>
            <p>
              In demo mode that storage is a JSON file next to the app. So a page refresh, a closed tab, or even
              restarting the app keeps everything exactly where you left it.
            </p>
          </Section>

          <Section title="What demo mode can't do">
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong>It doesn&apos;t follow you to another device.</strong> Demo progress belongs to a cookie in
                one browser. A different browser, a private window, or clearing your cookies starts a fresh demo.
              </li>
              <li>
                <strong>It isn&apos;t a permanent account.</strong> On a shared server the demo file is temporary, and
                a redeploy can start it over. Treat it as a trial, not an archive.
              </li>
              <li>
                <strong>It isn&apos;t private in the way an account is.</strong> Demo data is kept together on the
                server rather than separated per user by the database&apos;s access rules.
              </li>
            </ul>
          </Section>

          <Section title="Keeping it for good">
            <p>
              Two things make your progress permanent: a real account, and a database behind it. A database is what
              turns the app from a demo into a service.
            </p>
            <ul className="mt-3 space-y-2">
              <li className="flex gap-2">
                <Lock aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-rabbit-primary-ink" />
                <span>
                  <strong>Accounts</strong> give each person their own private space, protected by per-user access
                  rules — nobody can read another member&apos;s habits.
                </span>
              </li>
              <li className="flex gap-2">
                <ShieldCheck aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-rabbit-secondary-ink" />
                <span>
                  <strong>A database</strong> keeps your history across devices, restarts and deployments, and lets
                  you export it whenever you like.
                </span>
              </li>
            </ul>
            <p className="mt-3 text-sm muted">
              If you run this app yourself, the setup is a connection string and a key in the environment — the app
              switches over on its own, with no code changes. Until then, export any week as a CSV from the Week page
              if you want your own copy.
            </p>
          </Section>

          <Section title="Reset whenever you like">
            <p>
              The Profile page has a <strong>Reset demo data</strong> button. It clears the demo habits, check-offs
              and notifications for this browser and gives you a clean starting kit again. Nothing outside your own
              demo is touched.
            </p>
          </Section>

          <Section title="A note on streaks">
            <p className="flex items-start gap-2">
              <Flame aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-rabbit-accent-ink" />
              <span>
                Habit Rabbit has no streaks unless you switch one on, habit by habit, in its settings. Saving your
                progress never depends on a streak, and nothing is lost when one ends.
              </span>
            </p>
          </Section>
        </div>

        <div className="mt-10 flex flex-wrap gap-2 border-t border-[rgb(var(--line))] pt-6">
          <Link href={signedIn ? "/today" : "/sign-in"} className="btn-primary">
            {signedIn ? "Back to today" : "Start a demo"}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
          <Link href="/privacy" className="btn-secondary">
            Privacy Policy
          </Link>
          <Link href="/terms" className="btn-ghost">
            Terms of Service
          </Link>
        </div>

        <p className="mt-6 flex items-center gap-1.5 text-xs muted">
          <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />
          Saved the moment you do it — no save button, ever.
        </p>
        </Reveal>
      </main>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  const id = title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return (
    <section aria-labelledby={`${id}-heading`} className="scroll-mt-24">
      <h2 id={`${id}-heading`} className="text-xl font-extrabold sm:text-2xl">
        {title}
      </h2>
      <div className="mt-2 space-y-2 text-sm leading-relaxed text-[rgb(var(--ink))] sm:text-base">{children}</div>
    </section>
  );
}
