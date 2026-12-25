import React from 'react';
import { CombatCinematicPlayer } from './CombatCinematicPlayer';

// The deployed clips measured -47.95 and -40.04 LUFS respectively.
// A compressor in the player limits peaks after these gain corrections.
const LEVEL4_AUDIO_BOOST_DB = {
  '/videos/level4-combat.mp4': 28,
  '/videos/level4-combat-2.mp4': 24,
};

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
    audioBoostDbBySource={LEVEL4_AUDIO_BOOST_DB}
    eventKey="l4-combat"
    label="PLAY FINAL BOSS CINEMATIC"
    onComplete={onComplete}
  />
);
