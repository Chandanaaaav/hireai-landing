import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { CandidateSection } from "@/components/sections/CandidateSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { InterviewScreen } from "@/components/product/JourneyScreens";
import { ActionLink } from "@/components/ui/ActionLink";

export const metadata: Metadata = {
  title: "For Candidates",
  description: "Practise an AI mock interview, explore career paths and prepare for a HireAI interview.",
};

const candidateFaqs = [
  { id: "c-install", question: "Do I need to install anything?", answer: "No. You answer in a standard web browser with a camera and microphone." },
  { id: "c-when", question: "When do I take the interview?", answer: "Whenever suits you before the deadline in your invitation. Your link is personal to you." },
  { id: "c-decision", question: "Does AI decide whether I get the job?", answer: "No. The hiring team reviews your answers and makes the decision." },
  { id: "c-monitoring", question: "Will I be monitored?", answer: "Some interviews use proctoring. You'll be told before you start. Any flag is reviewed by a person in context." },
];

export default function CandidatesPage() {
  return (
    <>
      <PageHeader
        eyebrow="FOR CANDIDATES"
        titlePrefix="PREPARE FOR YOUR"
        titleHighlight="NEXT OPPORTUNITY."
        description="Got a HireAI interview link? Here's how to prepare — and how to practise first."
        breadcrumbLabel="For Candidates"
        actions={
          <>
            <ActionLink href="/candidate-guide" variant="primary">
              Read the Candidate Guide
            </ActionLink>
            <ActionLink href="/mock-interview" variant="secondary">
              Practise a mock interview
            </ActionLink>
          </>
        }
        visual={
          <div className="mx-auto max-w-md">
            <InterviewScreen />
          </div>
        }
      />
      <div className="pt-6">
        <CandidateSection />
      </div>
      <FaqSection id="candidate-faq" items={candidateFaqs} />
    </>
  );
}
