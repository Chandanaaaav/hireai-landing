"use client";

/**
 * Cinematic motion primitives for the landing page.
 *
 * - <SectionTransition>  scroll-linked 3D "panel" entrance + exit for whole sections
 * - <Reveal>             one-shot fade / blur / slide-up for any block
 * - <Stagger>/<StaggerItem> staggered children (cards, list items, columns)
 * - <MaskLines>          headline line-mask reveal (each line slides up out of a clip)
 * - <Parallax>           scroll-linked vertical drift for photos
 *
 * Safety rules shared by every primitive:
 * - Server HTML and the first client render are identical (no motion styles until mounted),
 *   so there is no hydration mismatch and no flash of hidden content without JS for the
 *   scroll-linked primitives.
 * - Scroll-linked values are derived from the live scroll position, so jumping straight to
 *   an anchor (/#faq) or flinging the page always lands on the fully-visible state.
 * - prefers-reduced-motion renders everything static.
 */

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import { useRef, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

const noopSubscribe = () => () => {};
/** false on the server and during hydration, true afterwards. */
function useIsClient() {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}

/** True when scroll-linked motion should run (mounted and user allows motion). */
function useMotionEnabled() {
  const isClient = useIsClient();
  const reduce = useReducedMotion();
  return isClient && !reduce;
}

/* -------------------------------------------------------------------------- */
/*                              SectionTransition                             */
/* -------------------------------------------------------------------------- */

interface SectionTransitionProps {
  children: ReactNode;
  className?: string;
  /** Dim + recede as the section scrolls out of the top (default true). */
  exit?: boolean;
  /** Entrance tilt in degrees (default 8). */
  tilt?: number;
  /** Rise/tilt/fade in on entry (default true). Off for the section right after the hero, so no gap shows. */
  enter?: boolean;
}

/**
 * Wraps a whole section. As it enters from the bottom it rises over the previous section
 * with a perspective tilt (rotateX tilt → 0), scale 0.96 → 1, opacity and a blur-in.
 * As its bottom edge leaves the top of the viewport it gently scales down and dims, so the
 * next panel appears to slide over it. Fully scroll-linked (no one-shot state to get stuck).
 */
export function SectionTransition({
  children,
  className,
  exit = true,
  tilt = 8,
  enter = true,
}: SectionTransitionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const enabled = useMotionEnabled();

  // 0 when the section's top touches the viewport bottom, 1 once it reaches 65% height.
  const { scrollYProgress: enterP } = useScroll({
    target: ref,
    offset: ["start end", "start 0.65"],
  });
  // 0 while the section's bottom is below 30% of the viewport, 1 once it has left the top.
  const { scrollYProgress: leave } = useScroll({
    target: ref,
    offset: ["end 0.3", "end start"],
  });

  const y = useTransform(enterP, [0, 1], [enter ? 90 : 0, 0]);
  const rotateX = useTransform(enterP, [0, 1], [enter ? tilt : 0, 0]);
  const enterScale = useTransform(enterP, [0, 1], [enter ? 0.96 : 1, 1]);
  const leaveScale = useTransform(leave, [0, 1], [1, exit ? 0.94 : 1]);
  const scale = useTransform<number, number>([enterScale, leaveScale], ([a, b]) => a * b);
  const enterOpacity = useTransform(enterP, [0, 0.85], [enter ? 0.55 : 1, 1]);
  const leaveOpacity = useTransform(leave, [0, 1], [1, exit ? 0.5 : 1]);
  const opacity = useTransform<number, number>(
    [enterOpacity, leaveOpacity],
    ([a, b]) => a * b,
  );
  const filter = useTransform(enterP, (v): string =>
    !enter || v >= 0.98 ? "none" : `blur(${((1 - v) * 3).toFixed(2)}px)`,
  );

  return (
    <motion.div
      ref={ref}
      className={className}
      style={
        enabled
          ? {
              y,
              rotateX,
              scale,
              opacity,
              filter,
              transformPerspective: 1600,
              transformOrigin: "50% 0%",
            }
          : undefined
      }
    >
      {children}
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                   Reveal                                   */
/* -------------------------------------------------------------------------- */

const VIEWPORT = { once: true, amount: 0.15, margin: "0px 0px -8% 0px" } as const;

type RevealTag = "div" | "li" | "span" | "p";

const MOTION_TAGS = {
  div: motion.div,
  li: motion.li,
  span: motion.span,
  p: motion.p,
} as const;

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Vertical travel in px (default 28). */
  y?: number;
  /** Adds a soft blur-in (default true). */
  blur?: boolean;
  /** Optional 3D flip-up: starting rotateX in degrees (e.g. 12 for big panels). */
  tilt?: number;
  /** Starting scale (default 1). */
  scale?: number;
  as?: RevealTag;
  style?: CSSProperties;
}

/** One-shot fade + slide-up + blur-in (optionally 3D tilt) when the block scrolls into view. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  blur = true,
  tilt = 0,
  scale = 1,
  as = "div",
  style,
}: RevealProps) {
  const reduce = useReducedMotion();
  const Comp = MOTION_TAGS[as];
  if (reduce) {
    return (
      <Comp className={className} style={style}>
        {children}
      </Comp>
    );
  }
  return (
    <Comp
      className={className}
      style={tilt ? { transformPerspective: 1200, transformOrigin: "50% 100%", ...style } : style}
      initial={{ opacity: 0, y, rotateX: tilt, scale, filter: blur ? "blur(8px)" : "blur(0px)" }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1, filter: "blur(0px)" }}
      viewport={VIEWPORT}
      transition={{ duration: tilt ? 1 : 0.8, delay, ease: EASE }}
    >
      {children}
    </Comp>
  );
}

/* -------------------------------------------------------------------------- */
/*                               Stagger / Item                               */
/* -------------------------------------------------------------------------- */

const staggerParent = (stagger: number, delay: number): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren: delay } },
});

