import { ResultPayload } from "./scoring";
import { CATEGORY_LABELS } from "./questions";
import { RATING_LABELS } from "./scoring";

/**
 * Maps a scored assessment to the exact HubSpot contact properties listed in
 * section 12 of the Technical Requirements doc. Create these as custom
 * contact properties in HubSpot first (Settings > Properties), matching
 * these internal names, then this function is ready to call.
 */
export function toHubSpotProperties(payload: ResultPayload, resultsUrl: string) {
  return {
    client_acquisition_overall_score: payload.scores.overall,
    client_acquisition_rating: RATING_LABELS[payload.ratings.overall],
    marketing_visibility_score: payload.scores.marketing_visibility,
    response_accessibility_score: payload.scores.response_accessibility,
    intake_consistency_score: payload.scores.intake_consistency,
    follow_up_process_score: payload.scores.follow_up_process,
    operational_readiness_score: payload.scores.operational_readiness,
    primary_acquisition_opportunity: CATEGORY_LABELS[payload.priority.primary_category],
    secondary_acquisition_opportunity: CATEGORY_LABELS[payload.priority.secondary_category],
    assessment_outcome_type: payload.outcome_type,
    assessment_completion_date: payload.completed_at,
    assessment_results_url: resultsUrl,
    revenue_operations_review_booked: false,
  };
}

/**
 * Pushes scores + outcome to HubSpot via a contact upsert (by email).
 * Requires HUBSPOT_PRIVATE_APP_TOKEN in your environment. Uses the
 * `emailaddress` search + create-or-update pattern via the CRM v3 API.
 * Left as a fetch call (no SDK dependency) so it's easy to inspect/adjust.
 */
export async function syncToHubSpot(
  payload: ResultPayload,
  email: string,
  resultsUrl: string
) {
  const token = process.env.HUBSPOT_PRIVATE_APP_TOKEN;
  if (!token) {
    console.warn("[integrations] HUBSPOT_PRIVATE_APP_TOKEN not set — skipping HubSpot sync.");
    return { skipped: true };
  }

  const properties = toHubSpotProperties(payload, resultsUrl);

  const res = await fetch(
    `https://api.hubapi.com/crm/v3/objects/contacts?idProperty=email`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        properties: { email, firmname: payload.firm.name, ...properties },
      }),
    }
  );

  if (!res.ok) {
    const errorText = await res.text();
    console.error("[integrations] HubSpot sync failed:", errorText);
    return { skipped: false, ok: false, error: errorText };
  }
  return { skipped: false, ok: true };
}

/**
 * Fires a generic webhook (point this at a Zapier "Catch Hook" trigger or a
 * GoHighLevel inbound webhook workflow trigger). Sends the compact analytics
 * shape from section 14 of the tech doc so downstream automations
 * (email sequences, Slack alerts, GHL pipeline moves) have what they need
 * without exposing the full scoring internals.
 */
export async function notifyAutomationWebhook(
  payload: ResultPayload,
  email: string,
  resultsUrl: string,
  phone?: string
) {
  const url = process.env.AUTOMATION_WEBHOOK_URL; // Zapier or GHL webhook URL
  if (!url) {
    console.warn("[integrations] AUTOMATION_WEBHOOK_URL not set — skipping webhook.");
    return { skipped: true };
  }

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      assessment_id: payload.assessment_id,
      email,
      phone: phone || "",
      firm_name: payload.firm.name,
      contact_name: payload.firm.contact_name,
      overall_score: payload.scores.overall,
      overall_rating: RATING_LABELS[payload.ratings.overall],
      primary_category: payload.priority.primary_category,
      secondary_category: payload.priority.secondary_category,
      outcome_type: payload.outcome_type,
      results_url: resultsUrl,
    }),
  });

  return { skipped: false, ok: res.ok };
}
