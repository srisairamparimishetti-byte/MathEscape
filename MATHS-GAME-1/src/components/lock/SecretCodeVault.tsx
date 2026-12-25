import React, { useState } from 'react';
import { Eye, EyeOff, Key, Lock } from 'lucide-react';
import { useGame } from '../../context/GameContext';

interface SecretCodeVaultProps {
  levelNumber: number;
}

/**
 * Displays the ACQUIRED SECRET CODE vault panel on the security keypad.
 * Earned fragments are hidden by default and toggled via REVEAL / HIDE SECRET CODE.
 * Never reveals unearned fragments.
 */
export const SecretCodeVault: React.FC<SecretCodeVaultProps> = ({ levelNumber }) => {
  const { getLevelSecretCode, playSound } = useGame();
  const [isRevealed, setIsRevealed] = useState(false);

  const { fragment1, fragment2, combinedCode } = getLevelSecretCode(levelNumber);
  const hasAnyFragment = Boolean(fragment1 || fragment2);

  const handleToggleReveal = () => {
    playSound('click');
    setIsRevealed((prev) => !prev);
  };

  return (
    <div className="p-3.5 rounded-xl bg-[#0b0000] border border-red-500/40 space-y-2.5 text-left">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-tech font-bold text-red-300 uppercase tracking-wider">
          <Key className="w-4 h-4 text-red-400" />
          <span>ACQUIRED SECRET CODE</span>
        </div>

        <button
          type="button"
          onClick={handleToggleReveal}
          disabled={!hasAnyFragment}
          className="px-3 py-1.5 rounded-lg bg-red-950/80 hover:bg-red-900 border border-red-500/60 text-red-200 hover:text-white font-tech text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer transition-all disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {isRevealed ? (
            <>
              <EyeOff className="w-3.5 h-3.5 text-amber-300" />
              <span>HIDE SECRET CODE</span>
            </>
          ) : (
            <>
              <Eye className="w-3.5 h-3.5 text-red-400" />
              <span>REVEAL SECRET CODE</span>
            </>
          )}
        </button>
      </div>

      <div className="grid grid-cols-3 gap-2 text-center font-code text-xs">
        <div className="p-2 rounded-lg bg-black/80 border border-red-900/60">
          <span className="text-[10px] text-slate-400 font-tech block">FRAGMENT 01</span>
          <span className="font-bold text-amber-300 text-sm">
            {fragment1 ? (isRevealed ? fragment1 : '•••') : <Lock className="w-3.5 h-3.5 mx-auto mt-0.5 text-red-700" />}
          </span>
        </div>

        <div className="p-2 rounded-lg bg-black/80 border border-red-900/60">
          <span className="text-[10px] text-slate-400 font-tech block">FRAGMENT 02</span>
          <span className="font-bold text-amber-300 text-sm">
            {fragment2 ? (isRevealed ? fragment2 : '•••') : <Lock className="w-3.5 h-3.5 mx-auto mt-0.5 text-red-700" />}
          </span>
        </div>

        <div className="p-2 rounded-lg bg-black/80 border border-red-500/40">
          <span className="text-[10px] text-red-400 font-tech block">DOOR CODE</span>
          <span className="font-bold text-white text-sm">
            {combinedCode ? (isRevealed ? combinedCode : '••••••') : 'LOCKED'}
          </span>
        </div>
      </div>
    </div>
  );
};
