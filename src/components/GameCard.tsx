import React, { useState } from 'react';
import { Play, BookOpen, Calculator } from 'lucide-react';
import { GameDefinition, DifficultyLevel, Semester } from '../types';
import { getGeneratedGameArtwork } from '../utils/generatedGameArtwork';
import {
  getGameDescriptionForSemester,
  getGameDisplayNumberForSemester,
  getGameLevelForSemester,
  getGameNameForSemester,
  getGameWeekLabelForSemester,
} from '../data/curriculum';

interface GameCardProps {
  game: GameDefinition;
  semester?: Semester;
  displayNumber?: number;
  isCompleted?: boolean;
  /** Ẩn nhãn mức độ trên thẻ khi người dùng đã chọn lọc theo một mức cụ thể */
  hideLevelBadge?: boolean;
  /** Tổng số câu hỏi đã duyệt trong ngân hàng của trò chơi (theo học kì) */
  totalBankCount?: number;
  /** Số câu hỏi phù hợp với phạm vi tuần đang lọc (nếu đang bật bộ lọc tuần) */
  matchingQuestionCount?: number;
  /** Chuỗi các tuần có nội dung luyện tập phù hợp (vd: "Tuần 6 – 18") */
  availableWeeksLabel?: string;
  /** Có đang bật bộ lọc tuần ở màn hình danh sách hay không */
  isWeekFilterActive?: boolean;
  /** Số câu mặc định mỗi lượt chơi tự luyện (mặc định 10) */
  defaultTurnCount?: number;
  onPlay: (game: GameDefinition) => void;
}

const LEVEL_TEXT: Record<DifficultyLevel, string> = {
  1: 'Mức 1 · Nhận biết',
  2: 'Mức 2 · Thông hiểu',
  3: 'Mức 3 · Vận dụng',
};

/**
 * Mô tả rút gọn 1 câu đơn giản, dễ hiểu cho học sinh lớp 1 (tối đa 2 dòng trên thẻ, hạn chế bị cắt chữ).
 * Không thay đổi dữ liệu gốc trong curriculum.ts.
 */
