import React from 'react';
import { CombatCinematicPlayer } from './CombatCinematicPlayer';

interface Level3CombatCinematicProps {
  src?: string;
  playlist?: string[];
  onComplete: () => void;
}

export const Level3CombatCinematic: React.FC<Level3CombatCinematicProps> = ({
  src,
  playlist,
  onComplete,
}) => (
  <CombatCinematicPlayer
    playlist={playlist || (src ? [src] : ['/videos/level3-combat.mp4', '/videos/level3-combat-2.mp4'])}
    eventKey="l3-combat"
    label="PLAY LEVEL 3 COMBAT CINEMATIC"
    onComplete={onComplete}
  />
);
