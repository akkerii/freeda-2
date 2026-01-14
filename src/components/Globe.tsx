"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sphere } from "@react-three/drei";
import * as THREE from "three";

interface GlobeProps {
  locations: Array<{
    name: string;
    lat: number;
    lng: number;
  }>;
  activeIndex: number;
  onLocationClick: (index: number) => void;
}

// Convert lat/lng to 3D position on sphere
function latLngToVector3(lat: number, lng: number, radius: number) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);

  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);

  return new THREE.Vector3(x, y, z);
}

// Globe mesh with grid lines
function GlobeMesh() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.001;
    }
  });

  return (
    <group ref={meshRef}>
      {/* Main globe sphere */}
      <Sphere args={[2, 64, 64]}>
        <meshStandardMaterial
          color="#111111"
          transparent
          opacity={0.95}
          roughness={0.8}
          metalness={0.1}
        />
      </Sphere>

      {/* Grid lines - latitude */}
      {[-60, -30, 0, 30, 60].map((lat, i) => {
        const phi = (90 - lat) * (Math.PI / 180);
        const radius = 2 * Math.sin(phi);
        const y = 2 * Math.cos(phi);
        return (
          <mesh key={`lat-${i}`} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[radius - 0.002, radius + 0.002, 64]} />
            <meshBasicMaterial color="#F02C2C" transparent opacity={0.15} />
          </mesh>
        );
      })}

      {/* Grid lines - longitude */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 30 * Math.PI) / 180;
        return (
          <mesh key={`lng-${i}`} rotation={[0, angle, 0]}>
            <torusGeometry args={[2, 0.003, 16, 100]} />
            <meshBasicMaterial color="#F02C2C" transparent opacity={0.1} />
          </mesh>
        );
      })}
    </group>
  );
}

// Location markers
function LocationMarkers({
  locations,
  activeIndex,
  onLocationClick,
}: {
  locations: GlobeProps["locations"];
  activeIndex: number;
  onLocationClick: (index: number) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.001;
    }
  });

  return (
    <group ref={groupRef}>
      {locations.map((loc, i) => {
        const position = latLngToVector3(loc.lat, loc.lng, 2.05);
        const isActive = i === activeIndex;

        return (
          <group key={i} position={position}>
            {/* Marker dot */}
            <mesh onClick={() => onLocationClick(i)}>
              <sphereGeometry args={[isActive ? 0.06 : 0.04, 16, 16]} />
              <meshBasicMaterial color={isActive ? "#F02C2C" : "#ffffff"} />
            </mesh>

            {/* Active ring */}
            {isActive && (
              <mesh rotation={[0, 0, 0]}>
                <ringGeometry args={[0.08, 0.12, 32]} />
                <meshBasicMaterial color="#F02C2C" transparent opacity={0.5} side={THREE.DoubleSide} />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
}

export default function Globe({ locations, activeIndex, onLocationClick }: GlobeProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      style={{ background: 'transparent' }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <directionalLight position={[-10, -10, -5]} intensity={0.3} />

      <GlobeMesh />
      <LocationMarkers
        locations={locations}
        activeIndex={activeIndex}
        onLocationClick={onLocationClick}
      />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 1.5}
        rotateSpeed={0.5}
      />
    </Canvas>
  );
}
