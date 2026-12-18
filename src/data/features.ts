import type { PanelKind } from "@/data/journey";

export type FeatureIconName =
  | "brain"
  | "video"
  | "shield-eye"
  | "mic"
  | "bar-chart"
  | "link"
  | "file-text"
  | "users"
  | "clipboard-check"
  | "globe"
  | "calendar-check"
  | "lock";

export type FeatureAccentColor = "yellow" | "green" | "salmon";

/** Which animated product preview illustrates the feature */
export type FeaturePreviewKind =
  | "evaluation"
  | "video"
  | "proctoring"
  | "transcription"
  | "shortlisting"
  | "invites"
  | "assessment"
  | "resume"
  | "bulk"
  | "careers"
  | "scheduling"
  | "access";

/**
 * Source of each capability claim (internal only — never rendered):
 * - "live-product": confirmed on the HireAI product page (rooman.com/build/hireai, BOS HireAI page)
 * - "existing-copy": carried over from the previous approved marketing copy / brief; confirm with product team
 */
export type FeatureSource = "live-product" | "existing-copy";

export interface FeatureItem {
  id: string;
  number: string;
  tag: string;
  title: string;
  benefitHeading: [string, string];
  description: string;
  icon: FeatureIconName;
  accent: FeatureAccentColor;
  preview: FeaturePreviewKind;
  panel: PanelKind;
  primary: boolean;
  source: FeatureSource;
  howItWorks: { title: string; detail: string }[];
  recruiterBenefits: string[];
  candidateBenefits?: string[];
  related: string[];
}

