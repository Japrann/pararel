'use client';

import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import TextReveal from '../ui/TextReveal';

export default function Universe3() {
  const [trafficLights, setTrafficLights] = useState<Array<{ id: number; x: number; y: number; color: string }>>([]);
  const { scrollYProgress } = useScroll();
  const characterDistance = useTransform(scrollYProgress, [0.5, 0.7], [200, 20]);
  const rainIntensity = useTransform(scrollYProgress, [0.5, 0.7], [0.3, 0.8]);

  useEffect(() => {
    const lights = [];
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#f0932b'];
    for (let i = 0; i < 50; i++) {
      lights.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }
    setTrafficLights(lights);
  }, []);

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-gray-900 via-blue-900 to-black overflow-hidden">
      {/* Rain effect */}
      <motion.div
        className="absolute inset-0"
        style={{ opacity: rainIntensity }}
      >
        {Array.from({ length: 150 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-0.5 h-6 bg-blue-200 opacity-40"
            style={{ 
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
            }}
            animate={{
              y: [-100, window.innerHeight + 100],
            }}
            transition={{
              duration: 1 + Math.random() * 0.5,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
      </motion.div>

      {/* Traffic bokeh */}
      <div className="absolute inset-0">
        {trafficLights.map((light) => (
          <motion.div
            key={light.id}
            className="absolute rounded-full blur-xl"
            style={{
              width: 20 + Math.random() * 30,
              height: 20 + Math.random() * 30,
              left: `${light.x}%`,
              top: `${light.y}%`,
              backgroundColor: light.color,
              opacity: 0.3 + Math.random() * 0.4,
            }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        ))}
      </div>

      {/* Wet street reflection */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-blue-400/20 to-transparent" />

      {/* Scene context */}
        <div className="absolute top-8 left-1/2 transform -translate-x-1/2 text-sm text-gray-500">
          🌃 Kota Malam - Hujan & Kesempatan yang Hilang
        </div>

      {/* Characters scene */}
      <div className="relative z-10 h-screen flex items-center justify-center px-4 md:px-8">
        <div className="relative w-full max-w-3xl md:max-w-4xl h-48 md:h-64">
          {/* Person 1 - walking right */}
          <motion.div
            className="absolute bottom-0"
            style={{ x: characterDistance }}
            animate={{
              y: [0, -5, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className="w-10 md:w-12 h-24 md:h-32 bg-black/90 rounded-t-full relative">
              {/* Head */}
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-6 md:w-8 h-5 md:h-8 bg-black/95 rounded-full" />
              {/* Shoulders */}
              <div className="absolute top-4 md:top-6 left-1/2 transform -translate-x-1/2 w-8 md:w-14 h-3 md:h-4 bg-black/80 rounded-full" />
            </div>
            {/* Mobile label */}
            <div className="absolute -top-6 md:-top-8 left-1/2 transform -translate-x-1/2 text-xs md:text-xs text-gray-500 whitespace-nowrap">
              🚶
            </div>
          </motion.div>

          {/* Person 2 - walking left */}
          <motion.div
            className="absolute bottom-0 right-0"
            style={{ x: -characterDistance }}
            animate={{
              y: [0, -5, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5,
            }}
          >
            <div className="w-10 md:w-12 h-24 md:h-32 bg-black/90 rounded-t-full relative">
              {/* Head */}
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-6 md:w-8 h-5 md:h-8 bg-black/95 rounded-full" />
              {/* Shoulders */}
              <div className="absolute top-4 md:top-6 left-1/2 transform -translate-x-1/2 w-8 md:w-14 h-3 md:h-4 bg-black/80 rounded-full" />
            </div>
            {/* Mobile label */}
            <div className="absolute -top-6 md:-top-8 right-0 text-xs md:text-xs text-gray-500 whitespace-nowrap">
              🚶
            </div>
          </motion.div>

          {/* Almost meeting point */}
          <motion.div
            className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2"
            animate={{ opacity: [0, 0.5, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <div className="w-2 h-2 bg-white rounded-full blur-md" />
          </motion.div>

          {/* Distance indicator */}
          <div className="absolute bottom-44 left-1/2 transform -translate-x-1/2 text-xs text-gray-600">
            ... hampir bertemu, tapi lewat ...
          </div>
        </div>

        {/* Emotional text */}
        <div className="absolute bottom-32 text-center space-y-6">
          <TextReveal 
            text="kita hampir terjadi."
            delay={1500}
            className="text-2xl md:text-3xl text-gray-300 font-light"
          />
          <TextReveal 
            text="hampir."
            delay={2500}
            className="text-3xl md:text-4xl text-gray-200 font-light italic"
          />
          <div className="text-xs text-gray-600 mt-4 max-w-md mx-auto">
            Di tengah kota yang hujan, dua jiwa yang seharusnya bertemu hanya berpapasan dalam sekejap mata
          </div>
        </div>
      </div>

      {/* Cinematic overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/30" />
    </div>
  );
}
