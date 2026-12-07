import React, { useState } from 'react';
import { Volume2, Sparkles } from 'lucide-react';
import { sound } from '../utils/sound';

export type MascotMood = 'greeting' | 'guide' | 'praise' | 'encourage' | 'thinking' | 'celebrate';

interface OngVangProps {
  mood?: MascotMood;
  message?: string;
  size?: 'sm' | 'md' | 'lg' | 'hero';
  layout?: 'horizontal' | 'vertical';
  showSpeechBubble?: boolean;
  onBubbleClick?: () => void;
  className?: string;
  showAudioBadge?: boolean;
  use3DArt?: boolean;
}

const MASCOT_3D_SRC = '/assets/home/mascot-ong-vang-gen.webp';
const MASCOT_POSES_SRC = '/assets/home/mascot-ong-vang-poses.webp';

export const OngVang: React.FC<OngVangProps> = ({
  mood = 'greeting',
  message,
  size = 'md',
  layout = 'horizontal',
  showSpeechBubble = true,
  onBubbleClick,
  className = '',
  showAudioBadge = false,
  use3DArt,
}) => {
  const [mascotImgFailed, setMascotImgFailed] = useState(false);
  const shouldRender3D = (use3DArt ?? true) && !mascotImgFailed;
  const getDefaultMessage = (): string => {
    switch (mood) {
      case 'greeting':
        return 'Xin chào bạn! Ong Vàng rất vui được đồng hành cùng bạn học Toán và Tiếng Việt!';
      case 'guide':
        return 'Hãy quan sát thật kỹ và chạm chọn câu trả lời đúng nhé!';
      case 'praise':
        return 'Tuyệt vời! Bạn giỏi lắm! Chúng mình cùng tiến lên nào!';
      case 'encourage':
        return 'Bạn hãy thử lại nhé! Đừng lo lắng, chúng mình cùng suy nghĩ thêm nào!';
      case 'thinking':
        return 'Đang suy nghĩ... Bạn nhỏ ơi, cùng tớ tìm đáp án nhé!';
      case 'celebrate':
        return 'Hoan hô! Chúc mừng bạn đã hoàn thành xuất sắc thử thách!';
      default:
        return 'Cùng Ong Vàng học vui mỗi ngày nhé!';
    }
  };

  const displayText = message || getDefaultMessage();

  const handleSpeak = (e: React.MouseEvent) => {
    e.stopPropagation();
    sound.speakVietnamese(displayText);
    if (onBubbleClick) onBubbleClick();
  };

  // Dimensions based on size
  const sizeMap = {
    sm: { width: 64, height: 64, bubbleMax: 'max-w-xs text-xs' },
    md: { width: 96, height: 96, bubbleMax: 'max-w-sm text-sm' },
    lg: { width: 140, height: 140, bubbleMax: 'max-w-md text-base' },
    hero: { width: 180, height: 180, bubbleMax: 'max-w-lg text-lg' },
  };

  const currentSize = sizeMap[size];

  // Visual emotion tweaks in SVG
  const isHappy = mood === 'praise' || mood === 'celebrate' || mood === 'greeting';
  const isSurprised = mood === 'thinking';
  const shouldWave = mood === 'greeting' || mood === 'celebrate';
  const isVertical = layout === 'vertical';

  return (
    <div
      className={`relative flex ${
        isVertical ? 'flex-col items-center gap-2.5 text-center' : 'items-center gap-3'
      } select-none ${className}`}
    >
      {/* 3D Cartoon Ong Vàng Mascot (or SVG fallback / in-game compact vector) */}
      <div
        className={`relative shrink-0 cursor-pointer group transition-transform duration-200 hover:scale-[1.03] active:scale-95 ${
          shouldRender3D ? '' : 'animate-float'
        }`}
        onClick={handleSpeak}
        title="Bấm vào Ong Vàng để nghe bạn ấy trò chuyện!"
      >
        {shouldRender3D ? (
          <div
            className={`relative rounded-full p-1.5 bg-gradient-to-br from-[#FFFDF7] via-[#FFE680] to-[#FFC107] shadow-[0_12px_26px_-10px_rgba(217,119,6,0.42)] ring-4 ring-white/90 ${
              size === 'hero'
                ? 'w-28 h-28 sm:w-36 sm:h-36 lg:w-40 lg:h-40'
                : size === 'lg'
                ? 'w-28 h-28 sm:w-32 sm:h-32'
                : size === 'md'
                ? 'w-24 h-24 sm:w-28 sm:h-28'
                : 'w-16 h-16'
            }`}
          >
            {size === 'hero' ? (
              <div
                role="img"
                aria-label="Ong Vàng hướng dẫn bé học bằng bảng, sách và bút chì"
                className="w-full h-full rounded-full bg-no-repeat bg-[#FFFDF5]"
                style={{
                  backgroundImage: `url(${MASCOT_POSES_SRC})`,
                  backgroundSize: '400% 190%',
                  backgroundPosition: `${(mood === 'guide' ? 1 : mood === 'thinking' ? 2 : mood === 'praise' || mood === 'celebrate' ? 3 : 0) * 100 / 3}% 45%`,
                }}
              />
            ) : (
              <img
                src={MASCOT_3D_SRC}
                alt="Ong Vàng đeo cặp sách xanh, cầm bút chì và vẫy tay chào"
                referrerPolicy="no-referrer"
                onError={() => setMascotImgFailed(true)}
                className="w-full h-full rounded-full object-cover object-center bg-[#FFFDF5]"
              />
            )}
          </div>
        ) : (
        <svg
          width={size === 'hero' ? undefined : currentSize.width}
          height={size === 'hero' ? undefined : currentSize.height}
          viewBox="0 0 160 160"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={
            size === 'hero'
              ? 'w-32 h-32 sm:w-40 sm:h-40 lg:w-44 lg:h-44 drop-shadow-lg'
              : 'drop-shadow-lg'
          }
        >
          {/* Wings with gentle flutter animation */}
          <g className="animate-wing origin-[70px_50px]">
            {/* Left Top Wing */}
            <ellipse
              cx="55"
              cy="40"
              rx="24"
              ry="14"
              transform="rotate(-30 55 40)"
              fill="#BAE6FD"
              fillOpacity="0.85"
              stroke="#38BDF8"
              strokeWidth="2.5"
            />
            {/* Wing shine */}
            <ellipse cx="52" cy="38" rx="14" ry="6" transform="rotate(-30 52 38)" fill="white" fillOpacity="0.6" />
          </g>

          <g className="animate-wing origin-[95px_50px]">
            {/* Right Top Wing */}
            <ellipse
              cx="105"
              cy="40"
              rx="24"
              ry="14"
              transform="rotate(30 105 40)"
              fill="#BAE6FD"
              fillOpacity="0.85"
              stroke="#38BDF8"
              strokeWidth="2.5"
            />
            <ellipse cx="108" cy="38" rx="14" ry="6" transform="rotate(30 108 38)" fill="white" fillOpacity="0.6" />
          </g>

          {/* Blue Student Backpack */}
          <rect x="42" y="75" width="22" height="32" rx="8" fill="#0284C7" stroke="#0369A1" strokeWidth="2.5" />
          <rect x="44" y="80" width="18" height="8" rx="4" fill="#38BDF8" />
          <circle cx="53" cy="98" r="3" fill="#FCD34D" />

          {/* Chubby Round Bee Body (Rich Golden Honey Yellow) */}
          <ellipse cx="80" cy="92" rx="42" ry="46" fill="#FBBF24" stroke="#D97706" strokeWidth="3" />

          {/* 3D Body Gradient Highlight */}
          <ellipse cx="74" cy="80" rx="30" ry="24" fill="#FDE68A" fillOpacity="0.6" />

          {/* Warm Brown Stripes */}
          <path
            d="M 46 82 Q 80 92 114 82"
            stroke="#78350F"
            strokeWidth="9"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 44 102 Q 80 114 116 102"
            stroke="#78350F"
            strokeWidth="9"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 52 120 Q 80 130 108 120"
            stroke="#78350F"
            strokeWidth="7"
            strokeLinecap="round"
            fill="none"
          />

          {/* Tiny Stinger (friendly rounded) */}
          <path d="M 80 138 Q 80 148 80 148" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />

          {/* Bee Round Head */}
          <circle cx="80" cy="58" r="32" fill="#FDE047" stroke="#D97706" strokeWidth="3" />
          {/* Head 3D sheen */}
          <ellipse cx="72" cy="46" rx="18" ry="10" fill="white" fillOpacity="0.5" />

          {/* Antennae */}
          <path d="M 68 30 Q 56 16 50 18" stroke="#78350F" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <circle cx="50" cy="18" r="5" fill="#F59E0B" stroke="#78350F" strokeWidth="2" />

          <path d="M 92 30 Q 104 16 110 18" stroke="#78350F" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <circle cx="110" cy="18" r="5" fill="#F59E0B" stroke="#78350F" strokeWidth="2" />

          {/* Rosy Cheeks */}
          <ellipse cx="60" cy="67" rx="7" ry="5" fill="#F472B6" fillOpacity="0.6" />
          <ellipse cx="100" cy="67" rx="7" ry="5" fill="#F472B6" fillOpacity="0.6" />

          {/* Big Cartoon Eyes */}
          {/* Left Eye */}
          <circle cx="68" cy="54" r="8" fill="#1E293B" />
          <circle cx="66" cy="51" r="3.2" fill="white" />
          <circle cx="70" cy="56" r="1.5" fill="white" />

          {/* Right Eye */}
          <circle cx="92" cy="54" r="8" fill="#1E293B" />
          <circle cx="90" cy="51" r="3.2" fill="white" />
          <circle cx="94" cy="56" r="1.5" fill="white" />

          {/* Cute Friendly Smile */}
          {isHappy ? (
            <path
              d="M 72 65 Q 80 75 88 65"
              stroke="#78350F"
              strokeWidth="3.5"
              strokeLinecap="round"
              fill="#F43F5E"
            />
          ) : isSurprised ? (
            <ellipse cx="80" cy="67" rx="4" ry="6" fill="#78350F" />
          ) : (
            <path d="M 73 66 Q 80 72 87 66" stroke="#78350F" strokeWidth="3" strokeLinecap="round" fill="none" />
          )}

          {/* Tiny Red Shoes / Feet */}
          <ellipse cx="65" cy="136" rx="8" ry="5" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
          <ellipse cx="95" cy="136" rx="8" ry="5" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />

          {/* Little Hand holding a golden pencil (gentle friendly wave on greeting/celebrate) */}
          <g
            className={shouldWave ? 'animate-wave-hand' : undefined}
            style={{ transformOrigin: '116px 88px' }}
          >
            <circle cx="116" cy="88" r="7" fill="#FBBF24" stroke="#D97706" strokeWidth="2" />
            <rect
              x="116"
              y="74"
              width="6"
              height="20"
              rx="2"
              transform="rotate(25 116 74)"
              fill="#F59E0B"
              stroke="#78350F"
              strokeWidth="1.5"
            />
            <polygon points="123,73 126,67 129,74" fill="#EF4444" />
          </g>
        </svg>
        )}

        {/* Audio badge indicator on hover */}
        {showAudioBadge && !shouldRender3D && (
          <div className="absolute -bottom-1 -right-1 bg-amber-500 text-white p-1.5 rounded-full shadow-md group-hover:scale-110 transition-transform">
            <Volume2 className="w-3.5 h-3.5" />
          </div>
        )}
      </div>

      {/* Speech Bubble */}
      {showSpeechBubble && (
        <div
          onClick={handleSpeak}
          className={`relative bg-white/95 backdrop-blur-sm border-2 border-amber-300/90 rounded-2xl shadow-sm hover:shadow-md transition-all cursor-pointer group ${
            isVertical
              ? 'w-full max-w-md px-3.5 py-2.5 text-left'
              : `p-3 sm:p-4 ${currentSize.bubbleMax}`
          }`}
        >
          {/* Arrow pointing to Bee */}
          {isVertical ? (
            <>
              <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-0 h-0 border-l-8 border-l-transparent border-r-8 border-r-transparent border-b-8 border-b-amber-300"></div>
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-6 border-l-transparent border-r-6 border-r-transparent border-b-6 border-b-white"></div>
            </>
          ) : (
            <>
              <div className="absolute top-1/2 -left-2.5 -translate-y-1/2 w-0 h-0 border-t-8 border-t-transparent border-b-8 border-b-transparent border-r-8 border-r-amber-300"></div>
              <div className="absolute top-1/2 -left-2 -translate-y-1/2 w-0 h-0 border-t-6 border-t-transparent border-b-6 border-b-transparent border-r-6 border-r-white"></div>
            </>
          )}

          {isVertical ? (
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-amber-800 font-black text-xs sm:text-[13px] tracking-wide flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#FF8A34]" />
                  Ong Vàng chào bé
                </span>
                <button
                  type="button"
                  onClick={handleSpeak}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 min-h-[36px] rounded-xl bg-gradient-to-r from-[#FF8A34] to-[#FFA726] hover:from-[#F2741F] hover:to-[#FF9800] text-white font-black text-xs sm:text-[13px] border-b-2 border-[#C85A0A] shadow-xs active:translate-y-0.5 transition-all cursor-pointer whitespace-nowrap"
                  title="Nghe Ong Vàng đọc lời chào bằng tiếng Việt"
                  aria-label="Nghe Ong Vàng đọc lời chào"
                >
                  <Volume2 className="w-4 h-4 shrink-0 stroke-[2.5]" />
                  <span>Nghe lời chào</span>
                </button>
              </div>
              <p className="text-slate-700 font-semibold text-sm sm:text-[15px] leading-relaxed">
                {displayText}
              </p>
            </div>
          ) : (
            <div className="flex items-start gap-2">
              <span className="text-amber-500 font-bold shrink-0 text-xs uppercase tracking-wider flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '6s' }} /> Ong Vàng:
              </span>
              <p className="text-slate-800 font-semibold leading-relaxed grow">{displayText}</p>
              <button
                type="button"
                onClick={handleSpeak}
                className="shrink-0 p-1 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-800 transition-colors cursor-pointer"
                title="Nghe Ong Vàng nói"
                aria-label="Nghe Ong Vàng nói"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
