import type { Metadata } from "next";
import { ArrowRight, Clock, FileText, Info, Mic, RefreshCw, Sparkles, Target, VideoOff } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { ActionLink } from "@/components/ui/ActionLink";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Mock Interview",
  description:
    "Free AI mock interview from HireAI: about 7 minutes, tailored to the job description, answered out loud with your mic (video never recorded), with an instant coaching report.",
};

const quickFacts = [
  { icon: Sparkles, label: "Free" },
  { icon: Clock, label: "~7 min" },
  { icon: VideoOff, label: "Video never recorded" },
];

const features = [
  {
    icon: Target,
    bg: "bg-[#F9D460]",
    title: "Tailored to the role",
    desc: "We read the job description and test the exact skills it asks for.",
  },
  {
    icon: Mic,
    bg: "bg-[#7DCA86]",
    title: "Answer out loud",
    desc: "Real voice answers, like a live interview. Mic only.",
  },
  {
    icon: FileText,
    bg: "bg-[#EB9288]",
    title: "Instant coaching report",
    desc: "Scores, model answers, filler words and what to fix.",
  },
  {
    icon: RefreshCw,
    bg: "bg-[#F4F6FA]",
    title: "Never the same twice",
    desc: "Questions never repeat, so you can practise again.",
  },
];

const setupOptions = [
  {
    title: "What to practise for",
    detail:
      "Paste a job description, or pick a track. With a job description there's no need to choose a domain or skills: every question is tailored to it.",
    options: ["From a job description", "Pick a track"],
  },
  {
    title: "Experience level",
    detail: "Questions match where you are in your career.",
    options: ["Fresher (0–1 yrs)", "Intermediate (2–5 yrs)", "Senior (5+ yrs)"],
  },
  {
    title: "Target company",
    detail: "A fresher at a startup gets different questions than a senior at an MNC.",
    options: ["Startup", "Mid-size", "Large enterprise", "MNC / Big Tech"],
  },
];

export default function MockInterviewPage() {
  const launchUrl = siteConfig.routes.mockInterviewLaunch;

  return (
    <>
      <PageHeader
        eyebrow="FOR CANDIDATES · AI MOCK INTERVIEW"
        titlePrefix="PRACTISE FOR"
        titleHighlight="THAT JOB."
        description="Paste the job description and we tailor every question to it, then hand you a coaching report. Free, about 7 minutes, and your video is never recorded."
        breadcrumbs={[{ label: "For Candidates", href: "/candidates" }, { label: "AI Mock Interview" }]}
        actions={
          launchUrl ? (
            <ActionLink href={launchUrl} external variant="primary">
              <span>Start mock interview</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ActionLink>
          ) : (
            <ActionLink href="/contact?intent=demo" variant="primary">
              <span>Request Mock Interview Access</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ActionLink>
          )
        }
      />

      <section className="py-12 sm:py-16 px-4 sm:px-6">
        <div className="mx-auto max-w-[1100px] space-y-8">
          {!launchUrl && (
            <div
              role="note"
              className="flex items-start gap-3 rounded-2xl border border-[#F49426]/40 bg-[#FFFCF5] p-4 text-xs sm:text-sm text-[#1A1C1E]"
            >
              <Info className="h-4 w-4 shrink-0 text-[#F49426] mt-0.5" aria-hidden="true" />
              <p>
                The online mock interview opens here soon. Meanwhile, read the{" "}
                <a href="/candidate-guide" className="font-semibold text-[#272B69] underline underline-offset-4">
                  Candidate Guide
                </a>{" "}
                to check your browser and microphone.
              </p>
            </div>
          )}

          <ul className="flex flex-wrap gap-3" aria-label="At a glance">
            {quickFacts.map((f) => {
              const Icon = f.icon;
              return (
                <li
                  key={f.label}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#1A1C1E] ring-1 ring-[#E4E4E4]"
                >
                  <Icon className="h-4 w-4 text-[#F49426]" aria-hidden="true" />
                  {f.label}
                </li>
              );
            })}
          </ul>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((step) => {
              const Icon = step.icon;
              return (
                <article
                  key={step.title}
                  className="rounded-[30px] border border-[#E4E4E4] bg-white p-7"
                >
                  <span
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-full ${step.bg} text-[#1A1C1E]`}
                    aria-hidden="true"
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <h2 className="mt-5 text-xl font-bold text-[#1A1C1E]">
                    {step.title}
                  </h2>
                  <p className="mt-2.5 text-sm sm:text-base text-[#444748] leading-relaxed">
                    {step.desc}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="rounded-[30px] border border-[#E4E4E4] bg-white p-7 sm:p-10">
            <p className="eyebrow">How it works</p>
            <h2 className="font-display mt-3 text-3xl text-[#1A1C1E] sm:text-4xl">
              SET UP YOUR <span className="text-[#F49426]">PRACTICE.</span>
            </h2>
            <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-[#444748]">
              Before you start, you tell us three things. Then we ask 5 questions, which take about 7 minutes.
            </p>

            <ol className="mt-8 grid gap-6 md:grid-cols-3">
              {setupOptions.map((opt, i) => (
                <li key={opt.title} className="rounded-[24px] border border-[#E4E4E4] p-6">
                  <p className="font-display text-3xl text-[#F49426]">{i + 1}</p>
                  <h3 className="mt-2 text-lg font-bold text-[#1A1C1E]">{opt.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#444748]">{opt.detail}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {opt.options.map((o) => (
                      <li key={o} className="rounded-full bg-[#F4F6FA] px-3 py-1 text-xs font-semibold text-[#1A1C1E]">
                        {o}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>

            <p className="mt-6 flex items-start gap-2 text-sm text-[#444748]">
              <Mic className="mt-0.5 h-4 w-4 shrink-0 text-[#F49426]" aria-hidden="true" />
              We&apos;ll ask for microphone access. Find a quiet spot and answer out loud.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
