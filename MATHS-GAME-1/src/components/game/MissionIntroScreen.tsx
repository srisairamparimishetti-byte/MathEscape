import React, { useState } from 'react';
import { ShieldAlert, ChevronRight, User, Cpu, ArrowLeft } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { GlassPanel } from '../ui/GlassPanel';
import { FuturisticButton } from '../ui/FuturisticButton';
import { StatusBadge } from '../ui/StatusBadge';
import { FacilityTransition } from '../ui/FacilityTransition';
import { DIFFICULTY_CONFIGS } from '../../data/difficultyConfig';

export const MissionIntroScreen: React.FC = () => {
  const { state, startLevel, resetMission, playSound } = useGame();
  const [isTransitioning, setIsTransitioning] = useState(false);

  const difficulty = state.selectedDifficulty ? DIFFICULTY_CONFIGS[state.selectedDifficulty] : DIFFICULTY_CONFIGS.ROOKIE;

  const handleContinue = () => {
    playSound('click');
    playSound('facility_scan');
    setIsTransitioning(true);
  };

  const handleReturnLobby = () => {
    playSound('click');
    resetMission();
  };

  const handleTransitionComplete = () => {
    startLevel(1);
  };

  return (
    <FacilityTransition isActive={isTransitioning} onTransitionComplete={handleTransitionComplete}>
      <div className="relative z-10 min-h-screen w-full flex flex-col justify-between items-center p-4 sm:p-6 select-none bg-[#050000]/75">
        {/* Top Header */}
        <header className="w-full flex items-center justify-between font-mono text-xs text-red-400 border-b border-red-500/20 pb-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-400 animate-ping" />
            <span className="font-tech text-xs font-bold tracking-widest text-slate-200">
              MISSION INITIALIZATION PROTOCOL
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-400">
            <ShieldAlert className="w-4 h-4 text-red-400 animate-pulse" />
            <span>SECURITY: <span className="text-red-300 font-bold">ACTIVE</span></span>
          </div>
        </header>

        {/* Center Panel */}
        <main className="my-auto max-w-2xl w-full">
          <GlassPanel
            title="MISSION INITIALIZATION"
            subtitle={`${difficulty.name} // LEVEL 01 READY`}
            badge={<StatusBadge status={difficulty.securityLabel} variant={difficulty.colorTheme} />}
            glowColor={difficulty.colorTheme}
            className="text-center space-y-6"
          >
            <div className="mx-auto w-16 h-16 rounded-full bg-red-950/60 border-2 border-red-400 flex items-center justify-center shadow-[0_0_30px_rgba(255,26,26,0.4)] animate-pulse">
              <Cpu className="w-8 h-8 text-red-300" />
            </div>

            <div className="space-y-2">
              <h1 className="font-tech text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-white to-rose-400 uppercase tracking-widest">
                {difficulty.name}
              </h1>
              <p className="font-mono text-xs text-red-300 tracking-widest uppercase font-semibold">
                {difficulty.subtitle} — {difficulty.tagline}
              </p>
            </div>

            {/* Operator Card */}
            <div className="p-4 rounded-xl bg-[#050000]/80 border border-red-500/30 text-xs font-mono text-slate-200 space-y-2 text-left">
              <div className="flex items-center justify-between text-red-400 font-bold font-tech border-b border-red-950 pb-2">
                <span className="flex items-center gap-1.5">
                  <User className="w-4 h-4" /> OPERATOR: {state.player.name.toUpperCase()}
                </span>
                <span className="text-rose-400">STATUS: MISSION READY</span>
              </div>

              <p className="text-slate-300 pt-1">
                "{difficulty.description}"
              </p>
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
                onClick={handleContinue}
                icon={<ChevronRight className="w-5 h-5" />}
              >
                CONTINUE TO LEVEL 1
              </FuturisticButton>
            </div>
          </GlassPanel>
        </main>

        {/* Footer */}
        <footer className="w-full flex items-center justify-between font-mono text-[11px] text-slate-400 border-t border-red-500/10 pt-3">
          <div>PROTOCOL // MISSION INIT</div>
          <div className="text-red-400/80 font-bold uppercase">"STATISTICAL ESCAPE PROTOCOL"</div>
          <div>STATUS // STABLE</div>
        </footer>
      </div>
    </FacilityTransition>
  );
};
