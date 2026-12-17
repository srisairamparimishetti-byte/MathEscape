import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, CheckCircle2, XCircle, Key, Terminal, Activity } from 'lucide-react';
import { FuturisticButton } from './FuturisticButton';
import { useGame } from '../../context/GameContext';
import { DifficultyTier } from '../../types/game';

interface FacilityProtocolModalProps {
  facilityType: DifficultyTier;
  onAccept: () => void;
  onReject: () => void;
}

interface FacilityConfigData {
  title: string;
  badge: string;
  role: string;
  security: string;
  focus: string;
  description: string;
  topics: string[];
}

const FACILITY_DATA: Record<DifficultyTier, FacilityConfigData> = {
  ROOKIE: {
    title: 'ROOKIE FACILITY',
    badge: 'ROOKIE PROTOCOL // SECTOR ALPHA',
    role: 'CADET ANALYST',
    security: 'SECURITY: LOW',
    focus: 'Descriptive Statistics & Central Tendency',
    description: 'Welcome Cadet. Learn fundamental statistical concepts and execute your first facility escape.',
    topics: [
      'Compute Arithmetic & Weighted Mean',
      'Identify Median & Interquartile Range (IQR)',
      'Determine Mode & Empirical Probabilities'
    ]
  },
  INTERMEDIATE: {
    title: 'STATISTICAL OPERATIONS FACILITY',
    badge: 'INTERMEDIATE PROTOCOL // ANALYST II',
    role: 'DEVELOPING ANALYST',
    security: 'SECURITY: MODERATE',
    focus: 'Industrial Operations & Variance Analysis',
    description: 'Welcome Analyst II. Analyze deeper industrial statistical systems and variance metrics.',
    topics: [
      'Compute Sample & Population Variance (s² & σ²)',
      'Calculate Standard Deviation & Z-Score Transformations',
      'Execute Combinatorics & Permutation Ciphers'
    ]
  },
  ADVANCED: {
    title: 'STATISTICAL INTELLIGENCE DIVISION',
    badge: 'ADVANCED PROTOCOL // SENIOR ANALYST',
    role: 'ADVANCED ANALYST',
    security: 'SECURITY: HIGH',
    focus: 'Statistical Intelligence & Inference Core',
    description: 'Welcome Senior Analyst. Execute advanced statistical reasoning and hypothesis decision trees.',
    topics: [
      'Analyze Probability Matrices & Bayes Theorem',
      'Execute Parameter Estimation & Inference Core',
      'Evaluate Hypothesis Decision Criteria & p-values'
    ]
  },
  EXPERT: {
    title: 'STATISTICAL OMEGA FACILITY',
    badge: 'EXPERT PROTOCOL // OMEGA RESTRICTED',
    role: 'MASTER ANALYST',
    security: 'SECURITY: OMEGA RESTRICTED',
    focus: 'Omega Statistics & Singularity Overrides',
    description: 'Welcome Master Analyst. This is the ultimate containment facility. Every code matters.',
    topics: [
      'Solve Omega Descriptive & Regression Equations',
      'Decrypt Binomial & Normal Singularity Distributions',
      'Override Final Omega Hypothesis Exit Locks'
    ]
  }
};

