'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import Layout from '@/components/layout/Layout';
import Intro from '@/components/sections/Intro';
import Universe1 from '@/components/sections/Universe1';
import Universe2 from '@/components/sections/Universe2';
import Universe3 from '@/components/sections/Universe3';
import Universe4 from '@/components/sections/Universe4';
import FinalUniverse from '@/components/sections/FinalUniverse';
import MusicPlayer from '@/components/audio/MusicPlayer';
import { useLenis } from '@/hooks/useLenis';

export default function Home() {
  const [showIntro, setShowIntro] = useState(true);
  const [musicStarted, setMusicStarted] = useState(false);

  useLenis();

  const handleEnter = () => {
    setShowIntro(false);
    setMusicStarted(true);
  };

  const toggleMusic = () => {
    setMusicStarted(!musicStarted);
  };

  const handleRestart = () => {
    setShowIntro(true);
    setMusicStarted(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    if (musicStarted) {
      // Audio will be implemented later
      console.log('Music would start here: Lalu Biru by Eleanor Whisper');
    }
  }, [musicStarted]);

  return (
    <Layout>
      <AnimatePresence mode="wait">
        {showIntro ? (
          <Intro key="intro" onEnter={handleEnter} />
        ) : (
          <div key="universes" className="relative">
            <Universe1 />
            <Universe2 />
            <Universe3 />
            <Universe4 />
            <FinalUniverse onRestart={handleRestart} />
            <MusicPlayer isPlaying={musicStarted} onToggle={toggleMusic} />
          </div>
        )}
      </AnimatePresence>
    </Layout>
  );
}
