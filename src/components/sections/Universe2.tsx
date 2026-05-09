'use client';

import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import TextReveal from '../ui/TextReveal';

export default function Universe2() {
  const [dustParticles, setDustParticles] = useState<Array<{ id: number; x: number; y: number; size: number }>>([]);
  const { scrollYProgress } = useScroll();
  const sunsetGlow = useTransform(scrollYProgress, [0.3, 0.5], [0.3, 0.8]);

  useEffect(() => {
    const particles = [];
    for (let i = 0; i < 30; i++) {
      particles.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 3 + 1,
      });
    }
    setDustParticles(particles);
  }, []);

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-orange-900/20 via-amber-800/30 to-gray-900 overflow-hidden">
      {/* Sunset glow */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-orange-600/30 via-transparent to-transparent"
        style={{ opacity: sunsetGlow }}
      />

      {/* Dust particles */}
      <div className="absolute inset-0">
        {dustParticles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute rounded-full bg-amber-200/30"
            style={{
              width: particle.size,
              height: particle.size,
              left: `${particle.x}%`,
              top: `${particle.y}%`,
            }}
            animate={{
              y: [-20, 20],
              x: [-10, 10],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 8 + Math.random() * 4,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Classroom scene */}
      <div className="relative z-10 h-screen flex items-center justify-center px-4 md:px-8">
        <div className="relative w-full max-w-4xl md:max-w-6xl">
          {/* Desk with doodles */}
          <motion.div
            className="relative mx-auto w-48 md:w-64 h-32 md:h-40 bg-amber-900/40 rounded-lg border border-amber-800/30"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5 }}
          >
            {/* Doodles on desk */}
            <div className="absolute inset-2 opacity-30">
              <div className="w-full h-full border border-gray-600/30 rounded">
                <div className="p-2 text-gray-500 text-xs">
                  <div className="mb-1">...</div>
                  <div className="mb-1">♡ ♡ ♡</div>
                  <div>???</div>
                </div>
              </div>
            </div>
            
            {/* Pen */}
            <motion.div
              className="absolute -right-8 top-1/2 w-16 h-1 bg-blue-900 rounded-full"
              animate={{ rotate: [-5, 5, -5] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
          </motion.div>

          {/* Context labels */}
          <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-sm text-gray-500">
            🏫 Kelas yang Sama - Senja
          </div>

          {/* Memory cards */}
          <motion.div
            className="absolute -left-16 md:-left-24 top-0 bg-black/30 p-2 rounded text-xs md:text-xs text-gray-400 max-w-24 md:max-w-32"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 1, duration: 1 }}
          >
            <div className="mb-1">💭</div>
            <TextReveal text="kamu pinjamkan pulpen." delay={0} className="italic text-xs md:text-sm" />
          </motion.div>

          <motion.div
            className="absolute -right-16 md:-right-24 bottom-0 bg-black/30 p-2 rounded text-xs md:text-xs text-gray-400 max-w-24 md:max-w-32"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 2, duration: 1 }}
          >
            <div className="mb-1">💭</div>
            <TextReveal text="aku simpan sampai sekarang." delay={0} className="italic text-xs md:text-sm" />
          </motion.div>

          {/* Window with sunset */}
          <div className="absolute -top-16 md:-top-20 right-0 w-24 h-20 md:h-24 bg-gradient-to-b from-orange-400/40 to-orange-600/20 rounded-lg border border-amber-700/30">
            <div className="absolute inset-0 bg-gradient-to-t from-transparent to-orange-300/20" />
          </div>
        </div>

        {/* Narrative text */}
        <div className="absolute bottom-32 text-center space-y-4 max-w-md mx-auto">
          <TextReveal 
            text="di kelas yang sama,"
            delay={2500}
            className="text-lg md:text-xl text-orange-200/80 font-light"
          />
          <TextReveal 
            text="kita punya kenangan kecil."
            delay={3000}
            className="text-lg md:text-xl text-orange-100/80 font-light"
          />
          <div className="text-xs text-gray-600 mt-4">
            Senja di kelas, debu berterbangan, dan pulpen yang menjadi saksi bisu pertemuan singkat kita
          </div>
        </div>
      </div>

      {/* Ambient light rays */}
      <motion.div
        className="absolute inset-0 opacity-20"
        animate={{ opacity: [0.1, 0.3, 0.1] }}
        transition={{ duration: 6, repeat: Infinity }}
      >
        <div className="h-full w-full bg-gradient-to-r from-transparent via-orange-400/30 to-transparent" />
      </motion.div>
    </div>
  );
}
