import React, { useState, useEffect, useCallback, useRef } from 'react';
import confetti from 'canvas-confetti';
import { Lock, Unlock, AlertTriangle, RefreshCw, CheckCircle, Shield, ArrowLeft, Key } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { LOCK_05_CONFIG } from '../../data/lockData';
import { SecurityDoor } from './SecurityDoor';
import { FuturisticButton } from '../ui/FuturisticButton';
import { CodeDisplay } from '../ui/CodeDisplay';
import { LockStatus } from '../../types/game';

interface Lock05ChamberProps {
  onUnlocked: () => void;
}

export const Lock05Chamber: React.FC<Lock05ChamberProps> = ({ onUnlocked }) => {
  const { state, addXP, playSound, resetMission } = useGame();

  const [inputCode, setInputCode] = useState('');
  const [lockStatus, setLockStatus] = useState<LockStatus>('IDLE');
  const [attemptsRemaining, setAttemptsRemaining] = useState(LOCK_05_CONFIG.maxAttempts);
  const [isShaking, setIsShaking] = useState(false);
  const [isError, setIsError] = useState(false);

  const hasAwardedXPRef = useRef(false);

  const expectedCode = LOCK_05_CONFIG.expectedCode; // 5050B
  const codeLength = LOCK_05_CONFIG.codeLength; // 5

  const handleKeyPress = useCallback((char: string) => {
    if (lockStatus === 'UNLOCKED' || lockStatus === 'VALIDATING' || lockStatus === 'LOCKED_OUT' || inputCode.length >= codeLength) {
      return;
    }
    playSound('keypad_press');
    setInputCode((prev) => (prev + char).toUpperCase());
  }, [lockStatus, inputCode.length, codeLength, playSound]);

  const handleBackspace = useCallback(() => {
    if (lockStatus === 'UNLOCKED' || lockStatus === 'VALIDATING' || lockStatus === 'LOCKED_OUT') return;
    playSound('click');
    setInputCode((prev) => prev.slice(0, -1));
  }, [lockStatus, playSound]);

  const handleClear = useCallback(() => {
    if (lockStatus === 'UNLOCKED' || lockStatus === 'VALIDATING' || lockStatus === 'LOCKED_OUT') return;
    playSound('click');
    setInputCode('');
    setIsError(false);
  }, [lockStatus, playSound]);

  const handleSubmitCode = useCallback(() => {
    if (inputCode.length !== codeLength || lockStatus === 'VALIDATING' || lockStatus === 'UNLOCKED' || lockStatus === 'LOCKED_OUT') {
      return;
    }

    setLockStatus('VALIDATING');
    playSound('facility_scan');

    setTimeout(() => {
      if (inputCode.toUpperCase() === expectedCode.toUpperCase()) {
        setLockStatus('CORRECT');
        playSound('access_granted');
        playSound('xp_gain');

        // Massive victory explosion confetti
        confetti({
          particleCount: 200,
          spread: 120,
          origin: { y: 0.5 },
          colors: ['#FF1A1A', '#FF3333', '#DC2626', '#F59E0B', '#FFFFFF'],
        });

        if (!hasAwardedXPRef.current) {
          hasAwardedXPRef.current = true;
          addXP(LOCK_05_CONFIG.xpReward, 'UNLOCKED LOCK 05: ROOKIE ESCAPE GATE');
        }

        setTimeout(() => {
          setLockStatus('UNLOCKED');
        }, 1500);
      } else {
        setLockStatus('INCORRECT');
        setIsError(true);
        setIsShaking(true);
        playSound('access_denied');

        const nextAttempts = attemptsRemaining - 1;
        setAttemptsRemaining(nextAttempts);

        setTimeout(() => {
          setIsShaking(false);
        }, 500);

        setTimeout(() => {
          if (nextAttempts <= 0) {
            setLockStatus('LOCKED_OUT');
          } else {
            setLockStatus('ENTERING');
            setInputCode('');
            setIsError(false);
          }
        }, 1200);
      }
    }, 1200);
  }, [inputCode, codeLength, expectedCode, lockStatus, attemptsRemaining, playSound, addXP]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const keyUpper = e.key.toUpperCase();
      if ((keyUpper >= 'A' && keyUpper <= 'Z') || (keyUpper >= '0' && keyUpper <= '9')) {
        handleKeyPress(keyUpper);
      } else if (e.key === 'Backspace') {
        handleBackspace();
      } else if (e.key === 'Enter') {
        handleSubmitCode();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyPress, handleBackspace, handleSubmitCode]);

  const handleResetLock = () => {
    playSound('click');
    setAttemptsRemaining(LOCK_05_CONFIG.maxAttempts);
    setLockStatus('IDLE');
    setInputCode('');
    setIsError(false);
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col justify-between p-4 select-none overflow-x-hidden bg-[#020512]">
      {/* Cinematic Fog & Alarm Lighting FX */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(88,28,135,0.4)_0%,rgba(2,5,18,0.98)_85%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_0%,rgba(255,26,26,0.08)_50%,transparent_100%)] bg-[length:100%_15px]" />
      </div>

      {/* Header */}
      <header className="relative z-20 flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-[#050000]/90 border border-red-500/40 backdrop-blur-md max-w-7xl mx-auto w-full shadow-2xl font-mono">
        <div className="flex items-center gap-3">
          <span className="w-3 h-3 rounded-full bg-red-400 animate-ping" />
          <span className="font-tech text-xs md:text-sm font-bold tracking-widest text-slate-200 uppercase">
            FINAL SECURITY LAYER // LOCK 05 OF 05 — ROOKIE ESCAPE GATE
          </span>
        </div>

        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-2 text-red-300 font-tech">
            <Shield className="w-4 h-4 text-red-400" />
            <span>PLAYER: <strong className="text-white">{state.player.name}</strong></span>
          </div>

          <div className="flex items-center gap-1.5 text-rose-400 font-bold bg-red-950/60 px-3 py-1 rounded border border-red-500/30">
            <span>XP: {state.player.totalXP}</span>
          </div>

          <div className="flex items-center gap-1 text-slate-400">
            <span>ATTEMPTS:</span>
            {Array.from({ length: LOCK_05_CONFIG.maxAttempts }).map((_, i) => (
              <span
                key={i}
                className={`w-2.5 h-2.5 rounded-full ${
                  i < attemptsRemaining ? 'bg-red-400 shadow-[0_0_8px_rgba(255,26,26,0.8)]' : 'bg-slate-700'
                }`}
              />
            ))}
          </div>
        </div>
      </header>

      {/* Main Lock 05 Content */}
      <main className="relative z-10 max-w-6xl mx-auto w-full my-auto py-6 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Reinforced Escape Gate Door */}
        <div className="space-y-6 text-center">
          <SecurityDoor
            isUnlocked={lockStatus === 'UNLOCKED'}
            isUnlocking={lockStatus === 'CORRECT' || lockStatus === 'VALIDATING'}
            title={LOCK_05_CONFIG.title}
            securityLabel={LOCK_05_CONFIG.securityLabel}
          />
        </div>

        {/* Master Keypad Panel */}
        <div className="space-y-6">
          {/* Assembled Final Code Memory */}
          <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/40 text-left font-mono space-y-2 shadow-xl">
            <span className="text-xs font-tech font-bold text-red-400 block tracking-widest uppercase">
              FINAL ROOKIE CODE MEMORY // ASSEMBLED CIPHER
            </span>
            <div className="flex items-center justify-between bg-red-950/50 p-3 rounded border border-red-500/40 text-xs">
              <span className="text-slate-300">5050 * B =</span>
              <span className="font-code text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-300 to-rose-300">
                5050B
              </span>
            </div>
          </div>

          <div className="w-full max-w-md mx-auto p-6 rounded-2xl bg-[#080d21]/95 border-2 border-red-500/40 backdrop-blur-xl shadow-[0_0_60px_rgba(255,26,26,0.4)] relative overflow-hidden font-mono">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-red-500/30">
              <div className="flex items-center gap-2">
                {lockStatus === 'UNLOCKED' ? (
                  <Unlock className="w-5 h-5 text-rose-400 animate-bounce" />
                ) : (
                  <Lock className="w-5 h-5 text-red-400 animate-pulse" />
                )}
                <span className="font-tech text-xs font-bold tracking-widest text-slate-200 uppercase">
                  {LOCK_05_CONFIG.title}
                </span>
              </div>
              <span className="text-[10px] text-red-300 font-bold">ALPHANUMERIC (5 CHARS)</span>
            </div>

            <CodeDisplay
              code={inputCode}
              length={codeLength}
              isUnlocked={lockStatus === 'UNLOCKED' || lockStatus === 'CORRECT'}
              isError={isError}
              isShaking={isShaking}
            />

            <div className="my-4 h-8 flex items-center justify-center text-center text-xs tracking-wider">
              {lockStatus === 'UNLOCKED' || lockStatus === 'CORRECT' ? (
                <span className="text-rose-400 font-bold flex items-center gap-1.5 animate-pulse">
                  <CheckCircle className="w-4 h-4" /> ROOKIE ESCAPE AUTHORIZED // LOCK 05 UNLOCKED
                </span>
              ) : lockStatus === 'VALIDATING' ? (
                <span className="text-red-300 font-bold flex items-center gap-1.5 animate-pulse">
                  <RefreshCw className="w-4 h-4 animate-spin" /> VERIFYING FINAL ACCESS CIPHER...
                </span>
              ) : lockStatus === 'LOCKED_OUT' ? (
                <span className="text-red-400 font-bold flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4" /> FINAL LOCKOUT // RECOVERY REQUIRED
                </span>
              ) : isError ? (
                <span className="text-red-400 font-bold flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4" /> FINAL ACCESS DENIED // ATTEMPTS: {attemptsRemaining}/{LOCK_05_CONFIG.maxAttempts}
                </span>
              ) : (
                <span className="text-red-300/80 flex items-center gap-1.5">
                  <Key className="w-4 h-4 text-red-400" /> ENTER FINAL ACCESS CODE ({expectedCode})
                </span>
              )}
            </div>

            {lockStatus === 'LOCKED_OUT' ? (
              <div className="p-4 rounded-xl bg-red-950/60 border border-red-500/40 text-center space-y-4">
                <p className="text-xs text-red-300">FINAL SECURITY LOCKOUT ENGAGED.</p>
                <FuturisticButton variant="danger" size="md" onClick={handleResetLock} icon={<RefreshCw className="w-4 h-4" />}>
                  RESET SECURITY LOCK
                </FuturisticButton>
              </div>
            ) : lockStatus === 'UNLOCKED' ? (
              <div className="pt-2 flex justify-center">
                <FuturisticButton
                  variant="success"
                  size="lg"
                  onClick={onUnlocked}
                  icon={<Unlock className="w-5 h-5" />}
                >
                  ESCAPE FACILITY NOW ➔
                </FuturisticButton>
              </div>
            ) : (
              <div className="space-y-2">
                {/* Letters row */}
                <div className="grid grid-cols-6 gap-1.5">
                  {['A', 'B', 'C', 'D', 'N', 'O'].map((char) => (
                    <button
                      key={char}
                      onClick={() => handleKeyPress(char)}
                      disabled={lockStatus === 'VALIDATING' || inputCode.length >= codeLength}
                      className="h-10 rounded-lg font-code font-bold text-sm border border-red-500/30 bg-red-950/40 text-red-300 hover:border-red-400 hover:bg-red-500/20 active:scale-95 disabled:opacity-30 transition-all"
                    >
                      {char}
                    </button>
                  ))}
                </div>

                {/* Numbers row 1 */}
                <div className="grid grid-cols-5 gap-1.5">
                  {['1', '2', '3', '4', '5'].map((num) => (
                    <button
                      key={num}
                      onClick={() => handleKeyPress(num)}
                      disabled={lockStatus === 'VALIDATING' || inputCode.length >= codeLength}
                      className="h-10 rounded-lg font-code font-bold text-base border border-red-500/20 bg-[#100000]/80 text-red-300 hover:border-red-400 hover:bg-red-500/20 active:scale-95 disabled:opacity-30 transition-all"
                    >
                      {num}
                    </button>
                  ))}
                </div>

                {/* Numbers row 2 */}
                <div className="grid grid-cols-5 gap-1.5">
                  {['6', '7', '8', '9', '0'].map((num) => (
                    <button
                      key={num}
                      onClick={() => handleKeyPress(num)}
                      disabled={lockStatus === 'VALIDATING' || inputCode.length >= codeLength}
                      className="h-10 rounded-lg font-code font-bold text-base border border-red-500/20 bg-[#100000]/80 text-red-300 hover:border-red-400 hover:bg-red-500/20 active:scale-95 disabled:opacity-30 transition-all"
                    >
                      {num}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2">
                  <button
                    onClick={handleClear}
                    disabled={lockStatus === 'VALIDATING' || inputCode.length === 0}
                    className="h-11 rounded-lg font-tech text-xs font-bold border border-red-500/30 bg-red-950/30 text-red-400 hover:border-red-500 hover:bg-red-500/20 active:scale-95 disabled:opacity-30 transition-all"
                  >
                    CLEAR
                  </button>

                  <button
                    onClick={handleSubmitCode}
                    disabled={lockStatus === 'VALIDATING' || inputCode.length !== codeLength}
                    className="h-11 rounded-lg font-tech text-xs font-bold border border-red-500/40 bg-red-950/40 text-rose-300 hover:border-red-400 hover:bg-red-500/30 hover:shadow-[0_0_20px_rgba(255,26,26,0.5)] active:scale-95 disabled:opacity-30 transition-all flex items-center justify-center gap-1"
                  >
                    <Unlock className="w-4 h-4" /> UNLOCK
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="relative z-20 flex justify-between items-center max-w-7xl mx-auto w-full pt-4 border-t border-red-950 text-xs font-mono text-slate-400">
        <button onClick={() => { playSound('click'); resetMission(); }} className="flex items-center gap-1.5 hover:text-red-300 transition-colors">
          <ArrowLeft className="w-4 h-4" /> ABORT MISSION TO LOBBY
        </button>
        <span>LOCK 05 ENGINE // FINAL ROOKIE ESCAPE GATE</span>
      </footer>
    </div>
  );
};
