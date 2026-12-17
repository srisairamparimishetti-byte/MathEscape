import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, ArrowRight, CheckCircle2, Terminal } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { GlassPanel } from '../ui/GlassPanel';
import { FuturisticButton } from '../ui/FuturisticButton';
import { StatusBadge } from '../ui/StatusBadge';
import { RookieVideoIntroScreen } from '../rookie/RookieVideoIntroScreen';
import { FacilityProtocolModal } from '../ui/FacilityProtocolModal';
import { SingleVideoCutsceneScreen } from '../ui/SingleVideoCutsceneScreen';

interface IntermediateCinematicIntroProps {
  onComplete: () => void;
}

export const IntermediateCinematicIntro: React.FC<IntermediateCinematicIntroProps> = ({ onComplete }) => {
  const { state, setPhase, playSound } = useGame();
  const [step, setStep] = useState<'video' | 'protocolModal' | 'acceptVideo' | 'INIT' | 'REVEAL' | 'BRIEFING' | 'TEASER'>('protocolModal');

  if (step === 'video') {
    return <RookieVideoIntroScreen onComplete={() => setStep('protocolModal')} />;
  }

  if (step === 'protocolModal') {
    return (
      <FacilityProtocolModal
        facilityType="INTERMEDIATE"
        onAccept={() => {
          playSound('click');
          playSound('access_granted');
          setStep('acceptVideo');
        }}
        onReject={() => {
          playSound('click');
          playSound('access_denied');
          setPhase('LOBBY');
        }}
      />
    );
  }

  if (step === 'acceptVideo') {
    return <SingleVideoCutsceneScreen src="/VIDEO-05.mp4" onComplete={onComplete} />;
  }

  useEffect(() => {
    playSound('facility_scan');

    const t1 = setTimeout(() => {
      setStep('REVEAL');
      playSound('lock_tick');
    }, 2200);

    const t2 = setTimeout(() => {
      setStep('BRIEFING');
      playSound('access_granted');
    }, 4800);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [playSound]);

  const handleAcceptProtocol = () => {
    playSound('click');
    playSound('access_granted');
    setStep('TEASER');
  };

  const handleProceedToLevel1 = () => {
    playSound('click');
    onComplete();
  };

  return (
    <div className="relative z-20 min-h-screen w-full flex items-center justify-center p-4 select-none bg-[#050000] font-mono overflow-hidden">
      {/* Industrial Background Atmospheric FX */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(153,27,27,0.4)_0%,rgba(5,0,0,0.98)_85%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,26,26,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,26,26,0.05)_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      </div>

      <AnimatePresence mode="wait">
        {step === 'INIT' && (
          <motion.div
            key="init"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-center space-y-4 max-w-lg"
          >
            <div className="mx-auto w-16 h-16 rounded-full bg-red-950 border-2 border-red-400 flex items-center justify-center animate-pulse shadow-[0_0_30px_rgba(255,26,26,0.6)]">
              <Cpu className="w-8 h-8 text-red-300" />
            </div>
            <span className="text-xs font-tech text-red-400 block tracking-[0.4em] uppercase">
              INTERMEDIATE PROTOCOL // SYSTEM INITIALIZATION
            </span>
            <h1 className="font-tech text-3xl font-black text-white uppercase tracking-widest">
              STATISTICAL OPERATIONS FACILITY
            </h1>
            <div className="p-3 rounded-xl bg-[#050000]/80 border border-red-500/30 text-xs text-red-300 font-code">
              ACCESS LEVEL: ANALYST II // IDENTIFICATION: {state.player.name.toUpperCase()}
            </div>
          </motion.div>
        )}

        {step === 'REVEAL' && (
          <motion.div
            key="reveal"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="text-center space-y-6 max-w-xl"
          >
            <div className="p-4 rounded-2xl bg-red-950/60 border-2 border-red-400/50 space-y-3 shadow-[0_0_50px_rgba(255,26,26,0.4)]">
              <span className="text-xs font-tech text-rose-400 font-bold tracking-widest block uppercase">
                ROOKIE TRAINING: COMPLETE ✓
              </span>
              <h2 className="font-tech text-2xl md:text-3xl font-black text-white uppercase tracking-wider">
                ANALYST STATUS: UPGRADED
              </h2>
              <p className="text-xs text-red-200">
                WELCOME TO STATISTICAL OPERATIONS. YOUR PREVIOUS TRAINING WILL NOT BE ENOUGH.
              </p>
            </div>
          </motion.div>
        )}

        {step === 'BRIEFING' && (
          <motion.div
            key="briefing"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="w-full max-w-2xl"
          >
            <GlassPanel
              title="INTERMEDIATE PROTOCOL BRIEFING // ANALYST II"
              subtitle="STATISTICAL OPERATIONS FACILITY OPERATIONAL RULES"
              badge={<StatusBadge status="MODERATE SECURITY" variant="red" />}
              glowColor="red"
              className="space-y-6 text-left"
            >
              <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 text-xs text-red-200 space-y-3">
                <div className="flex items-center gap-2 text-red-400 font-tech font-bold border-b border-red-950 pb-2">
                  <Terminal className="w-4 h-4" /> FACILITY PROTOCOL MANDATES:
                </div>
                <ol className="list-decimal list-inside space-y-1.5 text-slate-300 font-mono text-[11px]">
                  <li>Solve advanced industrial statistical challenges.</li>
                  <li>Answers generate encrypted telemetry access fragments.</li>
                  <li>Multi-variable fragments must be mathematically combined.</li>
                  <li>Physical security locks permit a maximum of 2 attempts.</li>
                  <li>Incorrect analysis triggers facility security escalation.</li>
                  <li>Complete all four levels of the operations facility.</li>
                  <li>Escape through the final Lock 05 security gate.</li>
                </ol>
              </div>

              <div className="flex justify-center pt-2">
                <FuturisticButton
                  variant="primary"
                  size="lg"
                  onClick={handleAcceptProtocol}
                  icon={<CheckCircle2 className="w-5 h-5" />}
                >
                  ACCEPT PROTOCOL
                </FuturisticButton>
              </div>
            </GlassPanel>
          </motion.div>
        )}

        {step === 'TEASER' && (
          <motion.div
            key="teaser"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-2xl text-center space-y-6"
          >
            <GlassPanel
              title="INTERMEDIATE FACILITY SECTORS"
              subtitle="PROTOCOL ACCEPTED // SECURITY LEVEL: ANALYST II"
              badge={<StatusBadge status="LEVEL 01 ACTIVE" variant="red" />}
              glowColor="red"
              className="space-y-6"
            >
              <div className="space-y-2">
                <span className="text-xs font-tech text-red-400 font-bold tracking-widest block uppercase">
                  INTERMEDIATE LEVEL 01
                </span>
                <h2 className="font-tech text-3xl font-black text-white uppercase tracking-widest">
                  STATISTICAL OPERATIONS
                </h2>
                <p className="text-xs italic text-red-300 font-sans">
                  "THE FACILITY HAS BEGUN ANALYZING YOU."
                </p>
              </div>

              {/* Levels Roadmap */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono text-left">
                <div className="p-3.5 rounded-xl bg-red-950/70 border-2 border-red-400 font-bold text-white flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-red-300 block">LEVEL 01</span>
                    <span>STATISTICAL OPERATIONS</span>
                  </div>
                  <span className="text-red-400 font-tech">ACTIVE</span>
                </div>

                <div className="p-3.5 rounded-xl bg-[#050000]/60 border border-red-950 text-slate-500 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] block">LEVEL 02</span>
                    <span>PROBABILITY NETWORK</span>
                  </div>
                  <span className="text-slate-600 font-tech">LOCKED</span>
                </div>

                <div className="p-3.5 rounded-xl bg-[#050000]/60 border border-red-950 text-slate-500 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] block">LEVEL 03</span>
                    <span>INFERENCE DIVISION</span>
                  </div>
                  <span className="text-slate-600 font-tech">LOCKED</span>
                </div>

                <div className="p-3.5 rounded-xl bg-[#050000]/60 border border-red-950 text-slate-500 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] block">LEVEL 04</span>
                    <span>ADVANCED ANALYSIS CORE</span>
                  </div>
                  <span className="text-slate-600 font-tech">LOCKED</span>
                </div>
              </div>

              <div className="pt-2 flex justify-center">
                <FuturisticButton
                  variant="primary"
                  size="lg"
                  onClick={handleProceedToLevel1}
                  icon={<ArrowRight className="w-5 h-5" />}
                >
                  PROCEED TO STATISTICAL OPERATIONS ➔
                </FuturisticButton>
              </div>
            </GlassPanel>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
