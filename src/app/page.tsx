import { CinematicStage } from "@/components/cinema/CinematicStage";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { SolutionsSection } from "@/components/sections/SolutionsSection";
import { IntegrationsSection } from "@/components/sections/IntegrationsSection";
import { AboutRoomanSection } from "@/components/sections/AboutRoomanSection";
import { SecuritySection } from "@/components/sections/SecuritySection";
import { CandidateSection } from "@/components/sections/CandidateSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { SectionTransition } from "@/components/ui/motion";

export default function HomePage() {
  return (
    <>
      {/* 01-08: Photorealistic Recruiter Hero, Interactive ID Card, Laptop Dive & 8-Chapter Story */}
      <CinematicStage />

      {/* Light Rooman-Branded Platform Exploration */}
      {/* Each section rises over the previous one as a tilted 3D panel (scroll-linked) */}
      <SectionTransition enter={false}>
        <FeaturesSection scope="home" />
      </SectionTransition>
      <SectionTransition>
        <SolutionsSection />
      </SectionTransition>
      <SectionTransition>
        <IntegrationsSection />
      </SectionTransition>
      <SectionTransition>
        <AboutRoomanSection />
      </SectionTransition>
      <SectionTransition>
        <SecuritySection />
      </SectionTransition>
      <SectionTransition>
        <CandidateSection />
      </SectionTransition>
      <SectionTransition>
        <FaqSection />
      </SectionTransition>
      <SectionTransition exit={false}>
        <FinalCtaSection />
      </SectionTransition>
    </>
  );
}
