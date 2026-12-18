"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { CreateRoleScreen, InterviewScreen, InviteScreen, ShortlistScreen } from "@/components/product/JourneyScreens";
import { Reveal } from "@/components/ui/MotionProvider";
import { howItWorksContent as c } from "@/data/landing";

const screens = [CreateRoleScreen, InviteScreen, InterviewScreen, ShortlistScreen];

function StepNode({ index, progress }: { index: number; progress: MotionValue<number> }) {
  const at = index / (c.steps.length - 1);
  const bg = useTransform(progress, [Math.max(0, at - 0.08), at], ["#FAFAFA", "#F49426"]);
  const border = useTransform(progress, [Math.max(0, at - 0.08), at], ["#E4E4E4", "#F49426"]);
  return (
    <motion.span
      style={{ backgroundColor: bg, borderColor: border }}
      className="absolute left-5 top-8 z-10 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border-2 font-display text-base text-[#1A1C1E] lg:left-1/2"
      aria-hidden="true"
    >
      {index + 1}
    </motion.span>
  );
}

export function HowItWorksSection({ showHeader = true }: { showHeader?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="how-it-works" aria-labelledby="how-heading" className="overflow-x-clip px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-[1200px]">
        {showHeader && (
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="eyebrow">{c.eyebrow}</p>
            <h2 id="how-heading" className="font-display mt-3 text-4xl text-[#1A1C1E] sm:text-6xl">
              {c.line1}
              <br />
              {c.line2Prefix} <span className="text-[#F49426]">{c.highlight}</span>
            </h2>
          </Reveal>
        )}
        {!showHeader && <h2 id="how-heading" className="sr-only">How HireAI works in four steps</h2>}

        <div ref={ref} className="relative mt-16">
          {/* connector line */}
          <div className="absolute bottom-10 left-5 top-10 w-1 -translate-x-1/2 rounded-full bg-[#E4E4E4] lg:left-1/2" aria-hidden="true">
            <motion.div className="h-full w-full origin-top rounded-full bg-[#F49426]" style={{ scaleY: fill }} />
          </div>

          <ol className="space-y-16 lg:space-y-24">
            {c.steps.map((s, i) => {
              const Screen = screens[i];
              const flip = i % 2 === 1;
              return (
                <li key={s.step} className="relative grid grid-cols-1 items-center gap-8 pl-14 lg:grid-cols-2 lg:gap-24 lg:pl-0">
                  <StepNode index={i} progress={fill} />
                  <motion.div
                    initial={{ opacity: 0, x: flip ? 30 : -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className={flip ? "lg:order-2 lg:pl-4" : "lg:pr-4 lg:text-right"}
                  >
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#F49426]">Step {s.step}</p>
                    <h3 className="font-display mt-2 text-3xl text-[#1A1C1E] sm:text-4xl">{s.title}</h3>
                    <p className={`mt-3 max-w-md text-base leading-relaxed text-[#444748] ${flip ? "" : "lg:ml-auto"}`}>{s.description}</p>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, rotateY: flip ? 22 : -22, rotateX: 6, z: -120, y: 30 }}
                    whileInView={{ opacity: 1, rotateY: 0, rotateX: 0, z: 0, y: 0 }}
                    viewport={{ once: false, amount: 0.35 }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    style={{ transformPerspective: 1100 }}
                    className={`mx-auto w-full max-w-md ${flip ? "lg:order-1" : ""}`}
                  >
                    <Screen />
                  </motion.div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
