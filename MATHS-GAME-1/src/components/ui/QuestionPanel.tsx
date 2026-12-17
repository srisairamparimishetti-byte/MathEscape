import React, { useState } from 'react';
import { HelpCircle, Calculator, CheckCircle2 } from 'lucide-react';
import { StatisticalPuzzle } from '../../types/game';
import { GlassPanel } from './GlassPanel';
import { StatusBadge } from './StatusBadge';
import { FuturisticButton } from './FuturisticButton';
import { audioManager } from '../../utils/audioManager';

interface QuestionPanelProps {
  puzzle: StatisticalPuzzle;
  onSubmitCode?: (code: string) => void;
  isSolved?: boolean;
}

export const QuestionPanel: React.FC<QuestionPanelProps> = ({
  puzzle,
  onSubmitCode,
  isSolved = false,
}) => {
  const [showHint, setShowHint] = useState(false);
  const [showCalc, setShowCalc] = useState(false);
  const [userAnswer, setUserAnswer] = useState('');

  const toggleHint = () => {
    audioManager.playSound('click');
    setShowHint((prev) => !prev);
  };

  const toggleCalc = () => {
    audioManager.playSound('click');
    setShowCalc((prev) => !prev);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userAnswer) return;
    onSubmitCode?.(userAnswer);
  };

  // Helper quick calculations from dataPoints if available
  const dataSum = puzzle.dataPoints ? puzzle.dataPoints.reduce((a, b) => a + b, 0) : null;
  const dataMean = puzzle.dataPoints && dataSum !== null ? dataSum / puzzle.dataPoints.length : null;

  return (
    <GlassPanel
      title={puzzle.title}
      subtitle={`TOPIC: ${puzzle.statisticalTopic}`}
      badge={<StatusBadge status={puzzle.difficulty} />}
      headerRight={
        <div className="flex items-center gap-2">
          <FuturisticButton
            variant="outline"
            size="sm"
            onClick={toggleCalc}
            icon={<Calculator className="w-4 h-4" />}
          >
            {showCalc ? 'HIDE CALC' : 'STATS CALC'}
          </FuturisticButton>
          <FuturisticButton
            variant="violet"
            size="sm"
            onClick={toggleHint}
            icon={<HelpCircle className="w-4 h-4" />}
          >
            {showHint ? 'HIDE HINT' : 'HINT'}
          </FuturisticButton>
        </div>
      }
      glowColor="red"
    >
      <div className="space-y-6">


        {/* Data Points Display Cards if present */}
        {puzzle.dataPoints && (
          <div className="space-y-2">
            <span className="text-xs font-mono text-red-300/80 uppercase tracking-wider">
              CAPTURED TELEMETRY DATA:
            </span>
            <div className="flex flex-wrap gap-2">
              {puzzle.dataPoints.map((val, idx) => (
                <div
                  key={idx}
                  className="px-3 py-1.5 rounded-lg bg-[#150000] border border-red-600/40 font-code font-bold text-red-300 text-sm"
                >
                  [{idx + 1}] = {val}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Question Prompt */}
        <div className="p-4 rounded-xl bg-red-950/40 border border-red-600/40 text-slate-100 font-mono text-sm md:text-base leading-relaxed">
          <span className="text-red-400 font-bold font-tech block mb-1">TASK PROTOCOL:</span>
          {puzzle.questionText}
        </div>

        {/* Built-in Stats Calculator Drawer */}
        {showCalc && puzzle.dataPoints && (
          <div className="p-4 rounded-xl bg-[#180000] border border-red-600/40 text-xs font-mono space-y-2 text-slate-200 animate-[fadeIn_0.2s_ease-out]">
            <div className="font-tech text-red-400 font-bold uppercase tracking-wider flex items-center gap-2">
              <Calculator className="w-4 h-4" /> TELEMETRY STATS ASSISTANT
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              <div className="p-2 rounded bg-[#080000] border border-red-900/40">
                <span className="text-red-400/80 block">COUNT (N):</span>
                <span className="text-red-300 font-bold text-sm">{puzzle.dataPoints.length}</span>
              </div>
              <div className="p-2 rounded bg-[#080000] border border-red-900/40">
                <span className="text-red-400/80 block">SUM (Σx):</span>
                <span className="text-red-300 font-bold text-sm">{dataSum}</span>
              </div>
              <div className="p-2 rounded bg-[#080000] border border-red-900/40">
                <span className="text-red-400/80 block">MEAN (x̄):</span>
                <span className="text-rose-400 font-bold text-sm">{dataMean}</span>
              </div>
            </div>
          </div>
        )}

        {/* Hint Box */}
        {showHint && (
          <div className="p-4 rounded-xl bg-red-950/60 border border-red-600/50 text-red-200 text-xs font-mono leading-relaxed animate-[fadeIn_0.2s_ease-out]">
            <span className="text-red-400 font-bold block mb-1">FACILITY DECRYPTION HINT:</span>
            {puzzle.hint}
          </div>
        )}

        {/* Code Input Form */}
        <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-3 pt-2">
          <input
            type="text"
            placeholder="ENTER CALCULATED KEYCODE..."
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            disabled={isSolved}
            className="flex-1 px-4 py-3 rounded-lg bg-[#080000] border border-red-600/40 text-red-200 font-code font-bold text-lg placeholder:text-red-900/70 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 disabled:opacity-50"
          />
          <FuturisticButton
            type="submit"
            variant={isSolved ? 'success' : 'cyan'}
            size="lg"
            disabled={isSolved || !userAnswer}
            icon={isSolved ? <CheckCircle2 className="w-5 h-5" /> : undefined}
          >
            {isSolved ? 'SOLVED' : 'VERIFY CODE'}
          </FuturisticButton>
        </form>
      </div>
    </GlassPanel>
  );
};
