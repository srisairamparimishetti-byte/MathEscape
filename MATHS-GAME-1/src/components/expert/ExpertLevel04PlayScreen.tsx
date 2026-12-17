import React, { useState, useEffect } from 'react';
import { ShieldAlert, CheckCircle2, AlertCircle, Send, ArrowRight, Zap } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { GlassPanel } from '../ui/GlassPanel';
import { FuturisticButton } from '../ui/FuturisticButton';
import { OmegaDescriptiveCoreVisual } from './OmegaDescriptiveCoreVisual';
import { OmegaRegressionCoreVisual } from './OmegaRegressionCoreVisual';
import { FinalHypothesisEngineVisual } from './FinalHypothesisEngineVisual';
import { ExpertLock04Chamber } from './ExpertLock04Chamber';
import { ExpertLock05Chamber } from './ExpertLock05Chamber';
import { ExpertFinalEscapeCinematic } from './ExpertFinalEscapeCinematic';
import { ExpertMissionCompleteScreen } from './ExpertMissionCompleteScreen';
import { getPuzzlesForLevel } from '../../data/puzzleData';

export const ExpertLevel04PlayScreen: React.FC = () => {
  const { state, addXP, addCodeFragment, playSound } = useGame();

  const [hasStartedLevel, setHasStartedLevel] = useState<boolean>(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isValidating, setIsValidating] = useState<boolean>(false);
  const [isCorrect, setIsCorrect] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);
  const [showCodeMemory, setShowCodeMemory] = useState<boolean>(false);
  const [phase, setPhase] = useState<
    | 'INTRO'
    | 'CHALLENGE_01'
    | 'LOCK_04'
    | 'CHALLENGE_02'
    | 'CHALLENGE_03'
    | 'CODE_ASSEMBLY'
    | 'LOCK_05'
    | 'FINAL_ESCAPE_CINEMATIC'
    | 'MISSION_COMPLETE'
  >('INTRO');

  const levelPuzzles = getPuzzlesForLevel('exp-lvl-4');

  let activePuzzleIdx = 0;
  if (phase === 'CHALLENGE_02') activePuzzleIdx = 1;
  if (phase === 'CHALLENGE_03') activePuzzleIdx = 2;

  const puzzle = levelPuzzles[activePuzzleIdx] || levelPuzzles[0];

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

    if (phase === 'CHALLENGE_01') {
      setPhase('LOCK_04');
    } else if (phase === 'CHALLENGE_02') {
      setPhase('CHALLENGE_03');
    } else if (phase === 'CHALLENGE_03') {
      setPhase('CODE_ASSEMBLY');
    }
  };

  // Level 04 Entry Cinematic Phase
  if (phase === 'INTRO' || !hasStartedLevel) {
    return (
      <div className="relative z-10 min-h-screen w-full flex flex-col justify-between items-center p-4 sm:p-6 select-none bg-[#020005] font-mono">
        <div className="absolute inset-0 pointer-events-none z-0">
          <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(220,38,38,0.55)_0%,rgba(2,0,5,0.99)_85%)]" />
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-red-600/20 rounded-full blur-3xl animate-pulse" />
        </div>

        <header className="relative z-20 w-full max-w-4xl flex items-center justify-between text-xs text-red-400 border-b border-red-500/20 pb-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
            <span className="font-tech text-xs font-bold tracking-widest text-slate-100 uppercase">
              MASTER ANALYST // OMEGA FINAL CORE
            </span>
          </div>
          <div className="text-red-400 font-bold font-tech">LEVEL 04 // LOCK 04 & LOCK 05</div>
        </header>

        <main className="relative z-10 my-auto max-w-xl w-full">
          <GlassPanel
            title="OMEGA FACILITY // FINAL LEVEL 04"
            subtitle="OMEGA OVERRIDE — FINAL STATISTICAL INTELLIGENCE"
            glowColor="red"
            className="text-center space-y-6 animate-[fadeIn_0.5s_ease-out]"
          >
            <div className="relative mx-auto w-32 h-32 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-red-500/80 animate-[spin_8s_linear_infinite]" />
              <div className="w-24 h-24 rounded-full bg-red-950 border-2 border-red-500 flex items-center justify-center shadow-[0_0_60px_rgba(220,38,38,0.9)] animate-pulse">
                <span className="font-tech text-5xl font-black text-red-400">Ω</span>
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-tech text-red-400 font-bold tracking-widest block uppercase">
                ALL PREVIOUS STATISTICAL CORES BREACHED. THE FINAL CORE REMAINS.
              </span>
              <h2 className="font-tech text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-white to-red-600 uppercase tracking-wider">
                OMEGA OVERRIDE
              </h2>
              <p className="text-xs text-slate-300">
                THREE ANALYTICAL DECISIONS // TWO FINAL LOCKS // ONE ESCAPE
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 text-left font-mono text-xs space-y-3">
              <div className="text-center text-red-400 font-tech font-bold border-b border-red-950 pb-2 uppercase">
                FINAL OMEGA PROTOCOL SEQUENCE
              </div>

              <div className="grid grid-cols-3 gap-2 font-tech text-[10px] text-center">
                <div className="p-2 rounded bg-red-950/60 border border-red-500/40 text-red-300 font-bold">1. DESCRIPTIVE CORE (LOCK 04)</div>
                <div className="p-2 rounded bg-red-950/60 border border-red-500/40 text-red-300 font-bold">2. REGRESSION CORE</div>
                <div className="p-2 rounded bg-red-950/60 border border-red-500/40 text-red-300 font-bold">3. HYPOTHESIS (LOCK 05)</div>
              </div>

              <div className="p-2.5 rounded bg-red-900/40 border border-red-500/40 text-center text-red-300 font-tech font-bold text-xs uppercase tracking-widest">
                "BEGIN THE OMEGA OVERRIDE. SURVIVE THE FINAL TRIAL."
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
                  setPhase('CHALLENGE_01');
                }}
                icon={<ArrowRight className="w-5 h-5" />}
              >
                BEGIN THE OMEGA OVERRIDE ➔
              </FuturisticButton>
            </div>
          </GlassPanel>
        </main>

        <footer className="relative z-20 w-full max-w-4xl flex items-center justify-between text-[11px] text-slate-500 border-t border-red-500/10 pt-3">
          <div>STATISTICAL OMEGA FACILITY // SECTOR 04</div>
          <div className="text-red-400 font-bold uppercase">FINAL LEVEL</div>
          <div>STATUS // ACTIVE</div>
        </footer>
      </div>
    );
  }

  // Lock 04 Physical Gate Chamber
  if (phase === 'LOCK_04') {
    return (
      <ExpertLock04Chamber
        onUnlocked={() => {
          setPhase('CHALLENGE_02');
        }}
      />
    );
  }

  // Final Code Assembly Phase (Combining 5050 + 28 + 12 -> 50502812)
  if (phase === 'CODE_ASSEMBLY') {
    return (
      <div className="relative z-10 min-h-screen w-full flex flex-col justify-between items-center p-4 sm:p-6 select-none bg-[#020005] font-mono">
        <div className="absolute inset-0 pointer-events-none z-0">
          <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(220,38,38,0.5)_0%,rgba(2,0,5,0.98)_80%)]" />
        </div>

        <header className="relative z-20 w-full max-w-4xl flex items-center justify-between text-xs text-red-400 border-b border-red-500/20 pb-3">
          <span className="font-tech text-xs font-bold tracking-widest text-slate-100 uppercase">
            MASTER ANALYST // OMEGA FINAL CODE ASSEMBLY
          </span>
          <span className="text-rose-400 font-bold font-tech">FINAL CODE COMPLETE</span>
        </header>

        <main className="relative z-10 max-w-xl w-full my-auto py-4">
          <GlassPanel
            title="OMEGA FINAL CODE ASSEMBLY // LOCK 05 READY"
            subtitle="FINAL STATISTICAL CODE GENERATED"
            glowColor="red"
            className="text-center space-y-6 animate-[fadeIn_0.5s_ease-out]"
          >
            <div className="mx-auto w-24 h-24 rounded-full bg-red-950 border-2 border-red-500 flex items-center justify-center shadow-[0_0_50px_rgba(220,38,38,0.9)]">
              <span className="font-tech text-4xl font-black text-red-400 animate-pulse">Ω</span>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-tech text-rose-400 font-bold tracking-widest block uppercase">
                ALL LEVEL 04 FRAGMENTS SYNTHESIZED
              </span>
              <h2 className="font-tech text-3xl font-black text-white uppercase tracking-wider">
                FINAL CODE: [50502812]
              </h2>
            </div>

            <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 text-left font-mono text-xs space-y-3">
              <div className="text-red-400 font-tech font-bold border-b border-red-950 pb-2 text-center uppercase">
                LEVEL 04 CODE FRAGMENT BREAKDOWN
              </div>
              <div className="grid grid-cols-3 gap-2 text-center font-tech text-xs">
                <div className="p-2.5 rounded bg-red-950/50 border border-red-500/40">
                  <span className="text-[10px] text-slate-400 block">FRAGMENT 01</span>
                  <strong className="text-white font-code text-sm">5050</strong>
                </div>
                <div className="p-2.5 rounded bg-red-950/50 border border-red-500/40">
                  <span className="text-[10px] text-slate-400 block">FRAGMENT 02</span>
                  <strong className="text-white font-code text-sm">28</strong>
                </div>
                <div className="p-2.5 rounded bg-red-950/50 border border-red-500/40">
                  <span className="text-[10px] text-slate-400 block">FRAGMENT 03</span>
                  <strong className="text-white font-code text-sm">12</strong>
                </div>
              </div>
            </div>

            <div className="pt-2 flex justify-center">
              <FuturisticButton
                variant="danger"
                size="lg"
                onClick={() => setPhase('LOCK_05')}
                icon={<ArrowRight className="w-5 h-5" />}
              >
                PROCEED TO FINAL LOCK 05 ➔
              </FuturisticButton>
            </div>
          </GlassPanel>
        </main>

        <footer className="relative z-20 w-full max-w-4xl flex items-center justify-between text-[11px] text-slate-500 border-t border-red-500/10 pt-3">
          <div>STATISTICAL OMEGA FACILITY // SECTOR 04</div>
          <div className="text-red-400 font-bold uppercase">LOCK 05 READY</div>
          <div>STATUS // STANDBY</div>
        </footer>
      </div>
    );
  }

  // Lock 05 Physical Gate Chamber
  if (phase === 'LOCK_05') {
    return (
      <ExpertLock05Chamber
        onUnlocked={() => {
          setPhase('FINAL_ESCAPE_CINEMATIC');
        }}
      />
    );
  }

  // Final Escape Cinematic Phase
  if (phase === 'FINAL_ESCAPE_CINEMATIC') {
    return (
      <ExpertFinalEscapeCinematic
        onComplete={() => {
          setPhase('MISSION_COMPLETE');
        }}
      />
    );
  }

  // Final Mission Complete Screen
  if (phase === 'MISSION_COMPLETE') {
    return <ExpertMissionCompleteScreen />;
  }

  // Active Challenge Screens (CHALLENGE_01, CHALLENGE_02, CHALLENGE_03)
  return (
    <div className="relative z-10 min-h-screen w-full flex flex-col justify-between items-center p-4 sm:p-6 select-none bg-[#020005]">
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(220,38,38,0.45)_0%,rgba(2,0,5,0.98)_80%)]" />
      </div>

      {/* Top Telemetry Header (HUD) */}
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
            <span className="text-red-300 font-bold font-tech uppercase">OMEGA OVERRIDE</span>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-[#050000]/80 border border-red-500/30 text-xs font-mono text-slate-300">
            <span>LEVEL:</span>
            <strong className="text-white font-tech">04 / 04 (FINAL)</strong>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-[#050000]/80 border border-red-500/30 text-xs font-mono">
            <span className="text-slate-400">PUZZLES:</span>
            <span className="text-red-300 font-bold font-tech">0{puzzle.order} / 03</span>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-[#050000]/80 border border-red-500/30 text-xs font-mono text-red-400">
            <span>LOCKS:</span>
            <strong className="font-bold">{phase === 'CHALLENGE_01' ? 'LOCK 04 (LOCKED)' : 'LOCK 05 (LOCKED)'}</strong>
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
            title={`OMEGA 0${puzzle.order} VERIFIED // FRAGMENT ACQUIRED`}
            subtitle={`CONCEPT: ${puzzle.concept}`}
            glowColor="red"
            className="text-center space-y-6 animate-[fadeIn_0.4s_ease-out]"
          >
            <div className="mx-auto w-16 h-16 rounded-full bg-red-950/80 border-2 border-red-400 flex items-center justify-center shadow-[0_0_30px_rgba(255,26,26,0.5)]">
              <CheckCircle2 className="w-8 h-8 text-rose-300" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-tech font-bold text-rose-400 block tracking-widest uppercase">
                OMEGA ANALYSIS VERIFIED // REMEMBER THIS CODE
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
                {phase === 'CHALLENGE_01' && 'PROCEED TO LOCK 04 ➔'}
                {phase === 'CHALLENGE_02' && 'PROCEED TO FINAL CHALLENGE ➔'}
                {phase === 'CHALLENGE_03' && 'ASSEMBLE FINAL OMEGA CODE ➔'}
              </FuturisticButton>
            </div>
          </GlassPanel>
        ) : (
          <GlassPanel
            title={`FINAL TRIAL 0${puzzle.order} // ${puzzle.title}`}
            subtitle={`STATISTICAL TOPIC: ${puzzle.statisticalTopic}`}
            glowColor="red"
            className="space-y-6"
          >
            {/* Visualizer Modules */}
            {puzzle.id === 'exp-l4-p1' && <OmegaDescriptiveCoreVisual />}
            {puzzle.id === 'exp-l4-p2' && <OmegaRegressionCoreVisual />}
            {puzzle.id === 'exp-l4-p3' && <FinalHypothesisEngineVisual />}

            {/* Question Text Prompt */}
            <div className="p-4 rounded-xl bg-red-950/30 border border-red-500/40 text-slate-100 font-mono text-xs sm:text-sm leading-relaxed text-left">
              <span className="text-red-400 font-bold font-tech block mb-1 uppercase">
                EXPERT FINAL TASK 0{puzzle.order}:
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
                    <span>INCORRECT ANSWER // OMEGA ANALYSIS REJECTED. RE-EVALUATE EQUATIONS.</span>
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
                    {isValidating ? 'VERIFYING ANALYSIS...' : 'SUBMIT OMEGA ANALYSIS'}
                  </FuturisticButton>
                </div>
              </form>
            )}
          </GlassPanel>
        )}
      </main>

      {/* Footer */}
      <footer className="relative z-20 w-full max-w-4xl flex items-center justify-between text-[11px] text-slate-500 border-t border-red-500/10 pt-3">
        <div>STATISTICAL OMEGA FACILITY // EXPERT FINAL LEVEL</div>
        <div className="text-red-400 font-bold uppercase">CHALLENGE 0{puzzle.order} OF 03</div>
        <div>STATUS // ACTIVE</div>
      </footer>
    </div>
  );
};
