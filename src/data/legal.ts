import { siteConfig } from "@/config/site";

export interface PolicySection {
  number: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  closing?: string;
}

export const privacyPolicyContent = {
  title: "Privacy Policy",
  eyebrow: "LEGAL & PRIVACY",
  lastUpdated: siteConfig.approvals.legalLastUpdated,
  intro: [
    'HireAI, a product of Rooman Technologies ("HireAI", "we", "us" or "our"), is committed to respecting your privacy and protecting your personal information.',
    "HireAI is an AI-powered recruitment platform designed to simplify recruitment through candidate screening, online assessments, interviews and structured evaluation. We recognise the importance of protecting the information entrusted to us by candidates, recruiters, organisations and website visitors.",
    "This Privacy Policy describes how we collect, use, process, store, disclose and protect personal information obtained through our website, https://hiresolution.ai/, and associated recruitment services.",
  ],
  sections: [
    {
      number: "1",
      title: "Purpose of Collecting and Processing Information",
      paragraphs: [
        "We collect and process personal information for the following purposes:",
      ],
      bullets: [
        "To enable users to access and use the HireAI platform.",
        "To facilitate job applications and recruitment activities.",
        "To conduct online interviews and candidate assessments.",
        "To generate AI-assisted evaluation scores, feedback and candidate reports.",
        "To support recruiters in candidate shortlisting and hiring decisions.",
        "To send interview invitations, notifications and recruitment-related communications.",
        "To respond to user enquiries, feedback and complaints.",
        "To maintain platform security, performance and operational records.",
        "To comply with applicable legal and regulatory obligations.",
      ],
      closing:
        "Personal information is processed in accordance with applicable data protection requirements and the relevant legal grounds for processing.",
    },
    {
      number: "2",
      title: "Information We Collect",
      paragraphs: [
        "Information Provided Directly to Us: When you register on HireAI, apply for a job or participate in recruitment activities, we may collect information that you voluntarily provide, including name, email address, phone number, resume, educational qualifications, skills, professional experience, account details, job application details, assessment submissions and support requests.",
        "Interview and Assessment Information: As part of the recruitment process, HireAI may collect and generate interview video and audio recordings, candidate responses and interview transcripts, assessment submissions and results, AI-generated evaluation scores and feedback, and candidate performance reports.",
        "Proctoring Information: During monitored interviews and assessments, HireAI may collect proctoring information, including face detection events, gaze-tracking signals, browser tab-switch activities and other supported interview integrity indicators intended to support assessment integrity and authorised recruiter review.",
        "Information Collected Automatically: When you access or use HireAI, technical and usage information may be collected automatically, including IP address, browser and device information, pages visited, interaction patterns, performance metrics, error logs and information collected through cookies and similar technologies where applicable.",
      ],
    },
    {
      number: "3",
      title: "Consent and User Permissions",
      paragraphs: [
        "HireAI recognises the importance of transparency when collecting candidate information during recruitment activities.",
        "Candidates should be informed about the purpose of interview recording, camera and microphone access, assessment monitoring and AI-assisted evaluation before participating in the relevant recruitment activities.",
        "Where consent is required, it will be obtained in accordance with applicable data protection laws. Users may withdraw their consent through the designated privacy request process, subject to applicable legal requirements.",
      ],
    },
    {
      number: "4",
      title: "Artificial Intelligence and Candidate Evaluation",
      paragraphs: [
        "HireAI uses artificial intelligence to support recruitment activities, including candidate assessment, interview transcription, resume processing and structured evaluation.",
        "AI-generated scores, feedback and reports are intended to assist authorised recruitment teams in evaluating candidates against relevant job and assessment criteria.",
        "Proctoring indicators should not be treated as conclusive evidence of misconduct without appropriate review.",
        "Information regarding the use of candidate data for AI model training, automated decision-making and available human review mechanisms will be disclosed in accordance with the platform's approved data processing practices.",
      ],
    },
    {
      number: "5",
      title: "Use and Disclosure of Personal Information",
      paragraphs: [
        "Personal information collected through HireAI is used to provide recruitment services, maintain platform functionality and support authorised hiring activities. HireAI does not sell personal information to third parties.",
        "Where necessary to provide our services, personal information may be disclosed to:",
      ],
      bullets: [
        "Authorised recruiters, hiring managers and recruiting organisations.",
        "Cloud infrastructure and storage providers.",
        "AI, transcription and assessment service providers.",
        "Communication and notification service providers.",
        "Supported third-party integrations.",
        "Government or regulatory authorities where disclosure is required by law.",
      ],
      closing:
        "Such disclosures are subject to applicable data protection requirements and appropriate contractual safeguards.",
    },
    {
      number: "6",
      title: "International Data Transfers",
      paragraphs: [
        "Depending on the location of our infrastructure and service providers, personal information may be stored or processed outside the country in which it was collected.",
        "Where international transfers occur, appropriate safeguards will be applied in accordance with applicable privacy and data protection laws.",
      ],
    },
    {
      number: "7",
      title: "Safeguarding Your Information",
      paragraphs: [
        "HireAI is committed to maintaining appropriate technical and organisational measures designed to protect personal information against unauthorised access, disclosure, alteration, misuse or loss. Our stated security measures include:",
      ],
      bullets: [
        "AES-256 encryption for data at rest.",
        "TLS encryption for data in transit.",
        "AWS cloud infrastructure.",
        "Customer data isolation.",
        "Role-based access controls.",
      ],
      closing:
        "While reasonable measures are taken to protect personal information, no method of electronic transmission or storage can be guaranteed to be completely secure.",
    },
    {
      number: "8",
      title: "Data Retention",
      paragraphs: [
        "Personal information is retained for as long as necessary to fulfil the purposes for which it was collected, subject to applicable legal, operational and contractual requirements. Factors include the duration of the relationship with the recruiting organisation, assessment requirements, organisational retention policies, legal obligations and security record-keeping.",
        "Interview recordings and candidate information are generally retained according to the recruiting organisation's retention policy, typically for 12 months.",
        "Candidates may request deletion of their personal information by contacting ceo@rooman.net, subject to applicable legal and contractual requirements.",
      ],
    },
    {
      number: "9",
      title: "Cookies and Similar Technologies",
      paragraphs: [
        "HireAI may use cookies and similar technologies to support website functionality, user authentication, session management, preferences and platform performance.",
        "Users may manage certain cookie preferences through their browser settings or available website controls. Disabling essential cookies may affect the functionality of certain platform services.",
      ],
    },
    {
      number: "10",
      title: "Your Privacy Rights",
      paragraphs: [
        "Subject to applicable data protection laws, individuals may have rights relating to the processing of their personal information, including:",
      ],
      bullets: [
        "The right to access personal information.",
        "The right to correct inaccurate or incomplete information.",
        "The right to request deletion of personal information.",
        "The right to withdraw consent, where applicable.",
        "The right to restrict or object to certain processing activities, where applicable.",
        "The right to data portability, where applicable.",
        "The right to raise privacy-related grievances.",
      ],
      closing:
        "HireAI will address applicable privacy rights under relevant data protection frameworks, including the General Data Protection Regulation (GDPR) and India's Digital Personal Data Protection Act (DPDP Act), where applicable.",
    },
    {
      number: "11",
      title: "Communication Preferences",
      paragraphs: [
        "HireAI may send users recruitment-related communications, interview invitations, account notifications and service updates.",
        "Where promotional communications are provided, users may unsubscribe through the available unsubscribe option or by contacting the designated support team. Essential account and recruitment-related communications may continue where necessary to provide the requested services.",
      ],
    },
    {
      number: "12",
      title: "Changes to This Privacy Policy",
      paragraphs: [
        "HireAI reserves the right to update this Privacy Policy to reflect changes in platform functionality, data processing practices or applicable legal requirements. The updated Privacy Policy will be published on our website with the revised update date.",
      ],
    },
    {
      number: "13",
      title: "Contact Us",
      paragraphs: [
        "If you have any questions, concerns or requests regarding this Privacy Policy or the processing of your personal information, please contact Rooman Technologies (Product: HireAI) at ceo@rooman.net.",
        "Privacy-related requests and grievances will be handled in accordance with applicable data protection requirements.",
      ],
    },
  ] satisfies PolicySection[],
};

