import React, { useEffect } from 'react';
import { Cpu } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { FuturisticButton } from '../ui/FuturisticButton';
import { OFFICIAL_LEVEL_TOPICS } from '../../data/levelConfig';

interface Level01IntroCinematicProps {
  onComplete: () => void;
}

export const Level01IntroCinematic: React.FC<Level01IntroCinematicProps> = ({ onComplete }) => {
  const { playSound } = useGame();

  useEffect(() => {
    playSound('facility_scan');

    const timer = setTimeout(() => {
      onComplete();
    }, 3200);

    return () => clearTimeout(timer);
  }, [onComplete, playSound]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#050000] overflow-hidden select-none font-mono">
      <div className="absolute inset-0 pointer-events-none">
        <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(153,27,27,0.35)_0%,rgba(5,0,0,0.98)_85%)]" />
      </div>

      <div className="absolute top-6 right-6 z-20">
        <FuturisticButton variant="outline" size="sm" onClick={onComplete}>
          SKIP INTRO ➔
        </FuturisticButton>
      </div>

      <div className="relative z-10 text-center max-w-2xl px-6 space-y-5 animate-[fadeIn_0.5s_ease-out]">
        <div className="mx-auto w-16 h-16 rounded-full bg-red-950/70 border-2 border-red-400 flex items-center justify-center shadow-[0_0_30px_rgba(255,26,26,0.5)] animate-pulse">
          <Cpu className="w-8 h-8 text-red-300" />
        </div>
        <span className="text-red-400 font-tech font-bold text-xs tracking-[0.3em] uppercase block">
          {OFFICIAL_LEVEL_TOPICS[1].levelLabel}
        </span>
        <h1 className="font-tech text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-300 via-white to-rose-300 uppercase tracking-widest">
          {OFFICIAL_LEVEL_TOPICS[1].name}
        </h1>
      </div>
    </div>
  );
};
