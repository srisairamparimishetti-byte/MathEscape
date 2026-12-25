import React, { useRef, useState, useEffect } from 'react';
import { enableFullscreen } from '../../utils/fullscreenHelper';
import { pausePreloader, resumePreloader } from '../../utils/videoPreloader';
import { audioManager } from '../../utils/audioManager';
import { CinematicControlOverlay } from '../ui/CinematicControlOverlay';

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
  const [currentVideoIdx, setCurrentVideoIdx] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const activeVideoRef = useRef<HTMLVideoElement | null>(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    let cancelled = false;
    pausePreloader();
    audioManager.setCinematicActive(true);
    enableFullscreen();

    const activeVideo = activeVideoRef.current;
    if (!activeVideo) return;

    const playActive = async () => {
      try {
        activeVideo.muted = false;
        await activeVideo.play();
      } catch (err) {
        if (cancelled) return;
        if (err instanceof DOMException && err.name === 'AbortError') return;
        try {
          activeVideo.muted = true;
          setIsMuted(true);
          await activeVideo.play();
        } catch (err2) {
          console.error('Play error:', err2);
        }
      }
    };

    playActive();

    return () => {
      cancelled = true;
      activeVideo.pause();
      audioManager.setCinematicActive(false);
      resumePreloader();
    };
  }, [currentVideoIdx]);

  const handleVideoEnded = () => {
    if (currentVideoIdx < VIDEO_PLAYLIST.length - 1) {
      setCurrentVideoIdx((prev) => prev + 1);
    } else {
      onCompleteRef.current();
    }
  };

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (activeVideoRef.current) {
      activeVideoRef.current.muted = nextMuted;
    }
  };

  return (
    <div
      onClick={() => enableFullscreen()}
      className="fixed inset-0 z-[99999] bg-black w-screen h-screen m-0 p-0 overflow-hidden select-none flex items-center justify-center font-mono"
      style={{ width: '100vw', height: '100vh', top: 0, left: 0, right: 0, bottom: 0 }}
    >
      <video
        key={VIDEO_PLAYLIST[currentVideoIdx]}
        ref={activeVideoRef}
        playsInline
        autoPlay
        loop={false}
        muted={isMuted}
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

      <CinematicControlOverlay
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
        onSkip={() => onCompleteRef.current()}
      />
    </div>
  );
};
