import { CategoryKey } from "./questions";

export type OutcomeType = CategoryKey | "balanced_foundation" | "high_performing";

export interface OutcomeContent {
  label: string;
  executiveHeadline: string;
  executiveBody: string;
  recommendations: string[]; // exactly 3
  ctaHeadline: string;
  ctaBody: string;
  ctaButton: string;
}

export const OUTCOME_CONTENT: Record<OutcomeType, OutcomeContent> = {
  marketing_visibility: {
    label: "Marketing Visibility",
    executiveHeadline: "Your Greatest Opportunity: Marketing Visibility",
    executiveBody:
      "Your assessment suggests your greatest opportunity lies at the top of your client acquisition funnel. Even with an exceptional intake process, sustainable growth depends on consistently attracting qualified prospects. Focusing on marketing efficiency can help you generate more of the right cases without increasing wasted spend.",
    recommendations: [
      "Track cost per signed case — not just cost per lead — to understand which channels truly drive business results.",
      "Shift budget toward campaigns and referral sources that consistently produce qualified plaintiff matters.",
      "Review marketing performance monthly using signed-case conversion, not clicks, impressions, or form fills alone.",
    ],
    ctaHeadline: "Schedule Your Complimentary Revenue Operations Review",
    ctaBody:
      "We'll review your Client Acquisition Health Score™, discuss your firm's goals, identify practical opportunities to improve client acquisition, and answer your questions about marketing, AI, automation, and operations.",
    ctaButton: "Schedule My Strategy Session",
  },
  response_accessibility: {
    label: "Response & Accessibility",
    executiveHeadline: "Your Greatest Opportunity: Response & Accessibility",
    executiveBody:
      "Your assessment indicates that response time may be limiting your firm's ability to convert interested prospects into consultations. The first few minutes after someone reaches out are often the most important. Improving responsiveness is frequently one of the fastest ways to increase signed cases.",
    recommendations: [
      "Establish a goal of responding to every inquiry within five minutes whenever possible.",
      "Ensure after-hours calls, chats, and website forms receive immediate attention through staff or automation.",
      "Measure and review response-time metrics across every communication channel.",
    ],
    ctaHeadline: "Schedule Your Complimentary Revenue Operations Review",
    ctaBody:
      "We'll review your Client Acquisition Health Score™, discuss your firm's goals, identify practical opportunities to improve client acquisition, and answer your questions about marketing, AI, automation, and operations.",
    ctaButton: "Schedule My Strategy Session",
  },
  intake_consistency: {
    label: "Intake Consistency",
    executiveHeadline: "Your Greatest Opportunity: Intake Consistency",
    executiveBody:
      "Your intake process appears to be your greatest opportunity for improvement. Consistency during the first conversation helps ensure every qualified prospect receives the same high-quality experience and reduces missed opportunities caused by inconsistent questioning or documentation.",
    recommendations: [
      "Standardize intake questions and qualification criteria across your entire team.",
      "Review intake calls weekly to coach and improve performance.",
      "Measure consultation and signed-case conversion by intake specialist to identify coaching opportunities.",
    ],
    ctaHeadline: "Schedule Your Complimentary Revenue Operations Review",
    ctaBody:
      "We'll review your Client Acquisition Health Score™, discuss your firm's goals, identify practical opportunities to improve client acquisition, and answer your questions about marketing, AI, automation, and operations.",
    ctaButton: "Schedule My Strategy Session",
  },
  follow_up_process: {
    label: "Follow-Up Process",
    executiveHeadline: "Your Greatest Opportunity: Follow-Up Process",
    executiveBody:
      "Your assessment suggests your firm may be losing opportunities after the initial interaction. Many prospective clients need multiple touchpoints before hiring an attorney. A structured follow-up process helps ensure qualified prospects don't quietly disappear.",
    recommendations: [
      'Implement a consistent follow-up cadence ("Chase Protocol") using calls, text messages, and email.',
      "Automate reminders and follow-up tasks so qualified inquiries are never overlooked.",
      "Track follow-up completion and monitor conversion rates throughout the client acquisition journey.",
    ],
    ctaHeadline: "Schedule Your Complimentary Revenue Operations Review",
    ctaBody:
      "We'll review your Client Acquisition Health Score™, discuss your firm's goals, identify practical opportunities to improve client acquisition, and answer your questions about marketing, AI, automation, and operations.",
    ctaButton: "Schedule My Strategy Session",
  },
  operational_readiness: {
    label: "Operational Readiness",
    executiveHeadline: "Your Greatest Opportunity: Operational Readiness",
    executiveBody:
      "Your responses suggest operational visibility may be limiting growth. As firms expand, disconnected systems and inconsistent reporting make it difficult to understand where prospects are being won — or lost. Better operational alignment improves decision-making across marketing, intake, and client service.",
    recommendations: [
      "Define measurable KPIs for marketing, intake, follow-up, and signed-case conversion.",
      "Review client acquisition performance with leadership on a consistent schedule.",
      "Document key workflows to ensure every team member follows the same process.",
    ],
    ctaHeadline: "Schedule Your Complimentary Revenue Operations Review",
    ctaBody:
      "We'll review your Client Acquisition Health Score™, discuss your firm's goals, identify practical opportunities to improve client acquisition, and answer your questions about marketing, AI, automation, and operations.",
    ctaButton: "Schedule My Strategy Session",
  },
  balanced_foundation: {
    label: "Balanced Foundation",
    executiveHeadline: "A Balanced Client Acquisition System",
    executiveBody:
      "Your assessment indicates a balanced client acquisition process with no single area standing out as a significant weakness. Your greatest opportunity is continuous optimization across multiple stages of the client journey.",
    recommendations: [
      "Continue measuring performance across every stage of the client acquisition process.",
      "Review marketing, intake, and follow-up together rather than as separate functions.",
      "Prioritize small, consistent improvements that compound over time.",
    ],
    ctaHeadline: "Schedule Your Complimentary Revenue Operations Review",
    ctaBody:
      "We'll review your Client Acquisition Health Score™, discuss your firm's goals, identify practical opportunities to improve client acquisition, and answer your questions about marketing, AI, automation, and operations.",
    ctaButton: "Schedule My Strategy Session",
  },
  high_performing: {
    label: "High-Performing Firm",
    executiveHeadline: "Congratulations — You're Leading the Pack",
    executiveBody:
      "Your assessment suggests your firm has implemented many of the practices associated with high-performing plaintiff firms. Your focus should now shift from fixing problems to sustaining excellence and preparing for future growth.",
    recommendations: [
      "Benchmark performance regularly to maintain your competitive advantage.",
      "Evaluate AI and automation opportunities that improve efficiency without sacrificing client experience.",
      "Conduct periodic executive reviews to identify the next stage of operational growth.",
    ],
    ctaHeadline: "Schedule Your Complimentary Revenue Operations Review",
    ctaBody:
      "We'll review your Client Acquisition Health Score™, discuss your firm's goals, identify practical opportunities to improve client acquisition, and answer your questions about marketing, AI, automation, and operations.",
    ctaButton: "Schedule My Strategy Session",
  },
};

