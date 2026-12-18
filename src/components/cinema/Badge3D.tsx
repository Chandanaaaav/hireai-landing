"use client";

/**
 * Physics-driven 3D lanyard ID badge (rapier rope + meshline strap + clearcoat card).
 * Consumer should load this with next/dynamic({ ssr: false }); the <Canvas> fills its parent.
 * The strap is anchored at the top-centre of the canvas; the card rests ~60% down.
 */

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import {
  BallCollider,
  CuboidCollider,
  Physics,
  RigidBody,
  interactionGroups,
  useRopeJoint,
  useSphericalJoint,
  type RapierRigidBody,
} from "@react-three/rapier";
import { MeshLineGeometry, MeshLineMaterial } from "meshline";
import { storyCandidate } from "@/data/laptopJourney";
import {
  FRONT_H,
  FRONT_W,
  SLOT,
  drawCardBack,
  drawCardFront,
  drawFoil,
  drawStrap,
  loadImage,
  waitForFonts,
} from "./badgeTextures";

export interface Badge3DProps {
  shortlisted: boolean;
  onInspect: () => void;
  paused?: boolean;
  className?: string;
}

/* ----------------------------- dimensions ----------------------------- */

const CAM_Z = 10;
const FOV = 24; // vertical → visible height ≈ 4.25 units, top edge at y ≈ 2.125
const CARD_W = 1.5;
const CARD_H = (CARD_W * FRONT_H) / FRONT_W; // ≈ 2.38 (0.63 : 1)
const CARD_T = 0.026;
const CARD_R = 0.09;
const SLOT_W = (SLOT.w / FRONT_W) * CARD_W;
const SLOT_H = (SLOT.h / FRONT_H) * CARD_H;
const SLOT_Y = CARD_H / 2 - (SLOT.cy / FRONT_H) * CARD_H;
const ANCHOR_Y = CARD_H / 2 + 0.3; // card-local point where the strap meets the clip
const FIXED_Y = 2.45; // just above the canvas top edge
const SEG = 0.45; // rope segment length
const STRAP_WIDTH = 0.34;

/* ------------------------------ geometry ------------------------------ */

function roundedRectShape(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  // slot punch
  const hole = new THREE.Path();
  const hr = SLOT_H / 2;
  hole.absarc(-SLOT_W / 2 + hr, SLOT_Y, hr, Math.PI / 2, (3 * Math.PI) / 2, false);
  hole.lineTo(SLOT_W / 2 - hr, SLOT_Y - hr);
  hole.absarc(SLOT_W / 2 - hr, SLOT_Y, hr, -Math.PI / 2, Math.PI / 2, false);
  hole.lineTo(-SLOT_W / 2 + hr, SLOT_Y + hr);
  s.holes.push(hole);
  return s;
}

function normaliseUVs(geo: THREE.BufferGeometry, w: number, h: number) {
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    uv.setXY(i, pos.getX(i) / w + 0.5, pos.getY(i) / h + 0.5);
  }
  uv.needsUpdate = true;
}

function useCardGeometry() {
  return useMemo(() => {
    const shape = roundedRectShape(CARD_W, CARD_H, CARD_R);
    const body = new THREE.ExtrudeGeometry(shape, {
      depth: CARD_T,
      bevelEnabled: false,
      curveSegments: 10,
    });
    body.translate(0, 0, -CARD_T / 2);
    const face = new THREE.ShapeGeometry(shape, 10);
    normaliseUVs(face, CARD_W, CARD_H);
    return { body, face };
  }, []);
}

function makeCanvas(w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c;
}

/* ------------------------------ textures ------------------------------ */

type BadgeTex = {
  frontC: HTMLCanvasElement;
  backC: HTMLCanvasElement;
  strapC: HTMLCanvasElement;
  foilC: HTMLCanvasElement;
  front: THREE.CanvasTexture;
  back: THREE.CanvasTexture;
  strap: THREE.CanvasTexture;
  foil: THREE.CanvasTexture;
};

function paintStatic(tex: BadgeTex, logo: HTMLImageElement | null) {
  const b = tex.backC.getContext("2d");
  if (b) drawCardBack(b, logo);
  const s = tex.strapC.getContext("2d");
  if (s) drawStrap(s, tex.strapC.width, tex.strapC.height);
  const f = tex.foilC.getContext("2d");
  if (f) drawFoil(f, tex.foilC.width, tex.foilC.height);
  tex.back.needsUpdate = true;
  tex.strap.needsUpdate = true;
  tex.foil.needsUpdate = true;
}

