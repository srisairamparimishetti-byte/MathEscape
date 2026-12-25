import React, { useState, useEffect } from 'react';
import { Sigma, Layers, ShieldCheck, Zap } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { FuturisticButton } from '../ui/FuturisticButton';
import { OFFICIAL_LEVEL_TOPICS } from '../../data/levelConfig';

interface Level03IntroCinematicProps {
  onComplete: () => void;
}

export const Level03IntroCinematic: React.FC<Level03IntroCinematicProps> = ({ onComplete }) => {
  const { playSound } = useGame();
  const [step, setStep] = useState<'ANALYTICAL_CORE' | 'SCANNING' | 'HYPOTHESIS_LOADED' | 'BEGIN'>('ANALYTICAL_CORE');

  useEffect(() => {
    playSound('facility_scan');

    const t1 = setTimeout(() => {
      setStep('SCANNING');
      playSound('hover');
    }, 1800);

    const t2 = setTimeout(() => {
      setStep('HYPOTHESIS_LOADED');
      playSound('lock_tick');
    }, 3600);

    const t3 = setTimeout(() => {
      setStep('BEGIN');
      playSound('access_granted');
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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#03071b] overflow-hidden select-none font-mono">
      {/* Background Floating Hypothesis TeX Symbols & Data Streams */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(15,23,42,0.85)_0%,rgba(3,7,27,0.98)_85%)]" />

        {/* Floating TeX Symbols */}
        {['H₀', 'H₁', 'μ', 'α', 'p', 'Z', 't'].map((sym, idx) => (
          <div
            key={idx}
            className="absolute text-red-400/30 font-code font-bold text-xl md:text-3xl animate-[float_4s_ease-in-out_infinite]"
            style={{
              top: `${12 + (idx * 11)}%`,
              left: `${8 + (idx * 13)}%`,
              animationDelay: `${idx * 0.4}s`,
            }}
          >
            {sym}
          </div>
        ))}
      </div>

      {/* Skip Button */}
      <div className="absolute top-6 right-6 z-20">
        <FuturisticButton variant="outline" size="sm" onClick={onComplete}>
          SKIP INTRO ➔
        </FuturisticButton>
      </div>

      {/* Cinematic Text Content */}
      <div className="relative z-10 text-center max-w-2xl px-6 space-y-6">
        {step === 'ANALYTICAL_CORE' && (
          <div className="space-y-4 animate-[fadeIn_0.5s_ease-out]">
            <span className="text-red-400 font-tech font-bold text-xs tracking-[0.3em] uppercase block">
              {OFFICIAL_LEVEL_TOPICS[3].levelLabel}
            </span>
            <h1 className="font-tech text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-300 via-white to-rose-300 uppercase tracking-widest">
              {OFFICIAL_LEVEL_TOPICS[3].name}
            </h1>
            <p className="text-xs text-slate-400 italic font-sans">"WHEN DATA CHALLENGES ASSUMPTIONS."</p>
          </div>
        )}

        {step === 'SCANNING' && (
          <div className="space-y-4 animate-[fadeIn_0.4s_ease-out]">
            <div className="inline-flex items-center justify-center p-4 rounded-full bg-red-950/80 border-2 border-red-400 shadow-[0_0_30px_rgba(255,26,26,0.6)] animate-pulse">
              <Sigma className="w-10 h-10 text-red-300" />
            </div>
            <div className="space-y-1">
              <h2 className="font-tech text-2xl font-extrabold text-red-300 uppercase tracking-widest">
                SCANNING SENSOR VARIANCE
              </h2>
              <p className="text-xs text-slate-300">ESTABLISHING NULL & ALTERNATIVE HYPOTHESIS BOUNDARIES</p>
            </div>
          </div>
        )}

        {step === 'HYPOTHESIS_LOADED' && (
          <div className="space-y-4 animate-[fadeIn_0.4s_ease-out]">
            <div className="inline-flex items-center justify-center p-4 rounded-full bg-red-950/80 border-2 border-red-400 shadow-[0_0_30px_rgba(255,26,26,0.6)]">
              <Layers className="w-10 h-10 text-red-300 animate-spin" />
            </div>
            <div className="space-y-1">
              <h2 className="font-tech text-2xl font-extrabold text-red-300 uppercase tracking-widest">
                NULL HYPOTHESIS H₀ LOADED
              </h2>
              <p className="text-xs text-red-200">EVALUATE SIGNIFICANCE THRESHOLDS TO TRIGGER OVERRIDE LEVERS</p>
            </div>
          </div>
        )}

        {step === 'BEGIN' && (
          <div className="space-y-4 animate-[fadeIn_0.6s_ease-out]">
            <div className="inline-flex items-center justify-center p-3 rounded-xl bg-red-950/60 border border-red-400 text-rose-300">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <span className="text-xs text-rose-400 font-tech font-bold tracking-[0.3em] block">SECURITY CHALLENGE 01 READY</span>
              <h2 className="font-tech text-3xl font-extrabold text-white uppercase tracking-widest">
                HYPOTHESIS SYSTEM ONLINE
              </h2>
            </div>
            <div className="pt-4 flex items-center justify-center gap-2 text-xs text-red-300">
              <Zap className="w-4 h-4 animate-pulse text-red-400" />
              <span>COMMENCING CHALLENGE 01: TEST TYPE ANALYSIS</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