export const FacilityProtocolModal: React.FC<FacilityProtocolModalProps> = ({
  facilityType,
  onAccept,
  onReject
}) => {
  const { state } = useGame();
  const config = FACILITY_DATA[facilityType] || FACILITY_DATA.ROOKIE;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-md select-none overflow-y-auto font-mono">
      {/* Red Horror Ambient Background FX */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(153,27,27,0.4)_0%,rgba(5,0,0,0.98)_85%)] pointer-events-none" />

      {/* Main Protocol Card Box */}
      <motion.div
        initial={{ opacity: 0, scale: 0.88, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: -20 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="relative w-full max-w-2xl bg-[#0e0000]/95 border-2 border-red-500/80 rounded-2xl p-6 sm:p-8 shadow-[0_0_80px_rgba(255,26,26,0.6)] overflow-hidden space-y-6 text-left"
      >
        {/* Animated Corner Red Accents */}
        <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-red-400 pointer-events-none" />
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-red-400 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-red-400 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-red-400 pointer-events-none" />

        {/* 1. Header Protocol Badge & Title */}
        <div className="space-y-3 text-center sm:text-left border-b border-red-900/50 pb-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/80 border border-red-500/40 text-red-400 text-xs font-bold tracking-widest uppercase shadow-[0_0_15px_rgba(255,26,26,0.3)]">
            <ShieldAlert className="w-4 h-4 text-red-500 animate-pulse" />
            <span>{config.badge}</span>
          </div>

          <h2 className="font-tech text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-white to-rose-400 uppercase tracking-widest drop-shadow-[0_0_15px_rgba(255,26,26,0.8)]">
            {config.title}
          </h2>

          <div className="flex flex-wrap items-center gap-3 text-xs text-red-300">
            <span>OPERATOR: <strong className="text-white font-bold">{state.player.name.toUpperCase()}</strong></span>
            <span className="text-red-600">•</span>
            <span>ROLE: <strong className="text-red-300 font-bold">{config.role}</strong></span>
            <span className="text-red-600">•</span>
            <span className="px-2 py-0.5 rounded bg-red-950/80 border border-red-500/30 text-rose-400 font-bold">{config.security}</span>
          </div>
        </div>

        {/* 2. Welcome & Escape Directive Body */}
        <div className="space-y-4 text-xs sm:text-sm text-slate-200">
          <div className="p-4 rounded-xl bg-black/80 border border-red-600/40 space-y-2 shadow-[inset_0_0_20px_rgba(255,26,26,0.2)]">
            <div className="flex items-center gap-2 text-red-400 font-tech font-bold tracking-wider uppercase text-sm">
              <Terminal className="w-4 h-4 text-red-500" /> MANDATE DIRECTIVE:
            </div>
            <p className="leading-relaxed text-red-100">
              {config.description} To escape, you must solve every statistical puzzle across the 4 facility sectors.
            </p>
          </div>

          {/* CRITICAL WARNING: REMEMBER PUZZLE ANSWERS / CODES */}
          <div className="p-4 rounded-xl bg-red-950/70 border-2 border-red-500/70 space-y-2 shadow-[0_0_25px_rgba(255,26,26,0.3)] animate-pulse">
            <div className="flex items-center gap-2 text-rose-300 font-tech font-bold tracking-wider uppercase text-sm">
              <Key className="w-5 h-5 text-red-400 animate-spin" style={{ animationDuration: '8s' }} />
              <span className="text-white font-black underline decoration-red-500 underline-offset-4">
                CRITICAL PROTOCOL REQUIREMENT:
              </span>
            </div>
            <p className="font-bold text-red-200 leading-relaxed text-xs sm:text-sm">
              <span className="text-red-400 font-black uppercase">REMEMBER THE ANSWER OF EVERY PUZZLE!</span> Every correct answer generates a unique access key code. You will need to combine these key codes to decrypt the heavy security lock doors to escape!
            </p>
          </div>

          {/* Facility Topics Checklist */}
          <div className="p-3 rounded-lg bg-black/60 border border-red-900/40 text-[11px] font-mono space-y-1.5 text-slate-300">
            <div className="flex items-center gap-1.5 text-red-400 font-bold uppercase text-xs font-tech">
              <Activity className="w-3.5 h-3.5 text-red-500" /> {config.focus.toUpperCase()}:
            </div>
            <ul className="list-disc list-inside space-y-1 text-red-200/90">
              {config.topics.map((t, idx) => (
                <li key={idx}>{t}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* 3. Action Buttons: ACCEPT vs REJECT */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-end gap-3 border-t border-red-900/50">
          <FuturisticButton
            variant="danger"
            size="lg"
            onClick={onReject}
            icon={<XCircle className="w-5 h-5" />}
            className="w-full sm:w-auto"
          >
            REJECT (BACK TO LOBBY)
          </FuturisticButton>

          <FuturisticButton
            variant="primary"
            size="lg"
            onClick={onAccept}
            icon={<CheckCircle2 className="w-5 h-5" />}
            className="w-full sm:w-auto shadow-[0_0_30px_rgba(255,26,26,0.8)]"
          >
            ACCEPT PROTOCOL & START
          </FuturisticButton>
        </div>
      </motion.div>
    </div>
  );
};
