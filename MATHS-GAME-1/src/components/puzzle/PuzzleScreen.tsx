import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, HelpCircle, CheckCircle2, AlertCircle, ArrowLeft, Send, RefreshCw, Cpu } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { GlassPanel } from '../ui/GlassPanel';
import { FuturisticButton } from '../ui/FuturisticButton';
import { CodeMemory } from './CodeMemory';
import { RookieLockHandoff } from '../rookie/RookieLockHandoff';
import { Level02IntroCinematic } from '../level2/Level02IntroCinematic';
import { Level02Lock02Teaser } from '../level2/Level02Lock02Teaser';
import { ProbabilityContainerVisual } from '../level2/ProbabilityContainerVisual';
import { DiceRollVisual } from '../level2/DiceRollVisual';
import { Level03IntroCinematic } from '../level3/Level03IntroCinematic';
import { Level03Lock03Teaser } from '../level3/Level03Lock03Teaser';
import { Level04Screen } from '../level4/Level04Screen';
import { HypothesisTailVisual } from '../level3/HypothesisTailVisual';
import { PValueThresholdVisual } from '../level3/PValueThresholdVisual';
import { ZScoreRegionVisual } from '../level3/ZScoreRegionVisual';
import { SingleVideoCutsceneScreen } from '../ui/SingleVideoCutsceneScreen';
import { getPuzzlesForLevel } from '../../data/puzzleData';
import { validateAnswer } from '../../utils/answerValidator';
import { audioManager } from '../../utils/audioManager';