function paintFront(
  tex: BadgeTex,
  assets: { portrait: HTMLImageElement | null; shield: HTMLImageElement | null },
  shortlisted: boolean,
) {
  const ctx = tex.frontC.getContext("2d");
  if (!ctx) return;
  drawCardFront(ctx, {
    name: storyCandidate.name,
    role: storyCandidate.role,
    location: storyCandidate.location,
    skills: "SQL, Python, Power BI",
    shortlisted,
    idNumber: "HAI-DA-0142",
    portrait: assets.portrait,
    shield: assets.shield,
  });
  tex.front.needsUpdate = true;
}

function useBadgeTextures(shortlisted: boolean, onReady?: () => void) {
  const gl = useThree((s) => s.gl);
  const maxAniso = gl.capabilities.getMaxAnisotropy();

  const tex = useMemo<BadgeTex>(() => {
    const mk = (c: HTMLCanvasElement, repeat = false) => {
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = maxAniso;
      if (repeat) {
        t.wrapS = THREE.RepeatWrapping;
        t.wrapT = THREE.RepeatWrapping;
      }
      return t;
    };
    const frontC = makeCanvas(FRONT_W, FRONT_H);
    const backC = makeCanvas(FRONT_W, FRONT_H);
    const strapC = makeCanvas(1024, 128);
    const foilC = makeCanvas(1024, 64);
    return {
      frontC,
      backC,
      strapC,
      foilC,
      front: mk(frontC),
      back: mk(backC),
      strap: mk(strapC, true),
      foil: mk(foilC),
    };
  }, [maxAniso]);

  const [assets, setAssets] = useState<{
    portrait: HTMLImageElement | null;
    shield: HTMLImageElement | null;
    logo: HTMLImageElement | null;
  } | null>(null);

  const latest = useRef({ shortlisted, onReady });
  useEffect(() => {
    latest.current = { shortlisted, onReady };
  });

  // Load fonts + images once, then paint every texture before revealing the badge.
  useEffect(() => {
    let alive = true;
    (async () => {
      const [, portrait, shield, logo] = await Promise.all([
        waitForFonts(),
        loadImage(storyCandidate.portrait),
        loadImage("/brand/Rooman_Shield_Icon_180px.png"),
        loadImage("/brand/Rooman_Logo_Light_on_Dark.svg"),
      ]);
      if (!alive) return;
      paintStatic(tex, logo);
      paintFront(tex, { portrait, shield }, latest.current.shortlisted);
      setAssets({ portrait, shield, logo });
      latest.current.onReady?.();
    })();
    return () => {
      alive = false;
    };
  }, [tex]);

  // Front face — repainted whenever the status changes.
  useEffect(() => {
    if (!assets) return;
    paintFront(tex, assets, shortlisted);
  }, [assets, shortlisted, tex]);

  useEffect(
    () => () => {
      tex.front.dispose();
      tex.back.dispose();
      tex.strap.dispose();
      tex.foil.dispose();
    },
    [tex],
  );

  return { ...tex, ready: assets !== null };
}

/* ------------------------------- badge -------------------------------- */

type Seg = RapierRigidBody & { lerped?: THREE.Vector3 };

const NO_COLLIDE = interactionGroups(1, []);
const CARD_GROUP = interactionGroups(0, [0]);

