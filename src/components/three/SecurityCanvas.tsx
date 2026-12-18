"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { getPanelTexture } from "./panelTextures";

/** Three isolated customer "vaults", each holding its own records, inside an encryption ring. */
function Vault({ x, keys, delay }: { x: number; keys: string[]; delay: number }) {
  const g = useRef<THREE.Group>(null);
  const edges = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(1.5, 2.2, 1.2)), []);
  const mats = useMemo(() => keys.map((k) => new THREE.MeshBasicMaterial({ map: getPanelTexture(k) })), [keys]);
  useFrame((s) => {
    if (g.current) g.current.position.y = Math.sin(s.clock.elapsedTime * 0.8 + delay) * 0.08;
  });
  return (
    <group ref={g} position={[x, 0, 0]}>
      <RoundedBox args={[1.5, 2.2, 1.2]} radius={0.16} smoothness={4}>
        <meshStandardMaterial color="#FBF8E9" transparent opacity={0.08} roughness={0.2} depthWrite={false} />
      </RoundedBox>
      <lineSegments geometry={edges}>
        <lineBasicMaterial color="#F49426" transparent opacity={0.5} />
      </lineSegments>
      {mats.map((m, i) => (
        <mesh key={i} material={m} position={[0, 0.6 - i * 0.6, 0.1 - i * 0.12]} rotation={[0, -0.25, 0]}>
          <planeGeometry args={[1.0, 0.625]} />
        </mesh>
      ))}
    </group>
  );
}

function Ring() {
  const r = useRef<THREE.Mesh>(null);
  useFrame((_, d) => {
    if (r.current) r.current.rotation.z += d * 0.25;
  });
  return (
    <mesh ref={r} rotation={[Math.PI / 2.4, 0, 0]}>
      <torusGeometry args={[3.1, 0.025, 12, 140]} />
      <meshBasicMaterial color="#F49426" />
    </mesh>
  );
}

function Scene() {
  const root = useRef<THREE.Group>(null);
  useFrame((s) => {
    if (root.current) {
      root.current.rotation.y = Math.sin(s.clock.elapsedTime * 0.2) * 0.25 + s.pointer.x * 0.15;
      root.current.rotation.x = s.pointer.y * -0.06;
    }
  });
  return (
    <group ref={root}>
      <Vault x={-1.9} keys={["profile:ananya", "evaluation:ananya", "transcript"]} delay={0} />
      <Vault x={0} keys={["profile:karthik", "interview:karthik", "assessment"]} delay={1.2} />
      <Vault x={1.9} keys={["profile:meera", "evaluation:meera", "dashboard"]} delay={2.4} />
      <Ring />
    </group>
  );
}

export default function SecurityCanvas({ active }: { active: boolean }) {
  return (
    <Canvas
      flat
      dpr={[1, 1.75]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0.6, 6.4], fov: 45 }}
      gl={{ alpha: true }}
      aria-label="Three separate organisation data vaults inside an encryption ring"
      role="img"
    >
      <ambientLight intensity={1} />
      <directionalLight position={[2, 4, 5]} intensity={1} />
      <Scene />
    </Canvas>
  );
}
