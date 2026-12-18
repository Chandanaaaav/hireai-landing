/**
 * Commercial pricing configuration.
 * Plans, prices and allowances match the live pricing page at https://hiresolution.ai/pricing (Dec 2026).
 */

export interface PricingPlan {
  id: "starter" | "growth" | "enterprise";
  name: string;
  tagline: string;
  /** Headline price shown on the card, e.g. "Free", "2,499" or "Custom". */
  priceAmount: string;
  /** Currency symbol shown before a numeric price; null for "Free" or "Custom". */
  currency: string | null;
  /** Shown beside the price, e.g. "forever" or "/month". */
  pricePeriod: string;
  billingDuration: string;
  interviewLimit: string;
  jobLimit: string;
  recommended?: boolean;
  ctaLabel: string;
  ctaHref: string;
  features: string[];
}

export const pricingPlans: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    tagline: "For small teams trying structured AI interviews for the first time.",
    priceAmount: "Free",
    currency: null,
    pricePeriod: "forever",
    billingDuration: "No card needed",
    interviewLimit: "5 interviews / month",
    jobLimit: "2 job roles",
    ctaLabel: "Start for Free",
    ctaHref: "/contact?intent=starter",
    features: [
      "5 interviews / month",
      "2 job roles",
      "AI scoring",
      "Basic proctoring",
      "Email support",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    tagline: "For active recruitment teams running several roles at once.",
    priceAmount: "2,499",
    currency: "₹",
    pricePeriod: "/month",
    billingDuration: "Billed monthly or annually",
    interviewLimit: "100 interviews / month",
    jobLimit: "Unlimited jobs",
    recommended: true,
    ctaLabel: "Start for Free",
    ctaHref: "/contact?intent=growth",
    features: [
      "100 interviews / month",
      "Unlimited jobs",
      "Full AI scoring",
      "Live proctoring + recording",
      "Priority support",
      "All integrations",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    tagline: "For large organisations, staffing agencies and campus hiring drives.",
    priceAmount: "Custom",
    currency: null,
    pricePeriod: "",
    billingDuration: "Custom annual agreement",
    interviewLimit: "Unlimited interviews",
    jobLimit: "Unlimited jobs",
    ctaLabel: "Contact Sales",
    ctaHref: "/contact?intent=enterprise",
    features: [
      "Unlimited interviews",
      "SSO / SAML",
      "Custom AI models",
      "White-label branding",
      "Dedicated CSM",
      "On-premise option",
      "SLA guarantee",
    ],
  },
];

export type Availability = boolean | string;

/** Plan comparison — values derived from the plan definitions above. */
export const comparisonRows: { group: string; rows: { label: string; values: [Availability, Availability, Availability] }[] }[] = [
  {
    group: "Usage",
    rows: [
      { label: "Price", values: ["Free forever", "₹2,499 / month", "Custom"] },
      { label: "Interviews", values: [pricingPlans[0].interviewLimit, pricingPlans[1].interviewLimit, pricingPlans[2].interviewLimit] },
      { label: "Job roles", values: [pricingPlans[0].jobLimit, pricingPlans[1].jobLimit, pricingPlans[2].jobLimit] },
    ],
  },
  {
    group: "Interviews & evaluation",
    rows: [
      { label: "AI scoring", values: ["Included", "Full", "Full + custom AI models"] },
      { label: "Browser video interviews", values: [true, true, true] },
      { label: "Interview transcription", values: [true, true, true] },
      { label: "Proctoring", values: ["Basic", "Live proctoring + recording", "Live proctoring + recording"] },
    ],
  },
  {
    group: "Workflow & team",
    rows: [
      { label: "Integrations (Meet, Calendar, WhatsApp, Zoho Recruit…)", values: [false, true, true] },
      { label: "REST API & MCP server", values: [true, true, true] },
      { label: "SSO / SAML", values: [false, false, true] },
      { label: "White-label branding", values: [false, false, true] },
      { label: "On-premise option", values: [false, false, true] },
    ],
  },
  {
    group: "Support",
    rows: [
      { label: "Support", values: ["Email", "Priority", "Dedicated CSM"] },
      { label: "SLA guarantee", values: [false, false, true] },
    ],
  },
];

export const billingFaqs = [
  { id: "free", question: "Is there a free plan?", answer: "Yes. Starter is free forever and includes 5 interviews a month, 2 job roles, AI scoring, basic proctoring and email support." },
  { id: "billing", question: "Can I pay monthly or annually?", answer: "Paid plans are billed monthly or annually. Growth is ₹2,499 a month. Enterprise is a custom agreement." },
  { id: "limits", question: "What happens if we need more interviews?", answer: "Growth includes 100 interviews a month. If you need more, Enterprise gives you unlimited interviews. Contact sales and we'll set it up." },
  { id: "change", question: "Can we change plans later?", answer: "Yes. If you cancel, it takes effect at the end of your current billing period." },
  { id: "api", question: "Is the API included?", answer: "Yes. The REST API and MCP server are included on every plan. Enterprise customers can ask for higher rate limits." },
  { id: "invoice", question: "How do we get an invoice?", answer: "Email ceo@rooman.net with \"HireAI Enterprise\" in the subject line, or contact our sales team, for invoicing and payment details." },
];
