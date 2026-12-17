import React from 'react';
import { Layers, ChevronRight, ArrowLeft, ShieldAlert, Zap, AlertCircle } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { GlassPanel } from '../ui/GlassPanel';
import { FuturisticButton } from '../ui/FuturisticButton';
import { StatusBadge } from '../ui/StatusBadge';
import { LEVEL_CONFIGS } from '../../data/levelConfig';
import { DIFFICULTY_CONFIGS } from '../../data/difficultyConfig';
import { DifficultyTier } from '../../types/game';

export const LevelScreen: React.FC = () => {
  const { state, nextLevel, resetMission, playSound } = useGame();

  const currentTier: DifficultyTier = state.selectedDifficulty || 'ROOKIE';
  const levelsForTier = LEVEL_CONFIGS[currentTier];
  const levelIndex = Math.max(1, Math.min(4, state.currentLevelIndex || 1));
  const currentLevel = levelsForTier[levelIndex - 1] || levelsForTier[0];
  const diffConfig = DIFFICULTY_CONFIGS[currentTier];

  const handleNextLevel = () => {
    playSound('click');
    playSound('xp_gain');
    nextLevel();
  };

  const handleReturnLobby = () => {
    playSound('click');
    resetMission();
  };

  return (
    <div className="relative z-10 min-h-screen w-full flex flex-col justify-between items-center p-4 sm:p-6 select-none bg-[#050000]/80">
      {/* Header */}
      <header className="w-full flex items-center justify-between font-mono text-xs text-red-400 border-b border-red-500/20 pb-3">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-red-400 animate-ping" />
          <span className="font-tech text-xs font-bold tracking-widest text-slate-200 uppercase">
            CURRENT MISSION // {diffConfig.name}
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-slate-400">
          <ShieldAlert className="w-4 h-4 text-red-400 animate-pulse" />
          <span>LEVEL: <span className="text-red-300 font-bold">{currentLevel.levelNumber} / 04</span></span>
        </div>
      </header>

      {/* Main Content Card */}
      <main className="my-auto max-w-2xl w-full">
        <GlassPanel
          title={`LEVEL ${currentLevel.levelNumber}: ${currentLevel.name}`}
          subtitle={`CONCEPT: ${currentLevel.concept}`}
          badge={<StatusBadge status={`LEVEL 0${currentLevel.levelNumber}`} variant={diffConfig.colorTheme} />}
          glowColor={diffConfig.colorTheme}
          className="text-center space-y-6"
        >
          <div className="mx-auto w-16 h-16 rounded-full bg-red-950/60 border-2 border-red-400 flex items-center justify-center shadow-[0_0_30px_rgba(255,26,26,0.4)] animate-bounce">
            <Layers className="w-8 h-8 text-red-300" />
          </div>

          <div className="space-y-1">
            <h2 className="font-tech text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-white to-rose-400 uppercase tracking-widest">
              {currentLevel.name}
            </h2>
            <p className="font-mono text-xs text-red-300 font-bold uppercase tracking-widest">
              CONCEPT: {currentLevel.concept}
            </p>
          </div>

          {/* Level Details Card */}
          <div className="p-4 rounded-xl bg-[#050000]/80 border border-red-500/30 text-xs font-mono text-slate-200 space-y-3 text-left">
            <div className="flex items-center justify-between text-red-400 font-bold border-b border-red-950 pb-2">
              <span>ENVIRONMENT: {currentLevel.environment}</span>
              <span className="text-amber-400 flex items-center gap-1">
                <Zap className="w-3.5 h-3.5" /> REWARD: +{currentLevel.xpReward} XP
              </span>
            </div>

            <p className="text-slate-300">
              "{currentLevel.storySnippet}"
            </p>

            <div className="p-2.5 rounded bg-red-950/30 border border-red-500/30 text-red-300 text-center flex items-center justify-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
              <span>STATUS: GAMEPLAY MODULE PENDING (FULL PUZZLES IN PART 6)</span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <FuturisticButton
              variant="outline"
              size="md"
              onClick={handleReturnLobby}
              icon={<ArrowLeft className="w-4 h-4" />}
            >
              RETURN TO LOBBY
            </FuturisticButton>

            <FuturisticButton
              variant="primary"
              size="lg"
              onClick={handleNextLevel}
              icon={<ChevronRight className="w-5 h-5" />}
            >
              {currentLevel.levelNumber < 4 ? `NEXT LEVEL (DEV)` : `COMPLETE MISSION (DEV)`}
            </FuturisticButton>
          </div>
        </GlassPanel>
      </main>

      {/* Footer */}
      <footer className="w-full flex items-center justify-between font-mono text-[11px] text-slate-400 border-t border-red-500/10 pt-3">
        <div>PROTOCOL // LEVEL HUB</div>
        <div className="text-red-400/80 font-bold uppercase">"STATISTICAL ESCAPE PROTOCOL"</div>
        <div>STATUS // STABLE</div>
      </footer>
    </div>
  );
};
