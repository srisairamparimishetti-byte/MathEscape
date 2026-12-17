import React from 'react';
import { ShieldCheck, User, Zap, RefreshCw, ArrowLeft } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { GlassPanel } from '../ui/GlassPanel';
import { FuturisticButton } from '../ui/FuturisticButton';
import { StatusBadge } from '../ui/StatusBadge';

export const LobbyPlaceholder: React.FC = () => {
  const { state, setPhase, playSound } = useGame();

  const handleReRegister = () => {
    playSound('click');
    setPhase('PLAYER_ID');
  };

  const handleReturnLanding = () => {
    playSound('click');
    setPhase('LANDING');
  };

  return (
    <div className="relative z-10 min-h-screen w-full flex items-center justify-center p-4 select-none bg-[#050000]/70">
      <GlassPanel
        title="FACILITY LOBBY // SECTOR 01"
        subtitle="MISSION CONTROL PROTOCOL ACTIVE"
        badge={<StatusBadge status="SYSTEM ONLINE" variant="red" />}
        glowColor="red"
        className="w-full max-w-2xl text-center space-y-6"
      >
        <div className="mx-auto w-16 h-16 rounded-full bg-red-950/60 border-2 border-red-400 flex items-center justify-center shadow-[0_0_30px_rgba(255,26,26,0.4)] animate-pulse">
          <User className="w-8 h-8 text-red-300" />
        </div>

        <div className="space-y-2">
          <h2 className="font-tech text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-white to-rose-400 uppercase tracking-widest">
            WELCOME, {state.player.name.toUpperCase()}.
          </h2>
          <p className="font-mono text-xs text-red-400 tracking-wider">
            SECURITY CLEARANCE LEVEL 01 // OPERATOR REGISTERED & PERSISTED
          </p>
        </div>

        {/* Player Profile Telemetry Card */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
          <div className="p-3 rounded-xl bg-[#050000]/80 border border-red-500/20 text-left">
            <span className="text-slate-400 block text-[10px]">OPERATOR CALLSIGN:</span>
            <span className="text-red-300 font-bold text-sm flex items-center gap-1.5 mt-0.5">
              <ShieldCheck className="w-4 h-4 text-rose-400" /> {state.player.name}
            </span>
          </div>

          <div className="p-3 rounded-xl bg-[#050000]/80 border border-red-500/20 text-left">
            <span className="text-slate-400 block text-[10px]">FACILITY XP:</span>
            <span className="text-red-300 font-bold text-sm flex items-center gap-1.5 mt-0.5">
              <Zap className="w-4 h-4 text-red-400" /> {state.player.totalXP} XP
            </span>
          </div>

          <div className="p-3 rounded-xl bg-[#050000]/80 border border-red-500/20 text-left">
            <span className="text-slate-400 block text-[10px]">CURRENT SECTOR:</span>
            <span className="text-rose-300 font-bold text-sm block mt-0.5">
              ROOKIE FACILITY
            </span>
          </div>
        </div>

        {/* System Note */}
        <div className="p-4 rounded-xl bg-[#050000]/90 border border-red-500/30 text-xs font-mono text-slate-300 space-y-2 text-left">
          <div className="flex items-center gap-2 text-red-400 font-bold font-tech uppercase">
            <ShieldCheck className="w-4 h-4 text-red-400" /> MISSION REGISTRATION CONFIRMED
          </div>
          <p>
            Your operator callsign <span className="text-red-300 font-bold font-code">"{state.player.name}"</span> has been registered into the facility matrix and persisted to localStorage.
          </p>
          <p className="text-slate-400">
            The full interactive Game Lobby (Difficulty Selector, Room Briefings, XP Leaderboard, Badge Gallery) will be built in Part 4.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <FuturisticButton
            variant="outline"
            size="md"
            onClick={handleReRegister}
            icon={<RefreshCw className="w-4 h-4" />}
          >
            EDIT CALLSIGN
          </FuturisticButton>
          <FuturisticButton
            variant="violet"
            size="md"
            onClick={handleReturnLanding}
            icon={<ArrowLeft className="w-4 h-4" />}
          >
            TITLE SCREEN
          </FuturisticButton>
        </div>
      </GlassPanel>
    </div>
  );
};
