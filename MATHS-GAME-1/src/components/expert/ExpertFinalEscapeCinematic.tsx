import React, { useState, useEffect } from 'react';
import { ArrowRight, Zap, CheckCircle2 } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { FuturisticButton } from '../ui/FuturisticButton';

interface ExpertFinalEscapeCinematicProps {
  onComplete: () => void;
}

export const ExpertFinalEscapeCinematic: React.FC<ExpertFinalEscapeCinematicProps> = ({ onComplete }) => {
  const { playSound } = useGame();
  const [step, setStep] = useState<number>(0);

  useEffect(() => {
    playSound('alarm');
    playSound('facility_scan');

    const timers = [
      setTimeout(() => { playSound('access_granted'); setStep(1); }, 1500),
      setTimeout(() => { playSound('facility_scan'); setStep(2); }, 3200),
      setTimeout(() => { playSound('xp_gain'); setStep(3); }, 5000),
      setTimeout(() => { setStep(4); }, 6800),
      setTimeout(() => { setStep(5); }, 8600),
    ];

    return () => timers.forEach(clearTimeout);
  }, [playSound]);

  return (
    <div className="relative z-30 min-h-screen w-full flex flex-col items-center justify-between p-6 bg-[#020005] font-mono select-none overflow-hidden">
      {/* Dynamic Background Light Phase */}
      <div className={`absolute inset-0 transition-all duration-1000 ${
        step >= 4
          ? 'bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.95)_0%,rgba(2,0,5,1.0)_90%)]'
          : step >= 2
          ? 'bg-[radial-gradient(ellipse_at_center,rgba(220,38,38,0.3)_0%,rgba(2,0,5,1.0)_85%)]'
          : 'bg-[radial-gradient(ellipse_at_center,rgba(220,38,38,0.6)_0%,rgba(2,0,5,1.0)_80%)]'
      }`} />

      {/* Top Header */}
      <header className="relative z-20 w-full max-w-4xl flex items-center justify-between text-xs text-red-400 border-b border-red-500/20 pb-3">
        <span className="font-tech text-xs font-bold tracking-widest text-slate-100 uppercase">
          STATISTICAL OMEGA FACILITY // ESCAPE CORRIDOR
        </span>
        <span className="text-rose-400 font-bold font-tech uppercase">ALL LOCKS BREACHED</span>
      </header>

      {/* Center Cinematic Container */}
      <main className="relative z-20 my-auto max-w-2xl w-full text-center space-y-6">
        {step === 0 && (
          <div className="space-y-4 animate-[fadeIn_0.5s_ease-out]">
            <div className="mx-auto w-24 h-24 rounded-full bg-red-950 border-2 border-red-500 flex items-center justify-center shadow-[0_0_60px_rgba(220,38,38,0.9)] animate-pulse">
              <span className="font-tech text-4xl font-black text-red-400">Ω</span>
            </div>
            <div className="text-xs font-tech font-bold text-red-400 tracking-[0.3em] uppercase">
              FINAL BLAST DOOR OPENING...
            </div>
            <h2 className="font-tech text-3xl sm:text-4xl font-black text-white uppercase tracking-wider">
              OMEGA FACILITY SHUTDOWN
            </h2>
            <p className="text-xs text-slate-300">
              STATISTICAL CORES OFFLINE // ALL LOCKS BREACHED
            </p>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-4 animate-[fadeIn_0.5s_ease-out]">
            <div className="mx-auto w-24 h-24 rounded-full bg-red-950/80 border-2 border-amber-400 flex items-center justify-center shadow-[0_0_60px_rgba(245,158,11,0.8)]">
              <Zap className="w-12 h-12 text-amber-300 animate-bounce" />
            </div>
            <div className="text-xs font-tech font-bold text-amber-400 tracking-[0.3em] uppercase">
              FACILITY POWERING DOWN
            </div>
            <h2 className="font-tech text-3xl sm:text-4xl font-black text-white uppercase tracking-wider">
              STATISTICAL HOLOGRAMS DISAPPEARING
            </h2>
            <p className="text-xs text-slate-300">
              THE OMEGA REACTOR HAS OFFICIALLY SHUT DOWN
            </p>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4 animate-[fadeIn_0.5s_ease-out]">
            <div className="mx-auto w-24 h-24 rounded-full bg-red-950/80 border-2 border-red-400 flex items-center justify-center shadow-[0_0_60px_rgba(255,26,26,0.8)]">
              <CheckCircle2 className="w-12 h-12 text-rose-300 animate-pulse" />
            </div>
            <div className="text-xs font-tech font-bold text-rose-400 tracking-[0.3em] uppercase">
              MISSION OBJECTIVE COMPLETE
            </div>
            <h2 className="font-tech text-3xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-white to-red-400 uppercase tracking-widest">
              4 / 4 LEVELS // 5 / 5 LOCKS
            </h2>
            <p className="text-xs text-rose-300 font-bold uppercase tracking-widest">
              ESCAPE ROUTE VERIFIED & SECURE
            </p>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4 animate-[fadeIn_0.5s_ease-out]">
            <div className="text-xs font-tech font-bold text-red-400 tracking-[0.4em] uppercase">
              EXTERIOR LIGHT DETECTED
            </div>
            <h2 className="font-tech text-4xl sm:text-6xl font-black text-white uppercase tracking-widest">
              YOU ESCAPED
            </h2>
            <div className="p-3 rounded-xl bg-[#050000]/90 border border-red-500/40 text-rose-300 font-tech font-bold text-sm uppercase tracking-widest">
              "STATISTICS COULD NOT HOLD YOU."
            </div>
          </div>
        )}

        {(step === 4 || step === 5) && (
          <div className="space-y-6 animate-[fadeIn_0.8s_ease-out]">
            <div className="space-y-2">
              <div className="text-xs font-tech font-bold text-slate-900 tracking-[0.4em] uppercase">
                STATISTICAL ESCAPE ROOM // EXPERT COMPLETE
              </div>
              <h1 className="font-tech text-4xl sm:text-6xl font-black text-slate-950 uppercase tracking-widest">
                THINK. CALCULATE. UNLOCK. ESCAPE.
              </h1>
            </div>

            <div className="pt-4 flex justify-center">
              <FuturisticButton
                variant="success"
                size="lg"
                onClick={onComplete}
                icon={<ArrowRight className="w-5 h-5" />}
              >
                VIEW MISSION RESULTS ➔
              </FuturisticButton>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="relative z-20 w-full max-w-4xl flex items-center justify-between text-[11px] text-slate-500 border-t border-red-500/10 pt-3">
        <div>STATISTICAL ESCAPE ROOM // FINAL ESCAPE</div>
        <div className="text-rose-400 font-bold uppercase">OMEGA SHUTDOWN</div>
        <div>STATUS // COMPLETED</div>
      </footer>
    </div>
  );
};
