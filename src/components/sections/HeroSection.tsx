"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowDown, ArrowRight, ChevronsDown, Compass, Mic, Play } from "lucide-react";
import { ActionLink } from "@/components/ui/ActionLink";
import { GalleryStage } from "@/components/three/GalleryStage";
import { setSkip3D, useExperienceMode, useSkip3D } from "@/components/three/useExperience";
import { EvaluateScreen, InterviewScreen } from "@/components/product/JourneyScreens";
import { siteConfig } from "@/config/site";
import { heroContent } from "@/data/landing";

const word = {
  hidden: { y: "110%" },
  show: (i: number) => ({ y: "0%", transition: { delay: 0.08 + i * 0.07, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } }),
};

function RevealWords({ text, offset = 0, className = "" }: { text: string; offset?: number; className?: string }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={`${w}-${i}`} className="inline-block overflow-hidden pb-[0.06em] align-bottom">
          <motion.span className={`inline-block ${className}`} variants={word} custom={i + offset} initial="hidden" animate="show">
            {w}
            {"\u00A0"}
          </motion.span>
        </span>
      ))}
    </>
  );
}

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
}

function HeroFallback() {
  return (
    <div className="absolute inset-0 grid grid-cols-1 items-center gap-6 overflow-hidden p-6 sm:grid-cols-2 sm:p-10">
      <div className="mx-auto w-full max-w-sm">
        <InterviewScreen />
      </div>
      <div className="mx-auto hidden w-full max-w-sm sm:block">
        <EvaluateScreen />
      </div>
    </div>
  );
}

export function HeroSection() {
  const stageRef = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const experience = useExperienceMode();
  const skipped = useSkip3D();
  const { scrollYProgress } = useScroll({ target: stageRef, offset: ["start 0.85", "end 0.15"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    progress.current = v;
  });

  return (
    <section aria-labelledby="hero-heading" className="relative -mt-20">
      <div className="rounded-b-[40px] bg-[#EFEFEF] px-4 pb-[min(34vw,260px)] pt-32 sm:px-6 sm:pt-40">
        <div className="mx-auto max-w-[1160px] text-center">
          <motion.p className="eyebrow" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            {heroContent.eyebrow}
          </motion.p>
          <h1 id="hero-heading" className="font-display mt-5 text-[clamp(2.6rem,8.4vw,6.4rem)] leading-[0.95] text-[#1A1C1E]">
            <span className="block">
              <RevealWords text={heroContent.line1} />
            </span>
            <span className="block text-[#F49426]">
              <RevealWords text={heroContent.highlight} offset={3} />
            </span>
          </h1>
          <motion.p
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#444748] sm:text-lg"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.6 }}
          >
            {heroContent.description}
          </motion.p>
          <motion.div
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.5 }}
          >
            <ActionLink href={siteConfig.routes.startFree} variant="primary">
              <span>{heroContent.primaryCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ActionLink>
            <ActionLink href="/how-it-works" variant="secondary">
              {heroContent.secondaryCta}
            </ActionLink>
          </motion.div>
          <motion.ul
            className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            {heroContent.candidateLinks.map((l, i) => (
              <li key={l.href}>
                <Link href={l.href} className="group inline-flex items-center gap-2 font-semibold text-[#272B69] hover:text-[#1A1C1E]">
                  {i === 0 ? <Mic className="h-4 w-4 text-[#F49426]" aria-hidden="true" /> : <Compass className="h-4 w-4 text-[#F49426]" aria-hidden="true" />}
                  <span className="underline decoration-[#F49426]/50 decoration-2 underline-offset-4 group-hover:decoration-[#F49426]">{l.label}</span>
                </Link>
              </li>
            ))}
          </motion.ul>
        </div>
      </div>

      {/* Curved 3D recruitment gallery */}
      <motion.div
        ref={stageRef}
        className="relative mx-auto -mt-[min(30vw,220px)] max-w-[1240px] px-3 sm:px-6"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="relative h-[clamp(380px,64vh,640px)] overflow-hidden rounded-[40px] bg-[#1A1C1E] shadow-[0_40px_80px_-30px_rgba(26,28,30,0.55)]">
          <GalleryStage
            mode="hero"
            progress={progress}
            label="A curved gallery of recruitment screens — candidate profiles, interviews and evaluation reports — with a recruiter standing inside it."
            fallback={<HeroFallback />}
            className="absolute inset-0"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col items-start justify-between gap-3 p-4 sm:flex-row sm:items-end sm:p-7">
            <div className="pointer-events-auto rounded-[24px] bg-[#1A1C1E]/80 px-4 py-3 text-[#FBF8E9] backdrop-blur-sm">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#F49426]">Inside HireAI</p>
              <p className="text-sm text-[#D0D2D4]">
                {experience === "static" ? "Product previews · demonstration data" : "Click any screen to preview it · demonstration data"}
              </p>
            </div>
            <div className="pointer-events-auto flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => scrollToId("journey")}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#F49426] px-5 text-sm font-bold text-[#1A1C1E] hover:bg-[#E08218]"
              >
                <Play className="h-4 w-4" aria-hidden="true" /> Explore the platform
              </button>
              {skipped ? (
                <button
                  type="button"
                  onClick={() => setSkip3D(false)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#FBF8E9]/40 px-5 text-sm font-semibold text-[#FBF8E9] hover:bg-white/10"
                >
                  Turn animation on
                </button>
              ) : experience === "3d" ? (
                <button
                  type="button"
                  onClick={() => {
                    setSkip3D(true);
                    scrollToId("features");
                  }}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#FBF8E9]/40 px-5 text-sm font-semibold text-[#FBF8E9] hover:bg-white/10"
                >
                  <ChevronsDown className="h-4 w-4" aria-hidden="true" /> Skip animation
                </button>
              ) : null}
            </div>
          </div>
        </div>
        <motion.div
          aria-hidden="true"
          className="mt-4 flex justify-center text-[#8A8B8C]"
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ArrowDown className="h-5 w-5" />
        </motion.div>
      </motion.div>
    </section>
  );
}
