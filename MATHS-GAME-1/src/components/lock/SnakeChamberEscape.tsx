import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, ShieldAlert, ArrowRight, Zap, Award } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { GlassPanel } from '../ui/GlassPanel';
import { FuturisticButton } from '../ui/FuturisticButton';
import { StatusBadge } from '../ui/StatusBadge';

interface SnakeChamberEscapeProps {
  onComplete: () => void;
}

export const SnakeChamberEscape: React.FC<SnakeChamberEscapeProps> = ({ onComplete }) => {
  const { state, playSound } = useGame();
  const [step, setStep] = useState<
    'CONTAINMENT_REVEAL' | 'BOX_ACTIVATION' | 'SNAKE_BREACH' | 'RUN_SEQUENCE' | 'SILENCE_SEALED' | 'SUMMARY_REVEAL'
  >('CONTAINMENT_REVEAL');

  useEffect(() => {
    playSound('facility_scan');

    const t1 = setTimeout(() => {
      setStep('BOX_ACTIVATION');
      playSound('alarm');
    }, 2500);

    const t2 = setTimeout(() => {
      setStep('SNAKE_BREACH');
      playSound('alarm');
    }, 4500);

    const t3 = setTimeout(() => {
      setStep('RUN_SEQUENCE');
      playSound('facility_scan');
    }, 6500);

    const t4 = setTimeout(() => {
      setStep('SILENCE_SEALED');
      playSound('lock_tick');
    }, 11000);

    const t5 = setTimeout(() => {
      setStep('SUMMARY_REVEAL');
      playSound('access_granted');
    }, 13000);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
    };
  }, [playSound]);

  const handleSkip = () => {
    setStep('SUMMARY_REVEAL');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black overflow-hidden select-none font-mono">
      {/* Background & Chamber Visual Effects */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {step === 'CONTAINMENT_REVEAL' && (
          <div className="w-full h-full bg-[#030612] bg-[radial-gradient(circle_at_center,rgba(15,23,42,0.8)_0%,rgba(0,0,0,0.95)_80%)]" />
        )}

        {step === 'BOX_ACTIVATION' && (
          <div className="w-full h-full bg-red-950/30 animate-[pulse_0.2s_infinite] border-4 border-red-500/40" />
        )}

        {step === 'SNAKE_BREACH' && (
          <div className="w-full h-full bg-gradient-to-b from-red-950 via-black to-red-950 animate-[shake_0.1s_infinite] opacity-90 backdrop-blur-sm" />
        )}

        {step === 'RUN_SEQUENCE' && (
          <div className="w-full h-full bg-black relative overflow-hidden">
            {/* Parallax Fast Foreground Speed Lines */}
            <div className="absolute inset-0 opacity-50 bg-[linear-gradient(to_right,transparent_0%,rgba(239,68,68,0.4)_50%,transparent_100%)] bg-[length:60px_100%] animate-[ping_0.3s_infinite]" />
            <div className="absolute inset-0 bg-red-950/20 animate-pulse" />
          </div>
        )}

        {step === 'SILENCE_SEALED' && (
          <div className="w-full h-full bg-[#050000] transition-opacity duration-1000" />
        )}

        {step === 'SUMMARY_REVEAL' && (
          <div className="w-full h-full bg-[#04081c] bg-[radial-gradient(ellipse_at_center,rgba(15,23,42,0.85)_0%,rgba(4,8,28,0.98)_85%)]" />
        )}
      </div>

      {/* Skip Button */}
      {step !== 'SUMMARY_REVEAL' && (
        <div className="absolute top-6 right-6 z-30">
          <FuturisticButton variant="outline" size="sm" onClick={handleSkip}>
            SKIP ESCAPE ➔
          </FuturisticButton>
        </div>
      )}

      {/* Main Narrative Elements */}
      <div className="relative z-10 text-center max-w-2xl px-6 space-y-6">
        {/* 1. CONTAINMENT REVEAL */}
        {step === 'CONTAINMENT_REVEAL' && (
          <div className="space-y-6 animate-[fadeIn_0.5s_ease-out]">
            <div className="relative w-40 h-40 mx-auto rounded-xl bg-[#100000] border-2 border-red-500/40 shadow-[0_0_30px_rgba(255,26,26,0.3)] flex items-center justify-center">
              <span className="text-[10px] text-slate-400 font-tech uppercase tracking-widest">
                UNKNOWN CONTAINMENT OBJECT
              </span>
            </div>

            <div className="space-y-2">
              <span className="text-red-400 font-tech font-bold text-xs tracking-widest block uppercase">
                CONTAINMENT ZONE ACCESS
              </span>
              <h2 className="font-tech text-2xl md:text-3xl font-extrabold text-white uppercase tracking-widest">
                CONTAINMENT STATUS: STABLE
              </h2>
            </div>
          </div>
        )}

        {/* 2. BLACK BOX ACTIVATION */}
        {step === 'BOX_ACTIVATION' && (
          <div className="space-y-6 animate-[shake_0.15s_infinite]">
            <div className="relative w-44 h-44 mx-auto rounded-xl bg-red-950/80 border-4 border-red-500 shadow-[0_0_50px_rgba(239,68,68,0.9)] flex items-center justify-center">
              <AlertTriangle className="w-16 h-16 text-red-400 animate-bounce" />
            </div>

            <div className="space-y-2">
              <span className="text-red-500 font-tech font-bold text-xs tracking-[0.3em] block uppercase animate-pulse">
                CRITICAL WARNING
              </span>
              <h2 className="font-tech text-3xl font-black text-red-400 uppercase tracking-widest">
                CONTAINMENT STATUS: UNSTABLE
              </h2>
              <p className="text-xs text-red-300">BLACK BOX LOCK RETRACTING // VIBRATION EXCEEDS THRESHOLD</p>
            </div>
          </div>
        )}

        {/* 3. SNAKE BREACH */}
        {step === 'SNAKE_BREACH' && (
          <div className="space-y-6 animate-[fadeIn_0.2s_ease-out]">
            <div className="relative w-48 h-48 mx-auto rounded-xl bg-black border-4 border-red-600 flex items-center justify-center overflow-hidden shadow-[0_0_60px_rgba(239,68,68,1)]">
              {/* Slithering Snake Silhouettes */}
              <motion.div
                animate={{ x: [-50, 50, -50], y: [-20, 20, -20] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-32 h-6 rounded-full bg-red-600/80 blur-sm flex items-center justify-between px-2"
              >
                <div className="w-2 h-2 rounded-full bg-white animate-ping" />
                <div className="w-2 h-2 rounded-full bg-white animate-ping" />
              </motion.div>
            </div>

            <div className="space-y-2">
              <h2 className="font-tech text-4xl font-black text-red-500 uppercase tracking-widest animate-bounce">
                CONTAINMENT BREACH!
              </h2>
              <p className="font-tech text-lg font-bold text-white tracking-widest uppercase">
                ORGANISMS ESCAPING // EVACUATE NOW!
              </p>
            </div>
          </div>
        )}

        {/* 4. RUN SEQUENCE */}
        {step === 'RUN_SEQUENCE' && (
          <div className="space-y-6 animate-[shake_0.1s_infinite]">
            <div className="inline-flex items-center justify-center p-4 rounded-full bg-red-950/80 border-4 border-red-500 shadow-[0_0_50px_rgba(239,68,68,0.9)]">
              <ShieldAlert className="w-12 h-12 text-red-400 animate-bounce" />
            </div>

            <div className="space-y-2">
              <h2 className="font-tech text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-white to-red-400 uppercase tracking-widest">
                RUN!
              </h2>
              <p className="text-xs text-red-300 tracking-wider">
                EMERGENCY CORRIDOR ROUTE ACTIVE // SECURITY DOORS CLOSING
              </p>
            </div>
          </div>
        )}

        {/* 5. SILENCE SEALED */}
        {step === 'SILENCE_SEALED' && (
          <div className="space-y-4 animate-[fadeIn_0.5s_ease-out]">
            <div className="w-12 h-12 mx-auto rounded-full bg-red-950 border-2 border-red-400 flex items-center justify-center">
              <Zap className="w-6 h-6 text-rose-300" />
            </div>
            <h3 className="font-tech text-2xl font-bold text-rose-400 tracking-[0.3em] uppercase">
              CONTAINMENT ZONE SEALED
            </h3>
            <p className="text-xs text-slate-400">BREACH ISOLATED // EMERGENCY EXIT SECURED</p>
          </div>
        )}

        {/* 6. SUMMARY REVEAL */}
        {step === 'SUMMARY_REVEAL' && (
          <GlassPanel
            title="ZONE 02 ESCAPE COMPLETE // PROBABILITY CHAMBER CLEAR"
            subtitle="FACILITY SECURITY CLEARANCE UPGRADED"
            badge={<StatusBadge status="ZONE 02 SEALED" variant="red" />}
            glowColor="red"
            className="w-full max-w-2xl text-center space-y-6 animate-[fadeIn_0.5s_ease-out]"
          >
            <div className="mx-auto w-20 h-20 rounded-full bg-red-950/70 border-2 border-red-400 flex items-center justify-center shadow-[0_0_40px_rgba(255,26,26,0.6)] animate-pulse">
              <Award className="w-10 h-10 text-rose-300" />
            </div>

            <div className="space-y-2">
              <h2 className="font-tech text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-300 via-white to-red-300 uppercase tracking-widest">
                LEVEL 02 COMPLETE!
              </h2>
              <p className="text-xs text-red-300 font-bold tracking-widest uppercase">
                LOCKS CLEARED: 2 / 5 // XP EARNED: +150 XP
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 text-left space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between border-b border-red-950 pb-2">
                <span className="text-slate-400">TOTAL PLAYER XP:</span>
                <span className="font-bold text-rose-400 font-code text-base">{state.player.totalXP} XP</span>
              </div>
              <p className="text-slate-300 leading-relaxed">
                You successfully deciphered the probability keycode (<strong className="text-red-300">B14</strong>), opened Lock 02, survived the biohazard containment breach, and sealed Zone 02 behind you.
              </p>
            </div>

            <div className="pt-2 flex justify-center">
              <FuturisticButton
                variant="primary"
                size="lg"
                onClick={onComplete}
                icon={<ArrowRight className="w-5 h-5" />}
              >
                PROCEED TO LEVEL 03: HYPOTHESIS ENGINE
              </FuturisticButton>
            </div>
          </GlassPanel>
        )}
      </div>
    </div>
  );
};
