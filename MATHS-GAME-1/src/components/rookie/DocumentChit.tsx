import React, { useEffect } from 'react';
import { FileText, ChevronRight, X, Sparkles } from 'lucide-react';
import { audioManager } from '../../utils/audioManager';

interface DocumentChitProps {
  title: string;
  documentNumber?: string;
  isOpen: boolean;
  onInteract: () => void;
  onClose?: () => void;
  children: React.ReactNode;
}

export const DocumentChit: React.FC<DocumentChitProps> = ({
  title,
  documentNumber = 'DOC #01',
  isOpen,
  onInteract,
  onClose,
  children,
}) => {
  // Listen to keyboard 'E' or 'Enter' or 'Space' to open
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen && (e.key === 'e' || e.key === 'E' || e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        audioManager.playSound('click');
        onInteract();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onInteract]);

  return (
    <div className="relative z-30 select-none">
      {!isOpen ? (
        /* Floating Un-opened Document Chit in Room */
        <div
          onClick={() => {
            audioManager.playSound('click');
            onInteract();
          }}
          className="
            mx-auto my-6 p-4 rounded-xl max-w-xs sm:max-w-sm cursor-pointer
            bg-[#150000]/90 border-2 border-red-400 text-red-200 backdrop-blur-md
            shadow-[0_0_25px_rgba(255,26,26,0.4)] hover:shadow-[0_0_40px_rgba(255,26,26,0.8)] hover:scale-105 hover:border-white
            transition-all duration-300 animate-[floatSlow_4s_ease-in-out_infinite] group relative overflow-hidden
          "
        >
          {/* Glowing Edge Pulse */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-red-400/20 to-transparent animate-scanline pointer-events-none" />

          <div className="flex items-center justify-between pb-2 border-b border-red-500/30">
            <span className="font-mono text-[10px] font-bold text-red-400 flex items-center gap-1">
              <FileText className="w-3.5 h-3.5" /> {documentNumber}
            </span>
            <span className="font-code text-[10px] text-amber-300 font-bold animate-pulse">
              PHYSICAL CLUE
            </span>
          </div>

          <div className="my-3 text-center space-y-1">
            <h4 className="font-tech text-sm font-bold tracking-wider text-slate-100 uppercase">
              {title}
            </h4>
            <p className="font-mono text-[11px] text-red-300/80">
              PHYSICAL FACILITY DOCUMENT DETECTED
            </p>
          </div>

          {/* Interaction Prompts */}
          <div className="pt-2 border-t border-red-500/30 flex items-center justify-between text-xs font-tech font-bold text-red-300 group-hover:text-white">
            <span className="hidden sm:inline-block px-2 py-0.5 rounded bg-red-950 border border-red-500/40 text-[10px] font-mono">
              [ E ] INTERACT
            </span>
            <span className="sm:hidden text-[11px]">
              [ TAP TO INTERACT ]
            </span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      ) : (
        /* Open Physical Document Reader Overlay */
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050000]/85 backdrop-blur-md animate-[fadeIn_0.3s_ease-out]">
          <div className="relative w-full max-w-xl rounded-2xl bg-[#120000] border-2 border-red-400/60 p-6 sm:p-8 shadow-[0_0_60px_rgba(255,26,26,0.5)] overflow-hidden space-y-5">
            {/* Top Light Bar */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-400 via-red-400 to-red-400 animate-pulse" />

            {/* Document Header */}
            <div className="flex items-center justify-between pb-3 border-b border-red-500/30">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-red-400 animate-bounce" />
                <span className="font-tech text-xs font-bold tracking-widest text-red-300">
                  FACILITY DOCUMENT // {documentNumber}
                </span>
              </div>
              {onClose && (
                <button
                  onClick={() => {
                    audioManager.playSound('click');
                    onClose();
                  }}
                  className="p-1 rounded-lg border border-red-900/50 text-slate-400 hover:text-white hover:border-red-400"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Document Body */}
            <div className="space-y-4 font-mono text-xs sm:text-sm text-slate-200 leading-relaxed max-h-[60vh] overflow-y-auto pr-1">
              {children}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
