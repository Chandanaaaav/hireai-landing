"use client";

import { useEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export interface RecruiterProps {
  position?: [number, number, number];
  rotationY?: number;
  lookAt?: RefObject<THREE.Group | null>;
  overheadMixRef?: RefObject<number>;
}

function makeContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d")!;
  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    size * 0.06,
    size / 2,
    size / 2,
    size * 0.48,
  );
  grad.addColorStop(0, "rgba(0, 0, 0, 0.85)");
  grad.addColorStop(0.45, "rgba(0, 0, 0, 0.45)");
  grad.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Photorealistic human recruiter cutout (approx 1.72m tall) with contact shadow,
 * subtle alive breathing/sway and smooth transition between standing eye-level
 * and overhead spotlight camera angles.
 */
export function Recruiter({
  position = [0, 0, 0],
  rotationY = 0,
  overheadMixRef,
}: RecruiterProps) {
  const root = useRef<THREE.Group>(null);
  const figureGroup = useRef<THREE.Group>(null);
  const standMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const overheadMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const overheadMeshRef = useRef<THREE.Mesh>(null);
  const standMeshRef = useRef<THREE.Mesh>(null);

  const shadowTex = useMemo(() => {
    if (typeof document === "undefined") return null;
    return makeContactShadowTexture();
  }, []);

  const textures = useMemo(() => {
    if (typeof window === "undefined") return { stand: null, overhead: null };
    const loader = new THREE.TextureLoader();
    const stand = loader.load("/people/recruiter-stand.png", (t) => {
      t.colorSpace = THREE.SRGBColorSpace;
      t.minFilter = THREE.LinearMipmapLinearFilter;
      t.magFilter = THREE.LinearFilter;
      t.needsUpdate = true;
    });
    const overhead = loader.load("/people/recruiter-overhead.png", (t) => {
      t.colorSpace = THREE.SRGBColorSpace;
      t.minFilter = THREE.LinearMipmapLinearFilter;
      t.magFilter = THREE.LinearFilter;
      t.needsUpdate = true;
    });
    return { stand, overhead };
  }, []);

  useEffect(() => {
    return () => {
      textures.stand?.dispose();
      textures.overhead?.dispose();
      shadowTex?.dispose();
    };
  }, [textures, shadowTex]);

  useFrame(({ camera, clock }) => {
    const g = root.current;
    const fg = figureGroup.current;
    if (!g || !fg) return;

    const t = clock.getElapsedTime();
    // Subtle alive breathing & natural weight shift (never frozen or robotic)
    const breathe = 1 + Math.sin(t * 1.45) * 0.0045;
    fg.scale.set(1, breathe, 1);
    fg.rotation.z = Math.sin(t * 0.62) * 0.012;

    // Soft yaw toward camera horizontally so cutout never appears thin/edge-on
    const dx = camera.position.x - g.position.x;
    const dz = camera.position.z - g.position.z;
    const camYaw = Math.atan2(dx, dz);
    g.rotation.y = camYaw * 0.72 + rotationY * 0.28;

    // Overhead camera crossfade (~y > 4.2 or explicit overheadMixRef)
    const camHigh = THREE.MathUtils.clamp((camera.position.y - 3.6) / 4.2, 0, 1);
    const overMix = overheadMixRef ? THREE.MathUtils.clamp(overheadMixRef.current, 0, 1) : camHigh;

    if (standMatRef.current) {
      standMatRef.current.opacity = 1 - overMix;
      standMatRef.current.visible = overMix < 0.98;
    }
    if (overheadMatRef.current) {
      overheadMatRef.current.opacity = overMix;
      overheadMatRef.current.visible = overMix > 0.02;
    }
    if (standMeshRef.current && textures.stand?.image) {
      const img = textures.stand.image as { width: number; height: number };
      standMeshRef.current.scale.set(1.74 * (img.width / Math.max(1, img.height)), 1.74, 1);
    }
    if (overheadMeshRef.current) {
      if (textures.overhead?.image) {
        const img = textures.overhead.image as { width: number; height: number };
        overheadMeshRef.current.scale.set(1.72 * (img.width / Math.max(1, img.height)), 1.72, 1);
      }
      overheadMeshRef.current.rotation.x = -0.35 * overMix;
    }
  });

  return (
    <group ref={root} position={position}>
      {/* Grounded soft contact shadow under heels */}
      {shadowTex && (
        <mesh position={[0, 0.015, 0]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={1}>
          <planeGeometry args={[1.15, 0.95]} />
          <meshBasicMaterial
            map={shadowTex}
            transparent
            opacity={0.78}
            depthWrite={false}
          />
        </mesh>
      )}

      <group ref={figureGroup}>
        {/* Standing eye-level photorealistic recruiter cutout */}
        <mesh
          ref={standMeshRef}
          position={[0, 0.87, 0]}
          scale={[0.6, 1.74, 1]}
          renderOrder={3}
        >
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial
            ref={standMatRef}
            map={textures.stand}
            color="#D9D7D2"
            transparent
            alphaTest={0.04}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Overhead angle photorealistic recruiter cutout */}
        <mesh
          ref={overheadMeshRef}
          position={[0, 0.86, 0]}
          scale={[0.8, 1.72, 1]}
          renderOrder={3}
        >
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial
            ref={overheadMatRef}
            map={textures.overhead}
            color="#DEDCD6"
            transparent
            opacity={0}
            alphaTest={0.04}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>
    </group>
  );
}
