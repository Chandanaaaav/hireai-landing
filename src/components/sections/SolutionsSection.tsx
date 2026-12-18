"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { solutions } from "@/data/solutions";
import { MaskLines, Parallax, Reveal, Stagger, StaggerItem } from "@/components/ui/motion";

const SOLUTION_PORTRAITS: Record<string, { src: string; caption: string }> = {
  "enterprise-hiring": {
    src: "/people/cand-08.jpg",
    caption: "Department hiring lead reviewing shared criteria",
  },
  "campus-recruitment": {
    src: "/people/cand-09.jpg",
    caption: "Graduate applicant completing a browser assessment",
  },
  "bulk-hiring": {
    src: "/people/meera.jpg",
    caption: "Operations specialist interviewing on her own schedule",
  },
  "staffing-agencies": {
    src: "/people/rahul.jpg",
    caption: "Shortlisted applicant profile ready for client submission",
  },
  "growing-businesses": {
    src: "/people/cand-06.jpg",
    caption: "Hiring manager reviewing recorded answers efficiently",
  },
};

export function SolutionsSection() {
  const [activeId, setActiveId] = useState(solutions[0].id);
  const active = solutions.find((s) => s.id === activeId) ?? solutions[0];
  const media = SOLUTION_PORTRAITS[active.id] ?? {
    src: "/people/ananya-interview.jpg",
    caption: "HireAI recruitment workflow",
  };

  return (
    <section id="solutions" className="bg-[#EFEFEF] py-20 sm:py-24">
      <div className="mx-auto max-w-[1260px] px-4 sm:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <Reveal y={16} blur={false}>
              <p className="eyebrow">RECRUITMENT SCENARIOS</p>
            </Reveal>
            <h2 className="font-display mt-3 text-[clamp(32px,4.4vw,52px)] leading-[1.02] text-[#1A1C1E]">
              <MaskLines
                lines={[
                  <span key="line">
                    BUILT FOR THE WAY <span className="text-[#F49426]">YOU HIRE.</span>
                  </span>,
                ]}
              />
            </h2>
          </div>
          <Reveal delay={0.25} className="self-start">
          <Link
            href="/solutions"
            className="inline-flex min-h-[42px] items-center gap-1.5 self-start rounded-full border border-[#1A1C1E] px-5 text-xs font-bold uppercase tracking-wider text-[#1A1C1E] hover:bg-[#1A1C1E] hover:text-[#FBF8E9]"
          >
            <span>Compare all solutions</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          </Reveal>
        </div>

        {/* Scenario Selector Tabs */}
        <Stagger className="mt-8 flex flex-wrap gap-2" stagger={0.06}>
          {solutions.map((item) => {
            const selected = item.id === active.id;
            return (
              <StaggerItem key={item.id}>
              <button
                type="button"
                onClick={() => setActiveId(item.id)}
                className={`rounded-full px-5 py-2.5 text-sm font-bold transition-all ${
                  selected
                    ? "bg-[#1A1C1E] text-[#FBF8E9] shadow-md"
                    : "bg-white text-[#1A1C1E] hover:bg-[#FBF8E9]"
                }`}
              >
                {item.title}
              </button>
              </StaggerItem>
            );
          })}
        </Stagger>

        {/* Interactive 3D Transition Stage for Active Scenario */}
        <Reveal tilt={12} y={60} scale={0.95} delay={0.1} className="mt-8" style={{ perspective: 1400 }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, rotateX: 4, y: 14 }}
              animate={{ opacity: 1, rotateX: 0, y: 0 }}
              exit={{ opacity: 0, rotateX: -3, y: -10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="grid overflow-hidden rounded-[34px] border border-[#E4E4E4] bg-white shadow-[0_20px_50px_-20px_rgba(26,28,30,0.16)] lg:grid-cols-12"
            >
              {/* Realistic Photorealistic Portrait Environment */}
              <div className="relative min-h-[280px] overflow-hidden bg-[#1A1C1E] lg:col-span-5 lg:min-h-[420px]">
                <Parallax className="absolute inset-0" speed={30}>
                  <img
                    src={media.src}
                    alt={media.caption}
                    className="h-full w-full object-cover object-top"
                  />
                </Parallax>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-[#FBF8E9]">
                  <span className="rounded-full bg-[#F49426] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#1A1C1E]">
                    {active.title}
                  </span>
                  <p className="mt-2 text-xs text-[#E4E4E4]">{media.caption}</p>
                </div>
              </div>

              {/* Scenario Workflow & Dedicated Page Link */}
              <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-7">
                <div>
                  <h3 className="font-display text-3xl leading-[1.04] text-[#1A1C1E] sm:text-4xl">
                    {active.heading[0]} <span className="text-[#272B69]">{active.heading[1]}</span>
                  </h3>
                  <p className="mt-3 text-base text-[#444748]">{active.description}</p>

                  <div className="mt-6 rounded-2xl bg-[#F4F6FA] p-4 sm:p-5">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#272B69]">
                      {active.example.title}
                    </p>
                    <ol className="mt-3 space-y-2 text-sm text-[#1A1C1E]">
                      {active.example.steps.map((step, i) => (
                        <li key={step} className="flex items-start gap-2.5">
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F49426] text-[10px] font-extrabold text-[#1A1C1E]">
                            {i + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link
                    href={`/solutions/${active.id}`}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#F49426] px-6 text-xs font-bold uppercase tracking-wider text-[#1A1C1E] transition-colors hover:bg-[#E08218]"
                  >
                    <span>Explore {active.title}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href={active.cta.href}
                    className="inline-flex min-h-[44px] items-center rounded-full border border-[#1A1C1E] px-5 text-xs font-bold text-[#1A1C1E] hover:bg-[#1A1C1E] hover:text-[#FBF8E9]"
                  >
                    {active.cta.label}
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  );
}
