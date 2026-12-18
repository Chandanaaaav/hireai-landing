"use client";

import { useEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { demoCandidates, galleryPeople, type PanelKind } from "@/data/journey";
import {
  createHeroFocusTexture,
  getPanelTexture,
  type HeroTextureState,
} from "./panelTextures";
import { Recruiter } from "./Recruiter";

export type GalleryMode = "hero" | "journey" | "focus" | "continuous";

export interface ContinuousStoryRefs {
  chapterRef: RefObject<number>;
  wipeRef: RefObject<number>;
  stateRef: RefObject<Omit<HeroTextureState, "chapter" | "wipeProgress" | "speakPhase" | "blinkAmount" | "breatheOffset">>;
}

export interface RecruitmentGalleryProps {
  mode: GalleryMode;
  progress: RefObject<number>;
  sceneCount?: number;
  focusKey?: string;
  onPanelSelect?: (kind: PanelKind) => void;
  shadows?: boolean;
  lite?: boolean;
  storyRefs?: ContinuousStoryRefs;
}

/**
 * Four staggered horizontal rows curving from left foreground into a distant right-hand bend,
 * echoing the sweeping dark tunnel geometry from frames/02.jpg and frames/03.jpg.
 */
const ROWS_DESKTOP = [0.76, 1.98, 3.20, 4.42];
const ROWS_LITE = [1.05, 2.35, 3.65];
const RADIUS = 10.6;
const PW = 1.66;
const PH = 1.08;

const NON_FACE_KINDS: PanelKind[] = [
  "question",
  "waveform",
  "assessment",
  "analytics",
  "dashboard",
  "question",
  "assessment",
  "waveform",
];

function arcPoint(theta: number, y: number, r = RADIUS): [number, number, number] {
  return [Math.sin(theta) * r, y, -Math.cos(theta) * r + 6.4];
}

function makeFloorGlowTexture(): THREE.CanvasTexture {
  const size = 512;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d")!;
  const grad = ctx.createRadialGradient(
    size * 0.48,
    size * 0.48,
    size * 0.04,
    size * 0.5,
    size * 0.5,
    size * 0.5,
  );
  grad.addColorStop(0, "rgba(244, 148, 38, 0.24)");
  grad.addColorStop(0.28, "rgba(180, 128, 72, 0.14)");
  grad.addColorStop(0.62, "rgba(38, 42, 52, 0.08)");
  grad.addColorStop(1, "rgba(13, 14, 18, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

interface WallTileSpec {
  id: string;
  key: string;
  kind: PanelKind;
  pos: [number, number, number];
  rotY: number;
  baseEmissive: number;
}

function buildWallTiles(lite: boolean): WallTileSpec[] {
  const rows = lite ? ROWS_LITE : ROWS_DESKTOP;
  const cols = lite ? 12 : 16;
  const thetaStart = -1.02;
  const thetaEnd = 1.98;
  const step = (thetaEnd - thetaStart) / (cols - 1);
  const tiles: WallTileSpec[] = [];

  // Place each distinct real person (skip index 0 = Ananya, who occupies the hero focus panel)
  // onto strictly unique foreground/mid wall slots so ZERO faces ever repeat!
  const wallPortraits = galleryPeople.slice(1); // 9 distinct people (Karthik..Sofia)
  const faceSlots = new Map<string, { personId: string; kind: PanelKind }>([
    ["0-2", { personId: wallPortraits[0].id, kind: "profile" }],
    ["1-3", { personId: wallPortraits[1].id, kind: "interview" }],
    ["2-1", { personId: wallPortraits[2].id, kind: "profile" }],
    ["2-4", { personId: wallPortraits[3].id, kind: "interview" }],
    ["0-5", { personId: wallPortraits[4].id, kind: "profile" }],
    ["1-6", { personId: wallPortraits[5].id, kind: "interview" }],
    ["3-2", { personId: wallPortraits[6].id, kind: "profile" }],
    ["2-7", { personId: wallPortraits[7].id, kind: "interview" }],
    ["1-8", { personId: wallPortraits[8].id, kind: "profile" }],
  ]);

  for (let r = 0; r < rows.length; r++) {
    const stagger = (r % 2) * (step * 0.48);
    for (let c = 0; c < cols; c++) {
      const theta = thetaStart + c * step + stagger;
      const pos = arcPoint(theta, rows[r], RADIUS + (r % 2 === 0 ? 0 : 0.18));
      const fadeByDepth = THREE.MathUtils.clamp(1 - (theta + 0.5) / 3.4, 0.18, 0.72);
      const assignedFace = faceSlots.get(`${r}-${c}`);
      const kind = assignedFace
        ? assignedFace.kind
        : NON_FACE_KINDS[(c + r * 3) % NON_FACE_KINDS.length];
      const personId = assignedFace ? assignedFace.personId : "ananya";
      tiles.push({
        id: `wall-${r}-${c}`,
        key: `${kind}:${personId}`,
        kind,
        pos,
        rotY: -theta,
        baseEmissive: fadeByDepth * 0.34,
      });
    }
  }
  return tiles;
}

function WallPanel({
  spec,
  onSelect,
}: {
  spec: WallTileSpec;
  onSelect?: (kind: PanelKind) => void;
}) {
  const tex = useMemo(() => getPanelTexture(spec.key), [spec.key]);
  const meshRef = useRef<THREE.Mesh>(null);

  return (
    <group position={spec.pos} rotation={[0, spec.rotY, 0]}>
      {/* Dark metallic chassis bevel */}
      <mesh position={[0, 0, -0.022]}>
        <boxGeometry args={[PW + 0.045, PH + 0.045, 0.032]} />
        <meshStandardMaterial color="#121418" roughness={0.55} metalness={0.45} />
      </mesh>
      {/* Front lit surface */}
      <mesh
        ref={meshRef}
        onClick={(e) => {
          if (!onSelect) return;
          e.stopPropagation();
          onSelect(spec.kind);
        }}
      >
        <planeGeometry args={[PW, PH]} />
        <meshStandardMaterial
          map={tex}
          emissiveMap={tex}
          emissive="#FFFFFF"
          emissiveIntensity={spec.baseEmissive}
          roughness={0.42}
          metalness={0.05}
        />
      </mesh>
    </group>
  );
}

interface KeyframePose {
  camPos: [number, number, number];
  lookAt: [number, number, number];
  panelPos: [number, number, number];
  panelRot: [number, number, number];
  panelScale: number;
  recruiterPos: [number, number, number];
  recruiterRotY: number;
}

const DESKTOP_POSES: KeyframePose[] = [
  // 01: Open on the outcome (matches frames/01.jpg — wide warm-lit panel left of centre, recruiter adjacent, dark space right)
  {
    camPos: [1.18, 1.54, 9.65],
    lookAt: [0.68, 1.44, 5.4],
    panelPos: [-0.62, 1.54, 6.28],
    panelRot: [0, 0.2, 0],
    panelScale: 1.0,
    recruiterPos: [0.95, 0, 7.12],
    recruiterRotY: -0.75,
  },
  // 02: Create the role (matches frames/02.jpg — pull back showing 4 staggered curved tunnel rows receding right)
  {
    camPos: [-3.15, 2.38, 11.45],
    lookAt: [2.65, 2.15, 1.0],
    panelPos: [-1.45, 2.12, 6.45],
    panelRot: [0, 0.34, 0],
    panelScale: 0.94,
    recruiterPos: [0.35, 0, 4.95],
    recruiterRotY: -0.45,
  },
  // 03: Invite candidates (matches frames/03.jpg — overhead spotlight view revealing full curved arc & floor)
  {
    camPos: [0.45, 10.65, 5.55],
    lookAt: [0.15, 0.75, 1.35],
    panelPos: [-0.4, 2.15, 4.45],
    panelRot: [-0.95, 0.08, 0],
    panelScale: 1.02,
    recruiterPos: [0.35, 0, 4.55],
    recruiterRotY: -0.25,
  },
  // 04: Hear the answer (matches frames/04.jpg — return to eye level, Ananya panel advances toward viewer with gallery behind)
  {
    camPos: [0.95, 1.62, 9.3],
    lookAt: [0.55, 1.52, 4.6],
    panelPos: [-0.54, 1.56, 6.18],
    panelRot: [0, 0.14, 0],
    panelScale: 1.02,
    recruiterPos: [1.18, 0, 6.65],
    recruiterRotY: -0.95,
  },
  // 05: Review the evidence (matches frames/05.jpg — closer on selected panel while keeping transcript & portrait crisp)
  {
    camPos: [0.15, 1.56, 8.28],
    lookAt: [0.48, 1.5, 6.08],
    panelPos: [-0.52, 1.54, 6.15],
    panelRot: [0, 0.11, 0],
    panelScale: 1.08,
    recruiterPos: [1.65, 0, 6.85],
    recruiterRotY: -1.1,
  },
  // 06: Make the shortlist (matches frames/06.jpg — narrow vertical wipe + side-by-side comparison, slight pull-back at rest)
  {
    camPos: [0.68, 1.58, 9.02],
    lookAt: [0.52, 1.48, 5.6],
    panelPos: [-0.56, 1.56, 6.12],
    panelRot: [0, 0.14, 0],
    panelScale: 1.08,
    recruiterPos: [1.28, 0, 6.95],
    recruiterRotY: -0.88,
  },
];

const MOBILE_POSES: KeyframePose[] = [
  {
    camPos: [0.0, 1.65, 9.75],
    lookAt: [0.0, 1.5, 6.0],
    panelPos: [0.0, 1.62, 6.2],
    panelRot: [0, 0.04, 0],
    panelScale: 0.92,
    recruiterPos: [1.12, 0, 6.75],
    recruiterRotY: -0.85,
  },
  {
    camPos: [-1.85, 2.3, 10.9],
    lookAt: [1.45, 2.05, 1.5],
    panelPos: [-0.35, 1.98, 6.3],
    panelRot: [0, 0.22, 0],
    panelScale: 0.9,
    recruiterPos: [0.55, 0, 5.2],
    recruiterRotY: -0.5,
  },
  {
    camPos: [0.2, 9.2, 6.0],
    lookAt: [0.0, 0.8, 1.8],
    panelPos: [0.0, 2.1, 4.7],
    panelRot: [-0.88, 0, 0],
    panelScale: 0.96,
    recruiterPos: [0.35, 0, 4.9],
    recruiterRotY: -0.25,
  },
  {
    camPos: [0.0, 1.62, 9.05],
    lookAt: [0.0, 1.55, 5.6],
    panelPos: [0.0, 1.58, 6.15],
    panelRot: [0, 0.05, 0],
    panelScale: 0.96,
    recruiterPos: [1.22, 0, 6.5],
    recruiterRotY: -0.9,
  },
  {
    camPos: [0.0, 1.56, 8.22],
    lookAt: [0.0, 1.54, 6.0],
    panelPos: [0.0, 1.56, 6.1],
    panelRot: [0, 0.03, 0],
    panelScale: 1.0,
    recruiterPos: [1.45, 0, 6.6],
    recruiterRotY: -1.0,
  },
  {
    camPos: [0.0, 1.6, 8.8],
    lookAt: [0.0, 1.54, 5.8],
    panelPos: [0.0, 1.58, 6.1],
    panelRot: [0, 0.04, 0],
    panelScale: 1.0,
    recruiterPos: [1.3, 0, 6.7],
    recruiterRotY: -0.9,
  },
];

function lerpTuple3(
  a: [number, number, number],
  b: [number, number, number],
  t: number,
  out: THREE.Vector3,
) {
  out.set(
    THREE.MathUtils.lerp(a[0], b[0], t),
    THREE.MathUtils.lerp(a[1], b[1], t),
    THREE.MathUtils.lerp(a[2], b[2], t),
  );
}

/**
 * Floating 4-card invitation cluster visible inside the overhead spotlight view (Chapter 03)
 * illustrating one approved question set branching out to Ananya, Karthik, Meera and Rahul.
 */
function InvitationBranches({
  progress,
  invitesSentRef,
}: {
  progress: RefObject<number>;
  invitesSentRef?: RefObject<boolean>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const cardRefs = useRef<(THREE.Group | null)[]>([]);
  const branchTexs = useMemo(
    () => demoCandidates.map((c) => getPanelTexture(`invite:${c.id}`)),
    [],
  );

  const offsets: [number, number, number][] = [
    [-2.15, 0.45, 2.35],
    [-0.72, 0.45, 1.75],
    [0.72, 0.45, 1.75],
    [2.15, 0.45, 2.35],
  ];

  useFrame(({ clock }) => {
    const g = groupRef.current;
    if (!g) return;
    const p = progress.current * 5; // 0..5 across 6 chapters
    // Visible around chapter 03 (p ~ 1.6 .. 2.7)
    const vis = THREE.MathUtils.clamp(1 - Math.abs(p - 2.0) * 1.45, 0, 1);
    g.visible = vis > 0.02;
    if (!g.visible) return;

    const sent = invitesSentRef?.current || p >= 2.05;
    const spread = sent ? 1.0 : 0.42;
    const t = clock.getElapsedTime();

    cardRefs.current.forEach((child, idx) => {
      if (!child) return;
      const [ox, oy, oz] = offsets[idx];
      child.position.set(
        ox * spread * vis,
        oy + Math.sin(t * 1.5 + idx) * 0.06,
        oz + (sent ? 0 : 1.1) * (1 - vis * 0.5),
      );
      child.scale.setScalar(THREE.MathUtils.lerp(0.45, 0.88, vis));
    });
  });

  return (
    <group ref={groupRef} position={[0, 0.4, 0]}>
      {demoCandidates.map((c, idx) => (
        <group
          key={c.id}
          ref={(el) => {
            cardRefs.current[idx] = el;
          }}
          rotation={[-0.78, 0, 0]}
        >
          <mesh position={[0, 0, -0.018]}>
            <boxGeometry args={[1.38, 0.9, 0.024]} />
            <meshStandardMaterial color="#181A20" />
          </mesh>
          <mesh>
            <planeGeometry args={[1.34, 0.86]} />
            <meshBasicMaterial map={branchTexs[idx]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export function RecruitmentGallery({
  mode,
  progress,
  sceneCount = 6,
  focusKey,
  onPanelSelect,
  lite = false,
  storyRefs,
}: RecruitmentGalleryProps) {
  const { camera, size } = useThree();
  const isMobile = size.width < 768;

  const tiles = useMemo(() => buildWallTiles(lite || isMobile), [lite, isMobile]);
  const floorTex = useMemo(() => {
    if (typeof document === "undefined") return null;
    return makeFloorGlowTexture();
  }, []);

  const heroPanelRef = useRef<THREE.Group>(null);
  const recruiterPosRef = useRef(new THREE.Vector3(0.95, 0, 7.12));
  const recruiterContainerRef = useRef<THREE.Group>(null);
  const overheadMixRef = useRef(0);
  const lookTargetRef = useRef(new THREE.Vector3(0.68, 1.44, 5.4));
  const tmpCamPos = useRef(new THREE.Vector3());
  const tmpLookPos = useRef(new THREE.Vector3());
  const tmpPanelPos = useRef(new THREE.Vector3());
  const tmpPanelRot = useRef(new THREE.Vector3());

  const focusStaticTex = useMemo(() => {
    if (mode !== "focus") return null;
    return getPanelTexture(focusKey ?? "shortlist:ananya");
  }, [mode, focusKey]);

  const heroLive = useMemo(() => {
    if (typeof document === "undefined" || mode === "focus") return null;
    return createHeroFocusTexture();
  }, [mode]);

  const invitesSentFlagRef = useRef(false);

  useEffect(() => {
    return () => {
      floorTex?.dispose();
    };
  }, [floorTex]);

  useFrame(({ clock }, dt) => {
    const t = clock.getElapsedTime();
    const damp = Math.min(1, dt * 6.5);

    if (mode === "focus") {
      // Inner-page calm focus view (/features, /about)
      const p = progress.current;
      const sway = (p - 0.5) * 0.65;
      tmpCamPos.current.set(0.35 + sway, 1.62, 9.25);
      camera.position.lerp(tmpCamPos.current, damp);
      tmpLookPos.current.set(0, 1.54, 5.8);
      lookTargetRef.current.lerp(tmpLookPos.current, damp);
      camera.lookAt(lookTargetRef.current);

      if (heroPanelRef.current) {
        heroPanelRef.current.position.set(0, 1.56, 6.2);
        heroPanelRef.current.rotation.set(0, 0.08 + Math.sin(t * 0.4) * 0.03, 0);
        heroPanelRef.current.scale.setScalar(1.0);
      }
      if (recruiterContainerRef.current) {
        recruiterContainerRef.current.position.set(1.42, 0, 6.9);
      }
      overheadMixRef.current = 0;
      return;
    }

    // Continuous / Hero / Journey 6-chapter spline camera
    const norm = mode === "hero" ? 0 : THREE.MathUtils.clamp(progress.current, 0, 1);
    const maxIdx = Math.max(1, (sceneCount || 6) - 1);
    const scaled = norm * maxIdx;
    const i0 = Math.min(maxIdx - 1, Math.floor(scaled));
    const i1 = Math.min(maxIdx, i0 + 1);
    const rawFrac = scaled - i0;
    // Smoothstep ease within segment so stops feel rock-steady around chapter detents
    const frac = rawFrac * rawFrac * (3 - 2 * rawFrac);

    const poses = isMobile ? MOBILE_POSES : DESKTOP_POSES;
    const pA = poses[i0] ?? poses[0];
    const pB = poses[i1] ?? poses[poses.length - 1];

    lerpTuple3(pA.camPos, pB.camPos, frac, tmpCamPos.current);
    lerpTuple3(pA.lookAt, pB.lookAt, frac, tmpLookPos.current);
    lerpTuple3(pA.panelPos, pB.panelPos, frac, tmpPanelPos.current);
    lerpTuple3(pA.panelRot, pB.panelRot, frac, tmpPanelRot.current);
    const pScale = THREE.MathUtils.lerp(pA.panelScale, pB.panelScale, frac);

    // Subtle micro-breathing camera stabilization when stopped in Chapter 01
    if (norm < 0.02) {
      tmpCamPos.current.y += Math.sin(t * 0.55) * 0.015;
    }

    camera.position.lerp(tmpCamPos.current, damp);
    lookTargetRef.current.lerp(tmpLookPos.current, damp);
    camera.lookAt(lookTargetRef.current);

    if (heroPanelRef.current) {
      heroPanelRef.current.position.lerp(tmpPanelPos.current, damp);
      heroPanelRef.current.rotation.x = THREE.MathUtils.lerp(heroPanelRef.current.rotation.x, tmpPanelRot.current.x, damp);
      heroPanelRef.current.rotation.y = THREE.MathUtils.lerp(heroPanelRef.current.rotation.y, tmpPanelRot.current.y, damp);
      heroPanelRef.current.rotation.z = THREE.MathUtils.lerp(heroPanelRef.current.rotation.z, tmpPanelRot.current.z, damp);
      const nextScale = THREE.MathUtils.lerp(heroPanelRef.current.scale.x, pScale, damp);
      heroPanelRef.current.scale.setScalar(nextScale);
    }

    if (recruiterContainerRef.current) {
      const rx = THREE.MathUtils.lerp(pA.recruiterPos[0], pB.recruiterPos[0], frac);
      const ry = THREE.MathUtils.lerp(pA.recruiterPos[1], pB.recruiterPos[1], frac);
      const rz = THREE.MathUtils.lerp(pA.recruiterPos[2], pB.recruiterPos[2], frac);
      recruiterPosRef.current.set(rx, ry, rz);
      recruiterContainerRef.current.position.lerp(recruiterPosRef.current, damp);
    }

    overheadMixRef.current = THREE.MathUtils.clamp((camera.position.y - 3.8) / 4.5, 0, 1);

    // Update live animated Hero / Focus Texture (Ananya breathing, blinking, speaking, wipe)
    if (heroLive) {
      const activeChapter = storyRefs
        ? storyRefs.chapterRef.current
        : Math.round(scaled);
      const wipe = storyRefs
        ? storyRefs.wipeRef.current
        : THREE.MathUtils.clamp((scaled - 4.4) / 0.55, 0, 1);
      const ext = storyRefs?.stateRef.current;

      invitesSentFlagRef.current = Boolean(ext?.invitesSent || scaled >= 2.02);

      // Natural randomized-feel blink every ~4.2s
      const blinkCycle = (t * 0.24) % 1;
      const blinkAmount = blinkCycle > 0.94 ? Math.sin(((blinkCycle - 0.94) / 0.06) * Math.PI) : 0;

      // Subtle speaking cadence when Chapter 04 playback is active (quantized to ~12fps steps to keep CanvasTexture crisp & zero GC)
      const speaking = Boolean(ext?.isPlaying && activeChapter === 3);
      const speakRaw = speaking ? Math.max(0, Math.sin(t * 9.5) * 0.55 + Math.cos(t * 5.2) * 0.45) : 0;
      const speakPhase = Math.round(speakRaw * 5) / 5;
      const breatheOffset = Math.round(Math.sin(t * 1.45) * 4) / 4;

      heroLive.draw({
        chapter: activeChapter,
        wipeProgress: Math.round(wipe * 40) / 40,
        speakPhase,
        blinkAmount: Math.round(blinkAmount * 4) / 4,
        breatheOffset,
        showQuestionModal: Boolean(ext?.showQuestionModal),
        invitesSent: invitesSentFlagRef.current,
        ananyaOpened: Boolean(ext?.ananyaOpened || scaled >= 2.15),
        activeObsId: ext?.activeObsId ?? "data-quality",
        shortlisted: Boolean(ext?.shortlisted),
        isPlaying: Boolean(ext?.isPlaying),
        activeTranscriptIdx: ext?.activeTranscriptIdx ?? 0,
      });
    }
  });

  const activeTex = mode === "focus" ? focusStaticTex : heroLive?.texture;

  return (
    <>
      <color attach="background" args={["#0D0E12"]} />
      <fogExp2 attach="fog" args={["#0D0E12", 0.025]} />

      {/* Warm key + subtle cool gallery fill + overhead spotlight */}
      <ambientLight intensity={0.48} color="#DCE2EE" />
      <directionalLight position={[-4, 7, 10]} intensity={1.15} color="#FFF0DA" />
      <spotLight
        position={[0, 12, 4]}
        angle={0.78}
        penumbra={0.85}
        intensity={48}
        color="#FFCF92"
        distance={28}
      />

      {/* Dark showroom floor with warm central spotlight pool */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 2]}>
        <circleGeometry args={[28, 64]} />
        <meshStandardMaterial color="#0F1014" roughness={0.62} metalness={0.22} />
      </mesh>
      {floorTex && (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.004, 2.2]}>
          <planeGeometry args={[20, 20]} />
          <meshBasicMaterial map={floorTex} transparent opacity={0.9} depthWrite={false} />
        </mesh>
      )}

      {/* Sweeping 4-row curved candidate wall */}
      <group>
        {tiles.map((spec) => (
          <WallPanel key={spec.id} spec={spec} onSelect={onPanelSelect} />
        ))}
      </group>

      {/* Chapter 03 overhead branching invitations */}
      {mode !== "focus" && (
        <InvitationBranches
          progress={progress}
          invitesSentRef={invitesSentFlagRef}
        />
      )}

      {/* Foreground Featured Hero / Story Panel */}
      <group ref={heroPanelRef} position={[-0.62, 1.54, 6.28]} rotation={[0, 0.2, 0]}>
        {/* Dark precision frame + warm edge trim */}
        <mesh position={[0, 0, -0.03]}>
          <boxGeometry args={[2.56, 1.66, 0.042]} />
          <meshStandardMaterial color="#181A1F" roughness={0.38} metalness={0.55} />
        </mesh>
        {activeTex && (
          <mesh>
            <planeGeometry args={[2.46, 1.58]} />
            <meshStandardMaterial
              map={activeTex}
              emissiveMap={activeTex}
              emissive="#FFFFFF"
              emissiveIntensity={0.44}
              roughness={0.3}
              metalness={0.04}
            />
          </mesh>
        )}
      </group>

      {/* Photorealistic Recruiter with Contact Shadow */}
      <group ref={recruiterContainerRef} position={[0.95, 0, 7.12]}>
        <Recruiter
          position={[0, 0, 0]}
          rotationY={-0.75}
          overheadMixRef={overheadMixRef}
        />
      </group>
    </>
  );
}
