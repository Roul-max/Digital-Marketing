'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, Float } from '@react-three/drei';
import { motion, AnimatePresence } from 'motion/react';
import * as THREE from 'three';

function AnimatedSpheres() {
  const groupRef = useRef<THREE.Group>(null);
  const spheres = useMemo(
    () =>
      [...Array(30)].map((_, i) => ({
        id: i,
        position: [
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 20
        ] as [number, number, number],
        size: Math.random() * 0.5 + 0.1,
      })),
    []
  );

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.1;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      {spheres.map((sphere, i) => (
        <Float key={sphere.id} speed={2} rotationIntensity={2} floatIntensity={2}>
          <mesh
            position={sphere.position}
          >
            <sphereGeometry args={[sphere.size, 32, 32]} />
            <meshStandardMaterial 
              color={i % 3 === 0 ? '#ff0000' : i % 3 === 1 ? '#0047ff' : '#00c853'} 
              emissive={i % 3 === 0 ? '#ff0000' : i % 3 === 1 ? '#0047ff' : '#00c853'}
              emissiveIntensity={0.5}
              roughness={0.2}
              metalness={0.8}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

function Mascot() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.position.y = Math.sin(t * 0.8) * 0.2;
    groupRef.current.rotation.y = Math.sin(t * 0.4) * 0.2;
    groupRef.current.rotation.x = Math.sin(t * 0.5) * 0.05;
  });

  return (
    <group ref={groupRef} position={[0, -1, 2]}>
      {/* Head */}
      <mesh position={[0, 1.8, 0]}>
        <sphereGeometry args={[0.7, 32, 32]} />
        <meshStandardMaterial color="#ffffff" roughness={0.3} metalness={0.2} />
      </mesh>
      {/* Eyes */}
      <mesh position={[-0.2, 1.9, 0.6]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color="#0047ff" emissive="#0047ff" emissiveIntensity={0.7} />
      </mesh>
      <mesh position={[0.2, 1.9, 0.6]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color="#00c853" emissive="#00c853" emissiveIntensity={0.7} />
      </mesh>
      {/* Body */}
      <mesh position={[0, 0.5, 0]}>
        <capsuleGeometry args={[0.55, 1.2, 8, 16]} />
        <meshStandardMaterial color="#0b0b0b" roughness={0.4} metalness={0.6} />
      </mesh>
      {/* Arms */}
      <mesh position={[-0.9, 0.7, 0]} rotation={[0, 0, Math.PI / 6]}>
        <cylinderGeometry args={[0.12, 0.12, 1.1, 16]} />
        <meshStandardMaterial color="#ff0000" roughness={0.3} metalness={0.5} />
      </mesh>
      <mesh position={[0.9, 0.9, 0]} rotation={[0, 0, -Math.PI / 3]}>
        <cylinderGeometry args={[0.12, 0.12, 1.1, 16]} />
        <meshStandardMaterial color="#0047ff" roughness={0.3} metalness={0.5} />
      </mesh>
      {/* Legs */}
      <mesh position={[-0.3, -0.8, 0]}>
        <cylinderGeometry args={[0.15, 0.15, 1.1, 16]} />
        <meshStandardMaterial color="#00c853" roughness={0.3} metalness={0.5} />
      </mesh>
      <mesh position={[0.3, -0.8, 0]}>
        <cylinderGeometry args={[0.15, 0.15, 1.1, 16]} />
        <meshStandardMaterial color="#00c853" roughness={0.3} metalness={0.5} />
      </mesh>
    </group>
  );
}

const introScript = [
    { text: "Welcome to US Digital Marketing Services.", duration: 6000 },
    { text: "We engineer growth using data-led digital advertising.", duration: 6500 },
    { text: "From discovery to conversion, every touchpoint is optimized.", duration: 6500 },
    { text: "We build funnels that turn clicks into loyal customers.", duration: 6500 },
    { text: "Your brand earns trust, visibility, and compounding ROI.", duration: 6500 },
    { text: "Lead generation, retargeting, and scaling - done precisely.", duration: 6500 },
    { text: "If you want predictable growth, you are in the right place.", duration: 6500 },
    { text: "Let's grow your business - starting now.", duration: 6000 }
];

export default function CinematicIntro() {
  const [show, setShow] = useState(true);
  const [textIndex, setTextIndex] = useState(0);
  const [muted, setMuted] = useState(true);

  const totalDuration = introScript.reduce((acc, item) => acc + item.duration, 0);

  useEffect(() => {
    // Prevent scrolling while intro is active
    if (show) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }

    let elapsed = 0;
    const timeouts: Array<ReturnType<typeof setTimeout>> = [];
    introScript.forEach((item, idx) => {
      const id = setTimeout(() => {
        setTextIndex(idx);
      }, elapsed);
      timeouts.push(id);
      elapsed += item.duration;
    });

    // Hide after full script or on failsafe 60s
    const hideTimeout = setTimeout(() => {
      setShow(false);
    }, totalDuration + 2000);
    const failsafe = setTimeout(() => {
      setShow(false);
    }, 60000);

    return () => {
      timeouts.forEach((id) => clearTimeout(id));
      clearTimeout(hideTimeout);
      clearTimeout(failsafe);
      document.body.style.overflow = 'auto';
    };
  }, [show, totalDuration]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] bg-brand-black flex flex-col items-center justify-center"
        >
          <div className="absolute inset-0 z-0">
            <Canvas camera={{ position: [0, 0, 15], fov: 60 }}>
              <ambientLight intensity={0.3} />
              <directionalLight position={[10, 10, 10]} intensity={1} />
              <pointLight position={[-10, -10, -10]} intensity={0.5} color="#0047ff" />
              <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
              <AnimatedSpheres />
              <Mascot />
            </Canvas>
          </div>

          <div className="relative z-10 text-center px-4 max-w-4xl">
            <AnimatePresence mode="wait">
              <motion.h1
                key={textIndex}
                initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
                transition={{ duration: 1 }}
                className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-white tracking-tight"
              >
                {introScript[textIndex]?.text}
              </motion.h1>
            </AnimatePresence>

            <div className="mt-6 h-1 w-full bg-white/10 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: totalDuration / 1000, ease: "linear" }}
                className="h-full bg-gradient-to-r from-brand-blue via-brand-green to-brand-red"
              />
            </div>
            <p className="text-white/50 text-sm mt-3 uppercase tracking-widest">
              Cinematic Introduction • 45-60 Seconds
            </p>
            <p className="text-white/40 text-xs mt-2 uppercase tracking-widest">
              Music Placeholder
            </p>
          </div>

          <div className="absolute bottom-10 right-10 z-20 flex items-center gap-3">
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              onClick={() => setMuted((prev) => !prev)}
              className="px-4 py-2 rounded-full glass hover:bg-white/10 transition-colors text-xs tracking-widest uppercase"
            >
              {muted ? "Sound Off" : "Sound On"} (Placeholder)
            </motion.button>
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2 }}
              onClick={() => setShow(false)}
              className="px-6 py-2 rounded-full glass hover:bg-white/10 transition-colors text-sm tracking-widest uppercase"
            >
              Skip Intro
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
