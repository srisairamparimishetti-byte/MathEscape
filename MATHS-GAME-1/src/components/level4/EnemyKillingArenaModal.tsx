import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Skull, CheckCircle2, AlertCircle, Sparkles, ArrowRight, HelpCircle } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { GlassPanel } from '../ui/GlassPanel';
import { FuturisticButton } from '../ui/FuturisticButton';

export interface EnemyQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number; // 0-indexed
  logicExplanation: string;
}

export const ENEMY_QUESTIONS_LIST: EnemyQuestion[] = [
  {
    id: 1,
    question: "A man lives on the 20th floor. Every morning he takes the elevator to the ground floor. When he returns, he goes only to the 10th floor and walks up the remaining 10 floors. Why?",
    options: [
      "He is short and cannot reach the button for the 20th floor. He can reach the 10th-floor button.",
      "He prefers taking exercise every day to stay fit.",
      "The elevator automatically shuts down above 10th floor.",
      "He visits his friend on the 10th floor every day."
    ],
    correctAnswer: 0,
    logicExplanation: "He is short and cannot reach the button for the 20th floor. He can reach the 10th-floor button."
  },
  {
    id: 2,
    question: "A boy and his father are in a car accident. The father dies. The boy is taken to hospital. The surgeon says: 'I cannot operate on him. He is my son.' How is this possible?",
    options: [
      "The surgeon is his mother.",
      "The surgeon is his stepfather.",
      "The boy was adopted by two fathers.",
      "The surgeon is mistaken."
    ],
    correctAnswer: 0,
    logicExplanation: "The surgeon is his mother."
  },
  {
    id: 3,
    question: "Missing Dollar 💰: Three people pay ₹30 for a room. Actual price is ₹25. Manager gives ₹5 to bellboy. Bellboy keeps ₹2 and gives ₹1 back to each person. Each person paid ₹9 → ₹27 total. Bellboy kept ₹2 → ₹29. Where is the missing ₹1?",
    options: [
      "There is NO missing ₹1. The ₹27 already consists of ₹25 room + ₹2 bellboy.",
      "The manager kept ₹1 in the cash drawer.",
      "The bellboy accidentally dropped ₹1.",
      "The currency equation is incomplete."
    ],
    correctAnswer: 0,
    logicExplanation: "There is NO missing ₹1. Logic: The ₹27 already consists of: ₹25 room + ₹2 bellboy. So: ₹27 + ₹3 returned = ₹30. The mistake is adding the ₹2 to ₹27 instead of recognizing that it is already included."
  },
  {
    id: 4,
    question: "You have 10 apples. You take away 3. How many apples do you have?",
    options: [
      "3 🍎 (You took 3 apples, so you have those 3 apples)",
      "7 apples",
      "10 apples",
      "0 apples"
    ],
    correctAnswer: 0,
    logicExplanation: "3 🍎. Logic: You took 3 apples, so you have those 3 apples."
  },
  {
    id: 5,
    question: "If 5 cats catch 5 mice in 5 minutes, how many cats are needed to catch 100 mice in 100 minutes?",
    options: [
      "5 cats",
      "100 cats",
      "20 cats",
      "1 cat"
    ],
    correctAnswer: 0,
    logicExplanation: "5 cats. Logic: Each cat catches 1 mouse every 5 minutes. In 100 minutes, each catches 20 mice. Five cats catch 100."
  }
];

interface EnemyKillingArenaModalProps {
  onArenaComplete: () => void;
}

