import React from 'react';
import { CombatCinematicPlayer } from './CombatCinematicPlayer';

interface Level4CombatCinematicProps {
  src?: string;
  playlist?: string[];
  onComplete: () => void;
}

export const Level4CombatCinematic: React.FC<Level4CombatCinematicProps> = ({
  src,
  playlist,
  onComplete,
}) => (
  <CombatCinematicPlayer
    playlist={playlist || (src ? [src] : ['/videos/level4-combat.mp4', '/videos/level4-combat-2.mp4'])}
    eventKey="l4-combat"
    label="PLAY FINAL BOSS CINEMATIC"
    onComplete={onComplete}
  />
);
