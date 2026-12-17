import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, CheckCircle2, XCircle, Key, Terminal, AlertTriangle } from 'lucide-react';
import { FuturisticButton } from '../ui/FuturisticButton';
import { useGame } from '../../context/GameContext';

interface RookieProtocolModalProps {
  onAccept: () => void;
  onReject: () => void;
}

export const RookieProtocolModal: React.FC<RookieProtocolModalProps> = ({ onAccept, onReject }) => {
  const { state } = useGame();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-md select-none overflow-y-auto">
      {/* Red Horror Atmospheric Particles & Ambient Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(153,27,27,0.35)_0%,rgba(5,0,0,0.98)_85%)] pointer-events-none" />

      {/* Main Protocol Card Box */}
      <motion.div
        initial={{ opacity: 0, scale: 0.88, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: -20 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="relative w-full max-w-2xl bg-[#0e0000]/95 border-2 border-red-500/80 rounded-2xl p-6 sm:p-8 shadow-[0_0_70px_rgba(255,26,26,0.6)] overflow-hidden space-y-6 text-left font-mono"
      >
        {/* Animated Corner Red Tech Accents */}
        <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-red-400 pointer-events-none" />
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-red-400 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-red-400 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-red-400 pointer-events-none" />

        {/* 1. Header Protocol Badge & Title */}
        <div className="space-y-3 text-center sm:text-left border-b border-red-900/50 pb-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/80 border border-red-500/40 text-red-400 text-xs font-bold tracking-widest uppercase shadow-[0_0_15px_rgba(255,26,26,0.3)]">
            <ShieldAlert className="w-4 h-4 text-red-500 animate-pulse" />
            <span>ROOKIE FACILITY PROTOCOL // SECTOR ALPHA</span>
          </div>

          <h2 className="font-tech text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-white to-rose-400 uppercase tracking-widest drop-shadow-[0_0_15px_rgba(255,26,26,0.8)]">
            WELCOME TO STATISTICAL OPERATIONS
          </h2>

          <div className="flex flex-wrap items-center gap-3 text-xs text-red-300">
            <span className="flex items-center gap-1">
              OPERATOR: <strong className="text-white font-bold">{state.player.name.toUpperCase()}</strong>
            </span>
            <span className="text-red-600">•</span>
            <span>CLEARANCE: <strong className="text-red-400 font-bold">CADET ANALYST</strong></span>
          </div>
        </div>

        {/* 2. Welcome & Escape Directive Body */}
        <div className="space-y-4 text-xs sm:text-sm text-slate-200">
          <div className="p-4 rounded-xl bg-black/80 border border-red-600/40 space-y-2 shadow-[inset_0_0_20px_rgba(255,26,26,0.2)]">
            <div className="flex items-center gap-2 text-red-400 font-tech font-bold tracking-wider uppercase text-sm">
              <Terminal className="w-4 h-4 text-red-500" /> MANDATE DIRECTIVE:
            </div>
            <p className="leading-relaxed text-red-100">
              Welcome, Researcher. You are trapped inside the containment facility. To escape, you must solve each statistical puzzle across the security levels.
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
              <span className="text-red-400 font-black uppercase">REMEMBER THE ANSWER OF EVERY PUZZLE!</span> Every correct answer generates a unique access key code. You will need to combine these key codes to unlock the heavy security lock doors to escape!
            </p>
          </div>

          {/* Facility Rules Checklist */}
          <div className="p-3 rounded-lg bg-black/60 border border-red-900/40 text-[11px] font-mono space-y-1.5 text-slate-300">
            <div className="flex items-center gap-1.5 text-red-400 font-bold uppercase text-xs">
              <AlertTriangle className="w-3.5 h-3.5 text-red-500" /> FACILITY SECURITY RULES:
            </div>
            <ul className="list-disc list-inside space-y-1 text-red-200/90">
              <li>Compute accurate mean, median, IQR, and variance statistics.</li>
              <li>Incorrect code entries will deplete your door attempt limits.</li>
              <li>Complete all 4 security levels to reach the final facility exit.</li>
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
