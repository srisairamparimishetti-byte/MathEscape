import React, { useState, useEffect } from 'react';
import { Lock, Unlock, ShieldAlert, AlertOctagon, RotateCcw } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { INTERMEDIATE_LOCK_05_CONFIG } from '../../data/lockData';
import { GlassPanel } from '../ui/GlassPanel';
import { FuturisticButton } from '../ui/FuturisticButton';

interface IntermediateLock05ChamberProps {
  onUnlocked: () => void;
}

export const IntermediateLock05Chamber: React.FC<IntermediateLock05ChamberProps> = ({ onUnlocked }) => {
  const { addXP, playSound } = useGame();
  const config = INTERMEDIATE_LOCK_05_CONFIG;

  const [inputCode, setInputCode] = useState<string>('');
  const [attempts, setAttempts] = useState<number>(0);
  const [status, setStatus] = useState<'IDLE' | 'SCANNING' | 'SUCCESS' | 'ERROR' | 'LOCKOUT'>('IDLE');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [animStep, setAnimStep] = useState<number>(0);
  const [isIntroCinematic, setIsIntroCinematic] = useState<boolean>(true);
  const [introStep, setIntroStep] = useState<number>(0);

  // Intro Warning Cinematic Sequence
  useEffect(() => {
    playSound('facility_scan');
    const t1 = setTimeout(() => setIntroStep(1), 600);
    const t2 = setTimeout(() => setIntroStep(2), 1400);
    const t3 = setTimeout(() => setIntroStep(3), 2200);
    const t4 = setTimeout(() => {
      setIsIntroCinematic(false);
    }, 3000);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [playSound]);

  // Physical Keyboard Input
  useEffect(() => {
    if (isIntroCinematic) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (status === 'SUCCESS' || status === 'LOCKOUT' || status === 'SCANNING') return;

      const key = e.key.toUpperCase();
      if (/^[0-9A-Z]$/.test(key) && inputCode.length < config.codeLength) {
        playSound('click');
        setInputCode((prev) => prev + key);
      } else if (e.key === 'Backspace') {
        playSound('click');
        setInputCode((prev) => prev.slice(0, -1));
      } else if (e.key === 'Enter' && inputCode.length === config.codeLength) {
        handleVerifyCode();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [inputCode, status, config.codeLength, isIntroCinematic]);

  const handleKeyPress = (char: string) => {
    if (status === 'SUCCESS' || status === 'LOCKOUT' || status === 'SCANNING') return;
    if (inputCode.length < config.codeLength) {
      playSound('click');
      setInputCode((prev) => prev + char);
    }
  };

  const handleClear = () => {
    if (status === 'SUCCESS' || status === 'LOCKOUT' || status === 'SCANNING') return;
    playSound('click');
    setInputCode('');
    setStatus('IDLE');
    setErrorMessage('');
  };

  const handleBackspace = () => {
    if (status === 'SUCCESS' || status === 'LOCKOUT' || status === 'SCANNING') return;
    playSound('click');
    setInputCode((prev) => prev.slice(0, -1));
  };

  const handleVerifyCode = () => {
    if (inputCode.length !== config.codeLength || status === 'SCANNING' || status === 'SUCCESS') return;

    playSound('facility_scan');
    setStatus('SCANNING');
    setErrorMessage('');

    setTimeout(() => {
      if (inputCode === config.expectedCode) {
        setStatus('SUCCESS');
        playSound('access_granted');
        playSound('xp_gain');
        addXP(config.xpReward, 'CLEARED INTERMEDIATE FINAL LOCK 05');
        addXP(500, 'INTERMEDIATE MISSION COMPLETION BONUS');

        // Multi-stage mechanical unlock animation sequence
        setAnimStep(1); // Scanning code digits
        setTimeout(() => setAnimStep(2), 600); // 8 5 2 5 6 4 verified
        setTimeout(() => setAnimStep(3), 1200); // Mechanical gate opens
        setTimeout(() => setAnimStep(4), 1800); // Facility unlocked
        setTimeout(() => {
          onUnlocked();
        }, 2600);
      } else {
        const nextAttempts = attempts + 1;
        setAttempts(nextAttempts);
        playSound('access_denied');

        if (nextAttempts >= config.maxAttempts) {
          setStatus('LOCKOUT');
          playSound('access_denied');
        } else {
          setStatus('ERROR');
          setErrorMessage('ACCESS DENIED // INVALID FINAL CODE // ONE ATTEMPT REMAINING');
        }
      }
    }, 1000);
  };

  const handleRecoverLockout = () => {
    playSound('click');
    setAttempts(0);
    setInputCode('');
    setStatus('IDLE');
    setErrorMessage('');
  };

  if (isIntroCinematic) {
    return (
      <div className="relative z-20 min-h-screen w-full flex flex-col items-center justify-center p-6 select-none bg-black font-mono text-center">
        <div className="space-y-4 max-w-lg">
          <div className="text-red-500 font-tech font-bold text-xs tracking-[0.4em] uppercase animate-pulse">
            WARNING // SECURITY OVERRIDE DETECTED
          </div>

          <h1 className="font-tech text-3xl sm:text-4xl font-black text-white uppercase tracking-widest">
            {introStep >= 1 ? 'FINAL SECURITY PROTOCOL' : 'INITIALIZING LOCK 05...'}
          </h1>

          {introStep >= 2 && (
            <div className="p-4 rounded-xl bg-[#050000] border border-red-500/40 text-red-300 font-tech text-lg font-bold tracking-widest uppercase animate-[fadeIn_0.4s_ease-out]">
              INTERMEDIATE ESCAPE GATE
            </div>
          )}

          {introStep >= 3 && (
            <div className="text-xs text-slate-400 font-mono tracking-wider">
              ALL PREVIOUS ANALYTICAL DATA WILL BE VERIFIED
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="relative z-10 min-h-screen w-full flex flex-col justify-between items-center p-4 sm:p-6 select-none bg-[#050000] font-mono">
      {/* Background Glow FX */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(255,26,26,0.4)_0%,rgba(5,0,0,0.98)_85%)]" />
      </div>

      {/* Telemetry Header */}
      <header className="relative z-20 w-full max-w-4xl flex items-center justify-between p-4 rounded-xl bg-[#050000]/85 border border-red-500/30 backdrop-blur-md shadow-xl text-xs">
        <div className="flex items-center gap-2">
          <span className={`w-3 h-3 rounded-full ${status === 'SUCCESS' ? 'bg-red-400' : 'bg-red-400 animate-ping'}`} />
          <span className="font-tech text-xs md:text-sm font-bold tracking-widest text-slate-200 uppercase">
            {config.title} // ESCAPE GATE
          </span>
        </div>

        <div className="flex items-center gap-4">
          <div className="px-3 py-1 rounded bg-[#050000]/80 border border-red-500/30 text-red-300 font-bold">
            {config.securityLabel}
          </div>
          <div className="flex items-center gap-1 text-slate-400">
            <ShieldAlert className="w-4 h-4 text-red-400" />
            <span>ATTEMPTS REMAINING: <strong className="text-white">{config.maxAttempts - attempts} / {config.maxAttempts}</strong></span>
          </div>
        </div>
      </header>

      {/* Main Lock Chamber Screen */}
      <main className="relative z-10 max-w-xl w-full my-auto py-6">
        <GlassPanel
          title={config.title}
          subtitle={config.subtitle}
          glowColor="red"
          className="text-center space-y-6"
        >
          {/* Lock Visual Indicator */}
          <div className="mx-auto w-24 h-24 rounded-full bg-red-950/80 border-2 border-red-400 flex items-center justify-center shadow-[0_0_40px_rgba(255,26,26,0.6)] relative">
            {status === 'SUCCESS' ? (
              <Unlock className="w-12 h-12 text-rose-300 animate-bounce" />
            ) : (
              <Lock className={`w-12 h-12 ${status === 'ERROR' ? 'text-red-400 animate-shake' : 'text-red-300'}`} />
            )}
          </div>

          {/* Code Memory Display HUD */}
          <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 text-left text-xs space-y-2">
            <div className="text-red-400 font-bold font-tech border-b border-red-950 pb-1 flex justify-between">
              <span>LEVEL 04 CODE MEMORY:</span>
              <span className="text-rose-400">ALL FRAGMENTS ASSEMBLED</span>
            </div>

            <div className="flex items-center justify-center gap-2 py-2 text-sm md:text-base font-bold font-tech text-white">
              <span className="px-2.5 py-1 rounded bg-red-950 border border-red-500/40 text-red-300">85</span>
              <span className="text-slate-500">+</span>
              <span className="px-2.5 py-1 rounded bg-red-950 border border-red-500/40 text-red-300">25</span>
              <span className="text-slate-500">+</span>
              <span className="px-2.5 py-1 rounded bg-red-950 border border-red-500/40 text-red-300">64</span>
              <span className="text-slate-500">=</span>
              <span className="px-3.5 py-1.5 rounded bg-red-950 border border-red-400 text-red-200 font-black tracking-widest shadow-[0_0_15px_rgba(255,26,26,0.6)]">
                852564
              </span>
            </div>
          </div>

          {/* Code Entry Input Slots */}
          <div className="space-y-2">
            <div className="text-xs font-tech text-slate-400 tracking-widest uppercase">
              ENTER FINAL ACCESS CODE
            </div>

            <div className="flex justify-center gap-2 sm:gap-3">
              {Array.from({ length: config.codeLength }).map((_, idx) => {
                const char = inputCode[idx] || '';
                return (
                  <div
                    key={idx}
                    className={`w-11 h-14 sm:w-14 sm:h-16 rounded-xl border-2 flex items-center justify-center text-xl sm:text-2xl font-black font-tech transition-all ${
                      char
                        ? 'border-red-400 bg-red-500/20 text-white shadow-[0_0_15px_rgba(255,26,26,0.4)]'
                        : 'border-red-950 bg-[#050000]/80 text-slate-600'
                    }`}
                  >
                    {char || '_'}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Error Message Display */}
          {status === 'ERROR' && (
            <div className="p-3 rounded-lg bg-red-950/80 border border-red-500/60 text-red-300 text-xs flex items-center justify-center gap-2 animate-[bounce_0.2s_ease-out]">
              <AlertOctagon className="w-4 h-4 text-red-400 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Lockout Recovery Interface */}
          {status === 'LOCKOUT' ? (
            <div className="p-4 rounded-xl bg-red-950/90 border border-red-500/60 text-center space-y-4">
              <div className="text-red-400 font-bold font-tech text-sm">
                FINAL ACCESS CODE REJECTED // LOCK 05 LOCKOUT
              </div>
              <p className="text-xs text-slate-300">
                SECURITY ACCESS SUSPENDED. RE-INITIALIZING FINAL ESCAPE KEYPAD PROTOCOL...
              </p>
              <div className="flex justify-center">
                <FuturisticButton variant="primary" size="md" onClick={handleRecoverLockout} icon={<RotateCcw className="w-4 h-4" />}>
                  RESET LOCK 05 KEYPAD
                </FuturisticButton>
              </div>
            </div>
          ) : (
            /* Keypad Grid */
            <div className="space-y-4">
              <div className="grid grid-cols-4 gap-2 max-w-sm mx-auto">
                {['8', '5', '2', '6', '4', '0', '1', '3', '7', '9', 'A', 'B'].map((char) => (
                  <button
                    key={char}
                    type="button"
                    onClick={() => handleKeyPress(char)}
                    disabled={status === 'SUCCESS' || status === 'SCANNING'}
                    className="h-11 rounded-lg border border-red-500/30 bg-[#100000]/90 hover:bg-red-950 hover:border-red-400 text-white font-tech font-bold text-base transition-all active:scale-95 disabled:opacity-50"
                  >
                    {char}
                  </button>
                ))}
              </div>

              <div className="flex justify-center gap-3 max-w-sm mx-auto font-mono text-xs">
                <button
                  type="button"
                  onClick={handleClear}
                  disabled={status === 'SUCCESS' || status === 'SCANNING'}
                  className="flex-1 py-2.5 rounded-lg border border-red-950 bg-[#050000] hover:bg-[#100000] text-slate-400 font-bold uppercase transition-all"
                >
                  CLEAR
                </button>
                <button
                  type="button"
                  onClick={handleBackspace}
                  disabled={status === 'SUCCESS' || status === 'SCANNING'}
                  className="flex-1 py-2.5 rounded-lg border border-red-950 bg-[#050000] hover:bg-[#100000] text-slate-400 font-bold uppercase transition-all"
                >
                  BACKSPACE
                </button>
                <button
                  type="button"
                  onClick={handleVerifyCode}
                  disabled={inputCode.length !== config.codeLength || status === 'SUCCESS' || status === 'SCANNING'}
                  className="flex-1 py-2.5 rounded-lg border border-red-500 bg-red-600 hover:bg-red-500 text-white font-bold uppercase transition-all shadow-[0_0_15px_rgba(255,26,26,0.4)] disabled:opacity-50"
                >
                  UNLOCK
                </button>
              </div>
            </div>
          )}

          {/* Mechanical Step Indicators during SUCCESS */}
          {status === 'SUCCESS' && (
            <div className="p-3 rounded-lg bg-red-950/80 border border-red-500/50 text-rose-300 text-xs font-tech space-y-1">
              <div>MATCHING CODE: 852564 ✓</div>
              {animStep >= 1 && <div className="text-white font-bold">1. VERIFYING DIGITS: 8 5 2 5 6 4 ✓</div>}
              {animStep >= 2 && <div className="text-white font-bold">2. ALL SECURITY SYSTEMS AUTHORIZED</div>}
              {animStep >= 3 && <div className="text-rose-300 font-bold">3. MECHANICAL ESCAPE GATE OPENS (+250 XP)</div>}
              {animStep >= 4 && <div className="text-red-300 font-black text-sm">4. INTERMEDIATE FACILITY ESCAPED! (+500 XP BONUS)</div>}
            </div>
          )}
        </GlassPanel>
      </main>

      {/* Footer */}
      <footer className="relative z-20 w-full max-w-4xl flex items-center justify-between text-[11px] text-slate-500 border-t border-red-500/10 pt-3">
        <div>FINAL SECURITY GATE // LOCK 05</div>
        <div className="text-red-400 font-bold uppercase">"INTERMEDIATE ESCAPE PROTOCOL"</div>
        <div>STATUS // ACTIVE</div>
      </footer>
    </div>
  );
};
