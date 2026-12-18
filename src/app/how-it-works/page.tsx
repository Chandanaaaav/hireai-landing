import type { Metadata } from "next";
import { ArrowDown, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { JourneyExperience } from "@/components/sections/JourneyExperience";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { ActionLink } from "@/components/ui/ActionLink";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "How It Works",
  description: "Follow a Data Analyst hire through HireAI: create the role, invite candidates, interview, evaluate, compare and shortlist.",
};

export default function HowItWorksPage() {
  return (
    <>
      <PageHeader
        eyebrow="HOW IT WORKS"
        titlePrefix="FROM JOB POST TO SHORTLIST"
        titleHighlight="IN FOUR STEPS."
        description="Walk through a complete Data Analyst hire in the 3D journey below, then see the four steps your team follows every time."
        breadcrumbLabel="How It Works"
        actions={
          <>
            <ActionLink href="#journey" variant="primary">
              <span>Start the journey</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </ActionLink>
            <ActionLink href={siteConfig.routes.startFree} variant="secondary">
              <span>Start for Free</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ActionLink>
          </>
        }
      />
      <div className="mt-16">
        <JourneyExperience />
      </div>
      <HowItWorksSection />
      <FinalCtaSection />
    </>
  );
}
