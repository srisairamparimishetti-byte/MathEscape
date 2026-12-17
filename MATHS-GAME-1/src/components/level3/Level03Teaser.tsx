import React from 'react';
import { Sigma, ShieldCheck, ArrowRight, Zap } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { GlassPanel } from '../ui/GlassPanel';
import { FuturisticButton } from '../ui/FuturisticButton';
import { StatusBadge } from '../ui/StatusBadge';

interface Level03TeaserProps {
  onEnterLevel3: () => void;
}

export const Level03Teaser: React.FC<Level03TeaserProps> = ({ onEnterLevel3 }) => {
  const { state, playSound } = useGame();

  const handleProceed = () => {
    playSound('click');
    onEnterLevel3();
  };

  return (
    <div className="relative z-20 min-h-screen w-full flex items-center justify-center p-4 select-none bg-[#04081c]/95 font-mono">
      {/* Floating TeX Hypothesis Symbols */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        {['H₀', 'H₁', 'μ', 'α', 'p', 'Z', 't'].map((sym, i) => (
          <div
            key={i}
            className="absolute text-red-400 font-code font-bold text-3xl animate-[float_5s_ease-in-out_infinite]"
            style={{
              top: `${15 + (i * 12)}%`,
              left: `${10 + (i * 13)}%`,
              animationDelay: `${i * 0.4}s`,
            }}
          >
            {sym}
          </div>
        ))}
      </div>

      <GlassPanel
        title="SECURITY ACCESS UPDATED // TRANSITING TO SECTOR 03"
        subtitle="HYPOTHESIS TESTING PROTOCOL INITIALIZING"
        badge={<StatusBadge status="LEVEL 03 UNLOCKED" variant="red" />}
        glowColor="red"
        className="w-full max-w-2xl text-center space-y-6 animate-[fadeIn_0.5s_ease-out]"
      >
        <div className="mx-auto w-20 h-20 rounded-full bg-red-950/70 border-2 border-red-400 flex items-center justify-center shadow-[0_0_40px_rgba(255,26,26,0.6)] animate-pulse">
          <Sigma className="w-10 h-10 text-red-300" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-tech font-bold text-red-400 block tracking-[0.3em] uppercase">
            NEXT FACILITY SECTOR
          </span>
          <h2 className="font-tech text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-300 via-white to-rose-300 uppercase tracking-widest">
            HYPOTHESIS ENGINE
          </h2>
          <p className="text-xs italic text-slate-300 font-sans">"WHEN DATA CHALLENGES ASSUMPTIONS."</p>
        </div>

        <div className="p-5 rounded-2xl bg-[#050000]/90 border border-red-500/30 text-left space-y-4 shadow-2xl">
          <div className="flex items-center justify-between border-b border-red-950 pb-3">
            <span className="text-xs font-tech font-bold text-slate-400 block uppercase">SECURITY LEVEL:</span>
            <span className="text-xs font-tech font-bold text-red-400 flex items-center gap-1">
              <Zap className="w-3.5 h-3.5" /> TOTAL XP: {state.player.totalXP}
            </span>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed font-mono">
            You have reached the primary Sensor Bay of Sector 03. High-variance energy cores are overheating. You must test null hypotheses ($H_0$) against empirical sensor variance to calculate significance levels ($\alpha$) and trigger physical lever overrides.
          </p>

          <div className="p-3 rounded bg-red-950/40 border border-red-500/40 text-red-300 text-xs flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-rose-400" />
              <span>STATUS: READY FOR LEVEL 03 CHALLENGES</span>
            </div>
            <span className="font-tech font-bold text-rose-400">READY</span>
          </div>
        </div>

        <div className="pt-2 flex justify-center">
          <FuturisticButton
            variant="primary"
            size="lg"
            onClick={handleProceed}
            icon={<ArrowRight className="w-5 h-5" />}
          >
            ENTER HYPOTHESIS ENGINE
          </FuturisticButton>
        </div>
      </GlassPanel>
    </div>
  );
};
