import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, Award, Eye, FileSearch, Handshake, MapPin, Scale, ShieldCheck, UserCheck, Users } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { AboutRoomanSection } from "@/components/sections/AboutRoomanSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { ActionLink } from "@/components/ui/ActionLink";
import { Reveal } from "@/components/ui/MotionProvider";
import { FocusGallery } from "@/components/three/FocusGallery";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About HireAI",
  description: "Why Rooman Technologies built HireAI, our mission, and how we approach responsible AI in recruitment.",
};

const challenges = [
  { title: "Screening takes too long", detail: "First-round calls and CV reviews swallow recruiters' weeks." },
  { title: "Interviews are inconsistent", detail: "Different interviewers ask different questions and remember different things." },
  { title: "Evidence gets lost", detail: "Notes, recordings and scores end up scattered across tools." },
  { title: "Candidates wait", detail: "Scheduling back-and-forth slows everyone down." },
];

const aiSupport = [
  { icon: FileSearch, title: "Organises evidence", detail: "Recordings, transcripts, assessments and evaluations for each candidate in one place." },
  { icon: Scale, title: "Applies the same criteria", detail: "Every answer for a role is reviewed against the criteria your team set." },
  { icon: Eye, title: "Points to the answer", detail: "Observations link back to what the candidate actually said." },
];

const responsible = [
  { title: "People make hiring decisions", detail: "AI evaluations support recruiters. Authorised people in your organisation decide who moves forward." },
  { title: "Job-relevant criteria", detail: "Evaluation criteria come from the skills the role needs." },
  { title: "Proctoring flags are for review", detail: "A flag marks a moment to check. It is never treated as proof of misconduct." },
  { title: "Candidates are informed", detail: "Candidates are told about camera, microphone and monitoring before they begin." },
];

