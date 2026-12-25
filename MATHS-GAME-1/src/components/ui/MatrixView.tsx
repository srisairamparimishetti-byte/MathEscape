import React from 'react';
import { MatrixDisplay } from '../../types/game';

interface MatrixViewProps {
  matrices: MatrixDisplay[];
}

/**
 * Renders 2D/3D matrices in clean mathematical bracket notation.
 */
export const MatrixView: React.FC<MatrixViewProps> = ({ matrices }) => {
  if (!matrices || matrices.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center justify-center gap-6 py-2">
      {matrices.map((matrix, mIdx) => {
        const cols = matrix.rows[0]?.length || 1;
        return (
          <div key={mIdx} className="inline-flex items-center gap-2.5">
            {matrix.label && (
              <span className="font-code text-base sm:text-lg font-bold text-red-300">
                {matrix.label}
              </span>
            )}
            <div className="relative inline-flex items-stretch px-3 py-2 bg-[#120000]/80 rounded-lg border-l-2 border-r-2 border-red-400 shadow-[0_0_20px_rgba(220,38,38,0.2)]">
              {/* Top & bottom bracket ticks */}
              <span className="absolute top-0 left-0 w-2 h-[2px] bg-red-400" />
              <span className="absolute bottom-0 left-0 w-2 h-[2px] bg-red-400" />
              <span className="absolute top-0 right-0 w-2 h-[2px] bg-red-400" />
              <span className="absolute bottom-0 right-0 w-2 h-[2px] bg-red-400" />

              <div
                className="grid gap-x-4 gap-y-1.5 text-center font-code text-base sm:text-lg font-bold text-slate-100"
                style={{ gridTemplateColumns: `repeat(${cols}, minmax(1.75rem, auto))` }}
              >
                {matrix.rows.flatMap((row, rIdx) =>
                  row.map((cell, cIdx) => (
                    <span key={`${rIdx}-${cIdx}`} className="px-1">
                      {cell}
                    </span>
                  ))
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
