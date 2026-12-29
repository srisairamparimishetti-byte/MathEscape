import React from 'react';

interface ConnectingBeamsProps {
  activeStationId?: string | null;
}

export const ConnectingBeams: React.FC<ConnectingBeamsProps> = ({
  activeStationId,
}) => {
  return (
    <svg className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-0">
      <defs>
        <linearGradient id="beam-cyan" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--rift-beam-start)" stopOpacity="0.7" />
          <stop offset="100%" stopColor="var(--rift-beam-end)" stopOpacity="0.2" />
        </linearGradient>
        <linearGradient id="beam-active" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--rift-beam-active-start)" stopOpacity="1" />
          <stop offset="100%" stopColor="var(--rift-beam-active-end)" stopOpacity="0.85" />
        </linearGradient>
      </defs>

      {/* Cross Diagonal Laser Energy Connections */}
      {/* 1st Card (Top Left): ROOKIE */}
      <line
        x1="33%"
        y1="28%"
        x2="50%"
        y2="50%"
        stroke={activeStationId === 'ROOKIE' ? 'url(#beam-active)' : 'url(#beam-cyan)'}
        strokeWidth={activeStationId === 'ROOKIE' ? '3' : '1.5'}
        strokeDasharray={activeStationId === 'ROOKIE' ? 'none' : '4,4'}
        className="transition-all duration-300"
      />
      {/* 2nd Card (Bottom Left): INTERMEDIATE */}
      <line
        x1="33%"
        y1="72%"
        x2="50%"
        y2="50%"
        stroke={activeStationId === 'INTERMEDIATE' ? 'url(#beam-active)' : 'url(#beam-cyan)'}
        strokeWidth={activeStationId === 'INTERMEDIATE' ? '3' : '1.5'}
        strokeDasharray={activeStationId === 'INTERMEDIATE' ? 'none' : '4,4'}
        className="transition-all duration-300"
      />
      {/* 3rd Card (Top Right): ADVANCED */}
      <line
        x1="67%"
        y1="28%"
        x2="50%"
        y2="50%"
        stroke={activeStationId === 'ADVANCED' ? 'url(#beam-active)' : 'url(#beam-cyan)'}
        strokeWidth={activeStationId === 'ADVANCED' ? '3' : '1.5'}
        strokeDasharray={activeStationId === 'ADVANCED' ? 'none' : '4,4'}
        className="transition-all duration-300"
      />
      {/* 4th Card (Bottom Right): EXPERT */}
      <line
        x1="67%"
        y1="72%"
        x2="50%"
        y2="50%"
        stroke={activeStationId === 'EXPERT' ? 'url(#beam-active)' : 'url(#beam-cyan)'}
        strokeWidth={activeStationId === 'EXPERT' ? '3' : '1.5'}
        strokeDasharray={activeStationId === 'EXPERT' ? 'none' : '4,4'}
        className="transition-all duration-300"
      />
    </svg>
  );
};
