import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

// Studio reflections generated in code, so there is no HDR file to download.
function Studio() {
  const { gl, scene, invalidate } = useThree();
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const target = pmrem.fromScene(room, 0.04);
    scene.environment = target.texture;
    invalidate();
    return () => {
      scene.environment = null;
      target.dispose();
      pmrem.dispose();
    };
  }, [gl, scene, invalidate]);
  return null;
}

function Robot({ still }) {
  const group = useRef();
  const head = useRef();
  const eyes = useRef();
  const ring = useRef();
  const chest = useRef();
  const bulb = useRef();
  const pointer = useRef({ x: 0, y: 0 });

  const chrome = useMemo(() => new THREE.MeshStandardMaterial({ color: '#e4e9f0', metalness: 1, roughness: 0.16 }), []);
  const visor = useMemo(() => new THREE.MeshStandardMaterial({ color: '#27384f', metalness: 0.6, roughness: 0.12 }), []);
  const light = useMemo(() => new THREE.MeshBasicMaterial({ color: '#8fd3ff' }), []);
  useEffect(() => () => [chrome, visor, light].forEach((m) => m.dispose()), [chrome, visor, light]);

  useEffect(() => {
    const move = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, []);

  useFrame(({ clock }) => {
    if (still) return;
    const t = clock.elapsedTime;
    group.current.position.y = Math.sin(t * 1.4) * 0.08;
    head.current.rotation.y = THREE.MathUtils.lerp(head.current.rotation.y, pointer.current.x * 0.5, 0.06);
    head.current.rotation.x = THREE.MathUtils.lerp(head.current.rotation.x, pointer.current.y * 0.25, 0.06);
    eyes.current.scale.y = t % 4 > 3.85 ? 0.15 : 1; // blink
    ring.current.rotation.z = t * 0.5;
    const pulse = 1 + Math.sin(t * 3) * 0.18;
    chest.current.scale.setScalar(pulse);
    bulb.current.scale.setScalar(pulse);
  });

  return (
    <group ref={group}>
      <group ref={head} position={[0, 0.5, 0]}>
        <mesh material={chrome} scale={[1.15, 0.9, 1]}><sphereGeometry args={[0.72, 48, 48]} /></mesh>
        <mesh material={visor} position={[0, -0.02, 0.42]} scale={[1.25, 0.72, 0.72]}><sphereGeometry args={[0.46, 40, 40]} /></mesh>
        <group ref={eyes} position={[0, 0, 0.76]}>
          {[-0.19, 0.19].map((x) => (
            <mesh key={x} material={light} position={[x, 0, 0]}><capsuleGeometry args={[0.055, 0.07, 6, 16]} /></mesh>
          ))}
        </group>
        <mesh material={chrome} position={[0, 0.78, 0]}><cylinderGeometry args={[0.025, 0.025, 0.28, 12]} /></mesh>
        <mesh ref={bulb} material={light} position={[0, 0.96, 0]}><sphereGeometry args={[0.08, 20, 20]} /></mesh>
        {[-0.84, 0.84].map((x) => (
          <mesh key={x} material={chrome} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.17, 0.17, 0.14, 32]} /></mesh>
        ))}
      </group>
      <mesh material={chrome} position={[0, -0.52, 0]} scale={[1, 0.85, 0.85]}><capsuleGeometry args={[0.36, 0.22, 10, 32]} /></mesh>
      <mesh ref={chest} material={light} position={[0, -0.45, 0.33]}><sphereGeometry args={[0.07, 20, 20]} /></mesh>
      <group position={[0, -0.55, 0]} rotation={[1.25, 0, 0]}>
        <mesh ref={ring} material={chrome}><torusGeometry args={[0.92, 0.028, 16, 96, Math.PI * 1.7]} /></mesh>
      </group>
    </group>
  );
}

function Spheres({ still }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (!still) ref.current.rotation.y = clock.elapsedTime * 0.25;
  });
  const items = [[1.35, 0.9, 0, 0.16], [-1.4, -0.4, 0.2, 0.11], [1.1, -0.95, -0.4, 0.08]];
  return (
    <group ref={ref}>
      {items.map(([x, y, z, r]) => (
        <mesh key={r} position={[x, y, z]}>
          <sphereGeometry args={[r, 32, 32]} />
          <meshStandardMaterial color="#dbe8f6" metalness={1} roughness={0.08} />
        </mesh>
      ))}
    </group>
  );
}

// A slowly turning glass crystal that orbits beside the robot.
function GlassShape({ still }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (still) return;
    const t = clock.elapsedTime;
    ref.current.rotation.set(t * 0.4, t * 0.6, 0);
    ref.current.position.y = 0.75 + Math.sin(t * 0.9) * 0.1;
  });
  return (
    <mesh ref={ref} position={[-1.25, 0.75, 0.3]}>
      <icosahedronGeometry args={[0.2, 0]} />
      <meshStandardMaterial color="#cfe8fb" metalness={0.2} roughness={0.05} transparent opacity={0.6} />
    </mesh>
  );
}

export default function RobotScene({ active, still }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 4.6], fov: 40 }}
      dpr={[1, 1.5]}
      frameloop={active && !still ? 'always' : 'demand'}
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
    >
      <Studio />
      <ambientLight intensity={0.35} />
      <pointLight position={[0, -0.4, 1.8]} color="#8fd3ff" intensity={6} distance={5} />
      <directionalLight position={[3, 4, 5]} intensity={1.2} />
      <Robot still={still} />
      <Spheres still={still} />
      <GlassShape still={still} />
    </Canvas>
  );
}
