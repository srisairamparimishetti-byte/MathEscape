import React, { useState, useEffect } from 'react';
import { ShieldAlert, CheckCircle2, AlertCircle, Send, Cpu, ArrowRight } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { GlassPanel } from '../ui/GlassPanel';
import { FuturisticButton } from '../ui/FuturisticButton';
import { DescriptiveDatasetVisual } from './DescriptiveDatasetVisual';
import { RegressionPredictionVisual } from './RegressionPredictionVisual';
import { PValueDecisionVisual } from './PValueDecisionVisual';
import { AdvancedLock04Chamber } from './AdvancedLock04Chamber';
import { AdvancedLock05Placeholder } from './AdvancedLock05Placeholder';
import { AdvancedLock05Chamber } from './AdvancedLock05Chamber';
import { AdvancedEscapeSequence } from './AdvancedEscapeSequence';
import { AdvancedMissionComplete } from './AdvancedMissionComplete';
import { getPuzzlesForLevel } from '../../data/puzzleData';

export const AdvancedLevel04PlayScreen: React.FC = () => {
  const { state, addXP, addCodeFragment, playSound } = useGame();

  const [hasStartedLevel, setHasStartedLevel] = useState<boolean>(false);
  const [currentChallengeIdx, setCurrentChallengeIdx] = useState<number>(0); // 0, 1, 2
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isValidating, setIsValidating] = useState<boolean>(false);
  const [isCorrect, setIsCorrect] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);
  const [showCodeMemory, setShowCodeMemory] = useState<boolean>(false);
  const [phase, setPhase] = useState<
    'INTRO' | 'PUZZLE' | 'LOCK_04' | 'POST_LOCK_PUZZLES' | 'LOCK_05_PLACEHOLDER' | 'LOCK_05_CHAMBER' | 'ESCAPE_SEQUENCE' | 'MISSION_COMPLETE'
  >('INTRO');

  const levelPuzzles = getPuzzlesForLevel('adv-lvl-4');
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

        addXP(puzzle.pointsXP, `SOLVED ADVANCED ${puzzle.concept}`);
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

    if (currentChallengeIdx === 0 && phase === 'PUZZLE') {
      // Challenge 01 complete -> Proceed directly to Lock 04
      setPhase('LOCK_04');
    } else if (currentChallengeIdx < levelPuzzles.length - 1) {
      setCurrentChallengeIdx((prev) => prev + 1);
    } else {
      // Challenge 03 complete -> Final Code Assembly / Lock 05 Placeholder
      setPhase('LOCK_05_PLACEHOLDER');
    }
  };

  // Level 04 Intro Sequence & Final Analytical Chamber UI
  if (phase === 'INTRO' || !hasStartedLevel) {
    return (
      <div className="relative z-10 min-h-screen w-full flex flex-col justify-between items-center p-4 sm:p-6 select-none bg-[#050000] font-mono">
        {/* Futuristic Background Lighting & Neural Grid */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(255,26,26,0.35)_0%,rgba(5,0,0,0.98)_85%)]" />
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-red-500/10 rounded-full blur-3xl animate-pulse" />
        </div>

        {/* Top Telemetry */}
        <header className="relative z-20 w-full max-w-4xl flex items-center justify-between text-xs text-red-400 border-b border-red-500/20 pb-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-400 animate-ping" />
            <span className="font-tech text-xs font-bold tracking-widest text-slate-200 uppercase">
              ADVANCED LEVEL 04 // INTELLIGENCE OVERRIDE
            </span>
          </div>
          <div className="text-red-300 font-bold font-tech">FINAL ANALYTICAL SYSTEM ONLINE</div>
        </header>

        {/* Holographic Intelligence Core Intro Container */}
        <main className="relative z-10 my-auto max-w-xl w-full">
          <GlassPanel
            title="ADVANCED LEVEL 04 // INTELLIGENCE OVERRIDE"
            subtitle="FINAL ANALYTICAL SYSTEM"
            glowColor="red"
            className="text-center space-y-6 animate-[fadeIn_0.5s_ease-out]"
          >
            {/* Central Intelligence Core Node */}
            <div className="relative mx-auto w-28 h-28 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-red-400/50 animate-[spin_12s_linear_infinite]" />
              <div className="w-20 h-20 rounded-full bg-red-950 border-2 border-red-400 flex items-center justify-center shadow-[0_0_40px_rgba(6,182,212,0.6)] animate-pulse">
                <Cpu className="w-10 h-10 text-red-300" />
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-tech text-red-400 font-bold tracking-widest block uppercase">
                ALL PREVIOUS STATISTICAL SYSTEMS CONNECTED
              </span>
              <h2 className="font-tech text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-300 via-white to-red-300 uppercase tracking-wider">
                INTELLIGENCE OVERRIDE
              </h2>
              <p className="text-xs text-slate-300">
                THREE FINAL ANALYTICAL CHALLENGES DETECTED // LOCK 04 ACTIVATION IMMINENT
              </p>
            </div>

            {/* Interconnected Intelligence Nodes */}
            <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 text-left font-mono text-xs space-y-3 relative overflow-hidden">
              <div className="text-center text-red-400 font-tech font-bold border-b border-red-950 pb-2 uppercase">
                SYNCHRONIZED STATISTICAL NODES
              </div>

              <div className="grid grid-cols-3 gap-2 font-tech text-[10px] py-1 text-center">
                <div className="p-2 rounded bg-red-950/60 border border-red-500/40 text-red-300 font-bold">MEAN</div>
                <div className="p-2 rounded bg-red-950/60 border border-red-500/40 text-red-300 font-bold">PROBABILITY</div>
                <div className="p-2 rounded bg-red-950/60 border border-red-500/40 text-red-300 font-bold">VARIANCE</div>
                <div className="p-2 rounded bg-red-950/60 border border-red-500/40 text-red-300 font-bold">CORRELATION</div>
                <div className="p-2 rounded bg-red-950/60 border border-red-500/40 text-red-300 font-bold">INFERENCE</div>
                <div className="p-2 rounded bg-red-950/60 border border-red-500/40 text-red-300 font-bold">REGRESSION</div>
              </div>

              <div className="p-2.5 rounded bg-red-900/40 border border-red-400/50 text-center text-red-300 font-tech font-bold text-xs uppercase tracking-widest space-y-1">
                <div>"STATISTICAL SYSTEMS SYNCHRONIZED."</div>
                <div className="text-white text-[11px]">"FINAL ANALYSIS BEGIN."</div>
              </div>
            </div>

            <div className="pt-2 flex justify-center">
              <FuturisticButton
                variant="violet"
                size="lg"
                onClick={() => {
                  playSound('click');
                  playSound('facility_scan');
                  setHasStartedLevel(true);
                  setPhase('PUZZLE');
                }}
                icon={<ArrowRight className="w-5 h-5" />}
              >
                BEGIN FINAL ANALYSIS
              </FuturisticButton>
            </div>
          </GlassPanel>
        </main>

        {/* Footer */}
        <footer className="relative z-20 w-full max-w-4xl flex items-center justify-between text-[11px] text-slate-500 border-t border-red-500/10 pt-3">
          <div>ADVANCED LEVEL 04 // FINAL SECTOR</div>
          <div className="text-red-400 font-bold uppercase">INTEGRATED ANALYSIS</div>
          <div>STATUS // ACTIVE</div>
        </footer>
      </div>
    );
  }

  if (phase === 'LOCK_05_PLACEHOLDER') {
    return <AdvancedLock05Placeholder onContinue={() => setPhase('LOCK_05_CHAMBER')} />;
  }

  if (phase === 'LOCK_05_CHAMBER') {
    return (
      <AdvancedLock05Chamber
        onUnlocked={() => {
          setPhase('ESCAPE_SEQUENCE');
        }}
      />
    );
  }

  if (phase === 'ESCAPE_SEQUENCE') {
    return (
      <AdvancedEscapeSequence
        onComplete={() => {
          setPhase('MISSION_COMPLETE');
        }}
      />
    );
  }

  if (phase === 'MISSION_COMPLETE') {
    return <AdvancedMissionComplete />;
  }

  if (phase === 'LOCK_04') {
    return (
      <AdvancedLock04Chamber
        onUnlocked={() => {
          setCurrentChallengeIdx(1);
          setPhase('POST_LOCK_PUZZLES');
        }}
      />
    );
  }

  return (
    <div className="relative z-10 min-h-screen w-full flex flex-col justify-between items-center p-4 sm:p-6 select-none bg-[#050000]">
      {/* Background Lighting FX */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(255,26,26,0.4)_0%,rgba(5,0,0,0.98)_80%)]" />
      </div>

      {/* Top Telemetry Header */}
      <header className="relative z-20 w-full max-w-4xl flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-[#050000]/85 border border-red-500/30 backdrop-blur-md shadow-xl font-mono text-xs">
        <div className="flex items-center gap-3">
          <span className="w-3 h-3 rounded-full bg-red-400 animate-ping" />
          <span className="font-tech text-xs md:text-sm font-bold tracking-widest text-slate-200 uppercase">
            ADVANCED MODE // LEVEL 04 — INTELLIGENCE OVERRIDE
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-[#050000]/80 border border-red-500/30 text-xs font-mono">
            <span className="text-slate-400">ANALYSIS:</span>
            <span className="text-red-300 font-bold">0{currentChallengeIdx + 1} / 03</span>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-[#050000]/80 border border-red-500/30 text-xs font-mono text-red-300">
            <span>LOCKS:</span>
            <span className="font-bold text-red-400">{phase === 'POST_LOCK_PUZZLES' ? '04 / 05' : '03 / 05'}</span>
          </div>

          <div className="flex items-center gap-1 text-slate-400">
            <ShieldAlert className="w-4 h-4 text-red-400" />
            <span>PLAYER: <strong className="text-white">{state.player.name}</strong></span>
          </div>
        </div>
      </header>

      {/* Main Gameplay Screen Container */}
      <main className="relative z-10 max-w-2xl w-full my-auto py-4">
        {showCodeMemory ? (
          <GlassPanel
            title={`OVERRIDE ANALYSIS 0${puzzle.order} COMPLETE // FRAGMENT ACQUIRED`}
            subtitle={`CONCEPT: ${puzzle.concept}`}
            glowColor="red"
            className="text-center space-y-6 animate-[fadeIn_0.4s_ease-out]"
          >
            <div className="mx-auto w-16 h-16 rounded-full bg-red-950/80 border-2 border-red-400 flex items-center justify-center shadow-[0_0_30px_rgba(255,26,26,0.5)]">
              <CheckCircle2 className="w-8 h-8 text-rose-300" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-tech font-bold text-rose-400 block tracking-widest uppercase">
                {currentChallengeIdx === 0 ? 'DESCRIPTIVE SYSTEM VERIFIED' : currentChallengeIdx === 1 ? 'REGRESSION SYSTEM VERIFIED' : 'FINAL INFERENCE VERIFIED'}
              </span>
              <h2 className="font-tech text-3xl font-black text-white uppercase tracking-wider">
                CODE FRAGMENT ACQUIRED: [{puzzle.codeFragment}]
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
                {currentChallengeIdx === 0
                  ? 'PROCEED TO LOCK 04 ➔'
                  : currentChallengeIdx < levelPuzzles.length - 1
                  ? 'PROCEED TO NEXT ANALYSIS ➔'
                  : 'ASSEMBLE MASTER CODE FOR LOCK 05 ➔'}
              </FuturisticButton>
            </div>
          </GlassPanel>
        ) : (
          <GlassPanel
            title={`ANALYSIS 0${puzzle.order} // ${puzzle.title}`}
            subtitle={`STATISTICAL TOPIC: ${puzzle.statisticalTopic}`}
            glowColor="red"
            className="space-y-6"
          >
            {/* Visualizer Modules */}
            {puzzle.id === 'adv-l4-p1' && <DescriptiveDatasetVisual />}
            {puzzle.id === 'adv-l4-p2' && <RegressionPredictionVisual />}
            {puzzle.id === 'adv-l4-p3' && <PValueDecisionVisual />}

            {/* Question Text Prompt */}
            <div className="p-4 rounded-xl bg-red-950/40 border border-red-500/40 text-slate-100 font-mono text-xs sm:text-sm leading-relaxed text-left">
              <span className="text-red-400 font-bold font-tech block mb-1 uppercase">
                INTELLIGENCE OVERRIDE TASK 0{puzzle.order}:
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
                            ? 'border-red-400 bg-red-900/60 text-white shadow-[0_0_20px_rgba(6,182,212,0.4)]'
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
                  <div className="p-3 rounded-lg bg-red-950/80 border border-red-500/60 text-red-300 text-xs flex items-center gap-2 animate-[bounce_0.2s_ease-out]">
                    <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                    <span>INCORRECT ANSWER // ANALYTICAL CODE REJECTED. RE-EVALUATE EQUATIONS.</span>
                  </div>
                )}

                <div className="pt-2 flex justify-end">
                  <FuturisticButton
                    variant="violet"
                    size="md"
                    type="submit"
                    disabled={!selectedOption || isValidating || isCorrect}
                    icon={<Send className="w-4 h-4" />}
                  >
                    {isValidating ? 'VERIFYING ANALYSIS...' : 'SUBMIT ANALYSIS'}
                  </FuturisticButton>
                </div>
              </form>
            )}
          </GlassPanel>
        )}
      </main>

      {/* Footer */}
      <footer className="relative z-20 w-full max-w-4xl flex items-center justify-between text-[11px] text-slate-500 border-t border-red-500/10 pt-3">
        <div>ADVANCED LEVEL 04 // INTELLIGENCE OVERRIDE</div>
        <div className="text-red-400 font-bold uppercase">CHALLENGE 0{currentChallengeIdx + 1} OF 03</div>
        <div>STATUS // ACTIVE</div>
      </footer>
    </div>
  );
};
