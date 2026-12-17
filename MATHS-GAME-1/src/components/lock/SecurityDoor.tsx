import React from 'react';
import { Lock, Unlock, ShieldCheck } from 'lucide-react';

interface SecurityDoorProps {
  isUnlocked: boolean;
  isUnlocking: boolean;
  title?: string;
  securityLabel?: string;
}

export const SecurityDoor: React.FC<SecurityDoorProps> = ({
  isUnlocked,
  isUnlocking,
  title = 'CENTRAL TENDENCY ACCESS DOOR',
  securityLabel = 'SECURITY LEVEL: ROOKIE',
}) => {
  return (
    <div className="relative w-full max-w-md mx-auto aspect-square flex items-center justify-center select-none">
      {/* Outer Structural Metal Ring & Frame */}
      <div className="absolute inset-0 rounded-full border-4 border-red-900/50/80 bg-[#050000]/90 shadow-[0_0_50px_rgba(0,0,0,0.9)] flex items-center justify-center overflow-hidden">
        {/* Radial Structural Bolts */}
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
          <div
            key={deg}
            className="absolute w-4 h-4 rounded-full bg-[#1a0000] border border-slate-600 shadow-inner"
            style={{
              transform: `rotate(${deg}deg) translate(165px)`,
            }}
          />
        ))}

        {/* Ambient Fog & Radial Glow */}
        <div
          className={`absolute inset-4 rounded-full transition-all duration-1000 ${
            isUnlocked
              ? 'bg-red-500/20 border-2 border-red-400 shadow-[0_0_60px_rgba(255,26,26,0.6)]'
              : isUnlocking
              ? 'bg-amber-500/20 border-2 border-amber-400 shadow-[0_0_50px_rgba(245,158,11,0.5)]'
              : 'bg-[#100000]/90 border-2 border-red-500/30'
          }`}
        />

        {/* Blinding Light Rays when Unlocked */}
        {isUnlocked && (
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-red-400 via-white to-rose-400 opacity-90 animate-pulse blur-md z-30" />
        )}

        {/* Split Door Panels */}
        <div
          className={`absolute inset-8 rounded-full border-2 border-red-900/50 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 transition-transform duration-1000 flex items-center justify-center ${
            isUnlocked ? 'scale-0 opacity-0' : isUnlocking ? 'animate-pulse scale-95' : 'scale-100'
          }`}
        >
          {/* Internal Gear Lines */}
          <div className={`absolute inset-6 rounded-full border border-red-500/20 ${isUnlocking ? 'animate-spin' : ''}`} />
          <div className={`absolute inset-12 rounded-full border border-red-900/50/60 ${isUnlocking ? 'animate-[spin_4s_linear_infinite_reverse]' : ''}`} />

          {/* Center Lock Core Visual */}
          <div className="relative z-10 text-center space-y-2 p-6 rounded-2xl bg-[#050000]/80 border border-red-500/40 backdrop-blur-md">
            <div className="mx-auto w-14 h-14 rounded-full bg-[#100000] border-2 border-red-400 flex items-center justify-center shadow-[0_0_20px_rgba(255,26,26,0.4)]">
              {isUnlocked ? (
                <Unlock className="w-7 h-7 text-rose-400" />
              ) : (
                <Lock className="w-7 h-7 text-red-300" />
              )}
            </div>

            <div className="space-y-0.5">
              <span className="font-tech text-[10px] text-red-400 uppercase tracking-widest block font-bold">
                {securityLabel}
              </span>
              <h3 className="font-tech text-xs font-extrabold text-slate-100 uppercase tracking-wider">
                {title}
              </h3>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#100000] border border-red-950 text-[10px] font-mono">
              <span className={`w-2 h-2 rounded-full ${isUnlocked ? 'bg-red-400 animate-ping' : 'bg-red-500 animate-pulse'}`} />
              <span className={isUnlocked ? 'text-rose-300 font-bold' : 'text-red-400 font-bold'}>
                STATUS: {isUnlocked ? 'UNLOCKED' : isUnlocking ? 'DECRYPTING...' : 'LOCKED'}
              </span>
            </div>
          </div>
        </div>

        {/* Revealed Corridor Text when Unlocked */}
        {isUnlocked && (
          <div className="relative z-40 text-center space-y-2 font-tech">
            <ShieldCheck className="w-12 h-12 text-rose-400 mx-auto animate-bounce" />
            <h3 className="text-xl font-extrabold text-white tracking-widest uppercase">AIRLOCK OPEN</h3>
            <span className="text-xs text-red-300 font-mono block">PROCEED TO LOWER SECTOR 02</span>
          </div>
        )}
      </div>
    </div>
  );
};
