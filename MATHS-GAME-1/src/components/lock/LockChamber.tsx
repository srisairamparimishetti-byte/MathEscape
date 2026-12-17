import React, { useState } from 'react';
import { useGame } from '../../context/GameContext';
import { getLockConfig } from '../../data/lockData';
import { MultiStageLockChamber } from './MultiStageLockChamber';
import { SingleVideoCutsceneScreen } from '../ui/SingleVideoCutsceneScreen';
export const LockChamber: React.FC = () => {
  const { state, startLevel } = useGame();

  const [showVideo09, setShowVideo09] = useState(false);
  const [showVideo10, setShowVideo10] = useState(false);

  const currentDiff = state.selectedDifficulty || 'ROOKIE';
  const lockIdMap: Record<string, string> = {
    ROOKIE: 'lock-01',
    INTERMEDIATE: 'intermediate-lock-01',
    ADVANCED: 'advanced-lock-01',
    EXPERT: 'expert-lock-01',
  };
  const lockConfig = getLockConfig(lockIdMap[currentDiff] || 'lock-01');

  // Render Video 09 Cutscene after Level 1 Completion Greeting
  if (showVideo09) {
    return (
      <SingleVideoCutsceneScreen
        src="/VIDEO-09.mp4"
        onComplete={() => {
          setShowVideo09(false);
          setShowVideo10(true);
        }}
      />
    );
  }

  // Render Video 10 Cutscene in continuation of Video 09
  if (showVideo10) {
    return (
      <SingleVideoCutsceneScreen
        src="/VIDEO-10.mp4"
        onComplete={() => {
          setShowVideo10(false);
          startLevel(2);
        }}
      />
    );
  }

  return (
    <MultiStageLockChamber
      levelNumber={1}
      expectedQuestionCode={lockConfig.expectedCode}
      lockTitle={lockConfig.title || "LOCK 01 — CENTRAL TENDENCY ACCESS"}
      lockSubtitle={lockConfig.subtitle || "LOWER FACILITY LEVEL ACCESS ZONE 01"}
      xpReward={lockConfig.xpReward}
      onUnlocked={() => {
        setShowVideo09(true);
      }}
    />
  );
};


