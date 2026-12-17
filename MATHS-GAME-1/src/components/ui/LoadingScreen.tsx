import React, { useEffect, useState } from 'react';
import { Cpu, Terminal } from 'lucide-react';
import { ProgressIndicator } from './ProgressIndicator';

interface LoadingScreenProps {
  onComplete?: () => void;
  title?: string;
}

const BOOT_LOGS = [
  'INITIALIZING QUANTUM COMPUTING MATRIX...',
  'LOADING STATISTICAL DISTRIBUTION MODELS...',
  'ENFORCING FACILITY LOCKDOWN PROTOCOLS...',
  'SYNCHRONIZING TELEMETRY SENSORS...',
  'CALIBRATING Z-SCORE OVERRIDE MODULE...',
  'FACILITY SYSTEMS READY.'
];

export const LoadingScreen: React.FC<LoadingScreenProps> = ({
  onComplete,
  title = 'STATISTICAL RESEARCH FACILITY OS v4.2',
}) => {
  const [progress, setProgress] = useState(0);
  const [currentLogIndex, setCurrentLogIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            onComplete?.();
          }, 400);
          return 100;
        }
        return prev + 5;
      });
    }, 80);

    const logTimer = setInterval(() => {
      setCurrentLogIndex((prev) => (prev < BOOT_LOGS.length - 1 ? prev + 1 : prev));
    }, 300);

    return () => {
      clearInterval(timer);
      clearInterval(logTimer);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050000] text-red-300 p-6 select-none">
      <div className="w-full max-w-md p-8 rounded-2xl bg-[#0d0000] border-2 border-red-600/50 shadow-[0_0_50px_rgba(255,26,26,0.4)] space-y-6 text-center relative overflow-hidden">
        {/* Holographic Pulse Ring */}
        <div className="mx-auto w-20 h-20 rounded-full border-2 border-red-500/60 flex items-center justify-center bg-red-950/50 shadow-[0_0_30px_rgba(255,26,26,0.6)] animate-pulse">
          <Cpu className="w-10 h-10 text-red-300 animate-spin" style={{ animationDuration: '6s' }} />
        </div>

        <div>
          <h2 className="font-tech text-xl font-bold tracking-widest text-slate-100 uppercase">{title}</h2>
          <p className="text-xs font-mono text-red-400/80 mt-1">INITIALIZING FACILITY BOOT SEQUENCE</p>
        </div>

        {/* Diagnostic Terminal Stream */}
        <div className="p-3 rounded-lg bg-black/90 border border-red-600/30 text-left font-code text-xs space-y-1 h-20 overflow-hidden text-red-400">
          <div className="flex items-center gap-1.5 text-red-500/80 pb-1 border-b border-red-900/40">
            <Terminal className="w-3.5 h-3.5" /> SYSTEM LOG DIAGNOSTICS
          </div>
          <p className="animate-pulse">{BOOT_LOGS[currentLogIndex]}</p>
        </div>

        <ProgressIndicator current={progress} total={100} label="SYSTEM BOOT" variant="red" />
      </div>
    </div>
  );
};
