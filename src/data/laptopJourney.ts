export interface StoryChapter {
  number: string;
  id: string;
  eyebrow: string;
  headingLine1: string;
  headingHighlight: string;
  description: string;
  featureHref: string;
  featureLabel: string;
}

export const storyRole = {
  title: "Data Analyst",
  experience: "1–3 Years",
  location: "Bengaluru",
  skills: ["SQL", "Python", "Excel", "Data Visualisation"] as const,
  questions: [
    {
      id: "sales-drop",
      prompt: "Sales have dropped this month. How would you investigate the cause?",
      competency: "Problem-solving & Business Analysis",
      timeLimit: "2 mins",
      highlighted: true,
    },
    {
      id: "sql-cleaning",
      prompt: "How would you detect duplicate or missing rows across daily order tables in SQL?",
      competency: "SQL & Data Completeness",
      timeLimit: "2 mins",
      highlighted: false,
    },
    {
      id: "exec-summary",
      prompt: "How do you present a regional conversion decline to non-technical stakeholders?",
      competency: "Communication & Data Visualisation",
      timeLimit: "90 secs",
      highlighted: false,
    },
  ],
};

export const storyCandidate = {
  name: "Ananya Rao",
  role: "Data Analyst",
  location: "Bengaluru",
  experience: "2.5 Years · Retail & Revenue Analytics",
  skills: ["SQL", "Python", "Power BI", "Excel"],
  summary:
    "Analytics specialist experienced in SQL pipeline audits, cohort retention dashboards, and clear executive variance reporting.",
  portrait: "/people/ananya-interview.jpg",
  speakingPortrait: "/people/ananya-speaking.jpg",
  question: "Sales have dropped this month. How would you investigate the cause?",
  answer:
    "I would first check whether the data is complete. Then I would compare sales across regions, products and channels to identify where the decline started.",
  transcriptSegments: [
    {
      id: "seg-1",
      time: "00:08",
      text: "I would first check whether the data is complete.",
      highlightPhrase: "data is complete",
      observationId: "completeness",
    },
    {
      id: "seg-2",
      time: "00:18",
      text: "Then I would compare sales across regions, products and channels to identify where the decline started.",
      highlightPhrase: "regions, products and channels",
      observationId: "dimensions",
    },
    {
      id: "seg-3",
      time: "00:31",
      text: "Once isolated to specific categories or checkout steps, I verify whether payment gateways or fulfilment delays drove the variance.",
      highlightPhrase: "where the decline started",
      observationId: "isolation",
    },
  ],
  evaluationCriteria: [
    { label: "Technical knowledge", band: "Strong alignment", fill: 88, note: "Applies structured data checks before aggregation" },
    { label: "Problem-solving", band: "Clear methodology", fill: 91, note: "Isolates pipeline issues vs demand shifts" },
    { label: "Communication", band: "Concise", fill: 86, note: "Explains steps in logical analytical sequence" },
    { label: "Accuracy", band: "Grounded", fill: 89, note: "Validates upstream order completeness first" },
    { label: "Depth of response", band: "Structured", fill: 84, note: "Covers region, product and channel cuts" },
  ],
  evidenceObservations: [
    {
      id: "completeness",
      headline: "Checks data completeness before drawing conclusions.",
      segmentId: "seg-1",
      tag: "Data integrity",
    },
    {
      id: "dimensions",
      headline: "Compares performance across multiple business dimensions.",
      segmentId: "seg-2",
      tag: "Segmented analysis",
    },
  ],
  suggestedFollowUp: "How would you account for seasonal changes?",
};

export interface InvitedCandidateItem {
  id: string;
  name: string;
  role: string;
  location: string;
  experience: string;
  skills: string[];
  portrait: string;
  channel: "Email & WhatsApp" | "Email" | "WhatsApp";
  linkSlug: string;
  initialStatus: string;
  assessmentCheck: string;
  responseExcerpt: string;
  evaluationSummary: string;
}

