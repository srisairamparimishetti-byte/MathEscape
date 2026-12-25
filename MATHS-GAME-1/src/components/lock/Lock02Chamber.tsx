import React, { useState, useEffect, useRef } from 'react';
import { useGame } from '../../context/GameContext';
import { getLockConfig } from '../../data/lockData';
import { MultiStageLockChamber } from './MultiStageLockChamber';
import { Level2CombatCinematic } from './Level2CombatCinematic';
import { SecurityDoor } from './SecurityDoor';
import { SingleVideoCutsceneScreen } from '../ui/SingleVideoCutsceneScreen';

type Lock2Stage = 'COMBAT_CINEMATIC' | 'KEYPAD' | 'DOOR_OPENING' | 'VIDEO_14' | 'VIDEO_15' | 'VIDEO_16';

export const Lock02Chamber: React.FC = () => {
  const { state, startLevel, playSound, getLevelSecretCode } = useGame();
  const [enemyDefeated, setEnemyDefeated] = useState(false);
  const [stage, setStage] = useState<Lock2Stage>('COMBAT_CINEMATIC');
  const [doorUnlocked, setDoorUnlocked] = useState(false);
  const hasAdvancedFromDoorRef = useRef(false);

  const currentDiff = state.selectedDifficulty || 'ROOKIE';
  const lockIdMap: Record<string, string> = {
    ROOKIE: 'lock-02',
    INTERMEDIATE: 'intermediate-lock-02',
    ADVANCED: 'advanced-lock-02',
    EXPERT: 'expert-lock-02',
  };
  const lockConfig = getLockConfig(lockIdMap[currentDiff] || 'lock-02');

  useEffect(() => {
    if (stage !== 'DOOR_OPENING') return;

    hasAdvancedFromDoorRef.current = false;
    setDoorUnlocked(false);
    playSound('lock_tick');

    const unlockTimer = setTimeout(() => {
      setDoorUnlocked(true);
      playSound('access_granted');
    }, 900);

    const proceedTimer = setTimeout(() => {
      if (!hasAdvancedFromDoorRef.current) {
        hasAdvancedFromDoorRef.current = true;
        setStage('VIDEO_14');
      }
    }, 2600);

    return () => {
      clearTimeout(unlockTimer);
      clearTimeout(proceedTimer);
    };
  }, [stage, playSound]);

  if (stage === 'COMBAT_CINEMATIC' && !enemyDefeated) {
    return (
      <Level2CombatCinematic
        onComplete={() => {
          setEnemyDefeated(true);
          setStage('KEYPAD');
        }}
      />
    );
  }

  if (stage === 'DOOR_OPENING') {
    return (
      <div className="relative min-h-screen w-full flex flex-col items-center justify-center p-6 bg-[#050000] select-none">
        <div className="w-full max-w-md space-y-6 text-center">
          <SecurityDoor
            isUnlocked={doorUnlocked}
            isUnlocking={!doorUnlocked}
            title={lockConfig.title || 'LOCK 02 — MATRICES AND DETERMINANTS'}
            securityLabel={lockConfig.securityLabel || 'SECURITY LEVEL: ROOKIE'}
          />
          <p className="font-tech text-xs tracking-widest uppercase text-red-400 animate-pulse">
            {doorUnlocked ? 'AIRLOCK OPEN — PROCEEDING TO LEVEL 03...' : 'VERIFYING OVERRIDE — OPENING SECURITY DOOR...'}
          </p>
        </div>
      </div>
    );
  }

  // Render Video 14 Cutscene after Door Opening Animation
  if (stage === 'VIDEO_14') {
    return (
      <SingleVideoCutsceneScreen
        src="/VIDEO-14.mp4"
        eventKey="l2-door-a"
        onComplete={() => {
          setStage('VIDEO_15');
        }}
      />
    );
  }

  // Render Video 15 Cutscene in continuation of Video 14
  if (stage === 'VIDEO_15') {
    return (
      <SingleVideoCutsceneScreen
        src="/VIDEO-15.mp4"
        eventKey="l2-door-b"
        onComplete={() => {
          setStage('VIDEO_16');
        }}
      />
    );
  }

  // Render Video 16 Cutscene in continuation of Video 15
  if (stage === 'VIDEO_16') {
    return (
      <SingleVideoCutsceneScreen
        src="/VIDEO-16.mp4"
        eventKey="l2-door-c"
        onComplete={() => {
          startLevel(3);
        }}
      />
    );
  }

  const levelSecret = getLevelSecretCode(2);

  return (
    <MultiStageLockChamber
      levelNumber={2}
      expectedQuestionCode={levelSecret.combinedCode || lockConfig.expectedCode}
      lockTitle={lockConfig.title || 'LOCK 02 — MATRICES AND DETERMINANTS'}
      lockSubtitle={lockConfig.subtitle || 'LOWER FACILITY LEVEL ACCESS ZONE 02'}
      xpReward={lockConfig.xpReward}
      onUnlocked={() => {
        setStage('DOOR_OPENING');
      }}
    />
  );
};
