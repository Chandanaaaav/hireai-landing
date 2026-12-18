export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface RoomanStat {
  value: string;
  label: string;
  bg: string;
}

export interface SecurityCard {
  id: string;
  title: string;
  plain: string;
  icon: "shield" | "lock" | "cloud" | "check-circle" | "users";
}

/**
 * Hidden by default via siteConfig.approvals.showUnverifiedStats.
 * These appear on rooman.com/build/hireai but no supporting evidence has been supplied.
 */
export const unverifiedStatsData = {
  metrics: [
    { value: "10×", label: "FASTER HIRING" },
    { value: "98%", label: "SCORING ACCURACY" },
    { value: "50+", label: "HIRING TEAMS" },
  ],
};

export const heroContent = {
  eyebrow: "AI-POWERED RECRUITMENT BY ROOMAN",
  line1: "MEET YOUR NEXT",
  highlight: "GREAT HIRE.",
  description:
    "Create interviews, assess skills and compare candidate responses with AI-assisted evaluations. Give your hiring team the information they need to decide who moves forward.",
  primaryCta: "Start for Free",
  secondaryCta: "Explore How It Works",
  candidateLinks: [
    { label: "Practise an AI Mock Interview", href: "/mock-interview" },
    { label: "Discover Your Career Path", href: "/career-profiler" },
  ],
};

export const featuresSectionHeader = {
  eyebrow: "PLATFORM FEATURES",
  line1: "EVERYTHING YOU NEED",
  line2Prefix: "TO",
  highlight: "HIRE SMARTER.",
  description: "Manage interviews, assessments and candidate evaluations in one recruitment platform.",
};

export const howItWorksContent = {
  eyebrow: "HOW IT WORKS",
  line1: "FROM JOB POST TO SHORTLIST",
  line2Prefix: "IN",
  highlight: "FOUR STEPS.",
  steps: [
    {
      step: 1,
      title: "Create a Job",
      description: "Define the role, required skills and interview criteria.",
      panel: "question" as const,
    },
    {
      step: 2,
      title: "Invite Candidates",
      description: "Share personalised interview links with applicants.",
      panel: "invite" as const,
    },
    {
      step: 3,
      title: "Conduct Interviews",
      description:
        "Candidates complete interviews and assessments while HireAI organises their responses and evaluations.",
      panel: "interview" as const,
    },
    {
      step: 4,
      title: "Review and Shortlist",
      description: "Review recordings, compare results and decide who progresses to the next stage.",
      panel: "shortlist" as const,
    },
  ],
};

export const aboutRoomanContent = {
  eyebrow: "BUILT BY ROOMAN",
  line1: "BUILT BY ROOMAN.",
  highlight: "DRIVEN BY SKILLS.",
  description:
    "HireAI brings Rooman Technologies' experience in IT training, skill development and workforce preparation into recruitment. It helps hiring teams evaluate candidates through structured interviews and assessments.",
  statsNote:
    "Figures describe Rooman Technologies' training work since 1999 (source: rooman.com). They are not HireAI customer or recruitment statistics.",
  stats: [
    { value: "1999", label: "Founded in Bengaluru", bg: "#F9D460" },
    { value: "1.3M+", label: "Engineers trained", bg: "#7DCA86" },
    { value: "198+", label: "Training centres", bg: "#EB9288" },
    { value: "13", label: "International markets", bg: "#F4F6FA" },
  ] satisfies RoomanStat[],
};

export const securityContent = {
  eyebrow: "SECURITY AND PRIVACY",
  line1: "WHO CAN SEE",
  highlight: "THE INTERVIEW?",
  description:
    "Interviews contain personal information. These are the safeguards that protect it, explained simply.",
  cards: [
    { id: "aes", title: "AES-256 encryption at rest", plain: "Stored recordings and reports are scrambled, so they can't be read without the right keys.", icon: "check-circle" },
    { id: "tls", title: "TLS encryption in transit", plain: "Information moving between the browser and HireAI is encrypted along the way.", icon: "shield" },
    { id: "isolation", title: "Customer data isolation", plain: "Each organisation's candidate data is kept separate from every other organisation's.", icon: "lock" },
    { id: "rbac", title: "Role-based access", plain: "People in your team see only what their role needs.", icon: "users" },
    { id: "aws", title: "AWS infrastructure", plain: "HireAI runs on Amazon Web Services cloud infrastructure.", icon: "cloud" },
  ] satisfies SecurityCard[],
  links: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Security", href: "/security" },
    { label: "Data Protection", href: "/gdpr" },
    { label: "Terms of Service", href: "/terms" },
  ],
};

