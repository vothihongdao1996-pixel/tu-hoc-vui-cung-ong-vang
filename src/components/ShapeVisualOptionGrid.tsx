import React, { useMemo } from 'react';
import {
  renderShapeVisualForOption,
  getShapeClassificationForOption,
} from './ShapeCardGraphics';

export interface VisualShapeOptionItem {
  label: string;
  emoji?: string;
  shape?: string;
}

interface ShapeVisualOptionGridProps {
  options: VisualShapeOptionItem[];
  correctIndex: number;
  shuffleKey: string;
  selectedOriginalIdx: number | null;
  hasSubmitted: boolean;
  onSelect: (originalIdx: number, isCorrectOption: boolean) => void;
}

/**
 * Mobile-first visual option grid for Grade 1 2D Shape (math-10) & 3D Solid (math-15) recognition.
 * - Randomly shuffles option positions on each question/session.
 * - Displays ONLY enlarged, high-clarity object illustrations before answering (no text/shape leaks).
 * - Reveals object name and geometric classification cleanly after submission.
 */
export const ShapeVisualOptionGrid: React.FC<ShapeVisualOptionGridProps> = ({
  options,
  correctIndex,
  shuffleKey,
  selectedOriginalIdx,
  hasSubmitted,
  onSelect,
}) => {
  const shuffledEntries = useMemo(() => {
    const entries = options.map((opt, originalIdx) => ({
      opt,
      originalIdx,
      isCorrectOption: originalIdx === correctIndex,
    }));
    // Fisher-Yates random shuffle
    for (let i = entries.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = entries[i];
      entries[i] = entries[j];
      entries[j] = tmp;
    }
    return entries;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shuffleKey]);

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        {shuffledEntries.map((entry, displayIdx) => {
          const letter = String.fromCharCode(65 + displayIdx);
          const isSelected = selectedOriginalIdx === entry.originalIdx;
          const isTargetCorrect = entry.isCorrectOption;
          const shapeCategory = getShapeClassificationForOption(
            entry.opt.label,
            entry.opt.shape
          );

          let cardStyle =
            'bg-white border-2 border-amber-200 hover:border-amber-400 hover:bg-amber-50/40 text-slate-800 shadow-sm';
          if (hasSubmitted) {
            if (isTargetCorrect) {
              cardStyle =
                'bg-emerald-50 border-3 border-emerald-500 ring-4 ring-emerald-200/80 text-emerald-950 shadow-md';
            } else if (isSelected) {
              cardStyle =
                'bg-rose-50 border-3 border-rose-500 ring-2 ring-rose-200 text-rose-950 shadow-sm';
            } else {
              cardStyle =
                'bg-slate-50/90 border border-slate-200 text-slate-500 opacity-85';
            }
          } else if (isSelected) {
            cardStyle =
              'bg-amber-50 border-3 border-amber-500 ring-2 ring-amber-200 text-slate-900 shadow-md';
          }

          const visualNode = renderShapeVisualForOption(
            entry.opt.label,
            entry.originalIdx,
            'w-[80%] max-w-[144px] sm:max-w-[172px] md:max-w-[188px] aspect-square h-auto object-contain'
          );

          return (
            <button
              key={`${shuffleKey}-${entry.originalIdx}`}
              type="button"
              disabled={hasSubmitted}
              aria-label={
                hasSubmitted
                  ? `Phương án ${letter}: ${entry.opt.label}${shapeCategory ? ` - ${shapeCategory}` : ''}`
                  : `Phương án ${letter}`
              }
              onClick={() => {
                if (hasSubmitted) return;
                onSelect(entry.originalIdx, isTargetCorrect);
              }}
              className={`p-2.5 sm:p-3.5 rounded-3xl flex flex-col items-center justify-between gap-1.5 min-h-[168px] sm:min-h-[208px] cursor-pointer transition-transform duration-150 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 btn-game-3d ${cardStyle}`}
            >
              {/* Top row: Letter index & post-answer status */}
              <div className="w-full flex items-center justify-between">
                <span
                  className={`w-7 h-7 sm:w-8 sm:h-8 rounded-xl flex items-center justify-center text-xs sm:text-sm font-black shrink-0 ${
                    hasSubmitted && isTargetCorrect
                      ? 'bg-emerald-600 text-white'
                      : hasSubmitted && isSelected
                      ? 'bg-rose-600 text-white'
                      : 'bg-amber-100 text-amber-900 border border-amber-200'
                  }`}
                >
                  {letter}
                </span>
                {hasSubmitted && isTargetCorrect && (
                  <span className="text-emerald-700 font-black text-xs sm:text-sm">
                    ✓ Đúng
                  </span>
                )}
                {hasSubmitted && isSelected && !isTargetCorrect && (
                  <span className="text-rose-700 font-black text-xs sm:text-sm">
                    ✗ Sai
                  </span>
                )}
              </div>

              {/* Enlarged visual illustration (image-only before answering) */}
              <div className="flex-1 w-full flex items-center justify-center">
                {visualNode || (
                  <span className="text-6xl sm:text-7xl leading-none select-none">
                    {entry.opt.emoji}
                  </span>
                )}
              </div>

              {/* Object name & shape classification revealed ONLY after student answers */}
              {hasSubmitted && (
                <div className="w-full pt-1.5 border-t border-slate-200/70 text-center space-y-0.5">
                  <div
                    className={`text-sm sm:text-base font-extrabold leading-tight ${
                      isTargetCorrect
                        ? 'text-emerald-950'
                        : isSelected
                        ? 'text-rose-950'
                        : 'text-slate-700'
                    }`}
                  >
                    {entry.opt.label}
                  </div>
                  {shapeCategory && (
                    <div
                      className={`text-xs font-semibold leading-tight ${
                        isTargetCorrect
                          ? 'text-emerald-700'
                          : isSelected
                          ? 'text-rose-700'
                          : 'text-slate-500'
                      }`}
                    >
                      {shapeCategory}
                    </div>
                  )}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
