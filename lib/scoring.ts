import {
  CATEGORY_LABELS,
  CATEGORY_ORDER,
  CATEGORY_WEIGHTS,
  CategoryKey,
  QUESTIONS,
  TIE_BREAKER_PRIORITY,
} from "./questions";
import { OUTCOME_CONTENT, OutcomeType } from "./content";

export const SCORING_MODEL_VERSION = "1.0";

export interface SelectedAnswer {
  questionId: string;
  optionIndex: number;
}

export type RatingKey =
  | "high_performing"
  | "growth_ready"
  | "needs_attention"
  | "high_priority_lead";

export const RATING_LABELS: Record<RatingKey, string> = {
  high_performing: "High Performing",
  growth_ready: "Growth Ready",
  needs_attention: "Needs Attention",
  high_priority_lead: "High Priority Lead",
};

/** Rating band lookup */
export function getRating(score: number): RatingKey {
  if (score >= 85) return "high_performing";
  if (score >= 60) return "growth_ready";
  if (score >= 40) return "needs_attention";
  return "high_priority_lead";
}

export interface ScoredCategory {
  category: CategoryKey;
  score: number; // rounded whole number for display
  rawScore: number; // full precision, 4+ decimal places retained
  rating: RatingKey;
}

export interface AssessmentInput {
  firmName: string;
  contactName: string;
  email: string;
  phone?: string;
  practiceArea?: string;
  attorneyCount?: string;
  monthlyLeadVolume?: string;
  answers: SelectedAnswer[];
}

export interface ResultPayload {
  assessment_id: string;
  scoring_model_version: string;
  completed_at: string;
  firm: {
    name: string;
    contact_name: string;
    email?: string;
    phone?: string;
    practice_area?: string;
    attorney_count?: string;
    monthly_lead_volume?: string;
  };
  scores: Record<CategoryKey, number> & { overall: number };
  raw_scores: Record<CategoryKey, number> & { overall: number };
  ratings: Record<CategoryKey, RatingKey> & { overall: RatingKey };
  priority: { primary_category: CategoryKey; secondary_category: CategoryKey };
  outcome_type: OutcomeType;
  strengths: { category: CategoryKey; label: string; score: number }[];
  fallback_strength_used: boolean;
  executive_summary: { headline: string; body: string };
  recommendation_1: string;
  recommendation_2: string;
  recommendation_3: string;
  recommendations?: string[];
  cta: { headline: string; body: string; button: string };
  question_scores: Record<string, number>;
  question_contributions: Record<string, number>;
  results_viewed_at?: string;
}

/** Validate that every scored question has a selected answer. Returns missing question IDs. */
export function validateAnswers(answers: SelectedAnswer[]): string[] {
  const answeredIds = new Set(answers.map((a) => a.questionId));
  return QUESTIONS.filter((q) => !answeredIds.has(q.id)).map((q) => q.id);
}

/**
 * Core scoring function. Implements:
 *  - Question contribution = (answer score / 100) * question weight
 *  - Category score = sum of question contributions in that category
 *  - Overall score = sum of (category score * category weight)
 *  - At least 4 decimal places retained until final rounding for display.
 */
