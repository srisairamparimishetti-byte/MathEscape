import React from 'react';
import { ShieldCheck, UserCheck, ArrowLeft } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { GlassPanel } from '../ui/GlassPanel';
import { FuturisticButton } from '../ui/FuturisticButton';
import { StatusBadge } from '../ui/StatusBadge';

export const PlayerIdPlaceholder: React.FC = () => {
  const { setPhase, playSound } = useGame();

  const handleReturnLanding = () => {
    playSound('click');
    setPhase('LANDING');
  };

  return (
    <div className="relative z-10 min-h-screen w-full flex items-center justify-center p-4 select-none">
      <GlassPanel
        title="SECURITY CHECKPOINT // PLAYER IDENTIFICATION"
        subtitle="FACILITY ACCESS PROTOCOL ACTIVE"
        badge={<StatusBadge status="ACCESS POINT 01" variant="primary" />}
        glowColor="red"
        className="w-full max-w-xl text-center space-y-6"
      >
        <div className="mx-auto w-16 h-16 rounded-full bg-red-950/60 border-2 border-red-400 flex items-center justify-center shadow-[0_0_25px_rgba(255,26,26,0.4)] animate-pulse">
          <UserCheck className="w-8 h-8 text-red-300" />
        </div>

        <div className="space-y-2">
          <h2 className="font-tech text-2xl font-bold tracking-widest text-slate-100 uppercase">
            PLAYER IDENTIFICATION PROTOCOL
          </h2>
          <p className="font-mono text-xs text-red-400">
            CINEMATIC TRANSITION CONFIRMED // FACILITY ROUTE STAGE REACHED
          </p>
        </div>

        <div className="p-4 rounded-xl bg-[#050000]/80 border border-red-500/20 text-xs font-mono text-slate-300 space-y-2 text-left">
          <div className="flex items-center gap-2 text-rose-400 font-bold">
            <ShieldCheck className="w-4 h-4" /> SYSTEM ROUTE STATUS:
          </div>
          <p>
            You have successfully triggered the cinematic transition from the Landing Page!
          </p>
          <p className="text-slate-400">
            The complete Player Identification screen (Name Input, Avatar Selection, Profile Storage) will be built in Part 3.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <FuturisticButton
            variant="outline"
            size="md"
            onClick={handleReturnLanding}
            icon={<ArrowLeft className="w-4 h-4" />}
          >
            RETURN TO LANDING PAGE
          </FuturisticButton>
        </div>
      </GlassPanel>
    </div>
  );
};
