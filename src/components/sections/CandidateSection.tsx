"use client";

import Link from "next/link";
import { ArrowUpRight, UserCheck } from "lucide-react";
import { IconCircle } from "@/components/ui/FeatureIconCircle";
import { MaskLines, Parallax, Reveal, Stagger, StaggerItem } from "@/components/ui/motion";
import { candidateContent as c } from "@/data/landing";

export function CandidateSection() {
  return (
    <section id="candidates" aria-labelledby="candidates-heading" className="px-3 py-12 sm:px-6">
      <div className="mx-auto max-w-[1260px] overflow-hidden rounded-[40px] bg-[#FBF8E9] px-5 py-14 ring-1 ring-[#E4E4E4] sm:px-12 sm:py-18">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Candidate Imagery + Role Distinction */}
          <div className="lg:col-span-5">
            <Reveal y={16} blur={false}>
              <p className="eyebrow">{c.eyebrow}</p>
            </Reveal>
            <h2 id="candidates-heading" className="font-display mt-3 text-4xl leading-[1.02] text-[#1A1C1E] sm:text-5xl">
              <MaskLines lines={[c.line1, <span key="hl" className="text-[#F49426]">{c.highlight}</span>]} />
            </h2>
            <Reveal delay={0.2}>
              <p className="mt-4 max-w-md text-base text-[#444748] sm:text-lg">{c.description}</p>

              {/* Realistic Candidate Photo Panel */}
              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm">
                  <Parallax className="aspect-[4/3] w-full overflow-hidden" speed={14}>
                    <img
                      src="/people/cand-05.jpg"
                      alt="Candidate preparing for a HireAI video interview"
                      className="h-full w-full object-cover object-top"
                    />
                  </Parallax>
                  <p className="px-3 py-2 text-[11px] font-bold text-[#1A1C1E]">Practising in browser</p>
                </div>
                <div className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm">
                  <Parallax className="aspect-[4/3] w-full overflow-hidden" speed={-14}>
                    <img
                      src="/people/cand-10.jpg"
                      alt="Candidate reviewing role requirements before recording"
                      className="h-full w-full object-cover object-top"
                    />
                  </Parallax>
                  <p className="px-3 py-2 text-[11px] font-bold text-[#1A1C1E]">Ready to record</p>
                </div>
              </div>

              <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#272B69] ring-1 ring-[#E4E4E4]">
                <UserCheck className="h-3.5 w-3.5 text-[#F49426]" aria-hidden="true" />
                <span>Recruiter portal?</span>
                <Link href="/contact?intent=start" className="font-bold underline underline-offset-4 hover:text-[#F49426]">
                  Hiring teams start here
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Right Candidate Destinations */}
          <Stagger as="ul" className="grid gap-4 sm:grid-cols-2 lg:col-span-7" stagger={0.1} delay={0.15}>
            {c.items.map((item) => (
              <StaggerItem as="li" variant="tilt" key={item.href}>
                <Link
                  href={item.href}
                  className="group flex h-full flex-col justify-between gap-6 rounded-[28px] bg-white p-6 ring-1 ring-[#E4E4E4] transition-all hover:-translate-y-1 hover:ring-[#F49426]"
                >
                  <span className="flex items-start justify-between">
                    <IconCircle icon={item.icon} accent={item.accent} />
                    <ArrowUpRight className="h-5 w-5 text-[#8A8B8C] transition-colors group-hover:text-[#F49426]" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-lg font-extrabold text-[#1A1C1E]">{item.title}</span>
                    <span className="mt-1 block text-sm text-[#444748]">{item.detail}</span>
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
