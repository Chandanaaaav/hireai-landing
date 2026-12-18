import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Code2, FileQuestion, GraduationCap, LifeBuoy, Newspaper, Route, ShieldCheck, Video } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Resources",
  description: "Recruitment guides, interview preparation, product documentation and FAQs for HireAI.",
};

const groups = [
  {
    id: "recruitment-guides",
    title: "Recruitment guides",
    bg: "#F9D460",
    items: [
      { icon: Route, title: "From job post to shortlist", detail: "The four-step HireAI workflow, explained.", href: "/how-it-works" },
      { icon: GraduationCap, title: "Running a campus drive", detail: "Assessments and invitations for student cohorts.", href: "/solutions/campus-recruitment" },
      { icon: BookOpen, title: "Hiring at volume", detail: "Structure large candidate pools.", href: "/solutions/bulk-hiring" },
    ],
  },
  {
    id: "interview-preparation",
    title: "Interview preparation",
    bg: "#7DCA86",
    items: [
      { icon: BookOpen, title: "Candidate Guide", detail: "Camera, microphone, recording and monitoring.", href: "/candidate-guide" },
      { icon: Video, title: "AI Mock Interview", detail: "Practise answering interview questions.", href: "/mock-interview" },
      { icon: Route, title: "Career Profiler", detail: "Explore suitable career paths.", href: "/career-profiler" },
    ],
  },
  {
    id: "documentation",
    title: "Product documentation",
    bg: "#EB9288",
    items: [
      { icon: LifeBuoy, title: "Help Centre", detail: "Guides for recruiters and admins.", href: "/help" },
      { icon: Code2, title: "API documentation", detail: "REST API, MCP Server, API keys and webhooks.", href: "/developers" },
      { icon: ShieldCheck, title: "Security", detail: "How candidate data is protected.", href: "/security" },
    ],
  },
];

/** Upcoming articles, as listed on hiresolution.ai/blog */
const upcomingArticles = [
  { category: "AI", month: "April 2026", title: "The future of AI-powered interviews" },
  { category: "Best Practices", month: "March 2026", title: "How proctoring improves interview integrity" },
  { category: "Hiring", month: "February 2026", title: "Bulk hiring playbook for campus recruitment" },
  { category: "Product", month: "January 2026", title: "Reducing time-to-hire with automation" },
];

export default function ResourcesPage() {
  return (
    <>
      <PageHeader
        eyebrow="RESOURCES"
        titlePrefix="GUIDES, ANSWERS"
        titleHighlight="AND DOCUMENTATION."
        description="Everything recruiters, candidates and developers need to get the most out of HireAI."
        breadcrumbLabel="Resources"
      />

      <div className="space-y-14 px-4 py-16 sm:px-6">
        {groups.map((g) => (
          <section key={g.id} id={g.id} aria-labelledby={`${g.id}-h`} className="mx-auto max-w-[1200px]">
            <h2 id={`${g.id}-h`} className="flex items-center gap-3 text-2xl font-bold text-[#1A1C1E]">
              <span className="h-3 w-3 rounded-full" style={{ backgroundColor: g.bg }} aria-hidden="true" />
              {g.title}
            </h2>
            <ul className="mt-5 grid gap-4 md:grid-cols-3">
              {g.items.map((it) => (
                <li key={it.href}>
                  <Link href={it.href} className="group flex h-full items-start gap-4 rounded-[30px] border border-[#E4E4E4] bg-white p-6 transition-all hover:-translate-y-1 hover:border-[#F49426]/60">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full" style={{ backgroundColor: g.bg }} aria-hidden="true">
                      <it.icon className="h-5 w-5 text-[#1A1C1E]" />
                    </span>
                    <span>
                      <span className="block font-bold text-[#1A1C1E]">{it.title}</span>
                      <span className="mt-1 block text-sm text-[#444748]">{it.detail}</span>
                      <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-[#272B69] group-hover:text-[#F49426]">
                        Open <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <section id="faqs" aria-labelledby="faqs-h" className="mx-auto max-w-[1200px]">
          <Link href="/faq" className="group flex flex-col items-start justify-between gap-4 rounded-[30px] bg-[#1A1C1E] p-7 text-[#FBF8E9] sm:flex-row sm:items-center sm:p-10">
            <span className="flex items-center gap-4">
              <FileQuestion className="h-8 w-8 text-[#F49426]" aria-hidden="true" />
              <span>
                <span id="faqs-h" className="block text-2xl font-bold">
                  Frequently asked questions
                </span>
                <span className="text-[#D0D2D4]">Quick answers about interviews, evaluation, proctoring and data.</span>
              </span>
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#F49426] px-5 py-2.5 font-bold text-[#1A1C1E]">
              Read the FAQs <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </Link>
        </section>

        <section id="articles" aria-labelledby="articles-h" className="mx-auto max-w-[1200px] rounded-[30px] border border-[#E4E4E4] bg-white p-7 sm:p-10">
          <Newspaper className="h-7 w-7 text-[#F49426]" aria-hidden="true" />
          <h2 id="articles-h" className="mt-3 text-2xl font-bold text-[#1A1C1E]">
            Blog &amp; product updates
          </h2>
          <p className="mt-2 max-w-2xl text-[#444748]">
            Insights on AI-driven hiring, recruitment best practices and product updates.
          </p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {upcomingArticles.map((a) => (
              <li key={a.title} className="rounded-[24px] border border-[#E4E4E4] p-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#8A8B8C]">
                  {a.category} · {a.month}
                </p>
                <h3 className="mt-2 text-lg font-bold text-[#1A1C1E]">{a.title}</h3>
                <p className="mt-3 inline-flex rounded-full bg-[#FFFCF5] px-3 py-1 text-xs font-bold text-[#F49426] ring-1 ring-[#F49426]/40">
                  Coming soon
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-2xl text-sm text-[#444748]">
            For press or partnership enquiries, write to{" "}
            <a href={`mailto:${siteConfig.brand.contactEmail}`} className="font-semibold text-[#272B69] underline underline-offset-4">
              {siteConfig.brand.contactEmail}
            </a>
            .
          </p>
        </section>
      </div>
      <FinalCtaSection />
    </>
  );
}
