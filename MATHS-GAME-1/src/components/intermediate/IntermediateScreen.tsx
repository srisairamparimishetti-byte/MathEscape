import React from 'react';
import { RookieCinematicIntro } from '../rookie/RookieCinematicIntro';
import { PuzzleScreen } from '../puzzle/PuzzleScreen';
import { LockChamber } from '../lock/LockChamber';
import { Lock02Chamber } from '../lock/Lock02Chamber';
import { Lock03Chamber } from '../lock/Lock03Chamber';
import { Level04Screen } from '../level4/Level04Screen';
import { RookieMissionComplete } from '../rookie/RookieMissionComplete';
import { useGame } from '../../context/GameContext';

export const IntermediateScreen: React.FC = () => {
  const { state } = useGame();
  if (state.phase === 'MISSION_INTRO') return <RookieCinematicIntro />;
  if (state.phase === 'PUZZLE') return <PuzzleScreen />;
  if (state.phase === 'LOCK') {
    if (state.currentLevelIndex === 4) return <Level04Screen />;
    if (state.currentLevelIndex === 3) return <Lock03Chamber />;
    if (state.currentLevelIndex === 2) return <Lock02Chamber />;
    return <LockChamber />;
  }
  if (state.phase === 'MISSION_COMPLETE') return <RookieMissionComplete />;
  return <PuzzleScreen />;
};
