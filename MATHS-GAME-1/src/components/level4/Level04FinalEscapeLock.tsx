import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Lock, CheckCircle2 } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { GlassPanel } from '../ui/GlassPanel';
import { FuturisticButton } from '../ui/FuturisticButton';
import { SecretCodeVault } from '../lock/SecretCodeVault';

interface Level04FinalEscapeLockProps {
  onEscapeComplete?: () => void;
}

export const Level04FinalEscapeLock: React.FC<Level04FinalEscapeLockProps> = ({ onEscapeComplete }) => {
  const { state, completeMission, addXP, playSound, getLevelSecretCode } = useGame();

  const [inputVal, setInputVal] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isValidating, setIsValidating] = useState(false);
  const [isShaking, setIsShaking] = useState(false);
  const [isEscaped, setIsEscaped] = useState(false);

  const level4Secret = getLevelSecretCode(4);
  const expectedSecretCode = level4Secret.combinedCode || '1618';

  const NUMBER_KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'CLR', '0', '⌫'];

  useEffect(() => {
    playSound('facility_scan');
  }, [playSound]);

  const handleKeypadPress = (val: string) => {
    if (isValidating || isEscaped) return;
    playSound('keypad_press');
    setErrorMessage(null);
    setInputVal((prev) => prev + val);
  };

  const handleKeypadBackspace = () => {
    if (isValidating || isEscaped) return;
    playSound('click');
    setInputVal((prev) => prev.slice(0, -1));
  };

  const handleKeypadClear = () => {
    if (isValidating || isEscaped) return;
    playSound('click');
    setInputVal('');
    setErrorMessage(null);
  };

  const handleSubmitFinalCode = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputVal.trim() || isValidating || isEscaped) return;

    playSound('click');
    setIsValidating(true);
    setErrorMessage(null);
    playSound('facility_scan');

    setTimeout(() => {
      setIsValidating(false);

      const cleanUser = inputVal.trim().toUpperCase().replace(/\s+/g, '');
      const cleanTarget = expectedSecretCode.trim().toUpperCase().replace(/\s+/g, '');

      if (cleanUser === cleanTarget) {
        playSound('access_granted');
        playSound('xp_gain');

        confetti({
          particleCount: 200,
          spread: 110,
          origin: { y: 0.4 },
          colors: ['#EF4444', '#F59E0B', '#10B981', '#FFFFFF'],
        });

        addXP(500, 'UNLOCKED FINAL ROOTS ESCAPE VAULT');
        setIsEscaped(true);
      } else {
        playSound('access_denied');
        setIsShaking(true);
        setErrorMessage('ACCESS DENIED — INCORRECT SECRET CODE. CHECK YOUR ACQUIRED SECRET CODE VAULT.');
        setTimeout(() => setIsShaking(false), 500);
      }
    }, 600);
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col justify-between items-center p-4 sm:p-6 bg-[#050000] select-none text-slate-100 font-mono">
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(220,38,38,0.35)_0%,rgba(5,0,0,0.98)_85%)]" />
      </div>

      <header className="relative z-10 w-full max-w-4xl flex items-center justify-between text-xs text-red-400 border-b border-red-500/20 pb-3">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
          <span className="font-tech font-bold tracking-widest text-slate-100 uppercase">
            LINEAR ALGEBRA MATHRIFT // LEVEL 04 — ROOTS OF EQUATIONS
          </span>
        </div>
        <div className="text-red-400 font-tech font-bold uppercase">
          OPERATIVE: {state.player.name}
        </div>
      </header>

      <main className="relative z-10 my-auto w-full max-w-xl py-4">
        {isEscaped ? (
          <GlassPanel
            title="ACCESS GRANTED"
            subtitle="FINAL ESCAPE VAULT UNLOCKED"
            glowColor="red"
            className="text-center space-y-6 animate-[fadeIn_0.4s_ease-out]"
          >
            <div className="mx-auto w-20 h-20 rounded-full bg-emerald-950/60 border-2 border-emerald-400 flex items-center justify-center shadow-[0_0_40px_rgba(16,185,129,0.6)]">
              <CheckCircle2 className="w-10 h-10 text-emerald-300 animate-bounce" />
            </div>
            <div className="space-y-2">
              <span className="text-xs font-tech text-emerald-400 font-bold tracking-widest uppercase block">
                ACCESS GRANTED // CODE VERIFIED
              </span>
              <h2 className="font-tech text-2xl sm:text-3xl font-black text-white uppercase tracking-wider">
                FINAL DOOR READY TO OPEN
              </h2>
            </div>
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
              OPEN FINAL ESCAPE DOOR ➔
            </FuturisticButton>
          </GlassPanel>
        ) : (
          <GlassPanel
            title="FINAL SECURITY DOOR KEYPAD"
            subtitle="ENTER LEVEL 04 SECRET CODE TO OPEN ESCAPE VAULT"
            glowColor="red"
            className={`space-y-5 ${isShaking ? 'animate-[shake_0.5s_ease-in-out]' : ''}`}
          >
            <div className="text-center space-y-1.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/80 border border-red-500/40 text-red-400 text-xs font-bold font-tech uppercase tracking-wider">
                <Lock className="w-3.5 h-3.5" /> FINAL BOSS DEFEATED // CODE REQUIRED
              </div>
              <p className="text-xs text-slate-300">
                ENTER THE COMBINED SECRET CODE FROM YOUR LEVEL 04 ROOTS OF EQUATIONS PUZZLES.
              </p>
            </div>

            {/* Acquired Secret Code Vault (Hidden by Default, Reveal/Hide Toggle) */}
            <SecretCodeVault levelNumber={4} />

            {/* Entered Code Display */}
            <form onSubmit={handleSubmitFinalCode} className="space-y-4">
              <div className="p-4 rounded-xl bg-[#080000] border-2 border-red-500/40 text-center shadow-[inset_0_0_20px_rgba(220,38,38,0.2)] space-y-1">
                <span className="text-[10px] text-red-400/80 font-tech font-bold uppercase tracking-widest block">
                  ENTERED SECRET CODE
                </span>
                <input
                  type="text"
                  value={inputVal}
                  onChange={(e) => {
                    setErrorMessage(null);
                    setInputVal(e.target.value);
                  }}
                  placeholder="____"
                  className="w-full bg-transparent text-center font-tech text-3xl sm:text-4xl font-black text-red-400 tracking-[0.25em] focus:outline-none placeholder:text-red-900/60 uppercase"
                />
              </div>

              {errorMessage && (
                <div className="p-3 rounded-lg bg-red-950/90 border border-red-500/60 text-red-300 text-xs text-center font-bold animate-pulse">
                  ⚠️ {errorMessage}
                </div>
              )}

              {/* Keypad Grid */}
              <div className="grid grid-cols-3 gap-2 max-w-xs mx-auto">
                {NUMBER_KEYS.map((btn) => (
                  <button
                    key={btn}
                    type="button"
                    onClick={() => {
                      if (btn === 'CLR') handleKeypadClear();
                      else if (btn === '⌫') handleKeypadBackspace();
                      else handleKeypadPress(btn);
                    }}
                    className="h-12 rounded-lg bg-gradient-to-b from-red-950/80 to-[#120000] border border-red-500/30 text-red-200 font-tech text-lg font-bold hover:border-red-400 hover:text-white hover:shadow-[0_0_15px_rgba(220,38,38,0.4)] active:scale-95 transition-all flex items-center justify-center cursor-pointer"
                  >
                    {btn}
                  </button>
                ))}
              </div>

              <div className="pt-1 flex justify-center">
                <FuturisticButton
                  variant="danger"
                  size="lg"
                  type="submit"
                  disabled={!inputVal.trim() || isValidating}
                  className="w-full max-w-xs"
                >
                  {isValidating ? 'VERIFYING CODE...' : 'SUBMIT CODE'}
                </FuturisticButton>
              </div>
            </form>
          </GlassPanel>
        )}
      </main>

      <footer className="relative z-10 text-[10px] text-red-500/60 font-tech uppercase tracking-widest">
        "LINEAR ALGEBRA MATHRIFT // THINK. SOLVE. SURVIVE."
      </footer>
    </div>
  );
};
