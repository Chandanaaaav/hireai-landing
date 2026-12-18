import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { ActionLink } from "@/components/ui/ActionLink";
import { faqContent } from "@/data/landing";
import { billingFaqs } from "@/data/pricing";

export const metadata: Metadata = {
  title: "FAQs",
  description: "Answers to common questions about HireAI interviews, evaluation, proctoring, integrations and data protection.",
};

export default function FaqPage() {
  return (
    <>
      <PageHeader
        eyebrow="FAQS"
        titlePrefix="FREQUENTLY ASKED"
        titleHighlight="QUESTIONS."
        description="Short answers about how HireAI works. Can't find yours? Get in touch."
        breadcrumbs={[{ label: "Resources", href: "/resources" }, { label: "FAQs" }]}
        actions={
          <ActionLink href="/contact" variant="secondary">
            Contact us
          </ActionLink>
        }
      />
      <FaqSection items={faqContent.items} showHeader={false} />
      <FaqSection
        id="billing-faq"
        items={billingFaqs}
        eyebrow="PRICING"
        titlePrefix="PLANS &"
        titleHighlight="BILLING."
        description="Starter is free forever. Growth is ₹2,499 a month. Enterprise is tailored to your volume."
      />
      <FinalCtaSection />
    </>
  );
}
