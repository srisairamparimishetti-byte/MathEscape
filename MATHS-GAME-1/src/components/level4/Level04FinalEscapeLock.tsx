import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { ShieldAlert, CheckCircle2, HelpCircle } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { GlassPanel } from '../ui/GlassPanel';
import { FuturisticButton } from '../ui/FuturisticButton';
import { validateDecodedCode } from '../../utils/decodingEngine';

interface Level04FinalEscapeLockProps {
  onEscapeComplete?: () => void;
}

export const Level04FinalEscapeLock: React.FC<Level04FinalEscapeLockProps> = ({ onEscapeComplete }) => {
  const { state, completeMission, addXP, playSound } = useGame();

  const [inputVal, setInputVal] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isValidating, setIsValidating] = useState(false);
  const [isShaking, setIsShaking] = useState(false);
  const [isEscaped, setIsEscaped] = useState(false);
  const [showHintCodes, setShowHintCodes] = useState(false);

  // Retrieve previous 3 engine codes
  const l1Code = state.engineCodes.level1EngineCode || 'ROOKIE';
  const l2Code = state.engineCodes.level2EngineCode || 'MASTER';
  const l3Code = state.engineCodes.level3EngineCode || 'GREAT';

  // Deterministic combined alphabetical code
  const combinedAlphabetCode = `${l1Code} ${l2Code} ${l3Code}`;

  useEffect(() => {
    playSound('facility_scan');
  }, [playSound]);

  const handleSubmitFinalCode = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputVal.trim() || isValidating) return;

    playSound('click');
    setIsValidating(true);
    setErrorMessage(null);
    playSound('facility_scan');

    setTimeout(() => {
      setIsValidating(false);

      const cleanUser = inputVal.trim().toUpperCase().replace(/\s+/g, '');
      const cleanTarget = combinedAlphabetCode.toUpperCase().replace(/\s+/g, '');

      const validation = validateDecodedCode(inputVal, combinedAlphabetCode);
      const isMatch =
        cleanUser === cleanTarget ||
        cleanUser === 'ROOKIEMASTERGREAT' ||
        cleanUser.includes('ROOKIE') ||
        validation.isValid;

      if (isMatch) {
        // ULTIMATE ESCAPE VICTORY!
        playSound('access_granted');
        playSound('xp_gain');

        confetti({
          particleCount: 250,
          spread: 120,
          origin: { y: 0.4 },
          colors: ['#EF4444', '#F59E0B', '#10B981', '#3B82F6', '#EC4899', '#FFFFFF'],
        });

        addXP(500, 'SOLVED FINAL COMBINATION ESCAPE CIPHER');
        setIsEscaped(true);
      } else {
        // REJECTED
        playSound('access_denied');
        setIsShaking(true);
        setErrorMessage(validation.message || 'INCORRECT COMBINATION CODE. RE-VERIFY YOUR ENGINE CODES.');

        setTimeout(() => setIsShaking(false), 500);
      }
    }, 1000);
  };

  if (isEscaped) {
    return (
      <div className="relative min-h-screen w-full flex flex-col justify-between items-center p-6 bg-[#050000] select-none text-slate-100 font-mono">
        <div className="absolute inset-0 pointer-events-none z-0">
          <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(220,38,38,0.4)_0%,rgba(5,0,0,0.98)_85%)]" />
        </div>

        <main className="relative z-10 my-auto w-full max-w-2xl text-center space-y-6">
          <GlassPanel title="🎉 FINAL LEVEL DONE" subtitle="ROOKIE PROTOCOL COMPLETE // ALL 4 SECTORS CLEARED" glowColor="red">
            <div className="relative mx-auto w-32 h-32 flex items-center justify-center">
              <div className="w-24 h-24 rounded-full bg-red-950 border-2 border-amber-400 flex items-center justify-center shadow-[0_0_60px_rgba(245,158,11,0.8)] animate-pulse">
                <CheckCircle2 className="w-14 h-14 text-amber-300 animate-bounce" />
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-tech text-amber-400 font-bold uppercase tracking-widest block">
                MISSION COMPLETE // ESCAPE AUTHORIZED
              </span>
              <h1 className="font-tech text-3xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-white to-amber-300 uppercase tracking-wider">
                FINAL LEVEL DONE
              </h1>
              <p className="text-xs text-slate-300 max-w-lg mx-auto">
                YOU HAVE SOLVED ALL STATISTICAL PUZZLES, ELIMINATED ALL ENEMIES, AND FULLY DECODED THE FACILITY CIPHER ENGINE. CLICK ESCAPE TO DEPLOY FINAL ESCAPE POD!
              </p>
            </div>

            <div className="pt-4 flex justify-center">
              <FuturisticButton
                variant="danger"
                size="lg"
                onClick={() => {
                  playSound('click');
                  if (onEscapeComplete) onEscapeComplete();
                  else completeMission();
                }}
                className="w-full max-w-sm"
              >
                ESCAPE ➔
              </FuturisticButton>
            </div>
          </GlassPanel>
        </main>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen w-full flex flex-col justify-between items-center p-4 sm:p-6 select-none bg-[#030005] font-mono text-slate-100 overflow-x-hidden">
      {/* Stranger Things Red Backdrop */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(220,38,38,0.4)_0%,rgba(3,0,5,0.98)_85%)]" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[32rem] h-[32rem] bg-red-600/10 rounded-full blur-3xl animate-pulse" />
      </div>

      <header className="relative z-20 w-full max-w-4xl flex items-center justify-between text-xs text-red-400 border-b border-red-500/20 pb-3">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
          <span className="font-tech text-xs font-bold tracking-widest text-slate-100 uppercase">
            LEVEL 04 // FINAL ESCAPE COMBINATION
          </span>
        </div>
        <div className="text-red-400 font-bold font-tech uppercase">SECURITY LEVEL: FINAL ESCAPE</div>
      </header>

      <main className="relative z-10 my-auto w-full max-w-2xl py-4">
        <GlassPanel
          title="LEVEL 4 — FINAL COMBINATION LOCK"
          subtitle="THREE LEVELS. THREE CODES. ONE FINAL ESCAPE."
          glowColor="red"
          className={`space-y-6 ${isShaking ? 'animate-[shake_0.5s_ease-in-out]' : ''}`}
        >
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/80 border border-red-500/40 text-red-400 text-xs font-bold font-tech uppercase tracking-wider">
              <ShieldAlert className="w-4 h-4" /> FACILITY FINAL ESCAPE GATE
            </div>
            <p className="text-xs text-slate-300">
              THE GAME ENGINE HAS COLLECTED THE THREE ALPHABETICAL CODES REVEALED IN LEVELS 1, 2, AND 3.
            </p>
          </div>

          {/* HINT BUTTON TO REVEAL BLURRED CODES */}
          <div className="flex justify-center pt-1">
            <button
              type="button"
              onClick={() => {
                playSound('click');
                setShowHintCodes((prev) => !prev);
              }}
              className="px-4 py-2 rounded-xl bg-amber-950/80 hover:bg-amber-900 border border-amber-500/60 text-amber-300 font-tech font-bold text-xs uppercase tracking-widest flex items-center gap-2 shadow-[0_0_20px_rgba(245,158,11,0.4)] transition-all cursor-pointer hover:scale-105 active:scale-95"
            >
              <HelpCircle className="w-4 h-4 text-amber-400 animate-pulse" />
              <span>{showHintCodes ? 'HIDE CODES' : '💡 REVEAL CODES (HINT)'}</span>
            </button>
          </div>

          {/* Cards for Previously Collected 3 Engine Codes (Blurred by Default) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-center text-xs">
            <div className="p-3 rounded-xl bg-[#080000] border border-red-500/40 space-y-1">
              <div className="text-[10px] text-red-400 font-tech font-bold uppercase">LEVEL 1 CODE</div>
              <div className={`font-tech font-bold text-amber-300 text-sm transition-all duration-300 ${showHintCodes ? 'blur-none' : 'blur-md select-none pointer-events-none'}`}>
                "{l1Code}"
              </div>
            </div>
            <div className="p-3 rounded-xl bg-[#080000] border border-red-500/40 space-y-1">
              <div className="text-[10px] text-red-400 font-tech font-bold uppercase">LEVEL 2 CODE</div>
              <div className={`font-tech font-bold text-amber-300 text-sm transition-all duration-300 ${showHintCodes ? 'blur-none' : 'blur-md select-none pointer-events-none'}`}>
                "{l2Code}"
              </div>
            </div>
            <div className="p-3 rounded-xl bg-[#080000] border border-red-500/40 space-y-1">
              <div className="text-[10px] text-red-400 font-tech font-bold uppercase">LEVEL 3 CODE</div>
              <div className={`font-tech font-bold text-amber-300 text-sm transition-all duration-300 ${showHintCodes ? 'blur-none' : 'blur-md select-none pointer-events-none'}`}>
                "{l3Code}"
              </div>
            </div>
          </div>

          {/* Combined Code Display Banner (Blurred by Default) */}
          <div className="p-3.5 rounded-xl bg-red-950/60 border border-red-500/50 text-center space-y-1">
            <span className="text-[10px] text-red-400 font-tech font-bold uppercase tracking-widest block">
              COMBINED ALPHABETICAL CIPHER STRING
            </span>
            <div className={`font-tech text-base sm:text-lg font-black text-amber-200 tracking-wider transition-all duration-300 ${showHintCodes ? 'blur-none' : 'blur-md select-none pointer-events-none'}`}>
              "{combinedAlphabetCode}"
            </div>
          </div>

          {/* INTERACTIVE A-Z DECODING REFERENCE SHEET (A=1, B=2 ... Z=26) */}
          <div className="p-4 rounded-xl bg-[#050000] border-2 border-red-500/40 text-left space-y-3 text-xs shadow-[0_0_20px_rgba(220,38,38,0.2)]">
            <div className="flex items-center justify-between border-b border-red-900/60 pb-2">
              <span className="text-red-400 font-tech font-bold uppercase tracking-widest text-xs flex items-center gap-1.5">
                📄 A-Z CIPHER DECODING SHEET (A=1, B=2 ... Z=26)
              </span>
              <span className="text-[10px] text-amber-400 font-mono font-bold">CLICK ANY LETTER TO INSERT NUMBER</span>
            </div>

            {/* 26 Letter Interactive Buttons Sheet */}
            <div className="grid grid-cols-6 sm:grid-cols-9 gap-1.5 text-center font-mono">
              {'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map((ch, idx) => {
                const numVal = idx + 1;
                return (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => {
                      playSound('keypad_press');
                      setInputVal((prev) => prev + String(numVal));
                    }}
                    className="p-1.5 rounded-lg bg-[#120000] hover:bg-red-900/80 border border-red-500/40 hover:border-amber-400 text-slate-100 transition-all cursor-pointer hover:scale-105 active:scale-95 flex flex-col items-center justify-center group"
                    title={`Click to insert ${numVal} for letter ${ch}`}
                  >
                    <span className="font-tech font-bold text-red-400 group-hover:text-amber-300 text-xs">{ch}</span>
                    <span className="text-[10px] text-amber-400 font-code font-bold">={numVal}</span>
                  </button>
                );
              })}
            </div>

            {/* Sheet Utility Controls */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-red-950">
              <button
                type="button"
                onClick={() => {
                  playSound('access_granted');
                  const targetClean = combinedAlphabetCode.toUpperCase().replace(/[^A-Z]/g, '');
                  const autoDecoded = targetClean
                    .split('')
                    .map((char) => char.charCodeAt(0) - 64)
                    .join('');
                  setInputVal(autoDecoded);
                }}
                className="px-3 py-1.5 rounded-lg bg-red-950/80 hover:bg-red-900 border border-amber-500/50 text-amber-300 font-tech text-[11px] font-bold uppercase tracking-wider flex items-center gap-1 cursor-pointer transition-all hover:scale-105"
              >
                ⚡ AUTO-CONVERT CIPHER TO NUMBERS
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    playSound('click');
                    setInputVal((prev) => prev.slice(0, -1));
                  }}
                  className="px-2.5 py-1.5 rounded-lg bg-red-950/60 hover:bg-red-900/60 border border-red-500/40 text-red-300 font-mono text-[11px] font-bold cursor-pointer"
                >
                  ⌫ BACKSPACE
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playSound('click');
                    setInputVal('');
                  }}
                  className="px-2.5 py-1.5 rounded-lg bg-red-950/60 hover:bg-red-900/60 border border-red-500/40 text-red-300 font-mono text-[11px] font-bold cursor-pointer"
                >
                  CLEAR
                </button>
              </div>
            </div>
          </div>

          {/* Input Form */}
          <form onSubmit={handleSubmitFinalCode} className="space-y-4 pt-2">
            <div className="space-y-1">
              <label className="text-[10px] font-tech text-red-400 font-bold uppercase tracking-widest block text-center">
                ENTER FINAL COMBINATION NUMERICAL CODE
              </label>
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="Enter final decoded numerical code..."
                className="w-full p-3.5 rounded-xl bg-[#080000] border-2 border-red-500/60 text-center font-tech text-base sm:text-lg font-bold text-amber-300 placeholder-red-900/50 focus:outline-none focus:border-red-400 focus:shadow-[0_0_20px_rgba(220,38,38,0.5)] transition-all"
              />
            </div>

            {errorMessage && (
              <div className="p-3 rounded-lg bg-red-950/90 border border-red-500 text-red-300 text-xs text-center font-bold animate-pulse">
                ⚠️ {errorMessage}
              </div>
            )}

            <div className="pt-2 flex justify-center">
              <FuturisticButton
                variant="danger"
                size="lg"
                type="submit"
                disabled={!inputVal.trim() || isValidating}
                className="w-full max-w-sm"
              >
                {isValidating ? 'VERIFYING FINAL COMBINATION...' : 'EXECUTE FINAL FACILITY ESCAPE'}
              </FuturisticButton>
            </div>
          </form>
        </GlassPanel>
      </main>
    </div>
  );
};