export const termsOfServiceContent = {
  title: "Terms of Service",
  eyebrow: "LEGAL & TERMS",
  lastUpdated: siteConfig.approvals.legalLastUpdated,
  intro: [
    'Welcome to HireAI, a product of Rooman Technologies Limited. These Terms of Service ("Terms") govern your access to and use of the HireAI website, https://hiresolution.ai/, and its associated recruitment services.',
    "By accessing or using HireAI, you agree to comply with these Terms and applicable laws.",
  ],
  sections: [
    {
      number: "1",
      title: "Acceptance of Terms",
      paragraphs: [
        "These Terms apply to all users of HireAI, including candidates, recruiters, hiring managers, administrators, organisations and website visitors. By registering an account, accessing the platform or using its services, you agree to be bound by these Terms.",
        "If you use HireAI on behalf of an organisation, you confirm that you are authorised to act on behalf of that organisation. If you do not agree with these Terms, please refrain from using the platform.",
      ],
    },
    {
      number: "2",
      title: "Service Description",
      paragraphs: [
        "HireAI is a Software-as-a-Service (SaaS) recruitment platform designed to simplify and support recruitment activities through artificial intelligence and automation, including AI-powered video interviews, candidate evaluation, resume parsing, online assessments, live proctoring, scheduling and recruitment workflows.",
        "The availability of specific features may depend on the selected subscription plan and platform configuration.",
      ],
    },
    {
      number: "3",
      title: "User Accounts and Responsibilities",
      paragraphs: [
        "Users are responsible for providing accurate registration details, maintaining credential confidentiality, using the platform solely for authorised purposes and promptly reporting suspected security incidents. Organisations are responsible for managing user access permissions in accordance with applicable laws.",
      ],
    },
    {
      number: "4",
      title: "Recruiter and Employer Responsibilities",
      paragraphs: [
        "Recruiters and organisations using HireAI must provide accurate job descriptions, conduct fair and lawful recruitment practices without discrimination, obtain necessary candidate permissions, protect candidate data and review AI-generated evaluations and proctoring flags before making hiring decisions. Final recruitment, selection and employment decisions remain the responsibility of the recruiting organisation.",
      ],
    },
    {
      number: "5",
      title: "Candidate Responsibilities",
      paragraphs: [
        "Candidates using HireAI are expected to provide accurate information, follow interview and assessment instructions, complete assessments honestly and independently, avoid impersonation or unauthorised assistance, and protect personal invitation links. Participation in an interview or assessment does not guarantee employment, selection or a job offer.",
      ],
    },
    {
      number: "6",
      title: "Artificial Intelligence and Automated Evaluation",
      paragraphs: [
        "HireAI uses artificial intelligence to assist with interview evaluation, candidate scoring, transcription, resume processing and recruitment activities. AI-generated scores, recommendations and reports are intended to support recruitment teams and may not always be complete or accurate.",
        "Proctoring indicators are intended to identify potential assessment integrity concerns and should not be treated as conclusive evidence of misconduct without appropriate review. Recruiters are responsible for exercising professional judgement when making hiring decisions.",
      ],
    },
    {
      number: "7",
      title: "Acceptable Use",
      paragraphs: [
        "Users must not use HireAI for unlawful or discriminatory recruitment, provide misleading information, access another user's account without authorisation, interfere with platform security, attempt reverse engineering, manipulate AI scoring or proctoring mechanisms, upload malicious software or misuse candidate information. Violations may result in suspension or termination of access.",
      ],
    },
    {
      number: "8",
      title: "Subscription, Payments and Billing",
      paragraphs: [
        "HireAI may offer free and paid subscription plans with different features, interview limits and usage allowances. Paid subscriptions may be billed monthly or annually depending on the selected plan. Cancellation takes effect at the end of the current billing period, subject to the applicable subscription agreement.",
        "Pricing, applicable taxes, renewal conditions, additional usage charges, cancellation and refund terms must be communicated to customers before purchase.",
      ],
    },
    {
      number: "9",
      title: "Privacy and Data Protection",
      paragraphs: [
        "The collection, use, processing and protection of personal information are governed by the HireAI Privacy Policy. Recruiting organisations are responsible for ensuring their use of candidate information complies with applicable data protection and employment laws.",
      ],
    },
    {
      number: "10",
      title: "Intellectual Property Rights",
      paragraphs: [
        "The HireAI platform, including its software, branding, website content, designs and proprietary technology, is protected by applicable intellectual property laws. Ownership remains with Rooman Technologies Limited or its respective licensors.",
      ],
    },
    {
      number: "11",
      title: "User-Provided Content and Candidate Information",
      paragraphs: [
        "Users retain their applicable rights in information and content submitted through the platform and authorise HireAI to process such information as necessary to provide the requested recruitment services, subject to the Privacy Policy and applicable agreements.",
      ],
    },
    {
      number: "12",
      title: "Third-Party Services and Integrations",
      paragraphs: [
        "HireAI may integrate with third-party services for cloud storage, artificial intelligence, communication and interview scheduling. Use of certain third-party services may be subject to their respective terms and privacy policies.",
      ],
    },
    {
      number: "13",
      title: "Service Availability and Modifications",
      paragraphs: [
        "HireAI aims to provide reliable access to its recruitment services, though temporary interruptions may occur due to maintenance or circumstances beyond reasonable control. Any applicable service availability commitments will be governed by the relevant subscription agreement or Service Level Agreement (SLA).",
      ],
    },
    {
      number: "14",
      title: "Account Suspension and Termination",
      paragraphs: [
        "HireAI may restrict, suspend or terminate access in cases involving violation of these Terms, unauthorised use, security threats or failure to comply with payment obligations, handled in accordance with applicable contractual obligations and laws.",
      ],
    },
    {
      number: "15",
      title: "Limitation of Liability",
      paragraphs: [
        'To the extent permitted by applicable law, the platform is provided on an "as is" and "as available" basis, subject to any express commitments in applicable service agreements. HireAI does not guarantee that AI-generated evaluations will be suitable for every recruitment requirement, and recruiting organisations remain responsible for final hiring decisions.',
      ],
    },
    {
      number: "16",
      title: "Governing Law and Jurisdiction",
      paragraphs: [
        "These Terms are governed by the applicable laws of India. Subject to mandatory legal rights, disputes arising from the use of HireAI shall be subject to the jurisdiction of competent courts in Bengaluru, Karnataka, India.",
      ],
    },
    {
      number: "17",
      title: "Changes to These Terms",
      paragraphs: [
        "HireAI may revise these Terms to reflect changes in platform functionality, business operations or applicable legal requirements. Updated Terms will be published on the HireAI website with the revised effective date.",
      ],
    },
    {
      number: "18",
      title: "Contact Us",
      paragraphs: [
        "For questions, concerns or requests regarding these Terms of Service, please contact Rooman Technologies Limited (Product: HireAI) via email at ceo@rooman.net.",
      ],
    },
  ] satisfies PolicySection[],
};

