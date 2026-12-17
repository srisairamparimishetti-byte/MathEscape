import React from 'react';
import { Award, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { GlassPanel } from '../ui/GlassPanel';
import { FuturisticButton } from '../ui/FuturisticButton';
import { StatusBadge } from '../ui/StatusBadge';

interface Level02TeaserProps {
  onEnterLevel2: () => void;
}

export const Level02Teaser: React.FC<Level02TeaserProps> = ({ onEnterLevel2 }) => {
  const { state, playSound } = useGame();

  const handleProceed = () => {
    playSound('click');
    onEnterLevel2();
  };

  return (
    <div className="relative z-20 min-h-screen w-full flex items-center justify-center p-4 select-none bg-[#050000]/90 font-mono">
      <GlassPanel
        title="SECURITY OVERRIDE COMPLETE // SECTOR 01 ESCAPED"
        subtitle="TRANSITING TO LOWER FACILITY SECTOR 02"
        badge={<StatusBadge status="LEVEL 01 CLEARED" variant="red" />}
        glowColor="red"
        className="w-full max-w-2xl text-center space-y-6 animate-[fadeIn_0.5s_ease-out]"
      >
        {/* Celebration Header */}
        <div className="mx-auto w-20 h-20 rounded-full bg-red-950/70 border-2 border-red-400 flex items-center justify-center shadow-[0_0_40px_rgba(255,26,26,0.6)] animate-pulse">
          <ShieldCheck className="w-10 h-10 text-rose-300" />
        </div>

        <div className="space-y-2">
          <h2 className="font-tech text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-300 via-white to-red-300 uppercase tracking-widest">
            LOCK 01 DECRYPTED!
          </h2>
          <p className="text-xs text-red-300 font-bold tracking-widest uppercase">
            CENTRAL TENDENCY OVERRIDE GRANTED // +100 XP
          </p>
        </div>

        {/* Level 2 Teaser Card */}
        <div className="p-5 rounded-2xl bg-[#050000]/90 border border-red-500/30 text-left space-y-4 shadow-2xl">
          <div className="flex items-center justify-between border-b border-red-950 pb-3">
            <span className="text-xs font-tech font-bold text-slate-400 block uppercase">NEXT FACILITY SECTOR:</span>
            <span className="text-xs font-tech font-bold text-red-400 flex items-center gap-1">
              <Zap className="w-3.5 h-3.5" /> TOTAL XP: {state.player.totalXP}
            </span>
          </div>

          <div className="space-y-1">
            <span className="text-xs text-red-400 font-tech font-extrabold tracking-widest block">LEVEL 02</span>
            <h3 className="font-tech text-2xl font-black text-white tracking-wider">PROBABILITY CHAMBER</h3>
            <p className="text-xs italic text-slate-300 font-sans">"WHEN CHANCE BECOMES THE KEY."</p>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed font-mono pt-2 border-t border-red-950/80">
            You have escaped Sector 01 (Central Tendency). Deep inside Sector 02, security airlocks calculate passcodes based on event probability, combinations, and conditional likelihood.
          </p>

          <div className="p-3 rounded bg-red-950/40 border border-red-500/40 text-red-300 text-xs flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-rose-400" />
              <span>STATUS: LEVEL 02 READY FOR CHALLENGE</span>
            </div>
            <span className="font-tech font-bold text-rose-400">UNLOCKED</span>
          </div>
        </div>

        {/* Enter Level 02 Action */}
        <div className="pt-2 flex justify-center">
          <FuturisticButton
            variant="primary"
            size="lg"
            onClick={handleProceed}
            icon={<ArrowRight className="w-5 h-5" />}
          >
            ENTER LEVEL 02: PROBABILITY CHAMBER
          </FuturisticButton>
        </div>
      </GlassPanel>
    </div>
  );
};
