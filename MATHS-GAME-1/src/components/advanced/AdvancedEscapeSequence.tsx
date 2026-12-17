import React, { useState, useEffect } from 'react';
import { ShieldCheck, CheckCircle2, Cpu, ArrowRight, DoorOpen } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { GlassPanel } from '../ui/GlassPanel';
import { FuturisticButton } from '../ui/FuturisticButton';

interface AdvancedEscapeSequenceProps {
  onComplete: () => void;
}

export const AdvancedEscapeSequence: React.FC<AdvancedEscapeSequenceProps> = ({ onComplete }) => {
  const { playSound } = useGame();

  const [stage, setStage] = useState<'SUMMARY' | 'CORRIDOR' | 'SHUTDOWN' | 'EXIT'>('SUMMARY');
  const [corridorStep, setCorridorStep] = useState<number>(0);

  const handleStartEscape = () => {
    playSound('click');
    playSound('facility_scan');
    setStage('CORRIDOR');
  };

  useEffect(() => {
    if (stage === 'CORRIDOR') {
      const t1 = setTimeout(() => setCorridorStep(1), 800); // SECURITY SYSTEMS OFFLINE
      const t2 = setTimeout(() => setCorridorStep(2), 1800); // INTELLIGENCE CORE DISENGAGED
      const t3 = setTimeout(() => setCorridorStep(3), 2800); // ESCAPE ROUTE CONFIRMED
      const t4 = setTimeout(() => {
        setStage('SHUTDOWN');
      }, 3800);

      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
        clearTimeout(t4);
      };
    }

    if (stage === 'SHUTDOWN') {
      playSound('facility_scan');
      const t1 = setTimeout(() => {
        setStage('EXIT');
      }, 2500);

      return () => clearTimeout(t1);
    }

    if (stage === 'EXIT') {
      playSound('access_granted');
      const t1 = setTimeout(() => {
        onComplete();
      }, 2200);

      return () => clearTimeout(t1);
    }
  }, [stage, playSound, onComplete]);

  if (stage === 'SUMMARY') {
    return (
      <div className="relative z-10 min-h-screen w-full flex flex-col justify-between items-center p-4 sm:p-6 select-none bg-[#050000] font-mono">
        <div className="absolute inset-0 pointer-events-none z-0">
          <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(124,58,237,0.45)_0%,rgba(5,0,0,0.98)_85%)]" />
        </div>

        <main className="relative z-10 my-auto max-w-xl w-full">
          <GlassPanel
            title="LEVEL 04 COMPLETE // INTELLIGENCE OVERRIDE"
            subtitle="ALL ADVANCED ANALYSIS SECTORS CLEARED"
            glowColor="red"
            className="text-center space-y-6 animate-[fadeIn_0.5s_ease-out]"
          >
            <div className="mx-auto w-20 h-20 rounded-full bg-red-950 border-2 border-red-400 flex items-center justify-center shadow-[0_0_40px_rgba(255,26,26,0.6)] animate-pulse">
              <ShieldCheck className="w-10 h-10 text-rose-300" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-tech font-bold text-rose-400 block tracking-widest uppercase">
                FINAL SECURITY PROTOCOL DEFEATED // ESCAPE ROUTE OPEN
              </span>
              <h2 className="font-tech text-3xl font-black text-white uppercase tracking-wider">
                LEVEL 04 COMPLETE
              </h2>
            </div>

            <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 text-left font-mono text-xs space-y-3">
              <div className="flex justify-between items-center border-b border-red-950 pb-2 font-tech font-bold text-red-300">
                <span>ADVANCED SECTOR OVERRIDE:</span>
                <span className="text-rose-400">STATUS: OPEN</span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div className="flex items-center gap-1.5 p-2 rounded bg-red-950/40 border border-red-500/30 text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>Descriptive Analysis</span>
                </div>
                <div className="flex items-center gap-1.5 p-2 rounded bg-red-950/40 border border-red-500/30 text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>Regression Prediction</span>
                </div>
                <div className="flex items-center gap-1.5 p-2 rounded bg-red-950/40 border border-red-500/30 text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>Hypothesis Decision</span>
                </div>
                <div className="flex items-center gap-1.5 p-2 rounded bg-red-950/40 border border-red-500/30 text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>LOCK 04 & LOCK 05</span>
                </div>
              </div>

              <div className="flex justify-between items-center pt-2 font-tech text-xs">
                <span className="text-slate-400">LEVELS: <strong className="text-white">4 / 4</strong></span>
                <span className="text-slate-400">LOCKS: <strong className="text-rose-400">5 / 5</strong></span>
              </div>
            </div>

            <div className="pt-2 flex justify-center">
              <FuturisticButton variant="success" size="lg" onClick={handleStartEscape} icon={<ArrowRight className="w-5 h-5" />}>
                ENTER ESCAPE CORRIDOR
              </FuturisticButton>
            </div>
          </GlassPanel>
        </main>
      </div>
    );
  }

  if (stage === 'CORRIDOR') {
    return (
      <div className="relative z-20 min-h-screen w-full flex flex-col items-center justify-center p-6 select-none bg-[#050000] font-mono text-center overflow-hidden">
        {/* Animated Corridor Lighting Lines */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(124,58,237,0.5)_0%,rgba(5,0,0,0.98)_85%)]" />
          <div className="absolute top-0 bottom-0 left-1/4 w-0.5 bg-gradient-to-b from-transparent via-red-400 to-transparent opacity-70 animate-pulse" />
          <div className="absolute top-0 bottom-0 right-1/4 w-0.5 bg-gradient-to-b from-transparent via-red-400 to-transparent opacity-70 animate-pulse" />
        </div>

        <div className="relative z-10 space-y-6 max-w-lg">
          <div className="text-red-400 font-tech font-bold text-xs tracking-[0.4em] uppercase animate-pulse">
            ADVANCED ESCAPE CORRIDOR ACTIVE
          </div>

          <h1 className="font-tech text-3xl sm:text-4xl font-black text-white uppercase tracking-widest">
            {corridorStep >= 1 ? 'SECURITY SYSTEMS OFFLINE' : 'PROCEEDING DOWN ESCAPE ROUTE...'}
          </h1>

          {corridorStep >= 2 && (
            <div className="p-4 rounded-xl bg-[#050000] border border-red-500/40 text-red-300 font-tech text-base font-bold tracking-widest uppercase animate-[fadeIn_0.4s_ease-out]">
              INTELLIGENCE CORE DISENGAGED
            </div>
          )}

          {corridorStep >= 3 && (
            <div className="text-xs text-rose-400 font-tech font-bold tracking-widest uppercase animate-bounce">
              ESCAPE ROUTE CONFIRMED // FACILITY EXIT APPROACHING
            </div>
          )}
        </div>
      </div>
    );
  }

  if (stage === 'SHUTDOWN') {
    return (
      <div className="relative z-20 min-h-screen w-full flex flex-col items-center justify-center p-6 select-none bg-black font-mono text-center">
        <div className="space-y-4 max-w-lg">
          <div className="w-16 h-16 mx-auto rounded-full bg-[#100000] border border-red-900/50 flex items-center justify-center text-slate-500 animate-pulse">
            <Cpu className="w-8 h-8" />
          </div>

          <h2 className="font-tech text-2xl font-bold text-slate-300 uppercase tracking-widest">
            ADVANCED FACILITY OFFLINE
          </h2>

          <p className="text-xs text-slate-500">
            Holographic graphs shutting down... Statistical decision systems deactivating...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative z-30 min-h-screen w-full flex flex-col items-center justify-center p-6 select-none bg-white font-mono text-center transition-all duration-1000">
      <div className="space-y-4 max-w-md animate-[fadeIn_0.8s_ease-out]">
        <DoorOpen className="w-16 h-16 mx-auto text-red-600 animate-bounce" />
        <h1 className="font-tech text-3xl font-black text-slate-900 uppercase tracking-widest">
          FACILITY EXIT OPEN
        </h1>
        <p className="text-xs text-slate-600 font-bold uppercase tracking-wider">
          EMERGING INTO FREEDOM...
        </p>
      </div>
    </div>
  );
};
