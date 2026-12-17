import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Lock, CheckCircle2, ArrowRight, Sparkles, HelpCircle } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { GlassPanel } from '../ui/GlassPanel';
import { FuturisticButton } from '../ui/FuturisticButton';
import { generateEngineCode, decodeAlphabetCode, validateDecodedCode } from '../../utils/decodingEngine';

interface MultiStageLockChamberProps {
  levelNumber: number;
  expectedQuestionCode: string;
  lockTitle?: string;
  lockSubtitle?: string;
  securityLabel?: string;
  xpReward?: number;
  onUnlocked: () => void;
}

export const MultiStageLockChamber: React.FC<MultiStageLockChamberProps> = ({
  levelNumber,
  expectedQuestionCode,
  lockTitle = `LOCK 0${levelNumber} — FACILITY ACCESS`,
  lockSubtitle = `LOWER FACILITY LEVEL ACCESS ZONE 0${levelNumber}`,
  securityLabel = `SECURITY LEVEL: ${levelNumber === 4 ? 'FINAL ESCAPE' : 'RESTRICTED'}`,
  xpReward = 100,
  onUnlocked,
}) => {
  const { state, addXP, setEngineCode, saveFinalEngineCodes, playSound } = useGame();

  const [stage, setStage] = useState<'QUESTION_CODE' | 'ACCEPTED_REVEAL' | 'ALPHABETIC_DECODE' | 'COMPLETION_CELEBRATION'>('QUESTION_CODE');

  const [inputCode, setInputCode] = useState('');
  const [decodeInput, setDecodeInput] = useState('');
  const [keypadMode, setKeypadMode] = useState<'NUMBERS' | 'UPPERCASE' | 'LOWERCASE'>('NUMBERS');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isShaking, setIsShaking] = useState(false);
  const [isValidating, setIsValidating] = useState(false);
  const [showHelperGrid, setShowHelperGrid] = useState(false);

  const NUMBER_KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'CLR', '0', '⌫'];
  const UPPERCASE_KEYS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z', 'CLR', '⌫'];
  const LOWERCASE_KEYS = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z', 'CLR', '⌫'];

  // Engine Code Resolution
  const alphabeticalEngineCode = generateEngineCode(levelNumber, {
    1: state.engineCodes.level1EngineCode || 'ROOKIE',
    2: state.engineCodes.level2EngineCode || 'MASTER',
    3: state.engineCodes.level3EngineCode || 'GREAT',
  });

  const expectedDecodedDigits = decodeAlphabetCode(alphabeticalEngineCode);

  useEffect(() => {
    playSound('facility_scan');
  }, [playSound]);

  // Stage 1: Question Code Keypad Entry
  const handleKeypadPress = (val: string) => {
    if (isValidating) return;
    playSound('keypad_press');
    setErrorMessage(null);
    setInputCode((prev) => prev + val);
  };

  const handleKeypadBackspace = () => {
    if (isValidating) return;
    playSound('click');
    setInputCode((prev) => prev.slice(0, -1));
  };

  const handleKeypadClear = () => {
    if (isValidating) return;
    playSound('click');
    setInputCode('');
    setErrorMessage(null);
  };

  // Submit Question Code
  const handleSubmitQuestionCode = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputCode.trim() || isValidating) return;

    playSound('click');
    setIsValidating(true);
    setErrorMessage(null);
    playSound('facility_scan');

    setTimeout(() => {
      setIsValidating(false);
      const cleanUser = inputCode.trim();
      const cleanTarget = expectedQuestionCode.trim();

      const isMatch =
        cleanUser === cleanTarget ||
        cleanUser.toUpperCase() === cleanTarget.toUpperCase() ||
        (cleanTarget.toLowerCase() === 'cb' && (cleanUser.toLowerCase() === 'cb' || cleanUser.toLowerCase() === 'cbno')) ||
        (cleanTarget.toLowerCase() === 'cbno' && (cleanUser.toLowerCase() === 'cb' || cleanUser.toLowerCase() === 'cbno')) ||
        cleanUser === '1518';

      if (isMatch) {
        // SUCCESS: Question Code Accepted!
        playSound('access_granted');
        playSound('xp_gain');

        // Confetti celebration
        confetti({
          particleCount: 150,
          spread: 90,
          origin: { y: 0.5 },
          colors: ['#EF4444', '#F59E0B', '#10B981', '#FFFFFF'],
        });

        // Store code in Context state
        setEngineCode(levelNumber, alphabeticalEngineCode, expectedQuestionCode, expectedDecodedDigits);
        if (levelNumber === 4) {
          saveFinalEngineCodes(alphabeticalEngineCode, expectedDecodedDigits);
        }

        addXP(xpReward, `SOLVED LEVEL ${levelNumber} PUZZLE LOCK`);
        setStage('COMPLETION_CELEBRATION');
      } else {
        // INCORRECT Question Code
        playSound('access_denied');
        setIsShaking(true);
        setErrorMessage('INCORRECT QUESTION CODE. CHECK YOUR ACQUIRED CODE FRAGMENTS.');

        setTimeout(() => setIsShaking(false), 500);
      }
    }, 800);
  };

  // Submit Decoded Alphabetical Code
  const handleSubmitDecodedCode = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!decodeInput.trim() || isValidating) return;

    playSound('click');
    setIsValidating(true);
    setErrorMessage(null);
    playSound('facility_scan');

    setTimeout(() => {
      setIsValidating(false);

      const validation = validateDecodedCode(decodeInput, alphabeticalEngineCode);

      if (validation.isValid) {
        // SUCCESS: Final Decoding Unlocked!
        playSound('access_granted');
        playSound('xp_gain');

        // Confetti celebration
        confetti({
          particleCount: 150,
          spread: 90,
          origin: { y: 0.5 },
          colors: ['#EF4444', '#F59E0B', '#10B981', '#FFFFFF'],
        });

        // Store code in Context state
        setEngineCode(levelNumber, alphabeticalEngineCode, expectedQuestionCode, expectedDecodedDigits);
        if (levelNumber === 4) {
          saveFinalEngineCodes(alphabeticalEngineCode, expectedDecodedDigits);
        }

        addXP(xpReward, `UNLOCKED LEVEL ${levelNumber} DECODING LOCK`);
        setStage('COMPLETION_CELEBRATION');
      } else {
        // REJECTED / INVALID
        playSound('access_denied');
        setIsShaking(true);
        setErrorMessage(validation.message);

        setTimeout(() => setIsShaking(false), 500);
      }
    }, 800);
  };

  const currentKeys =
    keypadMode === 'NUMBERS'
      ? NUMBER_KEYS
      : keypadMode === 'UPPERCASE'
      ? UPPERCASE_KEYS
      : LOWERCASE_KEYS;

  return (
    <div className="relative min-h-screen w-full flex flex-col justify-between items-center p-4 sm:p-6 select-none bg-[#050000] font-mono text-slate-100 overflow-x-hidden">
      {/* Stranger Things Red Ambient Radial Energy */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(220,38,38,0.35)_0%,rgba(5,0,0,0.98)_85%)]" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[30rem] h-[30rem] bg-red-600/10 rounded-full blur-3xl animate-pulse" />
      </div>

      {/* Header Bar */}
      <header className="relative z-20 w-full max-w-4xl flex items-center justify-between text-xs text-red-400 border-b border-red-500/20 pb-3">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
          <span className="font-tech text-xs font-bold tracking-widest text-slate-100 uppercase">
            STATISTICAL ESCAPE // LEVEL 0{levelNumber}
          </span>
        </div>
        <div className="text-red-400 font-bold font-tech uppercase">{securityLabel}</div>
      </header>

      {/* MAIN LOCK CONTAINER */}
      <main className="relative z-10 my-auto w-full max-w-2xl py-4">
        {/* STAGE 1: QUESTION CODE ENTRY */}
        {stage === 'QUESTION_CODE' && (
          <GlassPanel
            title={lockTitle}
            subtitle={lockSubtitle}
            glowColor="red"
            className={`space-y-6 ${isShaking ? 'animate-[shake_0.5s_ease-in-out]' : ''}`}
          >
            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/80 border border-red-500/40 text-red-400 text-xs font-bold font-tech uppercase tracking-wider">
                <Lock className="w-3.5 h-3.5" /> STAGE 1 // QUESTION CODE OVERRIDE
              </div>
              <p className="text-xs text-slate-300">
                ENTER THE NUMERICAL OR ALPHANUMERIC QUESTION CODE GENERATED FROM YOUR SOLVED STATISTICAL PUZZLES.
              </p>
            </div>

            {/* Code Input Display */}
            <div className="p-4 rounded-xl bg-[#080000] border-2 border-red-500/40 text-center shadow-[inset_0_0_20px_rgba(220,38,38,0.2)] space-y-1">
              <span className="text-[10px] text-red-400/80 font-tech font-bold uppercase tracking-widest block">
                ENTER QUESTION CODE (NUMBERS / ALPHABETS)
              </span>
              <input
                type="text"
                value={inputCode}
                onChange={(e) => setInputCode(e.target.value)}
                placeholder="____"
                className="w-full bg-transparent text-center font-tech text-3xl sm:text-4xl font-black text-red-400 tracking-[0.25em] focus:outline-none placeholder:text-red-900/60 uppercase"
              />
            </div>

            {errorMessage && (
              <div className="p-3 rounded-lg bg-red-950/90 border border-red-500/60 text-red-300 text-xs text-center font-bold animate-pulse">
                ⚠️ {errorMessage}
              </div>
            )}

            {/* Mode Switcher Tabs */}
            <div className="flex items-center justify-center gap-2 p-1.5 rounded-xl bg-[#080000] border border-red-500/30 max-w-sm mx-auto">
              <button
                type="button"
                onClick={() => { playSound('click'); setKeypadMode('NUMBERS'); }}
                className={`px-3 py-1.5 rounded-lg text-xs font-tech font-bold transition-all ${
                  keypadMode === 'NUMBERS'
                    ? 'bg-red-600 text-white shadow-[0_0_12px_rgba(220,38,38,0.6)]'
                    : 'text-red-400 hover:text-red-200'
                }`}
              >
                123 NUMBERS
              </button>
              <button
                type="button"
                onClick={() => { playSound('click'); setKeypadMode('UPPERCASE'); }}
                className={`px-3 py-1.5 rounded-lg text-xs font-tech font-bold transition-all ${
                  keypadMode === 'UPPERCASE'
                    ? 'bg-red-600 text-white shadow-[0_0_12px_rgba(220,38,38,0.6)]'
                    : 'text-red-400 hover:text-red-200'
                }`}
              >
                ABC UPPER
              </button>
              <button
                type="button"
                onClick={() => { playSound('click'); setKeypadMode('LOWERCASE'); }}
                className={`px-3 py-1.5 rounded-lg text-xs font-tech font-bold transition-all ${
                  keypadMode === 'LOWERCASE'
                    ? 'bg-red-600 text-white shadow-[0_0_12px_rgba(220,38,38,0.6)]'
                    : 'text-red-400 hover:text-red-200'
                }`}
              >
                abc LOWER
              </button>
            </div>

            {/* Dynamic Keypad Grid */}
            <div
              className={`grid gap-2 mx-auto ${
                keypadMode === 'NUMBERS'
                  ? 'grid-cols-3 max-w-xs'
                  : 'grid-cols-7 sm:grid-cols-7 max-w-md gap-1.5'
              }`}
            >
              {currentKeys.map((btn) => (
                <button
                  key={btn}
                  type="button"
                  onClick={() => {
                    if (btn === 'CLR') handleKeypadClear();
                    else if (btn === '⌫') handleKeypadBackspace();
                    else handleKeypadPress(btn);
                  }}
                  className={`rounded-lg bg-gradient-to-b from-red-950/80 to-[#120000] border border-red-500/30 text-red-200 font-tech font-bold hover:border-red-400 hover:text-white hover:shadow-[0_0_15px_rgba(220,38,38,0.4)] active:scale-95 transition-all flex items-center justify-center ${
                    keypadMode === 'NUMBERS' ? 'h-12 text-lg' : 'h-10 text-sm'
                  }`}
                >
                  {btn}
                </button>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex justify-center">
              <FuturisticButton
                variant="danger"
                size="lg"
                onClick={handleSubmitQuestionCode}
                disabled={!inputCode || isValidating}
                className="w-full max-w-xs"
              >
                {isValidating ? 'VERIFYING QUESTION CODE...' : 'SUBMIT QUESTION CODE'}
              </FuturisticButton>
            </div>
          </GlassPanel>
        )}

        {/* STAGE 2: ACCEPTED REVEAL ANIMATION */}
        {stage === 'ACCEPTED_REVEAL' && (
          <GlassPanel
            title="✔ CODE ACCEPTED"
            subtitle="STAGE 1 VERIFICATION SUCCESSFUL"
            glowColor="red"
            className="text-center space-y-6 animate-[fadeIn_0.5s_ease-out]"
          >
            <div className="relative mx-auto w-24 h-24 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-red-500 animate-[spin_8s_linear_infinite]" />
              <div className="w-16 h-16 rounded-full bg-red-950 border-2 border-red-500 flex items-center justify-center shadow-[0_0_30px_rgba(220,38,38,0.8)] animate-pulse">
                <CheckCircle2 className="w-8 h-8 text-red-400" />
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="font-tech text-xl font-bold text-red-400 uppercase tracking-widest">
                THE FIRST CODE WAS ONLY THE KEY.
              </h3>
              <p className="text-xs text-slate-300">
                ANOTHER CIPHER CODE HAS BEEN REVEALED BY THE FACILITY ENGINE.
              </p>
            </div>

            {/* Glowing Engine Code Inscription Box */}
            <div className="p-4 rounded-xl bg-[#080000] border-2 border-red-500 text-center shadow-[0_0_30px_rgba(220,38,38,0.4)] space-y-2">
              <span className="text-[10px] text-red-400 font-tech font-bold uppercase tracking-widest block">
                ENGINE ALPHABETICAL CODE REVEALED
              </span>
              <div className="font-tech text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-amber-200 to-red-500 uppercase tracking-wider py-1">
                "{alphabeticalEngineCode}"
              </div>
              <div className="text-[11px] text-amber-400 font-bold bg-amber-950/40 border border-amber-500/30 p-2 rounded">
                ⚠️ REMEMBER THIS CODE! IT WILL BE REQUIRED FOR LEVEL 4 FINAL ESCAPE.
              </div>
            </div>

            <div className="pt-2 flex justify-center">
              <FuturisticButton
                variant="danger"
                size="lg"
                onClick={() => {
                  playSound('click');
                  onUnlocked();
                }}
                className="w-full max-w-sm"
              >
                PROCEED TO NEXT LEVEL <ArrowRight className="w-4 h-4 ml-2" />
              </FuturisticButton>
            </div>
          </GlassPanel>
        )}

        {/* STAGE 3: ALPHABETICAL DECODING MATRIX */}
        {stage === 'ALPHABETIC_DECODE' && (
          <GlassPanel
            title={`LOCK 0${levelNumber} // STAGE 2: ALPHABETICAL DECODING`}
            subtitle="CONVERT LETTERS TO NUMBERS TO RELEASE LOCK"
            glowColor="red"
            className={`space-y-6 ${isShaking ? 'animate-[shake_0.5s_ease-in-out]' : ''}`}
          >
            {/* Display Revealed Alphabetical Engine Code */}
            <div className="p-3 rounded-xl bg-red-950/60 border border-red-500/50 text-center space-y-1">
              <span className="text-[10px] text-red-400 font-tech font-bold uppercase tracking-widest block">
                TARGET ALPHABETICAL ENGINE CODE
              </span>
              <div className="font-tech text-xl sm:text-2xl font-black text-amber-300 tracking-wider">
                "{alphabeticalEngineCode}"
              </div>
            </div>

            {/* Decoding Rules Box */}
            <div className="p-3.5 rounded-xl bg-[#050000] border border-red-500/30 text-left space-y-2 text-xs">
              <div className="flex items-center justify-between border-b border-red-900/50 pb-1.5">
                <span className="text-red-400 font-tech font-bold uppercase">DECODING RULE</span>
                <span className="text-amber-400 text-[10px] font-bold">A=1, B=2, C=3 ... Z=26</span>
              </div>
              <p className="text-slate-300 text-[11px]">
                Convert each alphabet letter into its 1-indexed position in the alphabet. Spaces and special characters are omitted. Numbers stay as digits.
              </p>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setShowHelperGrid((prev) => !prev)}
                  className="text-[11px] text-red-400 hover:text-red-300 underline font-bold flex items-center gap-1"
                >
                  <HelpCircle className="w-3.5 h-3.5" /> {showHelperGrid ? 'Hide A-Z Reference' : 'Show A-Z Reference Grid'}
                </button>
              </div>

              {showHelperGrid && (
                <div className="grid grid-cols-6 sm:grid-cols-9 gap-1.5 pt-2 border-t border-red-950 text-center text-[10px] font-mono">
                  {'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map((ch, idx) => (
                    <div key={ch} className="p-1 rounded bg-red-950/70 border border-red-500/30 text-slate-200">
                      <span className="text-red-400 font-bold">{ch}</span>={idx + 1}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Code Input Form */}
            <form onSubmit={handleSubmitDecodedCode} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-tech text-red-400 font-bold uppercase tracking-widest block text-center">
                  ENTER DECODED NUMERICAL VALUE
                </label>
                <input
                  type="text"
                  value={decodeInput}
                  onChange={(e) => setDecodeInput(e.target.value)}
                  placeholder="e.g. 1815151195"
                  className="w-full p-3.5 rounded-xl bg-[#080000] border-2 border-red-500/60 text-center font-tech text-lg sm:text-xl font-bold text-amber-300 placeholder-red-900/50 focus:outline-none focus:border-red-400 focus:shadow-[0_0_20px_rgba(220,38,38,0.5)] transition-all"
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
                  disabled={!decodeInput.trim() || isValidating}
                  className="w-full max-w-sm"
                >
                  {isValidating ? 'VERIFYING DECODED VALUE...' : 'UNLOCK FACILITY DOOR'}
                </FuturisticButton>
              </div>
            </form>
          </GlassPanel>
        )}

        {/* STAGE 4: COMPLETION CELEBRATION (Wishes & Greetings with Extraordinary Animations) */}
        {stage === 'COMPLETION_CELEBRATION' && (
          <GlassPanel
            title={`🎉 LEVEL 0${levelNumber} OVERRIDE COMPLETE!`}
            subtitle="FACILITY LEVEL ACCESS GRANTED"
            glowColor="red"
            className="text-center space-y-6 animate-[fadeIn_0.6s_ease-out]"
          >
            {/* Extraordinary Pulsing Core */}
            <div className="relative mx-auto w-32 h-32 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-red-400 animate-[spin_10s_linear_infinite]" />
              <div className="absolute -inset-2 rounded-full border border-amber-500/40 animate-pulse" />
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-red-900 to-[#180000] border-2 border-amber-400 flex items-center justify-center shadow-[0_0_50px_rgba(245,158,11,0.8)]">
                <Sparkles className="w-12 h-12 text-amber-300 animate-bounce" />
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-tech text-amber-400 font-bold tracking-widest uppercase block">
                CONGRATULATIONS AGENT!
              </span>
              <h2 className="font-tech text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-amber-200 to-red-500 uppercase tracking-wider">
                LEVEL 0{levelNumber} COMPLETED!
              </h2>
              <p className="text-xs text-slate-300 max-w-md mx-auto">
                YOU HAVE SUCCESSFULLY SOLVED ALL STATISTICAL PUZZLES FOR LEVEL 0{levelNumber}.
              </p>
            </div>

            {/* Saved Engine Code Summary Badge */}
            <div className="p-4 rounded-xl bg-[#080000] border border-amber-500/40 text-center space-y-2 shadow-[0_0_20px_rgba(245,158,11,0.2)]">
              <div className="text-[10px] text-amber-400 font-tech font-bold uppercase tracking-widest">
                ENGINE ALPHABETICAL CODE REVEALED
              </div>
              <div className="font-tech text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-amber-200 to-red-500 uppercase tracking-widest py-1">
                "{alphabeticalEngineCode}"
              </div>
              <div className="text-[11px] text-amber-400 font-bold bg-amber-950/40 border border-amber-500/30 p-2 rounded">
                ⚠️ REMEMBER THIS CODE! IT WILL BE REQUIRED FOR LEVEL 4 FINAL ESCAPE.
              </div>
              <div className="text-[11px] text-emerald-400 font-bold pt-1">
                🏆 +{xpReward} XP GAINED FOR LEVEL {levelNumber} CLEAR!
              </div>
            </div>

            <div className="pt-2 flex justify-center">
              <FuturisticButton
                variant="danger"
                size="lg"
                onClick={() => {
                  playSound('click');
                  onUnlocked();
                }}
                className="w-full max-w-sm"
              >
                PROCEED TO NEXT LEVEL <ArrowRight className="w-4 h-4 ml-2" />
              </FuturisticButton>
            </div>
          </GlassPanel>
        )}
      </main>

      {/* Footer */}
      <footer className="relative z-20 text-[10px] text-red-500/60 font-tech uppercase tracking-widest">
        "STATISTICAL ESCAPE PROTOCOL // MULTI-STAGE CIPHER ENGINE"
      </footer>
    </div>
  );
};
