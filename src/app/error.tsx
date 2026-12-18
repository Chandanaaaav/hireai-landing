"use client";

import { useEffect } from "react";
import { RefreshCw } from "lucide-react";
import { ActionLink } from "@/components/ui/ActionLink";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("HireAI route error:", error);
  }, [error]);

  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6">
      <div className="mx-auto max-w-[760px] rounded-[40px] bg-[#1A1C1E] px-6 py-16 sm:px-12 sm:py-20 text-center text-[#FBF8E9]">
        <p className="eyebrow">UNEXPECTED ERROR</p>
        <h1 className="font-display mt-4 text-4xl sm:text-5xl text-[#FBF8E9]">
          SOMETHING WENT <span className="text-[#F49426]">WRONG.</span>
        </h1>
        <p className="mt-5 mx-auto max-w-md text-base text-[#D0D2D4] leading-relaxed">
          An unexpected rendering error occurred. You can retry loading this page or return to the homepage.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F49426] hover:bg-[#E08218] text-[#1A1C1E] font-semibold text-sm sm:text-base min-h-[44px] px-6 py-2.5 transition-colors cursor-pointer"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            <span>Try Again</span>
          </button>
          <ActionLink href="/" variant="outline-light">
            Return Home
          </ActionLink>
        </div>
      </div>
    </section>
  );
}
