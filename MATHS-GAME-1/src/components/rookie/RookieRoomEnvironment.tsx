import React from 'react';
import { Lock, AlertTriangle, ShieldAlert } from 'lucide-react';

interface RookieRoomEnvironmentProps {
  isDoorSlammed?: boolean;
  isDoorDisappeared?: boolean;
  isFlickering?: boolean;
  children?: React.ReactNode;
}

export const RookieRoomEnvironment: React.FC<RookieRoomEnvironmentProps> = ({
  isDoorSlammed = false,
  isDoorDisappeared = false,
  isFlickering = false,
  children,
}) => {
  return (
    <div
      className={`
        relative w-full min-h-screen overflow-hidden select-none bg-[#050000] transition-all duration-500
        ${isDoorSlammed ? 'animate-[bounce_0.3s_ease-out]' : ''}
        ${isFlickering ? 'opacity-40 animate-pulse' : 'opacity-100'}
      `}
    >
      {/* Perspective Overhead Lighting Strips */}
      <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-red-600/20 via-red-900/5 to-transparent pointer-events-none flex justify-around">
        <div className="w-1/4 h-1 bg-red-500/80 shadow-[0_0_15px_#FF1A1A]" />
        <div className="w-1/4 h-1 bg-red-600/80 shadow-[0_0_15px_#DC2626]" />
        <div className="w-1/4 h-1 bg-red-500/80 shadow-[0_0_15px_#FF1A1A]" />
      </div>

      {/* Perspective Floor Grid */}
      <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-[linear-gradient(to_bottom,transparent,rgba(255,26,26,0.08))] pointer-events-none border-t border-red-900/30" />

      {/* Center Entrance Airlock Door Component */}
      <div className="absolute top-[15%] left-1/2 -translate-x-1/2 z-0 w-64 md:w-80 h-72 md:h-96 pointer-events-none transition-all duration-700">
        {!isDoorDisappeared ? (
          <div
            className={`
              w-full h-full rounded-2xl border-4 transition-all duration-500 flex flex-col items-center justify-between p-6 bg-[#0f0000]/90 backdrop-blur-md shadow-[0_0_50px_rgba(0,0,0,0.9)]
              ${isDoorSlammed ? 'border-red-500 shadow-[0_0_60px_rgba(255,26,26,0.8)]' : 'border-red-900/50'}
            `}
          >
            {/* Door Top Status Bar */}
            <div className="w-full flex items-center justify-between pb-2 border-b border-red-950">
              <span className="font-mono text-[10px] font-bold text-red-400/70">AIRLOCK DOOR #01</span>
              {isDoorSlammed ? (
                <span className="font-code text-[10px] text-red-500 font-bold flex items-center gap-1 animate-pulse">
                  <AlertTriangle className="w-3.5 h-3.5" /> LOCKED
                </span>
              ) : (
                <span className="font-code text-[10px] text-red-400 font-bold">
                  UNLOCKED
                </span>
              )}
            </div>

            {/* Heavy Door Metallic Panels */}
            <div className="w-full flex-1 my-3 bg-[#180000] border-2 border-red-950 rounded-xl flex items-center justify-center relative overflow-hidden">
              {isDoorSlammed ? (
                <div className="text-center space-y-1 animate-pulse">
                  <Lock className="w-12 h-12 text-red-500 mx-auto drop-shadow-[0_0_15px_rgba(255,26,26,0.8)]" />
                  <span className="font-tech text-xs font-black text-red-400 block uppercase">
                    EXIT ACCESS DENIED
                  </span>
                </div>
              ) : (
                <div className="text-center font-tech text-xs text-red-300">
                  FACILITY ENTRANCE
                </div>
              )}
            </div>

            {/* Door Bottom Frame */}
            <div className="w-full text-center font-mono text-[9px] text-red-500/50">
              MECHANICAL HYDRAULIC SEAL
            </div>
          </div>
        ) : (
          /* Disappeared Door / Blank Wall Panel */
          <div className="w-full h-full rounded-2xl border-2 border-red-950 bg-[#080000]/95 flex flex-col items-center justify-center p-6 text-center space-y-3 transition-opacity duration-700 animate-[fadeIn_0.5s_ease-out]">
            <ShieldAlert className="w-12 h-12 text-red-500 animate-pulse" />
            <div>
              <span className="font-tech text-sm font-black text-red-400 block uppercase tracking-wider">
                NO EXIT DETECTED
              </span>
              <span className="font-mono text-[10px] text-red-400/60 mt-1 block">
                ENTRANCE WALL SEALED // ATMOSPHERIC CONTAINMENT
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Main Foreground Content Layer */}
      <div className="relative z-10 w-full min-h-screen flex flex-col justify-between">
        {children}
      </div>
    </div>
  );
};
