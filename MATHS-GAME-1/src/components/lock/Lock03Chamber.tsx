import React, { useState } from 'react';
import { getLockConfig } from '../../data/lockData';
import { Lock03CinematicIntro } from './Lock03CinematicIntro';
import { Level04IntroCinematic } from '../level4/Level04IntroCinematic';
import { Level04Placeholder } from '../level4/Level04Placeholder';
import { MultiStageLockChamber } from './MultiStageLockChamber';
import { useGame } from '../../context/GameContext';

export const Lock03Chamber: React.FC = () => {
  const { state, startLevel, playSound } = useGame();

  const [hasPlayedCinematic, setHasPlayedCinematic] = useState(true);
  const [showLevel4Intro, setShowLevel4Intro] = useState(false);
  const [showLevel4Placeholder, setShowLevel4Placeholder] = useState(false);

  const currentDiff = state.selectedDifficulty || 'ROOKIE';
  const lockIdMap: Record<string, string> = {
    ROOKIE: 'lock-03',
    INTERMEDIATE: 'intermediate-lock-03',
    ADVANCED: 'advanced-lock-03',
    EXPERT: 'expert-lock-03',
  };
  const lockConfig = getLockConfig(lockIdMap[currentDiff] || 'lock-03');

  const handleProceedToLevel4 = () => {
    playSound('click');
    startLevel(4);
  };

  // Render Cinematic Entry Intro first if not played
  if (!hasPlayedCinematic) {
    return <Lock03CinematicIntro onComplete={() => setHasPlayedCinematic(true)} />;
  }

  // Render Level 04 Intro Cinematic
  if (showLevel4Intro) {
    return (
      <Level04IntroCinematic
        onComplete={() => {
          setShowLevel4Intro(false);
          setShowLevel4Placeholder(true);
        }}
      />
    );
  }

  // Render Level 04 Placeholder
  if (showLevel4Placeholder) {
    return <Level04Placeholder />;
  }

  return (
    <MultiStageLockChamber
      levelNumber={3}
      expectedQuestionCode={lockConfig.expectedCode}
      lockTitle={lockConfig.title || "LOCK 03 — HYPOTHESIS ACCESS"}
      lockSubtitle={lockConfig.subtitle || "DEEP ANALYTICAL SECURITY CHAMBER ZONE 03"}
      xpReward={lockConfig.xpReward}
      onUnlocked={() => {
        handleProceedToLevel4();
      }}
    />
  );
};
