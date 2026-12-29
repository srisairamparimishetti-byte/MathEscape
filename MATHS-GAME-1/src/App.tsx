import React from 'react';
import { GameProvider, useGame } from './context/GameContext';
import { GameBackground } from './components/background/GameBackground';
import { LandingPage } from './components/landing/LandingPage';
import { PlayerIdRegistration } from './components/player/PlayerIdRegistration';
import { GameLobby } from './components/lobby/GameLobby';
import { RookieCinematicIntro } from './components/rookie/RookieCinematicIntro';
import { LevelScreen } from './components/game/LevelScreen';
import { PuzzleScreen } from './components/puzzle/PuzzleScreen';
import { LockChamber } from './components/lock/LockChamber';
import { Lock02Chamber } from './components/lock/Lock02Chamber';
import { Lock03Chamber } from './components/lock/Lock03Chamber';
import { Level04Screen } from './components/level4/Level04Screen';
import { RookieMissionComplete } from './components/rookie/RookieMissionComplete';
import { IntroVideoScreen } from './components/intro/IntroVideoScreen';
import { DevDebugPanel } from './components/debug/DevDebugPanel';

const GameContent: React.FC = () => {
  const { state } = useGame();

  return (
    <div className="min-h-screen relative overflow-x-hidden bg-rift-background">
      {/* 60FPS Sci-Fi Canvas Background (Unmounted during full-screen video playback for 100% video performance) */}
      {state.phase !== 'INTRO_VIDEO' && (
        <GameBackground particleDensity={state.particleDensity} showMathSymbols={true} />
      )}

      {/* Main Screen Router */}
      <main className="relative z-10 w-full min-h-screen">
        {state.phase === 'INTRO_VIDEO' && <IntroVideoScreen />}
        {state.phase === 'LANDING' && <LandingPage />}
        {state.phase === 'PLAYER_ID' && <PlayerIdRegistration />}
        {state.phase === 'LOBBY' && <GameLobby />}
        {state.phase === 'MISSION_INTRO' && <RookieCinematicIntro />}
        {state.phase === 'PUZZLE' && <PuzzleScreen />}
        {state.phase === 'LOCK' && (
          state.currentLevelIndex === 4 ? <Level04Screen /> :
          state.currentLevelIndex === 3 ? <Lock03Chamber /> :
          state.currentLevelIndex === 2 ? <Lock02Chamber /> : <LockChamber />
        )}
        {(state.phase === 'LEVEL' || state.phase === 'LEVEL_COMPLETE') && <LevelScreen />}
        {state.phase === 'MISSION_COMPLETE' && <RookieMissionComplete />}

        {/* Safe Defensive Fallback */}
        {state.phase !== 'INTRO_VIDEO' &&
         state.phase !== 'LANDING' &&
         state.phase !== 'PLAYER_ID' &&
         state.phase !== 'LOBBY' &&
         state.phase !== 'MISSION_INTRO' &&
         state.phase !== 'LEVEL' &&
         state.phase !== 'PUZZLE' &&
         state.phase !== 'LOCK' &&
         state.phase !== 'LEVEL_COMPLETE' &&
         state.phase !== 'MISSION_COMPLETE' && <GameLobby />}
      </main>

      {/* Developer-Only Debug HUD Panel (Hidden during opening cinematic) */}
      {state.phase !== 'INTRO_VIDEO' && <DevDebugPanel />}
    </div>
  );
};

export function App() {
  return (
    <GameProvider>
      <GameContent />
    </GameProvider>
  );
}

export default App;
