import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Volume2 } from 'lucide-react';
import { enableFullscreen } from '../../utils/fullscreenHelper';
import { pausePreloader, resumePreloader } from '../../utils/videoPreloader';
import { audioManager } from '../../utils/audioManager';
import { CinematicAudioBoost } from '../../utils/cinematicAudioBoost';
import { useGame } from '../../context/GameContext';
import { CinematicControlOverlay } from '../ui/CinematicControlOverlay';

interface CombatCinematicPlayerProps {
  playlist: string[];
  eventKey?: string;
  label?: string;
  audioBoostDbBySource?: Readonly<Record<string, number>>;
  onComplete: () => void;
}

/**
 * Unified fullscreen combat cinematic player.
 * Plays one or more videos consecutively once, preserving the video and its timing.
 * Original audio is used, with opt-in loudness correction for quiet exports.
 * Prevents duplicate listeners, looping, remount restarts, and duplicate completion callbacks.
 */
export const CombatCinematicPlayer: React.FC<CombatCinematicPlayerProps> = ({
  playlist,
  eventKey,
  label = 'PLAY COMBAT CINEMATIC',
  onComplete,
  audioBoostDbBySource,
}) => {
  const { hasPlayedCinematic, markCinematicPlayed } = useGame();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const audioBoostRef = useRef<CinematicAudioBoost | null>(null);
  const hasCompletedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const isMutedRef = useRef(false);
  const [needsUserGesture, setNeedsUserGesture] = useState(false);

  onCompleteRef.current = onComplete;
  const currentSrc = playlist[currentIndex];
  const audioBoostDb = audioBoostDbBySource?.[currentSrc];

  const finishAll = useCallback(() => {
    if (hasCompletedRef.current) return;
    hasCompletedRef.current = true;

    const video = videoRef.current;
    if (video) {
      video.pause();
      audioBoostRef.current?.disconnect(video);
    }

    if (eventKey) {
      markCinematicPlayed(eventKey);
    }

    audioManager.setCinematicActive(false);
    resumePreloader();
    onCompleteRef.current();
  }, [eventKey, markCinematicPlayed]);

  const attemptPlay = useCallback(async (isCancelled?: () => boolean) => {
    const video = videoRef.current;
    if (!video || hasCompletedRef.current) return;

    enableFullscreen();
    try {
      video.muted = isMutedRef.current;
      video.volume = 1;

      // Only the calibrated clips opt in. Resume the audio context in the
      // same user gesture as play(), without waiting before calling play().
      let context: AudioContext | null = null;
      if (audioBoostDb !== undefined) {
        if (!audioBoostRef.current) audioBoostRef.current = new CinematicAudioBoost();
        context = audioBoostRef.current.prepare(video, audioBoostDb, isMutedRef.current);
      }
      const resume = context && context.state !== 'running'
        ? context.resume().catch(() => {})
        : Promise.resolve();
      await video.play();
      if (context && !isMutedRef.current) {
        await Promise.race([resume, new Promise<void>((resolve) => setTimeout(resolve, 250))]);
      }
      if (isCancelled?.() || videoRef.current !== video || hasCompletedRef.current) return;
      if (context && !isMutedRef.current && context.state !== 'running') {
        video.pause();
        setNeedsUserGesture(true);
        return;
      }
      setNeedsUserGesture(false);
    } catch (err) {
      if (isCancelled?.() || videoRef.current !== video || hasCompletedRef.current) return;
      if (err instanceof DOMException && err.name === 'AbortError') return;
      setNeedsUserGesture(true);
    }
  }, [audioBoostDb]);

  useEffect(() => {
    if (eventKey && hasPlayedCinematic(eventKey)) {
      finishAll();
      return;
    }

    if (!currentSrc) {
      finishAll();
      return;
    }

    let cancelled = false;
    setNeedsUserGesture(false);

    pausePreloader();
    audioManager.setCinematicActive(true);
    enableFullscreen();

    const video = videoRef.current;
    if (!video) return;

    const handleEnded = () => {
      if (cancelled) return;
      if (currentIndex < playlist.length - 1) {
        setCurrentIndex((prev) => prev + 1);
      } else {
        finishAll();
      }
    };

    video.addEventListener('ended', handleEnded);
    attemptPlay(() => cancelled);

    return () => {
      cancelled = true;
      video.removeEventListener('ended', handleEnded);
      video.pause();
      audioBoostRef.current?.disconnect(video);
    };
  }, [currentSrc, currentIndex, playlist.length, eventKey, hasPlayedCinematic, finishAll, attemptPlay]);

  useEffect(() => {
    return () => {
      audioBoostRef.current?.disposeLater();
      audioManager.setCinematicActive(false);
      resumePreloader();
    };
  }, []);

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    isMutedRef.current = nextMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
    }
    audioBoostRef.current?.setMuted(nextMuted);
    if (!nextMuted && audioBoostDb !== undefined) void attemptPlay();
  };

  return (
    <div
      className="fixed inset-0 z-[99999] bg-black w-screen h-screen m-0 p-0 overflow-hidden select-none flex items-center justify-center font-mono"
      style={{ width: '100vw', height: '100vh' }}
    >
      <video
        key={currentSrc}
        ref={videoRef}
        src={currentSrc}
        playsInline
        autoPlay={audioBoostDb === undefined}
        loop={false}
        muted={isMuted}
        preload="auto"
        className="w-full h-full object-contain pointer-events-none"
      />

      {needsUserGesture && (
        <button
          type="button"
          onClick={() => attemptPlay()}
          className="absolute z-[100002] px-6 py-4 rounded-xl bg-red-700 hover:bg-red-600 text-white font-tech font-bold text-sm uppercase tracking-widest border border-red-400 shadow-[0_0_30px_rgba(220,38,38,0.8)] flex items-center gap-3 cursor-pointer transition-transform active:scale-95"
        >
          <Volume2 className="w-5 h-5" />
          <span>{label}</span>
        </button>
      )}

      <CinematicControlOverlay
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
        onSkip={finishAll}
      />
    </div>
  );
};
