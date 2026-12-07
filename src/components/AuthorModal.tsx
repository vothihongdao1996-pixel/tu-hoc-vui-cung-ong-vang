import React, { useState, useRef, useEffect } from 'react';
import { Camera, Upload, Trash2, Check, ShieldCheck, User, X, AlertCircle, Lock } from 'lucide-react';
import { AuthorInfo, TeacherAccount } from '../types';
import { DEFAULT_AUTHOR_AVATAR_URL, getAuthorInfo, saveAuthorInfo } from '../utils/storage';
import { sound } from '../utils/sound';
import {
  getCurrentTeacher,
  refreshTeacherSession,
  loginWithGoogleOAuth,
  AUTH_STATE_CHANGED_EVENT,
} from '../utils/auth';

interface AuthorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthorUpdated?: (info: AuthorInfo) => void;
}

export const AuthorModal: React.FC<AuthorModalProps> = ({ isOpen, onClose, onAuthorUpdated }) => {
  const [currentTeacher, setCurrentTeacher] = useState<TeacherAccount | null>(() => getCurrentTeacher());
  const [isAuthorVerified, setIsAuthorVerified] = useState<boolean>(false);
  const [isCheckingSession, setIsCheckingSession] = useState<boolean>(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState<boolean>(false);
  const [authError, setAuthError] = useState<string>('');

  const [author, setAuthor] = useState<AuthorInfo>(getAuthorInfo());
  const [previewPhoto, setPreviewPhoto] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    let active = true;
    setAuthError('');
    setIsCheckingSession(true);

    refreshTeacherSession()
      .then((res) => {
        if (!active) return;
        setCurrentTeacher(res.teacher);
        setIsAuthorVerified(Boolean(res.authenticated && res.teacher?.role === 'quan_tri_chinh'));
      })
      .finally(() => {
        if (active) setIsCheckingSession(false);
      });

    const handleAuthChange = () => {
      const latest = getCurrentTeacher();
      setCurrentTeacher(latest);
      setIsAuthorVerified(latest?.role === 'quan_tri_chinh');
    };

    window.addEventListener(AUTH_STATE_CHANGED_EVENT, handleAuthChange);
    return () => {
      active = false;
      window.removeEventListener(AUTH_STATE_CHANGED_EVENT, handleAuthChange);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleGoogleVerify = async () => {
    setAuthError('');
    setIsGoogleLoading(true);
    const res = await loginWithGoogleOAuth();
    setIsGoogleLoading(false);

    if (res.success && res.teacher) {
      setCurrentTeacher(res.teacher);
      if (res.teacher.role === 'quan_tri_chinh') {
        setIsAuthorVerified(true);
        sound.playCorrect();
      } else {
        setIsAuthorVerified(false);
        setAuthError('Tài khoản này không có quyền Quản trị viên chính để chỉnh sửa ảnh tác giả.');
        sound.playTryAgain();
      }
    } else {
      setAuthError(res.error || 'Xác thực Google không thành công.');
      sound.playTryAgain();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!isAuthorVerified) return;
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setAuthError('Dung lượng tệp quá lớn! Vui lòng chọn ảnh dưới 5MB.');
      return;
    }

    const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      setAuthError('Định dạng không được hỗ trợ! Vui lòng chọn ảnh JPG, PNG hoặc WebP.');
      return;
    }

    setAuthError('');
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      setPreviewPhoto(result);
      sound.playPop();
    };
    reader.readAsDataURL(file);
  };

  const handleSavePhoto = () => {
    if (!isAuthorVerified || !previewPhoto) return;
    const updated = {
      ...author,
      avatarUrl: previewPhoto,
      updatedAt: new Date().toISOString(),
    };
    saveAuthorInfo(updated);
    setAuthor(updated);
    setPreviewPhoto(null);
    setStatusMsg('Đã cập nhật ảnh tác giả thành công!');
    sound.playCorrect();
    if (onAuthorUpdated) onAuthorUpdated(updated);
    setTimeout(() => setStatusMsg(''), 3000);
  };

  const handleRemovePhoto = () => {
    if (!isAuthorVerified) return;
    const updated = {
      ...author,
      avatarUrl: DEFAULT_AUTHOR_AVATAR_URL,
      updatedAt: new Date().toISOString(),
    };
    saveAuthorInfo(updated);
    setAuthor(updated);
    setPreviewPhoto(null);
    setStatusMsg('Đã khôi phục ảnh đại diện mặc định.');
    sound.playPop();
    if (onAuthorUpdated) onAuthorUpdated(updated);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto animate-fade-in">
      <div className="relative w-full max-w-lg bg-gradient-to-b from-amber-50 to-white rounded-3xl p-5 sm:p-7 shadow-2xl border-4 border-amber-300 max-h-[90vh] overflow-y-auto space-y-5">
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-3 border-b border-amber-200">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-rose-500 text-white flex items-center justify-center shadow-md">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-black text-slate-800">Giới thiệu tác giả</h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center font-bold text-base transition-colors cursor-pointer"
            title="Đóng"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Profile Section */}
        <div className="flex flex-col items-center text-center p-5 bg-gradient-to-b from-amber-100/60 via-rose-50/40 to-white rounded-3xl border-2 border-amber-200 shadow-sm space-y-3">
          <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-full overflow-hidden border-[3px] border-amber-300 ring-4 ring-amber-100/80 shadow-md bg-amber-50 flex items-center justify-center shrink-0">
            <img
              src={previewPhoto || author.avatarUrl || DEFAULT_AUTHOR_AVATAR_URL}
              alt={previewPhoto ? 'Xem trước ảnh tác giả' : author.fullName}
              className="w-full h-full object-cover object-center"
            />
          </div>

          <div className="space-y-1">
            <h3 className="text-2xl font-black text-slate-800 tracking-tight">
              {author.fullName}
            </h3>
            <p className="text-sm sm:text-base font-bold text-amber-900">
              {author.unit}
            </p>
          </div>
        </div>

        {/* Photo Management Section (Server-verified Author / Super Admin Only) */}
        <div className="border-t border-amber-200 pt-4 space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs sm:text-sm font-bold text-slate-700 flex items-center gap-1.5">
              <Camera className="w-4 h-4 text-amber-600" /> Quản lý ảnh chân dung tác giả
            </h4>
            {!isAuthorVerified && (
              <span className="text-[11px] text-amber-800 bg-amber-100 px-2.5 py-0.5 rounded-full font-semibold flex items-center gap-1">
                <Lock className="w-3 h-3" /> Chỉ tác giả
              </span>
            )}
          </div>

          {isCheckingSession ? (
            <div className="p-3 bg-amber-50/80 border border-amber-200 rounded-2xl text-xs font-semibold text-amber-900 text-center">
              Đang kiểm tra phiên xác thực tác giả trên máy chủ...
            </div>
          ) : !isAuthorVerified ? (
            <div className="p-4 bg-amber-50/90 border border-amber-200 rounded-2xl space-y-3">
              <p className="text-xs text-slate-600 leading-relaxed">
                Để bảo vệ bản quyền tác giả, chỉ tài khoản <strong>Quản trị viên chính (Cô Võ Thị Hồng Đào)</strong> đã đăng nhập xác thực mới có quyền thay đổi ảnh chân dung.
                {currentTeacher ? ` (Đang đăng nhập: ${currentTeacher.fullName})` : ''}
              </p>

              {authError && (
                <div className="p-2.5 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl text-xs font-semibold flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{authError}</span>
                </div>
              )}

              <button
                type="button"
                onClick={handleGoogleVerify}
                disabled={isGoogleLoading}
                className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-slate-50 border-2 border-slate-300 text-slate-800 font-bold text-xs flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer disabled:opacity-60"
              >
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>
                  {isGoogleLoading ? 'Đang xác thực với Google...' : 'Đăng nhập bằng Google chính chủ để mở khóa'}
                </span>
              </button>
            </div>
          ) : (
            <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-2xl space-y-2.5">
              <div className="flex items-center justify-between text-xs text-emerald-800 font-bold">
                <span className="flex items-center gap-1">
                  <Check className="w-3.5 h-3.5 text-emerald-600" /> Đã xác thực Quản trị viên chính
                </span>
                <span className="text-[10px] text-slate-500">JPG, PNG, WebP (&lt; 5MB)</span>
              </div>

              {authError && (
                <div className="p-2 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl text-xs font-semibold">
                  {authError}
                </div>
              )}

              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileChange}
                className="hidden"
              />

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold flex items-center gap-1.5 shadow transition-all cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" /> Chọn ảnh từ thiết bị
                </button>

                {previewPhoto && (
                  <button
                    type="button"
                    onClick={handleSavePhoto}
                    className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 shadow transition-all cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" /> Lưu ảnh mới
                  </button>
                )}

                {author.avatarUrl && author.avatarUrl !== DEFAULT_AUTHOR_AVATAR_URL && (
                  <button
                    type="button"
                    onClick={handleRemovePhoto}
                    className="px-3 py-2 rounded-xl bg-rose-100 hover:bg-rose-200 text-rose-700 text-xs font-bold flex items-center gap-1 transition-all cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Khôi phục ảnh mặc định
                  </button>
                )}
              </div>

              {previewPhoto && (
                <p className="text-[11px] text-amber-800 font-medium">
                  * Đang xem trước ảnh. Hãy bấm <strong>"Lưu ảnh mới"</strong> để hoàn tất.
                </p>
              )}
            </div>
          )}

          {statusMsg && (
            <div className="p-2.5 bg-emerald-100 text-emerald-900 rounded-xl text-xs font-bold text-center">
              {statusMsg}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="pt-3 border-t border-amber-200 flex items-center justify-end">
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-2.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm shadow-md transition-all active:scale-95 cursor-pointer"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
};
