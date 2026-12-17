import React, { useRef, useState, useEffect } from 'react';
import { BarChart3, Award, Zap, X, FastForward } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { enableFullscreen } from '../../utils/fullscreenHelper';
import { pausePreloader, resumePreloader } from '../../utils/videoPreloader';

interface SingleVideoCutsceneScreenProps {
  src: string;
  onComplete: () => void;
  trimEndSeconds?: number;
  trimStartSeconds?: number;
  playbackRate?: number;
}

export const SingleVideoCutsceneScreen: React.FC<SingleVideoCutsceneScreenProps> = ({
  src,
  onComplete,
  trimEndSeconds,
  trimStartSeconds,
  playbackRate,
}) => {
  const { state } = useGame();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [showScoreModal, setShowScoreModal] = useState(false);
  const hasTriggeredCompleteRef = useRef(false);

  useEffect(() => {
    // 1. Immediately pause background downloads to guarantee 100% network & GPU performance for active video
    pausePreloader();
    enableFullscreen();
    hasTriggeredCompleteRef.current = false;

    const video = videoRef.current;
    if (!video) return;

    if (playbackRate) {
      video.playbackRate = playbackRate;
    }

    const safePlay = async () => {
      try {
        if (trimStartSeconds && video.currentTime < trimStartSeconds) {
          video.currentTime = trimStartSeconds;
        }
        video.muted = false;
        if (playbackRate) video.playbackRate = playbackRate;
        await video.play();
      } catch {
        try {
          video.muted = true;
          if (playbackRate) video.playbackRate = playbackRate;
          await video.play();
        } catch (err) {
          console.error('Autoplay error:', err);
        }
      }
    };

    safePlay();

    // 2. Native lightweight timeupdate event listener (zero CPU/rAF overhead)
    const handleTimeUpdate = () => {
      if (video && video.duration && !hasTriggeredCompleteRef.current) {
        if (trimEndSeconds && video.currentTime >= video.duration - trimEndSeconds) {
          hasTriggeredCompleteRef.current = true;
          onComplete();
        }
      }
    };

    const handleEnded = () => {
      if (!hasTriggeredCompleteRef.current) {
        hasTriggeredCompleteRef.current = true;
        onComplete();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') {
        if (!hasTriggeredCompleteRef.current) {
          hasTriggeredCompleteRef.current = true;
          onComplete();
        }
      }
    };

    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('ended', handleEnded);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('ended', handleEnded);
      window.removeEventListener('keydown', handleKeyDown);
      // Resume background preloader only when active video playback completes
      resumePreloader();
    };
  }, [src, onComplete, trimEndSeconds, trimStartSeconds, playbackRate]);

  const handleContainerClick = () => {
    enableFullscreen();
    if (!hasTriggeredCompleteRef.current) {
      hasTriggeredCompleteRef.current = true;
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
      {/* 100% True Fullscreen Native 1080P Video Cutscene with Zero Transform Overheads */}
      <video
        ref={videoRef}
        playsInline
        autoPlay
        preload="auto"
        onLoadedMetadata={() => {
          if (videoRef.current) {
            if (trimStartSeconds && videoRef.current.currentTime < trimStartSeconds) {
              videoRef.current.currentTime = trimStartSeconds;
            }
            if (playbackRate) {
              videoRef.current.playbackRate = playbackRate;
            }
          }
        }}
        className="fixed inset-0 w-full h-full object-cover pointer-events-none"
        style={{
          width: '100vw',
          height: '100vh',
          objectFit: 'cover',
        }}
      >
        <source src={src} type="video/mp4" />
      </video>

      {/* BOTTOM RIGHT CORNER OVERLAY CARD COVERING LOGO WITH COMPACT FOOTPRINT */}
      <div className="absolute bottom-0 right-0 z-[100000] pt-12 sm:pt-14 pb-4 sm:pb-5 px-4 sm:px-5 rounded-tl-2xl bg-black border-t-2 border-l-2 border-red-500 shadow-[0_0_60px_rgba(0,0,0,0.95)] pointer-events-auto min-w-[270px] sm:min-w-[310px] flex flex-col items-center justify-center gap-2 select-none">
        <div className="flex items-center gap-1.5 text-[10px] font-tech font-bold text-red-400 tracking-widest uppercase">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
          <span>STATISTICAL TELEMETRY // SCORE HUD</span>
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

        {/* SKIP BUTTON */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onComplete();
          }}
          className="w-full py-1.5 px-3 rounded-lg bg-red-950/80 hover:bg-red-900 border border-red-500/50 text-[11px] text-red-200 hover:text-white font-mono font-bold tracking-wider flex items-center justify-center gap-1.5 cursor-pointer transition-all hover:scale-[1.02] active:scale-95"
        >
          <span>SKIP CINEMATIC</span>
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
                <span className="text-slate-400">ACTIVE FACILITY ZONE:</span>
                <span className="font-bold text-amber-300 font-tech">LEVEL 0{state.currentLevelIndex || 1}</span>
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


