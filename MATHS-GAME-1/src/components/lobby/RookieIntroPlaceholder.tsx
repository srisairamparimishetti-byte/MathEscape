import React from 'react';
import { ShieldCheck, Unlock, ArrowLeft, AlertTriangle } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { GlassPanel } from '../ui/GlassPanel';
import { FuturisticButton } from '../ui/FuturisticButton';
import { StatusBadge } from '../ui/StatusBadge';

export const RookieIntroPlaceholder: React.FC = () => {
  const { state, setPhase, playSound } = useGame();

  const handleReturnLobby = () => {
    playSound('click');
    setPhase('LOBBY');
  };

  return (
    <div className="relative z-10 min-h-screen w-full flex items-center justify-center p-4 select-none bg-[#050000]/80">
      <GlassPanel
        title="SECTOR ALPHA // ROOKIE FACILITY"
        subtitle="AIRLOCK ENTRY PROTOCOL ACTIVE"
        badge={<StatusBadge status="ROOKIE SECTOR 01" variant="primary" />}
        glowColor="red"
        className="w-full max-w-2xl text-center space-y-6"
      >
        <div className="mx-auto w-16 h-16 rounded-full bg-red-950/60 border-2 border-red-400 flex items-center justify-center shadow-[0_0_30px_rgba(255,26,26,0.4)] animate-bounce">
          <Unlock className="w-8 h-8 text-red-300" />
        </div>

        <div className="space-y-2">
          <h2 className="font-tech text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-white to-rose-400 uppercase tracking-widest">
            ROOKIE MISSION ACTIVATED
          </h2>
          <p className="font-mono text-xs text-red-400 tracking-wider">
            OPERATOR: {state.player.name.toUpperCase()} // DESCRIPTIVE ANALYSIS SECTOR
          </p>
        </div>

        {/* Narrative Alert */}
        <div className="p-4 rounded-xl bg-red-950/40 border border-red-500/40 text-red-200 font-mono text-xs md:text-sm leading-relaxed text-left flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold font-tech text-red-300 block mb-1 uppercase">
              FACILITY BROADCAST:
            </span>
            "Attention Operator {state.player.name}. Atmospheric seals engaged in Telemetry Control Room 01. The magnetic lock terminal demands the primary statistical mean keycode."
          </div>
        </div>

        {/* System Note */}
        <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-950 text-xs font-mono text-slate-300 space-y-2 text-left">
          <div className="flex items-center gap-2 text-rose-400 font-bold font-tech uppercase">
            <ShieldCheck className="w-4 h-4 text-rose-400" /> MISSION TRANSITION CONFIRMED
          </div>
          <p>
            You have successfully selected the <span className="text-red-300 font-bold">ROOKIE FACILITY</span> mission tier from the Command Lobby!
          </p>
          <p className="text-slate-400">
            The complete 4-level Rookie Escape Room experience (interactive room exploration, data point puzzles, magnetic keypad locks, and escape cinematics) will be built in Part 5.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <FuturisticButton
            variant="primary"
            size="md"
            onClick={handleReturnLobby}
            icon={<ArrowLeft className="w-4 h-4" />}
          >
            RETURN TO COMMAND LOBBY
          </FuturisticButton>
        </div>
      </GlassPanel>
    </div>
  );
};
