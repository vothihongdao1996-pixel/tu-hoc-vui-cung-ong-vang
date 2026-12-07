import React from 'react';
import { AlertCircle, CheckCircle2, Scale } from 'lucide-react';
import { StandardBankQuestion } from '../utils/questionBank';
import { CountingVisualStage, CuteCartoonBeeSvg } from './CountingVisualStage';
import { ChiecTuLanh3DSvg } from './ShapeCardGraphics';

export interface QuestionVisualIllustrationProps {
  question: StandardBankQuestion;
  interactive?: boolean; // Cho phép tương tác (chạm để đếm)
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  showConsistencyBadge?: boolean;
}

/**
 * Universal Question Visual Component for Grade 1
 * Handles all pedagogical visual types accurately without blind duplication:
 * 1. Counting questions (math-1, math-3): Renders EXACT itemCount items (0 to 30)
 * 2. Comparison questions (math-4): Renders both groups side-by-side with exact counts
 * 3. Train sequence (math-2): Renders train cars with missing numbers
 * 4. Geometry & Measurement: Renders shapes / ruler
 * 5. Vietnamese: Renders SINGLE matching illustration (never duplicated)
 */
export const QuestionVisualIllustration: React.FC<QuestionVisualIllustrationProps> = ({
  question,
  interactive = false,
  size = 'md',
  className = '',
  showConsistencyBadge = true,
}) => {
  // 0. 3-group number card matching (math-3: Ghép số với nhóm đồ vật)
  if (
    question.gameId === 'math-3' &&
    question.data &&
    Array.isArray(question.data.groups) &&
    question.data.groups.length === 3
  ) {
    const groups: Array<{ emoji: string; label: string; count: number }> = question.data.groups;
    return (
      <div className={`w-full space-y-2 ${className}`}>
        <div className="p-3 sm:p-4 bg-amber-50/60 rounded-2xl border-2 border-amber-200 space-y-2">
          {groups.map((g, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between gap-3 bg-white px-3 py-2 rounded-xl border border-amber-200/80"
            >
              <div className="flex flex-wrap items-center gap-1.5">
                {Array.from({ length: g.count }).map((_, i) => (
                  <span key={i} className="text-xl sm:text-2xl leading-none select-none">
                    {g.emoji}
                  </span>
                ))}
              </div>
              <div className="w-10 h-10 rounded-xl border-2 border-dashed border-amber-400 bg-amber-50/40 flex items-center justify-center font-black text-amber-700 text-lg tabular-nums shrink-0">
                {!interactive ? g.count : '?'}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 1. Check if question is a counting question
  const isCountingGame = question.gameId === 'math-1' || question.gameId === 'math-3';
  const hasItemCount = question.itemCount !== undefined && question.itemCount !== null;
  const isPromptCounting = /đếm|có bao nhiêu|có mấy|trong giỏ có/i.test(question.prompt);
  const isCounting = isCountingGame || hasItemCount || (isPromptCounting && !isNaN(parseInt(question.correctAnswer, 10)));

  // 2. Comparison game (math-4: Ai nhiều hơn, ai ít hơn)
  const isComparison = question.gameId === 'math-4' || (question.data && question.data.leftCount !== undefined && question.data.rightCount !== undefined);

  // 3. Number sequence (math-2: Tìm số còn thiếu trên toa tàu)
  const isTrainSequence = question.gameId === 'math-2' || (question.data && Array.isArray(question.data.sequence));

  // ==================== RENDERER 1: COUNTING QUESTIONS ====================
  if (isCounting) {
    const rawCount = hasItemCount
      ? question.itemCount!
      : !isNaN(parseInt(question.correctAnswer, 10))
      ? parseInt(question.correctAnswer, 10)
      : question.data?.count !== undefined
      ? question.data.count
      : 3;

    const count = Math.max(0, rawCount);
    const itemType = question.itemType || question.data?.itemType || (question.gameId === 'math-1' ? 'bee' : 'strawberry');

    // Unified counting stage (0 to 30) with zero spoiler text
    return (
      <div className={`w-full space-y-2 ${className}`}>
        <CountingVisualStage
          itemType={itemType}
          count={count}
          itemGraphicType={question.itemGraphicType}
          emojiString={question.imageEmoji}
          prompt={question.prompt}
          interactive={interactive}
          size={size}
        />

        {/* Warning if needs review (only in management view, never in student or preview mode) */}
        {!interactive && showConsistencyBadge && question.validationStatus === 'needs_review' && (
          <div className="p-2.5 rounded-2xl bg-rose-50 border-2 border-rose-300 text-rose-800 text-xs font-bold flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>⚠️ {question.validationNotes || 'Số lượng hình ảnh chưa khớp đáp án đúng!'}</span>
          </div>
        )}
      </div>
    );
  }

  // ==================== RENDERER 2: COMPARISON QUESTIONS ====================
  if (isComparison && question.data) {
    const leftCount = question.data.leftCount ?? 5;
    const rightCount = question.data.rightCount ?? 3;
    const leftEmoji = question.data.leftEmoji || '🍎';
    const rightEmoji = question.data.rightEmoji || '🍐';
    const leftItem = question.data.leftItem || 'quả táo';
    const rightItem = question.data.rightItem || 'quả lê';

    return (
      <div className={`w-full space-y-3 ${className}`}>
        <div className="p-4 sm:p-5 bg-gradient-to-r from-sky-50 via-amber-50 to-emerald-50 rounded-3xl border-3 border-amber-300 shadow-inner">
          <div className="flex items-center justify-between gap-3">
            {/* Left Group (Items only - NO number label spoiling the answer) */}
            <div className="flex-1 bg-white/95 p-3 sm:p-4 rounded-2xl border-2 border-amber-300 text-center space-y-2 shadow-sm">
              <div className="flex flex-wrap items-center justify-center gap-2 min-h-[56px] py-1">
                {Array.from({ length: leftCount }).map((_, i) => (
                  <span key={i} className="text-2xl sm:text-3xl select-none filter drop-shadow-xs">
                    {leftEmoji}
                  </span>
                ))}
              </div>
              <p className="text-xs font-bold text-slate-700 truncate">{leftItem}</p>
            </div>

            {/* Middle Scale Icon */}
            <div className="w-12 h-12 rounded-2xl bg-amber-100 border-2 border-amber-400 flex items-center justify-center text-xl shrink-0 shadow-inner">
              <Scale className="w-6 h-6 text-amber-800" />
            </div>

            {/* Right Group (Items only - NO number label spoiling the answer) */}
            <div className="flex-1 bg-white/95 p-3 sm:p-4 rounded-2xl border-2 border-amber-300 text-center space-y-2 shadow-sm">
              <div className="flex flex-wrap items-center justify-center gap-2 min-h-[56px] py-1">
                {Array.from({ length: rightCount }).map((_, i) => (
                  <span key={i} className="text-2xl sm:text-3xl select-none filter drop-shadow-xs">
                    {rightEmoji}
                  </span>
                ))}
              </div>
              <p className="text-xs font-bold text-slate-700 truncate">{rightItem}</p>
            </div>
          </div>
        </div>

        {!interactive && showConsistencyBadge && (
          <div className="flex items-center justify-between px-1 text-[11px] text-emerald-800 font-bold">
            <span className="flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Minh họa 2 nhóm đối xứng hai bên bập bênh để bé quan sát và so sánh</span>
            </span>
          </div>
        )}
      </div>
    );
  }

  // ==================== RENDERER 3: TRAIN CAR SEQUENCE (math-2) ====================
  if (isTrainSequence && question.data?.sequence) {
    const sequence: (number | null)[] = question.data.sequence;
    return (
      <div className={`w-full space-y-2 ${className}`}>
        <div className="p-4 bg-gradient-to-r from-sky-50 via-amber-50 to-emerald-50 rounded-3xl border-3 border-amber-300 shadow-inner text-center">
          <div className="text-xs font-bold text-slate-500 mb-2">🚂 ĐOÀN TÀU SỐ HỌC TRI THỨC</div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {sequence.map((num, idx) => {
              const isMissing = num === null;
              return (
                <div
                  key={idx}
                  className={`relative w-12 h-14 sm:w-14 sm:h-16 rounded-2xl flex flex-col items-center justify-center shadow-sm border-2 ${
                    isMissing
                      ? 'bg-amber-200 border-dashed border-amber-500 animate-pulse text-amber-900 font-black text-xl'
                      : 'bg-white border-amber-300 text-slate-800 font-black text-lg sm:text-xl'
                  }`}
                >
                  <span>{isMissing ? '?' : num}</span>
                  <div className="absolute -bottom-1.5 flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-slate-800"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-slate-800"></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {!interactive && showConsistencyBadge && (
          <div className="flex items-center gap-1 text-[11px] text-emerald-800 font-bold px-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>Hiển thị đầy đủ dãy toa tàu và vị trí số còn thiếu</span>
          </div>
        )}
      </div>
    );
  }

  // ==================== RENDERER 4: CHAIRS TRANSFER STORY PROBLEM (56 - 32) ====================
  // Dedicated situational illustration for the 56-chair story problem per Section III
  if (question.id === 'sub-draft-2' || /56 chiếc ghế/i.test(question.prompt)) {
    return (
      <div className={`w-full space-y-3 ${className}`}>
        <div className="p-4 sm:p-5 bg-gradient-to-br from-amber-50 via-sky-50 to-emerald-50 rounded-3xl border-3 border-amber-300 shadow-inner">
          <div className="text-center mb-3">
            <span className="text-xs sm:text-sm font-black text-amber-900 bg-white/95 px-3.5 py-1.5 rounded-full border border-amber-300 shadow-xs inline-flex items-center gap-1.5">
              <span>🏛️</span>
              <span>TRANH TÌNH HUỐNG: BÁC BẢO VỆ CHUYỂN GHẾ</span>
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-stretch">
            {/* Cột 1: Ban đầu ở hội trường */}
            <div className="bg-white/95 p-3.5 rounded-2xl border-2 border-amber-300 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-amber-100 pb-1.5 mb-2">
                  <span className="text-xs font-black text-amber-950 flex items-center gap-1">
                    <span>🏛️</span> Hội trường ban đầu:
                  </span>
                  <span className="px-2 py-0.5 rounded-lg bg-amber-100 text-amber-900 font-black text-xs">
                    56 chiếc ghế
                  </span>
                </div>
                {/* Mô hình trực quan chục & đơn vị */}
                <div className="space-y-1.5">
                  <div className="text-[11px] font-bold text-slate-600">5 chục chiếc ghế (50):</div>
                  <div className="flex flex-wrap gap-1.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span key={i} className="px-1.5 py-0.5 rounded-md bg-amber-100 border border-amber-300 text-[11px] font-black text-amber-900" title="1 chục ghế">
                        [10 🪑]
                      </span>
                    ))}
                  </div>
                  <div className="text-[11px] font-bold text-slate-600 pt-1">6 đơn vị (6 ghế lẻ):</div>
                  <div className="flex flex-wrap gap-1 text-lg">
                    {Array.from({ length: 6 }).map((_, i) => (
                      <span key={i} className="filter drop-shadow-xs select-none">🪑</span>
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-[10px] text-slate-500 font-semibold italic mt-2 text-center bg-amber-50/70 py-1 rounded-lg">
                Gồm 5 chục và 6 đơn vị
              </p>
            </div>

            {/* Cột 2: Hoạt động chuyển bớt ghế */}
            <div className="bg-sky-50/95 p-3.5 rounded-2xl border-2 border-sky-300 shadow-sm flex flex-col justify-between text-center">
              <div>
                <div className="border-b border-sky-100 pb-1.5 mb-2 text-xs font-black text-sky-950 flex items-center justify-center gap-1">
                  <span>🚚</span> Chuyển sang phòng đọc sách:
                </div>
                <div className="inline-block px-2.5 py-1 rounded-xl bg-rose-100 border border-rose-300 text-rose-800 font-black text-xs mb-2">
                  Bớt đi: 32 chiếc ghế
                </div>
                <div className="space-y-1.5 text-left">
                  <div className="text-[11px] font-bold text-slate-600">Chuyển đi 3 chục (30):</div>
                  <div className="flex flex-wrap gap-1.5">
                    {Array.from({ length: 3 }).map((_, i) => (
                      <span key={i} className="px-1.5 py-0.5 rounded-md bg-sky-200/80 border border-sky-300 text-[11px] font-black text-sky-900">
                        [10 🪑]
                      </span>
                    ))}
                  </div>
                  <div className="text-[11px] font-bold text-slate-600 pt-1">Chuyển đi 2 chiếc lẻ:</div>
                  <div className="flex flex-wrap gap-1 text-lg">
                    {Array.from({ length: 2 }).map((_, i) => (
                      <span key={i} className="filter drop-shadow-xs select-none">🪑</span>
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-[10px] text-sky-700 font-semibold italic mt-2 bg-sky-100/70 py-1 rounded-lg">
                Gồm 3 chục và 2 đơn vị chuyển đi
              </p>
            </div>

            {/* Cột 3: Câu hỏi cần tìm */}
            <div className="bg-emerald-50/95 p-3.5 rounded-2xl border-2 border-emerald-300 shadow-sm flex flex-col justify-between text-center">
              <div>
                <div className="border-b border-emerald-100 pb-1.5 mb-2 text-xs font-black text-emerald-950 flex items-center justify-center gap-1">
                  <span>📚</span> Phòng đọc sách & Hội trường:
                </div>
                <div className="py-2 space-y-1">
                  <div className="text-xs font-bold text-slate-700">Hội trường còn lại:</div>
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-white border-2 border-dashed border-emerald-500 flex items-center justify-center text-3xl font-black text-emerald-700 shadow-inner animate-pulse">
                    ?
                  </div>
                  <div className="text-xs font-black text-emerald-900 pt-1">
                    ... chiếc ghế?
                  </div>
                </div>
              </div>
              <p className="text-[10px] text-emerald-800 font-bold bg-emerald-100/70 py-1 rounded-lg">
                Bé hãy chọn đáp án đúng bên dưới nhé!
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==================== RENDERER: 3D REFRIGERATOR (KHỐI HỘP CHỮ NHẬT) ====================
  if (
    question.id === 'shape-draft-3' ||
    question.itemGraphicType === 'refrigerator_3d' ||
    (question.prompt && question.prompt.includes('tủ lạnh') && question.prompt.includes('dạng khối gì'))
  ) {
    const isSm = size === 'sm';
    return (
      <div className={`w-full flex flex-col items-center justify-center py-2 ${className}`}>
        <div
          className={`bg-gradient-to-b from-sky-50/90 via-white to-sky-50/60 rounded-3xl border-3 border-sky-300/80 shadow-md flex flex-col items-center justify-center mx-auto transition-all ${
            isSm ? 'p-3 max-w-[220px]' : 'p-5 sm:p-7 max-w-sm sm:max-w-md w-full'
          }`}
        >
          <ChiecTuLanh3DSvg
            className={
              isSm
                ? 'w-28 h-32 sm:w-32 sm:h-36 object-contain'
                : 'w-48 h-56 sm:w-56 sm:h-64 md:w-60 md:h-70 object-contain'
            }
          />
          <div className="mt-3 text-center">
            <span className="text-xs sm:text-sm font-black text-sky-950 bg-white/95 px-4 py-1.5 rounded-full border-2 border-sky-200 shadow-xs inline-flex items-center gap-1.5">
              <span>❄️</span> Chiếc tủ lạnh gia đình
            </span>
          </div>
        </div>
      </div>
    );
  }

  // Questions where options ARE the visual cards (e.g. shape-1): NEVER render a top single image
  if (question.id === 'shape-1' || question.data?.hasCardOptions) {
    return null;
  }

  // ==================== RENDERER 5: TIẾNG VIỆT & GENERAL (CLEAN SINGLE ILLUSTRATION) ====================
  // Note: Renders a single high-quality illustration without ANY answer or technical spoiler text
  if (question.imageEmoji) {
    return (
      <div className={`w-full space-y-1.5 ${className}`}>
        <div className="p-4 bg-white rounded-3xl border-2 border-amber-200 text-center flex flex-col items-center justify-center shadow-xs">
          <span className="text-4xl sm:text-5xl filter drop-shadow-sm select-none">
            {question.imageEmoji}
          </span>
        </div>
      </div>
    );
  }

  return null;
};
