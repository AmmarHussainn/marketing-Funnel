"use client";

import { useEffect, useState } from "react";

// Replace with your firm's real Calendly event URL.
const CALENDLY_BASE_URL = "https://calendly.com/hopewagner/revenue-operations-revenue";

export function CalendlyCTA({
  headline,
  body,
  buttonLabel,
  assessmentId,
  firmName,
  overallScore,
  primaryCategory,
}: {
  headline: string;
  body: string;
  buttonLabel: string;
  assessmentId: string;
  firmName: string;
  overallScore: number;
  primaryCategory: string;
}) {
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [iframeSrc, setIframeSrc] = useState<string | null>(null);

  useEffect(() => {
    // embed_domain is required by Calendly for inline embeds — build it
    // client-side since window isn't available during server render.
    const domain = window.location.hostname;
    const url =
      `${CALENDLY_BASE_URL}?embed_domain=${domain}&embed_type=Inline` +
      `&utm_source=results_page&assessment_id=${encodeURIComponent(assessmentId)}` +
      `&firm=${encodeURIComponent(firmName)}&score=${overallScore}` +
      `&primary_opportunity=${encodeURIComponent(primaryCategory)}`;
    setIframeSrc(url);

    // Safety net: if the iframe never fires onLoad (blocked, offline, bad
    // URL), fall back to a direct link instead of spinning forever.
    const timeout = setTimeout(() => {
      setStatus((s) => (s === "loading" ? "error" : s));
    }, 8000);
    return () => clearTimeout(timeout);
  }, [assessmentId, firmName, overallScore, primaryCategory]);

  const directUrl = iframeSrc || CALENDLY_BASE_URL;

  return (
    <section className="border-t border-ink-soft/40 bg-ink-light py-20">
      <div className="mx-auto max-w-2xl px-6 text-center">
        <h2 className="font-display text-2xl sm:text-3xl text-paper">{headline}</h2>
        <p className="mt-4 text-slate-light">{body}</p>
        <p className="mt-2 font-mono text-xs uppercase tracking-widest text-signal">
          {buttonLabel}
        </p>

        <div className="relative mt-8 min-h-[700px]">
          {status === "loading" && (
            <div className="absolute inset-0 flex items-center justify-center rounded-lg border border-ink-soft/50 bg-ink">
              <p className="font-mono text-xs uppercase tracking-widest text-slate-light">
                Loading scheduler…
              </p>
            </div>
          )}

          {status === "error" && (
            <div className="flex min-h-[700px] flex-col items-center justify-center gap-3 rounded-lg border border-vital-risk/40 bg-vital-risk/10 p-6">
              <p className="text-sm text-vital-risk">
                We couldn&rsquo;t load the scheduler. You can also book directly:
              </p>
              <a
                href={directUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-md bg-signal px-5 py-2.5 text-sm font-medium text-ink hover:bg-signal-dark hover:text-paper"
              >
                Open Scheduling Page
              </a>
            </div>
          )}

          {iframeSrc && status !== "error" && (
            <iframe
              src={iframeSrc}
              title="Schedule a Revenue Operations Review"
              width="100%"
              height="700"
              frameBorder="0"
              className="rounded-lg"
              onLoad={() => setStatus("ready")}
            />
          )}
        </div>
      </div>
    </section>
  );
}