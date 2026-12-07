import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  Calculator,
  HelpCircle,
  Sparkles,
  Star,
  Trophy,
} from 'lucide-react';
import { StudentProfile, Subject } from '../types';
import { OngVang } from './OngVang';

interface HomeGardenViewProps {
  student: StudentProfile | null;
  totalGameCount: number;
  mathGameCount: number;
  vietnameseGameCount: number;
  activeAssignmentCount: number;
  onSelectSubject: (subject: Subject) => void;
  onOpenGuide: () => void;
  onOpenAssignments: () => void;
  onOpenProfile: () => void;
  onOpenCertificate: () => void;
  onNavigateToTeacherPortal: () => void;
}

const HOME_ASSETS = {
  banner: '/assets/home/home-garden-banner-gen.webp',
  mathCard: '/assets/home/subject-math-gen.webp',
  vietnameseCard: '/assets/home/subject-vietnamese-gen.webp',
};

export const HomeGardenView: React.FC<HomeGardenViewProps> = ({
  student,
  totalGameCount,
  mathGameCount,
  vietnameseGameCount,
  activeAssignmentCount,
  onSelectSubject,
  onOpenGuide,
  onOpenAssignments,
  onOpenProfile,
  onOpenCertificate,
  onNavigateToTeacherPortal,
}) => {
  const [bannerImgFailed, setBannerImgFailed] = useState(false);
  const [mathImgFailed, setMathImgFailed] = useState(false);
  const [vnImgFailed, setVnImgFailed] = useState(false);

  return (
    <div className="w-full max-w-6xl mx-auto space-y-4 sm:space-y-5 animate-fade-in">
      {/* ==================== 1. WELCOME BANNER: KHU VƯỜN TRI THỨC CỦA ONG VÀNG ==================== */}
      <section
        aria-label="Chào mừng đến với Khu vườn tri thức của Ong Vàng"
        className="relative scroll-mt-28 overflow-hidden rounded-[26px] sm:rounded-[30px] border-2 border-[#FFC107]/70 bg-gradient-to-br from-[#FFFDF7] via-[#FFF8DE] to-[#E6F7FF] shadow-[0_12px_30px_-14px_rgba(217,119,6,0.26)]"
      >
        {/* 3D Knowledge Garden Landscape Backdrop */}
        {!bannerImgFailed && (
          <img
            src={HOME_ASSETS.banner}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            onError={() => setBannerImgFailed(true)}
            className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center opacity-85"
          />
        )}

        {/* Balanced Bright Readability Scrim — preserves sky, beehive & flowers while keeping text ultra-crisp */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FFFDF7]/92 via-[#FFFDF7]/80 to-[#FFF9E6]/62 lg:bg-gradient-to-r lg:from-[#FFFDF7]/95 lg:via-[#FFFDF7]/84 lg:to-[#FFFDF7]/28"
        />

        {/* Subtle Inner Top Sunlit Rim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#FFC107] via-[#FF8A34] to-[#45C98A]"
        />

        <div className="relative z-10 px-4 py-3.5 sm:px-6 sm:py-4.5 lg:px-8 lg:py-5 grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-4 lg:gap-5 items-center">
          {/* Left Column: Titles, Slogan, Intro, Guide & Live Game Counts */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-2 sm:space-y-2.5">
            {/* Quiet Slogan */}
            <p className="inline-flex items-center justify-center lg:justify-start gap-1.5 text-[11px] sm:text-xs font-bold text-amber-800 tracking-wide">
              <Sparkles className="w-3.5 h-3.5 text-[#FF8A34] shrink-0" />
              <span>Chủ động khám phá · Học vui mỗi ngày · Tự tin tiến bộ</span>
            </p>

            {/* Official Headlines — prominent yet warm, soft, friendly for Grade 1 */}
            <div className="space-y-1">
              <h1 className="text-[23px] sm:text-3xl lg:text-[38px] xl:text-[42px] font-extrabold text-amber-950 tracking-normal leading-[1.16] text-balance drop-shadow-[0_1px_0_rgba(255,255,255,0.9)]">
                HỌC VUI CÙNG ONG VÀNG
              </h1>
              <p className="text-sm sm:text-lg lg:text-xl font-extrabold text-[#E8660C] tracking-normal leading-snug drop-shadow-[0_1px_0_rgba(255,255,255,0.85)]">
                TỰ HỌC TOÁN VÀ TIẾNG VIỆT LỚP 1
              </p>
              <p className="text-[13px] sm:text-sm text-slate-700 font-semibold leading-relaxed max-w-xl mx-auto lg:mx-0">
                Ứng dụng trò chơi tương tác phát triển năng lực tự học theo Chương trình GDPT 2018 (Kết nối tri thức với cuộc sống).
              </p>
            </div>

            {/* Guide CTA + Dynamic Verified Game Counts */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-3 gap-y-2 pt-0.5">
              <button
                type="button"
                onClick={onOpenGuide}
                className="min-h-[42px] sm:min-h-[44px] px-4 sm:px-5 py-2 rounded-2xl bg-white hover:bg-[#FFF8DE] text-amber-950 font-extrabold text-sm sm:text-[15px] border-2 border-[#FFC107] border-b-4 shadow-xs hover:shadow-sm active:translate-y-0.5 active:border-b-2 transition-all inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
              >
                <HelpCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[#FF8A34] shrink-0" />
                <span>Hướng dẫn</span>
              </button>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-1.5 gap-y-0.5 text-[11px] sm:text-xs font-bold text-amber-950/85 tabular-nums bg-white/80 backdrop-blur-xs px-3 py-1.5 rounded-xl border border-amber-200/80">
                <span>{totalGameCount} trò chơi tương tác</span>
                <span aria-hidden="true" className="text-amber-500">·</span>
                <span>{mathGameCount} Toán</span>
                <span aria-hidden="true" className="text-amber-500">·</span>
                <span>{vietnameseGameCount} Tiếng Việt</span>
              </div>
            </div>
          </div>

          {/* Right Column: 3D Cartoon Ong Vàng Mascot + Friendly Greeting Speech Bubble */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="relative w-full max-w-md flex flex-col items-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1 w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-[#FFC107]/25 blur-2xl"
              />
              <OngVang
                mood="greeting"
                message="Xin chào bạn! Ong Vàng rất vui được đồng hành cùng bạn học Toán và Tiếng Việt! Chúng mình cùng bắt đầu nào!"
                size="hero"
                layout="vertical"
                showSpeechBubble={true}
                use3DArt={true}
                className="w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 2. HAI THẺ MÔN HỌC 3D CÂN XỨNG: TOÁN & TIẾNG VIỆT ==================== */}
      <section aria-labelledby="home-subjects-heading" className="space-y-3">
        <div className="flex items-center justify-between gap-3 px-1">
          <h2
            id="home-subjects-heading"
            className="text-lg sm:text-xl font-extrabold text-amber-950 tracking-tight"
          >
            Chọn môn học cùng Ong Vàng
          </h2>
          {student && (
            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-amber-900 bg-amber-100/90 border border-amber-300/80 px-3 py-1 rounded-xl">
              <Star className="w-3.5 h-3.5 fill-[#FFC107] text-[#FF8A34]" />
              <span>Chào bé {student.fullName}!</span>
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {/* ---------- THẺ 1: MÔN TOÁN ---------- */}
          <button
            type="button"
            onClick={() => onSelectSubject('math')}
            className="group relative text-left rounded-[26px] sm:rounded-[28px] overflow-hidden bg-gradient-to-b from-[#FFFDF7] via-[#FFF9E6] to-[#FFF2CC] border-2 border-[#FFC107] border-b-[6px] border-b-[#E69500] shadow-[0_12px_28px_-12px_rgba(245,158,11,0.36)] hover:shadow-[0_18px_36px_-12px_rgba(245,158,11,0.46)] hover:-translate-y-1 active:translate-y-0.5 transition-all duration-200 cursor-pointer flex flex-col justify-between focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FFC107]/60"
          >
            {/* 3D Math Artwork (~11% shorter framing, preserving ratio & key visual details) */}
            <div className="relative w-full aspect-[16/9] sm:aspect-[18/10] overflow-hidden bg-gradient-to-br from-[#FFF3C4] via-[#FFE4A0] to-[#D6F0FF] border-b-2 border-[#FFC107]/50">
              {!mathImgFailed ? (
                <img
                  src={HOME_ASSETS.mathCard}
                  alt="Minh họa 3D môn Toán lớp 1 với các chữ số 1, 2, 3, khối hình học, thước kẻ và bàn tính"
                  referrerPolicy="no-referrer"
                  onError={() => setMathImgFailed(true)}
                  className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-300"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#FFC107]/25 to-[#63C5F5]/25">
                  <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-[#FFC107] to-[#FF8A34] text-white flex items-center justify-center shadow-lg">
                    <Calculator className="w-10 h-10 stroke-[2.2]" />
                  </div>
                </div>
              )}

              {/* Single Dynamic Game Count Tag */}
              <div className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 px-3 py-1 rounded-2xl bg-white/95 backdrop-blur-xs border-2 border-[#FFC107] shadow-sm text-xs sm:text-sm font-extrabold text-amber-950 tabular-nums">
                {mathGameCount} trò chơi
              </div>
            </div>

            {/* Card Body */}
            <div className="p-4 sm:p-5 flex flex-col justify-between grow gap-3.5">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-br from-[#FFC107] to-[#FF8A34] text-white flex items-center justify-center shadow-sm shrink-0 group-hover:scale-105 transition-transform">
                    <Calculator className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.4]" />
                  </div>
                  <div>
                    <h3 className="text-2xl sm:text-[28px] font-extrabold text-amber-950 tracking-normal leading-none">
                      TOÁN
                    </h3>
                    <p className="text-xs sm:text-sm font-bold text-[#D96B00] mt-1">
                      Toán lớp 1
                    </p>
                  </div>
                </div>

                <p className="text-sm sm:text-[15px] text-slate-700 font-semibold leading-relaxed">
                  Cùng bé học số, tính toán, khám phá hình khối và nhiều điều thú vị!
                </p>
              </div>

              {/* Big Tactile CTA Button */}
              <div className="pt-0.5 flex flex-wrap items-center justify-between gap-2.5">
                <span className="text-xs sm:text-sm font-extrabold text-amber-900/85">
                  Vườn số vui nhộn
                </span>
                <span className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 min-h-[46px] sm:min-h-[48px] rounded-2xl bg-gradient-to-r from-[#FF8A34] to-[#FFA726] group-hover:from-[#F2741F] group-hover:to-[#FF9800] text-white font-black text-base sm:text-lg border-b-4 border-[#C85A0A] shadow-sm transition-all whitespace-nowrap">
                  <span>Vào học</span>
                  <ArrowRight className="w-5 h-5 stroke-[2.8] group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </div>
          </button>

          {/* ---------- THẺ 2: MÔN TIẾNG VIỆT ---------- */}
          <button
            type="button"
            onClick={() => onSelectSubject('vietnamese')}
            className="group relative text-left rounded-[26px] sm:rounded-[28px] overflow-hidden bg-gradient-to-b from-[#FFFDF7] via-[#F2FCF7] to-[#E3F8EE] border-2 border-[#45C98A] border-b-[6px] border-b-[#249A64] shadow-[0_12px_28px_-12px_rgba(36,154,100,0.32)] hover:shadow-[0_18px_36px_-12px_rgba(36,154,100,0.44)] hover:-translate-y-1 active:translate-y-0.5 transition-all duration-200 cursor-pointer flex flex-col justify-between focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#45C98A]/60"
          >
            {/* 3D Vietnamese Artwork (~11% shorter framing, preserving ratio & key visual details) */}
            <div className="relative w-full aspect-[16/9] sm:aspect-[18/10] overflow-hidden bg-gradient-to-br from-[#DDF8EB] via-[#F4EEFF] to-[#FFF9E6] border-b-2 border-[#45C98A]/50">
              {!vnImgFailed ? (
                <img
                  src={HOME_ASSETS.vietnameseCard}
                  alt="Minh họa 3D môn Tiếng Việt lớp 1 với quyển sách mở có các chữ cái a ă â b c d đ, khối chữ gỗ A B C và bút chì"
                  referrerPolicy="no-referrer"
                  onError={() => setVnImgFailed(true)}
                  className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-300"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#45C98A]/25 to-[#B49AF5]/25">
                  <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-[#45C98A] to-[#249A64] text-white flex items-center justify-center shadow-lg">
                    <BookOpen className="w-10 h-10 stroke-[2.2]" />
                  </div>
                </div>
              )}

              {/* Single Dynamic Game Count Tag */}
              <div className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 px-3 py-1 rounded-2xl bg-white/95 backdrop-blur-xs border-2 border-[#45C98A] shadow-sm text-xs sm:text-sm font-extrabold text-emerald-950 tabular-nums">
                {vietnameseGameCount} trò chơi
              </div>
            </div>

            {/* Card Body */}
            <div className="p-4 sm:p-5 flex flex-col justify-between grow gap-3.5">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-br from-[#45C98A] to-[#23A36B] text-white flex items-center justify-center shadow-sm shrink-0 group-hover:scale-105 transition-transform">
                    <BookOpen className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.4]" />
                  </div>
                  <div>
                    <h3 className="text-2xl sm:text-[28px] font-extrabold text-emerald-950 tracking-normal leading-none">
                      TIẾNG VIỆT
                    </h3>
                    <p className="text-xs sm:text-sm font-bold text-emerald-700 mt-1">
                      Tiếng Việt lớp 1
                    </p>
                  </div>
                </div>

                <p className="text-sm sm:text-[15px] text-slate-700 font-semibold leading-relaxed">
                  Cùng bé học chữ, ghép vần, đọc từ và khám phá những câu chuyện hay!
                </p>
              </div>

              {/* Big Tactile CTA Button */}
              <div className="pt-0.5 flex flex-wrap items-center justify-between gap-2.5">
                <span className="text-xs sm:text-sm font-extrabold text-emerald-900/85">
                  Vườn chữ diệu kỳ
                </span>
                <span className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 min-h-[46px] sm:min-h-[48px] rounded-2xl bg-gradient-to-r from-[#2DB97A] to-[#45C98A] group-hover:from-[#23A36B] group-hover:to-[#34BA7A] text-white font-black text-base sm:text-lg border-b-4 border-[#1B7E52] shadow-sm transition-all whitespace-nowrap">
                  <span>Vào học</span>
                  <ArrowRight className="w-5 h-5 stroke-[2.8] group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </div>
          </button>
        </div>
      </section>

      {/* ==================== 3. THANH LỐI TẮT TRỰC QUAN (CÁC CHỨC NĂNG SẴN CÓ) ==================== */}
      <section aria-label="Lối tắt nhanh trang chủ" className="pt-0.5">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5">
          {/* Bài cô giao */}
          <button
            type="button"
            onClick={onOpenAssignments}
            className="group relative flex items-center gap-2.5 sm:gap-3 p-3 sm:p-4 rounded-2xl bg-white hover:bg-[#FFF6EC] border-2 border-[#FF8A34]/60 border-b-4 border-b-[#FF8A34] shadow-xs hover:shadow-md active:translate-y-0.5 transition-all cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A34]"
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-br from-[#FF8A34] to-[#FFC107] text-white flex items-center justify-center shadow-xs shrink-0 group-hover:scale-105 transition-transform">
              <BookOpen className="w-5 h-5 stroke-[2.4]" />
            </div>
            <div className="min-w-0">
              <div className="text-[13px] sm:text-base font-extrabold text-amber-950 leading-snug">
                Bài cô giao
              </div>
              <div className="text-[11px] sm:text-xs font-bold text-[#D96B00] mt-0.5 leading-snug tabular-nums">
                {activeAssignmentCount > 0 ? `${activeAssignmentCount} bài chờ làm` : 'Xem bài lớp 1'}
              </div>
            </div>
            {activeAssignmentCount > 0 && (
              <span className="absolute -top-2 -right-2 min-w-[24px] h-6 px-1.5 rounded-full bg-[#FF6B2B] text-white text-xs font-black flex items-center justify-center border-2 border-white shadow-sm tabular-nums">
                {activeAssignmentCount}
              </span>
            )}
          </button>

          {/* Thành tích */}
          <button
            type="button"
            onClick={onOpenProfile}
            className="group flex items-center gap-2.5 sm:gap-3 p-3 sm:p-4 rounded-2xl bg-white hover:bg-[#FFFBEB] border-2 border-[#FFC107]/75 border-b-4 border-b-[#E6A400] shadow-xs hover:shadow-md active:translate-y-0.5 transition-all cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC107]"
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-br from-[#FFC107] to-[#FFA000] text-white flex items-center justify-center shadow-xs shrink-0 group-hover:scale-105 transition-transform">
              <Trophy className="w-5 h-5 stroke-[2.4]" />
            </div>
            <div className="min-w-0">
              <div className="text-[13px] sm:text-base font-extrabold text-amber-950 leading-snug">
                Thành tích
              </div>
              <div className="text-[11px] sm:text-xs font-bold text-amber-700 mt-0.5 leading-snug tabular-nums">
                {student ? `${student.starsCount || 0} sao vàng` : 'Hồ sơ của bé'}
              </div>
            </div>
          </button>

          {/* Giấy khen */}
          <button
            type="button"
            onClick={onOpenCertificate}
            className="group flex items-center gap-2.5 sm:gap-3 p-3 sm:p-4 rounded-2xl bg-white hover:bg-[#F7F3FF] border-2 border-[#B49AF5]/75 border-b-4 border-b-[#8E6CE8] shadow-xs hover:shadow-md active:translate-y-0.5 transition-all cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B49AF5]"
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-br from-[#B49AF5] to-[#8E6CE8] text-white flex items-center justify-center shadow-xs shrink-0 group-hover:scale-105 transition-transform">
              <Award className="w-5 h-5 stroke-[2.4]" />
            </div>
            <div className="min-w-0">
              <div className="text-[13px] sm:text-base font-extrabold text-slate-900 leading-snug">
                Lời khen
              </div>
              <div className="text-[11px] sm:text-xs font-bold text-violet-700 mt-0.5 leading-snug">
                Khen thưởng bé
              </div>
            </div>
          </button>

          {/* Khu vực giáo viên */}
          <button
            type="button"
            onClick={onNavigateToTeacherPortal}
            className="group flex items-center gap-2.5 sm:gap-3 p-3 sm:p-4 rounded-2xl bg-white hover:bg-[#EFF9FF] border-2 border-[#63C5F5]/75 border-b-4 border-b-[#2AA3E0] shadow-xs hover:shadow-md active:translate-y-0.5 transition-all cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#63C5F5]"
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-br from-[#63C5F5] to-[#2AA3E0] text-white flex items-center justify-center shadow-xs shrink-0 group-hover:scale-105 transition-transform">
              <BarChart3 className="w-5 h-5 stroke-[2.4]" />
            </div>
            <div className="min-w-0">
              <div className="text-[13px] sm:text-base font-extrabold text-slate-900 leading-snug">
                Khu vực giáo viên
              </div>
              <div className="text-[11px] sm:text-xs font-bold text-sky-700 mt-0.5 leading-snug">
                Giao bài & theo dõi
              </div>
            </div>
          </button>
        </div>
      </section>
    </div>
  );
};
