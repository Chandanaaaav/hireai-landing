import type { Metadata } from "next";
import { ArrowRight, Headphones } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { PricingPlans } from "@/components/sections/PricingPlans";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { ActionLink } from "@/components/ui/ActionLink";
import { siteConfig } from "@/config/site";
import { billingFaqs } from "@/data/pricing";

export const metadata: Metadata = {
  title: "Pricing",
  description: "HireAI pricing: Starter is free forever, Growth is ₹2,499 a month for 100 interviews, and Enterprise is custom with unlimited interviews.",
};

export default function PricingPage() {
  return (
    <>
      <PageHeader
        eyebrow="PRICING"
        titlePrefix="A PLAN FOR"
        titleHighlight="EVERY HIRING TEAM."
        description="Simple, transparent pricing. Start free and scale as you grow."
        breadcrumbLabel="Pricing"
        actions={
          <>
            <ActionLink href={siteConfig.routes.startFree} variant="primary">
              <span>Start for Free</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ActionLink>
            <ActionLink href="/contact?intent=enterprise" variant="secondary">
              Contact Sales
            </ActionLink>
          </>
        }
      />
      <PricingPlans />

      <section className="px-4 sm:px-6">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 rounded-[30px] bg-[#FBF8E9] p-7 sm:flex-row sm:items-center sm:p-10">
          <div className="flex items-start gap-4">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F49426]" aria-hidden="true">
              <Headphones className="h-5 w-5 text-[#1A1C1E]" />
            </span>
            <div>
              <h2 className="text-2xl font-bold text-[#1A1C1E]">Talk to sales</h2>
              <p className="mt-1 text-[#444748]">Campus drives, large volumes or several departments? We&apos;ll put together a plan with you.</p>
            </div>
          </div>
          <ActionLink href="/contact?intent=enterprise" variant="dark">
            Contact Sales
          </ActionLink>
        </div>
      </section>

      <FaqSection
        id="billing-faq"
        items={billingFaqs}
        eyebrow="BILLING"
        titlePrefix="BILLING"
        titleHighlight="QUESTIONS."
        description="Plans, limits, invoices and what's included. Starter is free forever; Growth is ₹2,499 a month."
      />
      <FinalCtaSection />
    </>
  );
}
