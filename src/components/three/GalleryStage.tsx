"use client";

import dynamic from "next/dynamic";
import { useCallback, useState } from "react";
import { PanelPreviewDialog } from "@/components/product/PanelPreviewDialog";
import type { PanelKind } from "@/data/journey";
import type { ContinuousStoryRefs, GalleryMode } from "./RecruitmentGallery";
import { useExperienceMode, useInView, useIsNarrow } from "./useExperience";

const GalleryCanvas = dynamic(() => import("./GalleryCanvas"), {
  ssr: false,
  loading: () => null,
});

/**
 * Hosts a gallery canvas: lazy-loads three.js near the viewport, pauses rendering off-screen,
 * keeps `backdrop` composed while WebGL boots, shows `fallback` when WebGL is unavailable or
 * motion is reduced, and opens panel previews.
 */
export function GalleryStage({
  mode,
  progress,
  sceneCount,
  focusKey,
  label,
  fallback,
  backdrop,
  storyRefs,
  className = "",
  interactive = true,
}: {
  mode: GalleryMode;
  progress: React.RefObject<number>;
  sceneCount?: number;
  focusKey?: string;
  label: string;
  fallback: React.ReactNode;
  backdrop?: React.ReactNode;
  storyRefs?: ContinuousStoryRefs;
  className?: string;
  interactive?: boolean;
}) {
  const experience = useExperienceMode();
  const narrow = useIsNarrow();
  const [ref, inView, entered] = useInView<HTMLDivElement>("300px");
  const [selected, setSelected] = useState<PanelKind | null>(null);
  const close = useCallback(() => setSelected(null), []);

  return (
    <div ref={ref} className={className.includes("absolute") ? className : `relative ${className}`}>
      {backdrop}
      {experience === "3d" && entered ? (
        <GalleryCanvas
          mode={mode}
          progress={progress}
          sceneCount={sceneCount}
          focusKey={focusKey}
          active={inView}
          narrow={narrow}
          label={label}
          storyRefs={storyRefs}
          onPanelSelect={interactive ? setSelected : undefined}
        />
      ) : experience === "static" ? (
        fallback
      ) : null}
      {interactive && <PanelPreviewDialog kind={selected} onClose={close} />}
    </div>
  );
}
