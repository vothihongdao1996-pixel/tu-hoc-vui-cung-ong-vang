import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calculator,
  Calendar,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { GameDefinition, Semester, Subject } from '../types';
import { getGameLevelForSemester } from '../data/curriculum';
import { sound } from '../utils/sound';

interface SemesterGardenViewProps {
  selectedSubject: Subject;
  hk1Games: GameDefinition[];
  hk2Games: GameDefinition[];
  totalSubjectGamesCount: number;
  sharedGamesCount: number;
  onGoHome: () => void;
  onSwitchSubject: (subject: Subject) => void;
  onSelectSemester: (semester: Semester) => void;
}

const MASCOT_3D_SRC = '/assets/home/mascot-ong-vang-gen.webp';

const SEMESTER_ARTWORKS: Record<Subject, Record<Semester, { src: string; alt: string }>> = {
  math: {
    hk1: {
      src: '/assets/semesters/math-hk1-gen.webp',
      alt: 'Minh họa 3D Toán học kì I với phép tính 2 + 3 = 5, các số trong phạm vi 10, táo đếm và khối lập phương, khối hộp chữ nhật',
    },
    hk2: {
      src: '/assets/semesters/math-hk2-gen.webp',
      alt: 'Minh họa 3D Toán học kì II với các số 20, 50, 100, bó que tính, đồng hồ xem giờ, thước đo cm và bàn tính',
    },
  },
  vietnamese: {
    hk1: {
      src: '/assets/semesters/vietnamese-hk1-gen.webp',
      alt: 'Minh họa 3D Tiếng Việt học kì I với sách học chữ b – bóng, c – cá, m – mèo, đ – đèn, thẻ chữ ba, mẹ, khối gỗ A B C và bút chì',
    },
    hk2: {
      src: '/assets/semesters/vietnamese-hk2-gen.webp',
      alt: 'Minh họa 3D Tiếng Việt học kì II với hai bạn nhỏ cùng đọc sách truyện, hình ảnh kể chuyện sinh động, vở viết và bút chì',
    },
  },
};

