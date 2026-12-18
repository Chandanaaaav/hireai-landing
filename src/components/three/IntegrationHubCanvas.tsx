"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Line, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

export interface HubNode {
  id: string;
  label: string;
  code: string;
  colour: string;
  soon?: boolean;
}

function labelTexture(code: string, colour: string, sub?: string) {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#FBFAF6";
  ctx.fillRect(0, 0, 256, 256);
  ctx.beginPath();
  ctx.arc(128, 112, 70, 0, Math.PI * 2);
  ctx.fillStyle = colour;
  ctx.fill();
  ctx.fillStyle = colour === "#F49426" || colour === "#4CAF5A" ? "#1A1C1E" : "#FFFFFF";
  ctx.font = '800 64px "Mona Sans", Arial, sans-serif';
  ctx.textAlign = "center";
  ctx.fillText(code, 128, 134);
  if (sub) {
    ctx.fillStyle = "#8A8B8C";
    ctx.font = '700 26px "Mona Sans", Arial, sans-serif';
    ctx.fillText(sub, 128, 228);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function centreTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#F49426";
  ctx.fillRect(0, 0, 512, 512);
  ctx.fillStyle = "#1A1C1E";
  ctx.font = '800 104px "Mona Sans", Arial, sans-serif';
  ctx.textAlign = "center";
  ctx.fillText("HIREAI", 256, 290);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function Node({
  node,
  position,
  selected,
  onSelect,
}: {
  node: HubNode;
  position: THREE.Vector3;
  selected: boolean;
  onSelect: (id: string) => void;
}) {
  const ref = useRef<THREE.Group>(null);
  const tex = useMemo(() => labelTexture(node.code, node.colour, node.soon ? "SOON" : undefined), [node]);
  useEffect(() => () => tex.dispose(), [tex]);
  const dashRef = useRef<{ material: { dashOffset: number } } | null>(null);

  useFrame((state, delta) => {
    const g = ref.current;
    if (!g) return;
    const s = selected ? 1.3 : 1;
    g.scale.setScalar(THREE.MathUtils.damp(g.scale.x, s, 8, delta));
    g.position.y = position.y + Math.sin(state.clock.elapsedTime * 1.1 + position.x) * 0.06;
    g.lookAt(state.camera.position);
    if (dashRef.current) dashRef.current.material.dashOffset -= delta * (selected ? 1.6 : 0.5);
  });

  return (
    <>
      <Line
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        ref={dashRef as any}
        points={[[0, 0, 0], position.toArray()]}
        color={selected ? "#F49426" : node.soon ? "#44474A" : "#6B6E72"}
        lineWidth={selected ? 2.4 : 1.2}
        dashed
        dashSize={0.18}
        gapSize={0.12}
      />
      <group
        ref={ref}
        position={position}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(node.id);
        }}
        onPointerOver={() => (document.body.style.cursor = "pointer")}
        onPointerOut={() => (document.body.style.cursor = "")}
      >
        <RoundedBox args={[0.9, 0.9, 0.16]} radius={0.12} smoothness={4} castShadow>
          <meshStandardMaterial color="#FBFAF6" roughness={0.5} transparent opacity={node.soon ? 0.55 : 1} />
        </RoundedBox>
        {/* Label sits on a flat plane on the front face: RoundedBox UVs would wrap the texture round the edges. */}
        <mesh position={[0, 0, 0.081]}>
          <planeGeometry args={[0.74, 0.74]} />
          <meshStandardMaterial map={tex} roughness={0.5} transparent opacity={node.soon ? 0.55 : 1} />
        </mesh>
      </group>
    </>
  );
}

function Hub({ nodes, selected, onSelect }: { nodes: HubNode[]; selected: string; onSelect: (id: string) => void }) {
  const ring = useRef<THREE.Group>(null);
  const core = useRef<THREE.Group>(null);
  const tex = useMemo(() => centreTexture(), []);
  useEffect(() => () => tex.dispose(), [tex]);
  const positions = useMemo(
    () =>
      nodes.map((n, i) => {
        const a = (i / nodes.length) * Math.PI * 2;
        return new THREE.Vector3(Math.cos(a) * 3.1, Math.sin(a * 2) * 0.35, Math.sin(a) * 3.1);
      }),
    [nodes],
  );

  useFrame((state, delta) => {
    if (ring.current) ring.current.rotation.y += delta * 0.12;
    if (core.current) core.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.3;
  });

  return (
    <group rotation={[0.32, 0, 0]}>
      <group ref={core}>
        <RoundedBox args={[1.5, 1.5, 0.4]} radius={0.22} smoothness={5}>
          <meshStandardMaterial color="#F49426" roughness={0.45} />
        </RoundedBox>
        <mesh position={[0, 0, 0.201]}>
          <planeGeometry args={[1.26, 1.26]} />
          <meshStandardMaterial map={tex} roughness={0.45} />
        </mesh>
      </group>
      <group ref={ring}>
        {nodes.map((n, i) => (
          <Node key={n.id} node={n} position={positions[i]} selected={n.id === selected} onSelect={onSelect} />
        ))}
      </group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
        <ringGeometry args={[3.05, 3.12, 96]} />
        <meshBasicMaterial color="#F49426" transparent opacity={0.35} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

export default function IntegrationHubCanvas({
  nodes,
  selected,
  onSelect,
  active,
}: {
  nodes: HubNode[];
  selected: string;
  onSelect: (id: string) => void;
  active: boolean;
}) {
  return (
    <Canvas
      flat
      dpr={[1, 1.75]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 2.6, 7.4], fov: 47 }}
      aria-label="HireAI at the centre of its integrations"
      role="img"
    >
      <color attach="background" args={["#1A1C1E"]} />
      <ambientLight intensity={0.9} />
      <directionalLight position={[3, 6, 5]} intensity={1.4} />
      <pointLight position={[0, 0, 2]} intensity={6} distance={8} color="#F49426" />
      <Hub nodes={nodes} selected={selected} onSelect={onSelect} />
    </Canvas>
  );
}