/** "What makes us different", as stated on hiresolution.ai/about */
const differentiators = [
  { icon: Award, bg: "#F9D460", title: "24+ years in skills", detail: "Deep roots in IT training, certification and recruitment." },
  { icon: Users, bg: "#7DCA86", title: "500,000+ candidates", detail: "Proven at scale, with real-world validated hiring flows." },
  { icon: MapPin, bg: "#EB9288", title: "198 centres pan-India", detail: "Campus, corporate and government partnerships." },
  { icon: Handshake, bg: "#F4F6FA", title: "Partner ecosystem", detail: "NSDC, NASSCOM, Skill India and major IT enterprises." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="ABOUT HIREAI"
        titlePrefix="BETTER EVIDENCE."
        titleHighlight="BETTER HIRING DECISIONS."
        description="HireAI is a recruitment platform from Rooman Technologies. It helps hiring teams run structured interviews and assessments, and review every candidate on the same criteria."
        breadcrumbs={[{ label: "Resources", href: "/resources" }, { label: "About HireAI" }]}
        actions={
          <ActionLink href="/contact" variant="primary">
            <span>Contact us</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ActionLink>
        }
        visual={<FocusGallery panelKey="shortlist:ananya" fallbackPreview="shortlisting" label="A recruiter review panel brought forward from a gallery of interview screens." caption="Demo data" />}
      />

      <section aria-labelledby="why-heading" className="px-4 py-20 sm:px-6">
        <div className="mx-auto grid max-w-[1200px] gap-10 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">Why Rooman created HireAI</p>
            <h2 id="why-heading" className="font-display mt-3 text-3xl text-[#1A1C1E] sm:text-5xl">
              WE&apos;VE SPENT DECADES <span className="text-[#F49426]">ASSESSING SKILLS.</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#444748] sm:text-lg">
              Rooman has trained engineers in Bengaluru since 1999. Assessing what people can actually do is central to that work. HireAI brings that experience into recruitment, so hiring teams can see skills, not just CVs.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="rounded-[30px] bg-[#FBF8E9] p-7 sm:p-10">
            <p className="eyebrow">Our mission</p>
            <p className="font-display mt-3 text-2xl leading-tight text-[#1A1C1E] sm:text-3xl">
              GIVE EVERY CANDIDATE A FAIR, STRUCTURED CHANCE — <span className="text-[#F49426]">AND EVERY RECRUITER THE EVIDENCE TO DECIDE.</span>
            </p>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="challenges-heading" className="px-4 pb-20 sm:px-6">
        <div className="mx-auto max-w-[1200px]">
          <h2 id="challenges-heading" className="font-display text-3xl text-[#1A1C1E] sm:text-4xl">
            CHALLENGES <span className="text-[#F49426]">WE ADDRESS.</span>
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {challenges.map((c, i) => (
              <Reveal as="li" key={c.title} delay={i * 0.06} className="rounded-[30px] border border-[#E4E4E4] bg-white p-6">
                <span className="font-display text-2xl text-[#F49426]">0{i + 1}</span>
                <h3 className="mt-2 font-bold text-[#1A1C1E]">{c.title}</h3>
                <p className="mt-1 text-sm text-[#444748]">{c.detail}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="ai-heading" className="px-3 sm:px-6">
        <div className="dark-panel mx-auto max-w-[1240px] rounded-[40px] bg-[#1A1C1E] px-5 py-14 text-[#FBF8E9] sm:px-12 sm:py-20">
          <p className="eyebrow">How AI supports recruiters</p>
          <h2 id="ai-heading" className="font-display mt-3 text-3xl sm:text-5xl">
            AI-ASSISTED. <span className="text-[#F49426]">HUMAN-LED.</span>
          </h2>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {aiSupport.map((a) => (
              <li key={a.title} className="rounded-[30px] bg-[#25282B] p-6">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#F49426]" aria-hidden="true">
                  <a.icon className="h-5 w-5 text-[#1A1C1E]" />
                </span>
                <h3 className="mt-4 text-lg font-bold">{a.title}</h3>
                <p className="mt-1 text-sm text-[#A3A5A8]">{a.detail}</p>
              </li>
            ))}
          </ul>

          <h3 id="responsible-ai" className="mt-14 text-xl font-bold">Responsible use of AI</h3>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2">
            {responsible.map((r) => (
              <li key={r.title} className="flex gap-3 rounded-[24px] border border-white/10 p-5">
                {r.title.startsWith("People") ? (
                  <UserCheck className="h-5 w-5 shrink-0 text-[#7DCA86]" aria-hidden="true" />
                ) : (
                  <ShieldCheck className="h-5 w-5 shrink-0 text-[#7DCA86]" aria-hidden="true" />
                )}
                <span>
                  <span className="block font-bold">{r.title}</span>
                  <span className="text-sm text-[#A3A5A8]">{r.detail}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <AboutRoomanSection showCta={false} />

      <section aria-labelledby="different-heading" className="px-4 pb-16 sm:px-6">
        <div className="mx-auto max-w-[1200px]">
          <p className="eyebrow">What makes us different</p>
          <h2 id="different-heading" className="font-display mt-3 text-3xl text-[#1A1C1E] sm:text-4xl">
            EXPERIENCE THAT <span className="text-[#F49426]">SCALES.</span>
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {differentiators.map((d, i) => (
              <Reveal as="li" key={d.title} delay={i * 0.06} className="rounded-[30px] border border-[#E4E4E4] bg-white p-6">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full" style={{ backgroundColor: d.bg }} aria-hidden="true">
                  <d.icon className="h-5 w-5 text-[#1A1C1E]" />
                </span>
                <h3 className="mt-4 font-bold text-[#1A1C1E]">{d.title}</h3>
                <p className="mt-1 text-sm text-[#444748]">{d.detail}</p>
              </Reveal>
            ))}
          </ul>

          <div className="mt-8 rounded-[30px] bg-[#FBF8E9] p-7 sm:p-10">
            <p className="eyebrow">Leadership</p>
            <p className="mt-3 max-w-[75ch] text-base leading-relaxed text-[#444748] sm:text-lg">
              Headquartered in Bengaluru, Rooman is led by industry veterans committed to making India the skill capital of the world. Our team combines decades of recruitment expertise with cutting-edge AI engineering.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="rooman-bg-heading" className="px-4 pb-10 sm:px-6">
        <div className="mx-auto grid max-w-[1200px] gap-4 md:grid-cols-3">
          {[
            { name: "LEARN", bg: "#F9D460", d: "Training programmes and certifications that build practical technical skills." },
            { name: "BUILD", bg: "#7DCA86", d: "AI products, including HireAI, built for real operational work." },
            { name: "TRANSFORM", bg: "#EB9288", d: "Enterprise and government programmes, staffing and capability centre services." },
          ].map((p) => (
            <article key={p.name} style={{ backgroundColor: p.bg }} className="rounded-[30px] p-7">
              <h2 id={p.name === "LEARN" ? "rooman-bg-heading" : undefined} className="font-display text-2xl text-[#1A1C1E]">
                {p.name}
              </h2>
              <p className="mt-2 text-[#1A1C1E]/90">{p.d}</p>
            </article>
          ))}
        </div>
        <div className="mx-auto mt-6 flex max-w-[1200px] flex-wrap gap-3">
          <ActionLink href={`${siteConfig.brand.roomanCorporateUrl}/about`} external variant="secondary">
            <span>About Rooman Technologies</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </ActionLink>
          <ActionLink href={siteConfig.brand.roomanCareersUrl} external variant="subtle">
            <span>Careers at Rooman</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </ActionLink>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
