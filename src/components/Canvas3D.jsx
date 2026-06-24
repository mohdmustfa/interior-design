import React, { Suspense, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, ContactShadows, Center } from '@react-three/drei';
import * as THREE from 'three';

// Chair 3D Model built procedurally using Three.js primitives
function ChairModel({ cushionColor, cushionTexture, frameMaterial }) {
  // Define cushion material parameters based on selection
  const cushionMatProps = cushionTexture === 'leather' 
    ? {
        roughness: 0.35,
        metalness: 0.1,
        clearcoat: 0.2,
        clearcoatRoughness: 0.4,
      }
    : {
        roughness: 0.8,
        metalness: 0.0,
        sheen: 1.0,
        sheenColor: new THREE.Color('#ffffff'),
        sheenRoughness: 0.6,
      };

  // Define frame material parameters based on selection
  let frameColor = '#151515';
  let frameRoughness = 0.5;
  let frameMetalness = 0.1;

  if (frameMaterial === 'wood') {
    frameColor = '#5c4033'; // Rich Walnut
    frameRoughness = 0.8;
    frameMetalness = 0.0;
  } else if (frameMaterial === 'brass') {
    frameColor = '#d4af37'; // Brushed Gold
    frameRoughness = 0.25;
    frameMetalness = 0.9;
  } else if (frameMaterial === 'black') {
    frameColor = '#1a1a1a'; // Matte Black
    frameRoughness = 0.6;
    frameMetalness = 0.2;
  }

  return (
    <group position={[0, -0.4, 0]}>
      {/* 1. Main Seat Cushion */}
      <mesh castShadow receiveShadow position={[0, 0.3, 0]}>
        <boxGeometry args={[2.2, 0.4, 2.0]} />
        <meshStandardMaterial 
          color={cushionColor} 
          {...cushionMatProps}
        />
      </mesh>

      {/* 2. Backrest Cushion */}
      <mesh 
        castShadow 
        receiveShadow 
        position={[0, 1.1, -0.8]} 
        rotation={[0.12, 0, 0]}
      >
        <boxGeometry args={[2.2, 1.3, 0.4]} />
        <meshStandardMaterial 
          color={cushionColor} 
          {...cushionMatProps}
        />
      </mesh>

      {/* 3. Armrests */}
      {/* Left Arm Cushion */}
      <mesh castShadow receiveShadow position={[-1.15, 0.6, 0]}>
        <boxGeometry args={[0.15, 0.7, 1.8]} />
        <meshStandardMaterial 
          color={cushionColor} 
          {...cushionMatProps}
        />
      </mesh>
      {/* Left Armrest Wood/Metal Cap */}
      <mesh castShadow position={[-1.15, 0.98, 0]}>
        <boxGeometry args={[0.18, 0.06, 1.84]} />
        <meshStandardMaterial 
          color={frameColor}
          roughness={frameRoughness}
          metalness={frameMetalness}
        />
      </mesh>

      {/* Right Arm Cushion */}
      <mesh castShadow receiveShadow position={[1.15, 0.6, 0]}>
        <boxGeometry args={[0.15, 0.7, 1.8]} />
        <meshStandardMaterial 
          color={cushionColor} 
          {...cushionMatProps}
        />
      </mesh>
      {/* Right Armrest Wood/Metal Cap */}
      <mesh castShadow position={[1.15, 0.98, 0]}>
        <boxGeometry args={[0.18, 0.06, 1.84]} />
        <meshStandardMaterial 
          color={frameColor}
          roughness={frameRoughness}
          metalness={frameMetalness}
        />
      </mesh>

      {/* 4. Support Frame & Legs */}
      {/* Frame base rails */}
      <mesh castShadow position={[-0.9, 0.05, 0]}>
        <boxGeometry args={[0.1, 0.1, 1.8]} />
        <meshStandardMaterial 
          color={frameColor}
          roughness={frameRoughness}
          metalness={frameMetalness}
        />
      </mesh>
      <mesh castShadow position={[0.9, 0.05, 0]}>
        <boxGeometry args={[0.1, 0.1, 1.8]} />
        <meshStandardMaterial 
          color={frameColor}
          roughness={frameRoughness}
          metalness={frameMetalness}
        />
      </mesh>
      <mesh castShadow position={[0, 0.05, 0]}>
        <boxGeometry args={[1.8, 0.1, 0.1]} />
        <meshStandardMaterial 
          color={frameColor}
          roughness={frameRoughness}
          metalness={frameMetalness}
        />
      </mesh>

      {/* Legs (tilted cylinders) */}
      {/* Front Left */}
      <mesh 
        castShadow 
        position={[-0.95, -0.4, 0.75]} 
        rotation={[0.15, 0, -0.15]}
      >
        <cylinderGeometry args={[0.07, 0.04, 0.9, 16]} />
        <meshStandardMaterial 
          color={frameColor}
          roughness={frameRoughness}
          metalness={frameMetalness}
        />
      </mesh>
      {/* Front Right */}
      <mesh 
        castShadow 
        position={[0.95, -0.4, 0.75]} 
        rotation={[0.15, 0, 0.15]}
      >
        <cylinderGeometry args={[0.07, 0.04, 0.9, 16]} />
        <meshStandardMaterial 
          color={frameColor}
          roughness={frameRoughness}
          metalness={frameMetalness}
        />
      </mesh>
      {/* Back Left */}
      <mesh 
        castShadow 
        position={[-0.95, -0.4, -0.75]} 
        rotation={[-0.15, 0, -0.15]}
      >
        <cylinderGeometry args={[0.07, 0.04, 0.9, 16]} />
        <meshStandardMaterial 
          color={frameColor}
          roughness={frameRoughness}
          metalness={frameMetalness}
        />
      </mesh>
      {/* Back Right */}
      <mesh 
        castShadow 
        position={[0.95, -0.4, -0.75]} 
        rotation={[-0.15, 0, 0.15]}
      >
        <cylinderGeometry args={[0.07, 0.04, 0.9, 16]} />
        <meshStandardMaterial 
          color={frameColor}
          roughness={frameRoughness}
          metalness={frameMetalness}
        />
      </mesh>
    </group>
  );
}

