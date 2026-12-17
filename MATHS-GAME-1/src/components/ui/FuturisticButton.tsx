import React from 'react';
import { audioManager } from '../../utils/audioManager';

interface FuturisticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'cyan' | 'violet' | 'danger' | 'success' | 'outline' | 'primary';
  size?: 'sm' | 'md' | 'lg';
  glow?: boolean;
  icon?: React.ReactNode;
  children: React.ReactNode;
}

export const FuturisticButton: React.FC<FuturisticButtonProps> = ({
  variant = 'cyan',
  size = 'md',
  glow = true,
  icon,
  children,
  className = '',
  onClick,
  onMouseEnter,
  disabled,
  ...props
}) => {
  const handleMouseEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!disabled) {
      audioManager.playSound('hover');
    }
    onMouseEnter?.(e);
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!disabled) {
      audioManager.playSound('click');
    }
    onClick?.(e);
  };

  const sizeClasses = {
    sm: 'px-3 py-1.5 text-xs font-semibold tracking-wider',
    md: 'px-5 py-2.5 text-sm font-bold tracking-wider',
    lg: 'px-7 py-3.5 text-base font-bold tracking-widest',
  };

  const variantClasses = {
    cyan: `bg-red-950/40 border-red-500 text-red-200 hover:bg-red-600/35 hover:text-white ${glow ? 'hover:shadow-[0_0_22px_rgba(255,26,26,0.7)]' : ''}`,
    primary: `bg-red-600 border-red-500 text-white hover:bg-red-700 shadow-[0_0_25px_rgba(255,26,26,0.7)]`,
    violet: `bg-red-900/30 border-red-600 text-red-300 hover:bg-red-800/50 hover:text-white ${glow ? 'hover:shadow-[0_0_22px_rgba(192,0,0,0.7)]' : ''}`,
    danger: `bg-red-600/20 border-red-500 text-red-400 hover:bg-red-600/40 hover:text-white ${glow ? 'hover:shadow-[0_0_25px_rgba(255,51,51,0.8)]' : ''}`,
    success: `bg-red-950/40 border-red-500 text-rose-300 hover:bg-red-600/30 hover:text-white ${glow ? 'hover:shadow-[0_0_20px_rgba(255,26,26,0.6)]' : ''}`,
    outline: `bg-black/60 border-red-800/60 text-red-200/90 hover:border-red-500 hover:text-white ${glow ? 'hover:shadow-[0_0_18px_rgba(255,26,26,0.4)]' : ''}`,
  };

  return (
    <button
      onMouseEnter={handleMouseEnter}
      onClick={handleClick}
      disabled={disabled}
      className={`
        relative group overflow-hidden border font-tech rounded uppercase transition-all duration-200
        flex items-center justify-center gap-2 cursor-pointer select-none
        active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100
        ${sizeClasses[size]}
        ${variantClasses[variant]}
        ${className}
      `}
      {...props}
    >
      {/* Sci-Fi Corner Markers */}
      <span className="absolute top-0 left-0 w-1.5 h-1.5 border-t border-l border-current opacity-70 group-hover:opacity-100" />
      <span className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b border-r border-current opacity-70 group-hover:opacity-100" />

      {/* Internal Shimmer Animation */}
      <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out pointer-events-none" />

      {icon && <span className="text-current">{icon}</span>}
      <span className="relative z-10">{children}</span>
    </button>
  );
};
