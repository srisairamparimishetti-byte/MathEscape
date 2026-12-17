import React, { useEffect } from 'react';
import { ShieldAlert, ChevronRight } from 'lucide-react';
import { FuturisticButton } from './FuturisticButton';
import { audioManager } from '../../utils/audioManager';

interface CinematicOverlayProps {
  title?: string;
  message: string;
  type?: 'intro' | 'escape' | 'alert';
  onContinue?: () => void;
}

export const CinematicOverlay: React.FC<CinematicOverlayProps> = ({
  title = 'FACILITY LOG BROADCAST',
  message,
  type = 'intro',
  onContinue,
}) => {
  useEffect(() => {
    audioManager.playSound(type === 'alert' ? 'alarm' : 'facility_scan');
  }, [type]);

  const borderColors = {
    intro: 'border-red-600/60 text-red-300 shadow-[0_0_40px_rgba(255,26,26,0.5)]',
    escape: 'border-red-500/50 text-rose-300 shadow-[0_0_40px_rgba(255,26,26,0.4)]',
    alert: 'border-red-500/80 text-red-400 shadow-[0_0_45px_rgba(255,26,26,0.7)]',
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-between pointer-events-auto bg-black/90 backdrop-blur-lg select-none">
      {/* Top Letterbox Bar */}
      <div className="h-16 md:h-24 bg-black border-b border-red-900/40 flex items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <ShieldAlert className="w-6 h-6 text-red-400 animate-pulse" />
          <span className="font-tech text-xs md:text-sm font-bold tracking-widest text-red-400">
            SYSTEM EVENT // {type.toUpperCase()}
          </span>
        </div>
        <div className="font-code text-xs text-red-400/80">FACILITY STATUS: CLASSIFIED</div>
      </div>

      {/* Main Cinematic Broadcast Panel */}
      <div className={`max-w-3xl mx-auto p-6 md:p-8 rounded-2xl bg-[#0d0000]/95 border-2 ${borderColors[type]} my-auto text-center space-y-6`}>
        <div className="inline-block px-3 py-1 rounded bg-[#180000] border border-current text-xs font-tech tracking-widest uppercase">
          {title}
        </div>

        <p className="font-mono text-lg md:text-2xl text-slate-100 leading-relaxed font-semibold">
          "{message}"
        </p>

        {onContinue && (
          <div className="pt-4 flex justify-center">
            <FuturisticButton
              variant={type === 'escape' ? 'success' : type === 'alert' ? 'danger' : 'cyan'}
              size="lg"
              onClick={onContinue}
              icon={<ChevronRight className="w-5 h-5" />}
            >
              PROCEED TO INTERFACE
            </FuturisticButton>
          </div>
        )}
      </div>

      {/* Bottom Letterbox Bar */}
      <div className="h-16 md:h-24 bg-black border-t border-red-900/40 flex items-center justify-between px-6">
        <div className="text-xs font-mono text-red-400/80">LATENCY: 0ms // ENCRYPTION: 4096-BIT</div>
        <div className="text-xs font-mono text-red-400/60">PRESS BUTTON TO CONTINUE</div>
      </div>
    </div>
  );
};