export const securityDetailsSections: PolicySection[] = [
  {
    number: "1",
    title: "Data Protection",
    paragraphs: ["HireAI's data protection measures include:"],
    bullets: [
      "Encryption at rest: AES-256 for all stored data, including interview videos.",
      "Encryption in transit: TLS 1.3 for all API and media traffic.",
      "Access control: role-based access control (RBAC) with least-privilege defaults.",
      "Audit logging: every action is tracked with the actor, a timestamp and its context.",
      "Data residency: India (ap-south-1) or US (us-east-1) regions are available.",
    ],
  },
  {
    number: "2",
    title: "Infrastructure and Platform Security",
    paragraphs: [
      "HireAI runs on AWS with multi-region failover. All services are deployed through infrastructure-as-code (AWS CloudFormation) with zero-downtime rollouts.",
      "Regular penetration testing and vulnerability scans keep the platform hardened.",
    ],
  },
  {
    number: "3",
    title: "Access Management",
    paragraphs: [
      "Access to sensitive recruitment information is restricted based on assigned roles and authorised business requirements. HireAI supports role-based permissions for Administrators, Recruiters, Hiring Managers and Viewers, with least-privilege defaults.",
    ],
  },
  {
    number: "4",
    title: "Candidate Data Protection",
    paragraphs: [
      "Candidate resumes, interview recordings, assessment responses and evaluation reports are handled in accordance with applicable privacy requirements and organisational data retention policies. Data is isolated per customer, and access to candidate information is restricted to authorised users and relevant service providers.",
    ],
  },
  {
    number: "5",
    title: "Incident Response",
    paragraphs: [
      "The platform is monitored 24×7 with automated alerts. Customers are notified within 72 hours of any confirmed breach affecting their data, in line with GDPR and India's DPDP Act requirements.",
    ],
  },
  {
    number: "6",
    title: "Business Continuity and Disaster Recovery",
    paragraphs: [
      "Multi-region failover on AWS, together with backup and recovery procedures, is intended to minimise service interruptions and protect recruitment information against unexpected system failures.",
    ],
  },
  {
    number: "7",
    title: "Privacy and Regulatory Compliance",
    paragraphs: [
      "HireAI is committed to protecting personal information in accordance with applicable data protection laws and regulatory requirements, including the General Data Protection Regulation (GDPR) and India's Digital Personal Data Protection Act (DPDP Act), where applicable.",
    ],
  },
  {
    number: "8",
    title: "Report a Security Vulnerability",
    paragraphs: [
      "Security researchers can report vulnerabilities in the HireAI platform to ceo@rooman.net. We acknowledge all reports within 48 hours.",
    ],
  },
];
