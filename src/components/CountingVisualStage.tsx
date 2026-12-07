import React, { useState, useEffect } from 'react';
import { Sparkles, CheckCircle2 } from 'lucide-react';
import { sound } from '../utils/sound';

export interface CountingVisualStageProps {
  itemType?: string; // 'bee' | 'strawberry' | 'carrot' | 'flower' | 'star' | 'apple' | 'fish' | string
  count: number;
  itemGraphicType?: string;
  emojiString?: string;
  prompt?: string;
  interactive?: boolean; // Cho phép học sinh / giáo viên chạm vào từng đối tượng để đánh dấu đã đếm
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Pedagogical Lotus Leaf Pond Graphic for Grade 1
 * Displays a serene lotus pond with a floating emerald lotus leaf, water ripples, dew drop,
 * and background lotus blossom.
 * Empty surface with ZERO bees and ZERO text revealing numbers.
 */
export const CuteLotusLeafSvg: React.FC<{ className?: string }> = ({ className = 'w-full h-full' }) => (
  <svg viewBox="0 0 260 175" className={`${className} drop-shadow-md select-none`}>
    <defs>
      <radialGradient id="pondGrad" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.95" />
        <stop offset="70%" stopColor="#BAE6FD" stopOpacity="0.65" />
        <stop offset="100%" stopColor="#7DD3FC" stopOpacity="0.25" />
      </radialGradient>
      <linearGradient id="leafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#34D399" />
        <stop offset="60%" stopColor="#10B981" />
        <stop offset="100%" stopColor="#059669" />
      </linearGradient>
    </defs>

    {/* Pond water ripples */}
    <ellipse cx="130" cy="115" rx="122" ry="50" fill="url(#pondGrad)" />
    <ellipse cx="130" cy="115" rx="102" ry="38" stroke="#38BDF8" strokeWidth="1.5" strokeOpacity="0.5" fill="none" />
    <ellipse cx="130" cy="115" rx="78" ry="28" stroke="#0284C7" strokeWidth="1" strokeOpacity="0.3" strokeDasharray="6 4" fill="none" />
    <path d="M 38 122 Q 52 118 66 122" stroke="#7DD3FC" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.6" />
    <path d="M 194 126 Q 208 122 222 126" stroke="#7DD3FC" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.6" />

    {/* Lotus Flower 1: Left Background (Added for balanced, natural composition) */}
    <g transform="translate(54, 64) scale(0.92)">
      {/* Small leaf pad in water */}
      <ellipse cx="0" cy="12" rx="14" ry="6" fill="#047857" opacity="0.3" />
      {/* Stem into water */}
      <path d="M 0 16 Q -2 26 2 34" stroke="#059669" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.6" />
      {/* Soft pink petals */}
      <path d="M 0 16 C -9 6 -7 -5 0 -14 C 7 -5 9 6 0 16 Z" fill="#F472B6" />
      <path d="M -7 15 C -16 6 -18 -3 -9 -10 C -3 -5 0 6 -7 15 Z" fill="#F9A8D4" />
      <path d="M 7 15 C 16 6 18 -3 9 -10 C 3 -5 0 6 7 15 Z" fill="#F9A8D4" />
      <path d="M 0 14 C -5 6 -4 -1 0 -8 C 4 -1 5 6 0 14 Z" fill="#FCE7F3" />
      {/* Golden center */}
      <circle cx="0" cy="3" r="3.2" fill="#FDE047" />
    </g>

    {/* Lotus Flower 2: Right Background (Preserved original blossom) */}
    <g transform="translate(206, 60) scale(0.95)">
      {/* Small leaf pad in water */}
      <ellipse cx="0" cy="12" rx="14" ry="6" fill="#047857" opacity="0.3" />
      {/* Stem into water */}
      <path d="M 0 16 Q 2 26 -2 34" stroke="#059669" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.6" />
      {/* Soft pink petals */}
      <path d="M 0 16 C -9 6 -7 -5 0 -14 C 7 -5 9 6 0 16 Z" fill="#F472B6" />
      <path d="M -7 15 C -16 6 -18 -3 -9 -10 C -3 -5 0 6 -7 15 Z" fill="#F9A8D4" />
      <path d="M 7 15 C 16 6 18 -3 9 -10 C 3 -5 0 6 7 15 Z" fill="#F9A8D4" />
      <path d="M 0 14 C -5 6 -4 -1 0 -8 C 4 -1 5 6 0 14 Z" fill="#FCE7F3" />
      {/* Golden center */}
      <circle cx="0" cy="3" r="3.5" fill="#FDE047" />
    </g>

    {/* Main Floating Lotus Leaf: Centered, enlarged by ~28% */}
    <g transform="translate(130, 110) scale(1.28)">
      {/* Leaf shadow in water */}
      <ellipse cx="2" cy="10" rx="74" ry="36" fill="#064E3B" opacity="0.25" />

      {/* Main leaf body with characteristic notch */}
      <path
        d="M 0 -36 
           C 40 -36 74 -18 75 4 
           C 76 22 42 38 0 38 
           C -42 38 -76 22 -75 4 
           C -74 -18 -40 -36 -6 -36 
           L 0 -8 
           L 6 -36 Z"
        fill="url(#leafGrad)"
        stroke="#047857"
        strokeWidth="2.8"
      />

      {/* Radial Leaf Veins */}
      <line x1="0" y1="-8" x2="0" y2="36" stroke="#047857" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
      <line x1="0" y1="-8" x2="52" y2="-10" stroke="#047857" strokeWidth="1.6" strokeLinecap="round" opacity="0.75" />
      <line x1="0" y1="-8" x2="-52" y2="-10" stroke="#047857" strokeWidth="1.6" strokeLinecap="round" opacity="0.75" />
      <line x1="0" y1="-8" x2="48" y2="20" stroke="#047857" strokeWidth="1.6" strokeLinecap="round" opacity="0.75" />
      <line x1="0" y1="-8" x2="-48" y2="20" stroke="#047857" strokeWidth="1.6" strokeLinecap="round" opacity="0.75" />
      <line x1="0" y1="-8" x2="26" y2="-28" stroke="#047857" strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />
      <line x1="0" y1="-8" x2="-26" y2="-28" stroke="#047857" strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />

      {/* Pure clear morning dew drop on leaf */}
      <ellipse cx="20" cy="8" rx="6" ry="4.5" fill="#FFFFFF" fillOpacity="0.85" stroke="#7DD3FC" strokeWidth="0.8" />
      <circle cx="18" cy="6.5" r="1.5" fill="#FFFFFF" />
      <circle cx="-16" cy="14" r="2.5" fill="#FFFFFF" fillOpacity="0.75" />
      <circle cx="2" cy="-18" r="1.8" fill="#FFFFFF" fillOpacity="0.7" />
    </g>
  </svg>
);

/**
 * Animated 3D Cartoon Bee SVG for Grade 1 Kids
 */
export const CuteCartoonBeeSvg: React.FC<{ className?: string }> = ({ className = 'w-full h-full' }) => (
  <svg viewBox="0 0 100 100" className={`${className} drop-shadow-md select-none`}>
    {/* Wings */}
    <ellipse
      cx="38"
      cy="30"
      rx="16"
      ry="10"
      transform="rotate(-30 38 30)"
      fill="#BAE6FD"
      fillOpacity="0.85"
      stroke="#38BDF8"
      strokeWidth="2"
      className="animate-pulse"
      style={{ animationDuration: '1.2s' }}
    />
    <ellipse
      cx="62"
      cy="30"
      rx="16"
      ry="10"
      transform="rotate(30 62 30)"
      fill="#BAE6FD"
      fillOpacity="0.85"
      stroke="#38BDF8"
      strokeWidth="2"
      className="animate-pulse"
      style={{ animationDuration: '1.2s' }}
    />
    {/* Bee body */}
    <ellipse cx="50" cy="55" rx="28" ry="24" fill="#FBBF24" stroke="#D97706" strokeWidth="3" />
    {/* Stripes */}
    <path d="M 32 45 Q 50 49 68 45" stroke="#78350F" strokeWidth="5" strokeLinecap="round" />
    <path d="M 28 56 Q 50 61 72 56" stroke="#78350F" strokeWidth="5" strokeLinecap="round" />
    <path d="M 33 67 Q 50 71 67 67" stroke="#78350F" strokeWidth="4.5" strokeLinecap="round" />
    {/* Eyes */}
    <circle cx="42" cy="48" r="4.5" fill="#78350F" />
    <circle cx="40.5" cy="46.5" r="1.5" fill="white" />
    <circle cx="58" cy="48" r="4.5" fill="#78350F" />
    <circle cx="56.5" cy="46.5" r="1.5" fill="white" />
    {/* Rosy Cheeks */}
    <circle cx="35" cy="54" r="3" fill="#FDA4AF" opacity="0.8" />
    <circle cx="65" cy="54" r="3" fill="#FDA4AF" opacity="0.8" />
    {/* Smile */}
    <path d="M 46 54 Q 50 58 54 54" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    {/* Stinger */}
    <polygon points="50,80 47,88 53,88" fill="#78350F" />
  </svg>
);

export const CountingVisualStage: React.FC<CountingVisualStageProps> = ({
  itemType = 'bee',
  count = 3,
  itemGraphicType,
  emojiString,
  prompt = '',
  interactive = true,
  size = 'md',
  className = '',
}) => {
  const [countedIndices, setCountedIndices] = useState<number[]>([]);

  // Reset counted indices whenever question changes
  useEffect(() => {
    setCountedIndices([]);
  }, [count, prompt, itemType]);

  // Safety: clamp count to minimum 0 and max 30 for safety
  const safeCount = Math.max(0, Math.min(30, count ?? 0));

  // Determine label for display
  const getItemName = (type: string) => {
    switch (type) {
      case 'bee':
        return 'chú ong vàng';
      case 'strawberry':
        return 'quả dâu tây';
      case 'carrot':
        return 'củ cà rốt';
      case 'flower':
        return 'bông hoa';
      case 'star':
        return 'ngôi sao';
      case 'apple':
        return 'quả táo';
      case 'fish':
        return 'chú cá';
      default:
        return 'hình vẽ';
    }
  };

  const handleItemClick = (idx: number) => {
    if (!interactive) return;
    sound.playPop();
    setCountedIndices((prev) => {
      if (prev.includes(idx)) {
        return prev.filter((i) => i !== idx);
      }
      return [...prev, idx];
    });
  };

  // Determine dynamic sizing based on object count and container mode
  const isSmallMode = size === 'sm';

  let itemContainerClass = '';
  let emojiSizeClass = '';
  let beeSvgSizeClass = '';
  let stagePaddingClass = 'py-4 px-3 sm:py-5 sm:px-6';
  let stageMinHeightClass = 'min-h-[140px]';

  if (isSmallMode) {
    if (safeCount <= 1) {
      itemContainerClass = 'w-20 h-20 sm:w-24 sm:h-24 p-2';
      emojiSizeClass = 'text-5xl sm:text-6xl';
      beeSvgSizeClass = 'w-16 h-16 sm:w-20 sm:h-20';
      stageMinHeightClass = 'min-h-[100px]';
    } else if (safeCount <= 3) {
      itemContainerClass = 'w-14 h-14 sm:w-16 sm:h-16 p-1.5';
      emojiSizeClass = 'text-3xl sm:text-4xl';
      beeSvgSizeClass = 'w-12 h-12 sm:w-14 sm:h-14';
      stageMinHeightClass = 'min-h-[90px]';
    } else if (safeCount <= 6) {
      itemContainerClass = 'w-11 h-11 sm:w-13 sm:h-13 p-1';
      emojiSizeClass = 'text-2xl sm:text-3xl';
      beeSvgSizeClass = 'w-9 h-9 sm:w-11 sm:h-11';
      stageMinHeightClass = 'min-h-[95px]';
    } else {
      itemContainerClass = 'w-9 h-9 sm:w-11 sm:h-11 p-1';
      emojiSizeClass = 'text-xl sm:text-2xl';
      beeSvgSizeClass = 'w-8 h-8 sm:w-9 sm:h-9';
      stageMinHeightClass = 'min-h-[100px]';
    }
  } else {
    // Mode md & lg (Student gameplay & Teacher preview modal)
    if (safeCount === 1) {
      // 1 đối tượng: hình rất lớn, nổi bật, căn giữa, khung không thừa khoảng trống
      itemContainerClass = 'w-44 h-44 sm:w-56 sm:h-56 md:w-64 md:h-64 p-4 sm:p-6';
      emojiSizeClass = 'text-7xl sm:text-8xl md:text-9xl';
      beeSvgSizeClass = 'w-36 h-36 sm:w-48 sm:h-48 md:w-56 md:h-56';
      stagePaddingClass = 'py-5 px-4 sm:py-7 sm:px-6';
      stageMinHeightClass = 'min-h-[180px] sm:min-h-[220px]';
    } else if (safeCount <= 3) {
      // 2–3 đối tượng: hình lớn, sắp xếp cân đối
      itemContainerClass = 'w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44 p-3 sm:p-4';
      emojiSizeClass = 'text-6xl sm:text-7xl md:text-8xl';
      beeSvgSizeClass = 'w-24 h-24 sm:w-30 sm:h-30 md:w-36 md:h-36';
      stagePaddingClass = 'py-5 px-4 sm:py-6 sm:px-6';
      stageMinHeightClass = 'min-h-[170px] sm:min-h-[210px]';
    } else if (safeCount <= 6) {
      // 4–6 đối tượng: hình vừa, rõ ràng
      itemContainerClass = 'w-22 h-22 sm:w-26 sm:h-26 md:w-30 md:h-30 p-2.5 sm:p-3';
      emojiSizeClass = 'text-5xl sm:text-6xl';
      beeSvgSizeClass = 'w-18 h-18 sm:w-22 sm:h-22 md:w-24 md:h-24';
      stagePaddingClass = 'py-4 px-3 sm:py-5 sm:px-6';
      stageMinHeightClass = 'min-h-[170px] sm:min-h-[200px]';
    } else {
      // 7–10 đối tượng: bố trí thành hai hàng cân đối, dễ đếm
      itemContainerClass = 'w-18 h-18 sm:w-20 sm:h-20 md:w-24 md:h-24 p-2 sm:p-2.5';
      emojiSizeClass = 'text-3xl sm:text-4xl md:text-5xl';
      beeSvgSizeClass = 'w-14 h-14 sm:w-16 sm:h-16 md:w-18 md:h-18';
      stagePaddingClass = 'py-4 px-3 sm:py-5 sm:px-4';
      stageMinHeightClass = 'min-h-[180px] sm:min-h-[220px]';
    }
  }

  const isLotusPond = safeCount === 0 && /lá sen|ao sen/i.test(prompt);
  const stageBgClass = isLotusPond
    ? 'bg-gradient-to-b from-sky-50 via-teal-50/70 to-emerald-50 border-teal-300'
    : 'bg-amber-50/70 border-amber-300';

  const renderSingleItem = (index: number) => {
    const isBee = itemType === 'bee' || itemGraphicType === 'bee_svg' || (emojiString && emojiString.includes('🐝'));
    const stickerByType: Record<string, string> = {
      bee: 'bee', strawberry: 'strawberry', carrot: 'carrot', flower: 'flower', star: 'star',
      apple: 'apple', fish: 'fish', banana: 'banana', orange: 'orange', watermelon: 'watermelon',
      grape: 'grape', butterfly: 'butterfly', duck: 'duck', chick: 'chick', rabbit: 'rabbit', book: 'book',
    };

    if (isBee) {
      return (
        <div className={`${beeSvgSizeClass} flex items-center justify-center transition-transform`}>
          <img src="/assets/stickers/bee.webp" alt="" aria-hidden="true" className="w-full h-full object-contain drop-shadow-sm" />
        </div>
      );
    }

    let emoji = '🐝';
    if (itemType === 'strawberry') emoji = '🍓';
    else if (itemType === 'carrot') emoji = '🥕';
    else if (itemType === 'flower') emoji = '🌻';
    else if (itemType === 'star') emoji = '⭐';
    else if (itemType === 'apple') emoji = '🍎';
    else if (itemType === 'fish') emoji = '🐠';
    else if (itemType === 'banana') emoji = '🍌';
    else if (itemType === 'orange') emoji = '🍊';
    else if (itemType === 'watermelon') emoji = '🍉';
    else if (itemType === 'grape') emoji = '🍇';
    else if (itemType === 'butterfly') emoji = '🦋';
    else if (itemType === 'duck') emoji = '🦆';
    else if (itemType === 'chick') emoji = '🐥';
    else if (itemType === 'rabbit') emoji = '🐰';
    else if (itemType === 'balloon') emoji = '🎈';
    else if (itemType === 'pencil') emoji = '✏️';
    else if (itemType === 'book') emoji = '📘';
    else if (itemType === 'leaf') emoji = '🍃';
    else if (itemType === 'cupcake') emoji = '🧁';
    else if (emojiString) {
      const emojis = emojiString.trim().split(/\s+/).filter(Boolean);
      emoji = emojis[index % emojis.length] || emojis[0] || '🐝';
    }

    const stickerByEmoji: Record<string, string> = {
      '🍓': 'strawberry', '🥕': 'carrot', '🌻': 'flower', '⭐': 'star', '🌟': 'star',
      '🍎': 'apple', '🐠': 'fish', '🐟': 'fish', '🍌': 'banana', '🍊': 'orange', '🍉': 'watermelon',
      '🍇': 'grape', '🦋': 'butterfly', '🦆': 'duck', '🐥': 'chick', '🐰': 'rabbit', '📘': 'book',
    };
    const sticker = stickerByType[itemType] || stickerByEmoji[emoji];
    return (
      <span className={`${emojiSizeClass} select-none filter drop-shadow-sm transition-transform leading-none flex items-center justify-center`}>
        {sticker ? (
          <img src={`/assets/stickers/${sticker}.webp`} alt="" aria-hidden="true" className="w-[1.15em] h-[1.15em] object-contain" />
        ) : emoji}
      </span>
    );
  };

  const renderItemButton = (idx: number) => {
    const isCounted = countedIndices.includes(idx);

    return (
      <button
        key={idx}
        type="button"
        disabled={!interactive}
        onClick={() => handleItemClick(idx)}
        aria-label={`${isCounted ? 'Bỏ đánh dấu' : 'Đánh dấu'} ${getItemName(itemType)} thứ ${idx + 1} ${isCounted ? 'đã đếm' : 'khi đếm'}`}
        className={`relative ${itemContainerClass} rounded-3xl transition-all duration-200 transform flex items-center justify-center ${
          interactive ? 'cursor-pointer active:scale-95' : 'cursor-default'
        } ${
          isCounted
            ? 'bg-amber-100 shadow-lg border-3 border-amber-500 scale-105 ring-4 ring-amber-300/70'
            : 'bg-white/95 hover:bg-white shadow-md border-2 border-amber-200 hover:border-amber-400 hover:scale-105'
        }`}
        title={interactive ? 'Chạm để đánh dấu đã đếm' : undefined}
      >
        {renderSingleItem(idx)}

        {/* Gentle glow sparkle when touched - NO NUMBER DIGIT */}
        {isCounted && (
          <span className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full bg-amber-500 text-white flex items-center justify-center shadow-md ring-2 ring-white">
            <Sparkles className="w-3.5 h-3.5" />
          </span>
        )}
      </button>
    );
  };

  return (
    <div className={`space-y-2.5 w-full ${className}`}>
      {/* Top Interactive Bar - keeps tap-to-mark & reset without displaying numeric tap counter */}
      {interactive && (
        <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs">
          <div className="font-bold text-emerald-900 flex items-center gap-1.5">
            <span>
              {safeCount === 0
                ? 'Quan sát khung hình và chọn số lượng đúng:'
                : `Chạm vào từng ${getItemName(itemType)} để đánh dấu khi đếm:`}
            </span>
          </div>
          {safeCount > 0 && countedIndices.length > 0 && (
            <button
              type="button"
              onClick={() => setCountedIndices([])}
              className="px-3 py-1 rounded-full bg-white border border-amber-300 text-amber-900 hover:bg-amber-50 font-bold text-xs shadow-2xs cursor-pointer"
            >
              Đếm lại
            </button>
          )}
        </div>
      )}

      {/* Clean Neutral Counting Stage */}
      <div
        className={`relative ${stagePaddingClass} ${stageBgClass} ${stageMinHeightClass} rounded-3xl border-3 shadow-inner flex flex-col items-center justify-center overflow-hidden transition-all`}
      >
        {/* Render Items */}
        {safeCount === 0 ? (
          <div className="py-2 px-4 flex flex-col items-center justify-center w-full max-w-md mx-auto">
            {isLotusPond ? (
              <button
                type="button"
                disabled={!interactive}
                onClick={() => {
                  if (interactive) sound.playPop();
                }}
                className={`relative w-56 h-40 sm:w-72 sm:h-52 md:w-80 md:h-56 flex items-center justify-center transition-transform ${
                  interactive ? 'cursor-pointer active:scale-98' : 'cursor-default'
                }`}
                title={interactive ? 'Chiếc lá sen' : undefined}
              >
                <CuteLotusLeafSvg />
              </button>
            ) : (
              <div className="w-48 h-32 sm:w-60 sm:h-40 flex items-center justify-center rounded-3xl bg-white/80 border-2 border-dashed border-amber-300" />
            )}
          </div>
        ) : safeCount <= 6 || isSmallMode ? (
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5 md:gap-6 w-full max-w-2xl mx-auto">
            {Array.from({ length: safeCount }).map((_, idx) => renderItemButton(idx))}
          </div>
        ) : (
          /* 7-10 objects: Two organized rows for easy counting */
          <div className="flex flex-col items-center justify-center gap-3 sm:gap-4 md:gap-5 w-full max-w-2xl mx-auto">
            {/* Row 1 */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 md:gap-5">
              {Array.from({ length: Math.ceil(safeCount / 2) }).map((_, idx) => renderItemButton(idx))}
            </div>
            {/* Row 2 */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 md:gap-5">
              {Array.from({ length: Math.floor(safeCount / 2) }).map((_, idx) =>
                renderItemButton(Math.ceil(safeCount / 2) + idx)
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
