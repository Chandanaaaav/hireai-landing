"use client";

import { useRef } from "react";
import { GalleryStage } from "./GalleryStage";
import { FeaturePreview } from "@/components/product/FeaturePreview";
import type { FeaturePreviewKind } from "@/data/features";

/**
 * Compact 3D demonstration for inner pages: the curved gallery with one product panel
 * brought forward. Falls back to the matching 2D product preview without WebGL.
 */
export function FocusGallery({
  panelKey,
  fallbackPreview,
  label,
  caption,
  className = "h-[340px] sm:h-[420px]",
}: {
  panelKey: string;
  fallbackPreview: FeaturePreviewKind;
  label: string;
  caption?: string;
  className?: string;
}) {
  const progress = useRef(0);
  return (
    <div className="dark-panel relative overflow-hidden rounded-[40px] bg-[#1A1C1E]">
      <GalleryStage
        mode="focus"
        progress={progress}
        focusKey={panelKey}
        label={label}
        className={className}
        fallback={
          <div className="flex h-full items-center justify-center p-6">
            <div className="w-full max-w-sm">
              <FeaturePreview kind={fallbackPreview} />
            </div>
          </div>
        }
      />
      {caption && (
        <p className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-[#1A1C1E]/80 px-3 py-1.5 text-[11px] font-semibold text-[#D0D2D4]">
          {caption}
        </p>
      )}
    </div>
  );
}
