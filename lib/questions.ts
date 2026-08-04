export type CategoryKey =
  | "marketing_visibility"
  | "response_accessibility"
  | "intake_consistency"
  | "follow_up_process"
  | "operational_readiness";

export interface AnswerOption {
  label: string;
  score: number; // 0-100
}

export interface Question {
  id: string; // e.g. "MV1"
  category: CategoryKey;
  questionWeight: number; // percentage within category, e.g. 0.20
  text: string;
  options: AnswerOption[];
}

export const CATEGORY_WEIGHTS: Record<CategoryKey, number> = {
  marketing_visibility: 0.15,
  response_accessibility: 0.25,
  intake_consistency: 0.25,
  follow_up_process: 0.2,
  operational_readiness: 0.15,
};

export const CATEGORY_LABELS: Record<CategoryKey, string> = {
  marketing_visibility: "Marketing Visibility",
  response_accessibility: "Response & Accessibility",
  intake_consistency: "Intake Consistency",
  follow_up_process: "Follow-Up Process",
  operational_readiness: "Operational Readiness",
};

// Fixed display order — categories must always render in this order.
export const CATEGORY_ORDER: CategoryKey[] = [
  "marketing_visibility",
  "response_accessibility",
  "intake_consistency",
  "follow_up_process",
  "operational_readiness",
];

// Tie-breaker priority for selecting primary/secondary opportunity.
// Lower number = higher priority to be selected as the opportunity on a tie.
export const TIE_BREAKER_PRIORITY: Record<CategoryKey, number> = {
  response_accessibility: 1,
  intake_consistency: 2,
  follow_up_process: 3,
  operational_readiness: 4,
  marketing_visibility: 5,
};