function Band({
  shortlisted,
  onInspect,
  onReady,
  reducedMotion,
}: {
  shortlisted: boolean;
  onInspect: () => void;
  onReady: () => void;
  reducedMotion: boolean;
}) {
  const fixed = useRef<Seg>(null!);
  const j1 = useRef<Seg>(null!);
  const j2 = useRef<Seg>(null!);
  const j3 = useRef<Seg>(null!);
  const card = useRef<RapierRigidBody>(null!);

  const size = useThree((s) => s.size);
  const tex = useBadgeTextures(shortlisted, onReady);
  const { body, face } = useCardGeometry();

  const [dragged, setDragged] = useState<THREE.Vector3 | false>(false);
  const [hovered, setHovered] = useState(false);
  const downAt = useRef<{ x: number; y: number } | null>(null);
  const swayAcc = useRef(0);

  const tmp = useMemo(
    () => ({
      vec: new THREE.Vector3(),
      dir: new THREE.Vector3(),
      ang: new THREE.Vector3(),
      rot: new THREE.Vector3(),
    }),
    [],
  );

  const curve = useMemo(() => {
    const c = new THREE.CatmullRomCurve3([
      new THREE.Vector3(),
      new THREE.Vector3(),
      new THREE.Vector3(),
      new THREE.Vector3(),
    ]);
    c.curveType = "chordal";
    return c;
  }, []);

  const band = useMemo(() => {
    const geometry = new MeshLineGeometry();
    const material = new MeshLineMaterial({
      color: new THREE.Color("#ffffff"),
      resolution: new THREE.Vector2(1, 1),
      useMap: 1,
      map: tex.strap,
      repeat: new THREE.Vector2(-1, 1),
      lineWidth: STRAP_WIDTH / Math.tan(THREE.MathUtils.degToRad(FOV / 2)),
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.raycast = () => null;
    mesh.frustumCulled = false;
    return mesh;
  }, [tex.strap]);

  useEffect(() => {
    (band.material as MeshLineMaterial).resolution.set(size.width, size.height);
  }, [band, size.width, size.height]);

  useEffect(
    () => () => {
      band.geometry.dispose();
      (band.material as THREE.Material).dispose();
    },
    [band],
  );

  const materials = useMemo(() => {
    const plastic = new THREE.MeshPhysicalMaterial({
      color: "#f4f5f8",
      roughness: 0.35,
      clearcoat: 1,
      clearcoatRoughness: 0.2,
    });
    const front = new THREE.MeshPhysicalMaterial({
      map: tex.front,
      roughness: 0.42,
      clearcoat: 1,
      clearcoatRoughness: 0.12,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    });
    const back = new THREE.MeshPhysicalMaterial({
      map: tex.back,
      roughness: 0.5,
      clearcoat: 0.8,
      clearcoatRoughness: 0.2,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    });
    const foil = new THREE.MeshPhysicalMaterial({
      map: tex.foil,
      metalness: 0.85,
      roughness: 0.22,
      iridescence: 1,
      iridescenceIOR: 1.8,
      iridescenceThicknessMinimum: 120,
      iridescenceThicknessMaximum: 900,
      clearcoat: 1,
      clearcoatRoughness: 0.05,
      polygonOffset: true,
      polygonOffsetFactor: -2,
    });
    const metal = new THREE.MeshStandardMaterial({
      color: "#e9ecf1",
      metalness: 1,
      roughness: 0.16,
      envMapIntensity: 1.6,
    });
    const darkMetal = new THREE.MeshStandardMaterial({
      color: "#a7adb7",
      metalness: 1,
      roughness: 0.3,
      envMapIntensity: 1.4,
    });
    const crimp = new THREE.MeshStandardMaterial({
      color: "#1b1e4d",
      metalness: 0.2,
      roughness: 0.55,
    });
    return { plastic, front, back, foil, metal, darkMetal, crimp };
  }, [tex.front, tex.back, tex.foil]);

  useEffect(
    () => () => Object.values(materials).forEach((m) => m.dispose()),
    [materials],
  );

  useRopeJoint(fixed, j1, [[0, 0, 0], [0, 0, 0], SEG]);
  useRopeJoint(j1, j2, [[0, 0, 0], [0, 0, 0], SEG]);
  useRopeJoint(j2, j3, [[0, 0, 0], [0, 0, 0], SEG]);
  useSphericalJoint(j3, card, [
    [0, 0, 0],
    [0, ANCHOR_Y, 0],
  ]);

  // Gentle sway driven by global mouse movement.
  useEffect(() => {
    if (reducedMotion) return;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      swayAcc.current += e.movementX;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reducedMotion]);

  useEffect(() => {
    if (!hovered) return;
    document.body.style.cursor = dragged ? "grabbing" : "grab";
    return () => {
      document.body.style.cursor = "";
    };
  }, [hovered, dragged]);

  useFrame((state, delta) => {
    if (!fixed.current || !card.current || !j1.current || !j2.current || !j3.current) return;
    const { vec, dir, ang, rot } = tmp;

    if (dragged) {
      vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera);
      dir.copy(vec).sub(state.camera.position).normalize();
      vec.copy(state.camera.position).add(dir.multiplyScalar(state.camera.position.length()));
      [card, j1, j2, j3, fixed].forEach((r) => r.current?.wakeUp());
      card.current.setNextKinematicTranslation({
        x: vec.x - dragged.x,
        y: vec.y - dragged.y,
        z: vec.z - dragged.z,
      });
    } else if (swayAcc.current !== 0) {
      // subtle: a light breeze from the mouse, not a swing
      const m = THREE.MathUtils.clamp(swayAcc.current, -40, 40);
      swayAcc.current = 0;
      card.current.applyImpulse({ x: m * 0.00022, y: 0, z: 0 }, true);
      card.current.applyTorqueImpulse({ x: 0, y: m * 0.00004, z: 0 }, true);
    }

    // Smooth the two middle joints so the strap curve doesn't jitter.
    const dt = Math.min(delta, 0.05);
    [j1, j2].forEach((r) => {
      const b = r.current;
      const t = b.translation();
      if (!b.lerped) b.lerped = new THREE.Vector3(t.x, t.y, t.z);
      const d = Math.max(0.1, Math.min(1, b.lerped.distanceTo(t as THREE.Vector3)));
      b.lerped.lerp(t as THREE.Vector3, Math.min(1, dt * (10 + d * 40)));
    });
    curve.points[0].copy(j3.current.translation() as THREE.Vector3);
    curve.points[1].copy(j2.current.lerped!);
    curve.points[2].copy(j1.current.lerped!);
    curve.points[3].copy(fixed.current.translation() as THREE.Vector3);
    (band.geometry as MeshLineGeometry).setPoints(curve.getPoints(40));

    // Keep the card turning back to face the viewer.
    ang.copy(card.current.angvel() as THREE.Vector3);
    const q = card.current.rotation();
    rot.set(q.x, q.y, q.z);
    card.current.setAngvel({ x: ang.x, y: ang.y - rot.y * 0.25, z: ang.z }, false);
  });

  // Start positions: dropped from above (falls in and settles), or already hanging.
  const start = useMemo(() => {
    if (reducedMotion) {
      return {
        j1: [0, -SEG, 0],
        j2: [0, -SEG * 2, 0],
        j3: [0, -SEG * 3, 0],
        card: [0, -SEG * 3 - ANCHOR_Y, 0],
      } as const;
    }
    return {
      j1: [0.12, 0.35, 0],
      j2: [0.24, 0.8, 0],
      j3: [0.34, 1.25, 0],
      card: [0.34, 1.25 - ANCHOR_Y, 0],
    } as const;
  }, [reducedMotion]);

  const segProps = {
    type: "dynamic" as const,
    canSleep: true,
    colliders: false as const,
    angularDamping: 2,
    linearDamping: 2,
  };

  const onPointerDown = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    (e.target as unknown as Element).setPointerCapture(e.pointerId);
    downAt.current = { x: e.nativeEvent.clientX, y: e.nativeEvent.clientY };
    const t = card.current.translation();
    setDragged(new THREE.Vector3().copy(e.point).sub(new THREE.Vector3(t.x, t.y, t.z)));
  };
  const onPointerUp = (e: ThreeEvent<PointerEvent>) => {
    (e.target as unknown as Element).releasePointerCapture(e.pointerId);
    setDragged(false);
    const d = downAt.current;
    downAt.current = null;
    if (d && Math.hypot(e.nativeEvent.clientX - d.x, e.nativeEvent.clientY - d.y) < 5) onInspect();
  };

  const faceZ = CARD_T / 2 + 0.0004;
  const foilY = CARD_H / 2 - (1396 / FRONT_H) * CARD_H;

  return (
    <>
      <group position={[0, FIXED_Y, 0]}>
        <RigidBody ref={fixed} {...segProps} type="fixed" />
        <RigidBody position={start.j1} ref={j1} {...segProps}>
          <BallCollider args={[0.06]} density={20} collisionGroups={NO_COLLIDE} />
        </RigidBody>
        <RigidBody position={start.j2} ref={j2} {...segProps}>
          <BallCollider args={[0.06]} density={20} collisionGroups={NO_COLLIDE} />
        </RigidBody>
        <RigidBody position={start.j3} ref={j3} {...segProps}>
          <BallCollider args={[0.06]} density={20} collisionGroups={NO_COLLIDE} />
        </RigidBody>
        <RigidBody
          position={start.card}
          ref={card}
          {...segProps}
          type={dragged ? "kinematicPosition" : "dynamic"}
        >
          <CuboidCollider
            args={[CARD_W / 2, CARD_H / 2, CARD_T / 2]}
            collisionGroups={CARD_GROUP}
          />
          <group
            visible={tex.ready}
            onPointerOver={() => setHovered(true)}
            onPointerOut={() => setHovered(false)}
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerCancel={() => setDragged(false)}
          >
            {/* card body (edges) */}
            <mesh geometry={body} material={materials.plastic} />
            {/* printed faces */}
            <mesh geometry={face} material={materials.front} position={[0, 0, faceZ]} />
            <mesh
              geometry={face}
              material={materials.back}
              position={[0, 0, -faceZ]}
              rotation={[0, Math.PI, 0]}
            />
            {/* holographic foil strip */}
            <mesh material={materials.foil} position={[0, foilY, faceZ + 0.0006]}>
              <planeGeometry args={[(CARD_W * (FRONT_W - 128)) / FRONT_W, (36 / FRONT_H) * CARD_H]} />
            </mesh>

            {/* ---- metal clip ---- */}
            {/* bar through the slot */}
            <mesh material={materials.metal} position={[0, SLOT_Y, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.016, 0.016, SLOT_W - 0.05, 16]} />
            </mesh>
            {/* front + back jaws */}
            {[1, -1].map((s) => (
              <mesh
                key={s}
                material={materials.metal}
                position={[0, SLOT_Y + 0.115, s * (CARD_T / 2 + 0.012)]}
              >
                <boxGeometry args={[0.11, 0.25, 0.012]} />
              </mesh>
            ))}
            <mesh material={materials.darkMetal} position={[0, SLOT_Y + 0.17, CARD_T / 2 + 0.02]}>
              <cylinderGeometry args={[0.018, 0.018, 0.01, 16]} />
            </mesh>
            {/* swivel */}
            <mesh material={materials.metal} position={[0, CARD_H / 2 + 0.11, 0]}>
              <cylinderGeometry args={[0.04, 0.05, 0.07, 20]} />
            </mesh>
            {/* ring */}
            <mesh material={materials.metal} position={[0, CARD_H / 2 + 0.2, 0]}>
              <torusGeometry args={[0.062, 0.014, 12, 32]} />
            </mesh>
            {/* strap crimp */}
            <mesh material={materials.metal} position={[0, ANCHOR_Y - 0.035, 0]}>
              <boxGeometry args={[STRAP_WIDTH + 0.02, 0.06, 0.036]} />
            </mesh>
          </group>
        </RigidBody>
      </group>
      <primitive object={band} visible={tex.ready} />
    </>
  );
}

