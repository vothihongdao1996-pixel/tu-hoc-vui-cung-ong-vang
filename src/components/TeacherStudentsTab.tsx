/**
 * Tab HỒ SƠ HỌC SINH – Cổng Giáo Viên
 * Quản lý hồ sơ học sinh đám mây (Firestore) và đối chiếu, phê duyệt sao cũ
 * - Tuân thủ phân quyền RBAC: Quản trị chính quản lý toàn bộ; Giáo viên chỉ quản lý đúng trường/lớp được phân công.
 * - Ngăn cộng sao trùng lặp ở cả giao diện, Firestore Transaction và Firestore Security Rules.
 */

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  Users,
  Search,
  RefreshCw,
  CheckCircle2,
  XCircle,
  Clock,
  Star,
  ShieldCheck,
  AlertTriangle,
  School,
  BookOpen,
  History,
  X,
  Lock,
  KeyRound,
} from 'lucide-react';
import type {
  ClassEntity,
  GameResultRecord,
  SchoolEntity,
  StudentProfile,
  TeacherAccount,
} from '../types';
import {
  computeStudentResultStarBreakdown,
  fetchResultsForTeacherScope,
  fetchStudentsForTeacherScope,
  formatFriendlyFirestoreError,
  isFirebaseVerifiedUserSignedIn,
  reviewStudentLegacyStarsInFirestore,
  type StudentResultStarBreakdown,
} from '../utils/firestoreStore';
import { formatDateTimeVi } from '../utils/dateFormat';
import { sound } from '../utils/sound';
import { getAuthHeaders } from '../utils/auth';
import { TeacherStudentRosterPanel } from './TeacherStudentRosterPanel';

type ApprovalFilter = 'all' | 'pending_review' | 'approved' | 'rejected';

interface TeacherStudentsTabProps {
  currentTeacher: TeacherAccount;
  allSchools: SchoolEntity[];
  allClasses: ClassEntity[];
}

interface ReviewDialogState {
  student: StudentProfile;
  mode: 'approved' | 'rejected';
  starsInput: string;
  note: string;
}

