"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import type { LaptopStageState } from "@/components/cinema/Laptop3D";
// Plain constant (kept identical to Laptop3D.DIVE_FILL); importing it would pull three.js into this bundle
const DIVE_FILL = 0.5;
import { quadArea, quadCSSMatrix, quadPoint } from "@/components/cinema/quad";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  SkipForward,
} from "lucide-react";
import { LaptopScreens } from "@/components/cinema/LaptopScreens";
import { SilverLaptopFrame } from "@/components/cinema/SilverLaptopFrame";
import { siteConfig } from "@/config/site";
import { eightChapters, storyCandidate } from "@/data/laptopJourney";

// WebGL only runs in the browser
// recruiter-holding-laptop.webp: size and the laptop display's corners (TL, TR, BR, BL) in image px
const PHOTO_W = 1131;
const PHOTO_H = 1391;
// The laptop in the photo (image px). Lid outline when open: TL, TR (top corners), hinge right, hinge left.
const LID_TOP_OPEN: [number, number][] = [
  [60, 528],
  [508, 549],
];
const LID_HINGE: [number, number][] = [
  [108, 859],
  [550, 812],
];
// Where the lid's top corners land when it is closed (the base's front corners)
const BASE_FRONT: [number, number][] = [
  [360, 940],
  [768, 878],
];
const LID_OPEN_DEG = 110;
// Display area inside the lid, as fractions of the lid (left, top, right, bottom)
const SCREEN_INSET = [0.0192, 0.0633, 0.9808, 0.9683];
const LID_EL_W = 800;
const LID_EL_H = 530;

/** Lid quad (TL, TR, hinge R, hinge L) in image px for a lid angle in degrees (0 = closed, LID_OPEN_DEG = open) */
function lidQuadImage(deg: number) {
  const open = (LID_OPEN_DEG * Math.PI) / 180;
  const th = (deg * Math.PI) / 180;
  const top = [0, 1].map((side) => {
    const [hx, hy] = LID_HINGE[side];
    const vx = BASE_FRONT[side][0] - hx;
    const vy = BASE_FRONT[side][1] - hy;
    const ux = LID_TOP_OPEN[side][0] - hx;
    const uy = LID_TOP_OPEN[side][1] - hy;
    // the lid's "up" direction, recovered from its open pose
    const nx = (ux - Math.cos(open) * vx) / Math.sin(open);
    const ny = (uy - Math.cos(open) * vy) / Math.sin(open);
    return [hx + Math.cos(th) * vx + Math.sin(th) * nx, hy + Math.cos(th) * vy + Math.sin(th) * ny];
  });
  return [top[0][0], top[0][1], top[1][0], top[1][1], LID_HINGE[1][0], LID_HINGE[1][1], LID_HINGE[0][0], LID_HINGE[0][1]];
}
const LID_OPEN_AREA_SIGN = Math.sign(quadArea(lidQuadImage(LID_OPEN_DEG)));


const Badge3D = dynamic(() => import("@/components/cinema/Badge3D").then((m) => m.Badge3D), {
  ssr: false,
});
const Laptop3D = dynamic(() => import("@/components/cinema/Laptop3D").then((m) => m.Laptop3D), {
  ssr: false,
});

