import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Music, Volume2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TRACKS } from '../constants';
import { Track } from '../types';

const MusicPlayer: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  const currentTrack = TRACKS[currentIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.log('Playback blocked', e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentIndex((prev) => (prev + 1) % TRACKS.length);
  };

  const prevTrack = () => {
    setCurrentIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p);
    }
  };

  return (
    <div className="flex flex-col gap-6 p-6 bg-cyber-gray/40 backdrop-blur-xl rounded-3xl border border-white/5 neon-shadow-pink relative overflow-hidden group">
      {/* Background Glow */}
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-neon-pink/10 blur-[60px] rounded-full group-hover:bg-neon-pink/20 transition-all duration-500" />
      
      <div className="flex flex-col md:flex-row gap-6 items-center">
        {/* Album Art */}
        <div className="relative w-48 h-48 flex-shrink-0">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentTrack.id}
              initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 1.1, rotate: 5 }}
              src={currentTrack.coverUrl}
              alt={currentTrack.title}
              className="w-full h-full object-cover rounded-2xl border border-white/10 shadow-2xl relative z-10"
              referrerPolicy="no-referrer"
            />
          </AnimatePresence>
          <div className={`absolute inset-0 bg-neon-pink/30 blur-2xl rounded-2xl transition-opacity duration-500 ${isPlaying ? 'opacity-50' : 'opacity-0'}`} />
        </div>

        {/* Info & Controls */}
        <div className="flex-grow flex flex-col justify-center text-center md:text-left">
          <div className="mb-4">
            <span className="text-[10px] text-neon-pink tracking-[0.3em] font-mono uppercase font-bold mb-1 block opacity-80">Now Processing</span>
            <h3 className="text-2xl font-display font-bold text-white tracking-tight">{currentTrack.title}</h3>
            <p className="text-neon-pink font-mono text-sm opacity-70 tracking-wider">BY: {currentTrack.artist}</p>
          </div>

          <div className="flex items-center justify-center md:justify-start gap-6 mb-4">
            <button
              onClick={prevTrack}
              className="p-2 text-white/50 hover:text-neon-pink transition-colors"
            >
              <SkipBack size={24} />
            </button>
            
            <button
              onClick={togglePlay}
              className="w-14 h-14 rounded-full bg-neon-pink flex items-center justify-center text-cyber-black hover:scale-105 active:scale-95 transition-all shadow-lg shadow-neon-pink/20"
            >
              {isPlaying ? <Pause size={28} fill="currentColor" /> : <Play size={28} className="translate-x-0.5" fill="currentColor" />}
            </button>

            <button
              onClick={nextTrack}
              className="p-2 text-white/50 hover:text-neon-pink transition-colors"
            >
              <SkipForward size={24} />
            </button>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden relative">
            <motion.div
              className="absolute top-0 left-0 h-full bg-neon-pink neon-shadow-pink"
              style={{ width: `${progress}%` }}
              layoutId="progress"
            />
          </div>
        </div>
      </div>

      {/* Visualizer (Mock) */}
      <div className="flex items-end justify-between h-8 gap-1 opacity-40">
        {[...Array(24)].map((_, i) => (
          <motion.div
            key={i}
            animate={isPlaying ? {
              height: [8, Math.random() * 24 + 8, 8]
            } : { height: 4 }}
            transition={{
              duration: 0.5 + Math.random(),
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="w-full bg-neon-pink rounded-t-sm"
          />
        ))}
      </div>

      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={nextTrack}
      />
    </div>
  );
};

export default MusicPlayer;
