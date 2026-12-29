import React from 'react';
import { Shield, ChevronRight, Lock, Unlock, Zap, Layers, CheckCircle2 } from 'lucide-react';
import { DifficultyConfig } from '../../types/game';
import { useGame } from '../../context/GameContext';
import { audioManager } from '../../utils/audioManager';

interface MissionStationConsoleProps {
  station: DifficultyConfig;
  isSelected?: boolean;
  onSelect: (station: DifficultyConfig) => void;
  onHover?: () => void;
  index: number;
}

export const MissionStationConsole: React.FC<MissionStationConsoleProps> = ({
  station,
  isSelected = false,
  onSelect,
  onHover,
  index: _index,
}) => {
  const { state } = useGame();
  const isCompleted = Boolean(state.player.completedDifficulties?.includes(station.id));

  const handleMouseEnter = () => {
    audioManager.playSound('hover');
    onHover?.();
  };

  const handleClick = () => {
    audioManager.playSound('click');
    onSelect(station);
  };

  const themeStyles = {
    green: {
      border: 'border-rift-600/40 hover:border-rift-400',
      glow: 'hover:shadow-[0_0_30px_rgb(var(--rift-glow)/0.4)]',
      text: 'text-rift-400',
      badge: 'bg-rift-950/80 text-rift-300 border-rift-600/40',
      activeBg: 'bg-rift-950/40',
      accentBg: 'bg-rift-500',
    },
    blue: {
      border: 'border-rift-600/40 hover:border-rift-400',
      glow: 'hover:shadow-[0_0_30px_rgba(56,189,248,0.4)]',
      text: 'text-rift-300',
      badge: 'bg-rift-950/80 text-rift-200 border-rift-600/40',
      activeBg: 'bg-rift-950/40',
      accentBg: 'bg-rift-500',
    },
    violet: {
      border: 'border-rift-600/40 hover:border-purple-400',
      glow: 'hover:shadow-[0_0_30px_rgba(192,38,211,0.4)]',
      text: 'text-purple-300',
      badge: 'bg-rift-950/80 text-purple-200 border-rift-600/40',
      activeBg: 'bg-rift-950/40',
      accentBg: 'bg-purple-500',
    },
    red: {
      border: 'border-rift-500/60 hover:border-rift-400',
      glow: 'hover:shadow-[0_0_35px_rgb(var(--rift-glow)/0.6)]',
      text: 'text-rift-400',
      badge: 'bg-rift-950 text-rift-200 border-rift-500/60',
      activeBg: 'bg-rift-900/40',
      accentBg: 'bg-rift-600',
    },
  };

  const theme = themeStyles[station.colorTheme];

  // Instant Floating Animation (0s delay for all cards so they render immediately)
  const floatDelayStyle = {
    animationDelay: '0s',
  };

  // Pure Animated Video Cards mapping for all difficulty stations
  const videoMap: Record<string, string> = {
    ROOKIE: '/ROOKIE-LOBBY-CARD.mp4',
    INTERMEDIATE: '/INTERMEDIATE-LOBBY-CARD.mp4',
    ADVANCED: '/ADVANCED-LOBBY-CARD.mp4',
    EXPERT: '/EXPERT-LOBBY-CARD.mp4',
  };

  const videoSrc = videoMap[station.id];

  if (videoSrc) {
    return (
      <div
        onMouseEnter={handleMouseEnter}
        onClick={handleClick}
        style={floatDelayStyle}
        className={`
          relative group rounded-2xl transition-all duration-300 cursor-pointer select-none
          overflow-hidden animate-float-slow w-full aspect-[16/9.2] flex items-center justify-center transform-gpu will-change-transform
          bg-rift-panel border-2 border-rift-900/50 hover:border-rift-500 shadow-[0_0_20px_rgba(0,0,0,0.9)]
          ${isSelected ? 'shadow-[0_0_45px_rgb(var(--rift-glow)/0.6)] border-rift-500 ring-2 ring-rift-500' : ''}
        `}
      >
        {/* Instant Sci-Fi Background Glow so card renders immediately */}
        <div className="absolute inset-0 bg-gradient-to-br from-rift-950/70 via-black to-rift-950/50 z-0 pointer-events-none" />

        {/* Sci-Fi Corner Brackets */}
        <span className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-rift-500/80 z-20 group-hover:border-white transition-colors" />
        <span className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-rift-500/80 z-20 group-hover:border-white transition-colors" />
        <span className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-rift-500/80 z-20 group-hover:border-white transition-colors" />
        <span className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-rift-500/80 z-20 group-hover:border-white transition-colors" />

        <video
          src={videoSrc}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          disablePictureInPicture
          disableRemotePlayback
          controlsList="nodownload nofootbar noremoteplayback"
          className="mission-card-preview w-full h-full object-cover rounded-2xl pointer-events-none relative z-10"
        />

        {/* Solid Black Opaque Bottom-Right Mask Covering Watermarks */}
        <div className="absolute bottom-0 right-0 z-30 px-3.5 py-1.5 bg-black border-t-2 border-l-2 border-rift-500 rounded-tl-xl shadow-[0_0_20px_rgba(0,0,0,1)] flex items-center gap-1.5 font-mono text-[9px] font-bold text-rift-400 uppercase tracking-widest pointer-events-none">
          <span className="w-1.5 h-1.5 rounded-full bg-rift-500 animate-ping" />
          <span>STATISTICAL PREVIEW // SECURE</span>
        </div>

        {/* Shimmer sweep line */}
        <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out pointer-events-none z-20" />
      </div>
    );
  }

  return (
    <div
      onMouseEnter={handleMouseEnter}
      onClick={handleClick}
      style={floatDelayStyle}
      className={`
        relative group rounded-2xl p-6 transition-all duration-300 backdrop-blur-xl border cursor-pointer select-none
        bg-rift-panel/85 overflow-hidden animate-float-slow
        ${theme.border}
        ${theme.glow}
        ${isSelected ? 'ring-2 ring-rift-500 scale-105 shadow-[0_0_45px_rgb(var(--rift-glow)/0.6)]' : 'hover:-translate-y-2'}
      `}
    >
      {/* Sci-Fi Corner Markers */}
      <span className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-current opacity-60 group-hover:opacity-100 transition-opacity z-10" />
      <span className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-current opacity-60 group-hover:opacity-100 transition-opacity z-10" />
      <span className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-current opacity-60 group-hover:opacity-100 transition-opacity z-10" />
      <span className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-current opacity-60 group-hover:opacity-100 transition-opacity z-10" />

      {/* Header Bar */}
      <div className="relative z-10 flex items-center justify-between pb-3 border-b border-rift-900/40">
        <div className="flex items-center gap-2">
          <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase border ${theme.badge}`}>
            {station.securityLabel}
          </span>
          <span className="font-code text-xs text-rift-300/80">DIFFICULTY {station.difficultyNumber}</span>
        </div>

        <div className="flex items-center gap-1">
          {isCompleted ? (
            <span className="flex items-center gap-1 text-[10px] font-mono font-bold text-rift-400 bg-rift-950/80 px-2 py-0.5 rounded border border-rift-500/50 shadow-[0_0_10px_rgb(var(--rift-glow)/0.4)]">
              <CheckCircle2 className="w-3.5 h-3.5" /> COMPLETED
            </span>
          ) : station.unlockedByDefault ? (
            <span className="flex items-center gap-1 text-[10px] font-mono font-bold text-rift-400">
              <Unlock className="w-3.5 h-3.5" /> AVAILABLE
            </span>
          ) : (
            <span className="flex items-center gap-1 text-[10px] font-mono font-bold text-slate-500">
              <Lock className="w-3.5 h-3.5" /> RESTRICTED
            </span>
          )}
        </div>
      </div>

      {/* Main Station Title & Subtitle */}
      <div className="relative z-10 my-4 space-y-1">
        <div className="flex items-center justify-between">
          <h3 className={`font-tech text-xl sm:text-2xl font-black uppercase tracking-wider ${theme.text}`}>
            {station.id}
          </h3>
          <span className="font-mono text-xs font-bold text-slate-300">{station.subtitle}</span>
        </div>
        <p className="font-mono text-xs text-slate-300 leading-relaxed min-h-[36px]">
          "{station.description}"
        </p>
      </div>

      {/* Telemetry Stats Summary */}
      <div className="relative z-10 grid grid-cols-2 gap-2 pt-3 border-t border-rift-900/30 font-mono text-[11px]">
        <div className="p-2 rounded bg-rift-raised/80 backdrop-blur-xs border border-rift-900/40 flex items-center justify-between">
          <span className="text-rift-300/80 flex items-center gap-1">
            <Layers className="w-3 h-3 text-rift-400" /> LEVELS:
          </span>
          <span className="font-bold text-slate-200">{station.totalLevels}</span>
        </div>
        <div className="p-2 rounded bg-rift-raised/80 backdrop-blur-xs border border-rift-900/40 flex items-center justify-between">
          <span className="text-rift-300/80 flex items-center gap-1">
            <Zap className="w-3 h-3 text-amber-400" /> LOCKS:
          </span>
          <span className="font-bold text-slate-200">{station.locksCount}</span>
        </div>
      </div>

      {/* Interactive CTA Banner */}
      <div className="relative z-10 mt-4 pt-3 border-t border-rift-950/60 flex items-center justify-between text-xs font-tech font-bold uppercase text-slate-300 group-hover:text-white transition-colors">
        <span className="flex items-center gap-1.5">
          <Shield className={`w-4 h-4 ${theme.text}`} />
          SELECT {station.id} MISSION
        </span>
        <ChevronRight className={`w-4 h-4 group-hover:translate-x-1.5 transition-transform ${theme.text}`} />
      </div>

      {/* Shimmer sweep line */}
      <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out pointer-events-none" />
    </div>
  );
};
