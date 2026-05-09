'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

interface MusicPlayerProps {
  isPlaying: boolean;
  onToggle: () => void;
}

export default function MusicPlayer({ isPlaying, onToggle }: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [audioError, setAudioError] = useState(false);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(error => {
          console.log('Audio play failed:', error);
          setAudioError(true);
        });
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying]);

  return (
    <>
      <audio
        ref={audioRef}
        loop
        src="/music/lalu-biru.mp3"
        preload="auto"
        onError={() => setAudioError(true)}
      />
      
      <motion.div
        className="fixed bottom-8 right-8 z-40"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1 }}
      >
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={onToggle}
          className="w-12 h-12 rounded-full bg-black/50 backdrop-blur-md border border-gray-700/50 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
        >
          {isPlaying ? (
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          ) : (
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
            </svg>
          )}
        </motion.button>
        
        <div className="absolute -top-8 right-0 text-xs text-gray-500 whitespace-nowrap max-w-32 text-center">
          {audioError ? '🎵 Musik tidak ditemukan' : 'Lalu Biru - Eleanor Whisper'}
        </div>
        
        {audioError && (
          <div className="absolute bottom-16 right-0 text-xs text-gray-400 max-w-40 text-center bg-black/50 p-2 rounded">
            Tambahkan file lagu "lalu-biru.mp3" di folder public/music/
          </div>
        )}
      </motion.div>
    </>
  );
}
