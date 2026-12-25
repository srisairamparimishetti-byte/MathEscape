import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Play, AlertTriangle } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { audioManager } from '../../utils/audioManager';
import { pausePreloader, resumePreloader } from '../../utils/videoPreloader';
import { CinematicControlOverlay } from '../ui/CinematicControlOverlay';

const SESSION_INTRO_PLAYED_KEY = 'mathrift_intro_played';
const LOGO_DURATION_MS = 2200;
const FADE_OUT_MS = 600;

type IntroStage = 'LOGO' | 'VIDEO';

interface CinematicVideoPlayerProps {
  onComplete: () => void;
}

const CinematicVideoPlayer: React.FC<CinematicVideoPlayerProps> = ({ onComplete }) => {
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    audioManager.setCinematicActive(true);
    const video = videoRef.current;
    if (!video) return;

    video.muted = false;
    if (video.paused) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          setAutoplayBlocked(true);
        });
      }
    }

    return () => {
      if (video && !video.paused) {
        video.pause();
      }
    };
  }, []);

  const handleStartExperience = () => {
    const video = videoRef.current;
    if (!video) return;

    setAutoplayBlocked(false);
    video.muted = false;
    audioManager.setCinematicActive(true);
    video.play().catch(() => {
      setVideoError(true);
    });
  };

  const handleVideoError = () => {
    setAutoplayBlocked(false);
    setVideoError(true);
  };

  return (
    <motion.div
      key="video-stage"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      className="relative w-full h-full bg-black flex items-center justify-center"
    >
      <video
        ref={videoRef}
        src="/mathrift-intro.mp4"
        playsInline
        muted={isMuted}
        preload="auto"
        onEnded={onComplete}
        onError={handleVideoError}
        disablePictureInPicture
        disableRemotePlayback
        controlsList="nodownload nofootbar noremoteplayback"
        className="w-full h-full object-contain pointer-events-none"
      />

      {/* Fallback if browser blocks autoplay with sound */}
      {autoplayBlocked && !videoError && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/85 backdrop-blur-sm px-6 text-center">
          <button
            onClick={handleStartExperience}
            className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-red-600 via-rose-600 to-red-600 hover:from-red-500 hover:to-rose-500 text-white font-tech font-bold text-sm sm:text-base tracking-widest uppercase border border-red-400 shadow-[0_0_30px_rgba(255,26,26,0.7)] flex items-center gap-2.5 cursor-pointer transition-all hover:scale-105 active:scale-95"
          >
            <Play className="w-5 h-5 fill-white" />
            <span>Start Experience</span>
          </button>
        </div>
      )}

      {/* Fallback if video fails to load */}
      {videoError && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/90 px-6 text-center gap-4">
          <AlertTriangle className="w-10 h-10 text-red-400" />
          <p className="font-mono text-sm text-slate-300">
            Unable to load intro video.
          </p>
          <button
            onClick={onComplete}
            className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-tech font-bold text-xs sm:text-sm tracking-widest uppercase border border-red-400 cursor-pointer transition-all"
          >
            Continue to Main Menu
          </button>
        </div>
      )}

      {/* Bottom-right corner overlay covering watermark across all videos */}
      {!videoError && (
        <CinematicControlOverlay
          isMuted={isMuted}
          onToggleMute={() => {
            const nextMuted = !isMuted;
            setIsMuted(nextMuted);
            if (videoRef.current) {
              videoRef.current.muted = nextMuted;
            }
          }}
          onSkip={onComplete}
        />
      )}
    </motion.div>
  );
};

export const IntroVideoScreen: React.FC = () => {
  const { setPhase } = useGame();
  const [stage, setStage] = useState<IntroStage>('LOGO');
  const [isEnding, setIsEnding] = useState(false);
  const isEndingRef = useRef(false);

  const completeIntro = useCallback(() => {
    if (isEndingRef.current) return;
    isEndingRef.current = true;
    setIsEnding(true);

    try {
      sessionStorage.setItem(SESSION_INTRO_PLAYED_KEY, 'true');
    } catch {
      // Ignore storage errors
    }

    audioManager.setCinematicActive(false);

    setTimeout(() => {
      setPhase('LANDING');
    }, FADE_OUT_MS);
  }, [setPhase]);

  // Pause background video preloader while opening sequence is active
  useEffect(() => {
    pausePreloader();
    return () => {
      audioManager.setCinematicActive(false);
      resumePreloader();
    };
  }, []);

  // Step 1: Project logo animation with sound -> Step 2: MATHRIFT cinematic intro
  useEffect(() => {
    if (stage !== 'LOGO') return;

    audioManager.setCinematicActive(false);
    audioManager.playSound('facility_scan');

    const timer = setTimeout(() => {
      setStage('VIDEO');
    }, LOGO_DURATION_MS);

    return () => clearTimeout(timer);
  }, [stage]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: isEnding ? 0 : 1 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      className="fixed inset-0 z-50 w-full h-full bg-black flex items-center justify-center overflow-hidden select-none"
    >
      <AnimatePresence mode="wait">
        {stage === 'LOGO' && (
          <motion.div
            key="logo-stage"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.03 }}
            transition={{ duration: 0.55, ease: 'easeInOut' }}
            className="flex flex-col items-center justify-center px-6 text-center"
          >
            <div className="mb-4 w-20 h-20 rounded-full border-2 border-red-500/60 flex items-center justify-center bg-red-950/50 shadow-[0_0_35px_rgba(255,26,26,0.55)] animate-pulse">
              <Cpu className="w-10 h-10 text-red-300 animate-spin" style={{ animationDuration: '6s' }} />
            </div>
            <div className="flex flex-col items-center justify-center text-center select-none py-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/60 border border-red-500/30 text-red-400 text-xs font-mono tracking-widest uppercase mb-3 shadow-[0_0_10px_rgba(255,26,26,0.2)]">
                <span className="w-2 h-2 rounded-full bg-red-400 animate-ping" />
                SECURE RESEARCH FACILITY // SECTOR 01
              </div>
              <h1 className="font-tech font-black tracking-wider uppercase text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-red-200 to-rose-400 drop-shadow-[0_0_25px_rgba(255,26,26,0.4)] text-4xl md:text-6xl lg:text-7xl">
                LINEAR ALGEBRA{' '}
                <span className="text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.8)]">
                  MATHRIFT
                </span>
              </h1>
              <div className="mt-3 flex items-center justify-center gap-2 md:gap-4 text-xs md:text-sm font-mono tracking-[0.3em] uppercase text-red-300/90 font-semibold">
                <span>THINK.</span>
                <span>SOLVE.</span>
                <span>SURVIVE.</span>
              </div>
            </div>
          </motion.div>
        )}

        {stage === 'VIDEO' && (
          <CinematicVideoPlayer key="cinematic-player" onComplete={completeIntro} />
        )}
      </AnimatePresence>
    </motion.div>
  );
};
