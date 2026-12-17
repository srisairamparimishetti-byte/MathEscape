import React, { useState, useEffect } from 'react';
import { ShieldAlert, Cpu, Terminal, ArrowRight, Activity, AlertTriangle, Layers } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { GlassPanel } from '../ui/GlassPanel';
import { FuturisticButton } from '../ui/FuturisticButton';
import { StatusBadge } from '../ui/StatusBadge';
import { RookieVideoIntroScreen } from '../rookie/RookieVideoIntroScreen';
import { FacilityProtocolModal } from '../ui/FacilityProtocolModal';
import { SingleVideoCutsceneScreen } from '../ui/SingleVideoCutsceneScreen';

interface ExpertCinematicIntroProps {
  onComplete: () => void;
}

export const ExpertCinematicIntro: React.FC<ExpertCinematicIntroProps> = ({ onComplete }) => {
  const { state, setPhase, playSound } = useGame();
  const [stage, setStage] = useState<'video' | 'protocolModal' | 'acceptVideo' | 'introDone'>('protocolModal');

  const [bootStep, setBootStep] = useState<number>(0);
  const [showFacilityReveal, setShowFacilityReveal] = useState<boolean>(false);
  const [showBriefing, setShowBriefing] = useState<boolean>(false);

  if (stage === 'video') {
    return <RookieVideoIntroScreen onComplete={() => setStage('protocolModal')} />;
  }

  if (stage === 'protocolModal') {
    return (
      <FacilityProtocolModal
        facilityType="EXPERT"
        onAccept={() => {
          playSound('click');
          playSound('access_granted');
          setStage('acceptVideo');
        }}
        onReject={() => {
          playSound('click');
          playSound('access_denied');
          setPhase('LOBBY');
        }}
      />
    );
  }

  if (stage === 'acceptVideo') {
    return <SingleVideoCutsceneScreen src="/VIDEO-05.mp4" onComplete={onComplete} />;
  }

  useEffect(() => {
    playSound('alarm');
    playSound('facility_scan');

    const t1 = setTimeout(() => setBootStep(1), 700);   // INITIALIZING OMEGA FACILITY
    const t2 = setTimeout(() => setBootStep(2), 1400);  // MASTER ANALYST CLEARANCE
    const t3 = setTimeout(() => setBootStep(3), 2100);  // VERIFYING STATISTICAL ACCESS
    const t4 = setTimeout(() => setBootStep(4), 2800);  // ACCESS LEVEL: OMEGA
    const t5 = setTimeout(() => setBootStep(5), 3500);  // ACCESS GRANTED
    const t6 = setTimeout(() => {
      setShowFacilityReveal(true);
      playSound('access_granted');
    }, 4200);
    const t7 = setTimeout(() => {
      setShowBriefing(true);
    }, 5500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
      clearTimeout(t6);
      clearTimeout(t7);
    };
  }, [playSound]);

  const handleAcceptOmegaProtocol = () => {
    playSound('click');
    playSound('facility_scan');
    onComplete();
  };

  const bootMessages = [
    'EXPERT PROTOCOL // OMEGA INITIATION',
    'INITIALIZING OMEGA FACILITY...',
    'MASTER ANALYST CLEARANCE VERIFIED',
    'VERIFYING STATISTICAL ACCESS MATRIX...',
    'ACCESS LEVEL: OMEGA RESTRICTED',
    'ACCESS GRANTED // ENTER THE FINAL FACILITY'
  ];

  return (
    <div className="relative z-30 min-h-screen w-full flex flex-col justify-between items-center p-4 sm:p-6 select-none bg-[#030005] font-mono overflow-hidden">
      {/* Dark Crimson Ambient Backdrop & Scanlines */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(220,38,38,0.35)_0%,rgba(3,0,5,0.98)_80%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:100%_4px] pointer-events-none opacity-40 animate-[pulse_4s_infinite]" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-red-600/10 rounded-full blur-3xl animate-pulse" />
      </div>

      {/* Header Telemetry Bar */}
      <header className="relative z-20 w-full max-w-5xl flex items-center justify-between text-xs text-red-400 border-b border-red-500/20 pb-3">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
          <span className="font-tech text-xs font-bold tracking-widest text-slate-100 uppercase">
            STATISTICAL OMEGA FACILITY // EXPERT ENTRY
          </span>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-red-950/80 border border-red-500/30 text-xs text-red-300">
            <ShieldAlert className="w-3.5 h-3.5 text-red-400" />
            <span>ROLE:</span>
            <strong className="text-white font-tech">MASTER ANALYST</strong>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-[#050000]/80 border border-red-500/30 text-xs text-red-300">
            <span>PLAYER:</span>
            <strong className="text-white">{state.player.name}</strong>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="relative z-10 my-auto max-w-2xl w-full text-center">
        {!showFacilityReveal ? (
          /* Stage 1: Terminal Boot & Access sequence */
          <div className="space-y-6 py-8 animate-[fadeIn_0.4s_ease-out]">
            <div className="mx-auto w-24 h-24 rounded-full bg-red-950/90 border-2 border-red-500 flex items-center justify-center shadow-[0_0_50px_rgba(220,38,38,0.7)] animate-pulse">
              <Terminal className="w-12 h-12 text-red-400" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-tech text-red-400 font-bold tracking-[0.3em] block uppercase">
                SECURITY LEVEL: OMEGA
              </span>
              <h1 className="font-tech text-3xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-white to-red-600 uppercase tracking-widest drop-shadow-[0_0_20px_rgba(220,38,38,0.5)]">
                EXPERT PROTOCOL
              </h1>
            </div>

            {/* Terminal Boot Lines */}
            <div className="max-w-md mx-auto p-4 rounded-xl bg-[#050000]/95 border border-red-500/40 font-mono text-xs text-left space-y-2 shadow-2xl">
              <div className="flex items-center gap-2 text-red-400 font-bold border-b border-red-900/50 pb-1 font-tech">
                <Activity className="w-4 h-4 text-red-400 animate-spin" />
                <span>OMEGA CORE SEQUENCE LOG:</span>
              </div>
              {bootMessages.slice(0, bootStep + 1).map((msg, i) => (
                <div key={i} className={`flex items-center gap-2 ${i === bootStep ? 'text-white font-bold' : 'text-slate-400'}`}>
                  <span className="text-red-500">❯</span>
                  <span>{msg}</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Stage 2: Omega Core Facility Reveal & Briefing */
          <GlassPanel
            title="STATISTICAL OMEGA FACILITY // EXPERT BRIEFING"
            subtitle="FINAL FACILITY CLEARANCE APPROVED"
            badge={<StatusBadge status="EXPERT" variant="red" />}
            glowColor="red"
            className="space-y-6 text-center animate-[fadeIn_0.6s_ease-out]"
          >
            {/* Rotating Central Omega Core Structure */}
            <div className="relative mx-auto w-32 h-32 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-red-500/60 animate-[spin_10s_linear_infinite]" />
              <div className="absolute inset-2 rounded-full border border-red-400/40 animate-[spin_15s_linear_infinite_reverse]" />
              <div className="w-24 h-24 rounded-full bg-red-950/90 border-2 border-red-500 flex flex-col items-center justify-center shadow-[0_0_60px_rgba(220,38,38,0.8)]">
                <Cpu className="w-8 h-8 text-red-300 animate-pulse" />
                <span className="text-[10px] font-tech font-bold text-white tracking-widest mt-1">OMEGA CORE</span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-center gap-2">
                <AlertTriangle className="w-4 h-4 text-red-400" />
                <span className="text-xs font-tech text-red-400 font-bold tracking-widest uppercase">
                  MASTER ANALYST DETECTED // FINAL PROTOCOL ACTIVATED
                </span>
              </div>
              <h2 className="font-tech text-3xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-white to-red-500 uppercase tracking-widest">
                STATISTICAL OMEGA FACILITY
              </h2>
              <p className="text-xs text-slate-300 max-w-lg mx-auto">
                PREVIOUS FACILITIES COMPLETED (ROOKIE, INTERMEDIATE, ADVANCED) // FINAL FACILITY ACCESS GRANTED.
              </p>
            </div>

            {/* Holographic Briefing Block */}
            <div className="p-5 rounded-2xl bg-[#050000]/95 border border-red-500/40 text-left font-mono text-xs space-y-4 shadow-2xl">
              <div className="flex items-center justify-between border-b border-red-900/60 pb-2">
                <span className="text-red-400 font-tech font-bold uppercase tracking-wider">OMEGA MISSION BRIEFING</span>
                <span className="text-rose-400 text-[11px] font-mono">STATUS: ACTIVE</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
                <div className="p-2.5 rounded bg-red-950/40 border border-red-500/30">
                  <span className="text-[10px] text-slate-400 block">LEVELS</span>
                  <strong className="text-white font-tech text-sm">4</strong>
                </div>
                <div className="p-2.5 rounded bg-red-950/40 border border-red-500/30">
                  <span className="text-[10px] text-slate-400 block">LOCKS</span>
                  <strong className="text-white font-tech text-sm">5</strong>
                </div>
                <div className="p-2.5 rounded bg-red-950/40 border border-red-500/30">
                  <span className="text-[10px] text-slate-400 block">ROLE</span>
                  <strong className="text-red-300 font-tech text-xs truncate block">MASTER ANALYST</strong>
                </div>
                <div className="p-2.5 rounded bg-red-950/40 border border-red-500/30">
                  <span className="text-[10px] text-slate-400 block">TARGET</span>
                  <strong className="text-red-300 font-tech text-xs truncate block">OMEGA EXIT</strong>
                </div>
              </div>

              <div className="p-3 rounded-lg bg-red-950/30 border border-red-500/30 text-slate-200 text-xs space-y-1.5">
                <div className="font-tech font-bold text-red-400 uppercase flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-red-400" /> OBJECTIVE & OPERATIONAL RULES:
                </div>
                <ul className="list-disc list-inside space-y-1 text-[11px] text-slate-300">
                  <li>Solve complex statistical challenges across 4 facility levels.</li>
                  <li>Generate encrypted code fragments from solved equations.</li>
                  <li>Combine code fragments into master security ciphers.</li>
                  <li>Unlock 5 heavy security gates to breach the final Omega Exit.</li>
                </ul>
              </div>

              <div className="text-center text-red-400 font-tech font-bold text-xs uppercase tracking-widest border-t border-red-900/50 pt-2">
                "ONLY THE FINAL ANALYST MAY ESCAPE."
              </div>
            </div>

            {showBriefing && (
              <div className="pt-2 flex justify-center animate-[fadeIn_0.4s_ease-out]">
                <FuturisticButton
                  variant="danger"
                  size="lg"
                  onClick={handleAcceptOmegaProtocol}
                  icon={<ArrowRight className="w-5 h-5" />}
                >
                  ACCEPT OMEGA PROTOCOL
                </FuturisticButton>
              </div>
            )}
          </GlassPanel>
        )}
      </main>

      {/* Footer */}
      <footer className="relative z-20 w-full max-w-5xl flex items-center justify-between text-[11px] text-slate-500 border-t border-red-500/10 pt-3">
        <div>STATISTICAL OMEGA FACILITY // SECTOR 04</div>
        <div className="text-red-400 font-bold uppercase tracking-widest">EXPERT MODE INITIALIZED</div>
        <div>STATUS // ACCESS GRANTED</div>
      </footer>
    </div>
  );
};
