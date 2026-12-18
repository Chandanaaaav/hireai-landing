import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, KeyRound, LifeBuoy, Plug, Rocket, ShieldCheck, UserRound } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { ActionLink } from "@/components/ui/ActionLink";

export const metadata: Metadata = {
  title: "Help Centre",
  description: "Guides for HireAI recruiters and admins: getting started, sign-in, integrations, candidates and security.",
};

const topics = [
  {
    id: "getting-started",
    icon: Rocket,
    bg: "#F9D460",
    title: "Getting started",
    steps: [
      "Create a role and add the skills it needs.",
      "Choose interview questions, or start from a template.",
      "Invite candidates — each receives a personalised link.",
      "Review recordings, transcripts and evaluations, then shortlist.",
    ],
    link: { label: "See the full journey", href: "/how-it-works" },
  },
  {
    id: "sign-in",
    icon: KeyRound,
    bg: "#7DCA86",
    title: "Signing in",
    steps: [
      "Use the Sign in button at the top of any page.",
      "Your workspace may support Google Sign-In.",
      "Locked out? Contact technical support with your work email.",
    ],
    link: { label: "Go to sign in", href: "/signin" },
  },
  {
    id: "integrations",
    icon: Plug,
    bg: "#EB9288",
    title: "Integrations",
    steps: [
      "Workspace admins connect integrations from settings.",
      "Each integration page explains what information is exchanged.",
      "Custom needs can use the REST API and webhooks.",
    ],
    link: { label: "Browse integrations", href: "/integrations" },
  },
  {
    id: "candidates",
    icon: UserRound,
    bg: "#F4F6FA",
    title: "Helping candidates",
    steps: [
      "Share the Candidate Guide with applicants before they start.",
      "Candidates need a modern browser, camera and microphone.",
      "If a link has expired or failed, send a new invitation.",
    ],
    link: { label: "Open the Candidate Guide", href: "/candidate-guide" },
  },
  {
    id: "proctoring",
    icon: ShieldCheck,
    bg: "#F9D460",
    title: "Reviewing proctoring flags",
    steps: [
      "Flags are timestamped moments, such as a browser tab change.",
      "Open the recording at that moment to see the context.",
      "A flag is not proof of misconduct — decide in context.",
    ],
    link: { label: "About live proctoring", href: "/features/live-proctoring" },
  },
];

export default function HelpPage() {
  return (
    <>
      <PageHeader
        eyebrow="HELP CENTRE"
        titlePrefix="HOW CAN WE"
        titleHighlight="HELP?"
        description="Short guides for recruiters and workspace admins."
        breadcrumbs={[{ label: "Resources", href: "/resources" }, { label: "Help Centre" }]}
        actions={
          <ActionLink href="/contact?intent=support" variant="primary">
            Contact technical support
          </ActionLink>
        }
      />
      <section className="px-4 py-16 sm:px-6">
        <div className="mx-auto grid max-w-[1200px] gap-8 lg:grid-cols-[240px_1fr]">
          <nav aria-label="Help topics" className="lg:sticky lg:top-28 lg:self-start">
            <ul className="flex flex-wrap gap-2 lg:flex-col">
              {topics.map((t) => (
                <li key={t.id}>
                  <a href={`#${t.id}`} className="inline-flex min-h-[40px] items-center rounded-full px-4 text-sm font-semibold text-[#444748] hover:bg-white hover:text-[#1A1C1E]">
                    {t.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-5">
            {topics.map((t) => (
              <article key={t.id} id={t.id} className="rounded-[30px] border border-[#E4E4E4] bg-white p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full" style={{ backgroundColor: t.bg }} aria-hidden="true">
                    <t.icon className="h-5 w-5 text-[#1A1C1E]" />
                  </span>
                  <h2 className="text-xl font-bold text-[#1A1C1E]">{t.title}</h2>
                </div>
                <ol className="mt-5 space-y-2.5">
                  {t.steps.map((s, i) => (
                    <li key={s} className="flex gap-3 text-[#444748]">
                      <span className="font-display text-[#F49426]">{i + 1}</span>
                      {s}
                    </li>
                  ))}
                </ol>
                <Link href={t.link.href} className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-[#272B69] hover:text-[#F49426]">
                  {t.link.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
            <div className="flex items-center gap-4 rounded-[30px] bg-[#FBF8E9] p-6">
              <LifeBuoy className="h-7 w-7 shrink-0 text-[#F49426]" aria-hidden="true" />
              <p className="text-[#444748]">
                Still stuck?{" "}
                <Link href="/contact?intent=support" className="font-bold text-[#272B69] underline underline-offset-4">
                  Contact technical support
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
