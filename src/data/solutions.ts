import type { FeaturePreviewKind } from "@/data/features";

export interface SolutionItem {
  id: string;
  title: string;
  short: string;
  description: string;
  accent: "yellow" | "green" | "salmon" | "light" | "navy";
  icon: "building" | "graduation-cap" | "layers" | "briefcase" | "rocket";
  heading: [string, string];
  challenges: { title: string; detail: string }[];
  helps: { title: string; detail: string }[];
  features: string[];
  example: { title: string; steps: string[] };
  demo: { label: string; preview: FeaturePreviewKind }[];
  faqs: { q: string; a: string }[];
  cta: { label: string; href: string };
}

export const solutions: SolutionItem[] = [
  {
    id: "enterprise-hiring",
    title: "Enterprise Hiring",
    short: "Coordinate recruitment across teams and departments.",
    description:
      "Give every department the same structured interview process, with access controlled by role and evidence in one place.",
    accent: "yellow",
    icon: "building",
    heading: ["ONE PROCESS FOR", "EVERY DEPARTMENT."],
    challenges: [
      { title: "Inconsistent interviews", detail: "Each team asks different questions and records notes differently, so candidates are hard to compare." },
      { title: "Scattered evidence", detail: "Recordings, scores and feedback live in inboxes and spreadsheets." },
      { title: "Too many people, too much access", detail: "Candidate information is shared more widely than it needs to be." },
    ],
    helps: [
      { title: "Shared criteria", detail: "Each role is reviewed on the same structured criteria, whichever team runs it." },
      { title: "One record per candidate", detail: "Recordings, transcripts, assessments and evaluations sit together." },
      { title: "Role-based access", detail: "Recruiters, hiring managers and reviewers see what their role allows." },
    ],
    features: ["ai-candidate-evaluation", "role-based-access", "interview-scheduling", "smart-shortlisting"],
    example: {
      title: "Example: three departments hiring analysts at once",
      steps: [
        "Talent acquisition sets up one Data Analyst template with shared criteria.",
        "Finance, Operations and Sales each invite their own applicants.",
        "Hiring managers review only their department's candidates.",
        "Shortlisted candidates move to live rounds booked through Google Calendar.",
      ],
    },
    demo: [
      { label: "Shared criteria", preview: "evaluation" },
      { label: "Team access", preview: "access" },
      { label: "Live rounds", preview: "scheduling" },
    ],
    faqs: [
      { q: "Can different departments use different questions?", a: "Yes. Each role has its own questions and criteria, and teams can start from a shared template." },
      { q: "Who can see candidate recordings?", a: "Access follows the roles you assign in your workspace, so people see the recruitment information their responsibilities require." },
      { q: "Can we connect our existing tools?", a: "HireAI works with Google Meet, Google Calendar, Zoho Recruit and other integrations. Custom needs can be discussed through our REST API and webhooks." },
    ],
    cta: { label: "Talk to our enterprise team", href: "/contact?intent=enterprise" },
  },
  {
    id: "campus-recruitment",
    title: "Campus Recruitment",
    short: "Manage student assessments, interview invitations and placement drives.",
    description:
      "Run placement drives with online assessments and recorded interviews that students complete from any browser.",
    accent: "green",
    icon: "graduation-cap",
    heading: ["PLACEMENT DRIVES", "WITHOUT THE CHAOS."],
    challenges: [
      { title: "Hundreds of students, one day", detail: "Panels cannot interview every student in a single visit." },
      { title: "Freshers with thin resumes", detail: "CVs say little about what a graduate can actually do." },
      { title: "Coordinating colleges", detail: "Invitations and schedules multiply across campuses." },
    ],
    helps: [
      { title: "Assess skills first", detail: "Online assessments show what students can do before the interview." },
      { title: "Invite whole cohorts", detail: "Send personalised links to every student in a drive." },
      { title: "Interview at their pace", detail: "Students record answers in the browser — no software to install." },
    ],
    features: ["online-assessments", "bulk-recruitment", "ai-video-interviews", "live-proctoring"],
    example: {
      title: "Example: a graduate drive across two colleges",
      steps: [
        "The team creates a Graduate Analyst role with a short assessment and three interview questions.",
        "Students from both colleges receive personalised links.",
        "Students complete the assessment and recorded interview from the campus lab or home.",
        "Recruiters compare results and invite the shortlist to a final round.",
      ],
    },
    demo: [
      { label: "Assessments", preview: "assessment" },
      { label: "Cohort invites", preview: "bulk" },
      { label: "Recorded interview", preview: "video" },
    ],
    faqs: [
      { q: "Do students need to install anything?", a: "No. Interviews and assessments run in a standard web browser with a camera and microphone." },
      { q: "Can we include coding questions?", a: "Online assessments support formats such as multiple-choice, coding and written responses. Check with our team which formats suit your drive." },
      { q: "How are proctoring flags handled?", a: "Flags such as browser tab changes are noted for recruiter review. A flag is never treated as proof of misconduct." },
    ],
    cta: { label: "Plan a campus drive", href: "/contact?intent=demo" },
  },
  {
    id: "bulk-hiring",
    title: "Bulk Hiring",
    short: "Organise large candidate pools and review applications through a structured process.",
    description:
      "Handle large applicant pools with personalised invitations, recorded first rounds and side-by-side comparison.",
    accent: "salmon",
    icon: "layers",
    heading: ["LARGE POOLS.", "CLEAR DECISIONS."],
    challenges: [
      { title: "Screening calls don't scale", detail: "Phone screens for every applicant take weeks." },
      { title: "Fatigue creeps in", detail: "The hundredth interview is rarely judged like the first." },
      { title: "Status is hard to track", detail: "It is unclear who has been invited, completed or reviewed." },
    ],
    helps: [
      { title: "Recorded first rounds", detail: "Candidates answer the same questions on their own time." },
      { title: "Same criteria throughout", detail: "Every answer is reviewed against the role's structured criteria." },
      { title: "Status at a glance", detail: "Track invitations, completions and reviews across the campaign." },
    ],
    features: ["bulk-recruitment", "personalised-interview-links", "smart-shortlisting", "resume-processing"],
    example: {
      title: "Example: hiring customer support associates",
      steps: [
        "Recruiters add applicants for the role in one batch.",
        "Each applicant receives a personalised interview link.",
        "Completed interviews are transcribed and evaluated.",
        "The team filters by communication and moves the strongest to shortlist.",
      ],
    },
    demo: [
      { label: "Batch invites", preview: "bulk" },
      { label: "Comparison", preview: "shortlisting" },
      { label: "Resume details", preview: "resume" },
    ],
    faqs: [
      { q: "Is there a limit on candidates per campaign?", a: "Interview allowances depend on your plan. Contact our team to discuss your volume." },
      { q: "Can we filter candidates?", a: "Yes. Compare and filter by evaluation scores, assessment results and other job-relevant criteria." },
      { q: "Does AI reject candidates automatically?", a: "No. HireAI organises evidence; your team decides who progresses." },
    ],
    cta: { label: "Discuss your hiring volume", href: "/contact?intent=growth" },
  },
  {
    id: "staffing-agencies",
    title: "Staffing Agencies",
    short: "Support recruitment workflows across different job requirements.",
    description:
      "Screen for many client requirements at once and share recorded, evaluated candidates with confidence.",
    accent: "light",
    icon: "briefcase",
    heading: ["MANY CLIENTS.", "ONE WORKFLOW."],
    challenges: [
      { title: "Every client wants something different", detail: "Requirements change from one requisition to the next." },
      { title: "Proving candidate quality", detail: "Clients want more than a CV and a recruiter's summary." },
      { title: "Speed matters", detail: "The first strong submission often wins the placement." },
    ],
    helps: [
      { title: "A role per requirement", detail: "Set questions and criteria for each client requisition." },
      { title: "Evidence clients can trust", detail: "Recordings, transcripts and evaluations support each submission." },
      { title: "No scheduling delays", detail: "Personalised links let candidates interview the same day." },
    ],
    features: ["personalised-interview-links", "ai-candidate-evaluation", "interview-transcription", "smart-shortlisting"],
    example: {
      title: "Example: two client requisitions in one week",
      steps: [
        "The agency creates a Data Analyst role for one client and a Support Lead role for another.",
        "Candidates from the agency's pool receive the right link for each role.",
        "Recruiters review transcripts and evaluations for each requisition.",
        "The best-matched candidates are shared with each client for final interviews.",
      ],
    },
    demo: [
      { label: "Invitations", preview: "invites" },
      { label: "Transcripts", preview: "transcription" },
      { label: "Evaluation", preview: "evaluation" },
    ],
    faqs: [
      { q: "Can we run roles for several clients?", a: "Yes. Create separate roles with their own questions and criteria for each requirement." },
      { q: "Can hiring managers at the client review candidates?", a: "Access is managed by role. Talk to our team about the set-up that suits your agency." },
      { q: "Can we sync with our ATS?", a: "Zoho Recruit is supported. Other systems can be discussed through our REST API and webhooks." },
    ],
    cta: { label: "Talk to our team", href: "/contact?intent=demo" },
  },
  {
    id: "growing-businesses",
    title: "Growing Businesses",
    short: "Simplify interviews and candidate evaluation for smaller teams.",
    description:
      "Give a small team a structured interview process without adding headcount or tools.",
    accent: "navy",
    icon: "rocket",
    heading: ["STRUCTURED HIRING", "FOR SMALL TEAMS."],
    challenges: [
      { title: "No dedicated recruiter", detail: "Founders and managers interview between their day jobs." },
      { title: "Gut-feel decisions", detail: "Without structure, the most confident candidate often wins." },
      { title: "Too many tools", detail: "Email, calendars and spreadsheets don't talk to each other." },
    ],
    helps: [
      { title: "Start in minutes", detail: "Pick a role and questions, or start from a template." },
      { title: "Review when you can", detail: "Watch recorded answers whenever your schedule allows." },
      { title: "Compare fairly", detail: "See candidates side by side on the same criteria." },
    ],
    features: ["ai-video-interviews", "ai-candidate-evaluation", "smart-shortlisting", "personalised-interview-links"],
    example: {
      title: "Example: a ten-person company hires its first analyst",
      steps: [
        "The founder creates a Data Analyst role from a template.",
        "Twelve applicants receive personalised links.",
        "The founder reviews answers and evaluations over two evenings.",
        "Two candidates move to a final conversation.",
      ],
    },
    demo: [
      { label: "Recorded answers", preview: "video" },
      { label: "Evaluation", preview: "evaluation" },
      { label: "Shortlist", preview: "shortlisting" },
    ],
    faqs: [
      { q: "Is there a free way to start?", a: "Yes, you can start for free. See Pricing for plan details or contact our team." },
      { q: "Do I need technical skills to set it up?", a: "No. Create a role, choose questions and share links — everything runs in the browser." },
      { q: "Will candidates find it difficult?", a: "Candidates open a link and answer in their browser. The Candidate Guide explains camera and microphone set-up." },
    ],
    cta: { label: "Start for free", href: "/contact?intent=start" },
  },
];

export function getSolution(id: string) {
  return solutions.find((s) => s.id === id);
}
