import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, ShieldAlert, Cpu, Play } from 'lucide-react';

import { useGame } from '../../context/GameContext';
import { FloatingHoloObjects } from './FloatingHoloObjects';
import { audioManager } from '../../utils/audioManager';

import { enableFullscreen } from '../../utils/fullscreenHelper';

export const LandingPage: React.FC = () => {
  const { setPhase } = useGame();

  const handleReplayIntro = () => {
    enableFullscreen();
    audioManager.playSound('click');
    setPhase('INTRO_VIDEO');
  };

  const handleStartMission = () => {
    enableFullscreen();
    audioManager.playSound('click');
    audioManager.playSound('facility_scan');
    setPhase('PLAYER_ID');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleStartMission();
    }
  };

  // Staggered Container Motion Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  const titleDominantVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 30 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  const missionLines = [
    'Learn Statistics.',
    'Solve Puzzles.',
    'Crack the Locks.',
    'Escape the Facility.',
  ];

  return (
    <div className="relative z-10 w-full min-h-screen flex flex-col justify-between overflow-hidden select-none bg-[#050000]/40">
      {/* Background Holographic Floating Objects Layer */}
      <FloatingHoloObjects />

      {/* 1. CINEMATIC TOP HUD */}
      <header className="relative z-20 w-full px-6 py-4 flex items-center justify-between font-mono text-xs text-red-400 border-b border-red-500/10 backdrop-blur-xs">
        {/* Top Left Status */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex items-center gap-2"
        >
          <span className="w-2 h-2 rounded-full bg-red-400 animate-ping" />
          <span className="font-tech font-bold tracking-widest text-slate-200">
            STATISTICAL FACILITY // SYSTEM ONLINE
          </span>
        </motion.div>

        {/* Top Right Security Clearance & Replay Intro */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex items-center gap-3 text-slate-400"
        >
          <button
            onClick={handleReplayIntro}
            className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-red-950/70 hover:bg-red-900 border border-red-500/40 text-rose-300 font-mono text-xs transition-all cursor-pointer shadow-[0_0_12px_rgba(255,26,26,0.3)]"
          >
            <Play className="w-3.5 h-3.5 text-red-400 fill-red-400/50" />
            <span>REPLAY INTRO</span>
          </button>
          <div className="hidden sm:flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-red-400 animate-pulse" />
            <span>SECURITY LEVEL: <span className="text-red-300 font-bold">UNKNOWN</span></span>
          </div>
        </motion.div>
      </header>

      {/* 2. MAIN CENTER HERO SECTION */}
      <main className="relative z-20 flex-1 flex flex-col items-center justify-center text-center px-4 py-8 max-w-4xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6 md:space-y-8 flex flex-col items-center"
        >
          {/* Facility Sector Badge */}
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-950/70 border border-red-600/40 text-red-300 text-xs font-mono tracking-widest uppercase shadow-[0_0_15px_rgba(255,26,26,0.25)]">
            <Cpu className="w-3.5 h-3.5 text-red-400 animate-spin" style={{ animationDuration: '8s' }} />
            SECURE FACILITY PROTOCOL #42
          </motion.div>

          {/* MAIN GAME TITLE */}
          <div className="relative group">
            {/* STATISTICAL (Slightly Smaller Line) */}
            <motion.h2
              variants={itemVariants}
              className="font-tech text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-[0.2em] uppercase text-red-400 drop-shadow-[0_0_20px_rgba(255,26,26,0.7)]"
            >
              STATISTICAL
            </motion.h2>

            {/* ESCAPE ROOM (Dominant Line) */}
            <motion.h1
              variants={titleDominantVariants}
              className="font-tech text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-wider uppercase text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-slate-100 to-red-400 drop-shadow-[0_0_40px_rgba(255,26,26,0.75)] mt-1 relative overflow-hidden"
            >
              ESCAPE ROOM

              {/* Animated Light Sweep Effect across Title */}
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-red-300/30 to-transparent -translate-x-full animate-[scanline_6s_linear_infinite] pointer-events-none" />
            </motion.h1>
          </div>

          {/* OFFICIAL TAGLINE */}
          <motion.div
            variants={itemVariants}
            className="flex items-center justify-center gap-2 sm:gap-3 text-xs sm:text-sm md:text-base font-mono tracking-[0.3em] uppercase text-red-200 font-bold drop-shadow-[0_0_12px_rgba(255,26,26,0.5)]"
          >
            <span>THINK</span>
            <span className="text-red-600">•</span>
            <span>CALCULATE</span>
            <span className="text-red-600">•</span>
            <span>UNLOCK</span>
            <span className="text-red-600">•</span>
            <span>ESCAPE</span>
          </motion.div>

          {/* MISSION DESCRIPTION (4 Compact Staggered Lines) */}
          <motion.div
            variants={itemVariants}
            className="p-4 sm:p-5 rounded-2xl bg-[#0e0000]/85 border border-red-600/35 backdrop-blur-xl shadow-[0_0_35px_rgba(0,0,0,0.85)] max-w-lg w-full space-y-1.5 font-mono text-sm sm:text-base text-slate-200"
          >
            {missionLines.map((line, idx) => (
              <motion.p
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.9 + idx * 0.12 }}
                className="flex items-center justify-center gap-2 text-red-100/90 font-semibold"
              >
                <span className="text-red-500 text-xs">▸</span>
                <span>{line}</span>
              </motion.p>
            ))}
          </motion.div>

          {/* START MISSION CTA BUTTON */}
          <motion.div variants={itemVariants} className="pt-2">
            <button
              onClick={handleStartMission}
              onKeyDown={handleKeyDown}
              tabIndex={0}
              aria-label="Start Statistical Escape Mission"
              className="
                relative group overflow-hidden px-8 sm:px-10 py-4 sm:py-5 rounded-xl font-tech text-lg sm:text-xl font-black tracking-[0.2em] uppercase
                bg-gradient-to-r from-red-950/80 via-red-900/60 to-red-950/80 border-2 border-red-500 text-red-100
                shadow-[0_0_30px_rgba(255,26,26,0.5)] hover:shadow-[0_0_55px_rgba(255,26,26,0.9)] hover:border-white hover:text-white
                active:scale-95 transition-all duration-300 cursor-pointer
                animate-float-slow focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:outline-none
                flex items-center gap-3 select-none
              "
            >
              {/* Sci-Fi Corner Brackets */}
              <span className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-white opacity-80 group-hover:opacity-100" />
              <span className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-white opacity-80 group-hover:opacity-100" />

              {/* Animated Light Line Traveling Across Button */}
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-red-300/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out pointer-events-none" />

              <span className="relative z-10">START MISSION</span>
              <ChevronRight className="w-6 h-6 text-red-300 group-hover:translate-x-1.5 transition-transform duration-200 relative z-10" />
            </button>
          </motion.div>
        </motion.div>
      </main>

      {/* 3. ATMOSPHERIC BOTTOM HUD */}
      <footer className="relative z-20 w-full px-6 py-4 flex flex-col sm:flex-row items-center justify-between font-mono text-[11px] text-slate-400 border-t border-red-900/20 gap-2 backdrop-blur-xs">
        {/* Bottom Left */}
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
          <span>FACILITY STATUS: <span className="text-red-400 font-bold">WARNING PROTOCOL</span></span>
        </div>

        {/* Bottom Center */}
        <div className="text-red-400/80 font-semibold tracking-widest uppercase">
          "STATISTICAL ESCAPE PROTOCOL"
        </div>

        {/* Bottom Right */}
        <div className="text-slate-500">
          VERSION 1.0 // SECTOR 01
        </div>
      </footer>
    </div>
  );
};