function normalizeSearchText(raw: string): string {
  return String(raw || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .trim()
    .toLowerCase();
}

export const TeacherStudentsTab: React.FC<TeacherStudentsTabProps> = ({
  currentTeacher,
  allSchools,
  allClasses,
}) => {
  const isSuperAdmin = currentTeacher.role === 'quan_tri_chinh';
  const isSchoolAdmin = currentTeacher.role === 'quan_tri_truong';
  const isInactiveTeacher = currentTeacher.status === 'inactive';

  // Scoped schools & classes according to RBAC
  const allowedSchools = useMemo(() => {
    if (isSuperAdmin) return allSchools;
    return allSchools.filter((s) => {
      if (currentTeacher.schoolId && s.id === currentTeacher.schoolId) return true;
      if (
        currentTeacher.schoolName &&
        s.name.trim().toLowerCase() === currentTeacher.schoolName.trim().toLowerCase()
      ) {
        return true;
      }
      return false;
    });
  }, [allSchools, currentTeacher.schoolId, currentTeacher.schoolName, isSuperAdmin]);

  const assignedClassIdSet = useMemo(() => {
    const ids = new Set<string>(
      (currentTeacher.assignedClassIds || []).map((id) => String(id).trim()).filter(Boolean)
    );
    // Also map assigned class names within the teacher's school if assignedClassIds was partially populated
    if (ids.size === 0 && (currentTeacher.assignedClasses || []).length > 0) {
      const nameSet = new Set(
        (currentTeacher.assignedClasses || []).map((n) => String(n).trim().toUpperCase())
      );
      allClasses.forEach((c) => {
        if (
          (!currentTeacher.schoolId || c.schoolId === currentTeacher.schoolId) &&
          nameSet.has(c.name.trim().toUpperCase())
        ) {
          ids.add(c.id);
        }
      });
    }
    return ids;
  }, [allClasses, currentTeacher.assignedClassIds, currentTeacher.assignedClasses, currentTeacher.schoolId]);

  const allowedClasses = useMemo(() => {
    if (isSuperAdmin) return allClasses;
    const schoolIds = new Set(allowedSchools.map((s) => s.id));
    return allClasses.filter((c) => {
      if (schoolIds.size > 0 && !schoolIds.has(c.schoolId)) return false;
      if (isSchoolAdmin) return true;
      return assignedClassIdSet.has(c.id);
    });
  }, [allClasses, allowedSchools, assignedClassIdSet, isSchoolAdmin, isSuperAdmin]);

  // Data state
  const [students, setStudents] = useState<StudentProfile[]>([]);
  const [starBreakdownByStudentKey, setStarBreakdownByStudentKey] = useState<
    Record<string, StudentResultStarBreakdown>
  >({});
  const [isLoading, setIsLoading] = useState(false);
  const [hasLoadedOnce, setHasLoadedOnce] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'info' | 'success' | 'error';
    text: string;
  } | null>(null);

  // Filter & Search state
  const [schoolFilter, setSchoolFilter] = useState<string>(() =>
    isSuperAdmin ? 'all' : allowedSchools[0]?.id || currentTeacher.schoolId || 'all'
  );
  const [classFilter, setClassFilter] = useState<string>('all');
  const [approvalFilter, setApprovalFilter] = useState<ApprovalFilter>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Review modal state
  const [reviewDialog, setReviewDialog] = useState<ReviewDialogState | null>(null);
  const [reviewDialogError, setReviewDialogError] = useState<string>('');
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);
  const [resetPinResult, setResetPinResult] = useState<{ studentId: string; fullName: string; pin: string } | null>(null);
  const [resettingStudentUid, setResettingStudentUid] = useState('');

  const handleResetStudentPin = async (student: StudentProfile) => {
    if (!student.authUid || resettingStudentUid) return;
    setResettingStudentUid(student.authUid);
    setResetPinResult(null);
    setStatusMessage(null);
    try {
      const response = await fetch(`/api/teacher/students/${encodeURIComponent(student.authUid)}/reset-pin`, {
        method: 'POST',
        headers: { ...getAuthHeaders() },
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload?.error || 'Chưa đặt lại được PIN.');
      setResetPinResult(payload);
      setStatusMessage({ type: 'success', text: `Đã tạo PIN mới cho ${student.fullName}. Hãy ghi lại ngay; PIN chỉ hiện lần này.` });
    } catch (err: any) {
      setStatusMessage({ type: 'error', text: err?.message || 'Không thể kết nối máy chủ.' });
    } finally {
      setResettingStudentUid('');
    }
  };

  // Keep schoolFilter valid when teacher scope changes
  useEffect(() => {
    if (!isSuperAdmin && allowedSchools.length > 0) {
      setSchoolFilter(allowedSchools[0].id);
    }
  }, [isSuperAdmin, allowedSchools]);

  // Classes available for the currently selected school filter
  const filterClassOptions = useMemo(() => {
    const base =
      schoolFilter === 'all'
        ? allowedClasses
        : allowedClasses.filter((c) => c.schoolId === schoolFilter);
    return [...base].sort((a, b) => a.name.localeCompare(b.name, 'vi', { numeric: true }));
  }, [allowedClasses, schoolFilter]);

  useEffect(() => {
    if (classFilter !== 'all' && !filterClassOptions.some((c) => c.id === classFilter)) {
      setClassFilter('all');
    }
  }, [classFilter, filterClassOptions]);

  const isGoogleVerified = isFirebaseVerifiedUserSignedIn();

  const loadStudentsData = useCallback(async () => {
    if (isInactiveTeacher) {
      setStudents([]);
      setStatusMessage({
        type: 'error',
        text: 'Tài khoản giáo viên đang ở trạng thái ngừng hoạt động nên không có quyền xem hồ sơ học sinh.',
      });
      return;
    }

    if (!isFirebaseVerifiedUserSignedIn()) {
      setStatusMessage({
        type: 'info',
        text: 'Vui lòng đăng nhập Cổng giáo viên bằng tài khoản Google đã được phân quyền để đọc và đối chiếu hồ sơ học sinh trên Firestore.',
      });
      return;
    }

    setIsLoading(true);
    setStatusMessage(null);
    try {
      const effectiveTeacherScope = {
        role: currentTeacher.role,
        status: currentTeacher.status,
        schoolId: currentTeacher.schoolId || allowedSchools[0]?.id,
        assignedClassIds: Array.from(assignedClassIdSet),
      };

      const [studentsList, resultsList] = await Promise.all([
        fetchStudentsForTeacherScope(effectiveTeacherScope),
        fetchResultsForTeacherScope(effectiveTeacherScope).catch(() => [] as GameResultRecord[]),
      ]);

      // Defense-in-depth RBAC filtering on client matching Firestore rules
      const scopedStudents = studentsList
        .filter((st) => {
          if (isSuperAdmin) return true;
          const schoolMatch =
            !effectiveTeacherScope.schoolId || st.schoolId === effectiveTeacherScope.schoolId;
          if (!schoolMatch) return false;
          if (isSchoolAdmin) return true;
          return Boolean(st.classId && assignedClassIdSet.has(st.classId));
        })
        .sort((a, b) => {
          const aPending = a.legacyStarsStatus === 'pending_review' && (a.legacyStarsClaimed || 0) > 0 ? 0 : 1;
          const bPending = b.legacyStarsStatus === 'pending_review' && (b.legacyStarsClaimed || 0) > 0 ? 0 : 1;
          if (aPending !== bPending) return aPending - bPending;
          const clsCmp = (a.className || '').localeCompare(b.className || '', 'vi', { numeric: true });
          if (clsCmp !== 0) return clsCmp;
          return (a.fullName || '').localeCompare(b.fullName || '', 'vi');
        });

      const breakdownMap: Record<string, StudentResultStarBreakdown> = {};
      scopedStudents.forEach((st) => {
        const key = st.authUid || st.id;
        breakdownMap[key] = computeStudentResultStarBreakdown(st, resultsList);
      });

      setStudents(scopedStudents);
      setStarBreakdownByStudentKey(breakdownMap);
      setHasLoadedOnce(true);

      if (scopedStudents.length === 0) {
        setStatusMessage({
          type: 'info',
          text: isSuperAdmin
            ? 'Hiện chưa có hồ sơ học sinh đám mây nào trên Firestore.'
            : 'Chưa có hồ sơ học sinh đám mây nào trong phạm vi trường/lớp bạn được phân công.',
        });
      }
    } catch (err: any) {
      setStatusMessage({
        type: 'error',
        text: formatFriendlyFirestoreError(
          err,
          'Chưa thể tải danh sách hồ sơ học sinh. Vui lòng kiểm tra kết nối mạng và đăng nhập lại bằng tài khoản Google được phân quyền.'
        ),
      });
    } finally {
      setIsLoading(false);
    }
  }, [
    allowedSchools,
    assignedClassIdSet,
    currentTeacher.role,
    currentTeacher.schoolId,
    currentTeacher.status,
    isInactiveTeacher,
    isSchoolAdmin,
    isSuperAdmin,
  ]);

  // Auto-load once when entering tab with verified Google auth
  useEffect(() => {
    if (!hasLoadedOnce && isGoogleVerified && !isInactiveTeacher) {
      loadStudentsData();
    }
  }, [hasLoadedOnce, isGoogleVerified, isInactiveTeacher, loadStudentsData]);

  // Summary counts across scoped students
  const summaryCounts = useMemo(() => {
    let pending = 0;
    let approved = 0;
    let rejected = 0;
    students.forEach((st) => {
      if (st.legacyStarsStatus === 'pending_review' && (st.legacyStarsClaimed || 0) > 0) {
        pending += 1;
      } else if (st.legacyStarsStatus === 'approved') {
        approved += 1;
      } else if (st.legacyStarsStatus === 'rejected') {
        rejected += 1;
      }
    });
    return { total: students.length, pending, approved, rejected };
  }, [students]);

  // Filtered students list
  const filteredStudents = useMemo(() => {
    const qNorm = normalizeSearchText(searchQuery);
    return students.filter((st) => {
      if (schoolFilter !== 'all' && st.schoolId !== schoolFilter) return false;
      if (classFilter !== 'all' && st.classId !== classFilter) return false;

      if (approvalFilter === 'pending_review') {
        if (!(st.legacyStarsStatus === 'pending_review' && (st.legacyStarsClaimed || 0) > 0)) {
          return false;
        }
      } else if (approvalFilter === 'approved') {
        if (st.legacyStarsStatus !== 'approved') return false;
      } else if (approvalFilter === 'rejected') {
        if (st.legacyStarsStatus !== 'rejected') return false;
      }

      if (qNorm) {
        const nameNorm = normalizeSearchText(st.fullName);
        const idNorm = normalizeSearchText(st.id);
        const classNorm = normalizeSearchText(st.className);
        if (!nameNorm.includes(qNorm) && !idNorm.includes(qNorm) && !classNorm.includes(qNorm)) {
          return false;
        }
      }
      return true;
    });
  }, [students, schoolFilter, classFilter, approvalFilter, searchQuery]);

  const getBreakdownForStudent = (student: StudentProfile): StudentResultStarBreakdown => {
    const key = student.authUid || student.id;
    const claimed = Math.max(0, Math.round(student.legacyStarsClaimed || 0));
    const status = student.legacyStarsStatus || 'none';
    const isLegacyReviewed = status === 'approved' || status === 'rejected';
    const approvedLegacyStars =
      status === 'approved'
        ? Math.max(
            0,
            Math.min(
              claimed,
              Math.round(
                typeof student.legacyStarsApprovedCount === 'number'
                  ? student.legacyStarsApprovedCount
                  : claimed
              )
            )
          )
        : 0;
    const unrecognizedLegacyStars = isLegacyReviewed
      ? Math.max(0, claimed - approvedLegacyStars)
      : 0;

    const base = starBreakdownByStudentKey[key];
    if (base) {
      return {
        ...base,
        isLegacyReviewed,
        approvedLegacyStars,
        unrecognizedLegacyStars,
        suggestedLegacyStarsToAdd: isLegacyReviewed ? 0 : base.suggestedLegacyStarsToAdd,
      };
    }
    return {
      totalResultStars: 0,
      totalResultRounds: 0,
      cloudCreditedStars: 0,
      cloudCreditedRounds: 0,
      legacyUncreditedStars: 0,
      legacyUncreditedRounds: 0,
      suggestedLegacyStarsToAdd: 0,
      isLegacyReviewed,
      approvedLegacyStars,
      unrecognizedLegacyStars,
    };
  };

  const openReviewDialog = (student: StudentProfile, mode: 'approved' | 'rejected') => {
    if (student.legacyStarsStatus !== 'pending_review' || (student.legacyStarsClaimed || 0) <= 0) {
      return;
    }
    const breakdown = getBreakdownForStudent(student);
    setReviewDialogError('');
    setReviewDialog({
      student,
      mode,
      starsInput: mode === 'approved' ? String(breakdown.suggestedLegacyStarsToAdd) : '0',
      note: '',
    });
  };

  const closeReviewDialog = () => {
    if (isSubmittingReview) return;
    setReviewDialog(null);
    setReviewDialogError('');
  };

  const parsedApprovedStars = useMemo(() => {
    if (!reviewDialog) return 0;
    if (reviewDialog.mode === 'rejected') return 0;
    const trimmed = reviewDialog.starsInput.trim();
    if (!/^\d+$/.test(trimmed)) return NaN;
    return Number(trimmed);
  }, [reviewDialog]);

  const handleConfirmReview = async () => {
    if (!reviewDialog || isSubmittingReview) return;
    const { student, mode, note } = reviewDialog;
    if (!student.authUid) {
      setReviewDialogError('Hồ sơ chưa có mã xác thực đám mây hợp lệ.');
      return;
    }

    const maxClaimed = Math.max(0, Math.round(student.legacyStarsClaimed || 0));
    let approvedCount = 0;

    if (mode === 'approved') {
      if (!Number.isInteger(parsedApprovedStars) || Number.isNaN(parsedApprovedStars)) {
        setReviewDialogError('Vui lòng nhập số sao cũ được duyệt là một số nguyên không âm.');
        sound.playTryAgain();
        return;
      }
      if (parsedApprovedStars < 0 || parsedApprovedStars > maxClaimed) {
        setReviewDialogError(
          `Số sao được duyệt không được vượt quá số sao cũ đề nghị (${maxClaimed} sao).`
        );
        sound.playTryAgain();
        return;
      }
      approvedCount = parsedApprovedStars;
    }

    setIsSubmittingReview(true);
    setReviewDialogError('');
    try {
      const updated = await reviewStudentLegacyStarsInFirestore(
        student.authUid,
        mode,
        approvedCount,
        {
          reviewerName: currentTeacher.fullName || currentTeacher.email || 'Giáo viên',
          note: note.trim() || undefined,
        }
      );

      if (updated) {
        setStudents((prev) =>
          prev.map((s) => (s.authUid === updated.authUid ? updated : s))
        );
        setStatusMessage({
          type: 'success',
          text:
            mode === 'approved'
              ? `✓ Đã duyệt cộng ${approvedCount} sao cũ cho em ${student.fullName} (${student.id}). Tổng sao chính thức mới: ${updated.starsCount} ⭐.`
              : `✓ Đã từ chối yêu cầu cộng sao cũ của em ${student.fullName} (${student.id}). Sao chính thức giữ nguyên ${updated.starsCount} ⭐.`,
        });
        sound.playCorrect();
        setReviewDialog(null);
      }
    } catch (err: any) {
      setReviewDialogError(
        formatFriendlyFirestoreError(
          err,
          'Không thể lưu kết quả phê duyệt lúc này. Vui lòng thử lại sau.'
        )
      );
      sound.playTryAgain();
    } finally {
      setIsSubmittingReview(false);
    }
  };

  const renderStatusBadge = (st: StudentProfile) => {
    const claimed = st.legacyStarsClaimed || 0;
    if (st.legacyStarsStatus === 'pending_review' && claimed > 0) {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300 text-[11px] font-bold whitespace-nowrap">
          <Clock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
          Chờ đối chiếu
        </span>
      );
    }
    if (st.legacyStarsStatus === 'approved') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 text-[11px] font-bold whitespace-nowrap">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
          Đã duyệt
        </span>
      );
    }
    if (st.legacyStarsStatus === 'rejected') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 border border-rose-300 text-[11px] font-bold whitespace-nowrap">
          <XCircle className="w-3.5 h-3.5 text-rose-600 shrink-0" />
          Từ chối
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 border border-slate-200 text-[11px] font-semibold whitespace-nowrap">
        Không có sao cũ
      </span>
    );
  };

  const renderReviewHistory = (st: StudentProfile) => {
    if (st.legacyStarsStatus !== 'approved' && st.legacyStarsStatus !== 'rejected') {
      return null;
    }
    const claimed = Math.max(0, Math.round(st.legacyStarsClaimed || 0));
    const approvedStars =
      st.legacyStarsStatus === 'approved'
        ? Math.max(
            0,
            Math.min(
              claimed,
              Math.round(
                typeof st.legacyStarsApprovedCount === 'number'
                  ? st.legacyStarsApprovedCount
                  : claimed
              )
            )
          )
        : 0;
    const unrecognizedStars = Math.max(0, claimed - approvedStars);

    return (
      <div className="mt-1.5 text-[11px] text-slate-600 bg-slate-50 border border-slate-200/80 rounded-xl px-2.5 py-1.5 space-y-0.5">
        <div className="flex items-center gap-1 font-bold text-slate-700">
          <History className="w-3 h-3 text-slate-500 shrink-0" />
          <span>
            {st.legacyStarsStatus === 'approved'
              ? `Đã duyệt cộng: +${approvedStars} ⭐`
              : 'Đã từ chối (+0 ⭐)'}
          </span>
        </div>
        {unrecognizedStars > 0 && (
          <p className="text-[10px] text-rose-700 font-semibold">
            Không công nhận: {unrecognizedStars} ⭐ (trong {claimed} ⭐ đề nghị)
          </p>
        )}
        {st.legacyStarsReviewedBy && (
          <p className="text-[10px] text-slate-600">
            Người duyệt: <strong className="text-slate-800">{st.legacyStarsReviewedBy}</strong>
          </p>
        )}
        {st.legacyStarsReviewedAt && (
          <p className="text-[10px] text-slate-500">
            Thời điểm: {formatDateTimeVi(st.legacyStarsReviewedAt)}
          </p>
        )}
        {st.legacyStarsReviewNote && (
          <p className="text-[10px] text-slate-600 italic">Ghi chú: “{st.legacyStarsReviewNote}”</p>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-5">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl border-2 border-amber-200 shadow-sm p-4 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <h2 className="text-lg sm:text-xl font-black text-amber-950 flex items-center gap-2">
              <Users className="w-5 h-5 text-amber-600 shrink-0" />
              <span>Hồ Sơ Học Sinh Đám Mây &amp; Đối Chiếu Sao Cũ</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              {isSuperAdmin
                ? 'Quản trị viên chính: Quản lý toàn bộ hồ sơ học sinh các trường, đối chiếu sao cũ theo kết quả thực tế và lưu lịch sử phê duyệt.'
                : isSchoolAdmin
                ? `Quản trị trường: Quản lý hồ sơ học sinh thuộc ${currentTeacher.schoolName || 'trường được phân công'}.`
                : `Giáo viên: Chỉ hiển thị và quản lý học sinh thuộc lớp được phân công (${
                    (currentTeacher.assignedClasses || []).join(', ') || 'chưa phân lớp'
                  }).`}
            </p>
          </div>

          <button
            type="button"
            onClick={loadStudentsData}
            disabled={isLoading || isInactiveTeacher}
            className="px-4 py-2.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-black text-xs sm:text-sm flex items-center gap-2 shadow-sm transition-all cursor-pointer disabled:opacity-60"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            <span>{isLoading ? 'Đang tải...' : 'Tải / Làm mới danh sách'}</span>
          </button>
        </div>

        {/* RBAC Scope Notice if not signed in with Google */}
        {!isGoogleVerified && (
          <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-300 text-amber-950 text-xs sm:text-sm flex items-start gap-2.5">
            <Lock className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">Cần xác thực Google để đọc dữ liệu Firestore</p>
              <p className="text-amber-900 text-xs mt-0.5">
                Quy tắc bảo mật Firestore chỉ cho phép tài khoản Google của Giáo viên đang hoạt động hoặc Quản trị viên chính đọc và phê duyệt hồ sơ học sinh. Hãy đăng nhập Cổng giáo viên bằng Google để sử dụng mục này.
              </p>
            </div>
          </div>
        )}

        {/* Summary Counters */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <button
            type="button"
            onClick={() => setApprovalFilter('all')}
            className={`p-3 rounded-2xl border-2 text-left transition-all cursor-pointer ${
              approvalFilter === 'all'
                ? 'bg-amber-50 border-amber-400 shadow-xs'
                : 'bg-slate-50/70 border-slate-200 hover:border-amber-200'
            }`}
          >
            <p className="text-[11px] font-bold text-slate-500 uppercase">Tổng hồ sơ</p>
            <p className="text-xl font-black text-slate-800 mt-0.5">{summaryCounts.total}</p>
          </button>

          <button
            type="button"
            onClick={() => setApprovalFilter('pending_review')}
            className={`p-3 rounded-2xl border-2 text-left transition-all cursor-pointer ${
              approvalFilter === 'pending_review'
                ? 'bg-amber-100/80 border-amber-500 shadow-xs'
                : 'bg-amber-50/40 border-amber-200/80 hover:border-amber-300'
            }`}
          >
            <p className="text-[11px] font-bold text-amber-800 uppercase">Chờ đối chiếu</p>
            <p className="text-xl font-black text-amber-700 mt-0.5">{summaryCounts.pending}</p>
          </button>

          <button
            type="button"
            onClick={() => setApprovalFilter('approved')}
            className={`p-3 rounded-2xl border-2 text-left transition-all cursor-pointer ${
              approvalFilter === 'approved'
                ? 'bg-emerald-50 border-emerald-400 shadow-xs'
                : 'bg-emerald-50/40 border-emerald-200/70 hover:border-emerald-300'
            }`}
          >
            <p className="text-[11px] font-bold text-emerald-700 uppercase">Đã duyệt</p>
            <p className="text-xl font-black text-emerald-700 mt-0.5">{summaryCounts.approved}</p>
          </button>

          <button
            type="button"
            onClick={() => setApprovalFilter('rejected')}
            className={`p-3 rounded-2xl border-2 text-left transition-all cursor-pointer ${
              approvalFilter === 'rejected'
                ? 'bg-rose-50 border-rose-400 shadow-xs'
                : 'bg-rose-50/40 border-rose-200/70 hover:border-rose-300'
            }`}
          >
            <p className="text-[11px] font-bold text-rose-700 uppercase">Từ chối</p>
            <p className="text-xl font-black text-rose-700 mt-0.5">{summaryCounts.rejected}</p>
          </button>
        </div>

        {/* Filters & Search Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
          {/* School Filter */}
          <div>
            <label className="block text-[11px] font-bold text-slate-600 mb-1 flex items-center gap-1">
              <School className="w-3.5 h-3.5 text-amber-600" />
              <span>Trường học</span>
            </label>
            <select
              value={schoolFilter}
              onChange={(e) => setSchoolFilter(e.target.value)}
              disabled={!isSuperAdmin && allowedSchools.length <= 1}
              className="w-full px-3 py-2 rounded-xl border border-amber-200 bg-white text-xs sm:text-sm font-semibold text-slate-700 focus:outline-hidden focus:border-amber-400 disabled:bg-slate-50"
            >
              {isSuperAdmin && <option value="all">Tất cả trường ({allowedSchools.length})</option>}
              {allowedSchools.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          {/* Class Filter */}
          <div>
            <label className="block text-[11px] font-bold text-slate-600 mb-1 flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5 text-amber-600" />
              <span>Lớp học</span>
            </label>
            <select
              value={classFilter}
              onChange={(e) => setClassFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-amber-200 bg-white text-xs sm:text-sm font-semibold text-slate-700 focus:outline-hidden focus:border-amber-400"
            >
              <option value="all">Tất cả lớp ({filterClassOptions.length})</option>
              {filterClassOptions.map((c) => (
                <option key={c.id} value={c.id}>
                  Lớp {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div>
            <label className="block text-[11px] font-bold text-slate-600 mb-1 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
              <span>Trạng thái phê duyệt</span>
            </label>
            <select
              value={approvalFilter}
              onChange={(e) => setApprovalFilter(e.target.value as ApprovalFilter)}
              className="w-full px-3 py-2 rounded-xl border border-amber-200 bg-white text-xs sm:text-sm font-semibold text-slate-700 focus:outline-hidden focus:border-amber-400"
            >
              <option value="all">Tất cả</option>
              <option value="pending_review">Chờ đối chiếu</option>
              <option value="approved">Đã duyệt</option>
              <option value="rejected">Từ chối</option>
            </select>
          </div>

          {/* Search Input */}
          <div>
            <label className="block text-[11px] font-bold text-slate-600 mb-1 flex items-center gap-1">
              <Search className="w-3.5 h-3.5 text-amber-600" />
              <span>Tìm kiếm học sinh</span>
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Nhập tên hoặc mã HS-..."
                className="w-full pl-9 pr-8 py-2 rounded-xl border border-amber-200 bg-white text-xs sm:text-sm font-medium text-slate-800 focus:outline-hidden focus:border-amber-400"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Xóa tìm kiếm"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Status Message */}
        {statusMessage && (
          <div
            className={`p-3 rounded-2xl border text-xs sm:text-sm font-semibold flex items-start gap-2 ${
              statusMessage.type === 'success'
                ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                : statusMessage.type === 'error'
                ? 'bg-rose-50 border-rose-300 text-rose-900'
                : 'bg-amber-50 border-amber-200 text-amber-950'
            }`}
          >
            {statusMessage.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            ) : statusMessage.type === 'error' ? (
              <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            ) : (
              <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            )}
            <span>{statusMessage.text}</span>
          </div>
        )}
      </div>

      {Object.keys(getAuthHeaders()).length > 0 && !isInactiveTeacher && (
        <TeacherStudentRosterPanel classes={allowedClasses} onProvisioned={loadStudentsData} />
      )}

      {resetPinResult && (
        <div role="status" className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-amber-300 bg-amber-50 p-4">
          <p className="text-sm font-bold text-amber-950">PIN mới • {resetPinResult.fullName}: <code className="rounded bg-white px-2 py-1 text-base">{resetPinResult.pin}</code> <span className="font-medium">(mã đăng nhập: {resetPinResult.studentId})</span></p>
          <button type="button" onClick={() => setResetPinResult(null)} className="rounded-xl bg-amber-200 px-3 py-2 text-xs font-black text-amber-950">Đã ghi lại</button>
        </div>
      )}

      {/* Results List: Desktop Table + Mobile Cards */}
      <div className="bg-white rounded-3xl border-2 border-amber-200 shadow-sm overflow-hidden">
        <div className="px-4 sm:px-6 py-3.5 bg-amber-50/70 border-b border-amber-200 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs sm:text-sm font-black text-amber-950">
            Danh sách hiển thị: {filteredStudents.length} / {students.length} hồ sơ học sinh
          </span>
          <span className="text-[11px] text-amber-800 font-medium">
            Mỗi yêu cầu sao cũ chỉ được duyệt một lần duy nhất (ngăn cộng trùng lặp).
          </span>
        </div>

        {filteredStudents.length === 0 ? (
          <div className="p-8 text-center space-y-2">
            <Users className="w-10 h-10 text-amber-300 mx-auto" />
            <p className="text-sm font-bold text-slate-700">
              {isLoading
                ? 'Đang tải danh sách hồ sơ học sinh từ Firestore...'
                : 'Không tìm thấy hồ sơ học sinh phù hợp với bộ lọc hiện tại.'}
            </p>
            {!isLoading && students.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  if (isSuperAdmin) setSchoolFilter('all');
                  setClassFilter('all');
                  setApprovalFilter('all');
                  setSearchQuery('');
                }}
                className="px-3.5 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 font-bold text-xs cursor-pointer"
              >
                Đặt lại bộ lọc
              </button>
            )}
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="hidden lg:block overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-amber-50/60 text-amber-950 font-black border-b border-amber-100">
                  <tr>
                    <th className="py-3 px-4">Học sinh &amp; Mã HS</th>
                    <th className="py-3 px-3">Trường &amp; Lớp</th>
                    <th className="py-3 px-3 text-center">Sao chính thức</th>
                    <th className="py-3 px-3 text-center">Sao từ kết quả</th>
                    <th className="py-3 px-3 text-center">Sao cũ đề nghị</th>
                    <th className="py-3 px-3">Trạng thái &amp; Lịch sử duyệt</th>
                    <th className="py-3 px-4 text-right">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-amber-100/80">
                  {filteredStudents.map((st) => {
                    const breakdown = getBreakdownForStudent(st);
                    const claimed = st.legacyStarsClaimed || 0;
                    const isPending = st.legacyStarsStatus === 'pending_review' && claimed > 0;
                    return (
                      <tr key={st.authUid || st.id} className="hover:bg-amber-50/35 align-top">
                        <td className="py-3.5 px-4">
                          <div className="font-black text-slate-800 text-sm">{st.fullName}</div>
                          <div className="font-mono text-[11px] font-bold text-amber-800 bg-amber-50 inline-block px-2 py-0.5 rounded-md border border-amber-200 mt-1">
                            {st.id}
                          </div>
                        </td>
                        <td className="py-3.5 px-3">
                          <div className="font-black text-amber-950">Lớp {st.className}</div>
                          <div className="text-[11px] text-slate-600 mt-0.5">{st.schoolName}</div>
                        </td>
                        <td className="py-3.5 px-3 text-center">
                          <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-amber-100/80 text-amber-900 font-mono font-black text-sm">
                            <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
                            <span>{st.starsCount || 0}</span>
                          </div>
                        </td>
                        <td className="py-3.5 px-3 text-center">
                          <div className="font-mono font-bold text-slate-800 text-sm">
                            {breakdown.totalResultStars} ⭐
                          </div>
                          <div className="text-[10px] text-slate-500">
                            ({breakdown.totalResultRounds} lượt)
                          </div>
                          {breakdown.isLegacyReviewed ? (
                            <div className="text-[10px] text-slate-600 mt-0.5 leading-tight">
                              Lượt mới: <strong className="text-slate-800">{breakdown.cloudCreditedStars}</strong>
                              {st.legacyStarsStatus === 'approved' && (
                                <>
                                  {' '}• Sao cũ đã duyệt:{' '}
                                  <span className="font-bold text-emerald-700">
                                    +{breakdown.approvedLegacyStars}
                                  </span>
                                </>
                              )}
                            </div>
                          ) : (
                            (breakdown.cloudCreditedStars > 0 || breakdown.legacyUncreditedStars > 0) && (
                              <div className="text-[10px] text-slate-500 mt-0.5 leading-tight">
                                Đã cộng: {breakdown.cloudCreditedStars} • Cũ chưa cộng:{' '}
                                <span className="font-bold text-emerald-700">
                                  {breakdown.legacyUncreditedStars}
                                </span>
                              </div>
                            )
                          )}
                        </td>
                        <td className="py-3.5 px-3 text-center">
                          {claimed > 0 ? (
                            <div className="space-y-0.5">
                              <span className="font-mono font-black text-amber-800 text-sm block">
                                {claimed} ⭐
                              </span>
                              {breakdown.isLegacyReviewed && (
                                <div className="text-[10px] leading-tight space-y-0.5">
                                  <div className="font-bold text-emerald-700">
                                    Duyệt: +{breakdown.approvedLegacyStars} ⭐
                                  </div>
                                  {breakdown.unrecognizedLegacyStars > 0 && (
                                    <div className="font-semibold text-rose-600">
                                      Không CN: {breakdown.unrecognizedLegacyStars} ⭐
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>
                          ) : (
                            <span className="text-slate-400">—</span>
                          )}
                        </td>
                        <td className="py-3.5 px-3 max-w-[260px]">
                          <div>{renderStatusBadge(st)}</div>
                          {renderReviewHistory(st)}
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <button
                            type="button"
                            onClick={() => void handleResetStudentPin(st)}
                            disabled={!st.authUid || resettingStudentUid === st.authUid || Boolean(resettingStudentUid)}
                            className="mb-2 inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1.5 text-[11px] font-bold text-amber-900 disabled:opacity-50"
                          >
                            <KeyRound className="h-3 w-3" />
                            {resettingStudentUid === st.authUid ? 'Đang tạo…' : 'Đặt lại PIN'}
                          </button>
                          {isPending && st.authUid ? (
                            <div className="flex flex-col items-end gap-1.5">
                              <button
                                type="button"
                                onClick={() => openReviewDialog(st, 'approved')}
                                className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs transition-all cursor-pointer whitespace-nowrap"
                              >
                                Đối chiếu &amp; Duyệt
                              </button>
                              <button
                                type="button"
                                onClick={() => openReviewDialog(st, 'rejected')}
                                className="px-3 py-1 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-bold text-[11px] transition-all cursor-pointer whitespace-nowrap"
                              >
                                Từ chối
                              </button>
                            </div>
                          ) : (
                            <span className="text-[11px] text-slate-400 font-medium">
                              {st.legacyStarsStatus === 'approved' ||
                              st.legacyStarsStatus === 'rejected'
                                ? 'Đã chốt'
                                : 'Không cần duyệt'}
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile & Tablet Cards */}
            <div className="lg:hidden divide-y divide-amber-100">
              {filteredStudents.map((st) => {
                const breakdown = getBreakdownForStudent(st);
                const claimed = st.legacyStarsClaimed || 0;
                const isPending = st.legacyStarsStatus === 'pending_review' && claimed > 0;
                return (
                  <div key={st.authUid || st.id} className="p-4 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-black text-slate-800 text-sm">{st.fullName}</p>
                        <p className="font-mono text-[11px] font-bold text-amber-800 mt-0.5">
                          {st.id} • Lớp {st.className}
                        </p>
                        <p className="text-[11px] text-slate-500">{st.schoolName}</p>
                      </div>
                      {renderStatusBadge(st)}
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div className="bg-amber-50 rounded-xl p-2 border border-amber-200/80">
                        <p className="text-[10px] font-bold text-amber-800">Sao chính thức</p>
                        <p className="font-mono font-black text-amber-900 text-sm mt-0.5">
                          {st.starsCount || 0} ⭐
                        </p>
                      </div>
                      <div className="bg-slate-50 rounded-xl p-2 border border-slate-200">
                        <p className="text-[10px] font-bold text-slate-600">Từ kết quả</p>
                        <p className="font-mono font-black text-slate-800 text-sm mt-0.5">
                          {breakdown.totalResultStars} ⭐
                        </p>
                        {breakdown.isLegacyReviewed ? (
                          <p className="text-[9px] text-emerald-700 font-bold mt-0.5">
                            {st.legacyStarsStatus === 'approved'
                              ? `Đã duyệt: +${breakdown.approvedLegacyStars} ⭐`
                              : `Lượt mới: ${breakdown.cloudCreditedStars} ⭐`}
                          </p>
                        ) : (
                          (breakdown.cloudCreditedStars > 0 || breakdown.legacyUncreditedStars > 0) && (
                            <p className="text-[9px] text-emerald-700 font-bold mt-0.5">
                              Cũ chưa cộng: {breakdown.legacyUncreditedStars}
                            </p>
                          )
                        )}
                      </div>
                      <div className="bg-amber-50/50 rounded-xl p-2 border border-amber-200/60">
                        <p className="text-[10px] font-bold text-amber-700">Sao cũ đề nghị</p>
                        <p className="font-mono font-black text-amber-800 text-sm mt-0.5">
                          {claimed > 0 ? `${claimed} ⭐` : '—'}
                        </p>
                        {claimed > 0 && breakdown.isLegacyReviewed && breakdown.unrecognizedLegacyStars > 0 && (
                          <p className="text-[9px] text-rose-600 font-semibold mt-0.5">
                            Không CN: {breakdown.unrecognizedLegacyStars} ⭐
                          </p>
                        )}
                      </div>
                    </div>

                    {renderReviewHistory(st)}

                    <button
                      type="button"
                      onClick={() => void handleResetStudentPin(st)}
                      disabled={!st.authUid || resettingStudentUid === st.authUid || Boolean(resettingStudentUid)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-bold text-amber-900 disabled:opacity-50"
                    >
                      <KeyRound className="h-3.5 w-3.5" />
                      {resettingStudentUid === st.authUid ? 'Đang tạo PIN…' : 'Đặt lại PIN'}
                    </button>

                    {isPending && st.authUid && (
                      <div className="flex items-center gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => openReviewDialog(st, 'approved')}
                          className="flex-1 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs cursor-pointer"
                        >
                          Đối chiếu &amp; Duyệt
                        </button>
                        <button
                          type="button"
                          onClick={() => openReviewDialog(st, 'rejected')}
                          className="px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-bold text-xs cursor-pointer"
                        >
                          Từ chối
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>

      {/* Confirmation Dialog for Approving / Rejecting Legacy Stars */}
      {reviewDialog && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs p-3 sm:p-5 flex items-center justify-center overflow-y-auto"
          onClick={closeReviewDialog}
        >
          <div
            className="w-full max-w-lg bg-white rounded-3xl border-2 border-amber-300 shadow-2xl overflow-hidden my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 bg-gradient-to-r from-amber-50 to-yellow-50 border-b border-amber-200 flex items-center justify-between gap-3">
              <div>
                <h3 className="text-base sm:text-lg font-black text-amber-950">
                  {reviewDialog.mode === 'approved'
                    ? 'Xác Nhận Đối Chiếu & Duyệt Sao Cũ'
                    : 'Xác Nhận Từ Chối Yêu Cầu Sao Cũ'}
                </h3>
                <p className="text-xs text-amber-800 font-semibold mt-0.5">
                  {reviewDialog.student.fullName} • {reviewDialog.student.id} • Lớp{' '}
                  {reviewDialog.student.className}
                </p>
              </div>
              <button
                type="button"
                onClick={closeReviewDialog}
                disabled={isSubmittingReview}
                className="p-1.5 rounded-xl hover:bg-amber-200/60 text-amber-900 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              {/* Comparison Summary */}
              {(() => {
                const st = reviewDialog.student;
                const claimed = Math.max(0, Math.round(st.legacyStarsClaimed || 0));
                const currentStars = Math.max(0, Math.round(st.starsCount || 0));
                const breakdown = getBreakdownForStudent(st);
                const previewAdd =
                  reviewDialog.mode === 'approved' &&
                  !Number.isNaN(parsedApprovedStars) &&
                  parsedApprovedStars >= 0 &&
                  parsedApprovedStars <= claimed
                    ? parsedApprovedStars
                    : 0;

                return (
                  <>
                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div className="p-2.5 rounded-2xl bg-amber-50 border border-amber-200">
                        <p className="text-[10px] font-bold text-amber-800">Sao chính thức</p>
                        <p className="text-base font-mono font-black text-amber-950 mt-0.5">
                          {currentStars} ⭐
                        </p>
                      </div>
                      <div className="p-2.5 rounded-2xl bg-slate-50 border border-slate-200">
                        <p className="text-[10px] font-bold text-slate-600">Kết quả cũ chưa cộng</p>
                        <p className="text-base font-mono font-black text-emerald-800 mt-0.5">
                          {breakdown.legacyUncreditedStars} ⭐
                        </p>
                        <p className="text-[10px] text-slate-500">
                          ({breakdown.legacyUncreditedRounds} lượt cũ)
                        </p>
                      </div>
                      <div className="p-2.5 rounded-2xl bg-orange-50 border border-orange-200">
                        <p className="text-[10px] font-bold text-orange-800">Sao cũ đề nghị</p>
                        <p className="text-base font-mono font-black text-orange-900 mt-0.5">
                          {claimed} ⭐
                        </p>
                      </div>
                    </div>

                    {breakdown.totalResultRounds > 0 && (
                      <div className="p-2.5 rounded-2xl bg-sky-50 border border-sky-200 text-[11px] text-sky-950 leading-relaxed">
                        <strong>Đối chiếu chống tính trùng:</strong> Bảng kết quả có tổng{' '}
                        <strong>
                          {breakdown.totalResultStars} ⭐ ({breakdown.totalResultRounds} lượt)
                        </strong>
                        , gồm{' '}
                        <strong>
                          {breakdown.cloudCreditedStars} ⭐ ({breakdown.cloudCreditedRounds} lượt mới)
                        </strong>{' '}
                        đã cộng sẵn vào sao chính thức và{' '}
                        <strong>
                          {breakdown.legacyUncreditedStars} ⭐ ({breakdown.legacyUncreditedRounds}{' '}
                          lượt cũ)
                        </strong>{' '}
                        chưa cộng. Gợi ý dưới đây đã tự động loại trừ phần đã cộng.
                      </div>
                    )}

                    {reviewDialog.mode === 'approved' ? (
                      <div className="space-y-2.5">
                        <label className="block text-xs font-black text-slate-700">
                          Số sao cũ thực tế được duyệt (từ 0 đến tối đa {claimed} sao):
                        </label>
                        <input
                          type="number"
                          min={0}
                          max={claimed}
                          step={1}
                          value={reviewDialog.starsInput}
                          onChange={(e) => {
                            setReviewDialogError('');
                            setReviewDialog((prev) =>
                              prev ? { ...prev, starsInput: e.target.value } : null
                            );
                          }}
                          className="w-full px-3.5 py-2.5 rounded-xl border-2 border-amber-300 text-base font-mono font-black text-amber-950 focus:outline-hidden focus:border-emerald-500"
                        />

                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              setReviewDialog((prev) =>
                                prev
                                  ? {
                                      ...prev,
                                      starsInput: String(breakdown.suggestedLegacyStarsToAdd),
                                    }
                                  : null
                              )
                            }
                            className="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 text-[11px] font-bold cursor-pointer"
                          >
                            Gợi ý theo kết quả cũ chưa cộng ({breakdown.suggestedLegacyStarsToAdd}{' '}
                            ⭐)
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setReviewDialog((prev) =>
                                prev ? { ...prev, starsInput: String(claimed) } : null
                              )
                            }
                            className="px-2.5 py-1 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-900 text-[11px] font-bold cursor-pointer"
                          >
                            Duyệt toàn bộ đề nghị ({claimed} ⭐)
                          </button>
                        </div>

                        <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-950 font-semibold">
                          Sau khi xác nhận, tổng sao chính thức của học sinh sẽ là:{' '}
                          <strong className="font-mono text-sm">
                            {currentStars} + {previewAdd} = {currentStars + previewAdd} ⭐
                          </strong>
                        </div>
                      </div>
                    ) : (
                      <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-900 font-semibold">
                        Khi xác nhận từ chối, yêu cầu cộng bù <strong>{claimed} sao cũ</strong> sẽ
                        được đóng với <strong>+0 sao</strong>. Số sao chính thức hiện tại (
                        <strong>{currentStars} ⭐</strong>) và toàn bộ kết quả học tập vẫn được giữ
                        nguyên.
                      </div>
                    )}

                    {/* Optional review note */}
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">
                        Ghi chú đối chiếu (tùy chọn, tối đa 300 ký tự):
                      </label>
                      <textarea
                        rows={2}
                        maxLength={300}
                        value={reviewDialog.note}
                        onChange={(e) =>
                          setReviewDialog((prev) =>
                            prev ? { ...prev, note: e.target.value } : null
                          )
                        }
                        placeholder={
                          reviewDialog.mode === 'approved'
                            ? 'Ví dụ: Đã đối chiếu với bảng kết quả luyện tập trên lớp...'
                            : 'Ví dụ: Chưa đủ căn cứ đối chiếu sao cũ...'
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 focus:outline-hidden focus:border-amber-400 resize-none"
                      />
                    </div>

                    <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-600 space-y-0.5">
                      <p>
                        <strong>Người duyệt:</strong> {currentTeacher.fullName}
                      </p>
                      <p>
                        <strong>Lưu ý an toàn:</strong> Thao tác này chỉ thực hiện{' '}
                        <strong>một lần duy nhất</strong> để ngăn cộng sao trùng lặp.
                      </p>
                    </div>

                    {reviewDialogError && (
                      <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-300 text-rose-800 text-xs font-bold flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 shrink-0" />
                        <span>{reviewDialogError}</span>
                      </div>
                    )}

                    <div className="flex items-center justify-end gap-2 pt-1">
                      <button
                        type="button"
                        onClick={closeReviewDialog}
                        disabled={isSubmittingReview}
                        className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer disabled:opacity-60"
                      >
                        Hủy bỏ
                      </button>
                      <button
                        type="button"
                        onClick={handleConfirmReview}
                        disabled={isSubmittingReview}
                        className={`px-4 py-2 rounded-xl text-white font-black text-xs shadow-sm cursor-pointer disabled:opacity-60 ${
                          reviewDialog.mode === 'approved'
                            ? 'bg-emerald-600 hover:bg-emerald-700'
                            : 'bg-rose-600 hover:bg-rose-700'
                        }`}
                      >
                        {isSubmittingReview
                          ? 'Đang lưu...'
                          : reviewDialog.mode === 'approved'
                          ? 'Xác nhận duyệt cộng sao'
                          : 'Xác nhận từ chối'}
                      </button>
                    </div>
                  </>
                );
              })()}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
