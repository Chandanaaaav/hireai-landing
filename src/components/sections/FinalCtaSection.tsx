import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { finalCtaContent } from "@/data/landing";
import { siteConfig } from "@/config/site";
import { MaskLines, Reveal } from "@/components/ui/motion";

export function FinalCtaSection() {
  const c = finalCtaContent;

  return (
    <section
      aria-labelledby="final-cta-heading"
      className="dark-panel px-4 py-10 sm:px-6 sm:py-16"
    >
      <div className="relative mx-auto max-w-[1260px] overflow-hidden rounded-[40px] bg-[#1A1C1E] text-[#FBF8E9] shadow-[0_30px_70px_-24px_rgba(0,0,0,0.6)]">
        {/* Consistent Rooman Navy & Warm Orange Rim Studio Lighting — ZERO floating UI cards behind text */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(58% 72% at 76% 52%, rgba(39,43,105,0.82) 0%, rgba(26,28,30,0.96) 65%, #16181A 100%)",
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute right-[12%] top-[20%] h-72 w-72 rounded-full bg-[#F49426]/12 blur-[90px]"
          aria-hidden="true"
        />

        <div className="relative grid items-end gap-8 px-6 pt-14 sm:px-14 sm:pt-18 lg:grid-cols-12 lg:gap-10">
          {/* Calm Clear Left Copy + Actions */}
          <div className="pb-12 text-left sm:pb-16 lg:col-span-7">
            <Reveal y={16} blur={false}>
              <p className="eyebrow">GET STARTED WITH HIREAI</p>
            </Reveal>
            <h2
              id="final-cta-heading"
              className="font-display mt-3 text-[clamp(2.25rem,4.6vw,4.25rem)] leading-[0.98] text-[#FBF8E9]"
            >
              <MaskLines lines={[c.line1, <span key="hl" className="text-[#F49426]">{c.highlight}</span>]} />
            </h2>
            <Reveal delay={0.2}>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#D0D2D4] sm:text-lg">
                {c.description}
              </p>
            </Reveal>
            <Reveal delay={0.32} className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={siteConfig.routes.startFree}
                className="group inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#F49426] px-7 text-sm font-bold text-[#1A1C1E] transition-colors hover:bg-[#E08218] sm:text-base"
              >
                <span>{c.primaryCta}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href={siteConfig.routes.bookDemo}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/25 bg-white/5 px-7 text-sm font-bold text-[#FBF8E9] transition-colors hover:border-[#F49426] hover:bg-white/10 sm:text-base"
              >
                <span>{c.secondaryCta} →</span>
              </Link>
            </Reveal>
          </div>

          {/* Right: Same Realistic HR Recruiter Returning Calmly */}
          <Reveal
            y={120}
            scale={0.92}
            delay={0.15}
            style={{ transformOrigin: "50% 100%" }}
            className="flex justify-center lg:col-span-5 lg:justify-end"
          >
            <img
              src="/cinema/recruiter-waist-clean.png"
              alt="HireAI recruitment specialist ready to help your team start interviewing"
              className="h-[300px] w-auto object-contain object-bottom drop-shadow-[0_18px_40px_rgba(0,0,0,0.65)] sm:h-[380px]"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
