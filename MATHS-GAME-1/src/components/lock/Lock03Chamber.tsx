import React, { useState, useEffect, useRef } from 'react';
import { getLockConfig } from '../../data/lockData';
import { MultiStageLockChamber } from './MultiStageLockChamber';
import { Level3CombatCinematic } from './Level3CombatCinematic';
import { SecurityDoor } from './SecurityDoor';
import { useGame } from '../../context/GameContext';

type Lock3Stage = 'COMBAT_CINEMATIC' | 'KEYPAD' | 'DOOR_OPENING';

export const Lock03Chamber: React.FC = () => {
  const { state, startLevel, playSound, getLevelSecretCode } = useGame();

  const [enemyDefeated, setEnemyDefeated] = useState(false);
  const [stage, setStage] = useState<Lock3Stage>('COMBAT_CINEMATIC');
  const [doorUnlocked, setDoorUnlocked] = useState(false);
  const hasAdvancedFromDoorRef = useRef(false);

  const currentDiff = state.selectedDifficulty || 'ROOKIE';
  const lockIdMap: Record<string, string> = {
    ROOKIE: 'lock-03',
    INTERMEDIATE: 'intermediate-lock-03',
    ADVANCED: 'advanced-lock-03',
    EXPERT: 'expert-lock-03',
  };
  const lockConfig = getLockConfig(lockIdMap[currentDiff] || 'lock-03');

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
        startLevel(4);
      }
    }, 2600);

    return () => {
      clearTimeout(unlockTimer);
      clearTimeout(proceedTimer);
    };
  }, [stage, playSound, startLevel]);

  if (stage === 'COMBAT_CINEMATIC' && !enemyDefeated) {
    return (
      <Level3CombatCinematic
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
            title={lockConfig.title || 'LOCK 03 — EIGENVALUES AND EIGENVECTORS'}
            securityLabel={lockConfig.securityLabel || 'SECURITY LEVEL: ROOKIE'}
          />
          <p className="font-tech text-xs tracking-widest uppercase text-red-400 animate-pulse">
            {doorUnlocked ? 'AIRLOCK OPEN — PROCEEDING TO LEVEL 04...' : 'VERIFYING OVERRIDE — OPENING SECURITY DOOR...'}
          </p>
        </div>
      </div>
    );
  }

  const levelSecret = getLevelSecretCode(3);

  return (
    <MultiStageLockChamber
      levelNumber={3}
      expectedQuestionCode={levelSecret.combinedCode || lockConfig.expectedCode}
      lockTitle={lockConfig.title || 'LOCK 03 — EIGENVALUES AND EIGENVECTORS'}
      lockSubtitle={lockConfig.subtitle || 'DEEP ANALYTICAL SECURITY CHAMBER ZONE 03'}
      xpReward={lockConfig.xpReward}
      onUnlocked={() => {
        setStage('DOOR_OPENING');
      }}
    />
  );
};
