import React, { useEffect } from 'react';
import { Zap, Award } from 'lucide-react';
import { audioManager } from '../../utils/audioManager';

interface XPNotificationProps {
  amount: number;
  reason: string;
  onClose?: () => void;
}

export const XPNotification: React.FC<XPNotificationProps> = ({
  amount,
  reason,
  onClose,
}) => {
  useEffect(() => {
    audioManager.playSound('xp_gain');
    const timer = setTimeout(() => {
      onClose?.();
    }, 3500);

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed bottom-8 right-8 z-50 animate-[slideIn_0.3s_ease-out] select-none">
      <div className="flex items-center gap-3 px-5 py-3 rounded-xl bg-[#0d0000]/95 border-2 border-red-500 text-slate-100 shadow-[0_0_30px_rgba(255,26,26,0.5)] backdrop-blur-xl">
        <div className="p-2.5 rounded-lg bg-red-600/25 text-red-300 border border-red-500/50 animate-bounce">
          <Zap className="w-6 h-6 fill-red-400 text-red-400" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="font-tech text-lg font-black text-red-300">+{amount} XP</span>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-red-950 text-red-200 border border-red-600/40 flex items-center gap-1">
              <Award className="w-3 h-3 text-red-400" /> REWARD
            </span>
          </div>
          <p className="text-xs font-mono text-slate-300 mt-0.5">{reason}</p>
        </div>
      </div>
    </div>
  );
};
