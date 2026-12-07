import React, { useState, useMemo, useEffect } from 'react';
import {
  BarChart3,
  Filter,
  Sparkles,
  Search,
  KeyRound,
  FileSpreadsheet,
  Printer,
  Type,
  LogOut,
  ShieldCheck,
  User,
  AlertCircle,
} from 'lucide-react';
import { GameResultRecord, Semester, TeacherAccount } from '../types';
import {
  getAllGameResults,
  fetchOnlineGameResults,
  getAssignments,
  SUGGESTED_SCHOOLS,
} from '../utils/storage';
import { getSemesterLabel } from '../data/curriculum';
import { inferSemesterForResult } from '../utils/semesterClassifier';
import { formatDateTimeVi, getTodayYmdVietnam } from '../utils/dateFormat';
import {
  getCurrentTeacher,
  refreshTeacherSession,
  loginTeacherWithServer,
  loginWithGoogleOAuth,
  logoutTeacherFromServer,
  AUTH_STATE_CHANGED_EVENT,
} from '../utils/auth';
import { sound } from '../utils/sound';

interface TeacherDashboardProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenAiGenerator: () => void;
  onOpenFontManager: () => void;
}

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({
  isOpen,
  onClose,
  onOpenAiGenerator,
  onOpenFontManager,
}) => {
  const [currentTeacher, setCurrentTeacher] = useState<TeacherAccount | null>(() => getCurrentTeacher());
  const [isCheckingSession, setIsCheckingSession] = useState<boolean>(false);
  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [onlineResults, setOnlineResults] = useState<GameResultRecord[]>(() => getAllGameResults());
  const [exportMsg, setExportMsg] = useState('');

  // Filters
  const [filterSchool, setFilterSchool] = useState<string>('all');
  const [filterClass, setFilterClass] = useState<string>('all');
  const [filterSubject, setFilterSubject] = useState<string>('all');
  const [filterSemester, setFilterSemester] = useState<'all' | Semester>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');

  useEffect(() => {
    if (!isOpen) return;
    let active = true;
    setAuthError('');
    setIsCheckingSession(true);

    refreshTeacherSession()
      .then((res) => {
        if (!active) return;
        setCurrentTeacher(res.authenticated ? res.teacher : null);
      })
      .finally(() => {
        if (active) setIsCheckingSession(false);
      });

    const onAuthChange = () => {
      if (!active) return;
      setCurrentTeacher(getCurrentTeacher());
    };
    window.addEventListener(AUTH_STATE_CHANGED_EVENT, onAuthChange);
    return () => {
      active = false;
      window.removeEventListener(AUTH_STATE_CHANGED_EVENT, onAuthChange);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !currentTeacher) return;
    let active = true;
    fetchOnlineGameResults()
      .then((rows) => {
        if (active && Array.isArray(rows)) {
          setOnlineResults(rows);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [isOpen, currentTeacher?.id]);

  // Scope cached/fetched results strictly to teacher's RBAC permissions
  const scopedResults = useMemo(() => {
    if (!currentTeacher) return [];
    if (currentTeacher.role === 'quan_tri_chinh') return onlineResults;
    return onlineResults.filter((r) => {
      const schoolMatch = currentTeacher.schoolId && r.schoolId
        ? r.schoolId === currentTeacher.schoolId
        : r.schoolName.trim().toLowerCase() === currentTeacher.schoolName.trim().toLowerCase();
      if (!schoolMatch) return false;
      if (currentTeacher.role === 'quan_tri_truong') return true;
      const classIdMatch = r.classId && currentTeacher.assignedClassIds?.includes(r.classId);
      const classNameMatch = currentTeacher.assignedClasses?.some(
        (c) => c.trim().toLowerCase() === r.className.trim().toLowerCase()
      );
      return Boolean(classIdMatch || classNameMatch);
    });
  }, [onlineResults, currentTeacher]);

  if (!isOpen) return null;

  const handleServerLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setIsLoggingIn(true);
    const res = await loginTeacherWithServer(usernameInput, passwordInput);
    setIsLoggingIn(false);

    if (res.success && res.teacher) {
      setCurrentTeacher(res.teacher);
      setPasswordInput('');
      sound.playCorrect();
    } else {
      setAuthError(res.error || 'Tên đăng nhập hoặc mật khẩu chưa chính xác.');
      sound.playTryAgain();
    }
  };

  const handleGoogleLogin = async () => {
    setAuthError('');
    setIsGoogleLoading(true);
    const res = await loginWithGoogleOAuth();
    setIsGoogleLoading(false);

    if (res.success && res.teacher) {
      setCurrentTeacher(res.teacher);
      sound.playCorrect();
    } else {
      setAuthError(res.error || 'Đăng nhập Google không thành công.');
      sound.playTryAgain();
    }
  };

  const handleLogout = async () => {
    await logoutTeacherFromServer();
    setCurrentTeacher(null);
    setUsernameInput('');
    setPasswordInput('');
    setAuthError('');
    sound.playPop();
  };

  // Distinct classes and schools for dropdowns
  const availableSchools = Array.from(new Set([...SUGGESTED_SCHOOLS, ...scopedResults.map((r) => r.schoolName)]));
  const availableClasses = Array.from(new Set(scopedResults.map((r) => r.className)));
  const allAssignments = getAssignments();

  // Filtered dataset
  const filteredResults = scopedResults.filter((record) => {
    if (filterSchool !== 'all' && record.schoolName !== filterSchool) return false;
    if (filterClass !== 'all' && record.className !== filterClass) return false;
    if (filterSubject !== 'all' && record.subject !== filterSubject) return false;
    if (filterSemester !== 'all' && inferSemesterForResult(record, allAssignments) !== filterSemester) return false;
    if (searchTerm) {
      const matchName = record.studentName.toLowerCase().includes(searchTerm.toLowerCase());
      const matchGame = record.gameName.toLowerCase().includes(searchTerm.toLowerCase());
      if (!matchName && !matchGame) return false;
    }
    return true;
  });

  // Calculate analytical metrics
  const totalPlays = filteredResults.length;
  const totalFirstTry = filteredResults.reduce((acc, cur) => acc + (cur.correctFirstTry || 0), 0);
  const totalQuestions = filteredResults.reduce((acc, cur) => acc + (cur.totalQuestions || 0), 0);
  const totalHints = filteredResults.reduce((acc, cur) => acc + (cur.hintsUsed || 0), 0);
  const avgAccuracy = totalQuestions > 0 ? Math.round((totalFirstTry / totalQuestions) * 100) : 0;
  const avgDuration =
    totalPlays > 0 ? Math.round(filteredResults.reduce((acc, cur) => acc + cur.durationSeconds, 0) / totalPlays) : 0;

  // Export detail and summaries as a multi-sheet Excel workbook.
  const handleExportCSV = async () => {
    if (filteredResults.length === 0) {
      setExportMsg('Chưa có dữ liệu lượt chơi để xuất file!');
      setTimeout(() => setExportMsg(''), 3000);
      return;
    }
    const XLSX = await import('xlsx');

    const detailRows = filteredResults.map((r) => [
      formatDateTimeVi(r.timestamp), r.studentId, r.studentName, r.schoolName, r.className,
      r.subject === 'math' ? 'Toán' : 'Tiếng Việt', getSemesterLabel(inferSemesterForResult(r, allAssignments)),
      r.week || '', r.gameName, r.mode, r.totalQuestions, r.correctFirstTry, r.hintsUsed,
      r.retryCount || 0, r.durationSeconds,
    ]);
    const students = new Map<string, { id: string; name: string; school: string; className: string; plays: number; questions: number; firstTry: number; hints: number; seconds: number }>();
    const skills = new Map<string, { school: string; className: string; subject: string; week: number | string; game: string; students: Set<string>; plays: number; questions: number; firstTry: number; hints: number; seconds: number }>();
    filteredResults.forEach((r) => {
      const studentKey = `${r.studentId || r.studentName}__${r.className}`;
      const student = students.get(studentKey) || { id: r.studentId, name: r.studentName, school: r.schoolName, className: r.className, plays: 0, questions: 0, firstTry: 0, hints: 0, seconds: 0 };
      student.plays++; student.questions += r.totalQuestions || 0; student.firstTry += r.correctFirstTry || 0; student.hints += r.hintsUsed || 0; student.seconds += r.durationSeconds || 0;
      students.set(studentKey, student);
      const subject = r.subject === 'math' ? 'Toán' : 'Tiếng Việt';
      const week = r.week || 'Chưa gắn tuần';
      const skillKey = `${r.className}__${subject}__${week}__${r.gameName}`;
      const skill = skills.get(skillKey) || { school: r.schoolName, className: r.className, subject, week, game: r.gameName, students: new Set<string>(), plays: 0, questions: 0, firstTry: 0, hints: 0, seconds: 0 };
      skill.students.add(studentKey); skill.plays++; skill.questions += r.totalQuestions || 0; skill.firstTry += r.correctFirstTry || 0; skill.hints += r.hintsUsed || 0; skill.seconds += r.durationSeconds || 0;
      skills.set(skillKey, skill);
    });
    const workbook = XLSX.utils.book_new();
    const detailSheet = XLSX.utils.aoa_to_sheet([
      ['Thời gian', 'Mã học sinh', 'Họ và tên', 'Trường', 'Lớp', 'Môn', 'Học kì', 'Tuần', 'Kỹ năng / trò chơi', 'Chế độ', 'Số câu', 'Đúng lần đầu', 'Gợi ý', 'Làm lại', 'Thời gian (giây)'],
      ...detailRows,
    ]);
    const studentSheet = XLSX.utils.aoa_to_sheet([
      ['Mã học sinh', 'Họ và tên', 'Trường', 'Lớp', 'Lượt học', 'Số câu', 'Đúng lần đầu', 'Tỷ lệ đúng lần đầu (%)', 'Tổng gợi ý', 'Thời gian (giây)'],
      ...Array.from(students.values()).map((r) => [r.id, r.name, r.school, r.className, r.plays, r.questions, r.firstTry, r.questions ? Math.round(r.firstTry / r.questions * 100) : 0, r.hints, r.seconds]),
    ]);
    const skillSheet = XLSX.utils.aoa_to_sheet([
      ['Trường', 'Lớp', 'Môn', 'Tuần', 'Kỹ năng / trò chơi', 'Số học sinh', 'Lượt học', 'Số câu', 'Đúng lần đầu', 'Tỷ lệ đúng lần đầu (%)', 'Tổng gợi ý', 'Thời gian (giây)'],
      ...Array.from(skills.values()).map((r) => [r.school, r.className, r.subject, r.week, r.game, r.students.size, r.plays, r.questions, r.firstTry, r.questions ? Math.round(r.firstTry / r.questions * 100) : 0, r.hints, r.seconds]),
    ]);
    XLSX.utils.book_append_sheet(workbook, detailSheet, 'Chi tiet luot hoc');
    XLSX.utils.book_append_sheet(workbook, studentSheet, 'Tong hop hoc sinh');
    XLSX.utils.book_append_sheet(workbook, skillSheet, 'Tuan va ky nang');
    XLSX.writeFile(workbook, `Bao_Cao_Tu_Hoc_Ong_Vang_${getTodayYmdVietnam()}.xlsx`);
    sound.playCorrect();
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-5xl bg-gradient-to-b from-amber-50 to-white rounded-3xl p-5 sm:p-8 shadow-2xl border-4 border-amber-300 max-h-[92vh] overflow-y-auto">
        {/* Top Header */}
        <div className="flex items-center justify-between pb-4 border-b border-amber-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-600 text-white flex items-center justify-center shadow-md">
              <BarChart3 className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-800">
                Khu Vực Quản Lý & Báo Cáo Kết Quả Tự Học
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 font-medium">
                Dành cho giáo viên tiểu học – Xác thực phiên an toàn phía máy chủ
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center font-bold text-lg cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Auth Gate */}
        {isCheckingSession ? (
          <div className="py-12 max-w-md mx-auto text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto animate-pulse">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <p className="text-sm font-bold text-slate-600">
              Đang kiểm tra phiên đăng nhập giáo viên trên máy chủ...
            </p>
          </div>
        ) : !currentTeacher ? (
          <div className="py-8 max-w-md mx-auto space-y-4">
            <div className="text-center space-y-2">
              <div className="w-16 h-16 rounded-3xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto shadow-inner">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-black text-slate-800">Đăng Nhập Tài Khoản Giáo Viên</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Vui lòng đăng nhập bằng tài khoản Google chính chủ hoặc tài khoản giáo viên đã được cấp quyền để xem báo cáo và sử dụng công cụ AI soạn đề.
              </p>
            </div>

            {authError && (
              <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            {/* Official Google Sign-In Button */}
            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={isGoogleLoading || isLoggingIn}
              className="w-full py-3 px-4 rounded-2xl bg-white hover:bg-slate-50 border-2 border-slate-300 text-slate-800 font-bold text-sm flex items-center justify-center gap-2.5 shadow-sm transition-all cursor-pointer disabled:opacity-60"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
                <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z" />
                <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z" />
                <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z" />
              </svg>
              <span>
                {isGoogleLoading ? 'Đang xác thực với Google...' : 'Đăng nhập bằng Google'}
              </span>
            </button>

            <div className="relative flex py-1 items-center">
              <div className="flex-grow border-t border-slate-200" />
              <span className="shrink mx-3 text-[11px] font-bold text-slate-400 uppercase">Hoặc đăng nhập bằng tài khoản</span>
              <div className="flex-grow border-t border-slate-200" />
            </div>

            <form onSubmit={handleServerLogin} className="space-y-3">
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={usernameInput}
                  onChange={(e) => setUsernameInput(e.target.value)}
                  placeholder="Tên đăng nhập hoặc email giáo viên"
                  className="w-full pl-10 pr-4 py-3 rounded-2xl border-2 border-amber-200 text-sm font-semibold focus:outline-none focus:border-amber-500 bg-white"
                  required
                />
              </div>

              <div className="relative">
                <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="Nhập mật khẩu tài khoản"
                  className="w-full pl-10 pr-4 py-3 rounded-2xl border-2 border-amber-200 text-sm font-semibold focus:outline-none focus:border-amber-500 bg-white"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isLoggingIn || isGoogleLoading}
                className="w-full py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-black text-sm shadow-md transition-all cursor-pointer disabled:opacity-60"
              >
                {isLoggingIn ? 'Đang xác thực...' : 'Xác Thực & Vào Bảng Báo Cáo'}
              </button>
            </form>
          </div>
        ) : (
          /* Dashboard Content */
          <div className="py-5 space-y-6">
            {/* Authenticated Teacher Info & Quick Actions Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 p-4 bg-amber-100/60 rounded-2xl border border-amber-200">
              <div className="flex flex-wrap items-center gap-2">
                <div className="px-3 py-1.5 rounded-xl bg-white border border-amber-300 text-xs font-bold text-slate-800 flex items-center gap-1.5 shadow-xs">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>{currentTeacher.fullName}</span>
                  <span className="px-1.5 py-0.5 rounded-md bg-amber-200 text-amber-950 text-[10px] font-black uppercase">
                    {currentTeacher.role === 'quan_tri_chinh'
                      ? 'Quản trị chính'
                      : currentTeacher.role === 'quan_tri_truong'
                      ? 'Quản trị trường'
                      : 'Giáo viên'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onOpenAiGenerator}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white font-bold text-xs flex items-center gap-2 shadow transition-all cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-amber-300" /> AI Gợi Ý Bài Tập
                </button>
                <button
                  type="button"
                  onClick={onOpenFontManager}
                  className="px-3.5 py-2 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold text-xs flex items-center gap-1.5 transition-all shadow-sm cursor-pointer"
                >
                  <Type className="w-4 h-4 text-indigo-600" /> Quản Lý Phông UTM AVo
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleExportCSV}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 shadow transition-all cursor-pointer"
                >
                  <FileSpreadsheet className="w-4 h-4" /> Xuất báo cáo Excel
                </button>
                <button
                  type="button"
                  onClick={handlePrint}
                  className="p-2 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-bold shadow-sm transition-all cursor-pointer"
                  title="In báo cáo"
                >
                  <Printer className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="px-3 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 font-bold text-xs flex items-center gap-1 transition-all cursor-pointer"
                  title="Đăng xuất tài khoản giáo viên"
                >
                  <LogOut className="w-3.5 h-3.5" /> Đăng xuất
                </button>
              </div>
            </div>

            {exportMsg && (
              <div className="p-2.5 rounded-xl bg-amber-100 border border-amber-300 text-amber-900 text-xs font-bold text-center">
                {exportMsg}
              </div>
            )}

            {/* Metrics Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              <div className="p-4 bg-white rounded-2xl border border-amber-200 shadow-sm text-center">
                <p className="text-[11px] font-bold text-slate-400 uppercase">Lượt tự học</p>
                <p className="text-2xl sm:text-3xl font-black text-amber-600 mt-1">{totalPlays}</p>
                <p className="text-[10px] text-slate-500 mt-0.5">lượt chơi hoàn thành</p>
              </div>

              <div className="p-4 bg-white rounded-2xl border border-emerald-200 shadow-sm text-center">
                <p className="text-[11px] font-bold text-slate-400 uppercase">Tỷ lệ đúng lần 1</p>
                <p className="text-2xl sm:text-3xl font-black text-emerald-600 mt-1">{avgAccuracy}%</p>
                <p className="text-[10px] text-slate-500 mt-0.5">{totalFirstTry} / {totalQuestions} câu</p>
              </div>

              <div className="p-4 bg-white rounded-2xl border border-sky-200 shadow-sm text-center">
                <p className="text-[11px] font-bold text-slate-400 uppercase">Số lần dùng gợi ý</p>
                <p className="text-2xl sm:text-3xl font-black text-sky-600 mt-1">{totalHints}</p>
                <p className="text-[10px] text-slate-500 mt-0.5">hỗ trợ khi gặp khó</p>
              </div>

              <div className="p-4 bg-white rounded-2xl border border-purple-200 shadow-sm text-center">
                <p className="text-[11px] font-bold text-slate-400 uppercase">Thời gian TB / lượt</p>
                <p className="text-2xl sm:text-3xl font-black text-purple-600 mt-1">{avgDuration}s</p>
                <p className="text-[10px] text-slate-500 mt-0.5">tập trung & chủ động</p>
              </div>
            </div>

            {/* Filter Bar */}
            <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
                <Filter className="w-4 h-4 text-amber-600" /> BỘ LỌC BÁO CÁO:
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
                {/* School */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">Trường học</label>
                  <select
                    value={filterSchool}
                    onChange={(e) => setFilterSchool(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 font-medium"
                  >
                    <option value="all">Tất cả các trường</option>
                    {availableSchools.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Class */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">Lớp</label>
                  <select
                    value={filterClass}
                    onChange={(e) => setFilterClass(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 font-medium"
                  >
                    <option value="all">Tất cả các lớp</option>
                    {availableClasses.map((c) => (
                      <option key={c} value={c}>
                        Lớp {c}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">Môn học</label>
                  <select
                    value={filterSubject}
                    onChange={(e) => setFilterSubject(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 font-medium"
                  >
                    <option value="all">Cả Toán và Tiếng Việt</option>
                    <option value="math">Toán Lớp 1</option>
                    <option value="vietnamese">Tiếng Việt Lớp 1</option>
                  </select>
                </div>

                {/* Semester */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">Học kì</label>
                  <select
                    value={filterSemester}
                    onChange={(e) => setFilterSemester(e.target.value as 'all' | Semester)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 font-medium"
                  >
                    <option value="all">Tất cả học kì</option>
                    <option value="hk1">Học kì I (Tuần 1–18)</option>
                    <option value="hk2">Học kì II (Tuần 19–35)</option>
                  </select>
                </div>

                {/* Search */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">Tìm học sinh / bài</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder="Nhập tên học sinh..."
                      className="w-full px-3 py-2 pl-8 text-xs rounded-xl border border-slate-200 bg-slate-50 font-medium"
                    />
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                  </div>
                </div>
              </div>
            </div>

            {/* Results Table */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-4 border-b border-slate-100 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700">
                  Danh sách kết quả học tập ({filteredResults.length} bản ghi)
                </span>
                <span className="text-[11px] text-slate-400">
                  Dữ liệu ghi nhận tự động từ các lượt tự học
                </span>
              </div>

              {filteredResults.length === 0 ? (
                <div className="p-8 text-center text-slate-400 text-xs font-medium">
                  Chưa có dữ liệu bài làm nào phù hợp với bộ lọc hoặc phạm vi lớp phụ trách.
                </div>
              ) : (
                <div className="overflow-x-auto max-h-72 overflow-y-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
                        <th className="p-3">Học sinh</th>
                        <th className="p-3">Trường & Lớp</th>
                        <th className="p-3">Trò chơi</th>
                        <th className="p-3">Môn</th>
                        <th className="p-3 text-center">Đúng lần 1</th>
                        <th className="p-3 text-center">Gợi ý</th>
                        <th className="p-3 text-center">Thời gian</th>
                        <th className="p-3">Thời điểm</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                      {filteredResults.map((rec) => (
                        <tr key={rec.id} className="hover:bg-amber-50/50 transition-colors">
                          <td className="p-3 font-bold text-slate-800">
                            {rec.studentName}
                            <span className="block text-[10px] text-slate-400 font-mono">{rec.studentId}</span>
                          </td>
                          <td className="p-3">
                            <span className="font-semibold text-slate-700">{rec.schoolName}</span>
                            <span className="block text-[10px] text-amber-700 font-bold">Lớp: {rec.className}</span>
                          </td>
                          <td className="p-3 font-semibold">{rec.gameName}</td>
                          <td className="p-3">
                            <div className="flex flex-wrap items-center gap-1">
                              <span
                                className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                  rec.subject === 'math'
                                    ? 'bg-amber-100 text-amber-800'
                                    : 'bg-emerald-100 text-emerald-800'
                                }`}
                              >
                                {rec.subject === 'math' ? 'Toán' : 'Tiếng Việt'}
                              </span>
                              {(() => {
                                const recSem = inferSemesterForResult(rec, allAssignments);
                                return (
                                  <span
                                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                      recSem === 'hk1'
                                        ? 'bg-orange-100 text-orange-800'
                                        : 'bg-sky-100 text-sky-800'
                                    }`}
                                  >
                                    {recSem === 'hk1' ? 'HK I' : 'HK II'}
                                  </span>
                                );
                              })()}
                            </div>
                          </td>
                          <td className="p-3 text-center font-bold text-emerald-600">
                            {rec.correctFirstTry}/{rec.totalQuestions}
                          </td>
                          <td className="p-3 text-center text-sky-600 font-bold">{rec.hintsUsed}</td>
                          <td className="p-3 text-center">{rec.durationSeconds}s</td>
                          <td className="p-3 text-[10px] text-slate-400 whitespace-nowrap font-mono">
                            {formatDateTimeVi(rec.timestamp)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="pt-4 border-t border-amber-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm shadow transition-all cursor-pointer"
          >
            Đóng bảng quản lý
          </button>
        </div>
      </div>
    </div>
  );
};