/* ------------------------------- export ------------------------------- */

function usePrefersReducedMotion() {
  const [reduced] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  return reduced;
}

export function Badge3D({ shortlisted, onInspect, paused = false, className = "" }: Badge3DProps) {
  const reducedMotion = usePrefersReducedMotion();
  // Physics waits for textures so the drop-in is actually seen.
  const [ready, setReady] = useState(false);
  const gl = useMemo(
    () => ({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance" as const,
      toneMapping: THREE.NeutralToneMapping,
    }),
    [],
  );

  return (
    <div className={`relative h-full w-full ${className}`}>
      <Canvas
        camera={{ position: [0, 0, CAM_Z], fov: FOV, near: 0.1, far: 100 }}
        dpr={[1, 2]}
        gl={gl}
        frameloop={paused ? "never" : "always"}
        style={{ background: "transparent", touchAction: "pan-y" }}
        aria-hidden="true"
      >
        <ambientLight intensity={0.9} />
        <directionalLight position={[2, 3, 6]} intensity={1.6} />
        <Suspense fallback={null}>
          <Physics gravity={[0, -30, 0]} timeStep={1 / 60} interpolate paused={paused || !ready}>
            <Band
              shortlisted={shortlisted}
              onInspect={onInspect}
              onReady={() => setReady(true)}
              reducedMotion={reducedMotion}
            />
          </Physics>
          <Environment resolution={256} frames={1}>
            <Lightformer intensity={2} position={[0, -1, 5]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
            <Lightformer intensity={3} position={[-1, -1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
            <Lightformer intensity={3} position={[1, 1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
            <Lightformer intensity={8} position={[-10, 0, 14]} rotation={[0, Math.PI / 2, Math.PI / 3]} scale={[100, 10, 1]} />
            <Lightformer intensity={4} position={[0, 6, 4]} rotation={[Math.PI / 2.5, 0, 0]} scale={[10, 3, 1]} />
            <Lightformer form="ring" intensity={2} position={[0, 0, 12]} scale={[8, 8, 1]} />
            <Lightformer intensity={1.5} position={[-6, 2, -4]} rotation={[0, Math.PI / 3, 0]} scale={[4, 12, 1]} />
            <Lightformer intensity={1.5} color="#F49426" position={[8, 4, 6]} scale={[6, 6, 1]} />
          </Environment>
        </Suspense>
      </Canvas>
      <button
        type="button"
        onClick={onInspect}
        className="sr-only focus-visible:not-sr-only focus-visible:absolute focus-visible:bottom-3 focus-visible:left-1/2 focus-visible:-translate-x-1/2 focus-visible:rounded-full focus-visible:bg-[#F49426] focus-visible:px-4 focus-visible:py-2 focus-visible:text-xs focus-visible:font-bold focus-visible:text-[#1A1C1E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        Inspect sample candidate profile: {storyCandidate.name}, {storyCandidate.role}
      </button>
    </div>
  );
}

export default Badge3D;