export const allFeatures: FeatureItem[] = [
  {
    id: "ai-candidate-evaluation",
    number: "01",
    tag: "EVALUATION",
    title: "AI-Powered Candidate Evaluation",
    benefitHeading: ["SEE WHAT EVERY", "ANSWER SHOWS."],
    description:
      "Evaluate responses against structured scoring criteria and review feedback on accuracy, depth and clarity.",
    icon: "brain",
    accent: "yellow",
    preview: "evaluation",
    panel: "evaluation",
    primary: true,
    source: "live-product",
    howItWorks: [
      { title: "Set the criteria", detail: "Choose what matters for the role, such as technical knowledge, problem-solving and communication." },
      { title: "Responses are assessed", detail: "Each answer is reviewed against those criteria, with notes on accuracy, depth and clarity." },
      { title: "Your team reviews", detail: "Recruiters read the observations beside the recording and transcript, then decide." },
    ],
    recruiterBenefits: [
      "The same criteria applied to every candidate for a role",
      "Question-level observations instead of a single opaque number",
      "Suggested follow-up questions for the next round",
    ],
    candidateBenefits: ["Every candidate answers the same questions and is reviewed on the same criteria"],
    related: ["interview-transcription", "smart-shortlisting", "ai-video-interviews"],
  },
  {
    id: "ai-video-interviews",
    number: "02",
    tag: "INTERVIEWS",
    title: "AI Video Interviews",
    benefitHeading: ["INTERVIEWS THAT FIT", "EVERY CALENDAR."],
    description:
      "Allow candidates to record interview responses directly in their browser and let recruiters review them at their convenience.",
    icon: "video",
    accent: "green",
    preview: "video",
    panel: "interview",
    primary: true,
    source: "live-product",
    howItWorks: [
      { title: "Choose the questions", detail: "Pick the role and its questions, or start from a template." },
      { title: "Candidates record", detail: "Candidates open their link and answer on camera in the browser — nothing to install." },
      { title: "Review when ready", detail: "Recruiters play back each answer question by question, whenever suits them." },
    ],
    recruiterBenefits: [
      "No first-round scheduling back-and-forth",
      "Question-by-question playback for the whole hiring team",
      "Recordings sit beside transcripts and evaluations",
    ],
    candidateBenefits: [
      "Answer at a time that suits you",
      "Works in a standard web browser — no downloads",
    ],
    related: ["personalised-interview-links", "interview-transcription", "live-proctoring"],
  },
  {
    id: "live-proctoring",
    number: "03",
    tag: "PROCTORING",
    title: "Live Proctoring",
    benefitHeading: ["FLAGS FOR REVIEW,", "NOT VERDICTS."],
    description:
      "Flag supported interview activity for recruiter review, including face detection and browser tab changes.",
    icon: "shield-eye",
    accent: "salmon",
    preview: "proctoring",
    panel: "interview",
    primary: true,
    source: "live-product",
    howItWorks: [
      { title: "Candidates are informed", detail: "Candidates are told about camera monitoring before the interview starts." },
      { title: "Activity is noted", detail: "Supported events — such as no face detected or a browser tab change — are timestamped." },
      { title: "A person reviews", detail: "Recruiters see the flag in context and decide whether it matters. A flag is not proof of misconduct." },
    ],
    recruiterBenefits: [
      "Timestamped notes you can check against the recording",
      "Context to support a fair, human judgement",
    ],
    candidateBenefits: ["Clear notice of what is monitored before you begin"],
    related: ["ai-video-interviews", "online-assessments", "role-based-access"],
  },
  {
    id: "interview-transcription",
    number: "04",
    tag: "TRANSCRIPTION",
    title: "Interview Transcription",
    benefitHeading: ["READ IT. SEARCH IT.", "SHARE IT."],
    description: "Convert spoken responses into searchable transcripts for easier review.",
    icon: "mic",
    accent: "yellow",
    preview: "transcription",
    panel: "transcript",
    primary: true,
    source: "live-product",
    howItWorks: [
      { title: "Candidate speaks", detail: "Spoken answers are captured during the browser interview." },
      { title: "Speech becomes text", detail: "Each answer is transcribed and linked to its question." },
      { title: "Search and skim", detail: "Find key terms across answers and jump straight to the moment in the recording." },
    ],
    recruiterBenefits: [
      "Skim an interview in minutes instead of replaying it",
      "Search across candidates for the terms that matter",
    ],
    related: ["ai-candidate-evaluation", "ai-video-interviews", "smart-shortlisting"],
  },
  {
    id: "smart-shortlisting",
    number: "05",
    tag: "SHORTLISTING",
    title: "Smart Shortlisting",
    benefitHeading: ["COMPARE ANSWERS,", "NOT CVS."],
    description:
      "Compare candidates using assessment results, evaluation scores and job-relevant criteria.",
    icon: "bar-chart",
    accent: "green",
    preview: "shortlisting",
    panel: "comparison",
    primary: true,
    source: "live-product",
    howItWorks: [
      { title: "Line candidates up", detail: "See candidates for a role side by side on the same criteria." },
      { title: "Filter what matters", detail: "Filter by evaluation score, communication or proctoring flags." },
      { title: "Move to shortlist", detail: "Your team chooses who progresses — HireAI never decides for you." },
    ],
    recruiterBenefits: [
      "One comparison view instead of scattered notes",
      "Decisions backed by recordings and transcripts",
    ],
    related: ["ai-candidate-evaluation", "online-assessments", "bulk-recruitment"],
  },
  {
    id: "personalised-interview-links",
    number: "06",
    tag: "INVITATIONS",
    title: "Personalised Interview Links",
    benefitHeading: ["ONE LINK FOR", "EVERY CANDIDATE."],
    description:
      "Invite candidates through individual interview links and reduce scheduling effort.",
    icon: "link",
    accent: "salmon",
    preview: "invites",
    panel: "invite",
    primary: true,
    source: "live-product",
    howItWorks: [
      { title: "Add candidates", detail: "Add the people you want to interview for a role." },
      { title: "Send private links", detail: "Each candidate receives their own interview link." },
      { title: "Track progress", detail: "See who has started and who has completed their interview." },
    ],
    recruiterBenefits: ["No calendar coordination for first rounds", "Clear completion status per candidate"],
    candidateBenefits: ["A private link that opens straight into your interview"],
    related: ["ai-video-interviews", "bulk-recruitment", "interview-scheduling"],
  },
  {
    id: "online-assessments",
    number: "07",
    tag: "ASSESSMENTS",
    title: "Online Assessments",
    benefitHeading: ["TEST THE SKILLS", "THE ROLE NEEDS."],
    description:
      "Assess role-specific skills through supported question formats, including multiple-choice, coding and written responses.",
    icon: "clipboard-check",
    accent: "salmon",
    preview: "assessment",
    panel: "assessment",
    primary: false,
    source: "existing-copy",
    howItWorks: [
      { title: "Build the assessment", detail: "Combine supported formats such as multiple-choice, coding and written questions." },
      { title: "Candidates complete it", detail: "Assessments run in the browser alongside the interview." },
      { title: "Review results", detail: "See question-wise results next to interview evaluations." },
    ],
    recruiterBenefits: ["Skills evidence alongside interview answers", "Question-wise results for technical reviewers"],
    candidateBenefits: ["Show what you can do, not just what is on your CV"],
    related: ["smart-shortlisting", "live-proctoring", "ai-candidate-evaluation"],
  },
  {
    id: "resume-processing",
    number: "08",
    tag: "RESUMES",
    title: "Resume Processing",
    benefitHeading: ["LESS TYPING.", "MORE REVIEWING."],
    description: "Extract supported candidate details from resumes to reduce manual data entry.",
    icon: "file-text",
    accent: "yellow",
    preview: "resume",
    panel: "resume",
    primary: false,
    source: "existing-copy",
    howItWorks: [
      { title: "Upload resumes", detail: "Add candidate resumes to a role." },
      { title: "Details are extracted", detail: "Supported fields such as skills, education and experience are read into a profile." },
      { title: "Check and continue", detail: "Recruiters review the profile and invite the candidate." },
    ],
    recruiterBenefits: ["Less manual data entry", "Consistent candidate profiles"],
    related: ["bulk-recruitment", "personalised-interview-links", "smart-shortlisting"],
  },
  {
    id: "bulk-recruitment",
    number: "09",
    tag: "HIGH VOLUME",
    title: "Bulk Recruitment",
    benefitHeading: ["HUNDREDS OF CANDIDATES.", "ONE PROCESS."],
    description:
      "Manage candidate invitations and recruitment activities for larger hiring campaigns.",
    icon: "users",
    accent: "green",
    preview: "bulk",
    panel: "dashboard",
    primary: false,
    source: "existing-copy",
    howItWorks: [
      { title: "Bring in the cohort", detail: "Add a large group of candidates to a hiring campaign." },
      { title: "Invite together", detail: "Send personalised interview links across the group." },
      { title: "Track at a glance", detail: "Follow completion and review status across the whole campaign." },
    ],
    recruiterBenefits: ["Run placement drives and hiring campaigns from one place", "Status for every candidate at a glance"],
    related: ["personalised-interview-links", "smart-shortlisting", "resume-processing"],
  },
  {
    id: "branded-career-pages",
    number: "10",
    tag: "CAREERS",
    title: "Branded Career Pages",
    benefitHeading: ["YOUR JOBS,", "YOUR BRAND."],
    description: "Present job openings through a company-branded careers page.",
    icon: "globe",
    accent: "yellow",
    preview: "careers",
    panel: "profile",
    primary: false,
    source: "existing-copy",
    howItWorks: [
      { title: "Publish a role", detail: "Open roles appear on your company-branded careers page." },
      { title: "Candidates apply", detail: "Applicants review the role and apply directly." },
      { title: "Applications flow in", detail: "Applicants arrive in the role's hiring process." },
    ],
    recruiterBenefits: ["One place to present open roles"],
    candidateBenefits: ["Clear role details before you apply"],
    related: ["bulk-recruitment", "resume-processing", "personalised-interview-links"],
  },
  {
    id: "interview-scheduling",
    number: "11",
    tag: "SCHEDULING",
    title: "Interview Scheduling",
    benefitHeading: ["LIVE ROUNDS,", "LESS EMAIL."],
    description:
      "Coordinate live interviews using supported calendar and meeting integrations.",
    icon: "calendar-check",
    accent: "green",
    preview: "scheduling",
    panel: "dashboard",
    primary: false,
    source: "existing-copy",
    howItWorks: [
      { title: "Pick a slot", detail: "Choose a time for a live round with the shortlisted candidate." },
      { title: "Invites go out", detail: "Supported integrations create the meeting link and calendar invitation." },
      { title: "Meet and decide", detail: "Run the live interview with the recorded answers already reviewed." },
    ],
    recruiterBenefits: ["Meeting links and invitations created for you", "A smooth hand-off from recorded to live rounds"],
    related: ["personalised-interview-links", "smart-shortlisting", "role-based-access"],
  },
  {
    id: "role-based-access",
    number: "12",
    tag: "ACCESS",
    title: "Role-Based Access",
    benefitHeading: ["THE RIGHT PEOPLE,", "THE RIGHT ACCESS."],
    description:
      "Manage access to recruitment information according to team responsibilities.",
    icon: "lock",
    accent: "salmon",
    preview: "access",
    panel: "dashboard",
    primary: false,
    source: "existing-copy",
    howItWorks: [
      { title: "Invite your team", detail: "Add recruiters, hiring managers and reviewers to the workspace." },
      { title: "Assign roles", detail: "Give each person access that matches their responsibilities." },
      { title: "Keep data scoped", detail: "People see the recruitment information their role allows." },
    ],
    recruiterBenefits: ["Candidate information shared only with the people who need it"],
    related: ["live-proctoring", "interview-scheduling", "bulk-recruitment"],
  },
];

export const primaryFeatures = allFeatures.filter((f) => f.primary);
export const extendedFeatures = allFeatures.filter((f) => !f.primary);

export function getFeature(id: string) {
  return allFeatures.find((f) => f.id === id);
}
