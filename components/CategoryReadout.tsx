import { RATING_LABELS, RatingKey } from "@/lib/scoring";

function vitalColor(score: number) {
  if (score >= 70) return "bg-vital-good";
  if (score >= 40) return "bg-vital-ok";
  return "bg-vital-risk";
}

export function CategoryReadout({
  label,
  score,
  rating,
  interpretation,
  badge,
}: {
  label: string;
  score: number;
  rating: RatingKey;
  interpretation: string;
  badge?: "Primary Opportunity" | "Secondary Opportunity";
}) {
  return (
    <div className="rounded-lg border border-ink-soft/60 bg-ink-light p-5">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <div className="flex items-center gap-2">
          <h3 className="font-display text-lg text-paper">{label}</h3>
          {badge && (
            <span
              className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wide ${
                badge === "Primary Opportunity"
                  ? "bg-vital-risk/20 text-vital-risk"
                  : "bg-signal/15 text-signal"
              }`}
            >
              {badge}
            </span>
          )}
        </div>
        <span className="font-mono text-sm text-slate-light">
          {RATING_LABELS[rating]}
        </span>
      </div>

      <div className="readout-tick relative h-3 w-full overflow-hidden rounded-full bg-ink">
        <div
          className={`h-full rounded-full ${vitalColor(score)} transition-[width] duration-700`}
          style={{ width: `${score}%` }}
        />
      </div>
      <div className="mt-2 flex items-center justify-between">
        <p className="text-sm text-slate-light">{interpretation}</p>
        <span className="ml-3 shrink-0 font-mono text-sm text-paper tabular-nums">
          {score}
        </span>
      </div>
    </div>
  );
}
