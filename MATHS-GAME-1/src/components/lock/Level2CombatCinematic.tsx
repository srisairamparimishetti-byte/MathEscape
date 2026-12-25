import React from 'react';
import { CombatCinematicPlayer } from './CombatCinematicPlayer';

interface Level2CombatCinematicProps {
  onComplete: () => void;
}

export const Level2CombatCinematic: React.FC<Level2CombatCinematicProps> = ({ onComplete }) => (
  <CombatCinematicPlayer
    playlist={['/videos/level2-combat.mp4']}
    eventKey="l2-combat"
    label="PLAY LEVEL 2 COMBAT CINEMATIC"
    onComplete={onComplete}
  />
);
