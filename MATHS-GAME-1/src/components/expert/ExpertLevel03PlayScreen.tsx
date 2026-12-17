import React, { useState, useEffect } from 'react';
import { ShieldAlert, CheckCircle2, AlertCircle, Send, Activity, ArrowRight, Zap, KeyRound } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { GlassPanel } from '../ui/GlassPanel';
import { FuturisticButton } from '../ui/FuturisticButton';
import { NullHypothesisVisual } from './NullHypothesisVisual';
import { ConfidenceIntervalCoreVisual } from './ConfidenceIntervalCoreVisual';
import { SamplingDistributionVisual } from './SamplingDistributionVisual';
import { ExpertLock03Chamber } from './ExpertLock03Chamber';
import { ExpertLevel04Teaser } from './ExpertLevel04Teaser';
import { ExpertLevel04PlayScreen } from './ExpertLevel04PlayScreen';
import { getPuzzlesForLevel } from '../../data/puzzleData';

export const ExpertLevel03PlayScreen: React.FC = () => {
  const { state, addXP, addCodeFragment, playSound, nextLevel } = useGame();

  const [hasStartedLevel, setHasStartedLevel] = useState<boolean>(false);
  const [currentChallengeIdx, setCurrentChallengeIdx] = useState<number>(0); // 0, 1, 2
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isValidating, setIsValidating] = useState<boolean>(false);
  const [isCorrect, setIsCorrect] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);
  const [showCodeMemory, setShowCodeMemory] = useState<boolean>(false);
  const [phase, setPhase] = useState<'INTRO' | 'PUZZLE' | 'CODE_ASSEMBLY' | 'LOCK_03' | 'LEVEL_04_TEASER' | 'LEVEL_04_READY'>('INTRO');

  const levelPuzzles = getPuzzlesForLevel('exp-lvl-3');
  const puzzle = levelPuzzles[currentChallengeIdx] || levelPuzzles[0];

  useEffect(() => {
    playSound('facility_scan');
  }, [playSound]);

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!selectedOption || isValidating || isCorrect) return;

    playSound('click');
    setIsValidating(true);
    setIsError(false);
    playSound('facility_scan');

    setTimeout(() => {
      setIsValidating(false);

      if (selectedOption === puzzle.correctAnswer) {
        setIsCorrect(true);
        setIsError(false);
        playSound('access_granted');
        playSound('xp_gain');

        addXP(puzzle.pointsXP, `SOLVED EXPERT ${puzzle.concept}`);
        addCodeFragment(puzzle.id, puzzle.codeFragment, puzzle.concept, puzzle.order);

        setTimeout(() => {
          setShowCodeMemory(true);
        }, 600);
      } else {
        setIsError(true);
        playSound('access_denied');
      }
    }, 800);
  };

  const handleContinueNext = () => {
    playSound('click');
    setSelectedOption(null);
    setIsCorrect(false);
    setIsError(false);
    setShowCodeMemory(false);

    if (currentChallengeIdx < levelPuzzles.length - 1) {
      setCurrentChallengeIdx((prev) => prev + 1);
    } else {
      // Challenge 03 Complete -> Dramatic Code Assembly / Lock 03
      setPhase('CODE_ASSEMBLY');
    }
  };

  // Level 03 Intro Sequence
  if (phase === 'INTRO' || !hasStartedLevel) {
    return (
      <div className="relative z-10 min-h-screen w-full flex flex-col justify-between items-center p-4 sm:p-6 select-none bg-[#020005] font-mono">
        {/* Dark Metallic Crimson Ambient Atmosphere */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(220,38,38,0.45)_0%,rgba(2,0,5,0.99)_85%)]" />
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-red-600/15 rounded-full blur-3xl animate-pulse" />
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent animate-[pulse_2s_infinite]" />
        </div>

        {/* Top Telemetry Header */}
        <header className="relative z-20 w-full max-w-4xl flex items-center justify-between text-xs text-red-400 border-b border-red-500/20 pb-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
            <span className="font-tech text-xs font-bold tracking-widest text-slate-100 uppercase">
              MASTER ANALYST // OMEGA INFERENCE CORE
            </span>
          </div>
          <div className="text-red-400 font-bold font-tech">LEVEL 03 // LOCK 03</div>
        </header>

        {/* Massive Inference Engine Reveal Card */}
        <main className="relative z-10 my-auto max-w-xl w-full">
          <GlassPanel
            title="OMEGA FACILITY // LEVEL 03"
            subtitle="INFERENCE JUDGMENT"
            glowColor="red"
            className="text-center space-y-6 animate-[fadeIn_0.5s_ease-out]"
          >
            {/* Holographic Inference Reactor Icon */}
            <div className="relative mx-auto w-28 h-28 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-red-500/60 animate-[spin_10s_linear_infinite]" />
              <div className="w-20 h-20 rounded-full bg-red-950/90 border-2 border-red-500 flex items-center justify-center shadow-[0_0_50px_rgba(220,38,38,0.8)] animate-pulse">
                <Activity className="w-10 h-10 text-red-400" />
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-tech text-red-400 font-bold tracking-widest block uppercase">
                HIGH-LEVEL STATISTICAL INFERENCE
              </span>
              <h2 className="font-tech text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-white to-red-500 uppercase tracking-wider">
                INFERENCE JUDGMENT
              </h2>
              <p className="text-xs text-slate-300">
                PROBABILITY IS NO LONGER ENOUGH. YOU MUST MAKE THE DECISION.
              </p>
            </div>

            {/* Trial Briefing Telemetry */}
            <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 text-left font-mono text-xs space-y-3">
              <div className="text-center text-red-400 font-tech font-bold border-b border-red-950 pb-2 uppercase">
                THREE INFERENCE CHALLENGES DETECTED
              </div>

              <div className="grid grid-cols-3 gap-2 font-tech text-[10px] text-center">
                <div className="p-2 rounded bg-red-950/60 border border-red-500/40 text-red-300 font-bold">1. HYPOTHESIS TESTING</div>
                <div className="p-2 rounded bg-red-950/60 border border-red-500/40 text-red-300 font-bold">2. CONFIDENCE INTERVAL</div>
                <div className="p-2 rounded bg-red-950/60 border border-red-500/40 text-red-300 font-bold">3. SAMPLING DIST.</div>
              </div>

              <div className="p-2.5 rounded bg-red-900/30 border border-red-500/40 text-center text-red-300 font-tech font-bold text-xs uppercase tracking-widest">
                "MAKE THE STATISTICAL JUDGMENT. CHOOSE CAREFULLY."
              </div>
            </div>

            <div className="pt-2 flex justify-center">
              <FuturisticButton
                variant="danger"
                size="lg"
                onClick={() => {
                  playSound('click');
                  playSound('facility_scan');
                  setHasStartedLevel(true);
                  setPhase('PUZZLE');
                }}
                icon={<ArrowRight className="w-5 h-5" />}
              >
                BEGIN INFERENCE ANALYSIS
              </FuturisticButton>
            </div>
          </GlassPanel>
        </main>

        {/* Footer */}
        <footer className="relative z-20 w-full max-w-4xl flex items-center justify-between text-[11px] text-slate-500 border-t border-red-500/10 pt-3">
          <div>STATISTICAL OMEGA FACILITY // SECTOR 03</div>
          <div className="text-red-400 font-bold uppercase">INFERENCE JUDGMENT</div>
          <div>STATUS // ACTIVE</div>
        </footer>
      </div>
    );
  }

  // Dramatic Code Assembly Component
  if (phase === 'CODE_ASSEMBLY') {
    return (
      <div className="relative z-10 min-h-screen w-full flex flex-col justify-between items-center p-4 sm:p-6 select-none bg-[#020005] font-mono">
        <div className="absolute inset-0 pointer-events-none z-0">
          <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(220,38,38,0.45)_0%,rgba(2,0,5,0.98)_80%)]" />
        </div>

        <header className="relative z-20 w-full max-w-4xl flex items-center justify-between text-xs text-red-400 border-b border-red-500/20 pb-3">
          <span className="font-tech text-xs font-bold tracking-widest text-slate-100 uppercase">
            MASTER ANALYST // INFERENCE CODE ASSEMBLY
          </span>
          <span className="text-rose-400 font-bold font-tech">LEVEL 03 CODE COMPLETE</span>
        </header>

        <main className="relative z-10 max-w-xl w-full my-auto py-4">
          <GlassPanel
            title="INFERENCE CODE ASSEMBLY // LOCK 03 READY"
            subtitle="INFERENCE DECISION COMPLETE"
            glowColor="red"
            className="text-center space-y-6 animate-[fadeIn_0.5s_ease-out]"
          >
            <div className="mx-auto w-20 h-20 rounded-full bg-red-950/90 border-2 border-red-500 flex items-center justify-center shadow-[0_0_40px_rgba(220,38,38,0.8)]">
              <KeyRound className="w-10 h-10 text-red-400 animate-pulse" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-tech text-rose-400 font-bold tracking-widest block uppercase">
                ALL INFERENCE CHALLENGES VERIFIED
              </span>
              <h2 className="font-tech text-3xl font-black text-white uppercase tracking-wider">
                ASSEMBLED CODE: [150588502]
              </h2>
            </div>

            <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 text-left font-mono text-xs space-y-3">
              <div className="text-red-400 font-tech font-bold border-b border-red-950 pb-2 text-center uppercase">
                LEVEL 03 CODE FRAGMENT BREAKDOWN
              </div>
              <div className="grid grid-cols-3 gap-2 text-center font-tech text-xs">
                <div className="p-2.5 rounded bg-red-950/50 border border-red-500/40">
                  <span className="text-[10px] text-slate-400 block">FRAGMENT 01</span>
                  <strong className="text-white font-code text-sm">150</strong>
                </div>
                <div className="p-2.5 rounded bg-red-950/50 border border-red-500/40">
                  <span className="text-[10px] text-slate-400 block">FRAGMENT 02</span>
                  <strong className="text-white font-code text-sm">588</strong>
                </div>
                <div className="p-2.5 rounded bg-red-950/50 border border-red-500/40">
                  <span className="text-[10px] text-slate-400 block">FRAGMENT 03</span>
                  <strong className="text-white font-code text-sm">502</strong>
                </div>
              </div>
            </div>

            <div className="pt-2 flex justify-center">
              <FuturisticButton
                variant="danger"
                size="lg"
                onClick={() => setPhase('LOCK_03')}
                icon={<ArrowRight className="w-5 h-5" />}
              >
                PROCEED TO LOCK 03 ➔
              </FuturisticButton>
            </div>
          </GlassPanel>
        </main>

        <footer className="relative z-20 w-full max-w-4xl flex items-center justify-between text-[11px] text-slate-500 border-t border-red-500/10 pt-3">
          <div>STATISTICAL OMEGA FACILITY // SECTOR 03</div>
          <div className="text-red-400 font-bold uppercase">LOCK 03 IS READY</div>
          <div>STATUS // STANDBY</div>
        </footer>
      </div>
    );
  }

  // Physical Lock 03 Security Chamber
  if (phase === 'LOCK_03') {
    return (
      <ExpertLock03Chamber
        onUnlocked={() => {
          setPhase('LEVEL_04_TEASER');
        }}
      />
    );
  }

  // Level 04 Teaser Cinematic
  if (phase === 'LEVEL_04_TEASER') {
    return (
      <ExpertLevel04Teaser
        onContinue={() => {
          nextLevel(); // Advances currentLevelIndex from 3 to 4 in state
          setPhase('LEVEL_04_READY');
        }}
      />
    );
  }

  // Standing Level 04 Play State
  if (phase === 'LEVEL_04_READY') {
    return <ExpertLevel04PlayScreen />;
  }

  // Active Challenge Screen
  return (
    <div className="relative z-10 min-h-screen w-full flex flex-col justify-between items-center p-4 sm:p-6 select-none bg-[#020005]">
      {/* Background Lighting FX */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(220,38,38,0.45)_0%,rgba(2,0,5,0.98)_80%)]" />
      </div>

      {/* Top Telemetry Header (Game HUD) */}
      <header className="relative z-20 w-full max-w-4xl flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-[#050000]/85 border border-red-500/30 backdrop-blur-md shadow-xl font-mono text-xs">
        <div className="flex items-center gap-3">
          <span className="w-3 h-3 rounded-full bg-red-500 animate-ping" />
          <span className="font-tech text-xs md:text-sm font-bold tracking-widest text-slate-100 uppercase">
            MASTER ANALYST
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-[#050000]/80 border border-red-500/30 text-xs font-mono">
            <span className="text-slate-400">SECTOR:</span>
            <span className="text-red-300 font-bold font-tech uppercase">INFERENCE JUDGMENT</span>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-[#050000]/80 border border-red-500/30 text-xs font-mono text-slate-300">
            <span>LEVEL:</span>
            <strong className="text-white font-tech">03 / 04</strong>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-[#050000]/80 border border-red-500/30 text-xs font-mono">
            <span className="text-slate-400">PUZZLES:</span>
            <span className="text-red-300 font-bold font-tech">0{currentChallengeIdx + 1} / 03</span>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-[#050000]/80 border border-red-500/30 text-xs font-mono text-red-400">
            <span>LOCK 03:</span>
            <strong className="font-bold">LOCKED</strong>
          </div>

          <div className="flex items-center gap-1 text-slate-400">
            <ShieldAlert className="w-4 h-4 text-red-400" />
            <span>PLAYER: <strong className="text-white">{state.player.name}</strong></span>
          </div>

          <div className="flex items-center gap-1 text-red-300 font-bold">
            <Zap className="w-4 h-4 text-red-400" />
            <span>{state.player.totalXP} XP</span>
          </div>
        </div>
      </header>

      {/* Main Gameplay Screen Container */}
      <main className="relative z-10 max-w-2xl w-full my-auto py-4">
        {showCodeMemory ? (
          <GlassPanel
            title={`INFERENCE 0${puzzle.order} VERIFIED // FRAGMENT ACQUIRED`}
            subtitle={`CONCEPT: ${puzzle.concept}`}
            glowColor="red"
            className="text-center space-y-6 animate-[fadeIn_0.4s_ease-out]"
          >
            <div className="mx-auto w-16 h-16 rounded-full bg-red-950/80 border-2 border-red-400 flex items-center justify-center shadow-[0_0_30px_rgba(255,26,26,0.5)]">
              <CheckCircle2 className="w-8 h-8 text-rose-300" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-tech font-bold text-rose-400 block tracking-widest uppercase">
                INFERENCE VERIFIED // REMEMBER THIS CODE
              </span>
              <h2 className="font-tech text-3xl font-black text-white uppercase tracking-wider">
                CODE FRAGMENT: [{puzzle.codeFragment}]
              </h2>
            </div>

            <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 text-left font-mono text-xs space-y-2 text-slate-300">
              <div className="text-red-400 font-bold border-b border-red-950 pb-1 uppercase font-tech">
                EXPLANATION & ANALYSIS:
              </div>
              <p>{puzzle.calculationExplanation}</p>
            </div>

            <div className="pt-2 flex justify-center">
              <FuturisticButton variant="success" size="lg" onClick={handleContinueNext}>
                {currentChallengeIdx < levelPuzzles.length - 1
                  ? 'PROCEED TO NEXT INFERENCE CHALLENGE ➔'
                  : 'ASSEMBLE INFERENCE CODE FOR LOCK 03 ➔'}
              </FuturisticButton>
            </div>
          </GlassPanel>
        ) : (
          <GlassPanel
            title={`CHALLENGE 0${puzzle.order} // ${puzzle.title}`}
            subtitle={`STATISTICAL TOPIC: ${puzzle.statisticalTopic}`}
            glowColor="red"
            className="space-y-6"
          >
            {/* Visualizer Modules */}
            {puzzle.id === 'exp-l3-p1' && <NullHypothesisVisual />}
            {puzzle.id === 'exp-l3-p2' && <ConfidenceIntervalCoreVisual />}
            {puzzle.id === 'exp-l3-p3' && <SamplingDistributionVisual />}

            {/* Question Text Prompt */}
            <div className="p-4 rounded-xl bg-red-950/30 border border-red-500/40 text-slate-100 font-mono text-xs sm:text-sm leading-relaxed text-left">
              <span className="text-red-400 font-bold font-tech block mb-1 uppercase">
                EXPERT INFERENCE TASK 0{puzzle.order}:
              </span>
              {puzzle.questionText}
            </div>

            {/* Option Cards Grid */}
            {puzzle.options && (
              <form onSubmit={handleSubmit} className="space-y-4 font-mono">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {puzzle.options.map((opt) => {
                    const isSelected = selectedOption === opt.key;
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => {
                          if (isCorrect) return;
                          playSound('click');
                          setSelectedOption(opt.key);
                          setIsError(false);
                        }}
                        disabled={isValidating || isCorrect}
                        className={`p-3.5 rounded-xl border text-left transition-all flex items-center justify-between font-mono text-xs sm:text-sm ${
                          isSelected
                            ? 'border-red-400 bg-red-950/70 text-white shadow-[0_0_20px_rgba(220,38,38,0.5)]'
                            : 'border-red-950 bg-[#050000]/70 text-slate-300 hover:border-red-500/40 hover:bg-[#100000]'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`w-7 h-7 rounded-lg border flex items-center justify-center text-xs font-bold font-tech shrink-0 ${
                              isSelected
                                ? 'border-red-400 bg-red-500/20 text-red-300'
                                : 'border-red-900/50 bg-[#100000] text-slate-400'
                            }`}
                          >
                            {opt.key}
                          </span>
                          <span className="font-semibold">{opt.text}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {isError && (
                  <div className="p-3 rounded-lg bg-red-950/90 border border-red-500/60 text-red-300 text-xs flex items-center gap-2 animate-[bounce_0.2s_ease-out]">
                    <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                    <span>INCORRECT ANSWER // INFERENCE JUDGMENT REJECTED. RE-EVALUATE EQUATIONS.</span>
                  </div>
                )}

                <div className="pt-2 flex justify-end">
                  <FuturisticButton
                    variant="danger"
                    size="md"
                    type="submit"
                    disabled={!selectedOption || isValidating || isCorrect}
                    icon={<Send className="w-4 h-4" />}
                  >
                    {isValidating ? 'VERIFYING INFERENCE...' : 'SUBMIT INFERENCE'}
                  </FuturisticButton>
                </div>
              </form>
            )}
          </GlassPanel>
        )}
      </main>

      {/* Footer */}
      <footer className="relative z-20 w-full max-w-4xl flex items-center justify-between text-[11px] text-slate-500 border-t border-red-500/10 pt-3">
        <div>STATISTICAL OMEGA FACILITY // EXPERT MODE</div>
        <div className="text-red-400 font-bold uppercase">CHALLENGE 0{currentChallengeIdx + 1} OF 03</div>
        <div>STATUS // ACTIVE</div>
      </footer>
    </div>
  );
};
