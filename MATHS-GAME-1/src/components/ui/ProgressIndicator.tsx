import React from 'react';

interface ProgressIndicatorProps {
  current: number;
  total: number;
  label?: string;
  variant?: 'cyan' | 'violet' | 'green' | 'amber' | 'red';
  showPercentage?: boolean;
}

export const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({
  current,
  total,
  label,
  variant = 'cyan',
  showPercentage = true,
}) => {
  const percentage = Math.min(100, Math.max(0, Math.round((current / total) * 100)));

  const colorStyles = {
    cyan: 'bg-red-400 shadow-[0_0_12px_rgba(255,26,26,0.8)]',
    violet: 'bg-red-500 shadow-[0_0_12px_rgba(255,26,26,0.8)]',
    green: 'bg-red-400 shadow-[0_0_12px_rgba(255,26,26,0.8)]',
    amber: 'bg-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.8)]',
    red: 'bg-red-500 shadow-[0_0_12px_rgba(255,26,26,0.9)]',
  };

  return (
    <div className="w-full space-y-1.5 font-mono">
      {(label || showPercentage) && (
        <div className="flex items-center justify-between text-xs tracking-wider text-slate-300">
          {label && <span className="font-tech text-red-300">{label}</span>}
          {showPercentage && <span className="font-code font-semibold">{percentage}%</span>}
        </div>
      )}

      {/* Tech Progress Track */}
      <div className="relative h-2.5 w-full bg-[#100000] rounded-full border border-red-950 overflow-hidden p-0.5">
        <div
          className={`h-full rounded-full transition-all duration-500 ease-out ${colorStyles[variant]}`}
          style={{ width: `${percentage}%` }}
        />
        {/* Shimmer light pass */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-scanline pointer-events-none" />
      </div>
    </div>
  );
};
