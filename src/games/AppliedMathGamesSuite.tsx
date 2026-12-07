import React, { useState, useEffect, useMemo } from 'react';
import { Home } from 'lucide-react';
import {
  GameDefinition,
  StudentProfile,
  GameMode,
  DifficultyLevel,
  AssignmentItem,
  Semester,
  WeekFilterConfig,
} from '../types';
import { GameContainer } from '../components/GameContainer';
import { getApprovedWeekMapForGame, getAssignmentQuestionsForPlay } from '../utils/questionBank';
import { getRichBankForGameBySemester } from '../utils/semesterClassifier';
import { sampleGameSession } from '../utils/sessionSampler';
import { MATH_HK1_GAME_IDS, MATH_HK2_GAME_IDS, sampleSmartVnHk1Session } from '../utils/smartVnHk1Selector';
import {
  filterPoolByWeekScope,
  getWeekFilterSessionKey,
  getWeekFilterSummaryLabel,
  isWeekFilterActive,
} from '../utils/weekFilter';
import {
  DailyClockQuestion,
  SharingStoryQuestion,
  AppliedMeasureQuestion,
  RulerObjectSpec,
  GeometryDetectiveQuestion,
  GeoVisualKey,
  WeeklyCalendarQuestion,
  AppliedSubLevel,
} from '../data/questionsMathApplied5';
import {
  CanonicalShapeOptionIcon,
  detectCanonicalShapeKey,
} from '../components/ShapeCardGraphics';
import { shuffleMathOptions } from '../utils/mathOptionShuffle';

interface AppliedMathGamesSuiteProps {
  game: GameDefinition;
  student: StudentProfile | null;
  mode: GameMode;
  level: DifficultyLevel;
  semester?: Semester;
  weekFilter?: WeekFilterConfig | null;
  assignment?: AssignmentItem | null;
  onChangeWeek?: () => void;
  onBackToMenu: () => void;
}

// Đã dùng chung bộ chọn câu hỏi chống lặp giữa các lượt chơi liên tiếp từ ../utils/sessionSampler

