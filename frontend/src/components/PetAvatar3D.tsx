import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, Box, Cylinder } from '@react-three/drei';
import * as THREE from 'three';

interface AvatarProps {
  healthScore: number;
  riskLevel: string;
}

function DogBody({ healthScore, riskLevel }: AvatarProps) {
  const groupRef = useRef<THREE.Group>(null);
  const tailRef = useRef<THREE.Mesh>(null);

  const isHealthy = healthScore >= 70;
  const isConcerned = healthScore < 50;

  // Color based on health
  const bodyColor = useMemo(() => {
    if (isConcerned) return '#b8c8d0';
    if (!isHealthy) return '#d4e8ef';
    return '#4fc3b3';
  }, [isHealthy, isConcerned]);

  const accentColor = useMemo(() => {
    if (isConcerned) return '#8fa8b0';
    if (!isHealthy) return '#a8d4e0';
    return '#2d9b8a';
  }, [isHealthy, isConcerned]);

  // Animation speed based on health
  const animSpeed = isHealthy ? 1.8 : isConcerned ? 0.4 : 0.9;
  const bobAmplitude = isHealthy ? 0.05 : isConcerned ? 0.01 : 0.03;

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(t * animSpeed) * bobAmplitude;
      groupRef.current.rotation.y = Math.sin(t * 0.5) * 0.05;
    }
    if (tailRef.current && isHealthy) {
      tailRef.current.rotation.z = Math.sin(t * 4) * 0.4 + 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Body */}
      <Box args={[1.0, 0.7, 0.6]} position={[0, 0, 0]}>
        <meshStandardMaterial color={bodyColor} roughness={0.6} />
      </Box>

      {/* Head */}
      <Sphere args={[0.38, 16, 16]} position={[0.65, 0.25, 0]}>
        <meshStandardMaterial color={bodyColor} roughness={0.6} />
      </Sphere>

      {/* Snout */}
      <Box args={[0.25, 0.18, 0.22]} position={[0.95, 0.1, 0]}>
        <meshStandardMaterial color={accentColor} roughness={0.7} />
      </Box>

      {/* Nose */}
      <Sphere args={[0.06, 8, 8]} position={[1.1, 0.15, 0]}>
        <meshStandardMaterial color="#2d3436" roughness={0.3} />
      </Sphere>

      {/* Eyes */}
      <Sphere args={[0.07, 8, 8]} position={[0.88, 0.38, 0.18]}>
        <meshStandardMaterial
          color={isConcerned ? '#636e72' : '#2d3436'}
          roughness={0.2}
        />
      </Sphere>
      <Sphere args={[0.07, 8, 8]} position={[0.88, 0.38, -0.18]}>
        <meshStandardMaterial
          color={isConcerned ? '#636e72' : '#2d3436'}
          roughness={0.2}
        />
      </Sphere>

      {/* Ears */}
      <Box args={[0.18, 0.35, 0.12]} position={[0.6, 0.56, 0.28]} rotation={[0, 0, 0.3]}>
        <meshStandardMaterial color={accentColor} roughness={0.7} />
      </Box>
      <Box args={[0.18, 0.35, 0.12]} position={[0.6, 0.56, -0.28]} rotation={[0, 0, 0.3]}>
        <meshStandardMaterial color={accentColor} roughness={0.7} />
      </Box>

      {/* Legs */}
      {[
        [0.28, -0.55, 0.22],
        [0.28, -0.55, -0.22],
        [-0.28, -0.55, 0.22],
        [-0.28, -0.55, -0.22],
      ].map((pos, i) => (
        <Cylinder key={i} args={[0.1, 0.1, 0.45, 8]} position={pos as [number, number, number]}>
          <meshStandardMaterial color={bodyColor} roughness={0.6} />
        </Cylinder>
      ))}

      {/* Tail */}
      <mesh
        ref={tailRef}
        position={[-0.55, 0.15, 0]}
        rotation={[0, 0, isHealthy ? 0.2 : -0.1]}
      >
        <cylinderGeometry args={[0.06, 0.03, 0.5, 8]} />
        <meshStandardMaterial color={accentColor} roughness={0.6} />
      </mesh>

      {/* Status halo for urgent */}
      {riskLevel === 'URGENT' && (
        <mesh position={[0, 0.7, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.65, 0.04, 8, 32]} />
          <meshStandardMaterial color="#E74C3C" emissive="#E74C3C" emissiveIntensity={0.5} />
        </mesh>
      )}
    </group>
  );
}

export default function PetAvatar3D({ healthScore, riskLevel }: AvatarProps) {
  return (
    <div className="w-full h-52 rounded-2xl overflow-hidden bg-pawbg shadow-soft-sm">
      <Canvas camera={{ position: [2.5, 1, 2.5], fov: 45 }}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[3, 4, 3]} intensity={1.2} castShadow />
        <pointLight position={[-2, 2, -2]} intensity={0.4} color="#4fc3b3" />
        <DogBody healthScore={healthScore} riskLevel={riskLevel} />
      </Canvas>
    </div>
  );
}
