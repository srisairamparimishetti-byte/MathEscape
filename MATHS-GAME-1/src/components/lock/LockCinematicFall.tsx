import React, { useState, useEffect } from 'react';
import { AlertTriangle, ArrowDown, ShieldAlert, Zap } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { FuturisticButton } from '../ui/FuturisticButton';

interface LockCinematicFallProps {
  onComplete: () => void;
}

export const LockCinematicFall: React.FC<LockCinematicFallProps> = ({ onComplete }) => {
  const { playSound } = useGame();
  const [step, setStep] = useState<'INSTABILITY' | 'COLLAPSE' | 'DESCENDING' | 'ZONE_REVEAL'>('INSTABILITY');

  useEffect(() => {
    playSound('alarm');

    const t1 = setTimeout(() => {
      setStep('COLLAPSE');
      playSound('facility_scan');
    }, 1800);

    const t2 = setTimeout(() => {
      setStep('DESCENDING');
    }, 3600);

    const t3 = setTimeout(() => {
      setStep('ZONE_REVEAL');
      playSound('lock_tick');
    }, 5400);

    const t4 = setTimeout(() => {
      onComplete();
    }, 7200);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [onComplete, playSound]);

  return (
    <div className="fixed inset-[#0] z-50 flex items-center justify-center bg-black overflow-hidden select-none font-mono">
      {/* Background Motion Effects */}
      <div className="absolute inset-0 pointer-events-none">
        {step === 'INSTABILITY' && (
          <div className="w-full h-full bg-red-950/30 animate-[pulse_0.2s_infinite] border-4 border-red-500/40" />
        )}

        {step === 'COLLAPSE' && (
          <div className="w-full h-full bg-gradient-to-b from-red-900/40 via-black to-red-950/60 animate-[bounce_0.1s_infinite] opacity-90 backdrop-blur-sm">
            {/* Speed Lines */}
            <div className="absolute inset-0 opacity-40 bg-[linear-gradient(to_bottom,transparent_0%,rgba(255,26,26,0.4)_50%,transparent_100%)] bg-[length:100%_40px] animate-[ping_0.5s_infinite]" />
          </div>
        )}

        {step === 'DESCENDING' && (
          <div className="w-full h-full bg-black flex items-center justify-center">
            <div className="w-96 h-96 rounded-full border border-red-500/20 animate-ping opacity-30" />
          </div>
        )}

        {step === 'ZONE_REVEAL' && (
          <div className="w-full h-full bg-gradient-to-t from-slate-950 via-[#050000] to-red-950/40 transition-opacity duration-1000" />
        )}
      </div>

      {/* Skip Controls */}
      <div className="absolute top-6 right-6 z-20">
        <FuturisticButton variant="outline" size="sm" onClick={onComplete}>
          SKIP CINEMATIC ➔
        </FuturisticButton>
      </div>

      {/* Dynamic Narrative Overlay */}
      <div className="relative z-10 text-center max-w-2xl px-6 space-y-6">
        {step === 'INSTABILITY' && (
          <div className="space-y-4 animate-[fadeIn_0.3s_ease-out]">
            <div className="inline-flex items-center justify-center p-4 rounded-full bg-red-950/80 border-2 border-red-500 shadow-[0_0_30px_rgba(239,68,68,0.8)] animate-bounce">
              <AlertTriangle className="w-12 h-12 text-red-400" />
            </div>
            <div className="space-y-2">
              <span className="text-red-500 font-tech font-bold text-xs tracking-[0.3em] uppercase block animate-pulse">
                CRITICAL SECURITY WARNING
              </span>
              <h2 className="font-tech text-2xl md:text-3xl font-extrabold text-red-400 uppercase tracking-widest">
                SYSTEM INSTABILITY DETECTED
              </h2>
              <p className="text-xs text-red-300/80">FLOOR INTEGRITY COMPROMISED // OVERLOAD IN SECTOR ALPHA</p>
            </div>
          </div>
        )}

        {step === 'COLLAPSE' && (
          <div className="space-y-4 animate-[shake_0.1s_infinite]">
            <div className="inline-flex items-center justify-center p-4 rounded-full bg-red-950/80 border-2 border-red-400 shadow-[0_0_40px_rgba(255,26,26,0.8)]">
              <ArrowDown className="w-12 h-12 text-red-300 animate-bounce" />
            </div>
            <div className="space-y-2">
              <h2 className="font-tech text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-white to-red-400 uppercase tracking-widest">
                FLOOR COLLAPSING!
              </h2>
              <p className="text-xs text-red-300 tracking-wider">RETRACTING STRUCTURE // PREPARE FOR IMPACT</p>
            </div>
          </div>
        )}

        {step === 'DESCENDING' && (
          <div className="space-y-4 animate-[fadeIn_0.5s_ease-out]">
            <div className="w-16 h-16 mx-auto rounded-full border-2 border-red-400 border-t-transparent animate-spin" />
            <h3 className="font-tech text-3xl font-bold text-red-300 tracking-[0.4em] uppercase animate-pulse">
              DESCENDING...
            </h3>
            <p className="text-xs text-slate-400">TRANSITING TO LOWER FACILITY LEVELS</p>
          </div>
        )}

        {step === 'ZONE_REVEAL' && (
          <div className="space-y-4 animate-[fadeIn_0.8s_ease-out]">
            <div className="inline-flex items-center justify-center p-3 rounded-xl bg-red-950/60 border border-red-400/40 text-red-300">
              <ShieldAlert className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <span className="text-xs text-red-400 font-tech font-bold tracking-[0.3em] block">LOCATION IDENTIFIED</span>
              <h2 className="font-tech text-3xl md:text-4xl font-extrabold text-slate-100 uppercase tracking-widest">
                LOWER FACILITY LEVEL
              </h2>
              <p className="font-tech text-lg font-bold text-red-400 tracking-wider">ACCESS ZONE 01 — BOREWELL VAULT</p>
            </div>
            <div className="pt-4 flex items-center justify-center gap-2 text-xs text-rose-400">
              <Zap className="w-4 h-4 animate-pulse" />
              <span>LOCK 01 CHAMBER DETECTED AHEAD</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
