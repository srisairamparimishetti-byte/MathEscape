import React, { useState } from 'react';
import { BarChart3, Award, Zap, X, FastForward, Volume2, VolumeX } from 'lucide-react';
import { useGame } from '../../context/GameContext';

interface CinematicControlOverlayProps {
  isMuted: boolean;
  onToggleMute: () => void;
  onSkip: () => void;
}

/**
 * Compact bottom-right cinematic control overlay for all gameplay cinematics.
 * Covers the bottom-right video mark area with SCORE DATA & XP, MUTE / UNMUTE, and SKIP CINEMATIC.
 */
export const CinematicControlOverlay: React.FC<CinematicControlOverlayProps> = ({
  isMuted,
  onToggleMute,
  onSkip,
}) => {
  const { state } = useGame();
  const [showScoreModal, setShowScoreModal] = useState(false);

  return (
    <>
      <div
        onClick={(e) => e.stopPropagation()}
        className="absolute bottom-0 right-0 z-[100000] pt-10 sm:pt-12 pb-4 sm:pb-5 px-4 sm:px-5 rounded-tl-2xl bg-black border-t-2 border-l-2 border-red-500 shadow-[0_0_60px_rgba(0,0,0,0.95)] pointer-events-auto min-w-[270px] sm:min-w-[310px] flex flex-col items-center justify-center gap-2 select-none"
      >
        <div className="flex items-center gap-1.5 text-[10px] font-tech font-bold text-red-400 tracking-widest uppercase">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
          <span>MATHEMATICAL TELEMETRY // SCORE HUD</span>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setShowScoreModal(true);
          }}
          className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-red-700 via-rose-600 to-amber-600 hover:from-red-600 hover:to-amber-500 text-white font-tech font-black text-xs uppercase tracking-widest shadow-[0_0_20px_rgba(220,38,38,0.8)] border border-amber-400/80 flex items-center justify-center gap-2 cursor-pointer transition-all duration-200 hover:scale-[1.02] active:scale-95"
        >
          <BarChart3 className="w-4 h-4 text-amber-300 animate-pulse" />
          <span>SCORE DATA & XP</span>
        </button>

        <div className="w-full flex items-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleMute();
            }}
            aria-label={isMuted ? 'Unmute video' : 'Mute video'}
            className="py-1.5 px-3 rounded-lg bg-black hover:bg-red-950/90 border border-red-500/80 shadow-[0_0_12px_rgba(220,38,38,0.5)] text-[11px] text-red-100 hover:text-white font-tech font-bold tracking-wider flex items-center justify-center gap-1.5 cursor-pointer transition-all duration-200 hover:scale-[1.02] active:scale-95"
          >
            {isMuted ? (
              <VolumeX className="w-3.5 h-3.5 text-red-400" />
            ) : (
              <Volume2 className="w-3.5 h-3.5 text-red-400" />
            )}
            <span>{isMuted ? 'UNMUTE' : 'MUTE'}</span>
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSkip();
            }}
            className="flex-1 py-1.5 px-3 rounded-lg bg-red-950/80 hover:bg-red-900 border border-red-500/50 text-[11px] text-red-200 hover:text-white font-tech font-bold tracking-wider flex items-center justify-center gap-1.5 cursor-pointer transition-all duration-200 hover:scale-[1.02] active:scale-95"
          >
            <span>SKIP CINEMATIC</span>
            <FastForward className="w-3.5 h-3.5 text-red-400" />
          </button>
        </div>
      </div>

      {showScoreModal && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="fixed inset-0 z-[100005] bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div className="max-w-md w-full p-6 rounded-2xl bg-[#0a0000] border-2 border-red-500 shadow-[0_0_80px_rgba(220,38,38,0.7)] text-slate-100 font-mono space-y-5 relative select-none">
            <div className="flex items-center justify-between border-b border-red-950 pb-3">
              <div className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-amber-400" />
                <span className="font-tech text-sm font-black text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-white to-amber-300 uppercase tracking-widest">
                  LINEAR ALGEBRA MATHRIFT // SCORE
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowScoreModal(false)}
                className="p-1 rounded-lg bg-red-950/80 border border-red-500/50 text-red-300 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 rounded-xl bg-[#040000] border-2 border-amber-500/60 text-center space-y-1 shadow-[inset_0_0_20px_rgba(245,158,11,0.2)]">
              <span className="text-[10px] text-amber-400 font-tech font-bold uppercase tracking-widest block">
                CURRENT ACCUMULATED XP
              </span>
              <div className="font-tech text-4xl font-black text-white flex items-center justify-center gap-2">
                <Zap className="w-7 h-7 text-amber-400 animate-pulse" />
                <span>{state.player.totalXP}</span>
                <span className="text-lg text-amber-400">XP</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-[#120000] border border-red-500/30 space-y-1">
                <span className="text-[10px] text-slate-400 font-tech block">OPERATIVE NAME</span>
                <strong className="text-red-300 font-tech text-sm uppercase">{state.player.name}</strong>
              </div>
              <div className="p-3 rounded-xl bg-[#120000] border border-red-500/30 space-y-1">
                <span className="text-[10px] text-slate-400 font-tech block">ACTIVE PROTOCOL</span>
                <strong className="text-amber-300 font-tech text-sm uppercase">{state.selectedDifficulty || 'ROOKIE'}</strong>
              </div>
              <div className="p-3 rounded-xl bg-[#120000] border border-red-500/30 space-y-1">
                <span className="text-[10px] text-slate-400 font-tech block">CURRENT LEVEL</span>
                <strong className="text-white font-tech text-sm">LEVEL 0{state.currentLevelIndex || 1} / 04</strong>
              </div>
              <div className="p-3 rounded-xl bg-[#120000] border border-red-500/30 space-y-1">
                <span className="text-[10px] text-slate-400 font-tech block">SOLVED PUZZLES</span>
                <strong className="text-emerald-400 font-tech text-sm">{state.correctAnswersCount} / 12</strong>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-red-950/60 border border-red-500/40 text-[11px] text-red-200 flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-400 shrink-0" />
              <span>THINK. SOLVE. SURVIVE.</span>
            </div>

            <button
              type="button"
              onClick={() => setShowScoreModal(false)}
              className="w-full py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-tech font-bold text-xs uppercase tracking-widest shadow-[0_0_20px_rgba(220,38,38,0.6)] cursor-pointer transition-all"
            >
              RESUME CINEMATIC
            </button>
          </div>
        </div>
      )}
    </>
  );
};
