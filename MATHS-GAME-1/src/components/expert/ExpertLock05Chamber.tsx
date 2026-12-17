import React, { useState, useEffect } from 'react';
import { ShieldAlert, Unlock, AlertCircle, ArrowRight, Zap } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { GlassPanel } from '../ui/GlassPanel';
import { FuturisticButton } from '../ui/FuturisticButton';
import { StatusBadge } from '../ui/StatusBadge';
import { EXPERT_LOCK_05_CONFIG } from '../../data/lockData';

interface ExpertLock05ChamberProps {
  onUnlocked: () => void;
}

export const ExpertLock05Chamber: React.FC<ExpertLock05ChamberProps> = ({ onUnlocked }) => {
  const { addXP, playSound } = useGame();

  const [inputCode, setInputCode] = useState<string>('');
  const [attemptsLeft, setAttemptsLeft] = useState<number>(EXPERT_LOCK_05_CONFIG.maxAttempts);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isUnlocked, setIsUnlocked] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);
  const [showIntro, setShowIntro] = useState<boolean>(true);
  const [unlockStage, setUnlockStage] = useState<number>(0);

  useEffect(() => {
    playSound('alarm');
    playSound('facility_scan');
    const timer = setTimeout(() => setShowIntro(false), 2400);
    return () => clearTimeout(timer);
  }, [playSound]);

  const handleKeyPress = (digit: string) => {
    if (isSubmitting || isUnlocked || inputCode.length >= EXPERT_LOCK_05_CONFIG.codeLength) return;
    playSound('keypad_press');
    setInputCode((prev) => prev + digit);
    setIsError(false);
  };

  const handleBackspace = () => {
    if (isSubmitting || isUnlocked || inputCode.length === 0) return;
    playSound('keypad_press');
    setInputCode((prev) => prev.slice(0, -1));
    setIsError(false);
  };

  const handleClear = () => {
    if (isSubmitting || isUnlocked) return;
    playSound('keypad_press');
    setInputCode('');
    setIsError(false);
  };

  const handleVerifyCode = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (isSubmitting || isUnlocked || inputCode.length === 0) return;

    playSound('click');
    setIsSubmitting(true);
    setIsError(false);
    playSound('facility_scan');

    setTimeout(() => {
      setIsSubmitting(false);

      if (inputCode === EXPERT_LOCK_05_CONFIG.expectedCode) {
        setIsUnlocked(true);
        playSound('access_granted');
        playSound('xp_gain');

        // 5-Stage Unlock Sequence
        setUnlockStage(1); // STAGE 1 UNLOCKS
        setTimeout(() => setUnlockStage(2), 500); // STAGE 2 UNLOCKS
        setTimeout(() => setUnlockStage(3), 1000); // STAGE 3 UNLOCKS
        setTimeout(() => setUnlockStage(4), 1500); // STAGE 4 UNLOCKS
        setTimeout(() => setUnlockStage(5), 2000); // STAGE 5 UNLOCKS & LIGHT
        setTimeout(() => {
          setUnlockStage(6); // FINAL OPEN
          addXP(EXPERT_LOCK_05_CONFIG.xpReward, 'CLEARED FINAL EXPERT LOCK 05');
        }, 2600);
      } else {
        const nextAttempts = attemptsLeft - 1;
        setAttemptsLeft(nextAttempts);
        setIsError(true);
        playSound('access_denied');
      }
    }, 1000);
  };

  if (showIntro) {
    return (
      <div className="relative z-30 min-h-screen w-full flex items-center justify-center p-4 bg-[#020005] font-mono select-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(220,38,38,0.6)_0%,rgba(2,0,5,0.99)_80%)] pointer-events-none animate-pulse" />
        <div className="text-center space-y-4 relative z-10 animate-[fadeIn_0.3s_ease-out]">
          <div className="mx-auto w-28 h-28 rounded-full bg-red-950 border-2 border-red-500 flex items-center justify-center shadow-[0_0_70px_rgba(220,38,38,1.0)] animate-bounce">
            <span className="font-tech text-5xl font-black text-red-400">Ω</span>
          </div>
          <div className="text-xs font-tech font-bold text-red-400 tracking-[0.4em] uppercase">
            STATISTICAL OMEGA FACILITY // FINAL ESCAPE GATE
          </div>
          <h2 className="font-tech text-3xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-white to-red-600 uppercase tracking-widest">
            OMEGA SECURITY LOCK 05
          </h2>
          <div className="text-xs text-slate-300 font-mono">
            FINAL ESCAPE GATE // INPUT 8-DIGIT MASTER CODE
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative z-10 min-h-screen w-full flex flex-col justify-between items-center p-4 sm:p-6 select-none bg-[#020005] font-mono">
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(220,38,38,0.5)_0%,rgba(2,0,5,0.99)_85%)]" />
      </div>

      {/* Top Header */}
      <header className="relative z-20 w-full max-w-4xl flex items-center justify-between text-xs text-red-400 border-b border-red-500/20 pb-3">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-red-400 animate-pulse" />
          <span className="font-tech text-xs font-bold tracking-widest text-slate-100 uppercase">
            OMEGA SECURITY LOCK 05 // FINAL ESCAPE GATE
          </span>
        </div>
        <StatusBadge status={isUnlocked ? "LOCK 05 BREACHED" : "FINAL LOCK"} variant={isUnlocked ? "green" : "red"} />
      </header>

      {/* Main Lock Interface */}
      <main className="relative z-10 max-w-lg w-full my-auto py-4">
        {isUnlocked ? (
          <GlassPanel
            title="LOCK 05 BREACHED // OMEGA ESCAPE PROTOCOL ACTIVATED"
            subtitle="FINAL GATE BREACHED"
            glowColor="red"
            className="text-center space-y-6 animate-[fadeIn_0.5s_ease-out]"
          >
            <div className="mx-auto w-24 h-24 rounded-full bg-red-950/80 border-2 border-red-400 flex items-center justify-center shadow-[0_0_60px_rgba(255,26,26,0.8)] animate-bounce">
              <Unlock className="w-12 h-12 text-rose-300" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-tech font-bold text-rose-400 block tracking-widest uppercase">
                ALL 5 LOCKS BREACHED // FACILITY OVERRIDDEN
              </span>
              <h2 className="font-tech text-3xl font-black text-white uppercase tracking-wider">
                FINAL ESCAPE GATE OPEN
              </h2>
              <p className="text-xs text-slate-300">
                INITIATING FINAL FACILITY ESCAPE CINEMATIC
              </p>
            </div>

            {/* 5-Stage Indicators */}
            <div className="grid grid-cols-5 gap-1.5 font-tech text-[10px]">
              {[1, 2, 3, 4, 5].map((stage) => (
                <div
                  key={stage}
                  className={`p-2 rounded border text-center font-bold ${
                    unlockStage >= stage
                      ? 'border-red-500 bg-red-950/60 text-rose-300 shadow-[0_0_10px_rgba(255,26,26,0.5)]'
                      : 'border-red-950 bg-[#100000] text-slate-500'
                  }`}
                >
                  STAGE 0{stage}
                </div>
              ))}
            </div>

            <div className="pt-2 flex justify-center">
              <FuturisticButton
                variant="success"
                size="lg"
                onClick={onUnlocked}
                icon={<ArrowRight className="w-5 h-5" />}
              >
                ESCAPE OMEGA FACILITY ➔
              </FuturisticButton>
            </div>
          </GlassPanel>
        ) : (
          <GlassPanel
            title="OMEGA SECURITY LOCK 05"
            subtitle="INPUT 8-DIGIT MASTER CODE FROM CODEMEMORY"
            glowColor="red"
            className="space-y-6"
          >
            {/* Core Omega Gate Graphic */}
            <div className="relative mx-auto w-28 h-28 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-red-500/80 animate-[spin_6s_linear_infinite]" />
              <div className="w-20 h-20 rounded-full bg-red-950 border-2 border-red-500 flex items-center justify-center shadow-[0_0_40px_rgba(220,38,38,1.0)] animate-pulse">
                <span className="font-tech text-3xl font-black text-red-400">Ω</span>
              </div>
            </div>

            {/* Code Entry Display Box */}
            <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/40 text-center font-mono">
              <div className="text-[10px] text-red-400 uppercase tracking-widest font-tech mb-2">
                REQUIRED MASTER CODE LENGTH: {EXPERT_LOCK_05_CONFIG.codeLength} DIGITS
              </div>

              <div className="flex items-center justify-center gap-1.5 font-code text-xl sm:text-2xl tracking-wider text-white font-bold h-12 bg-[#100000]/90 rounded border border-red-500/30">
                {inputCode.padEnd(EXPERT_LOCK_05_CONFIG.codeLength, '_').split('').map((char, idx) => (
                  <span key={idx} className={idx < inputCode.length ? "text-red-400 animate-pulse" : "text-slate-600"}>
                    {char}
                  </span>
                ))}
              </div>

              <div className="mt-2 text-[11px] text-slate-400 font-tech">
                FINAL ATTEMPTS REMAINING: <span className="text-red-400 font-bold">{attemptsLeft} / {EXPERT_LOCK_05_CONFIG.maxAttempts}</span>
              </div>
            </div>

            {isError && (
              <div className="p-3 rounded-lg bg-red-950/90 border border-red-500/60 text-red-300 text-xs flex items-center gap-2 animate-[bounce_0.2s_ease-out]">
                <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                <span>FINAL ACCESS DENIED // INVALID OMEGA ESCAPE CODE. RETRIEVE FROM CODEMEMORY.</span>
              </div>
            )}

            {/* Keypad Grid */}
            <div className="grid grid-cols-3 gap-2 max-w-xs mx-auto font-tech">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
                <button
                  key={digit}
                  type="button"
                  onClick={() => handleKeyPress(digit)}
                  disabled={isSubmitting}
                  className="p-3.5 rounded-xl border border-red-950 bg-[#050000]/80 text-white hover:border-red-500/50 hover:bg-[#100000] active:scale-95 transition-all font-bold text-base"
                >
                  {digit}
                </button>
              ))}
              <button
                type="button"
                onClick={handleClear}
                disabled={isSubmitting}
                className="p-3.5 rounded-xl border border-red-950 bg-[#050000]/80 text-slate-400 hover:border-red-500/40 text-xs font-bold"
              >
                CLR
              </button>
              <button
                type="button"
                onClick={() => handleKeyPress('0')}
                disabled={isSubmitting}
                className="p-3.5 rounded-xl border border-red-950 bg-[#050000]/80 text-white hover:border-red-500/50 hover:bg-[#100000] active:scale-95 transition-all font-bold text-base"
              >
                0
              </button>
              <button
                type="button"
                onClick={handleBackspace}
                disabled={isSubmitting}
                className="p-3.5 rounded-xl border border-red-950 bg-[#050000]/80 text-slate-400 hover:border-red-500/40 text-xs font-bold"
              >
                DEL
              </button>
            </div>

            <div className="pt-2 flex justify-center">
              <FuturisticButton
                variant="danger"
                size="lg"
                onClick={handleVerifyCode}
                disabled={inputCode.length === 0 || isSubmitting}
                icon={<Zap className="w-5 h-5" />}
              >
                {isSubmitting ? 'VERIFYING MASTER CODE...' : 'VERIFY FINAL MASTER CODE'}
              </FuturisticButton>
            </div>
          </GlassPanel>
        )}
      </main>

      {/* Footer */}
      <footer className="relative z-20 w-full max-w-4xl flex items-center justify-between text-[11px] text-slate-500 border-t border-red-500/10 pt-3">
        <div>STATISTICAL OMEGA FACILITY // SECTOR 04</div>
        <div className="text-red-400 font-bold uppercase">FINAL ESCAPE GATE</div>
        <div>STATUS // {isUnlocked ? "BREACHED" : "LOCKED"}</div>
      </footer>
    </div>
  );
};
