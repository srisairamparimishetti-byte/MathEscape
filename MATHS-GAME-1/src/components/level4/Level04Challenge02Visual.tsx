import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, CheckCircle2, AlertCircle, Send, Key } from 'lucide-react';
import { GlassPanel } from '../ui/GlassPanel';
import { FuturisticButton } from '../ui/FuturisticButton';
import { useGame } from '../../context/GameContext';

interface Level04Challenge02Props {
  onSuccess: (codeFragment: string) => void;
}

export const Level04Challenge02Visual: React.FC<Level04Challenge02Props> = ({ onSuccess }) => {
  const { playSound, addXP, addCodeFragment } = useGame();

  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isValidating, setIsValidating] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [isError, setIsError] = useState(false);
  const [hasAwardedXP, setHasAwardedXP] = useState(false);

  const sampleData = [18, 22, 22, 25, 27, 22, 24];

  const options = [
    { key: 'A', text: 'Mean = 22, Mode = 24, specification not rejected' },
    { key: 'B', text: 'Mean = 22.86, Mode = 22, specification rejected' },
    { key: 'C', text: 'Mean = 24, Mode = 22, specification rejected' },
    { key: 'D', text: 'Mean = 23.5, Mode = 25, specification not rejected' },
  ];

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!selectedOption || isValidating || isCorrect) return;

    playSound('click');
    setIsValidating(true);
    setIsError(false);
    playSound('facility_scan');

    setTimeout(() => {
      setIsValidating(false);

      if (selectedOption === 'B') {
        setIsCorrect(true);
        setIsError(false);
        playSound('access_granted');
        playSound('xp_gain');

        if (!hasAwardedXP) {
          setHasAwardedXP(true);
          addXP(150, 'SOLVED CHALLENGE 02: COMBINED STATISTICS');
          addCodeFragment('rookie-l4-p2', 'B', 'COMBINED STATISTICS', 2);
        }
      } else {
        setIsError(true);
        playSound('access_denied');
      }
    }, 800);
  };

  return (
    <GlassPanel
      title="FINAL ANALYSIS // CHALLENGE 02 — COMBINED STATISTICS"
      subtitle="SYNTHESIZING MASTER ROOKIE ESCAPE CIPHER"
      glowColor="red"
      className="space-y-6 max-w-2xl mx-auto"
    >
      {/* Context Card */}
      <div className="p-4 rounded-xl bg-[#050000]/80 border border-red-500/30 text-xs font-mono space-y-2 text-slate-300 text-left">
        <div className="flex justify-between items-center text-red-400 font-tech font-bold border-b border-red-950 pb-2">
          <span>COMPONENT MEASUREMENT TELEMETRY</span>
          <span className="text-red-300">EXPECTED AVG: 24.0</span>
        </div>
        <div className="grid grid-cols-2 gap-2 pt-1 text-[11px]">
          <div>SIGNIFICANCE THRESHOLD (α): <strong className="text-white">0.05</strong></div>
          <div>CALCULATED p-VALUE: <strong className="text-red-300">0.04</strong></div>
        </div>
      </div>

      {/* Floating Measurement Nodes */}
      <div className="space-y-2 text-center">
        <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block">
          CAPTURED TELEMETRY MEASUREMENTS:
        </span>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {sampleData.map((val, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.08 }}
              className="px-3.5 py-2 rounded-xl bg-[#100000] border-2 border-red-500/40 text-red-300 font-code font-bold text-base shadow-[0_0_15px_rgba(255,26,26,0.2)]"
            >
              <span className="text-[9px] text-slate-500 block font-mono">#{idx + 1}</span>
              {val}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Options Form */}
      <form onSubmit={handleSubmit} className="space-y-4 pt-2 font-mono">
        <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block text-left">
          SELECT CORRECT COMBINED STATISTICAL ANALYSIS STATEMENT:
        </span>

        <div className="space-y-3">
          {options.map((opt) => (
            <button
              key={opt.key}
              type="button"
              onClick={() => {
                playSound('hover');
                setSelectedOption(opt.key);
                setIsError(false);
              }}
              disabled={isValidating || isCorrect}
              className={`
                w-full p-4 rounded-xl border-2 font-mono text-left transition-all duration-200 flex items-center justify-between
                ${selectedOption === opt.key
                  ? 'border-red-400 bg-red-500/20 text-white shadow-[0_0_20px_rgba(255,26,26,0.4)] scale-[1.01]'
                  : 'border-red-950 bg-[#100000]/80 text-slate-300 hover:border-red-500/50 hover:bg-[#100000]'
                }
              `}
            >
              <div className="flex items-center gap-3">
                <span className={`w-8 h-8 rounded-lg border flex items-center justify-center font-bold text-sm shrink-0 ${
                  selectedOption === opt.key ? 'border-red-400 bg-red-500 text-white' : 'border-red-900/50 bg-[#1a0000] text-red-400'
                }`}>
                  [{opt.key}]
                </span>
                <span className="font-code text-xs md:text-sm font-bold">{opt.text}</span>
              </div>
              {selectedOption === opt.key && (
                <CheckCircle2 className="w-5 h-5 text-red-400 shrink-0" />
              )}
            </button>
          ))}
        </div>

        {/* Error Feedback */}
        {isError && (
          <div className="p-3 rounded-lg bg-red-950/80 border border-red-500/60 text-red-300 text-xs flex items-center justify-center gap-2 animate-[bounce_0.2s_ease-out]">
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
            <span>✕ INCORRECT ANALYSIS. VERIFY MEAN (160/7 ≈ 22.86), MODE (22), AND p &lt; α DECISION.</span>
          </div>
        )}

        {/* Verified Success View */}
        {isCorrect ? (
          <div className="p-5 rounded-2xl bg-red-950/90 border-2 border-red-500/60 text-center space-y-4 animate-pulse">
            <div className="flex items-center justify-center gap-2 text-rose-400 font-tech font-bold text-lg">
              <CheckCircle2 className="w-6 h-6" /> COMBINED ANALYSIS VERIFIED // OPTION B CORRECT
            </div>

            {/* Code Fragment Assembly Visualization */}
            <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/40 text-left space-y-3">
              <span className="text-xs font-tech font-bold text-red-400 block tracking-widest uppercase">
                LEVEL 04 CODE ASSEMBLY PROTOCOL
              </span>

              <div className="flex items-center justify-center gap-4 text-center font-code">
                <div className="px-4 py-2 bg-[#100000] border border-red-400 text-red-300 rounded-lg text-lg font-bold">
                  5050
                </div>
                <span className="text-slate-400 text-xl font-bold">*</span>
                <div className="px-4 py-2 bg-[#100000] border border-red-400 text-red-300 rounded-lg text-lg font-bold">
                  B
                </div>
                <span className="text-slate-400 text-xl font-bold">=</span>
                <div className="px-5 py-2 bg-red-500/20 border-2 border-red-400 text-rose-300 rounded-lg text-2xl font-black shadow-[0_0_20px_rgba(255,26,26,0.5)]">
                  5050B
                </div>
              </div>

              <div className="text-center text-xs font-mono text-rose-400 font-bold flex items-center justify-center gap-1.5 pt-1">
                <Key className="w-4 h-4 text-rose-400" /> ROOKIE FINAL ACCESS CODE READY: 5050B
              </div>
            </div>

            <div className="pt-2">
              <FuturisticButton
                variant="success"
                size="lg"
                onClick={() => onSuccess('B')}
              >
                PROCEED TO LOCK 05 (ROOKIE ESCAPE GATE) ➔
              </FuturisticButton>
            </div>
          </div>
        ) : (
          <div className="pt-2 flex justify-center">
            <FuturisticButton
              type="submit"
              variant="violet"
              size="lg"
              disabled={isValidating || !selectedOption}
              icon={isValidating ? <Cpu className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
            >
              {isValidating ? 'EVALUATING COMBINED TELEMETRY...' : 'SUBMIT ANALYSIS'}
            </FuturisticButton>
          </div>
        )}
      </form>
    </GlassPanel>
  );
};