export const PuzzleScreen: React.FC = () => {
  const { state, addXP, addCodeFragment, resetMission, playSound } = useGame();
  const [currentPuzzleIdx, setCurrentPuzzleIdx] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [isValidating, setIsValidating] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [isError, setIsError] = useState(false);
  const [showCodeMemory, setShowCodeMemory] = useState(false);
  const [showVideo06, setShowVideo06] = useState(false);
  const [showVideo07, setShowVideo07] = useState(false);
  const [showVideo08, setShowVideo08] = useState(false);
  const [showVideo11, setShowVideo11] = useState(false);
  const [showVideo12, setShowVideo12] = useState(false);
  const [showVideo13, setShowVideo13] = useState(false);
  const [showVideo17, setShowVideo17] = useState(false);
  const [showVideo18, setShowVideo18] = useState(false);
  const [showVideo19, setShowVideo19] = useState(false);
  const [isLevelPuzzlesComplete, setIsLevelPuzzlesComplete] = useState(false);
  const [hasPlayedLevel2Intro, setHasPlayedLevel2Intro] = useState(false);
  const [hasPlayedLevel3Intro, setHasPlayedLevel3Intro] = useState(false);

  // Dynamic Level ID Resolution
  const currentLevelNum = state.currentLevelIndex || 1;
  const currentDiff = state.selectedDifficulty || 'ROOKIE';
  const prefixMap: Record<string, string> = {
    ROOKIE: 'rookie-lvl',
    INTERMEDIATE: 'inter-lvl',
    ADVANCED: 'adv-lvl',
    EXPERT: 'exp-lvl',
  };
  const prefix = prefixMap[currentDiff] || 'rookie-lvl';
  const levelId = `${prefix}-${currentLevelNum}`;
  const levelPuzzles = getPuzzlesForLevel(levelId);
  const puzzle = levelPuzzles[currentPuzzleIdx] || levelPuzzles[0];

  useEffect(() => {
    playSound('facility_scan');
    setUserAnswer('');
    setShowHint(false);
    setIsCorrect(false);
    setIsError(false);
    setShowCodeMemory(false);
  }, [currentPuzzleIdx, currentLevelNum, playSound]);

  const handleToggleHint = () => {
    playSound('click');
    setShowHint((prev) => !prev);
  };

  const handleReturnLobby = () => {
    playSound('click');
    resetMission();
  };

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!userAnswer || isValidating || isCorrect) return;

    audioManager.playSound('click');
    setIsValidating(true);
    setIsError(false);

    // Validation animation
    setTimeout(() => {
      const result = validateAnswer(userAnswer, puzzle);
      setIsValidating(false);

      if (result.isCorrect) {
        setIsCorrect(true);
        setIsError(false);
        audioManager.playSound('access_granted');
        addXP(result.xpReward, `SOLVED ${puzzle.title}`);
        addCodeFragment(puzzle.id, result.codeFragment, puzzle.concept, puzzle.order);

        setTimeout(() => {
          setShowCodeMemory(true);
        }, 600);
      } else {
        setIsError(true);
        audioManager.playSound('access_denied');
        setTimeout(() => {
          setIsError(false);
        }, 1200);
      }
    }, 700);
  };

  const handleContinueNextPuzzle = () => {
    if (currentPuzzleIdx < levelPuzzles.length - 1) {
      if (currentLevelNum === 1 && currentPuzzleIdx === 0) {
        setShowVideo06(true);
      } else if (currentLevelNum === 2 && currentPuzzleIdx === 0) {
        setShowVideo11(true);
      } else if (currentLevelNum === 3 && currentPuzzleIdx === 0) {
        setShowVideo17(true);
      }
      setCurrentPuzzleIdx((prev) => prev + 1);
    } else {
      if (currentLevelNum === 1) {
        setShowVideo07(true);
      } else if (currentLevelNum === 2) {
        setShowVideo12(true);
      } else if (currentLevelNum === 3) {
        setShowVideo19(true);
      } else {
        setIsLevelPuzzlesComplete(true);
      }
    }
  };

  // Video 17 Cutscene Gate (Level 3 Question 1 -> Question 2, last 6s trimmed)
  if (showVideo17) {
    return (
      <SingleVideoCutsceneScreen
        src="/VIDEO-17.mp4"
        trimEndSeconds={6}
        onComplete={() => {
          setShowVideo17(false);
          setShowVideo18(true);
        }}
      />
    );
  }

  // Video 18 Cutscene Gate in continuation of Video 17
  if (showVideo18) {
    return (
      <SingleVideoCutsceneScreen
        src="/VIDEO-18.mp4"
        onComplete={() => {
          setShowVideo18(false);
        }}
      />
    );
  }

  // Video 19 Cutscene Gate after Level 3 Question 2
  if (showVideo19) {
    return (
      <SingleVideoCutsceneScreen
        src="/VIDEO-19.mp4"
        onComplete={() => {
          setShowVideo19(false);
          setIsLevelPuzzlesComplete(true);
        }}
      />
    );
  }

  // Video 06 Cutscene Gate between Question 1 and Question 2 in Level 1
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

  // Video 11 Cutscene Gate between Question 1 and Question 2 in Level 2
  if (showVideo11) {
    return (
      <SingleVideoCutsceneScreen
        src="/VIDEO-11.mp4"
        onComplete={() => {
          setShowVideo11(false);
        }}
      />
    );
  }

  // Video 12 Cutscene Gate after Question 2 in Level 2
  if (showVideo12) {
    return (
      <SingleVideoCutsceneScreen
        src="/VIDEO-12.mp4"
        onComplete={() => {
          setShowVideo12(false);
          setShowVideo13(true);
        }}
      />
    );
  }

  // Video 13 Cutscene Gate immediately after Video 12
  if (showVideo13) {
    return (
      <SingleVideoCutsceneScreen
        src="/VIDEO-13.mp4"
        onComplete={() => {
          setShowVideo13(false);
          setIsLevelPuzzlesComplete(true);
        }}
      />
    );
  }

  // Video 07 Cutscene Gate after Question 2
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

  // Video 08 Cutscene Gate immediately after Video 07
  if (showVideo08) {
    return (
      <SingleVideoCutsceneScreen
        src="/VIDEO-08.mp4"
        onComplete={() => {
          setShowVideo08(false);
          setIsLevelPuzzlesComplete(true);
        }}
      />
    );
  }

  // Level 04 Screen Gate
  if (currentLevelNum === 4) {
    return <Level04Screen />;
  }

  // Level 02 Intro Cinematic Gate
  if (currentLevelNum === 2 && !hasPlayedLevel2Intro) {
    return <Level02IntroCinematic onComplete={() => setHasPlayedLevel2Intro(true)} />;
  }

  // Level 03 Intro Cinematic Gate
  if (currentLevelNum === 3 && !hasPlayedLevel3Intro) {
    return <Level03IntroCinematic onComplete={() => setHasPlayedLevel3Intro(true)} />;
  }

  // Level Completion Handoff Gate
  if (isLevelPuzzlesComplete) {
    if (currentLevelNum === 3) {
      return <Level03Lock03Teaser level3Fragments={state.codeFragments} />;
    }
    if (currentLevelNum === 2) {
      return <Level02Lock02Teaser level2Fragments={state.codeFragments} />;
    }
    return <RookieLockHandoff />;
  }

  return (
    <div className="relative z-10 min-h-screen w-full flex flex-col justify-between items-center p-4 sm:p-6 select-none bg-[#050000]/90">
      {/* 1. TOP TELEMETRY HUD HEADER */}
      <header className="w-full flex items-center justify-between font-mono text-xs text-red-400 border-b border-red-600/30 pb-3">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
          <span className="font-tech text-xs font-bold tracking-widest text-slate-200 uppercase">
            {state.selectedDifficulty} PROTOCOL // LEVEL 0{currentLevelNum}
          </span>
        </div>

        {/* Security Challenge Progress Indicator */}
        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded bg-[#0c0000] border border-red-600/30 text-xs font-mono">
            <span className="text-red-400/80">CHALLENGES:</span>
            {levelPuzzles.map((p, idx) => (
              <span
                key={p.id}
                className={`w-2 h-2 rounded-full ${
                  idx < currentPuzzleIdx
                    ? 'bg-red-400 shadow-[0_0_8px_#FF3333]'
                    : idx === currentPuzzleIdx
                    ? 'bg-red-500 animate-ping'
                    : 'bg-red-950 border border-red-800'
                }`}
              />
            ))}
            <span className="text-red-300 font-bold ml-1">0{currentPuzzleIdx + 1} / 0{levelPuzzles.length}</span>
          </div>

          <div className="flex items-center gap-1.5 text-slate-400">
            <ShieldAlert className="w-4 h-4 text-red-400 animate-pulse" />
            <span className="hidden md:inline">SECURITY: <span className="text-red-300 font-bold">ACTIVE</span></span>
          </div>
        </div>
      </header>

      {/* 2. MAIN PUZZLE ENGINE CONTAINER */}
      <main className="my-auto max-w-2xl w-full">
        {showCodeMemory ? (
          <CodeMemory
            codeFragment={puzzle.codeFragment}
            puzzleOrder={puzzle.order}
            explanation={puzzle.calculationExplanation}
            xpReward={puzzle.pointsXP}
            onContinue={handleContinueNextPuzzle}
          />
        ) : (
          <GlassPanel
            title={puzzle.title}
            subtitle={`STATISTICAL TOPIC: ${puzzle.statisticalTopic}`}
            headerRight={
              <FuturisticButton
                variant="violet"
                size="sm"
                onClick={handleToggleHint}
                icon={<HelpCircle className="w-4 h-4" />}
              >
                {showHint ? 'HIDE HINT' : 'HINT'}
              </FuturisticButton>
            }
            glowColor="red"
            className="space-y-6"
          >
            {/* Level-Specific Visualization Modules */}
            {(puzzle.id.includes('-l2-p1') || puzzle.id === 'rookie-l2-p1') && <ProbabilityContainerVisual />}
            {(puzzle.id.includes('-l2-p2') || puzzle.id === 'rookie-l2-p2') && <DiceRollVisual />}
            {(puzzle.id.includes('-l3-p1') || puzzle.id === 'rookie-l3-p1') && <HypothesisTailVisual />}
            {(puzzle.id.includes('-l3-p2') || puzzle.id === 'rookie-l3-p2') && <PValueThresholdVisual />}
            {(puzzle.id.includes('-l3-p3') || puzzle.id === 'rookie-l3-p3') && <ZScoreRegionVisual />}

            {/* Numeric Dataset Visualizer (Level 1) */}
            {puzzle.dataPoints && (
              <div className="space-y-2">
                <span className="text-xs font-mono text-red-300/80 uppercase tracking-wider block">
                  CAPTURED TELEMETRY SENSOR DATASET:
                </span>
                <div className="flex flex-wrap items-center justify-center gap-2.5">
                  {puzzle.dataPoints.map((val, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: idx * 0.1 }}
                      className="px-4 py-2 rounded-xl bg-[#150000] border-2 border-red-600/50 text-red-200 font-code font-bold text-base md:text-lg shadow-[0_0_15px_rgba(255,26,26,0.25)] hover:border-red-400 transition-all"
                    >
                      <span className="text-[10px] text-red-400/80 block font-mono">[{idx + 1}]</span>
                      {val}
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* Question Prompt */}
            <div className="p-4 rounded-xl bg-red-950/40 border border-red-600/40 text-slate-100 font-mono text-sm sm:text-base leading-relaxed">
              <span className="text-red-400 font-bold font-tech block mb-1 uppercase">
                CHALLENGE TASK 0{puzzle.order}:
              </span>
              {puzzle.questionText}
            </div>

            {/* Option Cards for Multiple Choice */}
            {puzzle.options && puzzle.options.length > 0 && (
              <div className="space-y-2">
                <span className="text-xs font-mono text-red-300/80 uppercase tracking-wider block">
                  SELECT STATISTICAL DECISION OPTION:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {puzzle.options.map((opt) => (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => {
                        playSound('hover');
                        setUserAnswer(opt.key);
                      }}
                      className={`
                        p-3.5 rounded-xl border-2 font-mono text-left transition-all duration-200 flex items-center justify-between
                        ${userAnswer === opt.key
                          ? 'border-red-500 bg-red-900/40 text-white shadow-[0_0_20px_rgba(255,26,26,0.5)] scale-[1.02]'
                          : 'border-red-900/40 bg-[#0c0000]/80 text-red-200/90 hover:border-red-600/60 hover:bg-[#120000]'
                        }
                      `}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`w-7 h-7 rounded-lg border flex items-center justify-center font-bold text-xs ${
                          userAnswer === opt.key ? 'border-red-400 bg-red-600 text-white' : 'border-red-900 bg-[#180000] text-red-300'
                        }`}>
                          [{opt.key}]
                        </span>
                        <span className="font-code text-base font-bold">{opt.text}</span>
                      </div>
                      {userAnswer === opt.key && (
                        <CheckCircle2 className="w-5 h-5 text-red-400 animate-pulse" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Hint Drawer */}
            {showHint && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 rounded-xl bg-red-950/60 border border-red-600/50 text-red-200 text-xs font-mono leading-relaxed"
              >
                <span className="text-red-400 font-bold block mb-1">DECRYPTION HINT:</span>
                {puzzle.hint}
              </motion.div>
            )}

            {/* Terminal Input Form */}
            <form onSubmit={handleSubmit} className="space-y-4 pt-2">
              <div className="flex flex-col sm:flex-row gap-3">
                {!puzzle.options && (
                  <input
                    type="text"
                    value={userAnswer}
                    onChange={(e) => setUserAnswer(e.target.value)}
                    disabled={isValidating || isCorrect}
                    placeholder="ENTER CALCULATED VALUE..."
                    className={`
                      flex-1 px-4 py-3.5 rounded-xl bg-[#080000] border-2 text-red-100 font-code font-bold text-lg
                      placeholder:text-red-900/70 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 focus:shadow-[0_0_20px_rgba(255,26,26,0.5)]
                      disabled:opacity-50 transition-all duration-200
                      ${isError ? 'border-red-500 animate-[bounce_0.2s_ease-out] text-red-400 shadow-[0_0_20px_rgba(255,26,26,0.7)]' : 'border-red-600/40'}
                      ${isCorrect ? 'border-red-400 text-rose-300 shadow-[0_0_20px_rgba(255,26,26,0.5)]' : ''}
                    `}
                  />
                )}
                <FuturisticButton
                  type="submit"
                  variant={isCorrect ? 'success' : 'cyan'}
                  size="lg"
                  disabled={isValidating || !userAnswer || isCorrect}
                  icon={isValidating ? <Cpu className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                  className="w-full sm:w-auto"
                >
                  {isValidating ? 'VALIDATING...' : isCorrect ? 'VERIFIED' : 'SUBMIT ANALYSIS'}
                </FuturisticButton>
              </div>

              {/* Status Feedback Banners */}
              {isError && (
                <div className="p-3 rounded-lg bg-red-950/80 border border-red-500/60 text-red-300 font-mono text-xs flex items-center justify-center gap-2 animate-[bounce_0.2s_ease-out]">
                  <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                  <span>✕ INCORRECT ANALYSIS. RE-EVALUATE HYPOTHESIS BOUNDARIES & TRY AGAIN.</span>
                </div>
              )}

              {isCorrect && (
                <div className="p-3 rounded-lg bg-red-950/80 border border-red-500/60 text-rose-300 font-mono text-xs flex items-center justify-center gap-2 animate-pulse">
                  <CheckCircle2 className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>✓ VERIFIED. GENERATING CODE FRAGMENT...</span>
                </div>
              )}
            </form>

            {/* Bottom Actions */}
            <div className="pt-2 border-t border-red-950 flex justify-between items-center text-xs font-mono text-slate-400">
              <button
                onClick={handleReturnLobby}
                className="flex items-center gap-1 hover:text-red-300 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" /> RETURN TO LOBBY
              </button>
              <button
                onClick={() => {
                  setUserAnswer('');
                  setIsError(false);
                }}
                className="flex items-center gap-1 text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" /> CLEAR SELECTION
              </button>
            </div>
          </GlassPanel>
        )}
      </main>

      {/* 3. ATMOSPHERIC FOOTER */}
      <footer className="w-full flex items-center justify-between font-mono text-[11px] text-slate-400 border-t border-red-500/10 pt-3">
        <div>PUZZLE ENGINE // ACTIVE</div>
        <div className="text-red-400/80 font-bold uppercase">"STATISTICAL ESCAPE PROTOCOL"</div>
        <div>STATUS // STABLE</div>
      </footer>
    </div>
  );
};
