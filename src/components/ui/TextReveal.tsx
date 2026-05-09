'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface TextRevealProps {
  text: string;
  delay?: number;
  className?: string;
}

export default function TextReveal({ text, delay = 0, className = "" }: TextRevealProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [delay]);

  const words = text.split(' ');

  return (
    <div className={`text-center ${className}`}>
      {words.map((word, wordIndex) => (
        <span key={wordIndex} className="inline-block mr-2">
          {word.split('').map((char, charIndex) => (
            <motion.span
              key={`${wordIndex}-${charIndex}`}
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.8,
                delay: delay + (wordIndex * 0.3) + (charIndex * 0.05),
                ease: [0.25, 0.1, 0.25, 1],
              }}
              className="inline-block"
              style={{
                fontFamily: "'Georgia', serif",
                letterSpacing: '0.05em',
              }}
            >
              {char}
            </motion.span>
          ))}
          {' '}
        </span>
      ))}
    </div>
  );
}
