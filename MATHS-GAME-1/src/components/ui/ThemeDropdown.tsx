import React, { useState, useRef, useEffect } from 'react';
import { Palette, Check, ChevronDown } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { AppThemeMode } from '../../types/game';

interface ThemeDropdownProps {
  className?: string;
  variant?: 'compact' | 'full';
}

export const ThemeDropdown: React.FC<ThemeDropdownProps> = ({ className = '', variant = 'compact' }) => {
  const { state, setTheme, playSound } = useGame();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentTheme: AppThemeMode = state.theme || 'red';

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectTheme = (theme: AppThemeMode) => {
    playSound('click');
    setTheme(theme);
    setIsOpen(false);
  };

  const isRed = currentTheme === 'red';

  return (
    <div className={`relative inline-block text-left ${className}`} ref={dropdownRef}>
      <button
        type="button"
        aria-expanded={isOpen}
        aria-label={`Current theme: ${isRed ? 'ST Red' : 'Navy Blue'}. Change theme`}
        onClick={() => {
          playSound('hover');
          setIsOpen(!isOpen);
        }}
        className={`
          flex items-center justify-between gap-1.5 px-3 py-1.5 rounded font-mono text-xs font-bold uppercase transition-all duration-200 cursor-pointer select-none
          ${isRed 
            ? 'bg-rift-panel border border-red-900/60 text-slate-200 hover:border-red-400 hover:text-red-300 shadow-[0_0_12px_rgba(255,26,26,0.3)]' 
            : 'bg-rift-background border border-cyan-500/40 text-cyan-200 hover:border-cyan-400 hover:text-cyan-100 shadow-[0_0_12px_rgba(0,229,255,0.3)]'
          }
        `}
      >
        <div className="flex items-center gap-1.5">
          <Palette className={`w-3.5 h-3.5 ${isRed ? 'text-red-500' : 'text-cyan-400'}`} />
          <span>{variant === 'full' ? `THEME: ${isRed ? 'ST RED' : 'NAVY BLUE'}` : 'THEME'}</span>
        </div>
        <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* Smooth Animated Dropdown Menu */}
      {isOpen && (
        <div
          className={`
            absolute right-0 top-full mt-2 w-56 rounded-xl border p-2 shadow-2xl z-50 backdrop-blur-xl animate-[fadeIn_0.2s_ease-out]
            ${isRed 
              ? 'bg-rift-panel border-red-500/60 shadow-[0_0_30px_rgba(255,26,26,0.4)]' 
              : 'bg-rift-panel border-cyan-500/60 shadow-[0_0_30px_rgba(0,229,255,0.4)]'
            }
          `}
        >
          <div className="px-2 py-1 pb-2 border-b border-white/10 mb-1">
            <span className="font-tech text-[10px] tracking-widest text-slate-400 uppercase block">
              FACILITY VISUAL THEME
            </span>
          </div>

          <div className="space-y-1">
            {/* ST RED THEME OPTION */}
            <button
              type="button"
              onClick={() => handleSelectTheme('red')}
              className={`
                w-full flex items-center justify-between p-2 rounded-lg text-xs font-mono transition-all text-left cursor-pointer
                ${isRed 
                  ? 'bg-red-950/80 border border-red-500/50 text-red-200 font-bold shadow-[0_0_15px_rgba(255,26,26,0.3)]' 
                  : 'hover:bg-[#450a0a]/70 text-slate-300 hover:text-[#fca5a5]'
                }
              `}
            >
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#dc2626] shadow-[0_0_8px_#FF1A1A] shrink-0" />
                <div>
                  <div className="font-tech font-bold text-[#f87171]">ST RED THEME</div>
                  <div className="text-[10px] text-slate-400 font-sans">Stranger Things Horror</div>
                </div>
              </div>
              {isRed && <Check className="w-4 h-4 text-red-400 shrink-0" />}
            </button>

            {/* NAVY BLUE THEME OPTION */}
            <button
              type="button"
              onClick={() => handleSelectTheme('navy')}
              className={`
                w-full flex items-center justify-between p-2 rounded-lg text-xs font-mono transition-all text-left cursor-pointer
                ${!isRed 
                  ? 'bg-cyan-950/80 border border-cyan-500/50 text-cyan-200 font-bold shadow-[0_0_15px_rgba(0,229,255,0.3)]' 
                  : 'hover:bg-blue-950/40 text-slate-300 hover:text-cyan-300'
                }
              `}
            >
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_8px_#00E5FF] shrink-0" />
                <div>
                  <div className="font-tech font-bold text-cyan-300">NAVY BLUE THEME</div>
                  <div className="text-[10px] text-slate-400 font-sans">Classic Cyber Navy</div>
                </div>
              </div>
              {!isRed && <Check className="w-4 h-4 text-cyan-300 shrink-0" />}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
