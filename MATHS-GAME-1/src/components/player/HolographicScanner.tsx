import React from 'react';
import { UserCheck, ShieldCheck } from 'lucide-react';

interface HolographicScannerProps {
  isScanning?: boolean;
  isVerified?: boolean;
}

export const HolographicScanner: React.FC<HolographicScannerProps> = ({
  isScanning = false,
  isVerified = false,
}) => {
  return (
    <div className="relative w-48 h-48 md:w-56 md:h-56 mx-auto flex items-center justify-center select-none my-4">
      {/* Outer Rotating Dash Ring */}
      <div
        className={`
          absolute inset-0 rounded-full border-2 border-dashed border-red-500/50
          ${isScanning ? 'animate-[spin_2s_linear_infinite] border-red-400' : 'animate-[spin_20s_linear_infinite]'}
          ${isVerified ? 'border-red-400 border-solid shadow-[0_0_30px_rgba(255,26,26,0.5)]' : ''}
        `}
      />

      {/* Middle Counter-Rotating Tech Ring */}
      <div
        className={`
          absolute inset-3 rounded-full border border-red-700/50 border-t-transparent border-b-transparent
          ${isScanning ? 'animate-[spin_1.5s_linear_infinite_reverse] border-red-500' : 'animate-[spin_15s_linear_infinite_reverse]'}
          ${isVerified ? 'border-red-500/60' : ''}
        `}
      />

      {/* Inner High Frequency Glow Circle */}
      <div
        className={`
          absolute inset-8 rounded-full border-2 border-red-500/40 bg-red-950/40 backdrop-blur-sm
          flex items-center justify-center transition-all duration-500
          ${isScanning ? 'scale-105 border-red-400 shadow-[0_0_40px_rgba(255,26,26,0.7)]' : ''}
          ${isVerified ? 'border-red-400 bg-red-950/30 shadow-[0_0_50px_rgba(255,26,26,0.7)]' : ''}
        `}
      >
        {/* Holographic Center Icon / Avatar */}
        {isVerified ? (
          <div className="text-center animate-[bounce_1s_infinite]">
            <ShieldCheck className="w-12 h-12 md:w-14 md:h-14 text-rose-400 mx-auto drop-shadow-[0_0_15px_rgba(255,26,26,0.8)]" />
            <span className="font-tech text-[10px] font-bold tracking-widest text-rose-300 block uppercase mt-1">
              VERIFIED
            </span>
          </div>
        ) : (
          <div className="text-center">
            <UserCheck className={`w-10 h-10 md:w-12 md:h-12 mx-auto ${isScanning ? 'text-red-300 animate-pulse' : 'text-red-400/80'}`} />
            <span className="font-code text-[9px] text-red-400/90 block mt-1">
              {isScanning ? 'SCANNING...' : 'WAITING FOR ID'}
            </span>
          </div>
        )}
      </div>

      {/* Scanning Laser Line Sweep (Only when scanning) */}
      {isScanning && (
        <div className="absolute inset-0 rounded-full overflow-hidden pointer-events-none">
          <div className="w-full h-1 bg-red-400 shadow-[0_0_15px_#FF1A1A] animate-scanline" />
        </div>
      )}

      {/* Decorative Radar Crosshairs */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-30">
        <div className="w-full h-[1px] bg-red-500" />
        <div className="h-full w-[1px] bg-red-500 absolute" />
      </div>
    </div>
  );
};
