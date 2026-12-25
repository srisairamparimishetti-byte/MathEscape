import React, { useState, useEffect, useRef } from 'react';
import { useGame } from '../../context/GameContext';
import { getLockConfig } from '../../data/lockData';
import { MultiStageLockChamber } from './MultiStageLockChamber';
import { Level1CombatCinematic } from './Level1CombatCinematic';
import { SecurityDoor } from './SecurityDoor';
import { SingleVideoCutsceneScreen } from '../ui/SingleVideoCutsceneScreen';

type Lock1Stage = 'COMBAT_CINEMATIC' | 'KEYPAD' | 'DOOR_OPENING' | 'VIDEO_09' | 'VIDEO_10';

export const LockChamber: React.FC = () => {
  const { state, startLevel, playSound, getLevelSecretCode } = useGame();

  const [enemyDefeated, setEnemyDefeated] = useState(false);
  const [stage, setStage] = useState<Lock1Stage>('COMBAT_CINEMATIC');
  const [doorUnlocked, setDoorUnlocked] = useState(false);
  const hasAdvancedFromDoorRef = useRef(false);

  const currentDiff = state.selectedDifficulty || 'ROOKIE';
  const lockIdMap: Record<string, string> = {
    ROOKIE: 'lock-01',
    INTERMEDIATE: 'intermediate-lock-01',
    ADVANCED: 'advanced-lock-01',
    EXPERT: 'expert-lock-01',
  };
  const lockConfig = getLockConfig(lockIdMap[currentDiff] || 'lock-01');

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
        setStage('VIDEO_09');
      }
    }, 2600);

    return () => {
      clearTimeout(unlockTimer);
      clearTimeout(proceedTimer);
    };
  }, [stage, playSound]);

  if (stage === 'COMBAT_CINEMATIC' && !enemyDefeated) {
    return (
      <Level1CombatCinematic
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
            title={lockConfig.title || 'LOCK 01 — VECTORS AND VECTOR SPACES'}
            securityLabel={lockConfig.securityLabel || 'SECURITY LEVEL: ROOKIE'}
          />
          <p className="font-tech text-xs tracking-widest uppercase text-red-400 animate-pulse">
            {doorUnlocked ? 'AIRLOCK OPEN — PROCEEDING TO LEVEL 02...' : 'VERIFYING OVERRIDE — OPENING SECURITY DOOR...'}
          </p>
        </div>
      </div>
    );
  }

  // Render Video 09 Cutscene after Door Opening Animation
  if (stage === 'VIDEO_09') {
    return (
      <SingleVideoCutsceneScreen
        src="/VIDEO-09.mp4"
        eventKey="l1-door-a"
        onComplete={() => {
          setStage('VIDEO_10');
        }}
      />
    );
  }

  // Render Video 10 Cutscene in continuation of Video 09
  if (stage === 'VIDEO_10') {
    return (
      <SingleVideoCutsceneScreen
        src="/VIDEO-10.mp4"
        eventKey="l1-door-b"
        onComplete={() => {
          startLevel(2);
        }}
      />
    );
  }

  const levelSecret = getLevelSecretCode(1);

  return (
    <MultiStageLockChamber
      levelNumber={1}
      expectedQuestionCode={levelSecret.combinedCode || lockConfig.expectedCode}
      lockTitle={lockConfig.title || 'LOCK 01 — VECTORS AND VECTOR SPACES'}
      lockSubtitle={lockConfig.subtitle || 'LOWER FACILITY LEVEL ACCESS ZONE 01'}
      xpReward={lockConfig.xpReward}
      onUnlocked={() => {
        setStage('DOOR_OPENING');
      }}
    />
  );
};
