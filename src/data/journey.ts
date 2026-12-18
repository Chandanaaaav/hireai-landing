export type PanelKind =
  | "profile"
  | "resume"
  | "interview"
  | "question"
  | "waveform"
  | "assessment"
  | "transcript"
  | "evaluation"
  | "comparison"
  | "dashboard"
  | "shortlist"
  | "analytics"
  | "invite";

export const DEMO_LABEL = "Sample interview";

export type CriterionKey = "structure" | "clarity" | "relevance" | "communication" | "problemSolving";

export interface DemoCandidate {
  id: string;
  name: string;
  initials: string;
  avatarSrc: string;
  speakingSrc?: string;
  role: string;
  location: string;
  experience: string;
  colour: string;
  recommendation: string;
  status: string;
  assessment: number;
  scores: Record<CriterionKey, number>;
  sampleAnswer: string;
}

export interface GalleryPerson {
  id: string;
  name: string;
  role: string;
  location: string;
  avatarSrc: string;
  colour: string;
}

export const demoRole = {
  title: "Data Analyst",
  department: "Analytics & Revenue Ops",
  location: "Bengaluru · Hybrid",
  experience: "2–4 years",
  skills: ["SQL", "Data quality", "Business analysis"] as const,
  description:
    "Clean monthly order exports, spot revenue anomalies early and explain trends clearly to regional leads.",
  questions: [
    "Sales fell last month. What would you check first?",
    "How do you catch missing or duplicate rows in an order export?",
    "How do you summarise a regional drop for a non-technical team?",
  ],
};

export const demoCandidates: DemoCandidate[] = [
  {
    id: "ananya",
    name: "Ananya Rao",
    initials: "AR",
    avatarSrc: "/people/ananya-interview.jpg",
    speakingSrc: "/people/ananya-speaking.jpg",
    role: "Data Analyst",
    location: "Bengaluru",
    experience: "3 yrs experience",
    colour: "#F49426",
    recommendation: "Awaiting human decision",
    status: "Opened link · Recorded",
    assessment: 86,
    scores: {
      structure: 9,
      clarity: 8.5,
      relevance: 8.5,
      communication: 8.5,
      problemSolving: 9,
    },
    sampleAnswer:
      "I’d check for missing orders first. Then I’d compare sales by region and channel against the previous month.",
  },
  {
    id: "karthik",
    name: "Karthik Menon",
    initials: "KM",
    avatarSrc: "/people/karthik-interview.jpg",
    role: "Data Analyst",
    location: "Chennai",
    experience: "3.5 yrs experience",
    colour: "#7DCA86",
    recommendation: "Reviewed · Year-on-year focus",
    status: "Recorded",
    assessment: 82,
    scores: {
      structure: 8,
      clarity: 8.5,
      relevance: 8,
      communication: 8.5,
      problemSolving: 8.5,
    },
    sampleAnswer:
      "I’d compare order volume and average order value with the same month last year.",
  },
  {
    id: "meera",
    name: "Meera Nair",
    initials: "MN",
    avatarSrc: "/people/meera.jpg",
    role: "Data Analyst",
    location: "Kochi",
    experience: "2.5 yrs experience",
    colour: "#F9D460",
    recommendation: "Recorded",
    status: "Recorded",
    assessment: 78,
    scores: {
      structure: 8,
      clarity: 7.5,
      relevance: 8,
      communication: 7.5,
      problemSolving: 8,
    },
    sampleAnswer:
      "I’d audit refund spikes alongside top SKU cancellations before slicing by city tier.",
  },
  {
    id: "rahul",
    name: "Rahul Verma",
    initials: "RV",
    avatarSrc: "/people/rahul.jpg",
    role: "Data Analyst",
    location: "Pune",
    experience: "2 yrs experience",
    colour: "#EB9288",
    recommendation: "Invited",
    status: "Invite sent",
    assessment: 74,
    scores: {
      structure: 7.5,
      clarity: 7.5,
      relevance: 7,
      communication: 7.5,
      problemSolving: 7.5,
    },
    sampleAnswer:
      "I’d pull daily order totals by payment status and check whether checkout errors rose.",
  },
];

/**
 * Distinct adult professionals mapped across curved gallery wall panels
 * so no visible wall panel repeats a face.
 */
export const galleryPeople: GalleryPerson[] = [
  { id: "ananya", name: "Ananya Rao", role: "Data Analyst", location: "Bengaluru", avatarSrc: "/people/ananya-interview.jpg", colour: "#F49426" },
  { id: "karthik", name: "Karthik Menon", role: "Data Analyst", location: "Chennai", avatarSrc: "/people/karthik-interview.jpg", colour: "#7DCA86" },
  { id: "meera", name: "Meera Nair", role: "Data Analyst", location: "Kochi", avatarSrc: "/people/meera.jpg", colour: "#F9D460" },
  { id: "rahul", name: "Rahul Verma", role: "Data Analyst", location: "Pune", avatarSrc: "/people/rahul.jpg", colour: "#EB9288" },
  { id: "cand-05", name: "Priya Deshmukh", role: "BI Analyst", location: "Mumbai", avatarSrc: "/people/cand-05.jpg", colour: "#F49426" },
  { id: "cand-06", name: "Daniel Okafor", role: "Product Analyst", location: "Lagos", avatarSrc: "/people/cand-06.jpg", colour: "#7DCA86" },
  { id: "cand-07", name: "Hannah Lindqvist", role: "Revenue Analyst", location: "Stockholm", avatarSrc: "/people/cand-07.jpg", colour: "#F9D460" },
  { id: "cand-08", name: "Arjun Kulkarni", role: "SQL Developer", location: "Hyderabad", avatarSrc: "/people/cand-08.jpg", colour: "#EB9288" },
  { id: "cand-09", name: "Mei-Ling Chen", role: "Analytics Engineer", location: "Singapore", avatarSrc: "/people/cand-09.jpg", colour: "#F49426" },
  { id: "cand-10", name: "Sofia Morales", role: "Operations Analyst", location: "Madrid", avatarSrc: "/people/cand-10.jpg", colour: "#7DCA86" },
];

