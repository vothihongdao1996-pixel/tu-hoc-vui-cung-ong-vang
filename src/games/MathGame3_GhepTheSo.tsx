import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { Check, RotateCcw } from 'lucide-react';
import {
  GameDefinition,
  StudentProfile,
  GameMode,
  DifficultyLevel,
  AssignmentItem,
  Semester,
  WeekFilterConfig,
} from '../types';
import { GroupMatchItem, GroupMatchQuestion } from '../data/questionsAll';
import { GameContainer } from '../components/GameContainer';
import { sound } from '../utils/sound';

interface MathGame3GhepTheSoProps {
  game: GameDefinition;
  student: StudentProfile | null;
  mode: GameMode;
  level: DifficultyLevel;
  semester?: Semester;
  weekFilter?: WeekFilterConfig | null;
  assignment?: AssignmentItem | null;
  pool: GroupMatchQuestion[];
  currentIdx: number;
  sessionSeed: number;
  onChangeWeek?: () => void;
  onNextQuestion: () => void;
  onRestartGame: () => void;
  onBackToMenu: () => void;
}

const FALLBACK_VISUAL_POOL: Array<{ emoji: string; label: string }> = [
  { emoji: '🍎', label: 'quả táo đỏ' },
  { emoji: '🐝', label: 'chú ong vàng' },
  { emoji: '🌻', label: 'bông hoa hướng dương' },
  { emoji: '🍓', label: 'quả dâu tây' },
  { emoji: '🎈', label: 'quả bóng bay' },
  { emoji: '⭐', label: 'ngôi sao vàng' },
  { emoji: '🍪', label: 'chiếc bánh quy' },
  { emoji: '🥕', label: 'củ cà rốt' },
  { emoji: '🐠', label: 'chú cá vàng' },
  { emoji: '🦋', label: 'chú bướm xinh' },
];

// Shared lightweight Web Audio context for crisp "ting" bell sound on each correct card match
let tingAudioCtx: AudioContext | null = null;

