import type { Metadata } from "next";
import Link from "next/link";
import { Camera, CheckCircle2, Clock, Eye, Mic, MonitorSmartphone, ShieldCheck, Wifi } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { ActionLink } from "@/components/ui/ActionLink";

export const metadata: Metadata = {
  title: "Candidate Guide",
  description: "How to prepare for a HireAI interview: camera and microphone permissions, recording, monitoring and technical requirements.",
};

const sections = [
  {
    id: "before",
    icon: Clock,
    title: "Before you start",
    points: [
      "Open your personal interview link from the invitation email or message.",
      "Find a quiet, well-lit place where you won't be interrupted.",
      "Have a glass of water nearby and close other apps and tabs.",
      "Check the deadline in your invitation and leave yourself enough time.",
    ],
  },
  {
    id: "permissions",
    icon: Camera,
    title: "Camera and microphone permissions",
    points: [
      "When your browser asks, choose Allow for camera and microphone.",
      "If you clicked Block by mistake, use the camera icon in the address bar to change it, then reload.",
      "Make sure no other app (such as a video-call app) is using your camera.",
    ],
  },
  {
    id: "recording",
    icon: Mic,
    title: "Recording your answers",
    points: [
      "Each question is shown on screen. Take a moment to think, then answer clearly.",
      "Your spoken answers are recorded and transcribed for the hiring team.",
      "Look at the camera and speak at a natural pace.",
    ],
  },
  {
    id: "monitoring",
    icon: Eye,
    title: "Monitoring",
    points: [
      "Some interviews use proctoring. You'll be told before you start.",
      "Supported activity — such as your face not being visible or switching browser tabs — may be noted for review.",
      "A person reviews any note in context. It is not treated as proof of misconduct.",
    ],
  },
  {
    id: "requirements",
    icon: MonitorSmartphone,
    title: "Technical requirements",
    points: [
      "An up-to-date web browser on a laptop or desktop computer.",
      "A working webcam and microphone.",
      "A stable internet connection.",
      "No software installation is needed.",
    ],
  },
  {
    id: "trouble",
    icon: Wifi,
    title: "If something goes wrong",
    points: [
      "Refresh the page and reopen your link.",
      "Try another up-to-date browser.",
      "Still stuck? Contact the recruiter who invited you, or our candidate support team.",
    ],
  },
];

export default function CandidateGuidePage() {
  return (
    <>
      <PageHeader
        eyebrow="FOR CANDIDATES · GUIDE"
        titlePrefix="READY FOR YOUR"
        titleHighlight="HIREAI INTERVIEW."
        description="Everything you need to know about permissions, recording, monitoring and technical set-up."
        breadcrumbs={[{ label: "For Candidates", href: "/candidates" }, { label: "Candidate Guide" }]}
        actions={
          <ActionLink href="/mock-interview" variant="primary">
            Practise first
          </ActionLink>
        }
      />
      <section className="px-4 py-16 sm:px-6">
        <div className="mx-auto grid max-w-[1200px] gap-8 lg:grid-cols-[260px_1fr]">
          <nav aria-label="Guide sections" className="lg:sticky lg:top-28 lg:self-start">
            <ol className="flex flex-wrap gap-2 lg:flex-col">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="inline-flex min-h-[40px] items-center gap-2 rounded-full px-4 text-sm font-semibold text-[#444748] hover:bg-white hover:text-[#1A1C1E]">
                    <span className="text-[#F49426]">{i + 1}</span> {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="space-y-5">
            {sections.map((s) => (
              <article key={s.id} id={s.id} className="rounded-[30px] border border-[#E4E4E4] bg-white p-6 sm:p-8">
                <h2 className="flex items-center gap-3 text-xl font-bold text-[#1A1C1E]">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#F49426]" aria-hidden="true">
                    <s.icon className="h-5 w-5 text-[#1A1C1E]" />
                  </span>
                  {s.title}
                </h2>
                <ul className="mt-5 space-y-2.5">
                  {s.points.map((p) => (
                    <li key={p} className="flex gap-3 text-[#444748]">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#2E7E40]" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
            <div className="flex items-start gap-4 rounded-[30px] bg-[#FBF8E9] p-6">
              <ShieldCheck className="h-7 w-7 shrink-0 text-[#2E7E40]" aria-hidden="true" />
              <p className="text-[#444748]">
                Your information is protected as described in our{" "}
                <Link href="/privacy" className="font-semibold text-[#272B69] underline underline-offset-4">
                  Privacy Policy
                </Link>
                . Need help?{" "}
                <Link href="/contact?intent=candidate" className="font-semibold text-[#272B69] underline underline-offset-4">
                  Contact candidate support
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