const itemVariants: Record<"rise" | "tilt", Variants> = {
  rise: {
    hidden: { opacity: 0, y: 30, filter: "blur(6px)" },
    show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: EASE } },
  },
  tilt: {
    hidden: { opacity: 0, y: 40, rotateX: -18, filter: "blur(6px)" },
    show: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      filter: "blur(0px)",
      transition: { duration: 0.8, ease: EASE },
    },
  },
};

interface StaggerProps {
  children: ReactNode;
  className?: string;
  /** Seconds between children (default 0.08). */
  stagger?: number;
  delay?: number;
  as?: "div" | "ul" | "ol";
  role?: string;
  "aria-label"?: string;
}

const STAGGER_TAGS = { div: motion.div, ul: motion.ul, ol: motion.ol } as const;

/** Parent that staggers its <StaggerItem> children in when it scrolls into view. */
export function Stagger({
  children,
  className,
  stagger = 0.08,
  delay = 0,
  as = "div",
  ...rest
}: StaggerProps) {
  const reduce = useReducedMotion();
  const Comp = STAGGER_TAGS[as];
  if (reduce) {
    return (
      <Comp className={className} {...rest}>
        {children}
      </Comp>
    );
  }
  return (
    <Comp
      className={className}
      variants={staggerParent(stagger, delay)}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      {...rest}
    >
      {children}
    </Comp>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
  as?: RevealTag;
  /** "rise" (default) or "tilt" (3D flip-up, for cards). */
  variant?: "rise" | "tilt";
  style?: CSSProperties;
  whileHover?: { y?: number; scale?: number };
}

/** Child of <Stagger>; inherits the parent's in-view trigger. */
export function StaggerItem({
  children,
  className,
  as = "div",
  variant = "rise",
  style,
  whileHover,
}: StaggerItemProps) {
  const Comp = MOTION_TAGS[as];
  return (
    <Comp
      className={className}
      variants={itemVariants[variant]}
      whileHover={whileHover}
      style={variant === "tilt" ? { transformPerspective: 900, ...style } : style}
    >
      {children}
    </Comp>
  );
}

/* -------------------------------------------------------------------------- */
/*                                  MaskLines                                 */
/* -------------------------------------------------------------------------- */

interface MaskLinesProps {
  /** Each entry renders as its own line (a <br/> is implied between lines). */
  lines: ReactNode[];
  delay?: number;
  className?: string;
}

/**
 * Headline reveal: every line slides up from behind a clip mask, one after another.
 * Render it *inside* the heading element so semantics and styles stay on the h2.
 */
export function MaskLines({ lines, delay = 0, className }: MaskLinesProps) {
  const reduce = useReducedMotion();
  if (reduce) {
    return (
      <span className={className}>
        {lines.map((line, i) => (
          <span key={i} className="block">
            {line}
          </span>
        ))}
      </span>
    );
  }
  return (
    <motion.span
      className={className}
      style={{ display: "block" }}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      variants={staggerParent(0.12, delay)}
    >
      {lines.map((line, i) => (
        // Padding + negative margin give descenders room inside the clip without layout shift.
        <span
          key={i}
          className="block overflow-hidden"
          style={{ paddingBottom: "0.08em", marginBottom: "-0.08em" }}
        >
          <motion.span
            className="block"
            variants={{
              hidden: { y: "105%", rotate: 2 },
              show: { y: "0%", rotate: 0, transition: { duration: 0.9, ease: EASE } },
            }}
            style={{ transformOrigin: "0% 100%" }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

/* -------------------------------------------------------------------------- */
/*                                  Parallax                                  */
/* -------------------------------------------------------------------------- */

interface ParallaxProps {
  children: ReactNode;
  className?: string;
  /** Max drift in px in each direction (default 40). Negative reverses direction. */
  speed?: number;
  /** Over-scale the content so drifting never exposes edges (default 1.12). */
  zoom?: number;
}

/**
 * Scroll-linked drift for images. Put it inside an `overflow-hidden` frame; the child should
 * fill the frame (h-full w-full). The content is over-scaled so edges never show.
 */
export function Parallax({ children, className, speed = 40, zoom = 1.12 }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const enabled = useMotionEnabled();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-speed, speed]);

  return (
    <div ref={ref} className={className}>
      <motion.div
        className="h-full w-full"
        style={enabled ? { y, scale: zoom, willChange: "transform" } : undefined}
      >
        {children}
      </motion.div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                ScrollUnmask                                */
/* -------------------------------------------------------------------------- */

interface ScrollUnmaskProps {
  children: ReactNode;
  className?: string;
}

/**
 * Scroll-linked rise + clip-path unmask from the bottom (used for the footer watermark).
 * Reaches the fully revealed state once the element's bottom hits the viewport bottom.
 */
export function ScrollUnmask({ children, className }: ScrollUnmaskProps) {
  const ref = useRef<HTMLDivElement>(null);
  const enabled = useMotionEnabled();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const clipPath = useTransform(
    scrollYProgress,
    [0, 1],
    ["inset(100% 0% 0% 0%)", "inset(0% 0% 0% 0%)"],
  );
  const y = useTransform(scrollYProgress, [0, 1], [60, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [0.2, 1]);

  return (
    <motion.div
      ref={ref}
      className={className}
      style={enabled ? { clipPath, y, opacity } : undefined}
    >
      {children}
    </motion.div>
  );
}
