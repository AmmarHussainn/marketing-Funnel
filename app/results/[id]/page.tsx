"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CATEGORY_LABELS, CATEGORY_ORDER } from "@/lib/questions";
import { CATEGORY_INTERPRETATION } from "@/lib/content";
import { RATING_LABELS, ResultPayload } from "@/lib/scoring";
import { ScoreGauge } from "@/components/ScoreGauge";
import { CategoryReadout } from "@/components/CategoryReadout";
import { ResultsAnalytics } from "@/components/ResultsAnalytics";
import { CalendlyCTA } from "@/components/CalendlyCTA";

export default function ResultsPage({ params }: { params: { id: string } }) {
  const [payload, setPayload] = useState<ResultPayload | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored =
        sessionStorage.getItem(`assessment_${params.id}`) ||
        sessionStorage.getItem("latest_assessment");

      if (stored) {
        try {
          const parsed = JSON.parse(stored) as ResultPayload;
          setPayload(parsed);
        } catch (e) {
          console.error("Failed to parse stored assessment payload", e);
        }
      }
    }
    setLoading(false);
  }, [params.id]);

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-ink px-6 text-center text-paper">
        <p className="font-mono text-sm uppercase tracking-widest text-slate-light">
          Loading assessment results…
        </p>
      </main>
    );
  }

  if (!payload) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-ink px-6 text-center text-paper">
        <div className="max-w-md">
          <h1 className="font-display text-3xl">We couldn&rsquo;t find that assessment</h1>
          <p className="mt-3 text-slate-light">
            This assessment session is no longer active in your browser. Please take the assessment to generate your personalized results.
          </p>
          <div className="mt-6">
            <Link
              href="/assessment"
              className="inline-block rounded-md bg-signal px-6 py-3 font-medium text-ink transition hover:bg-signal-dark"
            >
              Take Assessment
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const completedDate = new Date(payload.completed_at).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <main className="bg-ink text-paper">
      <ResultsAnalytics
        assessmentId={payload.assessment_id}
        overallScore={payload.scores.overall}
        outcomeType={payload.outcome_type}
      />

      {/* Header */}
      <section className="border-b border-ink-soft/40 bg-ink">
        <div className="mx-auto max-w-4xl px-6 py-10 text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-slate-light">
            {payload.firm.name} · Completed {completedDate}
          </p>
          <h1 className="mt-3 font-display text-3xl sm:text-4xl text-paper">
            Your Client Acquisition Health Score™
          </h1>
          <div className="mt-8 flex justify-center">
            <ScoreGauge score={payload.scores.overall} rating={RATING_LABELS[payload.ratings.overall]} />
          </div>
        </div>
      </section>

      {/* Executive summary */}
      <section className="bg-ink-light border-b border-ink-soft/40 py-16 text-center text-paper">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="font-display text-2xl sm:text-3xl text-paper">
            {payload.executive_summary.headline}
          </h2>
          <p className="mt-4 text-slate-light">{payload.executive_summary.body}</p>
        </div>
      </section>

      {/* Five-pillar scorecard */}
      <section className="bg-ink border-b border-ink-soft/40 py-16 text-paper">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="mb-6 font-display text-2xl text-paper">Your five-pillar scorecard</h2>
          <div className="space-y-4">
            {CATEGORY_ORDER.map((cat) => {
              const badge =
                cat === payload.priority.primary_category
                  ? "Primary Opportunity"
                  : cat === payload.priority.secondary_category
                  ? "Secondary Opportunity"
                  : undefined;
              return (
                <CategoryReadout
                  key={cat}
                  label={CATEGORY_LABELS[cat]}
                  score={payload.scores[cat]}
                  rating={payload.ratings[cat]}
                  interpretation={CATEGORY_INTERPRETATION[cat][payload.ratings[cat]]}
                  badge={badge as any}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* Strengths */}
      <section className="bg-ink-light border-b border-ink-soft/40 py-16 text-paper">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="font-display text-2xl text-paper">
            {payload.fallback_strength_used ? "Foundation to build upon" : "What&rsquo;s working well"}
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {payload.strengths.map((s) => (
              <div key={s.category} className="rounded-lg border border-ink-soft/60 bg-ink p-5">
                <p className="font-mono text-2xl text-signal">{s.score}</p>
                <p className="mt-1 text-sm text-slate-light">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Primary opportunity */}
      <section className="bg-ink border-b border-ink-soft/40 py-16 text-paper">
        <div className="mx-auto max-w-3xl px-6">
          <p className="font-mono text-xs uppercase tracking-widest text-signal">
            Primary Opportunity
          </p>
          <h2 className="mt-2 font-display text-2xl text-paper">
            {CATEGORY_LABELS[payload.priority.primary_category]} —{" "}
            {payload.scores[payload.priority.primary_category]}/100
          </h2>
          <p className="mt-3 text-slate-light">
            {CATEGORY_INTERPRETATION[payload.priority.primary_category][
              payload.ratings[payload.priority.primary_category]
            ]}{" "}
            This is the area most likely to be limiting signed cases today, and
            the fastest place to create measurable improvement.
          </p>
        </div>
      </section>

      {/* Top 3 recommendations */}
      <section className="bg-ink-light border-b border-ink-soft/40 py-16 text-paper">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="font-display text-2xl text-paper">Your top three recommendations</h2>
          <div className="mt-6 space-y-4">
            {(
              payload.recommendations || [
                payload.recommendation_1,
                payload.recommendation_2,
                payload.recommendation_3,
              ]
            )
              .filter(Boolean)
              .map((rec, i) => (
                <div key={i} className="rounded-lg border border-ink-soft/60 bg-ink p-5">
                  <span className="font-mono text-xs text-signal">0{i + 1}</span>
                  <p className="mt-2 text-paper">{rec}</p>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* Business impact */}
      <section className="bg-ink border-b border-ink-soft/40 py-16 text-paper">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="font-display text-2xl text-paper">What this could mean for your firm</h2>
          <p className="mt-3 text-slate-light">
            Firms that close gaps in{" "}
            {CATEGORY_LABELS[payload.priority.primary_category].toLowerCase()} typically see
            directional improvement in signed-case conversion — the exact
            impact depends on your current lead volume and case value.{" "}
            <span className="text-xs text-slate-light">(Estimate — not a guarantee.)</span>
          </p>
        </div>
      </section>

      {/* CTA */}
      <CalendlyCTA
        headline={payload.cta.headline}
        body={payload.cta.body}
        buttonLabel={payload.cta.button}
        assessmentId={payload.assessment_id}
        firmName={payload.firm.name}
        overallScore={payload.scores.overall}
        primaryCategory={payload.priority.primary_category}
      />
    </main>
  );
}
