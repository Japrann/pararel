'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TextReveal from '../ui/TextReveal';

interface IntroProps {
  onEnter: () => void;
}

export default function Intro({ onEnter }: IntroProps) {
  const [showContent, setShowContent] = useState(false);

  useState(() => {
    setTimeout(() => setShowContent(true), 500);
  });

  return (
    <div className="fixed inset-0 bg-black z-50 flex items-center justify-center">
      <AnimatePresence>
        {showContent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2 }}
            className="text-center"
          >
            <TextReveal 
              text="somewhere, in another universe…" 
              delay={0}
              className="text-2xl md:text-3xl font-light tracking-widest text-gray-300 mb-12"
            />
            
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 3, duration: 1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onEnter}
              className="px-8 py-3 border border-gray-600 text-gray-400 hover:text-white hover:border-gray-400 transition-all duration-500 tracking-widest text-sm uppercase"
            >
              enter
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
