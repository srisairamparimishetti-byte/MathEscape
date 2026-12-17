import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, CheckCircle2, AlertCircle, Send } from 'lucide-react';
import { GlassPanel } from '../ui/GlassPanel';
import { FuturisticButton } from '../ui/FuturisticButton';
import { useGame } from '../../context/GameContext';
import { getPuzzlesForLevel } from '../../data/puzzleData';

interface Level04Challenge01Props {
  onSuccess: (codeFragment: string) => void;
}

export const Level04Challenge01Visual: React.FC<Level04Challenge01Props> = ({ onSuccess }) => {
  const { state, playSound, addXP, addCodeFragment } = useGame();

  const [meanInput, setMeanInput] = useState('');
  const [modeInput, setModeInput] = useState('');
  const [hypothesisChoice, setHypothesisChoice] = useState<'REJECT' | 'FAIL' | null>(null);
  const [selectedOption, setSelectedOption] = useState<string>('');

  const [isValidating, setIsValidating] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [isError, setIsError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [hasAwardedXP, setHasAwardedXP] = useState(false);

  const sampleData = [45, 50, 55, 50, 60, 40, 50];

  // Non-Rookie mode dynamic puzzle resolution
  const currentDiff = state.selectedDifficulty || 'ROOKIE';
  const prefixMap: Record<string, string> = {
    INTERMEDIATE: 'inter-lvl-4',
    ADVANCED: 'adv-lvl-4',
    EXPERT: 'exp-lvl-4',
  };
  const level4Id = prefixMap[currentDiff];
  const puzzle = level4Id ? getPuzzlesForLevel(level4Id)[0] : null;

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (isValidating || isCorrect) return;

    playSound('click');
    setIsError(false);
    setErrorMessage('');

    if (puzzle) {
      if (!selectedOption) {
        setIsError(true);
        setErrorMessage('PLEASE SELECT AN OPTION BEFORE SUBMITTING.');
        playSound('access_denied');
        return;
      }

      setIsValidating(true);
      playSound('facility_scan');

      setTimeout(() => {
        setIsValidating(false);
        if (selectedOption === puzzle.correctAnswer) {
          setIsCorrect(true);
          setIsError(false);
          playSound('access_granted');
          playSound('xp_gain');

          if (!hasAwardedXP) {
            setHasAwardedXP(true);
            addXP(puzzle.pointsXP || 150, `SOLVED ${puzzle.title}`);
            addCodeFragment(puzzle.id, puzzle.codeFragment, puzzle.concept, 1);
          }
        } else {
          setIsError(true);
          playSound('access_denied');
          setErrorMessage('INCORRECT ANALYSIS. RE-EVALUATE HYPOTHESIS & TRY AGAIN.');
        }
      }, 700);
      return;
    }

    // Validation logic for Rookie Mode
    const meanNum = parseFloat(meanInput.trim());
    const modeNum = parseFloat(modeInput.trim());

    if (isNaN(meanNum) || isNaN(modeNum) || !hypothesisChoice) {
      setIsError(true);
      setErrorMessage('PLEASE COMPLETE ALL THREE STATISTICAL ANALYZER INPUTS.');
      playSound('access_denied');
      return;
    }

    setIsValidating(true);
    playSound('facility_scan');

    setTimeout(() => {
      const isMeanCorrect = Math.abs(meanNum - 50) < 0.01;
      const isModeCorrect = Math.abs(modeNum - 50) < 0.01;
      const isHypothesisCorrect = hypothesisChoice === 'REJECT';

      setIsValidating(false);

      if (isMeanCorrect && isModeCorrect && isHypothesisCorrect) {
        setIsCorrect(true);
        setIsError(false);
        playSound('access_granted');
        playSound('xp_gain');

        if (!hasAwardedXP) {
          setHasAwardedXP(true);
          addXP(150, 'SOLVED CHALLENGE 01: MANUFACTURER CLAIM');
          addCodeFragment('rookie-l4-p1', '5050', 'MANUFACTURER CLAIM', 1);
        }
      } else {
        setIsError(true);
        playSound('access_denied');

        let errors: string[] = [];
        if (!isMeanCorrect) errors.push('MEAN');
        if (!isModeCorrect) errors.push('MODE');
        if (!isHypothesisCorrect) errors.push('HYPOTHESIS DECISION');

        setErrorMessage(`INCORRECT VALUES FOR: ${errors.join(', ')}. RE-CALCULATE DATA.`);
      }
    }, 800);
  };

  if (puzzle) {
    return (
      <GlassPanel
        title={puzzle.title}
        subtitle={`STATISTICAL TOPIC: ${puzzle.statisticalTopic}`}
        glowColor="red"
        className="space-y-6 max-w-2xl mx-auto"
      >
        <div className="p-4 rounded-xl bg-red-950/40 border border-red-600/40 text-slate-100 font-mono text-sm leading-relaxed">
          <span className="text-red-400 font-bold font-tech block mb-1 uppercase">
            CHALLENGE TASK 01:
          </span>
          {puzzle.questionText}
        </div>

        {puzzle.options && puzzle.options.length > 0 && (
          <div className="space-y-2">
            <span className="text-xs font-mono text-red-300/80 uppercase tracking-wider block">
              SELECT STATISTICAL DECISION OPTION:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {puzzle.options.map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => {
                    playSound('hover');
                    setSelectedOption(opt.key);
                  }}
                  className={`
                    p-3.5 rounded-xl border-2 font-mono text-left transition-all duration-200 flex items-center justify-between
                    ${selectedOption === opt.key
                      ? 'border-red-500 bg-red-900/40 text-white shadow-[0_0_20px_rgba(255,26,26,0.5)] scale-[1.02]'
                      : 'border-red-900/40 bg-[#0c0000]/80 text-red-200/90 hover:border-red-600/60 hover:bg-[#120000]'
                    }
                  `}
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-7 h-7 rounded-lg border flex items-center justify-center font-bold text-xs ${
                      selectedOption === opt.key ? 'border-red-400 bg-red-600 text-white' : 'border-red-900 bg-[#180000] text-red-300'
                    }`}>
                      [{opt.key}]
                    </span>
                    <span className="font-code text-base font-bold">{opt.text}</span>
                  </div>
                  {selectedOption === opt.key && (
                    <CheckCircle2 className="w-5 h-5 text-red-400 animate-pulse" />
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {isError && (
          <div className="p-3 rounded-lg bg-red-950/80 border border-red-500/60 text-red-300 font-mono text-xs flex items-center justify-center gap-2 animate-[bounce_0.2s_ease-out]">
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {isCorrect ? (
          <div className="p-4 rounded-xl bg-red-950/80 border border-red-500/60 text-center space-y-3 animate-pulse">
            <div className="flex items-center justify-center gap-2 text-rose-400 font-tech font-bold text-base">
              <CheckCircle2 className="w-5 h-5" /> ANALYSIS COMPLETE // RESULT VERIFIED
            </div>

            <div className="p-3 rounded bg-red-950/60 border border-red-500/40 text-red-300 font-mono text-xs flex items-center justify-between">
              <span>CODE FRAGMENT ACQUIRED:</span>
              <span className="font-code font-bold text-lg text-white bg-red-500/30 px-3 py-1 rounded border border-red-400">
                {puzzle.codeFragment}
              </span>
            </div>

            <div className="pt-2">
              <FuturisticButton
                variant="success"
                size="lg"
                onClick={() => onSuccess(puzzle.codeFragment)}
              >
                CONTINUE MISSION ➔
              </FuturisticButton>
            </div>
          </div>
        ) : (
          <div className="pt-2 flex justify-center">
            <FuturisticButton
              type="button"
              variant="primary"
              size="lg"
              onClick={handleSubmit}
              disabled={isValidating || !selectedOption}
              icon={isValidating ? <Cpu className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
            >
              {isValidating ? 'ANALYZING TELEMETRY...' : 'SUBMIT ANALYSIS'}
            </FuturisticButton>
          </div>
        )}
      </GlassPanel>
    );
  }

  return (
    <GlassPanel
      title="CHALLENGE 01 // MANUFACTURER CLAIM EVALUATION"
      subtitle="STATISTICAL LAB DATASET ANALYZER"
      glowColor="red"
      className="space-y-6 max-w-2xl mx-auto"
    >
      {/* Context Briefing Card */}
      <div className="p-4 rounded-xl bg-[#050000]/80 border border-red-500/30 text-xs font-mono space-y-2 text-slate-300">
        <div className="flex justify-between items-center text-red-400 font-tech font-bold border-b border-red-950 pb-2">
          <span>MANUFACTURER CLAIM SPECIFICATION</span>
          <span className="text-amber-400">CLAIMED AVG: 50.0g</span>
        </div>
        <div className="grid grid-cols-2 gap-2 pt-1 text-[11px]">
          <div>SIGNIFICANCE LEVEL (α): <strong className="text-white">0.05</strong></div>
          <div>CALCULATED p-VALUE: <strong className="text-red-300">0.03</strong></div>
        </div>
      </div>

      {/* Floating Data Nodes Display */}
      <div className="space-y-2 text-center">
        <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block">
          CAPTURED TELEMETRY WEIGHT SAMPLES (GRAMS):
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

      {/* Multi-Answer Analyzer Form */}
      <form onSubmit={handleSubmit} className="space-y-4 pt-2 font-mono">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Mean Input */}
          <div className="space-y-1.5 text-left">
            <label className="text-xs font-bold text-red-400 block tracking-wider uppercase">
              1. CALCULATED MEAN (x̄)
            </label>
            <input
              type="text"
              value={meanInput}
              onChange={(e) => setMeanInput(e.target.value)}
              disabled={isValidating || isCorrect}
              placeholder="e.g. 50"
              className="w-full px-4 py-2.5 rounded-xl bg-[#050000] border border-red-500/40 text-red-200 font-code font-bold text-base focus:border-red-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 disabled:opacity-50"
            />
          </div>

          {/* Mode Input */}
          <div className="space-y-1.5 text-left">
            <label className="text-xs font-bold text-red-400 block tracking-wider uppercase">
              2. CALCULATED MODE
            </label>
            <input
              type="text"
              value={modeInput}
              onChange={(e) => setModeInput(e.target.value)}
              disabled={isValidating || isCorrect}
              placeholder="e.g. 50"
              className="w-full px-4 py-2.5 rounded-xl bg-[#050000] border border-red-500/40 text-red-200 font-code font-bold text-base focus:border-red-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 disabled:opacity-50"
            />
          </div>
        </div>

        {/* Hypothesis Decision Select */}
        <div className="space-y-2 text-left pt-2">
          <label className="text-xs font-bold text-red-400 block tracking-wider uppercase">
            3. HYPOTHESIS DECISION (p = 0.03 vs α = 0.05)
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => { playSound('hover'); setHypothesisChoice('REJECT'); }}
              disabled={isValidating || isCorrect}
              className={`p-3 rounded-xl border-2 font-tech text-xs font-bold tracking-wider transition-all ${
                hypothesisChoice === 'REJECT'
                  ? 'border-red-400 bg-red-500/20 text-white shadow-[0_0_15px_rgba(255,26,26,0.4)]'
                  : 'border-red-950 bg-[#100000]/80 text-slate-300 hover:border-red-500/40'
              }`}
            >
              REJECT H₀ (p &lt; α)
            </button>

            <button
              type="button"
              onClick={() => { playSound('hover'); setHypothesisChoice('FAIL'); }}
              disabled={isValidating || isCorrect}
              className={`p-3 rounded-xl border-2 font-tech text-xs font-bold tracking-wider transition-all ${
                hypothesisChoice === 'FAIL'
                  ? 'border-red-400 bg-red-500/20 text-white shadow-[0_0_15px_rgba(239,68,68,0.4)]'
                  : 'border-red-950 bg-[#100000]/80 text-slate-300 hover:border-red-500/40'
              }`}
            >
              FAIL TO REJECT H₀ (p ≥ α)
            </button>
          </div>
        </div>

        {/* Error Feedback Banner */}
        {isError && (
          <div className="p-3 rounded-lg bg-red-950/80 border border-red-500/60 text-red-300 text-xs flex items-center justify-center gap-2 animate-[bounce_0.2s_ease-out]">
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Success Verified Screen */}
        {isCorrect ? (
          <div className="p-4 rounded-xl bg-red-950/80 border border-red-500/60 text-center space-y-3 animate-pulse">
            <div className="flex items-center justify-center gap-2 text-rose-400 font-tech font-bold text-base">
              <CheckCircle2 className="w-5 h-5" /> ANALYSIS COMPLETE // RESULT VERIFIED
            </div>

            <div className="grid grid-cols-3 gap-2 text-xs font-mono text-rose-300 font-bold bg-[#050000]/60 p-2 rounded">
              <div>MEAN: 50 ✓</div>
              <div>MODE: 50 ✓</div>
              <div>HYPOTHESIS: REJECT H₀ ✓</div>
            </div>

            <div className="p-3 rounded bg-red-950/60 border border-red-500/40 text-red-300 font-mono text-xs flex items-center justify-between">
              <span>CODE FRAGMENT ACQUIRED:</span>
              <span className="font-code font-bold text-lg text-white bg-red-500/30 px-3 py-1 rounded border border-red-400">
                5050
              </span>
            </div>

            <div className="pt-2">
              <FuturisticButton
                variant="success"
                size="lg"
                onClick={() => onSuccess('5050')}
              >
                CONTINUE MISSION ➔
              </FuturisticButton>
            </div>
          </div>
        ) : (
          <div className="pt-2 flex justify-center">
            <FuturisticButton
              type="submit"
              variant="primary"
              size="lg"
              disabled={isValidating}
              icon={isValidating ? <Cpu className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
            >
              {isValidating ? 'ANALYZING TELEMETRY...' : 'SUBMIT ANALYSIS'}
            </FuturisticButton>
          </div>
        )}
      </form>
    </GlassPanel>
  );
};
