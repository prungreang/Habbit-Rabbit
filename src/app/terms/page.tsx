import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Rabbit } from "@/components/Rabbit";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "The deal between you and Habit Rabbit: what you can do, what we promise, and how either of us can end it — in plain English.",
  alternates: { canonical: "/terms" },
  robots: { index: true, follow: true },
};

/** Change these once and the whole page updates. */
const LAST_UPDATED = "December 3, 2026";
const CONTACT_EMAIL = "hello@habit-rabbit.app";
const OPERATOR = "the Habit Rabbit team";
const JURISDICTION = "the United States";

const SECTIONS = [
  { id: "short-version", title: "The short version" },
  { id: "accounts", title: "Your account" },
  { id: "acceptable-use", title: "Acceptable use" },
  { id: "your-content", title: "Your content and intellectual property" },
  { id: "our-stuff", title: "Our stuff" },
  { id: "free-service", title: "Free service" },
  { id: "liability", title: "Limitation of liability" },
  { id: "termination", title: "Termination" },
  { id: "law", title: "Governing law" },
  { id: "changes", title: "Changes to these terms" },
  { id: "contact", title: "How to contact us" },
];

export default function TermsPage() {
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
            <h1 className="text-3xl font-extrabold sm:text-4xl">Terms of Service</h1>
            <p className="mt-1 text-sm muted">Last updated: {LAST_UPDATED}</p>
          </div>
        </div>

        <p className="mt-5 text-base leading-relaxed">
          These are the rules for using Habit Rabbit. By creating an account or using the app, you&apos;re agreeing
          to them. We&apos;ve tried to write them the way we&apos;d say them out loud — if anything here is unclear,
          email us and we&apos;ll explain it.
        </p>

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
              <li>Habit Rabbit is free to use. You need an account to keep your habits.</li>
              <li>Your habits belong to you. We just store and display them for you.</li>
              <li>Be decent: don&apos;t attack the service, don&apos;t break the law with it, don&apos;t pretend to be someone else.</li>
              <li>We try hard to keep things running, but we can&apos;t promise it never breaks.</li>
              <li>You can leave whenever you want, and we can close an account that&apos;s being misused.</li>
            </ul>
          </Section>

          <Section id="accounts" title="Your account">
            <p>
              You can create an account with an email address or by signing in with Google. You must be at least 13
              years old (16 where local law says so) to have an account.
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                <strong>Keep it yours.</strong> One account per person, please — don&apos;t share your sign-in with
                others or sell access to it.
              </li>
              <li>
                <strong>Keep it accurate.</strong> The email address on your account is how we reach you about it, so
                tell us if it changes.
              </li>
              <li>
                <strong>Keep it safe.</strong> If you sign in with Google, its security protects your account. If you
                think someone else has got in, email us right away so we can help you lock it down.
              </li>
              <li>
                <strong>You&apos;re responsible</strong> for what happens under your account, so don&apos;t hand the
                keys to anyone you wouldn&apos;t trust with your habit list.
              </li>
            </ul>
          </Section>

          <Section id="acceptable-use" title="Acceptable use">
            <p>Habit Rabbit is a gentle place to track habits. Please don&apos;t use it to:</p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>break any law, or help someone else break one;</li>
              <li>harass, threaten or impersonate another person;</li>
              <li>
                upload or store content that&apos;s illegal, hateful, or that you don&apos;t have the right to keep
                there;
              </li>
              <li>
                try to access another member&apos;s account or data, or probe the service for weaknesses without
                asking us first;
              </li>
              <li>
                overload the service — scraping it at volume, hammering the servers, or automating it in a way that
                gets in other people&apos;s way;
              </li>
              <li>
                reverse-engineer, resell or rebrand the app as your own, or copy large parts of it into another
                product;
              </li>
              <li>send spam or use the contact form as a marketing channel.</li>
            </ul>
            <p className="mt-3">
              If you find a security problem, we&apos;d genuinely like to know — email us and give us a reasonable
              chance to fix it before telling the world. We won&apos;t come after you for honest research.
            </p>
          </Section>

          <Section id="your-content" title="Your content and intellectual property">
            <h3 className="mb-2 font-bold">What you write stays yours</h3>
            <p>
              The habits you create, the days you check off, and anything you type into the app are yours. We
              don&apos;t claim ownership of them.
            </p>
            <p className="mt-2">
              To run the app, you give us permission to store, process and display that content — for example, to
              draw your week grid or generate a report you asked for. That permission exists only so we can provide
              the service to you. It ends when you delete the content or close your account, apart from backups that
              take a short while to expire.
            </p>
            <p className="mt-2">
              You can export your data at any time from the Week page, and you&apos;re responsible for keeping your
              own copy of anything you&apos;d hate to lose.
            </p>

            <h3 className="mb-2 mt-4 font-bold">What you send us</h3>
            <p>
              If you email us an idea or a suggestion, we may use it to improve the app without owing you anything
              for it. We won&apos;t publish your message or your name without asking.
            </p>
          </Section>

          <Section id="our-stuff" title="Our stuff">
            <p>
              The app itself — its name, logo, rabbit mascot, design, text and code — belongs to {OPERATOR} and is
              protected by copyright and trademark law. You get a personal, non-transferable, revocable right to use
              the app for your own habit tracking. You don&apos;t get ownership of any of it.
            </p>
            <p className="mt-2">
              The open-source libraries the app is built on keep their own licences; nothing here takes anything away
              from them.
            </p>
          </Section>

          <Section id="free-service" title="Free service">
            <p>
              Habit Rabbit is free. There&apos;s no subscription, no trial that expires, and no payment details on
              file. Because it&apos;s free and run by a small team:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>we may add, change or remove features at any time;</li>
              <li>we may have to pause the service for maintenance or an outage;</li>
              <li>
                we may one day introduce paid features or limits — if that ever happens, we&apos;ll say so clearly in
                advance, and anything you already rely on won&apos;t quietly disappear without notice.
              </li>
            </ul>
          </Section>

          <Section id="liability" title="Limitation of liability">
            <p>
              We work hard to keep Habit Rabbit running properly, but the service is provided{" "}
              <strong>&ldquo;as is&rdquo;</strong> and <strong>&ldquo;as available&rdquo;</strong>. We can&apos;t
              promise it will be uninterrupted, error-free, or that it will suit a particular purpose.
            </p>
            <p className="mt-2">
              Habit Rabbit is a habit-tracking tool, not medical, mental-health, financial or professional advice.
              Nothing in the app should be treated as a diagnosis or a treatment plan. If you need that kind of help,
              please talk to a qualified professional.
            </p>
            <p className="mt-2">
              To the extent the law allows, we&apos;re not liable for indirect or consequential losses — for example
              lost data, lost time, or lost opportunities — arising from your use of the app or from the service
              being unavailable. Where liability can&apos;t be excluded, it&apos;s limited to the amount you&apos;ve
              paid us, which for a free service is nothing.
            </p>
            <p className="mt-2">
              None of this limits any rights you have that the law doesn&apos;t let us take away, and none of it
              applies to our own negligence or deliberate wrongdoing.
            </p>
          </Section>

          <Section id="termination" title="Termination">
            <h3 className="mb-2 font-bold">If you want to stop</h3>
            <p>
              You can stop using the app at any time. Delete individual habits whenever you like, or email us at{" "}
              <EmailLink /> to close your account and have your profile, habits and check-offs deleted. No
              explanation needed, and no hard feelings.
            </p>

            <h3 className="mb-2 mt-4 font-bold">If we have to stop your account</h3>
            <p>
              We may suspend or close an account if it&apos;s being used to break these terms — for example, to
              attack the service, to harass someone, or to store illegal content. Where it&apos;s reasonable to, we
              &apos;ll tell you what happened and give you a chance to sort it out first. If an account is closed for
              breaking these terms, the data in it may be deleted.
            </p>

            <h3 className="mb-2 mt-4 font-bold">If the service itself ends</h3>
            <p>
              If we ever had to shut the app down, we&apos;d give you clear notice and a window to export your data
              first — it&apos;s your habit history, not ours.
            </p>

            <p className="mt-3">
              Sections that by their nature should survive termination — your content ownership, our intellectual
              property, and the limitation of liability — keep applying afterwards.
            </p>
          </Section>

          <Section id="law" title="Governing law">
            <p>
              These terms are governed by the laws of {JURISDICTION} and of the state or commonwealth you live in,
              without regard to conflict-of-law rules. In practice that means a dispute would be handled under U.S.
              law, in a court that has authority over where you live or where we operate.
            </p>
            <p className="mt-2">
              Before it ever got that far: please email us. Nearly everything is easier to fix in a message. If you
              live somewhere whose consumer law gives you stronger rights or a local court to use, nothing here takes
              that away from you.
            </p>
          </Section>

          <Section id="changes" title="Changes to these terms">
            <p>
              If we change these terms, we&apos;ll update this page and the date at the top. If a change is
              meaningful — something that affects your rights or your data — we&apos;ll also mention it in the app
              before it takes effect. Carrying on using Habit Rabbit after a change means you accept the updated
              terms.
            </p>
          </Section>

          <Section id="contact" title="How to contact us">
            <p>
              Questions about these terms? Email <EmailLink /> or use the{" "}
              <Link href="/contact" className="font-semibold text-rabbit-secondary-ink underline-offset-4 hover:underline">
                contact form
              </Link>
              . Our{" "}
              <Link href="/privacy" className="font-semibold text-rabbit-secondary-ink underline-offset-4 hover:underline">
                Privacy Policy
              </Link>{" "}
              explains what we do with your data.
            </p>
            <p className="mt-3 text-sm muted">
              These terms are written to be readable and to reflect how the app actually works. They aren&apos;t a
              substitute for legal advice — if you&apos;re building a business on this app, have a lawyer look at
              them.
            </p>
          </Section>
        </div>

        <div className="mt-10 flex flex-wrap gap-2 border-t border-[rgb(var(--line))] pt-6">
          <Link href="/" className="btn-secondary">
            Back home
          </Link>
          <Link href="/privacy" className="btn-ghost">
            Privacy Policy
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
