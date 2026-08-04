# Client Acquisition Health Score™

A Next.js + Tailwind implementation of the Client Acquisition Health Score™
funnel: landing page → 30-question assessment → scoring engine → personalized
results page → CRM/automation handoff.

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Take the assessment at `/assessment` — on submit
it scores your answers and redirects to `/results/[assessment_id]`.

Copy `.env.example` to `.env.local` and fill in `HUBSPOT_PRIVATE_APP_TOKEN`
and/or `AUTOMATION_WEBHOOK_URL` to enable the CRM/automation sync (both are
safely skipped — with a console warning — if left blank).

## How it's structured

| Path | Purpose |
|---|---|
| `lib/questions.ts` | All 30 questions, category weights, answer scores — the source of truth from the Master Scoring Matrix |
| `lib/scoring.ts` | The scoring engine: question contribution → category score → overall score → rating → primary/secondary opportunity → outcome type |
| `lib/content.ts` | The dynamic content library (executive summary, recommendations, CTA copy) keyed by outcome type |
| `lib/store.ts` | Persists the result payload. **Dev-only JSON file store** — see "Before you deploy" below |
| `lib/integrations.ts` | HubSpot + generic webhook (Zapier/GHL) sync functions |
| `app/page.tsx` | Landing page |
| `app/assessment/page.tsx` | The 30-question flow |
| `app/api/assessments/route.ts` | POST: validates, scores, stores, fires integrations |
| `app/results/[id]/page.tsx` | Renders the stored payload — one template, all 7 outcome scenarios |

Core principle carried over from the tech spec: **score once, store once,
render everywhere.** The frontend never recalculates scoring logic — it only
displays the payload that `scoreAssessment()` produced at submission time.
That's what makes "refresh the page and get the same result" and "reuse the
same payload for the future 15-page report" both true for free.

## Before you deploy (production checklist)

1. **Swap the storage layer.** `lib/store.ts` writes JSON files to disk,
   which works great for local dev but won't persist on serverless hosts
   like Vercel. Replace `saveAssessment` / `getAssessment` / `markViewed`
   with calls to a real database (Postgres + Prisma, Supabase, PlanetScale,
   DynamoDB — whatever you're comfortable with). Nothing else in the app
   needs to change since everything goes through those three functions.
2. **Create the HubSpot custom properties** listed in
   `lib/integrations.ts` → `toHubSpotProperties()` before flipping on the
   HubSpot sync (Settings → Properties → Contact properties).
3. **Point `AUTOMATION_WEBHOOK_URL`** at a Zapier "Catch Hook" trigger or a
   GoHighLevel inbound webhook trigger. From there you already know how to
   build out: HubSpot/GHL pipeline moves, email/SMS sequences, Slack
   notifications, etc.
4. **Swap the Calendly URL** in `components/CalendlyCTA.tsx` for your real
   booking link.
5. **Wire real analytics** in `components/ResultsAnalytics.tsx` and
   `components/CalendlyCTA.tsx` (GA4, Segment, or HubSpot tracking) — right
   now those events just `console.log`.

## Suggested next phases

- **Phase 2 — Executive report:** the stored `result_payload_json` already
  has everything the future 15-page report needs. Feed it into a PDF
  generation service (or a Word/Google Docs merge via GHL/Zapier) once
  that's scoped.
- **Phase 3 — GHL as the workflow brain:** if you'd rather have GoHighLevel
  own the scoring/orchestration instead of this app's API route, you can
  redirect the assessment form's submit to a GHL form/workflow instead, and
  have that workflow call back to `/api/assessments` (or a dedicated
  `/api/ghl-results` route) to render the results page from GHL's computed
  payload. Either direction works — the results page just needs a payload
  shaped like `ResultPayload` in `lib/scoring.ts`.
