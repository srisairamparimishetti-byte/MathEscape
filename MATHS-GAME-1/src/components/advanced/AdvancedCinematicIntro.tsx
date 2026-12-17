import React, { useState, useEffect } from 'react';
import { Cpu, ShieldCheck, ArrowRight, ArrowLeft, Activity, Layers, Zap } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { GlassPanel } from '../ui/GlassPanel';
import { FuturisticButton } from '../ui/FuturisticButton';
import { StatusBadge } from '../ui/StatusBadge';
import { RookieVideoIntroScreen } from '../rookie/RookieVideoIntroScreen';
import { FacilityProtocolModal } from '../ui/FacilityProtocolModal';
import { SingleVideoCutsceneScreen } from '../ui/SingleVideoCutsceneScreen';

interface AdvancedCinematicIntroProps {
  onComplete: () => void;
}

export const AdvancedCinematicIntro: React.FC<AdvancedCinematicIntroProps> = ({ onComplete }) => {
  const { state, setPhase, resetMission, playSound } = useGame();
  const [stage, setStage] = useState<'video' | 'protocolModal' | 'acceptVideo' | 'introDone'>('protocolModal');

  const [step, setStep] = useState<number>(0);
  const [isIntroDone, setIsIntroDone] = useState<boolean>(false);
  const [isDeclined, setIsDeclined] = useState<boolean>(false);

  if (stage === 'video') {
    return <RookieVideoIntroScreen onComplete={() => setStage('protocolModal')} />;
  }

  if (stage === 'protocolModal') {
    return (
      <FacilityProtocolModal
        facilityType="ADVANCED"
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

  // Black screen boot sequence
  useEffect(() => {
    playSound('facility_scan');
    const t1 = setTimeout(() => setStep(1), 700);
    const t2 = setTimeout(() => setStep(2), 1500);
    const t3 = setTimeout(() => setStep(3), 2300);
    const t4 = setTimeout(() => setStep(4), 3100);
    const t5 = setTimeout(() => {
      setIsIntroDone(true);
      playSound('access_granted');
    }, 3900);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
    };
  }, [playSound]);

  const handleAccept = () => {
    playSound('click');
    playSound('facility_scan');
    onComplete();
  };

  const handleDecline = () => {
    playSound('click');
    setIsDeclined(true);
  };

  if (!isIntroDone) {
    return (
      <div className="relative z-20 min-h-screen w-full flex flex-col items-center justify-center p-6 select-none bg-black font-mono text-center">
        <div className="space-y-4 max-w-lg">
          <div className="text-red-400 font-tech font-bold text-xs tracking-[0.4em] uppercase animate-pulse">
            ADVANCED PROTOCOL // INITIALIZING
          </div>

          {step >= 1 && (
            <h1 className="font-tech text-3xl sm:text-4xl font-black text-white uppercase tracking-widest animate-[fadeIn_0.3s_ease-out]">
              STATISTICAL INTELLIGENCE DIVISION
            </h1>
          )}

          {step >= 2 && (
            <div className="p-3 rounded-xl bg-red-950/80 border border-red-500/40 text-red-300 font-tech text-sm font-bold tracking-widest uppercase animate-[fadeIn_0.3s_ease-out]">
              ANALYST CLEARANCE REQUIRED
            </div>
          )}

          {step >= 3 && (
            <div className="text-xs text-slate-400 font-mono tracking-wider animate-[fadeIn_0.3s_ease-out]">
              IDENTITY VERIFIED // <strong className="text-white">{state.player.name.toUpperCase()}</strong>
            </div>
          )}

          {step >= 4 && (
            <div className="text-rose-400 font-tech text-base font-bold tracking-widest uppercase animate-bounce">
              ACCESS GRANTED ➔
            </div>
          )}
        </div>
      </div>
    );
  }

  if (isDeclined) {
    return (
      <div className="relative z-20 min-h-screen w-full flex flex-col items-center justify-center p-6 select-none bg-[#050000] font-mono text-center">
        <GlassPanel
          title="MISSION SUSPENDED"
          subtitle="ADVANCED PROTOCOL REMAINS AVAILABLE"
          glowColor="red"
          className="w-full max-w-md space-y-6"
        >
          <p className="text-xs text-slate-300">
            ADVANCED PROTOCOL SUSPENDED. YOU MAY RE-ENTER THE STATISTICAL INTELLIGENCE DIVISION AT ANY TIME.
          </p>

          <div className="flex justify-center">
            <FuturisticButton
              variant="outline"
              size="md"
              onClick={() => { playSound('click'); resetMission(); }}
              icon={<ArrowLeft className="w-4 h-4" />}
            >
              RETURN TO MISSION CORE
            </FuturisticButton>
          </div>
        </GlassPanel>
      </div>
    );
  }

  return (
    <div className="relative z-10 min-h-screen w-full flex flex-col justify-between items-center p-4 sm:p-6 select-none bg-[#050000] font-mono">
      {/* Background Glow FX */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(124,58,237,0.45)_0%,rgba(5,0,0,0.98)_85%)]" />
      </div>

      {/* Telemetry Header */}
      <header className="relative z-20 w-full max-w-5xl flex items-center justify-between text-xs text-red-400 border-b border-red-500/20 pb-3">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-red-400 animate-ping" />
          <span className="font-tech text-xs font-bold tracking-widest text-slate-200 uppercase">
            STATISTICAL INTELLIGENCE DIVISION // ENTRY CLEARANCE
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3 py-1 rounded bg-red-950/80 border border-red-500/30 text-red-300 font-bold">
            SECURITY: HIGH
          </div>
        </div>
      </header>

      {/* Main Chamber Screen */}
      <main className="relative z-10 my-auto max-w-2xl w-full">
        <GlassPanel
          title="ADVANCED PROTOCOL // STATISTICAL INTELLIGENCE DIVISION"
          subtitle="ANALYST III CLEARANCE VERIFIED"
          badge={<StatusBadge status="FACILITY ACTIVE" variant="violet" />}
          glowColor="red"
          className="text-center space-y-6 animate-[fadeIn_0.5s_ease-out]"
        >
          {/* Central Core Visual Indicator */}
          <div className="mx-auto w-20 h-20 rounded-full bg-red-950 border-2 border-red-400 flex items-center justify-center shadow-[0_0_40px_rgba(255,26,26,0.6)] animate-pulse">
            <Cpu className="w-10 h-10 text-red-300" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-tech text-red-400 font-bold tracking-widest uppercase block">
              ANALYST III // ADVANCED STATISTICAL INTELLIGENCE
            </span>
            <h2 className="font-tech text-3xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-300 via-white to-fuchsia-300 uppercase tracking-widest">
              STATISTICAL INTELLIGENCE
            </h2>
            <p className="text-xs italic text-red-300 font-sans">
              "Your previous training is insufficient. Reasoning must now become precision."
            </p>
          </div>

          {/* Mission Briefing Card */}
          <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 text-left space-y-3">
            <div className="flex justify-between items-center border-b border-red-950 pb-2 text-red-400 font-tech font-bold text-xs">
              <span className="flex items-center gap-1.5"><Activity className="w-4 h-4 text-red-400" /> MISSION BRIEFING</span>
              <span className="text-rose-400 flex items-center gap-1">
                <ShieldCheck className="w-4 h-4" /> CLEARANCE LEVEL: ANALYST III
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Each challenge generates information. Information becomes code. Code unlocks security systems. Final objective: ESCAPE THE INTELLIGENCE DIVISION.
            </p>

            <div className="grid grid-cols-3 gap-2 text-center text-[11px] font-mono">
              <div className="p-2 rounded bg-red-950/40 border border-red-500/30 text-red-300 flex items-center justify-center gap-1">
                <Layers className="w-3.5 h-3.5 text-red-400" /> 4 LEVELS
              </div>
              <div className="p-2 rounded bg-red-950/40 border border-red-500/30 text-red-300 flex items-center justify-center gap-1">
                <Zap className="w-3.5 h-3.5 text-amber-400" /> 5 LOCKS
              </div>
              <div className="p-2 rounded bg-red-950/40 border border-red-500/30 text-slate-200">
                THREAT: HIGH
              </div>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <FuturisticButton
              variant="violet"
              size="lg"
              onClick={handleAccept}
              icon={<ArrowRight className="w-5 h-5" />}
            >
              ACCEPT MISSION
            </FuturisticButton>

            <FuturisticButton
              variant="outline"
              size="md"
              onClick={handleDecline}
              icon={<ArrowLeft className="w-4 h-4" />}
            >
              DECLINE
            </FuturisticButton>
          </div>
        </GlassPanel>
      </main>

      {/* Footer */}
      <footer className="relative z-20 w-full max-w-5xl flex items-center justify-between text-[11px] text-slate-500 border-t border-red-500/10 pt-3">
        <div>STATISTICAL INTELLIGENCE DIVISION // SECTOR 03</div>
        <div className="text-red-400 font-bold uppercase">"ADVANCED PROTOCOL"</div>
        <div>STATUS // READY</div>
      </footer>
    </div>
  );
};
