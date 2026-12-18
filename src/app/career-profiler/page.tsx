import type { Metadata } from "next";
import { ArrowRight, BarChart3, Brain, Cloud, Compass, Info, Infinity as InfinityIcon, LayoutTemplate, ListChecks, Server, Users } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { ActionLink } from "@/components/ui/ActionLink";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Career Profiler",
  description:
    "Not sure which tech track suits you? Take HireAI's 60-question all-round profiler across six domains in about 40 minutes, or pick the skills you already know. Results are shared with recruiters through Talent Match.",
};

const domains = [
  { icon: Cloud, name: "Cloud", skills: "AWS · GCP · Azure" },
  { icon: Brain, name: "AI / ML", skills: "ML · DL · GenAI" },
  { icon: Server, name: "Backend", skills: "APIs · DBs · Languages" },
  { icon: LayoutTemplate, name: "Frontend", skills: "React · CSS · Performance" },
  { icon: InfinityIcon, name: "DevOps", skills: "CI/CD · Containers · Infra" },
  { icon: BarChart3, name: "Data Science", skills: "Pandas · Stats · Viz" },
];

const modes = [
  {
    icon: Compass,
    bg: "#F9D460",
    title: "All-round (6 domains)",
    detail: "Take the 60-question profiler across six trending domains and see where you are strongest.",
  },
  {
    icon: ListChecks,
    bg: "#7DCA86",
    title: "Pick skills",
    detail: "Choose the specific skills you already know and prove them.",
  },
  {
    icon: Users,
    bg: "#EB9288",
    title: "Get seen by recruiters",
    detail: "Either way, your result is shared with recruiters through HireAI Talent Match. They reach out when there's a fit.",
  },
];

export default function CareerProfilerPage() {
  const launch = siteConfig.routes.profilerLaunch;
  return (
    <>
      <PageHeader
        eyebrow="FOR CANDIDATES · CAREER PROFILER"
        titlePrefix="FIND YOUR TECH TRACK"
        titleHighlight="IN 40 MINUTES."
        description="Don't know which tech track suits you? Take the all-round 60-question profiler across six trending domains, or pick the skills you already know and prove it."
        breadcrumbs={[{ label: "For Candidates", href: "/candidates" }, { label: "Career Profiler" }]}
        actions={
          launch ? (
            <ActionLink href={launch} external variant="primary">
              <span>Start the profiler · 60 questions</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ActionLink>
          ) : (
            <ActionLink href="/mock-interview" variant="primary">
              <span>Practise a mock interview</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ActionLink>
          )
        }
      />
      <section className="px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-[1100px]">
          {!launch && (
            <p role="note" className="mb-8 flex items-start gap-3 rounded-2xl border border-[#F49426]/40 bg-[#FFFCF5] p-4 text-sm text-[#1A1C1E]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#F49426]" aria-hidden="true" />
              The online profiler opens here soon. Meanwhile, you can practise an AI mock interview or read the Candidate Guide.
            </p>
          )}

          <ol className="grid gap-5 md:grid-cols-3">
            {modes.map((s, i) => (
              <li key={s.title} className="rounded-[30px] border border-[#E4E4E4] bg-white p-7">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full" style={{ backgroundColor: s.bg }} aria-hidden="true">
                  <s.icon className="h-5 w-5 text-[#1A1C1E]" />
                </span>
                <h2 className="mt-5 text-xl font-bold text-[#1A1C1E]">
                  {i + 1}. {s.title}
                </h2>
                <p className="mt-2 text-[#444748]">{s.detail}</p>
              </li>
            ))}
          </ol>

          <div className="mt-10 rounded-[30px] border border-[#E4E4E4] bg-white p-7 sm:p-10">
            <p className="eyebrow">All-round profiler</p>
            <h2 className="font-display mt-3 text-3xl text-[#1A1C1E] sm:text-4xl">
              SIX TRENDING <span className="text-[#F49426]">DOMAINS.</span>
            </h2>
            <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-[#444748]">
              60 questions in about 40 minutes, covering:
            </p>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {domains.map((d) => (
                <li key={d.name} className="flex items-start gap-4 rounded-[24px] border border-[#E4E4E4] p-5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F4F6FA] text-[#272B69]" aria-hidden="true">
                    <d.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-[#1A1C1E]">{d.name}</h3>
                    <p className="mt-1 text-sm text-[#444748]">{d.skills}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-6 text-sm text-[#444748]">Results are a starting point for your own research — not a guarantee of a job or salary.</p>
        </div>
      </section>
    </>
  );
}
