import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Swords, Sparkles, ShieldCheck, Award } from 'lucide-react';

interface WeaponUnlockRewardProps {
  weaponName: string;
  weaponDescription?: string;
  explanation?: string;
  xpReward: number;
  levelNumber: number;
  onComplete: () => void;
}

/**
 * Displays "WEAPON UNLOCKED" confirmation after solving the level's bonus question,
 * then automatically transitions into the combat cinematic.
 */
export const WeaponUnlockReward: React.FC<WeaponUnlockRewardProps> = ({
  weaponName,
  weaponDescription,
  explanation,
  xpReward,
  levelNumber,
  onComplete,
}) => {
  const hasContinuedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    hasContinuedRef.current = false;
    const timer = setTimeout(() => {
      if (!hasContinuedRef.current) {
        hasContinuedRef.current = true;
        onCompleteRef.current();
      }
    }, 2200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="max-w-xl mx-auto w-full p-6 sm:p-8 rounded-2xl bg-[#0d0000]/95 border-2 border-amber-400 text-center space-y-5 shadow-[0_0_70px_rgba(245,158,11,0.5)] select-none relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-600 via-amber-400 to-red-600 animate-pulse" />

      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-950/60 border border-amber-400/50 text-amber-300 text-xs font-mono tracking-widest uppercase">
        <Sparkles className="w-4 h-4 text-amber-300 animate-bounce" /> LEVEL 0{levelNumber} BONUS CLEARED
      </div>

      <div className="mx-auto w-20 h-20 rounded-2xl bg-gradient-to-br from-red-950 to-amber-950/70 border-2 border-amber-400 flex items-center justify-center shadow-[0_0_35px_rgba(245,158,11,0.6)] animate-pulse">
        <Swords className="w-10 h-10 text-amber-300" />
      </div>

      <div className="space-y-1">
        <h2 className="font-tech text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-white to-red-400 uppercase tracking-widest">
          WEAPON UNLOCKED
        </h2>
        <div className="font-tech text-lg font-bold text-amber-300 tracking-wider uppercase">
          {weaponName}
        </div>
        {weaponDescription && (
          <p className="text-xs text-slate-300 max-w-md mx-auto">{weaponDescription}</p>
        )}
      </div>

      <div className="p-4 rounded-xl bg-[#140000] border border-red-600/30 text-xs font-mono text-slate-200 space-y-2 text-left">
        <div className="flex items-center justify-between border-b border-red-950 pb-1.5">
          <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
            <Award className="w-4 h-4" /> +{xpReward} XP AWARDED
          </span>
          <span className="flex items-center gap-1 text-amber-300 font-bold">
            <ShieldCheck className="w-4 h-4" /> EQUIPPED FOR COMBAT
          </span>
        </div>
        {explanation && (
          <div className="text-slate-300 text-[11px] leading-relaxed">
            <span className="text-red-400 font-bold block mb-0.5 font-tech">SOLUTION:</span>
            {explanation}
          </div>
        )}
      </div>

      <div className="text-xs font-tech text-red-300 tracking-widest uppercase animate-pulse">
        INITIATING COMBAT SEQUENCE...
      </div>
    </motion.div>
  );
};
