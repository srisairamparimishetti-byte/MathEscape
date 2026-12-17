import React, { useState } from 'react';
import { CheckCircle2, XCircle, Skull, ArrowRight } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { GlassPanel } from '../ui/GlassPanel';
import { FuturisticButton } from '../ui/FuturisticButton';

interface DealConfirmationModalProps {
  onAccept: () => void;
}

export const DealConfirmationModal: React.FC<DealConfirmationModalProps> = ({ onAccept }) => {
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
      {/* Sci-Fi Red Glow background */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(220,38,38,0.3)_0%,rgba(5,0,0,0.95)_80%)]" />

      <GlassPanel
        title="SECURITY DEAL // ZONE 04 OVERRIDE"
        subtitle="ENEMY OPERATIVE TRANSMISSION RECEIVED"
        glowColor="red"
        className="w-full max-w-xl text-center space-y-6 relative z-10 animate-[fadeIn_0.4s_ease-out]"
      >
        <div className="mx-auto w-20 h-20 rounded-full bg-red-950/80 border-2 border-red-500 flex items-center justify-center shadow-[0_0_40px_rgba(220,38,38,0.7)] animate-pulse">
          <Skull className="w-10 h-10 text-red-400" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-tech font-bold text-amber-400 uppercase tracking-widest block">
            CRITICAL CHOICE REQUIRED
          </span>
          <h2 className="font-tech text-2xl md:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-white to-amber-300 uppercase tracking-wider">
            ARE YOU AGREEING WITH THIS DEAL?
          </h2>
          <p className="text-xs text-slate-300 max-w-md mx-auto">
            An enemy shadow operative has blocked Lock 04. To bypass their security grid, you must accept their challenge and eliminate 10 telemetry targets in the Enemy Arena.
          </p>
        </div>

        {/* Rejection Warning Banner */}
        {hasRejected && (
          <div className="p-3.5 rounded-xl bg-red-950/90 border-2 border-red-500 text-red-300 text-xs font-bold text-center space-y-2 animate-bounce">
            <div className="flex items-center justify-center gap-2 text-rose-400 font-tech uppercase">
              <XCircle className="w-4 h-4" /> DEAL DECLINED // ACCESS BLOCKED
            </div>
            <p className="text-[11px] font-mono text-slate-200 font-normal">
              You cannot escape Zone 04 without accepting the enemy challenge! Please reconsider and accept the deal to continue.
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
            YES, I ACCEPT
          </FuturisticButton>

          <FuturisticButton
            variant="danger"
            size="lg"
            onClick={handleNoClick}
            icon={<XCircle className="w-5 h-5 text-red-300" />}
            className="w-full sm:w-auto min-w-[160px]"
          >
            NO, DECLINE
          </FuturisticButton>
        </div>

        {hasRejected && (
          <div className="pt-1">
            <button
              type="button"
              onClick={handleYesClick}
              className="text-xs text-amber-400 hover:text-amber-300 underline font-tech font-bold flex items-center justify-center gap-1 mx-auto"
            >
              <span>RECONSIDER &amp; ACCEPT ENEMY DEAL</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </GlassPanel>
    </div>
  );
};
