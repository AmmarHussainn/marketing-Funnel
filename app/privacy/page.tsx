import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | ARO Effect Marketing",
  description:
    "Privacy Policy for Strategic Digital Marketing, LLC (operating ARO Effect), including mobile information and SMS privacy practices.",
};

export default function PrivacyPage() {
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
          Privacy Policy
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
              1. Information We Collect
            </h2>
            <p>
              When you complete our Client Acquisition Health Score™ assessment or
              contact Strategic Digital Marketing, LLC (operating ARO Effect), we
              collect the information you voluntarily provide, such as your firm
              name, full name, work email address, phone number, practice area,
              and assessment responses.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl text-paper">
              2. How We Use Your Information
            </h2>
            <p>
              We use the information we collect to generate your assessment
              results, schedule and conduct your Revenue Operations Review,
              deliver requested reports, and communicate with you regarding your
              inquiry or account.
            </p>
          </section>

          <section className="rounded-lg border border-ink-soft/40 bg-ink-light p-6 space-y-3">
            <h2 className="font-display text-xl text-paper">
              Mobile Information &amp; SMS Privacy
            </h2>
            <p className="text-paper/90">
              Mobile opt-in information, including phone numbers and SMS consent,
              will not be shared with third parties for marketing purposes. We
              use it only to send the messages you asked for.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl text-paper">
              3. Data Security &amp; Retention
            </h2>
            <p>
              We implement reasonable administrative, technical, and physical
              safeguards to protect your personal information. We retain your
              information only for as long as necessary to fulfill the purposes
              described in this Privacy Policy or as required by law.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl text-paper">
              4. Contact Us
            </h2>
            <p>
              If you have any questions about this Privacy Policy or wish to
              request access to, correction of, or deletion of your personal
              information, please contact us at{" "}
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
