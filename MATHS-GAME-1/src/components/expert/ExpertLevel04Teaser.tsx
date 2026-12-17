import React, { useEffect } from 'react';
import { ShieldCheck, ArrowRight, Activity, Lock, Layers } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { GlassPanel } from '../ui/GlassPanel';
import { FuturisticButton } from '../ui/FuturisticButton';
import { StatusBadge } from '../ui/StatusBadge';

interface ExpertLevel04TeaserProps {
  onContinue: () => void;
}

export const ExpertLevel04Teaser: React.FC<ExpertLevel04TeaserProps> = ({ onContinue }) => {
  const { playSound } = useGame();

  useEffect(() => {
    playSound('facility_scan');
  }, [playSound]);

  const handleProceed = () => {
    playSound('click');
    playSound('facility_scan');
    onContinue();
  };

  return (
    <div className="relative z-30 min-h-screen w-full flex flex-col justify-between items-center p-4 sm:p-6 select-none bg-[#030005] font-mono">
      {/* Background Glow FX */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(220,38,38,0.45)_0%,rgba(3,0,5,0.98)_85%)]" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-red-600/10 rounded-full blur-3xl animate-pulse" />
      </div>

      {/* Top Header */}
      <header className="relative z-20 w-full max-w-4xl flex items-center justify-between text-xs text-red-400 border-b border-red-500/20 pb-3">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
          <span className="font-tech text-xs font-bold tracking-widest text-slate-100 uppercase">
            STATISTICAL OMEGA FACILITY // SECTOR 04 TRANSITION
          </span>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-[#050000]/80 border border-red-500/30 text-xs text-rose-400 font-mono">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>LEVEL 03:</span>
            <strong>COMPLETE</strong>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-[#050000]/80 border border-red-500/30 text-xs text-red-300 font-mono">
            <Lock className="w-3.5 h-3.5 text-red-400" />
            <span>LOCKS SOLVED:</span>
            <strong className="text-white">3 / 5</strong>
          </div>
        </div>
      </header>

      {/* Main Teaser Container */}
      <main className="relative z-10 my-auto max-w-xl w-full">
        <GlassPanel
          title="STATISTICAL OMEGA FACILITY // FINAL SECTOR TEASER"
          subtitle="FINAL ANALYTICAL CHAMBER DETECTED"
          badge={<StatusBadge status="LEVEL 03 CLEARED" variant="red" />}
          glowColor="red"
          className="text-center space-y-6 animate-[fadeIn_0.5s_ease-out]"
        >
          {/* Central Reactor Icon */}
          <div className="relative mx-auto w-24 h-24 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border-2 border-dashed border-red-500/60 animate-[spin_8s_linear_infinite]" />
            <div className="w-16 h-16 rounded-full bg-red-950 border-2 border-red-500 flex items-center justify-center shadow-[0_0_40px_rgba(220,38,38,0.7)] animate-pulse">
              <Activity className="w-8 h-8 text-red-300" />
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-xs font-tech text-rose-400 font-bold tracking-widest block uppercase">
              THREE STATISTICAL CORES HAVE BEEN BREACHED (+300 XP)
            </span>
            <h2 className="font-tech text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-white to-red-500 uppercase tracking-wider">
              OMEGA OVERRIDE
            </h2>
            <p className="text-xs text-slate-300 font-mono">
              THE OMEGA FACILITY IS NOW FULLY AWAKE. THE FINAL TRIAL AWAITS.
            </p>
          </div>

          {/* Next Level Specifications Card */}
          <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 text-left font-mono text-xs space-y-3">
            <div className="text-red-400 font-tech font-bold border-b border-red-950 pb-2 flex justify-between items-center uppercase">
              <span>FINAL DESTINATION: LEVEL 04</span>
              <span className="text-red-300 flex items-center gap-1">
                <Layers className="w-3.5 h-3.5" /> SECTOR 04
              </span>
            </div>

            <div className="space-y-2 text-slate-200">
              <div className="p-2.5 rounded bg-red-950/40 border border-red-500/30">
                <span className="text-slate-400 text-[10px] block">LEVEL NAME:</span>
                <strong className="text-white font-tech text-sm block">OMEGA OVERRIDE</strong>
              </div>

              <div className="p-2.5 rounded bg-red-950/40 border border-red-500/30">
                <span className="text-slate-400 text-[10px] block">STATISTICAL CONCEPT:</span>
                <strong className="text-red-300 font-tech text-xs block">FINAL STATISTICAL INTELLIGENCE</strong>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div className="flex items-center justify-between p-2 rounded bg-[#100000] border border-red-950">
                  <span className="text-slate-400">LOCK 04:</span>
                  <span className="text-amber-400 font-bold">STANDBY</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded bg-[#100000] border border-red-950">
                  <span className="text-slate-400">LOCK 05:</span>
                  <span className="text-red-400 font-bold">ESCAPE GATE</span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-2 flex justify-center">
            <FuturisticButton
              variant="danger"
              size="lg"
              onClick={handleProceed}
              icon={<ArrowRight className="w-5 h-5" />}
            >
              PROCEED TO LEVEL 04 ➔
            </FuturisticButton>
          </div>
        </GlassPanel>
      </main>

      {/* Footer */}
      <footer className="relative z-20 w-full max-w-4xl flex items-center justify-between text-[11px] text-slate-500 border-t border-red-500/10 pt-3">
        <div>STATISTICAL OMEGA FACILITY // SECTOR 04 TEASER</div>
        <div className="text-red-400 font-bold uppercase">LEVEL 04 STANDBY</div>
        <div>STATUS // READY</div>
      </footer>
    </div>
  );
};
