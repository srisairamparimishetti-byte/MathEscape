import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, HelpCircle, CheckCircle2, AlertCircle, ArrowLeft, Send, RefreshCw, Cpu, Swords } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { GlassPanel } from '../ui/GlassPanel';
import { FuturisticButton } from '../ui/FuturisticButton';
import { MatrixView } from '../ui/MatrixView';
import { CodeMemory } from './CodeMemory';
import { WeaponUnlockReward } from './WeaponUnlockReward';
import { Level01IntroCinematic } from '../rookie/Level01IntroCinematic';
import { Level02IntroCinematic } from '../level2/Level02IntroCinematic';
import { Level03IntroCinematic } from '../level3/Level03IntroCinematic';
import { Level04Screen } from '../level4/Level04Screen';
import { SingleVideoCutsceneScreen } from '../ui/SingleVideoCutsceneScreen';
import { OFFICIAL_LEVEL_TOPICS, OfficialLevelNumber } from '../../data/levelConfig';
import { validateAnswer } from '../../utils/answerValidator';
import { generateMissionQuestions } from '../../utils/linearAlgebraGenerator';
import { audioManager } from '../../utils/audioManager';

export const PuzzleScreen: React.FC = () => {
  const {
    state,
    addXP,
    addCodeFragment,
    unlockWeapon,
    recordAnswerAttempt,
    getLevelQuestions,
    setPhase,
    resetMission,
    playSound,
  } = useGame();

  const [currentPuzzleIdx, setCurrentPuzzleIdx] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [isValidating, setIsValidating] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [isError, setIsError] = useState(false);
  const [showCodeMemory, setShowCodeMemory] = useState(false);
  const [showWeaponReward, setShowWeaponReward] = useState(false);
  const [showVideo06, setShowVideo06] = useState(false);
  const [showVideo07, setShowVideo07] = useState(false);
  const [showVideo08, setShowVideo08] = useState(false);
  const [showVideo11, setShowVideo11] = useState(false);
  const [showVideo13, setShowVideo13] = useState(false);
  const [showVideo17, setShowVideo17] = useState(false);
  const [showVideo18, setShowVideo18] = useState(false);
  const [showVideo19, setShowVideo19] = useState(false);
  const [hasPlayedLevel1Intro, setHasPlayedLevel1Intro] = useState(false);
  const [hasPlayedLevel2Intro, setHasPlayedLevel2Intro] = useState(false);
  const [hasPlayedLevel3Intro, setHasPlayedLevel3Intro] = useState(false);

  const currentLevelNum = state.currentLevelIndex || 1;
  const currentDiff = state.selectedDifficulty || 'ROOKIE';

  // Ensure stable 3-question Linear Algebra set for this level
  const fallbackQuestions = useMemo(
    () => generateMissionQuestions(currentDiff),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [currentDiff]
  );

  const contextQuestions = getLevelQuestions(currentLevelNum);
  const levelPuzzles = contextQuestions.length === 3 ? contextQuestions : fallbackQuestions[currentLevelNum] || [];
  const puzzle = levelPuzzles[currentPuzzleIdx] || levelPuzzles[0];

  useEffect(() => {
    playSound('facility_scan');
    setUserAnswer('');
    setShowHint(false);
    setIsCorrect(false);
    setIsError(false);
    setShowCodeMemory(false);
    setShowWeaponReward(false);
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
    if (!userAnswer || isValidating || isCorrect || !puzzle) return;

    audioManager.playSound('click');
    setIsValidating(true);
    setIsError(false);

    setTimeout(() => {
      const result = validateAnswer(userAnswer, puzzle);
      setIsValidating(false);

      if (result.isCorrect) {
        setIsCorrect(true);
        setIsError(false);
        recordAnswerAttempt(true);
        audioManager.playSound('access_granted');
        addXP(result.xpReward, `SOLVED ${puzzle.title}`);

        if (puzzle.isBonusWeaponQuestion) {
          unlockWeapon(currentLevelNum);
          setTimeout(() => {
            setShowWeaponReward(true);
          }, 500);
        } else {
          addCodeFragment(puzzle.id, result.codeFragment, puzzle.concept, puzzle.order);
          setTimeout(() => {
            setShowCodeMemory(true);
          }, 500);
        }
      } else {
        setIsError(true);
        recordAnswerAttempt(false);
        audioManager.playSound('access_denied');
        setTimeout(() => {
          setIsError(false);
        }, 1200);
      }
    }, 500);
  };

  const handleContinueNextPuzzle = () => {
    if (currentPuzzleIdx < levelPuzzles.length - 1) {
      if (currentLevelNum === 1 && currentPuzzleIdx === 0) {
        setShowVideo06(true);
      } else if (currentLevelNum === 1 && currentPuzzleIdx === 1) {
        setShowVideo07(true);
      } else if (currentLevelNum === 2 && currentPuzzleIdx === 0) {
        setShowVideo11(true);
      } else if (currentLevelNum === 2 && currentPuzzleIdx === 1) {
        setShowVideo13(true);
      } else if (currentLevelNum === 3 && currentPuzzleIdx === 0) {
        setShowVideo17(true);
      } else if (currentLevelNum === 3 && currentPuzzleIdx === 1) {
        setShowVideo19(true);
      }
      setCurrentPuzzleIdx((prev) => prev + 1);
    } else {
      // Bonus question completed -> transition directly to combat cinematic
      setPhase('LOCK');
    }
  };

  // Video 17 Cutscene Gate (Level 3 Puzzle 1 -> Puzzle 2)
  if (showVideo17) {
    return (
      <SingleVideoCutsceneScreen
        src="/VIDEO-17.mp4"
        eventKey="l3-p2-intro-a"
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
        eventKey="l3-p2-intro-b"
        onComplete={() => {
          setShowVideo18(false);
        }}
      />
    );
  }

  // Video 19 Cutscene Gate after Level 3 Puzzle 2 (before Bonus Weapon Question)
  if (showVideo19) {
    return (
      <SingleVideoCutsceneScreen
        src="/VIDEO-19.mp4"
        eventKey="l3-post-p2"
        onComplete={() => {
          setShowVideo19(false);
        }}
      />
    );
  }

  // Video 06 Cutscene Gate between Puzzle 1 and Puzzle 2 in Level 1
  if (showVideo06) {
    return (
      <SingleVideoCutsceneScreen
        src="/VIDEO-06.mp4"
        eventKey="l1-p2-intro"
        onComplete={() => {
          setShowVideo06(false);
        }}
      />
    );
  }

  // Video 07 Cutscene Gate after Level 1 Puzzle 2
  if (showVideo07) {
    return (
      <SingleVideoCutsceneScreen
        src="/VIDEO-07.mp4"
        eventKey="l1-post-p2-a"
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
        eventKey="l1-post-p2-b"
        onComplete={() => {
          setShowVideo08(false);
        }}
      />
    );
  }

  // Video 11 Cutscene Gate between Puzzle 1 and Puzzle 2 in Level 2
  if (showVideo11) {
    return (
      <SingleVideoCutsceneScreen
        src="/VIDEO-11.mp4"
        eventKey="l2-p2-intro"
        onComplete={() => {
          setShowVideo11(false);
        }}
      />
    );
  }

  // Video 13 Cutscene Gate after Level 2 Puzzle 2 (without VIDEO-12 monster fight)
  if (showVideo13) {
    return (
      <SingleVideoCutsceneScreen
        src="/VIDEO-13.mp4"
        eventKey="l2-post-p2-b"
        onComplete={() => {
          setShowVideo13(false);
        }}
      />
    );
  }

  // Level 04 Screen Gate
  if (currentLevelNum === 4) {
    return <Level04Screen />;
  }

  // Level 01 Intro Cinematic Gate
  if (currentLevelNum === 1 && !hasPlayedLevel1Intro) {
    return <Level01IntroCinematic onComplete={() => setHasPlayedLevel1Intro(true)} />;
  }

  // Level 02 Intro Cinematic Gate
  if (currentLevelNum === 2 && !hasPlayedLevel2Intro) {
    return <Level02IntroCinematic onComplete={() => setHasPlayedLevel2Intro(true)} />;
  }

  // Level 03 Intro Cinematic Gate
  if (currentLevelNum === 3 && !hasPlayedLevel3Intro) {
    return <Level03IntroCinematic onComplete={() => setHasPlayedLevel3Intro(true)} />;
  }

  if (!puzzle) return null;

  const topicInfo = OFFICIAL_LEVEL_TOPICS[currentLevelNum as OfficialLevelNumber];

  return (
    <div className="relative z-10 min-h-screen w-full flex flex-col justify-between items-center p-4 sm:p-6 select-none bg-[#050000]/90">
      {/* 1. TOP TELEMETRY HUD HEADER */}
      <header className="w-full flex items-center justify-between font-mono text-xs text-red-400 border-b border-red-600/30 pb-3">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
          <span className="font-tech text-xs font-bold tracking-widest text-slate-200 uppercase">
            LINEAR ALGEBRA MATHRIFT // LEVEL 0{currentLevelNum} — {topicInfo?.name}
          </span>
        </div>

        {/* 3-Question Progress Indicator */}
        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded bg-[#0c0000] border border-red-600/30 text-xs font-mono">
            <span className="text-red-400/80">PROGRESS:</span>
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
      <main className="my-auto max-w-2xl w-full py-4">
        {showWeaponReward ? (
          <WeaponUnlockReward
            weaponName={puzzle.weaponName || 'UPGRADED WEAPON'}
            weaponDescription={puzzle.weaponDescription}
            explanation={puzzle.calculationExplanation}
            xpReward={puzzle.pointsXP}
            levelNumber={currentLevelNum}
            onComplete={() => setPhase('LOCK')}
          />
        ) : showCodeMemory ? (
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
            subtitle={`LINEAR ALGEBRA TOPIC: ${puzzle.statisticalTopic}`}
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
            className="space-y-5"
          >
            {/* Bonus Weapon Preview Banner */}
            {puzzle.isBonusWeaponQuestion && (
              <div className="p-3.5 rounded-xl bg-gradient-to-r from-red-950/70 via-[#160500] to-amber-950/50 border border-amber-500/50 flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-amber-950/60 border border-amber-400/70 flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(245,158,11,0.35)]">
                  <Swords className="w-6 h-6 text-amber-300" />
                </div>
                <div className="text-left">
                  <span className="text-[10px] font-tech font-bold text-amber-400 uppercase tracking-widest block">
                    UPGRADED WEAPON REWARD PREVIEW
                  </span>
                  <div className="font-tech text-sm font-black text-white uppercase tracking-wider">
                    {puzzle.weaponName}
                  </div>
                  <p className="text-[11px] text-slate-300">{puzzle.weaponDescription}</p>
                </div>
              </div>
            )}

            {/* Formula / Concept Pill */}
            <div className="p-3 rounded-xl bg-[#100000] border border-red-500/30 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
              <span className="text-red-400 font-tech font-bold uppercase">
                CONCEPT: {puzzle.concept}
              </span>
              <span className="text-amber-300 font-code font-bold bg-black/60 px-2.5 py-1 rounded border border-red-500/20">
                {puzzle.formulaTex}
              </span>
            </div>

            {/* Matrix Display (if question involves matrices) */}
            {puzzle.matrices && puzzle.matrices.length > 0 && (
              <MatrixView matrices={puzzle.matrices} />
            )}

            {/* Question Prompt */}
            <div className="p-4 rounded-xl bg-red-950/40 border border-red-600/40 text-slate-100 font-mono text-sm sm:text-base leading-relaxed">
              <span className="text-red-400 font-bold font-tech block mb-1 uppercase">
                {puzzle.isBonusWeaponQuestion ? 'BONUS WEAPON CHALLENGE:' : `PUZZLE 0${puzzle.order}:`}
              </span>
              {puzzle.questionText}
            </div>

            {/* Option Cards for Multiple Choice */}
            {puzzle.options && puzzle.options.length > 0 && (
              <div className="space-y-2">
                <span className="text-xs font-mono text-red-300/80 uppercase tracking-wider block">
                  SELECT CORRECT MATHEMATICAL ANSWER:
                </span>
                <div className="grid grid-cols-1 gap-2.5">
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
                          ? 'border-red-500 bg-red-900/40 text-white shadow-[0_0_20px_rgba(255,26,26,0.5)]'
                          : 'border-red-900/40 bg-[#0c0000]/80 text-red-200/90 hover:border-red-600/60 hover:bg-[#120000]'
                        }
                      `}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className={`w-7 h-7 rounded-lg border flex items-center justify-center font-bold text-xs shrink-0 ${
                          userAnswer === opt.key ? 'border-red-400 bg-red-600 text-white' : 'border-red-900 bg-[#180000] text-red-300'
                        }`}>
                          {opt.key}
                        </span>
                        <span className="font-code text-sm sm:text-base font-bold break-words text-left">{opt.text}</span>
                      </div>
                      {userAnswer === opt.key && (
                        <CheckCircle2 className="w-5 h-5 text-red-400 shrink-0" />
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
                <span className="text-red-400 font-bold block mb-1">MATHEMATICAL HINT:</span>
                {puzzle.hint}
              </motion.div>
            )}

            {/* Terminal Input Form */}
            <form onSubmit={handleSubmit} className="space-y-4 pt-1">
              <div className="flex flex-col sm:flex-row gap-3">
                {!puzzle.options && (
                  <input
                    type="text"
                    value={userAnswer}
                    onChange={(e) => setUserAnswer(e.target.value)}
                    disabled={isValidating || isCorrect}
                    placeholder="ENTER MATHEMATICAL ANSWER..."
                    className={`
                      flex-1 px-4 py-3.5 rounded-xl bg-[#080000] border-2 text-red-100 font-code font-bold text-lg
                      placeholder:text-red-900/70 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 focus:shadow-[0_0_20px_rgba(255,26,26,0.5)]
                      disabled:opacity-50 transition-all duration-200
                      ${isError ? 'border-red-500 animate-[bounce_0.2s_ease-out] text-red-400 shadow-[0_0_20px_rgba(255,26,26,0.7)]' : 'border-red-600/40'}
                      ${isCorrect ? 'border-emerald-400 text-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.4)]' : ''}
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
                  {isValidating ? 'VALIDATING...' : isCorrect ? 'VERIFIED' : 'SUBMIT ANSWER'}
                </FuturisticButton>
              </div>

              {/* Status Feedback Banners */}
              {isError && (
                <div className="p-3 rounded-lg bg-red-950/80 border border-red-500/60 text-red-300 font-mono text-xs flex items-center justify-center gap-2 animate-[bounce_0.2s_ease-out]">
                  <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                  <span>✕ INCORRECT ANSWER. CHECK YOUR CALCULATION & TRY AGAIN.</span>
                </div>
              )}

              {isCorrect && (
                <div className="p-3 rounded-lg bg-emerald-950/60 border border-emerald-500/60 text-emerald-300 font-mono text-xs flex items-center justify-center gap-2 animate-pulse">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>✓ CORRECT! {puzzle.isBonusWeaponQuestion ? 'UNLOCKING WEAPON...' : 'GENERATING CODE FRAGMENT...'}</span>
                </div>
              )}
            </form>

            {/* Bottom Actions */}
            <div className="pt-2 border-t border-red-950 flex justify-between items-center text-xs font-mono text-slate-400">
              <button
                type="button"
                onClick={handleReturnLobby}
                className="flex items-center gap-1 hover:text-red-300 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" /> RETURN TO LOBBY
              </button>
              <button
                type="button"
                onClick={() => {
                  playSound('click');
                  setUserAnswer('');
                  setIsError(false);
                }}
                className="flex items-center gap-1 text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" /> CLEAR ANSWER
              </button>
            </div>
          </GlassPanel>
        )}
      </main>

      {/* 3. ATMOSPHERIC FOOTER */}
      <footer className="w-full flex items-center justify-between font-mono text-[11px] text-slate-400 border-t border-red-500/10 pt-3">
        <div>PUZZLE ENGINE // LINEAR ALGEBRA</div>
        <div className="text-red-400/80 font-bold uppercase">"THINK. SOLVE. SURVIVE."</div>
        <div>STATUS // STABLE</div>
      </footer>
    </div>
  );
};
