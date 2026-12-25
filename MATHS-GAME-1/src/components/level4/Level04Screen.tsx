import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, HelpCircle, CheckCircle2, AlertCircle, ArrowLeft, Send, RefreshCw, Cpu, Swords } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { GlassPanel } from '../ui/GlassPanel';
import { FuturisticButton } from '../ui/FuturisticButton';
import { MatrixView } from '../ui/MatrixView';
import { CodeMemory } from '../puzzle/CodeMemory';
import { WeaponUnlockReward } from '../puzzle/WeaponUnlockReward';
import { Level04IntroCinematic } from './Level04IntroCinematic';
import { Level04FinalEscapeLock } from './Level04FinalEscapeLock';
import { RookieMissionComplete } from '../rookie/RookieMissionComplete';
import { SingleVideoCutsceneScreen } from '../ui/SingleVideoCutsceneScreen';
import { DealConfirmationModal } from './DealConfirmationModal';
import { Level4CombatCinematic } from '../lock/Level4CombatCinematic';
import { SecurityDoor } from '../lock/SecurityDoor';
import { OFFICIAL_LEVEL_TOPICS } from '../../data/levelConfig';
import { validateAnswer } from '../../utils/answerValidator';
import { generateMissionQuestions } from '../../utils/linearAlgebraGenerator';
import { audioManager } from '../../utils/audioManager';

type Level4Phase =
  | 'VIDEO_20'
  | 'VIDEO_21'
  | 'VIDEO_22'
  | 'INTRO'
  | 'PUZZLE_1'
  | 'VIDEO_23'
  | 'VIDEO_24'
  | 'VIDEO_25'
  | 'PUZZLE_2'
  | 'BONUS_WEAPON'
  | 'DEAL_CONFIRMATION'
  | 'FINAL_BOSS_CINEMATIC'
  | 'VIDEO_26'
  | 'VIDEO_27'
  | 'LOCK_05'
  | 'DOOR_OPENING'
  | 'VIDEO_28'
  | 'VIDEO_29'
  | 'MISSION_COMPLETE';

