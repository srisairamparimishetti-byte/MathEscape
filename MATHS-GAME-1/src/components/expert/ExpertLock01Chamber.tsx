import React from 'react';
import { EXPERT_LOCK_01_CONFIG } from '../../data/lockData';
import { MultiStageLockChamber } from '../lock/MultiStageLockChamber';

interface ExpertLock01ChamberProps {
  onUnlocked: () => void;
}

export const ExpertLock01Chamber: React.FC<ExpertLock01ChamberProps> = ({ onUnlocked }) => {
  return (
    <MultiStageLockChamber
      levelNumber={1}
      expectedQuestionCode={EXPERT_LOCK_01_CONFIG.expectedCode}
      lockTitle={EXPERT_LOCK_01_CONFIG.title}
      lockSubtitle={EXPERT_LOCK_01_CONFIG.subtitle}
      securityLabel={EXPERT_LOCK_01_CONFIG.securityLabel}
      xpReward={EXPERT_LOCK_01_CONFIG.xpReward}
      onUnlocked={onUnlocked}
    />
  );
};
