import React, { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Calculator,
  RotateCcw,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { DifficultyLevel, GameMode, Semester, Subject } from '../types';
import { getSemesterLabel, getSemesterWeeksText } from '../data/curriculum';
import { sound } from '../utils/sound';

interface GameCatalogHeaderProps {
  selectedSubject: Subject;
  selectedSemester: Semester;
  gameMode: GameMode;
  totalSemesterGames: number;
  totalScopedGames: number;
  selectedLevelFilter: DifficultyLevel | 'all';
  levelCounts: Record<DifficultyLevel, number>;
  availableGroups: string[];
  selectedGroupFilter: string;
  onChangeSemester: () => void;
  onGoHome: () => void;
  onSelectMode: (mode: 'practice' | 'test' | 'assignment') => void;
  onSelectLevel: (level: DifficultyLevel | 'all') => void;
  onSelectGroup: (group: string) => void;
}

const MASCOT_3D_SRC = '/assets/home/mascot-ong-vang-gen.webp';
const CATALOG_GUIDE_PROMPT = 'Bé hãy chọn trò chơi yêu thích nhé!';

export const GameCatalogHeader: React.FC<GameCatalogHeaderProps> = ({
  selectedSubject,
  selectedSemester,
  gameMode,
  totalSemesterGames,
  totalScopedGames,
  selectedLevelFilter,
  levelCounts,
  availableGroups,
  selectedGroupFilter,
  onChangeSemester,
  onGoHome,
  onSelectMode,
  onSelectLevel,
  onSelectGroup,
}) => {
  const [mascotFailed, setMascotFailed] = useState(false);

  const isMath = selectedSubject === 'math';
  const gardenName = isMath ? 'Vườn số vui nhộn' : 'Vườn chữ diệu kỳ';
  const subjectTitle = isMath ? 'Thế giới Toán học' : 'Thế giới Tiếng Việt';
  const semesterLabel = getSemesterLabel(selectedSemester);
  const semesterWeeks = getSemesterWeeksText(selectedSemester);

  const handleSpeakPrompt = () => {
    sound.speakVietnamese(CATALOG_GUIDE_PROMPT);
  };

  const levelOptions: Array<{
    value: DifficultyLevel | 'all';
    shortPrefix?: string;
    label: string;
    count: number;
  }> = [
    { value: 'all', label: 'Tất cả', count: totalScopedGames },
    { value: 1, shortPrefix: 'Mức 1', label: 'Nhận biết', count: levelCounts[1] },
    { value: 2, shortPrefix: 'Mức 2', label: 'Thông hiểu', count: levelCounts[2] },
    { value: 3, shortPrefix: 'Mức 3', label: 'Vận dụng', count: levelCounts[3] },
  ];

  return (
    <div className="space-y-3.5">
      {/* ==================== 1. COMPACT UNIFIED SUBJECT & SEMESTER HEADER ==================== */}
      <section
        aria-label={`${subjectTitle} - ${semesterLabel}`}
        className={`relative overflow-hidden rounded-[24px] border-2 ${
          isMath
            ? 'bg-gradient-to-r from-[#FFFDF7] via-[#FFF8DE] to-[#FFF2CC] border-[#FFC107]/85 shadow-[0_10px_24px_-14px_rgba(180,83,9,0.22)]'
            : 'bg-gradient-to-r from-[#FFFDF7] via-[#F2FCF7] to-[#E3F8EE] border-[#45C98A]/85 shadow-[0_10px_24px_-14px_rgba(16,120,80,0.18)]'
        }`}
      >
        {/* Top Accent Rim matching Homepage & Semester View */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 h-1.5 ${
            isMath
              ? 'bg-gradient-to-r from-[#FFC107] via-[#FF8A34] to-[#FFA726]'
              : 'bg-gradient-to-r from-[#45C98A] via-[#26B080] to-[#1B996E]'
          }`}
        />

        <div className="px-4 py-3.5 sm:px-5 sm:py-4 space-y-3">
          {/* Top Bar: Back Controls + Learning Mode Switch */}
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onChangeSemester}
                className={`min-h-[40px] px-3.5 py-2 rounded-2xl border-2 border-b-3 font-extrabold text-xs sm:text-sm inline-flex items-center gap-1.5 shadow-2xs active:translate-y-0.5 transition-all cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 ${
                  isMath
                    ? 'bg-[#FF8A34] hover:bg-[#F57C20] text-white border-[#D4620E] focus-visible:ring-[#FFC107]'
                    : 'bg-[#23A36B] hover:bg-[#1C8E5B] text-white border-[#147047] focus-visible:ring-[#45C98A]'
                }`}
              >
                <RotateCcw className="w-4 h-4 shrink-0" />
                <span>Đổi học kì</span>
              </button>

              <button
                type="button"
                onClick={onGoHome}
                className={`min-h-[40px] px-3.5 py-2 rounded-2xl bg-white text-slate-800 border-2 border-b-3 font-extrabold text-xs sm:text-sm inline-flex items-center gap-1.5 shadow-2xs active:translate-y-0.5 transition-all cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 ${
                  isMath
                    ? 'border-[#FFC107]/75 hover:bg-[#FFF8DE] focus-visible:ring-[#FFC107]'
                    : 'border-[#45C98A]/75 hover:bg-[#F2FCF7] focus-visible:ring-[#45C98A]'
                }`}
              >
                <ArrowLeft
                  className={`w-4 h-4 shrink-0 ${isMath ? 'text-[#FF8A34]' : 'text-[#23A36B]'}`}
                />
                <span>Trang chủ</span>
              </button>
            </div>

            {/* Learning Mode Tabs harmonized to Subject Family */}
            <div
              className={`flex flex-wrap items-center gap-1 p-1 rounded-2xl border ${
                isMath
                  ? 'bg-white/80 border-[#FFC107]/60'
                  : 'bg-white/80 border-[#45C98A]/60'
              }`}
            >
              {(
                [
                  { id: 'practice', label: 'Luyện tập' },
                  { id: 'test', label: 'Thử sức độc lập' },
                  { id: 'assignment', label: 'Bài cô giao' },
                ] as const
              ).map((tab) => {
                const isActive = gameMode === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => onSelectMode(tab.id)}
                    className={`min-h-[34px] px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer whitespace-nowrap ${
                      isActive
                        ? isMath
                          ? 'bg-[#FF8A34] text-white shadow-xs'
                          : 'bg-[#23A36B] text-white shadow-xs'
                        : isMath
                        ? 'text-amber-900 hover:bg-[#FFF2CC]'
                        : 'text-emerald-900 hover:bg-[#E3F8EE]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Identity + Ong Vàng Mini Guide Row */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 pt-0.5">
            <div className="flex items-center gap-3 min-w-0">
              <div
                className={`w-12 h-12 sm:w-13 sm:h-13 rounded-2xl text-white flex items-center justify-center shadow-sm shrink-0 ${
                  isMath
                    ? 'bg-gradient-to-br from-[#FFC107] to-[#FF8A34]'
                    : 'bg-gradient-to-br from-[#45C98A] to-[#23A36B]'
                }`}
              >
                {isMath ? (
                  <Calculator className="w-6 h-6 stroke-[2.4]" />
                ) : (
                  <BookOpen className="w-6 h-6 stroke-[2.4]" />
                )}
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                  <span
                    className={`text-xs font-extrabold tracking-wide uppercase ${
                      isMath ? 'text-[#C8640A]' : 'text-[#188055]'
                    }`}
                  >
                    {gardenName}
                  </span>
                  <span aria-hidden="true" className="text-slate-300 font-bold">
                    •
                  </span>
                  <span
                    className={`text-xs sm:text-[13px] font-extrabold ${
                      isMath ? 'text-amber-900' : 'text-emerald-900'
                    }`}
                  >
                    {semesterLabel} ({semesterWeeks})
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-800 leading-tight tracking-tight">
                  {subjectTitle}
                </h2>
                <p className="text-xs sm:text-[13px] text-slate-600 font-semibold mt-0.5">
                  {totalSemesterGames} trò chơi {semesterLabel.toLowerCase()} · Bám sát sách Kết nối tri thức
                </p>
              </div>
            </div>

            {/* Compact Ong Vàng Prompt with Manual Audio Button (never auto-played) */}
            <div
              className={`flex items-center gap-2.5 px-3 py-2 rounded-2xl bg-white/95 border shadow-2xs shrink-0 self-start md:self-auto ${
                isMath ? 'border-[#FFC107]/70' : 'border-[#45C98A]/70'
              }`}
            >
              <div
                className={`w-11 h-11 rounded-full overflow-hidden border-2 shrink-0 flex items-center justify-center ${
                  isMath
                    ? 'bg-[#FFF7DC] border-[#FFC107]'
                    : 'bg-[#E9FAF1] border-[#45C98A]'
                }`}
              >
                {!mascotFailed ? (
                  <img
                    src={MASCOT_3D_SRC}
                    alt="Ong Vàng đồng hành"
                    loading="eager"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setMascotFailed(true)}
                    className="w-full h-full object-cover object-top scale-110"
                  />
                ) : (
                  <Sparkles
                    className={`w-5 h-5 ${isMath ? 'text-[#FF8A34]' : 'text-[#23A36B]'}`}
                  />
                )}
              </div>

              <div className="min-w-0">
                <p className="text-xs sm:text-[13px] font-extrabold text-slate-800 leading-snug">
                  “{CATALOG_GUIDE_PROMPT}”
                </p>
                <button
                  type="button"
                  onClick={handleSpeakPrompt}
                  className={`mt-1 inline-flex items-center gap-1 text-[11px] sm:text-xs font-extrabold transition-colors cursor-pointer ${
                    isMath
                      ? 'text-[#D4620E] hover:text-[#B44D06]'
                      : 'text-[#188055] hover:text-[#0F613F]'
                  }`}
                >
                  <Volume2 className="w-3.5 h-3.5 shrink-0" />
                  <span>Nghe Ong Vàng</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 2. UPGRADED COGNITIVE LEVEL SELECTOR (UNIFIED SUBJECT PALETTE) ==================== */}
      <div
        className={`p-3 sm:p-3.5 rounded-[22px] border-2 space-y-2.5 ${
          isMath
            ? 'bg-[#FFFDF7] border-[#FDE68A]'
            : 'bg-[#FAFFFC] border-[#BBF0D5]'
        }`}
      >
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`text-xs font-extrabold uppercase tracking-wide mr-1 ${
              isMath ? 'text-amber-800' : 'text-emerald-800'
            }`}
          >
            Chọn mức độ:
          </span>

          <div
            role="tablist"
            aria-label="Chọn mức độ trò chơi"
            className="flex flex-wrap items-center gap-2 flex-1"
          >
            {levelOptions.map((opt) => {
              const isActive = selectedLevelFilter === opt.value;
              return (
                <button
                  key={String(opt.value)}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectLevel(opt.value)}
                  className={`min-h-[42px] px-3.5 sm:px-4 py-2 rounded-2xl border-2 text-xs sm:text-sm font-extrabold inline-flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap active:translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 ${
                    isActive
                      ? isMath
                        ? 'bg-gradient-to-b from-[#FF9C3B] to-[#F47B20] text-white border-[#C85A0A] border-b-[3px] shadow-sm focus-visible:ring-[#FFC107]'
                        : 'bg-gradient-to-b from-[#34C585] to-[#1E9C6B] text-white border-[#14704C] border-b-[3px] shadow-sm focus-visible:ring-[#45C98A]'
                      : isMath
                      ? 'bg-white hover:bg-[#FFF6DA] text-amber-950 border-[#FCD34D] border-b-[3px] focus-visible:ring-[#FFC107]'
                      : 'bg-white hover:bg-[#EBFBF3] text-emerald-950 border-[#86E0B5] border-b-[3px] focus-visible:ring-[#45C98A]'
                  }`}
                >
                  {opt.shortPrefix && (
                    <span
                      className={`px-1.5 py-0.5 rounded-lg text-[11px] font-black ${
                        isActive
                          ? 'bg-white/25 text-white'
                          : isMath
                          ? 'bg-[#FFF2CC] text-amber-900'
                          : 'bg-[#E3F8EE] text-emerald-900'
                      }`}
                    >
                      {opt.shortPrefix}
                    </span>
                  )}
                  <span>{opt.label}</span>
                  <span
                    className={`text-[11px] sm:text-xs font-extrabold ${
                      isActive
                        ? 'text-white/90'
                        : isMath
                        ? 'text-amber-700/80'
                        : 'text-emerald-700/80'
                    }`}
                  >
                    ({opt.count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Secondary Group Filter Row (preserves existing topic-group filtering) */}
        {availableGroups.length > 1 && (
          <div className="flex items-center gap-1.5 overflow-x-auto pt-1.5 border-t border-slate-200/70">
            <button
              type="button"
              onClick={() => onSelectGroup('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all cursor-pointer ${
                selectedGroupFilter === 'all'
                  ? isMath
                    ? 'bg-amber-900 text-white'
                    : 'bg-emerald-900 text-white'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              Tất cả chủ đề
            </button>
            {availableGroups.map((group) => {
              const active = selectedGroupFilter === group;
              return (
                <button
                  key={group}
                  type="button"
                  onClick={() => onSelectGroup(group)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                    active
                      ? isMath
                        ? 'bg-[#FFE59E] text-amber-950 border border-[#F59E0B]'
                        : 'bg-[#C9F4DF] text-emerald-950 border border-[#26B080]'
                      : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200/90'
                  }`}
                >
                  {group}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
