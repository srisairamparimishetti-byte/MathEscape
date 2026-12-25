import React from 'react';
import { Layers, RefreshCw, ArrowLeft, AlertCircle, Zap } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { GlassPanel } from '../ui/GlassPanel';
import { FuturisticButton } from '../ui/FuturisticButton';
import { StatusBadge } from '../ui/StatusBadge';
import { OFFICIAL_LEVEL_TOPICS } from '../../data/levelConfig';

interface RookieLevel1PlaceholderProps {
  onReplayIntro: () => void;
}

export const RookieLevel1Placeholder: React.FC<RookieLevel1PlaceholderProps> = ({
  onReplayIntro,
}) => {
  const { state, resetMission, playSound } = useGame();

  const handleReturnLobby = () => {
    playSound('click');
    resetMission();
  };

  return (
    <div className="relative z-10 min-h-screen w-full flex items-center justify-center p-4 select-none bg-[#050000]/85">
      <GlassPanel
        title={`PROTOCOL // ${OFFICIAL_LEVEL_TOPICS[1].levelLabel}`}
        subtitle={OFFICIAL_LEVEL_TOPICS[1].name}
        badge={<StatusBadge status="LEVEL 01" variant="primary" />}
        glowColor="red"
        className="w-full max-w-2xl text-center space-y-6"
      >
        <div className="mx-auto w-16 h-16 rounded-full bg-red-950/60 border-2 border-red-400 flex items-center justify-center shadow-[0_0_30px_rgba(255,26,26,0.4)] animate-bounce">
          <Layers className="w-8 h-8 text-red-300" />
        </div>

        <div className="space-y-1">
          <h2 className="font-tech text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-white to-rose-400 uppercase tracking-widest">
            {OFFICIAL_LEVEL_TOPICS[1].levelLabel}: {OFFICIAL_LEVEL_TOPICS[1].name}
          </h2>
          <p className="font-mono text-xs text-red-300 font-bold uppercase tracking-widest">
            LOCK OVERRIDE PROTOCOL
          </p>
        </div>

        <div className="p-4 rounded-xl bg-[#050000]/80 border border-red-500/30 text-xs font-mono text-slate-200 space-y-3 text-left">
          <div className="flex items-center justify-between text-red-400 font-bold border-b border-red-950 pb-2">
            <span>OPERATOR: {state.player.name.toUpperCase()}</span>
            <span className="text-amber-400 flex items-center gap-1">
              <Zap className="w-3.5 h-3.5" /> REWARD: +150 XP
            </span>
          </div>

          <p className="text-slate-300">
            "You are trapped inside Sector Alpha Telemetry Control. Calculate arithmetic mean and median values from captured sensor data to generate emergency override keycodes."
          </p>

          <div className="p-3 rounded bg-red-950/40 border border-red-500/40 text-red-300 text-center flex items-center justify-center gap-2">
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
            <span>ROOKIE CINEMATIC INTRO COMPLETE. LEVEL 1 PUZZLE ENGINE STARTS IN PART 7.</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <FuturisticButton
            variant="outline"
            size="md"
            onClick={onReplayIntro}
            icon={<RefreshCw className="w-4 h-4" />}
          >
            REPLAY CINEMATIC INTRO
          </FuturisticButton>

          <FuturisticButton
            variant="primary"
            size="md"
            onClick={handleReturnLobby}
            icon={<ArrowLeft className="w-4 h-4" />}
          >
            RETURN TO COMMAND LOBBY
          </FuturisticButton>
        </div>
      </GlassPanel>
    </div>
  );
};