// One-sentence interpretation copy per category, selected by rating band.
export const CATEGORY_INTERPRETATION: Record<CategoryKey, Record<string, string>> = {
  marketing_visibility: {
    elite: "Your firm has a mature, data-driven marketing engine.",
    high_performing: "Marketing is strong and well positioned to scale.",
    growth_ready: "You have a solid marketing foundation with clear upside.",
    developing: "Marketing visibility is emerging but needs greater consistency.",
    needs_attention: "Marketing gaps may be creating meaningful lead leakage.",
    high_opportunity: "Foundational marketing visibility work is needed.",
  },
  response_accessibility: {
    elite: "Your firm responds to prospects with elite speed and consistency.",
    high_performing: "Response times are strong across most channels.",
    growth_ready: "Response process is solid with room to tighten further.",
    developing: "Response consistency is emerging but still uneven.",
    needs_attention: "Slow or inconsistent response may be costing signed cases.",
    high_opportunity: "Response and accessibility need foundational attention.",
  },
  intake_consistency: {
    elite: "Intake is mature, standardized, and consistently coached.",
    high_performing: "Intake is strong and well documented.",
    growth_ready: "Intake has a solid foundation with room to standardize further.",
    developing: "Intake consistency is emerging but still varies by staff.",
    needs_attention: "Intake variability may be creating process risk.",
    high_opportunity: "Foundational intake standardization is needed.",
  },
  follow_up_process: {
    elite: "Follow-up is automated, persistent, and highly effective.",
    high_performing: "Follow-up process is strong with good automation.",
    growth_ready: "Follow-up has a solid foundation with clear upside.",
    developing: "Follow-up is emerging but still inconsistent.",
    needs_attention: "Follow-up gaps may be letting qualified prospects go cold.",
    high_opportunity: "Foundational follow-up process work is needed.",
  },
  operational_readiness: {
    elite: "Operations are mature, scalable, and fully instrumented.",
    high_performing: "Operational systems are strong and well connected.",
    growth_ready: "Operations have a solid foundation with room to connect systems further.",
    developing: "Operational visibility is emerging but still limited.",
    needs_attention: "Disconnected systems may be limiting leadership visibility.",
    high_opportunity: "Foundational operational systems work is needed.",
  },
};
