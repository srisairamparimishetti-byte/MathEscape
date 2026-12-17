import React, { useState } from 'react';
import { Key, CheckCircle2, XCircle, ArrowRight } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { GlassPanel } from '../ui/GlassPanel';
import { FuturisticButton } from '../ui/FuturisticButton';

interface FinalCodeConfirmationModalProps {
  onAccept: () => void;
}

export const FinalCodeConfirmationModal: React.FC<FinalCodeConfirmationModalProps> = ({ onAccept }) => {
  const { playSound } = useGame();
  const [hasRejected, setHasRejected] = useState(false);

  const handleNoClick = () => {
    playSound('access_denied');
    setHasRejected(true);
  };

  const handleYesClick = () => {
    playSound('access_granted');
    playSound('facility_scan');
    onAccept();
  };

  return (
    <div className="fixed inset-0 z-[9999] bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 font-mono select-none">
      {/* Sci-Fi Red Ambient Glow */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(220,38,38,0.35)_0%,rgba(5,0,0,0.98)_85%)]" />

      <GlassPanel
        title="MASTER FACILITY OVERRIDE // FINAL ESCAPE"
        subtitle="CIPHER MEMORY VERIFICATION PROTOCOL"
        glowColor="red"
        className="w-full max-w-xl text-center space-y-6 relative z-10 animate-[fadeIn_0.4s_ease-out]"
      >
        <div className="mx-auto w-20 h-20 rounded-full bg-red-950/80 border-2 border-red-500 flex items-center justify-center shadow-[0_0_40px_rgba(220,38,38,0.7)] animate-pulse">
          <Key className="w-10 h-10 text-amber-300" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-tech font-bold text-amber-400 uppercase tracking-widest block">
            MEMORY VERIFICATION REQUIRED
          </span>
          <h2 className="font-tech text-2xl md:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-300 via-white to-amber-300 uppercase tracking-wider">
            IN EACH LEVEL I GAVE YOU A CODE DID YOU REMEMBERED
          </h2>
          <p className="text-xs text-slate-300 max-w-md mx-auto">
            To unlock the final facility escape hatch, you must enter the combined engine codes acquired from Level 1, Level 2, and Level 3.
          </p>
        </div>

        {/* Rejection Warning Banner */}
        {hasRejected && (
          <div className="p-3.5 rounded-xl bg-red-950/90 border-2 border-red-500 text-red-300 text-xs font-bold text-center space-y-2 animate-bounce">
            <div className="flex items-center justify-center gap-2 text-rose-400 font-tech uppercase">
              <XCircle className="w-4 h-4" /> CIPHER MEMORY NOT CONFIRMED
            </div>
            <p className="text-[11px] font-mono text-slate-200 font-normal">
              Recall your engine codes: Level 1 (ROOKIE), Level 2 (MASTER), Level 3 (GREAT). Confirm when ready!
            </p>
          </div>
        )}

        {/* Action Buttons: YES / NO */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
          <FuturisticButton
            variant="success"
            size="lg"
            onClick={handleYesClick}
            icon={<CheckCircle2 className="w-5 h-5 text-emerald-300" />}
            className="w-full sm:w-auto min-w-[160px]"
          >
            YES
          </FuturisticButton>

          <FuturisticButton
            variant="danger"
            size="lg"
            onClick={handleNoClick}
            icon={<XCircle className="w-5 h-5 text-red-300" />}
            className="w-full sm:w-auto min-w-[160px]"
          >
            NO
          </FuturisticButton>
        </div>

        {hasRejected && (
          <div className="pt-1">
            <button
              type="button"
              onClick={handleYesClick}
              className="text-xs text-amber-400 hover:text-amber-300 underline font-tech font-bold flex items-center justify-center gap-1 mx-auto"
            >
              <span>I REMEMBER NOW &amp; ENTER CODE</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </GlassPanel>
    </div>
  );
};