// ==================== ANALOG CLOCK SVG (MATH-21) ====================
const AnalogClockSvg: React.FC<{
  hour: number;
  size?: number;
  highlight?: boolean;
  className?: string;
}> = ({
  hour,
  size = 152,
  highlight = false,
  className,
}) => {
  const normalizedHour = ((hour % 12) + 12) % 12 || 12;
  const hourAngleDeg = (normalizedHour % 12) * 30;
  const hourRad = ((hourAngleDeg - 90) * Math.PI) / 180;
  const hx = 100 + 40 * Math.cos(hourRad);
  const hy = 100 + 40 * Math.sin(hourRad);

  return (
    <svg
      viewBox="0 0 200 200"
      width={className ? undefined : size}
      height={className ? undefined : size}
      className={className || 'mx-auto select-none'}
      role="img"
      aria-label={`Đồng hồ chỉ ${normalizedHour} giờ đúng`}
    >
      {/* Viền đồng hồ */}
      <circle
        cx="100"
        cy="100"
        r="93"
        fill={highlight ? '#fef3c7' : '#ffffff'}
        stroke={highlight ? '#d97706' : '#f59e0b'}
        strokeWidth="8"
      />
      <circle cx="100" cy="100" r="85" fill="none" stroke="#fde68a" strokeWidth="2.5" />

      {/* 12 vạch và số giờ to rõ chính xác */}
      {[12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((num, idx) => {
        const deg = idx * 30;
        const rad = ((deg - 90) * Math.PI) / 180;
        const isQuarter = num % 3 === 0;
        const tx = 100 + 64 * Math.cos(rad);
        const ty = 100 + 64 * Math.sin(rad);
        const tick1x = 100 + (isQuarter ? 78 : 80) * Math.cos(rad);
        const tick1y = 100 + (isQuarter ? 78 : 80) * Math.sin(rad);
        const tick2x = 100 + 86 * Math.cos(rad);
        const tick2y = 100 + 86 * Math.sin(rad);
        return (
          <g key={num}>
            <line
              x1={tick1x}
              y1={tick1y}
              x2={tick2x}
              y2={tick2y}
              stroke={isQuarter ? '#78350f' : '#94a3b8'}
              strokeWidth={isQuarter ? '3.5' : '2'}
              strokeLinecap="round"
            />
            <text
              x={tx}
              y={ty}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize={isQuarter ? '21' : '18'}
              fontWeight="900"
              fill={num === 12 ? '#0284c7' : '#0f172a'}
            >
              {num}
            </text>
          </g>
        );
      })}

      {/* Kim dài (phút - màu xanh đậm, dài chạm gần số 12) */}
      <line
        x1="100"
        y1="100"
        x2="100"
        y2="28"
        stroke="#0369a1"
        strokeWidth="5"
        strokeLinecap="round"
      />
      {/* Kim ngắn (giờ - màu đỏ nổi bật, ngắn và dày rõ rệt) */}
      <line
        x1="100"
        y1="100"
        x2={hx}
        y2={hy}
        stroke="#dc2626"
        strokeWidth="8.5"
        strokeLinecap="round"
      />
      {/* Tâm đồng hồ */}
      <circle cx="100" cy="100" r="8" fill="#dc2626" stroke="#ffffff" strokeWidth="2.5" />
    </svg>
  );
};

// ==================== SHARING VISUAL STAGE (MATH-22) ====================
const QuantityCluster: React.FC<{
  count: number;
  emoji: string;
  label: string;
  tone: 'amber' | 'emerald' | 'rose';
}> = ({ count, emoji, label, tone }) => {
  const toneClasses =
    tone === 'emerald'
      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
      : tone === 'rose'
        ? 'bg-rose-50 border-rose-200 text-rose-900'
        : 'bg-white border-amber-200 text-amber-950';

  const tens = Math.floor(count / 10);
  const ones = count % 10;
  const itemEmojiSize =
    count <= 6
      ? 'text-4xl sm:text-5xl'
      : count <= 12
      ? 'text-3xl sm:text-4xl'
      : 'text-2xl sm:text-3xl';

  return (
    <div className={`flex-1 min-w-[130px] p-3.5 sm:p-4 rounded-2xl border-2 shadow-xs ${toneClasses}`}>
      <p className="text-sm sm:text-base font-black tracking-wide opacity-90 mb-2">
        {label}
      </p>
      {count <= 20 ? (
        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 min-h-[68px]">
          {Array.from({ length: count }).map((_, idx) => (
            <span key={idx} className={`${itemEmojiSize} leading-none select-none`}>
              {emoji}
            </span>
          ))}
        </div>
      ) : (
        <div className="space-y-2 min-h-[68px] flex flex-col items-center justify-center">
          {tens > 0 && (
            <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
              {Array.from({ length: tens }).map((_, idx) => (
                <div
                  key={idx}
                  className="px-2.5 py-1 rounded-xl bg-amber-100/90 border border-amber-300 flex items-center gap-1 text-sm sm:text-base font-black text-amber-900 shadow-2xs"
                  title="1 nhóm gồm 10 đồ vật"
                >
                  <span className="text-xl sm:text-2xl leading-none">{emoji}</span>
                  <span>×10</span>
                </div>
              ))}
            </div>
          )}
          {ones > 0 && (
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {Array.from({ length: ones }).map((_, idx) => (
                <span key={idx} className="text-2xl sm:text-3xl leading-none select-none">
                  {emoji}
                </span>
              ))}
            </div>
          )}
        </div>
      )}
      <p className="mt-2 text-2xl sm:text-3xl font-black tabular-nums">{count}</p>
    </div>
  );
};

// ==================== EXACT CM RULER SVG (MATH-23) ====================
const RulerMeasureSvg: React.FC<{ q: AppliedMeasureQuestion }> = ({ q }) => {
  const padLeft = 36;
  const unitPx = 46;
  const width = padLeft * 2 + q.rulerMaxCm * unitPx; // 624px for 12cm
  const isStacked = q.mode === 'compare_diff' && q.objects.length >= 2;
  const rulerY = isStacked ? 128 : 84;
  const height = rulerY + 62;

  const cmToX = (cm: number) => padLeft + cm * unitPx;

  const renderObjectBar = (obj: RulerObjectSpec, yCenter: number, idx: number) => {
    const x1 = cmToX(obj.startCm);
    const x2 = cmToX(obj.endCm);
    const lenPx = Math.max(20, x2 - x1);

    return (
      <g key={`${obj.name}-${idx}`}>
        {/* Đường gióng nét đứt chính xác xuống vạch thước */}
        <line
          x1={x1}
          y1={yCenter + 12}
          x2={x1}
          y2={rulerY}
          stroke="#dc2626"
          strokeWidth="1.8"
          strokeDasharray="4 3"
        />
        <line
          x1={x2}
          y1={yCenter + 12}
          x2={x2}
          y2={rulerY}
          stroke="#dc2626"
          strokeWidth="1.8"
          strokeDasharray="4 3"
        />

        {/* Tên đồ vật phía trên */}
        <text
          x={(x1 + x2) / 2}
          y={yCenter - 16}
          textAnchor="middle"
          fontSize="15"
          fontWeight="900"
          fill="#1e293b"
        >
          {obj.name}
        </text>

        {/* Hình vẽ đồ vật trải chính xác từ x1 đến x2 */}
        {obj.kind === 'pencil' && (
          <g>
            {/* Tẩy cuối bút */}
            <rect x={x1} y={yCenter - 9} width={14} height={18} rx={3} fill="#fda4af" stroke="#be123c" strokeWidth="1.6" />
            {/* Khớp kim loại */}
            <rect x={x1 + 12} y={yCenter - 9} width={8} height={18} fill="#cbd5e1" stroke="#475569" strokeWidth="1.4" />
            {/* Thân bút chì */}
            <rect
              x={x1 + 20}
              y={yCenter - 9}
              width={Math.max(10, lenPx - 42)}
              height={18}
              fill={obj.color}
              stroke="#92400e"
              strokeWidth="1.6"
            />
            {/* Đầu gọt gỗ + ngòi chì chạm chính xác x2 */}
            <polygon
              points={`${x2 - 22},${yCenter - 9} ${x2},${yCenter} ${x2 - 22},${yCenter + 9}`}
              fill="#fde68a"
              stroke="#92400e"
              strokeWidth="1.5"
            />
            <polygon
              points={`${x2 - 7},${yCenter - 3} ${x2},${yCenter} ${x2 - 7},${yCenter + 3}`}
              fill="#1e293b"
            />
          </g>
        )}

        {obj.kind === 'crayon' && (
          <g>
            <rect
              x={x1}
              y={yCenter - 9}
              width={Math.max(16, lenPx - 18)}
              height={18}
              rx={3}
              fill={obj.color}
              stroke="#1e293b"
              strokeWidth="1.5"
            />
            <rect x={x1 + 14} y={yCenter - 9} width={10} height={18} fill="#ffffff" fillOpacity="0.45" />
            <rect x={x2 - 32} y={yCenter - 9} width={10} height={18} fill="#ffffff" fillOpacity="0.45" />
            <polygon
              points={`${x2 - 18},${yCenter - 8} ${x2},${yCenter - 2} ${x2},${yCenter + 2} ${x2 - 18},${yCenter + 8}`}
              fill={obj.color}
              stroke="#1e293b"
              strokeWidth="1.5"
            />
          </g>
        )}

        {obj.kind === 'eraser' && (
          <g>
            <rect x={x1} y={yCenter - 11} width={lenPx} height={22} rx={5} fill={obj.color} stroke="#9d174d" strokeWidth="1.8" />
            <rect x={x1} y={yCenter - 11} width={Math.min(34, lenPx * 0.4)} height={22} rx={4} fill="#38bdf8" stroke="#0369a1" strokeWidth="1.6" />
          </g>
        )}

        {obj.kind === 'ribbon' && (
          <g>
            <rect x={x1} y={yCenter - 8} width={lenPx} height={16} rx={3} fill={obj.color} stroke="#4c1d95" strokeWidth="1.5" />
            <line x1={x1 + 4} y1={yCenter} x2={x2 - 4} y2={yCenter} stroke="#ffffff" strokeWidth="2" strokeDasharray="6 4" />
          </g>
        )}

        {obj.kind === 'stick' && (
          <g>
            <rect x={x1} y={yCenter - 7} width={lenPx} height={14} rx={7} fill={obj.color} stroke="#1e293b" strokeWidth="1.5" />
          </g>
        )}

        {obj.kind === 'paperclip' && (
          <g>
            <rect x={x1} y={yCenter - 9} width={lenPx} height={18} rx={9} fill="none" stroke={obj.color} strokeWidth="4.5" />
            <rect x={x1 + 10} y={yCenter - 4} width={Math.max(12, lenPx - 24)} height={8} rx={4} fill="none" stroke="#0369a1" strokeWidth="2.5" />
          </g>
        )}

        {obj.kind === 'comb' && (
          <g>
            <rect x={x1} y={yCenter - 11} width={lenPx} height={9} rx={4} fill={obj.color} stroke="#831843" strokeWidth="1.5" />
            {Array.from({ length: Math.max(6, Math.floor(lenPx / 12)) }).map((_, i) => {
              const tx = x1 + 6 + i * ((lenPx - 12) / Math.max(5, Math.floor(lenPx / 12) - 1));
              return (
                <line
                  key={i}
                  x1={tx}
                  y1={yCenter - 2}
                  x2={tx}
                  y2={yCenter + 11}
                  stroke="#9d174d"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              );
            })}
          </g>
        )}

        {obj.kind === 'paintbrush' && (
          <g>
            <rect x={x1} y={yCenter - 6} width={Math.max(20, lenPx - 46)} height={12} rx={6} fill={obj.color} stroke="#0369a1" strokeWidth="1.5" />
            <rect x={x2 - 46} y={yCenter - 7} width={16} height={14} fill="#e2e8f0" stroke="#475569" strokeWidth="1.4" />
            <path
              d={`M ${x2 - 30} ${yCenter - 7} Q ${x2 - 12} ${yCenter - 11} ${x2} ${yCenter} Q ${x2 - 12} ${yCenter + 11} ${x2 - 30} ${yCenter + 7} Z`}
              fill="#b45309"
              stroke="#78350f"
              strokeWidth="1.5"
            />
          </g>
        )}

        {obj.kind === 'leaf' && (
          <g>
            <path
              d={`M ${x1} ${yCenter} Q ${(x1 + x2) / 2} ${yCenter - 18} ${x2} ${yCenter} Q ${(x1 + x2) / 2} ${yCenter + 18} ${x1} ${yCenter} Z`}
              fill={obj.color}
              stroke="#14532d"
              strokeWidth="1.8"
            />
            <line x1={x1 + 4} y1={yCenter} x2={x2 - 6} y2={yCenter} stroke="#dcfce7" strokeWidth="2" />
          </g>
        )}

        {obj.kind === 'spoon' && (
          <g>
            <rect x={x1} y={yCenter - 5} width={Math.max(24, lenPx - 46)} height={10} rx={5} fill="#cbd5e1" stroke="#475569" strokeWidth="1.6" />
            <ellipse cx={x2 - 23} cy={yCenter} rx={23} ry={11} fill="#e2e8f0" stroke="#475569" strokeWidth="1.8" />
          </g>
        )}
      </g>
    );
  };

  return (
    <div className="w-full pb-1">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto max-w-[760px] mx-auto select-none"
        role="img"
        aria-label="Thước kẻ chia vạch xăng-ti-mét chính xác"
      >
        {/* Các đồ vật cần đo */}
        {isStacked ? (
          <>
            {renderObjectBar(q.objects[0], 34, 0)}
            {renderObjectBar(q.objects[1], 88, 1)}
          </>
        ) : (
          q.objects.map((obj, idx) => renderObjectBar(obj, 42, idx))
        )}

        {/* Thân thước kẻ vàng chuẩn vạch cm */}
        <rect
          x={padLeft - 14}
          y={rulerY}
          width={q.rulerMaxCm * unitPx + 28}
          height={56}
          rx={8}
          fill="#fef08a"
          stroke="#b45309"
          strokeWidth="2.8"
        />

        {/* Vạch chia từng 0.5 cm và 1 cm */}
        {Array.from({ length: q.rulerMaxCm * 2 + 1 }).map((_, halfIdx) => {
          const cm = halfIdx / 2;
          const isMajor = halfIdx % 2 === 0;
          const x = cmToX(cm);
          return (
            <g key={halfIdx}>
              <line
                x1={x}
                y1={rulerY}
                x2={x}
                y2={rulerY + (isMajor ? 22 : 13)}
                stroke="#78350f"
                strokeWidth={isMajor ? '2.8' : '1.6'}
              />
              {isMajor && (
                <text
                  x={x}
                  y={rulerY + 44}
                  textAnchor="middle"
                  fontSize="19"
                  fontWeight="900"
                  fill="#78350f"
                >
                  {cm}
                </text>
              )}
            </g>
          );
        })}

        {/* Ghi rõ đơn vị xăng-ti-mét góc phải thước */}
        <text
          x={width - 18}
          y={rulerY + 51}
          textAnchor="end"
          fontSize="11"
          fontWeight="800"
          fill="#92400e"
        >
          cm
        </text>
      </svg>
    </div>
  );
};

// ==================== GEOMETRY DETECTIVE SVG (MATH-24) ====================
type CompositeHighlightTarget = 'square' | 'circle' | 'triangle' | 'rectangle' | 'all' | null;

const resolveCompositeHighlightTarget = (q: GeometryDetectiveQuestion): CompositeHighlightTarget => {
  if (q.visualKey === 'scene_tree' && q.correctAnswer === 'Hình chữ nhật') {
    return 'rectangle';
  }
  if (q.kind !== 'count_composite') return null;
  if (/tất cả mấy hình\?|gộp.*được mấy hình/i.test(q.prompt)) return 'all';
  if (/hình vuông/i.test(q.prompt)) return 'square';
  if (/hình tròn/i.test(q.prompt)) return 'circle';
  if (/hình tam giác/i.test(q.prompt)) return 'triangle';
  if (/hình chữ nhật/i.test(q.prompt)) return 'rectangle';
  return null;
};

const HighlightCountBadge: React.FC<{ x: number; y: number; n: number }> = ({ x, y, n }) => (
  <g>
    <circle cx={x} cy={y} r="12" fill="#059669" stroke="#ffffff" strokeWidth="2.8" />
    <text
      x={x}
      y={y + 4.5}
      textAnchor="middle"
      fontSize="13"
      fontWeight="900"
      fill="#ffffff"
    >
      {n}
    </text>
  </g>
);

const GeometryDetectiveVisual: React.FC<{
  visualKey: GeoVisualKey;
  label: string;
  highlightTarget?: CompositeHighlightTarget;
}> = ({ visualKey, label, highlightTarget = null }) => {
  const isHi = (shape: 'square' | 'circle' | 'triangle' | 'rectangle') =>
    highlightTarget === 'all' || highlightTarget === shape;
  const dimOpacity = (shape: 'square' | 'circle' | 'triangle' | 'rectangle') =>
    highlightTarget && !isHi(shape) ? 0.28 : 1;

  const objectSvgClass =
    'w-[78%] max-w-[265px] sm:max-w-[310px] md:max-w-[335px] h-auto max-h-[225px] sm:max-h-[255px] md:max-h-[275px] mx-auto block';
  const wideObjectSvgClass =
    'w-[84%] max-w-[340px] sm:max-w-[400px] md:max-w-[430px] h-auto max-h-[210px] sm:max-h-[240px] md:max-h-[260px] mx-auto block';
  const compositeSvgClass =
    'w-[82%] max-w-[310px] sm:max-w-[360px] md:max-w-[390px] h-auto max-h-[255px] sm:max-h-[290px] md:max-h-[315px] mx-auto block';
  const wideCompositeSvgClass =
    'w-[85%] max-w-[350px] sm:max-w-[415px] md:max-w-[450px] h-auto max-h-[235px] sm:max-h-[265px] md:max-h-[285px] mx-auto block';

  switch (visualKey) {
    case 'handkerchief_square':
      return (
        <svg viewBox="34 12 112 112" className={objectSvgClass} role="img" aria-label={label}>
          <rect x="42" y="20" width="96" height="96" rx="4" fill="#fef08a" stroke="#d97706" strokeWidth="4" />
          <rect x="52" y="30" width="76" height="76" fill="none" stroke="#f59e0b" strokeWidth="2.2" strokeDasharray="5 4" />
          <circle cx="90" cy="68" r="10" fill="#fb7185" />
          <circle cx="78" cy="56" r="5" fill="#38bdf8" />
          <circle cx="102" cy="80" r="5" fill="#34d399" />
        </svg>
      );
    case 'tile_square':
      return (
        <svg viewBox="34 12 112 112" className={objectSvgClass} role="img" aria-label={label}>
          <rect x="42" y="20" width="96" height="96" fill="#e0f2fe" stroke="#0284c7" strokeWidth="4" />
          <path d="M90 20 V116 M42 68 H138" stroke="#7dd3fc" strokeWidth="2.2" />
          <polygon points="90,38 118,68 90,98 62,68" fill="#38bdf8" fillOpacity="0.45" stroke="#0369a1" strokeWidth="2.5" />
        </svg>
      );
    case 'paper_flat_square':
      return (
        <svg viewBox="34 12 112 112" className={objectSvgClass} role="img" aria-label={label}>
          <rect x="42" y="20" width="96" height="96" fill="#fbcfe8" stroke="#db2777" strokeWidth="4" />
          <text x="90" y="74" textAnchor="middle" fontSize="13" fontWeight="800" fill="#9d174d">Giấy màu</text>
        </svg>
      );
    case 'clock_circle':
      return (
        <AnalogClockSvg
          hour={3}
          className="w-[76%] max-w-[235px] sm:max-w-[265px] md:max-w-[285px] h-auto aspect-square mx-auto block select-none"
        />
      );
    case 'wheel_circle':
      return (
        <svg viewBox="28 8 124 124" className={objectSvgClass} role="img" aria-label={label}>
          <circle cx="90" cy="70" r="52" fill="#f1f5f9" stroke="#1e293b" strokeWidth="9" />
          <circle cx="90" cy="70" r="10" fill="#f59e0b" stroke="#78350f" strokeWidth="2.5" />
          {[0, 45, 90, 135].map((deg) => (
            <line
              key={deg}
              x1="90"
              y1="22"
              x2="90"
              y2="118"
              stroke="#64748b"
              strokeWidth="2.5"
              transform={`rotate(${deg} 90 70)`}
            />
          ))}
        </svg>
      );
    case 'coin_flat_circle':
      return (
        <svg viewBox="30 10 120 120" className={objectSvgClass} role="img" aria-label={label}>
          <circle cx="90" cy="70" r="52" fill="#ffffff" stroke="#0ea5e9" strokeWidth="4.5" />
          <circle cx="90" cy="70" r="36" fill="#f0f9ff" stroke="#7dd3fc" strokeWidth="2.5" />
        </svg>
      );
    case 'sign_triangle':
      return (
        <svg viewBox="22 6 136 122" className={objectSvgClass} role="img" aria-label={label}>
          <polygon points="90,14 148,118 32,118" fill="#fde047" stroke="#dc2626" strokeWidth="7" strokeLinejoin="round" />
          <rect x="86" y="48" width="8" height="36" rx="4" fill="#1e293b" />
          <circle cx="90" cy="98" r="5" fill="#1e293b" />
        </svg>
      );
    case 'flag_triangle':
      return (
        <svg viewBox="32 10 124 124" className={objectSvgClass} role="img" aria-label={label}>
          <line x1="42" y1="16" x2="42" y2="128" stroke="#78350f" strokeWidth="5.5" strokeLinecap="round" />
          <polygon points="44,24 146,56 44,88" fill="#ef4444" stroke="#991b1b" strokeWidth="3.5" strokeLinejoin="round" />
          <circle cx="76" cy="56" r="8" fill="#fde047" />
        </svg>
      );
    case 'board_rect':
      return (
        <svg viewBox="8 12 184 106" className={wideObjectSvgClass} role="img" aria-label={label}>
          <rect x="16" y="20" width="168" height="90" rx="5" fill="#15803d" stroke="#92400e" strokeWidth="7" />
          <text x="100" y="72" textAnchor="middle" fontSize="18" fontWeight="800" fill="#ffffff">TOÁN LỚP 1</text>
        </svg>
      );
    case 'door_rect':
      return (
        <svg viewBox="38 6 84 128" className={objectSvgClass} role="img" aria-label={label}>
          <rect x="46" y="12" width="68" height="116" rx="3" fill="#d97706" stroke="#78350f" strokeWidth="4" />
          <rect x="56" y="24" width="48" height="38" fill="#fef3c7" stroke="#92400e" strokeWidth="2.5" />
          <circle cx="104" cy="76" r="4.5" fill="#fde047" />
        </svg>
      );
    case 'dice_cube':
      return (
        <svg viewBox="26 10 128 130" className={objectSvgClass} role="img" aria-label={label}>
          {/* Khối lập phương 3D rõ 3 mặt */}
          <polygon points="90,16 146,44 90,72 34,44" fill="#ffffff" stroke="#1e293b" strokeWidth="3.5" strokeLinejoin="round" />
          <polygon points="34,44 90,72 90,132 34,104" fill="#f1f5f9" stroke="#1e293b" strokeWidth="3.5" strokeLinejoin="round" />
          <polygon points="146,44 90,72 90,132 146,104" fill="#e2e8f0" stroke="#1e293b" strokeWidth="3.5" strokeLinejoin="round" />
          {/* Chấm xúc xắc */}
          <circle cx="90" cy="44" r="6" fill="#dc2626" />
          <circle cx="52" cy="74" r="5" fill="#1e293b" />
          <circle cx="72" cy="102" r="5" fill="#1e293b" />
          <circle cx="110" cy="78" r="5" fill="#1e293b" />
          <circle cx="128" cy="90" r="5" fill="#1e293b" />
          <circle cx="110" cy="108" r="5" fill="#1e293b" />
        </svg>
      );
    case 'rubik_cube':
      return (
        <svg viewBox="26 10 128 130" className={objectSvgClass} role="img" aria-label={label}>
          <polygon points="90,16 146,44 90,72 34,44" fill="#fde047" stroke="#1e293b" strokeWidth="3.5" strokeLinejoin="round" />
          <polygon points="34,44 90,72 90,132 34,104" fill="#3b82f6" stroke="#1e293b" strokeWidth="3.5" strokeLinejoin="round" />
          <polygon points="146,44 90,72 90,132 146,104" fill="#ef4444" stroke="#1e293b" strokeWidth="3.5" strokeLinejoin="round" />
          {/* Đường chia ô 2x2 */}
          <line x1="62" y1="30" x2="118" y2="58" stroke="#1e293b" strokeWidth="2.8" />
          <line x1="118" y1="30" x2="62" y2="58" stroke="#1e293b" strokeWidth="2.8" />
          <line x1="62" y1="58" x2="62" y2="118" stroke="#1e293b" strokeWidth="2.8" />
          <line x1="34" y1="74" x2="90" y2="102" stroke="#1e293b" strokeWidth="2.8" />
          <line x1="118" y1="58" x2="118" y2="118" stroke="#1e293b" strokeWidth="2.8" />
          <line x1="146" y1="74" x2="90" y2="102" stroke="#1e293b" strokeWidth="2.8" />
        </svg>
      );
    case 'gift_cube':
      return (
        <svg viewBox="28 12 124 128" className={objectSvgClass} role="img" aria-label={label}>
          <polygon points="90,20 144,47 90,74 36,47" fill="#fbcfe8" stroke="#be185d" strokeWidth="3.5" strokeLinejoin="round" />
          <polygon points="36,47 90,74 90,132 36,105" fill="#f472b6" stroke="#be185d" strokeWidth="3.5" strokeLinejoin="round" />
          <polygon points="144,47 90,74 90,132 144,105" fill="#ec4899" stroke="#be185d" strokeWidth="3.5" strokeLinejoin="round" />
          {/* Dải ruy-băng vàng */}
          <line x1="63" y1="33" x2="117" y2="60" stroke="#fde047" strokeWidth="7" />
          <line x1="117" y1="33" x2="63" y2="60" stroke="#fde047" strokeWidth="7" />
          <line x1="63" y1="60" x2="63" y2="118" stroke="#fde047" strokeWidth="7" />
          <line x1="117" y1="60" x2="117" y2="118" stroke="#fde047" strokeWidth="7" />
        </svg>
      );
    case 'milk_box':
      return (
        <svg viewBox="46 0 92 142" className={objectSvgClass} role="img" aria-label={label}>
          {/* Hộp sữa 3D dạng khối hộp chữ nhật đứng */}
          <polygon points="56,28 96,16 128,28 88,40" fill="#bae6fd" stroke="#0369a1" strokeWidth="3" strokeLinejoin="round" />
          <polygon points="56,28 88,40 88,134 56,122" fill="#38bdf8" stroke="#0369a1" strokeWidth="3" strokeLinejoin="round" />
          <polygon points="88,40 128,28 128,122 88,134" fill="#0284c7" stroke="#0369a1" strokeWidth="3" strokeLinejoin="round" />
          <text x="108" y="88" textAnchor="middle" fontSize="13" fontWeight="900" fill="#ffffff">SỮA</text>
          {/* Ống hút nhỏ */}
          <polyline points="92,24 92,8 106,6" fill="none" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'brick_box':
      return (
        <svg viewBox="16 18 168 102" className={wideObjectSvgClass} role="img" aria-label={label}>
          <polygon points="24,52 72,26 176,46 128,72" fill="#fb923c" stroke="#9a3412" strokeWidth="3.2" strokeLinejoin="round" />
          <polygon points="24,52 128,72 128,112 24,92" fill="#ea580c" stroke="#9a3412" strokeWidth="3.2" strokeLinejoin="round" />
          <polygon points="128,72 176,46 176,86 128,112" fill="#c2410c" stroke="#9a3412" strokeWidth="3.2" strokeLinejoin="round" />
        </svg>
      );
    case 'fridge_box':
      return (
        <svg viewBox="46 4 96 140" className={objectSvgClass} role="img" aria-label={label}>
          <polygon points="56,20 96,10 132,20 92,30" fill="#e2e8f0" stroke="#334155" strokeWidth="3" strokeLinejoin="round" />
          <polygon points="56,20 92,30 92,138 56,128" fill="#f8fafc" stroke="#334155" strokeWidth="3" strokeLinejoin="round" />
          <polygon points="92,30 132,20 132,128 92,138" fill="#cbd5e1" stroke="#334155" strokeWidth="3" strokeLinejoin="round" />
          <line x1="56" y1="62" x2="92" y2="72" stroke="#334155" strokeWidth="2.8" />
          <line x1="84" y1="38" x2="84" y2="56" stroke="#0284c7" strokeWidth="3.8" strokeLinecap="round" />
          <line x1="84" y1="80" x2="84" y2="108" stroke="#0284c7" strokeWidth="3.8" strokeLinecap="round" />
        </svg>
      );
    case 'pencil_case_box':
      return (
        <svg viewBox="14 22 182 90" className={wideObjectSvgClass} role="img" aria-label={label}>
          <polygon points="22,52 62,30 188,46 148,68" fill="#a7f3d0" stroke="#047857" strokeWidth="3" strokeLinejoin="round" />
          <polygon points="22,52 148,68 148,104 22,88" fill="#34d399" stroke="#047857" strokeWidth="3" strokeLinejoin="round" />
          <polygon points="148,68 188,46 188,82 148,104" fill="#059669" stroke="#047857" strokeWidth="3" strokeLinejoin="round" />
          <text x="85" y="83" textAnchor="middle" fontSize="13" fontWeight="900" fill="#064e3b">HỘP BÚT</text>
        </svg>
      );
    case 'tissue_box':
      return (
        <svg viewBox="20 14 160 112" className={wideObjectSvgClass} role="img" aria-label={label}>
          <polygon points="28,58 72,36 172,52 128,74" fill="#fef3c7" stroke="#b45309" strokeWidth="3" strokeLinejoin="round" />
          <polygon points="28,58 128,74 128,118 28,102" fill="#fbbf24" stroke="#b45309" strokeWidth="3" strokeLinejoin="round" />
          <polygon points="128,74 172,52 172,96 128,118" fill="#d97706" stroke="#b45309" strokeWidth="3" strokeLinejoin="round" />
          <path d="M84 52 Q96 18 114 28 Q112 46 116 56 Z" fill="#ffffff" stroke="#94a3b8" strokeWidth="2.2" />
        </svg>
      );
    case 'scene_house':
      return (
        <svg viewBox="32 6 156 158" className={compositeSvgClass} role="img" aria-label={label}>
          {/* 1 hình tam giác (mái nhà) */}
          <polygon
            points="110,14 178,72 42,72"
            fill="#ef4444"
            stroke="#991b1b"
            strokeWidth="3"
            strokeLinejoin="round"
            opacity={dimOpacity('triangle')}
          />
          {/* 1 hình vuông lớn (thân nhà 84x84) */}
          <rect
            x="68"
            y="72"
            width="84"
            height="84"
            fill="#fef08a"
            stroke="#ca8a04"
            strokeWidth="3"
            opacity={dimOpacity('square')}
          />
          {/* 2 hình vuông nhỏ (2 cửa sổ 22x22) */}
          <rect
            x="78"
            y="86"
            width="22"
            height="22"
            fill="#38bdf8"
            stroke="#0369a1"
            strokeWidth="2.5"
            opacity={dimOpacity('square')}
          />
          <rect
            x="120"
            y="86"
            width="22"
            height="22"
            fill="#38bdf8"
            stroke="#0369a1"
            strokeWidth="2.5"
            opacity={dimOpacity('square')}
          />
          {/* 1 hình chữ nhật (cửa ra vào 24x38) */}
          <rect
            x="98"
            y="118"
            width="24"
            height="38"
            fill="#92400e"
            stroke="#451a03"
            strokeWidth="2.5"
            opacity={dimOpacity('rectangle')}
          />

          {/* Lớp tô sáng & đánh số sau khi trả lời đúng */}
          {highlightTarget === 'triangle' && (
            <g>
              <polygon points="110,14 178,72 42,72" fill="none" stroke="#fde047" strokeWidth="9" strokeLinejoin="round" opacity="0.7" />
              <polygon points="110,14 178,72 42,72" fill="none" stroke="#10b981" strokeWidth="4.5" strokeLinejoin="round" />
              <HighlightCountBadge x={110} y={50} n={1} />
            </g>
          )}
          {highlightTarget === 'square' && (
            <g>
              <rect x="68" y="72" width="84" height="84" fill="none" stroke="#fde047" strokeWidth="9" opacity="0.7" />
              <rect x="68" y="72" width="84" height="84" fill="none" stroke="#10b981" strokeWidth="4.5" />
              <rect x="78" y="86" width="22" height="22" fill="none" stroke="#fde047" strokeWidth="7" opacity="0.75" />
              <rect x="78" y="86" width="22" height="22" fill="none" stroke="#10b981" strokeWidth="3.5" />
              <rect x="120" y="86" width="22" height="22" fill="none" stroke="#fde047" strokeWidth="7" opacity="0.75" />
              <rect x="120" y="86" width="22" height="22" fill="none" stroke="#10b981" strokeWidth="3.5" />
              <HighlightCountBadge x={110} y={76} n={1} />
              <HighlightCountBadge x={89} y={97} n={2} />
              <HighlightCountBadge x={131} y={97} n={3} />
            </g>
          )}
          {highlightTarget === 'rectangle' && (
            <g>
              <rect x="98" y="118" width="24" height="38" fill="none" stroke="#fde047" strokeWidth="8" opacity="0.75" />
              <rect x="98" y="118" width="24" height="38" fill="none" stroke="#10b981" strokeWidth="4" />
              <HighlightCountBadge x={110} y={137} n={1} />
            </g>
          )}
          {highlightTarget === 'all' && (
            <g>
              <polygon points="110,14 178,72 42,72" fill="none" stroke="#10b981" strokeWidth="4" strokeLinejoin="round" />
              <rect x="68" y="72" width="84" height="84" fill="none" stroke="#10b981" strokeWidth="4" />
              <rect x="78" y="86" width="22" height="22" fill="none" stroke="#10b981" strokeWidth="3.5" />
              <rect x="120" y="86" width="22" height="22" fill="none" stroke="#10b981" strokeWidth="3.5" />
              <rect x="98" y="118" width="24" height="38" fill="none" stroke="#10b981" strokeWidth="3.5" />
              <HighlightCountBadge x={110} y={50} n={1} />
              <HighlightCountBadge x={110} y={76} n={2} />
              <HighlightCountBadge x={89} y={97} n={3} />
              <HighlightCountBadge x={131} y={97} n={4} />
              <HighlightCountBadge x={110} y={137} n={5} />
            </g>
          )}
        </svg>
      );
    case 'scene_truck':
      return (
        <svg viewBox="16 26 202 116" className={wideCompositeSvgClass} role="img" aria-label={label}>
          {/* 2 hình chữ nhật: thùng xe + đầu xe */}
          <rect
            x="24"
            y="34"
            width="114"
            height="68"
            fill="#22c55e"
            stroke="#166534"
            strokeWidth="3"
            opacity={dimOpacity('rectangle')}
          />
          <rect
            x="138"
            y="54"
            width="72"
            height="48"
            fill="#38bdf8"
            stroke="#0369a1"
            strokeWidth="3"
            opacity={dimOpacity('rectangle')}
          />
          {/* Cửa kính hình vuông chính xác 24x24 */}
          <rect
            x="172"
            y="62"
            width="24"
            height="24"
            fill="#e0f2fe"
            stroke="#0369a1"
            strokeWidth="2.5"
            opacity={highlightTarget === 'all' ? 0.35 : dimOpacity('square')}
          />
          {/* 2 hình tròn (bánh xe) */}
          <circle
            cx="68"
            cy="112"
            r="22"
            fill="#334155"
            stroke="#0f172a"
            strokeWidth="4"
            opacity={dimOpacity('circle')}
          />
          <circle
            cx="174"
            cy="112"
            r="22"
            fill="#334155"
            stroke="#0f172a"
            strokeWidth="4"
            opacity={dimOpacity('circle')}
          />

          {/* Lớp tô sáng & đánh số sau khi trả lời đúng */}
          {highlightTarget === 'circle' && (
            <g>
              <circle cx="68" cy="112" r="22" fill="none" stroke="#fde047" strokeWidth="9" opacity="0.75" />
              <circle cx="68" cy="112" r="22" fill="none" stroke="#10b981" strokeWidth="4.5" />
              <circle cx="174" cy="112" r="22" fill="none" stroke="#fde047" strokeWidth="9" opacity="0.75" />
              <circle cx="174" cy="112" r="22" fill="none" stroke="#10b981" strokeWidth="4.5" />
              <HighlightCountBadge x={68} y={112} n={1} />
              <HighlightCountBadge x={174} y={112} n={2} />
            </g>
          )}
          {highlightTarget === 'rectangle' && (
            <g>
              <rect x="24" y="34" width="114" height="68" fill="none" stroke="#fde047" strokeWidth="9" opacity="0.75" />
              <rect x="24" y="34" width="114" height="68" fill="none" stroke="#10b981" strokeWidth="4.5" />
              <rect x="138" y="54" width="72" height="48" fill="none" stroke="#fde047" strokeWidth="9" opacity="0.75" />
              <rect x="138" y="54" width="72" height="48" fill="none" stroke="#10b981" strokeWidth="4.5" />
              <HighlightCountBadge x={81} y={68} n={1} />
              <HighlightCountBadge x={156} y={78} n={2} />
            </g>
          )}
          {highlightTarget === 'all' && (
            <g>
              <rect x="24" y="34" width="114" height="68" fill="none" stroke="#10b981" strokeWidth="4" />
              <rect x="138" y="54" width="72" height="48" fill="none" stroke="#10b981" strokeWidth="4" />
              <circle cx="68" cy="112" r="22" fill="none" stroke="#10b981" strokeWidth="4" />
              <circle cx="174" cy="112" r="22" fill="none" stroke="#10b981" strokeWidth="4" />
              <HighlightCountBadge x={81} y={68} n={1} />
              <HighlightCountBadge x={156} y={78} n={2} />
              <HighlightCountBadge x={68} y={112} n={3} />
              <HighlightCountBadge x={174} y={112} n={4} />
            </g>
          )}
        </svg>
      );
    case 'scene_rocket':
      return (
        <svg viewBox="28 4 144 146" className={compositeSvgClass} role="img" aria-label={label}>
          {/* 1 mũi tam giác */}
          <polygon
            points="100,12 132,52 68,52"
            fill="#ef4444"
            stroke="#991b1b"
            strokeWidth="3"
            strokeLinejoin="round"
            opacity={dimOpacity('triangle')}
          />
          {/* Thân chữ nhật */}
          <rect
            x="68"
            y="52"
            width="64"
            height="88"
            fill="#f8fafc"
            stroke="#334155"
            strokeWidth="3"
            opacity={dimOpacity('rectangle')}
          />
          {/* 2 cánh tam giác */}
          <polygon
            points="68,104 38,140 68,140"
            fill="#f97316"
            stroke="#9a3412"
            strokeWidth="3"
            strokeLinejoin="round"
            opacity={dimOpacity('triangle')}
          />
          <polygon
            points="132,104 162,140 132,140"
            fill="#f97316"
            stroke="#9a3412"
            strokeWidth="3"
            strokeLinejoin="round"
            opacity={dimOpacity('triangle')}
          />
          {/* 2 ô cửa sổ hình tròn */}
          <circle
            cx="100"
            cy="78"
            r="13"
            fill="#38bdf8"
            stroke="#0369a1"
            strokeWidth="3"
            opacity={dimOpacity('circle')}
          />
          <circle
            cx="100"
            cy="114"
            r="13"
            fill="#38bdf8"
            stroke="#0369a1"
            strokeWidth="3"
            opacity={dimOpacity('circle')}
          />

          {/* Lớp tô sáng & đánh số sau khi trả lời đúng */}
          {highlightTarget === 'triangle' && (
            <g>
              <polygon points="100,12 132,52 68,52" fill="none" stroke="#fde047" strokeWidth="9" strokeLinejoin="round" opacity="0.75" />
              <polygon points="100,12 132,52 68,52" fill="none" stroke="#10b981" strokeWidth="4.5" strokeLinejoin="round" />
              <polygon points="68,104 38,140 68,140" fill="none" stroke="#fde047" strokeWidth="8" strokeLinejoin="round" opacity="0.75" />
              <polygon points="68,104 38,140 68,140" fill="none" stroke="#10b981" strokeWidth="4" strokeLinejoin="round" />
              <polygon points="132,104 162,140 132,140" fill="none" stroke="#fde047" strokeWidth="8" strokeLinejoin="round" opacity="0.75" />
              <polygon points="132,104 162,140 132,140" fill="none" stroke="#10b981" strokeWidth="4" strokeLinejoin="round" />
              <HighlightCountBadge x={100} y={37} n={1} />
              <HighlightCountBadge x={56} y={128} n={2} />
              <HighlightCountBadge x={144} y={128} n={3} />
            </g>
          )}
          {highlightTarget === 'circle' && (
            <g>
              <circle cx="100" cy="78" r="13" fill="none" stroke="#fde047" strokeWidth="8" opacity="0.8" />
              <circle cx="100" cy="78" r="13" fill="none" stroke="#10b981" strokeWidth="4" />
              <circle cx="100" cy="114" r="13" fill="none" stroke="#fde047" strokeWidth="8" opacity="0.8" />
              <circle cx="100" cy="114" r="13" fill="none" stroke="#10b981" strokeWidth="4" />
              <HighlightCountBadge x={100} y={78} n={1} />
              <HighlightCountBadge x={100} y={114} n={2} />
            </g>
          )}
          {highlightTarget === 'rectangle' && (
            <g>
              <rect x="68" y="52" width="64" height="88" fill="none" stroke="#fde047" strokeWidth="9" opacity="0.75" />
              <rect x="68" y="52" width="64" height="88" fill="none" stroke="#10b981" strokeWidth="4.5" />
              <HighlightCountBadge x={100} y={96} n={1} />
            </g>
          )}
        </svg>
      );
    case 'scene_train':
      return (
        <svg viewBox="0 30 244 102" className={wideCompositeSvgClass} role="img" aria-label={label}>
          {/* Mũi tàu hình tam giác đỏ */}
          <polygon
            points="22,64 6,96 22,96"
            fill="#ef4444"
            stroke="#991b1b"
            strokeWidth="2.8"
            strokeLinejoin="round"
            opacity={dimOpacity('triangle')}
          />
          {/* Đầu tàu + toa tàu (2 hình chữ nhật) */}
          <rect
            x="22"
            y="38"
            width="92"
            height="58"
            fill="#f59e0b"
            stroke="#92400e"
            strokeWidth="3"
            opacity={dimOpacity('rectangle')}
          />
          <rect
            x="136"
            y="46"
            width="100"
            height="50"
            fill="#38bdf8"
            stroke="#0369a1"
            strokeWidth="3"
            opacity={dimOpacity('rectangle')}
          />
          <line
            x1="114"
            y1="74"
            x2="136"
            y2="74"
            stroke="#334155"
            strokeWidth="5"
            opacity={highlightTarget ? 0.35 : 1}
          />
          {/* 4 bánh xe hình tròn */}
          <circle cx="46" cy="108" r="17" fill="#334155" stroke="#0f172a" strokeWidth="3" opacity={dimOpacity('circle')} />
          <circle cx="90" cy="108" r="17" fill="#334155" stroke="#0f172a" strokeWidth="3" opacity={dimOpacity('circle')} />
          <circle cx="162" cy="108" r="17" fill="#334155" stroke="#0f172a" strokeWidth="3" opacity={dimOpacity('circle')} />
          <circle cx="210" cy="108" r="17" fill="#334155" stroke="#0f172a" strokeWidth="3" opacity={dimOpacity('circle')} />

          {/* Lớp tô sáng & đánh số sau khi trả lời đúng */}
          {highlightTarget === 'circle' && (
            <g>
              {[
                { cx: 46, n: 1 },
                { cx: 90, n: 2 },
                { cx: 162, n: 3 },
                { cx: 210, n: 4 },
              ].map((w) => (
                <g key={w.n}>
                  <circle cx={w.cx} cy="108" r="17" fill="none" stroke="#fde047" strokeWidth="8" opacity="0.8" />
                  <circle cx={w.cx} cy="108" r="17" fill="none" stroke="#10b981" strokeWidth="4" />
                  <HighlightCountBadge x={w.cx} y={108} n={w.n} />
                </g>
              ))}
            </g>
          )}
          {highlightTarget === 'rectangle' && (
            <g>
              <rect x="22" y="38" width="92" height="58" fill="none" stroke="#fde047" strokeWidth="8" opacity="0.75" />
              <rect x="22" y="38" width="92" height="58" fill="none" stroke="#10b981" strokeWidth="4" />
              <rect x="136" y="46" width="100" height="50" fill="none" stroke="#fde047" strokeWidth="8" opacity="0.75" />
              <rect x="136" y="46" width="100" height="50" fill="none" stroke="#10b981" strokeWidth="4" />
              <HighlightCountBadge x={68} y={67} n={1} />
              <HighlightCountBadge x={186} y={71} n={2} />
            </g>
          )}
          {highlightTarget === 'triangle' && (
            <g>
              <polygon points="22,64 6,96 22,96" fill="none" stroke="#fde047" strokeWidth="7" strokeLinejoin="round" opacity="0.8" />
              <polygon points="22,64 6,96 22,96" fill="none" stroke="#10b981" strokeWidth="3.5" strokeLinejoin="round" />
              <HighlightCountBadge x={16} y={84} n={1} />
            </g>
          )}
        </svg>
      );
    case 'scene_robot':
      return (
        <svg viewBox="24 8 152 168" className={compositeSvgClass} role="img" aria-label={label}>
          {/* Đầu hình vuông chính xác 46x46 */}
          <rect
            x="77"
            y="16"
            width="46"
            height="46"
            fill="#38bdf8"
            stroke="#0369a1"
            strokeWidth="3.2"
            opacity={dimOpacity('square')}
          />
          {/* 2 mắt hình tròn rõ nét */}
          <g opacity={dimOpacity('circle')}>
            <circle cx="90" cy="36" r="5.5" fill="#ffffff" stroke="#0f172a" strokeWidth="2.2" />
            <circle cx="90" cy="36" r="2.3" fill="#0f172a" />
            <circle cx="110" cy="36" r="5.5" fill="#ffffff" stroke="#0f172a" strokeWidth="2.2" />
            <circle cx="110" cy="36" r="2.3" fill="#0f172a" />
          </g>
          {/* Thân hình vuông chính xác 72x72 */}
          <rect
            x="64"
            y="64"
            width="72"
            height="72"
            fill="#f59e0b"
            stroke="#92400e"
            strokeWidth="3.2"
            opacity={dimOpacity('square')}
          />
          {/* 2 tay hình chữ nhật dài rõ nét */}
          <rect
            x="32"
            y="76"
            width="32"
            height="14"
            fill="#94a3b8"
            stroke="#334155"
            strokeWidth="3"
            opacity={dimOpacity('rectangle')}
          />
          <rect
            x="136"
            y="76"
            width="32"
            height="14"
            fill="#94a3b8"
            stroke="#334155"
            strokeWidth="3"
            opacity={dimOpacity('rectangle')}
          />
          {/* 2 chân hình chữ nhật đứng rõ nét */}
          <rect
            x="74"
            y="136"
            width="16"
            height="32"
            fill="#94a3b8"
            stroke="#334155"
            strokeWidth="3"
            opacity={dimOpacity('rectangle')}
          />
          <rect
            x="110"
            y="136"
            width="16"
            height="32"
            fill="#94a3b8"
            stroke="#334155"
            strokeWidth="3"
            opacity={dimOpacity('rectangle')}
          />

          {/* Lớp tô sáng & đánh số sau khi trả lời đúng */}
          {highlightTarget === 'square' && (
            <g>
              <rect x="77" y="16" width="46" height="46" fill="none" stroke="#fde047" strokeWidth="9" opacity="0.8" />
              <rect x="77" y="16" width="46" height="46" fill="none" stroke="#10b981" strokeWidth="4.5" />
              <rect x="64" y="64" width="72" height="72" fill="none" stroke="#fde047" strokeWidth="9" opacity="0.8" />
              <rect x="64" y="64" width="72" height="72" fill="none" stroke="#10b981" strokeWidth="4.5" />
              <HighlightCountBadge x={100} y={50} n={1} />
              <HighlightCountBadge x={100} y={100} n={2} />
            </g>
          )}
          {highlightTarget === 'circle' && (
            <g>
              <circle cx="90" cy="36" r="7" fill="none" stroke="#fde047" strokeWidth="6" opacity="0.85" />
              <circle cx="90" cy="36" r="7" fill="none" stroke="#10b981" strokeWidth="3.2" />
              <circle cx="110" cy="36" r="7" fill="none" stroke="#fde047" strokeWidth="6" opacity="0.85" />
              <circle cx="110" cy="36" r="7" fill="none" stroke="#10b981" strokeWidth="3.2" />
              <HighlightCountBadge x={74} y={24} n={1} />
              <HighlightCountBadge x={126} y={24} n={2} />
            </g>
          )}
          {highlightTarget === 'rectangle' && (
            <g>
              <rect x="32" y="76" width="32" height="14" fill="none" stroke="#fde047" strokeWidth="7" opacity="0.8" />
              <rect x="32" y="76" width="32" height="14" fill="none" stroke="#10b981" strokeWidth="3.5" />
              <rect x="136" y="76" width="32" height="14" fill="none" stroke="#fde047" strokeWidth="7" opacity="0.8" />
              <rect x="136" y="76" width="32" height="14" fill="none" stroke="#10b981" strokeWidth="3.5" />
              <rect x="74" y="136" width="16" height="32" fill="none" stroke="#fde047" strokeWidth="7" opacity="0.8" />
              <rect x="74" y="136" width="16" height="32" fill="none" stroke="#10b981" strokeWidth="3.5" />
              <rect x="110" y="136" width="16" height="32" fill="none" stroke="#fde047" strokeWidth="7" opacity="0.8" />
              <rect x="110" y="136" width="16" height="32" fill="none" stroke="#10b981" strokeWidth="3.5" />
              <HighlightCountBadge x={48} y={62} n={1} />
              <HighlightCountBadge x={152} y={62} n={2} />
              <HighlightCountBadge x={82} y={152} n={3} />
              <HighlightCountBadge x={118} y={152} n={4} />
            </g>
          )}
        </svg>
      );
    case 'scene_tree':
      return (
        <svg viewBox="34 4 132 174" className={compositeSvgClass} role="img" aria-label={label}>
          {/* 3 hình tam giác tán cây thông */}
          <polygon
            points="100,12 134,54 66,54"
            fill="#22c55e"
            stroke="#15803d"
            strokeWidth="3"
            strokeLinejoin="round"
            opacity={dimOpacity('triangle')}
          />
          <polygon
            points="100,44 146,92 54,92"
            fill="#16a34a"
            stroke="#14532d"
            strokeWidth="3"
            strokeLinejoin="round"
            opacity={dimOpacity('triangle')}
          />
          <polygon
            points="100,80 158,132 42,132"
            fill="#15803d"
            stroke="#14532d"
            strokeWidth="3"
            strokeLinejoin="round"
            opacity={dimOpacity('triangle')}
          />
          {/* 1 thân cây hình chữ nhật đứng rõ nét */}
          <rect
            x="88"
            y="132"
            width="24"
            height="38"
            fill="#92400e"
            stroke="#451a03"
            strokeWidth="3"
            opacity={dimOpacity('rectangle')}
          />

          {/* Lớp tô sáng & đánh số sau khi trả lời đúng */}
          {highlightTarget === 'triangle' && (
            <g>
              <polygon points="100,12 134,54 66,54" fill="none" stroke="#fde047" strokeWidth="8" strokeLinejoin="round" opacity="0.8" />
              <polygon points="100,12 134,54 66,54" fill="none" stroke="#10b981" strokeWidth="4" strokeLinejoin="round" />
              <polygon points="100,44 146,92 54,92" fill="none" stroke="#fde047" strokeWidth="8" strokeLinejoin="round" opacity="0.8" />
              <polygon points="100,44 146,92 54,92" fill="none" stroke="#10b981" strokeWidth="4" strokeLinejoin="round" />
              <polygon points="100,80 158,132 42,132" fill="none" stroke="#fde047" strokeWidth="8" strokeLinejoin="round" opacity="0.8" />
              <polygon points="100,80 158,132 42,132" fill="none" stroke="#10b981" strokeWidth="4" strokeLinejoin="round" />
              <HighlightCountBadge x={100} y={38} n={1} />
              <HighlightCountBadge x={100} y={76} n={2} />
              <HighlightCountBadge x={100} y={114} n={3} />
            </g>
          )}
          {highlightTarget === 'rectangle' && (
            <g>
              <rect x="88" y="132" width="24" height="38" fill="none" stroke="#fde047" strokeWidth="8" opacity="0.8" />
              <rect x="88" y="132" width="24" height="38" fill="none" stroke="#10b981" strokeWidth="4" />
              <HighlightCountBadge x={100} y={151} n={1} />
            </g>
          )}
          {highlightTarget === 'all' && (
            <g>
              <polygon points="100,12 134,54 66,54" fill="none" stroke="#10b981" strokeWidth="4" strokeLinejoin="round" />
              <polygon points="100,44 146,92 54,92" fill="none" stroke="#10b981" strokeWidth="4" strokeLinejoin="round" />
              <polygon points="100,80 158,132 42,132" fill="none" stroke="#10b981" strokeWidth="4" strokeLinejoin="round" />
              <rect x="88" y="132" width="24" height="38" fill="none" stroke="#10b981" strokeWidth="4" />
              <HighlightCountBadge x={100} y={38} n={1} />
              <HighlightCountBadge x={100} y={76} n={2} />
              <HighlightCountBadge x={100} y={114} n={3} />
              <HighlightCountBadge x={100} y={151} n={4} />
            </g>
          )}
        </svg>
      );
  }
};

// ==================== MATH-24 OPTION GRID (SHUFFLED + VISUAL SHAPE / LARGE DIGIT) ====================
const Math24OptionGrid: React.FC<{
  options: string[];
  correctAnswer: string;
  shuffleKey: string;
  selectedAns: string | number | null;
  hasSubmitted: boolean;
  isCorrect: boolean | null;
  onSelect: (opt: string) => void;
}> = ({
  options,
  correctAnswer,
  shuffleKey,
  selectedAns,
  hasSubmitted,
  isCorrect,
  onSelect,
}) => {
  const shuffledOptions = useMemo(() => {
    const copy = [...options];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }, [shuffleKey, options.join('|')]);

  const isPureCountOptions =
    shuffledOptions.length >= 2 &&
    shuffledOptions.every((opt) => /^\d+(\s+hình.*)?$/i.test(opt.trim()));

  const isCanonicalShapeOptions =
    !isPureCountOptions &&
    shuffledOptions.length >= 2 &&
    shuffledOptions.every((opt) => detectCanonicalShapeKey(opt) !== null);

  // Dạng 2: Đếm số lượng hình — chỉ hiển thị chữ số lớn, rõ ràng
  if (isPureCountOptions) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-lg mx-auto">
        {shuffledOptions.map((opt) => {
          const digitOnly = opt.trim().match(/^(\d+)/)?.[1] || opt.trim();
          const isPicked = selectedAns === opt;
          const isTrueOption = opt === correctAnswer;
          const stateStyle = hasSubmitted
            ? isPicked
              ? isCorrect
                ? 'bg-emerald-500 border-emerald-600 text-white ring-4 ring-emerald-200'
                : 'bg-rose-500 border-rose-600 text-white ring-4 ring-rose-200'
              : isTrueOption
                ? 'bg-emerald-50 border-emerald-500 text-emerald-800 ring-2 ring-emerald-300'
                : 'bg-white/75 border-slate-200 text-slate-400'
            : 'bg-white border-2 border-amber-300 text-amber-950 hover:bg-amber-50 hover:border-amber-400';

          return (
            <button
              key={opt}
              type="button"
              disabled={hasSubmitted}
              aria-label={`Chọn số ${digitOnly}`}
              onClick={() => {
                if (hasSubmitted) return;
                onSelect(opt);
              }}
              className={`min-h-[78px] sm:min-h-[88px] px-4 py-3 rounded-2xl border-2 font-black text-4xl sm:text-5xl tabular-nums leading-none flex items-center justify-center shadow-md transition-all active:scale-95 btn-game-3d ${stateStyle}`}
            >
              {digitOnly}
            </button>
          );
        })}
      </div>
    );
  }

  // Dạng 1: Nhận biết tên hình, tên khối — hình minh họa chuẩn đặt trên, tên hình/khối đặt dưới (cùng bảng màu, không gợi ý bằng màu sắc)
  if (isCanonicalShapeOptions) {
    return (
      <div className="grid grid-cols-2 gap-3 sm:gap-4 max-w-xl mx-auto">
        {shuffledOptions.map((opt) => {
          const shapeKey = detectCanonicalShapeKey(opt)!;
          const isPicked = selectedAns === opt;
          const isTrueOption = opt === correctAnswer;
          const stateStyle = hasSubmitted
            ? isPicked
              ? isCorrect
                ? 'bg-emerald-50 border-emerald-500 text-emerald-950 ring-4 ring-emerald-200'
                : 'bg-rose-50 border-rose-500 text-rose-950 ring-4 ring-rose-200'
              : isTrueOption
                ? 'bg-emerald-50 border-emerald-500 text-emerald-950 ring-2 ring-emerald-300'
                : 'bg-white/75 border-slate-200 text-slate-400 opacity-70'
            : 'bg-white border-2 border-amber-300 text-amber-950 hover:bg-amber-50/70 hover:border-amber-400';

          return (
            <button
              key={opt}
              type="button"
              disabled={hasSubmitted}
              onClick={() => {
                if (hasSubmitted) return;
                onSelect(opt);
              }}
              className={`min-h-[146px] sm:min-h-[164px] px-3 py-3.5 sm:px-4 sm:py-4 rounded-2xl border-2 flex flex-col items-center justify-center gap-2 text-center shadow-md transition-all active:scale-95 btn-game-3d ${stateStyle}`}
            >
              <CanonicalShapeOptionIcon
                shapeKey={shapeKey}
                className="w-20 h-20 sm:w-24 sm:h-24 shrink-0"
              />
              <span className="font-black text-sm sm:text-base leading-snug">
                {opt}
              </span>
            </button>
          );
        })}
      </div>
    );
  }

  // Dạng suy luận / so sánh mệnh đề — đảo vị trí ngẫu nhiên, chữ lớn dễ đọc
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl mx-auto">
      {shuffledOptions.map((opt) => {
        const isPicked = selectedAns === opt;
        const isTrueOption = opt === correctAnswer;
        const stateStyle = hasSubmitted
          ? isPicked
            ? isCorrect
              ? 'bg-emerald-500 border-emerald-600 text-white'
              : 'bg-rose-500 border-rose-600 text-white'
            : isTrueOption
              ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
              : 'bg-white/75 border-slate-200 text-slate-500'
          : 'bg-white border-2 border-amber-300 text-amber-950 hover:bg-amber-50';

        return (
          <button
            key={opt}
            type="button"
            disabled={hasSubmitted}
            onClick={() => {
              if (hasSubmitted) return;
              onSelect(opt);
            }}
            className={`min-h-[62px] px-4 py-3.5 rounded-2xl border-2 font-black text-base sm:text-lg flex items-center justify-center text-center shadow-md transition-all active:scale-95 btn-game-3d ${stateStyle}`}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
};

// ==================== MAIN APPLIED MATH SUITE ====================
export const AppliedMathGamesSuite: React.FC<AppliedMathGamesSuiteProps> = ({
  game,
  student,
  mode,
  level,
  semester,
  weekFilter,
  assignment,
  onChangeWeek,
  onBackToMenu,
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAns, setSelectedAns] = useState<string | number | null>(null);
  const [sessionSeed, setSessionSeed] = useState(0);

  const activeAssignment = mode === 'assignment' && assignment?.gameId === game.id ? assignment : null;
  const resolvedSemester: Semester = semester || 'hk1';
  const assignedBankQuestions = useMemo(
    () =>
      activeAssignment
        ? getAssignmentQuestionsForPlay(game.id, activeAssignment, {
            studentId: student?.id,
            attemptSeed: sessionSeed,
            semester: resolvedSemester,
          })
        : [],
    [
      activeAssignment?.id,
      activeAssignment?.questionCount,
      activeAssignment?.questionIds?.join(','),
      game.id,
      student?.id,
      sessionSeed,
      resolvedSemester,
    ]
  );

  const isMathHk1Weekly =
    (resolvedSemester === 'hk1' && MATH_HK1_GAME_IDS.has(game.id)) ||
    (resolvedSemester === 'hk2' && MATH_HK2_GAME_IDS.has(game.id));
  const defaultWeek = resolvedSemester === 'hk2' ? 35 : 18;
  const resolvedWeekFilter = isMathHk1Weekly ? weekFilter : null;
  const resolvedOnChangeWeek = isMathHk1Weekly ? onChangeWeek : undefined;
  const weekFilterKey = getWeekFilterSessionKey(resolvedWeekFilter, resolvedSemester);

  const fullSemesterBank = useMemo(
    () => getRichBankForGameBySemester(game.id, resolvedSemester) as { id: string; subLevel: AppliedSubLevel; week?: number }[],
    [game.id, resolvedSemester]
  );

  const approvedWeekMap = useMemo(
    () => (isMathHk1Weekly ? getApprovedWeekMapForGame(game.id, resolvedSemester) : new Map<string, number>()),
    [game.id, resolvedSemester, isMathHk1Weekly]
  );

  const weekFilteredBank = useMemo(() => {
    if (!isMathHk1Weekly || !isWeekFilterActive(resolvedWeekFilter)) return fullSemesterBank;
    return filterPoolByWeekScope(fullSemesterBank, resolvedWeekFilter, resolvedSemester, approvedWeekMap, defaultWeek);
  }, [
    fullSemesterBank,
    approvedWeekMap,
    isMathHk1Weekly,
    resolvedSemester,
    defaultWeek,
    resolvedWeekFilter?.mode,
    resolvedWeekFilter?.completedWeek,
  ]);

  const activePool = useMemo(() => {
    if (activeAssignment && assignedBankQuestions.length > 0) {
      const usedRichIds = new Set<string>(
        assignedBankQuestions
          .filter((b) => Boolean(b.data))
          .map((b) => String((b.data as any)?.id || b.id))
      );
      const unusedFallbacks = fullSemesterBank.filter((q) => !usedRichIds.has(q.id));
      let unusedIdx = 0;
      const fallbackRich =
        assignedBankQuestions.find((b) => Boolean(b.data))?.data ?? fullSemesterBank[0];
      return assignedBankQuestions
        .map((b) => {
          if (b.data) return b.data;
          const uniqueFallback = unusedFallbacks[unusedIdx++];
          return uniqueFallback ?? fallbackRich;
        })
        .filter(Boolean);
    }
    if (weekFilteredBank.length === 0) return [];
    if (isMathHk1Weekly) {
      return sampleSmartVnHk1Session(game.id, weekFilteredBank, {
        count: Math.min(10, weekFilteredBank.length),
        semester: resolvedSemester,
        weekFilter: resolvedWeekFilter,
        weekMap: approvedWeekMap,
        defaultWeek,
        studentId: student?.id,
        scopeKey: weekFilterKey,
      });
    }
    return sampleGameSession(game.id, weekFilteredBank, {
      count: 10,
      getTier: (item) => item.subLevel,
      semesterKey: resolvedSemester,
    });
  }, [
    game.id,
    resolvedSemester,
    activeAssignment,
    assignedBankQuestions,
    weekFilteredBank,
    isMathHk1Weekly,
    resolvedWeekFilter?.mode,
    resolvedWeekFilter?.completedWeek,
    approvedWeekMap,
    student?.id,
    weekFilterKey,
    sessionSeed,
  ]);

  useEffect(() => {
    setSelectedAns(null);
  }, [currentIdx, game.id, resolvedSemester, activeAssignment?.id, sessionSeed, weekFilterKey]);

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedAns(null);
    setSessionSeed((s) => s + 1);
  };

  if (!activeAssignment && isMathHk1Weekly && isWeekFilterActive(resolvedWeekFilter) && weekFilteredBank.length === 0) {
    return (
      <div className="w-full max-w-2xl mx-auto bg-white rounded-3xl p-6 sm:p-10 border-4 border-amber-300 shadow-xl text-center space-y-5">
        <div className="text-6xl">{game.icon}</div>
        <h2 className="text-xl sm:text-2xl font-black text-slate-800">{game.name}</h2>
        <div className="p-4 rounded-2xl bg-amber-50 border-2 border-amber-200 text-amber-950 font-bold text-sm sm:text-base leading-relaxed">
          Chưa có câu hỏi của trò chơi này trong phạm vi{' '}
          <span className="text-orange-700 font-black">
            {getWeekFilterSummaryLabel(resolvedWeekFilter!, resolvedSemester)}
          </span>
          . Hệ thống không lấy câu hỏi ở các tuần chưa học.
        </div>
        <button
          type="button"
          onClick={resolvedOnChangeWeek || onBackToMenu}
          className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm inline-flex items-center gap-2 shadow-md cursor-pointer"
        >
          <Home className="w-4 h-4" /> Quay lại chọn tuần hoặc trò chơi khác
        </button>
      </div>
    );
  }

  // Fallback chuẩn cho câu hỏi tùy chỉnh / câu hỏi AI giáo viên giao (không có payload `.data`)
  if (activeAssignment && assignedBankQuestions.length > 0) {
    const bankQ = assignedBankQuestions[currentIdx % assignedBankQuestions.length];
    if (!bankQ.data) {
      return (
        <GameContainer
          game={game}
          student={student}
          mode={mode}
          level={level}
          semester={semester}
        assignment={activeAssignment}
          totalQuestions={assignedBankQuestions.length}
          currentQuestionIndex={currentIdx}
          promptText={bankQ.prompt}
          instructions="Bé hãy đọc kỹ tình huống và chọn đáp án đúng nhất nhé!"
          hint={bankQ.hint}
          explanation={bankQ.explanation || `Đúng rồi! Đáp án chính xác là ${bankQ.correctAnswer}!`}
          onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
          onRestartGame={handleRestart}
          onBackToMenu={onBackToMenu}
        >
          {({ handleAnswerSubmit, hasSubmitted, isCorrect }) => (
            <div className="w-full max-w-xl mx-auto space-y-5 text-center">
              {bankQ.imageEmoji && (
                <div className="p-6 bg-amber-50 rounded-3xl border-3 border-amber-300 text-5xl">
                  {bankQ.imageEmoji}
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg mx-auto">
                {bankQ.options.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    disabled={hasSubmitted}
                    onClick={() => {
                      if (hasSubmitted) return;
                      setSelectedAns(opt);
                      handleAnswerSubmit(opt.trim() === bankQ.correctAnswer.trim());
                    }}
                    className={`min-h-[56px] py-3.5 px-4 rounded-2xl font-black text-base sm:text-lg shadow-md transition-all active:scale-95 btn-game-3d ${
                      selectedAns === opt
                        ? hasSubmitted
                          ? isCorrect
                            ? 'bg-emerald-500 text-white'
                            : 'bg-rose-500 text-white'
                          : 'bg-amber-400 text-amber-950'
                        : 'bg-white border-2 border-amber-300 text-amber-950 hover:bg-amber-50'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}
        </GameContainer>
      );
    }
  }

  // ==================== MATH-21: MỘT NGÀY CỦA BÉ ====================
  if (game.number === 21) {
    const pool = activePool as DailyClockQuestion[];
    const q = pool[currentIdx % pool.length];

    return (
      <GameContainer
        game={game}
        student={student}
        mode={mode}
        level={level}
        semester={semester}
        assignment={activeAssignment}
        totalQuestions={pool.length}
        currentQuestionIndex={currentIdx}
        promptText={q.prompt}
        instructions="Quan sát hoạt động trong ngày và xem kim đồng hồ chỉ giờ đúng nhé!"
        hint={q.hint}
        explanation={q.explanation}
        hintLevel2="Nhớ nhé: giờ đúng có kim dài chỉ thẳng số 12, còn kim ngắn chỉ vào đúng số giờ!"
        onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
        onRestartGame={handleRestart}
        onBackToMenu={onBackToMenu}
      >
        {({ handleAnswerSubmit, hasSubmitted, isCorrect }) => {
          const shuffledHours = shuffleMathOptions(q.optionHours, `m21-${q.id}-${currentIdx}-${sessionSeed}`);
          return (
            <div className="w-full max-w-2xl mx-auto space-y-4 sm:space-y-5 text-center">
              {/* Thẻ hoạt động trong ngày */}
              <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-amber-50 via-yellow-50 to-orange-50 border-2 border-amber-300 shadow-xs">
                <span className="text-4xl leading-none" aria-hidden="true">{q.activityIcon}</span>
                <div className="text-left">
                  <p className="text-sm sm:text-base font-black text-amber-950">{q.activityLabel}</p>
                  <p className="text-xs sm:text-sm font-bold text-amber-700">Buổi {q.timeOfDay}</p>
                </div>
              </div>

              {q.kind === 'pick_matching_clock' ? (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-2xl mx-auto">
                  {shuffledHours.map((hr) => (
                    <button
                      key={hr}
                      type="button"
                      disabled={hasSubmitted}
                      aria-label={`Chọn đồng hồ chỉ ${hr} giờ`}
                      onClick={() => {
                        if (hasSubmitted) return;
                        setSelectedAns(hr);
                        handleAnswerSubmit(hr === q.answerHour);
                      }}
                      className={`p-3 sm:p-3.5 rounded-3xl border-3 shadow-md transition-all active:scale-95 flex flex-col items-center justify-center cursor-pointer btn-game-3d ${
                        hasSubmitted && selectedAns === hr
                          ? isCorrect
                            ? 'bg-emerald-100 border-emerald-500 ring-4 ring-emerald-200'
                            : 'bg-rose-100 border-rose-500 ring-4 ring-rose-200'
                          : 'bg-white border-amber-300 hover:border-amber-400 hover:bg-amber-50/40'
                      }`}
                    >
                      <AnalogClockSvg
                        hour={hr}
                        highlight={hasSubmitted && selectedAns === hr}
                        className="w-32 h-32 sm:w-36 sm:h-36 mx-auto select-none"
                      />
                    </button>
                  ))}
                </div>
              ) : (
                <>
                  <div className="p-4 sm:p-5 bg-white rounded-3xl border-3 border-amber-200 shadow-inner inline-block">
                    <AnalogClockSvg
                      hour={q.displayHour}
                      className="w-56 h-56 sm:w-68 sm:h-68 mx-auto select-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-2xl mx-auto">
                    {shuffledHours.map((hr) => (
                      <button
                        key={hr}
                        type="button"
                        disabled={hasSubmitted}
                        onClick={() => {
                          if (hasSubmitted) return;
                          setSelectedAns(hr);
                          handleAnswerSubmit(hr === q.answerHour);
                        }}
                        className={`min-h-[74px] sm:min-h-[84px] px-3 py-3 rounded-2xl math-option-label tabular-nums whitespace-nowrap flex items-center justify-center shadow-md transition-all active:scale-95 btn-game-3d cursor-pointer ${
                          hasSubmitted && selectedAns === hr
                            ? isCorrect
                              ? 'bg-emerald-500 text-white border-2 border-emerald-600 ring-4 ring-emerald-200'
                              : 'bg-rose-500 text-white border-2 border-rose-600 ring-4 ring-rose-200'
                            : 'bg-white border-2 border-amber-300 text-amber-950 hover:bg-amber-50'
                        }`}
                      >
                        {hr} giờ
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          );
        }}
      </GameContainer>
    );
  }

  // ==================== MATH-22: BÉ CHIA SẺ CÙNG BẠN ====================
  if (game.number === 22) {
    const pool = activePool as SharingStoryQuestion[];
    const q = pool[currentIdx % pool.length];

    return (
      <GameContainer
        game={game}
        student={student}
        mode={mode}
        level={level}
        semester={semester}
        weekFilter={resolvedWeekFilter}
        assignment={activeAssignment}
        totalQuestions={pool.length}
        currentQuestionIndex={currentIdx}
        activeQuestion={q}
        promptText={q.prompt}
        instructions="Quan sát số lượng đồ vật trong tình huống chia sẻ và chọn kết quả đúng nhé!"
        hint={q.hint}
        explanation={q.explanation}
        hintLevel2={
          q.operation === 'add'
            ? 'Khi được tặng thêm hoặc gộp cùng bạn, bé làm phép tính CỘNG nhé!'
            : 'Khi chia sẻ hoặc tặng bớt cho bạn, bé làm phép tính TRỪ nhé!'
        }
        onChangeWeek={resolvedOnChangeWeek}
        onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
        onRestartGame={handleRestart}
        onBackToMenu={onBackToMenu}
      >
        {({ handleAnswerSubmit, hasSubmitted, isCorrect }) => (
          <div className="w-full max-w-3xl mx-auto space-y-4 sm:space-y-5 text-center">
            {/* Minh họa trực quan đúng số lượng ban đầu & phần chia sẻ */}
            <div className="p-3.5 sm:p-5 bg-gradient-to-r from-amber-50 via-orange-50/60 to-emerald-50/70 rounded-3xl border-3 border-amber-300 shadow-inner">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
                <QuantityCluster
                  count={q.startCount}
                  emoji={q.itemEmoji}
                  label={`${q.actorA} có`}
                  tone="amber"
                />
                <div className="flex items-center justify-center shrink-0">
                  <span
                    className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center text-3xl sm:text-4xl font-black shadow-sm ${
                      q.operation === 'add'
                        ? 'bg-emerald-500 text-white'
                        : 'bg-rose-500 text-white'
                    }`}
                  >
                    {q.operation === 'add' ? '+' : '−'}
                  </span>
                </div>
                <QuantityCluster
                  count={q.changeCount}
                  emoji={q.itemEmoji}
                  label={
                    q.operation === 'add'
                      ? `${q.actorB} tặng thêm`
                      : `Chia cho ${q.actorB}`
                  }
                  tone={q.operation === 'add' ? 'emerald' : 'rose'}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4 max-w-2xl mx-auto">
              {shuffleMathOptions(q.options, `m22-${q.id}-${currentIdx}-${sessionSeed}`).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  disabled={hasSubmitted}
                  onClick={() => {
                    if (hasSubmitted) return;
                    setSelectedAns(opt);
                    handleAnswerSubmit(opt === q.answer);
                  }}
                  className={`min-h-[74px] sm:min-h-[84px] px-3 py-3 rounded-2xl math-option-label tabular-nums text-center flex items-center justify-center shadow-md transition-all active:scale-95 btn-game-3d cursor-pointer ${
                    hasSubmitted && selectedAns === opt
                      ? isCorrect
                        ? 'bg-emerald-500 text-white border-2 border-emerald-600 ring-4 ring-emerald-200'
                        : 'bg-rose-500 text-white border-2 border-rose-600 ring-4 ring-rose-200'
                      : 'bg-white border-2 border-amber-300 text-amber-950 hover:bg-amber-50'
                  }`}
                >
                  {opt} {q.unit}
                </button>
              ))}
            </div>
          </div>
        )}
      </GameContainer>
    );
  }

  // ==================== MATH-23: BÉ TẬP ĐO ĐỘ DÀI ====================
  if (game.number === 23) {
    const pool = activePool as AppliedMeasureQuestion[];
    const q = pool[currentIdx % pool.length];

    return (
      <GameContainer
        game={game}
        student={student}
        mode={mode}
        level={level}
        semester={semester}
        assignment={activeAssignment}
        totalQuestions={pool.length}
        currentQuestionIndex={currentIdx}
        promptText={q.prompt}
        instructions="Quan sát vạch chia xăng-ti-mét và vị trí đặt đồ vật trên thước kẻ rồi chọn đáp án đúng nhé!"
        hint={q.hint}
        explanation={q.explanation}
        hintLevel2="Bé theo dõi đường nét đứt đỏ gióng thẳng từ hai đầu đồ vật xuống vạch số trên thước kẻ nhé!"
        onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
        onRestartGame={handleRestart}
        onBackToMenu={onBackToMenu}
      >
        {({ handleAnswerSubmit, hasSubmitted, isCorrect }) => (
          <div className="w-full max-w-3xl mx-auto space-y-4 sm:space-y-5 text-center">
            <div className="p-2.5 sm:p-4 bg-white rounded-3xl border-3 border-amber-300 shadow-inner">
              <RulerMeasureSvg q={q} />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-2xl mx-auto">
              {shuffleMathOptions(q.optionsCm, `m23-${q.id}-${currentIdx}-${sessionSeed}`).map((cm) => (
                <button
                  key={cm}
                  type="button"
                  disabled={hasSubmitted}
                  onClick={() => {
                    if (hasSubmitted) return;
                    setSelectedAns(cm);
                    handleAnswerSubmit(cm === q.answerCm);
                  }}
                  className={`min-h-[74px] sm:min-h-[84px] px-2.5 py-3 rounded-2xl math-option-label tabular-nums whitespace-nowrap text-center flex items-center justify-center shadow-md transition-all active:scale-95 btn-game-3d cursor-pointer ${
                    hasSubmitted && selectedAns === cm
                      ? isCorrect
                        ? 'bg-emerald-500 text-white border-2 border-emerald-600 ring-4 ring-emerald-200'
                        : 'bg-rose-500 text-white border-2 border-rose-600 ring-4 ring-rose-200'
                      : 'bg-white border-2 border-amber-300 text-amber-950 hover:bg-amber-50'
                  }`}
                >
                  {cm} cm
                </button>
              ))}
            </div>
          </div>
        )}
      </GameContainer>
    );
  }

  // ==================== MATH-24: THÁM TỬ HÌNH HỌC ====================
  if (game.number === 24) {
    const pool = activePool as GeometryDetectiveQuestion[];
    const q = pool[currentIdx % pool.length];

    return (
      <GameContainer
        game={game}
        student={student}
        mode={mode}
        level={level}
        semester={semester}
        weekFilter={resolvedWeekFilter}
        assignment={activeAssignment}
        totalQuestions={pool.length}
        currentQuestionIndex={currentIdx}
        activeQuestion={q}
        promptText={q.prompt}
        instructions={
          typeof (q as any).week === 'number' && (q as any).week <= 14
            ? 'Quan sát hình vẽ và chọn đúng hình tròn, hình vuông, hình tam giác hoặc hình chữ nhật nhé!'
            : 'Quan sát hình vẽ để nhận biết đúng hình phẳng và hình khối nhé!'
        }
        hint={q.hint}
        explanation={q.explanation}
        largeFeedbackText={true}
        hintLevel2={
          typeof (q as any).week === 'number' && (q as any).week <= 14
            ? 'Con hãy quan sát số cạnh và đường viền của hình: hình tròn cong tròn đều, hình tam giác có 3 cạnh, hình vuông có 4 cạnh bằng nhau, hình chữ nhật có 2 cạnh dài và 2 cạnh ngắn!'
            : 'Hình phẳng nằm phẳng trên mặt giấy; còn khối lập phương và khối hộp chữ nhật là vật nổi có nhiều mặt.'
        }
        onChangeWeek={resolvedOnChangeWeek}
        onNextQuestion={() => {
          setSelectedAns(null);
          setCurrentIdx((prev) => prev + 1);
        }}
        onRestartGame={handleRestart}
        onBackToMenu={onBackToMenu}
      >
        {({ handleAnswerSubmit, hasSubmitted, isCorrect }) => {
          const highlightTarget =
            hasSubmitted && isCorrect ? resolveCompositeHighlightTarget(q) : null;

          return (
            <div className="w-full max-w-2xl mx-auto space-y-3 sm:space-y-4 text-center">
              <div className="px-2.5 py-2.5 sm:px-4 sm:py-3 bg-gradient-to-b from-sky-50 via-white to-amber-50 rounded-3xl border-3 border-sky-200 shadow-inner flex flex-col items-center justify-center w-full max-w-md sm:max-w-lg mx-auto">
                <div className="w-full flex items-center justify-center">
                  <GeometryDetectiveVisual
                    visualKey={q.visualKey}
                    label={q.objectLabel}
                    highlightTarget={highlightTarget}
                  />
                </div>
                <span className="mt-2 px-3.5 py-0.5 rounded-full bg-white border border-sky-200 text-xs sm:text-sm font-black text-sky-900 shadow-2xs">
                  {q.objectLabel}
                </span>
                {highlightTarget && (
                  <span className="mt-1.5 text-xs sm:text-sm font-extrabold text-emerald-700">
                    Các hình cần đếm đã được đánh số nổi bật ở hình trên!
                  </span>
                )}
              </div>

              <Math24OptionGrid
                options={q.options}
                correctAnswer={q.correctAnswer}
                shuffleKey={`m24-${q.id}-${currentIdx}-${sessionSeed}`}
                selectedAns={selectedAns}
                hasSubmitted={hasSubmitted}
                isCorrect={isCorrect}
                onSelect={(opt) => {
                  setSelectedAns(opt);
                  handleAnswerSubmit(opt === q.correctAnswer);
                }}
              />
            </div>
          );
        }}
      </GameContainer>
    );
  }

  // ==================== MATH-25: LỊCH TUẦN CỦA BÉ ====================
  const pool = activePool as WeeklyCalendarQuestion[];
  const q = pool[currentIdx % pool.length];

  return (
    <GameContainer
      game={game}
      student={student}
      mode={mode}
      level={level}
      semester={semester}
        assignment={activeAssignment}
      totalQuestions={pool.length}
      currentQuestionIndex={currentIdx}
      promptText={q.prompt}
      instructions="Quan sát bảng lịch 7 ngày trong tuần của bé để xác định hôm qua, hôm nay và ngày mai nhé!"
      hint={q.hint}
      explanation={q.explanation}
      hintLevel2="Các ngày trong tuần nối tiếp nhau: Thứ Hai → Thứ Ba → Thứ Tư → Thứ Năm → Thứ Sáu → Thứ Bảy → Chủ Nhật rồi lại sang Thứ Hai!"
      onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
      onRestartGame={handleRestart}
      onBackToMenu={onBackToMenu}
    >
      {({ handleAnswerSubmit, hasSubmitted, isCorrect }) => (
        <div className="w-full max-w-3xl mx-auto space-y-5 text-center">
          {/* Bảng lịch tuần 7 ngày trực quan, tự co giãn trên điện thoại và máy tính */}
          <div className="p-3 sm:p-4 bg-gradient-to-b from-amber-50 to-white rounded-3xl border-3 border-amber-300 shadow-inner">
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2">
              {q.schedule.map((item) => {
                const isToday = q.todayDay === item.day;
                const isWeekend = item.day === 'Thứ Bảy' || item.day === 'Chủ Nhật';
                return (
                  <div
                    key={item.day}
                    className={`relative p-2.5 rounded-2xl border-2 flex flex-col items-center justify-center gap-1 transition-all ${
                      isToday
                        ? 'bg-amber-400/25 border-amber-500 shadow-md ring-2 ring-amber-300'
                        : isWeekend
                          ? 'bg-rose-50/80 border-rose-200'
                          : 'bg-white border-slate-200'
                    }`}
                  >
                    {isToday && (
                      <span className="px-1.5 py-0.5 rounded-full bg-amber-500 text-white text-[9px] font-black uppercase">
                        Hôm nay
                      </span>
                    )}
                    <span
                      className={`text-xs sm:text-sm font-black ${
                        isToday ? 'text-amber-950' : isWeekend ? 'text-rose-700' : 'text-slate-800'
                      }`}
                    >
                      {item.day}
                    </span>
                    <span className="text-3xl leading-none" aria-hidden="true">
                      {item.icon}
                    </span>
                    <span className="text-xs font-bold text-slate-700 leading-tight">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-2xl mx-auto">
            {shuffleMathOptions(q.options, `m25-${q.id}-${currentIdx}-${sessionSeed}`).map((opt) => (
              <button
                key={opt}
                type="button"
                disabled={hasSubmitted}
                onClick={() => {
                  if (hasSubmitted) return;
                  setSelectedAns(opt);
                  handleAnswerSubmit(opt === q.correctAnswer);
                }}
                className={`min-h-[72px] sm:min-h-[84px] px-3 py-3 rounded-2xl math-option-label flex items-center justify-center text-center shadow-md transition-all active:scale-95 btn-game-3d cursor-pointer ${
                  hasSubmitted && selectedAns === opt
                    ? isCorrect
                      ? 'bg-emerald-500 text-white border-2 border-emerald-600 ring-4 ring-emerald-200'
                      : 'bg-rose-500 text-white border-2 border-rose-600 ring-4 ring-rose-200'
                    : 'bg-white border-2 border-amber-300 text-amber-950 hover:bg-amber-50'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      )}
    </GameContainer>
  );
};
