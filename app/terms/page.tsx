import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms & Conditions | ARO Effect Marketing",
  description:
    "Terms & Conditions for Strategic Digital Marketing, LLC (operating ARO Effect), including SMS / Text Messaging Terms.",
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-ink text-paper">
      <div className="border-b border-ink-soft/30 bg-ink-light">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-5">
          <Link
            href="/"
            className="font-mono text-xs uppercase tracking-[0.2em] text-signal transition hover:underline underline-offset-4"
          >
            &larr; Back to Home
          </Link>
          <span className="font-mono text-xs uppercase tracking-widest text-slate-light">
            ARO Effect Marketing
          </span>
        </div>
      </div>

      <article className="mx-auto max-w-4xl px-6 py-16 sm:py-20">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-signal">
          Legal
        </p>
        <h1 className="font-display text-3xl font-normal text-paper sm:text-4xl">
          Terms &amp; Conditions
        </h1>
        <p className="mt-3 text-sm text-slate-light">
          Strategic Digital Marketing, LLC (operating ARO Effect) &middot;{" "}
          <a
            href="mailto:hope@aroeffect.com"
            className="text-signal hover:underline underline-offset-4"
          >
            hope@aroeffect.com
          </a>
        </p>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-slate-light">
          <section className="space-y-3">
            <h2 className="font-display text-xl text-paper">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing or using this website and the Client Acquisition
              Health Score™ assessment operated by Strategic Digital Marketing,
              LLC (operating ARO Effect), you agree to be bound by these Terms
              &amp; Conditions and our{" "}
              <Link
                href="/privacy"
                className="text-signal hover:underline underline-offset-4"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl text-paper">
              2. Informational Purpose
            </h2>
            <p>
              The Client Acquisition Health Score™ assessment and any related
              reports or consultations are provided for informational and
              business-evaluation purposes only and do not constitute legal,
              financial, or guaranteed performance advice.
            </p>
          </section>

          <section className="rounded-lg border border-ink-soft/40 bg-ink-light p-6 space-y-3">
            <h2 className="font-display text-xl text-paper">
              SMS / Text Messaging Terms
            </h2>
            <p className="text-paper/90">
              You agree to receive information messages (appointment reminders,
              account notifications, etc.) from Strategic Digital Marketing,
              LLC. Message frequency varies. Message and data rates may apply.
              For help, reply HELP or email us at hope@aroeffect.com. You can
              opt out at any time by replying STOP.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl text-paper">
              3. Intellectual Property
            </h2>
            <p>
              All content, trademarks, scoring methodologies, and materials on
              this site are the property of Strategic Digital Marketing, LLC
              (operating ARO Effect) and may not be reproduced or distributed
              without prior written permission.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl text-paper">
              4. Contact Us
            </h2>
            <p>
              If you have any questions regarding these Terms &amp; Conditions,
              please contact us at{" "}
              <a
                href="mailto:hope@aroeffect.com"
                className="text-signal hover:underline underline-offset-4"
              >
                hope@aroeffect.com
              </a>
              .
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