export const QUESTIONS: Question[] = [
  // ---------------- Marketing Visibility (15%) ----------------
  {
    id: "MV1",
    category: "marketing_visibility",
    questionWeight: 0.2,
    text: "How clearly has your firm defined its ideal client and highest-value case types?",
    options: [
      { label: "Clearly defined, documented, and used to guide marketing decisions", score: 100 },
      { label: "Clearly defined but not consistently documented or applied", score: 80 },
      { label: "Generally understood but informal", score: 60 },
      { label: "Only loosely defined", score: 30 },
      { label: "Not defined", score: 0 },
    ],
  },
  {
    id: "MV2",
    category: "marketing_visibility",
    questionWeight: 0.07,
    text: "How consistently does your firm track the source of every new lead?",
    options: [
      { label: "Every lead is source-tracked with reliable attribution", score: 100 },
      { label: "Most leads are tracked with occasional gaps", score: 80 },
      { label: "Some channels are tracked, but attribution is inconsistent", score: 50 },
      { label: "Lead source is usually based on staff recollection", score: 20 },
      { label: "Lead sources are not tracked", score: 0 },
    ],
  },
  {
    id: "MV3",
    category: "marketing_visibility",
    questionWeight: 0.2,
    text: "Does your firm track both cost per lead and cost per signed case?",
    options: [
      { label: "Yes, both are tracked by channel and reviewed regularly", score: 100 },
      { label: "Both are tracked, but not consistently by channel", score: 80 },
      { label: "Cost per lead is tracked, but cost per signed case is not", score: 50 },
      { label: "Only total marketing spend is reviewed", score: 20 },
      { label: "Neither is tracked", score: 0 },
    ],
  },
  {
    id: "MV4",
    category: "marketing_visibility",
    questionWeight: 0.27,
    text: "How well does your website convert qualified visitors into calls, forms, chats, or scheduled consultations?",
    options: [
      { label: "Conversion is measured, tested, and consistently strong", score: 100 },
      { label: "Conversion is measured and generally performs well", score: 80 },
      { label: "Some conversions are tracked, but optimization is limited", score: 55 },
      { label: "Performance is based mainly on impressions or traffic", score: 25 },
      { label: "We do not know or do not track website conversion", score: 0 },
    ],
  },
  {
    id: "MV5",
    category: "marketing_visibility",
    questionWeight: 0.13,
    text: "How often does leadership review marketing performance and make decisions from the data?",
    options: [
      { label: "Weekly", score: 100 },
      { label: "Monthly", score: 85 },
      { label: "Quarterly", score: 60 },
      { label: "A few times per year", score: 30 },
      { label: "Rarely or never", score: 0 },
    ],
  },
  {
    id: "MV6",
    category: "marketing_visibility",
    questionWeight: 0.13,
    text: "How dependent is your firm on a single lead source or referral channel?",
    options: [
      { label: "Lead generation is diversified with no unhealthy dependence", score: 100 },
      { label: "Several channels perform, but one is dominant", score: 80 },
      { label: "Two channels generate nearly all leads", score: 55 },
      { label: "One channel generates most leads", score: 25 },
      { label: "We do not know", score: 0 },
    ],
  },

  // ---------------- Response & Accessibility (25%) ----------------
  {
    id: "RA1",
    category: "response_accessibility",
    questionWeight: 0.23,
    text: "During business hours, how quickly does a new inquiry typically receive a meaningful response?",
    options: [
      { label: "Within 5 minutes", score: 100 },
      { label: "6-15 minutes", score: 85 },
      { label: "16-30 minutes", score: 65 },
      { label: "31-60 minutes", score: 45 },
      { label: "More than 1 hour", score: 20 },
      { label: "Same day or later", score: 0 },
    ],
  },
  {
    id: "RA2",
    category: "response_accessibility",
    questionWeight: 0.18,
    text: "How often are inbound calls answered live during business hours?",
    options: [
      { label: "More than 95% of the time", score: 100 },
      { label: "85-95% of the time", score: 80 },
      { label: "70-84% of the time", score: 55 },
      { label: "50-69% of the time", score: 30 },
      { label: "Less than 50% of the time or unknown", score: 0 },
    ],
  },
  {
    id: "RA3",
    category: "response_accessibility",
    questionWeight: 0.18,
    text: "What happens when a prospective client contacts the firm after hours?",
    options: [
      { label: "They receive live or AI-assisted coverage with intake capability", score: 100 },
      { label: "They receive live answering with message capture only", score: 75 },
      { label: "They receive an immediate automated response and next-step instructions", score: 55 },
      { label: "They reach voicemail or a basic web form", score: 25 },
      { label: "There is no consistent after-hours process", score: 0 },
    ],
  },
  {
    id: "RA4",
    category: "response_accessibility",
    questionWeight: 0.09,
    text: "Through how many channels can a prospective client receive a timely response?",
    options: [
      { label: "Four or more: phone, text, chat, web form, email, or scheduling", score: 100 },
      { label: "Three channels", score: 80 },
      { label: "Two channels", score: 55 },
      { label: "One channel", score: 25 },
      { label: "Availability is inconsistent or unknown", score: 0 },
    ],
  },
  {
    id: "RA5",
    category: "response_accessibility",
    questionWeight: 0.18,
    text: "What happens after a missed call or abandoned web inquiry?",
    options: [
      { label: "Automated outreach begins immediately and staff follow-up is assigned", score: 100 },
      { label: "Staff follow-up is assigned and usually completed promptly", score: 80 },
      { label: "Follow-up occurs but is manual and inconsistent", score: 50 },
      { label: "Follow-up depends on the individual who notices it", score: 20 },
      { label: "No defined follow-up occurs", score: 0 },
    ],
  },
  {
    id: "RA6",
    category: "response_accessibility",
    questionWeight: 0.14,
    text: "Does your firm measure and report lead response time?",
    options: [
      { label: "Yes, by channel and team member, with service-level targets", score: 100 },
      { label: "Yes, response time is measured at a firm level", score: 80 },
      { label: "Some response data is available but not routinely reviewed", score: 50 },
      { label: "Response time is estimated informally", score: 20 },
      { label: "No", score: 0 },
    ],
  },

  // ---------------- Intake Consistency (25%) ----------------
  {
    id: "IC1",
    category: "intake_consistency",
    questionWeight: 0.22,
    text: "Does every person handling new inquiries follow a documented intake workflow?",
    options: [
      { label: "Yes, documented, trained, and consistently followed", score: 100 },
      { label: "Documented and generally followed", score: 80 },
      { label: "Partially documented or varies by practice area", score: 55 },
      { label: "Mostly dependent on individual experience", score: 25 },
      { label: "No documented workflow", score: 0 },
    ],
  },
  {
    id: "IC2",
    category: "intake_consistency",
    questionWeight: 0.17,
    text: "Are required qualification and case-screening questions standardized?",
    options: [
      { label: "Yes, required questions and branching rules are standardized", score: 100 },
      { label: "Mostly standardized with limited variation", score: 80 },
      { label: "A basic question list exists but is not enforced", score: 50 },
      { label: "Questions vary significantly by team member", score: 20 },
      { label: "No", score: 0 },
    ],
  },
  {
    id: "IC3",
    category: "intake_consistency",
    questionWeight: 0.17,
    text: "How often are intake calls or conversations reviewed for quality?",
    options: [
      { label: "Weekly or continuously", score: 100 },
      { label: "Monthly", score: 80 },
      { label: "Quarterly", score: 55 },
      { label: "Occasionally", score: 25 },
      { label: "Never", score: 0 },
    ],
  },
  {
    id: "IC4",
    category: "intake_consistency",
    questionWeight: 0.13,
    text: "How is intake performance measured?",
    options: [
      { label: "Individual and team KPIs are tracked and reviewed regularly", score: 100 },
      { label: "Core conversion and activity KPIs are tracked", score: 80 },
      { label: "Some activity metrics are available", score: 50 },
      { label: "Performance is evaluated informally", score: 20 },
      { label: "It is not measured", score: 0 },
    ],
  },
  {
    id: "IC5",
    category: "intake_consistency",
    questionWeight: 0.22,
    text: "How consistent is the prospective-client experience regardless of who handles the inquiry?",
    options: [
      { label: "Highly consistent across all staff, channels, and times", score: 100 },
      { label: "Usually consistent with minor variation", score: 80 },
      { label: "Moderately consistent", score: 60 },
      { label: "Significant variation exists", score: 30 },
      { label: "The experience is highly dependent on who responds", score: 0 },
    ],
  },
  {
    id: "IC6",
    category: "intake_consistency",
    questionWeight: 0.09,
    text: "Are intake conversations recorded or otherwise available for coaching and quality review?",
    options: [
      { label: "Yes, consistently, with an established coaching process", score: 100 },
      { label: "Yes, recordings are available but review is inconsistent", score: 75 },
      { label: "Only some channels or calls are recorded", score: 50 },
      { label: "Recordings are rarely available", score: 20 },
      { label: "No", score: 0 },
    ],
  },

  // ---------------- Follow-Up Process (20%) ----------------
  {
    id: "FU1",
    category: "follow_up_process",
    questionWeight: 0.23,
    text: "How many follow-up attempts are typically made when a qualified prospect does not immediately schedule or retain?",
    options: [
      { label: "Seven or more attempts using a defined cadence", score: 100 },
      { label: "Five to six attempts", score: 85 },
      { label: "Three to four attempts", score: 65 },
      { label: "One to two attempts", score: 35 },
      { label: "No consistent follow-up", score: 0 },
    ],
  },
  {
    id: "FU2",
    category: "follow_up_process",
    questionWeight: 0.18,
    text: "How much of the follow-up process is automated?",
    options: [
      { label: "Automated by stage, outcome, and channel with staff oversight", score: 100 },
      { label: "Most routine follow-up is automated", score: 80 },
      { label: "Some reminders or messages are automated", score: 55 },
      { label: "Almost entirely manual", score: 25 },
      { label: "No defined automation", score: 0 },
    ],
  },
  {
    id: "FU3",
    category: "follow_up_process",
    questionWeight: 0.14,
    text: "Which communication channels are used in follow-up?",
    options: [
      { label: "Phone, text, and email are all used in a coordinated cadence", score: 100 },
      { label: "Two channels are used consistently", score: 75 },
      { label: "One channel is used consistently", score: 45 },
      { label: "Channel use varies by staff member", score: 20 },
      { label: "No defined follow-up channel", score: 0 },
    ],
  },
  {
    id: "FU4",
    category: "follow_up_process",
    questionWeight: 0.18,
    text: "Does your firm know its consultation-to-sign and lead-to-sign conversion rates?",
    options: [
      { label: "Yes, both are tracked by source and practice area", score: 100 },
      { label: "Yes, both are tracked at the firm level", score: 80 },
      { label: "Only one of the two is tracked", score: 50 },
      { label: "Rates are estimated informally", score: 20 },
      { label: "No", score: 0 },
    ],
  },
  {
    id: "FU5",
    category: "follow_up_process",
    questionWeight: 0.14,
    text: "How are follow-up tasks assigned and monitored?",
    options: [
      { label: "Automatically assigned, deadline-driven, and visible to management", score: 100 },
      { label: "Assigned in a CRM with regular oversight", score: 80 },
      { label: "Assigned manually with inconsistent oversight", score: 50 },
      { label: "Tracked in personal notes, inboxes, or spreadsheets", score: 20 },
      { label: "Not systematically assigned", score: 0 },
    ],
  },
  {
    id: "FU6",
    category: "follow_up_process",
    questionWeight: 0.13,
    text: "Does your firm have a documented follow-up cadence for different lead outcomes?",
    options: [
      { label: "Yes, by lead type, stage, and disposition", score: 100 },
      { label: "Yes, one standard cadence is documented", score: 80 },
      { label: "An informal cadence is generally understood", score: 50 },
      { label: "Follow-up depends on individual judgment", score: 20 },
      { label: "No", score: 0 },
    ],
  },

  // ---------------- Operational Readiness (15%) ----------------
  {
    id: "OR1",
    category: "operational_readiness",
    questionWeight: 0.23,
    text: "Does your CRM accurately track every lead from first contact through consultation, retention, decline, or loss?",
    options: [
      { label: "Yes, with required stages, dispositions, and reliable data", score: 100 },
      { label: "Mostly, with occasional missing or inconsistent records", score: 80 },
      { label: "Some leads and stages are tracked", score: 50 },
      { label: "Tracking is fragmented across systems or spreadsheets", score: 20 },
      { label: "No reliable end-to-end tracking", score: 0 },
    ],
  },
  {
    id: "OR2",
    category: "operational_readiness",
    questionWeight: 0.18,
    text: "How connected are your marketing, intake, CRM, scheduling, and case-management systems?",
    options: [
      { label: "Integrated with automated data flow and minimal duplicate entry", score: 100 },
      { label: "Most core systems are integrated", score: 80 },
      { label: "Some systems are connected", score: 55 },
      { label: "Systems are mostly separate and require manual entry", score: 25 },
      { label: "No meaningful integration", score: 0 },
    ],
  },
  {
    id: "OR3",
    category: "operational_readiness",
    questionWeight: 0.14,
    text: "How often does leadership review client acquisition KPIs?",
    options: [
      { label: "Weekly", score: 100 },
      { label: "Monthly", score: 85 },
      { label: "Quarterly", score: 60 },
      { label: "A few times per year", score: 30 },
      { label: "Rarely or never", score: 0 },
    ],
  },
  {
    id: "OR4",
    category: "operational_readiness",
    questionWeight: 0.18,
    text: "How easily can leadership identify where leads are being lost?",
    options: [
      { label: "Immediately, using stage-level reporting and disposition data", score: 100 },
      { label: "Usually, with some manual analysis", score: 80 },
      { label: "Only at a high level", score: 50 },
      { label: "With significant manual effort", score: 20 },
      { label: "The firm cannot reliably identify leakage points", score: 0 },
    ],
  },
  {
    id: "OR5",
    category: "operational_readiness",
    questionWeight: 0.14,
    text: "How much of the repetitive client acquisition workflow is automated?",
    options: [
      { label: "Most repetitive tasks are automated with controls and ownership", score: 100 },
      { label: "Several major tasks are automated", score: 80 },
      { label: "Some basic tasks are automated", score: 55 },
      { label: "Very little is automated", score: 25 },
      { label: "No meaningful automation", score: 0 },
    ],
  },
  {
    id: "OR6",
    category: "operational_readiness",
    questionWeight: 0.13,
    text: "Does the firm have a reliable dashboard for lead volume, response, intake, follow-up, and signed-case conversion?",
    options: [
      { label: "Yes, comprehensive and reviewed routinely", score: 100 },
      { label: "Yes, but some important metrics are missing", score: 80 },
      { label: "Multiple partial reports exist", score: 50 },
      { label: "Reporting is mostly manual", score: 20 },
      { label: "No reliable dashboard", score: 0 },
    ],
  },
];
