import { Canvas, useFrame } from "@react-three/fiber";
import { Html, Float, MeshDistortMaterial, Sphere } from "@react-three/drei";
import { useRef, useMemo } from "react";
import * as THREE from "three";
import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaNpm,
} from "react-icons/fa";
import {
  SiJavascript,
  SiTypescript,
  SiExpress,
  SiMongodb,
  SiTailwindcss,
  SiPostman,
  SiVite,
} from "react-icons/si";

const techs = [
  { name: "HTML5", icon: FaHtml5, color: "#f97316" },
  { name: "CSS3", icon: FaCss3Alt, color: "#14b8a6" },
  { name: "JavaScript", icon: SiJavascript, color: "#f97316" },
  { name: "React", icon: FaReact, color: "#14b8a6" },
  { name: "Node.js", icon: FaNodeJs, color: "#f97316" },
  { name: "Express", icon: SiExpress, color: "#14b8a6" },
  { name: "MongoDB", icon: SiMongodb, color: "#f97316" },
  { name: "TypeScript", icon: SiTypescript, color: "#14b8a6" },
  { name: "Tailwind", icon: SiTailwindcss, color: "#f97316" },
  { name: "Git", icon: FaGitAlt, color: "#14b8a6" },
  { name: "GitHub", icon: FaGithub, color: "#f97316" },
  { name: "Postman", icon: SiPostman, color: "#14b8a6" },
  { name: "NPM", icon: FaNpm, color: "#f97316" },
  { name: "Vite", icon: SiVite, color: "#14b8a6" },
];

function GlowingSphere() {
  const meshRef = useRef();

  useFrame((state) => {
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.1;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.15;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
      <Sphere ref={meshRef} args={[1.2, 64, 64]} scale={1}>
        <MeshDistortMaterial
          color="#f97316"
          attach="material"
          distort={0.4}
          speed={2}
          roughness={0.2}
          metalness={0.8}
          emissive="#f97316"
          emissiveIntensity={0.3}
        />
      </Sphere>
    </Float>
  );
}

function TechIconOrbit({ mouse }) {
  const groupRef = useRef();

  const iconPositions = useMemo(() => {
    const arr = [];
    const radius = 2.2;
    const totalIcons = 80;

    for (let i = 0; i < totalIcons; i++) {
      const phi = Math.acos(2 * Math.random() - 1);
      const theta = 2 * Math.PI * Math.random();

      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.cos(phi);
      const z = radius * Math.sin(phi) * Math.sin(theta);

      const techIndex = i % techs.length;

      arr.push({
        position: [x, y, z],
        tech: techs[techIndex],
      });
    }
    return arr;
  }, []);

  useFrame(() => {
    groupRef.current.rotation.y += 0.003;
    groupRef.current.rotation.x = mouse.current.y * 0.2;
    groupRef.current.rotation.z = mouse.current.x * 0.2;
  });

  return (
    <group ref={groupRef}>
      {iconPositions.map((item, i) => {
        const Icon = item.tech.icon;
        return (
          <Html
            key={i}
            position={item.position}
            center
            style={{ pointerEvents: "none" }}
          >
            <div
              style={{ color: item.tech.color }}
              className="opacity-70 hover:opacity-100 transition-opacity"
            >
              <Icon size={14} />
            </div>
          </Html>
        );
      })}
    </group>
  );
}

function ConnectionArcs() {
  const groupRef = useRef();

  const curves = useMemo(() => {
    const radius = 2.2;
    const list = [];

    const randomPoint = () => {
      const phi = Math.acos(2 * Math.random() - 1);
      const theta = 2 * Math.PI * Math.random();
      return new THREE.Vector3(
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.cos(phi),
        radius * Math.sin(phi) * Math.sin(theta)
      );
    };

    for (let i = 0; i < 15; i++) {
      const start = randomPoint();
      const end = randomPoint();
      const mid = start.clone().add(end).multiplyScalar(0.5);
      mid.normalize().multiplyScalar(radius * 1.3);

      list.push({
        curve: new THREE.QuadraticBezierCurve3(start, mid, end),
        color: i % 2 === 0 ? "#f97316" : "#14b8a6",
      });
    }
    return list;
  }, []);

  useFrame(() => {
    groupRef.current.rotation.y += 0.002;
  });

  return (
    <group ref={groupRef}>
      {curves.map((item, i) => {
        const points = item.curve.getPoints(50);
        const geometry = new THREE.BufferGeometry().setFromPoints(points);

        return (
          <line key={i} geometry={geometry}>
            <lineBasicMaterial color={item.color} transparent opacity={0.4} />
          </line>
        );
      })}
    </group>
  );
}

function InnerRing() {
  const ringRef = useRef();

  useFrame((state) => {
    ringRef.current.rotation.z = state.clock.elapsedTime * 0.5;
    ringRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.3;
  });

  return (
    <mesh ref={ringRef}>
      <torusGeometry args={[1.6, 0.02, 16, 100]} />
      <meshStandardMaterial
        color="#14b8a6"
        emissive="#14b8a6"
        emissiveIntensity={0.5}
        metalness={0.9}
        roughness={0.1}
      />
    </mesh>
  );
}

function OuterRing() {
  const ringRef = useRef();

  useFrame((state) => {
    ringRef.current.rotation.z = -state.clock.elapsedTime * 0.3;
    ringRef.current.rotation.y = Math.cos(state.clock.elapsedTime * 0.2) * 0.2;
  });

  return (
    <mesh ref={ringRef} rotation={[Math.PI / 3, 0, 0]}>
      <torusGeometry args={[1.9, 0.015, 16, 100]} />
      <meshStandardMaterial
        color="#f97316"
        emissive="#f97316"
        emissiveIntensity={0.5}
        metalness={0.9}
        roughness={0.1}
      />
    </mesh>
  );
}

function FloatingParticles() {
  const particlesRef = useRef();

  const particles = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 100; i++) {
      arr.push({
        position: [
          (Math.random() - 0.5) * 8,
          (Math.random() - 0.5) * 8,
          (Math.random() - 0.5) * 8,
        ],
        scale: Math.random() * 0.03 + 0.01,
        color: i % 2 === 0 ? "#f97316" : "#14b8a6",
      });
    }
    return arr;
  }, []);

  useFrame((state) => {
    particlesRef.current.rotation.y = state.clock.elapsedTime * 0.05;
  });

  return (
    <group ref={particlesRef}>
      {particles.map((particle, i) => (
        <mesh key={i} position={particle.position}>
          <sphereGeometry args={[particle.scale, 8, 8]} />
          <meshBasicMaterial color={particle.color} transparent opacity={0.6} />
        </mesh>
      ))}
    </group>
  );
}

export default function HeroCanvas({ mouse }) {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={1} color="#f97316" />
      <pointLight position={[-5, -5, 5]} intensity={0.8} color="#14b8a6" />
      <pointLight position={[0, 0, 5]} intensity={0.5} color="#ffffff" />

      <GlowingSphere />
      <InnerRing />
      <OuterRing />
      <TechIconOrbit mouse={mouse} />
      <ConnectionArcs />
      <FloatingParticles />
    </Canvas>
  );
}
