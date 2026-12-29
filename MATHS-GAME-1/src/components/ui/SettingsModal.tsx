import React from 'react';
import { X, Volume2, VolumeX, CheckCircle2, User, Sliders, Sparkles } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { audioManager } from '../../utils/audioManager';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export interface CharacterOption {
  id: string;
  name: string;
  role: string;
  specialty: string;
  imageSrc: string;
  quote: string;
  badgeColor: string;
}

export const CHARACTER_OPTIONS: CharacterOption[] = [
  {
    id: 'char-steve',
    name: 'STEVE',
    role: 'TACTICAL DEFENDER',
    specialty: 'Combat Strategy & Escape Guidance',
    imageSrc: '/characters/steve.jpg',
    quote: '"Always keep your head up and calculate the odds."',
    badgeColor: 'border-rift-500 text-rift-300 bg-rift-950/60',
  },
  {
    id: 'char-max',
    name: 'MAX',
    role: 'HIGH-SPEED SURVIVALIST',
    specialty: 'Agility & Linear Algebra Speed Solving',
    imageSrc: '/characters/max.jpg',
    quote: '"Never back down from an impossible escape code."',
    badgeColor: 'border-rift-500 text-rift-300 bg-rift-950/60',
  },
  {
    id: 'char-mike',
    name: 'MIKE',
    role: 'STRATEGIC LEADER',
    specialty: 'Logic Matrices & Team Coordination',
    imageSrc: '/characters/mike.jpg',
    quote: '"If we stick together and solve the math, we survive."',
    badgeColor: 'border-amber-500 text-amber-300 bg-amber-950/60',
  },
  {
    id: 'char-eleven',
    name: 'ELEVEN',
    role: 'TELEPATHIC INFERENCE CORE',
    specialty: 'Neural Inference & Vault Overdrive',
    imageSrc: '/characters/eleven.jpg',
    quote: '"I can breach any lock. Friends don’t lie."',
    badgeColor: 'border-rift-600 text-rift-200 bg-rift-950/80',
  },
];

