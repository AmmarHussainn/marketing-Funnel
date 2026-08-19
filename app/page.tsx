import Link from "next/link";

const pillars = [
  {
    key: "01",
    title: "Marketing Visibility",
    body: "Is your firm consistently attracting the right prospective clients through the right channels?",
  },
  {
    key: "02",
    title: "Response & Accessibility",
    body: "Can prospective clients reach your firm quickly, including after hours and during periods of high call volume?",
  },
  {
    key: "03",
    title: "Intake Consistency",
    body: "Does every prospect receive a structured, professional, and reliable intake experience?",
  },
  {
    key: "04",
    title: "Follow-Up Process",
    body: "Does your firm have a defined process for reconnecting with prospects who do not immediately schedule or sign?",
  },
  {
    key: "05",
    title: "Operational Readiness",
    body: "Do your systems, reporting, technology, and internal workflows support sustainable growth?",
  },
];

const faqs = [
  {
    q: "How long does the assessment take?",
    a: "Most firms complete the assessment in approximately five to seven minutes.",
  },
  {
    q: "Is there a cost?",
    a: "No. The assessment and Revenue Operations Review are complimentary.",
  },
  {
    q: "What happens after I complete it?",
    a: "You'll receive your initial score and be invited to schedule a 45-minute Revenue Operations Review. Firms that attend the meeting will receive a personalized 15-page executive report.",
  },
  {
    q: "Is this only a marketing assessment?",
    a: "No. The assessment reviews the complete client acquisition journey, including marketing, response, intake, follow-up, technology, reporting, and operational readiness.",
  },
  {
    q: "Will you recommend that we spend more on advertising?",
    a: "Not necessarily. In many cases, the first opportunity is improving response, intake, or follow-up rather than increasing advertising spend.",
  },
];

