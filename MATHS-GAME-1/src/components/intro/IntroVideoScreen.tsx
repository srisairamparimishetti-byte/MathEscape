import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX, FastForward, Sparkles } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { audioManager } from '../../utils/audioManager';
import { pausePreloader, resumePreloader } from '../../utils/videoPreloader';

export const IntroVideoScreen: React.FC = () => {
  const { setPhase } = useGame();
  const [isMuted, setIsMuted] = useState(false);
  const [isEnding, setIsEnding] = useState(false);
  const [progress, setProgress] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    pausePreloader();
    // Attempt auto-play with audio; fallback to muted if browser blocks
    const video = videoRef.current;
    if (video) {
      video.play().catch(() => {
        video.muted = true;
        setIsMuted(true);
        video.play().catch(() => {});
      });
    }

    return () => {
      resumePreloader();
    };
  }, []);

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const current = videoRef.current.currentTime;
      const total = videoRef.current.duration || 1;
      setProgress((current / total) * 100);
    }
  };

  const handleFinishIntro = () => {
    if (isEnding) return;
    setIsEnding(true);
    audioManager.playSound('facility_scan');
    setTimeout(() => {
      setPhase('LANDING');
    }, 600);
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: isEnding ? 0 : 1 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 z-50 w-full h-full bg-black flex items-center justify-center overflow-hidden select-none"
    >
      {/* 1. Ultra-Clear 1080P Master Video Player */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        preload="auto"
        muted={isMuted}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleFinishIntro}
        disablePictureInPicture
        disableRemotePlayback
        controlsList="nodownload nofootbar noremoteplayback"
        className="w-full h-full object-cover pointer-events-none"
      >
        <source src="/INTRO-VIDEO.mp4" type="video/mp4" />
      </video>

      {/* Subtle Vignette Overlay for Sci-Fi Atmosphere */}
      <div className="absolute inset-0 bg-radial-gradient from-transparent via-black/20 to-black/80 pointer-events-none z-10" />

      {/* 2. Top Bar: Facility Telemetry & Audio Toggle */}
      <div className="absolute top-4 left-4 right-4 z-30 flex items-center justify-between pointer-events-auto">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-black/80 border border-red-500/40 text-red-300 font-tech text-xs tracking-wider uppercase backdrop-blur-md shadow-[0_0_15px_rgba(255,26,26,0.3)]">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
          <span>STATISTICAL ESCAPE // SYSTEM PROLOGUE</span>
        </div>

        <button
          onClick={toggleMute}
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-black/80 hover:bg-red-950/80 border border-red-500/40 hover:border-red-400 text-red-300 font-mono text-xs backdrop-blur-md transition-all cursor-pointer shadow-[0_0_15px_rgba(255,26,26,0.2)]"
        >
          {isMuted ? (
            <>
              <VolumeX className="w-4 h-4 text-red-400 animate-pulse" />
              <span className="font-bold text-rose-300">AUDIO: MUTED (CLICK TO UNMUTE)</span>
            </>
          ) : (
            <>
              <Volume2 className="w-4 h-4 text-red-400" />
              <span className="font-bold text-red-300">AUDIO: ACTIVE</span>
            </>
          )}
        </button>
      </div>

      {/* 3. Bottom Right Corner: GEMINI LOGO OVERLAY CONTROL PANEL */}
      <div className="absolute bottom-0 right-0 z-[100000] pt-12 sm:pt-14 pb-4 sm:pb-5 px-4 sm:px-5 rounded-tl-2xl bg-black border-t-2 border-l-2 border-red-500 shadow-[0_0_60px_rgba(0,0,0,0.95)] pointer-events-auto min-w-[270px] sm:min-w-[310px] flex flex-col items-center justify-center gap-2 select-none">
        <div className="flex items-center gap-1.5 text-[10px] font-tech font-bold text-red-400 tracking-widest uppercase">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
          <span>FACILITY ACCESS READY</span>
        </div>

        {/* ENTER FACILITY BUTTON */}
        <button
          onClick={handleFinishIntro}
          className="group w-full py-3 px-5 rounded-xl bg-gradient-to-r from-red-600 via-rose-600 to-red-600 hover:from-red-500 hover:to-rose-500 text-white font-tech font-black text-xs sm:text-sm uppercase tracking-widest shadow-[0_0_25px_rgba(255,26,26,0.8)] border border-red-400 flex items-center justify-center gap-2.5 cursor-pointer transition-all hover:scale-[1.02] active:scale-95"
        >
          <span>ENTER FACILITY</span>
          <FastForward className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
        </button>

        <span className="font-mono text-[9px] text-slate-300 uppercase tracking-widest font-semibold">
          CLICK TO START MISSION
        </span>
      </div>

      {/* 4. Bottom Left Corner: HD Video Status Badge */}
      <div className="absolute bottom-6 left-6 z-30 pointer-events-auto flex items-center gap-2">
        <div className="px-3.5 py-2 rounded-xl bg-black/85 border border-red-500/40 text-red-300 font-mono text-xs backdrop-blur-md shadow-[0_0_15px_rgba(255,26,26,0.2)] flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-red-400 animate-pulse" />
          <span>CRYSTAL HD 1080P // ESCAPE STREAM</span>
        </div>
      </div>

      {/* 5. Bottom Center: Video Timeline Progress Bar */}
      <div className="absolute bottom-2 left-6 right-6 z-30 pointer-events-none">
        <div className="w-full h-1 bg-red-950/60 rounded-full overflow-hidden border border-red-900/30">
          <div
            className="h-full bg-gradient-to-r from-red-600 to-rose-400 transition-all duration-150 ease-linear shadow-[0_0_10px_rgba(255,26,26,0.8)]"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </motion.div>
  );
};
