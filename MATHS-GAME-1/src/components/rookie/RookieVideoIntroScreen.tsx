import React, { useRef, useState, useEffect } from 'react';
import { BarChart3, Award, Zap, X, FastForward } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { enableFullscreen } from '../../utils/fullscreenHelper';
import { pausePreloader, resumePreloader } from '../../utils/videoPreloader';

interface RookieVideoIntroScreenProps {
  onComplete: () => void;
}

const VIDEO_PLAYLIST = [
  '/VIDEO-01.mp4',
  '/VIDEO-02.mp4',
  '/VIDEO-03.mp4',
  '/VIDEO-04.mp4'
];

export const RookieVideoIntroScreen: React.FC<RookieVideoIntroScreenProps> = ({ onComplete }) => {
  const { state } = useGame();
  const [currentVideoIdx, setCurrentVideoIdx] = useState(0);
  const [showScoreModal, setShowScoreModal] = useState(false);
  const activeVideoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    // 1. Immediately pause background downloads to guarantee 100% bandwidth & decoder resources for active playback
    pausePreloader();
    enableFullscreen();

    const activeVideo = activeVideoRef.current;
    if (!activeVideo) return;

    const playActive = async () => {
      try {
        activeVideo.muted = false;
        await activeVideo.play();
      } catch {
        try {
          activeVideo.muted = true;
          await activeVideo.play();
        } catch (err) {
          console.error('Play error:', err);
        }
      }
    };

    playActive();

    return () => {
      resumePreloader();
    };
  }, [currentVideoIdx]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') {
        if (currentVideoIdx < VIDEO_PLAYLIST.length - 1) {
          setCurrentVideoIdx((prev) => prev + 1);
        } else {
          onComplete();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentVideoIdx, onComplete]);

  const handleVideoEnded = () => {
    if (currentVideoIdx < VIDEO_PLAYLIST.length - 1) {
      setCurrentVideoIdx((prev) => prev + 1);
    } else {
      onComplete();
    }
  };

  const handleContainerClick = () => {
    enableFullscreen();
    if (currentVideoIdx < VIDEO_PLAYLIST.length - 1) {
      setCurrentVideoIdx((prev) => prev + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div
      onClick={handleContainerClick}
      className="fixed inset-0 z-[99999] bg-black w-screen h-screen m-0 p-0 overflow-hidden select-none cursor-pointer flex items-center justify-center font-mono"
      style={{ width: '100vw', height: '100vh', top: 0, left: 0, right: 0, bottom: 0 }}
      title="Click anywhere to proceed"
    >
      {/* Active 1080P Video Stream Only - Zero Concurrent Decoder Overhead */}
      <video
        key={VIDEO_PLAYLIST[currentVideoIdx]}
        ref={activeVideoRef}
        playsInline
        autoPlay
        preload="auto"
        onEnded={handleVideoEnded}
        className="fixed inset-0 w-full h-full object-cover pointer-events-none z-30"
        style={{
          width: '100vw',
          height: '100vh',
          objectFit: 'cover',
        }}
      >
        <source src={VIDEO_PLAYLIST[currentVideoIdx]} type="video/mp4" />
      </video>

      {/* BOTTOM RIGHT CORNER OVERLAY CARD COVERING LOGO WITH COMPACT FOOTPRINT */}
      <div className="absolute bottom-0 right-0 z-[100000] pt-12 sm:pt-14 pb-4 sm:pb-5 px-4 sm:px-5 rounded-tl-2xl bg-black border-t-2 border-l-2 border-red-500 shadow-[0_0_60px_rgba(0,0,0,0.95)] pointer-events-auto min-w-[270px] sm:min-w-[310px] flex flex-col items-center justify-center gap-2 select-none">
        <div className="flex items-center gap-1.5 text-[10px] font-tech font-bold text-red-400 tracking-widest uppercase">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
          <span>STATISTICAL TELEMETRY // STREAM ({currentVideoIdx + 1}/4)</span>
        </div>

        {/* SCORE DATA BUTTON */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setShowScoreModal(true);
          }}
          className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-red-700 via-rose-600 to-amber-600 hover:from-red-600 hover:to-amber-500 text-white font-tech font-black text-xs uppercase tracking-widest shadow-[0_0_20px_rgba(220,38,38,0.8)] border border-amber-400/80 flex items-center justify-center gap-2 cursor-pointer transition-all hover:scale-[1.02] active:scale-95"
        >
          <BarChart3 className="w-4 h-4 text-amber-300 animate-pulse" />
          <span>SCORE DATA & XP</span>
        </button>

        {/* NEXT/START BUTTON */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleContainerClick();
          }}
          className="w-full py-1.5 px-3 rounded-lg bg-red-950/80 hover:bg-red-900 border border-red-500/50 text-[11px] text-red-200 hover:text-white font-mono font-bold tracking-wider flex items-center justify-center gap-1.5 cursor-pointer transition-all hover:scale-[1.02] active:scale-95"
        >
          <span>{currentVideoIdx < VIDEO_PLAYLIST.length - 1 ? 'NEXT INTRO CINEMATIC' : 'START MISSION'}</span>
          <FastForward className="w-3.5 h-3.5 text-red-400" />
        </button>
      </div>

      {/* SCORE DATA TELEMETRY POPUP MODAL */}
      {showScoreModal && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="fixed inset-0 z-[100005] bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div className="max-w-md w-full p-6 rounded-2xl bg-[#0a0000] border-2 border-red-500 shadow-[0_0_80px_rgba(220,38,38,0.7)] text-slate-100 font-mono space-y-5 relative select-none">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-red-950 pb-3">
              <div className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-amber-400" />
                <span className="font-tech text-sm font-black text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-white to-amber-300 uppercase tracking-widest">
                  AGENT SCORE & TELEMETRY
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

            {/* Live Score Display Badge */}
            <div className="p-4 rounded-xl bg-[#040000] border-2 border-amber-500/60 text-center space-y-1 shadow-[inset_0_0_20px_rgba(245,158,11,0.2)]">
              <span className="text-[10px] text-amber-400 font-tech font-bold uppercase tracking-widest block">
                TOTAL ACQUIRED SCORE XP
              </span>
              <div className="font-tech text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-white to-amber-500 tracking-wider">
                {state.player.totalXP.toLocaleString()} XP
              </div>
              <div className="text-[11px] text-emerald-400 font-bold flex items-center justify-center gap-1 pt-1">
                <Award className="w-4 h-4 text-emerald-400" /> CADET RESEARCHER RANK ACTIVE
              </div>
            </div>

            {/* Mission Telemetry Details Grid */}
            <div className="space-y-2 text-xs">
              <div className="p-3 rounded-lg bg-[#120000] border border-red-500/30 flex items-center justify-between">
                <span className="text-slate-400">AGENT CALLSIGN:</span>
                <span className="font-bold text-slate-100 font-tech">{state.player.name || 'CADET RESEARCHER'}</span>
              </div>

              <div className="p-3 rounded-lg bg-[#120000] border border-red-500/30 flex items-center justify-between">
                <span className="text-slate-400">DIFFICULTY PROTOCOL:</span>
                <span className="font-bold text-red-400 font-tech">{state.selectedDifficulty || 'ROOKIE'}</span>
              </div>

              <div className="p-3 rounded-lg bg-[#120000] border border-red-500/30 flex items-center justify-between">
                <span className="text-slate-400">ACTIVE INTRO STREAM:</span>
                <span className="font-bold text-amber-300 font-tech">PART 0{currentVideoIdx + 1} / 04</span>
              </div>

              <div className="p-3 rounded-lg bg-[#120000] border border-red-500/30 flex items-center justify-between">
                <span className="text-slate-400">CODE FRAGMENTS SECURED:</span>
                <span className="font-bold text-emerald-400 flex items-center gap-1 font-tech">
                  <Zap className="w-3.5 h-3.5" /> {state.codeFragments.length} FRAGMENTS
                </span>
              </div>
            </div>

            {/* Footer Buttons */}
            <div className="pt-2 flex justify-center">
              <button
                type="button"
                onClick={() => setShowScoreModal(false)}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 text-white font-tech font-bold text-xs uppercase tracking-widest border border-red-400 shadow-[0_0_20px_rgba(220,38,38,0.6)] cursor-pointer hover:scale-[1.02] active:scale-95 transition-all"
              >
                CLOSE SCORE HUD (RESUME CUTSCENE)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};


