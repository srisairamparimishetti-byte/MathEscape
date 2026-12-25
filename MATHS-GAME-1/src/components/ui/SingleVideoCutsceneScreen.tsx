import React, { useRef, useState, useEffect, useCallback } from 'react';
import { enableFullscreen } from '../../utils/fullscreenHelper';
import { pausePreloader, resumePreloader } from '../../utils/videoPreloader';
import { audioManager } from '../../utils/audioManager';
import { useGame } from '../../context/GameContext';
import { CinematicControlOverlay } from './CinematicControlOverlay';

interface SingleVideoCutsceneScreenProps {
  src: string;
  eventKey?: string;
  onComplete: () => void;
  trimEndSeconds?: number;
  trimStartSeconds?: number;
  playbackRate?: number;
}

export const SingleVideoCutsceneScreen: React.FC<SingleVideoCutsceneScreenProps> = ({
  src,
  eventKey,
  onComplete,
  trimEndSeconds,
  trimStartSeconds,
  playbackRate,
}) => {
  const { hasPlayedCinematic, markCinematicPlayed } = useGame();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const hasTriggeredCompleteRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const triggerComplete = useCallback(() => {
    if (hasTriggeredCompleteRef.current) return;
    hasTriggeredCompleteRef.current = true;
    if (eventKey) {
      markCinematicPlayed(eventKey);
    }
    onCompleteRef.current();
  }, [eventKey, markCinematicPlayed]);

  useEffect(() => {
    if (eventKey && hasPlayedCinematic(eventKey)) {
      triggerComplete();
      return;
    }

    let cancelled = false;
    pausePreloader();
    audioManager.setCinematicActive(true);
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
      } catch (err) {
        if (cancelled) return;
        if (err instanceof DOMException && err.name === 'AbortError') return;
        try {
          video.muted = true;
          setIsMuted(true);
          if (playbackRate) video.playbackRate = playbackRate;
          await video.play();
        } catch (err2) {
          console.error('Autoplay error:', err2);
        }
      }
    };

    safePlay();

    const handleTimeUpdate = () => {
      if (cancelled) return;
      if (video && video.duration && !hasTriggeredCompleteRef.current) {
        if (trimEndSeconds && video.currentTime >= video.duration - trimEndSeconds) {
          triggerComplete();
        }
      }
    };

    const handleEnded = () => {
      if (!cancelled) {
        triggerComplete();
      }
    };

    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('ended', handleEnded);

    return () => {
      cancelled = true;
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('ended', handleEnded);
      video.pause();
      audioManager.setCinematicActive(false);
      resumePreloader();
    };
  }, [src, eventKey, trimEndSeconds, trimStartSeconds, playbackRate, hasPlayedCinematic, triggerComplete]);

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
    }
  };

  return (
    <div
      onClick={() => enableFullscreen()}
      className="fixed inset-0 z-[99999] bg-black w-screen h-screen m-0 p-0 overflow-hidden select-none flex items-center justify-center font-mono"
      style={{ width: '100vw', height: '100vh', top: 0, left: 0, right: 0, bottom: 0 }}
    >
      <video
        key={src}
        ref={videoRef}
        playsInline
        autoPlay
        loop={false}
        muted={isMuted}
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

      <CinematicControlOverlay
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
        onSkip={triggerComplete}
      />
    </div>
  );
};
