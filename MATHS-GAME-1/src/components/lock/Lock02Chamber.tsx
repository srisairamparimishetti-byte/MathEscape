import React, { useState } from 'react';
import { useGame } from '../../context/GameContext';
import { getLockConfig } from '../../data/lockData';
import { MultiStageLockChamber } from './MultiStageLockChamber';
import { SingleVideoCutsceneScreen } from '../ui/SingleVideoCutsceneScreen';

export const Lock02Chamber: React.FC = () => {
  const { state, startLevel } = useGame();
  const [showVideo14, setShowVideo14] = useState(false);
  const [showVideo15, setShowVideo15] = useState(false);
  const [showVideo16, setShowVideo16] = useState(false);

  const currentDiff = state.selectedDifficulty || 'ROOKIE';
  const lockIdMap: Record<string, string> = {
    ROOKIE: 'lock-02',
    INTERMEDIATE: 'intermediate-lock-02',
    ADVANCED: 'advanced-lock-02',
    EXPERT: 'expert-lock-02',
  };
  const lockConfig = getLockConfig(lockIdMap[currentDiff] || 'lock-02');

  // Render Video 14 Cutscene after clicking PROCEED TO NEXT LEVEL on Image 5
  if (showVideo14) {
    return (
      <SingleVideoCutsceneScreen
        src="/VIDEO-14.mp4"
        onComplete={() => {
          setShowVideo14(false);
          setShowVideo15(true);
        }}
      />
    );
  }

  // Render Video 15 Cutscene in continuation of Video 14
  if (showVideo15) {
    return (
      <SingleVideoCutsceneScreen
        src="/VIDEO-15.mp4"
        onComplete={() => {
          setShowVideo15(false);
          setShowVideo16(true);
        }}
      />
    );
  }

  // Render Video 16 Cutscene in continuation of Video 15
  if (showVideo16) {
    return (
      <SingleVideoCutsceneScreen
        src="/VIDEO-16.mp4"
        onComplete={() => {
          setShowVideo16(false);
          startLevel(3);
        }}
      />
    );
  }

  return (
    <MultiStageLockChamber
      levelNumber={2}
      expectedQuestionCode={lockConfig.expectedCode}
      lockTitle={lockConfig.title || "LOCK 02 — PROBABILITY NETWORK ACCESS"}
      lockSubtitle={lockConfig.subtitle || "LOWER FACILITY LEVEL ACCESS ZONE 02"}
      xpReward={lockConfig.xpReward}
      onUnlocked={() => {
        setShowVideo14(true);
      }}
    />
  );
};
