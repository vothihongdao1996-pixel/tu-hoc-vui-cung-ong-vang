import React, { useState } from 'react';
import { Star, Printer, X, Sparkles } from 'lucide-react';
import { StudentProfile } from '../types';
import { sound } from '../utils/sound';

interface CertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  student: StudentProfile | null;
}

const MASCOT_3D_SRC = '/assets/home/mascot-ong-vang-gen.webp';

export const CertificateModal: React.FC<CertificateModalProps> = ({ isOpen, onClose, student }) => {
  const [mascotFailed, setMascotFailed] = useState(false);

  if (!isOpen || !student) return null;

  const starsCount = student.starsCount || 0;
  const completedRounds = student.completedRoundsCount ?? student.progressSummary?.totalRounds ?? 0;
  const hasLearningHistory = completedRounds > 0 || (student.completedGames?.length || 0) > 0 || starsCount > 0;

  const handlePrint = () => {
    sound.playPop();
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-white rounded-[28px] p-5 sm:p-8 shadow-2xl border-[6px] border-[#FFC107] max-h-[92vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng lời khen"
          className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center font-bold transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Warm Golden Praise Card Frame */}
        <div className="border-[3px] border-dashed border-[#FCD34D] rounded-[22px] p-5 sm:p-7 bg-gradient-to-b from-[#FFFDF5] via-white to-[#FFF8E1] text-center space-y-4">
          {/* App Header */}
          <div className="space-y-0.5 pt-1">
            <p className="text-xs sm:text-sm font-extrabold tracking-wider uppercase text-[#B45309]">
              HỌC VUI CÙNG ONG VÀNG
            </p>
            <p className="text-[11px] sm:text-xs font-bold tracking-wide uppercase text-amber-800/85">
              TỰ HỌC TOÁN VÀ TIẾNG VIỆT LỚP 1
            </p>
          </div>

          {/* Approved 3D Ong Vàng Mascot (reused from Homepage) */}
          <div className="flex justify-center pt-0.5">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full p-1.5 bg-gradient-to-br from-[#FFFDF7] via-[#FFE680] to-[#FFC107] shadow-[0_10px_22px_-10px_rgba(217,119,6,0.45)] ring-4 ring-white flex items-center justify-center">
              {!mascotFailed ? (
                <img
                  src={MASCOT_3D_SRC}
                  alt="Linh vật Ong Vàng 3D có ba lô"
                  referrerPolicy="no-referrer"
                  onError={() => setMascotFailed(true)}
                  className="w-full h-full rounded-full object-cover object-center bg-[#FFFDF5]"
                />
              ) : (
                <Sparkles className="w-10 h-10 text-[#FF8A34]" />
              )}
            </div>
          </div>

          {/* Main Title */}
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#7C2D12] uppercase tracking-wide">
            {hasLearningHistory ? 'ONG VÀNG KHEN BÉ' : 'CÙNG ONG VÀNG BẮT ĐẦU'}
          </h2>

          {/* Real Student Info (Name, Class, School) */}
          <div className="space-y-1 py-1">
            <h3 className="text-2xl sm:text-3xl font-black text-[#D9480F] tracking-tight">
              {student.fullName}
            </h3>
            <p className="text-sm sm:text-[15px] font-bold text-slate-700">
              Lớp {student.className} – {student.schoolName}
            </p>
          </div>

          {/* Highlighted Accumulated Stars */}
          <div className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-[#FFF3C4] via-[#FFE899] to-[#FFF3C4] border-2 border-[#FFC107] shadow-2xs">
            <Star className="w-6 h-6 fill-[#FF8A34] text-[#D95D0B] shrink-0" />
            <span className="text-xl sm:text-2xl font-black text-[#9A3412] tabular-nums">
              {starsCount}
            </span>
            <span className="text-sm sm:text-base font-extrabold text-[#7C2D12]">
              Ngôi Sao Ong Vàng
            </span>
          </div>

          {/* Warm Praise Message from Ong Vàng */}
          <div className="p-4 rounded-2xl bg-[#FFF9E6]/90 border border-[#FDE68A] max-w-lg mx-auto space-y-2.5">
            <p className="text-sm sm:text-[15px] text-slate-800 font-semibold leading-relaxed">
              {hasLearningHistory
                ? `Bé đã hoàn thành ${completedRounds} lượt học và tích lũy ${starsCount} ngôi sao. Mỗi lần luyện tập đều giúp bé tiến bộ thêm!`
                : 'Ong Vàng đã sẵn sàng đồng hành cùng bé. Hãy chọn một trò chơi để bắt đầu khám phá Toán và Tiếng Việt nhé!'}
            </p>
            <p className="text-sm sm:text-[15px] text-[#9A3412] font-extrabold leading-relaxed">
              {hasLearningHistory
                ? '“Ong Vàng khen bé! Hãy tiếp tục cố gắng và cùng Ong Vàng khám phá nhiều điều thú vị nhé!”'
                : '“Mỗi chuyến học bắt đầu bằng một bước nhỏ. Mình cùng thử nhé!”'}
            </p>
          </div>

          {/* Auto-Generated Footer Note */}
          <div className="pt-3.5 border-t border-amber-200/80 text-[11px] sm:text-xs text-slate-500">
            <p className="font-semibold text-slate-600">
              {hasLearningHistory
                ? 'Thành tích được tổng hợp từ dữ liệu học tập của bé trong ứng dụng Học vui cùng Ong Vàng.'
                : 'Thông điệp chào mừng được tạo cho hồ sơ mới của bé trong ứng dụng Học vui cùng Ong Vàng.'}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-5 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handlePrint}
            className="min-h-[44px] px-5 py-2.5 rounded-2xl bg-gradient-to-b from-[#FF9C3B] to-[#F47B20] hover:from-[#FF8F29] hover:to-[#E46B12] border-b-[3px] border-[#C85A0A] text-white font-extrabold text-xs sm:text-sm inline-flex items-center gap-2 shadow-sm active:translate-y-0.5 transition-all cursor-pointer"
          >
            <Printer className="w-4 h-4 shrink-0" />
            <span>In lời khen của bé</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-5 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-xs sm:text-sm transition-colors cursor-pointer"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
};
