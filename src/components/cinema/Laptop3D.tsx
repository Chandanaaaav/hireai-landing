"use client";

import { useEffect, useMemo, useRef, type MutableRefObject, type ReactNode } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { quadCSSMatrix } from "@/components/cinema/quad";

/**
 * A modelled 3D aluminium laptop whose display shows live HTML (the HireAI chapter screens).
 * The hero drives it through `stateRef` every render; the laptop eases toward the target pose each frame.
 */

export interface LaptopStageState {
  /** 0 = resting in her hands, 1 = camera pushed into the screen */
  inT: number;
  /** 0 = inside the screen, 1 = pulled back to the chapter stage */
  revT: number;
  /** Extra zoom on the stage pose (chapters 03â€“06) */
  inspectionZoom: number;
  /** Pointer position, -1..1 */
  pointer: { x: number; y: number };
  /** Stage size in px */
  W: number;
  H: number;
  /** Where her hands are, in stage px */
  handX: number;
  handY: number;
  /** Width the laptop should have in her hands, px */
  heldWidthPx: number;
  /** Light pouring out of the screen, 0..1 */
  glow: number;
  /**
   * While she holds the laptop (photo), the live screen is drawn onto these 4 stage-px corners
   * (TL, TR, BR, BL as x,y pairs) and the 3D model stays hidden. null = 3D laptop drives the screen.
   */
  photoQuad: number[] | null;
  /** Brightness of the photo laptop's display while it powers on, 0..1 */
  photoScreenOn: number;
}

// ---- Model dimensions (world units). Origin = centre of the base's front-bottom edge. ----
const BASE_W = 3.0;
const BASE_D = 2.05;
const BASE_H = 0.075;
const LID_H = 1.98;
const LID_T = 0.045;
const SCREEN_W = 2.76;
const SCREEN_H = (SCREEN_W * 10) / 16;
const SCREEN_Y = LID_H / 2 + 0.045; // screen centre height inside the lid (bigger chin at the bottom)
const OPEN_ANGLE = THREE.MathUtils.degToRad(106); // fully open
const BACK_TILT = OPEN_ANGLE - Math.PI / 2; // how far the open lid leans back from vertical
const HINGE = new THREE.Vector3(0, BASE_H, -BASE_D + 0.035);

// The HTML screen is laid out at this CSS size and projected onto SCREEN_W Ã— SCREEN_H (CSS3D-style).
const HTML_W = 800;
const HTML_H = 500;
const PX_TO_WORLD = SCREEN_W / HTML_W;

const eps = (v: number) => (Math.abs(v) < 1e-10 ? 0 : v);
/** three.js CSS3DRenderer camera matrix (y flipped) */
function cameraCSSMatrix(m: THREE.Matrix4) {
  const e = m.elements;
  return `matrix3d(${eps(e[0])},${eps(-e[1])},${eps(e[2])},${eps(e[3])},${eps(e[4])},${eps(-e[5])},${eps(e[6])},${eps(e[7])},${eps(e[8])},${eps(-e[9])},${eps(e[10])},${eps(e[11])},${eps(e[12])},${eps(-e[13])},${eps(e[14])},${eps(e[15])})`;
}
/** three.js CSS3DRenderer object matrix */
function objectCSSMatrix(m: THREE.Matrix4) {
  const e = m.elements;
  return `translate(-50%,-50%) matrix3d(${eps(e[0])},${eps(e[1])},${eps(e[2])},${eps(e[3])},${eps(-e[4])},${eps(-e[5])},${eps(-e[6])},${eps(-e[7])},${eps(e[8])},${eps(e[9])},${eps(e[10])},${eps(e[11])},${eps(e[12])},${eps(e[13])},${eps(e[14])},${eps(e[15])})`;
}

export interface ScreenOverlayRefs {
  view: MutableRefObject<HTMLDivElement | null>;
  camera: MutableRefObject<HTMLDivElement | null>;
  element: MutableRefObject<HTMLDivElement | null>;
}

const CAM_Z = 10;
/** How much of the view height the screen covers at the end of the dive (kept in sync with CinematicStage) */
export const DIVE_FILL = 0.5;
const FOV = 30;
const TAN = Math.tan(THREE.MathUtils.degToRad(FOV / 2));