const CONCISE_CARD_DESCRIPTIONS: Record<string, string> = {
  'math-1': 'Đếm đồ vật quen thuộc và chọn đúng số lượng.',
  'math-2': 'Quan sát toa tàu số và điền số còn thiếu.',
  'math-3': 'Nối thẻ số với nhóm đồ vật có cùng số lượng.',
  'math-4': 'So sánh hai nhóm đồ vật xem bên nào nhiều hơn.',
  'math-5': 'Điền dấu lớn hơn, bé hơn hoặc bằng vào ô trống.',
  'math-6': 'Xếp các số theo thứ tự từ bé đến lớn hoặc ngược lại.',
  'math-7': 'Thực hiện phép cộng trực quan qua hình ảnh sinh động.',
  'math-8': 'Thực hiện phép trừ qua hình ảnh bớt dần dễ hiểu.',
  'math-9': 'Quan sát tranh tình huống và chọn phép tính đúng.',
  'math-10': 'Nhận biết hình vuông, tròn, tam giác và chữ nhật.',
  'math-11': 'Xem tranh tình huống và chọn đáp số phù hợp.',
  'math-12': 'Ôn tập tổng hợp kiến thức Toán theo học kì.',
  'math-13': 'Phân tích số có hai chữ số theo chục và đơn vị.',
  'math-14': 'Đọc, viết và so sánh các số đến 100 trên toa tàu.',
  'math-15': 'Nhận biết khối lập phương và khối hộp chữ nhật.',
  'math-16': 'Đo độ dài đồ vật bằng thước theo đơn vị cm.',
  'math-17': 'Xem kim ngắn, kim dài trên đồng hồ để biết giờ đúng.',
  'math-18': 'Nhận biết các thứ trong tuần và xem tờ lịch ngày.',
  'math-19': 'Xác định vị trí trên, dưới, trái, phải dẫn đường robot.',
  'math-20': 'Vận dụng cộng, trừ khi mua đồ dùng học tập.',
  'math-21': 'Xem giờ đúng gắn với sinh hoạt hằng ngày của bé.',
  'math-22': 'Giải bài toán cộng, trừ khi chia quà cùng bạn.',
  'math-23': 'Đo độ dài theo cm và so sánh dài hơn, ngắn hơn.',
  'math-24': 'Nhận biết hình phẳng và hình khối qua đồ vật thật.',
  'math-25': 'Xem lịch tuần, nhận biết hôm qua, hôm nay, ngày mai.',
  'tv-1': 'Nghe âm hoặc nhìn mẫu để chọn đúng bông hoa chữ cái.',
  'tv-2': 'Nghe Ong Vàng đọc mẫu và chọn đúng chữ, tiếng.',
  'tv-3': 'Nối chữ cái, vần hoặc từ với hình ảnh tương ứng.',
  'tv-4': 'Ghép âm đầu, vần và dấu thanh để tạo tiếng đúng.',
  'tv-5': 'Xem tranh hoặc nghe tiếng để chọn đúng vần còn thiếu.',
  'tv-6': 'Tìm trong giỏ những tiếng có chứa vần đã học.',
  'tv-7': 'Đặt đúng dấu thanh vào tiếng để tạo từ có nghĩa.',
  'tv-8': 'Nhìn âm đầu, vần và dấu thanh để chọn đúng tiếng ghép.',
  'tv-9': 'Tìm và sửa lỗi chính tả quen thuộc ở lớp 1.',
  'tv-10': 'Ghép các mảnh tiếng thành từ chỉ sự vật quen thuộc.',
  'tv-11': 'Lật từng mảnh ghép để đoán từ ẩn sau bức tranh.',
  'tv-12': 'Quan sát tranh minh họa và chọn từ ngữ phù hợp.',
  'tv-13': 'Chọn từ thích hợp điền vào chỗ trống hoàn thành câu.',
  'tv-14': 'Sắp xếp các thẻ từ thành câu hoàn chỉnh, có nghĩa.',
  'tv-15': 'Luyện đọc câu ngắn và nghe giọng đọc mẫu của Ong Vàng.',
  'tv-16:hk1': 'Ôn tập tổng hợp âm, vần, dấu thanh và chính tả Học kì I.',
  'tv-16:hk2': 'Vượt thử thách ôn tập tổng hợp Tiếng Việt Học kì II.',
  'tv-16': 'Ôn tập tổng hợp kiến thức Tiếng Việt theo học kì.',
  'tv-17': 'Đọc đoạn văn ngắn và trả lời câu hỏi về nội dung.',
  'tv-18': 'Nghe Ong Vàng kể chuyện ngắn và chọn câu trả lời đúng.',
  'tv-19': 'Sắp xếp tranh theo đúng thứ tự câu chuyện và kể lại.',
  'tv-20': 'Chọn từ ngữ và lời chúc để hoàn thiện tấm bưu thiếp.',
  'tv-21': 'Quan sát tranh minh họa và chọn từ ngữ phù hợp.',
  'tv-22': 'Chọn tiếng còn thiếu để hoàn thành câu ngắn có nghĩa.',
  'tv-23': 'Điền đúng âm đầu theo quy tắc chính tả c/k, g/gh, ng/ngh.',
  'tv-24': 'Xếp các toa tàu từ ngữ thành câu ngắn hoàn chỉnh.',
  'tv-25': 'Nghe Ong Vàng đọc rồi chọn tranh hoặc chữ viết đúng.',
  'tv-26': 'Ghép cặp bức tranh với thẻ tiếng hoặc từ tương ứng.',
  'tv-27': 'Quan sát tranh tình huống và chọn câu mô tả đúng.',
};

