"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { AdaptiveDpr } from "@react-three/drei";
import { RecruitmentGallery, type RecruitmentGalleryProps } from "./RecruitmentGallery";

export interface GalleryCanvasProps extends RecruitmentGalleryProps {
  active: boolean;
  narrow?: boolean;
  label: string;
}

/**
 * WebGL canvas for the curved recruitment gallery. Loaded with next/dynamic (ssr: false),
 * so three.js only downloads when a gallery is near the viewport.
 */
export default function GalleryCanvas({ active, narrow = false, label, ...scene }: GalleryCanvasProps) {
  return (
    <Canvas
      flat
      shadows={!narrow}
      dpr={narrow ? [1, 1.5] : [1, 2]}
      frameloop={active ? "always" : "never"}
      camera={{ fov: narrow ? 48 : 38, near: 0.1, far: 65, position: [1.18, 1.54, 9.65] }}
      gl={{ antialias: !narrow, powerPreference: "high-performance", alpha: false }}
      aria-label={label}
      role="img"
    >
      <Suspense fallback={null}>
        <RecruitmentGallery {...scene} shadows={!narrow} lite={narrow} />
      </Suspense>
      <AdaptiveDpr pixelated={false} />
    </Canvas>
  );
}
