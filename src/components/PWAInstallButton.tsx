import React, { useState } from 'react';
import { Download, Share, PlusSquare, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  // Hide completely when already running as an installed Home Screen app
  if (isInstalled) {
    return null;
  }

  // Android Chrome / Edge / Desktop Chromium one-tap install
  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => {
          void install();
        }}
        className="px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-2xl bg-emerald-50 border border-emerald-300 hover:bg-emerald-100 text-emerald-900 text-xs font-bold flex items-center gap-1.5 transition-all shadow-xs active:scale-95 cursor-pointer"
        title="Cài biểu tượng Ong Vàng lên màn hình chính"
      >
        <Download className="w-4 h-4 text-emerald-700 shrink-0" />
        <span className="hidden md:inline whitespace-nowrap">Cài App</span>
      </button>
    );
  }

  // iPhone / iPad Safari guided Add to Home Screen flow
  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-2xl bg-emerald-50 border border-emerald-300 hover:bg-emerald-100 text-emerald-900 text-xs font-bold flex items-center gap-1.5 transition-all shadow-xs active:scale-95 cursor-pointer"
          title="Hướng dẫn cài biểu tượng Ong Vàng trên iPhone / iPad"
        >
          <Download className="w-4 h-4 text-emerald-700 shrink-0" />
          <span className="hidden sm:inline whitespace-nowrap">Cài lên MH chính</span>
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Hướng dẫn cài ứng dụng Ong Vàng trên iPhone và iPad"
          >
            <div className="w-full max-w-sm rounded-3xl bg-white border-4 border-amber-300 p-5 shadow-2xl space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-2xl bg-amber-400 border-2 border-amber-500 flex items-center justify-center text-xl shrink-0">
                    🐝
                  </div>
                  <div>
                    <h3 className="text-base font-black text-amber-950">Cài Ong Vàng lên iPhone / iPad</h3>
                    <p className="text-xs text-slate-500 font-medium">Mở nhanh như ứng dụng từ màn hình chính</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  className="p-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer"
                  aria-label="Đóng hướng dẫn"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <ol className="space-y-2.5 text-sm text-slate-700 font-medium">
                <li className="flex items-start gap-2.5 bg-amber-50/70 p-2.5 rounded-2xl border border-amber-200">
                  <Share className="w-4 h-4 text-amber-700 mt-0.5 shrink-0" />
                  <span>
                    <strong>Bước 1:</strong> Bấm nút <strong>Chia sẻ (Share)</strong> ở thanh công cụ trình duyệt Safari.
                  </span>
                </li>
                <li className="flex items-start gap-2.5 bg-emerald-50/70 p-2.5 rounded-2xl border border-emerald-200">
                  <PlusSquare className="w-4 h-4 text-emerald-700 mt-0.5 shrink-0" />
                  <span>
                    <strong>Bước 2:</strong> Cuộn xuống chọn <strong>Thêm vào MH chính (Add to Home Screen)</strong> rồi bấm <strong>Thêm</strong>.
                  </span>
                </li>
              </ol>

              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="w-full py-2.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-black text-sm shadow-sm cursor-pointer"
              >
                Đã hiểu
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
