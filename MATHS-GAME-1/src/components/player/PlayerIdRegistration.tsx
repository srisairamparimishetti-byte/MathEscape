import React, { useState, useEffect, useRef } from 'react';
import { ShieldCheck, AlertCircle, ChevronRight, User, Cpu, ArrowLeft } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { HolographicScanner } from './HolographicScanner';
import { GlassPanel } from '../ui/GlassPanel';
import { audioManager } from '../../utils/audioManager';

const SCAN_LOGS = [
  'RECEIVING PLAYER IDENTIFICATION DATA...',
  'ANALYZING TELEMETRY & BIOMETRIC PROFILE...',
  'SYNCHRONIZING ESCAPE FACILITY CREDENTIALS...',
  'IDENTITY VERIFIED. ACCESS GRANTED.'
];

export const PlayerIdRegistration: React.FC = () => {
  const { state, setPlayerName, setPhase } = useGame();
  const [nameInput, setNameInput] = useState(state.player.name || '');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [logIndex, setLogIndex] = useState(0);
  const [isVerified, setIsVerified] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const validateName = (name: string): string | null => {
    const trimmed = name.trim();
    if (!trimmed) {
      return 'IDENTIFICATION REQUIRED';
    }
    if (trimmed.length < 2) {
      return 'IDENTIFICATION DATA INVALID (MIN 2 CHARS)';
    }
    if (trimmed.length > 24) {
      return 'IDENTIFICATION DATA TOO LONG (MAX 24 CHARS)';
    }
    return null;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNameInput(e.target.value);
    if (errorMessage) {
      setErrorMessage(null);
    }
  };

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (isScanning || isVerified) return;

    const error = validateName(nameInput);
    if (error) {
      audioManager.playSound('access_denied');
      setErrorMessage(error);
      return;
    }

    // Begin Scanning Sequence
    const finalName = nameInput.trim();
    audioManager.playSound('click');
    audioManager.playSound('facility_scan');
    setIsScanning(true);
    setErrorMessage(null);
    setScanProgress(0);
    setLogIndex(0);

    // Progress timer
    const interval = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, 180);

    // Log step timer
    const logInterval = setInterval(() => {
      setLogIndex((prev) => {
        if (prev < SCAN_LOGS.length - 1) {
          return prev + 1;
        }
        clearInterval(logInterval);
        return prev;
      });
    }, 500);

    // Complete scan after 2.2 seconds
    setTimeout(() => {
      setPlayerName(finalName);
      setIsScanning(false);
      setIsVerified(true);
      audioManager.playSound('access_granted');

      // Direct transition to Game Lobby without loading delay
      setTimeout(() => {
        setPhase('LOBBY');
      }, 1000);
    }, 2200);
  };

  const handleReturnLanding = () => {
    audioManager.playSound('click');
    setPhase('LANDING');
  };

  return (
    <div className="relative z-10 w-full min-h-screen flex flex-col justify-between overflow-hidden select-none bg-[#050000]/60 p-4">
        {/* 1. CINEMATIC TOP CORNER HUD */}
        <header className="w-full flex items-center justify-between font-mono text-xs text-red-400 border-b border-red-500/10 pb-3">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-red-400 animate-ping" />
            <span className="font-tech font-bold tracking-widest text-slate-200">
              IDENTIFICATION NODE // 01
            </span>
          </div>

          <div className="flex items-center gap-3 text-[11px]">
            <div className="flex items-center gap-1.5 text-slate-400">
              <ShieldCheck className="w-4 h-4 text-red-400 animate-pulse" />
              <span>SECURITY: <span className="text-red-300 font-bold">ACTIVE</span></span>
            </div>
          </div>
        </header>

        {/* 2. CENTER IDENTIFICATION CHAMBER */}
        <main className="flex-1 flex flex-col items-center justify-center max-w-xl mx-auto w-full my-auto py-6">
          {/* Header Title */}
          <div className="text-center space-y-1 mb-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/70 border border-red-600/40 text-red-300 text-xs font-mono tracking-widest uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
              FACILITY REGISTRATION ACTIVE
            </div>
            <h1 className="font-tech text-2xl sm:text-3xl font-extrabold tracking-widest text-slate-100 uppercase">
              PLAYER IDENTIFICATION
            </h1>
            <p className="font-mono text-xs text-red-400/80 tracking-wider">
              ENTER AUTHORIZED FACILITY CALLSIGN
            </p>
          </div>

          {/* Holographic Multi-Ring Scanner */}
          <HolographicScanner isScanning={isScanning} isVerified={isVerified} />

          {/* Identification Glass Panel Form */}
          <GlassPanel glowColor={isVerified ? 'green' : 'red'} className="w-full text-center space-y-5">
            {!isVerified ? (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h3 className="font-tech text-base font-bold text-slate-100 uppercase tracking-wider">
                    PLAYER IDENTIFICATION REQUIRED
                  </h3>
                  <p className="font-mono text-xs text-red-300/80 mt-0.5">
                    FACILITY OPERATOR CALLSIGN REGISTRATION
                  </p>
                </div>

                {/* Futuristic Terminal Input */}
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-red-400">
                    <User className="w-5 h-5" />
                  </div>
                  <input
                    ref={inputRef}
                    type="text"
                    maxLength={24}
                    value={nameInput}
                    onChange={handleInputChange}
                    disabled={isScanning}
                    placeholder="ENTER YOUR NAME..."
                    className="
                      w-full pl-11 pr-4 py-3.5 rounded-xl bg-[#080000]/95 border-2 border-red-600/40 text-red-100 font-code font-bold text-base md:text-lg
                      placeholder:text-red-900/70 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 focus:shadow-[0_0_20px_rgba(255,26,26,0.5)]
                      disabled:opacity-50 transition-all duration-200
                    "
                  />
                  {/* Subtle Shimmer Line */}
                  <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-red-500/50 to-transparent pointer-events-none" />
                </div>

                {/* Animated Error Banner */}
                {errorMessage && (
                  <div className="p-3 rounded-lg bg-red-950/70 border border-red-500/60 text-red-300 font-mono text-xs flex items-center justify-center gap-2 animate-[bounce_0.2s_ease-out]">
                    <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* Progress Bar & Log Stream during scanning */}
                {isScanning && (
                  <div className="space-y-2 text-left font-mono text-xs">
                    <div className="flex justify-between text-red-300 font-bold">
                      <span>{SCAN_LOGS[logIndex]}</span>
                      <span>{scanProgress}%</span>
                    </div>
                    <div className="h-2 w-full bg-[#050000] rounded-full border border-red-900/40 overflow-hidden p-0.5">
                      <div
                        className="h-full bg-red-500 shadow-[0_0_12px_#FF1A1A] transition-all duration-200 rounded-full"
                        style={{ width: `${scanProgress}%` }}
                      />
                    </div>
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isScanning}
                  className="
                    w-full py-4 rounded-xl font-tech text-base sm:text-lg font-black tracking-[0.2em] uppercase
                    bg-gradient-to-r from-red-950 via-red-900/70 to-red-950 border-2 border-red-500 text-red-100
                    shadow-[0_0_20px_rgba(255,26,26,0.4)] hover:shadow-[0_0_40px_rgba(255,26,26,0.8)] hover:border-white hover:text-white
                    active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200
                    flex items-center justify-center gap-2 cursor-pointer relative overflow-hidden group
                  "
                >
                  {/* Button Light Sweep */}
                  <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-red-300/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out pointer-events-none" />

                  {isScanning ? (
                    <span className="flex items-center gap-2">
                      <Cpu className="w-5 h-5 animate-spin" /> SCANNING FACILITY DATA...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <span>ENTER FACILITY</span>
                      <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  )}
                </button>
              </form>
            ) : (
              /* PERSONALIZED WELCOME BANNER */
              <div className="py-4 space-y-4 animate-[fadeIn_0.5s_ease-out]">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-950/60 border border-red-500/40 text-rose-300 text-xs font-mono tracking-widest uppercase">
                  <ShieldCheck className="w-4 h-4 text-rose-400" /> IDENTITY VERIFIED
                </div>

                <div>
                  <h2 className="font-tech text-3xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-300 via-white to-red-300 uppercase tracking-wider">
                    WELCOME, {nameInput.trim()}.
                  </h2>
                  <p className="font-mono text-sm text-red-300 mt-2 font-semibold">
                    THE FACILITY IS READY FOR YOU.
                  </p>
                </div>

                <div className="pt-2 font-mono text-xs text-slate-400 animate-pulse">
                  INITIATING SECURITY CLEARANCE & ENTERING LOBBY...
                </div>
              </div>
            )}
          </GlassPanel>

          {/* Navigation Controls */}
          {!isScanning && !isVerified && (
            <div className="mt-4 flex justify-center">
              <button
                onClick={handleReturnLanding}
                className="flex items-center gap-1.5 text-xs font-mono text-slate-400 hover:text-red-300 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" /> RETURN TO LANDING TITLE SCREEN
              </button>
            </div>
          )}
        </main>

        {/* 3. ATMOSPHERIC BOTTOM HUD */}
        <footer className="w-full flex items-center justify-between font-mono text-[11px] text-slate-400 border-t border-red-500/10 pt-3">
          <div>PROTOCOL // PLAYER REGISTRATION</div>
          <div className="text-red-400/80 font-bold uppercase">"STATISTICAL ESCAPE PROTOCOL"</div>
          <div>CONNECTION // STABLE</div>
        </footer>
      </div>
    );
};
