import { siteConfig } from "@/config/site";

export type NavIconKey =
  | "sparkles"
  | "video"
  | "brain"
  | "clipboard"
  | "shield-alert"
  | "file-text"
  | "users"
  | "plug"
  | "building"
  | "graduation"
  | "layers"
  | "briefcase"
  | "rocket"
  | "info"
  | "book"
  | "help"
  | "life-buoy"
  | "lock"
  | "mail"
  | "search"
  | "mic"
  | "compass"
  | "file-check";

export interface NavLinkItem {
  label: string;
  href: string;
  external?: boolean;
  description?: string;
  icon?: NavIconKey;
}

export interface NavMenu {
  label: string;
  /** Direct link (no dropdown) when set */
  href?: string;
  /** Path prefixes that mark this item as active */
  match: string[];
  items?: NavLinkItem[];
  /** Short promo shown at the bottom of a dropdown */
  footer?: NavLinkItem;
}

export interface FooterColumn {
  heading: string;
  links: NavLinkItem[];
}

/**
 * Single source of truth for every destination.
 * Navbar and footer both read from `routes`, so matching links always share a URL.
 */
export const routes = {
  features: "/features",
  aiVideoInterviews: "/features/ai-video-interviews",
  candidateEvaluation: "/features/ai-candidate-evaluation",
  onlineAssessments: "/features/online-assessments",
  liveProctoring: "/features/live-proctoring",
  transcription: "/features/interview-transcription",
  smartShortlisting: "/features/smart-shortlisting",
  integrations: "/integrations",
  howItWorks: "/how-it-works",
  pricing: "/pricing",
  solutions: "/solutions",
  enterprise: "/solutions/enterprise-hiring",
  campus: "/solutions/campus-recruitment",
  bulk: "/solutions/bulk-hiring",
  staffing: "/solutions/staffing-agencies",
  growing: "/solutions/growing-businesses",
  about: "/about",
  resources: "/resources",
  blog: "/resources#articles",
  faq: "/faq",
  help: "/help",
  security: "/security",
  contact: "/contact",
  demo: "/contact?intent=demo",
  candidates: "/candidates",
  jobs: "/jobs",
  mockInterview: "/mock-interview",
  careerProfiler: "/career-profiler",
  candidateGuide: "/candidate-guide",
  developers: "/developers",
  privacy: "/privacy",
  terms: "/terms",
  dataProtection: "/gdpr",
  cookies: "/privacy#section-9",
} as const;

