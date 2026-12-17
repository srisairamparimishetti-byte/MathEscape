import React from 'react';

interface GlassPanelProps {
  title?: string;
  subtitle?: string;
  badge?: React.ReactNode;
  headerRight?: React.ReactNode;
  glowColor?: 'cyan' | 'violet' | 'blue' | 'green' | 'red';
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
}

export const GlassPanel: React.FC<GlassPanelProps> = ({
  title,
  subtitle,
  badge,
  headerRight,
  glowColor = 'cyan',
  children,
  className = '',
  hoverEffect = false,
}) => {
  const glowBorders = {
    cyan: 'border-red-600/35 group-hover:border-red-500/70 hover:shadow-[0_0_25px_rgba(255,26,26,0.35)]',
    violet: 'border-red-700/35 group-hover:border-red-600/70 hover:shadow-[0_0_25px_rgba(192,0,0,0.35)]',
    blue: 'border-red-600/35 group-hover:border-red-500/70 hover:shadow-[0_0_25px_rgba(255,26,26,0.35)]',
    green: 'border-red-500/35 group-hover:border-red-500/70 hover:shadow-[0_0_25px_rgba(255,26,26,0.3)]',
    red: 'border-red-500/45 group-hover:border-red-400/80 hover:shadow-[0_0_30px_rgba(255,51,51,0.5)]',
  };

  return (
    <div
      className={`
        relative group rounded-xl backdrop-blur-xl bg-[#0f0000]/85 border
        shadow-[0_8px_32px_0_rgba(0,0,0,0.85)] transition-all duration-300 overflow-hidden
        ${glowBorders[glowColor]}
        ${hoverEffect ? 'hover:-translate-y-1' : ''}
        ${className}
      `}
    >
      {/* Sci-Fi Horror Corner Brackets */}
      <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-red-500/70 rounded-tl-xl pointer-events-none" />
      <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-red-500/70 rounded-tr-xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-red-500/70 rounded-bl-xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-red-500/70 rounded-br-xl pointer-events-none" />

      {/* Header Bar if Title provided */}
      {(title || subtitle || badge || headerRight) && (
        <div className="px-6 py-4 border-b border-red-600/20 flex items-center justify-between gap-4 bg-red-950/30">
          <div className="flex items-center gap-3">
            {badge && <div>{badge}</div>}
            <div>
              {title && <h3 className="font-tech text-base font-bold tracking-wider text-slate-100">{title}</h3>}
              {subtitle && <p className="text-xs text-red-400/90 font-mono mt-0.5">{subtitle}</p>}
            </div>
          </div>
          {headerRight && <div>{headerRight}</div>}
        </div>
      )}

      {/* Panel Body */}
      <div className="p-6">{children}</div>
    </div>
  );
};
