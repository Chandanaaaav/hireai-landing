import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { LegalDocument } from "@/components/legal/LegalDocument";
import { termsOfServiceContent } from "@/data/legal";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms governing access to and use of the HireAI recruitment platform by Rooman Technologies Limited.",
};

export default function TermsPage() {
  return (
    <>
      <PageHeader
        calm
        eyebrow={termsOfServiceContent.eyebrow}
        titlePrefix="TERMS OF"
        titleHighlight="SERVICE."
        description="Terms governing access to and use of https://hiresolution.ai/ and its associated recruitment services."
        breadcrumbLabel="Terms of Service"
      />
      <LegalDocument
        lastUpdated={termsOfServiceContent.lastUpdated}
        intro={termsOfServiceContent.intro}
        sections={termsOfServiceContent.sections}
      />
    </>
  );
}
