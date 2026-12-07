import React, { useState } from 'react';
import {
  Volume2,
  VolumeX,
  User,
  Award,
  BarChart3,
  Maximize,
  Minimize,
  Star,
  BookOpen,
  Menu,
  X,
  Home,
} from 'lucide-react';
import { StudentProfile, AuthorInfo } from '../types';
import { sound } from '../utils/sound';
import { PWAInstallButton } from './PWAInstallButton';

interface NavbarProps {
  student: StudentProfile | null;
  author: AuthorInfo;
  onOpenProfile: () => void;
  onOpenAuthor: () => void;
  onOpenTeacher: () => void;
  onOpenCertificate: () => void;
  onGoHome: () => void;
  onOpenAssignments: () => void;
  activeAssignmentCount?: number;
  onNavigateToTeacherPortal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  student,
  author,
  onOpenProfile,
  onOpenAuthor,
  onOpenTeacher,
  onOpenCertificate,
  onGoHome,
  onOpenAssignments,
  activeAssignmentCount = 0,
  onNavigateToTeacherPortal,
}) => {
  const [isSoundOn, setIsSoundOn] = useState(sound.isSoundEnabled());
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [brandAvatarFailed, setBrandAvatarFailed] = useState(false);

  const handleToggleSound = () => {
    const next = sound.toggleSound();
    setIsSoundOn(next);
  };

  const handleToggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
      setIsFullscreen(false);
    }
  };

  return (
    <header className="relative z-40 shrink-0 w-full bg-[#FFFDF7]/95 backdrop-blur-md border-b-2 border-[#FFC107]/45 shadow-[0_4px_16px_-10px_rgba(217,119,6,0.25)] transition-all">
      {/* Row 1: Primary Bar (Zero overlap & zero overflow across 320px – 2560px) */}
      <div className="max-w-[1440px] mx-auto px-2.5 sm:px-5 lg:px-6 py-2 flex items-center justify-between gap-2 lg:gap-3">
        {/* Zone 1: Brand Mark & Title (flex-1 min-w-0 allows graceful truncation on narrow phones without pushing right actions) */}
        <button
          type="button"
          onClick={() => {
            setIsMobileMenuOpen(false);
            onGoHome();
          }}
          className="flex items-center gap-2 cursor-pointer group min-w-0 flex-1 2xl:flex-initial text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC107] rounded-2xl"
          title="Về trang chủ Học vui cùng Ong Vàng"
        >
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl overflow-hidden bg-gradient-to-br from-[#FFE066] via-[#FFC107] to-[#FF8A34] border-2 border-[#FFC107] shadow-xs group-hover:scale-105 transition-transform shrink-0 flex items-center justify-center">
            {!brandAvatarFailed ? (
              <img
                src="/assets/home/mascot-ong-vang-gen.webp"
                alt="Biểu tượng Ong Vàng 3D"
                referrerPolicy="no-referrer"
                onError={() => setBrandAvatarFailed(true)}
                className="w-full h-full object-cover object-center"
              />
            ) : (
              <Home className="w-5 h-5 text-amber-950" />
            )}
          </div>
          <span className="text-[11px] sm:text-sm font-black text-amber-950 tracking-tight leading-tight truncate">
            HỌC VUI CÙNG ONG VÀNG
          </span>
        </button>

        {/* Zone 2: Wide Desktop Single-Row Links (2xl >= 1536px inside 1440px container -> guaranteed >85px breathing room) */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden 2xl:flex items-center gap-1.5 shrink-0"
        >
          <button
            type="button"
            onClick={onGoHome}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold text-amber-950 bg-[#FFF8DE] hover:bg-[#FFEFB3] border border-[#FFC107]/60 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            title="Về trang chủ Khu vườn tri thức"
          >
            <Home className="w-4 h-4 text-[#FF8A34] shrink-0" />
            <span>Trang chủ</span>
          </button>

          <button
            type="button"
            onClick={onOpenAuthor}
            className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-bold text-slate-700 hover:text-amber-950 hover:bg-amber-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            title="Bấm để xem giới thiệu tác giả sáng kiến"
          >
            <span className="w-5 h-5 rounded-full overflow-hidden border border-amber-300 bg-amber-100 shrink-0 flex items-center justify-center">
              {author.avatarUrl ? (
                <img
                  src={author.avatarUrl}
                  alt={author.fullName}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <User className="w-3 h-3 text-amber-800" />
              )}
            </span>
            <span>Giới thiệu tác giả</span>
          </button>

          <button
            type="button"
            onClick={onOpenCertificate}
            className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-bold text-slate-700 hover:text-violet-950 hover:bg-[#F7F3FF] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            title="Xem lời khen học sinh"
          >
            <Award className="w-4 h-4 text-[#8E6CE8] shrink-0" />
            <span>Lời khen</span>
          </button>

          <button
            type="button"
            onClick={onNavigateToTeacherPortal}
            className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-bold text-slate-700 hover:text-sky-950 hover:bg-[#EFF9FF] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            title="Truy cập khu vực giáo viên (/giao-vien)"
          >
            <BarChart3 className="w-4 h-4 text-[#2AA3E0] shrink-0" />
            <span>Khu vực giáo viên</span>
          </button>
        </nav>

        {/* Zone 3: Student Primary Actions & Utilities */}
        <div className="flex items-center gap-1 sm:gap-1.5 lg:gap-2 shrink-0">
          <div className="hidden 2xl:flex items-center shrink-0">
            <PWAInstallButton />
          </div>

          {/* Bài cô giao (md >= 768px in Row 1; on mobile inside collapsible Menu) */}
          <button
            type="button"
            onClick={onOpenAssignments}
            className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-xl bg-gradient-to-r from-[#FF8A34] to-[#FFA726] hover:from-[#F2741F] hover:to-[#FF9800] text-white text-xs font-black border-b-2 border-[#C85A0A] transition-all shadow-xs active:translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0"
            title={
              activeAssignmentCount > 0
                ? `Còn ${activeAssignmentCount} bài cô giao chưa hoàn thành`
                : 'Xem danh sách bài tập cô giáo giao cho lớp'
            }
          >
            <BookOpen className="w-4 h-4 shrink-0" />
            <span>Bài cô giao</span>
            {activeAssignmentCount > 0 && (
              <span className="min-w-[20px] h-5 px-1 rounded-full bg-white text-[#E8660C] text-[11px] font-black flex items-center justify-center tabular-nums">
                {activeAssignmentCount}
              </span>
            )}
          </button>

          {/* Student Profile Button */}
          <button
            type="button"
            onClick={onOpenProfile}
            className="inline-flex items-center gap-1 sm:gap-1.5 pl-1 pr-1.5 sm:pl-2 sm:pr-2.5 py-1 sm:py-1.5 min-h-[38px] sm:min-h-[40px] rounded-xl bg-[#FFF4CC] hover:bg-[#FFE999] border-2 border-[#FFC107] text-amber-950 font-black text-[11px] sm:text-xs transition-all active:scale-95 cursor-pointer whitespace-nowrap shrink-0 shadow-2xs"
            title="Đổi học sinh hoặc xem hồ sơ"
          >
            <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gradient-to-br from-[#FFC107] to-[#FF8A34] text-white flex items-center justify-center shrink-0">
              <User className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            </span>
            <span className="max-w-[54px] sm:max-w-[96px] lg:max-w-[120px] truncate">
              {student ? student.fullName : 'Bé Đăng Ký'}
            </span>
            <span className="inline-flex items-center gap-0.5 text-amber-900 bg-white/90 px-1.5 py-0.5 rounded-lg text-[11px] font-black tabular-nums shrink-0">
              <Star className="w-3 h-3 fill-[#FFC107] text-[#FF8A34] shrink-0" />
              <span>{student?.starsCount || 0}</span>
            </span>
          </button>

          {/* Sound Toggle */}
          <button
            type="button"
            onClick={handleToggleSound}
            className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl border flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
              isSoundOn
                ? 'bg-amber-50 border-amber-300 text-amber-900 hover:bg-amber-100'
                : 'bg-slate-100 border-slate-300 text-slate-400 hover:bg-slate-200'
            }`}
            title={isSoundOn ? 'Tắt âm thanh' : 'Bật âm thanh'}
            aria-label={isSoundOn ? 'Tắt âm thanh' : 'Bật âm thanh'}
          >
            {isSoundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Interactive Smartboard Fullscreen (md+) */}
          <button
            type="button"
            onClick={handleToggleFullscreen}
            className="hidden md:flex w-9 h-9 rounded-xl bg-amber-50/80 border border-amber-200 text-amber-900 hover:bg-amber-100 items-center justify-center transition-colors cursor-pointer shrink-0"
            title="Toàn màn hình trên bảng tương tác"
            aria-label="Chuyển chế độ toàn màn hình"
          >
            {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
          </button>

          {/* Collapsible Mobile Menu Toggle (< md) */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className="md:hidden relative inline-flex items-center justify-center gap-1 px-2 sm:px-2.5 h-8 sm:h-9 rounded-xl bg-amber-50 border border-amber-300 text-amber-950 hover:bg-amber-100 font-bold text-xs transition-colors cursor-pointer shrink-0"
            aria-expanded={isMobileMenuOpen}
            aria-label={isMobileMenuOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
          >
            {isMobileMenuOpen ? <X className="w-4 h-4 shrink-0" /> : <Menu className="w-4 h-4 shrink-0" />}
            <span className="hidden sm:inline">Menu</span>
            {!isMobileMenuOpen && activeAssignmentCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-orange-500 text-white text-[10px] font-black flex items-center justify-center shadow-xs tabular-nums">
                {activeAssignmentCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Tablet & Standard Laptop/Desktop Secondary Row (768px – 1535px): Balanced, centered, wrap-safe, zero overlap */}
      <div className="hidden md:block 2xl:hidden border-t border-[#FFC107]/30 bg-[#FFF9E6]/75">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-6 py-1.5 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={onGoHome}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-[#FFC107]/80 text-amber-950 hover:bg-[#FFF4CC] text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Home className="w-3.5 h-3.5 text-[#FF8A34] shrink-0" />
            <span>Trang chủ</span>
          </button>

          <button
            type="button"
            onClick={onOpenAuthor}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-amber-200/90 text-slate-700 hover:bg-amber-50 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span className="w-4 h-4 rounded-full overflow-hidden border border-amber-300 bg-amber-100 shrink-0 flex items-center justify-center">
              {author.avatarUrl ? (
                <img
                  src={author.avatarUrl}
                  alt={author.fullName}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <User className="w-2.5 h-2.5 text-amber-800" />
              )}
            </span>
            <span>Giới thiệu tác giả</span>
          </button>

          <button
            type="button"
            onClick={onOpenCertificate}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-[#B49AF5]/70 text-slate-700 hover:bg-[#F7F3FF] text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Award className="w-3.5 h-3.5 text-[#8E6CE8] shrink-0" />
            <span>Lời khen</span>
          </button>

          <button
            type="button"
            onClick={onNavigateToTeacherPortal}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-[#63C5F5]/75 text-slate-700 hover:bg-[#EFF9FF] text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <BarChart3 className="w-3.5 h-3.5 text-[#2AA3E0] shrink-0" />
            <span>Khu vực giáo viên</span>
          </button>

          <PWAInstallButton />
        </div>
      </div>

      {/* Collapsible Mobile Menu Drawer (< 768px): Spacious 44px+ tap targets, full labels with zero truncation */}
      {isMobileMenuOpen && (
        <nav
          aria-label="Menu điều hướng di động"
          className="md:hidden border-t border-[#FFC107]/40 bg-[#FFFDF7] px-3 py-3 shadow-md"
        >
          <div className="grid grid-cols-1 min-[400px]:grid-cols-2 gap-2 max-w-md mx-auto">
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenAssignments();
              }}
              className="min-[400px]:col-span-2 min-h-[46px] px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#FF8A34] to-[#FFA726] text-white text-sm font-black border-b-2 border-[#C85A0A] flex items-center justify-center gap-2 shadow-xs active:scale-[0.98] cursor-pointer"
            >
              <BookOpen className="w-4 h-4 shrink-0" />
              <span>Bài cô giao</span>
              {activeAssignmentCount > 0 && (
                <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-white text-[#E8660C] text-xs font-black flex items-center justify-center tabular-nums">
                  {activeAssignmentCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onGoHome();
              }}
              className="min-h-[44px] px-3 py-2 rounded-xl bg-[#FFF8DE] border border-[#FFC107]/80 text-amber-950 hover:bg-[#FFEFB3] text-xs font-extrabold flex items-center justify-center gap-1.5 active:scale-[0.98] cursor-pointer"
            >
              <Home className="w-4 h-4 text-[#FF8A34] shrink-0" />
              <span className="leading-tight text-center">Trang chủ</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenCertificate();
              }}
              className="min-h-[44px] px-3 py-2 rounded-xl bg-white border border-[#B49AF5]/75 text-slate-800 hover:bg-[#F7F3FF] text-xs font-bold flex items-center justify-center gap-1.5 active:scale-[0.98] cursor-pointer"
            >
              <Award className="w-4 h-4 text-[#8E6CE8] shrink-0" />
              <span className="leading-tight text-center">Lời khen</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onNavigateToTeacherPortal();
              }}
              className="min-h-[44px] px-3 py-2 rounded-xl bg-white border border-[#63C5F5]/75 text-slate-800 hover:bg-[#EFF9FF] text-xs font-bold flex items-center justify-center gap-1.5 active:scale-[0.98] cursor-pointer"
            >
              <BarChart3 className="w-4 h-4 text-[#2AA3E0] shrink-0" />
              <span className="leading-tight text-center">Khu vực giáo viên</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenAuthor();
              }}
              className="min-h-[44px] px-3 py-2 rounded-xl bg-white border border-amber-200 text-slate-800 hover:bg-amber-50 text-xs font-bold flex items-center justify-center gap-1.5 active:scale-[0.98] cursor-pointer"
            >
              <span className="w-5 h-5 rounded-full overflow-hidden border border-amber-300 bg-amber-100 shrink-0 flex items-center justify-center">
                {author.avatarUrl ? (
                  <img
                    src={author.avatarUrl}
                    alt={author.fullName}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <User className="w-3 h-3 text-amber-800" />
                )}
              </span>
              <span className="leading-tight text-center">Giới thiệu tác giả</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                handleToggleFullscreen();
              }}
              className="min-[400px]:col-span-2 min-h-[44px] px-3 py-2 rounded-xl bg-white border border-amber-200 text-slate-800 hover:bg-amber-50 text-xs font-bold flex items-center justify-center gap-1.5 active:scale-[0.98] cursor-pointer"
            >
              {isFullscreen ? (
                <Minimize className="w-4 h-4 text-amber-700 shrink-0" />
              ) : (
                <Maximize className="w-4 h-4 text-amber-700 shrink-0" />
              )}
              <span className="leading-tight text-center">{isFullscreen ? 'Thu nhỏ màn hình' : 'Toàn màn hình'}</span>
            </button>

            <div className="min-[400px]:col-span-2 flex justify-center pt-0.5 empty:hidden">
              <PWAInstallButton />
            </div>
          </div>
        </nav>
      )}
    </header>
  );
};
