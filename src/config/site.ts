/**
 * Centralised site configuration, external routes, API mappings and approval gates.
 * Update environment variables or flags here as backend services and business approvals go live.
 */

export const siteConfig = {
  brand: {
    productName: "HireAI",
    productWordmark: "HIREAI",
    companyName: "Rooman Technologies",
    /** Registered legal name used in footer & legal documents (confirm exact entity before launch) */
    legalEntityName: "Rooman Technologies Limited",
    domain: "hiresolution.ai",
    websiteUrl: "https://hiresolution.ai",
    locationLabel: "HIRESOLUTION.AI · BENGALURU",
    tagline: "Innovate · Integrate · Empower",
    contactEmail: "ceo@rooman.net",
    roomanCorporateUrl:
      process.env.NEXT_PUBLIC_ROOMAN_URL || "https://rooman.com",
    /** Verified on rooman.com/careers (Dec 2026) */
    roomanCareersUrl: "https://rooman.com/careers",
    /** Verified on rooman.com/contact (Dec 2026) */
    headquartersAddress:
      "#30, 12th Main, 1st Stage, Rajajinagar, Bengaluru – 560 010, Karnataka, India",
    phone: "080 6945 1000",
    phoneHref: "tel:+918069451000",
    generalEmail: "hello@rooman.com",
  },

  /** Official Rooman social profiles — verified from the rooman.com footer (Dec 2026) */
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/rooman-technologies/" },
    { label: "X", href: "https://x.com/Rooman_Techno" },
    { label: "Instagram", href: "https://www.instagram.com/rooman_tech/" },
    { label: "YouTube", href: "https://www.youtube.com/channel/UCWkOSkzgi6kYFQn09Q40p3Q" },
    { label: "Facebook", href: "https://www.facebook.com/RoomanTechologies/" },
  ],

  /**
   * External application routes & API endpoints.
   * When unset, internal routes provide validated UI and clear configuration notices
   * without faking backend responses.
   */
  routes: {
    signIn: process.env.NEXT_PUBLIC_HIREAI_SIGNIN_URL || "/signin",
    startFree:
      process.env.NEXT_PUBLIC_HIREAI_SIGNUP_URL || "/contact?intent=start",
    bookDemo: "/contact?intent=demo",
    mockInterviewLaunch: process.env.NEXT_PUBLIC_MOCK_INTERVIEW_URL || "",
    profilerLaunch: process.env.NEXT_PUBLIC_PROFILER_URL || "",
    developerPortal: process.env.NEXT_PUBLIC_DEVELOPER_DOCS_URL || "",
  },

  api: {
    /**
     * Configure NEXT_PUBLIC_CONTACT_API_URL to connect the contact & demo form
     * to a live backend endpoint returning HTTP 2xx JSON.
     */
    contactSubmitEndpoint: process.env.NEXT_PUBLIC_CONTACT_API_URL || "",
    signInEndpoint: process.env.NEXT_PUBLIC_AUTH_API_URL || "",
  },

  /**
   * Approval gates for claims, metrics and optional hero candidate links.
   * Unverified metrics and customer logo strips stay hidden until formally approved.
   */
  approvals: {
    /** Set true only after supporting evidence for 10x / 98% / 50+ is approved */
    showUnverifiedStats: process.env.NEXT_PUBLIC_ENABLE_HIREAI_STATS === "true",
    /** Set true only after explicit customer logo permissions are granted */
    showCustomerLogos:
      process.env.NEXT_PUBLIC_ENABLE_CUSTOMER_LOGOS === "true",
    /** Candidate secondary actions shown only when corresponding services are live */
    showMockInterviewAction: true,
    showProfilerAction: Boolean(process.env.NEXT_PUBLIC_PROFILER_URL),
    /** Legal policy revision date — update once legal team approves publication date */
    legalLastUpdated:
      process.env.NEXT_PUBLIC_LEGAL_LAST_UPDATED ||
      "[Date of approved revision]",
    /** Confirm registered company suffix before production launch */
    legalNameConfirmed: false,
  },
} as const;