export const navMenus: NavMenu[] = [
  {
    label: "Product",
    match: ["/features", "/integrations"],
    items: [
      { label: "All Features", href: routes.features, description: "Every capability in one place", icon: "sparkles" },
      { label: "AI Video Interviews", href: routes.aiVideoInterviews, description: "Browser-recorded answers", icon: "video" },
      { label: "Candidate Evaluation", href: routes.candidateEvaluation, description: "Structured scoring criteria", icon: "brain" },
      { label: "Online Assessments", href: routes.onlineAssessments, description: "Role-specific skill tests", icon: "clipboard" },
      { label: "Live Proctoring", href: routes.liveProctoring, description: "Activity flagged for review", icon: "shield-alert" },
      { label: "Interview Transcription", href: routes.transcription, description: "Searchable spoken answers", icon: "file-text" },
      { label: "Smart Shortlisting", href: routes.smartShortlisting, description: "Compare on job criteria", icon: "users" },
      { label: "Integrations", href: routes.integrations, description: "Meet, Calendar, Zoho & more", icon: "plug" },
    ],
    footer: { label: "Explore the recruitment journey", href: routes.howItWorks },
  },
  {
    label: "Solutions",
    match: ["/solutions"],
    items: [
      { label: "Enterprise Hiring", href: routes.enterprise, description: "Coordinate teams and departments", icon: "building" },
      { label: "Campus Recruitment", href: routes.campus, description: "Placement drives and assessments", icon: "graduation" },
      { label: "Bulk Hiring", href: routes.bulk, description: "Large candidate pools", icon: "layers" },
      { label: "Staffing Agencies", href: routes.staffing, description: "Many requirements, one workflow", icon: "briefcase" },
      { label: "Growing Businesses", href: routes.growing, description: "Structured hiring for small teams", icon: "rocket" },
    ],
    footer: { label: "Compare all solutions", href: routes.solutions },
  },
  { label: "How It Works", href: "/#chapter-01", match: ["/how-it-works"] },
  { label: "Pricing", href: routes.pricing, match: ["/pricing"] },
  {
    label: "Resources",
    match: ["/about", "/resources", "/faq", "/help", "/security", "/contact"],
    items: [
      { label: "About HireAI", href: routes.about, description: "Why Rooman built HireAI", icon: "info" },
      { label: "Blog", href: routes.blog, description: "Product updates and articles", icon: "book" },
      { label: "FAQs", href: routes.faq, description: "Quick answers", icon: "help" },
      { label: "Help Centre", href: routes.help, description: "Guides for recruiters", icon: "life-buoy" },
      { label: "Security", href: routes.security, description: "How candidate data is protected", icon: "lock" },
      { label: "Contact Us", href: routes.contact, description: "Sales, support and demos", icon: "mail" },
    ],
  },
  {
    label: "For Candidates",
    match: ["/candidates", "/jobs", "/mock-interview", "/career-profiler", "/candidate-guide"],
    items: [
      { label: "Explore Jobs", href: routes.jobs, description: "Browse open opportunities", icon: "search" },
      { label: "AI Mock Interview", href: routes.mockInterview, description: "Practise answering questions", icon: "mic" },
      { label: "Career Profiler", href: routes.careerProfiler, description: "Explore suitable career paths", icon: "compass" },
      { label: "Candidate Guide", href: routes.candidateGuide, description: "Camera, mic and interview tips", icon: "file-check" },
    ],
    footer: { label: "Candidate hub", href: routes.candidates },
  },
];

export const footerColumns: FooterColumn[] = [
  {
    heading: "Product",
    links: [
      { label: "Features", href: routes.features },
      { label: "How It Works", href: routes.howItWorks },
      { label: "Pricing", href: routes.pricing },
      { label: "Integrations", href: routes.integrations },
      { label: "Security", href: routes.security },
      { label: "Request a Demo", href: routes.demo },
    ],
  },
  {
    heading: "Solutions",
    links: [
      { label: "Enterprise Hiring", href: routes.enterprise },
      { label: "Campus Recruitment", href: routes.campus },
      { label: "Bulk Hiring", href: routes.bulk },
      { label: "Staffing Agencies", href: routes.staffing },
      { label: "Growing Businesses", href: routes.growing },
    ],
  },
  {
    heading: "For Candidates",
    links: [
      { label: "Explore Jobs", href: routes.jobs },
      { label: "AI Mock Interview", href: routes.mockInterview },
      { label: "Career Profiler", href: routes.careerProfiler },
      { label: "Candidate Guide", href: routes.candidateGuide },
    ],
  },
  {
    heading: "Developers",
    links: [
      { label: "API Documentation", href: routes.developers },
      { label: "REST API", href: "/developers#rest-api" },
      { label: "MCP Server", href: "/developers#mcp-server" },
      { label: "API Keys", href: "/developers#api-keys" },
      { label: "Webhooks", href: "/developers#webhooks" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About HireAI", href: routes.about },
      { label: "About Rooman", href: `${siteConfig.brand.roomanCorporateUrl}/about`, external: true },
      { label: "Careers", href: "/jobs#careers-at-rooman" },
      { label: "Rooman.com", href: siteConfig.brand.roomanCorporateUrl, external: true },
      { label: "Blog", href: routes.blog },
      { label: "Contact Us", href: routes.contact },
    ],
  },
  {
    heading: "Legal & Security",
    links: [
      { label: "Privacy Policy", href: routes.privacy },
      { label: "Terms of Service", href: routes.terms },
      { label: "Security", href: routes.security },
      { label: "GDPR & DPDP", href: routes.dataProtection },
      { label: "Cookie Policy", href: routes.cookies },
    ],
  },
];
