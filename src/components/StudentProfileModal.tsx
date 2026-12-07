import React, { useState, useEffect } from 'react';
import {
  User,
  School,
  BookOpen,
  Sparkles,
  CheckCircle2,
  ShieldAlert,
  X,
  AlertTriangle,
  ChevronDown,
  Lock,
  LogIn,
  UserPlus,
  CloudUpload,
  CloudCheck,
  Copy,
  Check,
  LogOut,
  Eye,
  EyeOff,
  Loader2,
  KeyRound,
} from 'lucide-react';
import { StudentProfile } from '../types';
import {
  saveCurrentStudent,
  clearCurrentStudentLocalSession,
  normalizeVietnameseText,
  getSchools,
  getClasses,
  fetchOnlineSchools,
  fetchOnlineClasses,
  hydrateStudentCloudSession,
} from '../utils/storage';
import {
  registerStudentWithPin,
  signInStudentWithPin,
  signOutStudentAuth,
  generateStableStudentCode,
  normalizeStudentCode,
  isValidStudentCodeFormat,
  validateStudentPin,
  getStudentPinLockoutStatus,
  getCurrentStudentAuthUid,
} from '../utils/firebaseAuth';
import {
  createOrMigrateStudentProfileInFirestore,
  updateStudentBasicProfileInFirestore,
} from '../utils/firestoreStore';
import {
  scheduleCloudAdaptiveSync,
  syncStudentAdaptiveFromCloud,
} from '../utils/smartVnHk1Selector';
import { sound } from '../utils/sound';

const DRAFT_STORAGE_KEY = 'ongvang_student_form_draft';

// List of 26 standard classes: 1/1 to 1/26
const QUICK_CLASSES = Array.from({ length: 26 }, (_, i) => `1/${i + 1}`);

type ModalMode = 'create' | 'login' | 'migrate' | 'edit_cloud';

interface StudentProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentProfile: StudentProfile | null;
  onSave: (profile: StudentProfile) => void;
}