export default function Canvas3D({ cushionColor, cushionTexture, frameMaterial }) {
  return (
    <div className="w-full h-full min-h-[350px] md:min-h-[450px] relative bg-gradient-to-b from-[#111] to-[#0a0a0a] rounded-2xl overflow-hidden border border-gold-400/10 shadow-3d-carbon">
      <Suspense fallback={
        <div className="absolute inset-0 flex items-center justify-center text-gold-400 font-serif">
          <div className="flex flex-col items-center gap-3">
            <div className="w-10 h-10 border-4 border-gold-400 border-t-transparent rounded-full animate-spin"></div>
            <span>Loading 3D Visualizer...</span>
          </div>
        </div>
      }>
        <Canvas 
          shadows 
          camera={{ position: [4, 2.5, 4], fov: 40 }}
          gl={{ antialias: true }}
        >
          {/* Ambient Lighting for base visibility */}
          <ambientLight intensity={0.6} />
          
          {/* Main Key SpotLight for dramatic gold highlights and shadows */}
          <spotLight 
            position={[5, 8, 5]} 
            angle={0.25} 
            penumbra={1} 
            intensity={1.8} 
            castShadow
            shadow-bias={-0.0001}
            shadow-mapSize={[1024, 1024]}
          />

          {/* Secondary Fill Directional Light */}
          <directionalLight 
            position={[-5, 3, -2]} 
            intensity={0.8} 
            color="#ffeec2"
          />

          {/* Rim light from behind */}
          <directionalLight 
            position={[0, 4, -6]} 
            intensity={0.5} 
            color="#ffffff"
          />

          {/* Centered Furniture Group */}
          <Center>
            <ChairModel 
              cushionColor={cushionColor} 
              cushionTexture={cushionTexture} 
              frameMaterial={frameMaterial} 
            />
          </Center>

          {/* Highly optimized soft contact shadows beneath the chair */}
          <ContactShadows 
            position={[0, -0.92, 0]} 
            opacity={0.7} 
            scale={8} 
            blur={2.4} 
            far={2} 
          />

          {/* Camera Interaction Controls */}
          <OrbitControls 
            enablePan={false}
            enableZoom={true}
            minDistance={3}
            maxDistance={8}
            maxPolarAngle={Math.PI / 2 - 0.05} // prevent going underneath ground
            autoRotate={true}
            autoRotateSpeed={0.8}
          />
        </Canvas>
      </Suspense>

      {/* User interaction indicator Overlay */}
      <div className="absolute bottom-4 left-4 glass-panel py-1.5 px-3 rounded-full text-xs text-carbon-300 pointer-events-none flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-gold-400 animate-ping"></span>
        Drag to rotate. Scroll to zoom.
      </div>
    </div>
  );
}
