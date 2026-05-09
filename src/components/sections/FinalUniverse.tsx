'use client';

import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import TextReveal from '../ui/TextReveal';

interface FinalUniverseProps {
  onRestart: () => void;
}

export default function FinalUniverse({ onRestart }: FinalUniverseProps) {
  const [showRestart, setShowRestart] = useState(false);
  const [disappearingElements, setDisappearingElements] = useState([
    { id: 1, name: 'train', opacity: 1 },
    { id: 2, name: 'classroom', opacity: 1 },
    { id: 3, name: 'city', opacity: 1 },
    { id: 4, name: 'house', opacity: 1 },
  ]);
  
  const { scrollYProgress } = useScroll();
  const emptiness = useTransform(scrollYProgress, [0.9, 1], [0, 1] as const);
  const particleOpacity = useTransform(scrollYProgress, [0.9, 1], [1, 0] as const);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDisappearingElements(prev => 
        prev.map((element, index) => ({
          ...element,
          opacity: 0,
        }))
      );
    }, 2000);

    const restartTimer = setTimeout(() => {
      setShowRestart(true);
    }, 4000);

    return () => {
      clearTimeout(timer);
      clearTimeout(restartTimer);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-gray-900 via-black to-black overflow-hidden">
      {/* Fading universe elements */}
      <div className="absolute inset-0">
        {disappearingElements.map((element) => (
          <motion.div
            key={element.id}
            className="absolute inset-0"
            animate={{ opacity: element.opacity }}
            transition={{ duration: 3, delay: element.id * 0.5 }}
          >
            {element.id === 1 && (
              <div className="w-full h-full bg-gradient-to-r from-blue-900/20 to-transparent" />
            )}
            {element.id === 2 && (
              <div className="w-full h-full bg-gradient-to-b from-orange-900/20 to-transparent" />
            )}
            {element.id === 3 && (
              <div className="w-full h-full bg-gradient-to-t from-gray-800/20 to-transparent" />
            )}
            {element.id === 4 && (
              <div className="w-full h-full bg-gradient-to-r from-amber-900/20 to-transparent" />
            )}
          </motion.div>
        ))}
      </div>

      {/* Minimal particles */}
      <motion.div 
        className="absolute inset-0"
        style={{ opacity: particleOpacity }}
      >
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.1, 0.3, 0.1],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        ))}
      </motion.div>

      {/* Scene context */}
        <div className="absolute top-8 left-1/2 transform -translate-x-1/2 text-sm text-gray-500">
          🌌 Ruang Kosong - Kenangan yang Memudar
        </div>

      {/* Final text */}
      <div className="relative z-10 h-screen flex flex-col items-center justify-center px-8">
        <div className="text-center space-y-8">
          <TextReveal 
            text="mungkin ini yang paling menyakitkan."
            delay={3000}
            className="text-2xl md:text-3xl text-gray-400 font-light"
          />
          
          <div className="text-xs text-gray-600 mt-4 max-w-md mx-auto">
            Di alam semesta, kita tidak pernah bertemu. Semua kenangan dari universe lain perlahan menghilang, menyisakan kehampaan abadi
          </div>
          
          {showRestart && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 2 }}
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onRestart}
                className="px-8 py-3 border border-gray-700 text-gray-500 hover:text-white hover:border-gray-500 transition-all duration-700 tracking-widest text-sm uppercase"
              >
                mulai ulang universe?
              </motion.button>
            </motion.div>
          )}
        </div>
      </div>

      {/* Emptiness overlay */}
      <motion.div
        className="absolute inset-0 bg-black"
        style={{ opacity: emptiness }}
      />
    </div>
  );
}
