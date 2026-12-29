import React, { useEffect, useState } from 'react';
import { Shield, Cpu, Activity } from 'lucide-react';
import { audioManager } from '../../utils/audioManager';

interface FacilityTransitionProps {
  isActive: boolean;
  stationName?: string;
  onTransitionComplete?: () => void;
  children?: React.ReactNode;
}

export const FacilityTransition: React.FC<FacilityTransitionProps> = ({
  isActive,
  stationName = 'ROOKIE FACILITY',
  onTransitionComplete,
  children,
}) => {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('INITIALIZING FACILITY PROTOCOL...');

  useEffect(() => {
    if (isActive) {
      audioManager.playSound('facility_scan');
      setProgress(0);
      setStatusText('INITIALIZING FACILITY PROTOCOL...');

      const startTime = Date.now();
      const duration = 3000; // 3.0 Seconds Loading Duration

      const interval = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const currentProgress = Math.min(Math.floor((elapsed / duration) * 100), 100);
        setProgress(currentProgress);

        if (elapsed < 1000) {
          setStatusText(`INITIALIZING ${stationName.toUpperCase()} PROTOCOL...`);
        } else if (elapsed < 2000) {
          setStatusText('LOADING STATISTICAL PUZZLES & SECURITY LOCKS...');
        } else if (elapsed < 2800) {
          setStatusText('FACILITY BREACH AUTHORIZED // ENTERING LEVEL 01');
        }

        if (elapsed >= duration) {
          clearInterval(interval);
          onTransitionComplete?.();
        }
      }, 30);

      return () => clearInterval(interval);
    } else {
      setProgress(0);
    }
  }, [isActive, stationName, onTransitionComplete]);

  if (!isActive) return <>{children}</>;

  return (
    <div className="relative w-full h-full">
      {/* Underlying Content (Faded) */}
      <div className="opacity-0 pointer-events-none">{children}</div>

      {/* 3-Second High-Tech Sci-Fi Loading Screen Overlay */}
      <div className="fixed inset-0 z-50 bg-rift-background flex flex-col items-center justify-center p-6 select-none overflow-hidden">
        {/* Ambient Red Radial Background Glow */}
        <div className="absolute inset-0 bg-radial-gradient from-rift-950/40 via-black to-black pointer-events-none" />

        {/* Central Spinning Reactor Core */}
        <div className="relative z-10 mb-8 flex items-center justify-center">
          {/* Outer Rotating Dash Ring */}
          <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-full border-2 border-dashed border-rift-500/60 animate-[spin_4s_linear_infinite]" />

          {/* Middle Counter-Rotating Tech Ring */}
          <div className="absolute w-32 h-32 sm:w-40 sm:h-40 rounded-full border border-rift-700/50 border-t-rift-500 border-b-rift-500 animate-[spin_2s_linear_infinite_reverse]" />

          {/* Inner Pulsing Core */}
          <div className="absolute w-24 h-24 sm:w-30 sm:h-30 rounded-full bg-rift-raised border-2 border-rift-500 shadow-[0_0_40px_rgb(var(--rift-glow)/0.8)] flex flex-col items-center justify-center text-center p-3 animate-pulse">
            <Cpu className="w-8 h-8 text-rift-400 animate-spin" style={{ animationDuration: '6s' }} />
            <span className="font-tech text-[10px] font-black text-rift-300 uppercase mt-1 tracking-wider">
              LOADING
            </span>
          </div>
        </div>

        {/* Loading Header Info */}
        <div className="relative z-10 text-center max-w-lg w-full space-y-2 mb-6 font-mono">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rift-950/80 border border-rift-500/40 text-rift-300 text-xs font-bold uppercase shadow-[0_0_15px_rgb(var(--rift-glow)/0.3)]">
            <Shield className="w-3.5 h-3.5 text-rift-400 animate-pulse" />
            <span>SECURITY LEVEL 01 // LOADING IN PROGRESS</span>
          </div>

          <h2 className="font-tech text-2xl sm:text-3xl font-black text-slate-100 uppercase tracking-widest pt-1">
            {stationName}
          </h2>

          <p className="text-xs text-rift-400 font-bold tracking-wider h-5 flex items-center justify-center gap-2">
            <Activity className="w-3.5 h-3.5 text-rift-400 animate-ping" />
            <span>{statusText}</span>
          </p>
        </div>

        {/* 3-Second Progress Bar Container */}
        <div className="relative z-10 max-w-md w-full space-y-2 font-mono">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="text-rift-300">FACILITY INITIALIZATION</span>
            <span className="text-rift-400 font-tech text-sm">{progress}%</span>
          </div>

          {/* Glowing 3-Second Animated Progress Bar */}
          <div className="w-full h-3 rounded-full bg-black/90 border border-rift-500/50 overflow-hidden p-0.5 shadow-[0_0_20px_rgb(var(--rift-glow)/0.4)]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-rift-600 via-rift-500 to-rift-400 transition-all duration-75 ease-out shadow-[0_0_15px_rgb(var(--rift-glow)/0.9)]"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Dynamic Step Checklist */}
          <div className="grid grid-cols-3 gap-2 pt-3 text-[10px] text-center">
            <div className={`p-1.5 rounded border transition-colors ${progress >= 33 ? 'border-rift-500/60 bg-rift-950/60 text-rift-300' : 'border-rift-950/40 text-slate-600'}`}>
              <span>01. PARAMETERS</span>
            </div>
            <div className={`p-1.5 rounded border transition-colors ${progress >= 66 ? 'border-rift-500/60 bg-rift-950/60 text-rift-300' : 'border-rift-950/40 text-slate-600'}`}>
              <span>02. PUZZLES</span>
            </div>
            <div className={`p-1.5 rounded border transition-colors ${progress >= 99 ? 'border-rift-500/60 bg-rift-950/60 text-rift-300 font-bold' : 'border-rift-950/40 text-slate-600'}`}>
              <span>03. AUTHORIZED</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