export const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const {
    state,
    toggleSound,
    setParticleDensity,
    setTheme,
    setCharacterId,
    setPlayerName,
  } = useGame();

  if (!isOpen) return null;

  const currentCharacterId = state.player.characterId || 'char-steve';

  const handleSelectCharacter = (char: CharacterOption) => {
    audioManager.playSound('click');
    setCharacterId(char.id);
    setPlayerName(char.name);
  };

  const handleToggleAudio = () => {
    audioManager.playSound('click');
    toggleSound();
  };

  const handleClose = () => {
    audioManager.playSound('click');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-[fadeIn_0.2s_ease-out] select-none">
      <div className="relative w-full max-w-2xl max-h-[90vh] flex flex-col rounded-2xl bg-rift-panel border-2 border-rift-600/60 p-6 md:p-8 shadow-[0_0_60px_rgb(var(--rift-glow)/0.5)] overflow-hidden">
        {/* Top Scanner Beam Line */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-rift-600 via-rift-400 to-rift-600 animate-pulse" />

        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-rift-600/30">
          <div className="flex items-center gap-2.5">
            <Sliders className="w-5 h-5 text-rift-400 animate-pulse" />
            <div>
              <h2 className="font-tech text-xl sm:text-2xl font-black text-slate-100 uppercase tracking-wider">
                SETTINGS & OPERATOR CONTROL
              </h2>
              <p className="font-mono text-[11px] text-rift-300/80 uppercase">
                CHOOSE YOUR CHARACTER & SOUND CONFIGURATION
              </p>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="p-1.5 rounded-lg border border-rift-900/60 text-slate-400 hover:text-white hover:border-rift-500 hover:bg-rift-600/20 transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Settings Body */}
        <div className="my-5 overflow-y-auto pr-1 space-y-6 flex-1 scrollbar-thin scrollbar-thumb-rift-600">
          {/* SECTION 1: CHOOSE YOUR CHARACTER */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-tech text-xs font-bold tracking-widest text-rift-400 uppercase flex items-center gap-1.5">
                <User className="w-4 h-4 text-rift-500" />
                CHOOSE YOUR CHARACTER
              </span>
              <span className="font-mono text-[10px] text-slate-400 uppercase">
                OPERATOR AVATAR SELECT
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CHARACTER_OPTIONS.map((char) => {
                const isSelected = currentCharacterId === char.id;
                return (
                  <div
                    key={char.id}
                    onClick={() => handleSelectCharacter(char)}
                    className={`
                      relative p-3 rounded-xl border transition-all duration-200 cursor-pointer flex flex-col justify-between gap-2
                      ${
                        isSelected
                          ? 'bg-rift-950/90 border-rift-500 shadow-[0_0_25px_rgb(var(--rift-glow)/0.5)] scale-[1.02]'
                          : 'bg-rift-raised/70 border-rift-900/40 hover:border-rift-500/60 hover:bg-[#1a0000]'
                      }
                    `}
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="relative shrink-0">
                        <img
                          src={char.imageSrc}
                          alt={char.name}
                          className="w-20 h-24 sm:w-24 sm:h-28 object-cover rounded-xl border-2 border-rift-500/80 shadow-[0_0_20px_rgb(var(--rift-glow)/0.5)] transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 rounded-xl bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                      </div>

                      <div className="flex-1 min-w-0 space-y-1">
                        <div className="flex items-center justify-between gap-1">
                          <h4 className="font-tech text-base sm:text-lg font-black text-white tracking-wider">
                            {char.name}
                          </h4>
                          {isSelected && (
                            <CheckCircle2 className="w-5.5 h-5.5 text-rift-400 shrink-0 shadow-[0_0_12px_rgb(var(--rift-glow)/0.8)] animate-pulse" />
                          )}
                        </div>

                        <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-mono font-bold border ${char.badgeColor}`}>
                          {char.role}
                        </span>

                        <p className="font-mono text-xs text-slate-200 italic leading-snug pt-1">
                          {char.quote}
                        </p>

                        <div className="font-mono text-[10px] text-rift-300/90 pt-1 flex items-center gap-1">
                          <span className="text-slate-400">SPECIALTY:</span>
                          <span className="font-bold text-white truncate">{char.specialty}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* SECTION 2: SOUND & AUDIO SETTINGS */}
          <div className="space-y-3 pt-4 border-t border-rift-600/30">
            <span className="font-tech text-xs font-bold tracking-widest text-rift-400 uppercase flex items-center gap-1.5">
              <Volume2 className="w-4 h-4 text-rift-500" />
              SOUND & AUDIO CONTROL
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
              {/* Audio Mute Toggle */}
              <div className="p-3.5 rounded-xl bg-rift-raised/70 border border-rift-900/40 flex items-center justify-between">
                <div>
                  <span className="font-bold text-slate-200 block">AUDIO SOUND FX</span>
                  <span className="text-[10px] text-slate-400 block">
                    {state.player.soundMuted ? 'SOUND MUTED' : 'AUDIO ACTIVE'}
                  </span>
                </div>

                <button
                  onClick={handleToggleAudio}
                  className={`
                    px-4 py-2 rounded-lg font-bold transition-all cursor-pointer flex items-center gap-2 border
                    ${
                      state.player.soundMuted
                        ? 'bg-rift-950/80 border-rift-600/60 text-rift-400 shadow-[0_0_15px_rgb(var(--rift-glow)/0.3)]'
                        : 'bg-rift-600 border-rift-400 text-white shadow-[0_0_20px_rgb(var(--rift-glow)/0.6)]'
                    }
                  `}
                >
                  {state.player.soundMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  <span>{state.player.soundMuted ? 'MUTED' : 'ACTIVE'}</span>
                </button>
              </div>

              {/* Particle Quality Density */}
              <div className="p-3.5 rounded-xl bg-rift-raised/70 border border-rift-900/40 flex items-center justify-between">
                <div>
                  <span className="font-bold text-slate-200 block">PARTICLE DENSITY</span>
                  <span className="text-[10px] text-slate-400 block">
                    CURRENT: {state.particleDensity.toUpperCase()}
                  </span>
                </div>

                <div className="flex gap-1">
                  {(['low', 'medium', 'high'] as const).map((d) => (
                    <button
                      key={d}
                      onClick={() => {
                        audioManager.playSound('click');
                        setParticleDensity(d);
                      }}
                      className={`
                        px-2.5 py-1 rounded text-[10px] font-bold uppercase transition-all cursor-pointer border
                        ${
                          state.particleDensity === d
                            ? 'bg-rift-600 border-rift-400 text-white shadow-[0_0_10px_rgb(var(--rift-glow)/0.5)]'
                            : 'bg-black/60 border-rift-900/40 text-slate-400 hover:text-white'
                        }
                      `}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 3: VISUAL THEME SELECTION */}
          <div className="space-y-3 pt-4 border-t border-rift-600/30">
            <span className="font-tech text-xs font-bold tracking-widest text-rift-400 uppercase flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-rift-500" />
              FACILITY VISUAL THEME
            </span>

            <div className="grid grid-cols-2 gap-3 font-mono text-xs">
              <button
                onClick={() => {
                  audioManager.playSound('click');
                  setTheme('red');
                }}
                className={`
                  p-3 rounded-xl border font-bold flex items-center justify-center gap-2 transition-all cursor-pointer
                  ${
                    state.theme === 'red'
                      ? 'bg-rift-950/90 border-rift-500 text-rift-300 shadow-[0_0_20px_rgb(var(--rift-glow)/0.5)]'
                      : 'bg-rift-raised/60 border-rift-900/40 text-slate-400 hover:text-white'
                  }
                `}
              >
                <span className="w-3 h-3 rounded-full bg-[#ef4444]" />
                <span>ST RED THEME</span>
              </button>

              <button
                onClick={() => {
                  audioManager.playSound('click');
                  setTheme('navy');
                }}
                className={`
                  p-3 rounded-xl border font-bold flex items-center justify-center gap-2 transition-all cursor-pointer
                  ${
                    state.theme === 'navy'
                      ? 'bg-blue-950/90 border-blue-500 text-blue-300 shadow-[0_0_20px_rgba(59,130,246,0.5)]'
                      : 'bg-[#001020]/60 border-blue-900/40 text-slate-400 hover:text-white'
                  }
                `}
              >
                <span className="w-3 h-3 rounded-full bg-blue-500" />
                <span>NAVY BLUE THEME</span>
              </button>
            </div>
          </div>
        </div>

        {/* Modal Action Footer */}
        <div className="pt-4 border-t border-rift-600/30 flex items-center justify-end">
          <button
            onClick={handleClose}
            className="px-6 py-2.5 rounded-xl bg-rift-600 hover:bg-rift-500 text-white font-tech font-bold text-xs uppercase tracking-widest shadow-[0_0_25px_rgb(var(--rift-glow)/0.6)] border border-rift-400 transition-all cursor-pointer"
          >
            CONFIRM & CLOSE SETTINGS
          </button>
        </div>
      </div>
    </div>
  );
};
