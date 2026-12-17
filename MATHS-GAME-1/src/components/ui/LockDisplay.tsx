import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Lock, Unlock, Hash, AlertTriangle, RefreshCw, CheckCircle } from 'lucide-react';
import { CodeDisplay } from './CodeDisplay';
import { FuturisticButton } from './FuturisticButton';
import { audioManager } from '../../utils/audioManager';

interface LockDisplayProps {
  correctCode?: string;
  codeLength?: number;
  maxAttempts?: number;
  onUnlockSuccess?: () => void;
  onUnlockFailed?: () => void;
  title?: string;
}

export const LockDisplay: React.FC<LockDisplayProps> = ({
  correctCode = '4200',
  codeLength = 4,
  maxAttempts = 3,
  onUnlockSuccess,
  onUnlockFailed,
  title = 'MAGNETIC FACILITY OVERRIDE LOCK',
}) => {
  const [inputCode, setInputCode] = useState('');
  const [attemptsRemaining, setAttemptsRemaining] = useState(maxAttempts);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isError, setIsError] = useState(false);
  const [isShaking, setIsShaking] = useState(false);

  const handleKeyPress = (num: string) => {
    if (isUnlocked || isError || inputCode.length >= codeLength) return;
    audioManager.playSound('keypad_press');
    setInputCode((prev) => prev + num);
  };

  const handleClear = () => {
    audioManager.playSound('click');
    setInputCode('');
    setIsError(false);
  };

  const handleSubmit = () => {
    if (inputCode.length !== codeLength) return;

    if (inputCode === correctCode) {
      // SUCCESS!
      setIsUnlocked(true);
      setIsError(false);
      audioManager.playSound('access_granted');

      // Trigger Celebration Confetti
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#FF1A1A', '#FF1A1A', '#FF3333', '#DC2626'],
      });

      onUnlockSuccess?.();
    } else {
      // DENIED!
      setIsError(true);
      setIsShaking(true);
      audioManager.playSound('access_denied');

      const nextAttempts = attemptsRemaining - 1;
      setAttemptsRemaining(nextAttempts);

      setTimeout(() => {
        setIsShaking(false);
      }, 500);

      setTimeout(() => {
        setInputCode('');
        setIsError(false);
      }, 1200);

      if (nextAttempts <= 0) {
        onUnlockFailed?.();
      }
    }
  };

  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

  return (
    <div className="w-full max-w-md mx-auto p-6 rounded-2xl bg-[#080d21]/90 border border-red-500/30 backdrop-blur-xl shadow-[0_0_40px_rgba(0,0,0,0.8)] relative overflow-hidden">
      {/* Sci-Fi Top Header */}
      <div className="flex items-center justify-between pb-4 mb-5 border-b border-red-500/20">
        <div className="flex items-center gap-2">
          {isUnlocked ? (
            <Unlock className="w-5 h-5 text-rose-400 animate-bounce" />
          ) : (
            <Lock className="w-5 h-5 text-red-400 animate-pulse" />
          )}
          <span className="font-tech text-xs font-bold tracking-widest text-slate-200">{title}</span>
        </div>
        <div className="flex items-center gap-1.5 text-xs font-mono">
          <span className="text-slate-400">ATTEMPTS:</span>
          <span className={`font-bold ${attemptsRemaining === 1 ? 'text-red-400 animate-ping' : 'text-red-400'}`}>
            {attemptsRemaining}/{maxAttempts}
          </span>
        </div>
      </div>

      {/* Passcode Display Component */}
      <CodeDisplay
        code={inputCode}
        length={codeLength}
        isUnlocked={isUnlocked}
        isError={isError}
        isShaking={isShaking}
      />

      {/* Lock Feedback Status Banner */}
      <div className="my-4 h-8 flex items-center justify-center text-center font-mono text-xs tracking-wider">
        {isUnlocked ? (
          <span className="text-rose-400 font-bold flex items-center gap-1.5 animate-pulse">
            <CheckCircle className="w-4 h-4" /> ACCESS GRANTED // OVERRIDE SUCCESSFUL
          </span>
        ) : isError ? (
          <span className="text-red-400 font-bold flex items-center gap-1.5">
            <AlertTriangle className="w-4 h-4" /> CODE DENIED // INVALID KEY SEQUENCE
          </span>
        ) : (
          <span className="text-red-400/80 flex items-center gap-1.5">
            <Hash className="w-4 h-4" /> ENTER {codeLength}-DIGIT STATISTICAL KEYCODE
          </span>
        )}
      </div>

      {/* Holographic Keypad Grid */}
      <div className="grid grid-cols-3 gap-2.5 mb-4">
        {keys.map((num) => (
          <button
            key={num}
            onClick={() => handleKeyPress(num)}
            disabled={isUnlocked || inputCode.length >= codeLength}
            className="
              h-14 rounded-lg font-code font-bold text-xl border border-red-500/20 bg-[#100000]/80 text-red-300
              hover:border-red-400 hover:bg-red-500/20 hover:text-white hover:shadow-[0_0_15px_rgba(255,26,26,0.4)]
              active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-150
            "
          >
            {num}
          </button>
        ))}

        {/* Clear Key */}
        <button
          onClick={handleClear}
          disabled={isUnlocked || inputCode.length === 0}
          className="
            h-14 rounded-lg font-tech text-xs font-bold border border-red-500/30 bg-red-950/30 text-red-400
            hover:border-red-500 hover:bg-red-500/20 hover:text-white active:scale-95 disabled:opacity-30 transition-all duration-150
            flex items-center justify-center gap-1
          "
        >
          <RefreshCw className="w-4 h-4" /> CLEAR
        </button>

        {/* Zero Key */}
        <button
          onClick={() => handleKeyPress('0')}
          disabled={isUnlocked || inputCode.length >= codeLength}
          className="
            h-14 rounded-lg font-code font-bold text-xl border border-red-500/20 bg-[#100000]/80 text-red-300
            hover:border-red-400 hover:bg-red-500/20 hover:text-white hover:shadow-[0_0_15px_rgba(255,26,26,0.4)]
            active:scale-95 disabled:opacity-30 transition-all duration-150
          "
        >
          0
        </button>

        {/* Submit Key */}
        <button
          onClick={handleSubmit}
          disabled={isUnlocked || inputCode.length !== codeLength}
          className="
            h-14 rounded-lg font-tech text-xs font-bold border border-red-500/40 bg-red-950/40 text-rose-300
            hover:border-red-400 hover:bg-red-500/30 hover:text-white hover:shadow-[0_0_20px_rgba(255,26,26,0.5)]
            active:scale-95 disabled:opacity-30 transition-all duration-150 flex items-center justify-center gap-1
          "
        >
          <Unlock className="w-4 h-4" /> UNLOCK
        </button>
      </div>

      {/* Demo Reset Button for Foundation Testing */}
      {isUnlocked && (
        <div className="mt-4 pt-4 border-t border-red-500/20 flex justify-center">
          <FuturisticButton
            variant="outline"
            size="sm"
            onClick={() => {
              setIsUnlocked(false);
              setInputCode('');
              setAttemptsRemaining(maxAttempts);
            }}
          >
            RESET LOCK FOR DEMO
          </FuturisticButton>
        </div>
      )}
    </div>
  );
};
