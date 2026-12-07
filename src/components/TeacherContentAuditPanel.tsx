import React, { useEffect, useMemo, useState } from 'react';
import { formatDateTimeVi, getTodayYmdVietnam } from '../utils/dateFormat';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Download,
  Eye,
  FileJson,
  FileSpreadsheet,
  Filter,
  Info,
  Mic,
  Monitor,
  RefreshCw,
  Search,
  ShieldAlert,
  Smartphone,
  Sparkles,
  Tablet,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import { DifficultyLevel, Semester, Subject, TeacherAccount } from '../types';
import { ALL_GAMES, getGameNameForSemester } from '../data/curriculum';
import { QuestionVisualIllustration } from './QuestionVisualIllustration';
import { sound } from '../utils/sound';
import { hydrateTeacherPronunciationAudio } from '../utils/pronunciationAudit';
import {
  buildContentAuditCsv,
  buildContentAuditJson,
  CONTENT_AUDIT_STATUS_LIST,
  CONTENT_AUDIT_STATUS_MAP,
  ContentAuditItem,
  ContentAuditReviewRecord,
  ContentAuditStatus,
  getContentAuditReviews,
  runFullContentAudit,
  saveContentAuditReview,
} from '../utils/contentAuditEngine';

interface TeacherContentAuditPanelProps {
  currentTeacher: TeacherAccount | null;
  onOpenPronunciationTab?: () => void;
}

type QuickAuditFilter =
  | 'all'
  | 'any_error_or_warning'
  | 'auto_verified'
  | 'auto_suspected'
  | 'auto_manual'
  | 'teacher_errors'
  | ContentAuditStatus;

type PreviewViewport = 'desktop' | 'tablet' | 'mobile';

const PAGE_SIZE = 20;

export function canAccessContentAudit(teacher: TeacherAccount | null): boolean {
  if (!teacher || teacher.status === 'inactive') return false;
  return (
    teacher.role === 'quan_tri_chinh' ||
    teacher.role === 'quan_tri_truong' ||
    teacher.role === 'giao_vien'
  );
}

