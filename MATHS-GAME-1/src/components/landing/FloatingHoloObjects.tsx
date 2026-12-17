import React from 'react';

export const FloatingHoloObjects: React.FC = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {/* 1. Holographic Line Graph Panel - Top Left */}
      <div className="absolute top-[18%] left-[6%] md:left-[10%] opacity-30 md:opacity-50 animate-float-slow transition-opacity">
        <div className="p-3 rounded-lg bg-[#0e0000]/70 border border-red-600/40 backdrop-blur-md shadow-[0_0_20px_rgba(255,26,26,0.25)] w-44 md:w-52">
          <div className="flex items-center justify-between text-[10px] font-mono text-red-400 mb-1 border-b border-red-600/30 pb-1">
            <span>DATA SENSOR #01</span>
            <span className="animate-pulse font-bold text-red-500">ACTIVE</span>
          </div>
          <svg className="w-full h-12 stroke-red-500 fill-none" viewBox="0 0 100 40">
            <path d="M0,35 Q20,10 40,25 T80,5 T100,30" strokeWidth="1.5" />
            <circle cx="40" cy="25" r="2.5" className="fill-red-400 animate-ping" />
            <circle cx="80" cy="5" r="2.5" className="fill-red-400" />
          </svg>
          <div className="flex justify-between text-[9px] font-mono text-red-300/80 mt-1">
            <span>x̄ = 42.0</span>
            <span>σ = 14.14</span>
          </div>
        </div>
      </div>

      {/* 2. Normal Distribution Curve / Probability Circle - Top Right */}
      <div className="absolute top-[22%] right-[6%] md:right-[10%] opacity-30 md:opacity-50 animate-[floatSlow_8s_ease-in-out_infinite_2s]">
        <div className="p-3 rounded-lg bg-[#0e0000]/70 border border-red-700/40 backdrop-blur-md shadow-[0_0_20px_rgba(192,0,0,0.25)] w-44 md:w-52">
          <div className="flex items-center justify-between text-[10px] font-mono text-red-400 mb-1 border-b border-red-700/30 pb-1">
            <span>GAUSSIAN MODEL</span>
            <span className="text-red-300 font-bold">Z-SCORE</span>
          </div>
          <svg className="w-full h-12 stroke-red-500 fill-none" viewBox="0 0 100 40">
            {/* Bell Curve */}
            <path d="M0,38 C30,38 35,5 50,5 C65,5 70,38 100,38" strokeWidth="1.5" />
            <line x1="50" y1="5" x2="50" y2="38" stroke="rgba(255,51,51,0.5)" strokeDasharray="2,2" />
          </svg>
          <div className="text-[9px] font-mono text-red-300/80 text-center mt-1">
            P(-1.96 &lt; Z &lt; 1.96) = 0.95
          </div>
        </div>
      </div>

      {/* 3. Floating Mathematical Formula Fragment - Bottom Left (Desktop only) */}
      <div className="hidden md:block absolute bottom-[22%] left-[8%] opacity-40 animate-[floatSlow_7s_ease-in-out_infinite_1s]">
        <div className="p-3 rounded-lg bg-[#0c0000]/80 border border-red-500/40 font-code text-xs text-red-300 backdrop-blur-md shadow-[0_0_20px_rgba(255,26,26,0.25)]">
          <div className="text-[9px] font-mono text-red-400/80 mb-1">DECIPHER FORMULA</div>
          <div className="font-bold tracking-wider text-red-200">Z = (x - μ) / σ</div>
          <div className="text-[10px] text-red-400 font-mono mt-1">CONFIDENCE: 99.7%</div>
        </div>
      </div>

      {/* 4. Numerical Dataset Grid Panel - Bottom Right (Desktop only) */}
      <div className="hidden md:block absolute bottom-[20%] right-[8%] opacity-40 animate-[floatSlow_9s_ease-in-out_infinite_3s]">
        <div className="p-3 rounded-lg bg-[#0c0000]/80 border border-red-600/40 font-mono text-xs text-red-300 backdrop-blur-md shadow-[0_0_20px_rgba(255,26,26,0.25)] w-48">
          <div className="flex justify-between text-[9px] text-red-400/80 border-b border-red-600/30 pb-1 mb-1">
            <span>TELEMETRY MATRIX</span>
            <span>N = 5</span>
          </div>
          <div className="grid grid-cols-5 gap-1 text-center font-bold text-[11px]">
            <span className="p-1 rounded bg-[#180000] border border-red-600/40 text-red-300">14</span>
            <span className="p-1 rounded bg-[#180000] border border-red-600/40 text-red-300">28</span>
            <span className="p-1 rounded bg-[#180000] border border-red-600/40 text-red-300">42</span>
            <span className="p-1 rounded bg-[#180000] border border-red-600/40 text-red-300">56</span>
            <span className="p-1 rounded bg-[#180000] border border-red-600/40 text-red-300">70</span>
          </div>
        </div>
      </div>
    </div>
  );
};
