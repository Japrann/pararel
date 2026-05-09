'use client';

import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import TextReveal from '../ui/TextReveal';

export default function Universe4() {
  const [raindrops, setRaindrops] = useState<Array<{ id: number; x: number }>>([]);
  const { scrollYProgress } = useScroll();
  const warmGlow = useTransform(scrollYProgress, [0.7, 0.9], [0.4, 0.8]);

  useEffect(() => {
    const drops = [];
    for (let i = 0; i < 50; i++) {
      drops.push({
        id: i,
        x: Math.random() * 100,
      });
    }
    setRaindrops(drops);
  }, []);

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-amber-900/30 via-orange-900/20 to-gray-900 overflow-hidden">
      {/* Warm lamp lighting */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-full bg-gradient-to-b from-yellow-600/20 via-transparent to-transparent"
        style={{ opacity: warmGlow }}
      />

      {/* Rain outside window */}
      <div className="absolute inset-0">
        {raindrops.map((drop) => (
          <motion.div
            key={drop.id}
            className="absolute w-0.5 h-3 bg-blue-300 opacity-20"
            style={{ left: `${drop.x}%` }}
            animate={{
              y: [-100, window.innerHeight + 100],
            }}
            transition={{
              duration: 2,
              delay: Math.random() * 2,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
      </div>

      {/* Scene context */}
        <div className="absolute top-8 left-1/2 transform -translate-x-1/2 text-sm text-gray-500">
          🏠 Rumah Kecil - Malam Hujan
        </div>

      {/* Cozy room scene */}
      <div className="relative z-10 h-screen flex items-center justify-center px-4 md:px-8">
        <div className="relative w-full max-w-3xl md:max-w-4xl">
          {/* Table with coffee mugs */}
          <motion.div
            className="relative mx-auto w-64 md:w-80 h-40 md:h-48 bg-amber-800/30 rounded-lg border border-amber-700/40"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 2 }}
          >
            {/* Coffee mugs */}
            <motion.div
              className="absolute left-12 top-8 w-12 h-10 bg-amber-700/60 rounded-b-lg border border-amber-600/40"
              animate={{ rotate: [-2, 2, -2] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <div className="absolute -right-2 top-1 w-3 h-6 border-2 border-amber-600/40 rounded-r-full" />
            </motion.div>

            <motion.div
              className="absolute right-12 top-8 w-12 h-10 bg-amber-700/60 rounded-b-lg border border-amber-600/40"
              animate={{ rotate: [2, -2, 2] }}
              transition={{ duration: 4, repeat: Infinity, delay: 1 }}
            >
              <div className="absolute -left-2 top-1 w-3 h-6 border-2 border-amber-600/40 rounded-l-full" />
            </motion.div>

            {/* Steam from mugs */}
            <div className="absolute left-14 top-4 w-8 h-12">
              <motion.div
                className="w-full h-full bg-white/10 rounded-full blur-md"
                animate={{ 
                  y: [0, -10, 0],
                  opacity: [0.1, 0.3, 0.1],
                }}
                transition={{ duration: 3, repeat: Infinity }}
              />
            </div>
            <div className="absolute right-14 top-4 w-8 h-12">
              <motion.div
                className="w-full h-full bg-white/10 rounded-full blur-md"
                animate={{ 
                  y: [0, -10, 0],
                  opacity: [0.1, 0.3, 0.1],
                }}
                transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
              />
            </div>
          </motion.div>

          {/* Small radio */}
          <motion.div
            className="absolute -top-8 right-8 w-16 h-10 bg-gray-800/60 rounded border border-gray-700/40"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1.5 }}
          >
            <div className="absolute top-1 left-1 w-2 h-2 bg-red-400 rounded-full animate-pulse" />
            <div className="absolute bottom-1 right-1 w-8 h-1 bg-gray-600/40 rounded-full" />
            {/* Label */}
            <div className="absolute -top-6 right-0 text-xs text-gray-500 whitespace-nowrap">
              📻 Radio tua
            </div>
          </motion.div>

          {/* Window showing rain */}
          <div className="absolute -top-16 left-8 w-24 h-20 bg-gradient-to-b from-blue-900/40 to-blue-800/30 rounded-lg border border-gray-700/30">
            <div className="absolute inset-0 bg-gradient-to-t from-transparent to-blue-300/10" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent" />
          </div>

          {/* Context labels */}
          <div className="absolute bottom-44 left-8 text-xs text-gray-600">
            ☕ Kopi hangat untuk dua jiwa
          </div>
        </div>

        {/* Comforting text */}
        <div className="absolute bottom-32 text-center space-y-4">
          <TextReveal 
            text="di satu universe,"
            delay={2000}
            className="text-xl md:text-2xl text-amber-200/80 font-light"
          />
          <TextReveal 
            text="kita tetap bersama."
            delay={3000}
            className="text-2xl md:text-3xl text-amber-100 font-light"
          />
          <div className="text-xs text-gray-600 mt-4 max-w-md mx-auto">
            Di rumah kecil yang hangat, dengan hujan di luar dan radio lembut, kita menemukan kedamaan yang sejati
          </div>
        </div>
      </div>

      {/* Ambient warmth overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-orange-900/20 via-transparent to-transparent pointer-events-none" />
    </div>
  );
}
