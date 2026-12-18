import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { ActionLink } from "@/components/ui/ActionLink";
import { FocusGallery } from "@/components/three/FocusGallery";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Explore HireAI: AI-assisted candidate evaluation, browser video interviews, proctoring, transcription, shortlisting, assessments and more.",
};

export default function FeaturesPage() {
  return (
    <>
      <PageHeader
        eyebrow="PLATFORM FEATURES"
        titlePrefix="EVERYTHING YOU NEED"
        titleHighlight="TO HIRE SMARTER."
        description="Manage interviews, assessments and candidate evaluations in one recruitment platform. Pick a feature to see it working."
        breadcrumbLabel="Features"
        actions={
          <>
            <ActionLink href={siteConfig.routes.startFree} variant="primary">
              <span>Start for Free</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ActionLink>
            <ActionLink href={siteConfig.routes.bookDemo} variant="secondary">
              Request a Demo
            </ActionLink>
          </>
        }
        visual={
          <FocusGallery
            panelKey="evaluation:ananya"
            fallbackPreview="evaluation"
            label="An evaluation report panel brought forward from a curved wall of recruitment screens."
            caption="Click any screen to preview it · demo data"
          />
        }
      />
      <FeaturesSection scope="all" showHeader={false} />
      <FinalCtaSection />
    </>
  );
}
