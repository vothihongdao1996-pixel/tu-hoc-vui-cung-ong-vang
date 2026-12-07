import React, { useState, useMemo } from 'react';
import {
  Lock,
  User,
  KeyRound,
  ShieldCheck,
  School,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Sparkles,
  Search,
  Filter,
  BarChart3,
  Download,
  Printer,
  Trash2,
  PlusCircle,
  Eye,
  EyeOff,
  Play,
  ArrowLeft,
  ArrowRight,
  LogOut,
  Home,
  Check,
  AlertCircle,
  Users,
  Edit3,
  HelpCircle,
  Volume2,
  Award,
  Shield,
  Layers,
  ChevronDown,
  RefreshCw,
  X,
  Copy,
  Mic,
  ClipboardCheck,
} from 'lucide-react';
import { TeacherPronunciationAuditPanel } from './TeacherPronunciationAuditPanel';
import {
  TeacherContentAuditPanel,
  canAccessContentAudit,
} from './TeacherContentAuditPanel';
import { TeacherStudentsTab } from './TeacherStudentsTab';
import {
  StandardBankQuestion,
  getAllStandardQuestionsForGame,
  getQuestionCountForGame,
  saveCustomBankQuestion,
  batchApproveCustomBankQuestions,
  updateBankQuestion,
  toggleHideBankQuestion,
  approveBankQuestion,
  deleteCustomBankQuestion,
  auditAllQuestionsConsistency,
  getApprovedQuestionsForGame,
  selectQuestionIdsForAssignment,
} from '../utils/questionBank';
import { QuestionVisualIllustration } from './QuestionVisualIllustration';
import { renderShapeVisualForOption } from './ShapeCardGraphics';
import {
  Subject,
  Semester,
  DifficultyLevel,
  AssignmentItem,
  AssignmentSubmission,
  GameResultRecord,
  QuestionItem,
  TeacherAccount,
  SchoolEntity,
  ClassEntity,
  UserRole,
  GameDefinition,
  WeekFilterConfig,
  WeekFilterMode,
} from '../types';
import {
  ALL_GAMES,
  isGameInSemester,
  getGamesForSubjectAndSemester,
  getGameLevelForSemester,
  getGameNameForSemester,
  getGameTopicForSemester,
  getGameWeekLabelForSemester,
  inferPrimarySemesterForGame,
} from '../data/curriculum';
import {
  HK1_WEEKS,
  getWeekFilterSummaryLabel,
  isWeekFilterActive,
  stripAssignmentWeekScopePrefix,
} from '../utils/weekFilter';
import { getVnHk1WeekSyllabus } from '../data/vnHk1WeeklySyllabus';
import {
  inferSemesterForAssignment,
  inferSemesterForResult,
} from '../utils/semesterClassifier';
import {
  getCurrentTeacher,
  refreshTeacherSession,
  loginTeacherWithServer,
  loginWithGoogleOAuth,
  logoutTeacherFromServer,
  changeTeacherPasswordOnServer,
  getAuthHeaders,
  getAuthMethod,
  getTeacherAccounts,
  saveTeacherAccount,
  deleteTeacherAccount,
  setTeacherAccountStatusOnServer,
  fetchOnlineTeachers,
  findUnsyncedLocalTeachers,
  syncLocalTeachersToServer,
  replaceTeacherAccountsCache,
  getAuthorizedClassesForTeacher,
  getAuthorizedClassEntities,
  isAuthorizedForClass,
  elevateAuthorToSuperAdmin,
  verifyOwnerWithGoogleSession,
  AUTH_STATE_CHANGED_EVENT,
} from '../utils/auth';
import {
  downloadIndependentDataBackup,
  downloadIndependentSourceBackup,
  downloadIndependentSourceZipBackup,
  downloadFirestoreRulesBackup,
  inspectLocalTeacherMediaAssets,
  exportLocalTeacherMediaJson,
  type LocalTeacherMediaDiagnostic,
} from '../utils/backupExport';
import {
  collectPreMigrationAudit,
  runControlledFirestoreMigration,
  type PreMigrationAuditResult,
  type MigrationReconciliationReport,
} from '../utils/firestoreMigration';
import {
  formatDateVi,
  formatDateTimeVi,
  formatDueDateVi,
  formatTimeVi,
  getAssignmentAssignedDateYmd,
  getTodayYmdVietnam,
  isIsoInTodayVietnam,
  isIsoWithinLastDaysVietnam,
  isSubmittedAfterDueDateVietnam,
  validateAssignmentDatesVietnam,
} from '../utils/dateFormat';
import { VietnameseDatePicker } from './VietnameseDatePicker';
import {
  getAssignments,
  saveAssignment,
  deleteAssignment,
  getAssignmentSubmissions,
  fetchOnlineAssignments,
  fetchOnlineSubmissions,
  getAllGameResults,
  fetchOnlineGameResults,
  submitOnlineTeacherEvaluation,
  fetchSelfLearningReport,
  getAllStudents,
  getCustomQuestions,
  saveCustomQuestion,
  getSchools,
  saveSchool,
  deleteSchoolSafe,
  getClasses,
  saveClass,
  batchCreate26ClassesForSchool,
  assignTeachersToClass,
  fetchOnlineSchools,
  fetchOnlineClasses,
  saveSchoolOnline,
  deleteSchoolOnline,
  saveClassOnline,
  batchCreate26ClassesOnline,
  deleteClassOnline,
  removeDuplicateClassTDN01LP18,
  checkClassUsage,
  deleteClassSafe,
  normalizeClassName,
  ClassUsageCheckResult,
} from '../utils/storage';
import { sound } from '../utils/sound';

interface TeacherPortalPageProps {
  onNavigateToStudent: () => void;
}

type TeacherTab =
  | 'assignments'
  | 'ai_generator'
  | 'questions'
  | 'classes'
  | 'students'
  | 'reports'
  | 'pronunciation'
  | 'content_audit';

export const TeacherPortalPage: React.FC<TeacherPortalPageProps> = ({ onNavigateToStudent }) => {
  const [currentTeacher, setCurrentTeacher] = useState<TeacherAccount | null>(getCurrentTeacher());
  const [isCheckingSession, setIsCheckingSession] = useState(false);

  // Login Form States
  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  // Local-only teacher recovery banner state (for Super Admin)
  const [unsyncedLocalTeachers, setUnsyncedLocalTeachers] = useState<TeacherAccount[]>([]);
  const [isSyncingLocalTeachers, setIsSyncingLocalTeachers] = useState(false);
  const [isDownloadingDataBackup, setIsDownloadingDataBackup] = useState(false);
  const [isDownloadingSourceBackup, setIsDownloadingSourceBackup] = useState(false);
  const [isDownloadingSourceZipBackup, setIsDownloadingSourceZipBackup] = useState(false);
  const [isDownloadingRulesBackup, setIsDownloadingRulesBackup] = useState(false);
  const [backupStatusMsg, setBackupStatusMsg] = useState('');
  const [localMediaDiag, setLocalMediaDiag] = useState<LocalTeacherMediaDiagnostic | null>(null);
  const [isCheckingLocalMedia, setIsCheckingLocalMedia] = useState(false);
  const [isExportingLocalMedia, setIsExportingLocalMedia] = useState(false);
  const [isCheckingMigration, setIsCheckingMigration] = useState(false);
  const [isMigratingFirestore, setIsMigratingFirestore] = useState(false);
  const [preMigrationAudit, setPreMigrationAudit] = useState<PreMigrationAuditResult | null>(null);
  const [migrationReport, setMigrationReport] = useState<MigrationReconciliationReport | null>(null);
  const [migrationErrorMsg, setMigrationErrorMsg] = useState('');

  // Active Tab
  const [activeTab, setActiveTab] = useState<TeacherTab>('assignments');

  // Refresh trigger
  const [refreshKey, setRefreshKey] = useState(0);
  const triggerRefresh = () => setRefreshKey((prev) => prev + 1);

  // All schools and classes from database
  const allSchools = useMemo(() => {
    return getSchools();
  }, [refreshKey]);

  const allClasses = useMemo(() => {
    return getClasses();
  }, [refreshKey]);

  // Selected School for assignment creation & management
  const [selectedSchoolId, setSelectedSchoolId] = useState<string>(() => {
    const t = getCurrentTeacher();
    if (t?.schoolId && t.schoolId !== 'sch-kd-01' && t.schoolId !== 'sch-lqd-01') return t.schoolId;
    const schools = getSchools();
    if (t?.schoolName) {
      const match = schools.find((s) => s.name.trim().toLowerCase() === t.schoolName.trim().toLowerCase());
      if (match && match.id !== 'sch-kd-01' && match.id !== 'sch-lqd-01') return match.id;
    }
    return schools[0]?.id || 'sch-tdn-01';
  });

  // Current selected school entity
  const currentSchoolEntity = useMemo(() => {
    return allSchools.find((s) => s.id === selectedSchoolId) || allSchools[0];
  }, [allSchools, selectedSchoolId]);

  // ==================== ASSIGNMENT FORM STATE ====================
  const [newTitle, setNewTitle] = useState('');
  const [newSubject, setNewSubject] = useState<Subject>('math');
  const [newSemester, setNewSemester] = useState<Semester>('hk1');
  const [newWeekMode, setNewWeekMode] = useState<WeekFilterMode>('cumulative_to_week');
  const [newCompletedWeek, setNewCompletedWeek] = useState<number>(2);
  const [newGameId, setNewGameId] = useState('math-1');
  const [newClassId, setNewClassId] = useState('');
  const [newLevel, setNewLevel] = useState<DifficultyLevel>(1);
  const [newCount, setNewCount] = useState(5);
  const [newAssignedDate, setNewAssignedDate] = useState<string>(() => getTodayYmdVietnam());
  const [newDueDate, setNewDueDate] = useState('');
  const [newDueTime, setNewDueTime] = useState(''); // '' = mặc định 23:59 giờ Việt Nam
  const [newAllowLateSubmission, setNewAllowLateSubmission] = useState(true);
  const [newInstructions, setNewInstructions] = useState('Các con lắng nghe câu hỏi và làm bài cẩn thận nhé!');
  const [createSuccessMsg, setCreateSuccessMsg] = useState('');
  const [createErrorMsg, setCreateErrorMsg] = useState('');
  const [classFilterInForm, setClassFilterInForm] = useState('');
  const [assignmentSemesterFilter, setAssignmentSemesterFilter] = useState<'all' | Semester>('all');

  const activeAssignWeekFilter: WeekFilterConfig | null =
    newSubject === 'vietnamese' && newSemester === 'hk1' && newWeekMode !== 'all_semester'
      ? { mode: newWeekMode, completedWeek: newCompletedWeek }
      : null;

  // Authorized class entities for the logged in teacher at the selected school
  const authorizedClassEntities = useMemo(() => {
    return getAuthorizedClassEntities(currentTeacher, selectedSchoolId);
  }, [currentTeacher, selectedSchoolId, refreshKey]);

  // Filtered class entities by search in assignment form
  const displayedClassesInForm = useMemo(() => {
    if (!classFilterInForm.trim()) return authorizedClassEntities;
    const q = classFilterInForm.trim().toLowerCase();
    return authorizedClassEntities.filter(
      (c) => c.name.toLowerCase().includes(q) || c.joinCode.toLowerCase().includes(q)
    );
  }, [authorizedClassEntities, classFilterInForm]);

  // Set default classId when authorized classes change
  React.useEffect(() => {
    if (authorizedClassEntities.length > 0) {
      if (!newClassId || !authorizedClassEntities.some((c) => c.id === newClassId)) {
        setNewClassId(authorizedClassEntities[0].id);
      }
    } else {
      setNewClassId('');
    }
  }, [authorizedClassEntities, newClassId]);

  // ==================== SCHOOL & CLASS MANAGEMENT STATES ====================
  const [schoolSearchQuery, setSchoolSearchQuery] = useState('');
  const [classSearchQuery, setClassSearchQuery] = useState('');
  const [showAddSchoolModal, setShowAddSchoolModal] = useState(false);
  const [newSchoolName, setNewSchoolName] = useState('');
  const [newSchoolCode, setNewSchoolCode] = useState('');
  const [newSchoolProvince, setNewSchoolProvince] = useState('Đà Nẵng');
  const [schoolActionMsg, setSchoolActionMsg] = useState('');

  const [showAddClassModal, setShowAddClassModal] = useState(false);
  const [newCustomClassName, setNewCustomClassName] = useState('');
  const [classActionMsg, setClassActionMsg] = useState('');

  // Delete class confirmation states
  const [classToDelete, setClassToDelete] = useState<ClassEntity | null>(null);
  const [deleteUsageResult, setDeleteUsageResult] = useState<ClassUsageCheckResult | null>(null);

  // Xác thực phiên đăng nhập phía máy chủ khi mở cổng giáo viên & dọn lớp dư TDN01LP18
  React.useEffect(() => {
    let active = true;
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
      if (active) setCurrentTeacher(getCurrentTeacher());
    };
    window.addEventListener(AUTH_STATE_CHANGED_EVENT, onAuthChange);

    const res = removeDuplicateClassTDN01LP18();
    if (res.deleted) {
      setClassActionMsg(
        '✓ Đã xác định và xử lý an toàn: Bản ghi lớp dư 1/8 (Mã TDN01LP18, 0 liên kết dữ liệu) đã được xóa. Lớp 1/8 chính thức (Mã TDN108) được bảo vệ nguyên vẹn 100%.'
      );
      triggerRefresh();
      setTimeout(() => setClassActionMsg(''), 8000);
    }

    return () => {
      active = false;
      window.removeEventListener(AUTH_STATE_CHANGED_EVENT, onAuthChange);
    };
  }, []);

  // Teacher deletion modal states
  const [teacherToDelete, setTeacherToDelete] = useState<TeacherAccount | null>(null);
  const [isDeletingTeacher, setIsDeletingTeacher] = useState(false);
  const [deleteTeacherError, setDeleteTeacherError] = useState('');

  // Teacher soft-disable / reactivate modal states (Super Admin only)
  const [teacherStatusTarget, setTeacherStatusTarget] = useState<{
    teacher: TeacherAccount;
    nextStatus: 'inactive' | 'active';
  } | null>(null);
  const [isUpdatingTeacherStatus, setIsUpdatingTeacherStatus] = useState(false);
  const [teacherStatusError, setTeacherStatusError] = useState('');

  // Teacher assignment modal
  const [assigningClass, setAssigningClass] = useState<ClassEntity | null>(null);
  const [selectedTeacherIdsForClass, setSelectedTeacherIdsForClass] = useState<string[]>([]);
  const [isSavingAssignment, setIsSavingAssignment] = useState(false);
  const [assignmentModalError, setAssignmentModalError] = useState('');

  // Author security & password recovery modal states
  const [showAuthorModal, setShowAuthorModal] = useState(false);
  const [authorPasskeyInput, setAuthorPasskeyInput] = useState('');
  const [authorElevateMsg, setAuthorElevateMsg] = useState('');
  const [authorElevateError, setAuthorElevateError] = useState('');
  const [isElevatingAuthor, setIsElevatingAuthor] = useState(false);
  const [authorNewPasskeyInput, setAuthorNewPasskeyInput] = useState('');
  const [currentPasswordInput, setCurrentPasswordInput] = useState('');
  const [newAccountPasswordInput, setNewAccountPasswordInput] = useState('');
  const [confirmNewPasswordInput, setConfirmNewPasswordInput] = useState('');
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);

  // Teacher management states
  const [showAddTeacherModal, setShowAddTeacherModal] = useState(false);
  const [teacherSearchQuery, setTeacherSearchQuery] = useState('');
  const [newTeacherFullName, setNewTeacherFullName] = useState('');
  const [newTeacherUsername, setNewTeacherUsername] = useState('');
  const [newTeacherEmail, setNewTeacherEmail] = useState('');
  const [newTeacherSchoolId, setNewTeacherSchoolId] = useState('');
  const [newTeacherRole, setNewTeacherRole] = useState<UserRole>('giao_vien');
  const [newTeacherStatus, setNewTeacherStatus] = useState<'active' | 'pending'>('active');
  const [newTeacherAuthMethod, setNewTeacherAuthMethod] = useState<'invite' | 'password'>('invite');
  const [newTeacherCustomPassword, setNewTeacherCustomPassword] = useState('');
  const [newTeacherSelectedClassIds, setNewTeacherSelectedClassIds] = useState<string[]>([]);
  const [teacherActionMsg, setTeacherActionMsg] = useState('');

  // Validation & Submission States for "TẠO GIÁO VIÊN"
  const [teacherFieldErrors, setTeacherFieldErrors] = useState<Record<string, string>>({});
  const [teacherGeneralError, setTeacherGeneralError] = useState('');
  const [isSubmittingTeacher, setIsSubmittingTeacher] = useState(false);
  const [teacherSubmitSuccessData, setTeacherSubmitSuccessData] = useState<{
    message: string;
    teacher: TeacherAccount;
    activationCode?: string;
  } | null>(null);
  const [hasCopiedCredentials, setHasCopiedCredentials] = useState(false);

  // All teachers list
  const allTeachers = useMemo(() => {
    return getTeacherAccounts();
  }, [refreshKey]);

  // Filtered assignments belonging to teacher's school & classes
  const teacherAssignments = useMemo(() => {
    if (!currentTeacher) return [];
    const all = getAssignments();
    if (currentTeacher.role === 'quan_tri_chinh') return all;

    return all.filter((a) => {
      // Check school match
      const schoolMatches = a.schoolId
        ? a.schoolId === currentTeacher.schoolId
        : a.schoolName.trim().toLowerCase() === currentTeacher.schoolName.trim().toLowerCase();
      if (!schoolMatches) return false;

      if (currentTeacher.role === 'quan_tri_truong') return true;

      // Check class match by ID or Name
      const classMatchesById = a.classId && currentTeacher.assignedClassIds?.includes(a.classId);
      const classMatchesByName = currentTeacher.assignedClasses.map((c) => c.toLowerCase()).includes(a.className.toLowerCase());
      return classMatchesById || classMatchesByName;
    });
  }, [currentTeacher, refreshKey]);

  // Submissions for teacher's school & classes
  const allSubmissions = useMemo(() => {
    return getAssignmentSubmissions();
  }, [refreshKey]);

  // Results for teacher's school & classes
  const teacherGameResults = useMemo(() => {
    if (!currentTeacher) return [];
    const all = getAllGameResults();
    if (currentTeacher.role === 'quan_tri_chinh') return all;

    return all.filter((r) => {
      const schoolMatches = r.schoolId
        ? r.schoolId === currentTeacher.schoolId
        : r.schoolName.trim().toLowerCase() === currentTeacher.schoolName.trim().toLowerCase();
      if (!schoolMatches) return false;

      if (currentTeacher.role === 'quan_tri_truong') return true;
      return currentTeacher.assignedClasses.map((c) => c.toLowerCase()).includes(r.className.toLowerCase());
    });
  }, [currentTeacher, refreshKey]);

  // ==================== AUTH HANDLERS ====================
  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setIsLoggingIn(true);
    const res = await loginTeacherWithServer(usernameInput, passwordInput);
    setIsLoggingIn(false);

    if (res.success && res.teacher) {
      setCurrentTeacher(res.teacher);
      setPasswordInput('');
      sound.playCorrect();
      if (res.teacher.assignedClassIds && res.teacher.assignedClassIds.length > 0) {
        setNewClassId(res.teacher.assignedClassIds[0]);
      }
      triggerRefresh();
    } else {
      setLoginError(res.error || 'Đăng nhập không thành công.');
      sound.playTryAgain();
    }
  };

  const handleGoogleLogin = async () => {
    setLoginError('');
    setIsGoogleLoading(true);
    const res = await loginWithGoogleOAuth();
    setIsGoogleLoading(false);

    if (res.success && res.teacher) {
      setCurrentTeacher(res.teacher);
      sound.playCorrect();
      if (res.teacher.assignedClassIds && res.teacher.assignedClassIds.length > 0) {
        setNewClassId(res.teacher.assignedClassIds[0]);
      }
      triggerRefresh();
    } else {
      setLoginError(res.error || 'Đăng nhập Google không thành công.');
      sound.playTryAgain();
    }
  };

  const handleLogout = async () => {
    await logoutTeacherFromServer();
    setCurrentTeacher(null);
    setUsernameInput('');
    setPasswordInput('');
    setLoginError('');
    setUnsyncedLocalTeachers([]);
    sound.playPop();
  };

  const handleSyncLocalTeachers = async () => {
    if (unsyncedLocalTeachers.length === 0) return;
    setIsSyncingLocalTeachers(true);
    const res = await syncLocalTeachersToServer(unsyncedLocalTeachers);
    setIsSyncingLocalTeachers(false);

    if (res.success) {
      setUnsyncedLocalTeachers([]);
      setTeacherActionMsg(
        `✓ Đã đồng bộ an toàn ${res.syncedCount} tài khoản giáo viên cục bộ lên cơ sở dữ liệu máy chủ.`
      );
      sound.playCorrect();
      triggerRefresh();
      setTimeout(() => setTeacherActionMsg(''), 7000);
    } else {
      setTeacherActionMsg(res.error || 'Không thể đồng bộ giáo viên lên máy chủ.');
      sound.playTryAgain();
    }
  };

  const handleDownloadDataBackup = async () => {
    setIsDownloadingDataBackup(true);
    setBackupStatusMsg('');
    try {
      const summary = await downloadIndependentDataBackup();
      const inactiveNote =
        summary.inactiveTeachersPreserved.length > 0
          ? ` | Đã bảo toàn trạng thái ngừng hoạt động: ${summary.inactiveTeachersPreserved.join(', ')}`
          : '';
      const sourceLabel =
        summary.source === 'firestore_direct'
          ? 'Firestore trực tiếp (12 bảng)'
          : summary.source === 'firestore_and_server'
            ? 'Firestore trực tiếp + máy chủ'
            : 'Nguồn dự phòng';
      setBackupStatusMsg(
        `✓ Đã tải "${summary.fileName}" từ ${sourceLabel} (${summary.mergedCounts.schools} trường, ${summary.mergedCounts.classes} lớp, ${summary.mergedCounts.teachers} giáo viên, ${summary.mergedCounts.teacherAccess} phân quyền, ${summary.mergedCounts.students} học sinh, ${summary.mergedCounts.studentAdaptive} tiến độ thích ứng, ${summary.mergedCounts.assignments} bài giao, ${summary.mergedCounts.submissions} bài nộp, ${summary.mergedCounts.results} kết quả, ${summary.mergedCounts.customQuestions} câu hỏi tự tạo, ${summary.mergedCounts.questionOverrides} ghi đè câu hỏi${inactiveNote}). SHA-256: ${summary.integritySha256.slice(0, 16)}...`
      );
      sound.playCorrect();
    } catch (err: any) {
      setBackupStatusMsg(err?.message || 'Không thể tải bản sao lưu dữ liệu.');
      sound.playTryAgain();
    } finally {
      setIsDownloadingDataBackup(false);
    }
  };

  const handleCheckLocalMediaAssets = async () => {
    setIsCheckingLocalMedia(true);
    try {
      const diag = await inspectLocalTeacherMediaAssets();
      setLocalMediaDiag(diag);
      sound.playPop();
    } finally {
      setIsCheckingLocalMedia(false);
    }
  };

  const handleExportLocalMediaAssets = async () => {
    setIsExportingLocalMedia(true);
    try {
      const res = await exportLocalTeacherMediaJson();
      setBackupStatusMsg(
        `✓ Đã xuất sao lưu media cục bộ "${res.fileName}" (${res.hasCustomFont ? 'có phông chữ riêng' : 'không có phông chữ riêng'}, ${res.clipCount} bản ghi âm cục bộ).`
      );
      sound.playCorrect();
    } catch (err: any) {
      setBackupStatusMsg(err?.message || 'Không thể xuất dữ liệu media cục bộ.');
      sound.playTryAgain();
    } finally {
      setIsExportingLocalMedia(false);
    }
  };

  const handleDownloadSourceBackup = async () => {
    setIsDownloadingSourceBackup(true);
    setBackupStatusMsg('');
    try {
      const result = await downloadIndependentSourceBackup();
      const sizeKb = Math.max(1, Math.round(result.sizeBytes / 1024));
      setBackupStatusMsg(
        `✓ Đã tải bản sao lưu mã nguồn "${result.fileName}" (${sizeKb} KB, sạch sẵn sàng đưa lên GitHub/Vercel, không chứa mật khẩu, mã PIN hay khóa bí mật).`
      );
      sound.playCorrect();
    } catch (err: any) {
      setBackupStatusMsg(err?.message || 'Không thể tải bản sao lưu mã nguồn.');
      sound.playTryAgain();
    } finally {
      setIsDownloadingSourceBackup(false);
    }
  };

  const handleDownloadSourceZipBackup = async () => {
    setIsDownloadingSourceZipBackup(true);
    setBackupStatusMsg('');
    try {
      const result = await downloadIndependentSourceZipBackup();
      const sizeKb = Math.max(1, Math.round(result.sizeBytes / 1024));
      setBackupStatusMsg(
        `✓ Đã tải bản sao lưu mã nguồn ZIP "${result.fileName}" (${sizeKb} KB, sạch sẵn sàng đưa lên GitHub/Vercel, không chứa mật khẩu, mã PIN hay khóa bí mật).`
      );
      sound.playCorrect();
    } catch (err: any) {
      setBackupStatusMsg(err?.message || 'Không thể tải bản sao lưu mã nguồn ZIP.');
      sound.playTryAgain();
    } finally {
      setIsDownloadingSourceZipBackup(false);
    }
  };

  const handleDownloadRulesBackup = async () => {
    setIsDownloadingRulesBackup(true);
    setBackupStatusMsg('');
    try {
      const result = await downloadFirestoreRulesBackup();
      const sizeKb = Math.max(1, Math.round(result.sizeBytes / 1024));
      setBackupStatusMsg(
        `✓ Đã tải quy tắc bảo mật Firestore mới nhất "${result.fileName}" (${sizeKb} KB). SHA-256: ${result.sha256.slice(0, 16)}...`
      );
      sound.playCorrect();
    } catch (err: any) {
      setBackupStatusMsg(err?.message || 'Không thể tải tệp quy tắc bảo mật Firestore.');
      sound.playTryAgain();
    } finally {
      setIsDownloadingRulesBackup(false);
    }
  };

  const handleCheckPreMigrationAudit = async () => {
    setIsCheckingMigration(true);
    setMigrationErrorMsg('');
    try {
      const audit = await collectPreMigrationAudit();
      setPreMigrationAudit(audit);
      sound.playPop();
    } catch (err: any) {
      setMigrationErrorMsg(err?.message || 'Không thể kiểm tra dữ liệu trước khi chuyển.');
      sound.playTryAgain();
    } finally {
      setIsCheckingMigration(false);
    }
  };

  const handleRunFirestoreMigration = async () => {
    setIsMigratingFirestore(true);
    setMigrationErrorMsg('');
    try {
      const report = await runControlledFirestoreMigration();
      setMigrationReport(report);
      const updatedAudit = await collectPreMigrationAudit();
      setPreMigrationAudit(updatedAudit);
      if (report.success) {
        sound.playCorrect();
        triggerRefresh();
      } else {
        sound.playTryAgain();
      }
    } catch (err: any) {
      setMigrationErrorMsg(err?.message || 'Không thể chuyển dữ liệu lên Firestore.');
      sound.playTryAgain();
    } finally {
      setIsMigratingFirestore(false);
    }
  };

  // Đồng bộ trường, lớp, giáo viên, bài cô giao & bài nộp từ server khi đăng nhập hoặc chuyển tab
  React.useEffect(() => {
    if (!currentTeacher) {
      setUnsyncedLocalTeachers([]);
      return;
    }
    let active = true;
    const schoolFilter = currentTeacher.role === 'quan_tri_chinh' ? undefined : currentTeacher.schoolId;
    Promise.all([
      fetchOnlineSchools(),
      fetchOnlineClasses(schoolFilter),
      fetchOnlineTeachers(schoolFilter),
      fetchOnlineAssignments({ schoolId: schoolFilter }),
      fetchOnlineSubmissions({ schoolId: schoolFilter }),
    ])
      .then(([, , serverTeachers]) => {
        if (!active) return;
        if (Array.isArray(serverTeachers) && serverTeachers.length > 0) {
          const unsynced =
            currentTeacher.role === 'quan_tri_chinh'
              ? findUnsyncedLocalTeachers(serverTeachers)
              : [];
          setUnsyncedLocalTeachers(unsynced);
          const mergedMap = new Map<string, TeacherAccount>();
          serverTeachers.forEach((t) => mergedMap.set(t.id, t));
          unsynced.forEach((t) => {
            if (!mergedMap.has(t.id)) mergedMap.set(t.id, t);
          });
          replaceTeacherAccountsCache(Array.from(mergedMap.values()));
        }
        setRefreshKey((prev) => prev + 1);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [currentTeacher?.id, currentTeacher?.role, activeTab]);

  // ==================== CREATE ASSIGNMENT HANDLER ====================
  const handleCreateAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentTeacher) return;
    setCreateErrorMsg('');
    setCreateSuccessMsg('');

    if (!newTitle.trim()) {
      setCreateErrorMsg('Vui lòng nhập tiêu đề bài tập.');
      sound.playTryAgain();
      return;
    }
    if (!newClassId) {
      setCreateErrorMsg('Vui lòng chọn lớp được giao.');
      sound.playTryAgain();
      return;
    }

    const targetClass = authorizedClassEntities.find((c) => c.id === newClassId);
    if (!targetClass) {
      setCreateErrorMsg('Không tìm thấy lớp học được chọn hoặc thầy/cô chưa có quyền giao bài cho lớp này.');
      sound.playTryAgain();
      return;
    }

    const todayVietnamYmd = getTodayYmdVietnam();
    const dateValidation = validateAssignmentDatesVietnam({
      assignedDateYmd: newAssignedDate,
      dueDateYmd: newDueDate,
      dueTimeHm: newDueTime,
    });
    if (!dateValidation.valid) {
      setCreateErrorMsg(dateValidation.error || 'Ngày giao bài hoặc hạn nộp chưa hợp lệ.');
      sound.playTryAgain();
      return;
    }

    const targetSchool = currentSchoolEntity || {
      id: targetClass.schoolId,
      name: targetClass.schoolName,
    };

    const questionSelection = selectQuestionIdsForAssignment(
      newGameId,
      newCount,
      newLevel,
      newSemester,
      activeAssignWeekFilter
    );
    if (!questionSelection.success) {
      setCreateErrorMsg(
        questionSelection.error ||
          `Không đủ ${newCount} câu hỏi đã duyệt thuộc ${newSemester === 'hk1' ? 'Học kì I' : 'Học kì II'} cho trò chơi này (hiện có ${questionSelection.availableCount} câu).`
      );
      sound.playTryAgain();
      return;
    }

    const gameDef = ALL_GAMES.find((g) => g.id === newGameId);
    const assignedDatePrefix =
      dateValidation.assignedDateYmd !== todayVietnamYmd
        ? `[Ngày giao: ${formatDateVi(dateValidation.assignedDateYmd)}] `
        : '';
    const weekScopePrefix =
      newSubject === 'vietnamese' && newSemester === 'hk1'
        ? `[Phạm vi: ${getWeekFilterSummaryLabel(
            { mode: newWeekMode, completedWeek: newCompletedWeek },
            'hk1'
          )}] `
        : activeAssignWeekFilter && isWeekFilterActive(activeAssignWeekFilter)
        ? `[Phạm vi: ${getWeekFilterSummaryLabel(activeAssignWeekFilter, 'hk1')}] `
        : '';
    const finalInstructions = `${assignedDatePrefix}${weekScopePrefix}${newInstructions.trim()}`.trim();

    const newAssignment: AssignmentItem = {
      id: `assign-${Date.now()}`,
      teacherId: currentTeacher.id,
      teacherName: currentTeacher.fullName,
      schoolId: targetSchool.id,
      schoolName: targetSchool.name,
      classId: targetClass.id,
      className: targetClass.name,
      title: newTitle.trim(),
      subject: newSubject,
      gameId: newGameId,
      gameName: gameDef ? getGameNameForSemester(gameDef, newSemester) : 'Trò chơi tương tác',
      level: newLevel,
      questionCount: newCount,
      questionIds: questionSelection.questionIds,
      instructions: finalInstructions,
      createdAt: new Date().toISOString(),
      dueDate: dateValidation.dueDateStorage,
      allowLateSubmission: newAllowLateSubmission,
      status: 'active',
    };

    saveAssignment(newAssignment);
    sound.playCorrect();
    setCreateSuccessMsg(
      `Đã giao bài tập (${newCount} câu hỏi) thành công cho Lớp ${targetClass.name} – ${targetSchool.name}!`
    );
    setNewTitle('');
    setNewAssignedDate(getTodayYmdVietnam());
    setNewDueDate('');
    setNewDueTime('');
    triggerRefresh();

    setTimeout(() => {
      setCreateSuccessMsg('');
    }, 5000);
  };

  const handleDeleteAssignment = (id: string) => {
    if (confirm('Bạn có chắc chắn muốn xóa bài tập này không?')) {
      deleteAssignment(id);
      sound.playPop();
      triggerRefresh();
    }
  };

  // ==================== SCHOOL & CLASS ACTIONS ====================
  const handleAddSchoolSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSchoolName.trim()) return;

    const rawCode = newSchoolCode.trim().toUpperCase() || `SCH-${Date.now().toString().slice(-4)}`;
    const newSchool: SchoolEntity = {
      id: `sch-${Date.now()}`,
      code: rawCode,
      name: newSchoolName.trim(),
      province: newSchoolProvince.trim() || 'Đà Nẵng',
      academicYear: '2025-2026',
      createdAt: new Date().toISOString(),
    };

    const res = await saveSchoolOnline(newSchool);
    if (!res.success) {
      setSchoolActionMsg(res.error || 'Không thể thêm trường học.');
      sound.playTryAgain();
      return;
    }

    const savedSchool = res.school || newSchool;
    setSelectedSchoolId(savedSchool.id);
    setShowAddSchoolModal(false);
    setNewSchoolName('');
    setNewSchoolCode('');
    setSchoolActionMsg(`Đã thêm thành công trường: ${savedSchool.name}`);
    sound.playCorrect();
    triggerRefresh();

    setTimeout(() => setSchoolActionMsg(''), 4000);
  };

  const handleDeleteSchool = async (school: SchoolEntity, e: React.MouseEvent) => {
    e.stopPropagation();
    if (school.id === 'sch-tdn-01' || school.code === 'TDN-01') {
      setSchoolActionMsg('Trường Tiểu học Trần Đại Nghĩa là trường chính thức của dự án và tác giả Sáng kiến, được bảo vệ không thể xóa.');
      sound.playTryAgain();
      return;
    }

    if (
      confirm(
        `Thầy/Cô có chắc chắn muốn xóa trường "${school.name}" (Mã: ${school.code}) không?\n\nToàn bộ các lớp trực thuộc trường này sẽ được dọn dẹp. Dữ liệu của Trường Tiểu học Trần Đại Nghĩa và các trường khác được bảo toàn tuyệt đối.`
      )
    ) {
      const res = await deleteSchoolOnline(school.id);
      if (res.success) {
        sound.playPop();
        setSchoolActionMsg(res.message || `Đã xóa trường ${school.name}`);
        if (selectedSchoolId === school.id) {
          setSelectedSchoolId('sch-tdn-01');
        }
        triggerRefresh();
        setTimeout(() => setSchoolActionMsg(''), 5000);
      } else {
        setSchoolActionMsg(res.error || 'Không thể xóa trường học.');
        sound.playTryAgain();
      }
    }
  };

  const handleBatchCreate26ForCurrentSchool = async () => {
    if (!currentSchoolEntity) return;
    const res = await batchCreate26ClassesOnline(currentSchoolEntity);
    if (!res.success) {
      setClassActionMsg(res.error || 'Không thể tạo hàng loạt 26 lớp.');
      sound.playTryAgain();
      return;
    }
    sound.playCorrect();
    setClassActionMsg(`⚡ ${res.count > 0 ? `Đã tạo nhanh ${res.count} lớp (1/1 đến 1/26)` : 'Các lớp 1/1 đến 1/26 đã tồn tại đầy đủ'} cho ${currentSchoolEntity.name}!`);
    triggerRefresh();

    setTimeout(() => setClassActionMsg(''), 5000);
  };

  const handleAddCustomClassSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCustomClassName.trim() || !currentSchoolEntity) return;

    const cleanName = newCustomClassName.trim().toUpperCase();
    const existingClasses = getClasses(currentSchoolEntity.id);
    const dup = existingClasses.find(
      (c) => normalizeClassName(c.name) === normalizeClassName(cleanName)
    );
    if (dup) {
      setClassActionMsg(`Trường này đã có lớp "${dup.name}" (Mã lớp: ${dup.joinCode}). Không thể tạo lớp trùng tên!`);
      sound.playTryAgain();
      return;
    }

    const cleanPrefix = currentSchoolEntity.code.replace(/[^A-Z0-9]/g, '');
    const cleanClassCode = `${cleanPrefix}${cleanName.replace(/[^A-Z0-9]/g, '')}`;

    const newClass: ClassEntity = {
      id: `cls-${cleanPrefix.toLowerCase()}-${cleanName.toLowerCase().replace(/[^a-z0-9]/g, '')}-${Date.now().toString().slice(-4)}`,
      schoolId: currentSchoolEntity.id,
      schoolName: currentSchoolEntity.name,
      name: cleanName,
      academicYear: currentSchoolEntity.academicYear || '2025-2026',
      joinCode: cleanClassCode,
      teacherIds: [],
      studentCount: 30,
      createdAt: new Date().toISOString(),
    };

    const saveRes = await saveClassOnline(newClass);
    if (!saveRes.success) {
      setClassActionMsg(saveRes.error || 'Không thể tạo lớp học.');
      sound.playTryAgain();
      return;
    }

    setShowAddClassModal(false);
    setNewCustomClassName('');
    setClassActionMsg(`Đã tạo lớp tùy chỉnh "${cleanName}" (Mã: ${cleanClassCode}) thành công!`);
    sound.playCorrect();
    triggerRefresh();

    setTimeout(() => setClassActionMsg(''), 4000);
  };

  const handleCheckAndCleanTDN01LP18 = () => {
    const res = removeDuplicateClassTDN01LP18();
    if (res.deleted) {
      sound.playCorrect();
      setClassActionMsg(res.message);
      triggerRefresh();
    } else {
      sound.playPop();
      setClassActionMsg(res.message);
    }
    setTimeout(() => setClassActionMsg(''), 6000);
  };

  const handleRequestDeleteClass = (cls: ClassEntity) => {
    const usage = checkClassUsage(cls.id);
    setClassToDelete(cls);
    setDeleteUsageResult(usage);
  };

  const handleConfirmDeleteClass = async () => {
    if (!classToDelete) return;
    const res = await deleteClassOnline(classToDelete.id);
    if (res.success) {
      sound.playCorrect();
      setClassActionMsg(res.message || `Đã xóa an toàn lớp ${classToDelete.name}.`);
      triggerRefresh();
      setClassToDelete(null);
      setDeleteUsageResult(null);
      setTimeout(() => setClassActionMsg(''), 5000);
    } else {
      sound.playTryAgain();
      setClassActionMsg(res.error || 'Không thể xóa lớp này.');
    }
  };

  const handleOpenAssignModal = (cls: ClassEntity) => {
    setAssigningClass(cls);
    setAssignmentModalError('');

    // Pre-populate with currently assigned teachers
    const currentTeachersList = getTeacherAccounts();
    const cleanClassName = normalizeClassName(cls.name);

    const initialIds = currentTeachersList
      .filter((t) => {
        // 1. Explicitly in class teacherIds
        if (cls.teacherIds && cls.teacherIds.includes(t.id)) return true;
        // 2. Class ID in teacher's assignedClassIds
        if (t.assignedClassIds && t.assignedClassIds.includes(cls.id)) return true;
        // 3. Class name in teacher's assignedClasses for the same school
        const schoolMatches = t.schoolId
          ? t.schoolId === cls.schoolId
          : t.schoolName?.trim().toLowerCase() === cls.schoolName?.trim().toLowerCase();
        const nameMatches = t.assignedClasses?.some(
          (cName) => normalizeClassName(cName) === cleanClassName
        );
        return schoolMatches && nameMatches;
      })
      .map((t) => t.id);

    setSelectedTeacherIdsForClass(initialIds);
  };

  const handleSaveTeacherAssignment = async () => {
    if (!assigningClass) return;
    setIsSavingAssignment(true);
    setAssignmentModalError('');

    try {
      const updatedTeacherIds = [...selectedTeacherIdsForClass];
      const cleanClassName = normalizeClassName(assigningClass.name);

      // 1. Update class in client storage
      assignTeachersToClass(assigningClass.id, updatedTeacherIds);

      // 2. Synchronize all teacher accounts in client storage
      const teachers = getTeacherAccounts();
      teachers.forEach((t) => {
        const isAssigned = updatedTeacherIds.includes(t.id);
        if (isAssigned) {
          if (!t.assignedClassIds) t.assignedClassIds = [];
          if (!t.assignedClassIds.includes(assigningClass.id)) {
            t.assignedClassIds.push(assigningClass.id);
          }
          if (!t.assignedClasses) t.assignedClasses = [];
          if (!t.assignedClasses.some((c) => normalizeClassName(c) === cleanClassName)) {
            t.assignedClasses.push(assigningClass.name);
          }
        } else {
          // UNASSIGN / REVOKE: Unconditionally clean up class from teacher account
          if (t.assignedClassIds) {
            t.assignedClassIds = t.assignedClassIds.filter(
              (cid) => cid !== assigningClass.id && cid !== assigningClass.joinCode
            );
          }
          if (t.assignedClasses) {
            t.assignedClasses = t.assignedClasses.filter(
              (cName) => normalizeClassName(cName) !== cleanClassName && cName !== assigningClass.name
            );
          }
        }
        saveTeacherAccount(t);
      });

      // 3. Refresh current teacher session if impacted
      if (currentTeacher) {
        const updatedSelf = teachers.find((t) => t.id === currentTeacher.id);
        if (updatedSelf) {
          setCurrentTeacher(updatedSelf);
        }
      }

      // 4. Sync to server backend API with verified session token
      const response = await fetch(`/api/classes/${encodeURIComponent(assigningClass.id)}/teachers`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...getAuthHeaders(),
        },
        credentials: 'include',
        body: JSON.stringify({
          teacherIds: updatedTeacherIds,
          schoolId: assigningClass.schoolId,
          className: assigningClass.name,
        }),
      });

      const resData = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(resData?.error || 'Máy chủ phản hồi lỗi khi lưu phân công.');
      }

      // 5. Success feedback
      sound.playCorrect();
      triggerRefresh();
      setAssigningClass(null);

      const msg = updatedTeacherIds.length > 0
        ? `✓ Đã cập nhật phân công cho lớp ${assigningClass.name}: ${updatedTeacherIds.length} giáo viên phụ trách.`
        : `✓ Đã hủy toàn bộ phân công giáo viên cho lớp ${assigningClass.name}. Lớp hiện chưa có GV phụ trách.`;

      setClassActionMsg(msg);
      setTimeout(() => setClassActionMsg(''), 6000);
    } catch (err: any) {
      sound.playTryAgain();
      setAssignmentModalError(err.message || 'Lỗi khi lưu phân công giáo viên.');
    } finally {
      setIsSavingAssignment(false);
    }
  };

  // Delete Teacher Handler (Server RBAC verified first, then clean local cache)
  const handleConfirmDeleteTeacher = async () => {
    if (!teacherToDelete) return;
    setIsDeletingTeacher(true);
    setDeleteTeacherError('');

    try {
      const response = await fetch(`/api/teachers/${encodeURIComponent(teacherToDelete.id)}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          ...getAuthHeaders(),
        },
        credentials: 'include',
      });

      const data = await response.json().catch(() => null);
      if (!response.ok) {
        throw new Error(data?.error || 'Máy chủ phản hồi lỗi khi xóa tài khoản.');
      }

      deleteTeacherAccount(teacherToDelete.id);
      sound.playCorrect();
      setTeacherActionMsg(
        `✓ Đã xóa vĩnh viễn tài khoản "${teacherToDelete.fullName}" (@${teacherToDelete.username}) khỏi hệ thống và thu hồi toàn bộ phân công lớp.`
      );
      triggerRefresh();
      setTeacherToDelete(null);
      setTimeout(() => setTeacherActionMsg(''), 6000);
    } catch (err: any) {
      sound.playTryAgain();
      setDeleteTeacherError(err.message || 'Lỗi khi xóa tài khoản giáo viên.');
    } finally {
      setIsDeletingTeacher(false);
    }
  };

  // Soft-Disable or Reactivate Teacher Handler (Strictly Super Admin quan_tri_chinh on server)
  const handleConfirmToggleTeacherStatus = async () => {
    if (!teacherStatusTarget) return;
    setIsUpdatingTeacherStatus(true);
    setTeacherStatusError('');

    try {
      const targetTeacher = teacherStatusTarget.teacher;
      const result = await setTeacherAccountStatusOnServer(
        targetTeacher.id,
        teacherStatusTarget.nextStatus,
        teacherStatusTarget.nextStatus === 'inactive' ? targetTeacher : undefined
      );
      if (!result.success) {
        throw new Error(result.error || 'Không thể cập nhật trạng thái tài khoản.');
      }

      if (teacherStatusTarget.nextStatus === 'inactive') {
        const targetEmail = targetTeacher.email?.trim().toLowerCase();
        setUnsyncedLocalTeachers((prev) =>
          prev.filter(
            (t) =>
              t.id !== targetTeacher.id &&
              t.username.toLowerCase() !== targetTeacher.username.toLowerCase() &&
              (!targetEmail || t.email?.trim().toLowerCase() !== targetEmail)
          )
        );
      }

      sound.playCorrect();
      setTeacherActionMsg(
        result.message ||
          (teacherStatusTarget.nextStatus === 'inactive'
            ? `✓ Đã chuyển tài khoản "${targetTeacher.fullName}" sang trạng thái ngừng hoạt động.`
            : `✓ Đã kích hoạt lại tài khoản "${targetTeacher.fullName}".`)
      );
      triggerRefresh();
      setTeacherStatusTarget(null);
      setTimeout(() => setTeacherActionMsg(''), 7000);
    } catch (err: any) {
      sound.playTryAgain();
      setTeacherStatusError(err.message || 'Lỗi khi cập nhật trạng thái tài khoản.');
    } finally {
      setIsUpdatingTeacherStatus(false);
    }
  };

  // Google Owner Verification Handler (Checks server-verified Google OAuth session)
  const handleVerifyOwnerWithGoogle = async () => {
    if (!currentTeacher) return;
    setIsElevatingAuthor(true);
    setAuthorElevateError('');
    setAuthorElevateMsg('');

    try {
      let res = await verifyOwnerWithGoogleSession();
      if (!res.success) {
        const googleLogin = await loginWithGoogleOAuth();
        if (googleLogin.success) {
          res = await verifyOwnerWithGoogleSession();
        } else {
          setAuthorElevateError(googleLogin.error || res.message);
          sound.playTryAgain();
          return;
        }
      }

      if (res.success && res.updatedTeacher) {
        setCurrentTeacher(res.updatedTeacher);
        setAuthorElevateMsg(res.message);
        sound.playCorrect();
        triggerRefresh();
      } else {
        setAuthorElevateError(res.message);
        sound.playTryAgain();
      }
    } catch {
      setAuthorElevateError('Lỗi kết nối xác thực chủ sở hữu với Google.');
      sound.playTryAgain();
    } finally {
      setIsElevatingAuthor(false);
    }
  };

  // Password Change / Recovery Handler (Does not modify Passkey)
  const handleChangePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthorElevateError('');
    setAuthorElevateMsg('');

    const cleanNew = newAccountPasswordInput.trim();
    if (cleanNew.length < 6) {
      setAuthorElevateError('Mật khẩu mới phải có ít nhất 6 ký tự.');
      sound.playTryAgain();
      return;
    }
    if (cleanNew !== confirmNewPasswordInput.trim()) {
      setAuthorElevateError('Mật khẩu nhập lại chưa khớp.');
      sound.playTryAgain();
      return;
    }

    setIsUpdatingPassword(true);
    const res = await changeTeacherPasswordOnServer({
      currentPassword: getAuthMethod() === 'google' ? undefined : currentPasswordInput,
      newPassword: cleanNew,
    });
    setIsUpdatingPassword(false);

    if (res.success) {
      if (res.teacher) setCurrentTeacher(res.teacher);
      setCurrentPasswordInput('');
      setNewAccountPasswordInput('');
      setConfirmNewPasswordInput('');
      setAuthorElevateMsg(res.message || 'Đã cập nhật mật khẩu đăng nhập an toàn!');
      sound.playCorrect();
    } else {
      setAuthorElevateError(res.error || 'Không thể cập nhật mật khẩu.');
      sound.playTryAgain();
    }
  };

  // Author Passkey Handler (Server-verified SHA-256 + Authenticated Owner Session)
  const handleElevateAuthorSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthorElevateError('');
    setAuthorElevateMsg('');
    if (!currentTeacher) return;
    setIsElevatingAuthor(true);

    try {
      const res = await elevateAuthorToSuperAdmin(
        currentTeacher,
        authorPasskeyInput,
        authorNewPasskeyInput
      );
      if (res.success && res.updatedTeacher) {
        setCurrentTeacher(res.updatedTeacher);
        setAuthorElevateMsg(res.message);
        setAuthorPasskeyInput('');
        setAuthorNewPasskeyInput('');
        sound.playCorrect();
        triggerRefresh();
      } else {
        setAuthorElevateError(res.message);
        sound.playTryAgain();
      }
    } catch {
      setAuthorElevateError('Quá trình xác thực gặp trục trặc kỹ thuật. Vui lòng thử lại.');
      sound.playTryAgain();
    } finally {
      setIsElevatingAuthor(false);
    }
  };

  const scrollToTeacherField = (fieldId: string) => {
    setTimeout(() => {
      const el = document.getElementById(fieldId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        const input = el.querySelector('input, select');
        if (input && 'focus' in input) {
          (input as HTMLElement).focus();
        }
      }
    }, 50);
  };

  const handleResetTeacherForm = () => {
    setNewTeacherFullName('');
    setNewTeacherUsername('');
    setNewTeacherEmail('');
    setNewTeacherRole('giao_vien');
    setNewTeacherStatus('active');
    setNewTeacherAuthMethod('invite');
    setNewTeacherCustomPassword('');
    setNewTeacherSelectedClassIds([]);
    setTeacherFieldErrors({});
    setTeacherGeneralError('');
    setTeacherSubmitSuccessData(null);
    setHasCopiedCredentials(false);
  };

  // Add new teacher handler with server validation and robust feedback
  const handleAddTeacherSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTeacherFieldErrors({});
    setTeacherGeneralError('');
    setTeacherSubmitSuccessData(null);

    const errors: Record<string, string> = {};

    // 1. Validate full name (required, >= 3 chars)
    const cleanFullName = newTeacherFullName.trim();
    if (!cleanFullName) {
      errors.fullName = 'Vui lòng nhập Họ và tên giáo viên.';
    } else if (cleanFullName.length < 3) {
      errors.fullName = 'Họ và tên giáo viên phải có ít nhất 3 ký tự.';
    }

    // 2. Validate username (required, >= 3 chars, valid chars)
    const cleanUsername = newTeacherUsername.trim().toLowerCase();
    if (!cleanUsername) {
      errors.username = 'Vui lòng nhập Tên đăng nhập.';
    } else if (cleanUsername.length < 3) {
      errors.username = 'Tên đăng nhập phải có ít nhất 3 ký tự.';
    } else if (!/^[a-z0-9._-]+$/.test(cleanUsername)) {
      errors.username = 'Tên đăng nhập chỉ được chứa chữ thường không dấu, số, dấu chấm (.), gạch dưới (_) hoặc gạch ngang (-).';
    }

    // 3. Validate email (required, valid format)
    const cleanEmail = newTeacherEmail.trim().toLowerCase();
    if (!cleanEmail) {
      errors.email = 'Vui lòng nhập email giáo viên để nhận thông tin tài khoản và kích hoạt.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      errors.email = 'Địa chỉ email không đúng định dạng (Ví dụ: lemai@gmail.com).';
    }

    // 4. Validate school
    const targetSchoolId = newTeacherSchoolId || selectedSchoolId;
    const targetSchool = allSchools.find((s) => s.id === targetSchoolId) || currentSchoolEntity;
    if (!targetSchool) {
      errors.schoolId = 'Vui lòng chọn trường tiểu học tương ứng.';
    }

    // 5. Validate assigned classes (if role is giao_vien, must have at least 1 class)
    if (newTeacherRole === 'giao_vien' && newTeacherSelectedClassIds.length === 0) {
      errors.classes = 'Vui lòng tích chọn ít nhất 1 lớp học phụ trách cho Giáo viên bộ môn.';
    }

    // 6. Validate password if password method chosen
    if (newTeacherAuthMethod === 'password') {
      const cleanPass = newTeacherCustomPassword.trim();
      if (!cleanPass) {
        errors.password = 'Vui lòng nhập mật khẩu riêng ban đầu cho giáo viên.';
      } else if (cleanPass.length < 6) {
        errors.password = 'Mật khẩu phải có độ dài tối thiểu 6 ký tự.';
      } else if (['123', '123456', 'password', 'admin', '111111', '000000'].includes(cleanPass.toLowerCase())) {
        errors.password = 'Mật khẩu quá đơn giản. Vui lòng không sử dụng mật khẩu chung mặc định 123.';
      }
    }

    // 7. Duplicate checks in client cache
    if (!errors.username) {
      const dupUser = allTeachers.find((t) => t.username.toLowerCase() === cleanUsername);
      if (dupUser) {
        errors.username = `Tên đăng nhập "${cleanUsername}" đã được sử dụng bởi ${dupUser.fullName}. Vui lòng chọn tên khác.`;
      }
    }

    if (!errors.email && cleanEmail) {
      const dupEmail = allTeachers.find((t) => t.email && t.email.toLowerCase() === cleanEmail);
      if (dupEmail) {
        errors.email = `Địa chỉ email "${cleanEmail}" đã được liên kết với tài khoản @${dupEmail.username}.`;
      }
    }

    // If client errors found, display inline under fields and scroll to the first one
    if (Object.keys(errors).length > 0) {
      setTeacherFieldErrors(errors);
      sound.playTryAgain();
      const firstKey = Object.keys(errors)[0];
      const fieldIdMap: Record<string, string> = {
        fullName: 'field-group-fullname',
        username: 'field-group-username',
        email: 'field-group-email',
        schoolId: 'field-group-school',
        classes: 'field-group-classes',
        password: 'field-group-password',
      };
      scrollToTeacherField(fieldIdMap[firstKey] || `field-group-${firstKey}`);
      return;
    }

    // Begin Submission to Server
    setIsSubmittingTeacher(true);

    try {
      const response = await fetch('/api/teachers', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...getAuthHeaders(),
        },
        credentials: 'include',
        body: JSON.stringify({
          fullName: cleanFullName,
          username: cleanUsername,
          email: cleanEmail,
          schoolId: targetSchool?.id,
          role: newTeacherRole,
          status: newTeacherStatus,
          authMethod: newTeacherAuthMethod,
          password: newTeacherAuthMethod === 'password' ? newTeacherCustomPassword.trim() : undefined,
          assignedClassIds: newTeacherSelectedClassIds,
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || !data?.success) {
        sound.playTryAgain();
        if (data?.field) {
          const fieldMap: Record<string, string> = {
            fullName: 'fullName',
            username: 'username',
            email: 'email',
            schoolId: 'schoolId',
            assignedClassIds: 'classes',
            password: 'password',
          };
          const mappedKey = fieldMap[data.field] || data.field;
          setTeacherFieldErrors({ [mappedKey]: data.error || data.message || 'Dữ liệu không hợp lệ.' });
          scrollToTeacherField(`field-group-${mappedKey}`);
        } else {
          setTeacherGeneralError(data?.error || data?.message || 'Không thể tạo giáo viên. Vui lòng kiểm tra lại quyền hạn hoặc thông tin.');
        }
        return;
      }

      // Success from server!
      sound.playCorrect();
      if (data.teacher) {
        saveTeacherAccount(data.teacher);
      }
      triggerRefresh();

      // Set success state inside modal so user sees confirmation and copyable activation details
      setTeacherSubmitSuccessData({
        message: data.message || 'Thêm giáo viên mới thành công!',
        teacher: data.teacher,
        activationCode: data.activationCode,
      });

      setTeacherActionMsg(
        `✓ Đã thêm thành công tài khoản giáo viên: ${data.teacher.fullName} (@${data.teacher.username}) tại ${data.teacher.schoolName}!`
      );
      setTimeout(() => setTeacherActionMsg(''), 8000);
    } catch {
      sound.playTryAgain();
      setTeacherGeneralError('Lỗi kết nối máy chủ (/api/teachers). Vui lòng thử lại sau giây lát.');
    } finally {
      setIsSubmittingTeacher(false);
    }
  };

  // Available games based on chosen subject & semester in creator form (ordered by curriculum)
  const gamesForSubject = getGamesForSubjectAndSemester(newSubject, newSemester);

  // ==================== AI GENERATOR STATE & HANDLERS ====================
  const [aiSubject, setAiSubject] = useState<Subject>('math');
  const [aiSemester, setAiSemester] = useState<Semester>('hk1');
  const [aiGameId, setAiGameId] = useState<string>('math-7');
  const [aiWeek, setAiWeek] = useState<number>(11);
  const [aiTopic, setAiTopic] = useState<string>('Phép cộng trong phạm vi 10');
  const [aiLevel, setAiLevel] = useState<DifficultyLevel>(1);
  const [aiQuantity, setAiQuantity] = useState<number>(5);
  const [aiPrompt, setAiPrompt] = useState('Tạo 5 câu hỏi phép cộng trong phạm vi 10 có hình ảnh minh họa sinh động cho học sinh lớp 1 (Học kì I)');
  const [aiDrafts, setAiDrafts] = useState<StandardBankQuestion[]>([]);
  const [approvedDraftIds, setApprovedDraftIds] = useState<string[]>([]);
  const [savedPendingDraftIds, setSavedPendingDraftIds] = useState<string[]>([]);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiSuccessMsg, setAiSuccessMsg] = useState('');
  const [aiErrorMsg, setAiErrorMsg] = useState('');

  // AI Draft Interactive Student Preview (Chơi thử - KHÔNG lộ đáp án)
  const [previewDraft, setPreviewDraft] = useState<StandardBankQuestion | null>(null);
  const [previewDraftSelectedAns, setPreviewDraftSelectedAns] = useState<string | null>(null);
  const [previewDraftSubmitted, setPreviewDraftSubmitted] = useState(false);
  const [previewDraftShowHint, setPreviewDraftShowHint] = useState(false);

  // AI Draft Edit Modal
  const [editingDraft, setEditingDraft] = useState<StandardBankQuestion | null>(null);
  const [editDraftPrompt, setEditDraftPrompt] = useState('');
  const [editDraftLevel, setEditDraftLevel] = useState<DifficultyLevel>(2);
  const [editDraftOptions, setEditDraftOptions] = useState<string[]>(['', '', '', '']);
  const [editDraftCorrectAnswer, setEditDraftCorrectAnswer] = useState('');
  const [editDraftHint, setEditDraftHint] = useState('');
  const [editDraftExplanation, setEditDraftExplanation] = useState('');
  const [editDraftImageEmoji, setEditDraftImageEmoji] = useState('🐝');

  // Available games for selected AI subject & semester (ordered by curriculum)
  const gamesForAiSubject = useMemo(() => {
    return getGamesForSubjectAndSemester(aiSubject, aiSemester);
  }, [aiSubject, aiSemester]);

  // Selected game definition for AI Generator
  const selectedAiGameDef = useMemo(() => {
    return gamesForAiSubject.find((g) => g.id === aiGameId) || gamesForAiSubject[0] || ALL_GAMES[0];
  }, [aiGameId, gamesForAiSubject]);

  const getDefaultWeekForSemester = (game: GameDefinition, sem: Semester): number => {
    const raw = game.week || (sem === 'hk1' ? 10 : 25);
    if (sem === 'hk1') return raw >= 1 && raw <= 18 ? raw : 10;
    return raw >= 19 && raw <= 35 ? raw : 25;
  };

  const getDefaultAiPromptForSelection = (subj: Subject, sem: Semester): string => {
    if (subj === 'math') {
      return sem === 'hk1'
        ? 'Tạo 5 câu hỏi phép cộng, trừ trong phạm vi 10 có hình ảnh minh họa sinh động (Học kì I)'
        : 'Tạo 5 câu hỏi phép cộng, trừ không nhớ trong phạm vi 100 và bài toán thực tế (Học kì II)';
    }
    return sem === 'hk1'
      ? 'Tạo 5 câu hỏi tìm tiếng chứa vần, ghép vần và chính tả c/k, g/gh, ng/ngh (Học kì I)'
      : 'Tạo 5 câu hỏi đọc hiểu câu ngắn, hoàn thành câu và mở rộng vốn từ lớp 1 (Học kì II)';
  };

  // Handle switching AI subject
  const handleSelectAiSubject = (subj: Subject) => {
    setAiSubject(subj);
    const available = getGamesForSubjectAndSemester(subj, aiSemester);
    if (available.length > 0) {
      const first = available[0];
      setAiGameId(first.id);
      setAiWeek(getDefaultWeekForSemester(first, aiSemester));
      setAiTopic(getGameTopicForSemester(first, aiSemester));
      setAiLevel(getGameLevelForSemester(first, aiSemester));
      setAiPrompt(getDefaultAiPromptForSelection(subj, aiSemester));
    }
  };

  // Handle switching AI semester
  const handleSelectAiSemester = (sem: Semester) => {
    setAiSemester(sem);
    const available = getGamesForSubjectAndSemester(aiSubject, sem);
    if (available.length > 0) {
      const nextGame = available.find((g) => g.id === aiGameId) || available[0];
      setAiGameId(nextGame.id);
      setAiWeek(getDefaultWeekForSemester(nextGame, sem));
      setAiTopic(getGameTopicForSemester(nextGame, sem));
      setAiLevel(getGameLevelForSemester(nextGame, sem));
      setAiPrompt(getDefaultAiPromptForSelection(aiSubject, sem));
    }
  };

  // Handle switching target game for AI
  const handleSelectAiGame = (gameId: string) => {
    setAiGameId(gameId);
    const g = ALL_GAMES.find((item) => item.id === gameId);
    if (g) {
      setAiWeek(getDefaultWeekForSemester(g, aiSemester));
      setAiTopic(getGameTopicForSemester(g, aiSemester));
      setAiLevel(getGameLevelForSemester(g, aiSemester));
    }
  };

  // Execute AI Question Generation via Server Endpoint
  const handleAiGenerate = async () => {
    if (!aiPrompt.trim()) {
      setAiErrorMsg('Vui lòng nhập yêu cầu nội dung bài tập cho AI.');
      sound.playTryAgain();
      return;
    }

    setIsAiLoading(true);
    setAiSuccessMsg('');
    setAiErrorMsg('');
    sound.playPop();

    try {
      const targetGameId = selectedAiGameDef ? selectedAiGameDef.id : aiGameId;
      const clampedAiWeek =
        aiSemester === 'hk1'
          ? Math.min(Math.max(aiWeek || 10, 1), 18)
          : Math.min(Math.max(aiWeek || 25, 19), 35);
      // Get existing question prompts in the question bank for this game & semester to prevent duplicates
      const existingBankQuestions = getAllStandardQuestionsForGame(targetGameId, aiSemester);
      const existingPrompts = existingBankQuestions.map((q) => q.prompt);

      const response = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...getAuthHeaders(),
        },
        credentials: 'include',
        body: JSON.stringify({
          prompt: aiPrompt.trim(),
          subject: aiSubject,
          semester: aiSemester,
          level: aiLevel,
          gameId: targetGameId,
          gameTitle: selectedAiGameDef ? selectedAiGameDef.name : 'Trò chơi tương tác',
          week: clampedAiWeek,
          topic: aiTopic || (selectedAiGameDef ? getGameTopicForSemester(selectedAiGameDef, aiSemester) : ''),
          quantity: aiQuantity,
          existingPrompts,
        }),
      });

      const data = await response.json().catch(() => null);

      if (data && Array.isArray(data.drafts) && data.drafts.length > 0) {
        // Client-side domain & semester safety guard
        const validDrafts = data.drafts.filter((d: any) => {
          const promptLower = String(d.prompt || '').toLowerCase();
          if (aiSubject === 'math' && aiSemester === 'hk1') {
            const stripped = promptLower.replace(/tuần\s*\d+/g, '').replace(/lớp\s*1/g, '');
            const nums = (stripped.match(/\d+/g) || []).map(Number);
            if (nums.some((n: number) => n > 10)) return false;
            const ansNum = parseInt(d.correctAnswer, 10);
            if (!isNaN(ansNum) && ansNum > 10) return false;
          }
          if (targetGameId === 'math-7') {
            const shapeKeywords = [
              'khối lập phương', 'khối hộp', 'hình vuông', 'hình tròn', 'hình tam giác',
              'xúc xắc', 'tủ lạnh', 'khối cầu', 'khối trụ', 'hình chữ nhật'
            ];
            if (shapeKeywords.some((k) => promptLower.includes(k))) return false;
            if (promptLower.includes(' - ') || promptLower.includes(' trừ ') || promptLower.includes('bay đi') || promptLower.includes('ăn bớt')) return false;
          }
          return true;
        });

        setAiDrafts(validDrafts);
        setApprovedDraftIds([]);
        setSavedPendingDraftIds([]);
        sound.playCorrect();
        const sourceLabel = data.source?.includes('gemini') ? 'Trí tuệ nhân tạo Gemini 3.8 Flash' : 'Bộ chuẩn kiến thức GDPT 2018';
        
        if (validDrafts.length >= aiQuantity) {
          setAiSuccessMsg(
            `✓ Đã tạo thành công đủ ${validDrafts.length} câu hỏi chuẩn hóa môn ${aiSubject === 'math' ? 'Toán' : 'Tiếng Việt'} (${sourceLabel})! Cả ${validDrafts.length} câu đều đã qua kiểm tra 6 tiêu chuẩn (đúng môn, đúng trò chơi "${selectedAiGameDef ? selectedAiGameDef.name : ''}", đúng mức độ, đáp án chính xác 100%, không trùng câu cũ) và đang ở trạng thái CHỜ DUYỆT.`
          );
        } else {
          setAiSuccessMsg(
            `✓ Đã tạo được ${validDrafts.length}/${aiQuantity} câu hỏi hợp lệ cho trò chơi "${selectedAiGameDef ? selectedAiGameDef.name : ''}". Các câu không đúng chủ đề đã bị hệ thống tự động loại bỏ để bảo đảm chuẩn kiến thức (không tự bù câu mẫu từ chủ đề khác).`
          );
        }
      } else {
        setAiErrorMsg('Hệ thống chưa tạo được câu hỏi phù hợp. Vui lòng thử lại với câu lệnh cụ thể hơn.');
        sound.playTryAgain();
      }
    } catch (err) {
      console.error('Lỗi khi gọi API AI tạo bài:', err);
      setAiErrorMsg('Có sự cố kết nối tới máy chủ khi tạo câu hỏi. Vui lòng thử lại.');
      sound.playTryAgain();
    } finally {
      setIsAiLoading(false);
    }
  };

  // Save Single Question into Question Bank with status PENDING (CHỜ DUYỆT)
  const handleSaveDraftPending = (draft: StandardBankQuestion) => {
    const saveRes = saveCustomBankQuestion({
      id: draft.id,
      gameId: draft.gameId,
      gameName: draft.gameName,
      subject: draft.subject,
      topic: draft.topic,
      week: draft.week,
      level: draft.level,
      prompt: draft.prompt,
      options: draft.options,
      correctAnswer: draft.correctAnswer,
      hint: draft.hint,
      explanation: draft.explanation,
      imageEmoji: draft.imageEmoji,
      itemCount: draft.itemCount,
      itemType: draft.itemType,
      itemGraphicType: draft.itemGraphicType,
      status: 'pending',
      createdBy: currentTeacher?.fullName ? `${currentTeacher.fullName} (AI Trợ lý)` : 'Giáo viên (AI Trợ lý)',
    });

    if (saveRes.success) {
      sound.playCorrect();
      setSavedPendingDraftIds((prev) => [...new Set([...prev, draft.id])]);
      setAiSuccessMsg(`✓ Đã lưu câu hỏi vào Ngân hàng ở trạng thái CHỜ DUYỆT! Câu hỏi chưa đưa vào trò chơi học sinh cho đến khi được duyệt chính thức.`);
      triggerRefresh();
      triggerQuestionBankRefresh();
      setTimeout(() => setAiSuccessMsg(''), 5000);
    } else {
      alert(saveRes.error || 'Không thể lưu câu hỏi vào Ngân hàng.');
      sound.playTryAgain();
    }
  };

  // Single Question Official Approval for Student Gameplay
  const handleApproveDraft = (draft: StandardBankQuestion) => {
    const saveRes = saveCustomBankQuestion({
      id: draft.id,
      gameId: draft.gameId,
      gameName: draft.gameName,
      subject: draft.subject,
      topic: draft.topic,
      week: draft.week,
      level: draft.level,
      prompt: draft.prompt,
      options: draft.options,
      correctAnswer: draft.correctAnswer,
      hint: draft.hint,
      explanation: draft.explanation,
      imageEmoji: draft.imageEmoji,
      itemCount: draft.itemCount,
      itemType: draft.itemType,
      itemGraphicType: draft.itemGraphicType,
      status: 'approved',
      createdBy: currentTeacher?.fullName ? `${currentTeacher.fullName} (AI Trợ lý)` : 'Giáo viên (AI Trợ lý)',
    });

    if (saveRes.success) {
      sound.playCorrect();
      setApprovedDraftIds((prev) => [...new Set([...prev, draft.id])]);
      setSavedPendingDraftIds((prev) => prev.filter((id) => id !== draft.id));
      setAiSuccessMsg(`✓ Đã DUYỆT CHÍNH THỨC câu hỏi vào Ngân hàng trò chơi "${draft.gameName}" thành công! Học sinh đã có thể chơi câu hỏi này.`);
      triggerRefresh();
      triggerQuestionBankRefresh();
      setTimeout(() => setAiSuccessMsg(''), 5000);
    } else {
      alert(saveRes.error || 'Không thể lưu câu hỏi vào Ngân hàng.');
      sound.playTryAgain();
    }
  };

  // Batch Save all drafts as PENDING (CHỜ DUYỆT) into Question Bank
  const handleBatchSaveAllDraftsPending = () => {
    if (aiDrafts.length === 0) return;
    let savedCount = 0;
    for (const d of aiDrafts) {
      const res = saveCustomBankQuestion({
        ...d,
        status: 'pending',
        createdBy: currentTeacher?.fullName ? `${currentTeacher.fullName} (AI Trợ lý)` : 'Giáo viên (AI Trợ lý)',
      });
      if (res.success) savedCount++;
    }

    sound.playCorrect();
    setSavedPendingDraftIds(aiDrafts.map((d) => d.id));
    setAiSuccessMsg(
      `✓ Đã lưu thành công ${savedCount} câu hỏi vào Ngân hàng ở trạng thái CHỜ DUYỆT! Các câu hỏi này nằm trong mục Chờ duyệt và không tự động đưa vào trò chơi học sinh.`
    );
    triggerRefresh();
    triggerQuestionBankRefresh();
    setTimeout(() => setAiSuccessMsg(''), 6000);
  };

  // Batch Approval for all drafts in one click
  const handleBatchApproveAllDrafts = () => {
    if (aiDrafts.length === 0) return;
    const pendingToApprove = aiDrafts.filter((d) => !approvedDraftIds.includes(d.id));
    if (pendingToApprove.length === 0) {
      alert('Tất cả các câu hỏi trong danh sách này đã được duyệt vào Ngân hàng trước đó.');
      return;
    }

    const res = batchApproveCustomBankQuestions(
      pendingToApprove.map((d) => ({
        ...d,
        status: 'approved',
        createdBy: currentTeacher?.fullName ? `${currentTeacher.fullName} (AI Trợ lý)` : 'Giáo viên (AI Trợ lý)',
      }))
    );

    if (res.success) {
      sound.playCorrect();
      setApprovedDraftIds(aiDrafts.map((d) => d.id));
      setSavedPendingDraftIds([]);
      setAiSuccessMsg(`✓ Đã DUYỆT ĐỒNG LOẠT ${res.approvedCount} câu hỏi vào trò chơi "${selectedAiGameDef.name}"! Học sinh đã có thể luyện tập.`);
      triggerRefresh();
      triggerQuestionBankRefresh();
      setTimeout(() => setAiSuccessMsg(''), 5000);
    }
  };

  // Discard draft from review list
  const handleDiscardDraft = (id: string) => {
    setAiDrafts((prev) => prev.filter((d) => d.id !== id));
    sound.playPop();
  };

  // Interactive Student Preview Modal Handlers (KHÔNG lộ đáp án trước)
  const handleOpenPreviewDraft = (draft: StandardBankQuestion) => {
    setPreviewDraft(draft);
    setPreviewDraftSelectedAns(null);
    setPreviewDraftSubmitted(false);
    setPreviewDraftShowHint(false);
    sound.playPop();
  };

  const handlePreviewDraftSelectAnswer = (ans: string) => {
    if (previewDraftSubmitted || !previewDraft) return;
    setPreviewDraftSelectedAns(ans);
    setPreviewDraftSubmitted(true);
    if (ans.trim() === previewDraft.correctAnswer.trim()) {
      sound.playCorrect();
    } else {
      sound.playTryAgain();
    }
  };

  // Edit Draft Modal Handlers
  const handleOpenEditDraft = (draft: StandardBankQuestion) => {
    setEditingDraft(draft);
    setEditDraftPrompt(draft.prompt);
    setEditDraftLevel(draft.level);
    setEditDraftOptions(draft.options.length >= 4 ? [...draft.options] : [...draft.options, '', '', ''].slice(0, 4));
    setEditDraftCorrectAnswer(draft.correctAnswer);
    setEditDraftHint(draft.hint);
    setEditDraftExplanation(draft.explanation);
    setEditDraftImageEmoji(draft.imageEmoji || (draft.subject === 'math' ? '🔢' : '🌸'));
    sound.playPop();
  };

  const handleSaveEditedDraft = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingDraft) return;

    const cleanPrompt = editDraftPrompt.trim();
    if (!cleanPrompt || cleanPrompt.length < 5) {
      alert('Nội dung câu hỏi phải có ít nhất 5 ký tự.');
      return;
    }
    const cleanOptions = editDraftOptions.map((o) => o.trim()).filter(Boolean);
    if (cleanOptions.length < 2) {
      alert('Vui lòng có ít nhất 2 phương án trả lời.');
      return;
    }
    if (!editDraftCorrectAnswer.trim() || !cleanOptions.includes(editDraftCorrectAnswer.trim())) {
      alert('Đáp án đúng phải trùng khớp với một trong các phương án trả lời.');
      return;
    }

    const updatedDraft: StandardBankQuestion = {
      ...editingDraft,
      prompt: cleanPrompt,
      level: editDraftLevel,
      options: cleanOptions,
      correctAnswer: editDraftCorrectAnswer.trim(),
      hint: editDraftHint.trim() || 'Con hãy đọc kỹ câu hỏi và suy nghĩ từng bước nhé!',
      explanation: editDraftExplanation.trim() || `Đúng rồi! Đáp án chính xác là: ${editDraftCorrectAnswer.trim()}!`,
      imageEmoji: editDraftImageEmoji.trim() || '🐝',
    };

    setAiDrafts((prev) => prev.map((d) => (d.id === editingDraft.id ? updatedDraft : d)));

    // If draft was already approved, update in bank too
    if (approvedDraftIds.includes(editingDraft.id)) {
      updateBankQuestion(updatedDraft);
      triggerQuestionBankRefresh();
    }

    setEditingDraft(null);
    sound.playCorrect();
    setAiSuccessMsg('✓ Đã cập nhật chỉnh sửa câu hỏi thành công!');
    setTimeout(() => setAiSuccessMsg(''), 3000);
  };

  // ==================== QUESTION BANK MANAGEMENT STATES ====================
  const [selectedGameForQuestions, setSelectedGameForQuestions] = useState<GameDefinition | null>(null);
  const [questionBankSearchQuery, setQuestionBankSearchQuery] = useState('');
  const [questionBankSubjectFilter, setQuestionBankSubjectFilter] = useState<'all' | 'math' | 'vietnamese'>('all');
  const [questionBankSemesterFilter, setQuestionBankSemesterFilter] = useState<'all' | Semester>('all');
  const [questionBankStatusFilter, setQuestionBankStatusFilter] = useState<'all' | 'approved' | 'pending' | 'hidden' | 'needs_review'>('all');
  const [questionBankLevelFilter, setQuestionBankLevelFilter] = useState<'all' | 1 | 2 | 3>('all');
  const [questionBankRefreshKey, setQuestionBankRefreshKey] = useState(0);
  const triggerQuestionBankRefresh = () => setQuestionBankRefreshKey((prev) => prev + 1);

  // Full Question Bank Consistency Audit Modal States
  const [auditReport, setAuditReport] = useState<{
    total: number;
    validCount: number;
    needsReviewCount: number;
    flaggedQuestions: StandardBankQuestion[];
  } | null>(null);
  const [showAuditModal, setShowAuditModal] = useState(false);

  // Add / Edit Modal States
  const [showAddEditQuestionModal, setShowAddEditQuestionModal] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState<StandardBankQuestion | null>(null);
  const [targetGameForNewQuestion, setTargetGameForNewQuestion] = useState<GameDefinition | null>(null);
  const [qPrompt, setQPrompt] = useState('');
  const [qLevel, setQLevel] = useState<DifficultyLevel>(1);
  const [qSemester, setQSemester] = useState<Semester>('hk1');
  const [qOptions, setQOptions] = useState<string[]>(['', '', '', '']);
  const [qCorrectAnswer, setQCorrectAnswer] = useState('');
  const [qHint, setQHint] = useState('');
  const [qExplanation, setQExplanation] = useState('');
  const [qImageEmoji, setQImageEmoji] = useState('🐝');
  const [qItemCount, setQItemCount] = useState<number>(3);
  const [qItemType, setQItemType] = useState<string>('bee');
  const [qStatus, setQStatus] = useState<'approved' | 'pending'>('approved');
  const [qFormError, setQFormError] = useState('');
  const [qFormSuccess, setQFormSuccess] = useState('');

  // Interactive Question Preview / Test Player Modal States
  const [previewingQuestion, setPreviewingQuestion] = useState<StandardBankQuestion | null>(null);
  const [previewSelectedAnswer, setPreviewSelectedAnswer] = useState<string | null>(null);
  const [previewSubmitted, setPreviewSubmitted] = useState(false);
  const [showPreviewHint, setShowPreviewHint] = useState(false);

  // Question Action Handlers
  const handleOpenGameQuestions = (game: GameDefinition) => {
    setSelectedGameForQuestions(game);
    setQuestionBankStatusFilter('all');
    setQuestionBankLevelFilter('all');
    sound.playPop();
  };

  const handleCloseGameQuestions = () => {
    setSelectedGameForQuestions(null);
    sound.playPop();
  };

  const handleOpenAddQuestionForGame = (game: GameDefinition) => {
    const initialSem: Semester =
      questionBankSemesterFilter !== 'all' && isGameInSemester(game, questionBankSemesterFilter)
        ? questionBankSemesterFilter
        : inferPrimarySemesterForGame(game);
    setTargetGameForNewQuestion(game);
    setEditingQuestion(null);
    setQPrompt('');
    setQSemester(initialSem);
    setQLevel(getGameLevelForSemester(game, initialSem));
    setQOptions(['', '', '', '']);
    setQCorrectAnswer('');
    setQHint('');
    setQExplanation('');
    setQImageEmoji(game.subject === 'math' ? '🔢' : '🌸');
    setQItemCount(3);
    setQItemType(game.id === 'math-1' ? 'bee' : 'strawberry');
    setQStatus('approved');
    setQFormError('');
    setQFormSuccess('');
    setShowAddEditQuestionModal(true);
    sound.playPop();
  };

  const handleOpenEditQuestion = (q: StandardBankQuestion) => {
    setEditingQuestion(q);
    const game = ALL_GAMES.find((g) => g.id === q.gameId) || null;
    setTargetGameForNewQuestion(game);
    setQPrompt(q.prompt);
    setQLevel(q.level);
    setQSemester(q.semester || (q.week >= 19 ? 'hk2' : 'hk1'));
    setQOptions(q.options.length >= 2 ? [...q.options] : [...q.options, '', '']);
    setQCorrectAnswer(q.correctAnswer);
    setQHint(q.hint);
    setQExplanation(q.explanation);
    setQImageEmoji(q.imageEmoji || '🐝');
    setQItemCount(q.itemCount !== undefined ? q.itemCount : (!isNaN(parseInt(q.correctAnswer, 10)) ? parseInt(q.correctAnswer, 10) : 3));
    setQItemType(q.itemType || (q.gameId === 'math-1' ? 'bee' : 'strawberry'));
    setQStatus(q.status === 'hidden' ? 'approved' : q.status);
    setQFormError('');
    setQFormSuccess('');
    setShowAddEditQuestionModal(true);
    sound.playPop();
  };

  const handleSaveQuestionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setQFormError('');
    setQFormSuccess('');

    const cleanPrompt = qPrompt.trim();
    if (!cleanPrompt || cleanPrompt.length < 5) {
      setQFormError('Nội dung câu hỏi phải có ít nhất 5 ký tự.');
      sound.playTryAgain();
      return;
    }

    const filteredOptions = qOptions.map((o) => o.trim()).filter(Boolean);
    if (filteredOptions.length < 2) {
      setQFormError('Vui lòng nhập ít nhất 2 phương án trả lời cho học sinh.');
      sound.playTryAgain();
      return;
    }

    if (!qCorrectAnswer.trim() || !filteredOptions.includes(qCorrectAnswer.trim())) {
      setQFormError('Vui lòng chọn hoặc nhập đáp án đúng khớp với một trong các phương án.');
      sound.playTryAgain();
      return;
    }

    if (!qHint.trim() || qHint.trim().length < 3) {
      setQFormError('Vui lòng nhập lời gợi ý hướng dẫn học sinh lớp 1 khi trả lời sai.');
      sound.playTryAgain();
      return;
    }

    if (editingQuestion) {
      const updatedWeek =
        qSemester === 'hk1'
          ? editingQuestion.week >= 1 && editingQuestion.week <= 18
            ? editingQuestion.week
            : 10
          : editingQuestion.week >= 19 && editingQuestion.week <= 35
          ? editingQuestion.week
          : 25;
      // Update existing
      const res = updateBankQuestion({
        ...editingQuestion,
        week: updatedWeek,
        prompt: cleanPrompt,
        level: qLevel,
        options: filteredOptions,
        correctAnswer: qCorrectAnswer.trim(),
        hint: qHint.trim(),
        explanation: qExplanation.trim() || `Đúng rồi! Đáp án chính xác là: ${qCorrectAnswer.trim()}!`,
        imageEmoji: qImageEmoji.trim() || '🐝',
        itemCount: qItemCount,
        itemType: qItemType,
        status: qStatus,
      });

      if (res.success) {
        sound.playCorrect();
        setQFormSuccess('✓ Đã cập nhật câu hỏi thành công vào ngân hàng!');
        triggerQuestionBankRefresh();
        setTimeout(() => {
          setShowAddEditQuestionModal(false);
          setEditingQuestion(null);
          setQFormSuccess('');
        }, 1200);
      } else {
        setQFormError(res.error || 'Có lỗi khi lưu câu hỏi.');
        sound.playTryAgain();
      }
    } else if (targetGameForNewQuestion) {
      const targetWeek =
        qSemester === 'hk1'
          ? targetGameForNewQuestion.week >= 1 && targetGameForNewQuestion.week <= 18
            ? targetGameForNewQuestion.week
            : 10
          : targetGameForNewQuestion.week >= 19 && targetGameForNewQuestion.week <= 35
          ? targetGameForNewQuestion.week
          : 25;
      // Add new
      const res = saveCustomBankQuestion({
        gameId: targetGameForNewQuestion.id,
        gameName: targetGameForNewQuestion.name,
        subject: targetGameForNewQuestion.subject,
        topic: getGameTopicForSemester(targetGameForNewQuestion, qSemester),
        week: targetWeek,
        level: qLevel,
        prompt: cleanPrompt,
        options: filteredOptions,
        correctAnswer: qCorrectAnswer.trim(),
        hint: qHint.trim(),
        explanation: qExplanation.trim() || `Đúng rồi! Đáp án chính xác là: ${qCorrectAnswer.trim()}!`,
        imageEmoji: qImageEmoji.trim() || '🐝',
        itemCount: qItemCount,
        itemType: qItemType,
        status: qStatus,
        createdBy: currentTeacher?.fullName || 'Giáo viên',
      });

      if (res.success) {
        sound.playCorrect();
        setQFormSuccess('✓ Đã thêm câu hỏi mới vào ngân hàng thành công!');
        triggerQuestionBankRefresh();
        setTimeout(() => {
          setShowAddEditQuestionModal(false);
          setTargetGameForNewQuestion(null);
          setQFormSuccess('');
        }, 1200);
      } else {
        setQFormError(res.error || 'Có lỗi khi thêm câu hỏi.');
        sound.playTryAgain();
      }
    }
  };

  const handleToggleHideQuestion = (q: StandardBankQuestion) => {
    const res = toggleHideBankQuestion(q.id);
    if (res.success) {
      sound.playPop();
      triggerQuestionBankRefresh();
    }
  };

  const handleApproveQuestion = (q: StandardBankQuestion) => {
    const res = approveBankQuestion(q.id);
    if (res.success) {
      sound.playCorrect();
      triggerQuestionBankRefresh();
    }
  };

  const handleDeleteQuestion = (q: StandardBankQuestion) => {
    if (q.isOriginal) {
      alert('Không thể xóa câu hỏi chuẩn hóa gốc của Bộ Giáo Dục GDPT 2018. Thầy/Cô có thể bấm "Ẩn câu hỏi" nếu không muốn sử dụng trong trò chơi.');
      return;
    }
    if (confirm(`Bạn có chắc chắn muốn xóa câu hỏi "${q.prompt.substring(0, 40)}..." khỏi ngân hàng?`)) {
      const res = deleteCustomBankQuestion(q.id);
      if (res.success) {
        sound.playPop();
        triggerQuestionBankRefresh();
      } else {
        alert(res.error || 'Không thể xóa câu hỏi.');
      }
    }
  };

  const handleOpenPreviewQuestion = (q: StandardBankQuestion) => {
    setPreviewingQuestion(q);
    setPreviewSelectedAnswer(null);
    setPreviewSubmitted(false);
    setShowPreviewHint(false);
    sound.playPop();
  };

  const handlePreviewSelectAnswer = (ans: string) => {
    if (previewSubmitted || !previewingQuestion) return;
    setPreviewSelectedAnswer(ans);
    setPreviewSubmitted(true);
    if (ans.trim() === previewingQuestion.correctAnswer.trim()) {
      sound.playCorrect();
    } else {
      sound.playTryAgain();
    }
  };

  const handleAssignFromQuestionBank = (game: GameDefinition) => {
    const targetSem: Semester =
      questionBankSemesterFilter !== 'all' && isGameInSemester(game, questionBankSemesterFilter)
        ? questionBankSemesterFilter
        : inferPrimarySemesterForGame(game);
    setNewSemester(targetSem);
    setNewSubject(game.subject);
    setNewGameId(game.id);
    setNewLevel(getGameLevelForSemester(game, targetSem));
    setNewTitle(`Bài tập ${targetSem === 'hk1' ? 'HK I' : 'HK II'}: ${game.name} - ${getGameTopicForSemester(game, targetSem)}`);
    setActiveTab('assignments');
    sound.playPop();
  };

  // ==================== ONLINE REPORTS & SELF-LEARNING STATE ====================
  const [onlineResults, setOnlineResults] = useState<GameResultRecord[]>(() => getAllGameResults());
  const [isLoadingOnlineResults, setIsLoadingOnlineResults] = useState(false);
  const [lastRefreshedAt, setLastRefreshedAt] = useState<string>('');
  const [selfLearningData, setSelfLearningData] = useState<any>(null);

  // Sub-tabs in Reports
  const [reportSubTab, setReportSubTab] = useState<'all_plays' | 'self_learning' | 'assignments_status'>('all_plays');

  // Filter States
  const [reportClassFilter, setReportClassFilter] = useState('all');
  const [reportSubjectFilter, setReportSubjectFilter] = useState('all');
  const [reportSemesterFilter, setReportSemesterFilter] = useState<'all' | Semester>('all');
  const [reportGameFilter, setReportGameFilter] = useState('all');
  const [reportModeFilter, setReportModeFilter] = useState('all');
  const [reportStudentQuery, setReportStudentQuery] = useState('');
  const [reportTimeFilter, setReportTimeFilter] = useState<'all' | 'today' | 'week'>('all');

  // Teacher Evaluation Modal States
  const [evaluatingResult, setEvaluatingResult] = useState<GameResultRecord | null>(null);
  const [evalLevel, setEvalLevel] = useState<'chua_dat' | 'dat' | 'tot' | 'xuat_sac'>('dat');
  const [evalComment, setEvalComment] = useState('');
  const [isSubmittingEval, setIsSubmittingEval] = useState(false);
  const [evalSuccessMsg, setEvalSuccessMsg] = useState('');

  // Online Results Loader (Fetch from server for multi-device sync)
  const loadFreshOnlineResults = async () => {
    if (!currentTeacher) return;
    setIsLoadingOnlineResults(true);
    try {
      const fresh = await fetchOnlineGameResults({
        teacherId: currentTeacher.id,
        role: currentTeacher.role,
        schoolId: currentTeacher.role === 'quan_tri_chinh' ? undefined : currentTeacher.schoolId,
      });
      setOnlineResults(fresh);
      setLastRefreshedAt(formatTimeVi(new Date()));

      // Also fetch aggregated self-learning analytics
      const slReport = await fetchSelfLearningReport({
        teacherId: currentTeacher.id,
        role: currentTeacher.role,
        schoolName: currentTeacher.role === 'quan_tri_chinh' ? undefined : currentTeacher.schoolName,
      });
      if (slReport) {
        setSelfLearningData(slReport);
      }
    } catch (e) {
      console.warn('Could not load online results:', e);
    } finally {
      setIsLoadingOnlineResults(false);
    }
  };

  // Auto-refresh when entering reports tab or triggerRefresh
  React.useEffect(() => {
    if (activeTab === 'reports') {
      loadFreshOnlineResults();
    }
  }, [activeTab, refreshKey]);

  // Filtered Results with strict RBAC & multi-parameter filtering
  const filteredResults = useMemo(() => {
    return onlineResults.filter((r) => {
      // 1. RBAC check
      if (currentTeacher?.role === 'giao_vien') {
        const classMatchById = r.classId && currentTeacher.assignedClassIds?.includes(r.classId);
        const classMatchByName = currentTeacher.assignedClasses.some(
          (c) => c.toLowerCase() === r.className.toLowerCase()
        );
        if (!classMatchById && !classMatchByName) return false;
      } else if (currentTeacher?.role === 'quan_tri_truong') {
        const schoolMatches = r.schoolId
          ? r.schoolId === currentTeacher.schoolId
          : r.schoolName.trim().toLowerCase() === currentTeacher.schoolName.trim().toLowerCase();
        if (!schoolMatches) return false;
      }

      // 2. Class filter
      if (reportClassFilter !== 'all' && r.className.toLowerCase() !== reportClassFilter.toLowerCase()) {
        return false;
      }

      // 3. Subject filter
      if (reportSubjectFilter !== 'all' && r.subject !== reportSubjectFilter) {
        return false;
      }

      // 3b. Semester filter
      if (reportSemesterFilter !== 'all' && inferSemesterForResult(r, teacherAssignments) !== reportSemesterFilter) {
        return false;
      }

      // 4. Game filter
      if (reportGameFilter !== 'all' && r.gameId !== reportGameFilter) {
        return false;
      }

      // 5. Mode filter
      if (reportModeFilter !== 'all' && r.mode !== reportModeFilter) {
        return false;
      }

      // 6. Student query
      if (reportStudentQuery.trim()) {
        const q = reportStudentQuery.trim().toLowerCase();
        const matchesName = r.studentName.toLowerCase().includes(q);
        const matchesId = (r.studentId || '').toLowerCase().includes(q);
        if (!matchesName && !matchesId) return false;
      }

      // 7. Time filter (strictly Asia/Ho_Chi_Minh calendar days)
      if (reportTimeFilter !== 'all') {
        if (reportTimeFilter === 'today') {
          if (!isIsoInTodayVietnam(r.timestamp)) return false;
        } else if (reportTimeFilter === 'week') {
          if (!isIsoWithinLastDaysVietnam(r.timestamp, 7)) return false;
        }
      }

      return true;
    });
  }, [
    onlineResults,
    currentTeacher,
    teacherAssignments,
    reportClassFilter,
    reportSubjectFilter,
    reportSemesterFilter,
    reportGameFilter,
    reportModeFilter,
    reportStudentQuery,
    reportTimeFilter,
  ]);

  // Overall Statistics for self-learning
  const reportStats = useMemo(() => {
    const total = filteredResults.length;
    if (total === 0) {
      return {
        totalPlays: 0,
        avgFirstTryRate: 0,
        completionRate: 100,
        totalHints: 0,
        totalRetries: 0,
        uniqueStudents: 0,
      };
    }
    const totalQuestions = filteredResults.reduce((acc, r) => acc + (r.totalQuestions || 5), 0);
    const totalFirstTry = filteredResults.reduce((acc, r) => acc + (r.correctFirstTry || 0), 0);
    const totalHints = filteredResults.reduce((acc, r) => acc + (r.hintsUsed || 0), 0);
    const totalRetries = filteredResults.reduce((acc, r) => acc + (r.retryCount || 0), 0);
    const completedCount = filteredResults.filter((r) => r.isCompleted !== false).length;
    const uniqueStudents = new Set(filteredResults.map((r) => `${r.studentName}_${r.className}`)).size;

    return {
      totalPlays: total,
      avgFirstTryRate: totalQuestions > 0 ? Math.round((totalFirstTry / totalQuestions) * 100) : 0,
      completionRate: Math.round((completedCount / total) * 100),
      totalHints,
      totalRetries,
      uniqueStudents,
    };
  }, [filteredResults]);

  // Handle Export CSV / Excel
  const handleExportCSV = async () => {
    if (filteredResults.length === 0) {
      alert('Chưa có dữ liệu để xuất file.');
      return;
    }
    const XLSX = await import('xlsx');

    const headers = [
      'Mã học sinh',
      'Họ và tên học sinh',
      'Trường tiểu học',
      'Lớp',
      'Môn học',
      'Tên trò chơi',
      'Tuần',
      'Chế độ chơi',
      'Điểm số',
      'Tổng số câu',
      'Số câu đúng lần đầu',
      'Số lần trả lời sai',
      'Số lần thử lại',
      'Số lần dùng gợi ý',
      'Số lần nghe lại câu hỏi',
      'Thời gian làm bài (giây)',
      'Thời điểm hoàn thành',
      'Đánh giá NL tự học',
      'Nhận xét của giáo viên',
    ];

    const rows = filteredResults.map((r) => [
      `"${r.studentId || ''}"`,
      `"${r.studentName}"`,
      `"${r.schoolName}"`,
      `"${r.className}"`,
      `"${r.subject === 'math' ? 'Toán' : 'Tiếng Việt'}"`,
      `"${r.gameName}"`,
      r.week || '',
      `"${r.mode === 'assignment' ? 'Bài cô giao' : r.mode === 'test' ? 'Thử sức' : 'Luyện tập'}"`,
      r.totalCorrect,
      r.totalQuestions,
      r.correctFirstTry,
      r.incorrectCount || 0,
      r.retryCount || 0,
      r.hintsUsed || 0,
      r.questionReplayCount || 0,
      r.durationSeconds,
      `"${formatDateTimeVi(r.timestamp)}"`,
      `"${
        r.teacherEvaluation?.selfLearningLevel
          ? r.teacherEvaluation.selfLearningLevel === 'xuat_sac'
            ? 'Xuất sắc'
            : r.teacherEvaluation.selfLearningLevel === 'tot'
            ? 'Tốt'
            : r.teacherEvaluation.selfLearningLevel === 'dat'
            ? 'Đạt'
            : 'Chưa đạt'
          : 'Chưa đánh giá'
      }"`,
      `"${(r.teacherEvaluation?.comment || '').replace(/"/g, '""')}"`,
    ]);

    const detailRows = rows.map((row) => row.map((cell) =>
      typeof cell === 'string' ? cell.replace(/^"|"$/g, '').replace(/""/g, '"') : cell
    ));
    const studentMap = new Map<string, { id: string; name: string; school: string; className: string; plays: number; questions: number; correct: number; firstTry: number; hints: number; seconds: number }>();
    const skillMap = new Map<string, { school: string; className: string; subject: string; week: number | string; skill: string; students: Set<string>; plays: number; questions: number; firstTry: number; hints: number; seconds: number }>();
    filteredResults.forEach((r) => {
      const studentKey = [r.studentAuthUid || r.studentId || r.studentName, r.classId || r.className].join('|');
      const student = studentMap.get(studentKey) || { id: r.studentId || '', name: r.studentName, school: r.schoolName, className: r.className, plays: 0, questions: 0, correct: 0, firstTry: 0, hints: 0, seconds: 0 };
      student.plays++; student.questions += r.totalQuestions || 0; student.correct += r.totalCorrect || 0;
      student.firstTry += r.correctFirstTry || 0; student.hints += r.hintsUsed || 0; student.seconds += r.durationSeconds || 0;
      studentMap.set(studentKey, student);
      const subject = r.subject === 'math' ? 'Toán' : 'Tiếng Việt';
      const week = r.week || 'Chưa gắn tuần';
      const skillKey = [r.classId || r.className, subject, week, r.gameId].join('|');
      const skill = skillMap.get(skillKey) || { school: r.schoolName, className: r.className, subject, week, skill: r.gameName, students: new Set<string>(), plays: 0, questions: 0, firstTry: 0, hints: 0, seconds: 0 };
      skill.students.add(studentKey); skill.plays++; skill.questions += r.totalQuestions || 0;
      skill.firstTry += r.correctFirstTry || 0; skill.hints += r.hintsUsed || 0; skill.seconds += r.durationSeconds || 0;
      skillMap.set(skillKey, skill);
    });
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, XLSX.utils.aoa_to_sheet([headers, ...detailRows]), 'Ket qua chi tiet');
    XLSX.utils.book_append_sheet(workbook, XLSX.utils.aoa_to_sheet([
      ['Mã học sinh', 'Họ và tên', 'Trường', 'Lớp', 'Lượt học', 'Số câu', 'Số câu đúng', 'Đúng lần đầu', 'Tỷ lệ đúng lần đầu (%)', 'Gợi ý', 'Thời gian (giây)'],
      ...Array.from(studentMap.values()).map((r) => [r.id, r.name, r.school, r.className, r.plays, r.questions, r.correct, r.firstTry, r.questions ? Math.round(r.firstTry / r.questions * 100) : 0, r.hints, r.seconds]),
    ]), 'Tong hop hoc sinh');
    XLSX.utils.book_append_sheet(workbook, XLSX.utils.aoa_to_sheet([
      ['Trường', 'Lớp', 'Môn', 'Tuần', 'Kỹ năng / trò chơi', 'Số học sinh', 'Lượt học', 'Số câu', 'Đúng lần đầu', 'Tỷ lệ đúng lần đầu (%)', 'Gợi ý', 'Thời gian (giây)'],
      ...Array.from(skillMap.values()).map((r) => [r.school, r.className, r.subject, r.week, r.skill, r.students.size, r.plays, r.questions, r.firstTry, r.questions ? Math.round(r.firstTry / r.questions * 100) : 0, r.hints, r.seconds]),
    ]), 'Tuan va ky nang');
    XLSX.writeFile(workbook, `Bao_Cao_Tu_Hoc_${currentTeacher?.username || 'giao-vien'}_${getTodayYmdVietnam()}.xlsx`);
    sound.playCorrect();
  };

  // Open Teacher Evaluation Modal
  const handleOpenEvaluationModal = (record: GameResultRecord) => {
    setEvaluatingResult(record);
    setEvalLevel(record.teacherEvaluation?.selfLearningLevel || 'dat');
    setEvalComment(record.teacherEvaluation?.comment || '');
    setEvalSuccessMsg('');
  };

  // Submit Teacher Evaluation to Server
  const handleSubmitEvaluation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!evaluatingResult || !currentTeacher) return;
    setIsSubmittingEval(true);
    const ok = await submitOnlineTeacherEvaluation(
      evaluatingResult.id,
      evalLevel,
      evalComment,
      currentTeacher.fullName
    );
    setIsSubmittingEval(false);
    if (ok) {
      setEvalSuccessMsg('✓ Đã lưu nhận xét đánh giá năng lực tự học của học sinh lên máy chủ!');
      sound.playCorrect();
      setTimeout(() => {
        setEvaluatingResult(null);
        setEvalSuccessMsg('');
        loadFreshOnlineResults();
      }, 1500);
    } else {
      alert('Không thể lưu nhận xét trực tuyến. Vui lòng thử lại.');
    }
  };

  // ==================== RENDER: NOT LOGGED IN ====================
  if (!currentTeacher) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-amber-50 via-white to-amber-100/50 flex flex-col justify-between p-4 sm:p-6 lg:p-8">
        <div className="max-w-4xl mx-auto w-full pt-4 space-y-8 animate-fade-in">
          {/* Top Back bar */}
          <div className="flex items-center justify-between">
            <button
              onClick={onNavigateToStudent}
              className="px-4 py-2 rounded-2xl bg-white hover:bg-amber-50 border-2 border-amber-300 text-amber-950 font-bold text-xs sm:text-sm flex items-center gap-2 shadow-xs transition-all cursor-pointer"
            >
              <Home className="w-4 h-4" /> Về trang học sinh (/)
            </button>
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold border border-amber-300">
              <ShieldCheck className="w-4 h-4 text-amber-700" />
              <span>Cổng Giáo Viên Xác Thực Máy Chủ</span>
            </div>
          </div>

          {/* Login Card */}
          <div className="bg-white rounded-3xl p-6 sm:p-10 border-4 border-amber-300 shadow-2xl space-y-6 max-w-xl mx-auto">
            <div className="text-center space-y-2">
              <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-amber-500 to-amber-600 text-white flex items-center justify-center text-3xl mx-auto shadow-md">
                🔐
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-800 tracking-tight">
                ĐĂNG NHẬP GIÁO VIÊN
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 font-medium">
                Khu vực quản lý lớp, giao bài tập và báo cáo kết quả tự học lớp 1
              </p>
            </div>

            {isCheckingSession && (
              <div className="p-3 bg-amber-50 border border-amber-200 text-amber-900 rounded-2xl text-xs font-semibold text-center">
                Đang kiểm tra phiên đăng nhập an toàn với máy chủ...
              </div>
            )}

            {loginError && (
              <div className="p-3 bg-rose-50 border-2 border-rose-300 text-rose-800 rounded-2xl text-xs sm:text-sm font-semibold flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            {/* Official Google OAuth Sign-In & Owner Recovery */}
            <div className="space-y-2.5">
              <button
                type="button"
                onClick={handleGoogleLogin}
                disabled={isGoogleLoading || isLoggingIn}
                className="w-full py-3.5 px-4 rounded-2xl bg-white hover:bg-slate-50 border-2 border-slate-300 text-slate-800 font-black text-sm flex items-center justify-center gap-3 shadow-sm transition-all cursor-pointer disabled:opacity-60"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
                  <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z" />
                  <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z" />
                  <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z" />
                </svg>
                <span>
                  {isGoogleLoading ? 'Đang xác thực với Google...' : 'ĐĂNG NHẬP BẰNG GOOGLE'}
                </span>
              </button>
              <p className="text-[11px] text-slate-500 text-center leading-relaxed">
                Chủ sở hữu sáng kiến (<strong>vothihongdao1996@gmail.com</strong>) hoặc giáo viên đã liên kết email Google có thể đăng nhập & khôi phục tài khoản an toàn qua nút trên.
              </p>
            </div>

            <div className="relative flex py-1 items-center">
              <div className="flex-grow border-t border-slate-200" />
              <span className="shrink mx-3 text-[11px] font-black text-slate-400 uppercase tracking-wider">Hoặc đăng nhập bằng mật khẩu</span>
              <div className="flex-grow border-t border-slate-200" />
            </div>

            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                  Tên tài khoản hoặc email giáo viên:
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={usernameInput}
                    onChange={(e) => setUsernameInput(e.target.value)}
                    placeholder="Ví dụ: giaovien.dao"
                    className="w-full pl-10 pr-4 py-3 rounded-2xl border-2 border-amber-200 focus:border-amber-500 focus:outline-hidden font-semibold text-sm bg-slate-50 focus:bg-white transition-colors"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                  Mật khẩu hoặc mã kích hoạt:
                </label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="Nhập mật khẩu tài khoản của thầy/cô"
                    className="w-full pl-10 pr-4 py-3 rounded-2xl border-2 border-amber-200 focus:border-amber-500 focus:outline-hidden font-semibold text-sm bg-slate-50 focus:bg-white transition-colors"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoggingIn || isGoogleLoading}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-black text-sm sm:text-base shadow-lg shadow-amber-500/20 active:scale-95 transition-all cursor-pointer disabled:opacity-60"
              >
                {isLoggingIn ? 'ĐANG XÁC THỰC...' : 'ĐĂNG NHẬP VÀO HỆ THỐNG'}
              </button>
            </form>
          </div>
        </div>

        <footer className="text-center text-xs text-slate-500 pt-6">
          Hệ thống Quản lý Giáo viên – Học vui cùng Ong Vàng © Sáng kiến cô Võ Thị Hồng Đào
        </footer>
      </div>
    );
  }

  // ==================== RENDER: AUTHENTICATED TEACHER PORTAL ====================
  return (
    <div className="min-h-screen bg-slate-50/60 text-slate-800 flex flex-col">
      {/* Top Navbar for Teacher */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b-2 border-amber-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-400 flex items-center justify-center text-xl shadow">
              🐝
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-black text-slate-800 tracking-tight">
                  CỔNG GIÁO VIÊN
                </h1>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-black uppercase border flex items-center gap-1.5 ${
                    currentTeacher.role === 'quan_tri_chinh'
                      ? 'bg-gradient-to-r from-amber-300 via-yellow-300 to-amber-400 text-amber-950 border-amber-500 shadow-xs ring-1 ring-amber-400'
                      : currentTeacher.role === 'quan_tri_truong'
                      ? 'bg-blue-100 text-blue-900 border-blue-300'
                      : 'bg-emerald-100 text-emerald-900 border-emerald-300'
                  }`}
                >
                  {currentTeacher.role === 'quan_tri_chinh' ? (
                    <>
                      <span>👑</span>
                      <span>QUẢN TRỊ VIÊN CHÍNH (Tác giả Sáng kiến)</span>
                    </>
                  ) : currentTeacher.role === 'quan_tri_truong' ? (
                    'Quản trị trường'
                  ) : (
                    'Giáo viên bộ môn'
                  )}
                </span>
              </div>
              <p className="text-xs text-slate-500 font-semibold truncate max-w-xs sm:max-w-md">
                {currentTeacher.fullName} – {currentTeacher.schoolName}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Author Security, Google Verification & Password Recovery */}
            {(currentTeacher.username === 'giaovien.dao' || currentTeacher.email?.includes('vothihongdao') || currentTeacher.role === 'quan_tri_chinh') ? (
              <div className="flex items-center gap-1.5">
                {currentTeacher.role !== 'quan_tri_chinh' ? (
                  <button
                    type="button"
                    onClick={() => {
                      setShowAuthorModal(true);
                      setAuthorPasskeyInput('');
                      setAuthorElevateError('');
                    }}
                    className="px-3.5 py-1.5 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-amber-950 font-black text-xs flex items-center gap-1.5 shadow-sm transition-all cursor-pointer border border-amber-300"
                    title="Xác thực tác giả để quản lý toàn bộ trường, lớp, giáo viên và bài tập"
                  >
                    <Award className="w-4 h-4 text-amber-900" />
                    <span>👑 Xác thực Tác giả / Bảo mật</span>
                  </button>
                ) : (
                  <div className="flex items-center gap-1.5">
                    <span className="px-3 py-1.5 rounded-2xl bg-gradient-to-r from-amber-200 to-yellow-300 text-amber-950 font-black text-xs flex items-center gap-1.5 border border-amber-400 shadow-xs">
                      <Award className="w-4 h-4 text-amber-800" />
                      <span>👑 Tác Giả Sáng Kiến – Quản Trị Tối Cao</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setShowAuthorModal(true);
                        setAuthorElevateError('');
                        setAuthorElevateMsg('');
                      }}
                      className="px-2.5 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold transition-colors cursor-pointer border border-amber-300"
                      title="Đổi mật khẩu đăng nhập và quản lý Passkey"
                    >
                      Bảo mật & Mật khẩu
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setShowAuthorModal(true);
                  setAuthorElevateError('');
                  setAuthorElevateMsg('');
                }}
                className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors cursor-pointer border border-slate-300"
                title="Đổi mật khẩu tài khoản"
              >
                Đổi mật khẩu
              </button>
            )}

            <button
              onClick={onNavigateToStudent}
              className="px-3.5 py-1.5 rounded-2xl bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Chuyển sang giao diện học sinh để làm bài thử"
            >
              <Home className="w-3.5 h-3.5" /> Xem Trang Học Sinh (/)
            </button>

            <button
              onClick={handleLogout}
              className="px-3 py-1.5 rounded-2xl bg-slate-100 hover:bg-rose-100 text-slate-600 hover:text-rose-700 font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Đăng xuất khỏi cổng giáo viên"
            >
              <LogOut className="w-3.5 h-3.5" /> Đăng xuất
            </button>
          </div>
        </div>

        {/* 5 Navigation Tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center gap-2 overflow-x-auto border-t border-slate-100 pt-2 pb-1">
          <button
            onClick={() => setActiveTab('assignments')}
            className={`px-4 py-2 rounded-2xl font-black text-xs sm:text-sm flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'assignments'
                ? 'bg-amber-500 text-white shadow-sm'
                : 'text-slate-600 hover:bg-amber-50 hover:text-amber-900'
            }`}
          >
            <span>📝 GIAO BÀI TẬP</span>
            <span className="w-5 h-5 rounded-full bg-white/20 text-white text-[11px] flex items-center justify-center font-bold">
              {teacherAssignments.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('ai_generator')}
            className={`px-4 py-2 rounded-2xl font-black text-xs sm:text-sm flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'ai_generator'
                ? 'bg-amber-500 text-white shadow-sm'
                : 'text-slate-600 hover:bg-amber-50 hover:text-amber-900'
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>AI HỖ TRỢ TẠO BÀI</span>
          </button>

          <button
            onClick={() => setActiveTab('questions')}
            className={`px-4 py-2 rounded-2xl font-black text-xs sm:text-sm flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'questions'
                ? 'bg-amber-500 text-white shadow-sm'
                : 'text-slate-600 hover:bg-amber-50 hover:text-amber-900'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>NGÂN HÀNG CÂU HỎI</span>
          </button>

          <button
            onClick={() => setActiveTab('classes')}
            className={`px-4 py-2 rounded-2xl font-black text-xs sm:text-sm flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'classes'
                ? 'bg-amber-500 text-white shadow-sm'
                : 'text-slate-600 hover:bg-amber-50 hover:text-amber-900'
            }`}
          >
            <School className="w-4 h-4" />
            <span>QUẢN LÝ TRƯỜNG & LỚP</span>
          </button>

          <button
            onClick={() => setActiveTab('students')}
            className={`px-4 py-2 rounded-2xl font-black text-xs sm:text-sm flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'students'
                ? 'bg-amber-500 text-white shadow-sm'
                : 'text-slate-600 hover:bg-amber-50 hover:text-amber-900'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>HỒ SƠ HỌC SINH</span>
          </button>

          <button
            onClick={() => setActiveTab('reports')}
            className={`px-4 py-2 rounded-2xl font-black text-xs sm:text-sm flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'reports'
                ? 'bg-amber-500 text-white shadow-sm'
                : 'text-slate-600 hover:bg-amber-50 hover:text-amber-900'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>BÁO CÁO KẾT QUẢ</span>
          </button>

          <button
            onClick={() => setActiveTab('pronunciation')}
            className={`px-4 py-2 rounded-2xl font-black text-xs sm:text-sm flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'pronunciation'
                ? 'bg-amber-500 text-white shadow-sm'
                : 'text-slate-600 hover:bg-amber-50 hover:text-amber-900'
            }`}
          >
            <Mic className="w-4 h-4" />
            <span>KIỂM TRA PHÁT ÂM</span>
          </button>

          {canAccessContentAudit(currentTeacher) && (
            <button
              onClick={() => setActiveTab('content_audit')}
              className={`px-4 py-2 rounded-2xl font-black text-xs sm:text-sm flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'content_audit'
                  ? 'bg-amber-500 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-amber-50 hover:text-amber-900'
              }`}
            >
              <ClipboardCheck className="w-4 h-4" />
              <span>KIỂM ĐỊNH HỌC LIỆU</span>
            </button>
          )}
        </div>
      </header>

      {/* Main Tab Content */}
      <main className="max-w-7xl w-full mx-auto p-4 sm:p-6 grow space-y-6">
        {/* ==================== TAB 1: GIAO BÀI TẬP ==================== */}
        {activeTab === 'assignments' && (
          <div className="space-y-6 animate-fade-in">
            {/* Create Assignment Form Card */}
            <div className="bg-white rounded-3xl p-5 sm:p-8 border-3 border-amber-300 shadow-md space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-amber-200">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center font-bold">
                    ✍
                  </div>
                  <div>
                    <h2 className="text-lg sm:text-xl font-black text-slate-800">
                      TẠO BÀI TẬP MỚI CHO HỌC SINH
                    </h2>
                    <p className="text-xs text-slate-500 font-medium">
                      Giao bài theo đúng trường và lớp được phân công trong cơ sở dữ liệu
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-100 text-amber-950 border border-amber-300">
                    Trường: {currentSchoolEntity?.name} ({currentSchoolEntity?.code})
                  </span>
                </div>
              </div>

              {createSuccessMsg && (
                <div className="p-3 bg-emerald-50 border-2 border-emerald-300 text-emerald-800 rounded-2xl text-xs sm:text-sm font-semibold flex items-center gap-2 animate-bounce">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{createSuccessMsg}</span>
                </div>
              )}

              {createErrorMsg && (
                <div className="p-3 bg-rose-50 border-2 border-rose-300 text-rose-900 rounded-2xl text-xs sm:text-sm font-semibold flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>{createErrorMsg}</span>
                </div>
              )}

              <form onSubmit={handleCreateAssignment} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Tiêu đề bài tập */}
                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-xs font-bold text-slate-700 uppercase">
                      Tiêu đề bài tập:
                    </label>
                    <input
                      type="text"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      placeholder="Ví dụ: Ôn tập cuối tuần: Đếm số và so sánh trong phạm vi 10"
                      className="w-full px-4 py-2.5 rounded-2xl border-2 border-amber-200 focus:border-amber-500 focus:outline-hidden font-semibold text-sm bg-slate-50 focus:bg-white transition-colors"
                      required
                    />
                  </div>

                  {/* Chọn Trường học (Dành cho Quản trị chính hoặc chọn trường) */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase flex items-center justify-between">
                      <span>Trường tiểu học:</span>
                      {currentTeacher.role === 'quan_tri_chinh' && (
                        <span className="text-[10px] text-amber-700 font-semibold">(Toàn quyền chọn trường)</span>
                      )}
                    </label>
                    {currentTeacher.role === 'quan_tri_chinh' ? (
                      <select
                        value={selectedSchoolId}
                        onChange={(e) => setSelectedSchoolId(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-2xl border-2 border-amber-200 focus:border-amber-500 focus:outline-hidden font-bold text-sm bg-white cursor-pointer"
                      >
                        {allSchools.map((sch) => (
                          <option key={sch.id} value={sch.id}>
                            {sch.name} [{sch.code}] – {sch.province || 'Đà Nẵng'}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <div className="px-4 py-2.5 rounded-2xl border-2 border-amber-100 bg-amber-50/50 font-bold text-sm text-slate-800 flex items-center justify-between">
                        <span>{currentSchoolEntity?.name}</span>
                        <span className="text-xs text-amber-800 bg-amber-200/80 px-2 py-0.5 rounded-md font-mono">
                          {currentSchoolEntity?.code}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Chọn Lớp giao bài (Được phân quyền từ CSDL) */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-slate-700 uppercase">
                        Chọn Lớp giao bài (Được phân quyền):
                      </label>
                      <span className="text-[11px] text-slate-500 font-semibold">
                        {authorizedClassEntities.length} lớp khả dụng
                      </span>
                    </div>

                    {authorizedClassEntities.length > 0 ? (
                      <div className="space-y-2">
                        {authorizedClassEntities.length > 5 && (
                          <div className="relative">
                            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                            <input
                              type="text"
                              value={classFilterInForm}
                              onChange={(e) => setClassFilterInForm(e.target.value)}
                              placeholder="Tìm nhanh lớp (ví dụ: 1/5, 1/26, 1A)..."
                              className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-amber-200 text-xs font-medium bg-slate-50 focus:bg-white focus:outline-hidden"
                            />
                          </div>
                        )}
                        <select
                          value={newClassId}
                          onChange={(e) => setNewClassId(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-2xl border-2 border-amber-200 focus:border-amber-500 focus:outline-hidden font-bold text-sm bg-white cursor-pointer"
                        >
                          {displayedClassesInForm.map((c) => (
                            <option key={c.id} value={c.id}>
                              Lớp {c.name} (Mã: {c.joinCode}) – {currentSchoolEntity?.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    ) : (
                      <div className="p-3 bg-amber-50 border-2 border-amber-300 rounded-2xl text-xs space-y-2">
                        <div className="flex items-center gap-2 text-amber-900 font-bold">
                          <AlertCircle className="w-4 h-4 text-amber-700 shrink-0" />
                          <span>Thầy/cô chưa được phân công lớp nào tại trường này!</span>
                        </div>
                        <p className="text-slate-600">
                          Vui lòng chuyển sang tab <strong>QUẢN LÝ TRƯỜNG & LỚP</strong> để nhận phân công lớp hoặc liên hệ quản trị trường.
                        </p>
                        <button
                          type="button"
                          onClick={() => setActiveTab('classes')}
                          className="px-3 py-1 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-bold text-xs cursor-pointer shadow-xs"
                        >
                          Đến Quản lý Lớp ngay
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase">
                      Môn học:
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setNewSubject('math');
                          const first = getGamesForSubjectAndSemester('math', newSemester)[0];
                          if (first) {
                            setNewGameId(first.id);
                            setNewLevel(getGameLevelForSemester(first, newSemester));
                          }
                        }}
                        className={`py-2 px-3 rounded-2xl text-xs font-black transition-all cursor-pointer ${
                          newSubject === 'math'
                            ? 'bg-amber-500 text-white shadow-xs'
                            : 'bg-amber-50 text-amber-900 border border-amber-200'
                        }`}
                      >
                        🔢 Toán học
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setNewSubject('vietnamese');
                          const first = getGamesForSubjectAndSemester('vietnamese', newSemester)[0];
                          if (first) {
                            setNewGameId(first.id);
                            setNewLevel(getGameLevelForSemester(first, newSemester));
                          }
                        }}
                        className={`py-2 px-3 rounded-2xl text-xs font-black transition-all cursor-pointer ${
                          newSubject === 'vietnamese'
                            ? 'bg-emerald-600 text-white shadow-xs'
                            : 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                        }`}
                      >
                        🌸 Tiếng Việt
                      </button>
                    </div>
                  </div>

                  {/* Chọn Học kì */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase">
                      Học kì (Theo phân phối chương trình):
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setNewSemester('hk1');
                          const avail = getGamesForSubjectAndSemester(newSubject, 'hk1');
                          const target = avail.find((g) => g.id === newGameId) || avail[0];
                          if (target) {
                            setNewGameId(target.id);
                            setNewLevel(getGameLevelForSemester(target, 'hk1'));
                          }
                          setCreateErrorMsg('');
                        }}
                        className={`py-2 px-3 rounded-2xl text-xs font-black transition-all cursor-pointer ${
                          newSemester === 'hk1'
                            ? 'bg-orange-500 text-white shadow-xs'
                            : 'bg-orange-50 text-orange-900 border border-orange-200'
                        }`}
                      >
                        🌻 Học kì I (T1–18)
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setNewSemester('hk2');
                          const avail = getGamesForSubjectAndSemester(newSubject, 'hk2');
                          const target = avail.find((g) => g.id === newGameId) || avail[0];
                          if (target) {
                            setNewGameId(target.id);
                            setNewLevel(getGameLevelForSemester(target, 'hk2'));
                          }
                          setCreateErrorMsg('');
                        }}
                        className={`py-2 px-3 rounded-2xl text-xs font-black transition-all cursor-pointer ${
                          newSemester === 'hk2'
                            ? 'bg-sky-600 text-white shadow-xs'
                            : 'bg-sky-50 text-sky-900 border border-sky-200'
                        }`}
                      >
                        🚀 Học kì II (T19–35)
                      </button>
                    </div>
                  </div>

                  {/* Phạm vi tuần học khi giao bài Tiếng Việt – Học kì I */}
                  {newSubject === 'vietnamese' && newSemester === 'hk1' && (
                    <div className="space-y-2.5 md:col-span-2 p-3.5 rounded-2xl bg-emerald-50/70 border-2 border-emerald-200">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <label className="text-xs font-black text-emerald-900 uppercase flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-emerald-700" />
                          <span>Phạm vi tuần học (Tiếng Việt HK I — học sinh không tự đổi khi làm bài):</span>
                        </label>
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] font-bold text-slate-600">Tuần đã học xong:</span>
                          <select
                            value={newCompletedWeek}
                            onChange={(e) => {
                              const nextW = Number(e.target.value) || 1;
                              setNewCompletedWeek(nextW);
                              if (nextW !== 18 && newWeekMode === 'all_semester') {
                                setNewWeekMode('single_week');
                              }
                              setCreateErrorMsg('');
                            }}
                            className="px-2.5 py-1 rounded-xl border border-emerald-300 bg-white text-xs font-black text-emerald-950 cursor-pointer"
                          >
                            {HK1_WEEKS.map((w) => (
                              <option key={w} value={w}>
                                Tuần {w}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {(() => {
                        const syl = getVnHk1WeekSyllabus(newCompletedWeek);
                        return syl ? (
                          <div className="px-3 py-1.5 rounded-xl bg-white/90 border border-emerald-200 text-[11px] text-slate-700 font-semibold">
                            <span className="font-black text-emerald-800">
                              Trọng tâm Tuần {syl.week}:
                            </span>{' '}
                            {syl.focusSummary}
                          </div>
                        ) : null;
                      })()}

                      <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                        {(
                          [
                            { id: 'single_week', label: `Luyện tập Tuần ${newCompletedWeek}`, disabled: false },
                            {
                              id: 'last_two_weeks',
                              label:
                                newCompletedWeek === 1
                                  ? 'Hai tuần gần nhất (Tuần 1)'
                                  : `Ôn tập hai tuần gần nhất (Tuần ${newCompletedWeek - 1}–${newCompletedWeek})`,
                              disabled: false,
                            },
                            {
                              id: 'cumulative_to_week',
                              label: `Ôn tập kiến thức đã học (Tuần 1–${newCompletedWeek})`,
                              disabled: false,
                            },
                            {
                              id: 'all_semester',
                              label: 'Ôn tập toàn bộ Học kì I',
                              disabled: newCompletedWeek !== 18,
                            },
                          ] as { id: WeekFilterMode; label: string; disabled: boolean }[]
                        ).map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            disabled={opt.disabled}
                            onClick={() => {
                              if (opt.disabled) return;
                              setNewWeekMode(opt.id);
                              setCreateErrorMsg('');
                            }}
                            title={
                              opt.disabled
                                ? 'Chỉ mở khi giáo viên chọn Tuần 18'
                                : opt.label
                            }
                            className={`px-3 py-1.5 rounded-xl font-bold transition-all border ${
                              opt.disabled
                                ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
                                : newWeekMode === opt.id
                                ? 'bg-emerald-600 text-white border-emerald-700 shadow-xs cursor-pointer'
                                : 'bg-white text-emerald-900 border-emerald-200 hover:bg-emerald-100/60 cursor-pointer'
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="space-y-1.5 md:col-span-2">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <label className="text-xs font-bold text-slate-700 uppercase">
                        Chọn Trò chơi tương tác ({gamesForSubject.length} trò thuộc {newSemester === 'hk1' ? 'Học kì I' : 'Học kì II'}):
                      </label>
                      {(() => {
                        const totalBank = getApprovedQuestionsForGame(newGameId, newSemester).length;
                        const matching = getApprovedQuestionsForGame(newGameId, newSemester, activeAssignWeekFilter).length;
                        return (
                          <span className="text-[11px] font-bold text-emerald-700">
                            Phù hợp phạm vi: <strong>{matching} câu</strong> (Tổng ngân hàng: {totalBank} câu)
                          </span>
                        );
                      })()}
                    </div>
                    <select
                      value={newGameId}
                      onChange={(e) => {
                        const gid = e.target.value;
                        setNewGameId(gid);
                        const chosen = ALL_GAMES.find((g) => g.id === gid);
                        if (chosen) {
                          setNewLevel(getGameLevelForSemester(chosen, newSemester));
                        }
                        setCreateErrorMsg('');
                      }}
                      className="w-full px-4 py-2.5 rounded-2xl border-2 border-amber-200 focus:border-amber-500 focus:outline-hidden font-bold text-sm bg-white cursor-pointer"
                    >
                      {gamesForSubject.map((g, idx) => (
                        <option key={g.id} value={g.id}>
                          #{idx + 1}. {getGameNameForSemester(g, newSemester)} — Mức {getGameLevelForSemester(g, newSemester)} ({getGameWeekLabelForSemester(g, newSemester)})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 uppercase">
                        Số lượng câu hỏi (5, 10, 15, 20 câu):
                      </label>
                      {(() => {
                        const avail = getApprovedQuestionsForGame(newGameId, newSemester, activeAssignWeekFilter).length;
                        const scopeNote =
                          newSubject === 'vietnamese' && newSemester === 'hk1'
                            ? getWeekFilterSummaryLabel(
                                { mode: newWeekMode, completedWeek: newCompletedWeek },
                                'hk1'
                              )
                            : newSemester === 'hk1'
                            ? 'Học kì I'
                            : 'Học kì II';
                        const countOptions = [3, 5, 6, 8, 10, 15, 20];
                        return (
                          <>
                            <select
                              value={newCount}
                              onChange={(e) => {
                                setNewCount(Number(e.target.value));
                                setCreateErrorMsg('');
                              }}
                              className="w-full px-4 py-2.5 rounded-2xl border-2 border-amber-200 font-bold text-sm bg-white cursor-pointer"
                            >
                              {countOptions.map((cnt) => (
                                <option key={cnt} value={cnt} disabled={cnt > avail}>
                                  {cnt} câu hỏi{cnt > avail ? ` (chưa đủ — hiện có ${avail} câu)` : ''}
                                </option>
                              ))}
                            </select>
                            {newCount > avail ? (
                              <p className="text-[11px] font-bold text-rose-600">
                                Hiện có {avail} câu hợp lệ trong phạm vi {scopeNote} (chưa đủ {newCount} câu). Thầy/Cô chọn số câu ≤ {avail} hoặc mở rộng phạm vi tuần.
                              </p>
                            ) : (
                              <p className="text-[11px] font-medium text-emerald-700">
                                Đủ {newCount}/{avail} câu hợp lệ trong phạm vi {scopeNote}.
                              </p>
                            )}
                          </>
                        );
                      })()}
                    </div>

                    <div className="space-y-2.5">
                      {(() => {
                        const todayVn = getTodayYmdVietnam();
                        const minDueYmd =
                          newAssignedDate && newAssignedDate > todayVn ? newAssignedDate : todayVn;
                        const liveDateCheck = validateAssignmentDatesVietnam({
                          assignedDateYmd: newAssignedDate,
                          dueDateYmd: newDueDate,
                          dueTimeHm: newDueTime,
                        });
                        const dueHour = newDueTime ? newDueTime.slice(0, 2) : '23';
                        const dueMinute = newDueTime ? newDueTime.slice(3, 5) : '59';

                        return (
                          <>
                            <div className="space-y-1">
                              <label className="text-xs font-bold text-slate-700 uppercase">
                                Ngày giao bài (DD/MM/YYYY):
                              </label>
                              <VietnameseDatePicker
                                value={newAssignedDate}
                                onChange={(nextYmd) => {
                                  const resolved = nextYmd || getTodayYmdVietnam();
                                  setNewAssignedDate(resolved);
                                }}
                                allowClear={false}
                                align="left"
                                placeholder="DD/MM/YYYY (mặc định hôm nay)"
                                ariaLabel="Chọn ngày giao bài theo định dạng DD/MM/YYYY"
                              />
                            </div>

                            <div className="space-y-1">
                              <label className="text-xs font-bold text-slate-700 uppercase">
                                Hạn nộp bài (DD/MM/YYYY):
                              </label>
                              <VietnameseDatePicker
                                value={newDueDate}
                                onChange={(nextYmd) => {
                                  setNewDueDate(nextYmd);
                                  if (!nextYmd) setNewDueTime('');
                                }}
                                minYmd={minDueYmd}
                                minErrorMessage={
                                  newAssignedDate && newAssignedDate > todayVn
                                    ? `Hạn nộp không được trước ngày giao bài (${formatDateVi(newAssignedDate)}).`
                                    : `Không thể chọn hạn nộp trong quá khứ (tối thiểu từ hôm nay ${formatDateVi(todayVn)}).`
                                }
                                placeholder="DD/MM/YYYY (vd: 07/12/2026)"
                                ariaLabel="Chọn hạn nộp bài theo định dạng DD/MM/YYYY"
                              />
                            </div>

                            {newDueDate && (
                              <div className="p-2.5 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-1.5">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <span className="text-[11px] font-bold text-amber-950">
                                    Giờ hạn nộp (giờ Việt Nam):
                                  </span>
                                  <div className="flex items-center gap-1.5 text-xs">
                                    <button
                                      type="button"
                                      onClick={() => setNewDueTime('')}
                                      className={`px-2 py-0.5 rounded-lg text-[11px] font-bold cursor-pointer transition-colors ${
                                        !newDueTime
                                          ? 'bg-amber-500 text-white'
                                          : 'bg-white text-slate-600 border border-amber-200 hover:bg-amber-100'
                                      }`}
                                    >
                                      Mặc định 23:59
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        if (!newDueTime) setNewDueTime('20:00');
                                      }}
                                      className={`px-2 py-0.5 rounded-lg text-[11px] font-bold cursor-pointer transition-colors ${
                                        newDueTime
                                          ? 'bg-amber-500 text-white'
                                          : 'bg-white text-slate-600 border border-amber-200 hover:bg-amber-100'
                                      }`}
                                    >
                                      Chọn giờ cụ thể
                                    </button>
                                  </div>
                                </div>

                                {newDueTime ? (
                                  <div className="flex items-center gap-2">
                                    <select
                                      aria-label="Giờ hạn nộp (00 đến 23 giờ)"
                                      value={dueHour}
                                      onChange={(e) => setNewDueTime(`${e.target.value}:${dueMinute}`)}
                                      className="px-2.5 py-1 rounded-xl border border-amber-300 bg-white text-xs font-bold text-slate-800 font-mono"
                                    >
                                      {Array.from({ length: 24 }, (_, h) => String(h).padStart(2, '0')).map((hh) => (
                                        <option key={hh} value={hh}>
                                          {hh} giờ
                                        </option>
                                      ))}
                                    </select>
                                    <span className="font-black text-slate-500">:</span>
                                    <select
                                      aria-label="Phút hạn nộp"
                                      value={dueMinute}
                                      onChange={(e) => setNewDueTime(`${dueHour}:${e.target.value}`)}
                                      className="px-2.5 py-1 rounded-xl border border-amber-300 bg-white text-xs font-bold text-slate-800 font-mono"
                                    >
                                      {['00', '15', '30', '45', '59'].map((mm) => (
                                        <option key={mm} value={mm}>
                                          {mm} phút
                                        </option>
                                      ))}
                                    </select>
                                  </div>
                                ) : (
                                  <p className="text-[11px] text-amber-900 font-medium">
                                    Hạn nộp áp dụng đến <strong>23:59 ngày {formatDateVi(newDueDate)}</strong> (múi giờ Việt Nam UTC+7).
                                  </p>
                                )}
                              </div>
                            )}

                            {!liveDateCheck.valid && liveDateCheck.error && (
                              <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-300 text-[11px] font-bold text-rose-700 leading-snug">
                                ⚠️ {liveDateCheck.error}
                              </div>
                            )}
                          </>
                        );
                      })()}

                      <label className="flex items-start gap-2 pt-1 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={newAllowLateSubmission}
                          onChange={(e) => setNewAllowLateSubmission(e.target.checked)}
                          className="mt-0.5 w-4 h-4 rounded accent-amber-600 cursor-pointer shrink-0"
                        />
                        <span className="text-[11px] text-slate-700 leading-snug">
                          <strong className="text-slate-800">Cho phép học sinh nộp bài sau hạn</strong> (mặc định bật để không gây áp lực cho học sinh lớp 1; nộp sau hạn sẽ hiển thị <em>Nộp muộn</em> và không trừ điểm hay sao).
                        </span>
                      </label>
                    </div>
                  </div>

                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-xs font-bold text-slate-700 uppercase">
                      Lời nhắn / Hướng dẫn của giáo viên gửi học sinh:
                    </label>
                    <input
                      type="text"
                      value={newInstructions}
                      onChange={(e) => setNewInstructions(e.target.value)}
                      placeholder="Ví dụ: Các con lắng nghe kỹ câu hỏi và tự giác làm bài nhé!"
                      className="w-full px-4 py-2.5 rounded-2xl border-2 border-amber-200 text-sm font-semibold bg-slate-50 focus:bg-white"
                    />
                  </div>
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    type="submit"
                    className="px-8 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-black text-sm shadow-md transition-all active:scale-95 cursor-pointer flex items-center gap-2"
                  >
                    <span>🚀 PHÁT BÀI TẬP CHO HỌC SINH</span>
                  </button>
                </div>
              </form>
            </div>

            {/* List of Active Assignments */}
            {(() => {
              const displayedTeacherAssignments = teacherAssignments.filter((a) =>
                assignmentSemesterFilter === 'all' ? true : inferSemesterForAssignment(a) === assignmentSemesterFilter
              );
              return (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base sm:text-lg font-black text-slate-800 flex items-center gap-2">
                  <span>DANH SÁCH BÀI ĐÃ GIAO</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">
                    {displayedTeacherAssignments.length} bài
                  </span>
                </h3>
                <div className="flex items-center gap-1 bg-white p-1 rounded-2xl border border-amber-200 text-xs">
                  {([
                    { key: 'all', label: 'Tất cả HK' },
                    { key: 'hk1', label: 'Học kì I' },
                    { key: 'hk2', label: 'Học kì II' },
                  ] as const).map((tab) => (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setAssignmentSemesterFilter(tab.key)}
                      className={`px-3 py-1 rounded-xl font-bold cursor-pointer transition-all ${
                        assignmentSemesterFilter === tab.key
                          ? tab.key === 'hk2'
                            ? 'bg-sky-600 text-white'
                            : 'bg-amber-500 text-white'
                          : 'text-slate-600 hover:bg-amber-50'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {displayedTeacherAssignments.length === 0 ? (
                <div className="p-8 text-center bg-white rounded-3xl border-2 border-dashed border-amber-200 space-y-2">
                  <p className="text-sm font-bold text-slate-500">Chưa có bài tập nào phù hợp bộ lọc học kì này.</p>
                  <p className="text-xs text-slate-400">Hãy điền thông tin vào biểu mẫu phía trên để giao bài tập!</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {displayedTeacherAssignments.map((assign) => {
                    const subs = allSubmissions.filter((s) => s.assignmentId === assign.id);
                    const completedSubs = subs.filter((s) => s.isCompleted);
                    const completedStudentCount = new Set(
                      completedSubs.map((s) => s.studentId || s.studentName.trim().toLowerCase())
                    ).size;
                    const assignSem = inferSemesterForAssignment(assign);

                    return (
                      <div
                        key={assign.id}
                        className="bg-white rounded-3xl p-5 border-2 border-amber-200 shadow-xs hover:border-amber-300 transition-all space-y-3"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span
                                className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${
                                  assign.subject === 'math'
                                    ? 'bg-amber-100 text-amber-900'
                                    : 'bg-emerald-100 text-emerald-900'
                                }`}
                              >
                                {assign.subject === 'math' ? 'Toán' : 'Tiếng Việt'}
                              </span>
                              <span
                                className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${
                                  assignSem === 'hk1'
                                    ? 'bg-orange-100 text-orange-900'
                                    : 'bg-sky-100 text-sky-900'
                                }`}
                              >
                                {assignSem === 'hk1' ? 'Học kì I' : 'Học kì II'}
                              </span>
                              <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-bold">
                                Lớp {assign.className}
                              </span>
                              <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-bold">
                                {assign.questionCount} câu
                              </span>
                            </div>
                            <h4 className="text-base font-black text-slate-800 leading-snug">
                              {assign.title}
                            </h4>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleDeleteAssignment(assign.id)}
                            className="p-1.5 rounded-xl hover:bg-rose-50 text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                            title="Xóa bài tập này"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <p className="text-xs text-slate-600">
                          <strong>Trò chơi:</strong> {assign.gameName}
                        </p>

                        {(() => {
                          const cleanNote = stripAssignmentWeekScopePrefix(assign.instructions);
                          return cleanNote ? (
                            <p className="text-xs text-slate-500 italic">"{cleanNote}"</p>
                          ) : null;
                        })()}

                        <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="font-bold text-amber-900 flex items-center gap-1">
                            <Users className="w-3.5 h-3.5" /> {completedStudentCount} học sinh đã nộp
                          </span>
                          <div className="flex flex-wrap items-center gap-2 text-slate-600 font-semibold">
                            {(() => {
                              const assignedYmd = getAssignmentAssignedDateYmd(assign);
                              return assignedYmd ? (
                                <span className="text-[11px] text-slate-500">
                                  Ngày giao: {formatDateVi(assignedYmd)}
                                </span>
                              ) : null;
                            })()}
                            {assign.dueDate && (
                              <span className="flex flex-wrap items-center gap-1.5">
                                <span className="text-[11px] text-rose-700 font-bold">
                                  Hạn nộp: {formatDueDateVi(assign.dueDate)}
                                </span>
                                <span
                                  className={`px-1.5 py-0.5 rounded-md text-[10px] font-bold ${
                                    assign.allowLateSubmission === false
                                      ? 'bg-rose-50 text-rose-700 border border-rose-200'
                                      : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                  }`}
                                >
                                  {assign.allowLateSubmission === false ? 'Đóng sau hạn' : 'Cho nộp muộn'}
                                </span>
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Submission names preview */}
                        {subs.length > 0 && (
                          <div className="bg-amber-50/60 rounded-2xl p-2.5 space-y-1 text-xs">
                            <span className="font-bold text-amber-950 text-[11px] block">
                              Kết quả nộp gần nhất:
                            </span>
                            {subs.slice(0, 3).map((s) => {
                              const isLegacyMismatch =
                                Number.isFinite(s.totalQuestions) &&
                                Number.isFinite(assign.questionCount) &&
                                s.totalQuestions !== assign.questionCount;
                              const isSubLate = Boolean(
                                s.isLateSubmission ||
                                  (assign.dueDate && isSubmittedAfterDueDateVietnam(s.submittedAt, assign.dueDate))
                              );
                              const subConv10 =
                                s.totalQuestions > 0
                                  ? s.convertedScore10 ??
                                    Math.round((s.score / s.totalQuestions) * 100) / 10
                                  : undefined;
                              return (
                                <div key={s.id} className="flex flex-wrap justify-between items-center gap-1 text-[11px]">
                                  <span className="font-semibold text-slate-700 flex flex-wrap items-center gap-1">
                                    <span>{s.studentName}</span>
                                    {s.attemptNumber && s.attemptNumber > 1 ? (
                                      <span className="text-[10px] text-sky-700 font-bold">
                                        (Lần {s.attemptNumber})
                                      </span>
                                    ) : null}
                                    {isSubLate && (
                                      <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-300 text-[10px] font-bold">
                                        Nộp muộn
                                      </span>
                                    )}
                                    <span>:</span>
                                  </span>
                                  <span className="font-bold text-emerald-700 flex flex-wrap items-center gap-1.5">
                                    <span>
                                      {s.score}/{s.totalQuestions} câu đúng (+{s.starsEarned} sao)
                                    </span>
                                    {subConv10 !== undefined && (
                                      <span className="text-[10px] font-semibold text-amber-800">
                                        [Điểm QĐ: {subConv10}/10]
                                      </span>
                                    )}
                                    {s.submittedAt && (
                                      <span className="text-[10px] font-mono text-slate-500">
                                        ({formatDateTimeVi(s.submittedAt)})
                                      </span>
                                    )}
                                    {isLegacyMismatch && (
                                      <span
                                        className="px-1.5 py-0.5 rounded bg-amber-200 text-amber-950 text-[10px] font-bold"
                                        title={`Bài giao ${assign.questionCount} câu nhưng kết quả cũ ghi nhận ${s.totalQuestions} câu (giữ nguyên bản ghi gốc)`}
                                      >
                                        ⚠️ Kết quả cũ ({s.totalQuestions} câu / giao {assign.questionCount} câu)
                                      </span>
                                    )}
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
              );
            })()}
          </div>
        )}

        {/* ==================== TAB 2: AI HỖ TRỢ TẠO BÀI ==================== */}
        {activeTab === 'ai_generator' && (
          <div className="space-y-6 animate-fade-in max-w-5xl mx-auto">
            {/* Header Card */}
            <div className="bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 rounded-3xl p-6 sm:p-7 text-white shadow-lg space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-2xl shadow-inner border border-white/30">
                    <Sparkles className="w-7 h-7 text-amber-200" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-white/25 text-amber-50 border border-white/30">
                        Chương trình GDPT 2018
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-900/40 text-amber-100">
                        Kết nối tri thức với cuộc sống
                      </span>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-black text-white mt-1">
                      CỔNG AI HỖ TRỢ TẠO BÀI VÀ NGÂN HÀNG CÂU HỎI LỚP 1
                    </h2>
                    <p className="text-xs sm:text-sm text-amber-100/90 font-medium">
                      Trợ lý trí tuệ nhân tạo chuyên sâu cho giáo viên tiểu học. Soạn nhanh bộ câu hỏi trắc nghiệm tương tác chuẩn hóa cho {ALL_GAMES.length} trò chơi Toán học và Tiếng Việt.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Notification messages */}
            {aiSuccessMsg && (
              <div className="p-4 bg-emerald-50 border-2 border-emerald-400 text-emerald-900 rounded-3xl text-xs sm:text-sm font-bold flex items-center gap-2 shadow-xs animate-fade-in">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>{aiSuccessMsg}</span>
              </div>
            )}
            {aiErrorMsg && (
              <div className="p-4 bg-rose-50 border-2 border-rose-300 text-rose-900 rounded-3xl text-xs sm:text-sm font-bold flex items-center gap-2 shadow-xs animate-fade-in">
                <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
                <span>{aiErrorMsg}</span>
              </div>
            )}

            {/* AI Control Box */}
            <div className="bg-white rounded-3xl p-6 sm:p-7 border-3 border-amber-300 shadow-md space-y-5">
              <div className="flex items-center gap-2 pb-3 border-b border-amber-100">
                <span className="w-2.5 h-6 rounded-full bg-amber-500"></span>
                <h3 className="text-base font-black text-slate-800 uppercase tracking-wide">
                  1. THIẾT LẬP YÊU CẦU CHO TRÍ TUỆ NHÂN TẠO
                </h3>
              </div>

              {/* Row 1: Subject & Semester Selection */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-black text-slate-700 uppercase">
                    Chọn môn học mục tiêu:
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => handleSelectAiSubject('math')}
                      className={`py-3 px-4 rounded-2xl text-xs sm:text-sm font-black flex items-center justify-center gap-2 border-2 transition-all cursor-pointer ${
                        aiSubject === 'math'
                          ? 'bg-amber-500 text-white border-amber-600 shadow-md scale-102'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <span>🔢</span> MÔN TOÁN (25 TRÒ)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSelectAiSubject('vietnamese')}
                      className={`py-3 px-4 rounded-2xl text-xs sm:text-sm font-black flex items-center justify-center gap-2 border-2 transition-all cursor-pointer ${
                        aiSubject === 'vietnamese'
                          ? 'bg-emerald-600 text-white border-emerald-700 shadow-md scale-102'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <span>🌸</span> TIẾNG VIỆT (20 TRÒ)
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-black text-slate-700 uppercase">
                    Chọn Học kì (KNTT 2026–2027):
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => handleSelectAiSemester('hk1')}
                      className={`py-3 px-4 rounded-2xl text-xs sm:text-sm font-black flex items-center justify-center gap-2 border-2 transition-all cursor-pointer ${
                        aiSemester === 'hk1'
                          ? 'bg-orange-500 text-white border-orange-600 shadow-md scale-102'
                          : 'bg-orange-50/60 text-orange-900 border-orange-200 hover:bg-orange-50'
                      }`}
                    >
                      <span>🌻</span> HỌC KÌ I (T1–18)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSelectAiSemester('hk2')}
                      className={`py-3 px-4 rounded-2xl text-xs sm:text-sm font-black flex items-center justify-center gap-2 border-2 transition-all cursor-pointer ${
                        aiSemester === 'hk2'
                          ? 'bg-sky-600 text-white border-sky-700 shadow-md scale-102'
                          : 'bg-sky-50/60 text-sky-900 border-sky-200 hover:bg-sky-50'
                      }`}
                    >
                      <span>🚀</span> HỌC KÌ II (T19–35)
                    </button>
                  </div>
                </div>
              </div>

              {/* Row 2: Target Game Selection + Week & Topic */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-1.5 md:col-span-1">
                  <label className="text-xs font-black text-slate-700 uppercase">
                    Trò chơi mục tiêu ({gamesForAiSubject.length} trò {aiSemester === 'hk1' ? 'HK I' : 'HK II'}):
                  </label>
                  <select
                    value={selectedAiGameDef ? selectedAiGameDef.id : aiGameId}
                    onChange={(e) => handleSelectAiGame(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-2xl border-2 border-amber-300 font-bold text-xs sm:text-sm bg-white focus:outline-hidden focus:border-amber-500 cursor-pointer"
                  >
                    {gamesForAiSubject.map((g, idx) => (
                      <option key={g.id} value={g.id}>
                        #{idx + 1}. {g.name} ({getGameWeekLabelForSemester(g, aiSemester)})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-black text-slate-700 uppercase">
                    Tuần học ({aiSemester === 'hk1' ? 'Tuần 1–18' : 'Tuần 19–35'}):
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      min={aiSemester === 'hk1' ? 1 : 19}
                      max={aiSemester === 'hk1' ? 18 : 35}
                      value={aiWeek}
                      onChange={(e) => setAiWeek(Number(e.target.value) || (aiSemester === 'hk1' ? 1 : 19))}
                      className="w-full px-3.5 py-2.5 rounded-2xl border-2 border-amber-200 font-bold text-xs sm:text-sm bg-white"
                    />
                    <span className="absolute right-3.5 top-2.5 text-xs font-bold text-slate-400">
                      Tuần
                    </span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-black text-slate-700 uppercase">
                    Chủ đề kiến thức:
                  </label>
                  <input
                    type="text"
                    value={aiTopic}
                    onChange={(e) => setAiTopic(e.target.value)}
                    placeholder="Chủ đề bài học..."
                    className="w-full px-3.5 py-2.5 rounded-2xl border-2 border-amber-200 font-semibold text-xs sm:text-sm bg-white"
                  />
                </div>
              </div>

              {/* Row 3: Cognitive Level + Quantity */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-black text-slate-700 uppercase">
                    Mức độ nhận thức (Phân hóa):
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { level: 1 as DifficultyLevel, label: 'Mức 1', desc: 'Nhận biết' },
                      { level: 2 as DifficultyLevel, label: 'Mức 2', desc: 'Thông hiểu' },
                      { level: 3 as DifficultyLevel, label: 'Mức 3', desc: 'Vận dụng' },
                    ].map((item) => (
                      <button
                        key={item.level}
                        type="button"
                        onClick={() => setAiLevel(item.level)}
                        className={`py-2 px-2 rounded-2xl border-2 text-center transition-all cursor-pointer ${
                          aiLevel === item.level
                            ? 'bg-amber-100 border-amber-500 text-amber-950 font-black shadow-xs'
                            : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        <div className="text-xs font-black">{item.label}</div>
                        <div className="text-[10px] text-slate-500 font-medium">{item.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-black text-slate-700 uppercase">
                    Số lượng câu hỏi cần tạo:
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {[3, 5, 6, 10].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setAiQuantity(num)}
                        className={`py-2.5 rounded-2xl border-2 text-center text-xs font-black transition-all cursor-pointer ${
                          aiQuantity === num
                            ? 'bg-amber-500 text-white border-amber-600 shadow-xs'
                            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {num} câu
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Row 4: Natural Language Vietnamese Prompt Input */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-black text-slate-700 uppercase">
                    Yêu cầu nội dung câu lệnh (Prompt bằng Tiếng Việt):
                  </label>
                  <span className="text-[11px] text-amber-800 font-bold">
                    Có thể bấm chọn nhanh mẫu câu bên dưới ⬇️
                  </span>
                </div>
                <textarea
                  rows={3}
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  placeholder="Nhập yêu cầu bài tập cho AI bằng tiếng Việt tự nhiên..."
                  className="w-full px-4 py-3 rounded-2xl border-2 border-amber-300 focus:border-amber-500 focus:outline-hidden text-sm font-semibold bg-amber-50/20 focus:bg-white transition-colors"
                />

                {/* Quick-Prompt Suggestions Chips */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="text-[11px] font-black text-slate-500">Gợi ý mẫu:</span>
                  {(aiSubject === 'math'
                    ? aiSemester === 'hk1'
                      ? [
                          'Tạo 5 câu hỏi phép cộng trong phạm vi 10 có hình ảnh minh họa sinh động',
                          'Tạo 5 câu hỏi phép trừ trong phạm vi 10 gắn với tình huống đời sống',
                          'Tạo 5 câu hỏi so sánh các số từ 0 đến 10 và tìm số còn thiếu',
                          'Tạo 5 câu hỏi nhận biết khối lập phương và khối hộp chữ nhật (HK I)',
                        ]
                      : [
                          'Tạo 5 câu hỏi phép cộng, trừ không nhớ trong phạm vi 100 cho học sinh lớp 1',
                          'Tạo 5 câu hỏi so sánh số có hai chữ số, cấu tạo chục và đơn vị (HK II)',
                          'Tạo 5 câu hỏi xem đồng hồ giờ đúng và đo độ dài bằng xăng-ti-mét (cm)',
                          'Tạo 5 câu hỏi bài toán thực tế siêu thị (dùng đơn vị "đồng", phạm vi 100 không nhớ)',
                        ]
                    : aiSemester === 'hk1'
                    ? [
                        'Tạo 5 câu hỏi tìm từ có tiếng chứa vần an, at, am, ap (Học kì I)',
                        'Tạo 5 câu hỏi ghép âm đầu với vần và dấu thanh tạo tiếng đúng',
                        'Tạo 5 câu hỏi phân biệt chính tả âm đầu c/k, g/gh, ng/ngh (Học kì I)',
                        'Tạo 5 câu hỏi nhận biết chữ cái và tiếng đơn giản cho bé lớp 1',
                      ]
                    : [
                        'Tạo 5 câu hỏi đọc hiểu câu văn ngắn và trả lời câu hỏi tìm ý (Học kì II)',
                        'Tạo 5 câu hỏi tìm từ trái nghĩa và mở rộng vốn từ chủ điểm gia đình, thiên nhiên',
                        'Tạo 5 câu hỏi sắp xếp từ thành câu hoàn chỉnh có nghĩa (Học kì II)',
                        'Tạo 5 câu hỏi điền từ thích hợp hoàn thành câu văn lớp 1',
                      ]
                  ).map((chip, chipIdx) => (
                    <button
                      key={chipIdx}
                      type="button"
                      onClick={() => setAiPrompt(chip)}
                      className="px-3 py-1 rounded-xl bg-slate-100 hover:bg-amber-100 hover:text-amber-950 text-slate-700 text-xs font-medium border border-slate-200 transition-colors cursor-pointer text-left"
                    >
                      💡 {chip}
                    </button>
                  ))}
                </div>
              </div>

              {/* Action Button: AI TẠO CÂU HỎI */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleAiGenerate}
                  disabled={isAiLoading}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 hover:from-amber-600 hover:to-amber-500 text-amber-950 font-black text-base flex items-center justify-center gap-3 shadow-lg hover:shadow-xl transition-all active:scale-98 cursor-pointer disabled:opacity-60"
                >
                  {isAiLoading ? (
                    <>
                      <RefreshCw className="w-5 h-5 animate-spin" />
                      <span>AI ĐANG SOẠN CÂU HỎI GDPT 2018 (VUI LÒNG ĐỢI GIÂY LÁT)...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5 text-amber-900" />
                      <span>✨ AI TẠO CÂU HỎI ({aiQuantity} CÂU – {aiSubject === 'math' ? 'TOÁN' : 'TIẾNG VIỆT'})</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Results Area */}
            {aiDrafts.length > 0 && (
              <div className="space-y-4 animate-fade-in">
                {/* Results Header + Batch Actions */}
                <div className="bg-white rounded-3xl p-5 border-2 border-amber-300 shadow-xs flex flex-wrap items-center justify-between gap-3">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-black bg-amber-100 text-amber-900">
                        {aiDrafts.length} câu hỏi vừa tạo
                      </span>
                      <span className="text-xs font-bold text-slate-500">
                        Trò chơi: <strong className="text-slate-800">{selectedAiGameDef.name}</strong>
                      </span>
                    </div>
                    <p className="text-xs text-slate-500">
                      Thầy/Cô hãy kiểm tra, chơi thử mô phỏng học sinh hoặc chỉnh sửa trước khi duyệt vào Ngân hàng.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleBatchSaveAllDraftsPending}
                      className="px-4 py-2.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-black text-xs flex items-center gap-1.5 shadow-md transition-all active:scale-95 cursor-pointer"
                      title="Lưu tất cả vào ngân hàng ở trạng thái Chờ duyệt (không tự động đưa vào trò chơi học sinh)"
                    >
                      <Clock className="w-4 h-4" />
                      <span>LƯU TẤT CẢ (CHỜ DUYỆT)</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleBatchApproveAllDrafts}
                      className="px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs flex items-center gap-1.5 shadow-md transition-all active:scale-95 cursor-pointer"
                      title="Duyệt đồng loạt cho học sinh chơi ngay"
                    >
                      <Check className="w-4 h-4" />
                      <span>DUYỆT TẤT CẢ CHO HS CHƠI</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleAiGenerate}
                      disabled={isAiLoading}
                      className="px-4 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs flex items-center gap-1.5 border border-slate-300 transition-all cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>TẠO LẠI BỘ KHÁC</span>
                    </button>
                  </div>
                </div>

                {/* Drafts Cards List */}
                <div className="space-y-4">
                  {aiDrafts.map((draft, idx) => {
                    const isApproved = approvedDraftIds.includes(draft.id);
                    const isSavedPending = savedPendingDraftIds.includes(draft.id);

                    return (
                      <div
                        key={draft.id}
                        className={`bg-white rounded-3xl p-5 sm:p-6 border-2 shadow-xs transition-all space-y-4 ${
                          isApproved
                            ? 'border-emerald-300 bg-emerald-50/20'
                            : isSavedPending
                            ? 'border-sky-300 bg-sky-50/20'
                            : 'border-amber-200 hover:border-amber-300'
                        }`}
                      >
                        {/* Card Header */}
                        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="w-7 h-7 rounded-xl bg-amber-500 text-white font-black text-xs flex items-center justify-center shadow-xs">
                              {idx + 1}
                            </span>
                            <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[11px] font-mono font-bold">
                              Mã: {draft.id}
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[11px] font-bold">
                              Tuần {draft.week} – {draft.topic}
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[11px] font-bold">
                              Mức {draft.level} ({draft.level === 1 ? 'Nhận biết' : draft.level === 2 ? 'Thông hiểu' : 'Vận dụng'})
                            </span>
                          </div>

                          <div>
                            {isApproved ? (
                              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300 font-black text-xs flex items-center gap-1">
                                <Check className="w-3.5 h-3.5 text-emerald-700" /> ĐÃ DUYỆT (CHO HS CHƠI)
                              </span>
                            ) : isSavedPending ? (
                              <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-900 border border-sky-300 font-black text-xs flex items-center gap-1">
                                <CheckCircle2 className="w-3.5 h-3.5 text-sky-700" /> ĐÃ LƯU (CHỜ DUYỆT)
                              </span>
                            ) : (
                              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300 font-black text-xs flex items-center gap-1">
                                <Clock className="w-3.5 h-3.5 text-amber-700" /> BẢN NHÁP CHỜ DUYỆT
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Prompt and Visual */}
                        <div className="space-y-3">
                          <div className="flex items-start gap-3">
                            {draft.imageEmoji && (
                              <div className="w-12 h-12 rounded-2xl bg-amber-50 border-2 border-amber-200 flex items-center justify-center text-2xl shrink-0 shadow-inner">
                                {draft.imageEmoji}
                              </div>
                            )}
                            <div className="space-y-1 flex-1">
                              <h4 className="text-base sm:text-lg font-black text-slate-800 leading-snug">
                                {draft.prompt}
                              </h4>
                            </div>
                          </div>

                          {/* Options grid with teacher view (highlighting correct answer) */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                            {draft.options.map((opt, optIdx) => {
                              const letter = String.fromCharCode(65 + optIdx);
                              const isCorrect = opt.trim().toLowerCase() === draft.correctAnswer.trim().toLowerCase();

                              return (
                                <div
                                  key={optIdx}
                                  className={`p-3 rounded-2xl border-2 flex items-center justify-between text-xs sm:text-sm font-bold transition-all ${
                                    isCorrect
                                      ? 'bg-emerald-50 border-emerald-400 text-emerald-950 font-black shadow-xs'
                                      : 'bg-slate-50 border-slate-200 text-slate-700'
                                  }`}
                                >
                                  <div className="flex items-center gap-2.5">
                                    <span
                                      className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-black ${
                                        isCorrect
                                          ? 'bg-emerald-600 text-white'
                                          : 'bg-slate-200 text-slate-700'
                                      }`}
                                    >
                                      {letter}
                                    </span>
                                    <span>{opt}</span>
                                  </div>
                                  {isCorrect && (
                                    <span className="px-2 py-0.5 rounded-full bg-emerald-200 text-emerald-900 text-[10px] font-black uppercase">
                                      ✓ Đáp án đúng
                                    </span>
                                  )}
                                </div>
                              );
                            })}
                          </div>

                          {/* Pedagogical Hint & Explanation */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs">
                            <div className="p-3 bg-amber-50/70 border border-amber-200 rounded-2xl space-y-0.5">
                              <span className="font-bold text-amber-950 block">💡 Gợi ý định hướng khi bé làm sai:</span>
                              <span className="text-slate-600">{draft.hint}</span>
                            </div>
                            <div className="p-3 bg-emerald-50/70 border border-emerald-200 rounded-2xl space-y-0.5">
                              <span className="font-bold text-emerald-950 block">🌟 Lời giải thích khi bé trả lời đúng:</span>
                              <span className="text-slate-600">{draft.explanation}</span>
                            </div>
                          </div>
                        </div>

                        {/* Card Action Buttons */}
                        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100">
                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleOpenPreviewDraft(draft)}
                              className="px-3.5 py-2 rounded-2xl bg-sky-50 hover:bg-sky-100 text-sky-800 font-bold text-xs flex items-center gap-1.5 border border-sky-200 transition-colors cursor-pointer"
                              title="Chơi thử giao diện học sinh - KHÔNG lộ đáp án"
                            >
                              <Play className="w-3.5 h-3.5 text-sky-600" />
                              <span>CHƠI THỬ (XEM TRƯỚC HỌC SINH)</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => handleOpenEditDraft(draft)}
                              className="px-3.5 py-2 rounded-2xl bg-amber-50 hover:bg-amber-100 text-amber-800 font-bold text-xs flex items-center gap-1.5 border border-amber-200 transition-colors cursor-pointer"
                              title="Chỉnh sửa câu hỏi, đáp án, gợi ý"
                            >
                              <Edit3 className="w-3.5 h-3.5 text-amber-600" />
                              <span>CHỈNH SỬA</span>
                            </button>
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            {!isApproved && !isSavedPending && (
                              <button
                                type="button"
                                onClick={() => handleSaveDraftPending(draft)}
                                className="px-4 py-2 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs flex items-center gap-1.5 shadow-xs transition-all active:scale-95 cursor-pointer"
                                title="Lưu vào Ngân hàng ở trạng thái Chờ duyệt (không tự động đưa vào trò chơi học sinh)"
                              >
                                <Clock className="w-3.5 h-3.5" />
                                <span>LƯU (CHỜ DUYỆT)</span>
                              </button>
                            )}

                            {!isApproved && (
                              <button
                                type="button"
                                onClick={() => handleApproveDraft(draft)}
                                className="px-4 py-2 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs flex items-center gap-1.5 shadow-xs transition-all active:scale-95 cursor-pointer"
                                title="Duyệt câu hỏi để học sinh có thể làm bài trong trò chơi"
                              >
                                <Check className="w-3.5 h-3.5" />
                                <span>DUYỆT CHO HS CHƠI</span>
                              </button>
                            )}

                            {isApproved && (
                              <span className="px-3 py-1.5 text-xs font-bold text-emerald-700 flex items-center gap-1">
                                <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Đã duyệt cho học sinh chơi
                              </span>
                            )}

                            {isSavedPending && !isApproved && (
                              <span className="px-3 py-1.5 text-xs font-bold text-amber-700 flex items-center gap-1">
                                <Clock className="w-4 h-4 text-amber-600" /> Đã lưu trong mục Chờ duyệt
                              </span>
                            )}

                            <button
                              type="button"
                              onClick={() => handleDiscardDraft(draft.id)}
                              className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                              title="Loại bỏ câu hỏi này"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* MODAL 1: PREVIEW DRAFT STUDENT SIMULATION (CHƠI THỬ - KHÔNG LỘ ĐÁP ÁN) */}
            {previewDraft && (
              <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
                <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-7 shadow-2xl border-4 border-amber-300 space-y-5 animate-scale-up max-h-[92vh] overflow-y-auto">
                  {/* Top Bar */}
                  <div className="flex items-center justify-between pb-3 border-b border-amber-200">
                    <div className="flex items-center gap-2.5">
                      <span className="text-2xl">🐝</span>
                      <div>
                        <span className="text-[10px] font-black uppercase text-amber-800 tracking-wider">
                          MÔ PHỎNG MÀN HÌNH HỌC SINH (CHƠI THỬ)
                        </span>
                        <h3 className="text-base font-black text-slate-800">
                          {previewDraft.gameName}
                        </h3>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setPreviewDraft(null)}
                      className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Question Box */}
                  <div className="bg-gradient-to-r from-amber-50/70 via-sky-50/40 to-amber-50/70 p-5 rounded-3xl border-2 border-amber-200 text-center space-y-3">
                    {previewDraft.imageEmoji && (
                      <div className="text-4xl">{previewDraft.imageEmoji}</div>
                    )}
                    <h4 className="text-lg sm:text-xl font-black text-slate-800 leading-snug">
                      {previewDraft.prompt}
                    </h4>

                    {/* Speech read-aloud button */}
                    <div className="flex justify-center">
                      <button
                        type="button"
                        onClick={() => sound.speakVietnamese(previewDraft.prompt)}
                        className="py-1.5 px-3 rounded-full bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5 text-amber-700" />
                        <span>Nghe đọc câu hỏi</span>
                      </button>
                    </div>
                  </div>

                  {/* Student Options Selection (Strictly No Spoilers beforehand) */}
                  <div className="space-y-2">
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wider text-center">
                      Bé hãy bấm chọn đáp án đúng:
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {previewDraft.options.map((opt, optIdx) => {
                        const letter = String.fromCharCode(65 + optIdx);
                        const isSelected = previewDraftSelectedAns === opt;
                        const isCorrect = opt.trim().toLowerCase() === previewDraft.correctAnswer.trim().toLowerCase();

                        let btnClass = 'bg-white hover:bg-amber-50 text-slate-800 border-2 border-amber-300';
                        if (previewDraftSubmitted) {
                          if (isCorrect) {
                            btnClass = 'bg-emerald-500 text-white border-2 border-emerald-600 shadow-md scale-102';
                          } else if (isSelected) {
                            btnClass = 'bg-rose-500 text-white border-2 border-rose-600 shadow-md';
                          } else {
                            btnClass = 'bg-slate-100 text-slate-400 border border-slate-200 opacity-60';
                          }
                        }

                        return (
                          <button
                            key={optIdx}
                            type="button"
                            disabled={previewDraftSubmitted}
                            onClick={() => handlePreviewDraftSelectAnswer(opt)}
                            className={`p-3.5 sm:p-4 rounded-2xl font-black text-base flex items-center justify-between gap-3 transition-all active:scale-95 cursor-pointer ${btnClass}`}
                          >
                            <div className="flex items-center gap-2.5">
                              <span
                                className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-black ${
                                  previewDraftSubmitted && isCorrect
                                    ? 'bg-white text-emerald-700'
                                    : previewDraftSubmitted && isSelected
                                    ? 'bg-white text-rose-700'
                                    : 'bg-amber-100 text-amber-900'
                                }`}
                              >
                                {letter}
                              </span>
                              <span>{opt}</span>
                            </div>

                            {previewDraftSubmitted && isCorrect && (
                              <Check className="w-5 h-5 text-white" />
                            )}
                            {previewDraftSubmitted && isSelected && !isCorrect && (
                              <X className="w-5 h-5 text-white" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Submission Result Feedback */}
                  {previewDraftSubmitted && (
                    <div
                      className={`p-4 rounded-2xl border-2 space-y-2 animate-fade-in ${
                        previewDraftSelectedAns?.trim().toLowerCase() === previewDraft.correctAnswer.trim().toLowerCase()
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                          : 'bg-rose-50 border-rose-300 text-rose-900'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-black text-sm flex items-center gap-1.5">
                          {previewDraftSelectedAns?.trim().toLowerCase() === previewDraft.correctAnswer.trim().toLowerCase()
                            ? '🎉 Hoan hô! Bé đã chọn rất chính xác!'
                            : '💡 Bé chọn chưa đúng rồi, hãy cùng xem lời giải thích nhé!'}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setPreviewDraftSelectedAns(null);
                            setPreviewDraftSubmitted(false);
                            setPreviewDraftShowHint(false);
                          }}
                          className="px-3 py-1 rounded-xl bg-white text-slate-700 font-bold text-xs border border-slate-300 hover:bg-slate-50 cursor-pointer"
                        >
                          Làm lại
                        </button>
                      </div>
                      <p className="text-xs">
                        <strong>Giải thích:</strong> {previewDraft.explanation}
                      </p>
                    </div>
                  )}

                  {/* Pedagogical Hint Toggle */}
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setPreviewDraftShowHint((prev) => !prev)}
                      className="px-3.5 py-1.5 rounded-full bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors"
                    >
                      <HelpCircle className="w-3.5 h-3.5 text-amber-700" />
                      <span>{previewDraftShowHint ? 'Ẩn gợi ý' : 'Xem gợi ý của Ong Vàng'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPreviewDraft(null)}
                      className="px-5 py-2 rounded-2xl bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs cursor-pointer"
                    >
                      Đóng xem trước
                    </button>
                  </div>

                  {previewDraftShowHint && (
                    <div className="p-3 bg-amber-50 rounded-2xl border border-amber-200 text-xs text-amber-950 animate-fade-in">
                      <strong>Gợi ý Ong Vàng:</strong> {previewDraft.hint}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* MODAL 2: EDIT DRAFT QUESTION */}
            {editingDraft && (
              <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
                <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-7 shadow-2xl border-4 border-amber-300 space-y-4 animate-scale-up max-h-[92vh] overflow-y-auto">
                  <div className="flex items-center justify-between pb-3 border-b border-amber-200">
                    <div className="flex items-center gap-2">
                      <Edit3 className="w-5 h-5 text-amber-600" />
                      <h3 className="text-base sm:text-lg font-black text-slate-800">
                        CHỈNH SỬA CÂU HỎI AI TẠO
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setEditingDraft(null)}
                      className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700 cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <form onSubmit={handleSaveEditedDraft} className="space-y-4 text-xs">
                    {/* Prompt */}
                    <div className="space-y-1">
                      <label className="font-bold text-slate-700 uppercase">Nội dung câu hỏi:</label>
                      <textarea
                        rows={2}
                        value={editDraftPrompt}
                        onChange={(e) => setEditDraftPrompt(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-xl border-2 border-amber-200 font-bold text-sm bg-slate-50 focus:bg-white"
                        required
                      />
                    </div>

                    {/* Level + Emoji */}
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="font-bold text-slate-700 uppercase">Mức độ phân hóa:</label>
                        <select
                          value={editDraftLevel}
                          onChange={(e) => setEditDraftLevel(Number(e.target.value) as DifficultyLevel)}
                          className="w-full px-3 py-2 rounded-xl border-2 border-amber-200 font-bold bg-white"
                        >
                          <option value={1}>Mức 1 (Nhận biết)</option>
                          <option value={2}>Mức 2 (Thông hiểu)</option>
                          <option value={3}>Mức 3 (Vận dụng)</option>
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="font-bold text-slate-700 uppercase">Biểu tượng / Emoji:</label>
                        <input
                          type="text"
                          value={editDraftImageEmoji}
                          onChange={(e) => setEditDraftImageEmoji(e.target.value)}
                          placeholder="Ví dụ: 🐝 hoặc 🌸"
                          className="w-full px-3 py-2 rounded-xl border-2 border-amber-200 font-bold text-center bg-white"
                        />
                      </div>
                    </div>

                    {/* Options */}
                    <div className="space-y-2">
                      <label className="font-bold text-slate-700 uppercase">
                        Các phương án trả lời (và chọn đáp án đúng):
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {editDraftOptions.map((opt, idx) => (
                          <div key={idx} className="flex items-center gap-2 bg-slate-50 p-2 rounded-xl border border-slate-200">
                            <input
                              type="radio"
                              name="editCorrect"
                              checked={editDraftCorrectAnswer.trim() === opt.trim() && opt.trim() !== ''}
                              onChange={() => setEditDraftCorrectAnswer(opt.trim())}
                              className="w-4 h-4 text-emerald-600 cursor-pointer"
                              title="Đánh dấu đáp án đúng"
                            />
                            <span className="font-black text-slate-500 w-4">
                              {String.fromCharCode(65 + idx)}.
                            </span>
                            <input
                              type="text"
                              value={opt}
                              onChange={(e) => {
                                const newOpts = [...editDraftOptions];
                                newOpts[idx] = e.target.value;
                                setEditDraftOptions(newOpts);
                              }}
                              placeholder={`Phương án ${String.fromCharCode(65 + idx)}`}
                              className="flex-1 px-2 py-1 bg-white rounded-lg border border-slate-200 font-bold text-xs"
                              required
                            />
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Hint */}
                    <div className="space-y-1">
                      <label className="font-bold text-slate-700 uppercase">
                        Lời gợi ý khi bé làm sai:
                      </label>
                      <input
                        type="text"
                        value={editDraftHint}
                        onChange={(e) => setEditDraftHint(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border-2 border-amber-200 bg-white"
                        required
                      />
                    </div>

                    {/* Explanation */}
                    <div className="space-y-1">
                      <label className="font-bold text-slate-700 uppercase">
                        Lời giải thích khi bé trả lời đúng:
                      </label>
                      <input
                        type="text"
                        value={editDraftExplanation}
                        onChange={(e) => setEditDraftExplanation(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border-2 border-amber-200 bg-white"
                        required
                      />
                    </div>

                    {/* Buttons */}
                    <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => setEditingDraft(null)}
                        className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold cursor-pointer"
                      >
                        Hủy
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black cursor-pointer shadow-md"
                      >
                        Lưu cập nhật
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ==================== TAB 3: NGÂN HÀNG CÂU HỎI ==================== */}
        {activeTab === 'questions' && (
          <div className="space-y-6 animate-fade-in max-w-6xl mx-auto">
            {!selectedGameForQuestions ? (
              /* ----- VIEW 1: TOÀN BỘ 40 TRÒ CHƠI ----- */
              <div className="space-y-6">
                {/* Header Card */}
                <div className="bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 rounded-3xl p-6 text-white shadow-lg space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-3xl shadow-inner border border-white/30">
                        📚
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-black uppercase tracking-wider bg-white/25 text-amber-50 border border-white/30">
                            Chương trình GDPT 2018
                          </span>
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-900/40 text-amber-100">
                            Kết nối tri thức
                          </span>
                        </div>
                        <h2 className="text-xl sm:text-2xl font-black text-white mt-1">
                          NGÂN HÀNG CÂU HỎI VÀ BÀI TẬP LỚP 1
                        </h2>
                        <p className="text-xs sm:text-sm text-amber-100/90 font-medium">
                          Hệ thống quản lý câu hỏi thực tế của {ALL_GAMES.length} trò chơi Toán học và Tiếng Việt. Thầy/Cô có thể xem, chỉnh sửa, thêm mới, duyệt và chơi thử tương tác.
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <div className="bg-white/15 backdrop-blur-md rounded-2xl px-4 py-2 border border-white/20 text-center">
                        <div className="text-2xl font-black text-white">{ALL_GAMES.length}</div>
                        <div className="text-[10px] uppercase font-bold text-amber-100 tracking-wider">Trò chơi</div>
                      </div>
                      <div className="bg-white/15 backdrop-blur-md rounded-2xl px-4 py-2 border border-white/20 text-center">
                        <div className="text-2xl font-black text-white">1000+</div>
                        <div className="text-[10px] uppercase font-bold text-amber-100 tracking-wider">Câu hỏi chuẩn hóa</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          const rep = auditAllQuestionsConsistency();
                          setAuditReport(rep);
                          setShowAuditModal(true);
                          sound.playPop();
                        }}
                        className="bg-white hover:bg-amber-50 text-amber-950 font-black text-xs px-3.5 py-2.5 rounded-2xl shadow-md border border-white/40 cursor-pointer flex items-center gap-1.5 transition-all"
                        title="Kiểm tra tính nhất quán giữa hình ảnh, nội dung câu hỏi và đáp án trong toàn bộ ngân hàng"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span>RÀ SOÁT TÍNH NHẤT QUÁN</span>
                      </button>
                    </div>
                  </div>

                  {/* Filter & Search Bar */}
                  <div className="pt-3 border-t border-white/20 flex flex-wrap items-center justify-between gap-3">
                    {/* Subject Filter Pills */}
                    <div className="flex flex-wrap items-center gap-2">
                      <div className="flex items-center bg-black/20 p-1 rounded-2xl border border-white/15">
                        <button
                          type="button"
                          onClick={() => setQuestionBankSubjectFilter('all')}
                          className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                            questionBankSubjectFilter === 'all'
                              ? 'bg-white text-amber-900 shadow-md'
                              : 'text-white/80 hover:text-white'
                          }`}
                        >
                          Tất cả ({ALL_GAMES.length})
                        </button>
                        <button
                          type="button"
                          onClick={() => setQuestionBankSubjectFilter('math')}
                          className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 ${
                            questionBankSubjectFilter === 'math'
                              ? 'bg-amber-100 text-amber-900 shadow-md'
                              : 'text-white/80 hover:text-white'
                          }`}
                        >
                          <span>🔢</span>
                          <span>Toán học ({ALL_GAMES.filter((g) => g.subject === 'math').length})</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setQuestionBankSubjectFilter('vietnamese')}
                          className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 ${
                            questionBankSubjectFilter === 'vietnamese'
                              ? 'bg-emerald-100 text-emerald-950 shadow-md'
                              : 'text-white/80 hover:text-white'
                          }`}
                        >
                          <span>🌸</span>
                          <span>Tiếng Việt ({ALL_GAMES.filter((g) => g.subject === 'vietnamese').length})</span>
                        </button>
                      </div>

                      {/* Semester Filter Pills */}
                      <div className="flex items-center bg-black/20 p-1 rounded-2xl border border-white/15">
                        <button
                          type="button"
                          onClick={() => setQuestionBankSemesterFilter('all')}
                          className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                            questionBankSemesterFilter === 'all'
                              ? 'bg-white text-amber-900 shadow-md'
                              : 'text-white/80 hover:text-white'
                          }`}
                        >
                          Cả 2 HK
                        </button>
                        <button
                          type="button"
                          onClick={() => setQuestionBankSemesterFilter('hk1')}
                          className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                            questionBankSemesterFilter === 'hk1'
                              ? 'bg-orange-100 text-orange-950 shadow-md'
                              : 'text-white/80 hover:text-white'
                          }`}
                        >
                          🌻 HK I (T1–18)
                        </button>
                        <button
                          type="button"
                          onClick={() => setQuestionBankSemesterFilter('hk2')}
                          className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                            questionBankSemesterFilter === 'hk2'
                              ? 'bg-sky-100 text-sky-950 shadow-md'
                              : 'text-white/80 hover:text-white'
                          }`}
                        >
                          🚀 HK II (T19–35)
                        </button>
                      </div>
                    </div>

                    {/* Search Input */}
                    <div className="relative flex-1 min-w-[220px] max-w-md">
                      <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-white/60 pointer-events-none" />
                      <input
                        type="text"
                        value={questionBankSearchQuery}
                        onChange={(e) => setQuestionBankSearchQuery(e.target.value)}
                        placeholder="Tìm tên trò chơi, chủ đề, mã bài tập..."
                        className="w-full pl-9 pr-8 py-2 rounded-2xl bg-white/15 border border-white/30 text-white placeholder-white/60 text-xs font-semibold focus:outline-none focus:bg-white/25 focus:border-white transition-all"
                      />
                      {questionBankSearchQuery && (
                        <button
                          type="button"
                          onClick={() => setQuestionBankSearchQuery('')}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-white/70 hover:text-white cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* 45 Games Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {ALL_GAMES.filter((g) => {
                    if (questionBankSubjectFilter === 'math' && g.subject !== 'math') return false;
                    if (questionBankSubjectFilter === 'vietnamese' && g.subject !== 'vietnamese') return false;
                    if (questionBankSemesterFilter !== 'all' && !isGameInSemester(g, questionBankSemesterFilter)) return false;
                    if (questionBankSearchQuery.trim()) {
                      const q = questionBankSearchQuery.trim().toLowerCase();
                      const matchName = g.name.toLowerCase().includes(q);
                      const matchTopic = g.curriculumTopic.toLowerCase().includes(q);
                      const matchId = g.id.toLowerCase().includes(q);
                      const matchDesc = g.description.toLowerCase().includes(q);
                      if (!matchName && !matchTopic && !matchId && !matchDesc) return false;
                    }
                    return true;
                  }).map((game) => {
                    const activeSemFilter = questionBankSemesterFilter === 'all' ? undefined : questionBankSemesterFilter;
                    const counts = getQuestionCountForGame(game.id, activeSemFilter);
                    const isMath = game.subject === 'math';
                    const gameSemesters = game.semesters && game.semesters.length > 0 ? game.semesters : [inferPrimarySemesterForGame(game)];

                    return (
                      <div
                        key={game.id}
                        className="bg-white rounded-3xl p-5 border-2 border-amber-200/80 hover:border-amber-400 hover:shadow-md transition-all space-y-3.5 flex flex-col justify-between group"
                      >
                        <div className="space-y-2.5">
                          {/* Top Badges */}
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span className="text-2xl p-1.5 rounded-2xl bg-amber-50 group-hover:scale-110 transition-transform">
                                {game.icon}
                              </span>
                              <div>
                                <div className="flex items-center gap-1.5">
                                  <h4 className="font-black text-slate-800 text-sm sm:text-base leading-snug">
                                    {game.name}
                                  </h4>
                                  <span className="text-[10px] font-bold text-slate-400 font-mono">
                                    ({game.id})
                                  </span>
                                </div>
                                <div className="text-[11px] font-bold text-amber-800 flex items-center gap-1">
                                  <span>{activeSemFilter ? getGameWeekLabelForSemester(game, activeSemFilter) : `Tuần ${game.week}`}</span>
                                  <span>•</span>
                                  <span className="truncate max-w-[200px]">
                                    {activeSemFilter ? getGameTopicForSemester(game, activeSemFilter) : game.curriculumTopic}
                                  </span>
                                </div>
                              </div>
                            </div>

                            <div className="flex flex-col items-end gap-1 shrink-0">
                              <span
                                className={`text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                                  isMath
                                    ? 'bg-amber-100 text-amber-900 border border-amber-200'
                                    : 'bg-emerald-100 text-emerald-900 border border-emerald-200'
                                }`}
                              >
                                {isMath ? 'Toán' : 'Tiếng Việt'}
                              </span>
                              <div className="flex items-center gap-1">
                                {gameSemesters.includes('hk1') && (
                                  <span className="text-[9px] font-black px-2 py-0.5 rounded-full bg-orange-100 text-orange-800 border border-orange-200">
                                    HK I
                                  </span>
                                )}
                                {gameSemesters.includes('hk2') && (
                                  <span className="text-[9px] font-black px-2 py-0.5 rounded-full bg-sky-100 text-sky-800 border border-sky-200">
                                    HK II
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>

                          {/* Description */}
                          <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                            {game.description}
                          </p>

                          {/* Scene info */}
                          <div className="text-[11px] text-slate-500 bg-slate-50 rounded-xl px-2.5 py-1 flex items-center gap-1.5 border border-slate-100">
                            <span>📍 Bối cảnh:</span>
                            <span className="font-semibold text-slate-700">{game.scene}</span>
                          </div>

                          {/* Question Count Stats */}
                          <div className="flex flex-wrap items-center gap-1.5 pt-1">
                            <span className="text-[11px] font-black px-2.5 py-0.5 rounded-lg bg-amber-100/80 text-amber-900 flex items-center gap-1">
                              <span>📊</span>
                              <span>{counts.total} câu hỏi</span>
                            </span>
                            <span className="text-[11px] font-bold px-2 py-0.5 rounded-lg bg-emerald-100/70 text-emerald-800 flex items-center gap-1">
                              <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                              <span>{counts.approved} đã duyệt</span>
                            </span>
                            {counts.pending > 0 && (
                              <span className="text-[11px] font-bold px-2 py-0.5 rounded-lg bg-amber-200 text-amber-950 flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                <span>{counts.pending} chờ duyệt</span>
                              </span>
                            )}
                            {counts.hidden > 0 && (
                              <span className="text-[11px] font-bold px-2 py-0.5 rounded-lg bg-slate-200 text-slate-700 flex items-center gap-1">
                                <EyeOff className="w-3 h-3" />
                                <span>{counts.hidden} ẩn</span>
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Action buttons */}
                        <div className="pt-3 border-t border-amber-100/80 flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => handleOpenGameQuestions(game)}
                            className="flex-1 py-2 px-3 rounded-2xl bg-amber-600 hover:bg-amber-700 text-white font-black text-xs cursor-pointer shadow-xs hover:shadow flex items-center justify-center gap-1.5 transition-all"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>XEM CÂU HỎI</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleOpenAddQuestionForGame(game)}
                            title="Thêm câu hỏi mới vào trò chơi này"
                            className="py-2 px-3 rounded-2xl bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold text-xs cursor-pointer flex items-center gap-1 transition-all"
                          >
                            <PlusCircle className="w-3.5 h-3.5" />
                            <span>Thêm câu</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleAssignFromQuestionBank(game)}
                            title="Giao bài tập cho học sinh với trò chơi này"
                            className="py-2 px-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer transition-all"
                          >
                            🎯 Giao
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              /* ----- VIEW 2: CHI TIẾT CÂU HỎI CỦA 1 TRÒ CHƠI CỤ THỂ ----- */
              <div className="space-y-6">
                {/* Back button and Selected Game Header */}
                <div className="bg-white rounded-3xl p-6 border-2 border-amber-300 shadow-sm space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={handleCloseGameQuestions}
                      className="px-4 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 font-black text-xs text-slate-700 cursor-pointer flex items-center gap-2 transition-all"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>QUAY LẠI DANH SÁCH 45 TRÒ CHƠI</span>
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleOpenAddQuestionForGame(selectedGameForQuestions)}
                        className="px-4 py-2 rounded-2xl bg-amber-600 hover:bg-amber-700 text-white font-black text-xs cursor-pointer shadow-sm flex items-center gap-1.5 transition-all"
                      >
                        <PlusCircle className="w-4 h-4" />
                        <span>THÊM CÂU HỎI MỚI</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleAssignFromQuestionBank(selectedGameForQuestions)}
                        className="px-4 py-2 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs cursor-pointer shadow-sm flex items-center gap-1.5 transition-all"
                      >
                        <span>🎯</span>
                        <span>GIAO BÀI TRÒ NÀY</span>
                      </button>
                    </div>
                  </div>

                  {/* Selected Game Info Banner */}
                  <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="text-4xl p-2 rounded-2xl bg-white shadow-xs border border-amber-200">
                        {selectedGameForQuestions.icon}
                      </span>
                      <div>
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-[10px] font-black px-2 py-0.5 rounded-full uppercase ${
                              selectedGameForQuestions.subject === 'math'
                                ? 'bg-amber-200 text-amber-900'
                                : 'bg-emerald-200 text-emerald-900'
                            }`}
                          >
                            {selectedGameForQuestions.subject === 'math' ? 'Toán học' : 'Tiếng Việt'}
                          </span>
                          <span className="text-xs font-bold text-amber-900">
                            Mã: {selectedGameForQuestions.id}
                          </span>
                          <span className="text-xs text-slate-400">•</span>
                          <span className="text-xs font-bold text-slate-700">
                            Tuần {selectedGameForQuestions.week}
                          </span>
                        </div>
                        <h3 className="text-xl font-black text-slate-800 mt-0.5">
                          {selectedGameForQuestions.name}
                        </h3>
                        <p className="text-xs text-slate-600 mt-0.5">
                          {selectedGameForQuestions.description}
                        </p>
                        <div className="text-[11px] font-semibold text-amber-800 mt-1">
                          📍 {selectedGameForQuestions.curriculumTopic} – Bối cảnh: {selectedGameForQuestions.scene}
                        </div>
                      </div>
                    </div>

                    {/* Quick Summary Counts */}
                    {(() => {
                      const activeDetailSem = questionBankSemesterFilter === 'all' ? undefined : questionBankSemesterFilter;
                      const counts = getQuestionCountForGame(selectedGameForQuestions.id, activeDetailSem);
                      return (
                        <div className="flex items-center gap-2 bg-white px-3.5 py-2 rounded-2xl border border-amber-200 shadow-xs">
                          <div className="text-center px-2">
                            <div className="text-lg font-black text-slate-800">{counts.total}</div>
                            <div className="text-[10px] text-slate-500 font-bold uppercase">Tổng số</div>
                          </div>
                          <div className="w-px h-8 bg-slate-200" />
                          <div className="text-center px-2">
                            <div className="text-lg font-black text-emerald-600">{counts.approved}</div>
                            <div className="text-[10px] text-emerald-700 font-bold uppercase">Đã duyệt</div>
                          </div>
                          {counts.pending > 0 && (
                            <>
                              <div className="w-px h-8 bg-slate-200" />
                              <div className="text-center px-2">
                                <div className="text-lg font-black text-amber-600">{counts.pending}</div>
                                <div className="text-[10px] text-amber-700 font-bold uppercase">Chờ duyệt</div>
                              </div>
                            </>
                          )}
                          {counts.hidden > 0 && (
                            <>
                              <div className="w-px h-8 bg-slate-200" />
                              <div className="text-center px-2">
                                <div className="text-lg font-black text-slate-500">{counts.hidden}</div>
                                <div className="text-[10px] text-slate-600 font-bold uppercase">Đang ẩn</div>
                              </div>
                            </>
                          )}
                        </div>
                      );
                    })()}
                  </div>

                  {/* Filter & Search Bar for Questions of this game */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    {/* Semester Filter inside game */}
                    <div className="flex items-center bg-slate-100 p-1 rounded-2xl border border-slate-200 text-xs">
                      <button
                        type="button"
                        onClick={() => setQuestionBankSemesterFilter('all')}
                        className={`px-2.5 py-1.5 rounded-xl font-bold cursor-pointer ${
                          questionBankSemesterFilter === 'all'
                            ? 'bg-white text-slate-900 shadow-xs'
                            : 'text-slate-600'
                        }`}
                      >
                        Cả 2 HK
                      </button>
                      <button
                        type="button"
                        onClick={() => setQuestionBankSemesterFilter('hk1')}
                        className={`px-2.5 py-1.5 rounded-xl font-bold cursor-pointer ${
                          questionBankSemesterFilter === 'hk1'
                            ? 'bg-orange-500 text-white shadow-xs'
                            : 'text-orange-800'
                        }`}
                      >
                        HK I
                      </button>
                      <button
                        type="button"
                        onClick={() => setQuestionBankSemesterFilter('hk2')}
                        className={`px-2.5 py-1.5 rounded-xl font-bold cursor-pointer ${
                          questionBankSemesterFilter === 'hk2'
                            ? 'bg-sky-600 text-white shadow-xs'
                            : 'text-sky-800'
                        }`}
                      >
                        HK II
                      </button>
                    </div>

                    {/* Status filter buttons */}
                    <div className="flex items-center bg-slate-100 p-1 rounded-2xl border border-slate-200 text-xs">
                      <button
                        type="button"
                        onClick={() => setQuestionBankStatusFilter('all')}
                        className={`px-3 py-1.5 rounded-xl font-bold cursor-pointer transition-all ${
                          questionBankStatusFilter === 'all'
                            ? 'bg-white text-slate-900 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        Tất cả trạng thái
                      </button>
                      <button
                        type="button"
                        onClick={() => setQuestionBankStatusFilter('approved')}
                        className={`px-3 py-1.5 rounded-xl font-bold cursor-pointer transition-all ${
                          questionBankStatusFilter === 'approved'
                            ? 'bg-emerald-600 text-white shadow-xs'
                            : 'text-emerald-700 hover:text-emerald-900'
                        }`}
                      >
                        Đã duyệt
                      </button>
                      <button
                        type="button"
                        onClick={() => setQuestionBankStatusFilter('pending')}
                        className={`px-3 py-1.5 rounded-xl font-bold cursor-pointer transition-all ${
                          questionBankStatusFilter === 'pending'
                            ? 'bg-amber-600 text-white shadow-xs'
                            : 'text-amber-800 hover:text-amber-950'
                        }`}
                      >
                        Chờ duyệt
                      </button>
                      <button
                        type="button"
                        onClick={() => setQuestionBankStatusFilter('hidden')}
                        className={`px-3 py-1.5 rounded-xl font-bold cursor-pointer transition-all ${
                          questionBankStatusFilter === 'hidden'
                            ? 'bg-slate-700 text-white shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        Đang ẩn
                      </button>
                      <button
                        type="button"
                        onClick={() => setQuestionBankStatusFilter('needs_review')}
                        className={`px-3 py-1.5 rounded-xl font-bold cursor-pointer transition-all flex items-center gap-1 ${
                          questionBankStatusFilter === 'needs_review'
                            ? 'bg-rose-600 text-white shadow-xs'
                            : 'text-rose-700 hover:text-rose-900'
                        }`}
                      >
                        <span>⚠️</span>
                        <span>Cần kiểm tra</span>
                      </button>
                    </div>

                    {/* Level Filter */}
                    <div className="flex items-center bg-slate-100 p-1 rounded-2xl border border-slate-200 text-xs">
                      <button
                        type="button"
                        onClick={() => setQuestionBankLevelFilter('all')}
                        className={`px-2.5 py-1.5 rounded-xl font-bold cursor-pointer ${
                          questionBankLevelFilter === 'all'
                            ? 'bg-white text-slate-900 shadow-xs'
                            : 'text-slate-600'
                        }`}
                      >
                        Mọi mức độ
                      </button>
                      <button
                        type="button"
                        onClick={() => setQuestionBankLevelFilter(1)}
                        className={`px-2.5 py-1.5 rounded-xl font-bold cursor-pointer ${
                          questionBankLevelFilter === 1
                            ? 'bg-emerald-600 text-white shadow-xs'
                            : 'text-slate-600'
                        }`}
                      >
                        Mức 1
                      </button>
                      <button
                        type="button"
                        onClick={() => setQuestionBankLevelFilter(2)}
                        className={`px-2.5 py-1.5 rounded-xl font-bold cursor-pointer ${
                          questionBankLevelFilter === 2
                            ? 'bg-sky-600 text-white shadow-xs'
                            : 'text-slate-600'
                        }`}
                      >
                        Mức 2
                      </button>
                      <button
                        type="button"
                        onClick={() => setQuestionBankLevelFilter(3)}
                        className={`px-2.5 py-1.5 rounded-xl font-bold cursor-pointer ${
                          questionBankLevelFilter === 3
                            ? 'bg-amber-600 text-white shadow-xs'
                            : 'text-slate-600'
                        }`}
                      >
                        Mức 3
                      </button>
                    </div>

                    {/* Search inside game */}
                    <div className="relative flex-1 min-w-[200px]">
                      <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                      <input
                        type="text"
                        value={questionBankSearchQuery}
                        onChange={(e) => setQuestionBankSearchQuery(e.target.value)}
                        placeholder="Tìm trong câu hỏi, đáp án, gợi ý..."
                        className="w-full pl-9 pr-8 py-2 rounded-2xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 text-xs font-semibold focus:outline-none focus:bg-white focus:border-amber-500 transition-all"
                      />
                      {questionBankSearchQuery && (
                        <button
                          type="button"
                          onClick={() => setQuestionBankSearchQuery('')}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Questions List for Selected Game */}
                {(() => {
                  const activeDetailSem = questionBankSemesterFilter === 'all' ? undefined : questionBankSemesterFilter;
                  const allForGame = getAllStandardQuestionsForGame(selectedGameForQuestions.id, activeDetailSem);
                  const filtered = allForGame.filter((q) => {
                    if (questionBankStatusFilter === 'needs_review') {
                      if (q.validationStatus !== 'needs_review') return false;
                    } else if (questionBankStatusFilter !== 'all') {
                      if (q.status !== questionBankStatusFilter) return false;
                    }
                    if (questionBankLevelFilter !== 'all' && q.level !== questionBankLevelFilter) return false;
                    if (questionBankSearchQuery.trim()) {
                      const query = questionBankSearchQuery.trim().toLowerCase();
                      const matchPrompt = q.prompt.toLowerCase().includes(query);
                      const matchAns = q.correctAnswer.toLowerCase().includes(query);
                      const matchHint = q.hint.toLowerCase().includes(query);
                      const matchExp = q.explanation.toLowerCase().includes(query);
                      const matchOptions = q.options.some((o) => o.toLowerCase().includes(query));
                      if (!matchPrompt && !matchAns && !matchHint && !matchExp && !matchOptions) return false;
                    }
                    return true;
                  });

                  if (filtered.length === 0) {
                    return (
                      <div className="bg-white rounded-3xl p-8 border-2 border-amber-200 text-center space-y-4">
                        <div className="w-16 h-16 rounded-3xl bg-amber-50 text-amber-600 flex items-center justify-center text-3xl mx-auto border border-amber-200">
                          🔍
                        </div>
                        <h4 className="text-base font-black text-slate-800">
                          Không tìm thấy câu hỏi phù hợp
                        </h4>
                        <p className="text-xs text-slate-500 max-w-md mx-auto">
                          Không có câu hỏi nào thỏa mãn các điều kiện tìm kiếm hoặc bộ lọc hiện tại. Thầy/Cô có thể đặt lại bộ lọc hoặc bấm thêm câu hỏi mới.
                        </p>
                        <div className="flex items-center justify-center gap-2 pt-2">
                          <button
                            type="button"
                            onClick={() => {
                              setQuestionBankStatusFilter('all');
                              setQuestionBankLevelFilter('all');
                              setQuestionBankSearchQuery('');
                            }}
                            className="px-4 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer"
                          >
                            Xóa bộ lọc
                          </button>
                          <button
                            type="button"
                            onClick={() => handleOpenAddQuestionForGame(selectedGameForQuestions)}
                            className="px-4 py-2 rounded-2xl bg-amber-600 hover:bg-amber-700 text-white font-black text-xs cursor-pointer flex items-center gap-1.5"
                          >
                            <PlusCircle className="w-4 h-4" />
                            <span>Thêm câu hỏi ngay</span>
                          </button>
                        </div>
                      </div>
                    );
                  }

                  return (
                    <div className="space-y-4">
                      {filtered.map((q, idx) => (
                        <div
                          key={q.id}
                          className={`bg-white rounded-3xl p-5 border-2 transition-all space-y-4 ${
                            q.status === 'hidden'
                              ? 'border-slate-200 opacity-75 bg-slate-50/50'
                              : q.status === 'pending'
                              ? 'border-amber-300 bg-amber-50/20'
                              : 'border-amber-200/90 hover:border-amber-400 shadow-xs'
                          }`}
                        >
                          {/* Question Card Header */}
                          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="w-7 h-7 rounded-xl bg-amber-500 text-white flex items-center justify-center text-xs font-black shadow-xs">
                                {idx + 1}
                              </span>

                              {/* Semester Badge */}
                              <span
                                className={`text-[11px] font-black px-2.5 py-0.5 rounded-full ${
                                  (q.semester || 'hk1') === 'hk1'
                                    ? 'bg-orange-100 text-orange-800 border border-orange-200'
                                    : 'bg-sky-100 text-sky-800 border border-sky-200'
                                }`}
                              >
                                {(q.semester || 'hk1') === 'hk1' ? 'Học kì I' : 'Học kì II'}
                              </span>

                              {/* Cognitive Level Badge */}
                              <span
                                className={`text-[11px] font-black px-2.5 py-0.5 rounded-full ${
                                  q.level === 1
                                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                                    : q.level === 2
                                    ? 'bg-sky-100 text-sky-800 border border-sky-200'
                                    : 'bg-amber-100 text-amber-900 border border-amber-200'
                                }`}
                              >
                                {q.level === 1 ? 'Mức 1: Nhận biết' : q.level === 2 ? 'Mức 2: Thông hiểu' : 'Mức 3: Vận dụng'}
                              </span>

                              {/* Status Badge */}
                              <span
                                className={`text-[11px] font-black px-2.5 py-0.5 rounded-full flex items-center gap-1 ${
                                  q.status === 'approved'
                                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-300'
                                    : q.status === 'pending'
                                    ? 'bg-amber-50 text-amber-800 border border-amber-300'
                                    : 'bg-slate-200 text-slate-700 border border-slate-300'
                                }`}
                              >
                                {q.status === 'approved' && <CheckCircle2 className="w-3 h-3 text-emerald-600" />}
                                {q.status === 'pending' && <Clock className="w-3 h-3 text-amber-600" />}
                                {q.status === 'hidden' && <EyeOff className="w-3 h-3 text-slate-500" />}
                                <span>
                                  {q.status === 'approved'
                                    ? 'Đã duyệt (Đang hoạt động)'
                                    : q.status === 'pending'
                                    ? 'Chờ duyệt (Nháp)'
                                    : 'Đang ẩn'}
                                </span>
                              </span>

                              {/* Validation Status Badge */}
                              {q.validationStatus === 'needs_review' && (
                                <span className="text-[10px] font-black px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 border border-rose-300 flex items-center gap-1">
                                  <span>⚠️</span>
                                  <span>CẦN KIỂM TRA</span>
                                </span>
                              )}

                              {/* Origin / Author */}
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-600">
                                {q.isOriginal ? '📌 GDPT 2018 gốc' : `✍️ ${q.createdBy || 'Giáo viên'}`}
                              </span>
                            </div>

                            {/* Question ID */}
                            <span className="text-[10px] font-mono font-semibold text-slate-400">
                              ID: {q.id}
                            </span>
                          </div>

                          {/* Warning Banner if needs review */}
                          {q.validationStatus === 'needs_review' && (
                            <div className="p-3 rounded-2xl bg-rose-50 border-2 border-rose-200 flex items-start gap-2.5 text-xs text-rose-900">
                              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                              <div className="space-y-0.5">
                                <div className="font-black text-rose-950">PHÁT HIỆN KHÔNG KHỚP GIỮA HÌNH ẢNH VÀ CÂU HỎI:</div>
                                <div className="font-semibold text-rose-800">{q.validationNotes || 'Hình ảnh hoặc số lượng không khớp với câu hỏi/đáp án. Đã tự động loại khỏi trò chơi học sinh cho đến khi được duyệt lại.'}</div>
                              </div>
                            </div>
                          )}

                          {/* Universal Question Visual Illustration */}
                          <div className="w-full">
                            <QuestionVisualIllustration
                              question={q}
                              interactive={false}
                              size="sm"
                              showConsistencyBadge={true}
                            />
                          </div>

                          {/* Question Prompt */}
                          <div className="space-y-2">
                            <div className="text-slate-800 font-black text-sm sm:text-base leading-snug">
                              {q.prompt}
                            </div>

                              {/* Options Grid */}
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                                {q.options.map((opt, optIdx) => {
                                  const isCorrect = opt.trim().toLowerCase() === q.correctAnswer.trim().toLowerCase();
                                  const label = String.fromCharCode(65 + optIdx); // A, B, C, D

                                  return (
                                    <div
                                      key={optIdx}
                                      className={`p-2.5 rounded-2xl text-xs font-bold transition-all flex items-center justify-between gap-2 ${
                                        isCorrect
                                          ? 'bg-emerald-50 text-emerald-900 border-2 border-emerald-500 shadow-xs'
                                          : 'bg-slate-50 text-slate-700 border border-slate-200'
                                      }`}
                                    >
                                      <div className="flex items-center gap-2">
                                        <span
                                          className={`w-6 h-6 rounded-lg flex items-center justify-center text-[11px] font-black ${
                                            isCorrect
                                              ? 'bg-emerald-500 text-white'
                                              : 'bg-slate-200 text-slate-700'
                                          }`}
                                        >
                                          {label}
                                        </span>
                                        {renderShapeVisualForOption(opt, optIdx, 'w-6 h-6 shrink-0')}
                                        <span className="font-extrabold">{opt}</span>
                                      </div>

                                      {isCorrect && (
                                        <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-emerald-200/80 text-emerald-900 shrink-0 flex items-center gap-1">
                                          <Check className="w-3 h-3" />
                                          <span>ĐÁP ÁN ĐÚNG</span>
                                        </span>
                                      )}
                                    </div>
                                  );
                                })}
                              </div>
                            </div>

                          {/* Pedagogical Hint & Explanation */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-1">
                            {/* Hint Box */}
                            <div className="p-3 rounded-2xl bg-amber-50/90 border border-amber-200/80 space-y-1 text-xs">
                              <div className="font-black text-amber-900 flex items-center gap-1.5">
                                <span>💡</span>
                                <span>GỢI Ý HỌC SINH LỚP 1:</span>
                              </div>
                              <p className="text-amber-800 font-medium leading-relaxed">
                                {q.hint || 'Không có gợi ý riêng. Bé chú ý quan sát kỹ câu hỏi nhé!'}
                              </p>
                            </div>

                            {/* Explanation Box */}
                            <div className="p-3 rounded-2xl bg-sky-50/90 border border-sky-200/80 space-y-1 text-xs">
                              <div className="font-black text-sky-900 flex items-center gap-1.5">
                                <span>🎓</span>
                                <span>GIẢI THÍCH ĐÁP ÁN:</span>
                              </div>
                              <p className="text-sky-800 font-medium leading-relaxed">
                                {q.explanation || `Đáp án chính xác là "${q.correctAnswer}".`}
                              </p>
                            </div>
                          </div>

                          {/* Action Buttons Toolbar */}
                          <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                            {/* Preview / Test Play Button */}
                            <button
                              type="button"
                              onClick={() => handleOpenPreviewQuestion(q)}
                              className="px-3.5 py-2 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs cursor-pointer shadow-xs flex items-center gap-1.5 transition-all"
                            >
                              <Play className="w-3.5 h-3.5 fill-current" />
                              <span>CHƠI THỬ / XEM TRƯỚC</span>
                            </button>

                            <div className="flex flex-wrap items-center gap-2">
                              {/* Edit Question */}
                              <button
                                type="button"
                                onClick={() => handleOpenEditQuestion(q)}
                                className="px-3 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold text-xs cursor-pointer flex items-center gap-1 transition-all"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                                <span>Chỉnh sửa</span>
                              </button>

                              {/* Approve Button (if pending) */}
                              {q.status === 'pending' && (
                                <button
                                  type="button"
                                  onClick={() => handleApproveQuestion(q)}
                                  className="px-3 py-1.5 rounded-xl bg-emerald-100 hover:bg-emerald-200 text-emerald-900 font-black text-xs cursor-pointer flex items-center gap-1 transition-all"
                                >
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                                  <span>Duyệt câu hỏi</span>
                                </button>
                              )}

                              {/* Toggle Hide */}
                              <button
                                type="button"
                                onClick={() => handleToggleHideQuestion(q)}
                                className={`px-3 py-1.5 rounded-xl font-bold text-xs cursor-pointer flex items-center gap-1 transition-all ${
                                  q.status === 'hidden'
                                    ? 'bg-slate-200 hover:bg-slate-300 text-slate-800'
                                    : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                                }`}
                              >
                                {q.status === 'hidden' ? (
                                  <>
                                    <Eye className="w-3.5 h-3.5" />
                                    <span>Hiện lại</span>
                                  </>
                                ) : (
                                  <>
                                    <EyeOff className="w-3.5 h-3.5" />
                                    <span>Ẩn câu hỏi</span>
                                  </>
                                )}
                              </button>

                              {/* Delete (only for custom questions) */}
                              {q.isCustom && (
                                <button
                                  type="button"
                                  onClick={() => handleDeleteQuestion(q)}
                                  className="px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs cursor-pointer flex items-center gap-1 transition-all"
                                  title="Xóa vĩnh viễn câu hỏi tự tạo"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                  <span>Xóa</span>
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  );
                })()}
              </div>
            )}
          </div>
        )}

        {/* ==================== TAB 4: QUẢN LÝ TRƯỜNG & LỚP ==================== */}
        {activeTab === 'classes' && (
          <div className="space-y-6 animate-fade-in max-w-6xl mx-auto">
            {/* Header Card */}
            <div className="bg-white rounded-3xl p-6 border-2 border-amber-200 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-amber-200">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-600 text-white flex items-center justify-center text-2xl shadow-md">
                    🏫
                  </div>
                  <div>
                    <h2 className="text-lg sm:text-xl font-black text-slate-800">
                      HỆ THỐNG QUẢN LÝ TRƯỜNG – LỚP – GIÁO VIÊN
                    </h2>
                    <p className="text-xs text-slate-500 font-medium">
                      Quản lý đa trường học, tự động sinh 26 lớp (1/1 – 1/26), thêm lớp tùy chỉnh và phân công giáo viên
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {(currentTeacher.role === 'quan_tri_chinh' || currentTeacher.role === 'quan_tri_truong') && (
                    <button
                      type="button"
                      onClick={() => {
                        setNewTeacherSchoolId(selectedSchoolId);
                        setNewTeacherFullName('');
                        setNewTeacherUsername('');
                        setNewTeacherEmail('');
                        setNewTeacherRole('giao_vien');
                        setNewTeacherStatus('active');
                        setNewTeacherAuthMethod('invite');
                        setNewTeacherCustomPassword('');
                        setNewTeacherSelectedClassIds([]);
                        setShowAddTeacherModal(true);
                      }}
                      className="px-4 py-2 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-black text-xs flex items-center gap-1.5 shadow-sm active:scale-95 transition-all cursor-pointer"
                    >
                      <PlusCircle className="w-4 h-4" /> ➕ Thêm Giáo Viên Mới
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setShowAddSchoolModal(true)}
                    className="px-4 py-2 rounded-2xl bg-white hover:bg-amber-50 border-2 border-amber-300 text-amber-950 font-black text-xs flex items-center gap-1.5 shadow-xs transition-all cursor-pointer"
                  >
                    <PlusCircle className="w-4 h-4 text-amber-600" /> Thêm Trường Tiểu Học Mới
                  </button>
                </div>
              </div>

              {/* Status alerts */}
              {schoolActionMsg && (
                <div className="p-3 bg-emerald-50 border-2 border-emerald-300 text-emerald-800 rounded-2xl text-xs sm:text-sm font-semibold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{schoolActionMsg}</span>
                </div>
              )}
              {classActionMsg && (
                <div className="p-3 bg-blue-50 border-2 border-blue-300 text-blue-800 rounded-2xl text-xs sm:text-sm font-semibold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>{classActionMsg}</span>
                </div>
              )}

              {/* SECTION 1: DANH SÁCH TRƯỜNG TIỂU HỌC */}
              <div className="space-y-3 pt-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-black text-slate-700 uppercase tracking-wider flex items-center gap-2">
                    <span>1. Danh Sách Các Trường Tiểu Học ({allSchools.length} trường)</span>
                  </h3>
                  <div className="relative w-full sm:w-64">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={schoolSearchQuery}
                      onChange={(e) => setSchoolSearchQuery(e.target.value)}
                      placeholder="Tìm trường (theo tên hoặc mã)..."
                      className="w-full pl-8 pr-3 py-1.5 rounded-xl border border-amber-200 text-xs font-medium bg-slate-50 focus:bg-white focus:outline-hidden"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {allSchools
                    .filter((s) => {
                      if (!schoolSearchQuery.trim()) return true;
                      const q = schoolSearchQuery.trim().toLowerCase();
                      return s.name.toLowerCase().includes(q) || s.code.toLowerCase().includes(q);
                    })
                    .map((school) => {
                      const isSelected = school.id === selectedSchoolId;
                      const classesCount = getClasses(school.id).length;

                      return (
                        <div
                          key={school.id}
                          onClick={() => setSelectedSchoolId(school.id)}
                          className={`p-4 rounded-2xl border-2 transition-all cursor-pointer space-y-2 relative ${
                            isSelected
                              ? 'bg-amber-50 border-amber-500 shadow-md ring-2 ring-amber-300'
                              : 'bg-white border-slate-200 hover:border-amber-300 hover:bg-amber-50/30'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span className="text-xl">🏫</span>
                              <span className="text-xs font-mono font-black text-amber-800 bg-amber-200/80 px-2 py-0.5 rounded-md">
                                {school.code}
                              </span>
                            </div>
                            {isSelected && (
                              <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-md bg-amber-500 text-white shadow-2xs">
                                Đang chọn
                              </span>
                            )}
                          </div>
                          <h4 className="text-sm font-black text-slate-800 line-clamp-1">{school.name}</h4>
                          <p className="text-xs text-slate-500 font-medium">
                            Khu vực: {school.province || 'Đà Nẵng'} – Năm học: {school.academicYear}
                          </p>
                          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                            <span className="font-bold text-amber-900">
                              {classesCount} lớp học
                            </span>
                            {school.id === 'sch-tdn-01' || school.code === 'TDN-01' ? (
                              <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-300 flex items-center gap-1">
                                🛡️ Trường chính thức
                              </span>
                            ) : currentTeacher.role === 'quan_tri_chinh' ? (
                              <button
                                type="button"
                                onClick={(e) => handleDeleteSchool(school, e)}
                                className="px-2 py-1 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-colors shadow-2xs"
                                title="Xóa trường học này"
                              >
                                <Trash2 className="w-3 h-3" />
                                <span>Xóa trường</span>
                              </button>
                            ) : (
                              <span className="text-[11px] text-slate-400 font-semibold">Bấm để quản lý lớp</span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>

              {/* SECTION 2: QUẢN LÝ LỚP HỌC CHO TRƯỜNG ĐƯỢC CHỌN */}
              {currentSchoolEntity && (
                <div className="pt-6 border-t-2 border-slate-100 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 bg-amber-50/70 p-4 rounded-2xl border border-amber-200">
                    <div>
                      <span className="text-[11px] font-black uppercase text-amber-800">
                        Đang quản lý lớp học của:
                      </span>
                      <h3 className="text-base sm:text-lg font-black text-amber-950">
                        {currentSchoolEntity.name} (Mã: {currentSchoolEntity.code})
                      </h3>
                      <p className="text-xs text-slate-600">
                        Năm học: {currentSchoolEntity.academicYear} – Tổng cộng: {getClasses(currentSchoolEntity.id).length} lớp
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={handleBatchCreate26ForCurrentSchool}
                        className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-black text-xs flex items-center gap-1.5 shadow-sm active:scale-95 transition-all cursor-pointer"
                        title="Tự động tạo đủ 26 lớp 1/1 đến 1/26 kèm mã định danh cho trường này"
                      >
                        <span>⚡ TẠO NHANH 26 LỚP (1/1 ĐẾN 1/26)</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setShowAddClassModal(true)}
                        className="px-3.5 py-2 rounded-xl bg-white hover:bg-amber-100 border-2 border-amber-400 text-amber-950 font-black text-xs flex items-center gap-1.5 shadow-xs transition-all cursor-pointer"
                        title="Tạo lớp tùy chỉnh (1A, 1B, 1C, 1.1, 1/1 Pháp...)"
                      >
                        <PlusCircle className="w-4 h-4 text-amber-700" />
                        <span>➕ Thêm Lớp Tùy Chỉnh</span>
                      </button>
                    </div>
                  </div>

                  {/* Class Filter Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h4 className="text-xs font-black uppercase tracking-wider text-slate-600">
                      Danh sách lớp trong trường:
                    </h4>
                    <div className="relative w-full sm:w-60">
                      <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={classSearchQuery}
                        onChange={(e) => setClassSearchQuery(e.target.value)}
                        placeholder="Lọc lớp (1/5, 1/26, 1A)..."
                        className="w-full pl-8 pr-3 py-1.5 rounded-xl border border-amber-200 text-xs font-medium bg-white focus:outline-hidden"
                      />
                    </div>
                  </div>

                  {/* Classes Grid */}
                  {(() => {
                    const schoolClasses = getClasses(currentSchoolEntity.id).filter((c) => {
                      if (!classSearchQuery.trim()) return true;
                      const q = classSearchQuery.trim().toLowerCase();
                      return c.name.toLowerCase().includes(q) || c.joinCode.toLowerCase().includes(q);
                    });

                    if (schoolClasses.length === 0) {
                      return (
                        <div className="p-8 text-center bg-slate-50 rounded-2xl border-2 border-dashed border-slate-300 space-y-3">
                          <p className="text-sm font-bold text-slate-600">
                            Trường này chưa có lớp học nào hoặc không tìm thấy lớp phù hợp.
                          </p>
                          <div className="flex justify-center gap-2">
                            <button
                              type="button"
                              onClick={handleBatchCreate26ForCurrentSchool}
                              className="px-4 py-2 rounded-xl bg-amber-500 text-white font-bold text-xs"
                            >
                              ⚡ Bấm Tạo Nhanh 26 Lớp (1/1 – 1/26)
                            </button>
                          </div>
                        </div>
                      );
                    }

                    return (
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-h-[500px] overflow-y-auto overscroll-contain p-1">
                        {schoolClasses.map((cls) => {
                          const assignedTeachers = (cls.teacherIds && cls.teacherIds.length > 0)
                            ? (cls.teacherIds.map((tid) => allTeachers.find((t) => t.id === tid)).filter((t): t is TeacherAccount => Boolean(t)))
                            : (cls.teacherIds === undefined)
                              ? allTeachers.filter((t) =>
                                  (t.assignedClassIds && t.assignedClassIds.includes(cls.id)) ||
                                  (t.schoolName.trim().toLowerCase() === currentSchoolEntity.name.trim().toLowerCase() &&
                                    t.assignedClasses.some((c) => normalizeClassName(c) === normalizeClassName(cls.name)))
                                )
                              : [];

                          return (
                            <div
                              key={cls.id}
                              className="p-3.5 rounded-2xl bg-white border-2 border-amber-200 hover:border-amber-400 shadow-xs space-y-2 flex flex-col justify-between"
                            >
                              <div>
                                <div className="flex items-center justify-between">
                                  <span className="text-lg font-black text-amber-950">Lớp {cls.name}</span>
                                  <span className="text-[10px] font-mono font-bold bg-amber-100 text-amber-900 px-1.5 py-0.5 rounded">
                                    {cls.joinCode}
                                  </span>
                                </div>
                                <div className="text-[11px] text-slate-500 font-medium pt-1">
                                  <span>GV phụ trách: </span>
                                  {assignedTeachers.length > 0 ? (
                                    <span className="font-bold text-emerald-800">
                                      {assignedTeachers.map((t) => t.fullName).join(', ')}
                                    </span>
                                  ) : (
                                    <span className="text-amber-800/80 italic font-semibold">Chưa phân công</span>
                                  )}
                                </div>
                              </div>

                              <button
                                type="button"
                                onClick={() => handleOpenAssignModal(cls)}
                                className="w-full mt-2 py-1.5 px-2 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-900 font-bold text-xs flex items-center justify-center gap-1 transition-colors cursor-pointer"
                              >
                                <Users className="w-3.5 h-3.5" /> Phân công GV
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    );
                  })()}
                </div>
              )}

              {/* SECTION 3: QUẢN LÝ DANH SÁCH GIÁO VIÊN & PHÂN QUYỀN HỆ THỐNG */}
              <div className="pt-6 border-t-2 border-slate-100 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-black text-slate-700 uppercase tracking-wider flex items-center gap-2">
                      <Users className="w-4 h-4 text-amber-700" />
                      <span>3. Danh Sách & Quản Lý Giáo Viên ({allTeachers.length} thầy cô)</span>
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">
                      {currentTeacher?.role === 'quan_tri_chinh'
                        ? 'Toàn quyền quản lý tài khoản giáo viên tất cả các trường trên toàn hệ thống'
                        : 'Quản lý tài khoản giáo viên và phân công lớp thuộc thẩm quyền'}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {(currentTeacher?.role === 'quan_tri_chinh' || currentTeacher?.role === 'quan_tri_truong') ? (
                      <button
                        type="button"
                        onClick={() => {
                          setNewTeacherSchoolId(selectedSchoolId);
                          setNewTeacherFullName('');
                          setNewTeacherUsername('');
                          setNewTeacherEmail('');
                          setNewTeacherRole('giao_vien');
                          setNewTeacherStatus('active');
                          setNewTeacherAuthMethod('invite');
                          setNewTeacherCustomPassword('');
                          setNewTeacherSelectedClassIds([]);
                          setShowAddTeacherModal(true);
                        }}
                        className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-amber-950 font-black text-xs sm:text-sm flex items-center gap-2 shadow-md active:scale-95 transition-all cursor-pointer border border-amber-300"
                      >
                        <PlusCircle className="w-4 h-4 text-amber-950" />
                        <span>➕ THÊM GIÁO VIÊN MỚI</span>
                      </button>
                    ) : (
                      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 text-slate-500 text-xs font-semibold border border-slate-200">
                        <Lock className="w-3.5 h-3.5" />
                        <span>Chức năng thêm giáo viên dành riêng cho Quản trị viên</span>
                      </div>
                    )}
                  </div>
                </div>

                {teacherActionMsg && (
                  <div className="p-3 bg-emerald-50 border-2 border-emerald-300 text-emerald-800 rounded-2xl text-xs sm:text-sm font-semibold flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{teacherActionMsg}</span>
                  </div>
                )}

                {/* Local-Only Teacher Sync Recovery Banner (Super Admin) */}
                {currentTeacher?.role === 'quan_tri_chinh' && unsyncedLocalTeachers.length > 0 && (
                  <div className="p-4 bg-amber-50 border-2 border-amber-300 rounded-2xl space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="text-xs sm:text-sm font-black text-amber-950">
                          Phát hiện {unsyncedLocalTeachers.length} tài khoản giáo viên lưu cục bộ trên trình duyệt chưa có trên máy chủ:
                        </p>
                        <p className="text-[11px] text-amber-800">
                          {unsyncedLocalTeachers
                            .map((t) => `${t.fullName} (@${t.username}${t.assignedClasses?.length ? ` – Lớp ${t.assignedClasses.join(', ')}` : ''})`)
                            .join('; ')}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={handleSyncLocalTeachers}
                        disabled={isSyncingLocalTeachers}
                        className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-black text-xs shadow-sm transition-all cursor-pointer disabled:opacity-60"
                      >
                        {isSyncingLocalTeachers ? 'Đang đồng bộ...' : 'Đồng bộ lên máy chủ ngay'}
                      </button>
                    </div>
                  </div>
                )}

                {/* Independent Offline Backup Panel (Sole Super Admin Only) */}
                {currentTeacher?.role === 'quan_tri_chinh' && (
                  <div className="p-4 bg-emerald-50/70 border-2 border-emerald-200 rounded-2xl space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="space-y-0.5">
                        <p className="text-xs sm:text-sm font-black text-emerald-950 flex items-center gap-1.5">
                          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span>Sao lưu độc lập về máy tính cá nhân (Chỉ Quản trị viên chính)</span>
                        </p>
                        <p className="text-[11px] text-emerald-800">
                          Đọc trực tiếp đầy đủ 12 bảng dữ liệu bền vững từ Firestore (không phụ thuộc ổ đĩa tạm trên Vercel, không giới hạn 500 bản ghi, tự động lọc bỏ mật khẩu, mã PIN và phiên đăng nhập). Lưu tệp riêng tư, không chia sẻ công khai.
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={handleDownloadDataBackup}
                          disabled={isDownloadingDataBackup}
                          className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition-all cursor-pointer disabled:opacity-60"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>{isDownloadingDataBackup ? 'Đang tạo sao lưu...' : 'Tải sao lưu dữ liệu (.json)'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={handleDownloadSourceZipBackup}
                          disabled={isDownloadingSourceZipBackup}
                          className="px-3.5 py-2 rounded-xl bg-white hover:bg-emerald-100 text-emerald-900 font-bold text-xs flex items-center gap-1.5 border border-emerald-300 shadow-sm transition-all cursor-pointer disabled:opacity-60"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>{isDownloadingSourceZipBackup ? 'Đang nén ZIP...' : 'Tải sao lưu mã nguồn (.zip)'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={handleDownloadSourceBackup}
                          disabled={isDownloadingSourceBackup}
                          className="px-3.5 py-2 rounded-xl bg-white hover:bg-emerald-100 text-emerald-900 font-bold text-xs flex items-center gap-1.5 border border-emerald-300 shadow-sm transition-all cursor-pointer disabled:opacity-60"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>{isDownloadingSourceBackup ? 'Đang nén mã nguồn...' : 'Tải sao lưu mã nguồn (.tar.gz)'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={handleDownloadRulesBackup}
                          disabled={isDownloadingRulesBackup}
                          className="px-3.5 py-2 rounded-xl bg-white hover:bg-emerald-100 text-emerald-900 font-bold text-xs flex items-center gap-1.5 border border-emerald-300 shadow-sm transition-all cursor-pointer disabled:opacity-60"
                        >
                          <ShieldCheck className="w-3.5 h-3.5" />
                          <span>{isDownloadingRulesBackup ? 'Đang tải quy tắc...' : 'Tải quy tắc bảo mật (firestore.rules)'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={handleCheckLocalMediaAssets}
                          disabled={isCheckingLocalMedia}
                          className="px-3 py-2 rounded-xl bg-white hover:bg-emerald-100 text-emerald-900 font-bold text-xs border border-emerald-300 shadow-sm transition-all cursor-pointer disabled:opacity-60"
                        >
                          {isCheckingLocalMedia ? 'Đang kiểm tra...' : 'Kiểm tra phông chữ & giọng đọc cục bộ'}
                        </button>
                      </div>
                    </div>
                    {localMediaDiag && (
                      <div className="p-2.5 bg-white/90 border border-emerald-200 rounded-xl text-[11px] text-emerald-950 flex flex-wrap items-center justify-between gap-2">
                        <span>
                          <strong>Trình duyệt này:</strong> Phông chữ tải riêng (<code>ongvang_custom_font_data</code>):{' '}
                          <strong>
                            {localMediaDiag.hasCustomFont
                              ? `Có (${Math.max(1, Math.round(localMediaDiag.customFontSizeBytes / 1024))} KB)`
                              : 'Không có (dùng phông mặc định)'}
                          </strong>{' '}
                          | Giọng đọc ghi âm cục bộ (<code>ongvang_teacher_pronunciation_db_v1</code>):{' '}
                          <strong>
                            {localMediaDiag.idbAudioClipCount > 0
                              ? `${localMediaDiag.idbAudioClipCount} bản ghi (${Math.max(1, Math.round(localMediaDiag.idbAudioTotalBytes / 1024))} KB)`
                              : '0 bản ghi'}
                          </strong>
                        </span>
                        {(localMediaDiag.hasCustomFont || localMediaDiag.idbAudioClipCount > 0) && (
                          <button
                            type="button"
                            onClick={handleExportLocalMediaAssets}
                            disabled={isExportingLocalMedia}
                            className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] cursor-pointer disabled:opacity-60"
                          >
                            {isExportingLocalMedia ? 'Đang xuất...' : 'Xuất media cục bộ (.json)'}
                          </button>
                        )}
                      </div>
                    )}
                    {backupStatusMsg && (
                      <p className="text-[11px] font-semibold text-emerald-900 bg-white/80 border border-emerald-200 rounded-xl px-3 py-2 break-words">
                        {backupStatusMsg}
                      </p>
                    )}
                  </div>
                )}

                {/* Controlled Firestore Persistent Migration & 1-to-1 Reconciliation Panel (Sole Super Admin Only) */}
                {currentTeacher?.role === 'quan_tri_chinh' && (
                  <div className="p-4 bg-sky-50/70 border-2 border-sky-200 rounded-2xl space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="space-y-0.5">
                        <p className="text-xs sm:text-sm font-black text-sky-950 flex items-center gap-1.5">
                          <ShieldCheck className="w-4 h-4 text-sky-600 shrink-0" />
                          <span>Chuyển &amp; đối chiếu dữ liệu bền vững sang Firestore (Gói Spark miễn phí)</span>
                        </p>
                        <p className="text-[11px] text-sky-800">
                          Hợp nhất dữ liệu máy chủ + trình duyệt theo ID cố định (không xóa dữ liệu cũ, không tạo trùng, bảo toàn trạng thái ngừng hoạt động của Nguyễn Mai Lan và lớp 1/9, 1/10).
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={handleCheckPreMigrationAudit}
                          disabled={isCheckingMigration || isMigratingFirestore}
                          className="px-3.5 py-2 rounded-xl bg-white hover:bg-sky-100 text-sky-900 font-bold text-xs border border-sky-300 shadow-sm transition-all cursor-pointer disabled:opacity-60"
                        >
                          {isCheckingMigration ? 'Đang kiểm đếm...' : '1. Kiểm tra trước khi chuyển'}
                        </button>
                        <button
                          type="button"
                          onClick={handleRunFirestoreMigration}
                          disabled={isMigratingFirestore || isCheckingMigration}
                          className="px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-sm transition-all cursor-pointer disabled:opacity-60"
                        >
                          {isMigratingFirestore ? 'Đang chuyển & đối chiếu...' : '2. Chuyển sang Firestore & đối chiếu 1-1'}
                        </button>
                      </div>
                    </div>

                    {migrationErrorMsg && (
                      <div className="p-2.5 bg-rose-50 border border-rose-300 text-rose-800 rounded-xl text-[11px] font-semibold">
                        {migrationErrorMsg}
                      </div>
                    )}

                    {preMigrationAudit && (
                      <div className="p-3 bg-white/90 border border-sky-200 rounded-xl space-y-2 text-[11px] text-slate-700">
                        <div className="flex flex-wrap gap-x-4 gap-y-1 font-semibold">
                          <span>
                            Kết nối Firestore:{' '}
                            <strong className={preMigrationAudit.firebaseConnected ? 'text-emerald-700' : 'text-rose-700'}>
                              {preMigrationAudit.firebaseConnected ? 'Sẵn sàng (Spark)' : 'Chưa kết nối'}
                            </strong>
                          </span>
                          <span>
                            Phiên Google Quản trị chính:{' '}
                            <strong className={preMigrationAudit.isSuperAdminReady ? 'text-emerald-700' : 'text-amber-700'}>
                              {preMigrationAudit.isSuperAdminReady
                                ? `${preMigrationAudit.firebaseAuthEmail} (đã xác minh)`
                                : 'Vui lòng bấm Đăng nhập bằng Google ở màn hình đăng nhập'}
                            </strong>
                          </span>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 pt-1">
                          <div>Trường: <strong>{preMigrationAudit.sourceCounts.schools}</strong> → FS: <strong>{preMigrationAudit.firestoreCounts.schools}</strong></div>
                          <div>Lớp: <strong>{preMigrationAudit.sourceCounts.classes}</strong> → FS: <strong>{preMigrationAudit.firestoreCounts.classes}</strong></div>
                          <div>Giáo viên: <strong>{preMigrationAudit.sourceCounts.teachers}</strong> → FS: <strong>{preMigrationAudit.firestoreCounts.teachers}</strong></div>
                          <div>Bài giao: <strong>{preMigrationAudit.sourceCounts.assignments}</strong> → FS: <strong>{preMigrationAudit.firestoreCounts.assignments}</strong></div>
                          <div>Bài nộp: <strong>{preMigrationAudit.sourceCounts.submissions}</strong> → FS: <strong>{preMigrationAudit.firestoreCounts.submissions}</strong></div>
                          <div>Kết quả: <strong>{preMigrationAudit.sourceCounts.results}</strong> → FS: <strong>{preMigrationAudit.firestoreCounts.results}</strong></div>
                          <div>Câu hỏi tự tạo: <strong>{preMigrationAudit.sourceCounts.customQuestions}</strong> → FS: <strong>{preMigrationAudit.firestoreCounts.customQuestions}</strong></div>
                        </div>
                        {preMigrationAudit.inactiveTeachersDetected.length > 0 && (
                          <div className="text-amber-900 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5 font-semibold">
                            Tài khoản sẽ chuyển thẳng ở trạng thái NGỪNG HOẠT ĐỘNG:{' '}
                            {preMigrationAudit.inactiveTeachersDetected
                              .map((t) => `${t.fullName} (inactive – Lớp ${t.assignedClasses.join(', ') || 'không có'})`)
                              .join('; ')}
                          </div>
                        )}
                      </div>
                    )}

                    {migrationReport && (
                      <div
                        className={`p-3 rounded-xl border text-[11px] space-y-1.5 ${
                          migrationReport.success
                            ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                            : 'bg-amber-50 border-amber-300 text-amber-950'
                        }`}
                      >
                        <p className="font-black">
                          {migrationReport.success
                            ? '✓ Đã chuyển dữ liệu bền vững sang Firestore và đối chiếu 1-1 thành công!'
                            : '⚠ Chuyển dữ liệu hoàn tất kèm cảnh báo — vui lòng kiểm tra chi tiết bên dưới:'}
                        </p>
                        <p>
                          <strong>Quản trị viên chính trên Firestore:</strong> {migrationReport.ownerDetail} (
                          {migrationReport.ownerVerified ? 'Đạt' : 'Cần kiểm tra'}) |{' '}
                          <strong>Đủ 26 lớp:</strong> {migrationReport.classes26Verified ? 'Đạt' : 'Chưa đủ'}
                        </p>
                        <p>
                          <strong>Đối chiếu số lượng trên Firestore sau khi chuyển:</strong>{' '}
                          {migrationReport.afterFirestoreCounts.schools} trường,{' '}
                          {migrationReport.afterFirestoreCounts.classes} lớp,{' '}
                          {migrationReport.afterFirestoreCounts.teachers} giáo viên,{' '}
                          {migrationReport.afterFirestoreCounts.assignments} bài giao,{' '}
                          {migrationReport.afterFirestoreCounts.submissions} bài nộp,{' '}
                          {migrationReport.afterFirestoreCounts.results} kết quả,{' '}
                          {migrationReport.afterFirestoreCounts.customQuestions} câu hỏi tự tạo.
                        </p>
                        {migrationReport.inactiveTeachersVerified.length > 0 && (
                          <p>
                            <strong>Xác nhận NGỪNG HOẠT ĐỘNG trên Firestore:</strong>{' '}
                            {migrationReport.inactiveTeachersVerified
                              .map((t) => `${t.fullName} (${t.status} – Lớp ${t.assignedClasses.join(', ')})`)
                              .join('; ')}
                          </p>
                        )}
                        {migrationReport.errors.length > 0 && (
                          <div className="text-rose-800 font-semibold pt-1">
                            Lỗi ({migrationReport.errors.length}): {migrationReport.errors.join(' | ')}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* Shortcut to dedicated HỒ SƠ HỌC SINH tab */}
                <div className="p-3.5 bg-amber-50/70 border border-amber-200 rounded-2xl flex flex-wrap items-center justify-between gap-3">
                  <div className="space-y-0.5">
                    <p className="text-xs sm:text-sm font-black text-amber-950 flex items-center gap-1.5">
                      <Users className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>Hồ sơ học sinh đám mây &amp; Đối chiếu sao cũ</span>
                    </p>
                    <p className="text-[11px] text-amber-900">
                      Quản lý hồ sơ học sinh theo trường, lớp và phê duyệt sao cũ có lịch sử kiểm tra ngay tại mục riêng trên thanh menu.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('students')}
                    className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs shadow-sm transition-all cursor-pointer whitespace-nowrap"
                  >
                    Mở mục HỒ SƠ HỌC SINH →
                  </button>
                </div>

                {/* Teacher Filter Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-500">
                    Phân quyền theo trường học và các lớp giảng dạy:
                  </span>
                  <div className="relative w-full sm:w-60">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={teacherSearchQuery}
                      onChange={(e) => setTeacherSearchQuery(e.target.value)}
                      placeholder="Tìm giáo viên (tên, email)..."
                      className="w-full pl-8 pr-3 py-1.5 rounded-xl border border-amber-200 text-xs font-medium bg-white focus:outline-hidden"
                    />
                  </div>
                </div>

                {/* Teachers Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {allTeachers
                    .filter((t) => {
                      if (!teacherSearchQuery.trim()) return true;
                      const q = teacherSearchQuery.trim().toLowerCase();
                      return (
                        t.fullName.toLowerCase().includes(q) ||
                        t.username.toLowerCase().includes(q) ||
                        (t.email && t.email.toLowerCase().includes(q)) ||
                        t.schoolName.toLowerCase().includes(q)
                      );
                    })
                    .map((teacher) => {
                      const isInactive = teacher.status === 'inactive';
                      const isOwnerCard =
                        teacher.id === 'gv-dao' || teacher.username.toLowerCase() === 'giaovien.dao';

                      return (
                      <div
                        key={teacher.id}
                        className={`p-4 rounded-2xl border-2 shadow-xs space-y-2 flex flex-col justify-between ${
                          isInactive
                            ? 'bg-slate-50 border-slate-300 opacity-90'
                            : 'bg-white border-amber-200 hover:border-amber-400'
                        }`}
                      >
                        <div className="space-y-1.5">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h4 className="font-black text-slate-800 text-sm flex items-center gap-1.5 flex-wrap">
                                <span>{teacher.fullName}</span>
                                {teacher.role === 'quan_tri_chinh' && <span>👑</span>}
                              </h4>
                              <p className="text-[11px] text-slate-400 font-mono">@{teacher.username}</p>
                            </div>
                            <div className="flex flex-col items-end gap-1 shrink-0">
                              <span
                                className={`text-[10px] font-black px-2 py-0.5 rounded-full uppercase ${
                                  teacher.role === 'quan_tri_chinh'
                                    ? 'bg-amber-400 text-amber-950 font-black border border-amber-500'
                                    : teacher.role === 'quan_tri_truong'
                                    ? 'bg-blue-100 text-blue-900 border border-blue-300'
                                    : 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                                }`}
                              >
                                {teacher.role === 'quan_tri_chinh'
                                  ? 'QUẢN TRỊ VIÊN CHÍNH'
                                  : teacher.role === 'quan_tri_truong'
                                  ? 'QUẢN TRỊ TRƯỜNG'
                                  : 'GIÁO VIÊN BỘ MÔN'}
                              </span>
                              {isInactive && (
                                <span className="text-[10px] font-black px-2 py-0.5 rounded-full uppercase bg-slate-200 text-slate-700 border border-slate-300">
                                  NGỪNG HOẠT ĐỘNG
                                </span>
                              )}
                            </div>
                          </div>

                          <p className="text-xs text-slate-600 font-medium">
                            Trường: <strong>{teacher.schoolName}</strong>
                          </p>

                          {teacher.email && (
                            <p className="text-[11px] text-slate-500 font-mono truncate">
                              📧 {teacher.email}
                            </p>
                          )}

                          <div className="pt-1 text-xs">
                            <span className="text-[11px] text-slate-500 font-semibold block">
                              {teacher.role === 'quan_tri_chinh'
                                ? 'Phạm vi quản lý:'
                                : isInactive
                                ? 'Lớp phân công (lưu giữ lịch sử):'
                                : 'Lớp phụ trách:'}
                            </span>
                            {teacher.role === 'quan_tri_chinh' ? (
                              <span className="inline-block mt-1 px-2 py-0.5 rounded-md bg-amber-100 text-amber-950 font-bold text-[11px] border border-amber-300">
                                Toàn trường – Tất cả {getClasses(teacher.schoolId).length || 26} lớp học
                              </span>
                            ) : teacher.assignedClasses && teacher.assignedClasses.length > 0 ? (
                              <div className="flex flex-wrap gap-1 mt-1">
                                {teacher.assignedClasses.map((clsName) => (
                                  <span
                                    key={clsName}
                                    className={`px-1.5 py-0.5 rounded-md font-bold text-[10px] ${
                                      isInactive
                                        ? 'bg-slate-200 text-slate-700'
                                        : 'bg-amber-100 text-amber-900'
                                    }`}
                                  >
                                    Lớp {clsName}
                                  </span>
                                ))}
                              </div>
                            ) : (
                              <span className="text-[11px] text-slate-400 italic">
                                Chưa phân công lớp
                              </span>
                            )}
                          </div>
                        </div>

                        {currentTeacher?.role === 'quan_tri_chinh' && !isOwnerCard && (
                          <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-end gap-1.5">
                            {isInactive ? (
                              <button
                                type="button"
                                onClick={() => {
                                  setTeacherStatusError('');
                                  setTeacherStatusTarget({ teacher, nextStatus: 'active' });
                                }}
                                className="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-colors"
                              >
                                <CheckCircle2 className="w-3 h-3" /> Kích hoạt lại
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => {
                                  setTeacherStatusError('');
                                  setTeacherStatusTarget({ teacher, nextStatus: 'inactive' });
                                }}
                                className="px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-300 text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-colors"
                              >
                                <Lock className="w-3 h-3" /> Vô hiệu hóa
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => {
                                setDeleteTeacherError('');
                                setTeacherToDelete(teacher);
                              }}
                              className="px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-colors"
                            >
                              <Trash2 className="w-3 h-3" /> Xóa tài khoản
                            </button>
                          </div>
                        )}
                      </div>
                      );
                    })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==================== TAB 5: BÁO CÁO KẾT QUẢ & NĂNG LỰC TỰ HỌC ==================== */}
        {activeTab === 'reports' && (
          <div className="space-y-6 animate-fade-in">
            {/* Header & Sync Controls */}
            <div className="bg-white rounded-3xl p-5 sm:p-6 border-2 border-amber-200 shadow-sm flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-400 to-amber-500 text-white flex items-center justify-center font-bold text-xl shadow-xs">
                    📊
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h2 className="text-lg sm:text-xl font-black text-slate-800 tracking-tight">
                        BÁO CÁO KẾT QUẢ & NĂNG LỰC TỰ HỌC LỚP 1
                      </h2>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-black bg-emerald-100 text-emerald-800 border border-emerald-300 flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        Đồng bộ trực tuyến máy chủ
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 font-medium">
                      Thu thập kết quả tức thời từ các thiết bị học sinh (điện thoại, máy tính bảng, PC) • Phục vụ hồ sơ minh chứng sáng kiến sư phạm
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={loadFreshOnlineResults}
                  disabled={isLoadingOnlineResults}
                  className="px-4 py-2.5 rounded-2xl bg-amber-50 hover:bg-amber-100 text-amber-900 border-2 border-amber-300 font-bold text-xs flex items-center gap-2 transition-all cursor-pointer shadow-xs active:scale-95 disabled:opacity-50"
                  title="Tải lại toàn bộ kết quả mới nhất từ máy chủ trung tâm"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isLoadingOnlineResults ? 'animate-spin text-amber-700' : ''}`} />
                  <span>{isLoadingOnlineResults ? 'Đang đồng bộ...' : 'Làm mới trực tuyến'}</span>
                  {lastRefreshedAt && (
                    <span className="text-[10px] text-amber-800 font-mono bg-amber-200/60 px-1.5 py-0.5 rounded">
                      {lastRefreshedAt}
                    </span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleExportCSV}
                  className="px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs flex items-center gap-2 shadow-md transition-all cursor-pointer active:scale-95"
                  title="Xuất bảng kết quả ra file Excel / CSV (mã hóa chuẩn UTF-8 có BOM hiển thị đúng tiếng Việt)"
                >
                  <Download className="w-4 h-4" />
                  <span>Xuất báo cáo Excel</span>
                </button>
              </div>
            </div>

            {/* 4 Core KPI Cards for Self-Learning Initiative */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Card 1: Tổng lượt tự học */}
              <div className="bg-white rounded-3xl p-5 border-2 border-amber-200 shadow-xs space-y-2 relative overflow-hidden">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-slate-500 uppercase tracking-wider">
                    1. Tự bắt đầu nhiệm vụ
                  </span>
                  <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center font-bold text-sm">
                    🐝
                  </div>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black text-amber-950 font-mono">
                    {reportStats.totalPlays}
                  </span>
                  <span className="text-xs font-bold text-slate-500">lượt chơi</span>
                </div>
                <p className="text-[11px] text-slate-500 font-medium">
                  Từ <strong className="text-slate-800">{reportStats.uniqueStudents}</strong> học sinh trong danh sách phụ trách
                </p>
                <div className="w-full bg-amber-100 h-1.5 rounded-full overflow-hidden mt-2">
                  <div className="bg-amber-500 h-full rounded-full" style={{ width: '100%' }} />
                </div>
              </div>

              {/* Card 2: Đúng ngay lần đầu */}
              <div className="bg-white rounded-3xl p-5 border-2 border-emerald-200 shadow-xs space-y-2 relative overflow-hidden">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-slate-500 uppercase tracking-wider">
                    2. Đúng ngay lần đầu
                  </span>
                  <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-900 flex items-center justify-center font-bold text-sm">
                    🎯
                  </div>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black text-emerald-700 font-mono">
                    {reportStats.avgFirstTryRate}%
                  </span>
                  <span className="text-xs font-bold text-slate-500">tỷ lệ trung bình</span>
                </div>
                <p className="text-[11px] text-slate-500 font-medium">
                  Đo lường mức độ tiếp thu và tự tin khi giải quyết câu hỏi
                </p>
                <div className="w-full bg-emerald-100 h-1.5 rounded-full overflow-hidden mt-2">
                  <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${Math.min(100, reportStats.avgFirstTryRate)}%` }} />
                </div>
              </div>

              {/* Card 3: Tỷ lệ hoàn thành */}
              <div className="bg-white rounded-3xl p-5 border-2 border-blue-200 shadow-xs space-y-2 relative overflow-hidden">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-slate-500 uppercase tracking-wider">
                    3. Tính kiên trì hoàn thành
                  </span>
                  <div className="w-8 h-8 rounded-xl bg-blue-100 text-blue-900 flex items-center justify-center font-bold text-sm">
                    🏁
                  </div>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black text-blue-900 font-mono">
                    {reportStats.completionRate}%
                  </span>
                  <span className="text-xs font-bold text-slate-500">hoàn thành bài</span>
                </div>
                <p className="text-[11px] text-slate-500 font-medium">
                  Không bỏ dở giữa chừng, rèn thói quen hoàn thành trọn vẹn
                </p>
                <div className="w-full bg-blue-100 h-1.5 rounded-full overflow-hidden mt-2">
                  <div className="bg-blue-600 h-full rounded-full" style={{ width: `${Math.min(100, reportStats.completionRate)}%` }} />
                </div>
              </div>

              {/* Card 4: Tự sửa sai & dùng gợi ý */}
              <div className="bg-white rounded-3xl p-5 border-2 border-purple-200 shadow-xs space-y-2 relative overflow-hidden">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-slate-500 uppercase tracking-wider">
                    4. Tự điều chỉnh & sửa sai
                  </span>
                  <div className="w-8 h-8 rounded-xl bg-purple-100 text-purple-900 flex items-center justify-center font-bold text-sm">
                    💡
                  </div>
                </div>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-2xl font-black text-purple-900 font-mono">
                    {reportStats.totalHints}
                  </span>
                  <span className="text-xs font-bold text-slate-500">gợi ý •</span>
                  <span className="text-2xl font-black text-amber-800 font-mono">
                    {reportStats.totalRetries}
                  </span>
                  <span className="text-xs font-bold text-slate-500">thử lại</span>
                </div>
                <p className="text-[11px] text-slate-500 font-medium">
                  Biết chủ động bấm Gợi ý / Nghe lại khi gặp tình huống khó
                </p>
                <div className="w-full bg-purple-100 h-1.5 rounded-full overflow-hidden mt-2">
                  <div className="bg-purple-500 h-full rounded-full" style={{ width: '85%' }} />
                </div>
              </div>
            </div>

            {/* Sub-tab Navigation */}
            <div className="flex items-center gap-2 border-b-2 border-slate-200 pb-2 overflow-x-auto">
              <button
                type="button"
                onClick={() => setReportSubTab('all_plays')}
                className={`px-4 py-2.5 rounded-2xl font-black text-xs sm:text-sm flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                  reportSubTab === 'all_plays'
                    ? 'bg-amber-500 text-white shadow-sm'
                    : 'bg-white text-slate-600 hover:bg-amber-50 hover:text-amber-900 border border-slate-200'
                }`}
              >
                <span>📋 TẤT CẢ LƯỢT CHƠI TRỰC TUYẾN</span>
                <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${reportSubTab === 'all_plays' ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-700'}`}>
                  {filteredResults.length}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setReportSubTab('self_learning')}
                className={`px-4 py-2.5 rounded-2xl font-black text-xs sm:text-sm flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                  reportSubTab === 'self_learning'
                    ? 'bg-amber-500 text-white shadow-sm'
                    : 'bg-white text-slate-600 hover:bg-amber-50 hover:text-amber-900 border border-slate-200'
                }`}
              >
                <Award className="w-4 h-4 text-amber-300" />
                <span>🌟 HỒ SƠ NĂNG LỰC TỰ HỌC (MINH CHỨNG SÁNG KIẾN)</span>
              </button>

              <button
                type="button"
                onClick={() => setReportSubTab('assignments_status')}
                className={`px-4 py-2.5 rounded-2xl font-black text-xs sm:text-sm flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                  reportSubTab === 'assignments_status'
                    ? 'bg-amber-500 text-white shadow-sm'
                    : 'bg-white text-slate-600 hover:bg-amber-50 hover:text-amber-900 border border-slate-200'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>🎯 TIẾN ĐỘ BÀI CÔ GIAO ({teacherAssignments.length})</span>
              </button>
            </div>

            {/* Filter Toolbar */}
            <div className="bg-white rounded-3xl p-4 sm:p-5 border-2 border-amber-200 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-slate-600 uppercase tracking-wider flex items-center gap-1.5">
                  <Filter className="w-3.5 h-3.5 text-amber-700" />
                  <span>Bộ lọc dữ liệu đa chiều:</span>
                </span>
                {(reportClassFilter !== 'all' || reportSubjectFilter !== 'all' || reportSemesterFilter !== 'all' || reportGameFilter !== 'all' || reportModeFilter !== 'all' || reportTimeFilter !== 'all' || reportStudentQuery.trim()) && (
                  <button
                    type="button"
                    onClick={() => {
                      setReportClassFilter('all');
                      setReportSubjectFilter('all');
                      setReportSemesterFilter('all');
                      setReportGameFilter('all');
                      setReportModeFilter('all');
                      setReportTimeFilter('all');
                      setReportStudentQuery('');
                    }}
                    className="text-xs font-bold text-amber-800 hover:underline cursor-pointer"
                  >
                    Xóa tất cả bộ lọc
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-2.5">
                {/* Lọc Lớp */}
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-slate-600 uppercase">Lớp:</label>
                  <select
                    value={reportClassFilter}
                    onChange={(e) => setReportClassFilter(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-amber-200 text-xs font-bold bg-white focus:outline-hidden"
                  >
                    <option value="all">Tất cả lớp ({authorizedClassEntities.length})</option>
                    {authorizedClassEntities.map((c) => (
                      <option key={c.id} value={c.name}>
                        Lớp {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Lọc Môn học */}
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-slate-600 uppercase">Môn học:</label>
                  <select
                    value={reportSubjectFilter}
                    onChange={(e) => setReportSubjectFilter(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-amber-200 text-xs font-bold bg-white focus:outline-hidden"
                  >
                    <option value="all">Cả Toán & Tiếng Việt</option>
                    <option value="math">Toán học ({ALL_GAMES.filter((g) => g.subject === 'math').length} trò)</option>
                    <option value="vietnamese">Tiếng Việt ({ALL_GAMES.filter((g) => g.subject === 'vietnamese').length} trò)</option>
                  </select>
                </div>

                {/* Lọc Học kì */}
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-slate-600 uppercase">Học kì:</label>
                  <select
                    value={reportSemesterFilter}
                    onChange={(e) => setReportSemesterFilter(e.target.value as 'all' | Semester)}
                    className="w-full px-3 py-2 rounded-xl border border-amber-200 text-xs font-bold bg-white focus:outline-hidden"
                  >
                    <option value="all">Tất cả học kì</option>
                    <option value="hk1">Học kì I (T1–18)</option>
                    <option value="hk2">Học kì II (T19–35)</option>
                  </select>
                </div>

                {/* Lọc Trò chơi */}
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-slate-600 uppercase">Trò chơi:</label>
                  <select
                    value={reportGameFilter}
                    onChange={(e) => setReportGameFilter(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-amber-200 text-xs font-bold bg-white focus:outline-hidden truncate"
                  >
                    <option value="all">Tất cả trò chơi</option>
                    {ALL_GAMES.map((g) => (
                      <option key={g.id} value={g.id}>
                        {g.subject === 'math' ? '🔢 ' : '🔤 '}{g.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Lọc Chế độ */}
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-slate-600 uppercase">Chế độ chơi:</label>
                  <select
                    value={reportModeFilter}
                    onChange={(e) => setReportModeFilter(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-amber-200 text-xs font-bold bg-white focus:outline-hidden"
                  >
                    <option value="all">Tất cả chế độ</option>
                    <option value="assignment">🎯 Bài cô giao</option>
                    <option value="practice">🐝 Tự học / Luyện tập</option>
                    <option value="test">⭐ Thử sức</option>
                  </select>
                </div>

                {/* Lọc Thời gian */}
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-slate-600 uppercase">Thời gian:</label>
                  <select
                    value={reportTimeFilter}
                    onChange={(e) => setReportTimeFilter(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl border border-amber-200 text-xs font-bold bg-white focus:outline-hidden"
                  >
                    <option value="all">Toàn bộ thời gian</option>
                    <option value="today">Hôm nay</option>
                    <option value="week">7 ngày qua</option>
                  </select>
                </div>

                {/* Tìm kiếm học sinh */}
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-slate-600 uppercase">Tìm học sinh:</label>
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={reportStudentQuery}
                      onChange={(e) => setReportStudentQuery(e.target.value)}
                      placeholder="Tên, mã HS..."
                      className="w-full pl-8 pr-2.5 py-2 rounded-xl border border-amber-200 text-xs font-semibold bg-white focus:outline-hidden"
                    />
                  </div>
                </div>
              </div>
            </div>

            {reportSubTab === 'all_plays' && filteredResults.length > 0 && (() => {
              const weeks = new Map<number | string, { firstTry: number; questions: number; plays: number }>();
              filteredResults.forEach((r) => {
                const week = r.week || '—';
                const entry = weeks.get(week) || { firstTry: 0, questions: 0, plays: 0 };
                entry.firstTry += r.correctFirstTry || 0;
                entry.questions += r.totalQuestions || 0;
                entry.plays += 1;
                weeks.set(week, entry);
              });
              const chartWeeks = Array.from(weeks.entries())
                .sort((a, b) => typeof a[0] === 'number' && typeof b[0] === 'number' ? a[0] - b[0] : String(a[0]).localeCompare(String(b[0])))
                .slice(-12);
              return (
                <section aria-label="Tỷ lệ trả lời đúng lần đầu theo tuần" className="rounded-3xl border-2 border-emerald-200 bg-white p-4 sm:p-5 shadow-sm space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="font-black text-slate-900">Tiến độ theo tuần</h3>
                      <p className="text-xs text-slate-600">Tỷ lệ đúng lần đầu trong kết quả đang lọc · tối đa 12 tuần gần nhất</p>
                    </div>
                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-900">{filteredResults.length} lượt học</span>
                  </div>
                  <div className="flex min-h-40 items-end gap-2 overflow-x-auto border-b border-slate-200 px-1 pb-1">
                    {chartWeeks.map(([week, value]) => {
                      const accuracy = value.questions ? Math.round(value.firstTry / value.questions * 100) : 0;
                      return (
                        <div key={String(week)} title={`Tuần ${week}: ${accuracy}% đúng lần đầu, ${value.plays} lượt`} className="flex min-w-12 flex-1 flex-col items-center justify-end gap-1">
                          <span className="text-[10px] font-bold text-slate-700">{accuracy}%</span>
                          <div className="flex h-24 w-full items-end rounded-t-lg bg-emerald-50">
                            <div aria-hidden="true" className="w-full rounded-t-lg bg-gradient-to-t from-emerald-600 to-lime-400" style={{ height: `${Math.max(4, accuracy)}%` }} />
                          </div>
                          <span className="text-[10px] font-bold text-slate-600">{typeof week === 'number' ? `T${week}` : week}</span>
                        </div>
                      );
                    })}
                  </div>
                </section>
              );
            })()}

            {/* TAB VIEW 1: TẤT CẢ LƯỢT CHƠI TRỰC TUYẾN */}
            {reportSubTab === 'all_plays' && (
              <div className="bg-white rounded-3xl border-2 border-amber-200 shadow-sm overflow-hidden space-y-0">
                <div className="p-4 bg-amber-50/60 border-b border-amber-200 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-black text-slate-800 text-sm sm:text-base flex items-center gap-2">
                    <span>Danh sách chi tiết kết quả lượt chơi</span>
                    <span className="px-2 py-0.5 rounded-full bg-amber-200 text-amber-900 text-xs font-bold">
                      {filteredResults.length} lượt
                    </span>
                  </h3>
                  <span className="text-xs text-slate-500 font-medium">
                    Nhấp vào nút <strong className="text-amber-800 font-bold">"Đánh giá"</strong> để ghi nhận xét năng lực tự học của từng em
                  </span>
                </div>

                {filteredResults.length === 0 ? (
                  <div className="p-12 text-center space-y-3">
                    <div className="text-4xl">🐝</div>
                    <p className="text-sm font-bold text-slate-700">Chưa tìm thấy kết quả nào phù hợp với bộ lọc hiện tại.</p>
                    <p className="text-xs text-slate-400 max-w-md mx-auto">
                      Khi học sinh chơi các trò Toán và Tiếng Việt trên máy tính hoặc điện thoại, kết quả sẽ tự động lưu về máy chủ và hiển thị tại đây.
                    </p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-amber-100/70 text-amber-950 font-black uppercase tracking-wider border-b border-amber-200">
                        <tr>
                          <th className="p-3">Học sinh</th>
                          <th className="p-3">Trường / Lớp</th>
                          <th className="p-3">Môn & Trò chơi</th>
                          <th className="p-3">Chế độ</th>
                          <th className="p-3 text-center">Điểm số</th>
                          <th className="p-3 text-center">Đúng lần đầu</th>
                          <th className="p-3 text-center">Sai / Thử lại</th>
                          <th className="p-3 text-center">Gợi ý / Nghe lại</th>
                          <th className="p-3 text-center">Thời gian</th>
                          <th className="p-3">Thời điểm</th>
                          <th className="p-3">Đánh giá NL tự học</th>
                          <th className="p-3 text-center">Thao tác</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 font-semibold">
                        {filteredResults.map((record) => {
                          const evalStatus = record.teacherEvaluation?.selfLearningLevel;
                          const matchedAssign =
                            record.mode === 'assignment'
                              ? teacherAssignments.find(
                                  (a) =>
                                    (record.assignmentId && a.id === record.assignmentId) ||
                                    (!record.assignmentId &&
                                      a.gameId === record.gameId &&
                                      a.className.toLowerCase() === record.className.toLowerCase())
                                )
                              : undefined;
                          const isLegacyMismatch =
                            !!matchedAssign &&
                            Number.isFinite(record.totalQuestions) &&
                            Number.isFinite(matchedAssign.questionCount) &&
                            record.totalQuestions !== matchedAssign.questionCount;
                          const converted10 =
                            record.totalQuestions > 0
                              ? Math.round((record.totalCorrect / record.totalQuestions) * 100) / 10
                              : 0;
                          return (
                            <tr key={record.id} className="hover:bg-amber-50/50 transition-colors">
                              {/* Học sinh */}
                              <td className="p-3">
                                <div className="font-black text-slate-800 text-sm">{record.studentName}</div>
                                {record.studentId && (
                                  <div className="text-[10px] font-mono text-slate-400">Mã: {record.studentId}</div>
                                )}
                              </td>

                              {/* Lớp & Trường */}
                              <td className="p-3">
                                <span className="font-bold text-amber-950 px-2 py-0.5 rounded bg-amber-100 text-xs">
                                  Lớp {record.className}
                                </span>
                                <div className="text-[10px] text-slate-500 pt-0.5 truncate max-w-[120px]">
                                  {record.schoolName}
                                </div>
                              </td>

                              {/* Môn & Trò chơi */}
                              <td className="p-3">
                                <div className="flex flex-wrap items-center gap-1.5">
                                  <span
                                    className={`px-1.5 py-0.5 rounded text-[10px] font-black uppercase ${
                                      record.subject === 'math'
                                        ? 'bg-amber-100 text-amber-900 border border-amber-300'
                                        : 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                                    }`}
                                  >
                                    {record.subject === 'math' ? 'Toán' : 'Tiếng Việt'}
                                  </span>
                                  {(() => {
                                    const recSem = inferSemesterForResult(record, teacherAssignments);
                                    return (
                                      <span
                                        className={`px-1.5 py-0.5 rounded text-[10px] font-black uppercase ${
                                          recSem === 'hk1'
                                            ? 'bg-orange-100 text-orange-900 border border-orange-200'
                                            : 'bg-sky-100 text-sky-900 border border-sky-200'
                                        }`}
                                      >
                                        {recSem === 'hk1' ? 'HK I' : 'HK II'}
                                      </span>
                                    );
                                  })()}
                                  <span className="font-bold text-slate-800 truncate max-w-[150px]">
                                    {record.gameName}
                                  </span>
                                </div>
                              </td>

                                {/* Chế độ */}
                                <td className="p-3 space-y-1">
                                  {record.mode === 'assignment' ? (
                                    <div className="flex flex-wrap items-center gap-1">
                                      <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 font-bold text-[10px] border border-amber-300">
                                        🎯 Bài cô giao
                                      </span>
                                      {record.attemptNumber && record.attemptNumber > 1 ? (
                                        <span className="px-1.5 py-0.5 rounded-full bg-sky-100 text-sky-900 font-bold text-[10px]">
                                          Làm lại (Lần {record.attemptNumber})
                                        </span>
                                      ) : record.attemptNumber === 1 ? (
                                        <span className="px-1.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 font-bold text-[10px]">
                                          Lần đầu
                                        </span>
                                      ) : null}
                                      {(record.isLateSubmission ||
                                        (matchedAssign?.dueDate &&
                                          isSubmittedAfterDueDateVietnam(record.timestamp, matchedAssign.dueDate))) && (
                                        <span className="px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300 font-bold text-[10px]">
                                          ⏰ Nộp muộn
                                        </span>
                                      )}
                                    </div>
                                  ) : record.mode === 'test' ? (
                                    <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-900 font-bold text-[10px]">
                                      ⭐ Thử sức
                                    </span>
                                  ) : (
                                    <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 font-bold text-[10px]">
                                      🐝 Tự học
                                    </span>
                                  )}
                                </td>

                                {/* Điểm số */}
                                <td className="p-3 text-center space-y-0.5">
                                  <span className="font-black text-amber-950 text-sm font-mono block">
                                    {record.totalCorrect}/{record.totalQuestions} câu đúng
                                  </span>
                                  <span className="text-[10px] text-amber-800 font-semibold block">
                                    Điểm QĐ: {converted10}/10
                                  </span>
                                  {isLegacyMismatch && (
                                    <span
                                      className="inline-block px-1.5 py-0.5 rounded bg-amber-200 text-amber-950 text-[10px] font-bold"
                                      title={`Bài giao ${matchedAssign?.questionCount} câu nhưng bản ghi cũ ghi ${record.totalQuestions} câu (giữ nguyên dữ liệu gốc)`}
                                    >
                                      ⚠️ Bản ghi cũ ({record.totalQuestions} câu / giao {matchedAssign?.questionCount} câu)
                                    </span>
                                  )}
                                </td>

                                {/* Đúng lần đầu */}
                                <td className="p-3 text-center font-bold text-emerald-700">
                                  <span className="font-mono">{record.correctFirstTry}</span> câu
                                </td>

                                {/* Sai / Thử lại */}
                                <td className="p-3 text-center text-slate-600 font-mono text-[11px]">
                                  <span className="text-rose-600 font-bold">{record.incorrectCount || 0}</span> sai • {record.retryCount || 0} lại
                                </td>

                                {/* Gợi ý / Nghe lại */}
                                <td className="p-3 text-center text-slate-600 font-mono text-[11px]">
                                  <span className="text-indigo-600 font-bold">{record.hintsUsed || 0}</span> gợi ý • {record.questionReplayCount || 0} nghe
                                </td>

                                {/* Thời gian */}
                                <td className="p-3 text-center font-mono text-slate-500">
                                  {record.durationSeconds}s
                                </td>

                                {/* Thời điểm */}
                                <td className="p-3 text-slate-500 text-[11px] whitespace-nowrap font-mono">
                                  {formatDateTimeVi(record.timestamp)}
                                </td>

                              {/* Đánh giá NL tự học */}
                              <td className="p-3">
                                {evalStatus ? (
                                  <div className="space-y-0.5">
                                    <span
                                      className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase inline-block ${
                                        evalStatus === 'xuat_sac'
                                          ? 'bg-amber-300 text-amber-950 border border-amber-400'
                                          : evalStatus === 'tot'
                                          ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                                          : evalStatus === 'dat'
                                          ? 'bg-blue-100 text-blue-900 border border-blue-300'
                                          : 'bg-rose-100 text-rose-900 border border-rose-300'
                                      }`}
                                    >
                                      {evalStatus === 'xuat_sac'
                                        ? '🌟 Xuất sắc'
                                        : evalStatus === 'tot'
                                        ? '✓ Tốt'
                                        : evalStatus === 'dat'
                                        ? '○ Đạt'
                                        : '✕ Chưa đạt'}
                                    </span>
                                    {record.teacherEvaluation?.comment && (
                                      <p className="text-[10px] text-slate-600 italic line-clamp-1 max-w-[130px]">
                                        "{record.teacherEvaluation.comment}"
                                      </p>
                                    )}
                                  </div>
                                ) : (
                                  <span className="text-[10px] text-slate-400 italic">Chưa đánh giá</span>
                                )}
                              </td>

                              {/* Thao tác */}
                              <td className="p-3 text-center">
                                <button
                                  type="button"
                                  onClick={() => handleOpenEvaluationModal(record)}
                                  className="px-2.5 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-950 font-bold text-xs flex items-center justify-center gap-1 transition-colors cursor-pointer"
                                  title="Ghi nhận xét và mức độ năng lực tự học của học sinh"
                                >
                                  <Edit3 className="w-3.5 h-3.5" />
                                  <span>Đánh giá</span>
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* TAB VIEW 2: HỒ SƠ NĂNG LỰC TỰ HỌC (MINH CHỨNG SÁNG KIẾN) */}
            {reportSubTab === 'self_learning' && (
              <div className="space-y-4">
                <div className="p-4 bg-gradient-to-r from-amber-50 to-yellow-50 rounded-3xl border-2 border-amber-300 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">🎓</span>
                    <h3 className="font-black text-amber-950 text-sm sm:text-base">
                      HỒ SƠ THEO DÕI NĂNG LỰC TỰ HỌC CỦA HỌC SINH LỚP 1
                    </h3>
                  </div>
                  <p className="text-xs text-amber-900/90 leading-relaxed font-medium">
                    Bảng này tổng hợp 4 tiêu chí tự học cho từng học sinh: (1) Số lượt tự giác thực hiện bài; (2) Tỷ lệ đúng lần đầu; (3) Mức độ độc lập (ít phụ thuộc vào gợi ý); (4) Tiến bộ qua các lần chơi. Dữ liệu này được lưu trực tuyến làm căn cứ thực tiễn cho đề tài nghiên cứu sáng kiến kinh nghiệm.
                  </p>
                </div>

                <div className="bg-white rounded-3xl border-2 border-amber-200 shadow-sm overflow-hidden">
                  {(() => {
                    // Group results by unique student
                    const studentMap = new Map<string, {
                      studentId?: string;
                      studentName: string;
                      className: string;
                      schoolName: string;
                      totalPlays: number;
                      totalQuestions: number;
                      firstTryCorrect: number;
                      hintsUsed: number;
                      retries: number;
                      replays: number;
                      latestTimestamp: string;
                      evaluations: string[];
                    }>();

                    filteredResults.forEach((r) => {
                      const key = `${r.studentName.trim().toLowerCase()}_${r.className.trim().toLowerCase()}`;
                      const cur = studentMap.get(key) || {
                        studentId: r.studentId,
                        studentName: r.studentName,
                        className: r.className,
                        schoolName: r.schoolName,
                        totalPlays: 0,
                        totalQuestions: 0,
                        firstTryCorrect: 0,
                        hintsUsed: 0,
                        retries: 0,
                        replays: 0,
                        latestTimestamp: r.timestamp,
                        evaluations: [],
                      };

                      cur.totalPlays += 1;
                      cur.totalQuestions += (r.totalQuestions || 5);
                      cur.firstTryCorrect += (r.correctFirstTry || 0);
                      cur.hintsUsed += (r.hintsUsed || 0);
                      cur.retries += (r.retryCount || 0);
                      cur.replays += (r.questionReplayCount || 0);
                      if (new Date(r.timestamp) > new Date(cur.latestTimestamp)) {
                        cur.latestTimestamp = r.timestamp;
                      }
                      if (r.teacherEvaluation?.comment) {
                        cur.evaluations.push(r.teacherEvaluation.comment);
                      }
                      studentMap.set(key, cur);
                    });

                    const studentsList = Array.from(studentMap.values());

                    if (studentsList.length === 0) {
                      return (
                        <div className="p-12 text-center text-slate-500 font-bold text-sm">
                          Chưa có dữ liệu tự học nào cho bộ lọc hiện tại.
                        </div>
                      );
                    }

                    return (
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                          <thead className="bg-amber-100/70 text-amber-950 font-black uppercase tracking-wider border-b border-amber-200">
                            <tr>
                              <th className="p-3">Học sinh</th>
                              <th className="p-3">Lớp & Trường</th>
                              <th className="p-3 text-center">Tổng lượt học</th>
                              <th className="p-3 text-center">Tỷ lệ đúng lần 1</th>
                              <th className="p-3 text-center">Gợi ý trung bình</th>
                              <th className="p-3 text-center">Mức độ tự chủ</th>
                              <th className="p-3">Ghi chú minh chứng sư phạm</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 font-semibold">
                            {studentsList.map((st, idx) => {
                              const firstTryPercent = st.totalQuestions > 0 ? Math.round((st.firstTryCorrect / st.totalQuestions) * 100) : 0;
                              const avgHintsPerPlay = (st.hintsUsed / (st.totalPlays || 1)).toFixed(1);

                              // Determine self-learning classification
                              let levelBadge = {
                                label: 'Tự chủ tốt',
                                color: 'bg-emerald-100 text-emerald-900 border-emerald-300',
                              };
                              if (firstTryPercent >= 80 && st.totalPlays >= 3) {
                                levelBadge = {
                                  label: '🌟 Xuất sắc (Rất tự giác)',
                                  color: 'bg-amber-300 text-amber-950 border-amber-400 font-black',
                                };
                              } else if (firstTryPercent >= 60) {
                                levelBadge = {
                                  label: '✓ Tốt (Tự giải quyết bài)',
                                  color: 'bg-blue-100 text-blue-900 border-blue-300',
                                };
                              } else {
                                levelBadge = {
                                  label: '○ Đạt (Cần thêm gợi ý)',
                                  color: 'bg-slate-100 text-slate-800 border-slate-300',
                                };
                              }

                              return (
                                <tr key={idx} className="hover:bg-amber-50/50">
                                  <td className="p-3">
                                    <div className="font-black text-slate-800 text-sm">{st.studentName}</div>
                                    {st.studentId && <div className="text-[10px] font-mono text-slate-400">Mã: {st.studentId}</div>}
                                  </td>
                                  <td className="p-3">
                                    <span className="font-bold text-amber-950 px-2 py-0.5 rounded bg-amber-100 text-xs">
                                      Lớp {st.className}
                                    </span>
                                    <div className="text-[10px] text-slate-500 pt-0.5">{st.schoolName}</div>
                                  </td>
                                  <td className="p-3 text-center font-mono font-bold text-slate-800">
                                    {st.totalPlays} lượt
                                  </td>
                                  <td className="p-3 text-center font-mono font-bold text-emerald-700">
                                    {firstTryPercent}%
                                  </td>
                                  <td className="p-3 text-center font-mono text-slate-600">
                                    {avgHintsPerPlay} lần / lượt
                                  </td>
                                  <td className="p-3 text-center">
                                    <span className={`px-2.5 py-1 rounded-full text-[10px] border ${levelBadge.color}`}>
                                      {levelBadge.label}
                                    </span>
                                  </td>
                                  <td className="p-3">
                                    {st.evaluations.length > 0 ? (
                                      <p className="text-[11px] text-slate-700 italic">
                                        "{st.evaluations[st.evaluations.length - 1]}"
                                      </p>
                                    ) : (
                                      <span className="text-[11px] text-slate-400 italic">
                                        Chăm chỉ tự học, làm bài đều đặn
                                      </span>
                                    )}
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    );
                  })()}
                </div>
              </div>
            )}

            {/* TAB VIEW 3: TIẾN ĐỘ BÀI CÔ GIAO */}
            {reportSubTab === 'assignments_status' && (
              <div className="bg-white rounded-3xl border-2 border-amber-200 shadow-sm overflow-hidden space-y-0">
                <div className="p-4 bg-amber-50/60 border-b border-amber-200 flex items-center justify-between">
                  <h3 className="font-black text-slate-800 text-sm sm:text-base">
                    Danh sách bài tập đã giao và mức độ hoàn thành ({teacherAssignments.length} bài)
                  </h3>
                </div>

                {teacherAssignments.length === 0 ? (
                  <div className="p-10 text-center space-y-2">
                    <p className="text-sm font-bold text-slate-500">Thầy/cô chưa giao bài tập nào.</p>
                    <button
                      type="button"
                      onClick={() => setActiveTab('assignments')}
                      className="px-4 py-2 rounded-2xl bg-amber-500 text-white font-bold text-xs"
                    >
                      Đến Tab Giao Bài Tập
                    </button>
                  </div>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {teacherAssignments.map((a) => {
                      const matchedResults = onlineResults.filter(
                        (r) =>
                          r.assignmentId === a.id ||
                          (!r.assignmentId &&
                            r.mode === 'assignment' &&
                            r.className.toLowerCase() === a.className.toLowerCase() &&
                            r.gameId === a.gameId)
                      );
                      const matchedSubs = allSubmissions.filter((s) => s.assignmentId === a.id && s.isCompleted);
                      const uniqueStudentKeys = new Set<string>([
                        ...matchedResults.map((r) => r.studentId || r.studentName.trim().toLowerCase()),
                        ...matchedSubs.map((s) => s.studentId || s.studentName.trim().toLowerCase()),
                      ]);
                      const hasLegacyMismatch =
                        matchedResults.some((r) => r.totalQuestions !== a.questionCount) ||
                        matchedSubs.some((s) => s.totalQuestions !== a.questionCount);

                      return (
                        <div key={a.id} className="p-4 hover:bg-amber-50/40 transition-colors flex flex-wrap items-center justify-between gap-4">
                          <div className="space-y-1 max-w-lg">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase bg-amber-100 text-amber-900 border border-amber-300">
                                Lớp {a.className}
                              </span>
                              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-700">
                                {a.questionCount} câu hỏi
                              </span>
                              <h4 className="font-black text-slate-800 text-sm">{a.title}</h4>
                              {hasLegacyMismatch && (
                                <span className="px-2 py-0.5 rounded bg-amber-200 text-amber-950 text-[10px] font-bold">
                                  ⚠️ Có kết quả cũ cần kiểm tra
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-slate-500">
                              Trò chơi: <strong>{a.gameName}</strong> • Môn: {a.subject === 'math' ? 'Toán' : 'Tiếng Việt'} • Cấp độ {a.level}
                              {(() => {
                                const assignedYmd = getAssignmentAssignedDateYmd(a);
                                return assignedYmd ? ` • Ngày giao: ${formatDateVi(assignedYmd)}` : '';
                              })()}
                              {a.dueDate ? ` • Hạn nộp: ${formatDueDateVi(a.dueDate)}` : ''}
                            </p>
                          </div>

                          <div className="flex items-center gap-4">
                            <div className="text-right">
                              <div className="text-sm font-black text-emerald-800 font-mono">
                                {uniqueStudentKeys.size} học sinh
                              </div>
                              <div className="text-[10px] text-slate-400 font-medium">Đã hoàn thành nộp bài</div>
                            </div>

                            <button
                              type="button"
                              onClick={() => {
                                setReportClassFilter(a.className);
                                setReportModeFilter('assignment');
                                setReportSubTab('all_plays');
                              }}
                              className="px-3 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold text-xs cursor-pointer"
                            >
                              Xem danh sách nộp
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
        {/* ==================== MODAL: THÊM TRƯỜNG TIỂU HỌC MỚI ==================== */}
        {showAddSchoolModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
            <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full border-4 border-amber-300 shadow-2xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-amber-200">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🏫</span>
                  <h3 className="text-lg font-black text-slate-800">THÊM TRƯỜNG TIỂU HỌC MỚI</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAddSchoolModal(false)}
                  className="p-1.5 rounded-full hover:bg-slate-100 text-slate-500"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleAddSchoolSubmit} className="space-y-4 text-xs sm:text-sm">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700 uppercase">Tên trường tiểu học (*):</label>
                  <input
                    type="text"
                    value={newSchoolName}
                    onChange={(e) => setNewSchoolName(e.target.value)}
                    placeholder="Ví dụ: Trường Tiểu học Phù Đổng"
                    className="w-full px-3.5 py-2.5 rounded-2xl border-2 border-amber-200 font-semibold focus:outline-hidden focus:border-amber-500"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="font-bold text-slate-700 uppercase">Mã định danh trường:</label>
                    <input
                      type="text"
                      value={newSchoolCode}
                      onChange={(e) => setNewSchoolCode(e.target.value)}
                      placeholder="Ví dụ: PD-01 (hoặc tự sinh)"
                      className="w-full px-3.5 py-2.5 rounded-2xl border-2 border-amber-200 font-mono font-bold uppercase focus:outline-hidden focus:border-amber-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-slate-700 uppercase">Tỉnh / Thành phố:</label>
                    <input
                      type="text"
                      value={newSchoolProvince}
                      onChange={(e) => setNewSchoolProvince(e.target.value)}
                      placeholder="Ví dụ: Đà Nẵng, Hà Nội..."
                      className="w-full px-3.5 py-2.5 rounded-2xl border-2 border-amber-200 font-semibold focus:outline-hidden focus:border-amber-500"
                    />
                  </div>
                </div>

                <div className="p-3 bg-amber-50 rounded-2xl border border-amber-200 text-xs text-amber-900">
                  💡 Sau khi thêm trường, hệ thống có thể tự động tạo nhanh 26 lớp (1/1 – 1/26) chỉ với 1 lần bấm!
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAddSchoolModal(false)}
                    className="px-4 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 font-bold text-slate-600 cursor-pointer"
                  >
                    Hủy bỏ
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-black cursor-pointer shadow-sm"
                  >
                    Lưu Trường Học Mới
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* ==================== MODAL: THÊM LỚP TÙY CHỈNH ==================== */}
        {showAddClassModal && currentSchoolEntity && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
            <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full border-4 border-amber-300 shadow-2xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-amber-200">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🎒</span>
                  <h3 className="text-lg font-black text-slate-800">THÊM LỚP HỌC TÙY CHỈNH</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAddClassModal(false)}
                  className="p-1.5 rounded-full hover:bg-slate-100 text-slate-500"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="text-xs text-slate-600 bg-amber-50/70 p-3 rounded-2xl border border-amber-200">
                Trường: <strong>{currentSchoolEntity.name}</strong> ({currentSchoolEntity.code})
              </div>

              <form onSubmit={handleAddCustomClassSubmit} className="space-y-4 text-xs sm:text-sm">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700 uppercase">Tên lớp học (*):</label>
                  <input
                    type="text"
                    value={newCustomClassName}
                    onChange={(e) => setNewCustomClassName(e.target.value)}
                    placeholder="Ví dụ: 1A, 1B, 1C, 1D, 1.1, 1/1 Pháp..."
                    className="w-full px-3.5 py-2.5 rounded-2xl border-2 border-amber-200 font-bold focus:outline-hidden focus:border-amber-500"
                    required
                  />
                  <p className="text-[11px] text-slate-400">
                    Hệ thống sẽ tự động tạo mã PIN bảo vệ lớp (Join Code) tương ứng.
                  </p>
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAddClassModal(false)}
                    className="px-4 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 font-bold text-slate-600 cursor-pointer"
                  >
                    Hủy bỏ
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-black cursor-pointer shadow-sm"
                  >
                    Tạo Lớp Học
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* ==================== MODAL: PHÂN CÔNG GIÁO VIÊN VÀO LỚP ==================== */}
        {assigningClass && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
            <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full border-4 border-amber-300 shadow-2xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-amber-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-900 flex items-center justify-center font-bold text-xl shadow-xs">
                    👨‍🏫
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-slate-800">
                      PHÂN CÔNG GIÁO VIÊN – LỚP {assigningClass.name}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">
                      {assigningClass.schoolName} (Mã lớp: <strong className="font-mono text-amber-900">{assigningClass.joinCode}</strong>)
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setAssigningClass(null);
                    setAssignmentModalError('');
                  }}
                  className="p-1.5 rounded-full hover:bg-slate-100 text-slate-500 cursor-pointer"
                  title="Đóng cửa sổ"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {assignmentModalError && (
                <div className="p-3 bg-rose-50 border-2 border-rose-300 text-rose-900 rounded-2xl text-xs font-bold flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>{assignmentModalError}</span>
                </div>
              )}

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-black uppercase text-slate-700 block">
                    Danh sách giáo viên ({selectedTeacherIdsForClass.length} đã chọn):
                  </label>
                  <div className="flex items-center gap-1.5">
                    {selectedTeacherIdsForClass.length > 0 ? (
                      <button
                        type="button"
                        onClick={() => setSelectedTeacherIdsForClass([])}
                        className="text-[11px] font-bold text-rose-600 hover:text-rose-700 px-2 py-0.5 rounded-lg bg-rose-50 hover:bg-rose-100 border border-rose-200 cursor-pointer transition-colors"
                      >
                        ✕ Bỏ chọn tất cả (Hủy toàn bộ GV)
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          const schoolTeacherIds = allTeachers
                            .filter((t) => t.schoolId === assigningClass.schoolId)
                            .map((t) => t.id);
                          setSelectedTeacherIdsForClass(schoolTeacherIds);
                        }}
                        className="text-[11px] font-bold text-amber-700 hover:text-amber-800 px-2 py-0.5 rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-200 cursor-pointer transition-colors"
                      >
                        ✓ Chọn tất cả GV trường này
                      </button>
                    )}
                  </div>
                </div>

                {selectedTeacherIdsForClass.length === 0 && (
                  <div className="p-3 bg-amber-50 border border-amber-300 rounded-2xl text-[11px] text-amber-900 font-semibold leading-relaxed flex items-center gap-2">
                    <span className="text-base">ℹ️</span>
                    <span>
                      Bạn đã bỏ tích tất cả giáo viên. Khi bấm <strong>LƯU PHÂN CÔNG</strong>, hệ thống sẽ thu hồi quyền của các giáo viên cũ và đưa lớp về trạng thái <strong>Chưa phân công</strong>.
                    </span>
                  </div>
                )}

                <div className="space-y-2 max-h-60 overflow-y-auto overscroll-contain p-1">
                  {allTeachers
                    .filter((teacher) => !assigningClass.schoolId || teacher.schoolId === assigningClass.schoolId)
                    .map((teacher) => {
                    const isChecked = selectedTeacherIdsForClass.includes(teacher.id);

                    return (
                      <label
                        key={teacher.id}
                        className={`flex items-center justify-between p-3 rounded-2xl border-2 transition-all cursor-pointer ${
                          isChecked
                            ? 'bg-amber-50/90 border-amber-400 shadow-xs'
                            : 'bg-white border-slate-200 hover:bg-slate-50 opacity-80'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedTeacherIdsForClass((prev) => [...prev, teacher.id]);
                              } else {
                                setSelectedTeacherIdsForClass((prev) => prev.filter((id) => id !== teacher.id));
                              }
                            }}
                            className="w-4 h-4 rounded text-amber-600 focus:ring-amber-500 cursor-pointer"
                          />
                          <div>
                            <div className="flex items-center gap-1.5">
                              <h5 className="text-xs sm:text-sm font-bold text-slate-800">{teacher.fullName}</h5>
                              {isChecked && (
                                <span className="text-[10px] font-black px-1.5 py-0.2 rounded bg-amber-200 text-amber-900">
                                  ✓ Phụ trách
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-slate-500">{teacher.schoolName} – @{teacher.username}</p>
                          </div>
                        </div>

                        <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">
                          {teacher.role === 'giao_vien' ? 'GV' : teacher.role === 'quan_tri_truong' ? 'Q.Trị Trường' : 'Quản Trị'}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  disabled={isSavingAssignment}
                  onClick={() => {
                    setAssigningClass(null);
                    setAssignmentModalError('');
                  }}
                  className="px-4 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 font-bold text-xs text-slate-600 cursor-pointer disabled:opacity-50"
                >
                  Hủy bỏ
                </button>
                <button
                  type="button"
                  disabled={isSavingAssignment}
                  onClick={handleSaveTeacherAssignment}
                  className="px-5 py-2.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-black text-xs cursor-pointer shadow-md disabled:opacity-60 disabled:cursor-not-allowed flex items-center gap-1.5 active:scale-95 transition-all"
                >
                  {isSavingAssignment ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>ĐANG LƯU PHÂN CÔNG...</span>
                    </>
                  ) : (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Lưu Phân Công ({selectedTeacherIdsForClass.length} GV)</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ==================== MODAL: BẢO MẬT TÁC GIẢ & ĐỔI MẬT KHẨU ==================== */}
        {showAuthorModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
            <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-xl w-full border-4 border-amber-400 shadow-2xl space-y-5 max-h-[92vh] overflow-y-auto">
              <div className="flex items-center justify-between pb-3 border-b border-amber-200">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-400 to-yellow-400 text-amber-950 flex items-center justify-center text-2xl shadow-md font-bold">
                    🔐
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-black text-slate-800">
                      BẢO MẬT TÀI KHOẢN & KHÔI PHỤC MẬT KHẨU
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">
                      Xác thực phiên Google OAuth, đổi mật khẩu đăng nhập và quản lý Passkey
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAuthorModal(false)}
                  className="p-1.5 rounded-full hover:bg-slate-100 text-slate-500 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Account Identity Card */}
              <div className="p-4 bg-gradient-to-br from-amber-50 to-yellow-50 rounded-2xl border-2 border-amber-200 space-y-2 text-xs">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <span className="font-bold text-amber-950">
                    Tài khoản: <strong className="text-sm font-black text-amber-900">{currentTeacher?.fullName}</strong>
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 font-black text-[10px] border border-emerald-300">
                    {getAuthMethod() === 'google' ? '✓ Phiên Google OAuth' : 'Phiên mật khẩu máy chủ'}
                  </span>
                </div>
                <p className="text-slate-600">
                  Tên đăng nhập: <strong className="font-mono text-amber-900">@{currentTeacher?.username}</strong>
                  {currentTeacher?.email && (
                    <> • Email: <strong className="font-mono text-amber-900">{currentTeacher.email}</strong></>
                  )}
                </p>
                <div className="pt-1.5 border-t border-amber-200/60 flex items-center gap-1.5 text-[11px] text-amber-800 font-semibold">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Xác thực an toàn phía máy chủ (HMAC-SHA256 & Google ID Token)</span>
                </div>
              </div>

              {authorElevateMsg && (
                <div className="p-3.5 bg-emerald-50 border-2 border-emerald-300 text-emerald-900 rounded-2xl text-xs font-bold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{authorElevateMsg}</span>
                </div>
              )}

              {authorElevateError && (
                <div className="p-3.5 bg-rose-50 border-2 border-rose-300 text-rose-900 rounded-2xl text-xs font-semibold flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>{authorElevateError}</span>
                </div>
              )}

              {/* Password Change / Recovery Form (Keeps Passkey intact) */}
              <form onSubmit={handleChangePasswordSubmit} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3 text-xs sm:text-sm">
                <div className="space-y-1">
                  <span className="font-black text-slate-800 uppercase tracking-wider block text-xs">
                    Đặt / Đổi mật khẩu đăng nhập (Không thay đổi Passkey):
                  </span>
                  <p className="text-[11px] text-slate-500">
                    {getAuthMethod() === 'google'
                      ? 'Bạn đang đăng nhập bằng Google chính chủ nên có thể đặt mật khẩu đăng nhập mới trực tiếp mà không cần mật khẩu cũ.'
                      : 'Nhập mật khẩu hiện tại để đổi mật khẩu đăng nhập mới an toàn.'}
                  </p>
                </div>

                {getAuthMethod() !== 'google' && (
                  <div className="space-y-1">
                    <label className="font-bold text-slate-700 uppercase text-[11px] block">
                      Mật khẩu hiện tại:
                    </label>
                    <input
                      type="password"
                      value={currentPasswordInput}
                      onChange={(e) => setCurrentPasswordInput(e.target.value)}
                      placeholder="Nhập mật khẩu hiện tại..."
                      className="w-full px-3 py-2 rounded-xl border-2 border-slate-200 text-xs focus:border-amber-500 bg-white"
                      required
                    />
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="font-bold text-slate-700 uppercase text-[11px] block">
                      Mật khẩu mới (&ge; 6 ký tự):
                    </label>
                    <input
                      type="password"
                      value={newAccountPasswordInput}
                      onChange={(e) => setNewAccountPasswordInput(e.target.value)}
                      placeholder="Nhập mật khẩu mới..."
                      className="w-full px-3 py-2 rounded-xl border-2 border-amber-200 text-xs focus:border-amber-500 bg-white"
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-slate-700 uppercase text-[11px] block">
                      Nhập lại mật khẩu mới:
                    </label>
                    <input
                      type="password"
                      value={confirmNewPasswordInput}
                      onChange={(e) => setConfirmNewPasswordInput(e.target.value)}
                      placeholder="Xác nhận mật khẩu mới..."
                      className="w-full px-3 py-2 rounded-xl border-2 border-amber-200 text-xs focus:border-amber-500 bg-white"
                      required
                    />
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={isUpdatingPassword}
                    className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-black text-xs shadow-sm cursor-pointer disabled:opacity-60"
                  >
                    {isUpdatingPassword ? 'Đang cập nhật...' : 'Cập nhật mật khẩu đăng nhập'}
                  </button>
                </div>
              </form>

              {/* Owner Google Verification & Passkey Management (Only for Owner) */}
              {(currentTeacher?.id === 'gv-dao' || currentTeacher?.username === 'giaovien.dao' || currentTeacher?.email?.toLowerCase() === 'vothihongdao1996@gmail.com') && (
                <>
                  <div className="p-4 bg-amber-50 rounded-2xl border-2 border-amber-200 space-y-2.5 text-xs">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <span className="font-bold text-amber-950">
                        Xác minh phiên Google chính chủ (vothihongdao1996@gmail.com):
                      </span>
                      <button
                        type="button"
                        onClick={handleVerifyOwnerWithGoogle}
                        disabled={isElevatingAuthor}
                        className="px-3.5 py-1.5 rounded-xl bg-white hover:bg-amber-100 border border-amber-300 text-amber-950 font-bold text-xs shadow-xs cursor-pointer disabled:opacity-60"
                      >
                        {isElevatingAuthor ? 'Đang kiểm tra...' : 'Xác minh với Google'}
                      </button>
                    </div>
                  </div>

                  <form onSubmit={handleElevateAuthorSubmit} className="space-y-3 pt-2 border-t border-slate-100 text-xs sm:text-sm">
                    <div className="space-y-1">
                      <span className="font-black text-slate-700 uppercase tracking-wider block text-xs">
                        Passkey bảo mật riêng của tác giả (Không bắt buộc đổi):
                      </span>
                      <p className="text-[11px] text-slate-500">
                        Passkey hiện có của cô được giữ nguyên. Chỉ điền mục này nếu cô muốn kiểm tra hoặc đặt thêm Passkey mới (yêu cầu phiên Google chính chủ hoặc Passkey cũ).
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="font-bold text-slate-700 uppercase text-[11px] block">
                          Passkey hiện có:
                        </label>
                        <input
                          type="password"
                          value={authorPasskeyInput}
                          onChange={(e) => setAuthorPasskeyInput(e.target.value)}
                          placeholder="Nhập Passkey hiện có..."
                          className="w-full px-3 py-2 rounded-xl border-2 border-amber-200 font-mono text-xs focus:border-amber-500 bg-white"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="font-bold text-slate-700 uppercase text-[11px] block">
                          Đặt thêm Passkey mới (Tùy chọn):
                        </label>
                        <input
                          type="password"
                          value={authorNewPasskeyInput}
                          onChange={(e) => setAuthorNewPasskeyInput(e.target.value)}
                          placeholder="Passkey mới (>= 6 ký tự)..."
                          className="w-full px-3 py-2 rounded-xl border-2 border-amber-200 font-mono text-xs focus:border-amber-500 bg-white"
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-end gap-2 pt-2 border-t border-amber-100">
                      <button
                        type="button"
                        onClick={() => setShowAuthorModal(false)}
                        className="px-4 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 font-bold text-slate-600 cursor-pointer text-xs"
                      >
                        Đóng
                      </button>
                      <button
                        type="submit"
                        disabled={isElevatingAuthor || (!authorNewPasskeyInput.trim() && !authorPasskeyInput.trim())}
                        className="px-5 py-2.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-black cursor-pointer shadow-md disabled:opacity-50 flex items-center gap-1.5 text-xs"
                      >
                        <ShieldCheck className="w-4 h-4" />
                        <span>Xác thực / Lưu Passkey</span>
                      </button>
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>
        )}

        {/* ==================== MODAL: THÊM GIÁO VIÊN MỚI ==================== */}
        {showAddTeacherModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
            <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full border-4 border-amber-300 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between pb-3 border-b border-amber-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-900 flex items-center justify-center font-bold text-xl shadow-xs">
                    👨‍🏫
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-slate-800">THÊM GIÁO VIÊN MỚI</h3>
                    <p className="text-xs text-slate-500 font-medium">Tạo tài khoản và phân quyền trường, lớp giảng dạy</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setShowAddTeacherModal(false);
                    setTeacherFieldErrors({});
                    setTeacherGeneralError('');
                    setTeacherSubmitSuccessData(null);
                  }}
                  className="p-1.5 rounded-full hover:bg-slate-100 text-slate-500 cursor-pointer"
                  title="Đóng cửa sổ"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* CELEBRATORY SUCCESS CARD AFTER SERVER CONFIRMATION */}
              {teacherSubmitSuccessData ? (
                <div className="space-y-4 animate-fade-in">
                  <div className="p-4 bg-emerald-50 border-2 border-emerald-300 rounded-2xl text-emerald-950 space-y-3">
                    <div className="flex items-center gap-2 text-emerald-800 font-black text-base sm:text-lg">
                      <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                      <span>THÊM GIÁO VIÊN THÀNH CÔNG!</span>
                    </div>
                    <p className="text-xs text-emerald-800 font-medium">
                      {teacherSubmitSuccessData.message}
                    </p>

                    {/* Teacher Details */}
                    <div className="p-3 bg-white/90 rounded-xl border border-emerald-200 space-y-1.5 text-xs">
                      <p className="font-bold text-slate-800">
                        Họ và tên: <span className="text-amber-900 font-black">{teacherSubmitSuccessData.teacher.fullName}</span>
                      </p>
                      <p className="text-slate-700">
                        Tên đăng nhập: <strong className="font-mono text-indigo-700">@{teacherSubmitSuccessData.teacher.username}</strong>
                      </p>
                      {teacherSubmitSuccessData.teacher.email && (
                        <p className="text-slate-700">
                          Email: <span className="font-mono">{teacherSubmitSuccessData.teacher.email}</span>
                        </p>
                      )}
                      <p className="text-slate-700">
                        Trường: <strong>{teacherSubmitSuccessData.teacher.schoolName}</strong>
                      </p>
                      <p className="text-slate-700">
                        Vai trò: <strong className="text-amber-800">
                          {teacherSubmitSuccessData.teacher.role === 'quan_tri_truong'
                            ? 'Quản trị trường (Toàn trường)'
                            : 'Giáo viên bộ môn (Theo lớp)'}
                        </strong>
                      </p>
                      <p className="text-slate-700">
                        Lớp phụ trách:{' '}
                        {teacherSubmitSuccessData.teacher.assignedClasses && teacherSubmitSuccessData.teacher.assignedClasses.length > 0 ? (
                          <span className="font-bold text-amber-900">
                            {teacherSubmitSuccessData.teacher.assignedClasses.map((c) => `Lớp ${c}`).join(', ')}
                          </span>
                        ) : (
                          <span className="italic text-slate-500">Toàn bộ các lớp</span>
                        )}
                      </p>
                    </div>

                    {/* Activation Code Display */}
                    {teacherSubmitSuccessData.activationCode && (
                      <div className="p-3.5 bg-amber-50 rounded-xl border-2 border-amber-300 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-black uppercase text-amber-950">Mã kích hoạt / Đăng nhập ban đầu:</span>
                          <span className="text-[10px] bg-amber-200 text-amber-900 px-2 py-0.5 rounded-full font-bold">
                            Chỉ hiển thị 1 lần
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-2 bg-white px-3 py-2 rounded-lg border border-amber-200">
                          <span className="font-mono font-black text-lg text-amber-950 tracking-wider">
                            {teacherSubmitSuccessData.activationCode}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              const text = `Tài khoản giáo viên Ong Vàng:\nTên đăng nhập: ${teacherSubmitSuccessData.teacher.username}\nMã kích hoạt: ${teacherSubmitSuccessData.activationCode}\nTrường: ${teacherSubmitSuccessData.teacher.schoolName}\nĐăng nhập tại: /giao-vien`;
                              navigator.clipboard.writeText(text);
                              setHasCopiedCredentials(true);
                              sound.playCorrect();
                              setTimeout(() => setHasCopiedCredentials(false), 3000);
                            }}
                            className="px-2.5 py-1 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors"
                          >
                            {hasCopiedCredentials ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-600" />
                                <span>Đã chép!</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>Sao chép</span>
                              </>
                            )}
                          </button>
                        </div>
                        <p className="text-[11px] text-amber-800">
                          Giáo viên dùng <strong>@{teacherSubmitSuccessData.teacher.username}</strong> và mã này để đăng nhập ngay vào hệ thống.
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => {
                        handleResetTeacherForm();
                      }}
                      className="px-4 py-2.5 rounded-2xl bg-amber-100 hover:bg-amber-200 text-amber-950 font-bold text-xs cursor-pointer"
                    >
                      ➕ Thêm giáo viên khác
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        handleResetTeacherForm();
                        setShowAddTeacherModal(false);
                      }}
                      className="px-5 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs cursor-pointer shadow-md"
                    >
                      ✓ Hoàn tất & Đóng
                    </button>
                  </div>
                </div>
              ) : (
                /* INPUT FORM FOR ADDING TEACHER */
                <form onSubmit={handleAddTeacherSubmit} className="space-y-3.5 text-xs sm:text-sm">
                  {teacherGeneralError && (
                    <div className="p-3 bg-rose-50 border-2 border-rose-300 text-rose-900 rounded-2xl text-xs font-bold flex items-center gap-2 animate-shake">
                      <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                      <span>{teacherGeneralError}</span>
                    </div>
                  )}

                  {/* 1. Full name */}
                  <div id="field-group-fullname" className="space-y-1">
                    <label className="font-bold text-slate-700 uppercase block">
                      Họ và tên giáo viên (*):
                    </label>
                    <input
                      type="text"
                      value={newTeacherFullName}
                      onChange={(e) => {
                        setNewTeacherFullName(e.target.value);
                        if (teacherFieldErrors.fullName) {
                          setTeacherFieldErrors((prev) => {
                            const next = { ...prev };
                            delete next.fullName;
                            return next;
                          });
                        }
                      }}
                      placeholder="Ví dụ: Cô Lê Thị Mai"
                      className={`w-full px-3.5 py-2.5 rounded-2xl border-2 font-semibold transition-colors focus:outline-hidden ${
                        teacherFieldErrors.fullName
                          ? 'border-rose-400 bg-rose-50/30 focus:border-rose-500'
                          : 'border-amber-200 focus:border-amber-500'
                      }`}
                    />
                    {teacherFieldErrors.fullName && (
                      <p className="text-xs font-bold text-rose-600 flex items-center gap-1 mt-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{teacherFieldErrors.fullName}</span>
                      </p>
                    )}
                  </div>

                  {/* 2. Username and Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div id="field-group-username" className="space-y-1">
                      <label className="font-bold text-slate-700 uppercase block">
                        Tên đăng nhập (*):
                      </label>
                      <input
                        type="text"
                        value={newTeacherUsername}
                        onChange={(e) => {
                          setNewTeacherUsername(e.target.value);
                          if (teacherFieldErrors.username) {
                            setTeacherFieldErrors((prev) => {
                              const next = { ...prev };
                              delete next.username;
                              return next;
                            });
                          }
                        }}
                        placeholder="Ví dụ: giaovien.mai"
                        className={`w-full px-3.5 py-2.5 rounded-2xl border-2 font-mono font-bold transition-colors focus:outline-hidden ${
                          teacherFieldErrors.username
                            ? 'border-rose-400 bg-rose-50/30 focus:border-rose-500'
                            : 'border-amber-200 focus:border-amber-500'
                        }`}
                      />
                      {teacherFieldErrors.username && (
                        <p className="text-xs font-bold text-rose-600 flex items-center gap-1 mt-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{teacherFieldErrors.username}</span>
                        </p>
                      )}
                    </div>

                    <div id="field-group-email" className="space-y-1">
                      <label className="font-bold text-slate-700 uppercase block">
                        Email giáo viên (*):
                      </label>
                      <input
                        type="email"
                        value={newTeacherEmail}
                        onChange={(e) => {
                          setNewTeacherEmail(e.target.value);
                          if (teacherFieldErrors.email) {
                            setTeacherFieldErrors((prev) => {
                              const next = { ...prev };
                              delete next.email;
                              return next;
                            });
                          }
                        }}
                        placeholder="Ví dụ: lemai@gmail.com"
                        className={`w-full px-3.5 py-2.5 rounded-2xl border-2 font-medium transition-colors focus:outline-hidden ${
                          teacherFieldErrors.email
                            ? 'border-rose-400 bg-rose-50/30 focus:border-rose-500'
                            : 'border-amber-200 focus:border-amber-500'
                        }`}
                      />
                      {teacherFieldErrors.email && (
                        <p className="text-xs font-bold text-rose-600 flex items-center gap-1 mt-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{teacherFieldErrors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* 3. School and Role */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div id="field-group-school" className="space-y-1">
                      <label className="font-bold text-slate-700 uppercase block">
                        Trường tiểu học (*):
                      </label>
                      <select
                        value={newTeacherSchoolId || selectedSchoolId}
                        onChange={(e) => {
                          setNewTeacherSchoolId(e.target.value);
                          setNewTeacherSelectedClassIds([]);
                          if (teacherFieldErrors.schoolId) {
                            setTeacherFieldErrors((prev) => {
                              const next = { ...prev };
                              delete next.schoolId;
                              return next;
                            });
                          }
                        }}
                        className={`w-full px-3.5 py-2.5 rounded-2xl border-2 font-bold bg-white text-xs cursor-pointer focus:outline-hidden ${
                          teacherFieldErrors.schoolId
                            ? 'border-rose-400 bg-rose-50/30 focus:border-rose-500'
                            : 'border-amber-200 focus:border-amber-500'
                        }`}
                      >
                        {allSchools.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.name} ({s.code})
                          </option>
                        ))}
                      </select>
                      {teacherFieldErrors.schoolId && (
                        <p className="text-xs font-bold text-rose-600 flex items-center gap-1 mt-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{teacherFieldErrors.schoolId}</span>
                        </p>
                      )}
                    </div>

                    <div id="field-group-role" className="space-y-1">
                      <label className="font-bold text-slate-700 uppercase block">
                        Vai trò phân quyền (*):
                      </label>
                      <select
                        value={newTeacherRole}
                        onChange={(e) => setNewTeacherRole(e.target.value as UserRole)}
                        className="w-full px-3.5 py-2.5 rounded-2xl border-2 border-amber-200 font-bold bg-white text-xs cursor-pointer focus:outline-hidden focus:border-amber-500"
                      >
                        <option value="giao_vien">Giáo viên bộ môn (Theo lớp phụ trách)</option>
                        <option value="quan_tri_truong">Quản trị trường (Toàn trường)</option>
                      </select>
                    </div>
                  </div>

                  {/* 4. Account Status and Security Method */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div id="field-group-status" className="space-y-1">
                      <label className="font-bold text-slate-700 uppercase block">
                        Trạng thái tài khoản:
                      </label>
                      <select
                        value={newTeacherStatus}
                        onChange={(e) => setNewTeacherStatus(e.target.value as 'active' | 'pending')}
                        className="w-full px-3.5 py-2.5 rounded-2xl border-2 border-amber-200 font-bold bg-white text-xs cursor-pointer focus:outline-hidden focus:border-amber-500"
                      >
                        <option value="active">✓ Đang hoạt động (Kích hoạt ngay)</option>
                        <option value="pending">⏳ Chờ giáo viên kích hoạt qua email</option>
                      </select>
                    </div>

                    <div id="field-group-method" className="space-y-1">
                      <label className="font-bold text-slate-700 uppercase block">
                        Phương thức đăng nhập:
                      </label>
                      <select
                        value={newTeacherAuthMethod}
                        onChange={(e) => setNewTeacherAuthMethod(e.target.value as 'invite' | 'password')}
                        className="w-full px-3.5 py-2.5 rounded-2xl border-2 border-amber-200 font-bold bg-white text-xs cursor-pointer focus:outline-hidden focus:border-amber-500"
                      >
                        <option value="invite">Mã kích hoạt bảo mật tự sinh (Khuyên dùng)</option>
                        <option value="password">Đặt mật khẩu riêng ban đầu</option>
                      </select>
                    </div>
                  </div>

                  {/* 5. Custom password if selected */}
                  {newTeacherAuthMethod === 'password' && (
                    <div id="field-group-password" className="space-y-1">
                      <label className="font-bold text-slate-700 uppercase block">
                        Mật khẩu riêng ban đầu (*):
                      </label>
                      <input
                        type="password"
                        value={newTeacherCustomPassword}
                        onChange={(e) => {
                          setNewTeacherCustomPassword(e.target.value);
                          if (teacherFieldErrors.password) {
                            setTeacherFieldErrors((prev) => {
                              const next = { ...prev };
                              delete next.password;
                              return next;
                            });
                          }
                        }}
                        placeholder="Nhập mật khẩu riêng tối thiểu 6 ký tự (không dùng 123)..."
                        className={`w-full px-3.5 py-2.5 rounded-2xl border-2 font-mono text-xs focus:outline-hidden ${
                          teacherFieldErrors.password
                            ? 'border-rose-400 bg-rose-50/30 focus:border-rose-500'
                            : 'border-amber-200 focus:border-amber-500'
                        }`}
                      />
                      {teacherFieldErrors.password ? (
                        <p className="text-xs font-bold text-rose-600 flex items-center gap-1 mt-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{teacherFieldErrors.password}</span>
                        </p>
                      ) : (
                        <p className="text-[11px] text-slate-400">
                          Mật khẩu sẽ được mã hóa bằng SHA-256 an toàn trước khi lưu trữ.
                        </p>
                      )}
                    </div>
                  )}

                  {/* 6. Assigned classes selection */}
                  <div id="field-group-classes" className="space-y-1.5 pt-1">
                    <div className="flex items-center justify-between">
                      <label className="font-bold text-slate-700 uppercase block">
                        Phân công lớp giảng dạy {newTeacherRole === 'giao_vien' && '(*)'}:
                      </label>
                      <span className="text-[11px] font-semibold text-slate-500">
                        Đã chọn: <strong className="text-amber-900">{newTeacherSelectedClassIds.length}</strong> lớp
                      </span>
                    </div>

                    <div className={`max-h-36 overflow-y-auto p-2 bg-slate-50 rounded-2xl border grid grid-cols-3 sm:grid-cols-4 gap-1.5 ${
                      teacherFieldErrors.classes ? 'border-rose-400 bg-rose-50/20' : 'border-slate-200'
                    }`}>
                      {getClasses(newTeacherSchoolId || selectedSchoolId).map((cls) => {
                        const isChecked = newTeacherSelectedClassIds.includes(cls.id);
                        return (
                          <label
                            key={cls.id}
                            className={`p-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer border transition-all ${
                              isChecked
                                ? 'bg-amber-100 border-amber-400 text-amber-950 font-black shadow-xs'
                                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setNewTeacherSelectedClassIds((prev) => [...prev, cls.id]);
                                } else {
                                  setNewTeacherSelectedClassIds((prev) => prev.filter((id) => id !== cls.id));
                                }
                                if (teacherFieldErrors.classes) {
                                  setTeacherFieldErrors((prev) => {
                                    const next = { ...prev };
                                    delete next.classes;
                                    return next;
                                  });
                                }
                              }}
                              className="rounded text-amber-600 focus:ring-amber-500 w-3.5 h-3.5 cursor-pointer"
                            />
                            <span className="truncate">Lớp {cls.name}</span>
                          </label>
                        );
                      })}
                    </div>
                    {teacherFieldErrors.classes && (
                      <p className="text-xs font-bold text-rose-600 flex items-center gap-1 mt-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{teacherFieldErrors.classes}</span>
                      </p>
                    )}
                  </div>

                  <div className="p-3 bg-amber-50/90 rounded-2xl border border-amber-200 text-[11px] text-amber-900 leading-relaxed">
                    💡 Tài khoản được lưu an toàn với thuật toán SHA-256. Giáo viên sẽ đăng nhập bằng tên đăng nhập và mật khẩu/mã kích hoạt riêng, chỉ được xem và giao bài cho đúng các lớp đã phân công.
                  </div>

                  {/* Buttons with Loading state */}
                  <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                    <button
                      type="button"
                      disabled={isSubmittingTeacher}
                      onClick={() => setShowAddTeacherModal(false)}
                      className="px-4 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 font-bold text-slate-600 cursor-pointer disabled:opacity-50 text-xs sm:text-sm"
                    >
                      Hủy bỏ
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmittingTeacher}
                      className="px-5 py-2.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-black cursor-pointer shadow-md disabled:opacity-60 disabled:cursor-not-allowed transition-all active:scale-95 text-xs sm:text-sm flex items-center gap-2"
                    >
                      {isSubmittingTeacher ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          <span>ĐANG TẠO GIÁO VIÊN...</span>
                        </>
                      ) : (
                        <>
                          <PlusCircle className="w-4 h-4" />
                          <span>TẠO GIÁO VIÊN</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}

        {/* ==================== MODAL: XÁC NHẬN XÓA LỚP DƯ AN TOÀN ==================== */}
        {classToDelete && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
            <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full border-4 border-rose-300 shadow-2xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-rose-100">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center text-2xl font-bold shadow-inner">
                    🗑️
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-slate-800">XÁC NHẬN XÓA LỚP HỌC</h3>
                    <p className="text-xs text-slate-500 font-medium">Kiểm tra toàn diện dữ liệu liên kết trước khi xóa</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setClassToDelete(null);
                    setDeleteUsageResult(null);
                  }}
                  className="p-1.5 rounded-full hover:bg-slate-100 text-slate-500 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Class summary */}
              <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 space-y-1 text-xs">
                <p className="font-black text-slate-800 text-sm">
                  Lớp: <span className="text-amber-800">Lớp {classToDelete.name}</span> – Mã định danh: <span className="font-mono bg-amber-100 text-amber-900 px-1.5 py-0.5 rounded">{classToDelete.joinCode}</span>
                </p>
                <p className="text-slate-600">
                  Trường: <strong>{classToDelete.schoolName}</strong>
                </p>
                <p className="text-slate-500 text-[11px]">
                  ID hệ thống: <span className="font-mono">{classToDelete.id}</span>
                </p>
              </div>

              {/* Diagnostic data check cards */}
              <div className="space-y-2">
                <span className="text-xs font-black uppercase text-slate-700 block">
                  Kết quả kiểm tra dữ liệu liên kết:
                </span>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className={`p-2.5 rounded-xl border flex items-center justify-between ${
                    (deleteUsageResult?.studentsCount || 0) > 0 ? 'bg-rose-50 border-rose-300 text-rose-900 font-bold' : 'bg-emerald-50 border-emerald-200 text-emerald-800'
                  }`}>
                    <span>Học sinh:</span>
                    <span className="font-black">{deleteUsageResult?.studentsCount || 0} em</span>
                  </div>

                  <div className={`p-2.5 rounded-xl border flex items-center justify-between ${
                    (deleteUsageResult?.teachersCount || 0) > 0 ? 'bg-rose-50 border-rose-300 text-rose-900 font-bold' : 'bg-emerald-50 border-emerald-200 text-emerald-800'
                  }`}>
                    <span>Giáo viên:</span>
                    <span className="font-black">{deleteUsageResult?.teachersCount || 0} người</span>
                  </div>

                  <div className={`p-2.5 rounded-xl border flex items-center justify-between ${
                    (deleteUsageResult?.assignmentsCount || 0) > 0 ? 'bg-rose-50 border-rose-300 text-rose-900 font-bold' : 'bg-emerald-50 border-emerald-200 text-emerald-800'
                  }`}>
                    <span>Bài tập đã giao:</span>
                    <span className="font-black">{deleteUsageResult?.assignmentsCount || 0} bài</span>
                  </div>

                  <div className={`p-2.5 rounded-xl border flex items-center justify-between ${
                    (deleteUsageResult?.resultsCount || 0) > 0 ? 'bg-rose-50 border-rose-300 text-rose-900 font-bold' : 'bg-emerald-50 border-emerald-200 text-emerald-800'
                  }`}>
                    <span>Kết quả học tập:</span>
                    <span className="font-black">{deleteUsageResult?.resultsCount || 0} lượt</span>
                  </div>
                </div>
              </div>

              {/* Status Message based on Linked Data */}
              {deleteUsageResult?.hasLinkedData ? (
                <div className="p-3 bg-rose-50 rounded-2xl border-2 border-rose-300 text-rose-900 text-xs space-y-1.5">
                  <p className="font-black flex items-center gap-1.5 text-rose-800">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    KHÔNG THỂ XÓA TỰ ĐỘNG VÌ ĐANG CÓ DỮ LIỆU LIÊN KẾT
                  </p>
                  <p className="leading-relaxed">
                    Chi tiết: {deleteUsageResult.details.join('; ')}.
                  </p>
                  <p className="font-semibold text-rose-950 pt-1 border-t border-rose-200">
                    💡 Phương án xử lý an toàn: Vui lòng chuyển học sinh hoặc bài tập sang lớp chính thức trước khi xóa để không làm mất kết quả học tập của học sinh.
                  </p>
                </div>
              ) : (
                <div className="p-3 bg-emerald-50 rounded-2xl border-2 border-emerald-300 text-emerald-950 text-xs space-y-1">
                  <p className="font-black flex items-center gap-1.5 text-emerald-800">
                    <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                    HOÀN TOÀN AN TOÀN ĐỂ XÓA (0 DỮ LIỆU LIÊN KẾT)
                  </p>
                  <p className="text-slate-600 leading-relaxed">
                    Lớp này không có bất kỳ học sinh, giáo viên, bài tập hay kết quả học tập nào. Việc xóa sẽ chỉ loại bỏ đúng bản ghi lớp dư này, không ảnh hưởng đến bất kỳ lớp nào khác (kể cả lớp 1/8 chính thức).
                  </p>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    setClassToDelete(null);
                    setDeleteUsageResult(null);
                  }}
                  className="px-4 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 font-bold text-xs text-slate-600 cursor-pointer"
                >
                  {deleteUsageResult?.hasLinkedData ? 'Đóng thông báo' : 'Hủy bỏ'}
                </button>

                {!deleteUsageResult?.hasLinkedData && (
                  <button
                    type="button"
                    onClick={handleConfirmDeleteClass}
                    className="px-5 py-2.5 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-black text-xs cursor-pointer shadow-md flex items-center gap-1.5"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>XÁC NHẬN XÓA LỚP DƯ NÀY</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ==================== MODAL: ĐÁNH GIÁ NĂNG LỰC TỰ HỌC CỦA HỌC SINH ==================== */}
        {evaluatingResult && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
            <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border-4 border-amber-300 space-y-5 max-h-[92vh] overflow-y-auto">
              <div className="flex items-start justify-between pb-3 border-b border-amber-200">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-400 to-amber-500 text-white flex items-center justify-center text-2xl shadow-sm shrink-0">
                    🎓
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-black text-slate-800">
                      ĐÁNH GIÁ NĂNG LỰC TỰ HỌC
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">
                      Ghi nhận xét trực tuyến làm minh chứng sáng kiến sư phạm lớp 1
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setEvaluatingResult(null)}
                  className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Student & Play Details Card */}
              <div className="p-4 bg-amber-50/70 rounded-2xl border border-amber-200 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-700">Học sinh:</span>
                  <span className="font-black text-amber-950 text-sm">{evaluatingResult.studentName}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Trường / Lớp:</span>
                  <span className="font-bold text-slate-800">Lớp {evaluatingResult.className} – {evaluatingResult.schoolName}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Trò chơi:</span>
                  <span className="font-semibold text-slate-800">{evaluatingResult.gameName} ({evaluatingResult.subject === 'math' ? 'Toán' : 'Tiếng Việt'})</span>
                </div>
                <div className="flex items-center justify-between pt-1 border-t border-amber-200/60 font-mono text-[11px]">
                  <span>Điểm: <strong className="text-amber-900">{evaluatingResult.totalCorrect}/{evaluatingResult.totalQuestions}</strong></span>
                  <span>Đúng lần 1: <strong className="text-emerald-700">{evaluatingResult.correctFirstTry} câu</strong></span>
                  <span>Gợi ý: <strong className="text-indigo-700">{evaluatingResult.hintsUsed || 0} lần</strong></span>
                  <span>Nghe lại: <strong className="text-amber-800">{evaluatingResult.questionReplayCount || 0} lần</strong></span>
                </div>
              </div>

              {evalSuccessMsg && (
                <div className="p-3 bg-emerald-50 border-2 border-emerald-300 text-emerald-900 rounded-2xl text-xs font-bold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{evalSuccessMsg}</span>
                </div>
              )}

              <form onSubmit={handleSubmitEvaluation} className="space-y-4">
                {/* 1. Mức độ tự chủ */}
                <div className="space-y-1.5">
                  <label className="text-xs font-black text-slate-700 uppercase tracking-wider block">
                    Mức độ phát triển năng lực tự học:
                  </label>
                  <div className="grid grid-cols-1 gap-2">
                    {[
                      { value: 'xuat_sac', label: '🌟 Xuất sắc: Tự giác cao, nắm chắc bài, tự tin làm bài độc lập' },
                      { value: 'tot', label: '✓ Tốt: Chủ động hoàn thành, biết tự sửa sai khi thử lại' },
                      { value: 'dat', label: '○ Đạt: Hoàn thành bài, biết dùng gợi ý/nghe lại khi khó' },
                      { value: 'chua_dat', label: '✕ Cần rèn thêm: Cần cô giáo hoặc cha mẹ đồng hành nhắc nhở' },
                    ].map((opt) => (
                      <label
                        key={opt.value}
                        className={`p-3 rounded-2xl border-2 flex items-center gap-2.5 cursor-pointer text-xs font-bold transition-all ${
                          evalLevel === opt.value
                            ? 'bg-amber-100/70 border-amber-500 text-amber-950 shadow-xs'
                            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <input
                          type="radio"
                          name="eval_level"
                          value={opt.value}
                          checked={evalLevel === opt.value}
                          onChange={(e) => setEvalLevel(e.target.value as any)}
                          className="accent-amber-600"
                        />
                        <span>{opt.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* 2. Nhận xét sư phạm */}
                <div className="space-y-1.5">
                  <label className="text-xs font-black text-slate-700 uppercase tracking-wider block">
                    Lời nhận xét của cô giáo (Lưu minh chứng):
                  </label>
                  <textarea
                    value={evalComment}
                    onChange={(e) => setEvalComment(e.target.value)}
                    rows={3}
                    placeholder="Ví dụ: Em rất chăm chỉ và tự giác. Biết chú ý lắng nghe lại câu hỏi và chọn đúng đáp án ngay lần đầu. Phát huy rất tốt!"
                    className="w-full p-3 rounded-2xl border-2 border-amber-200 focus:border-amber-500 focus:outline-hidden text-xs font-semibold bg-slate-50 focus:bg-white transition-colors"
                  />
                  <p className="text-[11px] text-slate-400">
                    Nhận xét này sẽ được lưu trực tuyến vĩnh viễn trên máy chủ, giáo viên có thể xuất báo cáo ra Excel bất cứ lúc nào.
                  </p>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setEvaluatingResult(null)}
                    disabled={isSubmittingEval}
                    className="px-4 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 font-bold text-xs text-slate-600 cursor-pointer disabled:opacity-50"
                  >
                    Đóng
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmittingEval}
                    className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-black text-xs cursor-pointer shadow-md flex items-center gap-1.5 active:scale-95 transition-all disabled:opacity-50"
                  >
                    {isSubmittingEval ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        <span>ĐANG LƯU LÊN MÁY CHỦ...</span>
                      </>
                    ) : (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Lưu Đánh Giá Trực Tuyến</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* MODAL XÁC NHẬN VÔ HIỆU HÓA / KÍCH HOẠT LẠI TÀI KHOẢN GIÁO VIÊN */}
        {teacherStatusTarget && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
            <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border-4 border-amber-100 space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                      teacherStatusTarget.nextStatus === 'inactive'
                        ? 'bg-amber-100 text-amber-700'
                        : 'bg-emerald-100 text-emerald-700'
                    }`}
                  >
                    {teacherStatusTarget.nextStatus === 'inactive' ? (
                      <Lock className="w-6 h-6" />
                    ) : (
                      <CheckCircle2 className="w-6 h-6" />
                    )}
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-slate-800">
                      {teacherStatusTarget.nextStatus === 'inactive'
                        ? 'Xác nhận vô hiệu hóa tài khoản'
                        : 'Xác nhận kích hoạt lại tài khoản'}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">
                      {teacherStatusTarget.nextStatus === 'inactive'
                        ? 'Chuyển sang trạng thái ngừng hoạt động, thu hồi phiên cũ và bảo toàn dữ liệu lịch sử.'
                        : 'Cho phép tài khoản này đăng nhập trở lại hệ thống.'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setTeacherStatusTarget(null);
                    setTeacherStatusError('');
                  }}
                  className="p-1 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 text-xs space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-slate-500">Họ và tên:</span>
                  <span className="font-bold text-slate-800">{teacherStatusTarget.teacher.fullName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Tên đăng nhập:</span>
                  <span className="font-mono font-bold text-indigo-600">
                    @{teacherStatusTarget.teacher.username}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Lớp phân công:</span>
                  <span className="font-medium text-slate-700">
                    {teacherStatusTarget.teacher.assignedClasses?.length
                      ? teacherStatusTarget.teacher.assignedClasses.join(', ')
                      : 'Không có'}
                  </span>
                </div>
              </div>

              {teacherStatusError && (
                <div className="p-3 bg-rose-50 rounded-xl border border-rose-200 text-rose-700 text-xs font-semibold">
                  ⚠️ {teacherStatusError}
                </div>
              )}

              <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-amber-900 text-xs space-y-1">
                {teacherStatusTarget.nextStatus === 'inactive' ? (
                  <>
                    <p className="font-bold">Lưu ý bảo toàn dữ liệu:</p>
                    <p>- Tài khoản không bị xóa khỏi cơ sở dữ liệu.</p>
                    <p>- Ngăn đăng nhập bằng cả Google và mật khẩu, đồng thời thu hồi ngay các phiên cũ trên máy chủ.</p>
                    <p>- Giữ nguyên thông tin phân công lớp, bài tập đã giao và toàn bộ kết quả học sinh. Quản trị viên chính vẫn quản lý bình thường các lớp này.</p>
                  </>
                ) : (
                  <>
                    <p className="font-bold">Lưu ý kích hoạt lại:</p>
                    <p>- Tài khoản sẽ hoạt động trở lại với dữ liệu phân công lớp được giữ nguyên.</p>
                    <p>- Các phiên đăng nhập cũ trước thời điểm vô hiệu hóa vẫn hết hiệu lực; giáo viên cần đăng nhập mới.</p>
                  </>
                )}
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    setTeacherStatusTarget(null);
                    setTeacherStatusError('');
                  }}
                  disabled={isUpdatingTeacherStatus}
                  className="px-4 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 font-bold text-xs text-slate-600 cursor-pointer disabled:opacity-50"
                >
                  Hủy bỏ
                </button>
                <button
                  type="button"
                  onClick={handleConfirmToggleTeacherStatus}
                  disabled={isUpdatingTeacherStatus}
                  className={`px-5 py-2.5 rounded-2xl text-white font-black text-xs cursor-pointer shadow-md flex items-center gap-1.5 disabled:opacity-50 ${
                    teacherStatusTarget.nextStatus === 'inactive'
                      ? 'bg-amber-600 hover:bg-amber-700'
                      : 'bg-emerald-600 hover:bg-emerald-700'
                  }`}
                >
                  {isUpdatingTeacherStatus
                    ? 'Đang xử lý...'
                    : teacherStatusTarget.nextStatus === 'inactive'
                    ? 'XÁC NHẬN VÔ HIỆU HÓA'
                    : 'XÁC NHẬN KÍCH HOẠT LẠI'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* MODAL XÁC NHẬN XÓA TÀI KHOẢN GIÁO VIÊN */}
        {teacherToDelete && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
            <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border-4 border-rose-100 space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-rose-100 flex items-center justify-center text-rose-600 shrink-0">
                    <Trash2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-slate-800">
                      Xác nhận xóa tài khoản giáo viên
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">
                      Hành động này sẽ thu hồi toàn bộ phân công lớp và xóa vĩnh viễn tài khoản.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setTeacherToDelete(null);
                    setDeleteTeacherError('');
                  }}
                  className="p-1 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Thông tin tài khoản */}
              <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 text-xs space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-slate-500">Họ và tên:</span>
                  <span className="font-bold text-slate-800">{teacherToDelete.fullName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Tên đăng nhập:</span>
                  <span className="font-mono font-bold text-indigo-600">{teacherToDelete.username || teacherToDelete.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Mã định danh nội bộ:</span>
                  <span className="font-mono text-slate-600">{teacherToDelete.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Vai trò:</span>
                  <span className="font-bold text-amber-700">
                    {teacherToDelete.role === 'quan_tri_truong' ? 'Quản trị trường' : 'Giáo viên bộ môn'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Trường:</span>
                  <span className="font-medium text-slate-700">{teacherToDelete.schoolName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Lớp phân công:</span>
                  <span className="font-medium text-slate-700">
                    {teacherToDelete.assignedClasses && teacherToDelete.assignedClasses.length > 0
                      ? teacherToDelete.assignedClasses.join(', ')
                      : 'Không có'}
                  </span>
                </div>
              </div>

              {deleteTeacherError && (
                <div className="p-3 bg-rose-50 rounded-xl border border-rose-200 text-rose-700 text-xs font-semibold">
                  ⚠️ {deleteTeacherError}
                </div>
              )}

              <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-amber-800 text-xs space-y-1">
                <p className="font-bold">⚠️ Lưu ý an toàn:</p>
                <p>
                  - Tất cả quyền phân công lớp của giáo viên này sẽ tự động được thu hồi sạch sẽ.
                </p>
                <p>
                  - Tài khoản Quản trị viên chính (Cô Võ Thị Hồng Đào), các bài tập, học sinh và kết quả học tập của học sinh được bảo toàn nguyên vẹn 100%.
                </p>
              </div>

              {/* Action buttons */}
              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    setTeacherToDelete(null);
                    setDeleteTeacherError('');
                  }}
                  disabled={isDeletingTeacher}
                  className="px-4 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 font-bold text-xs text-slate-600 cursor-pointer disabled:opacity-50"
                >
                  Hủy bỏ
                </button>
                <button
                  type="button"
                  onClick={handleConfirmDeleteTeacher}
                  disabled={isDeletingTeacher}
                  className="px-5 py-2.5 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-black text-xs cursor-pointer shadow-md flex items-center gap-1.5 disabled:opacity-50"
                >
                  {isDeletingTeacher ? (
                    <span>Đang xóa...</span>
                  ) : (
                    <>
                      <Trash2 className="w-4 h-4" />
                      <span>XÁC NHẬN XÓA VĨNH VIỄN</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ==================== MODAL: THÊM / CHỈNH SỬA CÂU HỎI NGÂN HÀNG ==================== */}
        {showAddEditQuestionModal && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-white rounded-3xl max-w-2xl w-full p-6 border-2 border-amber-300 shadow-2xl space-y-4 my-8 animate-fade-in">
              {/* Header */}
              <div className="flex items-center justify-between pb-3 border-b border-amber-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-amber-500 text-white flex items-center justify-center text-xl shadow-xs">
                    {editingQuestion ? '✏️' : '➕'}
                  </div>
                  <div>
                    <h3 className="text-base font-black text-slate-800">
                      {editingQuestion ? 'CHỈNH SỬA CÂU HỎI NGÂN HÀNG' : 'THÊM CÂU HỎI MỚI VÀO TRÒ CHƠI'}
                    </h3>
                    <p className="text-xs text-slate-500 font-semibold">
                      {targetGameForNewQuestion
                        ? `${targetGameForNewQuestion.icon} ${targetGameForNewQuestion.name} (${targetGameForNewQuestion.id}) – Tuần ${targetGameForNewQuestion.week}`
                        : `Ngân hàng ${ALL_GAMES.length} trò chơi`}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setShowAddEditQuestionModal(false);
                    setEditingQuestion(null);
                    setQFormError('');
                    setQFormSuccess('');
                  }}
                  className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center cursor-pointer transition-all"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleSaveQuestionSubmit} className="space-y-4">
                {/* Prompt */}
                <div className="space-y-1.5">
                  <label className="text-xs font-black text-slate-700 flex items-center gap-1.5">
                    <span>Nội dung câu hỏi:</span>
                    <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    rows={2}
                    value={qPrompt}
                    onChange={(e) => setQPrompt(e.target.value)}
                    placeholder="Ví dụ: Có bao nhiêu quả táo trong vườn? hoặc Điền vần thích hợp vào chỗ trống: c... cá"
                    className="w-full px-3.5 py-2.5 rounded-2xl bg-slate-50 border-2 border-slate-200 text-slate-800 text-xs font-bold focus:outline-none focus:bg-white focus:border-amber-500 transition-all resize-none"
                  />
                </div>

                {/* Semester, Cognitive Level, Emoji, Status */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Semester */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-black text-slate-700">Học kì (KNTT 2026–2027):</label>
                    <select
                      value={qSemester}
                      onChange={(e) => setQSemester(e.target.value as Semester)}
                      className="w-full px-3 py-2 rounded-2xl bg-slate-50 border-2 border-slate-200 text-slate-800 text-xs font-bold focus:outline-none focus:bg-white focus:border-amber-500"
                    >
                      <option value="hk1">🌻 Học kì I (Tuần 1–18)</option>
                      <option value="hk2">🚀 Học kì II (Tuần 19–35)</option>
                    </select>
                  </div>

                  {/* Cognitive Level */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-black text-slate-700">Mức độ nhận thức:</label>
                    <select
                      value={qLevel}
                      onChange={(e) => setQLevel(Number(e.target.value) as DifficultyLevel)}
                      className="w-full px-3 py-2 rounded-2xl bg-slate-50 border-2 border-slate-200 text-slate-800 text-xs font-bold focus:outline-none focus:bg-white focus:border-amber-500"
                    >
                      <option value={1}>Mức 1: Nhận biết</option>
                      <option value={2}>Mức 2: Thông hiểu</option>
                      <option value={3}>Mức 3: Vận dụng</option>
                    </select>
                  </div>

                  {/* Emoji / Illustration */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-black text-slate-700">Hình / Emoji minh họa:</label>
                    <input
                      type="text"
                      value={qImageEmoji}
                      onChange={(e) => setQImageEmoji(e.target.value)}
                      placeholder="Ví dụ: 🍎🍎, 🌸, 🐱"
                      className="w-full px-3 py-2 rounded-2xl bg-slate-50 border-2 border-slate-200 text-slate-800 text-xs font-bold focus:outline-none focus:bg-white focus:border-amber-500"
                    />
                  </div>

                  {/* Status */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-black text-slate-700">Trạng thái phê duyệt:</label>
                    <select
                      value={qStatus}
                      onChange={(e) => setQStatus(e.target.value as 'approved' | 'pending')}
                      className="w-full px-3 py-2 rounded-2xl bg-slate-50 border-2 border-slate-200 text-slate-800 text-xs font-bold focus:outline-none focus:bg-white focus:border-amber-500"
                    >
                      <option value="approved">✅ Đã duyệt (Xuất hiện trong trò chơi)</option>
                      <option value="pending">⏳ Chờ duyệt (Lưu nháp / Chưa tải vào trò)</option>
                    </select>
                  </div>
                </div>

                {/* Options & Correct Answer Selector */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-black text-slate-700 flex items-center gap-1.5">
                      <span>Các phương án trả lời & Chọn đáp án đúng:</span>
                      <span className="text-rose-500">*</span>
                    </label>
                    <span className="text-[11px] text-amber-800 font-semibold">
                      (Tích chọn nút tròn màu xanh để đặt làm đáp án đúng)
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {qOptions.map((opt, idx) => {
                      const isCorrect = qCorrectAnswer.trim() !== '' && qCorrectAnswer.trim().toLowerCase() === opt.trim().toLowerCase();
                      const letter = String.fromCharCode(65 + idx);

                      return (
                        <div
                          key={idx}
                          className={`flex items-center gap-2 p-2 rounded-2xl border-2 transition-all ${
                            isCorrect ? 'border-emerald-500 bg-emerald-50/70' : 'border-slate-200 bg-slate-50'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => setQCorrectAnswer(opt)}
                            title="Đặt làm đáp án đúng"
                            className={`w-7 h-7 rounded-xl flex items-center justify-center font-black text-xs cursor-pointer transition-all ${
                              isCorrect
                                ? 'bg-emerald-600 text-white shadow-xs scale-105'
                                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                            }`}
                          >
                            {isCorrect ? '✓' : letter}
                          </button>
                          <input
                            type="text"
                            value={opt}
                            onChange={(e) => {
                              const newOpts = [...qOptions];
                              newOpts[idx] = e.target.value;
                              setQOptions(newOpts);
                              if (isCorrect) {
                                setQCorrectAnswer(e.target.value);
                              }
                            }}
                            placeholder={`Phương án ${letter}...`}
                            className="flex-1 bg-transparent text-xs font-bold text-slate-800 focus:outline-none"
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Hint */}
                <div className="space-y-1.5">
                  <label className="text-xs font-black text-slate-700 flex items-center gap-1.5">
                    <span>💡 Lời gợi ý cho học sinh lớp 1 (khi bấm nút Gợi ý):</span>
                    <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={qHint}
                    onChange={(e) => setQHint(e.target.value)}
                    placeholder="Ví dụ: Bé hãy đếm chậm từng đồ vật từ trái qua phải nhé!"
                    className="w-full px-3 py-2 rounded-2xl bg-slate-50 border-2 border-slate-200 text-slate-800 text-xs font-bold focus:outline-none focus:bg-white focus:border-amber-500"
                  />
                </div>

                {/* Explanation */}
                <div className="space-y-1.5">
                  <label className="text-xs font-black text-slate-700">
                    🎓 Giải thích đáp án chi tiết (cho giáo viên & học sinh xem sau khi làm bài):
                  </label>
                  <input
                    type="text"
                    value={qExplanation}
                    onChange={(e) => setQExplanation(e.target.value)}
                    placeholder="Ví dụ: Có 5 quả táo màu đỏ trong giỏ. 5 là số lượng chính xác."
                    className="w-full px-3 py-2 rounded-2xl bg-slate-50 border-2 border-slate-200 text-slate-800 text-xs font-bold focus:outline-none focus:bg-white focus:border-amber-500"
                  />
                </div>

                {/* Error & Success Messages */}
                {qFormError && (
                  <div className="p-3 bg-rose-50 rounded-2xl border border-rose-200 text-rose-700 text-xs font-bold flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
                    <span>⚠️ {qFormError}</span>
                  </div>
                )}

                {qFormSuccess && (
                  <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-200 text-emerald-700 text-xs font-black flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                    <span>{qFormSuccess}</span>
                  </div>
                )}

                {/* Buttons */}
                <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => {
                      setShowAddEditQuestionModal(false);
                      setEditingQuestion(null);
                    }}
                    className="px-4 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 font-bold text-xs text-slate-600 cursor-pointer"
                  >
                    Hủy bỏ
                  </button>

                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-2xl bg-amber-600 hover:bg-amber-700 text-white font-black text-xs cursor-pointer shadow-md flex items-center gap-1.5"
                  >
                    <Check className="w-4 h-4" />
                    <span>{editingQuestion ? 'CẬP NHẬT CÂU HỎI' : 'LƯU VÀO NGÂN HÀNG'}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* ==================== MODAL: CHƠI THỬ / XEM TRƯỚC HỌC SINH TƯƠNG TÁC ==================== */}
        {previewingQuestion && (
          <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-gradient-to-b from-amber-50 via-white to-amber-50 rounded-3xl max-w-xl w-full p-6 border-4 border-amber-300 shadow-2xl space-y-4 my-8 animate-fade-in relative">
              {/* Header */}
              <div className="flex items-center justify-between pb-3 border-b border-amber-200">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-600 text-white flex items-center justify-center text-xl shadow-xs">
                    🎮
                  </div>
                  <div>
                    <h3 className="text-base font-black text-slate-800">
                      CHƠI THỬ CÂU HỎI – XEM TRƯỚC HỌC SINH
                    </h3>
                    <p className="text-[11px] text-amber-900 font-bold">
                      {previewingQuestion.gameName} • Mức {previewingQuestion.level}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setPreviewingQuestion(null);
                    setPreviewSelectedAnswer(null);
                    setPreviewSubmitted(false);
                    setShowPreviewHint(false);
                  }}
                  className="w-8 h-8 rounded-full bg-amber-100 hover:bg-amber-200 text-amber-900 flex items-center justify-center cursor-pointer transition-all"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Question Speech Bubble with Ong Vàng mascot */}
              <div className="bg-white rounded-3xl p-4 border-2 border-amber-200 shadow-xs space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-amber-100 border-2 border-amber-300 flex items-center justify-center text-2xl shrink-0 shadow-inner">
                    🐝
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-black text-amber-900 uppercase tracking-wider">
                        Ong Vàng hỏi bé:
                      </span>
                      <div className="flex items-center gap-2">
                        {/* NÚT NGHE LẠI CÂU HỎI: Màu cam, chữ "NGHE LẠI", 1 biểu tượng loa */}
                        <button
                          type="button"
                          onClick={() => {
                            if (
                              previewingQuestion.gameId === 'tv-1' ||
                              previewingQuestion.gameId === 'tv-2'
                            ) {
                              const isWordMode =
                                previewingQuestion.options.some((o) => o.length > 3) ||
                                previewingQuestion.id.includes('-hk2-');
                              const distinctIY =
                                !isWordMode &&
                                previewingQuestion.options.some((o) => o.toLowerCase() === 'i') &&
                                previewingQuestion.options.some((o) => o.toLowerCase() === 'y');
                              if (isWordMode) {
                                sound.speakPhonicsSound(previewingQuestion.correctAnswer, {
                                  overrideSpeechText:
                                    previewingQuestion.data?.soundToSpeak || previewingQuestion.correctAnswer,
                                  repeat: 2,
                                  pauseMs: 750,
                                });
                              } else {
                                sound.speakPhonicsSound(previewingQuestion.correctAnswer, {
                                  repeat: 2,
                                  pauseMs: 750,
                                  distinctIY,
                                });
                              }
                            } else {
                              sound.replaySpeech(previewingQuestion.prompt);
                            }
                          }}
                          className="px-3.5 py-2 rounded-2xl bg-orange-500 hover:bg-orange-600 active:scale-95 text-white font-black text-xs cursor-pointer flex items-center gap-1.5 transition-all shadow-sm border border-orange-600"
                          title="Bấm để nghe lại câu hỏi"
                        >
                          <Volume2 className="w-4 h-4 text-white shrink-0" />
                          <span>NGHE LẠI</span>
                        </button>

                        {/* NÚT GỢI Ý */}
                        <button
                          type="button"
                          onClick={() => setShowPreviewHint(!showPreviewHint)}
                          className={`px-3 py-2 rounded-2xl font-black text-xs cursor-pointer flex items-center gap-1.5 transition-all shadow-sm border ${
                            showPreviewHint
                              ? 'bg-emerald-600 text-white border-emerald-700'
                              : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border-emerald-300'
                          }`}
                          title="Bấm để xem gợi ý phương pháp suy nghĩ"
                        >
                          <HelpCircle className="w-4 h-4 shrink-0" />
                          <span>GỢI Ý</span>
                        </button>
                      </div>
                    </div>

                    <div className="text-base sm:text-lg font-black text-slate-800 leading-snug">
                      {previewingQuestion.prompt}
                    </div>
                  </div>
                </div>

                {/* Hint reveal - Chỉ hướng dẫn phương pháp suy nghĩ, không tiết lộ kết quả */}
                {showPreviewHint && (
                  <div className="p-3.5 bg-amber-50 rounded-2xl border-2 border-amber-300 text-xs sm:text-sm font-bold text-amber-950 flex items-start gap-2.5 animate-fade-in shadow-xs">
                    <span className="text-lg shrink-0">💡</span>
                    <div className="leading-relaxed">
                      <span className="font-black text-amber-900 block mb-0.5">Ong Vàng gợi ý con:</span>
                      <span>{previewingQuestion.hint}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Universal Interactive Visual Stage (Strictly without any technical spoiler badges) */}
              <div className="w-full">
                <QuestionVisualIllustration
                  question={previewingQuestion}
                  interactive={true}
                  size="lg"
                  showConsistencyBadge={false}
                />
              </div>

              {/* Interactive Options */}
              {previewingQuestion.id === 'shape-1' || previewingQuestion.data?.hasCardOptions ? (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pt-1">
                  {previewingQuestion.options.map((opt, optIdx) => {
                    const letter = String.fromCharCode(65 + optIdx);
                    const isSelected = previewSelectedAnswer === opt;
                    const isCorrect = opt.trim().toLowerCase() === previewingQuestion.correctAnswer.trim().toLowerCase();

                    let cardStyle = 'bg-white hover:bg-amber-50 hover:border-amber-400 text-slate-800 border-2 border-amber-200 shadow-sm';
                    if (previewSubmitted) {
                      if (isCorrect) {
                        cardStyle = 'bg-emerald-50 text-emerald-950 border-3 border-emerald-500 shadow-lg scale-102 ring-4 ring-emerald-200';
                      } else if (isSelected) {
                        cardStyle = 'bg-rose-50 text-rose-950 border-3 border-rose-500 shadow-md ring-2 ring-rose-200';
                      } else {
                        cardStyle = 'bg-slate-50 text-slate-400 border border-slate-200 opacity-60';
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={previewSubmitted}
                        onClick={() => handlePreviewSelectAnswer(opt)}
                        className={`p-3.5 sm:p-4 rounded-3xl flex flex-col items-center justify-between gap-3 min-h-[175px] sm:min-h-[195px] cursor-pointer transition-all active:scale-95 ${cardStyle}`}
                      >
                        {/* Header: Letter Badge & Status Indicator */}
                        <div className="w-full flex items-center justify-between">
                          <span
                            className={`w-7 h-7 sm:w-8 sm:h-8 rounded-xl flex items-center justify-center text-xs sm:text-sm font-black shrink-0 ${
                              previewSubmitted && isCorrect
                                ? 'bg-emerald-600 text-white'
                                : previewSubmitted && isSelected
                                ? 'bg-rose-600 text-white'
                                : 'bg-amber-100 text-amber-900 border border-amber-200'
                            }`}
                          >
                            {letter}
                          </span>
                          {previewSubmitted && isCorrect && (
                            <span className="text-emerald-600 font-black text-xs">✓ Đúng</span>
                          )}
                          {previewSubmitted && isSelected && !isCorrect && (
                            <span className="text-rose-600 font-black text-xs">✗ Sai</span>
                          )}
                        </div>

                        {/* Large 3D Illustration */}
                        <div className="flex-1 flex items-center justify-center py-1">
                          {renderShapeVisualForOption(opt, optIdx, 'w-20 h-20 sm:w-24 sm:h-24')}
                        </div>

                        {/* Name of Object */}
                        <span className="text-sm sm:text-base font-black tracking-wide text-center leading-tight">
                          {opt}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {previewingQuestion.options.map((opt, optIdx) => {
                    const letter = String.fromCharCode(65 + optIdx);
                    const isSelected = previewSelectedAnswer === opt;
                    const isCorrect = opt.trim().toLowerCase() === previewingQuestion.correctAnswer.trim().toLowerCase();

                    let buttonStyle = 'bg-white hover:bg-amber-50 text-slate-800 border-2 border-amber-200';
                    if (previewSubmitted) {
                      if (isCorrect) {
                        buttonStyle = 'bg-emerald-50 text-emerald-950 border-3 border-emerald-500 shadow-md';
                      } else if (isSelected) {
                        buttonStyle = 'bg-rose-50 text-rose-950 border-3 border-rose-500 shadow-md';
                      } else {
                        buttonStyle = 'bg-slate-100 text-slate-400 border border-slate-200 opacity-60';
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={previewSubmitted}
                        onClick={() => handlePreviewSelectAnswer(opt)}
                        className={`p-3.5 sm:p-4 min-h-[58px] sm:min-h-[66px] rounded-2xl font-black text-base flex items-center justify-between gap-3 cursor-pointer transition-all active:scale-98 ${buttonStyle}`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-black shrink-0 ${
                              previewSubmitted && isCorrect
                                ? 'bg-emerald-600 text-white'
                                : previewSubmitted && isSelected
                                ? 'bg-rose-600 text-white'
                                : 'bg-amber-100 text-amber-900'
                            }`}
                          >
                            {letter}
                          </span>
                          <span className="text-lg sm:text-xl font-black tracking-wide">{opt}</span>
                        </div>

                        {previewSubmitted && isCorrect && (
                          <Check className="w-5 h-5 text-emerald-600 shrink-0" />
                        )}
                        {previewSubmitted && isSelected && !isCorrect && (
                          <X className="w-5 h-5 text-rose-600 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Feedback Banner upon submission */}
              {previewSubmitted && (
                <div
                  className={`p-4 sm:p-5 rounded-3xl border-3 space-y-3 animate-fade-in ${
                    previewSelectedAnswer?.trim().toLowerCase() === previewingQuestion.correctAnswer.trim().toLowerCase()
                      ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                      : 'bg-rose-50 border-rose-300 text-rose-950'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="font-black text-sm sm:text-base flex items-center gap-2">
                      <span className="text-xl">
                        {previewSelectedAnswer?.trim().toLowerCase() === previewingQuestion.correctAnswer.trim().toLowerCase()
                          ? '🎉 Đúng rồi! Xuất sắc!'
                          : '💡 Bé hãy quan sát lại nhé!'}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {/* NÚT NGHE GIẢI THÍCH: Màu xanh lá, chữ "NGHE GIẢI THÍCH", 1 biểu tượng loa */}
                      {previewSelectedAnswer?.trim().toLowerCase() === previewingQuestion.correctAnswer.trim().toLowerCase() && (
                        <button
                          type="button"
                          onClick={() => {
                            const text =
                              previewingQuestion.explanation ||
                              `Đúng rồi! Đáp án chính xác là ${previewingQuestion.correctAnswer}.`;
                            sound.replaySpeech(text);
                          }}
                          className="py-2 px-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-black text-xs flex items-center gap-1.5 shadow-md transition-all cursor-pointer border-2 border-emerald-700"
                          title="Bấm để nghe lời giải thích chi tiết"
                        >
                          <Volume2 className="w-4 h-4 text-white shrink-0" />
                          <span>NGHE GIẢI THÍCH</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => {
                          setPreviewSelectedAnswer(null);
                          setPreviewSubmitted(false);
                          setShowPreviewHint(false);
                        }}
                        className="px-3.5 py-2 rounded-2xl bg-white text-slate-800 font-bold text-xs border border-slate-300 hover:bg-slate-50 cursor-pointer shadow-xs flex items-center gap-1 active:scale-95"
                      >
                        🔄 Thử lại
                      </button>
                    </div>
                  </div>

                  {/* Lời giải thích khi trả lời đúng hoặc lời hướng dẫn khi trả lời sai */}
                  {previewSelectedAnswer?.trim().toLowerCase() === previewingQuestion.correctAnswer.trim().toLowerCase() ? (
                    <div className="bg-white/90 rounded-2xl p-3 sm:p-4 border border-emerald-200">
                      <p className="text-xs sm:text-sm font-bold text-emerald-900 leading-relaxed">
                        💡 <strong>Lời giải thích:</strong> {previewingQuestion.explanation || `Đáp án chính xác là: ${previewingQuestion.correctAnswer}.`}
                      </p>
                    </div>
                  ) : (
                    <div className="bg-white/90 rounded-2xl p-3 sm:p-4 border border-rose-200">
                      <p className="text-xs sm:text-sm font-semibold text-rose-900 leading-relaxed">
                        {previewingQuestion.hint
                          ? previewingQuestion.hint
                          : 'Chưa chính xác rồi bé ơi! Con hãy bấm nút GỢI Ý ở trên để đọc kỹ hướng dẫn suy nghĩ và bấm Thử lại nhé!'}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Bottom footer button */}
              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setPreviewingQuestion(null);
                    setPreviewSelectedAnswer(null);
                    setPreviewSubmitted(false);
                    setShowPreviewHint(false);
                  }}
                  className="px-5 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-900 text-white font-black text-xs cursor-pointer"
                >
                  Đóng xem thử
                </button>
              </div>
            </div>
          </div>
        )}
        {/* Full Question Bank Consistency Audit Modal */}
        {showAuditModal && auditReport && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in overflow-y-auto">
            <div className="bg-white rounded-3xl p-6 sm:p-7 max-w-2xl w-full border-3 border-amber-300 shadow-2xl space-y-5 my-8 max-h-[90vh] flex flex-col">
              {/* Header */}
              <div className="flex items-center justify-between pb-3 border-b border-amber-200 shrink-0">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-2xl bg-amber-500 text-white flex items-center justify-center text-xl shadow-sm">
                    🔍
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-black text-slate-800">
                      Rà soát tính nhất quán Ngân hàng câu hỏi
                    </h3>
                    <p className="text-xs text-slate-500 font-semibold">
                      Kiểm tra hình ảnh minh họa, số lượng đối tượng, câu hỏi và đáp án
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAuditModal(false)}
                  className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center cursor-pointer transition-all"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Stats Overview */}
              <div className="grid grid-cols-3 gap-3 shrink-0">
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-center">
                  <div className="text-2xl font-black text-slate-800">{auditReport.total}</div>
                  <div className="text-[11px] font-bold text-slate-500 uppercase">Tổng câu rà soát</div>
                </div>
                <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-center">
                  <div className="text-2xl font-black text-emerald-600">{auditReport.validCount}</div>
                  <div className="text-[11px] font-bold text-emerald-700 uppercase">✓ Chuẩn xác 100%</div>
                </div>
                <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-center">
                  <div className="text-2xl font-black text-rose-600">{auditReport.needsReviewCount}</div>
                  <div className="text-[11px] font-bold text-rose-700 uppercase">⚠️ Cần kiểm tra</div>
                </div>
              </div>

              {/* Result Body */}
              <div className="overflow-y-auto space-y-3 flex-1 pr-1">
                {auditReport.needsReviewCount === 0 ? (
                  <div className="p-6 rounded-3xl bg-emerald-50/80 border-2 border-emerald-300 text-center space-y-3">
                    <div className="w-14 h-14 rounded-2xl bg-emerald-500 text-white flex items-center justify-center text-3xl mx-auto shadow-md">
                      ✓
                    </div>
                    <div className="text-base font-black text-emerald-950">
                      Toàn bộ {ALL_GAMES.length} trò chơi đạt chuẩn nhất quán tuyệt đối!
                    </div>
                    <p className="text-xs text-emerald-800 font-semibold leading-relaxed max-w-md mx-auto">
                      Hệ thống đã xác minh hình ảnh minh họa khớp 100% với số lượng thực tế (câu 3 chú ong hiển thị đúng 3 chú ong, 5 quả táo hiển thị 5 quả táo, 0 đối tượng hiển thị vườn hoa trống, bài so sánh hiển thị đủ 2 nhóm đồ vật). Tất cả đều sẵn sàng cho học sinh lớp 1 tự học.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="text-xs font-black text-rose-900 flex items-center gap-1.5">
                      <AlertCircle className="w-4 h-4 text-rose-600" />
                      <span>Danh sách các câu hỏi bị hệ thống cảnh báo (Đã tạm dừng hiển thị với học sinh):</span>
                    </div>

                    {auditReport.flaggedQuestions.map((fq) => (
                      <div
                        key={fq.id}
                        className="p-3.5 rounded-2xl bg-rose-50/70 border-2 border-rose-200 space-y-2 text-xs"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[10px] text-slate-500 font-bold">ID: {fq.id} • Trò: {fq.gameId}</span>
                          <span className="px-2 py-0.5 rounded-full bg-rose-200 text-rose-900 font-black text-[10px]">CẦN DUYỆT LẠI</span>
                        </div>
                        <div className="font-bold text-slate-800">{fq.prompt}</div>
                        <div className="text-rose-700 font-semibold bg-white p-2 rounded-xl border border-rose-200">
                          {fq.validationNotes || 'Phát hiện số lượng hình ảnh không khớp nội dung hoặc đáp án.'}
                        </div>
                        <div className="flex items-center justify-between pt-1">
                          <span className="text-[11px] font-bold text-slate-600">Đáp án hiện tại: <b className="text-emerald-700">{fq.correctAnswer}</b></span>
                          <button
                            type="button"
                            onClick={() => {
                              setShowAuditModal(false);
                              handleOpenEditQuestion(fq);
                            }}
                            className="px-3 py-1 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs cursor-pointer"
                          >
                            Chỉnh sửa ngay
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between shrink-0">
                <span className="text-xs text-slate-500 font-semibold">
                  Tự động rà soát theo tiêu chuẩn GDPT 2018 Lớp 1
                </span>
                <button
                  type="button"
                  onClick={() => setShowAuditModal(false)}
                  className="px-5 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-900 text-white font-black text-xs cursor-pointer"
                >
                  Đóng
                </button>
              </div>
            </div>
          </div>
        )}
        {/* ==================== TAB HỒ SƠ HỌC SINH (QUẢN LÝ & ĐỐI CHIẾU SAO CŨ) ==================== */}
        {activeTab === 'students' && (
          <TeacherStudentsTab
            currentTeacher={currentTeacher}
            allSchools={allSchools}
            allClasses={allClasses}
          />
        )}

        {/* ==================== TAB 6: KIỂM TRA PHÁT ÂM (CHỈ DÀNH CHO GIÁO VIÊN) ==================== */}
        {activeTab === 'pronunciation' && (
          <TeacherPronunciationAuditPanel teacherName={currentTeacher.fullName} />
        )}

        {/* ==================== TAB 7: KIỂM ĐỊNH HỌC LIỆU (CHỈ NGƯỜI CÓ QUYỀN QUẢN LÝ HỌC LIỆU) ==================== */}
        {activeTab === 'content_audit' && canAccessContentAudit(currentTeacher) && (
          <TeacherContentAuditPanel
            currentTeacher={currentTeacher}
            onOpenPronunciationTab={() => setActiveTab('pronunciation')}
          />
        )}
      </main>
    </div>
  );
};