export const candidateContent = {
  eyebrow: "FOR CANDIDATES",
  line1: "PREPARE FOR YOUR",
  highlight: "NEXT OPPORTUNITY.",
  description:
    "Interviewing with an organisation that uses HireAI? Explore open roles, practise answers and check your camera and microphone before you begin.",
  items: [
    { title: "Explore Jobs", detail: "Discover available employment opportunities.", href: "/jobs", icon: "briefcase", accent: "yellow" },
    { title: "AI Mock Interview", detail: "Practise answering interview questions.", href: "/mock-interview", icon: "mic", accent: "green" },
    { title: "Career Profiler", detail: "Explore potential career paths based on the supported profiling assessment.", href: "/career-profiler", icon: "compass", accent: "salmon" },
    { title: "Candidate Guide", detail: "Understand interview preparation, technical requirements, recording and monitoring.", href: "/candidate-guide", icon: "book", accent: "light" },
  ] as const,
};

export const faqContent = {
  eyebrow: "FAQ",
  line1: "QUESTIONS?",
  highlight: "WE HAVE ANSWERS.",
  items: [
    {
      id: "what-is-hireai",
      question: "What is HireAI?",
      answer:
        "HireAI is a recruitment platform from Rooman Technologies. It brings recorded video interviews, online assessments, proctoring, transcription and AI-assisted evaluation into one workflow.",
    },
    {
      id: "how-ai-interviews-work",
      question: "How do AI video interviews work?",
      answer:
        "You describe the role and AI drafts the interview questions. Each candidate gets a private link, opens it in their browser and records their answers on camera, on their own time, with nothing to download and no scheduling. Your team reviews the recordings, transcripts and evaluations when it suits them.",
    },
    {
      id: "how-evaluated",
      question: "How are candidate responses evaluated?",
      answer:
        "Every answer is scored on accuracy, depth, clarity and communication, with rubric-based feedback and keyword matching for the role. Recruiters see the observations beside the recording and transcript, and can filter and rank by AI score, communication score or proctoring flags.",
    },
    {
      id: "review-recordings",
      question: "Can recruiters review interview recordings?",
      answer: "Yes. Authorised team members can play back each answer, question by question, alongside its transcript.",
    },
    {
      id: "proctoring",
      question: "How does interview proctoring work?",
      answer:
        "Candidates are told about monitoring before they start. HireAI uses face detection, gaze tracking and tab-switch monitoring, and timestamps anything unusual as an integrity flag for a recruiter to review. A flag is not proof of misconduct; a person always reviews it in context.",
    },
    {
      id: "campus",
      question: "Can HireAI support campus recruitment?",
      answer:
        "Yes. Teams can invite student cohorts with personalised links, run online assessments and compare results for a placement drive.",
    },
    {
      id: "install",
      question: "Do candidates need to install software?",
      answer: "No. Candidates use a standard web browser with a camera and microphone.",
    },
    {
      id: "data-protection",
      question: "How is candidate information protected?",
      answer:
        "Data is encrypted in transit with TLS 1.3 and at rest with AES-256, including videos. Each customer's data is isolated, access is role-based and every action is audit-logged. HireAI runs on AWS, with data kept in India (ap-south-1) or the US (us-east-1). See our Security page for details.",
    },
    {
      id: "final-decision",
      question: "Does AI make the final hiring decision?",
      answer:
        "No. HireAI organises evidence and evaluations to support your team. Authorised people in your organisation decide who moves forward.",
    },
    {
      id: "integrations",
      question: "Which integrations are available?",
      answer:
        "Google Meet, Google Calendar, Gmail SMTP, Amazon SES, WhatsApp, Zoho Recruit and Google Sign-In, plus a REST API and webhooks. Slack is coming soon.",
    },
    {
      id: "api",
      question: "Is there an API?",
      answer:
        "Yes. HireAI has a REST API with 240+ endpoints and an MCP server, so AI agents such as Claude can work with your jobs, candidates and interviews. Both are included on every plan.",
    },
    {
      id: "get-started",
      question: "How can I get started?",
      answer:
        "Choose Start for Free. The Starter plan is free forever, with 5 interviews a month and 2 job roles. Or request a demo and our Bengaluru team will walk you through it.",
    },
  ] satisfies FAQItem[],
};

export const finalCtaContent = {
  line1: "READY TO MEET",
  highlight: "YOUR NEXT HIRE?",
  description: "Create your first interview, invite candidates and review their responses with HireAI.",
  primaryCta: "Start for Free",
  secondaryCta: "Request a Demo",
};
