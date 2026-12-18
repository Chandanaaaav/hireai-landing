"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "framer-motion";
import { ArrowUpRight, Info } from "lucide-react";
import { ActionLink } from "@/components/ui/ActionLink";
import { MaskLines, Reveal } from "@/components/ui/motion";
import { siteConfig } from "@/config/site";
import { aboutRoomanContent as c } from "@/data/landing";

function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const match = value.match(/^([\d.]+)(.*)$/);
  const target = match ? parseFloat(match[1]) : 0;
  const suffix = match ? match[2] : "";
  const decimals = match && match[1].includes(".") ? 1 : 0;
  const isYear = !suffix && target > 1900;
  const valid = Boolean(match);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView || isYear || !valid) return;
    const controls = animate(0, target, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(`${v.toFixed(decimals)}${suffix}`),
    });
    return () => controls.stop();
  }, [inView, isYear, valid, target, decimals, suffix]);

  return (
    <span ref={ref} aria-label={value}>
      <span aria-hidden="true">{display}</span>
    </span>
  );
}

export function AboutRoomanSection({ showCta = true }: { showCta?: boolean }) {
  return (
    <section id="built-by-rooman" aria-labelledby="rooman-heading" className="px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto grid max-w-[1200px] items-center gap-10 lg:grid-cols-2">
        <Reveal>
          <img src="/brand/Rooman_Logo_Colour_1048px.png" alt="Rooman — Innovate, Integrate, Empower" width={180} height={48} className="h-12 w-auto" />
          <h2 id="rooman-heading" className="font-display mt-6 text-4xl text-[#1A1C1E] sm:text-6xl">
            <MaskLines
              delay={0.15}
              lines={[c.line1, <span key="hl" className="text-[#F49426]">{c.highlight}</span>]}
            />
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#444748] sm:text-lg">{c.description}</p>
          {showCta && (
            <div className="mt-8">
              <ActionLink href={siteConfig.brand.roomanCorporateUrl} external variant="dark">
                <span>Discover Rooman</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </ActionLink>
            </div>
          )}
        </Reveal>

        <div>
          <ul className="grid grid-cols-2 gap-4">
            {c.stats.map((s, i) => (
              <motion.li
                key={s.label}
                initial={{ opacity: 0, y: 40, rotateX: -18, filter: "blur(6px)" }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.15, margin: "0px 0px -8% 0px" }}
                transition={{ delay: 0.15 + i * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6 }}
                style={{ backgroundColor: s.bg, transformPerspective: 800 }}
                className="flex aspect-[5/4] flex-col justify-between rounded-[30px] p-6"
              >
                <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#1A1C1E]/70">Rooman</span>
                <span>
                  <span className="font-display block text-4xl text-[#1A1C1E] sm:text-5xl">
                    <CountUp value={s.value} />
                  </span>
                  <span className="mt-1 block text-sm font-semibold text-[#1A1C1E]">{s.label}</span>
                </span>
              </motion.li>
            ))}
          </ul>
          <p className="mt-4 flex items-start gap-2 text-xs text-[#444748]">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#272B69]" aria-hidden="true" />
            {c.statsNote}
          </p>
        </div>
      </div>
    </section>
  );
}
