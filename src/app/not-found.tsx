import { ArrowLeft } from "lucide-react";
import { ActionLink } from "@/components/ui/ActionLink";

export default function NotFoundPage() {
  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6">
      <div className="mx-auto max-w-[760px] rounded-[40px] bg-[#EFEFEF] px-6 py-16 sm:px-12 sm:py-20 text-center">
        <p className="eyebrow">404 · PAGE NOT FOUND</p>
        <h1 className="font-display mt-4 text-4xl sm:text-6xl text-[#1A1C1E]">
          PAGE <span className="text-[#F49426]">NOT</span> FOUND.
        </h1>
        <p className="mt-5 mx-auto max-w-md text-base text-[#444748] leading-relaxed">
          The page you requested could not be found. Return to the HireAI homepage or explore platform features.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <ActionLink href="/" variant="primary">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </ActionLink>
          <ActionLink href="/features" variant="secondary">
            Explore Features
          </ActionLink>
        </div>
      </div>
    </section>
  );
}