function triggerTextDownload(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export const TeacherContentAuditPanel: React.FC<TeacherContentAuditPanelProps> = ({
  currentTeacher,
  onOpenPronunciationTab,
}) => {
  const authorized = canAccessContentAudit(currentTeacher);

  const [auditRevision, setAuditRevision] = useState(0);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [reviews, setReviews] = useState<Record<string, ContentAuditReviewRecord>>(() =>
    getContentAuditReviews()
  );

  // Filters
  const [subjectFilter, setSubjectFilter] = useState<'all' | Subject>('all');
  const [semesterFilter, setSemesterFilter] = useState<'all' | Semester>('all');
  const [gameFilter, setGameFilter] = useState<string>('all');
  const [weekFilter, setWeekFilter] = useState<string>('all');
  const [levelFilter, setLevelFilter] = useState<'all' | DifficultyLevel>('all');
  const [statusFilter, setStatusFilter] = useState<QuickAuditFilter>('all');
  const [searchText, setSearchText] = useState('');
  const [page, setPage] = useState(1);

  // Active item & preview sandbox state (strictly zero side effects on scores/stars/history)
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [inspectorMode, setInspectorMode] = useState<'detail' | 'preview'>('detail');
  const [previewViewport, setPreviewViewport] = useState<PreviewViewport>('desktop');
  const [sandboxSelectedOpt, setSandboxSelectedOpt] = useState<string | null>(null);
  const [sandboxShowHint, setSandboxShowHint] = useState(false);
  const [noteDraft, setNoteDraft] = useState('');
  const [saveToast, setSaveToast] = useState<string | null>(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  // Nạp trạng thái phát âm mới nhất khi mở công cụ (tái sử dụng hệ thống phát âm đã xây dựng)
  useEffect(() => {
    if (!authorized) return;
    let mounted = true;
    hydrateTeacherPronunciationAudio(true).finally(() => {
      if (mounted) setAuditRevision((r) => r + 1);
    });
    return () => {
      mounted = false;
      sound.stopAll();
    };
  }, [authorized]);

  const auditResult = useMemo(() => {
    if (!authorized) {
      return {
        items: [] as ContentAuditItem[],
        summary: {
          totalGames: 0,
          totalGameSemesterViews: 0,
          totalQuestions: 0,
          mathHk1Count: 0,
          mathHk2Count: 0,
          vnHk1Count: 0,
          vnHk2Count: 0,
          questionsWithVerifiedError: 0,
          questionsWithSuspectedIssue: 0,
          questionsNeedingManualCheck: 0,
          totalVerifiedFindings: 0,
          totalSuspectedFindings: 0,
          totalManualFindings: 0,
          findingsByCode: {},
        },
      };
    }
    return runFullContentAudit();
  }, [authorized, auditRevision]);

  const { items: allItems, summary } = auditResult;

  // Dynamic game dropdown options filtered by subject & semester
  const availableGames = useMemo(() => {
    return ALL_GAMES.filter((g) => {
      if (subjectFilter !== 'all' && g.subject !== subjectFilter) return false;
      if (semesterFilter !== 'all' && !(g.semesters || ['hk1']).includes(semesterFilter)) return false;
      return true;
    });
  }, [subjectFilter, semesterFilter]);

  // Dynamic available weeks from current subject/semester/game subset
  const availableWeeks = useMemo(() => {
    const set = new Set<number>();
    for (const item of allItems) {
      if (subjectFilter !== 'all' && item.subject !== subjectFilter) continue;
      if (semesterFilter !== 'all' && item.semester !== semesterFilter) continue;
      if (gameFilter !== 'all' && item.gameId !== gameFilter) continue;
      set.add(item.week);
    }
    return Array.from(set).sort((a, b) => a - b);
  }, [allItems, subjectFilter, semesterFilter, gameFilter]);

  // Reset gameFilter when it no longer belongs to subject/semester
  useEffect(() => {
    if (gameFilter !== 'all' && !availableGames.some((g) => g.id === gameFilter)) {
      setGameFilter('all');
    }
  }, [availableGames, gameFilter]);

  // Teacher review counters
  const teacherStats = useMemo(() => {
    let passed = 0;
    let markedErrors = 0;
    for (const item of allItems) {
      const st = reviews[item.auditKey]?.status || 'unreviewed';
      if (st === 'passed') passed += 1;
      else if (CONTENT_AUDIT_STATUS_MAP[st]?.isError) markedErrors += 1;
    }
    return {
      passed,
      markedErrors,
      unreviewed: Math.max(0, allItems.length - passed - markedErrors),
    };
  }, [allItems, reviews]);

  // Filtered list
  const filteredItems = useMemo(() => {
    const q = searchText.normalize('NFC').trim().toLocaleLowerCase('vi-VN');
    return allItems.filter((item) => {
      if (subjectFilter !== 'all' && item.subject !== subjectFilter) return false;
      if (semesterFilter !== 'all' && item.semester !== semesterFilter) return false;
      if (gameFilter !== 'all' && item.gameId !== gameFilter) return false;
      if (weekFilter !== 'all' && String(item.week) !== weekFilter) return false;
      if (levelFilter !== 'all' && item.level !== levelFilter) return false;

      const rev = reviews[item.auditKey];
      const teacherStatus: ContentAuditStatus = rev?.status || 'unreviewed';
      const isTeacherErr = CONTENT_AUDIT_STATUS_MAP[teacherStatus]?.isError;

      if (statusFilter === 'any_error_or_warning') {
        if (!isTeacherErr && item.verifiedCount === 0 && item.suspectedCount === 0) return false;
      } else if (statusFilter === 'auto_verified') {
        if (item.verifiedCount === 0) return false;
      } else if (statusFilter === 'auto_suspected') {
        if (item.suspectedCount === 0) return false;
      } else if (statusFilter === 'auto_manual') {
        if (item.manualReviewCount === 0) return false;
      } else if (statusFilter === 'teacher_errors') {
        if (!isTeacherErr) return false;
      } else if (statusFilter !== 'all') {
        if (teacherStatus !== statusFilter) return false;
      }

      if (q) {
        const hay = [
          item.auditKey,
          item.question.id,
          item.gameName,
          item.question.prompt,
          item.question.correctAnswer,
          ...(item.question.options || []),
          item.question.hint,
          rev?.note || '',
        ]
          .join(' ')
          .normalize('NFC')
          .toLocaleLowerCase('vi-VN');
        if (!hay.includes(q)) return false;
      }

      return true;
    });
  }, [
    allItems,
    subjectFilter,
    semesterFilter,
    gameFilter,
    weekFilter,
    levelFilter,
    statusFilter,
    searchText,
    reviews,
  ]);

  useEffect(() => {
    setPage(1);
  }, [subjectFilter, semesterFilter, gameFilter, weekFilter, levelFilter, statusFilter, searchText]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filteredItems.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  // Active item resolution
  const activeIndex = useMemo(() => {
    if (filteredItems.length === 0) return -1;
    if (!selectedKey) return 0;
    const found = filteredItems.findIndex((i) => i.auditKey === selectedKey);
    return found >= 0 ? found : 0;
  }, [filteredItems, selectedKey]);

  const activeItem: ContentAuditItem | null =
    activeIndex >= 0 ? filteredItems[activeIndex] : null;

  // Sync note draft & reset sandbox when switching question
  useEffect(() => {
    sound.stopAll();
    setIsPlayingAudio(false);
    setSandboxSelectedOpt(null);
    setSandboxShowHint(false);
    if (activeItem) {
      setNoteDraft(reviews[activeItem.auditKey]?.note || '');
    } else {
      setNoteDraft('');
    }
  }, [activeItem?.auditKey]);

  // Keyboard navigation (← / →) when not typing inside input/textarea
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (filteredItems.length === 0) return;
      if (e.key === 'ArrowRight' && activeIndex < filteredItems.length - 1) {
        e.preventDefault();
        selectItemAtIndex(activeIndex + 1);
      } else if (e.key === 'ArrowLeft' && activeIndex > 0) {
        e.preventDefault();
        selectItemAtIndex(activeIndex - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [filteredItems, activeIndex]);

  const selectItemAtIndex = (idx: number) => {
    if (idx < 0 || idx >= filteredItems.length) return;
    const target = filteredItems[idx];
    setSelectedKey(target.auditKey);
    const targetPage = Math.floor(idx / PAGE_SIZE) + 1;
    if (targetPage !== safePage) setPage(targetPage);
  };

  if (!authorized) {
    return (
      <div className="bg-white rounded-3xl p-8 border-3 border-rose-300 shadow-md text-center space-y-3 max-w-2xl mx-auto">
        <ShieldAlert className="w-12 h-12 text-rose-500 mx-auto" />
        <h2 className="text-xl font-black text-slate-800">Không có quyền truy cập công cụ Kiểm định học liệu</h2>
        <p className="text-sm text-slate-600 font-medium">
          Chỉ tài khoản giáo viên hoặc quản trị có quyền quản lý học liệu mới được phép truy cập mục này.
        </p>
      </div>
    );
  }

  const handleRunAutoAudit = async () => {
    setIsRefreshing(true);
    await hydrateTeacherPronunciationAudio(true);
    setAuditRevision((r) => r + 1);
    setIsRefreshing(false);
    setSaveToast('Đã cập nhật kết quả rà soát tự động toàn bộ học liệu và trạng thái phát âm.');
  };

  const handlePlayItemAudio = (item: ContentAuditItem) => {
    if (!sound.isSoundEnabled()) {
      sound.setSoundEnabled(true);
    }
    setIsPlayingAudio(true);
    const onDone = () => setIsPlayingAudio(false);

    if (item.isListeningQuestion && item.listeningTargetText) {
      if (item.listeningCategory === 'phonics') {
        sound.speakPhonicsSound(item.listeningTargetText, {
          repeat: 2,
          pauseMs: 1000,
          allowBlockedForTeacherAudit: true,
          onEnd: onDone,
        });
      } else {
        sound.speakPhonicsSound(item.listeningTargetText, {
          overrideSpeechText: item.listeningTargetText,
          repeat: 2,
          pauseMs: 1000,
          allowBlockedForTeacherAudit: true,
          onEnd: onDone,
        });
      }
      return;
    }

    sound.speakVietnamese(item.question.prompt, onDone);
  };

  const handleStopAudio = () => {
    sound.stopAll();
    setIsPlayingAudio(false);
  };

  const handleUpdateStatus = (status: ContentAuditStatus) => {
    if (!activeItem) return;
    const updated = saveContentAuditReview(
      activeItem.auditKey,
      status,
      noteDraft,
      currentTeacher?.fullName || currentTeacher?.username
    );
    setReviews({ ...updated });
    setSaveToast(
      `Đã lưu trạng thái “${CONTENT_AUDIT_STATUS_MAP[status].label}” cho câu ${activeItem.question.id}.`
    );
  };

  const handleSaveNoteOnly = () => {
    if (!activeItem) return;
    const currentStatus: ContentAuditStatus =
      reviews[activeItem.auditKey]?.status || 'unreviewed';
    const updated = saveContentAuditReview(
      activeItem.auditKey,
      currentStatus,
      noteDraft,
      currentTeacher?.fullName || currentTeacher?.username
    );
    setReviews({ ...updated });
    setSaveToast(`Đã lưu ghi chú chỉnh sửa cho câu ${activeItem.question.id}.`);
  };

  const handleExportCsv = (scope: 'filtered' | 'all') => {
    const list = scope === 'filtered' ? filteredItems : allItems;
    const csv = buildContentAuditCsv(list, reviews);
    const dateTag = getTodayYmdVietnam();
    triggerTextDownload(
      `kiem-dinh-hoc-lieu-${scope === 'filtered' ? 'da-loc' : 'toan-bo'}-${dateTag}.csv`,
      csv,
      'text/csv;charset=utf-8;'
    );
    setSaveToast(`Đã xuất báo cáo CSV (${list.length} câu hỏi).`);
  };

  const handleExportJson = (scope: 'filtered' | 'all') => {
    const list = scope === 'filtered' ? filteredItems : allItems;
    const json = buildContentAuditJson(list, summary, reviews);
    const dateTag = getTodayYmdVietnam();
    triggerTextDownload(
      `kiem-dinh-hoc-lieu-${scope === 'filtered' ? 'da-loc' : 'toan-bo'}-${dateTag}.json`,
      json,
      'application/json;charset=utf-8;'
    );
    setSaveToast(`Đã xuất báo cáo JSON (${list.length} câu hỏi).`);
  };

  const levelLabel = (lvl: DifficultyLevel) =>
    lvl === 1 ? 'Nhận biết' : lvl === 2 ? 'Thông hiểu' : 'Vận dụng';

  const activeReview: ContentAuditReviewRecord | undefined = activeItem
    ? reviews[activeItem.auditKey]
    : undefined;
  const activeTeacherStatus: ContentAuditStatus = activeReview?.status || 'unreviewed';

  const distractors = activeItem
    ? (activeItem.question.options || []).filter(
        (opt) =>
          opt.normalize('NFC').trim().toLocaleLowerCase('vi-VN') !==
          (activeItem.question.correctAnswer || '').normalize('NFC').trim().toLocaleLowerCase('vi-VN')
      )
    : [];

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header & Summary Dashboard */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border-3 border-amber-300 shadow-md space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-lg sm:text-xl font-black text-slate-800 flex items-center gap-2">
              <ClipboardCheck className="w-6 h-6 text-amber-600 shrink-0" />
              <span>Kiểm định học liệu Toán & Tiếng Việt lớp 1 (HK I – HK II)</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1">
              Rà soát toàn bộ câu hỏi mà không cần chơi từ đầu, xem trước giao diện thực tế trên nhiều cỡ màn hình (không cộng điểm/sao/lịch sử giả), đánh dấu lỗi, ghi chú chỉnh sửa và xuất báo cáo CSV/JSON.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleRunAutoAudit}
              disabled={isRefreshing}
              className="px-3.5 py-2 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-black text-xs flex items-center gap-1.5 shadow-sm cursor-pointer transition-colors"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
              Rà soát tự động
            </button>
            <button
              type="button"
              onClick={() => handleExportCsv('filtered')}
              className="px-3 py-2 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs flex items-center gap-1.5 shadow-sm cursor-pointer transition-colors"
              title="Xuất danh sách đang lọc ra tệp CSV mở bằng Excel"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              Xuất CSV ({filteredItems.length})
            </button>
            <button
              type="button"
              onClick={() => handleExportJson('all')}
              className="px-3 py-2 rounded-2xl bg-slate-800 hover:bg-slate-900 text-white font-black text-xs flex items-center gap-1.5 shadow-sm cursor-pointer transition-colors"
              title="Xuất toàn bộ báo cáo kiểm định ra tệp JSON"
            >
              <FileJson className="w-3.5 h-3.5" />
              Xuất JSON (Toàn bộ)
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200">
            <div className="text-[11px] font-bold text-slate-500">Tổng câu hỏi rà soát</div>
            <div className="text-xl font-black text-slate-900">{summary.totalQuestions}</div>
            <div className="text-[10px] text-slate-500 font-semibold">
              {summary.totalGames} trò chơi • Toán {summary.mathHk1Count + summary.mathHk2Count} • TV{' '}
              {summary.vnHk1Count + summary.vnHk2Count}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setStatusFilter('auto_verified')}
            className="text-left p-3 rounded-2xl bg-rose-50 hover:bg-rose-100 border border-rose-200 transition-colors cursor-pointer"
          >
            <div className="text-[11px] font-bold text-rose-700">Lỗi đã xác minh (tự động)</div>
            <div className="text-xl font-black text-rose-700">{summary.questionsWithVerifiedError}</div>
            <div className="text-[10px] text-rose-600 font-semibold">Bấm để lọc ngay</div>
          </button>

          <button
            type="button"
            onClick={() => setStatusFilter('auto_suspected')}
            className="text-left p-3 rounded-2xl bg-amber-50 hover:bg-amber-100 border border-amber-200 transition-colors cursor-pointer"
          >
            <div className="text-[11px] font-bold text-amber-800">Lỗi nghi ngờ (tự động)</div>
            <div className="text-xl font-black text-amber-800">{summary.questionsWithSuspectedIssue}</div>
            <div className="text-[10px] text-amber-700 font-semibold">Gợi ý lộ/trùng/vượt tuần</div>
          </button>

          <button
            type="button"
            onClick={() => setStatusFilter('auto_manual')}
            className="text-left p-3 rounded-2xl bg-sky-50 hover:bg-sky-100 border border-sky-200 transition-colors cursor-pointer"
          >
            <div className="text-[11px] font-bold text-sky-800">Cần GV nghe kiểm chứng</div>
            <div className="text-xl font-black text-sky-800">{summary.questionsNeedingManualCheck}</div>
            <div className="text-[10px] text-sky-700 font-semibold">Chưa nghe xác nhận âm</div>
          </button>

          <button
            type="button"
            onClick={() => setStatusFilter('teacher_errors')}
            className="text-left p-3 rounded-2xl bg-purple-50 hover:bg-purple-100 border border-purple-200 transition-colors cursor-pointer"
          >
            <div className="text-[11px] font-bold text-purple-800">GV đánh dấu lỗi</div>
            <div className="text-xl font-black text-purple-800">{teacherStats.markedErrors}</div>
            <div className="text-[10px] text-purple-700 font-semibold">Theo 7 nhóm lỗi</div>
          </button>

          <button
            type="button"
            onClick={() => setStatusFilter('passed')}
            className="text-left p-3 rounded-2xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-colors cursor-pointer"
          >
            <div className="text-[11px] font-bold text-emerald-800">GV duyệt Đạt yêu cầu</div>
            <div className="text-xl font-black text-emerald-700">{teacherStats.passed}</div>
            <div className="text-[10px] text-emerald-700 font-semibold">
              Còn {teacherStats.unreviewed} chưa duyệt
            </div>
          </button>
        </div>

        {/* Sandbox Safety Notice & Save Toast */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl bg-sky-50 border border-sky-200 text-xs text-sky-950 font-semibold">
          <span className="flex items-center gap-1.5">
            <Info className="w-4 h-4 text-sky-600 shrink-0" />
            Chế độ kiểm định chỉ đọc học liệu gốc: mọi thao tác xem trước và bấm thử đáp án tuyệt đối không cộng điểm, không cộng sao và không tạo lịch sử học tập giả.
          </span>
          {onOpenPronunciationTab && (
            <button
              type="button"
              onClick={onOpenPronunciationTab}
              className="px-3 py-1 rounded-xl bg-white hover:bg-sky-100 text-sky-900 border border-sky-300 font-black text-[11px] inline-flex items-center gap-1 cursor-pointer shrink-0"
            >
              <Mic className="w-3.5 h-3.5" /> Mở Kiểm tra phát âm
            </button>
          )}
        </div>

        {saveToast && (
          <div className="px-3.5 py-2.5 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs font-bold flex items-center justify-between gap-2">
            <span>{saveToast}</span>
            <button
              type="button"
              onClick={() => setSaveToast(null)}
              className="text-emerald-700 hover:text-emerald-950 font-black cursor-pointer px-1"
            >
              Đóng
            </button>
          </div>
        )}
      </div>

      {/* Filters Bar */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border-2 border-slate-200 shadow-sm space-y-3">
        {/* Quick Error / Status Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-black text-slate-600 flex items-center gap-1 mr-1">
            <Filter className="w-3.5 h-3.5" /> Lọc nhanh:
          </span>
          {(
            [
              ['all', `Tất cả (${allItems.length})`],
              ['any_error_or_warning', 'Có lỗi / cảnh báo'],
              ['auto_verified', `Đã xác minh (${summary.questionsWithVerifiedError})`],
              ['auto_suspected', `Nghi ngờ (${summary.questionsWithSuspectedIssue})`],
              ['auto_manual', `Cần nghe âm (${summary.questionsNeedingManualCheck})`],
              ['teacher_errors', `GV đánh dấu lỗi (${teacherStats.markedErrors})`],
              ['passed', `Đạt yêu cầu (${teacherStats.passed})`],
              ['unreviewed', `Chưa kiểm tra (${teacherStats.unreviewed})`],
            ] as [QuickAuditFilter, string][]
          ).map(([val, label]) => (
            <button
              key={val}
              type="button"
              onClick={() => setStatusFilter(val)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                statusFilter === val
                  ? val === 'auto_verified' || val === 'any_error_or_warning' || val === 'teacher_errors'
                    ? 'bg-rose-600 text-white shadow-sm'
                    : 'bg-amber-500 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* 6-Field Multi-Filter Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2.5">
          {/* Subject */}
          <select
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value as 'all' | Subject)}
            className="px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm font-bold text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-amber-400"
          >
            <option value="all">Môn: Tất cả</option>
            <option value="math">Môn Toán</option>
            <option value="vietnamese">Môn Tiếng Việt</option>
          </select>

          {/* Semester */}
          <select
            value={semesterFilter}
            onChange={(e) => setSemesterFilter(e.target.value as 'all' | Semester)}
            className="px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm font-bold text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-amber-400"
          >
            <option value="all">Học kì: Cả hai HK</option>
            <option value="hk1">Học kì I</option>
            <option value="hk2">Học kì II</option>
          </select>

          {/* Game */}
          <select
            value={gameFilter}
            onChange={(e) => setGameFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm font-bold text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-amber-400"
          >
            <option value="all">Trò chơi: Tất cả ({availableGames.length})</option>
            {availableGames.map((g) => (
              <option key={g.id} value={g.id}>
                [{g.id}] {getGameNameForSemester(g, semesterFilter === 'hk2' ? 'hk2' : 'hk1')}
              </option>
            ))}
          </select>

          {/* Week */}
          <select
            value={weekFilter}
            onChange={(e) => setWeekFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm font-bold text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-amber-400"
          >
            <option value="all">Tuần học: Tất cả</option>
            {availableWeeks.map((w) => (
              <option key={w} value={String(w)}>
                Tuần {w}
              </option>
            ))}
          </select>

          {/* Level */}
          <select
            value={levelFilter}
            onChange={(e) =>
              setLevelFilter(e.target.value === 'all' ? 'all' : (Number(e.target.value) as DifficultyLevel))
            }
            className="px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm font-bold text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-amber-400"
          >
            <option value="all">Mức độ: Tất cả</option>
            <option value={1}>Mức 1 – Nhận biết</option>
            <option value={2}>Mức 2 – Thông hiểu</option>
            <option value={3}>Mức 3 – Vận dụng</option>
          </select>

          {/* Specific Teacher Status dropdown (all 9 statuses) */}
          <select
            value={
              CONTENT_AUDIT_STATUS_LIST.some((s) => s.value === statusFilter)
                ? statusFilter
                : 'all'
            }
            onChange={(e) => setStatusFilter(e.target.value as QuickAuditFilter)}
            className="px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm font-bold text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-amber-400"
          >
            <option value="all">Trạng thái GV: Tất cả (9 mức)</option>
            {CONTENT_AUDIT_STATUS_LIST.map((st) => (
              <option key={st.value} value={st.value}>
                {st.label}
              </option>
            ))}
          </select>
        </div>

        {/* Search + Result count */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative grow min-w-[220px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Tìm theo mã câu, đề bài, đáp án, gợi ý hoặc ghi chú chỉnh sửa..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>
          <div className="text-xs font-black text-slate-600 shrink-0">
            Khớp bộ lọc: <span className="text-amber-700">{filteredItems.length}</span> / {allItems.length} câu hỏi
          </div>
        </div>
      </div>

      {/* Master-Detail Inspector Workspace */}
      {filteredItems.length === 0 ? (
        <div className="bg-white rounded-3xl p-10 border-2 border-dashed border-slate-300 text-center space-y-2">
          <p className="text-slate-600 font-bold text-sm">
            Không có câu hỏi nào khớp với điều kiện lọc hiện tại.
          </p>
          <button
            type="button"
            onClick={() => {
              setSubjectFilter('all');
              setSemesterFilter('all');
              setGameFilter('all');
              setWeekFilter('all');
              setLevelFilter('all');
              setStatusFilter('all');
              setSearchText('');
            }}
            className="px-4 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 font-black text-xs cursor-pointer"
          >
            Đặt lại bộ lọc
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          {/* Left Master List */}
          <div className="lg:col-span-5 bg-white rounded-3xl border-2 border-slate-200 shadow-sm overflow-hidden">
            <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-2">
              <span className="text-xs font-black text-slate-700">
                Danh sách câu hỏi ({(safePage - 1) * PAGE_SIZE + 1}–
                {Math.min(safePage * PAGE_SIZE, filteredItems.length)} / {filteredItems.length})
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="px-2.5 py-1 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 disabled:opacity-40 text-xs font-bold cursor-pointer"
                >
                  Trước
                </button>
                <span className="text-xs font-black text-slate-600">
                  {safePage}/{totalPages}
                </span>
                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="px-2.5 py-1 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 disabled:opacity-40 text-xs font-bold cursor-pointer"
                >
                  Sau
                </button>
              </div>
            </div>

            <div className="divide-y divide-slate-100 max-h-[760px] overflow-y-auto">
              {pageItems.map((item, idxOnPage) => {
                const globalIdx = (safePage - 1) * PAGE_SIZE + idxOnPage;
                const isSelected = activeItem?.auditKey === item.auditKey;
                const rev = reviews[item.auditKey];
                const st: ContentAuditStatus = rev?.status || 'unreviewed';
                const stMeta = CONTENT_AUDIT_STATUS_MAP[st];

                return (
                  <button
                    key={item.auditKey}
                    type="button"
                    onClick={() => setSelectedKey(item.auditKey)}
                    className={`w-full text-left p-3.5 transition-colors cursor-pointer space-y-1.5 ${
                      isSelected
                        ? 'bg-amber-50 border-l-4 border-l-amber-500'
                        : 'hover:bg-slate-50 border-l-4 border-l-transparent'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <span className="text-[11px] font-black text-slate-500">
                        #{globalIdx + 1} • {item.gameId} • {item.semester.toUpperCase()} • Tuần {item.week}
                      </span>
                      <div className="flex items-center gap-1">
                        {item.verifiedCount > 0 && (
                          <span className="px-1.5 py-0.5 rounded-md bg-rose-600 text-white text-[10px] font-black">
                            {item.verifiedCount} lỗi
                          </span>
                        )}
                        {item.suspectedCount > 0 && (
                          <span className="px-1.5 py-0.5 rounded-md bg-amber-500 text-white text-[10px] font-black">
                            {item.suspectedCount} nghi ngờ
                          </span>
                        )}
                        <span
                          className={`px-2 py-0.5 rounded-md border text-[10px] font-bold ${stMeta.badgeClass}`}
                        >
                          {stMeta.shortLabel}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm font-bold text-slate-800 leading-snug line-clamp-2">
                      {item.question.prompt}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-1 text-[11px] text-slate-500 font-semibold">
                      <span className="truncate max-w-[65%]">
                        Đáp án: <strong className="text-emerald-700">{item.question.correctAnswer}</strong>
                      </span>
                      <span>{levelLabel(item.level)}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Active Question Inspector & Live Realistic Preview */}
          {activeItem && (
            <div className="lg:col-span-7 bg-white rounded-3xl border-3 border-amber-200 shadow-md p-4 sm:p-6 space-y-5">
              {/* Top Quick Navigation Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={activeIndex <= 0}
                    onClick={() => selectItemAtIndex(activeIndex - 1)}
                    className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-800 font-black text-xs inline-flex items-center gap-1 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" /> Câu trước
                  </button>
                  <span className="text-xs font-black text-slate-700 px-2">
                    Câu {activeIndex + 1} / {filteredItems.length}
                  </span>
                  <button
                    type="button"
                    disabled={activeIndex >= filteredItems.length - 1}
                    onClick={() => selectItemAtIndex(activeIndex + 1)}
                    className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-800 font-black text-xs inline-flex items-center gap-1 cursor-pointer"
                  >
                    Câu tiếp <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Mode Switch + Audio Audition */}
                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex rounded-xl bg-slate-100 p-1">
                    <button
                      type="button"
                      onClick={() => setInspectorMode('detail')}
                      className={`px-3 py-1 rounded-lg text-xs font-black inline-flex items-center gap-1 cursor-pointer ${
                        inspectorMode === 'detail'
                          ? 'bg-white text-amber-800 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <BookOpen className="w-3.5 h-3.5" /> Chi tiết dữ liệu
                    </button>
                    <button
                      type="button"
                      onClick={() => setInspectorMode('preview')}
                      className={`px-3 py-1 rounded-lg text-xs font-black inline-flex items-center gap-1 cursor-pointer ${
                        inspectorMode === 'preview'
                          ? 'bg-white text-emerald-800 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <Eye className="w-3.5 h-3.5" /> Xem trước thực tế
                    </button>
                  </div>

                  {isPlayingAudio ? (
                    <button
                      type="button"
                      onClick={handleStopAudio}
                      className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-black text-xs inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <VolumeX className="w-4 h-4" /> Dừng đọc
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handlePlayItemAudio(activeItem)}
                      className="px-3 py-1.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-black text-xs inline-flex items-center gap-1.5 shadow-xs cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" /> Nghe thử âm thanh
                    </button>
                  )}
                </div>
              </div>

              {/* Metadata Strip */}
              <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold">
                <span
                  className={`px-2.5 py-1 rounded-lg ${
                    activeItem.subject === 'math'
                      ? 'bg-amber-100 text-amber-900'
                      : 'bg-emerald-100 text-emerald-900'
                  }`}
                >
                  {activeItem.subject === 'math' ? 'Toán học' : 'Tiếng Việt'}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-orange-100 text-orange-900">
                  {activeItem.semester === 'hk1' ? 'Học kì I' : 'Học kì II'}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-sky-100 text-sky-900">
                  Tuần {activeItem.week}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-indigo-100 text-indigo-900">
                  Mức {activeItem.level}: {levelLabel(activeItem.level)}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700">
                  {activeItem.gameName} ({activeItem.gameId})
                </span>
                <span className="px-2 py-1 rounded-lg bg-slate-50 border border-slate-200 text-slate-500 font-mono text-[11px]">
                  ID: {activeItem.question.id}
                </span>
              </div>

              {/* Auto-Audit Findings Box */}
              {activeItem.autoFindings.length > 0 ? (
                <div className="space-y-2">
                  {activeItem.autoFindings.map((f, i) => (
                    <div
                      key={`${f.code}-${i}`}
                      className={`p-3 rounded-2xl border text-xs font-bold flex items-start gap-2 ${
                        f.severity === 'verified'
                          ? 'bg-rose-50 border-rose-300 text-rose-900'
                          : f.severity === 'suspected'
                          ? 'bg-amber-50 border-amber-300 text-amber-950'
                          : 'bg-sky-50 border-sky-200 text-sky-950'
                      }`}
                    >
                      <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                      <div>
                        <span className="uppercase tracking-wide font-black mr-1.5">
                          [
                          {f.severity === 'verified'
                            ? 'Lỗi đã xác minh'
                            : f.severity === 'suspected'
                            ? 'Lỗi nghi ngờ'
                            : 'Cần GV kiểm tra trực tiếp'}
                          ]
                        </span>
                        <span>{f.message}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Không phát hiện lỗi tự động về cấu trúc, đáp án hay phân tuần trên câu hỏi này.</span>
                </div>
              )}

              {/* VIEW 1: STRUCTURED DATA INSPECTION */}
              {inspectorMode === 'detail' ? (
                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-amber-50/70 border-2 border-amber-200 space-y-2">
                    <div className="text-[11px] font-black uppercase tracking-wider text-amber-800">
                      Nội dung câu hỏi
                    </div>
                    <p className="text-base sm:text-lg font-black text-slate-900 leading-relaxed">
                      {activeItem.question.prompt}
                    </p>
                    {activeItem.isListeningQuestion && activeItem.listeningTargetText && (
                      <div className="pt-2 border-t border-amber-200/80 flex flex-wrap items-center gap-2 text-xs font-bold">
                        <span className="text-slate-600">Nội dung phát âm mẫu:</span>
                        <span className="px-2.5 py-1 rounded-lg bg-white border border-amber-300 text-slate-900 font-black text-sm">
                          {activeItem.listeningTargetText}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-lg text-[11px] font-black ${
                            activeItem.hasTeacherAudio
                              ? 'bg-emerald-100 text-emerald-800'
                              : activeItem.pronunciationStatus === 'needs_fix'
                              ? 'bg-rose-100 text-rose-800'
                              : activeItem.pronunciationStatus === 'approved'
                              ? 'bg-teal-100 text-teal-800'
                              : 'bg-amber-100 text-amber-900'
                          }`}
                        >
                          {activeItem.hasTeacherAudio
                            ? 'Đã có bản thu GV'
                            : activeItem.pronunciationStatus === 'needs_fix'
                            ? 'Đang đánh dấu Đọc sai'
                            : activeItem.pronunciationStatus === 'approved'
                            ? 'GV đã duyệt Đọc đúng'
                            : 'Chưa nghe kiểm chứng phát âm'}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Visual Illustration (if present) */}
                  {(activeItem.question.imageEmoji || activeItem.question.itemType) && (
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                      <div className="text-[11px] font-black uppercase tracking-wider text-slate-500">
                        Hình ảnh / Minh họa đi kèm
                      </div>
                      <div className="flex items-center justify-center p-3 bg-white rounded-2xl border border-slate-200">
                        <QuestionVisualIllustration
                          question={activeItem.question}
                          size="md"
                        />
                      </div>
                    </div>
                  )}

                  {/* Correct Answer & Distractors */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-3.5 rounded-2xl bg-emerald-50 border-2 border-emerald-300 space-y-1.5">
                      <div className="text-[11px] font-black uppercase text-emerald-800">
                        Đáp án đúng
                      </div>
                      <div className="text-lg font-black text-emerald-950 break-words">
                        {activeItem.question.correctAnswer}
                      </div>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                      <div className="text-[11px] font-black uppercase text-slate-600">
                        Các phương án nhiễu ({distractors.length})
                      </div>
                      {distractors.length > 0 ? (
                        <div className="flex flex-wrap gap-1.5">
                          {distractors.map((opt, idx) => (
                            <span
                              key={`${opt}-${idx}`}
                              className="px-2.5 py-1 rounded-xl bg-white border border-slate-300 text-sm font-bold text-slate-800"
                            >
                              {opt}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <div className="text-xs font-semibold text-slate-500">
                          Dạng tương tác ghép / sắp xếp / nối cặp (không dùng phương án nhiễu đơn).
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Hint & Explanation */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-3.5 rounded-2xl bg-sky-50 border border-sky-200 space-y-1">
                      <div className="text-[11px] font-black uppercase text-sky-800">Gợi ý</div>
                      <p className="text-xs sm:text-sm font-semibold text-sky-950 leading-relaxed">
                        {activeItem.question.hint || '— (Trống)'}
                      </p>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-teal-50 border border-teal-200 space-y-1">
                      <div className="text-[11px] font-black uppercase text-teal-800">
                        Lời giải thích
                      </div>
                      <p className="text-xs sm:text-sm font-semibold text-teal-950 leading-relaxed">
                        {activeItem.question.explanation || '— (Trống)'}
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                /* VIEW 2: REALISTIC STUDENT SANDBOX PREVIEW (Desktop / Tablet / Phone) */
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-100 p-2.5 rounded-2xl">
                    <span className="text-xs font-black text-slate-700">
                      Mô phỏng màn hình học sinh (không cộng điểm/sao):
                    </span>
                    <div className="flex items-center gap-1.5">
                      {(
                        [
                          ['desktop', 'Máy tính', Monitor],
                          ['tablet', 'Máy tính bảng', Tablet],
                          ['mobile', 'Điện thoại', Smartphone],
                        ] as [PreviewViewport, string, React.ComponentType<{ className?: string }>][]
                      ).map(([vp, label, Icon]) => (
                        <button
                          key={vp}
                          type="button"
                          onClick={() => setPreviewViewport(vp)}
                          className={`px-2.5 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1 cursor-pointer ${
                            previewViewport === vp
                              ? 'bg-emerald-600 text-white shadow-xs'
                              : 'bg-white text-slate-700 hover:bg-slate-200'
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5" /> {label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Viewport Frame */}
                  <div className="bg-amber-50/50 rounded-3xl p-3 sm:p-4 border-2 border-dashed border-amber-300 flex justify-center overflow-x-auto">
                    <div
                      className={`bg-white rounded-3xl p-4 sm:p-6 border-4 border-amber-200 shadow-lg space-y-4 transition-all w-full ${
                        previewViewport === 'mobile'
                          ? 'max-w-[375px]'
                          : previewViewport === 'tablet'
                          ? 'max-w-[680px]'
                          : 'max-w-full'
                      }`}
                    >
                      {/* Realistic Question Prompt Bar */}
                      <div className="p-3.5 rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-300 flex flex-wrap items-center justify-between gap-2.5">
                        <div className="min-w-0 grow">
                          <span className="text-[11px] font-black uppercase text-amber-800 block">
                            Câu hỏi:
                          </span>
                          <h3 className="text-lg sm:text-xl font-black text-slate-900 leading-snug">
                            {activeItem.gameId === 'tv-2'
                              ? 'Nghe và chọn tiếng đúng.'
                              : activeItem.question.prompt}
                          </h3>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => handlePlayItemAudio(activeItem)}
                            className="px-3.5 py-2 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-black text-xs inline-flex items-center gap-1.5 cursor-pointer"
                          >
                            <Volume2 className="w-4 h-4" /> NGHE LẠI
                          </button>
                          <button
                            type="button"
                            onClick={() => setSandboxShowHint((s) => !s)}
                            className="px-3 py-2 rounded-2xl bg-emerald-50 border-2 border-emerald-300 text-emerald-800 font-bold text-xs cursor-pointer"
                          >
                            Gợi ý
                          </button>
                        </div>
                      </div>

                      {sandboxShowHint && (
                        <div className="p-3 rounded-2xl bg-sky-50 border-2 border-sky-200 text-sky-950 text-xs sm:text-sm font-semibold flex items-center gap-2">
                          <Sparkles className="w-4 h-4 text-sky-500 shrink-0" />
                          <span>{activeItem.question.hint}</span>
                        </div>
                      )}

                      {(activeItem.question.imageEmoji || activeItem.question.itemType) && (
                        <div className="flex justify-center p-3 bg-emerald-50/40 rounded-2xl border border-emerald-200">
                          <QuestionVisualIllustration
                            question={activeItem.question}
                            size="md"
                          />
                        </div>
                      )}

                      {activeItem.isListeningQuestion && (
                        <div className="p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-200 text-center">
                          <button
                            type="button"
                            onClick={() => handlePlayItemAudio(activeItem)}
                            className="px-5 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm inline-flex items-center gap-2 cursor-pointer"
                          >
                            <Volume2 className="w-4 h-4" /> Bấm để nghe mẫu ({activeItem.listeningTargetText})
                          </button>
                        </div>
                      )}

                      {/* Sandbox Options */}
                      {activeItem.question.options && activeItem.question.options.length > 0 && (
                        <div
                          className={`grid gap-3 ${
                            previewViewport === 'mobile'
                              ? 'grid-cols-2'
                              : activeItem.question.options.every((o) => o.trim().length <= 6)
                              ? 'grid-cols-2 sm:grid-cols-4'
                              : 'grid-cols-1 sm:grid-cols-2'
                          }`}
                        >
                          {activeItem.question.options.map((opt, idx) => {
                            const isPicked = sandboxSelectedOpt === opt;
                            const isRight =
                              opt.normalize('NFC').trim().toLocaleLowerCase('vi-VN') ===
                              activeItem.question.correctAnswer
                                .normalize('NFC')
                                .trim()
                                .toLocaleLowerCase('vi-VN');
                            const isShortPhonics = opt.trim().length <= 4;

                            return (
                              <button
                                key={`${opt}-${idx}`}
                                type="button"
                                onClick={() => setSandboxSelectedOpt(opt)}
                                className={`min-h-[68px] p-3.5 rounded-2xl font-black transition-all cursor-pointer border-2 ${
                                  isShortPhonics ? 'text-3xl leading-[1.35]' : 'text-base sm:text-lg leading-snug'
                                } ${
                                  isPicked
                                    ? isRight
                                      ? 'bg-emerald-500 text-white border-emerald-600 shadow-md'
                                      : 'bg-rose-500 text-white border-rose-600 shadow-md'
                                    : 'bg-white hover:bg-amber-50 text-slate-900 border-amber-300 shadow-xs'
                                }`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      )}

                      {/* Sandbox Instant Feedback */}
                      {sandboxSelectedOpt !== null && (
                        <div
                          className={`p-3.5 rounded-2xl border-2 text-xs sm:text-sm font-bold space-y-1 ${
                            sandboxSelectedOpt.normalize('NFC').trim().toLocaleLowerCase('vi-VN') ===
                            activeItem.question.correctAnswer.normalize('NFC').trim().toLocaleLowerCase('vi-VN')
                              ? 'bg-emerald-50 border-emerald-400 text-emerald-900'
                              : 'bg-pink-50 border-pink-300 text-pink-900'
                          }`}
                        >
                          <div className="font-black flex items-center gap-1.5">
                            {sandboxSelectedOpt.normalize('NFC').trim().toLocaleLowerCase('vi-VN') ===
                            activeItem.question.correctAnswer.normalize('NFC').trim().toLocaleLowerCase('vi-VN') ? (
                              <>
                                <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Kết quả thử: Đúng (không cộng sao)
                              </>
                            ) : (
                              <>
                                <XCircle className="w-4 h-4 text-pink-600" /> Kết quả thử: Chưa đúng — Đáp án đúng là “
                                {activeItem.question.correctAnswer}”
                              </>
                            )}
                          </div>
                          <p className="font-semibold">{activeItem.question.explanation}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Teacher QA Status Marking & Revision Notes (9 Statuses) */}
              <div className="pt-4 border-t-2 border-slate-100 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-black uppercase tracking-wider text-slate-700">
                    Đánh dấu trạng thái kiểm định (9 phân loại):
                  </span>
                  {activeReview?.updatedAt && (
                    <span className="text-[11px] font-semibold text-slate-500">
                      Cập nhật bởi {activeReview.updatedBy || 'Giáo viên'} •{' '}
                      {formatDateTimeVi(activeReview.updatedAt)}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {CONTENT_AUDIT_STATUS_LIST.map((st) => {
                    const isActive = activeTeacherStatus === st.value;
                    return (
                      <button
                        key={st.value}
                        type="button"
                        onClick={() => handleUpdateStatus(st.value)}
                        className={`px-3 py-1.5 rounded-xl border text-xs font-black transition-all cursor-pointer ${
                          isActive
                            ? st.value === 'passed'
                              ? 'bg-emerald-600 text-white border-emerald-700 shadow-sm'
                              : st.isError
                              ? 'bg-rose-600 text-white border-rose-700 shadow-sm'
                              : 'bg-slate-700 text-white border-slate-800 shadow-sm'
                            : `${st.badgeClass} hover:opacity-90`
                        }`}
                      >
                        {st.label}
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-black text-slate-700">
                    Ghi chú nội dung cần chỉnh sửa (chỉ lưu báo cáo kiểm định, không tự ý sửa học liệu gốc):
                  </label>
                  <textarea
                    rows={2}
                    value={noteDraft}
                    onChange={(e) => setNoteDraft(e.target.value)}
                    placeholder="Ví dụ: Gợi ý đang lộ đáp án, cần viết lại gợi ý gián tiếp hơn..."
                    className="w-full p-3 rounded-2xl border border-slate-300 text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-amber-400"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => handleExportCsv('all')}
                      className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" /> Xuất toàn bộ CSV ({allItems.length} câu)
                    </button>
                    <button
                      type="button"
                      onClick={handleSaveNoteOnly}
                      className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-black text-xs shadow-sm cursor-pointer"
                    >
                      Lưu ghi chú kiểm định
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
