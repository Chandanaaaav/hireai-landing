import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { LegalDocument } from "@/components/legal/LegalDocument";
import { ActionLink } from "@/components/ui/ActionLink";
import { siteConfig } from "@/config/site";
import type { PolicySection } from "@/data/legal";

export const metadata: Metadata = {
  title: "Data Protection & GDPR",
  description:
    "Candidate privacy rights, consent, data retention and regulatory compliance under GDPR and India's DPDP Act.",
};

const gdprSections: PolicySection[] = [
  {
    number: "1",
    title: "Regulatory Frameworks",
    paragraphs: [
      "HireAI handles personal data in line with the EU General Data Protection Regulation (GDPR) and India's Digital Personal Data Protection Act (DPDP Act), where applicable.",
    ],
  },
  {
    number: "2",
    title: "Lawful Basis for Processing",
    paragraphs: ["HireAI processes personal data on the following legal bases:"],
    bullets: [
      "Contract: processing needed to fulfil our SaaS agreement with the recruiting organisation.",
      "Legitimate interest: platform security and fraud prevention.",
      "Consent: candidates consent to video interview recording when they start an interview.",
    ],
  },
  {
    number: "3",
    title: "Candidate Rights",
    paragraphs: ["Candidates interviewed through HireAI have the right to:"],
    bullets: [
      "Request a copy of their interview recording and transcript.",
      "Ask for deletion of their data, subject to the hiring team's retention policy.",
      "Know who has access to their information.",
      "Object to automated decision-making. Human review is always available.",
    ],
    closing:
      "Subject to applicable law, candidates and users may also ask for inaccurate profile information to be corrected, withdraw consent where processing relies on it, and request restriction of processing or data portability where applicable.",
  },
  {
    number: "4",
    title: "Transparency & Consent in AI Interviews",
    paragraphs: [
      "Candidates should be informed about interview recording, camera and microphone access, live proctoring signals and AI-assisted evaluation before starting an interview or assessment. Proctoring indicators are surfaced solely for authorised human review.",
    ],
  },
  {
    number: "5",
    title: "Data Processing Agreement",
    paragraphs: [
      `Enterprise customers receive a Data Processing Agreement (DPA) setting out our role as a data processor. Contact ${siteConfig.brand.contactEmail} to request one.`,
    ],
  },
  {
    number: "6",
    title: "Data Retention, Residency & International Transfers",
    paragraphs: [
      "Interview recordings and candidate records are retained according to the recruiting organisation's retention policy, typically for 12 months.",
      "Indian customer data stays in the AWS ap-south-1 (India) region by default; a US region (us-east-1) is also available. Data transfers outside the EU use Standard Contractual Clauses (SCCs).",
    ],
  },
  {
    number: "7",
    title: "DPO Contact & Data Protection Requests",
    paragraphs: [
      `Data Protection Officer: ${siteConfig.brand.contactEmail}.`,
      `To exercise privacy rights, request deletion or raise a grievance, contact ${siteConfig.brand.contactEmail}. Requests are reviewed in accordance with applicable data protection laws.`,
    ],
  },
];

export default function GdprPage() {
  return (
    <>
      <PageHeader
        calm
        eyebrow="DATA PROTECTION"
        titlePrefix="GDPR & INDIA"
        titleHighlight="DPDP"
        titleSuffix="RIGHTS."
        description="Information about candidate privacy rights, consent, data retention and how to submit data protection requests."
        breadcrumbLabel="Data Protection"
        actions={
          <ActionLink
            href={`mailto:${siteConfig.brand.contactEmail}?subject=${encodeURIComponent("HireAI Data Protection Request")}`}
            variant="primary"
          >
            Submit a Privacy Request
          </ActionLink>
        }
      />
      <LegalDocument
        lastUpdated={siteConfig.approvals.legalLastUpdated}
        intro={[
          "HireAI supports responsible recruitment data stewardship for candidates, recruiters and enterprise customers across jurisdictions.",
        ]}
        sections={gdprSections}
        showApprovalNotice={false}
      />
    </>
  );
}