export const StudentProfileModal: React.FC<StudentProfileModalProps> = ({
  isOpen,
  onClose,
  currentProfile,
  onSave,
}) => {
  const isCloudSignedIn = Boolean(currentProfile?.authUid);
  const isLegacyLocalProfile = Boolean(currentProfile && !currentProfile.authUid);

  const getDefaultMode = (): ModalMode => {
    if (isCloudSignedIn) return 'edit_cloud';
    if (isLegacyLocalProfile) return 'migrate';
    return 'create';
  };

  const getInitialValue = (field: 'fullName' | 'schoolName' | 'className', fallback: string) => {
    if (currentProfile?.[field]) return currentProfile[field];
    try {
      const draft = localStorage.getItem(DRAFT_STORAGE_KEY);
      if (draft) {
        const parsed = JSON.parse(draft);
        if (parsed[field]) return parsed[field];
      }
    } catch {}
    return fallback;
  };

  const [mode, setMode] = useState<ModalMode>(getDefaultMode);
  const [fullName, setFullName] = useState(() => getInitialValue('fullName', ''));
  const [schoolName, setSchoolName] = useState(() =>
    getInitialValue('schoolName', 'Trường Tiểu học Trần Đại Nghĩa')
  );
  const [className, setClassName] = useState(() => getInitialValue('className', ''));

  // Auth fields (strictly in React memory, NEVER written to localStorage/sessionStorage)
  const [loginStudentId, setLoginStudentId] = useState('');
  const [pin, setPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [showPin, setShowPin] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [infoMsg, setInfoMsg] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [showQuickClasses, setShowQuickClasses] = useState(false);

  // Post-registration / post-migration "Thẻ đăng nhập của bé"
  const [createdCardProfile, setCreatedCardProfile] = useState<StudentProfile | null>(null);
  const [copiedId, setCopiedId] = useState(false);

  // Refresh schools & classes from Firestore when modal opens
  useEffect(() => {
    if (!isOpen) return;
    fetchOnlineSchools().catch(() => {});
    fetchOnlineClasses().catch(() => {});
  }, [isOpen]);

  // Sync mode & form fields when modal opens or currentProfile changes
  useEffect(() => {
    if (!isOpen) return;
    setErrorMsg('');
    setInfoMsg('');
    setPin('');
    setConfirmPin('');
    setShowPin(false);
    setCreatedCardProfile(null);
    setCopiedId(false);

    if (currentProfile?.authUid) {
      setMode('edit_cloud');
      setFullName(currentProfile.fullName || '');
      setSchoolName(currentProfile.schoolName || 'Trường Tiểu học Trần Đại Nghĩa');
      setClassName(currentProfile.className || '');
    } else if (currentProfile && !currentProfile.authUid) {
      setMode('migrate');
      setFullName(currentProfile.fullName || '');
      setSchoolName(currentProfile.schoolName || 'Trường Tiểu học Trần Đại Nghĩa');
      setClassName(currentProfile.className || '');
    } else {
      setMode('create');
    }
  }, [isOpen, currentProfile?.id, currentProfile?.authUid]);

  // Persist non-sensitive draft only (NEVER PIN)
  useEffect(() => {
    if (!isOpen) return;
    try {
      localStorage.setItem(
        DRAFT_STORAGE_KEY,
        JSON.stringify({ fullName, schoolName, className })
      );
    } catch {}
  }, [fullName, schoolName, className, isOpen]);

  if (!isOpen) return null;

  const switchMode = (nextMode: ModalMode) => {
    setMode(nextMode);
    setErrorMsg('');
    setInfoMsg('');
    setPin('');
    setConfirmPin('');
    setShowPin(false);
    setShowSuggestions(false);
    setShowQuickClasses(false);
  };

  const resolveSchoolAndClassInput = () => {
    const cleanName = normalizeVietnameseText(fullName);
    const cleanSchool = normalizeVietnameseText(schoolName);
    const cleanClass = normalizeVietnameseText(className).toUpperCase();

    if (!cleanName || cleanName.length < 2) {
      return { ok: false as const, error: 'Bé hoặc phụ huynh vui lòng nhập đầy đủ Họ và Tên học sinh nhé!' };
    }
    if (!cleanSchool) {
      return { ok: false as const, error: 'Vui lòng nhập hoặc chọn tên Trường Tiểu học của bé nhé!' };
    }
    if (!cleanClass) {
      return { ok: false as const, error: 'Vui lòng chọn hoặc nhập tên Lớp học của bé (Ví dụ: 1/1 đến 1/26) nhé!' };
    }

    const allKnownSchools = getSchools();
    const foundSchool = allKnownSchools.find(
      (s) =>
        s.name.trim().toLowerCase() === cleanSchool.toLowerCase() ||
        s.code.trim().toLowerCase() === cleanSchool.toLowerCase()
    );
    const finalSchoolId = foundSchool ? foundSchool.id : currentProfile?.schoolId || undefined;
    const finalSchoolName = foundSchool ? foundSchool.name : cleanSchool;

    const allClassesInSchool = getClasses(finalSchoolId);
    const foundClass = allClassesInSchool.find(
      (c) =>
        c.name.trim().toUpperCase() === cleanClass.toUpperCase() ||
        c.joinCode.trim().toUpperCase() === cleanClass.toUpperCase()
    );
    const finalClassId = foundClass ? foundClass.id : currentProfile?.classId || undefined;
    const finalClassName = foundClass ? foundClass.name : cleanClass;
    const finalJoinCode = foundClass ? foundClass.joinCode : undefined;

    return {
      ok: true as const,
      cleanName,
      finalSchoolId,
      finalSchoolName,
      finalClassId,
      finalClassName,
      finalJoinCode,
      allKnownSchools,
      allClassesInSchool: getClasses(),
      isVerified: Boolean(foundSchool && foundClass),
    };
  };

  const handleCopyStudentId = async (code: string) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(code);
        setCopiedId(true);
        setTimeout(() => setCopiedId(false), 2000);
      }
    } catch {}
  };

  const handleSignOutStudent = async () => {
    setIsSubmitting(true);
    try {
      await signOutStudentAuth();
      clearCurrentStudentLocalSession();
      setFullName('');
      setClassName('');
      setLoginStudentId('');
      setPin('');
      setConfirmPin('');
      setErrorMsg('');
      setInfoMsg('Đã đăng xuất khỏi hồ sơ hiện tại. Bé có thể đăng nhập mã học sinh khác hoặc tạo hồ sơ mới.');
      setMode('login');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setErrorMsg('');
    setInfoMsg('');

    // ==================== MODE 1: ĐĂNG NHẬP HỒ SƠ ĐÃ CÓ ====================
    if (mode === 'login') {
      const normalizedCode = normalizeStudentCode(loginStudentId);
      if (!isValidStudentCodeFormat(normalizedCode)) {
        setErrorMsg('Vui lòng nhập đúng Mã học sinh (ví dụ: HS-482910).');
        sound.playTryAgain();
        return;
      }

      const lock = getStudentPinLockoutStatus(normalizedCode);
      if (lock.locked) {
        setErrorMsg(
          `Mã học sinh này đang tạm khóa để bảo vệ an toàn. Vui lòng thử lại sau ${lock.remainingSeconds} giây.`
        );
        sound.playTryAgain();
        return;
      }

      const pinCheck = validateStudentPin(pin, false);
      if (!pinCheck.valid) {
        setErrorMsg(pinCheck.reason || 'Vui lòng nhập đủ 6 chữ số mã PIN của bé.');
        sound.playTryAgain();
        return;
      }

      setIsSubmitting(true);
      try {
        const authRes = await signInStudentWithPin(normalizedCode, pin);
        // Clear PIN from memory immediately
        setPin('');
        setConfirmPin('');

        const hydrated = await hydrateStudentCloudSession(authRes.uid);
        if (!hydrated) {
          setErrorMsg(
            'Đã xác thực tài khoản nhưng chưa tải được dữ liệu hồ sơ trên đám mây. Vui lòng kiểm tra kết nối mạng và thử lại.'
          );
          sound.playTryAgain();
          return;
        }

        // Pull adaptive learning state from cloud in background
        syncStudentAdaptiveFromCloud(authRes.uid, hydrated.id).catch(() => {});

        onSave(hydrated);
        sound.playCorrect();
        sound.speakVietnamese(
          `Chào mừng bạn ${hydrated.fullName} quay lại học cùng Ong Vàng!`
        );
        onClose();
      } catch (err: any) {
        setErrorMsg(err?.message || 'Chưa thể đăng nhập hồ sơ học sinh.');
        sound.playTryAgain();
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    // ==================== VALIDATE SHARED PROFILE FIELDS ====================
    const resolved = resolveSchoolAndClassInput();
    if (!resolved.ok) {
      setErrorMsg(resolved.error);
      sound.playTryAgain();
      return;
    }

    // ==================== MODE 2: CẬP NHẬT HỒ SƠ ĐÃ ĐỒNG BỘ ====================
    if (mode === 'edit_cloud' && currentProfile?.authUid) {
      setIsSubmitting(true);
      try {
        const activeUid = getCurrentStudentAuthUid() || currentProfile.authUid;
        const updatedCloud = await updateStudentBasicProfileInFirestore(
          activeUid,
          {
            fullName: resolved.cleanName,
            schoolId: resolved.finalSchoolId,
            schoolName: resolved.finalSchoolName,
            classId: resolved.finalClassId,
            className: resolved.finalClassName,
            avatarSeed: currentProfile.avatarSeed,
            parentNoticeAccepted: true,
          },
          resolved.allKnownSchools,
          resolved.allClassesInSchool
        );

        const finalProfile: StudentProfile = updatedCloud || {
          ...currentProfile,
          fullName: resolved.cleanName,
          schoolId: resolved.finalSchoolId,
          schoolName: resolved.finalSchoolName,
          classId: resolved.finalClassId,
          className: resolved.finalClassName,
          joinCode: resolved.finalJoinCode,
          isVerified: resolved.isVerified,
        };

        saveCurrentStudent(finalProfile);
        onSave(finalProfile);
        sound.playCorrect();
        onClose();
      } catch (err: any) {
        setErrorMsg(
          err?.message ||
            'Chưa thể cập nhật hồ sơ lên đám mây. Vui lòng kiểm tra mạng rồi thử lại.'
        );
        sound.playTryAgain();
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    // ==================== MODE 3 & 4: TẠO HỒ SƠ MỚI / LƯU HỒ SƠ CŨ LÊN ĐÁM MÂY ====================
    const pinCheck = validateStudentPin(pin, true);
    if (!pinCheck.valid) {
      setErrorMsg(pinCheck.reason || 'Mã PIN phải gồm đúng 6 chữ số an toàn.');
      sound.playTryAgain();
      return;
    }
    if (pin !== confirmPin) {
      setErrorMsg('Hai lần nhập mã PIN 6 chữ số chưa giống nhau. Phụ huynh kiểm tra lại giúp bé nhé!');
      sound.playTryAgain();
      return;
    }

    const isMigratingLegacy = mode === 'migrate' && Boolean(currentProfile && !currentProfile.authUid);
    const targetStudentId =
      isMigratingLegacy && currentProfile?.id && isValidStudentCodeFormat(currentProfile.id)
        ? normalizeStudentCode(currentProfile.id)
        : generateStableStudentCode();

    const legacyStars = isMigratingLegacy ? Math.max(0, Math.round(currentProfile?.starsCount || 0)) : 0;
    const legacyCompletedGames = isMigratingLegacy ? currentProfile?.completedGames || [] : [];

    setIsSubmitting(true);
    try {
      const authRes = await registerStudentWithPin(targetStudentId, pin);
      // Clear PIN from memory right after Firebase Auth creation
      setPin('');
      setConfirmPin('');

      const createdProfile = await createOrMigrateStudentProfileInFirestore(
        {
          authUid: authRes.uid,
          studentId: authRes.studentId,
          fullName: resolved.cleanName,
          schoolId: resolved.finalSchoolId,
          schoolName: resolved.finalSchoolName,
          classId: resolved.finalClassId,
          className: resolved.finalClassName,
          completedGames: legacyCompletedGames,
          legacyStarsClaimed: legacyStars,
          parentNoticeAccepted: true,
        },
        resolved.allKnownSchools,
        resolved.allClassesInSchool
      );

      // Keep verified joinCode on local copy
      const finalProfile: StudentProfile = {
        ...createdProfile,
        joinCode: resolved.finalJoinCode,
      };

      saveCurrentStudent(finalProfile);
      onSave(finalProfile);

      // Push any existing local adaptive state to Firestore for this student
      scheduleCloudAdaptiveSync(finalProfile.id);

      sound.playCorrect();
      sound.speakVietnamese(
        `Xin chào bạn ${resolved.cleanName}! Hồ sơ của bạn đã được lưu an toàn cùng Ong Vàng!`
      );

      // Show "Thẻ đăng nhập của bé" so parent can note Student ID & PIN
      setCreatedCardProfile(finalProfile);
    } catch (err: any) {
      // IMPORTANT: Never overwrite or delete the local legacy profile if cloud migration fails!
      setErrorMsg(
        err?.message ||
          'Chưa thể lưu hồ sơ lên đám mây lúc này. Hồ sơ trên máy của bé vẫn được giữ nguyên an toàn.'
      );
      sound.playTryAgain();
    } finally {
      setIsSubmitting(false);
    }
  };

  // ==================== POST-CREATION "THẺ ĐĂNG NHẬP CỦA BÉ" ====================
  if (createdCardProfile) {
    return (
      <div
        className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/65 backdrop-blur-sm p-3 sm:p-5 flex min-h-full items-center justify-center overscroll-contain animate-fade-in"
        style={{ WebkitOverflowScrolling: 'touch' }}
      >
        <div
          className="relative w-full max-w-lg bg-gradient-to-b from-amber-50 via-white to-amber-50/40 rounded-3xl shadow-2xl border-4 border-amber-300 overflow-hidden my-auto p-5 sm:p-6 space-y-4"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-400 to-emerald-500 flex items-center justify-center text-white shadow-md shrink-0">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-black text-amber-950 leading-tight">
                Thẻ Đăng Nhập Của Bé
              </h2>
              <p className="text-xs text-emerald-700 font-bold">
                Hồ sơ đã được lưu an toàn trên đám mây Ong Vàng!
              </p>
            </div>
          </div>

          <div className="bg-white border-2 border-amber-300 rounded-2xl p-4 shadow-inner space-y-3">
            <div className="flex items-center justify-between gap-2 border-b border-amber-100 pb-2.5">
              <div>
                <p className="text-[11px] font-bold text-slate-400 uppercase">Học sinh</p>
                <p className="text-base sm:text-lg font-black text-amber-950">
                  {createdCardProfile.fullName}
                </p>
                <p className="text-xs text-slate-600 font-semibold">
                  Lớp {createdCardProfile.className} • {createdCardProfile.schoolName}
                </p>
              </div>
              <CloudCheck className="w-7 h-7 text-emerald-500 shrink-0" />
            </div>

            <div className="bg-amber-50/90 border border-amber-200 rounded-xl p-3 flex items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-bold text-amber-800 uppercase">
                  Mã học sinh của bé
                </p>
                <p className="text-xl sm:text-2xl font-mono font-black text-amber-950 tracking-wider">
                  {createdCardProfile.id}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleCopyStudentId(createdCardProfile.id)}
                className="px-3 py-2 rounded-xl bg-amber-200/80 hover:bg-amber-300 text-amber-950 font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
              >
                {copiedId ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-700" />
                    <span>Đã chép</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Sao chép mã</span>
                  </>
                )}
              </button>
            </div>

            <div className="bg-sky-50 border border-sky-200 rounded-xl p-3 text-xs text-sky-900 space-y-1">
              <p className="font-bold flex items-center gap-1.5">
                <KeyRound className="w-4 h-4 text-sky-600 shrink-0" />
                <span>Phụ huynh hãy ghi lại Mã học sinh và mã PIN 6 chữ số vừa đặt</span>
              </p>
              <p className="text-[11px] leading-relaxed text-sky-800">
                Vì lý do bảo mật cho trẻ em, hệ thống không lưu lại mã PIN dạng chữ. Khi bé học trên điện thoại hoặc máy tính bảng khác, phụ huynh chỉ cần nhập <strong>Mã học sinh + PIN 6 chữ số</strong> để tiếp tục toàn bộ sao thưởng và tiến độ học tập.
              </p>
            </div>

            {createdCardProfile.legacyStarsStatus === 'pending_review' &&
              (createdCardProfile.legacyStarsClaimed || 0) > 0 && (
                <div className="bg-amber-50 border border-amber-300 rounded-xl p-3 text-xs text-amber-900">
                  <strong>Số sao cũ trên máy ({createdCardProfile.legacyStarsClaimed} sao):</strong> Đã được ghi nhận chờ cô giáo đối chiếu cộng bù. Các sao mới từ hôm nay sẽ được lưu trực tiếp lên đám mây ngay sau mỗi lượt học!
                </div>
              )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-full py-3.5 sm:py-4 px-6 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-400 to-amber-500 hover:from-amber-600 hover:via-orange-500 hover:to-amber-600 text-amber-950 font-black text-base sm:text-lg shadow-xl shadow-amber-500/30 active:scale-95 transition-all flex items-center justify-center gap-2 btn-game-3d border-2 border-amber-300 cursor-pointer"
          >
            <span>▶ VÀO THẾ GIỚI HỌC TẬP</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/65 backdrop-blur-sm p-3 sm:p-5 flex min-h-full items-center justify-center overscroll-contain animate-fade-in"
      style={{ WebkitOverflowScrolling: 'touch' }}
    >
      {/* Modal Dialog Card */}
      <div
        className="relative w-full max-w-lg bg-gradient-to-b from-amber-50 via-white to-amber-50/40 rounded-3xl shadow-2xl border-4 border-amber-300 flex flex-col max-h-[92vh] sm:max-h-[88vh] overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Fixed Header */}
        <div className="shrink-0 p-4 sm:p-5 pb-3 border-b-2 border-amber-200/80 bg-white/90 backdrop-blur-sm space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-tr from-amber-400 to-amber-300 flex items-center justify-center text-white shadow-md shrink-0">
                <User className="w-6 h-6 sm:w-7 sm:h-7" />
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-black text-amber-950 leading-tight">
                  {mode === 'edit_cloud'
                    ? 'Hồ Sơ Của Bé'
                    : mode === 'migrate'
                      ? 'Lưu Hồ Sơ Lên Đám Mây'
                      : mode === 'login'
                        ? 'Đăng Nhập Hồ Sơ Bé'
                        : 'Đăng Ký Hồ Sơ Học Sinh'}
                </h2>
                <p className="text-[11px] sm:text-xs text-slate-500 font-medium">
                  Chào mừng bé đến với Ong Vàng thông thái!
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {currentProfile?.id && (
                <span className="text-[11px] font-mono bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full font-bold">
                  {currentProfile.id}
                </span>
              )}
              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center font-bold text-sm transition-colors cursor-pointer"
                title="Đóng"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Mode Tabs */}
          {!isCloudSignedIn && (
            <div className="grid grid-cols-2 gap-2 bg-amber-100/70 p-1 rounded-2xl border border-amber-200/80">
              {isLegacyLocalProfile ? (
                <button
                  type="button"
                  onClick={() => switchMode('migrate')}
                  className={`py-2 px-2.5 rounded-xl text-xs sm:text-sm font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    mode === 'migrate'
                      ? 'bg-white text-amber-950 shadow-sm border border-amber-300'
                      : 'text-amber-800 hover:text-amber-950'
                  }`}
                >
                  <CloudUpload className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>Lưu hồ sơ cũ</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => switchMode('create')}
                  className={`py-2 px-2.5 rounded-xl text-xs sm:text-sm font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    mode === 'create'
                      ? 'bg-white text-amber-950 shadow-sm border border-amber-300'
                      : 'text-amber-800 hover:text-amber-950'
                  }`}
                >
                  <UserPlus className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>Tạo hồ sơ mới</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => switchMode('login')}
                className={`py-2 px-2.5 rounded-xl text-xs sm:text-sm font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  mode === 'login'
                    ? 'bg-white text-amber-950 shadow-sm border border-amber-300'
                    : 'text-amber-800 hover:text-amber-950'
                }`}
              >
                <LogIn className="w-4 h-4 text-amber-600 shrink-0" />
                <span>Đăng nhập hồ sơ đã có</span>
              </button>
            </div>
          )}
        </div>

        {/* Scrollable Form Body */}
        <form onSubmit={handleSubmit} id="student-profile-form" className="flex flex-col grow overflow-hidden">
          <div
            className="overflow-y-auto overscroll-contain p-4 sm:p-6 space-y-4 grow"
            style={{ WebkitOverflowScrolling: 'touch' }}
          >
            {/* Cloud Status Banner for Signed-In Student */}
            {mode === 'edit_cloud' && currentProfile && (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3 flex items-center justify-between gap-2">
                <div className="flex items-start gap-2.5">
                  <CloudCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div className="text-xs text-emerald-900">
                    <p className="font-black">Hồ sơ đã đồng bộ đám mây</p>
                    <p className="text-[11px] text-emerald-700 font-medium">
                      Mã học sinh: <span className="font-mono font-bold">{currentProfile.id}</span> • {currentProfile.starsCount || 0} Ngôi Sao Ong Vàng
                    </p>
                    {currentProfile.legacyStarsStatus === 'pending_review' &&
                      (currentProfile.legacyStarsClaimed || 0) > 0 && (
                        <p className="text-[11px] text-amber-800 font-semibold mt-0.5">
                          ({currentProfile.legacyStarsClaimed} sao cũ đang chờ cô giáo đối chiếu)
                        </p>
                      )}
                    {currentProfile.legacyStarsStatus === 'approved' &&
                      (currentProfile.legacyStarsClaimed || 0) > 0 && (
                        <p className="text-[11px] text-emerald-800 font-semibold mt-0.5">
                          (Đã duyệt cộng +{currentProfile.legacyStarsApprovedCount ?? currentProfile.legacyStarsClaimed} sao cũ vào sao chính thức)
                        </p>
                      )}
                    {currentProfile.legacyStarsStatus === 'rejected' &&
                      (currentProfile.legacyStarsClaimed || 0) > 0 && (
                        <p className="text-[11px] text-slate-600 font-medium mt-0.5">
                          (Yêu cầu {currentProfile.legacyStarsClaimed} sao cũ không được công nhận)
                        </p>
                      )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleSignOutStudent}
                  disabled={isSubmitting}
                  className="px-2.5 py-1.5 rounded-xl bg-white hover:bg-rose-50 border border-slate-200 hover:border-rose-300 text-slate-600 hover:text-rose-700 font-bold text-[11px] flex items-center gap-1 transition-colors shrink-0 cursor-pointer"
                  title="Đăng xuất để đổi sang học sinh khác"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Đổi bé</span>
                </button>
              </div>
            )}

            {/* Migration Notice Banner for Legacy Local Profile */}
            {mode === 'migrate' && currentProfile && (
              <div className="bg-amber-100/80 border-2 border-amber-300 rounded-2xl p-3.5 text-xs text-amber-950 space-y-1.5">
                <p className="font-black flex items-center gap-1.5">
                  <CloudUpload className="w-4 h-4 text-amber-700 shrink-0" />
                  <span>Đặt mã PIN 6 chữ số để giữ trọn tiến độ trên mọi thiết bị</span>
                </p>
                <p className="text-[11px] leading-relaxed text-amber-900">
                  Hồ sơ <strong>{currentProfile.fullName}</strong> (Mã{' '}
                  <span className="font-mono font-bold">{currentProfile.id}</span>) sẽ giữ nguyên mã số và{' '}
                  <strong>{currentProfile.completedGames?.length || 0}</strong> trò chơi đã hoàn thành.
                  {(currentProfile.starsCount || 0) > 0 && (
                    <>
                      {' '}
                      Số sao cũ trên máy (<strong>{currentProfile.starsCount} sao</strong>) sẽ được gửi kèm để cô giáo đối chiếu cộng bù an toàn.
                    </>
                  )}
                </p>
              </div>
            )}

            {/* ==================== LOGIN MODE FIELDS ==================== */}
            {mode === 'login' ? (
              <>
                <div>
                  <label htmlFor="student-login-code" className="block text-xs sm:text-sm font-bold text-slate-700 mb-1 flex items-center gap-1.5">
                    <span className="text-red-500 font-black">*</span> TÊN ĐĂNG NHẬP / MÃ HỌC SINH
                  </label>
                  <div className="relative">
                    <input
                      id="student-login-code"
                      type="text"
                      value={loginStudentId}
                      onChange={(e) => {
                        setLoginStudentId(e.target.value.toUpperCase());
                        setErrorMsg('');
                      }}
                      placeholder="Ví dụ: 01-NGUYEN-MINH-AN"
                      autoComplete="username"
                      className="w-full px-4 py-3 pl-10 rounded-2xl border-2 border-amber-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-200 outline-none text-sm sm:text-base font-mono font-bold text-slate-800 uppercase transition-all bg-white"
                      required
                    />
                    <User className="w-5 h-5 text-amber-400 absolute left-3 top-3.5" />
                  </div>
                </div>

                <div>
                  <label htmlFor="student-login-pin" className="block text-xs sm:text-sm font-bold text-slate-700 mb-1 flex items-center gap-1.5">
                    <span className="text-red-500 font-black">*</span> MÃ PIN 6 CHỮ SỐ
                  </label>
                  <div className="relative">
                    <input
                      id="student-login-pin"
                      type={showPin ? 'text' : 'password'}
                      inputMode="numeric"
                      pattern="\d{6}"
                      maxLength={6}
                      value={pin}
                      onChange={(e) => {
                        setPin(e.target.value.replace(/\D/g, '').slice(0, 6));
                        setErrorMsg('');
                      }}
                      placeholder="Nhập 6 chữ số bí mật..."
                      autoComplete="current-password"
                      className="w-full px-4 py-3 pl-10 pr-11 rounded-2xl border-2 border-amber-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-200 outline-none text-base sm:text-lg font-mono font-bold tracking-widest text-slate-800 transition-all bg-white"
                      required
                    />
                    <Lock className="w-5 h-5 text-amber-400 absolute left-3 top-3.5" />
                    <button
                      type="button"
                      onClick={() => setShowPin((prev) => !prev)}
                      className="absolute right-3 top-3 text-slate-400 hover:text-slate-600 p-1 cursor-pointer"
                      title={showPin ? 'Ẩn mã PIN' : 'Hiện mã PIN'}
                    >
                      {showPin ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                <div className="bg-sky-50 border border-sky-200 rounded-2xl p-3 text-[11px] sm:text-xs text-sky-900 flex items-start gap-2">
                  <ShieldAlert className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>Quên mã học sinh hoặc mã PIN?</strong> Vì ứng dụng không thu thập email cá nhân của trẻ em nên không tự đặt lại PIN qua email. Phụ huynh vui lòng liên hệ cô giáo chủ nhiệm để kiểm tra Mã học sinh hoặc tạo hồ sơ mới cho bé.
                  </span>
                </div>
              </>
            ) : (
              /* ==================== CREATE / MIGRATE / EDIT CLOUD FIELDS ==================== */
              <>
                {/* Ô 1: Họ và tên */}
                <div>
                  <label htmlFor="student-full-name" className="block text-xs sm:text-sm font-bold text-slate-700 mb-1 flex items-center gap-1.5">
                    <span className="text-red-500 font-black">*</span> HỌ VÀ TÊN HỌC SINH
                  </label>
                  <div className="relative">
                    <input
                      id="student-full-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        setErrorMsg('');
                      }}
                      placeholder="Ví dụ: Nguyễn Minh An..."
                      className="w-full px-4 py-3 pl-10 rounded-2xl border-2 border-amber-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-200 outline-none text-sm sm:text-base font-semibold text-slate-800 transition-all bg-white"
                      required
                    />
                    <User className="w-5 h-5 text-amber-400 absolute left-3 top-3.5" />
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">
                    Học sinh nhập đầy đủ có dấu để Ong Vàng xưng hô nhé.
                  </p>
                </div>

                {/* Ô 2: Trường tiểu học */}
                <div className="relative">
                  <label htmlFor="student-school-name" className="block text-xs sm:text-sm font-bold text-slate-700 mb-1 flex items-center gap-1.5">
                    <span className="text-red-500 font-black">*</span> TRƯỜNG TIỂU HỌC
                  </label>
                  <div className="relative">
                    <input
                      id="student-school-name"
                      type="text"
                      value={schoolName}
                      onFocus={() => setShowSuggestions(true)}
                      onChange={(e) => {
                        setSchoolName(e.target.value);
                        setErrorMsg('');
                      }}
                      placeholder="Ví dụ: Trường Tiểu học Trần Đại Nghĩa..."
                      className="w-full px-4 py-3 pl-10 rounded-2xl border-2 border-amber-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-200 outline-none text-sm sm:text-base font-semibold text-slate-800 transition-all bg-white"
                      required
                    />
                    <School className="w-5 h-5 text-amber-400 absolute left-3 top-3.5" />
                  </div>

                  {/* School Suggestions Dropdown */}
                  {showSuggestions && (
                    <div className="absolute z-30 left-0 right-0 mt-1 bg-white border-2 border-amber-300 rounded-2xl shadow-xl overflow-hidden max-h-48 overflow-y-auto">
                      <div className="p-2 text-xs font-bold text-slate-400 bg-amber-50/70 border-b border-amber-100 flex items-center justify-between">
                        <span>Chọn trường tiểu học:</span>
                        <span className="text-[10px] text-amber-800">Cơ sở dữ liệu hệ thống</span>
                      </div>
                      {getSchools().map((school) => (
                        <button
                          key={school.id}
                          type="button"
                          onClick={() => {
                            setSchoolName(school.name);
                            setShowSuggestions(false);
                          }}
                          className="w-full text-left px-3 py-2 text-xs sm:text-sm text-slate-700 hover:bg-amber-100 transition-colors font-semibold border-b border-slate-50 last:border-0 flex items-center justify-between cursor-pointer"
                        >
                          <span className="truncate">{school.name}</span>
                          <span className="text-[10px] font-mono font-bold bg-amber-200/80 text-amber-900 px-1.5 py-0.5 rounded ml-2 shrink-0">
                            {school.code}
                          </span>
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={() => setShowSuggestions(false)}
                        className="w-full text-center py-2 text-xs text-amber-800 font-bold bg-amber-50 hover:bg-amber-100 border-t border-amber-200 cursor-pointer"
                      >
                        Đóng danh sách
                      </button>
                    </div>
                  )}
                </div>

                {/* Ô 3: Lớp */}
                <div className="space-y-2">
                  <label htmlFor="student-class-name" className="block text-xs sm:text-sm font-bold text-slate-700 mb-1 flex items-center gap-1.5">
                    <span className="text-red-500 font-black">*</span> LỚP HỌC
                  </label>
                  <div className="relative">
                    <input
                      id="student-class-name"
                      type="text"
                      value={className}
                      onChange={(e) => {
                        setClassName(e.target.value);
                        setErrorMsg('');
                      }}
                      placeholder="Ví dụ: 1/1, 1/2, ..., 1/26"
                      className="w-full px-4 py-3 pl-10 rounded-2xl border-2 border-amber-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-200 outline-none text-sm sm:text-base font-semibold text-slate-800 transition-all bg-white"
                      required
                    />
                    <BookOpen className="w-5 h-5 text-amber-400 absolute left-3 top-3.5" />
                  </div>

                  {/* Dòng bấm chọn nhanh lớp của bé (1/1 đến 1/26) */}
                  <button
                    type="button"
                    onClick={() => setShowQuickClasses((prev) => !prev)}
                    className="w-full py-2 px-3.5 rounded-xl bg-amber-100/80 hover:bg-amber-200/90 border border-amber-300 text-amber-950 font-bold text-xs sm:text-sm flex items-center justify-between transition-all cursor-pointer shadow-sm active:scale-[0.99]"
                  >
                    <span className="flex items-center gap-1.5 text-amber-900">
                      <Sparkles
                        className="w-4 h-4 text-amber-600 animate-spin"
                        style={{ animationDuration: '8s' }}
                      />
                      <span>Chọn nhanh lớp của bé (1/1 đến 1/26)</span>
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-amber-700 transition-transform duration-200 ${
                        showQuickClasses ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {/* Danh sách 26 nút lớp từ 1/1 đến 1/26 */}
                  {showQuickClasses && (
                    <div className="p-3 sm:p-4 bg-gradient-to-b from-amber-50/90 to-white rounded-2xl border-2 border-amber-300 shadow-md space-y-2.5 animate-fade-in">
                      <div className="flex items-center justify-between text-xs text-slate-600 font-semibold">
                        <span>Chạm vào lớp của bé:</span>
                        <button
                          type="button"
                          onClick={() => setShowQuickClasses(false)}
                          className="text-amber-800 hover:text-amber-950 font-bold text-xs underline cursor-pointer"
                        >
                          Thu gọn ✕
                        </button>
                      </div>

                      <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 max-h-52 overflow-y-auto overscroll-contain p-1">
                        {QUICK_CLASSES.map((cls) => {
                          const isSelected = className.trim() === cls;
                          return (
                            <button
                              key={cls}
                              type="button"
                              onClick={() => {
                                setClassName(cls);
                                setErrorMsg('');
                                setShowQuickClasses(false);
                                sound.playPop();
                              }}
                              className={`py-2 px-1 rounded-xl text-xs sm:text-sm font-black transition-all active:scale-95 shadow-sm border cursor-pointer ${
                                isSelected
                                  ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white border-amber-600 ring-2 ring-amber-300 scale-105 shadow-md'
                                  : 'bg-white hover:bg-amber-100 text-amber-950 border-amber-200 hover:border-amber-400'
                              }`}
                            >
                              {cls}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {/* Ô 4: Mã PIN 6 chữ số (chỉ khi tạo mới hoặc nâng cấp hồ sơ cũ lên đám mây) */}
                {(mode === 'create' || mode === 'migrate') && (
                  <div className="bg-amber-50/80 border-2 border-amber-200 rounded-2xl p-3.5 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs sm:text-sm font-black text-amber-950 flex items-center gap-1.5">
                        <Lock className="w-4 h-4 text-amber-600" />
                        <span>ĐẶT MÃ PIN 6 CHỮ SỐ BẢO VỆ HỒ SƠ</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => setShowPin((prev) => !prev)}
                        className="text-[11px] font-bold text-amber-800 hover:text-amber-950 flex items-center gap-1 cursor-pointer"
                      >
                        {showPin ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        <span>{showPin ? 'Ẩn' : 'Hiện'}</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div>
                        <label htmlFor="student-create-pin" className="block text-[11px] font-bold text-slate-600 mb-1">
                          <span className="text-red-500">*</span> Mã PIN (6 chữ số)
                        </label>
                        <input
                          id="student-create-pin"
                          type={showPin ? 'text' : 'password'}
                          inputMode="numeric"
                          pattern="\d{6}"
                          maxLength={6}
                          value={pin}
                          onChange={(e) => {
                            setPin(e.target.value.replace(/\D/g, '').slice(0, 6));
                            setErrorMsg('');
                          }}
                          placeholder="Ví dụ: 150819"
                          autoComplete="new-password"
                          className="w-full px-3.5 py-2.5 rounded-xl border-2 border-amber-200 focus:border-amber-500 outline-none text-base font-mono font-bold tracking-widest text-slate-800 bg-white"
                          required
                        />
                      </div>
                      <div>
                        <label htmlFor="student-confirm-pin" className="block text-[11px] font-bold text-slate-600 mb-1">
                          <span className="text-red-500">*</span> Nhập lại mã PIN
                        </label>
                        <input
                          id="student-confirm-pin"
                          type={showPin ? 'text' : 'password'}
                          inputMode="numeric"
                          pattern="\d{6}"
                          maxLength={6}
                          value={confirmPin}
                          onChange={(e) => {
                            setConfirmPin(e.target.value.replace(/\D/g, '').slice(0, 6));
                            setErrorMsg('');
                          }}
                          placeholder="Nhập lại 6 số..."
                          autoComplete="new-password"
                          className="w-full px-3.5 py-2.5 rounded-xl border-2 border-amber-200 focus:border-amber-500 outline-none text-base font-mono font-bold tracking-widest text-slate-800 bg-white"
                          required
                        />
                      </div>
                    </div>

                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      Phụ huynh nên đặt 6 số dễ nhớ (ví dụ ngày tháng năm sinh của bé, tránh các dãy đơn giản như 123456 hoặc 111111) để bé đăng nhập lại trên máy khác.
                    </p>
                  </div>
                )}

                {/* Privacy Note for Kids and Parents */}
                <div className="bg-sky-50 border border-sky-200 rounded-2xl p-3 text-[11px] sm:text-xs text-sky-900 flex items-start gap-2">
                  <ShieldAlert className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>Bảo vệ dữ liệu trẻ em:</strong> Ứng dụng không yêu cầu email của học sinh và không lưu mã PIN dạng văn bản. Mỗi bé có Mã học sinh riêng để lưu giữ sao thưởng và tiến độ học tập bền vững.
                  </span>
                </div>
              </>
            )}

            {/* Info Message */}
            {infoMsg && (
              <div className="p-3 bg-emerald-50 border-2 border-emerald-200 text-emerald-800 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{infoMsg}</span>
              </div>
            )}

            {/* Error Message with Warning Icon */}
            {errorMsg && (
              <div className="p-3 bg-rose-50 border-2 border-rose-300 text-rose-800 rounded-xl text-xs sm:text-sm font-bold flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div className="h-2"></div>
          </div>

          {/* Sticky Visible Footer */}
          <div className="shrink-0 p-4 sm:p-5 pt-3 bg-white/95 backdrop-blur-md border-t-2 border-amber-200 shadow-lg z-10 flex items-center gap-3">
            {currentProfile && (
              <button
                type="button"
                onClick={onClose}
                disabled={isSubmitting}
                className="px-4 py-3.5 rounded-2xl border-2 border-slate-300 text-slate-600 font-bold hover:bg-slate-100 transition-colors text-xs sm:text-sm shrink-0 cursor-pointer"
              >
                Đóng
              </button>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="grow py-3.5 sm:py-4 px-6 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-400 to-amber-500 hover:from-amber-600 hover:via-orange-500 hover:to-amber-600 disabled:opacity-60 text-amber-950 font-black text-sm sm:text-base shadow-xl shadow-amber-500/30 hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center gap-2 btn-game-3d border-2 border-amber-300 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin text-amber-950" />
                  <span>Đang xử lý...</span>
                </>
              ) : mode === 'login' ? (
                <span className="text-amber-950 font-black text-base sm:text-lg">
                  ▶ VÀO HỌC TIẾP
                </span>
              ) : mode === 'migrate' ? (
                <span className="text-amber-950 font-black text-base sm:text-lg">
                  ☁ LƯU HỒ SƠ LÊN ĐÁM MÂY
                </span>
              ) : mode === 'edit_cloud' ? (
                <span className="text-amber-950 font-black text-base sm:text-lg">
                  ✓ CẬP NHẬT HỒ SƠ
                </span>
              ) : (
                <span className="text-amber-950 font-black text-base sm:text-lg">
                  ▶ VÀO THẾ GIỚI HỌC TẬP
                </span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
