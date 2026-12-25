import React from 'react';
import { CombatCinematicPlayer } from './CombatCinematicPlayer';

interface Level1CombatCinematicProps {
  onComplete: () => void;
}

export const Level1CombatCinematic: React.FC<Level1CombatCinematicProps> = ({ onComplete }) => (
  <CombatCinematicPlayer
    playlist={['/videos/level1-combat.mp4']}
    eventKey="l1-combat"
    label="PLAY LEVEL 1 COMBAT CINEMATIC"
    onComplete={onComplete}
  />
);
