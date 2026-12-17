import React, { useState } from 'react';
import { Terminal, RefreshCw, X } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { ThemeDropdown } from '../ui/ThemeDropdown';

export const DevDebugPanel: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const {
    state,
    setPhase,
    startMission,
    startLevel,
    resetMission,
    resetGameState,
    addXP,
    playSound,
  } = useGame();

  // Show only in development mode
  const isDevMode = (import.meta as unknown as { env?: { DEV?: boolean } }).env?.DEV ?? true;
  if (!isDevMode) {
    return null;
  }

  const handleAction = (action: () => void) => {
    playSound('click');
    action();
  };

  return (
    <div className="fixed bottom-4 left-4 z-50 font-mono text-xs select-none">
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/90 border border-red-500/50 text-rose-400 hover:bg-red-950/60 shadow-[0_0_15px_rgba(255,26,26,0.3)] transition-all cursor-pointer font-bold"
        >
          <Terminal className="w-3.5 h-3.5" /> DEV HUD
        </button>
      ) : (
        <div className="w-80 rounded-xl bg-black/95 border-2 border-red-500/60 p-4 text-rose-400 shadow-[0_0_30px_rgba(255,26,26,0.4)] space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-red-500/30">
            <span className="font-tech text-xs font-bold tracking-wider uppercase flex items-center gap-1.5 text-slate-100">
              <Terminal className="w-4 h-4 text-rose-400" /> GAME ENGINE DEV HUD
            </span>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Live Telemetry Data */}
          <div className="space-y-1 text-[11px] bg-[#050000] p-2.5 rounded border border-red-950">
            <div className="flex justify-between">
              <span className="text-slate-400">PLAYER:</span>
              <span className="text-white font-bold">{state.player.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">GAME PHASE:</span>
              <span className="text-red-300 font-bold">{state.phase}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">DIFFICULTY:</span>
              <span className="text-amber-300 font-bold">{state.selectedDifficulty || 'NONE'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">LEVEL:</span>
              <span className="text-red-300 font-bold">{state.currentLevelIndex} / 4</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">XP / ESCAPES:</span>
              <span className="text-red-300 font-bold">{state.player.totalXP} XP / {state.escapesCount}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">MISSION STATUS:</span>
              <span className="text-rose-400 font-bold">{state.missionStatus}</span>
            </div>
          </div>

          {/* Dev Quick Actions */}
          <div className="space-y-1.5 pt-1">
            <span className="text-[10px] text-slate-400 block font-tech uppercase">NAV ROUTE JUMPS:</span>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                onClick={() => handleAction(() => setPhase('INTRO_VIDEO'))}
                className="p-1.5 rounded bg-[#100000] border border-red-900/50 text-slate-200 hover:border-red-400 hover:text-red-300"
              >
                PLAY INTRO
              </button>
              <button
                onClick={() => handleAction(() => setPhase('LANDING'))}
                className="p-1.5 rounded bg-[#100000] border border-red-900/50 text-slate-200 hover:border-red-400 hover:text-red-300"
              >
                LANDING
              </button>
              <button
                onClick={() => handleAction(() => setPhase('PLAYER_ID'))}
                className="p-1.5 rounded bg-[#100000] border border-red-900/50 text-slate-200 hover:border-red-400 hover:text-red-300"
              >
                PLAYER ID
              </button>
              <button
                onClick={() => handleAction(() => setPhase('LOBBY'))}
                className="p-1.5 rounded bg-[#100000] border border-red-900/50 text-slate-200 hover:border-red-400 hover:text-red-300"
              >
                LOBBY
              </button>
              <ThemeDropdown variant="compact" />
            </div>

            <span className="text-[10px] text-slate-400 block font-tech uppercase pt-1">MISSION TESTS:</span>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                onClick={() => handleAction(() => startMission('ROOKIE'))}
                className="p-1.5 rounded bg-red-950/60 border border-red-500/40 text-rose-300 hover:bg-red-500/20"
              >
                TEST ROOKIE INIT
              </button>
              <button
                onClick={() => handleAction(() => startLevel(1))}
                className="p-1.5 rounded bg-red-950/60 border border-red-500/40 text-red-300 hover:bg-red-500/20"
              >
                TEST LEVEL 1
              </button>
              <button
                onClick={() => handleAction(() => addXP(100, 'DEV BONUS'))}
                className="p-1.5 rounded bg-red-950/60 border border-red-500/40 text-red-300 hover:bg-red-500/20"
              >
                +100 XP
              </button>
              <button
                onClick={() => handleAction(() => resetMission())}
                className="p-1.5 rounded bg-amber-950/60 border border-amber-500/40 text-amber-300 hover:bg-amber-500/20"
              >
                RESET MISSION
              </button>
            </div>

            <button
              onClick={() => handleAction(() => resetGameState())}
              className="w-full mt-2 p-1.5 rounded bg-red-950/80 border border-red-500/60 text-red-300 hover:bg-red-500/30 font-bold flex items-center justify-center gap-1"
            >
              <RefreshCw className="w-3.5 h-3.5" /> FULL CLEAR STATE
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
