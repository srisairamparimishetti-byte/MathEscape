import React, { useState, useEffect } from 'react';
import { ShieldAlert, CheckCircle2, AlertCircle, ArrowLeft, Send, Cpu, Activity, ArrowRight } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { GlassPanel } from '../ui/GlassPanel';
import { FuturisticButton } from '../ui/FuturisticButton';
import { StandardDeviationVisual } from './StandardDeviationVisual';
import { BayesInferenceVisual } from './BayesInferenceVisual';
import { ExpectedValueVisual } from './ExpectedValueVisual';
import { AdvancedLock01Chamber } from './AdvancedLock01Chamber';
import { AdvancedLevel02Teaser } from './AdvancedLevel02Teaser';
import { SingleVideoCutsceneScreen } from '../ui/SingleVideoCutsceneScreen';
import { getPuzzlesForLevel } from '../../data/puzzleData';

export const AdvancedLevel01PlayScreen: React.FC = () => {
  const { state, addXP, addCodeFragment, resetMission, playSound } = useGame();

  const [hasStartedLevel, setHasStartedLevel] = useState<boolean>(false);
  const [currentChallengeIdx, setCurrentChallengeIdx] = useState<number>(0); // 0, 1
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isValidating, setIsValidating] = useState<boolean>(false);
  const [isCorrect, setIsCorrect] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);
  const [showCodeMemory, setShowCodeMemory] = useState<boolean>(false);
  const [showVideo06, setShowVideo06] = useState<boolean>(false);
  const [showVideo07, setShowVideo07] = useState<boolean>(false);
  const [showVideo08, setShowVideo08] = useState<boolean>(false);
  const [showVideo09, setShowVideo09] = useState<boolean>(false);
  const [phase, setPhase] = useState<'PUZZLE' | 'LOCK_01' | 'LEVEL_02_TEASER'>('PUZZLE');

  const levelPuzzles = getPuzzlesForLevel('adv-lvl-1');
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

    if (currentChallengeIdx < levelPuzzles.length - 1) {
      if (currentChallengeIdx === 0) {
        setShowVideo06(true);
      }
      setCurrentChallengeIdx((prev) => prev + 1);
    } else {
      setShowVideo07(true);
    }
  };

  if (showVideo06) {
    return (
      <SingleVideoCutsceneScreen
        src="/VIDEO-06.mp4"
        onComplete={() => {
          setShowVideo06(false);
        }}
      />
    );
  }

  if (showVideo07) {
    return (
      <SingleVideoCutsceneScreen
        src="/VIDEO-07.mp4"
        onComplete={() => {
          setShowVideo07(false);
          setShowVideo08(true);
        }}
      />
    );
  }

  if (showVideo08) {
    return (
      <SingleVideoCutsceneScreen
        src="/VIDEO-08.mp4"
        onComplete={() => {
          setShowVideo08(false);
          setPhase('LOCK_01');
        }}
      />
    );
  }

  if (!hasStartedLevel) {
    return (
      <div className="relative z-10 min-h-screen w-full flex flex-col justify-between items-center p-4 sm:p-6 select-none bg-[#050000] font-mono">
        <div className="absolute inset-0 pointer-events-none z-0">
          <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(124,58,237,0.45)_0%,rgba(5,0,0,0.98)_85%)]" />
        </div>

        <main className="relative z-10 my-auto max-w-xl w-full">
          <GlassPanel
            title="ADVANCED LEVEL 01 // STATISTICAL INTELLIGENCE"
            subtitle="ANALYTICAL SYSTEM ONLINE"
            glowColor="red"
            className="text-center space-y-6 animate-[fadeIn_0.5s_ease-out]"
          >
            <div className="mx-auto w-20 h-20 rounded-full bg-red-950 border-2 border-red-400 flex items-center justify-center shadow-[0_0_40px_rgba(255,26,26,0.6)] animate-pulse">
              <Activity className="w-10 h-10 text-red-300" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-tech text-red-400 font-bold tracking-widest uppercase block">
                THREE INTELLIGENCE CHALLENGES DETECTED
              </span>
              <h2 className="font-tech text-3xl font-black text-white uppercase tracking-wider">
                STATISTICAL INTELLIGENCE
              </h2>
              <p className="text-xs text-slate-300">
                Complete all analysis systems to activate SECURITY LOCK 01.
              </p>
            </div>

            <div className="pt-2 flex justify-center">
              <FuturisticButton
                variant="violet"
                size="lg"
                onClick={() => {
                  playSound('click');
                  playSound('facility_scan');
                  setHasStartedLevel(true);
                }}
                icon={<ArrowRight className="w-5 h-5" />}
              >
                START INTELLIGENCE ANALYSIS
              </FuturisticButton>
            </div>
          </GlassPanel>
        </main>
      </div>
    );
  }

  if (showVideo09) {
    return (
      <SingleVideoCutsceneScreen
        src="/VIDEO-09.mp4"
        onComplete={() => {
          setShowVideo09(false);
          setPhase('LEVEL_02_TEASER');
        }}
      />
    );
  }

  if (phase === 'LEVEL_02_TEASER') {
    return <AdvancedLevel02Teaser />;
  }

  if (phase === 'LOCK_01') {
    return (
      <AdvancedLock01Chamber
        onUnlocked={() => {
          setShowVideo09(true);
        }}
      />
    );
  }

  return (
    <div className="relative z-10 min-h-screen w-full flex flex-col justify-between items-center p-4 sm:p-6 select-none bg-[#050000]">
      {/* Background Lighting FX */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(124,58,237,0.45)_0%,rgba(5,0,0,0.98)_80%)]" />
      </div>

      {/* Top Telemetry Header */}
      <header className="relative z-20 w-full max-w-4xl flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-[#050000]/85 border border-red-500/30 backdrop-blur-md shadow-xl font-mono text-xs">
        <div className="flex items-center gap-3">
          <span className="w-3 h-3 rounded-full bg-red-400 animate-ping" />
          <span className="font-tech text-xs md:text-sm font-bold tracking-widest text-slate-200 uppercase">
            ADVANCED MODE // LEVEL 01 — STATISTICAL INTELLIGENCE
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-[#050000]/80 border border-red-500/30 text-xs font-mono">
            <span className="text-slate-400">CHALLENGE:</span>
            <span className="text-red-300 font-bold">0{currentChallengeIdx + 1} / 03</span>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-[#050000]/80 border border-red-500/30 text-xs font-mono text-red-300">
            <span>LOCK:</span>
            <span className="font-bold text-red-400">01 / 05</span>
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
            title={`INTELLIGENCE ANALYSIS 0${puzzle.order} COMPLETE // FRAGMENT ACQUIRED`}
            subtitle={`CONCEPT: ${puzzle.concept}`}
            glowColor="red"
            className="text-center space-y-6 animate-[fadeIn_0.4s_ease-out]"
          >
            <div className="mx-auto w-16 h-16 rounded-full bg-red-950/80 border-2 border-red-400 flex items-center justify-center shadow-[0_0_30px_rgba(255,26,26,0.5)]">
              <CheckCircle2 className="w-8 h-8 text-rose-300" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-tech font-bold text-rose-400 block tracking-widest uppercase">
                VARIABILITY ANALYSIS VERIFIED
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
                {currentChallengeIdx < levelPuzzles.length - 1 ? 'PROCEED TO NEXT ANALYSIS ➔' : 'ASSEMBLE CODE FOR LOCK 01 ➔'}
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
            {puzzle.id === 'adv-l1-p1' && <StandardDeviationVisual />}
            {puzzle.id === 'adv-l1-p2' && <BayesInferenceVisual />}
            {puzzle.id === 'adv-l1-p3' && <ExpectedValueVisual />}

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
                    <span>✕ INCORRECT INFERENCE. RE-EVALUATE FORMULA & TRY AGAIN.</span>
                  </div>
                )}

                <div className="pt-2 flex justify-center">
                  <FuturisticButton
                    type="submit"
                    variant="violet"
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
              <span>ADVANCED LEVEL 01 // STAGE 21</span>
            </div>
          </GlassPanel>
        )}
      </main>

      {/* Atmospheric Footer */}
      <footer className="relative z-20 w-full max-w-4xl flex items-center justify-between text-[11px] text-slate-400 border-t border-red-500/10 pt-3">
        <div>STATISTICAL INTELLIGENCE ENGINE // ACTIVE</div>
        <div className="text-red-400/80 font-bold uppercase">"ADVANCED FACILITY"</div>
        <div>STATUS // STABLE</div>
      </footer>
    </div>
  );
};
