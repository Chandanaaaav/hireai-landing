import type { Metadata } from "next";
import { ArrowRight, Briefcase, Info, MapPin } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { ActionLink } from "@/components/ui/ActionLink";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Open Jobs & Careers",
  description:
    "Preview how organisations publish openings on a HireAI branded careers page, and enquire about careers at Rooman Technologies.",
};

const sampleOpenings = [
  {
    id: "sample-1",
    title: "Senior Full-Stack Engineer (Sample Listing)",
    department: "Engineering",
    location: "Bengaluru · Hybrid",
    type: "Full-time",
  },
  {
    id: "sample-2",
    title: "AI Evaluation Systems Engineer (Sample Listing)",
    department: "Applied AI",
    location: "Bengaluru · On-site",
    type: "Full-time",
  },
  {
    id: "sample-3",
    title: "Enterprise Customer Success Specialist (Sample Listing)",
    department: "Customer Operations",
    location: "Bengaluru / Remote",
    type: "Full-time",
  },
];

/** Open roles at Rooman, as listed on hiresolution.ai/careers */
const roomanRoles = [
  { title: "AI Engineer", department: "Development", level: "Mid-level", type: "Full-time" },
  { title: "Software Developer", department: "Engineering", level: "Mid-level", type: "Full-time" },
  { title: "Cybersecurity Engineer", department: "Information Security", level: "Entry", type: "Full-time" },
];

export default function JobsPage() {
  return (
    <>
      <PageHeader
        eyebrow="FOR CANDIDATES · EXPLORE JOBS"
        titlePrefix="EXPLORE"
        titleHighlight="JOBS."
        description="Companies using HireAI publish open roles on their own branded careers pages. Live openings appear here once connected."
        breadcrumbs={[{ label: "For Candidates", href: "/candidates" }, { label: "Explore Jobs" }]}
        actions={
          <ActionLink href="/contact?intent=careers" variant="primary">
            <span>Enquire About Open Roles</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ActionLink>
        }
      />

      <section id="careers" className="py-12 sm:py-16 px-4 sm:px-6">
        <div className="mx-auto max-w-[1000px]">
          <div
            role="note"
            className="mb-8 flex items-start gap-3 rounded-2xl border border-[#E4E4E4] bg-[#F4F6FA] p-4 text-xs sm:text-sm text-[#444748]"
          >
            <Info className="h-4 w-4 shrink-0 text-[#272B69] mt-0.5" aria-hidden="true" />
            <p>
              <strong>Illustrative Careers Feed:</strong> Live job requisitions load once connected to an organisation&apos;s HireAI ATS backend. The sample listings below illustrate the branded careers page structure.
            </p>
          </div>

          <div className="space-y-4">
            {sampleOpenings.map((job) => (
              <article
                key={job.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-[30px] border border-[#E4E4E4] bg-white p-6 sm:p-7"
              >
                <div>
                  <span className="rounded-full bg-[#FFFCF5] border border-[#E4E4E4] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#272B69]">
                    {job.department}
                  </span>
                  <h2 className="mt-3 text-xl font-bold text-[#1A1C1E]">
                    {job.title}
                  </h2>
                  <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-[#444748]">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 text-[#F49426]" aria-hidden="true" />
                      {job.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Briefcase className="h-4 w-4 text-[#272B69]" aria-hidden="true" />
                      {job.type}
                    </span>
                  </div>
                </div>

                <ActionLink href="/contact?intent=careers" variant="secondary">
                  Apply / Enquire
                </ActionLink>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="careers-at-rooman" aria-labelledby="careers-at-rooman-h" className="scroll-mt-28 pb-12 sm:pb-16 px-4 sm:px-6">
        <div className="mx-auto max-w-[1000px] rounded-[30px] border border-[#E4E4E4] bg-white p-7 sm:p-10">
          <p className="eyebrow">Careers at Rooman</p>
          <h2 id="careers-at-rooman-h" className="font-display mt-3 text-3xl text-[#1A1C1E] sm:text-4xl">
            JOIN THE TEAM BEHIND <span className="text-[#F49426]">HIREAI.</span>
          </h2>
          <p className="mt-4 max-w-[70ch] text-base leading-relaxed text-[#444748]">
            At Rooman, we&apos;re on a mission to make India the skill capital of the world. HireAI is our flagship product, helping 500+ companies hire smarter. We&apos;re hiring interns and engineers across product, AI/ML, cloud and full-stack development.
          </p>

          <ul className="mt-8 divide-y divide-[#E4E4E4] border-y border-[#E4E4E4]">
            {roomanRoles.map((role) => (
              <li key={role.title} className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-lg font-bold text-[#1A1C1E]">{role.title}</h3>
                  <p className="mt-1 text-sm text-[#444748]">
                    {role.department} · {role.level} · {role.type}
                  </p>
                </div>
                <ActionLink href="/contact?intent=careers" variant="secondary">
                  <span>Apply</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ActionLink>
              </li>
            ))}
          </ul>

          <p className="mt-6 text-sm text-[#444748]">
            More openings across Rooman Technologies are posted at{" "}
            <a
              href={siteConfig.brand.roomanCareersUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#272B69] underline underline-offset-4"
            >
              rooman.com/careers
            </a>
            .
          </p>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
