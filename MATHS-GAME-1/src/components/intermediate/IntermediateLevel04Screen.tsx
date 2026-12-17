import React, { useState } from 'react';
import { ShieldAlert, CheckCircle2, AlertCircle, ArrowLeft, Send, Cpu, Activity, ArrowRight } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { GlassPanel } from '../ui/GlassPanel';
import { FuturisticButton } from '../ui/FuturisticButton';
import { ScatterCorrelationVisual } from './ScatterCorrelationVisual';
import { RegressionLineVisual } from './RegressionLineVisual';
import { DeterminationR2Visual } from './DeterminationR2Visual';
import { IntermediateLock04Chamber } from './IntermediateLock04Chamber';
import { IntermediateLock05Placeholder } from './IntermediateLock05Placeholder';
import { IntermediateLock05Chamber } from './IntermediateLock05Chamber';
import { IntermediateMissionComplete } from './IntermediateMissionComplete';
import { getPuzzlesForLevel } from '../../data/puzzleData';

export const IntermediateLevel04Screen: React.FC = () => {
  const { state, addXP, addCodeFragment, resetMission, playSound } = useGame();

  const [hasCompletedIntro, setHasCompletedIntro] = useState(false);
  const [currentChallengeIdx, setCurrentChallengeIdx] = useState(0); // 0 = Challenge 01, 1 = Challenge 02, 2 = Challenge 03
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isValidating, setIsValidating] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [isError, setIsError] = useState(false);
  const [showCodeMemory, setShowCodeMemory] = useState(false);
  const [phase, setPhase] = useState<'PUZZLE' | 'LOCK_04' | 'LOCK_05_PLACEHOLDER' | 'LOCK_05' | 'MISSION_COMPLETE'>('PUZZLE');

  const levelPuzzles = getPuzzlesForLevel('inter-lvl-4');
  const puzzle = levelPuzzles[currentChallengeIdx] || levelPuzzles[0];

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

        addXP(puzzle.pointsXP, `SOLVED INTERMEDIATE ${puzzle.concept}`);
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

    if (currentChallengeIdx === 0) {
      // After Challenge 01, transition directly to Lock 04
      setPhase('LOCK_04');
    } else if (currentChallengeIdx === 1) {
      // After Challenge 02, move to Challenge 03
      setCurrentChallengeIdx(2);
    } else {
      // After Challenge 03, move to Lock 05 Placeholder
      setPhase('LOCK_05_PLACEHOLDER');
    }
  };

  if (!hasCompletedIntro) {
    return (
      <div className="relative z-10 min-h-screen w-full flex flex-col justify-between items-center p-4 sm:p-6 select-none bg-[#050000] font-mono">
        <div className="absolute inset-0 pointer-events-none z-0">
          <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(255,26,26,0.45)_0%,rgba(5,0,0,0.98)_85%)]" />
        </div>

        <main className="relative z-10 my-auto max-w-xl w-full">
          <GlassPanel
            title="INTERMEDIATE LEVEL 04 // ADVANCED ANALYSIS CORE"
            subtitle="FINAL ANALYTICAL CHAMBER"
            glowColor="red"
            className="text-center space-y-6 animate-[fadeIn_0.5s_ease-out]"
          >
            <div className="mx-auto w-20 h-20 rounded-full bg-red-950 border-2 border-red-400 flex items-center justify-center shadow-[0_0_40px_rgba(255,26,26,0.6)] animate-pulse">
              <Activity className="w-10 h-10 text-red-300" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-tech text-red-400 font-bold tracking-widest uppercase block">
                STATISTICAL RELATIONSHIPS DETECTED
              </span>
              <h2 className="font-tech text-3xl font-black text-white uppercase tracking-wider">
                ADVANCED ANALYSIS CORE
              </h2>
              <p className="text-xs text-slate-300">
                Three analytical systems remain. Complete the first system to access LOCK 04.
              </p>
            </div>

            <div className="pt-2 flex justify-center">
              <FuturisticButton
                variant="primary"
                size="lg"
                onClick={() => {
                  playSound('click');
                  playSound('facility_scan');
                  setHasCompletedIntro(true);
                }}
                icon={<ArrowRight className="w-5 h-5" />}
              >
                BEGIN ANALYSIS
              </FuturisticButton>
            </div>
          </GlassPanel>
        </main>
      </div>
    );
  }

  if (phase === 'MISSION_COMPLETE') {
    return <IntermediateMissionComplete />;
  }

  if (phase === 'LOCK_05') {
    return (
      <IntermediateLock05Chamber
        onUnlocked={() => {
          setPhase('MISSION_COMPLETE');
        }}
      />
    );
  }

  if (phase === 'LOCK_05_PLACEHOLDER') {
    return (
      <IntermediateLock05Placeholder
        onStartLock05={() => {
          setPhase('LOCK_05');
        }}
      />
    );
  }

  if (phase === 'LOCK_04') {
    return (
      <IntermediateLock04Chamber
        onUnlocked={() => {
          // After Lock 04 unlocks, move to Challenge 02
          setCurrentChallengeIdx(1);
          setPhase('PUZZLE');
        }}
      />
    );
  }

  return (
    <div className="relative z-10 min-h-screen w-full flex flex-col justify-between items-center p-4 sm:p-6 select-none bg-[#050000]">
      {/* Background Lighting FX */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(255,26,26,0.45)_0%,rgba(5,0,0,0.98)_80%)]" />
      </div>

      {/* Top Intermediate Telemetry Header */}
      <header className="relative z-20 w-full max-w-4xl flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-[#050000]/85 border border-red-500/30 backdrop-blur-md shadow-xl font-mono text-xs">
        <div className="flex items-center gap-3">
          <span className="w-3 h-3 rounded-full bg-red-400 animate-ping" />
          <span className="font-tech text-xs md:text-sm font-bold tracking-widest text-slate-200 uppercase">
            INTERMEDIATE MODE // LEVEL 04 — ADVANCED ANALYSIS CORE
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-[#050000]/80 border border-red-500/30 text-xs font-mono">
            <span className="text-slate-400">ANALYSIS:</span>
            <span className="text-red-300 font-bold">0{currentChallengeIdx + 1} / 03</span>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-[#050000]/80 border border-red-500/30 text-xs font-mono text-red-300">
            <span>LOCKS:</span>
            <span className="font-bold text-red-400">{currentChallengeIdx > 0 ? '04 / 05' : '03 / 05'}</span>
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
            title={`ANALYSIS 0${puzzle.order} COMPLETE // CODE FRAGMENT ACQUIRED`}
            subtitle={`CONCEPT: ${puzzle.concept}`}
            glowColor="red"
            className="text-center space-y-6 animate-[fadeIn_0.4s_ease-out]"
          >
            <div className="mx-auto w-16 h-16 rounded-full bg-red-950/80 border-2 border-red-400 flex items-center justify-center shadow-[0_0_30px_rgba(255,26,26,0.5)]">
              <CheckCircle2 className="w-8 h-8 text-rose-300" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-tech font-bold text-rose-400 block tracking-widest uppercase">
                STATISTICAL ANALYSIS VERIFIED
              </span>
              <h2 className="font-tech text-3xl font-black text-white uppercase tracking-wider">
                FRAGMENT ACQUIRED: {puzzle.codeFragment}
              </h2>
            </div>

            <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 text-left font-mono text-xs space-y-2 text-slate-300">
              <div className="text-red-400 font-bold border-b border-red-950 pb-1">
                EXPLANATION:
              </div>
              <p>{puzzle.calculationExplanation}</p>
            </div>

            <div className="pt-2 flex justify-center">
              <FuturisticButton variant="success" size="lg" onClick={handleContinueNext}>
                {currentChallengeIdx === 0
                  ? 'PROCEED TO SECURITY LOCK 04 ➔'
                  : currentChallengeIdx === 1
                  ? 'PROCEED TO ANALYSIS 03 ➔'
                  : 'ASSEMBLE FINAL CODE FOR LOCK 05 ➔'}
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
            {puzzle.id === 'inter-l4-p1' && <ScatterCorrelationVisual />}
            {puzzle.id === 'inter-l4-p2' && <RegressionLineVisual />}
            {puzzle.id === 'inter-l4-p3' && <DeterminationR2Visual />}

            {/* Question Text Prompt */}
            <div className="p-4 rounded-xl bg-red-950/40 border border-red-500/40 text-slate-100 font-mono text-xs sm:text-sm leading-relaxed text-left">
              <span className="text-red-400 font-bold font-tech block mb-1 uppercase">
                CHALLENGE TASK 0{puzzle.order}:
              </span>
              {puzzle.questionText}
            </div>

            {/* Option Cards Grid */}
            {puzzle.options && (
              <form onSubmit={handleSubmit} className="space-y-4 font-mono">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
                  {puzzle.options.map((opt) => (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => {
                        playSound('hover');
                        setSelectedOption(opt.key);
                        setIsError(false);
                      }}
                      disabled={isValidating || isCorrect}
                      className={`
                        p-3.5 rounded-xl border-2 transition-all duration-200 flex items-center justify-between
                        ${selectedOption === opt.key
                          ? 'border-red-400 bg-red-500/20 text-white shadow-[0_0_20px_rgba(255,26,26,0.4)] scale-[1.01]'
                          : 'border-red-950 bg-[#100000]/80 text-slate-300 hover:border-red-500/50 hover:bg-[#100000]'
                        }
                      `}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`w-7 h-7 rounded-lg border flex items-center justify-center font-bold text-xs shrink-0 ${
                          selectedOption === opt.key ? 'border-red-400 bg-red-500 text-white' : 'border-red-900/50 bg-[#1a0000] text-red-400'
                        }`}>
                          [{opt.key}]
                        </span>
                        <span className="font-code text-xs md:text-sm font-bold">{opt.text}</span>
                      </div>
                      {selectedOption === opt.key && (
                        <CheckCircle2 className="w-5 h-5 text-red-400 shrink-0" />
                      )}
                    </button>
                  ))}
                </div>

                {isError && (
                  <div className="p-3 rounded-lg bg-red-950/80 border border-red-500/60 text-red-300 text-xs flex items-center justify-center gap-2 animate-[bounce_0.2s_ease-out]">
                    <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                    <span>✕ INCORRECT ANALYSIS. RE-EVALUATE FORMULA & TRY AGAIN.</span>
                  </div>
                )}

                <div className="pt-2 flex justify-center">
                  <FuturisticButton
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={isValidating || !selectedOption || isCorrect}
                    icon={isValidating ? <Cpu className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                  >
                    {isValidating ? 'VALIDATING...' : 'SUBMIT ANALYSIS'}
                  </FuturisticButton>
                </div>
              </form>
            )}

            {/* Actions Footer */}
            <div className="pt-2 border-t border-red-950 flex justify-between items-center text-xs font-mono text-slate-400">
              <button onClick={() => { playSound('click'); resetMission(); }} className="flex items-center gap-1 hover:text-red-300 transition-colors">
                <ArrowLeft className="w-4 h-4" /> RETURN TO LOBBY
              </button>
              <span>INTERMEDIATE LEVEL 04 // STAGE 18</span>
            </div>
          </GlassPanel>
        )}
      </main>

      {/* Atmospheric Footer */}
      <footer className="relative z-20 w-full max-w-4xl flex items-center justify-between text-[11px] text-slate-400 border-t border-red-500/10 pt-3">
        <div>ADVANCED ANALYSIS ENGINE // ACTIVE</div>
        <div className="text-red-400/80 font-bold uppercase">"STATISTICAL OPERATIONS FACILITY"</div>
        <div>STATUS // STABLE</div>
      </footer>
    </div>
  );
};
