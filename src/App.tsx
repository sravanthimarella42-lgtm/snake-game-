/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Activity, Radio, Cpu, Github } from 'lucide-react';

export default function App() {
  const [globalScore, setGlobalScore] = useState(0);

  return (
    <div className="min-h-screen w-full bg-cyber-black flex flex-col items-center justify-center p-4 md:p-8 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-neon-blue/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-neon-pink/10 blur-[120px] rounded-full" />
      
      {/* HUD Elements */}
      <div className="absolute top-6 left-6 hidden lg:flex flex-col gap-4 opacity-40">
        <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-neon-blue/10 border border-neon-blue/30 flex items-center justify-center">
                <Cpu size={16} className="text-neon-blue" />
            </div>
            <div className="text-[10px] font-mono tracking-widest text-white/50">
                CORE_TEMP: 34°C<br/>
                SYNC_STATUS: ACTIVE
            </div>
        </div>
        <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-neon-pink/10 border border-neon-pink/30 flex items-center justify-center">
                <Activity size={16} className="text-neon-pink" />
            </div>
            <div className="text-[10px] font-mono tracking-widest text-white/50">
                FREQ_BAND: 2.4GHZ<br/>
                LATENCY: 12MS
            </div>
        </div>
      </div>

      <div className="absolute top-6 right-6 hidden lg:flex flex-col gap-4 items-end opacity-40">
        <div className="flex items-center gap-3">
            <div className="text-[10px] font-mono tracking-widest text-white/50 text-right">
                BROADCAST_ACTIVE<br/>
                NEON_RHYTHM_STRIKE v1.0.4
            </div>
            <div className="w-8 h-8 rounded-lg bg-neon-purple/10 border border-neon-purple/30 flex items-center justify-center">
                <Radio size={16} className="text-neon-purple" />
            </div>
        </div>
      </div>

      {/* Main Container */}
      <motion.main 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-6xl z-10 grid grid-cols-1 xl:grid-cols-12 gap-8 items-start"
      >
        {/* Left Side: Game Section */}
        <div className="xl:col-span-7 flex flex-col gap-6">
          <header className="mb-4">
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-4 mb-2"
            >
                <div className="h-px w-12 bg-neon-blue shadow-[0_0_10px_#00ffff]" />
                <span className="text-neon-blue font-mono text-xs tracking-widest uppercase">Augmented Arcade Interface</span>
            </motion.div>
            <h1 className="text-5xl md:text-7xl font-display font-black text-white tracking-tighter leading-none mb-2">
                <span className="glitch" data-text="NEON">NEON</span> <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple neon-text-blue">RHYTHM</span><br/> STRIKE
            </h1>
            <p className="text-white/40 font-mono text-sm max-w-md">
                A high-fidelity fusion of classic maneuver logic and synchronized rhythmic frequencies. Escape the grid.
            </p>
          </header>

          <SnakeGame onScoreChange={setGlobalScore} />
        </div>

        {/* Right Side: Player Section */}
        <div className="xl:col-span-5 flex flex-col gap-8">
            <div className="p-8 bg-cyber-gray/20 rounded-3xl border border-white/5 backdrop-blur-md">
               <div className="mb-6 flex justify-between items-end">
                    <div>
                        <h4 className="text-white/50 font-mono text-[10px] uppercase tracking-[0.4em] mb-1">Global Terminal</h4>
                        <h2 className="text-2xl font-display font-bold text-white">COMMAND CENTER</h2>
                    </div>
                    <div className="text-right">
                        <div className="text-[10px] text-neon-blue font-mono mb-1">DATA_STREAM</div>
                        <div className="h-1.5 w-12 bg-neon-blue rounded-full opacity-30 shadow-[0_0_8px_#00ffff]" />
                    </div>
               </div>

               <div className="space-y-6">
                    <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-neon-blue/10 border border-neon-blue flex items-center justify-center text-neon-blue">
                                <Activity size={18} />
                            </div>
                            <div>
                                <div className="text-xs text-white/40 uppercase font-mono tracking-widest">Global Rank</div>
                                <div className="text-white font-display font-bold">LEGENDARY_STRIKER</div>
                            </div>
                        </div>
                        <div className="text-right">
                            <div className="text-[10px] text-neon-pink font-mono">STREAK_X12</div>
                        </div>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-neon-pink/10 border border-neon-pink flex items-center justify-center text-neon-pink">
                                <Cpu size={18} />
                            </div>
                            <div>
                                <div className="text-xs text-white/40 uppercase font-mono tracking-widest">Max Score</div>
                                <div className="text-white font-display font-bold">12,450_PTS</div>
                            </div>
                        </div>
                    </div>
               </div>
            </div>

            <MusicPlayer />

            <div className="mt-auto flex justify-center xl:justify-start gap-4">
                <a href="#" className="p-3 rounded-full bg-white/5 border border-white/10 text-white/50 hover:text-white hover:border-white transition-all">
                    <Github size={20} />
                </a>
            </div>
        </div>
      </motion.main>

      {/* Foreground Overlay */}
      <div className="fixed inset-0 pointer-events-none border-[30px] border-cyber-black/20 z-50 mix-blend-overlay" />
      <div className="fixed inset-0 pointer-events-none noise" />
      <div className="fixed inset-0 pointer-events-none bg-gradient-to-b from-black/20 via-transparent to-black/40 z-40" />
    </div>
  );
}
