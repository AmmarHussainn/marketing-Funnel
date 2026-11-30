"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CATEGORY_LABELS, CATEGORY_ORDER, QUESTIONS } from "@/lib/questions";
import { scoreAssessment } from "@/lib/scoring";

interface IntakeForm {
  firmName: string;
  contactName: string;
  email: string;
  phone: string;
  practiceArea: string;
  attorneyCount: string;
  monthlyLeadVolume: string;
  smsConsent: boolean;
}

const EMPTY_INTAKE: IntakeForm = {
  firmName: "",
  contactName: "",
  email: "",
  phone: "",
  practiceArea: "",
  attorneyCount: "",
  monthlyLeadVolume: "",
  smsConsent: false,
};

export default function AssessmentPage() {
  const router = useRouter();
  const [step, setStep] = useState(0); // 0 = intake form, 1..5 = category steps, 6 = review/submit
  const [intake, setIntake] = useState<IntakeForm>(EMPTY_INTAKE);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isIntakeSubmitting, setIsIntakeSubmitting] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const assessmentIdRef = useRef<string>("");
  if (!assessmentIdRef.current) {
    assessmentIdRef.current = `ca_${Math.random().toString(36).substring(2, 12)}${Math.random().toString(36).substring(2, 12)}`;
  }

  // Submission flags to prevent rapid double-clicks and repeated requests
  const isIntakeSubmittingRef = useRef(false);
  const hasInitialLeadFiredRef = useRef(false);
  const isFinalSubmittingRef = useRef(false);
  const hasFinalFiredRef = useRef(false);

  const webhookUrl =
    process.env.NEXT_PUBLIC_AUTOMATION_WEBHOOK_URL ||
    "https://services.leadconnectorhq.com/hooks/IDnbJS9pGE2ph7cDFa8F/webhook-trigger/198233d0-8611-449c-a08f-59f1692109f7";

  function canAdvanceFromIntake() {
    return !!(
      intake.firmName.trim() &&
      intake.contactName.trim() &&
      intake.email.trim() &&
      intake.smsConsent
    );
  }

  // First Webhook Hit (Initial Lead Capture):
  // Triggered when user completes the initial step by clicking "Begin My Assessment".
  // Payload includes only the contact / introductory fields.
  async function handleBeginAssessment() {
    if (!canAdvanceFromIntake()) return;
    if (isIntakeSubmittingRef.current) return;

    if (hasInitialLeadFiredRef.current) {
      setStep(1);
      return;
    }

    isIntakeSubmittingRef.current = true;
    hasInitialLeadFiredRef.current = true;
    setIsIntakeSubmitting(true);

    const initialLeadPayload = {
      firm_name: intake.firmName.trim(),
      full_name: intake.contactName.trim(),
      work_email: intake.email.trim(),
      phone_number: intake.phone.trim(),
      primary_practice_area: intake.practiceArea.trim(),
      number_of_attorneys: intake.attorneyCount.trim(),
      approx_monthly_lead_volume: intake.monthlyLeadVolume.trim(),
      contact_name: intake.contactName.trim(),
      email: intake.email.trim(),
      phone: intake.phone.trim(),
      practice_area: intake.practiceArea.trim(),
      attorney_count: intake.attorneyCount.trim(),
      monthly_lead_volume: intake.monthlyLeadVolume.trim(),
      sms_consent: intake.smsConsent,
    };

    try {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(initialLeadPayload),
        keepalive: true,
      });
    } catch (err) {
      console.warn("[webhook] Initial lead capture post warning:", err);
    } finally {
      isIntakeSubmittingRef.current = false;
      setIsIntakeSubmitting(false);
      setStep(1);
    }
  }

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

  function canAdvanceFromCategory() {
    return questionsForStep.every((q) => answers[q.id] !== undefined);
  }

  // Second Webhook Hit (Final Assessment Completion):
  // Triggered when user finishes the entire assessment and submits the final step.
  // Payload includes complete assessment results and scores.
  async function submit() {
    if (isFinalSubmittingRef.current || hasFinalFiredRef.current) return;
    isFinalSubmittingRef.current = true;
    hasFinalFiredRef.current = true;
    setSubmitting(true);
    setError(null);

    try {
      const assessmentId = assessmentIdRef.current;

      const payload = scoreAssessment(
        {
          ...intake,
          answers: Object.entries(answers).map(([questionId, optionIndex]) => ({
            questionId,
            optionIndex,
          })),
        },
        assessmentId
      );

      const finalWebhookPayload = {
        ...payload,
        email: intake.email.trim(),
        firm_name: intake.firmName.trim(),
        contact_name: intake.contactName.trim(),
        sms_consent: intake.smsConsent,
      };

      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(finalWebhookPayload),
        keepalive: true,
      }).catch((err) => {
        console.warn("[webhook] Final assessment webhook post warning:", err);
      });

      if (typeof window !== "undefined") {
        sessionStorage.setItem(`assessment_${assessmentId}`, JSON.stringify(payload));
        sessionStorage.setItem("latest_assessment", JSON.stringify(payload));
      }

      router.push(`/results/${assessmentId}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setSubmitting(false);
      isFinalSubmittingRef.current = false;
      hasFinalFiredRef.current = false;
    }
  }

  return (
    <main className="min-h-screen bg-ink text-paper">
      <div className="border-b border-ink-soft/40 bg-ink-light">
        <div className="mx-auto max-w-2xl px-6 py-5">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-ink">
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
            onNext={handleBeginAssessment}
            canAdvance={canAdvanceFromIntake()}
            isSubmitting={isIntakeSubmitting}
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
  isSubmitting = false,
}: {
  intake: IntakeForm;
  onChange: (v: IntakeForm) => void;
  onNext: () => void;
  canAdvance: boolean;
  isSubmitting?: boolean;
}) {
  const field = (
    key: Exclude<keyof IntakeForm, "smsConsent">,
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
        className="w-full rounded-md border border-ink-soft/60 bg-ink-light px-4 py-2.5 text-paper outline-none focus:border-signal"
      />
    </label>
  );

  
  return (
    <div>
      <h1 className="font-display text-3xl text-paper">Start your assessment</h1>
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
            type="text"
            placeholder="+1 (555) 123-4567"
            value={intake.phone}
            onChange={(e) => onChange({ ...intake, phone: e.target.value })}
            className="w-full rounded-md border border-ink-soft/60 bg-ink-light px-4 py-2.5 text-paper outline-none focus:border-signal"
          />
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
            className="w-full rounded-md border border-ink-soft/60 bg-ink-light px-4 py-2.5 text-paper outline-none focus:border-signal"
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
            className="w-full rounded-md border border-ink-soft/60 bg-ink-light px-4 py-2.5 text-paper outline-none focus:border-signal"
          />
        </label>
      </div>

      <label className="mt-6 flex items-start gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={intake.smsConsent}
          onChange={(e) => onChange({ ...intake, smsConsent: e.target.checked })}
          className="mt-1 h-4 w-4 shrink-0 rounded border-ink-soft/60 bg-ink-light text-signal accent-signal focus:ring-signal"
        />
        <span className="text-xs leading-relaxed text-slate-light">
          I agree to receive informational messages (appointment reminders,
          account notifications, etc.) from Strategic Digital Marketing, LLC.
          Message frequency varies. Message and data rates may apply. Reply
          HELP for help or STOP to opt out. View our{" "}
          <Link
            href="/privacy"
            className="text-signal hover:underline underline-offset-4"
          >
            Privacy Policy
          </Link>{" "}
          and{" "}
          <Link
            href="/terms"
            className="text-signal hover:underline underline-offset-4"
          >
            Terms &amp; Conditions
          </Link>
          .
        </span>
      </label>

      <p className="mt-6 text-xs text-slate-light">
        By submitting this form, you agree that ARO Effect Marketing may
        contact you regarding your assessment and related services. Your
        information will not be sold or shared with unrelated third parties.
      </p>
      <button
        type="button"
        disabled={!canAdvance || isSubmitting}
        onClick={onNext}
        className="mt-8 w-full rounded-md bg-signal px-6 py-3 font-medium text-ink transition hover:bg-signal-dark hover:text-paper disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
      >
        {isSubmitting ? "Starting assessment…" : "Begin My Assessment"}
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
      <h1 className="font-display text-3xl text-paper">{categoryLabel}</h1>
      <div className="mt-8 space-y-8">
        {questions.map((q) => (
          <fieldset key={q.id}>
            <legend className="mb-3 text-paper font-medium">{q.text}</legend>
            <div className="space-y-2">
              {q.options.map((opt, idx) => (
                <label
                  key={opt.label}
                  className={`flex cursor-pointer items-start gap-3 rounded-md border px-4 py-3 text-sm transition ${
                    answers[q.id] === idx
                      ? "border-signal bg-signal/15 text-paper"
                      : "border-ink-soft/60 bg-ink-light hover:border-signal/50"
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
          className="rounded-md bg-signal px-6 py-3 font-medium text-ink transition hover:bg-signal-dark hover:text-paper disabled:cursor-not-allowed disabled:opacity-40"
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
      <h1 className="font-display text-3xl text-paper">Ready to see your score?</h1>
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
          type="button"
          disabled={!complete || submitting}
          onClick={onSubmit}
          className="rounded-md bg-signal px-7 py-3 font-medium text-ink transition hover:bg-signal-dark hover:text-paper disabled:cursor-not-allowed disabled:opacity-40"
        >
          {submitting ? "Calculating your score…" : "Get My Client Acquisition Health Score"}
        </button>
      </div>
    </div>
  );
}
