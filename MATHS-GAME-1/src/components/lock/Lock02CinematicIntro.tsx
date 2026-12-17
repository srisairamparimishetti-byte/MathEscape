import React, { useState, useEffect } from 'react';
import { ShieldAlert, Zap, Lock } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { FuturisticButton } from '../ui/FuturisticButton';

interface Lock02CinematicIntroProps {
  onComplete: () => void;
}

export const Lock02CinematicIntro: React.FC<Lock02CinematicIntroProps> = ({ onComplete }) => {
  const { playSound } = useGame();
  const [step, setStep] = useState<'DARKENING' | 'LIGHT_BEAM' | 'LOCK_DETECTED'>('DARKENING');

  useEffect(() => {
    playSound('alarm');

    const t1 = setTimeout(() => {
      setStep('LIGHT_BEAM');
      playSound('facility_scan');
    }, 1800);

    const t2 = setTimeout(() => {
      setStep('LOCK_DETECTED');
      playSound('lock_tick');
    }, 3600);

    const t3 = setTimeout(() => {
      onComplete();
    }, 5400);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onComplete, playSound]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black overflow-hidden select-none font-mono">
      {/* Background Motion & Lighting */}
      <div className="absolute inset-0 pointer-events-none">
        {step === 'DARKENING' && (
          <div className="w-full h-full bg-red-950/20 animate-pulse border-4 border-red-500/20" />
        )}

        {step === 'LIGHT_BEAM' && (
          <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(255,26,26,0.25)_0%,rgba(3,7,18,0.98)_70%)] animate-[fadeIn_0.5s_ease-out]">
            <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_0%,rgba(255,26,26,0.2)_50%,transparent_100%)] bg-[length:100%_30px] animate-[ping_1s_infinite]" />
          </div>
        )}

        {step === 'LOCK_DETECTED' && (
          <div className="w-full h-full bg-gradient-to-t from-slate-950 via-[#050000] to-red-950/40" />
        )}
      </div>

      {/* Skip Button */}
      <div className="absolute top-6 right-6 z-20">
        <FuturisticButton variant="outline" size="sm" onClick={onComplete}>
          SKIP TRANSITION ➔
        </FuturisticButton>
      </div>

      {/* Narrative Card */}
      <div className="relative z-10 text-center max-w-2xl px-6 space-y-6">
        {step === 'DARKENING' && (
          <div className="space-y-4 animate-[fadeIn_0.4s_ease-out]">
            <div className="inline-flex items-center justify-center p-4 rounded-full bg-[#050000]/80 border-2 border-red-400 shadow-[0_0_30px_rgba(255,26,26,0.6)] animate-pulse">
              <Lock className="w-10 h-10 text-red-300" />
            </div>
            <div className="space-y-1">
              <span className="text-red-400 font-tech font-bold text-xs tracking-[0.3em] uppercase block">
                ACCESS ZONE 02
              </span>
              <h2 className="font-tech text-3xl font-extrabold text-white uppercase tracking-widest">
                PROBABILITY CHAMBER DARKENING
              </h2>
              <p className="text-xs text-slate-400">HOLOGRAMS DISENGAGED // NARROW PASSAGE REVEALED</p>
            </div>
          </div>
        )}

        {step === 'LIGHT_BEAM' && (
          <div className="space-y-4 animate-[fadeIn_0.5s_ease-out]">
            <div className="w-16 h-16 mx-auto rounded-full border-2 border-red-400 border-t-transparent animate-spin" />
            <h3 className="font-tech text-2xl font-bold text-red-300 tracking-[0.3em] uppercase animate-pulse">
              APPROACHING CONTAINMENT SECTOR
            </h3>
            <p className="text-xs text-slate-300">SECURITY LOCK DETECTED AHEAD</p>
          </div>
        )}

        {step === 'LOCK_DETECTED' && (
          <div className="space-y-4 animate-[fadeIn_0.6s_ease-out]">
            <div className="inline-flex items-center justify-center p-3 rounded-xl bg-red-950/60 border border-red-400/40 text-red-300">
              <ShieldAlert className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <span className="text-xs text-red-400 font-tech font-bold tracking-[0.3em] block">LOCATION IDENTIFIED</span>
              <h2 className="font-tech text-3xl md:text-4xl font-extrabold text-slate-100 uppercase tracking-widest">
                LOCK 02
              </h2>
              <p className="font-tech text-lg font-bold text-red-400 tracking-wider">PROBABILITY ACCESS DOOR</p>
            </div>
            <div className="pt-2 flex items-center justify-center gap-2 text-xs text-rose-400">
              <Zap className="w-4 h-4 animate-pulse" />
              <span>CONTAINMENT SYSTEM: ACTIVE</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
