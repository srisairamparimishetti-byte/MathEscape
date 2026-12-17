import React from 'react';

interface GameTitleProps {
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
}

export const GameTitle: React.FC<GameTitleProps> = ({
  size = 'md',
  showTagline = true,
}) => {
  const sizeMap = {
    sm: 'text-2xl md:text-3xl',
    md: 'text-3xl md:text-5xl',
    lg: 'text-4xl md:text-6xl lg:text-7xl',
  };

  return (
    <div className="flex flex-col items-center justify-center text-center select-none py-4">
      {/* Facility Sector Status Badge */}
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/60 border border-red-500/30 text-red-400 text-xs font-mono tracking-widest uppercase mb-3 shadow-[0_0_10px_rgba(255,26,26,0.2)]">
        <span className="w-2 h-2 rounded-full bg-red-400 animate-ping" />
        SECURE RESEARCH FACILITY // SECTOR 01
      </div>

      {/* Main Dramatic Title */}
      <h1 className={`font-tech font-black tracking-wider uppercase text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-red-200 to-rose-400 drop-shadow-[0_0_25px_rgba(255,26,26,0.4)] ${sizeMap[size]}`}>
        STATISTICAL <span className="text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.8)]">ESCAPE ROOM</span>
      </h1>

      {/* Dramatic Tagline */}
      {showTagline && (
        <div className="mt-3 flex items-center justify-center gap-2 md:gap-4 text-xs md:text-sm font-mono tracking-[0.3em] uppercase text-red-300/90 font-semibold">
          <span className="hover:text-red-400 transition-colors">THINK</span>
          <span className="text-red-600">•</span>
          <span className="hover:text-red-400 transition-colors">CALCULATE</span>
          <span className="text-red-600">•</span>
          <span className="hover:text-red-400 transition-colors">UNLOCK</span>
          <span className="text-red-600">•</span>
          <span className="hover:text-red-400 transition-colors">ESCAPE</span>
        </div>
      )}
    </div>
  );
};
