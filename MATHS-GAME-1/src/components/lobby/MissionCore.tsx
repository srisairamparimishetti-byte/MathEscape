import React from 'react';
import { Cpu, Activity } from 'lucide-react';

interface MissionCoreProps {
  activeStationId?: string | null;
  onHover?: () => void;
}

const ORBIT_SYMBOLS = ['μ', 'σ', 'z', 'p', 'Σ', 'π'];

export const MissionCore: React.FC<MissionCoreProps> = ({
  activeStationId,
  onHover,
}) => {
  const isHovered = Boolean(activeStationId);

  return (
    <div
      onMouseEnter={onHover}
      className="relative w-44 h-44 md:w-56 md:h-56 mx-auto flex items-center justify-center select-none cursor-pointer group"
    >
      {/* Outer Glow Aura */}
      <div
        className={`
          absolute inset-0 rounded-full transition-all duration-500 blur-xl opacity-40
          ${isHovered ? 'bg-red-500 opacity-75 scale-110' : 'bg-red-600/30'}
        `}
      />

      {/* Outer Rotating Dash Ring */}
      <div
        className={`
          absolute inset-0 rounded-full border-2 border-dashed border-red-500/50
          ${isHovered ? 'animate-[spin_4s_linear_infinite] border-red-400 scale-105' : 'animate-[spin_25s_linear_infinite]'}
          transition-all duration-300
        `}
      />

      {/* Middle Counter-Rotating Tech Ring */}
      <div
        className={`
          absolute inset-3 rounded-full border border-red-800/50 border-t-red-500 border-b-red-500
          ${isHovered ? 'animate-[spin_3s_linear_infinite_reverse]' : 'animate-[spin_18s_linear_infinite_reverse]'}
          transition-all duration-300
        `}
      />

      {/* Orbiting Statistical Symbols */}
      {ORBIT_SYMBOLS.map((sym, idx) => {
        const angle = (idx * 360) / ORBIT_SYMBOLS.length;
        return (
          <div
            key={idx}
            className="absolute inset-0 flex items-center justify-center pointer-events-none animate-[spin_20s_linear_infinite]"
            style={{ transform: `rotate(${angle}deg)` }}
          >
            <span
              className="absolute -top-3 font-code font-bold text-xs text-red-300 drop-shadow-[0_0_8px_#FF1A1A]"
              style={{ transform: `rotate(-${angle}deg)` }}
            >
              {sym}
            </span>
          </div>
        );
      })}

      {/* Inner Pulsing Reactor Core */}
      <div
        className={`
          relative w-28 h-28 md:w-36 md:h-36 rounded-full bg-[#180000]/95 border-2 border-red-500/70 backdrop-blur-md
          flex flex-col items-center justify-center text-center p-3 transition-all duration-300
          shadow-[0_0_35px_rgba(255,26,26,0.5)]
          ${isHovered ? 'border-red-400 shadow-[0_0_60px_rgba(255,26,26,0.9)] scale-105 bg-[#250000]' : 'animate-pulse'}
        `}
      >
        <Cpu className={`w-8 h-8 text-red-300 transition-transform duration-500 ${isHovered ? 'rotate-90 scale-125' : ''}`} />
        
        <h3 className="font-tech text-xs font-black tracking-widest text-slate-100 uppercase mt-1">
          MISSION CORE
        </h3>

        <div className="flex items-center gap-1 text-[9px] font-mono text-red-400 mt-1">
          <Activity className="w-3 h-3 text-red-500 animate-ping" />
          <span>SELECT YOUR MISSION</span>
        </div>

        {/* Shimmer overlay line */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-b from-transparent via-red-400/10 to-transparent animate-scanline pointer-events-none" />
      </div>
    </div>
  );
};