export const chapterCandidates: InvitedCandidateItem[] = [
  {
    id: "ananya",
    name: "Ananya Rao",
    role: "Data Analyst",
    location: "Bengaluru",
    experience: "2.5 yrs · Retail Analytics",
    skills: ["SQL", "Python", "Power BI", "Excel"],
    portrait: "/people/ananya-interview.jpg",
    channel: "Email & WhatsApp",
    linkSlug: "hiresolution.ai/i/ananya-da-914",
    initialStatus: "Candidate ready",
    assessmentCheck: "SQL & Variance Exercise Completed",
    responseExcerpt:
      "I would first check whether the data is complete. Then I would compare sales across regions, products and channels to identify where the decline started.",
    evaluationSummary: "Checks data completeness first and systematically segments multiple business dimensions.",
  },
  {
    id: "karthik",
    name: "Karthik Menon",
    role: "Data Analyst",
    location: "Chennai",
    experience: "3 yrs · E-commerce Reporting",
    skills: ["SQL", "Excel", "Tableau"],
    portrait: "/people/karthik-interview.jpg",
    channel: "Email",
    linkSlug: "hiresolution.ai/i/karthik-da-308",
    initialStatus: "Interview link opened",
    assessmentCheck: "SQL & Cohort Queries Completed",
    responseExcerpt:
      "I would compare order volume and average order value with the same month last year before reviewing category mix.",
    evaluationSummary: "Prioritises year-over-year basket size comparison; strong seasonality framing.",
  },
  {
    id: "meera",
    name: "Meera Nair",
    role: "Data Analyst",
    location: "Kochi",
    experience: "2 yrs · Operations BI",
    skills: ["SQL", "Python", "Excel"],
    portrait: "/people/meera.jpg",
    channel: "WhatsApp",
    linkSlug: "hiresolution.ai/i/meera-da-512",
    initialStatus: "Invitations sent",
    assessmentCheck: "Online Assessment Submitted",
    responseExcerpt:
      "I would isolate refund spikes alongside SKU stock-outs to separate supply interruptions from lower customer demand.",
    evaluationSummary: "Practical operational lens connecting SKU availability with top-line conversion.",
  },
  {
    id: "rahul",
    name: "Rahul Verma",
    role: "Data Analyst",
    location: "Pune",
    experience: "2 yrs · FinTech BI",
    skills: ["SQL", "Power BI", "Python"],
    portrait: "/people/rahul.jpg",
    channel: "Email & WhatsApp",
    linkSlug: "hiresolution.ai/i/rahul-da-741",
    initialStatus: "Invitations sent",
    assessmentCheck: "Assessment Scheduled",
    responseExcerpt:
      "I would audit daily checkout error logs by payment method to see if failed transactions caused the revenue dip.",
    evaluationSummary: "Focuses cleanly on funnel instrumentation and payment failure isolation.",
  },
];

export const eightChapters: StoryChapter[] = [
  {
    number: "01",
    id: "chapter-01",
    eyebrow: "CHAPTER 01 · CREATE A JOB",
    headingLine1: "EVERY GREAT HIRE STARTS",
    headingHighlight: "WITH THE RIGHT QUESTIONS.",
    description:
      "Define your role, choose the skills that matter and prepare a structured interview for your candidates.",
    featureHref: "/features/online-assessments",
    featureLabel: "Explore Job & Assessment Setup",
  },
  {
    number: "02",
    id: "chapter-02",
    eyebrow: "CHAPTER 02 · INVITE CANDIDATES",
    headingLine1: "ONE LINK FOR EVERY",
    headingHighlight: "CANDIDATE.",
    description:
      "Share personalised interview links and allow candidates to participate within the scheduled interview window.",
    featureHref: "/features/ai-video-interviews",
    featureLabel: "See Personalised Links",
  },
  {
    number: "03",
    id: "chapter-03",
    eyebrow: "CHAPTER 03 · AI VIDEO INTERVIEW",
    headingLine1: "LET THEIR SKILLS",
    headingHighlight: "SPEAK.",
    description:
      "Give candidates the opportunity to explain their thinking through structured video interviews.",
    featureHref: "/features/ai-video-interviews",
    featureLabel: "Explore Video Interviews",
  },
  {
    number: "04",
    id: "chapter-04",
    eyebrow: "CHAPTER 04 · LIVE PROCTORING",
    headingLine1: "INTERVIEW INTEGRITY",
    headingHighlight: "WITH HUMAN REVIEW.",
    description:
      "Review supported interview activity and identify events that may require closer attention.",
    featureHref: "/features/live-proctoring",
    featureLabel: "Explore Live Proctoring",
  },
  {
    number: "05",
    id: "chapter-05",
    eyebrow: "CHAPTER 05 · INTERVIEW TRANSCRIPTION",
    headingLine1: "EVERY ANSWER.",
    headingHighlight: "READY TO REVIEW.",
    description:
      "Turn spoken responses into searchable interview transcripts for easier review and evaluation.",
    featureHref: "/features/interview-transcription",
    featureLabel: "Explore Transcription",
  },
  {
    number: "06",
    id: "chapter-06",
    eyebrow: "CHAPTER 06 · AI-ASSISTED EVALUATION",
    headingLine1: "UNDERSTAND THE",
    headingHighlight: "THINKING BEHIND THE ANSWER.",
    description:
      "Review candidate responses against structured criteria and explore the evidence behind AI-generated feedback.",
    featureHref: "/features/ai-candidate-evaluation",
    featureLabel: "Explore Evaluation Criteria",
  },
  {
    number: "07",
    id: "chapter-07",
    eyebrow: "CHAPTER 07 · SMART SHORTLISTING",
    headingLine1: "COMPARE RESPONSES.",
    headingHighlight: "CHOOSE WHO MOVES FORWARD.",
    description:
      "Review assessment results, interview responses and feedback side by side to support your shortlisting decisions.",
    featureHref: "/features/smart-shortlisting",
    featureLabel: "Explore Smart Shortlisting",
  },
  {
    number: "08",
    id: "chapter-08",
    eyebrow: "CHAPTER 08 · COMPLETE THE JOURNEY",
    headingLine1: "FROM APPLICATION",
    headingHighlight: "TO SHORTLIST.",
    description:
      "Bring interviews, assessments and candidate evaluation together in one connected recruitment workflow.",
    featureHref: "/features",
    featureLabel: "Explore All Features",
  },
];
