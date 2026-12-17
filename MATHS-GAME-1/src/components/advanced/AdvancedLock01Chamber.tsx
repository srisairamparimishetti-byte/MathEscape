import React from 'react';
import { ADVANCED_LOCK_01_CONFIG } from '../../data/lockData';
import { MultiStageLockChamber } from '../lock/MultiStageLockChamber';

interface AdvancedLock01ChamberProps {
  onUnlocked: () => void;
}

export const AdvancedLock01Chamber: React.FC<AdvancedLock01ChamberProps> = ({ onUnlocked }) => {
  return (
    <MultiStageLockChamber
      levelNumber={1}
      expectedQuestionCode={ADVANCED_LOCK_01_CONFIG.expectedCode}
      lockTitle={ADVANCED_LOCK_01_CONFIG.title}
      lockSubtitle={ADVANCED_LOCK_01_CONFIG.subtitle}
      securityLabel={ADVANCED_LOCK_01_CONFIG.securityLabel}
      xpReward={ADVANCED_LOCK_01_CONFIG.xpReward}
      onUnlocked={onUnlocked}
    />
  );
};
