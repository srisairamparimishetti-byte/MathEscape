import React, { useState, useEffect } from 'react';
import { ShieldAlert, Lock, Unlock, KeyRound, AlertCircle, CheckCircle2, ArrowRight } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { GlassPanel } from '../ui/GlassPanel';
import { FuturisticButton } from '../ui/FuturisticButton';
import { StatusBadge } from '../ui/StatusBadge';
import { EXPERT_LOCK_02_CONFIG } from '../../data/lockData';

interface ExpertLock02ChamberProps {
  onUnlocked: () => void;
}

export const ExpertLock02Chamber: React.FC<ExpertLock02ChamberProps> = ({ onUnlocked }) => {
  const { addXP, playSound } = useGame();

  const [inputCode, setInputCode] = useState<string>('');
  const [attemptsLeft, setAttemptsLeft] = useState<number>(EXPERT_LOCK_02_CONFIG.maxAttempts);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isUnlocked, setIsUnlocked] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);
  const [showIntro, setShowIntro] = useState<boolean>(true);
  const [unlockStage, setUnlockStage] = useState<number>(0);

  useEffect(() => {
    playSound('alarm');
    playSound('facility_scan');
    const timer = setTimeout(() => setShowIntro(false), 2200);
    return () => clearTimeout(timer);
  }, [playSound]);

  const handleKeyPress = (digit: string) => {
    if (isSubmitting || isUnlocked || inputCode.length >= EXPERT_LOCK_02_CONFIG.codeLength) return;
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

      if (inputCode === EXPERT_LOCK_02_CONFIG.expectedCode) {
        setIsUnlocked(true);
        playSound('access_granted');
        playSound('xp_gain');

        // Lock Unlock Sequence
        setUnlockStage(1); // PATHS CONVERGE
        setTimeout(() => setUnlockStage(2), 600); // REACTOR ACCELERATES
        setTimeout(() => setUnlockStage(3), 1200); // CLAMPS RELEASE
        setTimeout(() => {
          setUnlockStage(4); // DOOR OPEN & LIGHT
          addXP(EXPERT_LOCK_02_CONFIG.xpReward, 'CLEARED EXPERT LOCK 02');
        }, 1800);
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
      <div className="relative z-30 min-h-screen w-full flex items-center justify-center p-4 bg-[#030005] font-mono select-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(220,38,38,0.5)_0%,rgba(3,0,5,0.98)_80%)] pointer-events-none" />
        <div className="text-center space-y-4 relative z-10 animate-[fadeIn_0.3s_ease-out]">
          <div className="mx-auto w-20 h-20 rounded-full bg-red-950 border-2 border-red-500 flex items-center justify-center shadow-[0_0_50px_rgba(220,38,38,0.8)] animate-bounce">
            <ShieldAlert className="w-10 h-10 text-red-400" />
          </div>
          <div className="text-xs font-tech font-bold text-red-400 tracking-[0.3em] uppercase">
            PROBABILITY SINGULARITY CONTAINMENT
          </div>
          <h2 className="font-tech text-3xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-white to-rose-400 uppercase tracking-widest">
            OMEGA SECURITY GATE // LOCK 02
          </h2>
          <div className="text-xs text-slate-300 font-mono">
            VERIFYING PROBABILITY SEQUENCE AUTHENTICATION...
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative z-10 min-h-screen w-full flex flex-col justify-between items-center p-4 sm:p-6 select-none bg-[#030005] font-mono">
      {/* Dark Crimson Ambient FX */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(220,38,38,0.35)_0%,rgba(3,0,5,0.98)_85%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100%_6px] opacity-40 pointer-events-none" />
      </div>

      {/* Top Header */}
      <header className="relative z-20 w-full max-w-4xl flex items-center justify-between text-xs text-red-400 border-b border-red-500/20 pb-3">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
          <span className="font-tech text-xs font-bold tracking-widest text-slate-100 uppercase">
            STATISTICAL OMEGA FACILITY // LOCK 02
          </span>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-[#050000]/80 border border-red-500/30 text-xs font-mono text-red-300">
            <span>ATTEMPTS REMAINING:</span>
            <strong className={attemptsLeft === 1 ? 'text-red-500 font-bold animate-pulse' : 'text-white'}>
              {attemptsLeft} / {EXPERT_LOCK_02_CONFIG.maxAttempts}
            </strong>
          </div>
        </div>
      </header>

      {/* Main Lock 02 Gate Chamber */}
      <main className="relative z-10 max-w-xl w-full my-auto py-4">
        <GlassPanel
          title="OMEGA SECURITY LOCK 02"
          subtitle="PROBABILITY SINGULARITY GATE"
          badge={<StatusBadge status={isUnlocked ? 'UNLOCKED' : 'LOCKED'} variant={isUnlocked ? 'green' : 'red'} />}
          glowColor={isUnlocked ? 'green' : 'red'}
          className="text-center space-y-6"
        >
          {/* Circular Mechanical Door Graphic */}
          <div className="relative mx-auto w-32 h-32 flex items-center justify-center">
            <div className={`absolute inset-0 rounded-full border-2 border-dashed ${isUnlocked ? 'border-red-400 animate-[spin_4s_linear_infinite]' : 'border-red-500/70 animate-[spin_10s_linear_infinite]'}`} />
            <div className={`w-24 h-24 rounded-full flex flex-col items-center justify-center transition-all ${
              isUnlocked
                ? 'bg-red-950/90 border-2 border-red-400 shadow-[0_0_60px_rgba(255,26,26,0.8)]'
                : 'bg-red-950/90 border-2 border-red-500 shadow-[0_0_50px_rgba(220,38,38,0.8)]'
            }`}>
              {isUnlocked ? (
                <Unlock className="w-10 h-10 text-rose-300 animate-bounce" />
              ) : (
                <Lock className="w-10 h-10 text-red-400 animate-pulse" />
              )}
            </div>
          </div>

          <div className="space-y-1">
            <span className="text-xs font-tech text-red-400 font-bold tracking-widest block uppercase">
              {isUnlocked ? 'PROBABILITY SEQUENCE ACCEPTED' : 'ENTER 10-DIGIT PROBABILITY MASTER CODE'}
            </span>
            <h2 className="font-tech text-2xl sm:text-3xl font-black text-white uppercase tracking-wider">
              {isUnlocked ? 'LOCK 02 UNLOCKED' : 'PROBABILITY MASTER KEY'}
            </h2>
          </div>

          {/* Assembled CodeMemory Fragment HUD */}
          <div className="p-3.5 rounded-xl bg-[#050000]/90 border border-red-500/30 font-mono text-xs space-y-2">
            <div className="text-[10px] text-red-400 font-tech font-bold uppercase tracking-widest flex items-center justify-center gap-1.5">
              <KeyRound className="w-3.5 h-3.5 text-red-400" /> ASSEMBLED LEVEL 02 CODE FRAGMENTS:
            </div>
            <div className="flex items-center justify-center gap-2 font-tech font-bold text-sm">
              <span className="px-2.5 py-1 rounded bg-red-950/60 border border-red-500/40 text-red-300">375</span>
              <span className="text-slate-500">+</span>
              <span className="px-2.5 py-1 rounded bg-red-950/60 border border-red-500/40 text-red-300">27648</span>
              <span className="text-slate-500">+</span>
              <span className="px-2.5 py-1 rounded bg-red-950/60 border border-red-500/40 text-red-300">50</span>
            </div>
          </div>

          {/* 10-Digit Code Screen Display */}
          <div className="p-3 rounded-xl bg-[#050000] border-2 border-red-500/40 text-center font-code">
            <div className="text-xl sm:text-2xl font-black tracking-[0.2em] text-white min-h-[40px] flex items-center justify-center">
              {inputCode ? inputCode : <span className="text-slate-700 animate-pulse">_ _ _ _ _ _ _ _ _ _</span>}
            </div>
          </div>

          {/* Status Notifications */}
          {isError && (
            <div className="p-3 rounded-lg bg-red-950/90 border border-red-500/70 text-red-300 text-xs flex items-center justify-center gap-2 animate-[bounce_0.2s_ease-out]">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
              <span>ACCESS DENIED // INVALID PROBABILITY SEQUENCE</span>
            </div>
          )}

          {isUnlocked && (
            <div className="p-4 rounded-xl bg-red-950/90 border border-red-500/70 text-rose-300 text-xs space-y-2 animate-[fadeIn_0.4s_ease-out]">
              <div className="font-tech font-bold text-sm text-white flex items-center justify-center gap-2 uppercase">
                <CheckCircle2 className="w-5 h-5 text-rose-400" /> LOCK 02 BREACHED // +275 XP
              </div>
              <p className="text-[11px] text-rose-200">
                PROBABILITY SINGULARITY CONTAINED. LEVEL 02 CONTAINMENT FIELD DISENGAGED.
              </p>
            </div>
          )}

          {/* Keypad Grid */}
          {!isUnlocked && (
            <form onSubmit={handleVerifyCode} className="space-y-4 font-mono">
              <div className="grid grid-cols-3 gap-2 max-w-xs mx-auto">
                {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
                  <button
                    key={digit}
                    type="button"
                    onClick={() => handleKeyPress(digit)}
                    disabled={isSubmitting || inputCode.length >= EXPERT_LOCK_02_CONFIG.codeLength}
                    className="p-3 rounded-xl bg-[#100000]/90 border border-red-500/30 text-white font-tech text-lg font-bold hover:bg-red-950/60 hover:border-red-400 active:scale-95 transition-all cursor-pointer"
                  >
                    {digit}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={handleClear}
                  disabled={isSubmitting || inputCode.length === 0}
                  className="p-3 rounded-xl bg-[#100000]/80 border border-red-900/50 text-slate-400 font-tech text-xs font-bold hover:text-white hover:bg-[#1a0000] transition-all cursor-pointer"
                >
                  CLR
                </button>
                <button
                  type="button"
                  onClick={() => handleKeyPress('0')}
                  disabled={isSubmitting || inputCode.length >= EXPERT_LOCK_02_CONFIG.codeLength}
                  className="p-3 rounded-xl bg-[#100000]/90 border border-red-500/30 text-white font-tech text-lg font-bold hover:bg-red-950/60 hover:border-red-400 active:scale-95 transition-all cursor-pointer"
                >
                  0
                </button>
                <button
                  type="button"
                  onClick={handleBackspace}
                  disabled={isSubmitting || inputCode.length === 0}
                  className="p-3 rounded-xl bg-[#100000]/80 border border-red-900/50 text-slate-400 font-tech text-xs font-bold hover:text-white hover:bg-[#1a0000] transition-all cursor-pointer"
                >
                  DEL
                </button>
              </div>

              <div className="pt-2 flex justify-center">
                <FuturisticButton
                  variant="danger"
                  size="lg"
                  type="submit"
                  disabled={isSubmitting || inputCode.length === 0}
                  icon={<KeyRound className="w-5 h-5" />}
                >
                  {isSubmitting ? 'VALIDATING CODE...' : 'AUTHENTICATE LOCK 02'}
                </FuturisticButton>
              </div>
            </form>
          )}

          {isUnlocked && unlockStage >= 4 && (
            <div className="pt-2 flex justify-center">
              <FuturisticButton
                variant="success"
                size="lg"
                onClick={onUnlocked}
                icon={<ArrowRight className="w-5 h-5" />}
              >
                PROCEED TO LEVEL 03 ➔
              </FuturisticButton>
            </div>
          )}
        </GlassPanel>
      </main>

      {/* Footer */}
      <footer className="relative z-20 w-full max-w-4xl flex items-center justify-between text-[11px] text-slate-500 border-t border-red-500/10 pt-3">
        <div>STATISTICAL OMEGA FACILITY // LOCK 02 CHAMBER</div>
        <div className="text-red-400 font-bold uppercase">OMEGA SECURITY LOCK 02</div>
        <div>STATUS // {isUnlocked ? 'BREACHED' : 'ENGAGED'}</div>
      </footer>
    </div>
  );
};
