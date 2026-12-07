import React from 'react';
import { BookOpen, Sparkles, CheckCircle2, Star, ShieldCheck, Heart } from 'lucide-react';
import { ALL_GAMES } from '../data/curriculum';
import { sound } from '../utils/sound';

interface GuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GuideModal: React.FC<GuideModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;
  const mathCount = ALL_GAMES.filter((g) => g.subject === 'math').length;
  const vnCount = ALL_GAMES.filter((g) => g.subject === 'vietnamese').length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-gradient-to-b from-amber-50 to-white rounded-3xl p-6 sm:p-8 shadow-2xl border-4 border-amber-300 max-h-[90vh] overflow-y-auto space-y-6">
        <div className="flex items-center justify-between pb-3 border-b border-amber-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-400 text-amber-950 flex items-center justify-center shadow-md">
              <BookOpen className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-800">Hướng Dẫn Dành Cho Bé & Phụ Huynh</h2>
              <p className="text-xs text-slate-500 font-medium">Khám phá thế giới học tập cùng Ong Vàng</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center font-bold"
          >
            ✕
          </button>
        </div>

        <div className="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
          {/* Bước 1 */}
          <div className="p-4 bg-white rounded-2xl border border-amber-200 shadow-sm flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-amber-400 text-amber-950 font-black flex items-center justify-center shrink-0">
              1
            </div>
            <div>
              <h4 className="font-bold text-slate-900">Đăng ký hồ sơ học sinh đơn giản</h4>
              <p className="text-slate-600 text-xs mt-1">
                Bé hoặc phụ huynh chỉ cần điền 3 thông tin: Họ và tên, Trường tiểu học và Lớp (ví dụ: 1/1, 1A). Hệ thống sẽ cấp một mã học sinh riêng để theo dõi tiến độ tự học mà không cần email cá nhân.
              </p>
            </div>
          </div>

          {/* Bước 2 */}
          <div className="p-4 bg-white rounded-2xl border border-amber-200 shadow-sm flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-amber-400 text-amber-950 font-black flex items-center justify-center shrink-0">
              2
            </div>
            <div>
              <h4 className="font-bold text-slate-900">Chọn thế giới Toán Học hoặc Tiếng Việt</h4>
              <p className="text-slate-600 text-xs mt-1">
                Bé chọn một trong hai cánh cửa lớn để vào {mathCount} trò chơi môn Toán hoặc {vnCount} trò chơi môn Tiếng Việt. Mỗi trò chơi đều có bối cảnh hoạt hình sinh động, chuẩn theo chương trình Kết nối tri thức với cuộc sống.
              </p>
            </div>
          </div>

          {/* Bước 3 */}
          <div className="p-4 bg-white rounded-2xl border border-amber-200 shadow-sm flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-amber-400 text-amber-950 font-black flex items-center justify-center shrink-0">
              3
            </div>
            <div>
              <h4 className="font-bold text-slate-900">3 Chế độ phát triển năng lực tự học</h4>
              <ul className="text-slate-600 text-xs mt-1 space-y-1 list-disc list-inside">
                <li><strong>Luyện tập:</strong> Có hướng dẫn, gợi ý của Ong Vàng, cho phép thử lại nhiều lần.</li>
                <li><strong>Thử sức độc lập:</strong> Không hiện gợi ý lúc làm, đo lường năng lực tự giải quyết vấn đề.</li>
                <li><strong>Bài cô giao:</strong> Thực hiện các nhiệm vụ bài học do giáo viên chỉ định theo tuần.</li>
              </ul>
            </div>
          </div>

          {/* Bước 4 */}
          <div className="p-4 bg-white rounded-2xl border border-amber-200 shadow-sm flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-amber-400 text-amber-950 font-black flex items-center justify-center shrink-0">
              4
            </div>
            <div>
              <h4 className="font-bold text-slate-900">Tích lũy sao Ong Vàng & Xem Lời Khen</h4>
              <p className="text-slate-600 text-xs mt-1">
                Mỗi câu trả lời đúng, bé sẽ được thưởng Ngôi Sao Ong Vàng. Khi hoàn thành các thử thách, bé có thể bấm <strong>"Lời khen"</strong> để xem hoặc in lời khen động viên từ Ong Vàng!
              </p>
            </div>
          </div>

          {/* Author note */}
          <div className="p-3 bg-rose-50 border border-rose-200 rounded-2xl text-xs text-rose-950 flex items-center gap-2">
            <Heart className="w-4 h-4 text-rose-500 shrink-0" />
            <span>
              Ứng dụng của cô <strong>Võ Thị Hồng Đào</strong> (Trường Tiểu học Trần Đại Nghĩa).
            </span>
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm shadow-md transition-all"
          >
            Đã Hiểu, Bắt Đầu Thôi!
          </button>
        </div>
      </div>
    </div>
  );
};
