import React, { useState } from 'react';
import { Volume2, VolumeX, Sparkles, Terminal, Shield, Layers, Award, Activity } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { GameTitle } from '../ui/GameTitle';
import { GlassPanel } from '../ui/GlassPanel';
import { GlowCard } from '../ui/GlowCard';
import { FuturisticButton } from '../ui/FuturisticButton';
import { StatusBadge } from '../ui/StatusBadge';
import { CodeDisplay } from '../ui/CodeDisplay';
import { LockDisplay } from '../ui/LockDisplay';
import { QuestionPanel } from '../ui/QuestionPanel';
import { ProgressIndicator } from '../ui/ProgressIndicator';
import { XPNotification } from '../ui/XPNotification';
import { Modal } from '../ui/Modal';
import { CinematicOverlay } from '../ui/CinematicOverlay';
import { LoadingScreen } from '../ui/LoadingScreen';
import { DIFFICULTY_CONFIGS } from '../../data/difficultyConfig';
import { SAMPLE_ROOKIE_PUZZLE } from '../../data/samplePuzzles';
import { SciFiSoundName } from '../../types/game';

export const FoundationShowcase: React.FC = () => {
  const {
    state,
    addXP,
    clearXPNotification,
    toggleSound,
    setParticleDensity,
    playSound,
  } = useGame();

  const [activeTab, setActiveTab] = useState<'components' | 'architecture' | 'puzzle' | 'audio'>('components');
  const [showDemoModal, setShowDemoModal] = useState(false);
  const [showCinematic, setShowCinematic] = useState(false);
  const [showLoading, setShowLoading] = useState(false);
  const [sampleCodeInput, setSampleCodeInput] = useState('4200');

  const handleTestSound = (soundName: SciFiSoundName) => {
    playSound(soundName);
  };

  const handleTriggerXP = () => {
    addXP(150, 'PUZZLE SOLVED: CENTRAL DATA VAULT');
  };

  return (
    <div className="relative z-10 max-w-7xl mx-auto px-4 py-8 space-y-8 select-none">
      {/* Top Header Diagnostics & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-[#050000]/80 border border-red-500/30 backdrop-blur-xl shadow-[0_0_20px_rgba(0,0,0,0.8)]">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-red-400 animate-ping" />
          <span className="font-tech text-xs md:text-sm font-bold tracking-widest text-slate-200">
            FACILITY FOUNDATION SYSTEM // STAGE 01 ONLINE
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
          {/* Audio Mute Toggle */}
          <button
            onClick={toggleSound}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-500/40 bg-red-950/40 text-red-300 hover:border-red-400 hover:bg-red-500/20 transition-all"
          >
            {state.player.soundMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-red-400" />}
            <span>{state.player.soundMuted ? 'AUDIO: MUTED' : 'AUDIO: ACTIVE'}</span>
          </button>

          {/* Particle Density Control */}
          <div className="flex items-center gap-1 bg-[#100000] p-1 rounded-lg border border-red-950">
            <span className="text-slate-400 px-2">PARTICLES:</span>
            {(['low', 'medium', 'high'] as const).map((density) => (
              <button
                key={density}
                onClick={() => setParticleDensity(density)}
                className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase transition-all ${
                  state.particleDensity === density
                    ? 'bg-red-500 text-black font-extrabold shadow-[0_0_10px_rgba(255,26,26,0.6)]'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {density}
              </button>
            ))}
          </div>

          {/* Trigger Demo XP */}
          <FuturisticButton variant="violet" size="sm" onClick={handleTriggerXP} icon={<Sparkles className="w-3.5 h-3.5" />}>
            TEST XP GAIN
          </FuturisticButton>
        </div>
      </div>

      {/* Main Game Title Header */}
      <GameTitle size="lg" showTagline={true} />

      {/* Navigation Tab Bar */}
      <div className="flex justify-center border-b border-red-500/20">
        <div className="flex gap-2 p-1.5 rounded-xl bg-[#050000]/80 border border-red-500/30">
          <button
            onClick={() => { playSound('click'); setActiveTab('components'); }}
            className={`px-5 py-2 rounded-lg font-tech text-xs font-bold tracking-wider uppercase transition-all flex items-center gap-2 ${
              activeTab === 'components'
                ? 'bg-red-500/20 border border-red-400 text-red-300 shadow-[0_0_15px_rgba(255,26,26,0.3)]'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Layers className="w-4 h-4" /> UI COMPONENTS
          </button>
          <button
            onClick={() => { playSound('click'); setActiveTab('architecture'); }}
            className={`px-5 py-2 rounded-lg font-tech text-xs font-bold tracking-wider uppercase transition-all flex items-center gap-2 ${
              activeTab === 'architecture'
                ? 'bg-red-500/20 border border-red-400 text-red-300 shadow-[0_0_15px_rgba(255,26,26,0.3)]'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Shield className="w-4 h-4" /> DIFFICULTY ARCHITECTURE
          </button>
          <button
            onClick={() => { playSound('click'); setActiveTab('puzzle'); }}
            className={`px-5 py-2 rounded-lg font-tech text-xs font-bold tracking-wider uppercase transition-all flex items-center gap-2 ${
              activeTab === 'puzzle'
                ? 'bg-red-500/20 border border-red-400 text-red-300 shadow-[0_0_15px_rgba(255,26,26,0.3)]'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Terminal className="w-4 h-4" /> PUZZLE ENGINE PREVIEW
          </button>
          <button
            onClick={() => { playSound('click'); setActiveTab('audio'); }}
            className={`px-5 py-2 rounded-lg font-tech text-xs font-bold tracking-wider uppercase transition-all flex items-center gap-2 ${
              activeTab === 'audio'
                ? 'bg-red-500/20 border border-red-400 text-red-300 shadow-[0_0_15px_rgba(255,26,26,0.3)]'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Activity className="w-4 h-4" /> AUDIO SYNTHESIZER
          </button>
        </div>
      </div>

      {/* TAB 1: UI COMPONENTS & LOCK DEMO */}
      {activeTab === 'components' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-[fadeIn_0.3s_ease-out]">
          {/* Left Column: Reusable UI Elements */}
          <div className="space-y-6">
            {/* Button Gallery */}
            <GlassPanel title="FUTURISTIC BUTTON SYSTEM" subtitle="5 Color Variants & Hover Audio Feedback">
              <div className="flex flex-wrap gap-3">
                <FuturisticButton variant="primary" size="md">CYAN OVERRIDE</FuturisticButton>
                <FuturisticButton variant="violet" size="md">VIOLET DECRYPT</FuturisticButton>
                <FuturisticButton variant="success" size="md">SUCCESS UNLOCK</FuturisticButton>
                <FuturisticButton variant="danger" size="md">DANGER LOCKDOWN</FuturisticButton>
                <FuturisticButton variant="outline" size="md">OUTLINE TERMINAL</FuturisticButton>
              </div>
            </GlassPanel>

            {/* Badges Gallery */}
            <GlassPanel title="FACILITY STATUS BADGES" subtitle="Dynamic Tier & Access Indicators">
              <div className="flex flex-wrap gap-3">
                <StatusBadge status="ROOKIE" />
                <StatusBadge status="INTERMEDIATE" />
                <StatusBadge status="ADVANCED" />
                <StatusBadge status="EXPERT" />
                <StatusBadge status="UNLOCKED" variant="red" />
                <StatusBadge status="LOCKED" variant="red" />
              </div>
            </GlassPanel>

            {/* Code Display Component Preview */}
            <GlassPanel title="DIGITAL CODE DISPLAY" subtitle="4-Digit Keycode Field with Cursor Glow">
              <div className="space-y-4">
                <CodeDisplay code={sampleCodeInput} length={4} />
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    maxLength={4}
                    value={sampleCodeInput}
                    onChange={(e) => setSampleCodeInput(e.target.value)}
                    placeholder="TYPE 4 DIGITS..."
                    className="px-3 py-1.5 rounded bg-[#100000] border border-red-500/40 font-code text-red-300 text-sm focus:outline-none"
                  />
                  <span className="text-xs font-mono text-slate-400">TEST CODE DISPLAY INPUT</span>
                </div>
              </div>
            </GlassPanel>

            {/* Overlay Triggers */}
            <GlassPanel title="SYSTEM OVERLAYS & MODALS" subtitle="Interactive Dialogs & Narratives">
              <div className="flex flex-wrap gap-3">
                <FuturisticButton variant="primary" onClick={() => setShowLoading(true)}>
                  BOOT LOADING SCREEN
                </FuturisticButton>
                <FuturisticButton variant="violet" onClick={() => setShowCinematic(true)}>
                  CINEMATIC OVERLAY
                </FuturisticButton>
                <FuturisticButton variant="outline" onClick={() => setShowDemoModal(true)}>
                  FACILITY MODAL
                </FuturisticButton>
              </div>
            </GlassPanel>
          </div>

          {/* Right Column: Physical Interactive Lock Keypad */}
          <div>
            <GlassPanel title="PHYSICAL HOLOGRAPHIC LOCK" subtitle="Enter Keycode 4200 to Test Unlock Sound & FX">
              <LockDisplay
                correctCode="4200"
                title="SECTOR ALPHA DOOR 01 LOCK"
                onUnlockSuccess={() => addXP(200, 'UNLOCKED TELEMETRY DOOR')}
              />
            </GlassPanel>
          </div>
        </div>
      )}

      {/* TAB 2: DIFFICULTY ARCHITECTURE */}
      {activeTab === 'architecture' && (
        <div className="space-y-6 animate-[fadeIn_0.3s_ease-out]">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="font-tech text-2xl font-bold text-red-300">FACILITY ESCAPE ROOM TIER SYSTEM</h2>
            <p className="font-mono text-xs text-slate-400">
              4 Scalable Difficulty Modes // 4 Levels Each // Data-Driven Schema Configuration
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Object.values(DIFFICULTY_CONFIGS).map((tier) => (
              <GlowCard key={tier.id} active={tier.unlockedByDefault} glowColor={tier.glowColor}>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <StatusBadge status={tier.id} />
                    <span className="text-xs font-mono text-slate-400">{tier.totalLevels} LEVELS</span>
                  </div>

                  <div>
                    <h3 className="font-tech text-lg font-bold text-slate-100">{tier.name}</h3>
                    <p className="text-xs font-mono text-red-400 mt-0.5">{tier.tagline}</p>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed font-mono">{tier.description}</p>

                  <div className="pt-2 border-t border-red-950 space-y-1.5">
                    <span className="text-[11px] font-tech text-slate-400 block uppercase">TOPICS COVERED:</span>
                    {tier.statisticalTopics.map((topic, i) => (
                      <div key={i} className="text-xs font-mono text-slate-300 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                        <span>{topic}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2">
                    <ProgressIndicator
                      current={tier.unlockedByDefault ? 1 : 0}
                      total={tier.totalLevels}
                      label="SECTOR CLEARANCE"
                      variant={tier.id === 'ROOKIE' ? 'cyan' : tier.id === 'INTERMEDIATE' ? 'violet' : 'green'}
                    />
                  </div>
                </div>
              </GlowCard>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: PUZZLE ENGINE PREVIEW */}
      {activeTab === 'puzzle' && (
        <div className="max-w-4xl mx-auto space-y-6 animate-[fadeIn_0.3s_ease-out]">
          <div className="text-center space-y-2">
            <h2 className="font-tech text-2xl font-bold text-red-300">STATISTICAL PUZZLE ENGINE</h2>
            <p className="font-mono text-xs text-slate-400">
              Interactive Math Puzzle Container with Formula TeX Rendering & Keycode Converter
            </p>
          </div>

          <QuestionPanel
            puzzle={SAMPLE_ROOKIE_PUZZLE}
            onSubmitCode={(code) => {
              if (code === SAMPLE_ROOKIE_PUZZLE.codeFragment) {
                playSound('access_granted');
                addXP(SAMPLE_ROOKIE_PUZZLE.pointsXP, 'CORRECT STATISTICAL CALCULATION');
              } else {
                playSound('access_denied');
              }
            }}
          />
        </div>
      )}

      {/* TAB 4: AUDIO SYNTHESIZER BENCH */}
      {activeTab === 'audio' && (
        <div className="max-w-3xl mx-auto space-y-6 animate-[fadeIn_0.3s_ease-out]">
          <GlassPanel title="PROCEDURAL SCI-FI AUDIO SYNTHESIZER" subtitle="Zero External MP3 Assets Required // Web Audio API Oscillators">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[
                { name: 'hover', label: 'UI Hover Blip', icon: <Volume2 className="w-4 h-4 text-red-400" /> },
                { name: 'click', label: 'Button Click', icon: <Volume2 className="w-4 h-4 text-red-400" /> },
                { name: 'keypad_press', label: 'Keypad Tone', icon: <Volume2 className="w-4 h-4 text-red-400" /> },
                { name: 'lock_tick', label: 'Lock Mechanical Tick', icon: <Volume2 className="w-4 h-4 text-red-400" /> },
                { name: 'access_granted', label: 'Access Granted Chime', icon: <Volume2 className="w-4 h-4 text-rose-400" /> },
                { name: 'access_denied', label: 'Access Denied Error', icon: <Volume2 className="w-4 h-4 text-red-400" /> },
                { name: 'facility_scan', label: 'Facility Radar Scan', icon: <Volume2 className="w-4 h-4 text-red-400" /> },
                { name: 'xp_gain', label: 'XP Reward Shimmer', icon: <Award className="w-4 h-4 text-red-400" /> },
                { name: 'alarm', label: 'Security Alarm', icon: <Volume2 className="w-4 h-4 text-red-500" /> },
              ].map((item) => (
                <button
                  key={item.name}
                  onClick={() => handleTestSound(item.name as SciFiSoundName)}
                  className="p-4 rounded-xl bg-[#100000] border border-red-500/30 hover:border-red-400 hover:bg-red-500/20 transition-all text-left group flex items-center justify-between"
                >
                  <div>
                    <span className="font-tech text-xs font-bold text-slate-200 block uppercase">{item.label}</span>
                    <span className="font-mono text-[10px] text-red-400/80">play('{item.name}')</span>
                  </div>
                  <div className="group-hover:scale-125 transition-transform">{item.icon}</div>
                </button>
              ))}
            </div>
          </GlassPanel>
        </div>
      )}

      {/* Floating XP Notification Toast if triggered */}
      {state.recentXPUpdate && (
        <XPNotification
          amount={state.recentXPUpdate.amount}
          reason={state.recentXPUpdate.reason}
          onClose={clearXPNotification}
        />
      )}

      {/* Demo Modal */}
      <Modal isOpen={showDemoModal} onClose={() => setShowDemoModal(false)} title="FACILITY OVERRIDE DIAGNOSTIC">
        <div className="space-y-4 font-mono text-sm">
          <p className="text-slate-300">
            Welcome to the Statistical Escape Room architecture test suite. All foundation modules, animations, sound synthesizers, and component systems are compiled and operational.
          </p>
          <div className="p-3 rounded bg-red-950/40 border border-red-500/30 text-xs text-red-300">
            STATUS: 100% READY FOR LANDING PAGE & STORY MODULE IMPLEMENTATION.
          </div>
          <div className="flex justify-end">
            <FuturisticButton variant="primary" size="sm" onClick={() => setShowDemoModal(false)}>
              CONFIRM
            </FuturisticButton>
          </div>
        </div>
      </Modal>

      {/* Demo Cinematic Overlay */}
      {showCinematic && (
        <CinematicOverlay
          title="ALERT // FACILITY SECURITY CONTAINMENT"
          message="ATMOSPHERIC SEALS ENGAGED IN SECTOR 01. CALCULATE CENTRAL TENDENCY TO DECRYPT MAGNETIC LOCKS."
          type="alert"
          onContinue={() => setShowCinematic(false)}
        />
      )}

      {/* Demo Boot Loading Screen */}
      {showLoading && (
        <LoadingScreen onComplete={() => setShowLoading(false)} />
      )}
    </div>
  );
};
