import React from 'react';
import { DifficultyTier } from '../../types/game';

interface StatusBadgeProps {
  status?: DifficultyTier | 'LOCKED' | 'UNLOCKED' | 'SOLVED' | 'SYSTEM ONLINE' | string;
  variant?: 'cyan' | 'blue' | 'violet' | 'green' | 'red' | 'amber' | 'primary';
  icon?: React.ReactNode;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status = 'ROOKIE',
  variant,
  icon,
}) => {
  let colorStyle = 'border-red-600/40 text-red-300 bg-red-950/50 shadow-[0_0_12px_rgba(255,26,26,0.3)]';

  if (variant === 'blue' || status === 'INTERMEDIATE') {
    colorStyle = 'border-red-700/50 text-red-200 bg-red-950/60 shadow-[0_0_12px_rgba(192,0,0,0.4)]';
  } else if (variant === 'violet' || status === 'ADVANCED') {
    colorStyle = 'border-red-700/50 text-purple-200 bg-red-950/60 shadow-[0_0_12px_rgba(192,0,0,0.4)]';
  } else if (variant === 'green' || status === 'UNLOCKED' || status === 'SOLVED') {
    colorStyle = 'border-red-500/40 text-rose-300 bg-red-950/40 shadow-[0_0_10px_rgba(255,26,26,0.3)]';
  } else if (variant === 'red' || variant === 'primary' || status === 'LOCKED' || status === 'EXPERT') {
    colorStyle = 'border-red-500/60 text-red-200 bg-red-950/70 shadow-[0_0_15px_rgba(255,26,26,0.5)]';
  } else if (variant === 'amber') {
    colorStyle = 'border-amber-500/40 text-amber-300 bg-amber-950/40 shadow-[0_0_10px_rgba(245,158,11,0.3)]';
  } else {
    colorStyle = 'border-red-600/40 text-red-300 bg-red-950/50 shadow-[0_0_12px_rgba(255,26,26,0.35)]';
  }

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded border text-xs font-mono font-semibold tracking-wider uppercase backdrop-blur-md ${colorStyle}`}>
      {icon && <span>{icon}</span>}
      <span>{status}</span>
    </span>
  );
};
