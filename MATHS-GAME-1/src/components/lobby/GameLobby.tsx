import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { User, Zap, Volume2, VolumeX } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { MissionCore } from './MissionCore';
import { MissionStationConsole } from './MissionStationConsole';
import { ConnectingBeams } from './ConnectingBeams';
import { MissionConfirmationModal } from './MissionConfirmationModal';
import { FacilityTransition } from '../ui/FacilityTransition';
import { ThemeDropdown } from '../ui/ThemeDropdown';
import { getDifficultyConfigs } from '../../data/difficultyConfig';
import { DifficultyConfig, DifficultyTier } from '../../types/game';
import { audioManager } from '../../utils/audioManager';

export const GameLobby: React.FC = () => {
  const { state, setPhase, setSelectedDifficulty, toggleSound } = useGame();
  const [hoveredStationId, setHoveredStationId] = useState<string | null>(null);
  const [selectedStation, setSelectedStation] = useState<DifficultyConfig | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [transitioningStationName, setTransitioningStationName] = useState('ROOKIE FACILITY');

  useEffect(() => {
    audioManager.playSound('facility_scan');
  }, []);

  const handleSelectStation = (station: DifficultyConfig) => {
    setSelectedStation(station);
  };

  const handleConfirmMission = (station: DifficultyConfig) => {
    setSelectedDifficulty(station.id as DifficultyTier);
    setTransitioningStationName(station.name);
    setSelectedStation(null);
    setIsTransitioning(true);
  };

  const handleTransitionComplete = () => {
    setPhase('MISSION_INTRO');
  };

  const currentDifficultyConfigs = getDifficultyConfigs(state.theme);
  const stationsList = Object.values(currentDifficultyConfigs);
  const rookieStation = stationsList.find((s) => s.id === 'ROOKIE')!;
  const interStation = stationsList.find((s) => s.id === 'INTERMEDIATE')!;
  const advStation = stationsList.find((s) => s.id === 'ADVANCED')!;
  const expertStation = stationsList.find((s) => s.id === 'EXPERT')!;

  return (
    <FacilityTransition isActive={isTransitioning} stationName={transitioningStationName} onTransitionComplete={handleTransitionComplete}>
      <div className="relative z-10 w-full min-h-screen flex flex-col justify-between overflow-x-hidden select-none bg-rift-background/50 p-4 sm:p-6">
        {/* Floating Background Math Hypothesis Formulas */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 opacity-40">
          <motion.div
            animate={{ y: [0, -18, 0], x: [0, 10, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-16 left-6 px-3 py-1.5 rounded-xl bg-black/60 border border-rift-500/30 text-rift-400 font-code text-[11px] shadow-[0_0_15px_rgb(var(--rift-glow)/0.2)] will-change-transform transform-gpu"
          >
            <span className="font-tech text-[9px] text-rift-500/60 block">HYPOTHESIS TEST</span>
            H₀: μ₁ = μ₂ (Null Hypothesis)
          </motion.div>

          <motion.div
            animate={{ y: [0, 20, 0], x: [0, -12, 0] }}
            transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            className="absolute top-28 right-12 px-3 py-1.5 rounded-xl bg-black/60 border border-rift-500/30 text-rift-300 font-code text-[11px] shadow-[0_0_15px_rgb(var(--rift-glow)/0.2)] will-change-transform transform-gpu"
          >
            <span className="font-tech text-[9px] text-rift-500/60 block">Z-SCORE STATISTIC</span>
            z = (x̄ - μ₀) / (σ / √n)
          </motion.div>

          <motion.div
            animate={{ y: [0, -22, 0], x: [0, -15, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
            className="absolute bottom-32 left-10 px-3 py-1.5 rounded-xl bg-black/60 border border-rift-500/30 text-rift-300 font-code text-[11px] shadow-[0_0_15px_rgb(var(--rift-glow)/0.2)] will-change-transform transform-gpu"
          >
            <span className="font-tech text-[9px] text-rift-500/60 block">DECISION CRITERIA</span>
            p-value &lt; α ➔ Reject H₀
          </motion.div>

          <motion.div
            animate={{ y: [0, 16, 0], x: [0, 14, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            className="absolute bottom-24 right-16 px-3 py-1.5 rounded-xl bg-black/60 border border-rift-500/30 text-rift-400 font-code text-[11px] shadow-[0_0_15px_rgb(var(--rift-glow)/0.2)] will-change-transform transform-gpu"
          >
            <span className="font-tech text-[9px] text-rift-500/60 block">CHI-SQUARE GOODNESS</span>
            χ² = Σ(O - E)² / E
          </motion.div>
        </div>

        {/* Connecting Laser Energy Vectors SVG Overlay (Desktop) */}
        <ConnectingBeams activeStationId={hoveredStationId} />

        {/* 1. LOBBY HEADER */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative z-40 w-full flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-rift-500/20 backdrop-blur-md"
        >
          {/* Top Left Title */}
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rift-400 animate-ping" />
              <span className="font-tech text-xs font-bold tracking-widest text-rift-400 uppercase">
                MATHRIFT FACILITY
              </span>
            </div>
            <h1 className="font-tech text-xl sm:text-2xl font-black text-slate-100 tracking-wider uppercase mt-0.5">
              MISSION CONTROL CENTER
            </h1>
          </div>

          {/* Top Right Player Info & Controls */}
          <div className="flex items-center gap-3 font-mono text-xs">
            <ThemeDropdown variant="full" />

            <button
              onClick={toggleSound}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-rift-500/30 bg-rift-background/80 text-rift-300 hover:border-rift-400 transition-all cursor-pointer"
            >
              {state.player.soundMuted ? <VolumeX className="w-4 h-4 text-rift-400" /> : <Volume2 className="w-4 h-4 text-rift-400" />}
              <span className="hidden sm:inline">{state.player.soundMuted ? 'MUTED' : 'AUDIO ACTIVE'}</span>
            </button>

            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-rift-950/60 border border-rift-500/40 text-rift-300 shadow-[0_0_15px_rgb(var(--rift-glow)/0.2)]">
              <User className="w-4 h-4 text-rift-400" />
              <span>PLAYER: <span className="font-bold text-white font-code">{state.player.name.toUpperCase()}</span></span>
              <span className="w-2 h-2 rounded-full bg-rift-400 animate-pulse ml-1" />
            </div>
          </div>
        </motion.header>

        {/* 2. PLAYER TELEMETRY HUD BAR */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="relative z-20 my-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-3 max-w-6xl mx-auto w-full font-mono text-xs"
        >
          <div className="p-2.5 rounded-xl bg-rift-background/80 border border-rift-500/20 text-center">
            <span className="text-slate-400 block text-[10px]">OPERATOR</span>
            <span className="text-rift-300 font-bold font-code text-sm truncate block mt-0.5">{state.player.name}</span>
          </div>

          <div className="p-2.5 rounded-xl bg-rift-background/80 border border-rift-500/20 text-center">
            <span className="text-slate-400 block text-[10px]">TOTAL XP</span>
            <span className="text-rift-300 font-bold font-code text-sm flex items-center justify-center gap-1 mt-0.5">
              <Zap className="w-3.5 h-3.5 text-rift-400" /> {state.player.totalXP} XP
            </span>
          </div>

          <div className="p-2.5 rounded-xl bg-rift-background/80 border border-rift-500/20 text-center">
            <span className="text-slate-400 block text-[10px]">CLEARANCE</span>
            <span className="text-rift-400 font-bold font-code text-sm block mt-0.5">LEVEL 01</span>
          </div>

          <div className="p-2.5 rounded-xl bg-rift-background/80 border border-rift-500/20 text-center">
            <span className="text-slate-400 block text-[10px]">ESCAPES</span>
            <span className="text-rift-300 font-bold font-code text-sm block mt-0.5">0 SOLVED</span>
          </div>

          <div className="p-2.5 rounded-xl bg-rift-background/80 border border-rift-500/20 text-center col-span-2 sm:col-span-1 lg:col-span-2">
            <span className="text-slate-400 block text-[10px]">SELECTED MISSION</span>
            <span className="text-amber-300 font-bold font-tech text-xs tracking-wider block mt-0.5 uppercase">
              {state.selectedDifficulty ? state.selectedDifficulty : 'NONE SELECTED'}
            </span>
          </div>
        </motion.div>

        {/* 3. MAIN COMMAND CENTER GRID */}
        <main className="relative z-20 flex-1 flex flex-col items-center justify-center max-w-7xl mx-auto w-full my-auto py-4">
          {/* Welcome Banner */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-center mb-12 md:mb-16 space-y-2"
          >
            {Boolean(state.player.completedDifficulties?.length === 4 || state.escapesCount >= 4) && (
              <div className="max-w-2xl mx-auto p-3.5 rounded-xl bg-gradient-to-r from-rift-950/90 via-rift-950/90 to-rift-950/90 border border-rift-500/50 shadow-[0_0_35px_rgb(var(--rift-glow)/0.4)] text-center font-mono animate-[fadeIn_0.5s_ease-out]">
                <span className="text-xs font-tech font-black text-rift-400 tracking-[0.3em] uppercase block">
                  ★ OMEGA PROTOCOL COMPLETE // ALL 4 DIFFICULTIES CLEARED ★
                </span>
                <div className="flex flex-wrap justify-center items-center gap-3 text-[11px] text-rift-300 mt-1 font-bold">
                  <span>4 / 4 MODES CLEARED</span>
                  <span>•</span>
                  <span>20 / 20 LOCKS BREACHED</span>
                  <span>•</span>
                  <span>16 / 16 LEVELS</span>
                  <span>•</span>
                  <span className="text-rift-400">ESCAPES: {Math.max(state.escapesCount, 4)}</span>
                </div>
              </div>
            )}

            <h2 className="font-tech text-2xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-rift-400 via-white to-rift-400 uppercase tracking-widest drop-shadow-[0_0_25px_rgb(var(--rift-glow)/0.4)]">
              WELCOME, {state.player.name.toUpperCase()}
            </h2>
            <p className="font-mono text-xs sm:text-sm text-rift-300/90 tracking-widest uppercase font-semibold">
              SELECT YOUR MATHRIFT ESCAPE MISSION PROTOCOL
            </p>
          </motion.div>

          {/* DESKTOP COMMAND LAYOUT: 2 Left Stations, Core in Center, 2 Right Stations */}
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Left Stations: Rookie & Intermediate */}
            <div className="lg:col-span-4 space-y-6">
              <MissionStationConsole
                station={rookieStation}
                isSelected={state.selectedDifficulty === 'ROOKIE'}
                onSelect={handleSelectStation}
                onHover={() => setHoveredStationId('ROOKIE')}
                index={0}
              />
              <MissionStationConsole
                station={interStation}
                isSelected={state.selectedDifficulty === 'INTERMEDIATE'}
                onSelect={handleSelectStation}
                onHover={() => setHoveredStationId('INTERMEDIATE')}
                index={1}
              />
            </div>

            {/* Central Mission Core Reactor */}
            <div className="lg:col-span-4 flex items-center justify-center my-4 lg:my-0">
              <MissionCore activeStationId={hoveredStationId} />
            </div>

            {/* Right Stations: Advanced & Expert */}
            <div className="lg:col-span-4 space-y-6">
              <MissionStationConsole
                station={advStation}
                isSelected={state.selectedDifficulty === 'ADVANCED'}
                onSelect={handleSelectStation}
                onHover={() => setHoveredStationId('ADVANCED')}
                index={2}
              />
              <MissionStationConsole
                station={expertStation}
                isSelected={state.selectedDifficulty === 'EXPERT'}
                onSelect={handleSelectStation}
                onHover={() => setHoveredStationId('EXPERT')}
                index={3}
              />
            </div>
          </div>
        </main>

        {/* 4. ATMOSPHERIC BOTTOM HUD */}
        <motion.footer
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="relative z-20 w-full flex flex-wrap items-center justify-between font-mono text-[11px] text-slate-400 border-t border-rift-500/10 pt-3 gap-2 backdrop-blur-md"
        >
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-rift-400 animate-pulse" />
            <span>FACILITY STATUS: <span className="text-rift-400 font-bold">ONLINE</span></span>
          </div>

          <div className="flex items-center gap-4 text-rift-400/80 font-bold uppercase">
            <span>SYSTEM CORE: <span className="text-rift-300">STABLE</span></span>
            <span>•</span>
            <span>MISSION PROTOCOL: <span className="text-rift-300">READY</span></span>
          </div>

          <div className="text-slate-500">
            SECTOR 01 // COMMAND CONTROL
          </div>
        </motion.footer>

        {/* Mission Confirmation Overlay Modal */}
        <MissionConfirmationModal
          station={selectedStation}
          onClose={() => setSelectedStation(null)}
          onConfirm={handleConfirmMission}
        />
      </div>
    </FacilityTransition>
  );
};
