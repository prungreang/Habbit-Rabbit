import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Rabbit } from "@/components/Rabbit";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "What Habit Rabbit collects, why, who else sees it, and how to get it back or delete it — in plain English.",
  alternates: { canonical: "/privacy" },
  robots: { index: true, follow: true },
};

/** Change this once and the whole page updates. */
const LAST_UPDATED = "December 3, 2026";
const CONTACT_EMAIL = "hello@habit-rabbit.app";

const SECTIONS = [
  { id: "short-version", title: "The short version" },
  { id: "what-we-collect", title: "What we collect" },
  { id: "how-we-use-it", title: "How we use it" },
  { id: "sharing", title: "Third-party services" },
  { id: "cookies", title: "Cookies and local storage" },
  { id: "rights", title: "Your rights (including GDPR)" },
  { id: "keeping-it-safe", title: "How we keep it safe" },
  { id: "children", title: "Children" },
  { id: "changes", title: "Changes to this policy" },
  { id: "contact", title: "How to contact us" },
];

export default function PrivacyPage() {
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
            <h1 className="text-3xl font-extrabold sm:text-4xl">Privacy Policy</h1>
            <p className="mt-1 text-sm muted">Last updated: {LAST_UPDATED}</p>
          </div>
        </div>

        <p className="mt-5 text-base leading-relaxed">
          Habit Rabbit is a small habit tracker. This page explains, in normal words, what information we collect,
          why we collect it, who else can see it, and what you can ask us to do with it. No dense clauses — if
          something here is unclear, email us and we&apos;ll just explain it.
        </p>

        {/* Contents */}
        <nav aria-label="Contents" className="card-quiet mt-6 p-4">
          <h2 className="text-xs font-bold uppercase tracking-wider muted">On this page</h2>
          <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="text-sm font-semibold text-rabbit-secondary-ink underline-offset-4 transition-colors hover:text-rabbit-primary-ink hover:underline"
                >
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-8 space-y-8">
          <Section id="short-version" title="The short version">
            <ul className="list-disc space-y-2 pl-5">
              <li>We collect your email address when you use the contact form. That&apos;s the main thing.</li>
              <li>If you sign in with Google, we also get your name and profile picture so the app can greet you.</li>
              <li>Your habits and check-offs belong to you and are private by default.</li>
              <li>We don&apos;t sell your data, and we don&apos;t run advertising trackers.</li>
              <li>You can ask us for a copy of your data, or ask us to delete it, at any time.</li>
            </ul>
          </Section>

          <Section id="what-we-collect" title="What we collect">
            <h3 className="mb-2 font-bold">When you send us a message</h3>
            <p>
              Our contact form asks for your <strong>name</strong>, <strong>email address</strong>, a{" "}
              <strong>subject</strong> and your <strong>message</strong>. We store these so we can reply. We also
              record when the message was sent.
            </p>

            <h3 className="mb-2 mt-4 font-bold">When you create an account</h3>
            <p>
              Signing in with Google gives us your <strong>email address</strong>, your{" "}
              <strong>display name</strong> and your <strong>profile picture</strong>. We never see your Google
              password. We also store your <strong>time zone</strong> and your <strong>preferences</strong> (for
              example, whether you&apos;d like reminders or want to keep weekly reports).
            </p>

            <h3 className="mb-2 mt-4 font-bold">What you write in the app</h3>
            <p>
              The habits you create, the days you check them off, and any notes you attach. This is your content,
              and it is visible only to you — staff accounts can see counts (how many habits a member has, how many
              check-ins) but never what the habits say.
            </p>

            <h3 className="mb-2 mt-4 font-bold">Technical basics</h3>
            <p>
              Like most websites, our hosting provider keeps standard server logs — such as the pages requested,
              rough location derived from an IP address, browser type and the time of the request — for security and
              troubleshooting. If analytics are enabled, they are cookieless and don&apos;t identify you personally
              (see the cookies section).
            </p>

            <div className="mt-4 rounded-2xl border border-rabbit-secondary/30 bg-rabbit-secondary/[.07] p-3 text-sm">
              <strong>What we don&apos;t collect:</strong> no payment details, no home address, no phone number, no
              contacts from your phone, and no location tracking.
            </div>
          </Section>

          <Section id="how-we-use-it" title="How we use it">
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong>To reply to you.</strong> Your name and email are used to answer the message you sent.
              </li>
              <li>
                <strong>To run your account.</strong> Your name and picture are used to greet you; your time zone is
                used so a day starts and ends when it should for you.
              </li>
              <li>
                <strong>To show you your own progress.</strong> Your habits and check-offs are used to draw your
                week, your charts and — only when you press the button — your weekly report.
              </li>
              <li>
                <strong>To keep the service working.</strong> Server logs help us spot errors and abuse.
              </li>
              <li>
                <strong>To tell you about your account</strong>, if you&apos;ve left reminders on. You can turn
                those off any time from your profile.
              </li>
            </ul>
            <p className="mt-3">
              We don&apos;t use your data to build advertising profiles, we don&apos;t sell it, and we don&apos;t
              send marketing emails to addresses given to us through the contact form.
            </p>
          </Section>

          <Section id="sharing" title="Third-party services">
            <p>
              We keep this list short on purpose. These are the companies that process data on our behalf, and each
              one only receives what it needs to do its job.
            </p>
            <ul className="mt-3 space-y-3">
              <li>
                <strong>Vercel</strong> — hosts the website. Their servers deliver the pages to your browser and keep
                standard access logs.{" "}
                <ExternalLink href="https://vercel.com/legal/privacy-policy">Vercel&apos;s privacy policy</ExternalLink>
              </li>
              <li>
                <strong>Supabase</strong> — stores the database and handles sign-in when accounts are enabled. Your
                account details and your habits live here, protected by per-user access rules.{" "}
                <ExternalLink href="https://supabase.com/privacy">Supabase&apos;s privacy policy</ExternalLink>
              </li>
              <li>
                <strong>Google</strong> — only if you choose &ldquo;Continue with Google&rdquo;. Google confirms who
                you are and shares your name, email and picture with us.{" "}
                <ExternalLink href="https://policies.google.com/privacy">Google&apos;s privacy policy</ExternalLink>
              </li>
              <li>
                <strong>Umami</strong> — optional, cookieless website analytics. If it&apos;s switched on it counts
                page views anonymously; it can&apos;t follow you to other sites.{" "}
                <ExternalLink href="https://umami.is/privacy">Umami&apos;s privacy policy</ExternalLink>
              </li>
            </ul>
            <p className="mt-3">
              We may also disclose information if we are legally required to, or to protect someone&apos;s safety.
              We&apos;ll tell you if that ever happens and we&apos;re allowed to.
            </p>
          </Section>

          <Section id="cookies" title="Cookies and local storage">
            <p>We use as few as possible, and none for advertising.</p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                <strong>Sign-in cookie</strong> — a session cookie that keeps you logged in. Without it you&apos;d
                have to sign in on every page. It&apos;s strictly necessary, so it can&apos;t be switched off while
                you use an account.
              </li>
              <li>
                <strong>Demo cookie</strong> — if you&apos;re trying the app without an account, a small cookie
                remembers your temporary demo session on this browser.
              </li>
              <li>
                <strong>Theme preference</strong> — whether you chose light or dark mode is kept in your
                browser&apos;s local storage. It never leaves your device.
              </li>
            </ul>
            <p className="mt-3">
              No advertising or cross-site tracking cookies are set. You can clear these at any time in your browser
              settings; you&apos;ll simply be signed out and the theme will reset.
            </p>
          </Section>

          <Section id="rights" title="Your rights (including GDPR)">
            <p>
              If you live in the UK, the EU or anywhere with similar data-protection law (including under the GDPR),
              you have these rights. We apply them to everyone, not just where the law requires it.
            </p>
            <ul className="mt-3 space-y-2">
              <li>
                <strong>Know what we hold.</strong> Ask us and we&apos;ll tell you what data of yours we have.
              </li>
              <li>
                <strong>Get a copy.</strong> Ask for your data in a common format — you can already export any week
                of habits as a CSV from the Week page.
              </li>
              <li>
                <strong>Fix it.</strong> Correct your name, email or time zone from your profile, or ask us to.
              </li>
              <li>
                <strong>Delete it.</strong> Delete individual habits any time; ask us to remove your whole account
                and we&apos;ll delete your profile, habits and check-offs.
              </li>
              <li>
                <strong>Object or restrict.</strong> Turn off reminders and report-keeping in your profile, or tell
                us what you&apos;d like limited.
              </li>
              <li>
                <strong>Withdraw consent.</strong> Anything optional — Google sign-in, analytics, saved reports —
                can be withdrawn without losing the core app.
              </li>
              <li>
                <strong>Complain.</strong> You can raise a concern with your local data-protection authority. We&apos;d
                appreciate the chance to sort it out first.
              </li>
            </ul>
            <p className="mt-3">
              Email us at <EmailLink /> and we&apos;ll respond within 30 days. We may ask you to confirm the address
              you&apos;re writing from so we don&apos;t hand your data to someone else.
            </p>
            <h3 className="mb-2 mt-4 font-bold">How long we keep things</h3>
            <p>
              Account data and habits stay while your account exists. Contact messages are kept for up to two years
              so we have context if you write again, then deleted. Server logs are kept briefly by our host for
              security purposes.
            </p>
          </Section>

          <Section id="keeping-it-safe" title="How we keep it safe">
            <p>
              The site is served over HTTPS, so what you type travels encrypted. Database access is restricted per
              user, so one member can&apos;t read another&apos;s habits. Staff access is limited by role, and staff
              see activity counts rather than the content of your habits. No system is perfect, but we keep the
              amount of data we hold deliberately small, which is the best protection there is.
            </p>
          </Section>

          <Section id="children" title="Children">
            <p>
              Habit Rabbit isn&apos;t intended for children under 13 (or under 16 where local law sets that age). We
              don&apos;t knowingly collect their data. If you think a child has given us personal information, email
              us and we&apos;ll delete it.
            </p>
          </Section>

          <Section id="changes" title="Changes to this policy">
            <p>
              If we change how we handle data, we&apos;ll update this page and change the date at the top. If a
              change meaningfully affects you, we&apos;ll also mention it in the app.
            </p>
          </Section>

          <Section id="contact" title="How to contact us">
            <p>
              Questions about privacy, or a request about your data? Email{" "}
              <EmailLink />, or use the{" "}
              <Link href="/contact" className="font-semibold text-rabbit-secondary-ink underline-offset-4 hover:underline">
                contact form
              </Link>
              . A real person reads every message.
            </p>
            <p className="mt-3 text-sm muted">
              This policy is written to be understandable and to reflect how the app actually works. It isn&apos;t a
              substitute for legal advice — if you run a business on top of this app, have a lawyer glance at it.
            </p>
          </Section>
        </div>

        <div className="mt-10 flex flex-wrap gap-2 border-t border-[rgb(var(--line))] pt-6">
          <Link href="/" className="btn-secondary">
            Back home
          </Link>
          <Link href="/contact" className="btn-ghost">
            Contact us
          </Link>
          <Link href="/terms" className="btn-ghost">
            Terms of Service
          </Link>
        </div>
        </Reveal>
      </main>
    </div>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-24">
      <h2 id={`${id}-heading`} className="text-xl font-extrabold sm:text-2xl">
        {title}
      </h2>
      <div className="mt-2 space-y-2 text-sm leading-relaxed text-[rgb(var(--ink))] sm:text-base">{children}</div>
    </section>
  );
}

function EmailLink() {
  return (
    <a
      href={`mailto:${CONTACT_EMAIL}`}
      className="font-semibold text-rabbit-primary-ink underline-offset-4 hover:underline"
    >
      {CONTACT_EMAIL}
    </a>
  );
}

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-semibold text-rabbit-secondary-ink underline-offset-4 hover:underline"
    >
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
