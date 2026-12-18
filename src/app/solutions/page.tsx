import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { SolutionsSection } from "@/components/sections/SolutionsSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { IconCircle } from "@/components/ui/FeatureIconCircle";
import { solutions } from "@/data/solutions";

export const metadata: Metadata = {
  title: "Solutions",
  description: "HireAI for enterprise hiring, campus recruitment, bulk hiring, staffing agencies and growing businesses.",
};

export default function SolutionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="SOLUTIONS"
        titlePrefix="BUILT FOR THE WAY"
        titleHighlight="YOU HIRE."
        description="Whether you run placement drives, hire across departments or fill roles for clients, HireAI gives every candidate the same structured process."
        breadcrumbLabel="Solutions"
      />
      <section aria-label="All solutions" className="px-4 pt-16 sm:px-6">
        <ul className="mx-auto grid max-w-[1200px] gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {solutions.map((s) => (
            <li key={s.id}>
              <Link href={`/solutions/${s.id}`} className="group flex h-full flex-col gap-4 rounded-[30px] border border-[#E4E4E4] bg-white p-6 transition-all hover:-translate-y-1 hover:border-[#F49426]/60">
                <IconCircle icon={s.icon} accent={s.accent} />
                <span className="font-bold text-[#1A1C1E]">{s.title}</span>
                <span className="text-sm text-[#444748]">{s.short}</span>
                <span className="mt-auto inline-flex items-center gap-1 text-sm font-bold text-[#272B69] group-hover:text-[#F49426]">
                  Explore <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <SolutionsSection />
      <FinalCtaSection />
    </>
  );
}