function screenCentreInModel(lidRotX: number, out: THREE.Vector3) {
  // point (0, SCREEN_Y, front of lid) rotated by the lid around the hinge
  out.set(0, SCREEN_Y, LID_T / 2 + 0.012);
  out.applyAxisAngle(new THREE.Vector3(1, 0, 0), lidRotX);
  return out.add(HINGE);
}

function makeGlowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  grad.addColorStop(0, "rgba(255,248,232,1)");
  grad.addColorStop(0.35, "rgba(252,214,160,0.55)");
  grad.addColorStop(0.7, "rgba(244,148,38,0.18)");
  grad.addColorStop(1, "rgba(244,148,38,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function makeLidLogoTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d")!;
  g.clearRect(0, 0, 256, 256);
  const img = new Image();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  img.onload = () => {
    g.globalAlpha = 0.9;
    g.drawImage(img, 48, 48, 160, 160);
    t.needsUpdate = true;
  };
  img.src = "/brand/Rooman_Shield_Icon_180px.png";
  return t;
}

function Keyboard() {
  const ref = useRef<THREE.InstancedMesh>(null);
  const keys = useMemo(() => {
    const list: { x: number; z: number; w: number; d: number }[] = [];
    const cols = 14;
    const pitch = 0.178;
    const startX = -((cols - 1) * pitch) / 2;
    const rowZ = [-1.72, -1.555, -1.385, -1.215, -1.045, -0.875];
    rowZ.forEach((z, r) => {
      if (r === 5) {
        // bottom row: modifiers + long space bar
        list.push({ x: -1.04, z, w: 0.3, d: 0.15 }, { x: -0.76, z, w: 0.2, d: 0.15 });
        list.push({ x: 0, z, w: 1.1, d: 0.15 });
        list.push({ x: 0.76, z, w: 0.2, d: 0.15 }, { x: 1.04, z, w: 0.3, d: 0.15 });
        return;
      }
      for (let i = 0; i < cols; i++) {
        list.push({ x: startX + i * pitch, z, w: 0.152, d: r === 0 ? 0.08 : 0.15 });
      }
    });
    return list;
  }, []);

  useEffect(() => {
    const m = new THREE.Matrix4();
    keys.forEach((k, i) => {
      m.compose(new THREE.Vector3(k.x, BASE_H + 0.006, k.z), new THREE.Quaternion(), new THREE.Vector3(k.w, 0.012, k.d));
      ref.current?.setMatrixAt(i, m);
    });
    if (ref.current) ref.current.instanceMatrix.needsUpdate = true;
  }, [keys]);

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, keys.length]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshPhysicalMaterial color="#1c1e22" roughness={0.55} metalness={0.1} clearcoat={0.2} />
    </instancedMesh>
  );
}

