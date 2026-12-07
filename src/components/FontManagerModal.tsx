import React, { useState } from 'react';
import { Type, Upload, CheckCircle2, AlertCircle, RefreshCw } from 'lucide-react';
import { saveFontData, getSavedFontData } from '../utils/storage';
import { sound } from '../utils/sound';

interface FontManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FontManagerModal: React.FC<FontManagerModalProps> = ({ isOpen, onClose }) => {
  const [hasCustomFont, setHasCustomFont] = useState<boolean>(!!getSavedFontData());
  const [fontFileName, setFontFileName] = useState<string>('');
  const [statusMsg, setStatusMsg] = useState('');

  if (!isOpen) return null;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const ext = file.name.split('.').pop()?.toLowerCase();
    let format = 'woff2';
    if (ext === 'woff') format = 'woff';
    else if (ext === 'ttf') format = 'truetype';
    else if (ext === 'otf') format = 'opentype';

    setFontFileName(file.name);

    const reader = new FileReader();
    reader.onload = () => {
      const base64Data = reader.result as string;
      saveFontData(base64Data, format);
      setHasCustomFont(true);
      setStatusMsg(`Đã cài đặt phông chữ "${file.name}" thành công!`);
      sound.playCorrect();
    };
    reader.readAsDataURL(file);
  };

  const handleResetFont = () => {
    localStorage.removeItem('ongvang_custom_font_data');
    const styleEl = document.getElementById('custom-font-style');
    if (styleEl) styleEl.innerHTML = '';
    setHasCustomFont(false);
    setFontFileName('');
    setStatusMsg('Đã khôi phục phông chữ học đường Unicode mặc định (Nunito / Quicksand).');
    sound.playPop();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg bg-gradient-to-b from-amber-50 to-white rounded-3xl p-6 sm:p-8 shadow-2xl border-4 border-amber-300">
        <div className="flex items-center justify-between pb-4 border-b border-amber-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500 text-white flex items-center justify-center shadow-md">
              <Type className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-800">Quản Lý Phông Chữ UTM AVo</h2>
              <p className="text-xs text-slate-500">Chuẩn phông học đường lớp 1</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center font-bold"
          >
            ✕
          </button>
        </div>

        <div className="py-5 space-y-4">
          <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl text-xs space-y-2 text-slate-700 leading-relaxed">
            <p className="font-bold text-amber-900 flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
              Quy chuẩn phông chữ theo đề tài:
            </p>
            <p>
              Hệ thống ưu tiên sử dụng phông chữ <strong>UTM AVo</strong>. Nhằm tuân thủ bản quyền phông chữ, giáo viên/quản trị viên có thể tải lên tệp phông UTM AVo hợp pháp (.woff2, .woff, .ttf) của mình tại đây.
            </p>
            <p className="text-slate-500 italic">
              Hiện tại, khi chưa tải file UTM AVo, hệ thống đang dùng phông Unicode dự phòng tròn nét chuẩn học đường (Nunito / Quicksand) hiển thị chuẩn 100% tiếng Việt có dấu.
            </p>
          </div>

          {/* Current Status */}
          <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <span className="text-xs font-bold text-slate-600">Trạng thái phông:</span>
            {hasCustomFont ? (
              <span className="text-xs font-black text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Đã cài UTM AVo
              </span>
            ) : (
              <span className="text-xs font-bold text-amber-800 bg-amber-100 px-3 py-1 rounded-full">
                Phông Unicode dự phòng (Chuẩn dấu tiếng Việt)
              </span>
            )}
          </div>

          {/* Vietnamese Character Test Preview */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-center space-y-1">
            <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Mẫu kiểm tra dấu tiếng Việt:</p>
            <p className="text-lg font-bold text-slate-800">
              a ă â b c d đ e ê g h i k l m n o ô ơ p q r s t u ư v x y
            </p>
            <p className="text-sm font-semibold text-amber-800">
              Ong Vàng chăm chỉ – Học vui mỗi ngày – Tự tin tiến bộ!
            </p>
          </div>

          {/* Upload Action */}
          <div className="space-y-2 pt-2">
            <label className="block w-full cursor-pointer">
              <input
                type="file"
                accept=".woff2,.woff,.ttf,.otf"
                onChange={handleFileUpload}
                className="hidden"
              />
              <div className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition-all active:scale-95">
                <Upload className="w-4 h-4" />
                {hasCustomFont ? 'Tải tệp phông UTM AVo khác (.woff2, .ttf)' : 'Tải tệp phông UTM AVo (.woff2, .ttf)'}
              </div>
            </label>

            {hasCustomFont && (
              <button
                type="button"
                onClick={handleResetFont}
                className="w-full py-2.5 rounded-2xl border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Khôi phục phông chữ Unicode mặc định
              </button>
            )}
          </div>

          {statusMsg && (
            <p className="text-xs text-emerald-800 bg-emerald-100 p-2.5 rounded-xl font-bold text-center">
              {statusMsg}
            </p>
          )}
        </div>

        <div className="pt-3 border-t border-amber-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm"
          >
            Hoàn tất
          </button>
        </div>
      </div>
    </div>
  );
};