export default function LandingPage() {
  return (
    <main className="bg-ink text-paper">
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink text-paper border-b border-ink-soft/30">
        <div className="mx-auto max-w-5xl px-6 py-24 sm:py-32">
          <p className="mb-6 font-mono text-xs uppercase tracking-[0.2em] text-signal">
            Client Acquisition Health Score™ · ARO Effect Marketing
          </p>
          <h1 className="max-w-3xl font-display text-4xl leading-[1.1] sm:text-6xl text-paper">
            How healthy is your law Firm’s client acquisition system?
          </h1>
          <p className="mt-6 max-w-xl text-lg text-slate-light">
            Discover where qualified prospects may be lost between marketing,
            intake, follow-up, and signed cases.
          </p>

          <ul className="mt-8 grid max-w-xl grid-cols-1 gap-2 text-sm text-slate-light sm:grid-cols-2">
            {[
              "Your overall client acquisition score",
              "Scores across five critical performance areas",
              "Your firm's primary growth opportunity",
              "Practical recommendations for improving conversion",
            ].map((item) => (
              <li key={item} className="flex gap-2">
                <span className="text-signal">—</span> {item}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-col items-start gap-3">
            <Link
              href="/assessment"
              className="rounded-md bg-signal px-7 py-3.5 font-medium text-ink transition hover:bg-signal-dark hover:text-paper"
            >
              Get My Client Acquisition Health Score
            </Link>
            <span className="font-mono text-xs text-slate-light">
              Complimentary. Takes approximately five to seven minutes.
            </span>
          </div>
        </div>

        {/* diagnostic readout strip — signature element */}
        <div className="readout-tick border-t border-ink-soft/40 bg-ink-light py-4">
          <div className="mx-auto flex max-w-5xl flex-wrap justify-between gap-y-2 px-6 font-mono text-[11px] uppercase tracking-widest text-slate-light">
            {["Marketing", "Response", "Intake", "Follow-Up", "Operations"].map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="bg-ink-light border-b border-ink-soft/30 py-20 text-paper">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="font-display text-3xl sm:text-4xl text-paper">
            More leads do not automatically mean more signed cases.
          </h2>
          <p className="mt-4 max-w-2xl text-slate-light">
            Your firm may already be investing in marketing, generating
            inquiries, and working hard to grow. But opportunities can still be
            lost when:
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              "Calls go unanswered or responses are delayed",
              "Intake varies depending on who answers",
              "Prospects do not receive consistent follow-up",
              "Marketing and intake systems are disconnected",
              "Leadership lacks visibility into where leads are being lost",
            ].map((item) => (
              <li key={item} className="rounded-lg border border-ink-soft/50 bg-ink p-4 text-sm text-slate-light">
                <span className="text-signal mr-2">•</span> {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-2xl text-slate-light">
            The result is often higher acquisition costs, missed cases, and
            continued pressure to spend more on marketing. The Client
            Acquisition Health Score™ helps identify where the real gaps may
            exist.
          </p>
        </div>
      </section>

      {/* Five pillars */}
      <section className="bg-ink border-b border-ink-soft/30 py-20 text-paper">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="font-display text-3xl sm:text-4xl text-paper">
            Evaluate the five pillars of client acquisition
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {pillars.map((p) => (
              <div key={p.key} className="rounded-lg border border-ink-soft/60 bg-ink-light p-6">
                <span className="font-mono text-xs text-signal">{p.key}</span>
                <h3 className="mt-2 font-display text-xl text-paper">{p.title}</h3>
                <p className="mt-2 text-sm text-slate-light">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-ink-light border-b border-ink-soft/30 py-20 text-paper">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="font-display text-3xl sm:text-4xl text-paper">A simple three-step process</h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {[
              {
                title: "Complete the assessment",
                body: "Answer a focused series of questions about your marketing, response process, intake, follow-up, and operations.",
              },
              {
                title: "Receive your initial score",
                body: "View your overall score, category results, and primary client acquisition opportunity.",
              },
              {
                title: "Attend your Revenue Operations Review",
                body: "Meet with us for a 45-minute discussion of your firm's current process, goals, and results — then receive your personalized 15-page executive report.",
              },
            ].map((step, i) => (
              <div key={step.title} className="rounded-lg border border-ink-soft/50 bg-ink p-6">
                <span className="font-mono text-sm text-signal">0{i + 1}</span>
                <h3 className="mt-2 font-display text-xl text-paper">{step.title}</h3>
                <p className="mt-2 text-sm text-slate-light">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation positioning */}
      <section className="bg-ink border-b border-ink-soft/30 py-20 text-paper">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="font-display text-3xl sm:text-4xl text-paper">This is not a traditional sales call</h2>
          <p className="mt-4 max-w-2xl text-slate-light">
            Your Revenue Operations Review is designed to help you evaluate
            the full path from first inquiry to signed case. We&rsquo;ll discuss:
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              "Where your current process appears strongest",
              "Where qualified prospects may be falling out of the funnel",
              "Whether marketing, intake, and follow-up are working together",
              "Which improvements may have the greatest near-term impact",
              "Practical next steps your firm can take",
            ].map((item) => (
              <li key={item} className="text-sm text-slate-light"><span className="text-signal mr-2">—</span> {item}</li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-slate-light">
            You&rsquo;ll leave with greater clarity about your client acquisition
            system, whether or not you choose to work with us.
          </p>
        </div>
      </section>

      {/* Methodology */}
      <section className="bg-ink-light border-b border-ink-soft/30 py-20 text-center text-paper">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="font-display text-3xl sm:text-4xl text-paper">A complete view of client acquisition</h2>
          <p className="mt-4 text-slate-light">
            Rather than examining each function in isolation, the assessment
            evaluates how well the entire system works together.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 font-mono text-xs uppercase tracking-widest text-slate-light">
            {["Marketing", "Response", "Intake", "Follow-Up", "Operations", "Signed Cases"].map(
              (s, i, arr) => (
                <span key={s} className="flex items-center gap-2">
                  {s}
                  {i < arr.length - 1 && <span className="text-signal">→</span>}
                </span>
              )
            )}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-ink border-b border-ink-soft/30 py-20 text-paper">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="font-display text-3xl sm:text-4xl text-paper">Frequently asked questions</h2>
          <div className="mt-8 divide-y divide-ink-soft/40">
            {faqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="cursor-pointer list-none font-display text-lg text-paper hover:text-signal transition">
                  {f.q}
                </summary>
                <p className="mt-2 text-sm text-slate-light">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-ink-light py-24 text-center text-paper">
        <div className="mx-auto max-w-2xl px-6">
          <h2 className="font-display text-3xl sm:text-4xl text-paper">
            Build a smarter path from lead to signed client
          </h2>
          <p className="mt-4 text-slate-light">
            Find out where your firm is performing well, where opportunities
            may be lost, and which improvements deserve your attention first.
          </p>
          <Link
            href="/assessment"
            className="mt-8 inline-block rounded-md bg-signal px-7 py-3.5 font-medium text-ink transition hover:bg-signal-dark hover:text-paper"
          >
            Get My Client Acquisition Health Score
          </Link>
        </div>
      </section>
    </main>
  );
}