export const demoInterview = {
  candidateId: "ananya",
  duration: "0:48",
  question: demoRole.questions[0],
  answerFull:
    "I’d check for missing orders first. Then I’d compare sales by region and channel against the previous month.",
  transcript: [
    "I’d check for missing orders first.",
    "Then I’d compare sales by region and channel against the previous month.",
    "If one channel dipped on specific dates, I’d verify gateway failures before attributing it to demand.",
  ],
  timestamps: ["0:06", "0:18", "0:31"],
  monitoringNote:
    "Single browser tab logged · Integrity notes require human review and carry no automatic penalty.",
};

export interface EvidenceObservation {
  id: string;
  phrase: string;
  label: string;
  transcriptIndex: number;
  kind: "underline" | "highlight";
  detail: string;
}

export const demoEvaluation = {
  candidateId: "ananya",
  evidenceLine: 0,
  observation:
    "Checks data quality before diagnosing revenue, then breaks down the decline by region and channel.",
  observations: [
    {
      id: "data-quality",
      phrase: "missing orders",
      label: "Checks data quality",
      transcriptIndex: 0,
      kind: "underline" as const,
      detail: "Verifies pipeline completeness before drawing business conclusions from top-line numbers.",
    },
    {
      id: "breakdown",
      phrase: "region and channel",
      label: "Breaks down the decline",
      transcriptIndex: 1,
      kind: "highlight" as const,
      detail: "Segments monthly variance by geography and channel against the prior month baseline.",
    },
  ] satisfies EvidenceObservation[],
  followUp: "How would you rule out seasonality?",
  criteria: [
    { key: "structure" as const, label: "Data quality check", summary: "Verifies missing orders first" },
    { key: "clarity" as const, label: "Regional & channel slice", summary: "Isolates where sales dropped" },
    { key: "relevance" as const, label: "Baseline comparison", summary: "Compares prior-month trend" },
    { key: "communication" as const, label: "Clear reasoning", summary: "Concise step-by-step order" },
  ],
};

export interface JourneyScene {
  id: string;
  number: string;
  stage: string;
  eyebrow: string;
  heading: string;
  highlight: string;
  highlightWord: string;
  copy: string;
  description: string;
  panel: PanelKind;
  featureHref: string;
}

export const journeyScenes: JourneyScene[] = [
  {
    id: "chapter-01",
    number: "01",
    stage: "Open on the outcome",
    eyebrow: "01 / SAMPLE INTERVIEW · DATA ANALYST",
    heading: "See how candidates think.",
    highlight: "think.",
    highlightWord: "think.",
    copy: "Run video interviews, review answers and build a shortlist with HireAI by Rooman.",
    description: "Run video interviews, review answers and build a shortlist with HireAI by Rooman.",
    panel: "interview",
    featureHref: "/features/ai-video-interviews",
  },
  {
    id: "chapter-02",
    number: "02",
    stage: "Create the role",
    eyebrow: "02 / CREATE THE ROLE",
    heading: "What does this role need?",
    highlight: "need?",
    highlightWord: "need?",
    copy: "Choose the skills you want to assess and review the questions before inviting candidates.",
    description: "Choose the skills you want to assess and review the questions before inviting candidates.",
    panel: "question",
    featureHref: "/features/automated-job-builder",
  },
  {
    id: "chapter-03",
    number: "03",
    stage: "Invite candidates",
    eyebrow: "03 / INVITE CANDIDATES",
    heading: "One interview link per candidate.",
    highlight: "candidate.",
    highlightWord: "candidate.",
    copy: "Invite candidates to record their answers within the interview window.",
    description: "Invite candidates to record their answers within the interview window.",
    panel: "invite",
    featureHref: "/features/role-based-pipeline-tracker",
  },
  {
    id: "chapter-04",
    number: "04",
    stage: "Hear the answer",
    eyebrow: "04 / HEAR THE ANSWER",
    heading: "Hear how Ananya approaches the problem.",
    highlight: "approaches",
    highlightWord: "approaches",
    copy: "Review recorded video responses alongside a synced transcript and factual activity notes.",
    description: "Review recorded video responses alongside a synced transcript and factual activity notes.",
    panel: "transcript",
    featureHref: "/features/proctoring-trust-score",
  },
  {
    id: "chapter-05",
    number: "05",
    stage: "Review the evidence",
    eyebrow: "05 / REVIEW THE EVIDENCE",
    heading: "See what supports the evaluation.",
    highlight: "evaluation.",
    highlightWord: "evaluation.",
    copy: "Review AI feedback alongside the candidate’s own words.",
    description: "Review AI feedback alongside the candidate’s own words.",
    panel: "evaluation",
    featureHref: "/features/ai-candidate-evaluation",
  },
  {
    id: "chapter-06",
    number: "06",
    stage: "Make the shortlist",
    eyebrow: "06 / MAKE THE SHORTLIST",
    heading: "Who moves forward?",
    highlight: "forward?",
    highlightWord: "forward?",
    copy: "Compare responses, revisit the recordings and choose who to shortlist.",
    description: "Compare responses, revisit the recordings and choose who to shortlist.",
    panel: "shortlist",
    featureHref: "/features/side-by-side-comparison",
  },
];
