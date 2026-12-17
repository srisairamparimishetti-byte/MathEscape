import React, { useState, useEffect } from 'react';
import { Lock, Unlock, ShieldAlert, AlertOctagon, RotateCcw } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { INTERMEDIATE_LOCK_03_CONFIG } from '../../data/lockData';
import { GlassPanel } from '../ui/GlassPanel';
import { FuturisticButton } from '../ui/FuturisticButton';

interface IntermediateLock03ChamberProps {
  onUnlocked: () => void;
}

export const IntermediateLock03Chamber: React.FC<IntermediateLock03ChamberProps> = ({ onUnlocked }) => {
  const { addXP, playSound } = useGame();
  const config = INTERMEDIATE_LOCK_03_CONFIG;

  const [inputCode, setInputCode] = useState<string>('');
  const [attempts, setAttempts] = useState<number>(0);
  const [status, setStatus] = useState<'IDLE' | 'SCANNING' | 'SUCCESS' | 'ERROR' | 'LOCKOUT'>('IDLE');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [animStep, setAnimStep] = useState<number>(0);

  // Keyboard handler for typing code directly
  useEffect(() => {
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
  }, [inputCode, status, config.codeLength]);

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
    if (inputCode.length !== config.codeLength || status === 'SCANNING') return;

    playSound('facility_scan');
    setStatus('SCANNING');
    setErrorMessage('');

    setTimeout(() => {
      if (inputCode === config.expectedCode) {
        setStatus('SUCCESS');
        playSound('access_granted');
        playSound('xp_gain');
        addXP(config.xpReward, 'CLEARED INTERMEDIATE LOCK 03');

        // Multi-stage mechanical unlock animation sequence
        setAnimStep(1);
        setTimeout(() => setAnimStep(2), 500);
        setTimeout(() => setAnimStep(3), 1000);
        setTimeout(() => setAnimStep(4), 1600);
        setTimeout(() => {
          onUnlocked();
        }, 2500);
      } else {
        const nextAttempts = attempts + 1;
        setAttempts(nextAttempts);
        playSound('access_denied');

        if (nextAttempts >= config.maxAttempts) {
          setStatus('LOCKOUT');
          playSound('access_denied');
        } else {
          setStatus('ERROR');
          setErrorMessage('INFERENCE ACCESS DENIED // ATTEMPT 01 / 02 // ONE ATTEMPT REMAINING');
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

  return (
    <div className="relative z-10 min-h-screen w-full flex flex-col justify-between items-center p-4 sm:p-6 select-none bg-[#050000] font-mono">
      {/* Background Glow FX */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(124,58,237,0.35)_0%,rgba(5,0,0,0.98)_85%)]" />
      </div>

      {/* Telemetry Header */}
      <header className="relative z-20 w-full max-w-4xl flex items-center justify-between p-4 rounded-xl bg-[#050000]/85 border border-red-500/30 backdrop-blur-md shadow-xl text-xs">
        <div className="flex items-center gap-2">
          <span className={`w-3 h-3 rounded-full ${status === 'SUCCESS' ? 'bg-red-400' : 'bg-red-400 animate-ping'}`} />
          <span className="font-tech text-xs md:text-sm font-bold tracking-widest text-slate-200 uppercase">
            {config.title}
          </span>
        </div>

        <div className="flex items-center gap-4">
          <div className="px-3 py-1 rounded bg-[#050000]/80 border border-red-500/30 text-red-300 font-bold">
            {config.securityLabel}
          </div>
          <div className="flex items-center gap-1 text-slate-400">
            <ShieldAlert className="w-4 h-4 text-red-400" />
            <span>ATTEMPTS: <strong className="text-white">{attempts} / {config.maxAttempts}</strong></span>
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
          <div className="mx-auto w-24 h-24 rounded-full bg-red-950/80 border-2 border-red-400 flex items-center justify-center shadow-[0_0_40px_rgba(255,26,26,0.5)] relative">
            {status === 'SUCCESS' ? (
              <Unlock className="w-12 h-12 text-rose-300 animate-bounce" />
            ) : (
              <Lock className={`w-12 h-12 ${status === 'ERROR' ? 'text-red-400 animate-shake' : 'text-red-300'}`} />
            )}
          </div>

          {/* Code Memory Display HUD */}
          <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 text-left text-xs space-y-2">
            <div className="text-red-400 font-bold font-tech border-b border-red-950 pb-1 flex justify-between">
              <span>LEVEL 03 CODE MEMORY:</span>
              <span className="text-red-300">FRAGMENTS COLLECTED</span>
            </div>

            <div className="flex items-center justify-center gap-3 py-2 text-base font-bold font-tech text-white">
              <span className="px-3 py-1 rounded bg-red-950 border border-red-500/40 text-red-300">95</span>
              <span className="text-slate-500">+</span>
              <span className="px-3 py-1 rounded bg-red-950 border border-red-500/40 text-red-300">5</span>
              <span className="text-slate-500">+</span>
              <span className="px-3 py-1 rounded bg-red-950 border border-red-500/40 text-red-300">C</span>
              <span className="text-slate-500">=</span>
              <span className="px-4 py-1.5 rounded bg-red-900/80 border border-red-400 text-white font-black tracking-widest shadow-[0_0_15px_rgba(255,26,26,0.6)]">
                955C
              </span>
            </div>
          </div>

          {/* Code Entry Input Slots */}
          <div className="space-y-2">
            <div className="text-xs font-tech text-slate-400 tracking-widest uppercase">
              ENTER ACCESS CODE
            </div>

            <div className="flex justify-center gap-3">
              {Array.from({ length: config.codeLength }).map((_, idx) => {
                const char = inputCode[idx] || '';
                return (
                  <div
                    key={idx}
                    className={`w-14 h-16 rounded-xl border-2 flex items-center justify-center text-2xl font-black font-tech transition-all ${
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
                INFERENCE LOCKOUT // ATTEMPT 02 / 02
              </div>
              <p className="text-xs text-slate-300">
                SECURITY ACCESS SUSPENDED. RE-INITIALIZING INFERENCE KEYPAD RECOVERY PROTOCOL...
              </p>
              <div className="flex justify-center">
                <FuturisticButton variant="primary" size="md" onClick={handleRecoverLockout} icon={<RotateCcw className="w-4 h-4" />}>
                  RESET INFERENCE KEYPAD
                </FuturisticButton>
              </div>
            </div>
          ) : (
            /* Keypad Grid */
            <div className="space-y-4">
              <div className="grid grid-cols-4 gap-2.5 max-w-sm mx-auto">
                {['9', '5', 'C', '0', '1', '2', '3', '4', '6', '7', '8', 'D'].map((char) => (
                  <button
                    key={char}
                    type="button"
                    onClick={() => handleKeyPress(char)}
                    disabled={status === 'SUCCESS' || status === 'SCANNING'}
                    className="h-12 rounded-lg border border-red-500/30 bg-[#100000]/90 hover:bg-red-950 hover:border-red-400 text-white font-tech font-bold text-lg transition-all active:scale-95 disabled:opacity-50"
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
                  ENTER
                </button>
              </div>
            </div>
          )}

          {/* Mechanical Step Indicators during SUCCESS */}
          {status === 'SUCCESS' && (
            <div className="p-3 rounded-lg bg-red-950/80 border border-red-500/50 text-rose-300 text-xs font-tech space-y-1">
              <div>MATCHING SAMPLE FRAGMENTS: 95 ✓ | 5 ✓ | C ✓</div>
              {animStep >= 1 && <div className="text-white font-bold">1. CONFIDENCE INTERVAL GRAPHICS FREEZE</div>}
              {animStep >= 2 && <div className="text-white font-bold">2. SAMPLE DATA POINTS CONVERGE</div>}
              {animStep >= 3 && <div className="text-white font-bold">3. MULTIPLE MECHANICAL BOLTS RETRACT</div>}
              {animStep >= 4 && <div className="text-rose-400 font-black text-sm">4. INFERENCE GATE OPENED! (+200 XP)</div>}
            </div>
          )}
        </GlassPanel>
      </main>

      {/* Footer */}
      <footer className="relative z-20 w-full max-w-4xl flex items-center justify-between text-[11px] text-slate-500 border-t border-red-500/10 pt-3">
        <div>INTERMEDIATE LOCK 03 // SECURITY PROTOCOL</div>
        <div className="text-red-400 font-bold uppercase">"INFERENCE DIVISION ACCESS"</div>
        <div>STATUS // ACTIVE</div>
      </footer>
    </div>
  );
};
