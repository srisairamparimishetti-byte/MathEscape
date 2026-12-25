import React, { useEffect } from 'react';
import { ArrowRight, Cpu } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { GlassPanel } from '../ui/GlassPanel';
import { FuturisticButton } from '../ui/FuturisticButton';
import { StatusBadge } from '../ui/StatusBadge';
import { OFFICIAL_LEVEL_TOPICS } from '../../data/levelConfig';

interface Level04IntroCinematicProps {
  onComplete: () => void;
}

export const Level04IntroCinematic: React.FC<Level04IntroCinematicProps> = ({ onComplete }) => {
  const { playSound } = useGame();

  useEffect(() => {
    playSound('facility_scan');
  }, [playSound]);

  return (
    <div className="relative z-20 min-h-screen w-full flex items-center justify-center p-4 select-none bg-[#050000]/95 font-mono">
      <GlassPanel
        title={`ZONE 04 ACCESSED // ${OFFICIAL_LEVEL_TOPICS[4].name}`}
        subtitle="FINAL PROTOCOL INITIALIZING"
        badge={<StatusBadge status="LEVEL 04 UNLOCKED" variant="red" />}
        glowColor="red"
        className="w-full max-w-2xl text-center space-y-6 animate-[fadeIn_0.5s_ease-out]"
      >
        <div className="mx-auto w-20 h-20 rounded-full bg-red-950/70 border-2 border-red-400 flex items-center justify-center shadow-[0_0_40px_rgba(255,26,26,0.6)] animate-pulse">
          <Cpu className="w-10 h-10 text-red-300" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-tech font-bold text-red-400 block tracking-[0.3em] uppercase">
            {OFFICIAL_LEVEL_TOPICS[4].levelLabel}
          </span>
          <h2 className="font-tech text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-300 via-white to-rose-300 uppercase tracking-widest">
            {OFFICIAL_LEVEL_TOPICS[4].name}
          </h2>
          <p className="text-xs italic text-slate-300 font-sans">"WHERE EVERY NUMBER MATTERS."</p>
        </div>

        {/* Rookie Progression Summary */}
        <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 text-left space-y-3 font-mono text-xs">
          <div className="flex items-center justify-between border-b border-red-950 pb-2 text-red-400 font-tech font-bold">
            <span>ROOKIE PROTOCOL CLEARANCE:</span>
            <span>3 / 4 SECTORS CLEARED</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-300">
            <div className="p-2.5 rounded bg-red-950/40 border border-red-500/30 flex items-center justify-between">
              <span>01 — {OFFICIAL_LEVEL_TOPICS[1].name}</span>
              <span className="text-rose-400 font-bold">✓</span>
            </div>
            <div className="p-2.5 rounded bg-red-950/40 border border-red-500/30 flex items-center justify-between">
              <span>02 — {OFFICIAL_LEVEL_TOPICS[2].name}</span>
              <span className="text-rose-400 font-bold">✓</span>
            </div>
            <div className="p-2.5 rounded bg-red-950/40 border border-red-500/30 flex items-center justify-between">
              <span>03 — {OFFICIAL_LEVEL_TOPICS[3].name}</span>
              <span className="text-rose-400 font-bold">✓</span>
            </div>
            <div className="p-2.5 rounded bg-red-950/60 border-2 border-red-400 flex items-center justify-between font-bold text-red-300">
              <span>04 — {OFFICIAL_LEVEL_TOPICS[4].name}</span>
              <span className="text-red-300 animate-pulse">ACTIVE</span>
            </div>
          </div>

          <div className="p-3 rounded bg-red-950/40 border border-red-500/40 text-red-300 text-[11px] text-center">
            FACILITY STATUS: ROOKIE TRAINING 87% COMPLETE // FINAL SECURITY LAYER: LOCK 05 // ESCAPE REMAINS UNAUTHORIZED.
          </div>
        </div>

        <div className="pt-2 flex justify-center">
          <FuturisticButton
            variant="primary"
            size="lg"
            onClick={onComplete}
            icon={<ArrowRight className="w-5 h-5" />}
          >
            INITIALIZE {OFFICIAL_LEVEL_TOPICS[4].name}
          </FuturisticButton>
        </div>
      </GlassPanel>
    </div>
  );
};
