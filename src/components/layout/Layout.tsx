'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import GrainOverlay from '../effects/GrainOverlay';
import FloatingParticles from '../effects/FloatingParticles';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="relative min-h-screen bg-black text-white overflow-x-hidden">
      {/* Custom glowing cursor */}
      <motion.div
        className="fixed w-6 h-6 pointer-events-none z-50 mix-blend-screen"
        animate={{
          x: cursorPosition.x - 12,
          y: cursorPosition.y - 12,
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 28,
        }}
      >
        <div className="w-full h-full rounded-full bg-blue-400 opacity-20 blur-xl" />
        <div className="absolute inset-0 rounded-full bg-blue-300 opacity-40 blur-md" />
        <div className="absolute inset-2 rounded-full bg-white opacity-60" />
      </motion.div>

      {/* Visual effects overlays */}
      <GrainOverlay />
      <FloatingParticles />
      
      {/* Main content */}
      <main className="relative z-10">
        {children}
      </main>
    </div>
  );
}