function playMatchTingSound(): void {
  if (!sound.isSoundEnabled() || typeof window === 'undefined') return;
  try {
    if (!tingAudioCtx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      tingAudioCtx = new AudioCtx();
    }
    if (tingAudioCtx.state === 'suspended') {
      tingAudioCtx.resume().catch(() => {});
    }
    const now = tingAudioCtx.currentTime;

    // Bright, gentle bell "ting" (D6 fundamental + D7 shimmer harmonic)
    const freqs = [
      { f: 1174.66, peak: 0.2, dur: 0.38 },
      { f: 2349.32, peak: 0.08, dur: 0.24 },
    ];
    freqs.forEach(({ f, peak, dur }) => {
      const osc = tingAudioCtx!.createOscillator();
      const gain = tingAudioCtx!.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(peak, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + dur);

      osc.connect(gain);
      gain.connect(tingAudioCtx!.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    });
  } catch {
    // Silent fallback if Web Audio is unavailable
  }
}

function hashSeed(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/**
 * Ensures any math-3 question (weekly or legacy custom) always yields 3 distinct visual groups
 * with 3 distinct counts respecting the week's number range.
 */
function resolveThreeGroups(q: GroupMatchQuestion): GroupMatchItem[] {
  if (Array.isArray(q.groups) && q.groups.length === 3) {
    const counts = new Set(q.groups.map((g) => g.count));
    if (counts.size === 3) {
      return q.groups;
    }
  }

  const rawWeek = typeof (q as { week?: number }).week === 'number' ? (q as { week?: number }).week! : 18;
  const maxVal = rawWeek === 1 ? 5 : 10;
  const minVal = 1;
  const baseCount = Math.max(minVal, Math.min(maxVal, q.count || 3));
  const usedCounts = new Set<number>([baseCount]);
  const usedEmojis = new Set<string>([q.itemsEmoji || '🍎']);

  const pickCount = (seedOffset: number): number => {
    const h = hashSeed(`${q.id}-cnt-${seedOffset}`);
    const span = maxVal - minVal + 1;
    for (let step = 0; step < span; step++) {
      const candidate = minVal + ((h + step) % span);
      if (!usedCounts.has(candidate)) {
        usedCounts.add(candidate);
        return candidate;
      }
    }
    return minVal;
  };

  const pickVisual = (seedOffset: number): { emoji: string; label: string } => {
    const h = hashSeed(`${q.id}-vis-${seedOffset}`);
    for (let step = 0; step < FALLBACK_VISUAL_POOL.length; step++) {
      const item = FALLBACK_VISUAL_POOL[(h + step) % FALLBACK_VISUAL_POOL.length];
      if (!usedEmojis.has(item.emoji)) {
        usedEmojis.add(item.emoji);
        return item;
      }
    }
    return FALLBACK_VISUAL_POOL[seedOffset % FALLBACK_VISUAL_POOL.length];
  };

  const vis1 = pickVisual(1);
  const vis2 = pickVisual(2);

  return [
    { emoji: q.itemsEmoji || '🍎', label: q.label || 'đồ vật', count: baseCount },
    { emoji: vis1.emoji, label: vis1.label, count: pickCount(1) },
    { emoji: vis2.emoji, label: vis2.label, count: pickCount(2) },
  ];
}

/**
 * Returns the 3 number cards shuffled so they are never in the exact same order [0, 1, 2]
 * as the 3 object rows above.
 */
function buildShuffledNumberCards(groups: GroupMatchItem[], seedKey: string): number[] {
  const original = groups.map((g) => g.count);
  // 5 non-identity permutations of 3 items (so cards are always genuinely shuffled)
  const nonIdentityPerms: [number, number, number][] = [
    [1, 2, 0],
    [2, 0, 1],
    [0, 2, 1],
    [2, 1, 0],
    [1, 0, 2],
  ];
  const perm = nonIdentityPerms[hashSeed(seedKey) % nonIdentityPerms.length];
  return perm.map((idx) => original[idx]);
}

interface ActiveDragState {
  cardValue: number;
  pointerId: number;
  startX: number;
  startY: number;
  x: number;
  y: number;
  isDragging: boolean;
}

export const MathGame3_GhepTheSo: React.FC<MathGame3GhepTheSoProps> = ({
  game,
  student,
  mode,
  level,
  semester,
  weekFilter,
  assignment,
  pool,
  currentIdx,
  sessionSeed,
  onChangeWeek,
  onNextQuestion,
  onRestartGame,
  onBackToMenu,
}) => {
  const safePool = pool.length > 0 ? pool : [];
  const q = safePool[currentIdx % Math.max(1, safePool.length)];

  const groups = useMemo(() => (q ? resolveThreeGroups(q) : []), [q]);
  const shuffledCards = useMemo(
    () => (q ? buildShuffledNumberCards(groups, `${q.id}-${currentIdx}-${sessionSeed}`) : []),
    [groups, q?.id, currentIdx, sessionSeed]
  );

  // Per-question matching state: rowIdx (0|1|2) -> matched count
  const [matchedByRow, setMatchedByRow] = useState<Record<number, number>>({});
  const [selectedCard, setSelectedCard] = useState<number | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<number | null>(null);
  const [wrongFeedback, setWrongFeedback] = useState<{ rowIdx: number; triedValue: number; message: string } | null>(
    null
  );
  const [dragState, setDragState] = useState<ActiveDragState | null>(null);
  const [hoveredRowIdx, setHoveredRowIdx] = useState<number | null>(null);

  const rowRefs = useRef<Array<HTMLDivElement | null>>([null, null, null]);
  const dragRef = useRef<ActiveDragState | null>(null);
  const wrongTimerRef = useRef<number | null>(null);
  const completeTimerRef = useRef<number | null>(null);
  const questionSubmittedRef = useRef<boolean>(false);

  const clearPendingTimers = useCallback(() => {
    if (wrongTimerRef.current !== null) {
      window.clearTimeout(wrongTimerRef.current);
      wrongTimerRef.current = null;
    }
    if (completeTimerRef.current !== null) {
      window.clearTimeout(completeTimerRef.current);
      completeTimerRef.current = null;
    }
  }, []);

  // Reset all board state cleanly whenever question, session, or assignment changes
  useEffect(() => {
    clearPendingTimers();
    questionSubmittedRef.current = false;
    dragRef.current = null;
    setMatchedByRow({});
    setSelectedCard(null);
    setSelectedSlot(null);
    setWrongFeedback(null);
    setDragState(null);
    setHoveredRowIdx(null);
    return clearPendingTimers;
  }, [currentIdx, q?.id, sessionSeed, assignment?.id, clearPendingTimers]);

  if (!q || groups.length !== 3) return null;

  const matchedCount = Object.keys(matchedByRow).length;
  const matchedValues = new Set<number>(Object.values(matchedByRow));

  const findRowAtPoint = (clientX: number, clientY: number): number | null => {
    const pad = 12;
    for (let i = 0; i < 3; i++) {
      if (matchedByRow[i] !== undefined) continue;
      const el = rowRefs.current[i];
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (
        clientX >= rect.left - pad &&
        clientX <= rect.right + pad &&
        clientY >= rect.top - pad &&
        clientY <= rect.bottom + pad
      ) {
        return i;
      }
    }
    return null;
  };

  const handleResetCurrentQuestion = (hasSubmitted: boolean) => {
    if (hasSubmitted || questionSubmittedRef.current) return;
    clearPendingTimers();
    dragRef.current = null;
    sound.playPop();
    setMatchedByRow({});
    setSelectedCard(null);
    setSelectedSlot(null);
    setWrongFeedback(null);
    setDragState(null);
    setHoveredRowIdx(null);
  };

  const explanationText = groups.map((g) => `${g.count} ${g.label}`).join(', ') + '.';

  return (
    <GameContainer
      game={game}
      student={student}
      mode={mode}
      level={level}
      semester={semester}
      weekFilter={weekFilter}
      assignment={assignment}
      totalQuestions={safePool.length}
      currentQuestionIndex={currentIdx}
      activeQuestion={q}
      promptText={q.prompt || 'Bé hãy đếm mỗi nhóm rồi ghép đúng 3 thẻ số vào ô trống nhé!'}
      instructions="Đếm số đồ vật ở mỗi nhóm, rồi kéo thẻ số vào ô trống bên cạnh hoặc chạm thẻ số rồi chạm ô trống nhé!"
      hint={q.hint || 'Bé đếm từng nhóm đồ vật từ trên xuống dưới rồi ghép đúng thẻ số bên dưới vào ô trống nhé!'}
      explanation={`Xuất sắc! Bé đã ghép đúng cả 3 nhóm: ${explanationText}`}
      hintLevel2="Bé đếm thật chậm từng đồ vật trong một nhóm, tìm thẻ số tương ứng bên dưới rồi chạm thẻ số và chạm ô trống bên cạnh nhóm đó nhé!"
      onChangeWeek={onChangeWeek}
      onNextQuestion={onNextQuestion}
      onRestartGame={() => {
        clearPendingTimers();
        questionSubmittedRef.current = false;
        dragRef.current = null;
        onRestartGame();
      }}
      onBackToMenu={onBackToMenu}
    >
      {({ handleAnswerSubmit, hasSubmitted }) => {
        const attemptPlaceCard = (rowIdx: number, cardValue: number) => {
          if (hasSubmitted || questionSubmittedRef.current) return;
          if (matchedByRow[rowIdx] !== undefined) return;
          if (matchedValues.has(cardValue)) return;

          const targetGroup = groups[rowIdx];
          if (!targetGroup) return;

          if (cardValue === targetGroup.count) {
            // Correct match for this group: turn green + play crisp "ting"!
            if (wrongTimerRef.current !== null) {
              window.clearTimeout(wrongTimerRef.current);
              wrongTimerRef.current = null;
            }
            const nextMatched: Record<number, number> = { ...matchedByRow, [rowIdx]: cardValue };
            setMatchedByRow(nextMatched);
            setSelectedCard(null);
            setSelectedSlot(null);
            setWrongFeedback(null);
            playMatchTingSound();

            // Complete the question ONLY ONCE when all 3 groups are matched correctly (no per-card stars!)
            if (Object.keys(nextMatched).length === 3 && !questionSubmittedRef.current) {
              questionSubmittedRef.current = true;
              completeTimerRef.current = window.setTimeout(() => {
                completeTimerRef.current = null;
                handleAnswerSubmit(true);
              }, 340);
            }
          } else {
            // Wrong match: gentle warm tone + brief visual feedback, allow immediate retry
            sound.playTryAgain();
            setSelectedCard(null);
            setSelectedSlot(null);
            setWrongFeedback({
              rowIdx,
              triedValue: cardValue,
              message: `Chưa đúng rồi! Bé đếm lại nhóm ${targetGroup.label} rồi thử ghép lại nhé!`,
            });
            if (wrongTimerRef.current !== null) {
              window.clearTimeout(wrongTimerRef.current);
            }
            wrongTimerRef.current = window.setTimeout(() => {
              wrongTimerRef.current = null;
              setWrongFeedback((curr) => (curr && curr.rowIdx === rowIdx ? null : curr));
            }, 950);
          }
        };

        const handleSlotOrRowClick = (rowIdx: number) => {
          if (hasSubmitted || questionSubmittedRef.current) return;
          if (matchedByRow[rowIdx] !== undefined) return;

          if (selectedCard !== null) {
            attemptPlaceCard(rowIdx, selectedCard);
          } else {
            sound.playPop();
            setSelectedSlot((prev) => (prev === rowIdx ? null : rowIdx));
          }
        };

        const handleCardPointerDown = (e: React.PointerEvent<HTMLButtonElement>, cardValue: number) => {
          if (hasSubmitted || questionSubmittedRef.current || matchedValues.has(cardValue)) return;
          if (e.button !== 0 && e.pointerType === 'mouse') return;

          try {
            e.currentTarget.setPointerCapture(e.pointerId);
          } catch {
            // Ignore pointer capture errors on older WebViews
          }

          const initial: ActiveDragState = {
            cardValue,
            pointerId: e.pointerId,
            startX: e.clientX,
            startY: e.clientY,
            x: e.clientX,
            y: e.clientY,
            isDragging: false,
          };
          dragRef.current = initial;
          setDragState(initial);
          setHoveredRowIdx(null);
        };

        const handleCardPointerMove = (e: React.PointerEvent<HTMLButtonElement>, cardValue: number) => {
          const active = dragRef.current;
          if (!active || active.cardValue !== cardValue || active.pointerId !== e.pointerId) return;
          const dx = e.clientX - active.startX;
          const dy = e.clientY - active.startY;
          const isDragging = active.isDragging || Math.hypot(dx, dy) > 8;

          if (isDragging) {
            const nextState: ActiveDragState = {
              ...active,
              x: e.clientX,
              y: e.clientY,
              isDragging: true,
            };
            dragRef.current = nextState;
            setDragState(nextState);
            setHoveredRowIdx(findRowAtPoint(e.clientX, e.clientY));
          }
        };

        const handleCardPointerUp = (e: React.PointerEvent<HTMLButtonElement>, cardValue: number) => {
          const active = dragRef.current;
          if (!active || active.cardValue !== cardValue || active.pointerId !== e.pointerId) return;

          try {
            if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
              e.currentTarget.releasePointerCapture(e.pointerId);
            }
          } catch {
            // Ignore release errors
          }

          const wasDragging = active.isDragging;
          const dropRow = wasDragging ? findRowAtPoint(e.clientX, e.clientY) : null;

          dragRef.current = null;
          setDragState(null);
          setHoveredRowIdx(null);

          if (wasDragging) {
            if (dropRow !== null) {
              attemptPlaceCard(dropRow, cardValue);
            }
            return;
          }

          // Clean tap/click on number card
          if (selectedSlot !== null && matchedByRow[selectedSlot] === undefined) {
            attemptPlaceCard(selectedSlot, cardValue);
            return;
          }
          sound.playPop();
          setSelectedCard((prev) => (prev === cardValue ? null : cardValue));
        };

        const handleCardPointerCancel = (e: React.PointerEvent<HTMLButtonElement>, cardValue: number) => {
          const active = dragRef.current;
          if (!active || active.cardValue !== cardValue || active.pointerId !== e.pointerId) return;
          dragRef.current = null;
          setDragState(null);
          setHoveredRowIdx(null);
        };

        const handleCardKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, cardValue: number) => {
          if (e.key !== 'Enter' && e.key !== ' ') return;
          if (hasSubmitted || questionSubmittedRef.current || matchedValues.has(cardValue)) return;
          e.preventDefault();
          if (selectedSlot !== null && matchedByRow[selectedSlot] === undefined) {
            attemptPlaceCard(selectedSlot, cardValue);
            return;
          }
          sound.playPop();
          setSelectedCard((prev) => (prev === cardValue ? null : cardValue));
        };

        const canReset = !hasSubmitted && !questionSubmittedRef.current && (matchedCount > 0 || selectedCard !== null || selectedSlot !== null);

        const getGroupVisualLayout = (count: number) => {
          // Trường hợp > 10 đồ vật (nếu có câu tùy biến): vẫn xếp tối đa 5 hình/hàng, tự xuống hàng gọn gàng
          if (count > 10) {
            return {
              containerClass:
                'grid grid-cols-5 w-full max-w-[196px] min-[390px]:max-w-[228px] sm:max-w-[264px] md:max-w-[300px] gap-1 min-[390px]:gap-1.5 sm:gap-2 place-items-center',
              tileClass:
                'w-full aspect-square max-w-[34px] min-[390px]:max-w-[40px] sm:max-w-[44px] md:max-w-[50px] flex items-center justify-center',
              emojiClass:
                'text-[clamp(24px,7.5vw,32px)] min-[390px]:text-[34px] sm:text-[40px] md:text-[46px] leading-none',
            };
          }

          // Nhóm từ 5 đến 10 đồ vật: tối đa 5 hình mỗi hàng, 6–10 tự động xuống hàng 2 thẳng cột
          if (count >= 5) {
            return {
              containerClass:
                'grid grid-cols-5 w-full max-w-[208px] min-[390px]:max-w-[242px] sm:max-w-[282px] md:max-w-[328px] gap-x-1 gap-y-1.5 min-[390px]:gap-x-1.5 min-[390px]:gap-y-1.5 sm:gap-2.5 md:gap-3 place-items-center',
              tileClass:
                'w-full aspect-square max-w-[38px] min-[390px]:max-w-[44px] sm:max-w-[48px] md:max-w-[56px] flex items-center justify-center',
              emojiClass:
                'text-[clamp(28px,8.8vw,36px)] min-[390px]:text-[38px] sm:text-[44px] md:text-[50px] leading-none',
            };
          }

          // Nhóm ít đồ vật (1 đến 4): xếp sát nhau vừa phải, khoảng cách đồng đều, không kéo giãn
          return {
            containerClass:
              'flex flex-wrap items-center justify-start gap-1.5 min-[390px]:gap-2 sm:gap-2.5 md:gap-3 max-w-full',
            tileClass:
              'w-[38px] h-[38px] min-[390px]:w-[44px] min-[390px]:h-[44px] sm:w-[48px] sm:h-[48px] md:w-[56px] md:h-[56px] flex items-center justify-center shrink-0',
            emojiClass:
              'text-[34px] min-[390px]:text-[40px] sm:text-[46px] md:text-[52px] leading-none',
          };
        };

        return (
          <div className="w-full max-w-[580px] mx-auto space-y-2.5 sm:space-y-3">
            {/* Thanh tiến độ gọn nhẹ + Nút Làm lại rõ ràng */}
            <div className="flex items-center justify-between gap-2 px-1">
              <div className="flex items-center gap-1.5 text-sm sm:text-base font-extrabold text-slate-700 tabular-nums">
                <span>Đã ghép đúng:</span>
                <span className={matchedCount === 3 ? 'text-emerald-700 font-black' : 'text-amber-800 font-black'}>
                  {matchedCount} / 3 nhóm
                </span>
              </div>

              <button
                type="button"
                onClick={() => handleResetCurrentQuestion(hasSubmitted)}
                disabled={!canReset}
                className={`inline-flex items-center justify-center gap-1.5 min-h-[42px] px-3.5 py-1.5 rounded-2xl font-black text-sm sm:text-base whitespace-nowrap shrink-0 transition-transform duration-150 ${
                  canReset
                    ? 'math-reset-btn'
                    : 'bg-slate-100 border-2 border-slate-200 text-slate-400 cursor-not-allowed'
                }`}
                aria-label="Làm lại câu hiện tại"
              >
                <RotateCcw className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                <span>Làm lại</span>
              </button>
            </div>

            {/* 3 Nhóm đồ vật (tối đa 5 hình/hàng, không tràn khung) + vùng cố định bên phải cho ô ghép */}
            <div className="space-y-2 sm:space-y-2.5">
              {groups.map((group, rowIdx) => {
                const matchedVal = matchedByRow[rowIdx];
                const isMatched = matchedVal !== undefined;
                const isWrong = wrongFeedback?.rowIdx === rowIdx;
                const isHovered = hoveredRowIdx === rowIdx && !isMatched;
                const isReadyForTap = !isMatched && !hasSubmitted && (selectedCard !== null || selectedSlot === rowIdx);
                const visualLayout = getGroupVisualLayout(group.count);

                return (
                  <div
                    key={`${q.id}-row-${rowIdx}`}
                    ref={(el) => {
                      rowRefs.current[rowIdx] = el;
                    }}
                    onClick={() => {
                      if (!isMatched && selectedCard !== null) {
                        handleSlotOrRowClick(rowIdx);
                      }
                    }}
                    className={`grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2.5 sm:gap-4 px-2.5 sm:px-4 py-2 sm:py-2.5 rounded-2xl sm:rounded-3xl border-2 transition-colors duration-150 ${
                      isMatched
                        ? 'bg-emerald-50/90 border-emerald-400 shadow-sm'
                        : isHovered
                        ? 'bg-sky-50 border-sky-400 ring-4 ring-sky-200/70 shadow-sm'
                        : isWrong
                        ? 'bg-rose-50/80 border-rose-300'
                        : selectedCard !== null
                        ? 'bg-amber-50/55 border-amber-300 hover:border-sky-400 cursor-pointer'
                        : 'bg-amber-50/45 border-amber-200/90'
                    }`}
                  >
                    {/* Vùng hiển thị nhóm đồ vật: khoảng cách đồng đều, không kéo giãn, tối đa 5 hình/hàng */}
                    <div
                      className="min-w-0 flex items-center justify-start py-0.5 pl-0.5 sm:pl-1"
                      aria-label={`Nhóm ${rowIdx + 1}: ${group.label}`}
                    >
                      <div className={visualLayout.containerClass}>
                        {Array.from({ length: group.count }).map((_, itemIdx) => (
                          <span key={itemIdx} className={visualLayout.tileClass}>
                            <span className={`select-none filter drop-shadow-xs ${visualLayout.emojiClass}`}>
                              {group.emoji}
                            </span>
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Vùng cố định bên phải dành riêng cho ô ghép thẻ số */}
                    <div className="shrink-0 pl-2.5 sm:pl-4 border-l border-amber-200/80 flex items-center justify-center">
                      <button
                        type="button"
                        disabled={isMatched || hasSubmitted}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSlotOrRowClick(rowIdx);
                        }}
                        aria-label={
                          isMatched
                            ? `Đã ghép đúng số ${matchedVal} cho nhóm ${rowIdx + 1}`
                            : `Ô trống ghép thẻ số cho nhóm ${rowIdx + 1}`
                        }
                        className={`relative w-[68px] h-[68px] sm:w-[80px] sm:h-[80px] md:w-[86px] md:h-[86px] rounded-2xl shrink-0 flex flex-col items-center justify-center select-none transition-transform duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300 ${
                          isWrong ? 'animate-math3-shake' : ''
                        } ${
                          isMatched
                            ? 'bg-emerald-500 border-3 border-emerald-600 text-white shadow-md cursor-default'
                            : isHovered
                            ? 'bg-sky-100 border-3 border-dashed border-sky-500 text-sky-700 scale-105 shadow-md cursor-pointer'
                            : isWrong
                            ? 'bg-rose-100 border-3 border-rose-400 text-rose-700 cursor-pointer'
                            : isReadyForTap
                            ? 'bg-sky-50 border-3 border-dashed border-sky-500 text-sky-600 ring-4 ring-sky-200/70 hover:scale-105 cursor-pointer'
                            : 'bg-white border-3 border-dashed border-amber-400 text-amber-400 hover:border-amber-500 hover:bg-amber-50/40 cursor-pointer'
                        }`}
                      >
                        {isMatched ? (
                          <>
                            <span className="math-number-display leading-none">{matchedVal}</span>
                            <span
                              className="absolute -top-2 -right-2 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white text-emerald-600 border-2 border-emerald-500 shadow flex items-center justify-center"
                              aria-hidden="true"
                            >
                              <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[3]" />
                            </span>
                          </>
                        ) : isWrong ? (
                          <span className="math-number-display leading-none">{wrongFeedback.triedValue}</span>
                        ) : (
                          <span className="text-3xl sm:text-4xl font-black leading-none">?</span>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Phản hồi nhẹ nhàng khi ghép sai hoặc hướng dẫn thao tác gọn gàng */}
            <div className="min-h-[22px] text-center px-2" aria-live="polite">
              {wrongFeedback ? (
                <p className="text-sm sm:text-base font-extrabold text-rose-600">
                  {wrongFeedback.message}
                </p>
              ) : selectedCard !== null && !hasSubmitted ? (
                <p className="text-sm sm:text-base font-extrabold text-sky-700">
                  Đã chọn số <span className="font-black text-lg tabular-nums">{selectedCard}</span> — chạm vào ô trống tương ứng!
                </p>
              ) : selectedSlot !== null && !hasSubmitted ? (
                <p className="text-sm sm:text-base font-extrabold text-sky-700">
                  Chạm một thẻ số bên dưới để ghép vào ô vừa chọn!
                </p>
              ) : !hasSubmitted ? (
                <p className="text-xs sm:text-sm font-bold text-slate-600">
                  Kéo thả thẻ số vào ô trống hoặc chạm thẻ số rồi chạm ô trống
                </p>
              ) : null}
            </div>

            {/* Khay 3 thẻ số đã xáo trộn vị trí ở phía dưới */}
            <div>
              <div className="grid grid-cols-3 gap-2.5 sm:gap-4 max-w-md mx-auto">
                {shuffledCards.map((cardValue) => {
                  const isUsed = matchedValues.has(cardValue);
                  const isSelected = selectedCard === cardValue && !isUsed;
                  const isBeingDragged = dragState?.cardValue === cardValue && dragState.isDragging;

                  if (isUsed) {
                    return (
                      <div
                        key={`card-used-${cardValue}`}
                        className="min-h-[68px] sm:min-h-[80px] rounded-2xl border-2 border-dashed border-emerald-300 bg-emerald-50/60 flex items-center justify-center gap-1.5 text-emerald-600 font-black text-base sm:text-lg select-none"
                        aria-label={`Thẻ số ${cardValue} đã ghép đúng`}
                      >
                        <Check className="w-5 h-5 stroke-[3]" />
                        <span className="tabular-nums">{cardValue}</span>
                      </div>
                    );
                  }

                  return (
                    <button
                      key={`card-${cardValue}`}
                      type="button"
                      disabled={hasSubmitted}
                      onPointerDown={(e) => handleCardPointerDown(e, cardValue)}
                      onPointerMove={(e) => handleCardPointerMove(e, cardValue)}
                      onPointerUp={(e) => handleCardPointerUp(e, cardValue)}
                      onPointerCancel={(e) => handleCardPointerCancel(e, cardValue)}
                      onKeyDown={(e) => handleCardKeyDown(e, cardValue)}
                      aria-pressed={isSelected}
                      aria-label={`Thẻ số ${cardValue}`}
                      className={`touch-none select-none min-h-[68px] sm:min-h-[80px] rounded-2xl math-option-digit flex items-center justify-center cursor-grab active:cursor-grabbing btn-game-3d transition-transform duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300 ${
                        isBeingDragged
                          ? 'opacity-35 scale-95 bg-amber-100 border-2 border-amber-300 text-amber-800'
                          : isSelected
                          ? 'bg-sky-50 border-3 border-sky-500 text-sky-900 ring-4 ring-sky-200/80 -translate-y-1.5'
                          : 'bg-white border-2 border-amber-300 text-amber-950 hover:bg-amber-50 hover:border-amber-400'
                      }`}
                    >
                      {cardValue}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Thẻ số nổi di chuyển mượt theo ngón tay / con trỏ khi kéo thả */}
            {dragState && dragState.isDragging && (
              <div
                aria-hidden="true"
                className="fixed top-0 left-0 z-50 pointer-events-none w-20 h-20 rounded-2xl bg-amber-400 border-3 border-amber-600 text-amber-950 font-black text-4xl tabular-nums shadow-2xl flex items-center justify-center will-change-transform"
                style={{
                  transform: `translate3d(${dragState.x - 40}px, ${dragState.y - 40}px, 0) scale(1.06)`,
                }}
              >
                {dragState.cardValue}
              </div>
            )}
          </div>
        );
      }}
    </GameContainer>
  );
};