export const SemesterGardenView: React.FC<SemesterGardenViewProps> = ({
  selectedSubject,
  hk1Games,
  hk2Games,
  totalSubjectGamesCount,
  sharedGamesCount,
  onGoHome,
  onSwitchSubject,
  onSelectSemester,
}) => {
  const [mascotFailed, setMascotFailed] = useState(false);
  const [hk1ImgFailed, setHk1ImgFailed] = useState(false);
  const [hk2ImgFailed, setHk2ImgFailed] = useState(false);

  const isMath = selectedSubject === 'math';
  const gardenName = isMath ? 'Vườn số vui nhộn' : 'Vườn chữ diệu kỳ';
  const subjectTitle = isMath ? 'Thế giới Toán học' : 'Thế giới Tiếng Việt';
  const guidePrompt = 'Bé hãy chọn học kì để cùng Ong Vàng khám phá nhé!';

  const hk1Level1 = hk1Games.filter((g) => getGameLevelForSemester(g, 'hk1') === 1).length;
  const hk1Level2 = hk1Games.filter((g) => getGameLevelForSemester(g, 'hk1') === 2).length;
  const hk1Level3 = hk1Games.filter((g) => getGameLevelForSemester(g, 'hk1') === 3).length;

  const hk2Level1 = hk2Games.filter((g) => getGameLevelForSemester(g, 'hk2') === 1).length;
  const hk2Level2 = hk2Games.filter((g) => getGameLevelForSemester(g, 'hk2') === 2).length;
  const hk2Level3 = hk2Games.filter((g) => getGameLevelForSemester(g, 'hk2') === 3).length;

  const hk1Art = SEMESTER_ARTWORKS[selectedSubject].hk1;
  const hk2Art = SEMESTER_ARTWORKS[selectedSubject].hk2;

  const handleSwitchSubjectClick = () => {
    setHk1ImgFailed(false);
    setHk2ImgFailed(false);
    onSwitchSubject(isMath ? 'vietnamese' : 'math');
  };

  const handleSpeakGuide = () => {
    sound.speakVietnamese(guidePrompt);
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-4 sm:space-y-5 animate-fade-in">
      {/* ==================== 1. COMPACT SUBJECT HEADER LINKED TO HOMEPAGE ==================== */}
      <section
        aria-label={`Chọn học kì ${subjectTitle}`}
        className={`relative overflow-hidden rounded-[26px] border-2 shadow-[0_10px_26px_-14px_rgba(180,83,9,0.22)] ${
          isMath
            ? 'bg-gradient-to-r from-[#FFFDF7] via-[#FFF8DE] to-[#FFF2CC] border-[#FFC107]/85'
            : 'bg-gradient-to-r from-[#FFFDF7] via-[#F2FCF7] to-[#E3F8EE] border-[#45C98A]/85'
        }`}
      >
        {/* Top Subject Accent Rim */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 h-1.5 ${
            isMath
              ? 'bg-gradient-to-r from-[#FFC107] via-[#FF8A34] to-[#FFA726]'
              : 'bg-gradient-to-r from-[#45C98A] via-[#26B080] to-[#1B996E]'
          }`}
        />

        <div className="px-4 py-3.5 sm:px-6 sm:py-4 space-y-3">
          {/* Top Action Row: Về Trang chủ + Chuyển môn */}
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <button
              type="button"
              onClick={onGoHome}
              className="min-h-[40px] px-3.5 py-2 rounded-2xl bg-white hover:bg-[#FFF8DE] text-amber-950 border-2 border-[#FFC107]/80 border-b-3 font-extrabold text-xs sm:text-sm inline-flex items-center gap-1.5 shadow-2xs active:translate-y-0.5 transition-all cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC107]"
            >
              <ArrowLeft className="w-4 h-4 text-[#FF8A34] shrink-0" />
              <span>Về Trang chủ</span>
            </button>

            <button
              type="button"
              onClick={handleSwitchSubjectClick}
              className={`min-h-[40px] px-3.5 py-2 rounded-2xl border-2 border-b-3 font-extrabold text-xs sm:text-sm inline-flex items-center gap-1.5 shadow-2xs active:translate-y-0.5 transition-all cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 ${
                isMath
                  ? 'bg-[#F2FCF7] hover:bg-[#E3F8EE] text-emerald-950 border-[#45C98A]/85 focus-visible:ring-[#45C98A]'
                  : 'bg-[#FFF9E6] hover:bg-[#FFF2CC] text-amber-950 border-[#FFC107]/85 focus-visible:ring-[#FFC107]'
              }`}
            >
              {isMath ? (
                <BookOpen className="w-4 h-4 text-[#23A36B] shrink-0" />
              ) : (
                <Calculator className="w-4 h-4 text-[#FF8A34] shrink-0" />
              )}
              <span>Chuyển sang {isMath ? 'Tiếng Việt' : 'Toán học'}</span>
            </button>
          </div>

          {/* Main Compact Identity + Ong Vàng Friend Guide */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 pt-0.5">
            <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
              <div
                className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl text-white flex items-center justify-center shadow-sm shrink-0 ${
                  isMath
                    ? 'bg-gradient-to-br from-[#FFC107] to-[#FF8A34]'
                    : 'bg-gradient-to-br from-[#45C98A] to-[#23A36B]'
                }`}
              >
                {isMath ? (
                  <Calculator className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2.4]" />
                ) : (
                  <BookOpen className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2.4]" />
                )}
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                  <span
                    className={`text-xs sm:text-sm font-extrabold ${
                      isMath ? 'text-[#D96B00]' : 'text-emerald-700'
                    }`}
                  >
                    {gardenName}
                  </span>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-slate-600">
                    Kết nối tri thức lớp 1
                  </span>
                </div>
                <h1
                  className={`text-xl sm:text-2xl lg:text-[28px] font-extrabold tracking-normal leading-tight ${
                    isMath ? 'text-amber-950' : 'text-emerald-950'
                  }`}
                >
                  {subjectTitle}
                </h1>
              </div>
            </div>

            {/* Ong Vàng 3D Friend Guide Chip */}
            <button
              type="button"
              onClick={handleSpeakGuide}
              title="Bấm để nghe Ong Vàng hướng dẫn"
              className={`group flex items-center gap-2.5 sm:gap-3 px-3 py-2 rounded-2xl bg-white/90 hover:bg-white border-2 shadow-2xs transition-all cursor-pointer text-left md:max-w-md focus-visible:outline-none focus-visible:ring-2 ${
                isMath
                  ? 'border-[#FFC107]/70 focus-visible:ring-[#FFC107]'
                  : 'border-[#45C98A]/70 focus-visible:ring-[#45C98A]'
              }`}
            >
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full p-0.5 bg-gradient-to-br from-[#FFE680] to-[#FFC107] ring-2 ring-white shadow-xs shrink-0 overflow-hidden flex items-center justify-center group-hover:scale-105 transition-transform">
                {!mascotFailed ? (
                  <img
                    src={MASCOT_3D_SRC}
                    alt="Ong Vàng 3D đồng hành cùng bé chọn học kì"
                    referrerPolicy="no-referrer"
                    onError={() => setMascotFailed(true)}
                    className="w-full h-full rounded-full object-cover object-center bg-[#FFFDF5]"
                  />
                ) : (
                  <Sparkles className="w-5 h-5 text-amber-900" />
                )}
              </div>
              <div className="min-w-0 grow">
                <p className="text-xs sm:text-[13px] font-bold text-slate-800 leading-snug">
                  “{guidePrompt}”
                </p>
              </div>
              <span
                aria-hidden="true"
                className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                  isMath
                    ? 'bg-[#FFF3CC] text-[#D96B00] group-hover:bg-[#FFE699]'
                    : 'bg-[#E3F8EE] text-emerald-700 group-hover:bg-[#CCF2E0]'
                }`}
              >
                <Volume2 className="w-4 h-4" />
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* ==================== 2. HAI THẺ HỌC KÌ 3D CÂN ĐỐI ==================== */}
      <section aria-label="Danh sách học kì" className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        {/* ---------- THẺ 1: HỌC KÌ I (TUẦN 1 – TUẦN 18) ---------- */}
        <button
          type="button"
          onClick={() => onSelectSemester('hk1')}
          className={`group relative text-left rounded-[26px] sm:rounded-[28px] overflow-hidden border-2 border-b-[6px] hover:-translate-y-1 active:translate-y-0.5 transition-all duration-200 cursor-pointer flex flex-col justify-between focus-visible:outline-none focus-visible:ring-4 ${
            isMath
              ? 'bg-gradient-to-b from-[#FFFDF7] via-[#FFF9E6] to-[#FFF2CC] border-[#FFC107] border-b-[#E69500] shadow-[0_12px_28px_-12px_rgba(245,158,11,0.34)] hover:shadow-[0_18px_36px_-12px_rgba(245,158,11,0.44)] focus-visible:ring-[#FFC107]/60'
              : 'bg-gradient-to-b from-[#FFFDF7] via-[#F2FCF7] to-[#E3F8EE] border-[#45C98A] border-b-[#249A64] shadow-[0_12px_28px_-12px_rgba(36,154,100,0.3)] hover:shadow-[0_18px_36px_-12px_rgba(36,154,100,0.42)] focus-visible:ring-[#45C98A]/60'
          }`}
        >
          {/* 1. 3D Illustration */}
          <div
            className={`relative w-full aspect-[16/9] sm:aspect-[18/10] overflow-hidden border-b-2 ${
              isMath
                ? 'bg-gradient-to-br from-[#FFF3C4] via-[#FFE4A0] to-[#FFFDF7] border-[#FFC107]/45'
                : 'bg-gradient-to-br from-[#DDF8EB] via-[#EEFCF5] to-[#FFFDF7] border-[#45C98A]/45'
            }`}
          >
            {!hk1ImgFailed ? (
              <img
                src={hk1Art.src}
                alt={hk1Art.alt}
                referrerPolicy="no-referrer"
                onError={() => setHk1ImgFailed(true)}
                className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-300"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <div
                  className={`w-20 h-20 rounded-3xl text-white flex items-center justify-center shadow-lg ${
                    isMath
                      ? 'bg-gradient-to-br from-[#FFC107] to-[#FF8A34]'
                      : 'bg-gradient-to-br from-[#45C98A] to-[#249A64]'
                  }`}
                >
                  {isMath ? (
                    <Calculator className="w-10 h-10 stroke-[2.2]" />
                  ) : (
                    <BookOpen className="w-10 h-10 stroke-[2.2]" />
                  )}
                </div>
              </div>
            )}

            {/* 2. Week Range Tag */}
            <div
              className={`absolute top-2.5 right-2.5 sm:top-3 sm:right-3 px-3 py-1 rounded-2xl bg-white/95 backdrop-blur-xs border-2 shadow-sm text-xs sm:text-sm font-extrabold inline-flex items-center gap-1.5 tabular-nums ${
                isMath
                  ? 'border-[#FFC107] text-amber-950'
                  : 'border-[#45C98A] text-emerald-950'
              }`}
            >
              <Calendar className={`w-3.5 h-3.5 shrink-0 ${isMath ? 'text-[#FF8A34]' : 'text-[#23A36B]'}`} />
              <span>Tuần 1 – Tuần 18</span>
            </div>
          </div>

          {/* Card Body */}
          <div className="p-4 sm:p-5 flex flex-col justify-between grow gap-3.5">
            <div className="space-y-2.5">
              {/* 3. Large Clear Semester Name + 4. Dynamic Game Count */}
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2
                  className={`text-2xl sm:text-[28px] font-extrabold tracking-normal leading-none ${
                    isMath ? 'text-amber-950' : 'text-emerald-950'
                  }`}
                >
                  HỌC KÌ I
                </h2>
                <span
                  className={`text-sm sm:text-[15px] font-extrabold tabular-nums ${
                    isMath ? 'text-[#D96B00]' : 'text-emerald-700'
                  }`}
                >
                  {hk1Games.length} trò chơi
                </span>
              </div>

              {/* 5. Concise Grade 1 Description */}
              <p className="text-sm sm:text-[15px] text-slate-700 font-semibold leading-relaxed">
                {isMath
                  ? 'Các số từ 0 đến 10, so sánh, phép cộng – trừ phạm vi 10, hình phẳng và hình khối quen thuộc.'
                  : 'Làm quen bảng chữ cái, ghép âm – vần, dấu thanh, chính tả cơ bản và luyện đọc tiếng, từ.'}
              </p>

              {/* 6. Three Cognitive Levels (Dynamic, Clean Unboxed Typography) */}
              <div
                className={`pt-2 border-t text-xs sm:text-[13px] font-bold tabular-nums flex flex-wrap items-center gap-x-2 gap-y-1 ${
                  isMath
                    ? 'border-[#FFC107]/40 text-amber-900/90'
                    : 'border-[#45C98A]/35 text-emerald-900/90'
                }`}
              >
                <span>Nhận biết: {hk1Level1} trò</span>
                <span aria-hidden="true" className="opacity-45">
                  ·
                </span>
                <span>Thông hiểu: {hk1Level2} trò</span>
                <span aria-hidden="true" className="opacity-45">
                  ·
                </span>
                <span>Vận dụng: {hk1Level3} trò</span>
              </div>
            </div>

            {/* 7. Prominent Tactile CTA Button */}
            <div className="pt-1 flex flex-wrap items-center justify-between gap-2.5">
              <span
                className={`text-xs sm:text-sm font-extrabold ${
                  isMath ? 'text-amber-900/80' : 'text-emerald-900/80'
                }`}
              >
                {gardenName}
              </span>
              <span
                className={`inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 min-h-[46px] sm:min-h-[48px] rounded-2xl text-white font-black text-base sm:text-lg border-b-4 shadow-sm transition-all whitespace-nowrap ${
                  isMath
                    ? 'bg-gradient-to-r from-[#FF9800] to-[#FFB300] group-hover:from-[#F08500] group-hover:to-[#FFA000] border-[#C87000]'
                    : 'bg-gradient-to-r from-[#2DB97A] to-[#45C98A] group-hover:from-[#23A36B] group-hover:to-[#34BA7A] border-[#1B7E52]'
                }`}
              >
                <span>Vào học kì I</span>
                <ArrowRight className="w-5 h-5 stroke-[2.8] group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
          </div>
        </button>

        {/* ---------- THẺ 2: HỌC KÌ II (TUẦN 19 – TUẦN 35) ---------- */}
        <button
          type="button"
          onClick={() => onSelectSemester('hk2')}
          className={`group relative text-left rounded-[26px] sm:rounded-[28px] overflow-hidden border-2 border-b-[6px] hover:-translate-y-1 active:translate-y-0.5 transition-all duration-200 cursor-pointer flex flex-col justify-between focus-visible:outline-none focus-visible:ring-4 ${
            isMath
              ? 'bg-gradient-to-b from-[#FFFDF7] via-[#FFF6E8] to-[#FFEAD0] border-[#FF8A34] border-b-[#D45F10] shadow-[0_12px_28px_-12px_rgba(234,88,12,0.32)] hover:shadow-[0_18px_36px_-12px_rgba(234,88,12,0.42)] focus-visible:ring-[#FF8A34]/60'
              : 'bg-gradient-to-b from-[#FFFDF7] via-[#ECFAF6] to-[#D8F3EB] border-[#20A678] border-b-[#147A57] shadow-[0_12px_28px_-12px_rgba(20,122,87,0.3)] hover:shadow-[0_18px_36px_-12px_rgba(20,122,87,0.42)] focus-visible:ring-[#20A678]/60'
          }`}
        >
          {/* 1. 3D Illustration */}
          <div
            className={`relative w-full aspect-[16/9] sm:aspect-[18/10] overflow-hidden border-b-2 ${
              isMath
                ? 'bg-gradient-to-br from-[#FFE6C2] via-[#FFD8A8] to-[#FFFDF7] border-[#FF8A34]/45'
                : 'bg-gradient-to-br from-[#D2F4EA] via-[#E6FAF4] to-[#FFFDF7] border-[#20A678]/45'
            }`}
          >
            {!hk2ImgFailed ? (
              <img
                src={hk2Art.src}
                alt={hk2Art.alt}
                referrerPolicy="no-referrer"
                onError={() => setHk2ImgFailed(true)}
                className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-300"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <div
                  className={`w-20 h-20 rounded-3xl text-white flex items-center justify-center shadow-lg ${
                    isMath
                      ? 'bg-gradient-to-br from-[#FF8A34] to-[#E6630C]'
                      : 'bg-gradient-to-br from-[#20A678] to-[#147A57]'
                  }`}
                >
                  {isMath ? (
                    <Calculator className="w-10 h-10 stroke-[2.2]" />
                  ) : (
                    <BookOpen className="w-10 h-10 stroke-[2.2]" />
                  )}
                </div>
              </div>
            )}

            {/* 2. Week Range Tag */}
            <div
              className={`absolute top-2.5 right-2.5 sm:top-3 sm:right-3 px-3 py-1 rounded-2xl bg-white/95 backdrop-blur-xs border-2 shadow-sm text-xs sm:text-sm font-extrabold inline-flex items-center gap-1.5 tabular-nums ${
                isMath
                  ? 'border-[#FF8A34] text-amber-950'
                  : 'border-[#20A678] text-emerald-950'
              }`}
            >
              <Calendar className={`w-3.5 h-3.5 shrink-0 ${isMath ? 'text-[#E8660C]' : 'text-[#147A57]'}`} />
              <span>Tuần 19 – Tuần 35</span>
            </div>
          </div>

          {/* Card Body */}
          <div className="p-4 sm:p-5 flex flex-col justify-between grow gap-3.5">
            <div className="space-y-2.5">
              {/* 3. Large Clear Semester Name + 4. Dynamic Game Count */}
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2
                  className={`text-2xl sm:text-[28px] font-extrabold tracking-normal leading-none ${
                    isMath ? 'text-amber-950' : 'text-emerald-950'
                  }`}
                >
                  HỌC KÌ II
                </h2>
                <span
                  className={`text-sm sm:text-[15px] font-extrabold tabular-nums ${
                    isMath ? 'text-[#C85A0A]' : 'text-[#147A57]'
                  }`}
                >
                  {hk2Games.length} trò chơi
                </span>
              </div>

              {/* 5. Concise Grade 1 Description */}
              <p className="text-sm sm:text-[15px] text-slate-700 font-semibold leading-relaxed">
                {isMath
                  ? 'Các số đến 100, chục – đơn vị, cộng trừ đến 100, đo độ dài (cm), xem giờ và toán thực tế.'
                  : 'Mở rộng vốn từ theo chủ điểm, ghép từ, xếp câu, đọc hiểu đoạn văn và kể chuyện hay.'}
              </p>

              {/* 6. Three Cognitive Levels (Dynamic, Clean Unboxed Typography) */}
              <div
                className={`pt-2 border-t text-xs sm:text-[13px] font-bold tabular-nums flex flex-wrap items-center gap-x-2 gap-y-1 ${
                  isMath
                    ? 'border-[#FF8A34]/35 text-amber-900/90'
                    : 'border-[#20A678]/35 text-emerald-900/90'
                }`}
              >
                <span>Nhận biết: {hk2Level1} trò</span>
                <span aria-hidden="true" className="opacity-45">
                  ·
                </span>
                <span>Thông hiểu: {hk2Level2} trò</span>
                <span aria-hidden="true" className="opacity-45">
                  ·
                </span>
                <span>Vận dụng: {hk2Level3} trò</span>
              </div>
            </div>

            {/* 7. Prominent Tactile CTA Button */}
            <div className="pt-1 flex flex-wrap items-center justify-between gap-2.5">
              <span
                className={`text-xs sm:text-sm font-extrabold ${
                  isMath ? 'text-amber-900/80' : 'text-emerald-900/80'
                }`}
              >
                {gardenName}
              </span>
              <span
                className={`inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 min-h-[46px] sm:min-h-[48px] rounded-2xl text-white font-black text-base sm:text-lg border-b-4 shadow-sm transition-all whitespace-nowrap ${
                  isMath
                    ? 'bg-gradient-to-r from-[#F2741F] to-[#FF8A34] group-hover:from-[#DF6312] group-hover:to-[#F2741F] border-[#B84C07]'
                    : 'bg-gradient-to-r from-[#168A63] to-[#20A678] group-hover:from-[#127352] group-hover:to-[#199168] border-[#0E5E43]'
                }`}
              >
                <span>Vào học kì II</span>
                <ArrowRight className="w-5 h-5 stroke-[2.8] group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
          </div>
        </button>
      </section>

      {/* ==================== 3. GIẢI THÍCH TRÒ CHƠI DÙNG CHUNG 2 HỌC KÌ ==================== */}
      <div
        className={`text-center text-xs sm:text-[13px] font-semibold rounded-2xl px-4 py-2.5 border ${
          isMath
            ? 'bg-[#FFF9E6]/90 border-[#FFC107]/55 text-amber-950/85'
            : 'bg-[#F2FCF7]/90 border-[#45C98A]/55 text-emerald-950/85'
        }`}
      >
        Tổng môn {isMath ? 'Toán học' : 'Tiếng Việt'} có{' '}
        <strong className="font-extrabold tabular-nums">{totalSubjectGamesCount} trò chơi gốc</strong> (trong đó{' '}
        <strong className="font-extrabold tabular-nums">{sharedGamesCount} trò chơi dùng chung 2 học kì</strong> với kho câu hỏi tách riêng hoàn toàn cho từng học kì).
      </div>
    </div>
  );
};
