import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useRef } from "react";
import { FaAws, FaDocker, FaGitAlt } from "react-icons/fa";
import { SiKubernetes, SiTerraform, SiPrometheus } from "react-icons/si";

function DevOpsIcon({ type }) {
  const ref = useRef();

  useFrame((state, delta) => {
    ref.current.rotation.y += delta * 0.5;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
  });

  const getColor = () => {
    switch (type) {
      case "aws":
        return "#3b82f6";
      case "docker":
        return "#22d3ee";
      case "kubernetes":
        return "#8b5cf6";
      case "terraform":
        return "#3b82f6";
      case "prometheus":
        return "#22d3ee";
      default:
        return "#3b82f6";
    }
  };

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={ref} scale={1.8}>
        {type === "aws" && <FaAws />}
        {type === "docker" && <FaDocker />}
        {type === "kubernetes" && <SiKubernetes />}
        {type === "terraform" && <SiTerraform />}
        {type === "prometheus" && <SiPrometheus />}
        {type === "git" && <FaGitAlt />}

        <meshStandardMaterial
          color={getColor()}
          metalness={0.8}
          roughness={0.2}
          emissive={getColor()}
          emissiveIntensity={0.3}
        />
      </mesh>
    </Float>
  );
}

export default function ServiceIcon3D({ type = "aws" }) {
  return (
    <div className="w-14 h-14">
      <Canvas
        camera={{ position: [0, 0, 3] }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        frameloop="always"
      >
        <ambientLight intensity={0.8} />
        <directionalLight position={[3, 3, 3]} intensity={1} />
        <pointLight position={[-3, -3, 3]} intensity={0.5} color="#8b5cf6" />
        <DevOpsIcon type={type} />
      </Canvas>
    </div>
  );
}
