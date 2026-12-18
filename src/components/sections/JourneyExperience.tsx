"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ChevronLeft, ChevronRight, LogOut, Pause, Play, RotateCcw } from "lucide-react";
import { GalleryStage } from "@/components/three/GalleryStage";
import { useExperienceMode } from "@/components/three/useExperience";
import { journeyScreens } from "@/components/product/JourneyScreens";
import { DEMO_LABEL, journeyScenes } from "@/data/journey";

const N = journeyScenes.length;
const HOLD = 0.45;
const AUTOPLAY_MS = 5600;

function SceneText({ index, compact = false }: { index: number; compact?: boolean }) {
  const s = journeyScenes[index];
  return (
    <>
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#F49426]">
        Scene {s.number} · {s.stage}
      </p>
      <h3 className={`font-display mt-2 text-[#FBF8E9] ${compact ? "text-2xl sm:text-4xl" : "text-3xl sm:text-5xl"}`}>
        {s.heading} <span className="text-[#F49426]">{s.highlight}</span>
      </h3>
      <p className={`mt-3 text-sm leading-relaxed text-[#D0D2D4] sm:text-base ${compact ? "hidden sm:block" : ""}`}>{s.description}</p>
    </>
  );
}

/** Non-WebGL / reduced-motion / skipped version: every scene stacked, fully readable. */
function StaticJourney() {
  return (
    <div className="mx-auto max-w-[1160px] space-y-16 px-4 py-20 sm:px-6">
      {journeyScenes.map((s, i) => {
        const Screen = journeyScreens[i];
        return (
          <div key={s.id} className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
            <div>
              <SceneText index={i} />
            </div>
            <div className="mx-auto w-full max-w-md">
              <Screen />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function JourneyExperience({ id = "journey" }: { id?: string }) {
  const experience = useExperienceMode();
  const sectionRef = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const [scene, setScene] = useState(0);
  const [playing, setPlaying] = useState(false);
  const isStatic = experience === "static";

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const p = v * (N - HOLD);
    progress.current = p;
    const next = Math.min(N - 1, Math.max(0, Math.floor(p + 0.001)));
    setScene((prev) => (prev === next ? prev : next));
  });

  const goTo = useCallback((i: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const range = el.offsetHeight - window.innerHeight;
    const target = top + ((Math.max(0, Math.min(N - 1, i)) + 0.12) / (N - HOLD)) * range;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: target, behavior: reduce ? "auto" : "smooth" });
  }, []);

  const exit = useCallback(() => {
    setPlaying(false);
    const el = sectionRef.current;
    if (!el) return;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + el.offsetHeight - 80, behavior: "smooth" });
  }, []);

  // Guided tour: advance one scene at a time; stop on manual scrolling.
  useEffect(() => {
    if (!playing) return;
    if (scene >= N - 1) {
      const id = window.setTimeout(() => setPlaying(false), AUTOPLAY_MS);
      return () => window.clearTimeout(id);
    }
    const id = window.setTimeout(() => goTo(scene + 1), AUTOPLAY_MS);
    return () => window.clearTimeout(id);
  }, [playing, scene, goTo]);

  useEffect(() => {
    if (!playing) return;
    const stop = () => setPlaying(false);
    window.addEventListener("wheel", stop, { passive: true });
    window.addEventListener("touchmove", stop, { passive: true });
    return () => {
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchmove", stop);
    };
  }, [playing]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      goTo(scene + 1);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      goTo(scene - 1);
    }
  };

  const Screen = journeyScreens[scene];

  const heading = (
    <div className={isStatic ? "mx-auto max-w-[1160px] px-4 pt-20 sm:px-6" : "sr-only"}>
      <p className="eyebrow">The recruitment journey</p>
      <h2 id={`${id}-heading`} className="font-display mt-3 text-4xl text-[#FBF8E9] sm:text-6xl">
        HIRING A DATA ANALYST, <span className="text-[#F49426]">STEP BY STEP.</span>
      </h2>
      <p className="mt-3 text-sm text-[#A3A5A8]">{DEMO_LABEL}</p>
    </div>
  );

  if (isStatic) {
    return (
      <section id={id} aria-labelledby={`${id}-heading`} className="dark-panel rounded-[40px] bg-[#1A1C1E] text-[#FBF8E9]">
        {heading}
        <StaticJourney />
      </section>
    );
  }

  return (
    <section
      id={id}
      ref={sectionRef}
      aria-labelledby={`${id}-heading`}
      aria-roledescription="interactive product journey"
      onKeyDown={onKeyDown}
      className="dark-panel relative bg-[#1A1C1E] text-[#FBF8E9]"
      style={{ height: `${(N + 0.6) * 100}svh` }}
    >
      {heading}
      <div className="sticky top-0 h-svh overflow-hidden">
        <GalleryStage
          mode="journey"
          progress={progress}
          label="A 3D recruitment gallery. The camera moves through six hiring stages while interview panels come forward from the wall."
          fallback={null}
          className="absolute inset-0"
        />

        <div className="pointer-events-none relative mx-auto flex h-full max-w-[1280px] flex-col px-4 pb-24 pt-24 sm:px-6 sm:pt-28 lg:pb-28">
          <div className="grid flex-1 grid-rows-[auto_1fr] gap-4 lg:grid-cols-[minmax(0,400px)_1fr_minmax(0,430px)] lg:grid-rows-1 lg:items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={`text-${scene}`}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-auto rounded-[30px] bg-[#1A1C1E]/85 p-5 backdrop-blur-sm sm:p-7 lg:self-center"
              >
                <SceneText index={scene} compact />
                <p className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-[#8A8B8C]">{DEMO_LABEL}</p>
              </motion.div>
            </AnimatePresence>
            <div className="hidden lg:block" />
            <div className="relative flex items-end justify-center lg:items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`screen-${scene}`}
                  initial={{ opacity: 0, y: 40, rotateY: -14, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, rotateY: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, rotateY: 10, scale: 0.96 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformPerspective: 1200 }}
                  className="pointer-events-auto w-full max-w-[430px] origin-bottom max-lg:max-h-[46svh] max-lg:overflow-hidden max-sm:scale-[0.92]"
                >
                  <Screen />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="absolute inset-x-0 bottom-0 px-3 pb-3 sm:px-6 sm:pb-5">
          <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-2 rounded-full bg-[#25282B]/90 p-1.5 backdrop-blur-sm sm:p-2">
            <nav aria-label="Journey scenes" className="min-w-0 flex-1 overflow-x-auto">
              <ol className="flex items-center gap-1">
                {journeyScenes.map((s, i) => (
                  <li key={s.id} className="shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setPlaying(false);
                        goTo(i);
                      }}
                      aria-current={i === scene ? "step" : undefined}
                      className={`group inline-flex min-h-[40px] items-center gap-2 rounded-full px-3 text-xs font-bold transition-colors ${
                        i === scene ? "bg-[#F49426] text-[#1A1C1E]" : i < scene ? "text-[#FBF8E9] hover:bg-white/10" : "text-[#8A8B8C] hover:bg-white/10 hover:text-[#FBF8E9]"
                      }`}
                    >
                      <span>{s.number}</span>
                      <span className={i === scene ? "hidden md:inline" : "hidden xl:inline"}>{s.stage}</span>
                    </button>
                  </li>
                ))}
              </ol>
            </nav>
            <div className="flex shrink-0 items-center gap-1">
              <button type="button" onClick={() => goTo(scene - 1)} disabled={scene === 0} aria-label="Previous scene" className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#FBF8E9] hover:bg-white/10 disabled:opacity-30">
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? "Pause guided tour" : "Play guided tour"}
                aria-pressed={playing}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FBF8E9] text-[#1A1C1E] hover:bg-white"
              >
                {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
              </button>
              <button type="button" onClick={() => goTo(scene + 1)} disabled={scene === N - 1} aria-label="Next scene" className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#FBF8E9] hover:bg-white/10 disabled:opacity-30">
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  goTo(0);
                  setPlaying(true);
                }}
                aria-label="Replay journey from the start"
                className="hidden h-10 w-10 items-center justify-center rounded-full text-[#FBF8E9] hover:bg-white/10 sm:inline-flex"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
              </button>
              <button type="button" onClick={exit} className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-3 text-xs font-bold text-[#FBF8E9] hover:bg-white/10">
                <LogOut className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">Exit</span>
                <span className="sr-only sm:hidden">Exit the journey</span>
              </button>
            </div>
          </div>
          <div className="mx-auto mt-2 h-1 max-w-[1280px] overflow-hidden rounded-full bg-white/10" aria-hidden="true">
            <motion.div className="h-full bg-[#F49426]" style={{ scaleX: scrollYProgress, transformOrigin: "0% 50%" }} />
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          Scene {scene + 1} of {N}: {journeyScenes[scene].stage}
        </p>
      </div>
    </section>
  );
}
