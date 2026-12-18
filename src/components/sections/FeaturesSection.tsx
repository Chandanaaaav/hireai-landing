"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { allFeatures } from "@/data/features";
import { SilverLaptopFrame } from "@/components/cinema/SilverLaptopFrame";
import { FeaturePreview } from "@/components/product/FeaturePreview";
import { MaskLines, Reveal } from "@/components/ui/motion";

export function FeaturesSection({
  scope = "home",
  showHeader = true,
}: {
  scope?: "home" | "all";
  showHeader?: boolean;
}) {
  const [selectedId, setSelectedId] = useState(allFeatures[0].id);
  const selected = allFeatures.find((f) => f.id === selectedId) ?? allFeatures[0];

  return (
    <section id="features" className="bg-[#FAFAFA] py-20 sm:py-24">
      <div className="mx-auto max-w-[1260px] px-4 sm:px-8">
        {showHeader && (
          <div className="max-w-3xl">
            <Reveal y={16} blur={false}>
              <p className="eyebrow">PLATFORM CAPABILITIES</p>
            </Reveal>
            <h2 className="font-display mt-3 text-[clamp(32px,4.4vw,52px)] leading-[1.02] text-[#1A1C1E]">
              <MaskLines
                lines={[
                  "EVERYTHING YOU NEED",
                  <span key="line">
                    TO <span className="text-[#F49426]">HIRE SMARTER.</span>
                  </span>,
                ]}
              />
            </h2>
            <Reveal delay={0.2}>
              <p className="mt-4 max-w-2xl text-base text-[#444748] sm:text-lg">
                Select any HireAI capability below to inspect how the interactive platform supports structured recruitment from first invite to final decision.
              </p>
            </Reveal>
          </div>
        )}

        <div className={`${showHeader ? "mt-12" : "mt-2"} grid items-start gap-8 lg:grid-cols-12`}>
          {/* Asymmetric Capability Selector Pills + Active Feature Narrative */}
          <Reveal className="lg:col-span-5" delay={0.1}>
            <div
              role="tablist"
              aria-label="HireAI platform capabilities"
              className="flex flex-wrap gap-2"
            >
              {allFeatures.map((feature) => {
                const active = feature.id === selected.id;
                return (
                  <button
                    key={feature.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedId(feature.id)}
                    className={`rounded-full px-3.5 py-2 text-xs font-bold transition-all sm:text-[13px] ${
                      active
                        ? "bg-[#272B69] text-[#FBF8E9] shadow-sm"
                        : "border border-[#E4E4E4] bg-white text-[#1A1C1E] hover:border-[#F49426] hover:bg-[#FBF8E9]"
                    }`}
                  >
                    <span className="mr-1.5 text-[10px] text-[#F49426]">{feature.number}</span>
                    {feature.title}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="mt-6 rounded-[28px] border border-[#E4E4E4] bg-white p-6 shadow-[0_8px_30px_rgba(26,28,30,0.05)]"
              >
                <span className="inline-block rounded-full bg-[#FBF8E9] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#F49426] ring-1 ring-[#F49426]/30">
                  {selected.tag} · {selected.number}
                </span>
                <h3 className="font-display mt-3 text-2xl leading-[1.06] text-[#1A1C1E]">
                  {selected.benefitHeading[0]}{" "}
                  <span className="text-[#F49426]">{selected.benefitHeading[1]}</span>
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#444748] sm:text-base">
                  {selected.description}
                </p>

                <ul className="mt-4 space-y-2 border-t border-[#E4E4E4] pt-4 text-xs text-[#1A1C1E] sm:text-sm">
                  {selected.recruiterBenefits.slice(0, 3).map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F49426]" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link
                    href={`/features/${selected.id}`}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#F49426] px-5 text-xs font-bold uppercase tracking-wider text-[#1A1C1E] transition-colors hover:bg-[#E08218]"
                  >
                    <span>Explore Feature</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  {scope === "home" && (
                    <Link
                      href="/features"
                      className="inline-flex min-h-[42px] items-center rounded-full border border-[#E4E4E4] px-4 text-xs font-bold text-[#272B69] hover:border-[#272B69]"
                    >
                      View all 12 capabilities
                    </Link>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </Reveal>

          {/* Interactive Silver Laptop Showcase — flips up in 3D as it enters */}
          <Reveal
            tilt={14}
            y={60}
            scale={0.94}
            delay={0.15}
            className="rounded-[34px] bg-gradient-to-br from-[#1A1C1E] via-[#222546] to-[#1A1C1E] p-5 shadow-[0_24px_60px_-20px_rgba(26,28,30,0.45)] sm:p-7 lg:col-span-7"
          >
            <SilverLaptopFrame>
              <div className="flex h-full w-full items-center justify-center overflow-y-auto bg-[#FAFAFA] p-2.5 sm:p-3">
                <div className="w-full scale-[0.94] origin-center">
                  <FeaturePreview kind={selected.preview} />
                </div>
              </div>
            </SilverLaptopFrame>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
