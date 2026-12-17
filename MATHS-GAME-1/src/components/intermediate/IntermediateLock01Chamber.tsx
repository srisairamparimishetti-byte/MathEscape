import React from 'react';
import { INTERMEDIATE_LOCK_01_CONFIG } from '../../data/lockData';
import { MultiStageLockChamber } from '../lock/MultiStageLockChamber';

interface IntermediateLock01ChamberProps {
  onUnlocked: () => void;
}

export const IntermediateLock01Chamber: React.FC<IntermediateLock01ChamberProps> = ({ onUnlocked }) => {
  return (
    <MultiStageLockChamber
      levelNumber={1}
      expectedQuestionCode={INTERMEDIATE_LOCK_01_CONFIG.expectedCode}
      lockTitle={INTERMEDIATE_LOCK_01_CONFIG.title}
      lockSubtitle={INTERMEDIATE_LOCK_01_CONFIG.subtitle}
      securityLabel={INTERMEDIATE_LOCK_01_CONFIG.securityLabel}
      xpReward={INTERMEDIATE_LOCK_01_CONFIG.xpReward}
      onUnlocked={onUnlocked}
    />
  );
};
