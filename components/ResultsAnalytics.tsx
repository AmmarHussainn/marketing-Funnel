"use client";

import { useEffect } from "react";

// Fires the analytics events from section 14 of the tech doc. Wire this up
// to your real analytics tool (GA4, Segment, HubSpot tracking) by replacing
// the console.log with your tool's track/event call.
export function ResultsAnalytics({
  assessmentId,
  overallScore,
  outcomeType,
}: {
  assessmentId: string;
  overallScore: number;
  outcomeType: string;
}) {
  useEffect(() => {
    console.log("analytics: assessment_results_viewed", {
      assessment_id: assessmentId,
      overall_score: overallScore,
      outcome_type: outcomeType,
    });
    // Example: window.gtag?.("event", "assessment_results_viewed", { ... });
  }, [assessmentId, overallScore, outcomeType]);

  return null;
}