function clamp01(n: number) {
  return Math.max(0, Math.min(1, n));
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * clamp01(t);
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

/**
 * Scroll progress ranges inside the desktop sticky stage:
 *  0.00 - 0.09 : Hero opening rest (Recruiter + HIREAI wordmark + ID badge + CTAs)
 *  0.09 - 0.21 : Signature Laptop Dive transition into laptop screen
 *  0.21 - 0.88 : Chapters 01 to 07 (0.095 per chapter)
 *  0.88 - 1.00 : Chapter 08 Complete the Journey zoom-out back to recruiter + updated badge
 */
const CHAPTER_SCROLL_TARGETS = [
  0.24, // Ch 01 Create a Job
  0.34, // Ch 02 Invite Candidates
  0.44, // Ch 03 AI Video Interview
  0.54, // Ch 04 Live Proctoring
  0.64, // Ch 05 Interview Transcription
  0.74, // Ch 06 AI-Assisted Evaluation
  0.83, // Ch 07 Smart Shortlisting
  0.94, // Ch 08 Complete the Journey
];

export function CinematicStage() {
  const trackRef = useRef<HTMLDivElement>(null);
  const featuresTargetRef = useRef<HTMLElement | null>(null);

  const [progress, setProgress] = useState(0);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [shortlistedIds, setShortlistedIds] = useState<string[]>([]);
  const [mobileChapter, setMobileChapter] = useState(1);
  const [viewport, setViewport] = useState({ w: 1440, h: 900 });
  // Layout is only known after measuring the window; until then the hero photo stays hidden (no jump)
  const [measured, setMeasured] = useState(false);
  // The ID card is introduced once she and the laptop have settled in
  const [badgeReady, setBadgeReady] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setBadgeReady(true), 900);
    return () => window.clearTimeout(t);
  }, []);
  // Pose inputs for the 3D laptop; it reads this every frame
  const laptopState = useRef<LaptopStageState>({
    inT: 0,
    revT: 0,
    inspectionZoom: 1,
    pointer: { x: 0, y: 0 },
    W: 1440,
    H: 900,
    handX: 650,
    handY: 480,
    heldWidthPx: 280,
    glow: 0,
    photoQuad: null,
    photoScreenOn: 0,
  });

  // Track the stage size so the held pose lands in her hands
  useLayoutEffect(() => {
    const measure = () => {
      setViewport({ w: window.innerWidth, h: window.innerHeight });
      setMeasured(true);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // Locate post-journey target section for Skip Animation
  useEffect(() => {
    featuresTargetRef.current = document.getElementById("features");
  }, []);

  // Sync progress smoothly to native scroll position (no wheel trapping!)
  useEffect(() => {
    let raf = 0;
    const updateScroll = () => {
      if (!trackRef.current) return;
      const rect = trackRef.current.getBoundingClientRect();
      const totalScrollable = trackRef.current.offsetHeight - window.innerHeight;
      if (totalScrollable <= 0) return;
      const raw = -rect.top / totalScrollable;
      setProgress(clamp01(raw));
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const scrollToProgress = useCallback((target: number) => {
    if (!trackRef.current) return;
    const top = trackRef.current.getBoundingClientRect().top + window.scrollY;
    const totalScrollable = trackRef.current.offsetHeight - window.innerHeight;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: top + totalScrollable * clamp01(target),
      behavior: reduce ? "auto" : "smooth",
    });
  }, []);

  const jumpToChapter = useCallback(
    (chapterNum: number) => {
      const idx = Math.max(1, Math.min(8, chapterNum)) - 1;
      setMobileChapter(idx + 1);
      scrollToProgress(CHAPTER_SCROLL_TARGETS[idx]);
    },
    [scrollToProgress]
  );

  // Allow navbar "How It Works" or other triggers to jump cleanly to any chapter
  useEffect(() => {
    const handler = (e: Event) => {
      const custom = e as CustomEvent<{ chapter?: number }>;
      jumpToChapter(custom.detail?.chapter ?? 1);
    };
    window.addEventListener("hireai:jump-chapter", handler);
    return () => window.removeEventListener("hireai:jump-chapter", handler);
  }, [jumpToChapter]);

  const skipToFeatures = () => {
    const target = document.getElementById("features");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleToggleShortlist = (id: string) => {
    setShortlistedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const handleUndoShortlist = (id: string) => {
    setShortlistedIds((prev) => prev.filter((item) => item !== id));
  };

  // Determine discrete stage state from continuous progress
  const activeStage = useMemo(() => {
    if (progress < 0.14) return 0; // Hero + Early Dive
    if (progress < 0.29) return 1;
    if (progress < 0.39) return 2;
    if (progress < 0.49) return 3;
    if (progress < 0.59) return 4;
    if (progress < 0.69) return 5;
    if (progress < 0.785) return 6;
    if (progress < 0.89) return 7;
    return 8; // Ch 08 Zoom-Out
  }, [progress]);

  const activeChapterData =
    activeStage >= 1 && activeStage <= 8 ? eightChapters[activeStage - 1] : null;

  // Ch 08 zoom-out (used by the badge and the returning-phase styling)
  const zoomOutT = smoothstep(0.89, 0.96, progress); // 0 inside Laptop, 1 returned to Recruiter

  // Combined hero visibility factor: visible in opening Hero OR zoomed back out in Ch 08
  const heroPresence = Math.max(1 - smoothstep(0.06, 0.13, progress), zoomOutT);
  const isReturningPhase = progress >= 0.88;

  /*
   * "Into the laptop" camera.
   *  inT  : 0 = laptop held in her hands, 1 = camera pushed into the screen (screen fills the view)
   *  revT : 0 = still inside the screen,  1 = pulled back to the chapter stage
   * Opening dive: push in (0.04–0.13), then the chapter view comes out of the screen (0.13–0.21).
   * Ch 08 return plays the same path backwards (0.885–0.925 back into the screen, 0.925–0.965 out to her hands).
   */
  const inT =
    progress < 0.5 ? smoothstep(0.058, 0.125, progress) : 1 - smoothstep(0.93, 0.965, progress);
  const revT =
    progress < 0.5 ? smoothstep(0.122, 0.178, progress) : 1 - smoothstep(0.885, 0.932, progress);

  /*
   * Her photo: she holds a real laptop. The live HireAI screen is mapped onto its display (PHOTO_SCREEN, image px),
   * then the camera dives into that screen, which straightens out to fill the view and hands over to the 3D laptop.
   */
  const W = viewport.w;
  const H = viewport.h;
  const imgH = Math.min(0.84 * H, 820);
  const imgW = (imgH * PHOTO_W) / PHOTO_H;
  const imgLeft = 0.555 * W - imgW / 2;
  const imgTop = H - imgH;
  const parX = pointer.x * -5;
  const parY = pointer.y * -3;
  const toStage = (x: number, y: number) => [
    imgLeft + (x / PHOTO_W) * imgW + parX,
    imgTop + (y / PHOTO_H) * imgH + parY,
  ];
  const quadToStage = (q: number[]) => [0, 1, 2, 3].flatMap((i) => toStage(q[2 * i], q[2 * i + 1]));
  const screenOf = (lid: number[]) => {
    const [l, t, r, b] = SCREEN_INSET;
    return [quadPoint(lid, l, t), quadPoint(lid, r, t), quadPoint(lid, r, b), quadPoint(lid, l, b)];
  };

  // The laptop is always open (lidT < 1 would swing the lid toward closed)
  const lidT = 1;
  const lidStage = quadToStage(lidQuadImage(LID_OPEN_DEG * lidT));
  const lidFront = Math.sign(quadArea(lidStage)) === LID_OPEN_AREA_SIGN;
  const lidBackQuad = [lidStage[2], lidStage[3], lidStage[0], lidStage[1], lidStage[6], lidStage[7], lidStage[4], lidStage[5]];
  const lidDeg = LID_OPEN_DEG * lidT;
  const photoScreenOn = smoothstep(0.8, 1, lidT);
  const powerGlow = Math.sin(Math.PI * smoothstep(0.85, 1, lidT)) * 0.7;
  // Studio light from above: the lid's back darkens as it turns away, the glass brightens as it faces us
  const lidBackLight = lerp(1.05, 0.68, Math.min(1, lidDeg / 95));
  const lidFrontLight = lerp(0.55, 1, smoothstep(55, LID_OPEN_DEG, lidDeg));
  // The lid's shadow sweeping across the keyboard while it rises
  const shadowLen = Math.max(0, Math.cos((Math.min(lidDeg, 90) * Math.PI) / 180));
  const deckShadowQuad = quadToStage([
    LID_HINGE[0][0],
    LID_HINGE[0][1],
    LID_HINGE[1][0],
    LID_HINGE[1][1],
    LID_HINGE[1][0] + (BASE_FRONT[1][0] - LID_HINGE[1][0]) * shadowLen,
    LID_HINGE[1][1] + (BASE_FRONT[1][1] - LID_HINGE[1][1]) * shadowLen,
    LID_HINGE[0][0] + (BASE_FRONT[0][0] - LID_HINGE[0][0]) * shadowLen,
    LID_HINGE[0][1] + (BASE_FRONT[0][1] - LID_HINGE[0][1]) * shadowLen,
  ]);
  const deckShadowOpacity = lidDeg > 1 && lidDeg < 100 ? Math.sin((Math.PI * lidDeg) / 100) * 0.55 : 0;

  // The camera always dives toward the fully open screen
  const openPts = screenOf(quadToStage(lidQuadImage(LID_OPEN_DEG)));
  const photoPts = screenOf(lidStage);
  const scrX = openPts.reduce((t, q) => t + q[0], 0) / 4;
  const scrY = openPts.reduce((t, q) => t + q[1], 0) / 4;
  const scrW = Math.hypot(openPts[1][0] - openPts[0][0], openPts[1][1] - openPts[0][1]);
  const scrH = Math.hypot(openPts[3][0] - openPts[0][0], openPts[3][1] - openPts[0][1]);

  // End of the dive: the screen floats centred at about half the view height, matching the 3D laptop's zoom pose
  const fillH = Math.max(DIVE_FILL * H, (DIVE_FILL * W) / 1.6);
  const fillW = fillH * 1.6;
  const fillRect = [
    [W / 2 - fillW / 2, H / 2 - fillH / 2],
    [W / 2 + fillW / 2, H / 2 - fillH / 2],
    [W / 2 + fillW / 2, H / 2 + fillH / 2],
    [W / 2 - fillW / 2, H / 2 + fillH / 2],
  ];
  const diveE = inT * inT * (3 - 2 * inT);
  const worldZoom = Math.pow(fillH / scrH, diveE);
  const worldDx = (W / 2 - scrX) * diveE;
  const worldDy = (H / 2 - scrY) * diveE;
  const unwarp = smoothstep(0.55, 1, inT);
  const photoQuad = photoPts.flatMap(([x, y], k) => [
    lerp(scrX + worldZoom * (x - scrX) + worldDx, fillRect[k][0], unwarp),
    lerp(scrY + worldZoom * (y - scrY) + worldDy, fillRect[k][1], unwarp),
  ]);
  const heldWidthPx = (scrW * 3.0) / 2.76;
  const handX = scrX;
  const handY = scrY;
  const worldOpacity = 1 - smoothstep(0.55, 1, inT);

  // Subtle camera push deeper into video interview in Ch 03–06
  const inspectionZoom = activeStage >= 3 && activeStage <= 6 ? 1.03 : 1.0;

  // Light pouring out of the screen while the camera passes through it
  const screenGlow = Math.sin(Math.PI * inT) * (1 - revT);

  // Hand the pose inputs to the 3D laptop (read every frame inside the canvas)
  useLayoutEffect(() => {
    laptopState.current = {
      inT,
      revT,
      inspectionZoom,
      pointer,
      W,
      H,
      handX,
      handY,
      heldWidthPx,
      glow: Math.max(screenGlow, powerGlow),
      photoQuad: revT > 0.0001 ? null : photoQuad,
      photoScreenOn,
    };
  });

  // Left hero copy disappears rapidly at dive start so there is zero overlap with laptop
  const heroCopyOpacity = 1 - smoothstep(0.05, 0.09, progress);
  // Copy steps aside while the laptop flies back into her hands (Ch 08 return), then settles again
  const returnFlight =
    progress > 0.5 ? smoothstep(0.885, 0.905, progress) * (1 - smoothstep(0.955, 0.975, progress)) : 0;
  const chapterCopyOpacity = smoothstep(0.155, 0.195, progress) * (1 - returnFlight);


  // Hanging ID Badge swings upward at dive start, then drops completely back in by Ch 08 rest (0.94)
  const badgeY =
    progress < 0.5
      ? lerp(0, -140, smoothstep(0.052, 0.13, progress))
      : lerp(-140, 0, smoothstep(0.89, 0.935, progress));

  const badgeStatusShortlisted =
    shortlistedIds.includes("ananya") || isReturningPhase;

  return (
    <>
      {/* ============================================================
          DESKTOP / LAPTOP (>=1024px): UNIFIED CINEMATIC SCROLL STAGE
          ============================================================ */}
      <div
        ref={trackRef}
        id="cinematic-story"
        onMouseMove={(e) => {
          const nx = (e.clientX / window.innerWidth - 0.5) * 2;
          const ny = (e.clientY / window.innerHeight - 0.5) * 2;
          setPointer({ x: nx, y: ny });
        }}
        className="relative hidden h-[760vh] lg:block"
      >
        <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#1A1C1E] text-[#FBF8E9]">
          {/* Studio Cyclorama Lighting (Rooman Navy + Charcoal + Warm Orange Rim Glow) */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(62% 62% at 54% 48%, rgba(39,43,105,0.88) 0%, rgba(26,28,30,0.96) 68%, #151719 100%)",
            }}
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute left-1/2 top-[28%] h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[#F49426]/12 blur-[120px]"
            aria-hidden="true"
          />
          {/* Subtle floor horizon glow */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[28vh] bg-gradient-to-t from-black/75 via-black/25 to-transparent"
            aria-hidden="true"
          />

          {/* Subtle Minimalist Studio Desk Silhouette on lower right/left echo (no text interference) */}
          <div
            className="pointer-events-none absolute bottom-0 left-[2%] z-[3] h-[180px] w-[260px] transition-opacity duration-500"
            style={{
              opacity: heroCopyOpacity * 0.45,
              transform: `translate3d(${pointer.x * -6}px, ${pointer.y * -4}px, 0)`,
            }}
            aria-hidden="true"
          >
            <div className="absolute bottom-8 left-4 h-3 w-48 rounded-full bg-white/10 blur-[1px]" />
            <div className="absolute bottom-11 left-12 h-8 w-16 rounded-t-md border border-white/15 bg-[#25282B]/80" />
            <div className="absolute bottom-11 left-32 h-6 w-5 rounded-t-sm bg-[#FBF8E9]/35" />
          </div>

          {/* CAMERA: her photo zooms around the laptop screen as we dive into it */}
          <div
            suppressHydrationWarning
            className="pointer-events-none absolute inset-0 z-[5]"
            style={{
              transformOrigin: `${scrX}px ${scrY}px`,
              transform: `translate(${worldDx}px, ${worldDy}px) scale(${worldZoom})`,
              opacity: measured ? worldOpacity : 0,
              visibility: measured && worldOpacity >= 0.01 ? "visible" : "hidden",
            }}
          >
          {/* LAYER 2: Recruiter holding the laptop (its display is replaced by the live HireAI screen) */}
          <img
            src="/cinema/recruiter-holding-laptop-base.webp"
            alt="HireAI by Rooman recruitment specialist holding an open laptop"
            className="pointer-events-none absolute z-[15] max-w-none select-none drop-shadow-[0_24px_50px_rgba(0,0,0,0.75)]"
            style={{
              left: imgLeft + parX,
              top: imgTop + parY,
              width: imgW,
              height: imgH,
            }}
            draggable={false}
          />
          {/* Lid shadow on the keyboard while it opens */}
          <div
            suppressHydrationWarning
            className="pointer-events-none absolute left-0 top-0 z-[16]"
            style={{
              width: 400,
              height: 200,
              transformOrigin: "0 0",
              transform: quadCSSMatrix(400, 200, deckShadowQuad),
              opacity: deckShadowOpacity,
              visibility: deckShadowOpacity > 0.01 ? "visible" : "hidden",
              background: "linear-gradient(180deg, rgba(0,0,0,0.75), rgba(0,0,0,0.25) 70%, rgba(0,0,0,0))",
              filter: "blur(2px)",
            }}
            aria-hidden="true"
          />
          {/* The laptop lid: hinged on the base in the photo, she opens it on load */}
          <div
            suppressHydrationWarning
            className="pointer-events-none absolute left-0 top-0 z-[16] overflow-hidden rounded-[16px] border-[3px] border-[#c3c7ce] bg-[#08090b] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]"
            style={{
              width: LID_EL_W,
              height: LID_EL_H,
              transformOrigin: "0 0",
              transform: quadCSSMatrix(LID_EL_W, LID_EL_H, lidStage),
              visibility: lidFront ? "visible" : "hidden",
              filter: lidFrontLight < 0.999 ? `brightness(${lidFrontLight})` : undefined,
            }}
            aria-hidden="true"
          >
            <span className="absolute left-1/2 top-[11px] h-[7px] w-[7px] -translate-x-1/2 rounded-full bg-[#1c2430] ring-1 ring-white/10" />
            {/* display glass before it powers on */}
            <div
              className="absolute bg-[#0d0f12]"
              style={{
                left: `${SCREEN_INSET[0] * 100}%`,
                top: `${SCREEN_INSET[1] * 100}%`,
                right: `${(1 - SCREEN_INSET[2]) * 100}%`,
                bottom: `${(1 - SCREEN_INSET[3]) * 100}%`,
                backgroundImage: "linear-gradient(135deg, rgba(255,255,255,0.07), transparent 45%)",
              }}
            />
          </div>
          <div
            suppressHydrationWarning
            className="pointer-events-none absolute left-0 top-0 z-[16] flex items-center justify-center overflow-hidden rounded-[16px] border-[3px] border-[#d9dce1]"
            style={{
              width: LID_EL_W,
              height: LID_EL_H,
              transformOrigin: "0 0",
              transform: quadCSSMatrix(LID_EL_W, LID_EL_H, lidBackQuad),
              visibility: lidFront ? "hidden" : "visible",
              background: "linear-gradient(160deg, #e6e8ec 0%, #c6cad1 48%, #aeb3bb 100%)",
              filter: `brightness(${lidBackLight})`,
            }}
            aria-hidden="true"
          >
            <img src="/brand/Rooman_Shield_Icon_180px.png" alt="" className="h-[150px] w-[150px] opacity-80" draggable={false} />
          </div>
          {/* Her right hand and forearm stay in front of the lid while it swings up */}
          <img
            src="/cinema/recruiter-holding-laptop-base.webp"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute z-[17] max-w-none select-none"
            style={{
              left: imgLeft + parX,
              top: imgTop + parY,
              width: imgW,
              height: imgH,
              clipPath:
                "polygon(42.3% 62.7%, 43.5% 61.7%, 46.9% 60.0%, 49.5% 58.6%, 53.1% 57.9%, 56.6% 57.9%, 63.7% 57.5%, 72.5% 56.8%, 72.5% 72.6%, 54.1% 72.6%, 54.1% 68.7%, 55.0% 65.8%, 56.6% 64.9%, 50.8% 64.7%, 46.0% 64.9%, 44.7% 64.1%, 46.9% 63.1%, 43.0% 63.6%)",
            }}
            draggable={false}
          />
          {/* Warm studio rim highlight during Ch 08 return */}
          {isReturningPhase && (
            <div
              className="pointer-events-none absolute z-[16] h-24 w-24 rounded-full bg-[#F49426]/20 blur-2xl"
              style={{ left: imgLeft + 0.62 * imgW, top: imgTop + 0.12 * imgH }}
              aria-hidden="true"
            />
          )}
          </div>

          {/* Light spilling out of the screen as the camera passes through it */}
          <div
            className="pointer-events-none absolute z-[21] rounded-full"
            style={{
              left: W / 2 - 0.6 * W,
              top: H / 2 - 0.6 * H,
              width: 1.2 * W,
              height: 1.2 * H,
              background: "radial-gradient(closest-side, rgba(255,244,224,0.55), rgba(244,148,38,0.18) 55%, transparent)",
              opacity: screenGlow * 0.9,
            }}
            aria-hidden="true"
          />

          {/* LAYER 3: OPENING HERO EDITORIAL COPY (Clear below floating navbar!) */}
          <div
            className="absolute left-[4%] top-[54%] z-[30] w-[min(410px,33vw)]"
            style={{
              opacity: heroCopyOpacity,
              pointerEvents: heroCopyOpacity > 0.2 ? "auto" : "none",
              transform: `translate3d(${lerp(0, -40, 1 - heroCopyOpacity)}px, calc(-50% + ${lerp(0, -24, 1 - heroCopyOpacity)}px), 0)`,
            }}
          >
            <p className="eyebrow">AI-POWERED RECRUITMENT BY ROOMAN</p>
            <h1 className="font-display mt-3 text-[clamp(32px,3.6vw,50px)] leading-[0.98] text-[#FBF8E9]">
              DISCOVER TALENT <br />
              BEYOND THE{" "}
              <span className="text-[#F49426]">RESUME.</span>
            </h1>
            <p className="mt-4 max-w-[38ch] text-base leading-relaxed text-[#D0D2D4]">
              Conduct AI-powered interviews, evaluate candidate responses and build your shortlist in one recruitment platform.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href={siteConfig.routes.startFree}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#F49426] px-6 text-sm font-bold text-[#1A1C1E] transition-colors hover:bg-[#E08218]"
              >
                <span>Start for Free</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={() => jumpToChapter(1)}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 text-sm font-semibold text-[#FBF8E9] backdrop-blur-sm transition-colors hover:border-[#F49426] hover:bg-white/15"
              >
                <span>See How It Works</span>
              </button>
            </div>
          </div>

          {/* LAYER 4: CONTINUOUS 3D SILVER LAPTOP (Held in hands at Hero & Ch 08, Centred Interactive Stage in Ch 01–07) */}
          <Laptop3D
            className="pointer-events-none absolute inset-0 z-[22]"
            stateRef={laptopState}
            screen={
              <LaptopScreens
                chapterIndex={activeStage}
                shortlistedIds={shortlistedIds}
                onToggleShortlist={handleToggleShortlist}
                onUndoShortlist={handleUndoShortlist}
                onJumpToChapter={jumpToChapter}
              />
            }
          />

          {/* LAYER 5: CHAPTER COMMENTARY HUD (Outside left edge of laptop — ZERO text overlap!) */}
          {activeChapterData && (
            <div
              className="absolute left-[4%] top-1/2 z-[32] w-[min(390px,30vw)] -translate-y-1/2 pt-6"
              style={{
                opacity: chapterCopyOpacity,
                pointerEvents: chapterCopyOpacity > 0.35 ? "auto" : "none",
                // Slides out from the laptop side as the chapter view emerges
                transform: `translate3d(${(1 - chapterCopyOpacity) * 90}px, 0, 0) scale(${lerp(0.94, 1, chapterCopyOpacity)})`,
                transformOrigin: "right center",
              }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeChapterData.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="eyebrow">{activeChapterData.eyebrow}</p>
                  <h2 className="font-display mt-3 text-[clamp(28px,3vw,42px)] leading-[1.02] text-[#FBF8E9]">
                    {activeChapterData.headingLine1}{" "}
                    <span className="text-[#F49426]">{activeChapterData.headingHighlight}</span>
                  </h2>
                  <p className="mt-3.5 text-sm leading-relaxed text-[#D0D2D4] sm:text-base">
                    {activeChapterData.description}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <Link
                      href={activeChapterData.featureHref}
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-[#F49426] px-5 text-xs font-bold uppercase tracking-wider text-[#1A1C1E] transition-colors hover:bg-[#E08218]"
                    >
                      <span>{activeChapterData.featureLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    {activeStage === 8 && (
                      <button
                        type="button"
                        onClick={skipToFeatures}
                        className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 text-xs font-semibold text-[#FBF8E9] hover:border-[#F49426]"
                      >
                        <span>Explore platform below</span>
                        <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          )}

          {/* LAYER 6: HANGING INTERACTIVE CANDIDATE ID CARD (hangs below the navbar, lifts away in the dive, returns in Ch 08) */}
          <div
            className="absolute right-[3%] top-[76px] z-[38]"
            style={{
              transform: `translate3d(0, ${badgeY}%, 0)`,
              opacity: heroPresence,
              pointerEvents: heroPresence > 0.45 ? "auto" : "none",
            }}
          >
            <div className="relative h-[min(560px,calc(100svh-150px))] w-[min(360px,24vw)]">
              {badgeReady && (
                <Badge3D
                  shortlisted={badgeStatusShortlisted}
                  onInspect={() => jumpToChapter(3)}
                  paused={heroPresence < 0.02}
                />
              )}
            </div>
          </div>

          {/* BOTTOM SCROLL CUE (Hero Only) */}
          <div
            className="pointer-events-none absolute bottom-5 left-1/2 z-[30] -translate-x-1/2"
            style={{ opacity: heroCopyOpacity }}
          >
            <button
              type="button"
              onClick={() => jumpToChapter(1)}
              className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/35 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#FBF8E9] backdrop-blur-md transition-colors hover:border-[#F49426]"
            >
              <span>Scroll to explore the hiring journey ↓</span>
            </button>
          </div>

          {/* PERSISTENT 8-CHAPTER NAVIGATION DOCK & SKIP CONTROL (Centered inside sticky stage) */}
          <div
            className="absolute bottom-4 left-1/2 z-[40] flex w-[min(94vw,980px)] items-center justify-between gap-3 rounded-full border border-white/15 bg-[#121417]/92 px-3.5 py-2 shadow-[0_14px_38px_rgba(0,0,0,0.65)] backdrop-blur-md transition-opacity duration-300"
            style={{
              opacity: activeStage >= 1 ? 1 : 0,
              pointerEvents: activeStage >= 1 ? "auto" : "none",
              transform: "translateX(-50%)",
            }}
          >
            <div className="flex items-center gap-1 overflow-x-auto py-0.5">
              {eightChapters.map((ch, idx) => {
                const n = idx + 1;
                const current = activeStage === n;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => jumpToChapter(n)}
                    className={`rounded-full px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-colors ${
                      current
                        ? "bg-[#F49426] text-[#1A1C1E]"
                        : "text-[#D0D2D4] hover:bg-white/10 hover:text-[#FBF8E9]"
                    }`}
                  >
                    {ch.number}
                  </button>
                );
              })}
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={() => jumpToChapter(Math.max(1, activeStage - 1))}
                aria-label="Previous chapter"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-[#FBF8E9] hover:border-[#F49426]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  activeStage < 8 ? jumpToChapter(activeStage + 1) : skipToFeatures()
                }
                aria-label="Next chapter"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-[#FBF8E9] hover:border-[#F49426]"
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={skipToFeatures}
                className="inline-flex h-8 items-center gap-1 rounded-full bg-white/10 px-3 text-[11px] font-bold text-[#FBF8E9] hover:bg-white/20"
              >
                <SkipForward className="h-3 w-3 text-[#F49426]" />
                <span>Skip Animation</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ============================================================
          MOBILE / TABLET (<1024px): SIMPLIFIED CAMERA PATH + INTERACTIVE STORY
          ============================================================ */}
      <section className="relative overflow-hidden bg-[#1A1C1E] pb-14 pt-24 text-[#FBF8E9] lg:hidden">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(85% 65% at 50% 25%, rgba(39,43,105,0.85) 0%, #1A1C1E 80%)",
          }}
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
          {/* Mobile Hero Header with Recruiter */}
          <div className="relative pt-4 text-center">
            <div className="flex justify-center">
              <img
                src="/cinema/recruiter-holding-laptop.webp"
                alt="HireAI by Rooman specialist holding an open laptop"
                className="h-[290px] w-auto object-contain drop-shadow-[0_18px_35px_rgba(0,0,0,0.7)]"
              />
            </div>
          </div>

          <div className="mt-4 text-center">
            <p className="eyebrow">AI-POWERED RECRUITMENT BY ROOMAN</p>
            <h1 className="font-display mt-2 text-3xl leading-[1.02] sm:text-4xl">
              DISCOVER TALENT BEYOND THE <span className="text-[#F49426]">RESUME.</span>
            </h1>
            <p className="mx-auto mt-3 max-w-md text-sm text-[#D0D2D4]">
              Conduct AI-powered interviews, evaluate candidate responses and build your shortlist in one recruitment platform.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2.5">
              <Link
                href={siteConfig.routes.startFree}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#F49426] px-5 text-sm font-bold text-[#1A1C1E]"
              >
                <span>Start for Free</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#mobile-story-player"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-5 text-sm font-semibold text-[#FBF8E9]"
              >
                See How It Works
              </a>
            </div>
          </div>

          {/* Compact Sample Profile Card on Mobile */}
          <div className="mx-auto mt-7 max-w-sm rounded-2xl border border-white/20 bg-white/10 p-3.5 backdrop-blur-md">
            <div className="flex items-center gap-3">
              <img
                src={storyCandidate.portrait}
                alt={storyCandidate.name}
                className="h-14 w-14 rounded-xl object-cover object-top"
              />
              <div className="min-w-0 flex-1 text-left">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-extrabold">{storyCandidate.name}</p>
                  <span className="rounded-full bg-[#F49426]/20 px-2 py-0.5 text-[9px] font-bold uppercase text-[#F49426]">
                    Sample Profile
                  </span>
                </div>
                <p className="text-xs text-[#D0D2D4]">
                  {storyCandidate.role} · SQL, Python, Power BI
                </p>
                <p className="mt-1 inline-flex items-center gap-1 text-[11px] font-bold text-[#7DCA86]">
                  <CheckCircle2 className="h-3 w-3" />
                  {shortlistedIds.includes("ananya") || mobileChapter === 8
                    ? "SHORTLISTED"
                    : "Interview Scheduled"}
                </p>
              </div>
            </div>
          </div>

          {/* Mobile 8-Chapter Interactive Laptop Journey */}
          <div id="mobile-story-player" className="mt-10 scroll-mt-20 space-y-4">
            <div className="flex gap-1.5 overflow-x-auto pb-2">
              {eightChapters.map((ch, i) => {
                const n = i + 1;
                const active = mobileChapter === n;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => setMobileChapter(n)}
                    className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold ${
                      active
                        ? "bg-[#F49426] text-[#1A1C1E]"
                        : "border border-white/15 bg-white/5 text-[#D0D2D4]"
                    }`}
                  >
                    {ch.number}
                  </button>
                );
              })}
            </div>

            <div>
              <p className="eyebrow">{eightChapters[mobileChapter - 1].eyebrow}</p>
              <h2 className="font-display mt-1.5 text-2xl leading-tight">
                {eightChapters[mobileChapter - 1].headingLine1}{" "}
                <span className="text-[#F49426]">
                  {eightChapters[mobileChapter - 1].headingHighlight}
                </span>
              </h2>
              <p className="mt-2 text-sm text-[#D0D2D4]">
                {eightChapters[mobileChapter - 1].description}
              </p>
            </div>

            <SilverLaptopFrame>
              <LaptopScreens
                chapterIndex={mobileChapter}
                shortlistedIds={shortlistedIds}
                onToggleShortlist={handleToggleShortlist}
                onUndoShortlist={handleUndoShortlist}
                onJumpToChapter={(n) => setMobileChapter(n)}
              />
            </SilverLaptopFrame>
          </div>
        </div>
      </section>
    </>
  );
}
