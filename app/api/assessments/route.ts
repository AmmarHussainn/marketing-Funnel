import { NextRequest, NextResponse } from "next/server";
import { customAlphabet } from "nanoid";
import { scoreAssessment, AssessmentInput } from "@/lib/scoring";
import { saveAssessment } from "@/lib/store";
import { syncToHubSpot, notifyAutomationWebhook } from "@/lib/integrations";

// Opaque, non-sequential IDs only — never expose raw answer or personal data in the URL.
const nanoid = customAlphabet("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz", 20);

export async function POST(req: NextRequest) {
  let body: AssessmentInput;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (!body.email || !body.firmName || !body.contactName) {
    return NextResponse.json(
      { error: "firmName, contactName, and email are required." },
      { status: 400 }
    );
  }

  const assessmentId = `ca_${nanoid()}`;

  let payload;
  try {
    payload = scoreAssessment(body, assessmentId);
  } catch (err) {
    // Incomplete assessment — do not treat skipped questions as zero.
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Scoring failed." },
      { status: 422 }
    );
  }

  await saveAssessment(payload);

  const origin = req.nextUrl.origin;
  const resultsUrl = `${origin}/results/${assessmentId}`;

  // Fire-and-forget integrations — failures here should never block the
  // person from seeing their results.
  syncToHubSpot(payload, body.email, resultsUrl).catch((e) =>
    console.error("[api/assessments] HubSpot sync error:", e)
  );
  notifyAutomationWebhook(payload, body.email, resultsUrl, body.phone).catch((e) =>
    console.error("[api/assessments] Webhook error:", e)
  );

  return NextResponse.json({ assessment_id: assessmentId, results_url: resultsUrl });
}
