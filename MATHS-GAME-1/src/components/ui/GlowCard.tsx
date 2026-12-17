import React from 'react';

interface GlowCardProps {
  children: React.ReactNode;
  active?: boolean;
  className?: string;
  onClick?: () => void;
  glowColor?: string;
}

export const GlowCard: React.FC<GlowCardProps> = ({
  children,
  active = false,
  className = '',
  onClick,
  glowColor = '#FF1A1A',
}) => {
  return (
    <div
      onClick={onClick}
      style={{
        boxShadow: active ? `0 0 25px ${glowColor}50, inset 0 0 15px ${glowColor}25` : 'none',
        borderColor: active ? glowColor : undefined,
      }}
      className={`
        relative overflow-hidden rounded-lg p-5 transition-all duration-300 border
        ${active ? 'bg-[#150000]/90 text-white' : 'bg-[#080000]/80 border-red-900/30 text-red-200/90 hover:border-red-600/60 hover:bg-[#0e0000]/80'}
        ${onClick ? 'cursor-pointer hover:-translate-y-1' : ''}
        ${className}
      `}
    >
      {/* Glow pulse bar at top */}
      {active && (
        <div
          className="absolute top-0 left-0 right-0 h-1 animate-pulse"
          style={{ backgroundColor: glowColor }}
        />
      )}
      {children}
    </div>
  );
};