export const Level04Screen: React.FC = () => {
  const {
    state,
    addXP,
    addCodeFragment,
    unlockWeapon,
    recordAnswerAttempt,
    getLevelQuestions,
    resetMission,
    playSound,
  } = useGame();

  const [finalBossDefeated, setFinalBossDefeated] = useState(false);
  const [doorUnlocked, setDoorUnlocked] = useState(false);
  const hasAdvancedFromDoorRef = useRef(false);
  const [phase, setPhase] = useState<Level4Phase>('VIDEO_20');

  const [userAnswer, setUserAnswer] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [isValidating, setIsValidating] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [isError, setIsError] = useState(false);
  const [showCodeMemory, setShowCodeMemory] = useState(false);
  const [showWeaponReward, setShowWeaponReward] = useState(false);

  const fallbackQuestions = useMemo(
    () => generateMissionQuestions(state.selectedDifficulty || 'ROOKIE'),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [state.selectedDifficulty]
  );

  const contextQuestions = getLevelQuestions(4);
  const level4Questions = contextQuestions.length === 3 ? contextQuestions : fallbackQuestions[4] || [];

  const activeQuestionIdx = phase === 'PUZZLE_1' ? 0 : phase === 'PUZZLE_2' ? 1 : 2;
  const puzzle = level4Questions[activeQuestionIdx] || level4Questions[0];

  useEffect(() => {
    setUserAnswer('');
    setShowHint(false);
    setIsCorrect(false);
    setIsError(false);
    setShowCodeMemory(false);
    setShowWeaponReward(false);
  }, [phase]);

  useEffect(() => {
    if (phase !== 'DOOR_OPENING') return;

    hasAdvancedFromDoorRef.current = false;
    setDoorUnlocked(false);
    playSound('lock_tick');

    const unlockTimer = setTimeout(() => {
      setDoorUnlocked(true);
      playSound('access_granted');
    }, 900);

    const proceedTimer = setTimeout(() => {
      if (!hasAdvancedFromDoorRef.current) {
        hasAdvancedFromDoorRef.current = true;
        setPhase('VIDEO_28');
      }
    }, 2600);

    return () => {
      clearTimeout(unlockTimer);
      clearTimeout(proceedTimer);
    };
  }, [phase, playSound]);

  if (phase === 'VIDEO_20') {
    return (
      <SingleVideoCutsceneScreen
        src="/VIDEO-20.mp4"
        eventKey="l4-intro-a"
        trimEndSeconds={4}
        onComplete={() => setPhase('VIDEO_21')}
      />
    );
  }

  if (phase === 'VIDEO_21') {
    return (
      <SingleVideoCutsceneScreen
        src="/VIDEO-21.mp4"
        eventKey="l4-intro-b"
        trimEndSeconds={3}
        onComplete={() => setPhase('VIDEO_22')}
      />
    );
  }

  if (phase === 'VIDEO_22') {
    return (
      <SingleVideoCutsceneScreen
        src="/VIDEO-22.mp4"
        eventKey="l4-intro-c"
        playbackRate={1.5}
        onComplete={() => setPhase('INTRO')}
      />
    );
  }

  if (phase === 'INTRO') {
    return <Level04IntroCinematic onComplete={() => setPhase('PUZZLE_1')} />;
  }

  if (phase === 'VIDEO_23') {
    return (
      <SingleVideoCutsceneScreen
        src="/VIDEO-23.mp4"
        eventKey="l4-p2-intro-a"
        trimStartSeconds={3}
        onComplete={() => setPhase('VIDEO_24')}
      />
    );
  }

  if (phase === 'VIDEO_24') {
    return (
      <SingleVideoCutsceneScreen
        src="/VIDEO-24.mp4"
        eventKey="l4-p2-intro-b"
        onComplete={() => setPhase('VIDEO_25')}
      />
    );
  }

  if (phase === 'VIDEO_25') {
    return (
      <SingleVideoCutsceneScreen
        src="/VIDEO-25.mp4"
        eventKey="l4-p2-intro-c"
        trimEndSeconds={3.5}
        onComplete={() => setPhase('PUZZLE_2')}
      />
    );
  }

  if (phase === 'DEAL_CONFIRMATION') {
    return (
      <DealConfirmationModal
        onAccept={() => setPhase(finalBossDefeated ? 'VIDEO_26' : 'FINAL_BOSS_CINEMATIC')}
      />
    );
  }

  if (phase === 'FINAL_BOSS_CINEMATIC' && !finalBossDefeated) {
    return (
      <Level4CombatCinematic
        playlist={['/videos/level4-combat.mp4', '/videos/level4-combat-2.mp4']}
        onComplete={() => {
          setFinalBossDefeated(true);
          setPhase('VIDEO_26');
        }}
      />
    );
  }

  if (phase === 'VIDEO_26') {
    return (
      <SingleVideoCutsceneScreen
        src="/VIDEO-26.mp4"
        eventKey="l4-post-combat-a"
        trimStartSeconds={4.5}
        onComplete={() => setPhase('VIDEO_27')}
      />
    );
  }

  if (phase === 'VIDEO_27') {
    return (
      <SingleVideoCutsceneScreen
        src="/VIDEO-27.mp4"
        eventKey="l4-post-combat-b"
        onComplete={() => setPhase('LOCK_05')}
      />
    );
  }

  if (phase === 'LOCK_05') {
    return (
      <Level04FinalEscapeLock
        onEscapeComplete={() => {
          setPhase('DOOR_OPENING');
        }}
      />
    );
  }

  if (phase === 'DOOR_OPENING') {
    return (
      <div className="relative min-h-screen w-full flex flex-col items-center justify-center p-6 bg-[#050000] select-none">
        <div className="w-full max-w-md space-y-6 text-center">
          <SecurityDoor
            isUnlocked={doorUnlocked}
            isUnlocking={!doorUnlocked}
            title="FINAL ESCAPE VAULT — SINGULAR VALUE DECOMPOSITION"
            securityLabel="SECURITY LEVEL: FINAL BOSS CLEARED"
          />
          <p className="font-tech text-xs tracking-widest uppercase text-red-400 animate-pulse">
            {doorUnlocked ? 'FINAL ESCAPE VAULT OPEN — LAUNCHING VICTORY SEQUENCE...' : 'VERIFYING FINAL CIPHER — OPENING ESCAPE VAULT...'}
          </p>
        </div>
      </div>
    );
  }

  if (phase === 'VIDEO_28') {
    return (
      <SingleVideoCutsceneScreen
        src="/VIDEO-28.mp4"
        eventKey="l4-victory-a"
        trimEndSeconds={5}
        onComplete={() => setPhase('VIDEO_29')}
      />
    );
  }

  if (phase === 'VIDEO_29') {
    return (
      <SingleVideoCutsceneScreen
        src="/VIDEO-29.mp4"
        eventKey="l4-victory-b"
        trimStartSeconds={4}
        trimEndSeconds={4}
        onComplete={() => setPhase('MISSION_COMPLETE')}
      />
    );
  }

  if (phase === 'MISSION_COMPLETE') {
    return <RookieMissionComplete />;
  }

  if (!puzzle) return null;

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!userAnswer || isValidating || isCorrect) return;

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
          unlockWeapon(4);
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
        setTimeout(() => setIsError(false), 1200);
      }
    }, 500);
  };

  const handleContinueAfterFragment = () => {
    if (phase === 'PUZZLE_1') {
      setPhase('VIDEO_23');
    } else if (phase === 'PUZZLE_2') {
      setPhase('BONUS_WEAPON');
    }
  };

  return (
    <div className="relative z-10 min-h-screen w-full flex flex-col justify-between items-center p-4 sm:p-6 select-none bg-[#050000]/90 font-mono">
      <header className="w-full flex items-center justify-between text-xs text-red-400 border-b border-red-600/30 pb-3">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
          <span className="font-tech text-xs font-bold tracking-widest text-slate-200 uppercase">
            LINEAR ALGEBRA MATHRIFT // LEVEL 04 — {OFFICIAL_LEVEL_TOPICS[4].name}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded bg-[#0c0000] border border-red-600/30 text-xs font-mono">
            <span className="text-red-400/80">PROGRESS:</span>
            {level4Questions.map((q, idx) => (
              <span
                key={q.id}
                className={`w-2 h-2 rounded-full ${
                  idx < activeQuestionIdx
                    ? 'bg-red-400 shadow-[0_0_8px_#FF3333]'
                    : idx === activeQuestionIdx
                    ? 'bg-red-500 animate-ping'
                    : 'bg-red-950 border border-red-800'
                }`}
              />
            ))}
            <span className="text-red-300 font-bold ml-1">0{activeQuestionIdx + 1} / 03</span>
          </div>

          <div className="flex items-center gap-1.5 text-slate-400">
            <ShieldAlert className="w-4 h-4 text-red-400 animate-pulse" />
            <span className="hidden md:inline">SECURITY: <span className="text-red-300 font-bold">FINAL</span></span>
          </div>
        </div>
      </header>

      <main className="my-auto max-w-2xl w-full py-4">
        {showWeaponReward ? (
          <WeaponUnlockReward
            weaponName={puzzle.weaponName || 'SINGULARITY ANNIHILATOR'}
            weaponDescription={puzzle.weaponDescription}
            explanation={puzzle.calculationExplanation}
            xpReward={puzzle.pointsXP}
            levelNumber={4}
            onComplete={() => setPhase(finalBossDefeated ? 'VIDEO_26' : 'FINAL_BOSS_CINEMATIC')}
          />
        ) : showCodeMemory ? (
          <CodeMemory
            codeFragment={puzzle.codeFragment}
            puzzleOrder={puzzle.order}
            explanation={puzzle.calculationExplanation}
            xpReward={puzzle.pointsXP}
            onContinue={handleContinueAfterFragment}
          />
        ) : (
          <GlassPanel
            title={puzzle.title}
            subtitle={`LINEAR ALGEBRA TOPIC: ${puzzle.statisticalTopic}`}
            headerRight={
              <FuturisticButton
                variant="violet"
                size="sm"
                onClick={() => {
                  playSound('click');
                  setShowHint((prev) => !prev);
                }}
                icon={<HelpCircle className="w-4 h-4" />}
              >
                {showHint ? 'HIDE HINT' : 'HINT'}
              </FuturisticButton>
            }
            glowColor="red"
            className="space-y-5"
          >
            {puzzle.isBonusWeaponQuestion && (
              <div className="p-3.5 rounded-xl bg-gradient-to-r from-red-950/70 via-[#160500] to-amber-950/50 border border-amber-500/50 flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-amber-950/60 border border-amber-400/70 flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(245,158,11,0.35)]">
                  <Swords className="w-6 h-6 text-amber-300" />
                </div>
                <div className="text-left">
                  <span className="text-[10px] font-tech font-bold text-amber-400 uppercase tracking-widest block">
                    FINAL UPGRADED WEAPON PREVIEW
                  </span>
                  <div className="font-tech text-sm font-black text-white uppercase tracking-wider">
                    {puzzle.weaponName}
                  </div>
                  <p className="text-[11px] text-slate-300">{puzzle.weaponDescription}</p>
                </div>
              </div>
            )}

            <div className="p-3 rounded-xl bg-[#100000] border border-red-500/30 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
              <span className="text-red-400 font-tech font-bold uppercase">CONCEPT: {puzzle.concept}</span>
              <span className="text-amber-300 font-code font-bold bg-black/60 px-2.5 py-1 rounded border border-red-500/20">
                {puzzle.formulaTex}
              </span>
            </div>

            {puzzle.matrices && puzzle.matrices.length > 0 && (
              <MatrixView matrices={puzzle.matrices} />
            )}

            <div className="p-4 rounded-xl bg-red-950/40 border border-red-600/40 text-slate-100 font-mono text-sm sm:text-base leading-relaxed">
              <span className="text-red-400 font-bold font-tech block mb-1 uppercase">
                {puzzle.isBonusWeaponQuestion ? 'FINAL BONUS WEAPON CHALLENGE:' : `PUZZLE 0${puzzle.order}:`}
              </span>
              {puzzle.questionText}
            </div>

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
                      {userAnswer === opt.key && <CheckCircle2 className="w-5 h-5 text-red-400 shrink-0" />}
                    </button>
                  ))}
                </div>
              </div>
            )}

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
                      ${isError ? 'border-red-500 animate-[bounce_0.2s_ease-out] text-red-400' : 'border-red-600/40'}
                      ${isCorrect ? 'border-emerald-400 text-emerald-300' : ''}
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

              {isError && (
                <div className="p-3 rounded-lg bg-red-950/80 border border-red-500/60 text-red-300 font-mono text-xs flex items-center justify-center gap-2">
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

            <div className="pt-2 border-t border-red-950 flex justify-between items-center text-xs font-mono text-slate-400">
              <button
                type="button"
                onClick={() => {
                  playSound('click');
                  resetMission();
                }}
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

      <footer className="w-full flex items-center justify-between font-mono text-[11px] text-slate-400 border-t border-red-500/10 pt-3">
        <div>ZONE 04 // SINGULAR VALUE DECOMPOSITION</div>
        <div className="text-red-400/80 font-bold uppercase">"THINK. SOLVE. SURVIVE."</div>
        <div>STATUS // FINAL EVALUATION</div>
      </footer>
    </div>
  );
};
