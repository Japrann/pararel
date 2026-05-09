'use client';

import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import TextReveal from '../ui/TextReveal';

export default function Universe1() {
  const [raindrops, setRaindrops] = useState<Array<{ id: number; x: number; delay: number; duration: number }>>([]);
  const { scrollYProgress } = useScroll();
  const trainMove = useTransform(scrollYProgress, [0, 0.3], [0, 100]);

  useEffect(() => {
    const drops = [];
    for (let i = 0; i < 100; i++) {
      drops.push({
        id: i,
        x: Math.random() * 100,
        delay: Math.random() * 2,
        duration: Math.random() * 1 + 0.5,
      });
    }
    setRaindrops(drops);
  }, []);

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-slate-900 via-blue-900 to-black overflow-hidden">
      {/* Rain effect */}
      <div className="absolute inset-0">
        {raindrops.map((drop) => (
          <motion.div
            key={drop.id}
            className="absolute w-0.5 h-4 bg-blue-200 opacity-30"
            style={{ left: `${drop.x}%` }}
            animate={{
              y: [-100, window.innerHeight + 100],
            }}
            transition={{
              duration: drop.duration,
              delay: drop.delay,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
      </div>

      {/* Train window reflection */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-800/20 to-transparent"
        style={{ x: trainMove }}
      />

      {/* Train interior */}
      <div className="relative z-10 h-screen flex flex-col items-center justify-center px-8">
        {/* Flickering train lights */}
        <motion.div
          className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-yellow-900/20 to-transparent"
          animate={{ opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 3, repeat: Infinity }}
        />

        {/* Silhouettes with more detail */}
        <div className="relative w-full max-w-4xl md:h-96 h-80">
          {/* Train car interior */}
          <div className="absolute bottom-0 left-0 right-0 h-32 md:h-40 bg-gray-900/30 border-t border-gray-700/50" />
          
          {/* Person 1 - left side with more detail */}
          <motion.div
            className="absolute left-4 md:left-8 bottom-0"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 2 }}
          >
            <div className="w-12 md:w-16 h-24 md:h-32 bg-black/80 rounded-t-full relative">
              {/* Head */}
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-6 md:w-8 h-6 md:h-8 bg-black/90 rounded-full" />
              {/* Shoulders */}
              <div className="absolute top-4 md:top-6 left-1/2 transform -translate-x-1/2 w-10 md:w-14 h-3 md:h-4 bg-black/80 rounded-full" />
            </div>
            {/* Mobile label */}
            <div className="absolute -top-6 md:-top-8 left-1/2 transform -translate-x-1/2 text-xs md:text-xs text-gray-500 whitespace-nowrap">
              🚂 P1
            </div>
          </motion.div>
          
          {/* Person 2 - right side with more detail */}
          <motion.div
            className="absolute right-4 md:right-8 bottom-0"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 2, delay: 0.5 }}
          >
            <div className="w-12 md:w-16 h-24 md:h-32 bg-black/80 rounded-t-full relative">
              {/* Head */}
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-6 md:w-8 h-6 md:h-8 bg-black/90 rounded-full" />
              {/* Shoulders */}
              <div className="absolute top-4 md:top-6 left-1/2 transform -translate-x-1/2 w-10 md:w-14 h-3 md:h-4 bg-black/80 rounded-full" />
            </div>
            {/* Mobile label */}
            <div className="absolute -top-6 md:-top-8 right-0 text-xs md:text-xs text-gray-500 whitespace-nowrap">
              🚂 P2
            </div>
          </motion.div>

          {/* Window reflections on silhouettes */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent" />
          
          {/* Distance indicator */}
          <div className="absolute bottom-36 md:bottom-44 left-1/2 transform -translate-x-1/2 text-xs md:text-xs text-gray-600">
            ... jauh terpisah di kereta ...
          </div>
        </div>

        {/* Text with context */}
        <div className="mt-16 text-center space-y-8">
          <div className="text-sm text-gray-500 mb-4">🚂 Kereta Malam - Hujan</div>
          <TextReveal 
            text="kami saling melihat."
            delay={1000}
            className="text-xl md:text-2xl text-gray-300 font-light"
          />
          <TextReveal 
            text="hanya itu saja."
            delay={2000}
            className="text-xl md:text-2xl text-gray-400 font-light"
          />
          <div className="text-xs text-gray-600 mt-4 max-w-md mx-auto">
            Di antara hujan dan lampu kereta yang redup, dua orang asing bertatapan sejenak sebelum perjalanan masing-masing berlanjut
          </div>
        </div>
      </div>

      {/* Moving background */}
      <motion.div
        className="absolute inset-0 opacity-20"
        style={{ x: trainMove }}
      >
        <div className="h-full w-[200%] bg-gradient-to-r from-transparent via-gray-800 to-transparent" />
      </motion.div>
    </div>
  );
}