export const GameCard: React.FC<GameCardProps> = ({
  game,
  semester,
  displayNumber,
  hideLevelBadge = false,
  matchingQuestionCount,
  availableWeeksLabel,
  isWeekFilterActive = false,
  onPlay,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  const displayName = getGameNameForSemester(game, semester);
  const shortDescription =
    (semester ? CONCISE_CARD_DESCRIPTIONS[`${game.id}:${semester}`] : undefined) ||
    CONCISE_CARD_DESCRIPTIONS[game.id] ||
    getGameDescriptionForSemester(game, semester);
  const displayLevel = getGameLevelForSemester(game, semester);
  const displayWeekLabel = availableWeeksLabel || getGameWeekLabelForSemester(game, semester);
  const resolvedDisplayNumber = displayNumber ?? getGameDisplayNumberForSemester(game, semester);

  const isMath = game.subject === 'math';
  const artworkSrc = getGeneratedGameArtwork(game.id);

  return (
    <article
      onClick={() => onPlay(game)}
      className={`group relative rounded-[24px] p-3.5 sm:p-4 border-[1.5px] border-b-[3px] transition-all duration-200 cursor-pointer flex flex-col justify-between gap-3 h-full ${
        isMath
          ? 'bg-gradient-to-b from-[#FFFDF7] to-[#FFF9E8] border-[#FFC107]/80 border-b-[#EE9B12]/85 hover:border-[#FFA726] hover:-translate-y-1 hover:shadow-[0_14px_28px_-14px_rgba(180,83,9,0.24)]'
          : 'bg-gradient-to-b from-[#FFFDF7] to-[#EFFBF4] border-[#45C98A]/80 border-b-[#22A06B]/85 hover:border-[#20A678] hover:-translate-y-1 hover:shadow-[0_14px_28px_-14px_rgba(16,120,80,0.20)]'
      }`}
    >
      {/* Top section: 3D-style Artwork + Title + Concise 1-sentence Description */}
      <div className="space-y-3">
        {/* Uniform 5:3 Illustration Frame */}
        <div
          className={`relative aspect-[5/3] w-full rounded-[18px] overflow-hidden border ${
            isMath
              ? 'border-[#FDE68A] bg-[#FFF6DA]'
              : 'border-[#BBF0D5] bg-[#EBFBF3]'
          }`}
        >
          {!imgFailed ? (
            <img
              src={artworkSrc}
              alt={displayName}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              {isMath ? (
                <Calculator className="w-12 h-12 text-[#FF8A34]/70" />
              ) : (
                <BookOpen className="w-12 h-12 text-[#23A36B]/70" />
              )}
            </div>
          )}

          {/* Clean Game Index Number (without #) */}
          <span
            className={`absolute top-2.5 left-2.5 min-w-[28px] px-2 py-0.5 rounded-xl text-center text-xs font-extrabold backdrop-blur-xs shadow-2xs ${
              isMath
                ? 'bg-white/92 text-amber-950 border border-[#FCD34D]/80'
                : 'bg-white/92 text-emerald-950 border border-[#86E0B5]/80'
            }`}
          >
            {resolvedDisplayNumber}
          </span>
        </div>

        {/* Unified Subject Title Color & Concise 1-sentence Description (max 2 lines) */}
        <div className="px-0.5 space-y-1.5">
          <h3
            className={`text-[17px] sm:text-[18px] font-extrabold leading-snug break-words ${
              isMath ? 'text-[#7C2D12]' : 'text-[#0F5132]'
            }`}
          >
            {displayName}
          </h3>
          <p className="text-[13px] sm:text-sm text-slate-600 font-medium leading-snug break-words">
            {shortDescription}
          </p>
        </div>
      </div>

      {/* Bottom section: Lightweight Metadata + Prominent Uniform "Vào chơi" CTA */}
      <div className="space-y-2.5 pt-1 mt-auto">
        <div className="px-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-bold text-slate-500">
          {!hideLevelBadge && (
            <span
              className={`font-extrabold ${
                isMath ? 'text-[#C8640A]' : 'text-[#188055]'
              }`}
            >
              {LEVEL_TEXT[displayLevel]}
            </span>
          )}
          {!hideLevelBadge && displayWeekLabel && (
            <span aria-hidden="true" className="text-slate-300">
              •
            </span>
          )}
          {displayWeekLabel && <span className="text-slate-600">{displayWeekLabel}</span>}
          {isWeekFilterActive && typeof matchingQuestionCount === 'number' && (
            <span className="text-[#C8640A] font-extrabold">
              · {matchingQuestionCount} câu phù hợp
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onPlay(game);
          }}
          className={`w-full min-h-[46px] px-4 py-2.5 rounded-2xl border-b-[4px] font-extrabold text-sm sm:text-[15px] text-white inline-flex items-center justify-center gap-2 shadow-xs active:translate-y-0.5 transition-all whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${
            isMath
              ? 'bg-gradient-to-b from-[#FF9C3B] to-[#F47B20] hover:from-[#FF8F29] hover:to-[#E46B12] border-[#C85A0A] focus-visible:ring-[#FFC107]'
              : 'bg-gradient-to-b from-[#34C585] to-[#1E9C6B] hover:from-[#2AB97A] hover:to-[#188B5E] border-[#14704C] focus-visible:ring-[#45C98A]'
          }`}
        >
          <Play className="w-4 h-4 fill-current shrink-0" />
          <span>Vào chơi</span>
        </button>
      </div>
    </article>
  );
};
