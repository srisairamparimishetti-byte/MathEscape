import React from 'react';

interface CodeDisplayProps {
  code: string;
  length?: number;
  isUnlocked?: boolean;
  isError?: boolean;
  isShaking?: boolean;
}

export const CodeDisplay: React.FC<CodeDisplayProps> = ({
  code,
  length = 4,
  isUnlocked = false,
  isError = false,
  isShaking = false,
}) => {
  const digits = Array.from({ length }, (_, i) => code[i] || '');

  let statusBorder = 'border-red-600/50 bg-[#050000] shadow-[0_0_25px_rgba(255,26,26,0.35)]';
  let digitColor = 'text-red-300 drop-shadow-[0_0_10px_rgba(255,26,26,0.8)]';

  if (isUnlocked) {
    statusBorder = 'border-red-500/80 bg-red-950/40 shadow-[0_0_30px_rgba(255,26,26,0.5)]';
    digitColor = 'text-rose-400 drop-shadow-[0_0_12px_rgba(255,26,26,0.9)]';
  } else if (isError) {
    statusBorder = 'border-red-500/80 bg-red-950/70 shadow-[0_0_30px_rgba(255,26,26,0.7)]';
    digitColor = 'text-red-400 drop-shadow-[0_0_12px_rgba(255,26,26,0.9)]';
  }

  return (
    <div
      className={`
        relative flex items-center justify-center gap-3 p-4 rounded-xl border-2 transition-all duration-300
        ${statusBorder}
        ${isShaking ? 'animate-[bounce_0.2s_infinite]' : ''}
      `}
    >
      {/* Sci-Fi Scanner Line Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-red-500/10 to-transparent animate-scanline pointer-events-none rounded-xl" />

      {digits.map((digit, index) => {
        const isCurrentActive = index === code.length && !isUnlocked && !isError;
        return (
          <div
            key={index}
            className={`
              w-12 h-16 md:w-14 md:h-20 rounded-lg flex items-center justify-center font-code font-bold text-3xl md:text-4xl border
              bg-[#120000] transition-all duration-200 relative
              ${isCurrentActive ? 'border-red-500 shadow-[0_0_15px_rgba(255,26,26,0.6)] scale-105' : 'border-red-900/40'}
            `}
          >
            {digit ? (
              <span className={digitColor}>{digit}</span>
            ) : isCurrentActive ? (
              <span className="w-3 h-8 bg-red-500/80 animate-pulse rounded" />
            ) : (
              <span className="text-red-900 font-mono text-xl">•</span>
            )}

            {/* Digit Frame Corner Accents */}
            <span className="absolute top-1 left-1 w-1 h-1 bg-red-500/40" />
            <span className="absolute bottom-1 right-1 w-1 h-1 bg-red-500/40" />
          </div>
        );
      })}
    </div>
  );
};
