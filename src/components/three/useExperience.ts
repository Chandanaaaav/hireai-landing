"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

export type ExperienceMode = "pending" | "3d" | "static";

const SKIP_KEY = "hireai-skip-3d";
const listeners = new Set<() => void>();

function readSkip() {
  try {
    return sessionStorage.getItem(SKIP_KEY) === "1";
  } catch {
    return false;
  }
}

/** Visitors can switch the 3D experience off for the session ("Skip animation"). */
export function setSkip3D(skip: boolean) {
  try {
    if (skip) sessionStorage.setItem(SKIP_KEY, "1");
    else sessionStorage.removeItem(SKIP_KEY);
  } catch {
    /* storage unavailable */
  }
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => {
    listeners.delete(cb);
    mq.removeEventListener("change", cb);
  };
}

let webglSupport: boolean | null = null;
function hasWebGL() {
  if (webglSupport !== null) return webglSupport;
  try {
    const c = document.createElement("canvas");
    webglSupport = Boolean(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    webglSupport = false;
  }
  return webglSupport;
}

function isLowPower() {
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  if (nav.connection?.saveData) return true;
  if (typeof nav.deviceMemory === "number" && nav.deviceMemory <= 2) return true;
  if (typeof nav.hardwareConcurrency === "number" && nav.hardwareConcurrency <= 2) return true;
  return false;
}

function snapshot(): ExperienceMode {
  if (readSkip()) return "static";
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "static";
  if (!hasWebGL() || isLowPower()) return "static";
  return "3d";
}

/**
 * Decides whether to render the WebGL experience or the lightweight fallback.
 * Server render and first client render return "pending" so hydration matches.
 */
export function useExperienceMode(): ExperienceMode {
  return useSyncExternalStore(subscribe, snapshot, () => "pending");
}

/**
 * `inView`: element is within `margin` of the viewport (used to pause rendering).
 * `entered`: element has been near the viewport at least once (used to lazy-mount and keep mounted).
 */
export function useInView<T extends Element>(margin = "200px") {
  const ref = useRef<T>(null);
  const [state, setState] = useState({ inView: false, entered: false });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) =>
        setState((prev) => {
          const inView = entry.isIntersecting;
          const entered = prev.entered || inView;
          return prev.inView === inView && prev.entered === entered ? prev : { inView, entered };
        }),
      { rootMargin: margin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [margin]);
  return [ref, state.inView, state.entered] as const;
}

export function useIsNarrow(query = "(max-width: 767px)") {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/** True when the visitor chose "Skip animation" this session. */
export function useSkip3D() {
  return useSyncExternalStore(subscribe, readSkip, () => false);
}
