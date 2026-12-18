import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { IconCircle } from "@/components/ui/FeatureIconCircle";
import { LegalDocument } from "@/components/legal/LegalDocument";
import { ActionLink } from "@/components/ui/ActionLink";
import { siteConfig } from "@/config/site";
import { securityContent } from "@/data/landing";
import { securityDetailsSections } from "@/data/legal";

export const metadata: Metadata = {
  title: "Security and Compliance",
  description:
    "HireAI security: TLS 1.3 in transit, AES-256 at rest including videos, RBAC, audit logging, India or US data residency, AWS multi-region failover and 72-hour breach notification.",
};

export default function SecurityPage() {
  return (
    <>
      <PageHeader
        eyebrow="SECURITY"
        titlePrefix="PROTECTING"
        titleHighlight="CANDIDATE DATA."
        description="Our security approach is designed to safeguard personal information, interview recordings, assessment results and recruitment activities."
        breadcrumbs={[{ label: "Resources", href: "/resources" }, { label: "Security" }]}
        actions={
          <ActionLink
            href={`mailto:${siteConfig.brand.contactEmail}?subject=${encodeURIComponent("HireAI Security Enquiry")}`}
            variant="primary"
          >
            Report a Vulnerability or Ask Security
          </ActionLink>
        }
      />

      <section className="pt-12 pb-4 px-4 sm:px-6">
        <div className="mx-auto max-w-[1200px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {securityContent.cards.map((card) => (
            <article
              key={card.id}
              className="rounded-[30px] border border-[#E4E4E4] bg-white p-7"
            >
              <IconCircle icon={card.icon} accent="orange" />
              <h2 className="mt-5 text-lg font-bold text-[#1A1C1E]">
                {card.title}
              </h2>
              <p className="mt-2 text-sm text-[#444748] leading-relaxed">
                {card.plain}
              </p>
            </article>
          ))}
        </div>
      </section>

      <LegalDocument
        lastUpdated={siteConfig.approvals.legalLastUpdated}
        intro={[
          "At HireAI, protecting candidate information and organisational data is a core priority. Your data is protected by enterprise-grade security at every layer. Below is an overview of our technical and organisational safeguards.",
        ]}
        sections={securityDetailsSections}
        showApprovalNotice={false}
      />
    </>
  );
}