export function scoreAssessment(
  input: AssessmentInput,
  assessmentId: string
): ResultPayload {
  const missing = validateAnswers(input.answers);
  if (missing.length > 0) {
    throw new Error(
      `Assessment incomplete. Missing required questions: ${missing.join(", ")}`
    );
  }

  const answerByQuestionId = new Map(input.answers.map((a) => [a.questionId, a]));

  const questionScores: Record<string, number> = {};
  const questionContributions: Record<string, number> = {};
  const categoryRawTotals: Record<CategoryKey, number> = {
    marketing_visibility: 0,
    response_accessibility: 0,
    intake_consistency: 0,
    follow_up_process: 0,
    operational_readiness: 0,
  };

  for (const q of QUESTIONS) {
    const selected = answerByQuestionId.get(q.id)!;
    const option = q.options[selected.optionIndex];
    if (!option) {
      throw new Error(`Invalid answer option index for question ${q.id}`);
    }
    const answerScore = option.score;
    questionScores[q.id] = answerScore;

    // Retain 4+ decimal places.
    const contribution = round4((answerScore / 100) * (q.questionWeight * 100));
    questionContributions[q.id] = contribution;
    categoryRawTotals[q.category] += contribution;
  }

  const rawScores: Record<CategoryKey, number> = {
    marketing_visibility: round4(categoryRawTotals.marketing_visibility),
    response_accessibility: round4(categoryRawTotals.response_accessibility),
    intake_consistency: round4(categoryRawTotals.intake_consistency),
    follow_up_process: round4(categoryRawTotals.follow_up_process),
    operational_readiness: round4(categoryRawTotals.operational_readiness),
  };

  const overallRaw = round4(
    CATEGORY_ORDER.reduce(
      (sum, cat) => sum + rawScores[cat] * CATEGORY_WEIGHTS[cat],
      0
    )
  );

  const scores: Record<CategoryKey, number> = {
    marketing_visibility: Math.round(rawScores.marketing_visibility),
    response_accessibility: Math.round(rawScores.response_accessibility),
    intake_consistency: Math.round(rawScores.intake_consistency),
    follow_up_process: Math.round(rawScores.follow_up_process),
    operational_readiness: Math.round(rawScores.operational_readiness),
  };
  const overall = Math.round(overallRaw);

  const ratings: Record<CategoryKey, RatingKey> = {
    marketing_visibility: getRating(scores.marketing_visibility),
    response_accessibility: getRating(scores.response_accessibility),
    intake_consistency: getRating(scores.intake_consistency),
    follow_up_process: getRating(scores.follow_up_process),
    operational_readiness: getRating(scores.operational_readiness),
  };
  const overallRating = getRating(overall);

  // Primary / secondary opportunity: lowest scores first, deterministic tie-break.
  const sortedCategories = [...CATEGORY_ORDER].sort((a, b) => {
    if (scores[a] !== scores[b]) return scores[a] - scores[b];
    return TIE_BREAKER_PRIORITY[a] - TIE_BREAKER_PRIORITY[b];
  });
  const primaryCategory = sortedCategories[0];
  const secondaryCategory = sortedCategories[1];

  const minCategory = scores[primaryCategory];
  const maxCategory = Math.max(...CATEGORY_ORDER.map((c) => scores[c]));

  // Outcome override rules, per section 6.
  let outcomeType: OutcomeType;
  if (overall >= 85 && minCategory >= 75) {
    outcomeType = "high_performing";
  } else if (maxCategory - minCategory <= 10 && overall < 85) {
    outcomeType = "balanced_foundation";
  } else {
    outcomeType = primaryCategory;
  }

  // Strengths: up to 3 highest-scoring categories, only if score >= 65.
  const strengthCandidates = [...CATEGORY_ORDER]
    .sort((a, b) => scores[b] - scores[a])
    .filter((c) => scores[c] >= 65)
    .slice(0, 3);

  const fallbackStrengthUsed = strengthCandidates.length === 0;
  const strengths = (
    fallbackStrengthUsed
      ? [...CATEGORY_ORDER].sort((a, b) => scores[b] - scores[a]).slice(0, 1)
      : strengthCandidates
  ).map((c) => ({
    category: c,
    label: fallbackStrengthUsed ? "Foundation to Build Upon" : CATEGORY_LABELS[c],
    score: scores[c],
  }));

  const content = OUTCOME_CONTENT[outcomeType];

  return {
    assessment_id: assessmentId,
    scoring_model_version: SCORING_MODEL_VERSION,
    completed_at: new Date().toISOString(),
    firm: {
      name: input.firmName,
      contact_name: input.contactName,
      email: input.email,
      phone: input.phone || "",
      practice_area: input.practiceArea || "",
      attorney_count: input.attorneyCount || "",
      monthly_lead_volume: input.monthlyLeadVolume || "",
    },
    scores: { ...scores, overall },
    raw_scores: { ...rawScores, overall: overallRaw },
    ratings: { ...ratings, overall: overallRating },
    priority: { primary_category: primaryCategory, secondary_category: secondaryCategory },
    outcome_type: outcomeType,
    strengths,
    fallback_strength_used: fallbackStrengthUsed,
    executive_summary: { headline: content.executiveHeadline, body: content.executiveBody },
    recommendation_1: content.recommendations[0] || "",
    recommendation_2: content.recommendations[1] || "",
    recommendation_3: content.recommendations[2] || "",
    cta: { headline: content.ctaHeadline, body: content.ctaBody, button: content.ctaButton },
    question_scores: questionScores,
    question_contributions: questionContributions,
  };
}

function round4(n: number): number {
  return Math.round(n * 10000) / 10000;
}
