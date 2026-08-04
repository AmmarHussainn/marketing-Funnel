"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { CATEGORY_LABELS, CATEGORY_ORDER, QUESTIONS } from "@/lib/questions";
import {  isValidUSPhone } from "@/lib/phone";

interface IntakeForm {
  firmName: string;
  contactName: string;
  email: string;
  phone: string;
  practiceArea: string;
  attorneyCount: string;
  monthlyLeadVolume: string;
}

const EMPTY_INTAKE: IntakeForm = {
  firmName: "",
  contactName: "",
  email: "",
  phone: "",
  practiceArea: "",
  attorneyCount: "",
  monthlyLeadVolume: "",
};

export default function AssessmentPage() {
  const router = useRouter();
  const [step, setStep] = useState(0); // 0 = intake form, 1..5 = category steps, 6 = review/submit
  const [intake, setIntake] = useState<IntakeForm>(EMPTY_INTAKE);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const categorySteps = CATEGORY_ORDER;
  const totalSteps = categorySteps.length + 2; // intake + 5 categories + review
  const currentCategory = step >= 1 && step <= categorySteps.length ? categorySteps[step - 1] : null;
  const questionsForStep = useMemo(
    () => (currentCategory ? QUESTIONS.filter((q) => q.category === currentCategory) : []),
    [currentCategory]
  );

  const answeredCount = Object.keys(answers).length;
  const progressPct = Math.round((step / (totalSteps - 1)) * 100);

  // Every section should open at the top of the page, not wherever the
  // user's scroll position happened to land after "Continue".
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [step]);

  function canAdvanceFromIntake() {
    const hasRequired = intake.firmName && intake.contactName && intake.email;
    const phoneOk = intake.phone === "" || isValidUSPhone(intake.phone);
    return !!hasRequired && phoneOk;
  }

  function canAdvanceFromCategory() {
    return questionsForStep.every((q) => answers[q.id] !== undefined);
  }

  async function submit() {
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/assessments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...intake,
          answers: Object.entries(answers).map(([questionId, optionIndex]) => ({
            questionId,
            optionIndex,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Something went wrong. Please try again.");
        setSubmitting(false);
        return;
      }
      router.push(`/results/${data.assessment_id}`);
    } catch {
      setError("We couldn't reach the server. Please check your connection and try again.");
      setSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-ink text-paper">
      <div className="border-b border-ink-soft">
        <div className="mx-auto max-w-2xl px-6 py-5">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-ink-soft">
            <div
              className="h-full rounded-full bg-signal transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <p className="mt-2 font-mono text-xs uppercase tracking-widest text-slate-light">
            Step {step + 1} of {totalSteps}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-2xl px-6 py-12">
        {step === 0 && (
          <IntakeStep
            intake={intake}
            onChange={setIntake}
            onNext={() => setStep(1)}
            canAdvance={!!canAdvanceFromIntake()}
          />
        )}

        {currentCategory && (
          <CategoryStep
            categoryLabel={CATEGORY_LABELS[currentCategory]}
            questions={questionsForStep}
            answers={answers}
            onAnswer={(qid, idx) => setAnswers((a) => ({ ...a, [qid]: idx }))}
            onBack={() => setStep((s) => s - 1)}
            onNext={() => setStep((s) => s + 1)}
            canAdvance={canAdvanceFromCategory()}
          />
        )}

        {step === totalSteps - 1 && (
          <ReviewStep
            answeredCount={answeredCount}
            totalQuestions={QUESTIONS.length}
            onBack={() => setStep((s) => s - 1)}
            onSubmit={submit}
            submitting={submitting}
            error={error}
          />
        )}
      </div>
    </main>
  );
}

function IntakeStep({
  intake,
  onChange,
  onNext,
  canAdvance,
}: {
  intake: IntakeForm;
  onChange: (v: IntakeForm) => void;
  onNext: () => void;
  canAdvance: boolean;
}) {
  const field = (
    key: keyof IntakeForm,
    label: string,
    type: string = "text",
    required = true
  ) => (
    <label className="block">
      <span className="mb-1.5 block text-sm text-slate-light">
        {label} {required && <span className="text-signal">*</span>}
      </span>
      <input
        type={type}
        value={intake[key]}
        onChange={(e) => onChange({ ...intake, [key]: e.target.value })}
        className="w-full rounded-md border border-ink-soft bg-ink-light px-4 py-2.5 text-paper outline-none focus:border-signal"
      />
    </label>
  );

  const phoneTouched = intake.phone.length > 0;
  const phoneValid = !phoneTouched || isValidUSPhone(intake.phone);

  return (
    <div>
      <h1 className="font-display text-3xl">Start your assessment</h1>
      <p className="mt-2 text-slate-light">
        Complete the information below to receive your personalized results.
      </p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {field("firmName", "Firm Name")}
        {field("contactName", "Full Name")}
        {field("email", "Work Email", "email")}

        <label className="block">
          <span className="mb-1.5 block text-sm text-slate-light">Phone Number</span>
          <input
            type="tel"
            inputMode="numeric"
            placeholder="+1 (555) 123-4567"
            value={intake.phone}
            onChange={(e) =>
                    onChange({ ...intake, phone: e.target.value.replace(/[^\d+()\-.\s]/g, "") })
            }
            className={`w-full rounded-md border bg-ink-light px-4 py-2.5 text-paper outline-none focus:border-signal ${
              phoneValid ? "border-ink-soft" : "border-vital-risk"
            }`}
          />
          {!phoneValid && (
            <span className="mt-1 block text-xs text-vital-risk">
              Enter a valid 10-digit US phone number.
            </span>
          )}
        </label>

        {field("practiceArea", "Primary Practice Area", "text", false)}

        <label className="block">
          <span className="mb-1.5 block text-sm text-slate-light">Number of Attorneys</span>
          <input
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            value={intake.attorneyCount}
            onChange={(e) =>
              onChange({ ...intake, attorneyCount: e.target.value.replace(/\D/g, "") })
            }
            className="w-full rounded-md border border-ink-soft bg-ink-light px-4 py-2.5 text-paper outline-none focus:border-signal"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-sm text-slate-light">
            Approx. Monthly Lead Volume
          </span>
          <input
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            value={intake.monthlyLeadVolume}
            onChange={(e) =>
              onChange({ ...intake, monthlyLeadVolume: e.target.value.replace(/\D/g, "") })
            }
            className="w-full rounded-md border border-ink-soft bg-ink-light px-4 py-2.5 text-paper outline-none focus:border-signal"
          />
        </label>
      </div>
      <p className="mt-6 text-xs text-slate-light">
        By submitting this form, you agree that ARO Effect Marketing may
        contact you regarding your assessment and related services. Your
        information will not be sold or shared with unrelated third parties.
      </p>
      <button
        disabled={!canAdvance}
        onClick={onNext}
        className="mt-8 w-full rounded-md bg-signal px-6 py-3 font-medium text-ink transition hover:bg-signal-dark disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
      >
        Begin My Assessment
      </button>
    </div>
  );
}

function CategoryStep({
  categoryLabel,
  questions,
  answers,
  onAnswer,
  onBack,
  onNext,
  canAdvance,
}: {
  categoryLabel: string;
  questions: typeof QUESTIONS;
  answers: Record<string, number>;
  onAnswer: (qid: string, idx: number) => void;
  onBack: () => void;
  onNext: () => void;
  canAdvance: boolean;
}) {
  return (
    <div>
      <h1 className="font-display text-3xl">{categoryLabel}</h1>
      <div className="mt-8 space-y-8">
        {questions.map((q) => (
          <fieldset key={q.id}>
            <legend className="mb-3 text-paper">{q.text}</legend>
            <div className="space-y-2">
              {q.options.map((opt, idx) => (
                <label
                  key={opt.label}
                  className={`flex cursor-pointer items-start gap-3 rounded-md border px-4 py-3 text-sm transition ${
                    answers[q.id] === idx
                      ? "border-signal bg-signal/10"
                      : "border-ink-soft bg-ink-light hover:border-slate-light"
                  }`}
                >
                  <input
                    type="radio"
                    name={q.id}
                    className="mt-0.5 accent-signal"
                    checked={answers[q.id] === idx}
                    onChange={() => onAnswer(q.id, idx)}
                  />
                  <span className="text-slate-light">{opt.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}
      </div>
      <div className="mt-10 flex items-center justify-between">
        <button onClick={onBack} className="text-sm text-slate-light hover:text-paper">
          ← Back
        </button>
        <button
          disabled={!canAdvance}
          onClick={onNext}
          className="rounded-md bg-signal px-6 py-3 font-medium text-ink transition hover:bg-signal-dark disabled:cursor-not-allowed disabled:opacity-40"
        >
          Continue
        </button>
      </div>
    </div>
  );
}

function ReviewStep({
  answeredCount,
  totalQuestions,
  onBack,
  onSubmit,
  submitting,
  error,
}: {
  answeredCount: number;
  totalQuestions: number;
  onBack: () => void;
  onSubmit: () => void;
  submitting: boolean;
  error: string | null;
}) {
  const complete = answeredCount === totalQuestions;
  return (
    <div>
      <h1 className="font-display text-3xl">Ready to see your score?</h1>
      <p className="mt-3 text-slate-light">
        You&rsquo;ve answered {answeredCount} of {totalQuestions} questions.
        {complete
          ? " Submit below to calculate your Client Acquisition Health Score™."
          : " Go back and complete every question — each one is required to generate an accurate score."}
      </p>
      {error && (
        <p className="mt-4 rounded-md border border-vital-risk/40 bg-vital-risk/10 px-4 py-3 text-sm text-vital-risk">
          {error}
        </p>
      )}
      <div className="mt-8 flex items-center justify-between">
        <button onClick={onBack} className="text-sm text-slate-light hover:text-paper">
          ← Back
        </button>
        <button
          disabled={!complete || submitting}
          onClick={onSubmit}
          className="rounded-md bg-signal px-7 py-3 font-medium text-ink transition hover:bg-signal-dark disabled:cursor-not-allowed disabled:opacity-40"
        >
          {submitting ? "Calculating your score…" : "Get My Client Acquisition Health Score"}
        </button>
      </div>
    </div>
  );
}
