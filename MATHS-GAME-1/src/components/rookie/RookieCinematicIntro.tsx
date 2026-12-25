import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Cpu, ShieldAlert, CheckCircle2, ChevronRight, AlertTriangle } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { RookieRoomEnvironment } from './RookieRoomEnvironment';
import { DocumentChit } from './DocumentChit';
import { RookieLevel1Placeholder } from './RookieLevel1Placeholder';
import { RookieVideoIntroScreen } from './RookieVideoIntroScreen';
import { FacilityProtocolModal } from '../ui/FacilityProtocolModal';
import { SingleVideoCutsceneScreen } from '../ui/SingleVideoCutsceneScreen';
import { FuturisticButton } from '../ui/FuturisticButton';

type CinematicStage =
  | 'video'
  | 'protocolModal'
  | 'acceptVideo'
  | 'boot'
  | 'arrival'
  | 'doorSlam'
  | 'doorDisappeared'
  | 'paper1Spawned'
  | 'paper1Open'
  | 'challengeDeclined'
  | 'paper1Accepted'
  | 'paper2Spawned'
  | 'paper2Open'
  | 'teaser'
  | 'levelReady';

export const RookieCinematicIntro: React.FC = () => {
  const { state, startLevel, setPhase, playSound } = useGame();
  const [stage, setStage] = useState<CinematicStage>('video');
  const [bootTextIndex, setBootTextIndex] = useState(0);

  const bootLogs = [
    'ROOKIE PROTOCOL',
    'INITIALIZING...',
    'MATHRIFT TRAINING FACILITY',
    'ACCESS GRANTED'
  ];

  // Stage 0: Boot sequence terminal text
  useEffect(() => {
    if (stage !== 'boot') return;
    playSound('facility_scan');
    const bootTimer = setInterval(() => {
      setBootTextIndex((prev) => {
        if (prev < bootLogs.length - 1) return prev + 1;
        clearInterval(bootTimer);
        setTimeout(() => setStage('arrival'), 600);
        return prev;
      });
    }, 450);

    return () => clearInterval(bootTimer);
  }, [stage, playSound]);

  // Stage 1 -> Stage 2 -> Stage 3 Timed Progression
  useEffect(() => {
    if (stage === 'arrival') {
      const t1 = setTimeout(() => {
        playSound('alarm');
        playSound('lock_tick');
        setStage('doorSlam');
      }, 1500);
      return () => clearTimeout(t1);
    }

    if (stage === 'doorSlam') {
      const t2 = setTimeout(() => {
        setStage('doorDisappeared');
      }, 2000);
      return () => clearTimeout(t2);
    }

    if (stage === 'doorDisappeared') {
      const t3 = setTimeout(() => {
        playSound('click');
        setStage('paper1Spawned');
      }, 1200);
      return () => clearTimeout(t3);
    }
  }, [stage]);

  const handlePaper1Accept = () => {
    playSound('access_granted');
    setStage('paper1Accepted');
    setTimeout(() => {
      playSound('click');
      setStage('paper2Spawned');
    }, 1200);
  };

  const handlePaper1Decline = () => {
    playSound('access_denied');
    setStage('challengeDeclined');
  };

  const handlePaper2Accept = () => {
    playSound('access_granted');
    setStage('teaser');
  };

  const handleEnterLevel1 = () => {
    playSound('click');
    playSound('facility_scan');
    startLevel(1);
    setPhase('PUZZLE');
  };

  const handleReplayIntro = () => {
    setBootTextIndex(0);
    setStage('boot');
  };

  if (stage === 'video') {
    return <RookieVideoIntroScreen onComplete={() => setStage('protocolModal')} />;
  }

  if (stage === 'protocolModal') {
    return (
      <FacilityProtocolModal
        facilityType="ROOKIE"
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
    return (
      <SingleVideoCutsceneScreen
        src="/VIDEO-05.mp4"
        onComplete={() => {
          startLevel(1);
          setPhase('PUZZLE');
        }}
      />
    );
  }

  if (stage === 'levelReady') {
    return <RookieLevel1Placeholder onReplayIntro={handleReplayIntro} />;
  }

  return (
    <RookieRoomEnvironment
      isDoorSlammed={stage === 'doorSlam'}
      isDoorDisappeared={stage === 'doorDisappeared' || stage === 'paper1Spawned' || stage === 'paper1Open' || stage === 'challengeDeclined' || stage === 'paper1Accepted' || stage === 'paper2Spawned' || stage === 'paper2Open' || stage === 'teaser'}
      isFlickering={stage === 'doorSlam'}
    >
      {/* 1. CINEMATIC TOP HUD */}
      <header className="w-full flex items-center justify-between font-mono text-xs text-red-400 border-b border-red-900/30 p-4 backdrop-blur-xs">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
          <span className="font-tech font-bold tracking-widest text-red-200">
            ROOKIE FACILITY // SECTOR ALPHA
          </span>
        </div>
        <div className="flex items-center gap-2 text-red-400/80">
          <ShieldAlert className="w-4 h-4 text-red-500 animate-pulse" />
          <span>OPERATOR: <span className="text-red-300 font-bold">{state.player.name.toUpperCase()}</span></span>
        </div>
      </header>

      {/* 2. STAGE SPECIFIC CINEMATIC CONTENT */}
      <main className="flex-1 flex flex-col items-center justify-center p-4 max-w-2xl mx-auto w-full text-center my-auto">
        {/* STAGE 0: TERMINAL BOOT BLACK SCREEN */}
        {stage === 'boot' && (
          <div className="space-y-4 font-code text-red-400 p-8 rounded-2xl bg-black/95 border border-red-600/40 shadow-[0_0_50px_rgba(255,26,26,0.4)] animate-[fadeIn_0.3s_ease-out]">
            <Cpu className="w-12 h-12 text-red-500 mx-auto animate-spin" />
            <div className="space-y-2 text-lg md:text-xl font-bold">
              {bootLogs.slice(0, bootTextIndex + 1).map((log, i) => (
                <p key={i} className="animate-pulse">{log}</p>
              ))}
            </div>
          </div>
        )}

        {/* STAGE 1: ARRIVAL */}
        {stage === 'arrival' && (
          <div className="p-6 rounded-2xl bg-[#120000]/90 border border-red-600/40 text-red-200 font-mono text-sm space-y-2 shadow-[0_0_40px_rgba(255,26,26,0.3)] animate-[fadeIn_0.5s_ease-out]">
            <div className="font-tech text-base font-bold text-red-100 uppercase tracking-wider">
              ENTERED SECTOR ALPHA TELEMETRY CHAMBER
            </div>
            <p className="text-xs text-red-300/80">
              Overhead lighting online. Examining facility environment...
            </p>
          </div>
        )}

        {/* STAGE 2: DOOR SLAM */}
        {stage === 'doorSlam' && (
          <div className="p-6 rounded-2xl bg-red-950/90 border-2 border-red-500 text-red-300 font-mono text-sm space-y-2 shadow-[0_0_50px_rgba(255,26,26,0.8)] animate-[bounce_0.2s_ease-out]">
            <AlertTriangle className="w-10 h-10 text-red-500 mx-auto animate-ping" />
            <div className="font-tech text-lg font-black text-red-200 uppercase tracking-widest">
              WARNING: AIRLOCK DOOR SLAMMED SHUT
            </div>
            <p className="text-xs text-red-300">
              SECURITY LOCKOUT ENGAGED // HYDRAULIC PRESSURE SEALS CLOSED
            </p>
          </div>
        )}

        {/* STAGE 3: DOOR DISAPPEARED & SILENCE */}
        {stage === 'doorDisappeared' && (
          <div className="p-6 rounded-2xl bg-[#080000]/90 border border-red-500/40 text-red-300 font-mono text-sm space-y-2 shadow-[0_0_40px_rgba(255,26,26,0.4)] animate-[fadeIn_0.3s_ease-out]">
            <div className="font-tech text-base font-bold text-red-400 uppercase tracking-wider">
              NO EXIT DETECTED // ENTRANCE DISAPPEARED
            </div>
            <p className="text-xs text-red-300/80">
              System Message Detected... Scanning chamber floor for clues.
            </p>
          </div>
        )}

        {/* STAGE 4: PAPER CHIT 1 (ESCAPE PROTOCOL) */}
        {(stage === 'paper1Spawned' || stage === 'paper1Open' || stage === 'challengeDeclined' || stage === 'paper1Accepted') && (
          <DocumentChit
            title="ESCAPE PROTOCOL INITIATED"
            documentNumber="DOC #01"
            isOpen={stage === 'paper1Open' || stage === 'challengeDeclined'}
            onInteract={() => setStage('paper1Open')}
          >
            <div className="space-y-4">
              <div className="p-3 rounded-lg bg-red-950/60 border border-red-500/40 text-red-300 font-tech font-bold text-sm tracking-wider uppercase text-center">
                ESCAPE PROTOCOL INITIATED
              </div>

              <div className="space-y-2 text-red-100 text-xs sm:text-sm">
                <p>You are trapped inside the facility.</p>
                <p>To escape, you must solve linear algebra puzzles.</p>
                <p>Your answers will become access codes.</p>
                <p>Every level contains multiple security challenges.</p>
                <p>Some codes will be combined.</p>
                <p className="text-red-400 font-bold">Wrong codes will consume your attempts.</p>
                <p className="text-red-300 font-bold text-sm pt-2">Do you accept the challenge?</p>
              </div>

              {stage === 'challengeDeclined' && (
                <div className="p-3 rounded bg-red-950/80 border border-red-500/60 text-red-300 text-xs text-center font-bold animate-[bounce_0.2s_ease-out]">
                  CHALLENGE DECLINED // FACILITY EXIT REMAINS LOCKED
                </div>
              )}

              <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                <FuturisticButton variant="danger" size="md" onClick={handlePaper1Decline}>
                  NO
                </FuturisticButton>
                <FuturisticButton variant="primary" size="md" onClick={handlePaper1Accept}>
                  {stage === 'challengeDeclined' ? 'ACCEPT CHALLENGE' : 'YES'}
                </FuturisticButton>
              </div>
            </div>
          </DocumentChit>
        )}

        {/* STAGE 5: PAPER CHIT 2 (ROOKIE RULES) */}
        {(stage === 'paper2Spawned' || stage === 'paper2Open') && (
          <DocumentChit
            title="ROOKIE PROTOCOL RULES"
            documentNumber="DOC #02"
            isOpen={stage === 'paper2Open'}
            onInteract={() => setStage('paper2Open')}
          >
            <div className="space-y-4">
              <div className="p-3 rounded-lg bg-red-950/60 border border-red-500/40 text-red-300 font-tech font-bold text-sm tracking-wider uppercase text-center">
                ROOKIE PROTOCOL // 4 LEVELS // 5 LOCKS
              </div>

              <div className="space-y-2 text-red-100 text-xs sm:text-sm">
                <p>Solve every linear algebra challenge.</p>
                <p>Each correct answer generates a code.</p>
                <p>Remember your codes. Combine them when instructed.</p>
                <p>You have limited attempts at security locks.</p>
                <p className="text-red-400 font-bold">Escape before the facility seals permanently.</p>
              </div>

              <div className="pt-2 flex justify-center">
                <FuturisticButton variant="primary" size="lg" onClick={handlePaper2Accept} icon={<CheckCircle2 className="w-5 h-5" />}>
                  MISSION ACCEPTED
                </FuturisticButton>
              </div>
            </div>
          </DocumentChit>
        )}

        {/* STAGE 6: LEVEL 1 TEASER */}
        {stage === 'teaser' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="p-6 sm:p-8 rounded-2xl bg-[#0f0000]/95 border-2 border-red-500 text-center space-y-6 shadow-[0_0_50px_rgba(255,26,26,0.5)]"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/80 border border-red-500/40 text-red-400 text-xs font-mono tracking-widest uppercase">
              <CheckCircle2 className="w-4 h-4 text-red-400" /> ROOKIE PROTOCOL INITIALIZED
            </div>

            <div>
              <h2 className="font-tech text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-white to-rose-400 uppercase tracking-widest">
                LEVEL 01: CENTRAL TENDENCY
              </h2>
              <p className="font-mono text-xs text-red-300 font-bold uppercase tracking-widest mt-1">
                CONCEPTS: MEAN & MEDIAN
              </p>
            </div>

            <div className="p-4 rounded-xl bg-black/80 border border-red-900/40 text-xs font-mono text-red-200 space-y-2 text-left">
              <span className="text-red-400 font-bold font-tech block uppercase">LINEAR ALGEBRA CHALLENGE READY:</span>
              <p>
                Telemetry sensor pressure readings captured. Compute arithmetic mean and median values to decrypt the magnetic door keycode.
              </p>
            </div>

            <div className="flex justify-center pt-2">
              <FuturisticButton variant="primary" size="lg" onClick={handleEnterLevel1} icon={<ChevronRight className="w-5 h-5" />}>
                ENTER LEVEL 01
              </FuturisticButton>
            </div>
          </motion.div>
        )}
      </main>

      {/* 3. ATMOSPHERIC BOTTOM HUD */}
      <footer className="w-full flex items-center justify-between font-mono text-[11px] text-red-400/60 border-t border-red-900/30 p-4 backdrop-blur-xs">
        <div>FACILITY // SECTOR ALPHA</div>
        <div className="text-red-500 font-bold uppercase">"MATHRIFT ESCAPE PROTOCOL"</div>
        <div>CONTAINMENT // ACTIVE</div>
      </footer>
    </RookieRoomEnvironment>
  );
};
