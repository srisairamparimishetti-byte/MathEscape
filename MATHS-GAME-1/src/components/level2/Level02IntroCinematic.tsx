import React, { useState, useEffect } from 'react';
import { Dices, Layers, ShieldCheck, Zap } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { FuturisticButton } from '../ui/FuturisticButton';
import { OFFICIAL_LEVEL_TOPICS } from '../../data/levelConfig';

interface Level02IntroCinematicProps {
  onComplete: () => void;
}

export const Level02IntroCinematic: React.FC<Level02IntroCinematicProps> = ({ onComplete }) => {
  const { playSound } = useGame();
  const [step, setStep] = useState<'TITLE' | 'SEALING' | 'SYMBOLS' | 'SYSTEM_ONLINE'>('TITLE');

  useEffect(() => {
    playSound('facility_scan');

    const t1 = setTimeout(() => {
      setStep('SEALING');
      playSound('lock_tick');
    }, 1800);

    const t2 = setTimeout(() => {
      setStep('SYMBOLS');
      playSound('hover');
    }, 3600);

    const t3 = setTimeout(() => {
      setStep('SYSTEM_ONLINE');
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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#04081c] overflow-hidden select-none font-mono">
      {/* Background Floating Probability Symbols & Lights */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(15,23,42,0.85)_0%,rgba(4,8,28,0.98)_85%)]" />

        {/* Floating TeX Symbols */}
        {['P(A)', 'P(B)', 'P(A ∩ B)', 'P(A ∪ B)', '1/2', '1/4', '3/10'].map((sym, idx) => (
          <div
            key={idx}
            className="absolute text-red-400/30 font-code font-bold text-lg md:text-2xl animate-[float_4s_ease-in-out_infinite]"
            style={{
              top: `${15 + (idx * 12)}%`,
              left: `${10 + (idx * 13)}%`,
              animationDelay: `${idx * 0.5}s`,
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
        {step === 'TITLE' && (
          <div className="space-y-4 animate-[fadeIn_0.5s_ease-out]">
            <span className="text-red-400 font-tech font-bold text-xs tracking-[0.3em] uppercase block">
              {OFFICIAL_LEVEL_TOPICS[2].levelLabel}
            </span>
            <h1 className="font-tech text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-300 via-white to-rose-300 uppercase tracking-widest">
              {OFFICIAL_LEVEL_TOPICS[2].name}
            </h1>
            <p className="text-xs text-slate-400 italic font-sans">"WHEN CHANCE BECOMES THE KEY."</p>
          </div>
        )}

        {step === 'SEALING' && (
          <div className="space-y-4 animate-[fadeIn_0.4s_ease-out]">
            <div className="inline-flex items-center justify-center p-4 rounded-full bg-red-950/80 border-2 border-red-400 shadow-[0_0_30px_rgba(255,26,26,0.6)] animate-pulse">
              <Layers className="w-10 h-10 text-red-300" />
            </div>
            <div className="space-y-1">
              <h2 className="font-tech text-2xl font-extrabold text-red-300 uppercase tracking-widest">
                DOOR SEALED BEHIND YOU
              </h2>
              <p className="text-xs text-slate-300">ATMOSPHERIC RE-ISOLATION ENGAGED // FREQUENCY GRID ACTIVE</p>
            </div>
          </div>
        )}

        {step === 'SYMBOLS' && (
          <div className="space-y-4 animate-[fadeIn_0.4s_ease-out]">
            <div className="inline-flex items-center justify-center p-4 rounded-full bg-red-950/80 border-2 border-red-400 shadow-[0_0_30px_rgba(255,26,26,0.6)]">
              <Dices className="w-10 h-10 text-red-300 animate-spin" />
            </div>
            <div className="space-y-1">
              <h2 className="font-tech text-2xl font-extrabold text-red-300 uppercase tracking-widest">
                CHANCE SYSTEM INITIALIZED
              </h2>
              <p className="text-xs text-red-200">ONLY ACCURATE PROBABILITY CALCULATIONS GENERATE ACCESS CODES</p>
            </div>
          </div>
        )}

        {step === 'SYSTEM_ONLINE' && (
          <div className="space-y-4 animate-[fadeIn_0.6s_ease-out]">
            <div className="inline-flex items-center justify-center p-3 rounded-xl bg-red-950/60 border border-red-400 text-rose-300">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <span className="text-xs text-rose-400 font-tech font-bold tracking-[0.3em] block">SECURITY CHALLENGE 01 READY</span>
              <h2 className="font-tech text-3xl font-extrabold text-white uppercase tracking-widest">
                PROBABILITY SYSTEM ONLINE
              </h2>
            </div>
            <div className="pt-4 flex items-center justify-center gap-2 text-xs text-red-300">
              <Zap className="w-4 h-4 animate-pulse text-red-400" />
              <span>COMMENCING CHALLENGE 01: COLORED CONTAINER FREQUENCY</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