function LaptopModel({
  stateRef,
  viewRef,
  cameraElRef,
  elementRef,
}: {
  stateRef: MutableRefObject<LaptopStageState>;
  viewRef: ScreenOverlayRefs["view"];
  cameraElRef: ScreenOverlayRefs["camera"];
  elementRef: ScreenOverlayRefs["element"];
}) {
  const group = useRef<THREE.Group>(null);
  const lid = useRef<THREE.Group>(null);
  const anchor = useRef<THREE.Object3D>(null);
  const glowMat = useRef<THREE.MeshBasicMaterial>(null);
  const { size, camera } = useThree();
  const glowTex = useMemo(() => makeGlowTexture(), []);
  const logoTex = useMemo(() => makeLidLogoTexture(), []);
  const cssMatrix = useMemo(() => new THREE.Matrix4(), []);
  const pxScale = useMemo(() => new THREE.Matrix4().makeScale(PX_TO_WORLD, PX_TO_WORLD, PX_TO_WORLD), []);

  const reduce = useMemo(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    []
  );
  const lidAngle = useRef(OPEN_ANGLE);

  // scratch objects
  const tmp = useMemo(
    () => ({
      sc: new THREE.Vector3(),
      cH: new THREE.Vector3(),
      cZ: new THREE.Vector3(),
      cS: new THREE.Vector3(),
      c: new THREE.Vector3(),
      p: new THREE.Vector3(),
      qH: new THREE.Quaternion(),
      qZ: new THREE.Quaternion(),
      qS: new THREE.Quaternion(),
      q: new THREE.Quaternion(),
      e: new THREE.Euler(),
      off: new THREE.Vector3(),
    }),
    []
  );
  const firstFrame = useRef(true);
  const lastFade = useRef(-1);

  useFrame((state, dt) => {
    const s = stateRef.current;
    const g = group.current;
    if (!g || !lid.current) return;
    const t = state.clock.elapsedTime;

    const lidRotX = Math.PI / 2 - lidAngle.current;
    lid.current.rotation.x = lidRotX;
    const screenOn = THREE.MathUtils.smoothstep(lidAngle.current, OPEN_ANGLE * 0.75, OPEN_ANGLE);

    // px â†’ world at the z = 0 plane
    const W = size.width || s.W;
    const H = size.height || s.H;
    const u = (2 * CAM_Z * TAN) / H;
    const toWorldX = (px: number) => (px - W / 2) * u;
    const toWorldY = (py: number) => (H / 2 - py) * u;

    const sc = screenCentreInModel(lidRotX, tmp.sc);

    // ---- Held pose: front edge of the base resting on her fingers, turned toward us ----
    const heldScale = (s.heldWidthPx * u) / BASE_W;
    const idle = reduce ? 0 : Math.sin(t * 1.3) * 0.012;
    tmp.e.set(0.34 + idle, 0.5 + s.pointer.x * 0.04, -0.04);
    tmp.qH.setFromEuler(tmp.e);
    tmp.p.set(toWorldX(s.handX), toWorldY(s.handY) + idle * 0.5, 0);
    tmp.cH.copy(sc).multiplyScalar(heldScale).applyQuaternion(tmp.qH).add(tmp.p);

    // ---- Zoom pose: screen square to the camera, filling the view ----
    tmp.e.set(BACK_TILT, 0, 0);
    tmp.qZ.setFromEuler(tmp.e);
    const aspect = W / H;
    const d = Math.min((SCREEN_H * heldScale) / (2 * DIVE_FILL * TAN), (SCREEN_W * heldScale) / (2 * DIVE_FILL * TAN * aspect));
    tmp.cZ.set(0, 0, CAM_Z - d);

    // ---- Stage pose: large interactive screen, centre-right, gently angled ----
    const stageScreenPx = Math.min(520, 0.35 * W, 0.56 * H);
    const stageScale = ((stageScreenPx * u) / SCREEN_W) * s.inspectionZoom;
    tmp.e.set(BACK_TILT + 0.22 + s.pointer.y * 0.03, -0.14 + s.pointer.x * 0.05, 0);
    tmp.qS.setFromEuler(tmp.e);
    tmp.cS.set(toWorldX(W * 0.64), toWorldY(H * 0.39), 0);

    // ---- Blend ----
    let scale: number;
    if (s.revT > 0.0001) {
      const k = s.revT;
      tmp.c.lerpVectors(tmp.cZ, tmp.cS, k);
      tmp.q.slerpQuaternions(tmp.qZ, tmp.qS, k);
      scale = Math.exp(THREE.MathUtils.lerp(Math.log(heldScale), Math.log(stageScale), k));
    } else {
      const k = s.inT;
      tmp.c.lerpVectors(tmp.cH, tmp.cZ, k);
      tmp.q.slerpQuaternions(tmp.qH, tmp.qZ, k);
      scale = heldScale;
    }
    // origin = screen centre âˆ’ rotated, scaled screen offset
    tmp.off.copy(sc).multiplyScalar(scale).applyQuaternion(tmp.q);
    tmp.p.copy(tmp.c).sub(tmp.off);

    if (firstFrame.current) {
      g.position.copy(tmp.p);
      g.quaternion.copy(tmp.q);
      g.scale.setScalar(scale);
      firstFrame.current = false;
    } else {
      const a = 1 - Math.exp(-14 * dt);
      g.position.lerp(tmp.p, a);
      g.quaternion.slerp(tmp.q, a);
      g.scale.setScalar(THREE.MathUtils.lerp(g.scale.x, scale, a));
    }

    if (glowMat.current) glowMat.current.opacity = s.glow * 0.9;

    // The 3D model only shows once the camera has come out of the photo's screen
    g.visible = !s.photoQuad;
    // The laptop body materialises around the floating screen as it comes out of her photo
    const fade = THREE.MathUtils.smoothstep(s.revT, 0, 0.45);
    if (fade !== lastFade.current) {
      lastFade.current = fade;
      g.traverse((o) => {
        const mat = (o as THREE.Mesh).material as THREE.Material | undefined;
        if (!mat || mat === glowMat.current) return;
        mat.transparent = fade < 0.999;
        mat.opacity = fade;
        mat.depthWrite = fade > 0.5;
      });
    }

    // ---- Project the live HTML screen onto the display (CSS3D) ----
    const view = viewRef.current;
    const camEl = cameraElRef.current;
    const el = elementRef.current;
    if (view && camEl && el && s.photoQuad) {
      // Live screen sits on the laptop in her photo
      view.style.perspective = "none";
      camEl.style.transform = "none";
      el.style.transformOrigin = "0 0";
      el.style.transform = quadCSSMatrix(HTML_W, HTML_H, s.photoQuad);
      el.style.opacity = String(s.photoScreenOn);
      el.style.borderRadius = "2px";
      el.style.filter = s.glow > 0.01 ? `brightness(${1 + 0.35 * s.glow})` : "";
      el.style.pointerEvents = "none";
    } else if (view && camEl && el && anchor.current) {
      el.style.transformOrigin = "";
      el.style.borderRadius = "6px";
      const pcam = camera as THREE.PerspectiveCamera;
      const halfW = W / 2;
      const halfH = H / 2;
      const fovPx = pcam.projectionMatrix.elements[5] * halfH;
      view.style.perspective = `${fovPx}px`;
      camEl.style.transform = `translateZ(${fovPx}px)${cameraCSSMatrix(pcam.matrixWorldInverse)}translate(${halfW}px,${halfH}px)`;
      anchor.current.updateWorldMatrix(true, false);
      cssMatrix.multiplyMatrices(anchor.current.matrixWorld, pxScale);
      el.style.transform = objectCSSMatrix(cssMatrix);
      el.style.opacity = String(screenOn);
      el.style.filter = s.glow > 0.01 ? `brightness(${1 + 0.35 * s.glow})` : "";
      el.style.pointerEvents = s.revT > 0.65 && screenOn > 0.9 ? "auto" : "none";
    }
  });

  return (
    <group ref={group}>
      {/* Base */}
      <RoundedBox args={[BASE_W, BASE_H, BASE_D]} radius={0.035} smoothness={4} position={[0, BASE_H / 2, -BASE_D / 2]}>
        <meshPhysicalMaterial color="#c4c8ce" metalness={0.5} roughness={0.34} clearcoat={0.35} clearcoatRoughness={0.25} envMapIntensity={1.3} />
      </RoundedBox>
      {/* Keyboard well */}
      <mesh position={[0, BASE_H + 0.0015, -1.3]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.62, 0.98]} />
        <meshStandardMaterial color="#0f1012" roughness={0.8} />
      </mesh>
      <Keyboard />
      {/* Trackpad */}
      <RoundedBox args={[1.2, 0.006, 0.66]} radius={0.003} position={[0, BASE_H + 0.001, -0.43]}>
        <meshPhysicalMaterial color="#bcc1c9" metalness={0.6} roughness={0.18} clearcoat={0.8} />
      </RoundedBox>
      {/* Hinge */}
      <mesh position={[0, BASE_H + 0.01, -BASE_D + 0.03]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.04, 0.04, 2.5, 24]} />
        <meshStandardMaterial color="#2a2d33" metalness={0.8} roughness={0.35} />
      </mesh>

      {/* Lid */}
      <group ref={lid} position={HINGE.toArray()}>
        <RoundedBox args={[BASE_W, LID_H, LID_T]} radius={0.03} smoothness={4} position={[0, LID_H / 2, 0]}>
          <meshPhysicalMaterial color="#c4c8ce" metalness={0.5} roughness={0.32} clearcoat={0.4} clearcoatRoughness={0.2} envMapIntensity={1.3} />
        </RoundedBox>
        {/* Rooman shield on the back of the lid */}
        <mesh position={[0, LID_H / 2, -LID_T / 2 - 0.002]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[0.42, 0.42]} />
          <meshStandardMaterial map={logoTex} transparent metalness={0.4} roughness={0.3} />
        </mesh>
        {/* Black glass bezel */}
        <mesh position={[0, LID_H / 2, LID_T / 2 + 0.006]}>
          <planeGeometry args={[BASE_W - 0.06, LID_H - 0.06]} />
          <meshStandardMaterial color="#060607" roughness={0.35} metalness={0} polygonOffset polygonOffsetFactor={-2} polygonOffsetUnits={-2} />
        </mesh>
        {/* Panel behind the live screen */}
        <mesh position={[0, SCREEN_Y, LID_T / 2 + 0.01]}>
          <planeGeometry args={[SCREEN_W, SCREEN_H]} />
          <meshBasicMaterial color="#0b0c0e" polygonOffset polygonOffsetFactor={-4} polygonOffsetUnits={-4} />
        </mesh>
        {/* Webcam */}
        <mesh position={[0, LID_H - 0.07, LID_T / 2 + 0.009]}>
          <circleGeometry args={[0.018, 20]} />
          <meshStandardMaterial color="#1b2330" roughness={0.2} metalness={0.5} />
        </mesh>
        {/* Where the live HTML display is projected */}
        <object3D ref={anchor} position={[0, SCREEN_Y, LID_T / 2 + 0.012]} />
        {/* Light pouring out of the screen */}
        <mesh position={[0, SCREEN_Y, LID_T / 2 + 0.25]}>
          <planeGeometry args={[SCREEN_W * 2.4, SCREEN_H * 2.6]} />
          <meshBasicMaterial
            ref={glowMat}
            map={glowTex}
            transparent
            opacity={0}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            toneMapped={false}
          />
        </mesh>
      </group>
    </group>
  );
}

