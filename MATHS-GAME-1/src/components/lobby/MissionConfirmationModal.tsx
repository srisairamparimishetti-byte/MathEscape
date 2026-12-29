import React, { useState } from 'react';
import { Layers, Zap, X, ChevronRight, CheckCircle2, Settings } from 'lucide-react';
import { DifficultyConfig } from '../../types/game';
import { FuturisticButton } from '../ui/FuturisticButton';
import { SettingsModal } from '../ui/SettingsModal';
import { audioManager } from '../../utils/audioManager';

interface MissionConfirmationModalProps {
  station: DifficultyConfig | null;
  onClose: () => void;
  onConfirm: (station: DifficultyConfig) => void;
}

export const MissionConfirmationModal: React.FC<MissionConfirmationModalProps> = ({
  station,
  onClose,
  onConfirm,
}) => {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  if (!station) return null;

  const handleCancel = () => {
    audioManager.playSound('click');
    onClose();
  };

  const handleConfirm = () => {
    audioManager.playSound('click');
    audioManager.playSound('facility_scan');
    onConfirm(station);
  };

  const variantColor = station.id === 'ROOKIE' ? 'cyan' : station.id === 'INTERMEDIATE' ? 'violet' : station.id === 'ADVANCED' ? 'violet' : 'danger';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-[fadeIn_0.2s_ease-out] select-none">
      <div className="relative w-full max-w-xl rounded-2xl bg-rift-panel border-2 border-rift-600/50 p-6 md:p-8 shadow-[0_0_60px_rgb(var(--rift-glow)/0.5)] overflow-hidden">
        {/* Top Scanner Beam */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-rift-600 via-rift-400 to-rift-600 animate-pulse" />

        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-rift-600/30">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rift-500 animate-ping" />
            <span className="font-tech text-xs font-bold tracking-widest text-rift-300">
              {station.securityLabel} // LEVEL {station.difficultyNumber}
            </span>
          </div>
          <button
            onClick={handleCancel}
            className="p-1 rounded-lg border border-rift-900/60 text-slate-400 hover:text-white hover:border-rift-500 hover:bg-rift-600/20 transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Station Overview Content */}
        <div className="my-6 space-y-5">
          <div>
            <div className="text-xs font-mono text-rift-400 font-bold uppercase tracking-wider mb-1">
              MISSION CONFIRMATION PROTOCOL
            </div>
            <h2 className="font-tech text-3xl font-black text-slate-100 uppercase tracking-wider">
              {station.name}
            </h2>
            <p className="font-mono text-sm text-rift-300 font-semibold mt-0.5">
              {station.subtitle} — {station.tagline}
            </p>
          </div>

          <p className="font-mono text-xs sm:text-sm text-slate-200 leading-relaxed p-3.5 rounded-xl bg-rift-raised border border-rift-900/40">
            "{station.description}"
          </p>

          {/* Telemetry Metrics */}
          <div className="grid grid-cols-3 gap-3 text-center font-mono text-xs">
            <div className="p-3 rounded-xl bg-rift-raised border border-rift-900/40">
              <span className="text-rift-400/80 block text-[10px]">DIFFICULTY:</span>
              <span className="font-bold text-rift-300 text-sm mt-0.5 block">{station.difficultyNumber} / 04</span>
            </div>
            <div className="p-3 rounded-xl bg-rift-raised border border-rift-900/40">
              <span className="text-rift-400/80 block text-[10px]">TOTAL LEVELS:</span>
              <span className="font-bold text-rift-300 text-sm mt-0.5 block flex items-center justify-center gap-1">
                <Layers className="w-3.5 h-3.5" /> {station.totalLevels}
              </span>
            </div>
            <div className="p-3 rounded-xl bg-rift-raised border border-rift-900/40">
              <span className="text-rift-400/80 block text-[10px]">VAULT LOCKS:</span>
              <span className="font-bold text-amber-400 text-sm mt-0.5 block flex items-center justify-center gap-1">
                <Zap className="w-3.5 h-3.5" /> {station.locksCount}
              </span>
            </div>
          </div>

          {/* Statistical Topics Checklist */}
          <div className="space-y-2">
            <span className="text-xs font-tech font-bold text-slate-300 uppercase tracking-wider block">
              LINEAR ALGEBRA TOPICS INCLUDED:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono text-slate-300">
              {station.statisticalTopics.map((topic, i) => (
                <div key={i} className="p-2 rounded bg-rift-950/40 border border-rift-600/30 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-rift-400 shrink-0" />
                  <span>{topic}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Action Buttons */}
        <div className="pt-4 border-t border-rift-600/30 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                audioManager.playSound('click');
                setIsSettingsOpen(true);
              }}
              className="px-3.5 py-2.5 rounded-xl border-2 border-rift-500/50 bg-rift-950/80 hover:bg-rift-900 hover:border-rift-400 text-rift-300 hover:text-white transition-all cursor-pointer shadow-[0_0_15px_rgb(var(--rift-glow)/0.4)] flex items-center gap-2 font-mono text-xs font-bold"
              title="Character & Sound Settings"
            >
              <Settings className="w-4 h-4 text-rift-400 animate-[spin_8s_linear_infinite]" />
              <span className="hidden sm:inline">SETTINGS</span>
            </button>
          </div>

          <div className="flex items-center gap-3">
            <FuturisticButton variant="outline" size="md" onClick={handleCancel}>
              CANCEL
            </FuturisticButton>
            <FuturisticButton
              variant={variantColor}
              size="md"
              onClick={handleConfirm}
              icon={<ChevronRight className="w-5 h-5" />}
            >
              ENTER {station.id} FACILITY
            </FuturisticButton>
          </div>
        </div>
      </div>

      {/* Settings Modal (Character Selection & Sound Settings) */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />
    </div>
  );
};