export const EnemyKillingArenaModal: React.FC<EnemyKillingArenaModalProps> = ({ onArenaComplete }) => {
  const { playSound, addXP } = useGame();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [eliminatedCount, setEliminatedCount] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [hasAwardedXP, setHasAwardedXP] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const currentQ = ENEMY_QUESTIONS_LIST[currentIdx];

  const handleSelectOption = (idx: number) => {
    if (isSubmitted) return;
    playSound('click');
    setSelectedOption(idx);
  };

  const handleConfirmAnswer = () => {
    if (selectedOption === null || isSubmitted) return;

    setIsSubmitted(true);
    const correct = selectedOption === currentQ.correctAnswer;
    setIsCorrect(correct);

    if (correct) {
      playSound('access_granted');
      playSound('xp_gain');
      setEliminatedCount((prev) => prev + 1);
    } else {
      playSound('access_denied');
    }
  };

  const handleNextQuestion = () => {
    playSound('click');
    if (currentIdx < ENEMY_QUESTIONS_LIST.length - 1) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOption(null);
      setIsSubmitted(false);
      setIsCorrect(false);
      setShowHint(false);
    } else {
      // Finished all 5 questions!
      setIsFinished(true);
      playSound('access_granted');
      playSound('xp_gain');
      confetti({
        particleCount: 200,
        spread: 100,
        origin: { y: 0.5 },
        colors: ['#EF4444', '#F59E0B', '#10B981', '#FFFFFF'],
      });

      if (!hasAwardedXP) {
        setHasAwardedXP(true);
        addXP(250, 'ELIMINATED ALL 5 ENEMIES IN ARENA');
      }
    }
  };

  const handleRetryQuestion = () => {
    playSound('click');
    setSelectedOption(null);
    setIsSubmitted(false);
    setIsCorrect(false);
  };

  return (
    <div className="fixed inset-0 z-[9999] bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 font-mono select-none overflow-y-auto">
      {/* Sci-Fi Ambient Glow */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(220,38,38,0.35)_0%,rgba(5,0,0,0.98)_85%)]" />

      <main className="relative z-10 w-full max-w-2xl my-auto py-4">
        {!isFinished ? (
          <GlassPanel
            title={`ENEMY ELIMINATION ARENA // TARGET ${currentIdx + 1} OF 5`}
            subtitle="ANSWER MATHS & LOGIC CIPHERS TO ELIMINATE ENEMIES"
            glowColor="red"
            className="space-y-5"
          >
            {/* Enemy Elimination HUD Progress Bar */}
            <div className="p-3 rounded-xl bg-[#080000] border border-red-500/30 space-y-2">
              <div className="flex items-center justify-between text-xs font-tech font-bold">
                <span className="text-red-400 flex items-center gap-1.5 uppercase">
                  <Skull className="w-4 h-4 text-red-500 animate-pulse" />
                  ENEMIES ELIMINATED: {eliminatedCount} / 5
                </span>
                <span className="text-amber-400">
                  PROGRESS: {Math.round(((currentIdx + 1) / 5) * 100)}%
                </span>
              </div>

              {/* 5 Target Nodes */}
              <div className="grid grid-cols-5 gap-2 pt-1">
                {ENEMY_QUESTIONS_LIST.map((q, idx) => (
                  <div
                    key={q.id}
                    className={`h-3 rounded-md transition-all border ${
                      idx < currentIdx
                        ? 'bg-emerald-500 border-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.8)]'
                        : idx === currentIdx
                        ? 'bg-red-600 border-amber-400 animate-ping'
                        : 'bg-red-950/40 border-red-900/60'
                    }`}
                    title={`Target ${idx + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* Question Text Box */}
            <div className="p-4 rounded-xl bg-[#050000] border-2 border-red-500/40 space-y-2 text-left shadow-[inset_0_0_20px_rgba(220,38,38,0.2)]">
              <span className="text-[10px] font-tech text-red-400 font-bold uppercase tracking-widest block">
                TARGET #{currentIdx + 1} CIPHER QUESTION
              </span>
              <p className="text-sm sm:text-base font-bold text-slate-100 leading-relaxed font-sans">
                {currentQ.question}
              </p>
            </div>

            {/* Hint Toggle & Blur Reveal Controls */}
            <div className="flex items-center justify-between pt-1">
              <span className="text-[11px] font-tech text-slate-300 font-bold uppercase flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                {showHint ? '✓ OPTIONS REVEALED' : '🔒 OPTIONS BLURRED BY DEFAULT'}
              </span>
              <button
                type="button"
                onClick={() => {
                  playSound('click');
                  setShowHint((prev) => !prev);
                }}
                className="px-3.5 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400 text-amber-300 font-tech font-bold text-xs flex items-center gap-1.5 cursor-pointer transition-all hover:scale-105 active:scale-95 shadow-[0_0_15px_rgba(245,158,11,0.3)]"
              >
                <HelpCircle className="w-4 h-4 text-amber-300 animate-pulse" />
                <span>{showHint ? 'HIDE HINT (BLUR OPTIONS)' : 'CLICK HINT TO REVEAL OPTIONS 💡'}</span>
              </button>
            </div>

            {/* Options Container (Blurred by default unless showHint is true) */}
            <div className="relative">
              {!showHint && !isSubmitted && (
                <div
                  onClick={() => {
                    playSound('click');
                    setShowHint(true);
                  }}
                  className="absolute inset-0 z-20 bg-black/60 backdrop-blur-md rounded-xl border border-amber-500/50 flex flex-col items-center justify-center p-4 cursor-pointer group shadow-[0_0_30px_rgba(245,158,11,0.2)]"
                >
                  <div className="p-3 rounded-full bg-amber-950 border border-amber-400 group-hover:scale-110 transition-transform mb-2">
                    <HelpCircle className="w-6 h-6 text-amber-400 animate-pulse" />
                  </div>
                  <span className="font-tech text-xs sm:text-sm font-bold text-amber-300 uppercase tracking-wider text-center">
                    OPTIONS ARE BLURRED FOR SECURITY
                  </span>
                  <span className="text-[11px] font-mono text-slate-300 text-center mt-1 group-hover:text-white">
                    👉 CLICK HERE OR THE HINT BUTTON ABOVE TO UNBLUR & SEE OPTIONS
                  </span>
                </div>
              )}

              <div className={`space-y-2.5 transition-all duration-300 ${!showHint && !isSubmitted ? 'blur-md select-none pointer-events-none' : ''}`}>
                {currentQ.options.map((opt, idx) => {
                  const isSelected = selectedOption === idx;
                  const isCorrectOption = idx === currentQ.correctAnswer;

                  let buttonStyle = 'bg-[#100000] border-red-500/30 text-slate-200 hover:border-red-400';

                  if (isSubmitted) {
                    if (isCorrectOption) {
                      buttonStyle = 'bg-emerald-950/80 border-emerald-400 text-emerald-200 shadow-[0_0_20px_rgba(16,185,129,0.6)]';
                    } else if (isSelected && !isCorrectOption) {
                      buttonStyle = 'bg-red-950/90 border-red-500 text-red-200 shadow-[0_0_20px_rgba(220,38,38,0.6)]';
                    }
                  } else if (isSelected) {
                    buttonStyle = 'bg-red-900/60 border-amber-400 text-white shadow-[0_0_15px_rgba(245,158,11,0.5)]';
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={isSubmitted}
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full p-3.5 rounded-xl border-2 font-mono text-xs sm:text-sm text-left transition-all flex items-start gap-3 cursor-pointer ${buttonStyle}`}
                    >
                      <span className="w-6 h-6 rounded-lg bg-red-950/80 border border-red-500/50 text-red-400 font-tech font-bold flex items-center justify-center shrink-0 text-xs">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span className="pt-0.5 leading-snug">{opt}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Hint Logic Explanation Box (When Hint Active) */}
            {showHint && (
              <div className="p-3.5 rounded-xl bg-amber-950/40 border border-amber-500/50 text-amber-200 font-mono text-xs text-left space-y-1 animate-[fadeIn_0.3s_ease-out]">
                <div className="font-tech font-bold text-amber-300 flex items-center gap-1.5 uppercase text-[11px]">
                  💡 HINT & REASONING LOGIC:
                </div>
                <p className="text-slate-200 font-sans text-xs leading-relaxed">
                  {currentQ.logicExplanation}
                </p>
              </div>
            )}

            {/* Result Feedback Banner */}
            {isSubmitted && (
              <div
                className={`p-4 rounded-xl border text-xs text-left space-y-1 animate-pulse ${
                  isCorrect
                    ? 'bg-emerald-950/80 border-emerald-400 text-emerald-200'
                    : 'bg-red-950/80 border-red-500 text-red-200'
                }`}
              >
                <div className="flex items-center gap-2 font-tech font-bold uppercase text-sm">
                  {isCorrect ? (
                    <>
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" /> ENEMY ELIMINATED! CIPHER VERIFIED.
                    </>
                  ) : (
                    <>
                      <AlertCircle className="w-5 h-5 text-red-400" /> CIPHER REJECTED! INCORRECT ANSWER.
                    </>
                  )}
                </div>
                <p className="text-[11px] font-sans italic opacity-90">
                  💡 {currentQ.logicExplanation}
                </p>
              </div>
            )}

            {/* Footer Action Buttons */}
            <div className="pt-2 flex justify-center">
              {!isSubmitted ? (
                <FuturisticButton
                  variant="danger"
                  size="lg"
                  onClick={handleConfirmAnswer}
                  disabled={selectedOption === null}
                  className="w-full max-w-sm"
                >
                  SUBMIT CIPHER ANSWER
                </FuturisticButton>
              ) : isCorrect ? (
                <FuturisticButton
                  variant="success"
                  size="lg"
                  onClick={handleNextQuestion}
                  icon={<ArrowRight className="w-5 h-5" />}
                  className="w-full max-w-sm"
                >
                  {currentIdx < ENEMY_QUESTIONS_LIST.length - 1
                    ? 'NEXT ENEMY TARGET ➔'
                    : 'FINISH ENEMY ARENA ➔'}
                </FuturisticButton>
              ) : (
                <FuturisticButton
                  variant="primary"
                  size="lg"
                  onClick={handleRetryQuestion}
                  className="w-full max-w-sm"
                >
                  RETRY QUESTION ↺
                </FuturisticButton>
              )}
            </div>
          </GlassPanel>
        ) : (
          /* ALL 5 ENEMIES ELIMINATED VICTORY SCREEN */
          <GlassPanel
            title="🏆 ENEMY ARENA CLEARED!"
            subtitle="ALL 5 TELEMETRY TARGETS ELIMINATED"
            glowColor="red"
            className="text-center space-y-6 animate-[fadeIn_0.5s_ease-out]"
          >
            <div className="relative mx-auto w-28 h-28 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-amber-400 animate-[spin_10s_linear_infinite]" />
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-red-900 to-[#180000] border-2 border-amber-300 flex items-center justify-center shadow-[0_0_50px_rgba(245,158,11,0.8)] animate-bounce">
                <Sparkles className="w-10 h-10 text-amber-300" />
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-tech text-amber-400 font-bold tracking-widest uppercase block">
                DEAL FULFILLED AGENT!
              </span>
              <h2 className="font-tech text-xl sm:text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-white to-amber-300 uppercase tracking-wider">
                5/5 QUESTIONS DONE YOU GAINED POWER TO KILL THE ENEMY
              </h2>
              <p className="text-xs text-slate-300 max-w-md mx-auto">
                YOU HAVE SUCCESSFULLY SOLVED ALL 5 MATHS AND LOGIC ENEMY CIPHERS. LOCK 04 ACCESS IS NOW FULLY UNLOCKED!
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#080000] border border-amber-500/40 text-center space-y-1 shadow-[0_0_25px_rgba(245,158,11,0.25)]">
              <div className="text-[10px] text-amber-400 font-tech font-bold uppercase tracking-widest">
                MISSION BONUS XP AWARDED
              </div>
              <div className="font-tech text-3xl font-black text-emerald-400 tracking-wider">
                +250 XP
              </div>
              <div className="text-[11px] text-emerald-300 font-bold pt-1">
                🏆 ENEMY ARENA MASTER BADGE UNLOCKED!
              </div>
            </div>

            <div className="pt-2 flex justify-center">
              <FuturisticButton
                variant="danger"
                size="lg"
                onClick={onArenaComplete}
                icon={<ArrowRight className="w-5 h-5" />}
                className="w-full max-w-sm"
              >
                CONTINUE MISSION ➔
              </FuturisticButton>
            </div>
          </GlassPanel>
        )}
      </main>
    </div>
  );
};

