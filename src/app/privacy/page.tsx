import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { LegalDocument } from "@/components/legal/LegalDocument";
import { privacyPolicyContent } from "@/data/legal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How HireAI and Rooman Technologies collect, process, store and protect personal information.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        calm
        eyebrow={privacyPolicyContent.eyebrow}
        titlePrefix="PRIVACY"
        titleHighlight="POLICY."
        description="How HireAI collects, uses, stores and protects personal information across interviews, assessments and website visits."
        breadcrumbLabel="Privacy Policy"
      />
      <LegalDocument
        lastUpdated={privacyPolicyContent.lastUpdated}
        intro={privacyPolicyContent.intro}
        sections={privacyPolicyContent.sections}
      />
    </>
  );
}
