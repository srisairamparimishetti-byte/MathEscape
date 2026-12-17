import React from 'react';
import { X } from 'lucide-react';
import { audioManager } from '../../utils/audioManager';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
}) => {
  if (!isOpen) return null;

  const handleClose = () => {
    audioManager.playSound('click');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-[fadeIn_0.2s_ease-out]">
      <div className="relative w-full max-w-lg rounded-2xl bg-[#0d0000] border-2 border-red-600/50 p-6 shadow-[0_0_50px_rgba(255,26,26,0.4)] overflow-hidden">
        {/* Sci-Fi Scanner Line */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-600 via-red-400 to-red-600 animate-pulse" />

        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-red-600/30 mb-4">
          {title && <h3 className="font-tech text-lg font-bold text-red-300 tracking-wider">{title}</h3>}
          <button
            onClick={handleClose}
            className="p-1 rounded-lg border border-red-900/60 text-slate-400 hover:text-white hover:border-red-500 hover:bg-red-600/20 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="text-slate-200">{children}</div>
      </div>
    </div>
  );
};