export function Laptop3D({
  stateRef,
  screen,
  className = "",
}: {
  stateRef: MutableRefObject<LaptopStageState>;
  screen: ReactNode;
  className?: string;
}) {
  const view = useRef<HTMLDivElement>(null);
  const cameraEl = useRef<HTMLDivElement>(null);
  const element = useRef<HTMLDivElement>(null);

  return (
    <div className={className} style={{ isolation: "isolate" }}>
      {/* Live HTML screen, projected onto the 3D display each frame (stays in this React tree) */}
      <div ref={view} className="pointer-events-none absolute inset-0 overflow-hidden" style={{ zIndex: 2 }}>
        <div ref={cameraEl} style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d" }}>
          <div
            ref={element}
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              width: HTML_W,
              height: HTML_H,
              opacity: 0,
              overflow: "hidden",
              borderRadius: 6,
              background: "#FAFAFA",
              backfaceVisibility: "hidden",
            }}
          >
            <div className="relative h-full w-full">{screen}</div>
          </div>
        </div>
      </div>
      <Canvas
        camera={{ position: [0, 0, CAM_Z], fov: FOV, near: 0.05, far: 100 }}
        dpr={[1, 2]}
        gl={{ alpha: true, antialias: true }}
        style={{ pointerEvents: "none", position: "absolute", inset: 0, zIndex: 1 }}
      >
        <ambientLight intensity={0.75} />
        <directionalLight position={[4, 6, 8]} intensity={1.6} />
        <directionalLight position={[-6, 2, -4]} intensity={0.5} color="#dfe6f2" />
        <Environment resolution={256} frames={1}>
          <Lightformer form="rect" intensity={5} position={[0, 4, 6]} scale={[10, 2, 1]} />
          <Lightformer form="rect" intensity={2.5} position={[0, 0, 8]} scale={[12, 8, 1]} />
          <Lightformer form="rect" intensity={1.5} position={[-6, 1, 3]} rotation-y={Math.PI / 3} scale={[6, 4, 1]} />
          <Lightformer form="rect" intensity={1.2} position={[6, 0, 2]} rotation-y={-Math.PI / 3} scale={[6, 6, 1]} color="#f4f1ec" />
          <Lightformer form="circle" intensity={2} position={[0, -4, 4]} scale={4} color="#272B69" />
        </Environment>
        <LaptopModel
          stateRef={stateRef}
          viewRef={view}
          cameraElRef={cameraEl}
          elementRef={element}
        />
      </Canvas>
    </div>
  );
}

export default Laptop3D;
