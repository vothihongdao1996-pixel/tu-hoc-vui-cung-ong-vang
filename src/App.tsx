import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  BookOpen,
  Calculator,
  Compass,
  Trophy,
  Award,
  ChevronRight,
  ArrowLeft,
  Star,
  CheckCircle2,
  Users,
  Heart,
  Volume2,
  HelpCircle,
  Play,
  RotateCcw,
  User,
  Calendar,
} from 'lucide-react';
import {
  Subject,
  Semester,
  GameMode,
  DifficultyLevel,
  StudentProfile,
  AuthorInfo,
  GameDefinition,
  AssignmentItem,
  WeekFilterConfig,
  WeekFilterMode,
} from './types';
import {
  ALL_GAMES,
  isGameInSemester,
  getGamesForSubjectAndSemester,
  getGameDisplayNumberForSemester,
  getGameLevelForSemester,
  getSemesterLabel,
  getSemesterWeeksText,
} from './data/curriculum';
import { inferSemesterForAssignment } from './utils/semesterClassifier';
import {
  getApprovedQuestionsForGame,
  getApprovedWeekMapForGame,
  hydrateQuestionBankFromFirestore,
} from './utils/questionBank';
import {
  HK1_WEEKS,
  HK2_WEEKS,
  formatWeeksRangeLabel,
  getWeekFilterSessionKey,
  getWeekFilterSummaryLabel,
  getWeekModeLabel,
  isWeekFilterActive,
} from './utils/weekFilter';
import { getVnHk1WeekSyllabus } from './data/vnHk1WeeklySyllabus';
import { getVnHk2WeekSyllabus } from './data/vnHk2WeeklySyllabus';
import { getMathHk1WeekSyllabus } from './data/mathHk1WeeklySyllabus';
import { getMathHk2WeekSyllabus } from './data/mathHk2WeeklySyllabus';
import {
  getCurrentStudent,
  saveCurrentStudent,
  getAuthorInfo,
  fetchOnlineAuthorInfo,
  applyFontToDOM,
  getSavedFontData,
  getPendingAssignmentCountForStudent,
  fetchOnlineAssignments,
  fetchOnlineSubmissions,
  fetchOnlineGameResults,
  hydrateStudentCloudSession,
  syncPendingGameResults,
  ASSIGNMENTS_UPDATED_EVENT,
  STUDENT_PROFILE_UPDATED_EVENT,
} from './utils/storage';
import { subscribeStudentAuthState } from './utils/firebaseAuth';
import { subscribeStudentProfileInFirestore } from './utils/firestoreStore';
import { syncStudentAdaptiveFromCloud } from './utils/smartVnHk1Selector';
import { sound } from './utils/sound';
import { Navbar } from './components/Navbar';
import { HomeGardenView } from './components/HomeGardenView';
import { SemesterGardenView } from './components/SemesterGardenView';
import { GameCatalogHeader } from './components/GameCatalogHeader';
import { OngVang } from './components/OngVang';
import { GameCard } from './components/GameCard';
import { StudentProfileModal } from './components/StudentProfileModal';
import { AuthorModal } from './components/AuthorModal';
import { TeacherDashboard } from './components/TeacherDashboard';
import { AiQuestionGeneratorModal } from './components/AiQuestionGeneratorModal';
import { FontManagerModal } from './components/FontManagerModal';
import { CertificateModal } from './components/CertificateModal';
import { GuideModal } from './components/GuideModal';
import { TeacherPortalPage } from './components/TeacherPortalPage';
import { StudentAssignmentsModal } from './components/StudentAssignmentsModal';
import { VietnameseWeekSelector } from './components/VietnameseWeekSelector';

// Phase 1 Playable Game Components
import { MathGame1_DemSo } from './games/MathGame1_DemSo';
import { MathGame2_SoSanh } from './games/MathGame2_SoSanh';
import { MathGame3_PhepCong } from './games/MathGame3_PhepCong';
import { VietnameseGame1_ChuCai } from './games/VietnameseGame1_ChuCai';
import { VietnameseGame2_GhepVan } from './games/VietnameseGame2_GhepVan';
import { VietnameseGame3_GhepTu } from './games/VietnameseGame3_GhepTu';
import { InteractiveMathSuite } from './games/InteractiveMathSuite';
import { InteractiveVietnameseSuite } from './games/InteractiveVietnameseSuite';
import { AppliedVietnameseHK1Suite } from './games/AppliedVietnameseHK1Suite';

const APPLIED_VN_HK1_IDS = new Set([
  'tv-21',
  'tv-22',
  'tv-23',
  'tv-24',
  'tv-25',
  'tv-26',
  'tv-27',
]);

type AppScreen =
  | 'welcome'
  | 'subject_doors'
  | 'semester_select'
  | 'game_catalog'
  | 'game_week_select'
  | 'game_play';

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return window.location.pathname;
    }
    return '/';
  });

  const [currentScreen, setCurrentScreen] = useState<AppScreen>('welcome');
  const [student, setStudent] = useState<StudentProfile | null>(null);
  const [author, setAuthor] = useState<AuthorInfo>(getAuthorInfo());

  // Listen to browser Back/Forward navigation
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (path: string) => {
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', path);
    }
    setCurrentPath(path);
  };

  // Game selection state
  const [selectedSubject, setSelectedSubject] = useState<Subject>('math');
  const [selectedSemester, setSelectedSemester] = useState<Semester>('hk1');
  const [selectedGame, setSelectedGame] = useState<GameDefinition | null>(null);
  const [gameMode, setGameMode] = useState<GameMode>('practice');
  const [selectedLevelFilter, setSelectedLevelFilter] = useState<'all' | DifficultyLevel>('all');
  const [selectedGroupFilter, setSelectedGroupFilter] = useState<string>('all');
  const [selectedWeekFilter, setSelectedWeekFilter] = useState<WeekFilterConfig>({
    mode: 'all_semester',
    completedWeek: 1,
  });
  /** Theo dõi học sinh đã chủ động chọn tuần học chưa (không mặc định chọn tuần 18) */
  const [hasPickedGlobalWeek, setHasPickedGlobalWeek] = useState<boolean>(false);

  // Modal states
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isAuthorModalOpen, setIsAuthorModalOpen] = useState(false);
  const [isTeacherDashboardOpen, setIsTeacherDashboardOpen] = useState(false);
  const [isAiGeneratorOpen, setIsAiGeneratorOpen] = useState(false);
  const [isFontManagerOpen, setIsFontManagerOpen] = useState(false);
  const [isCertificateOpen, setIsCertificateOpen] = useState(false);
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [isAssignmentsModalOpen, setIsAssignmentsModalOpen] = useState(false);
  const [currentAssignment, setCurrentAssignment] = useState<AssignmentItem | null>(null);
  const [assignmentSyncTick, setAssignmentSyncTick] = useState(0);
  const [ttsStatus, setTtsStatus] = useState<{ text: string; progress: number | null } | null>(null);

  useEffect(() => {
    let dismissTimer: number | undefined;
    const handleTtsStatus = (event: Event) => {
      const detail = (event as CustomEvent<{ text?: string; progress?: number | null }>).detail;
      if (!detail?.text) return;
      const text = detail.text
        .replace('Downloading model', 'Đang tải giọng đọc tiếng Việt')
        .replace('Initializing WASM session (1 thread)...', 'Đang khởi động giọng đọc trên thiết bị…')
        .replace('Warming up WASM JIT...', 'Đang chuẩn bị giọng đọc…')
        .replace('Loading cached model...', 'Đang mở giọng đọc đã lưu trên máy…')
        .replace('Fetching model from Hugging Face...', 'Đang tải mô hình giọng đọc…');
      setTtsStatus({ text, progress: detail.progress ?? null });
      if (dismissTimer) window.clearTimeout(dismissTimer);
      if (/sẵn sàng|chưa sẵn sàng|không tải được|quá thời gian/i.test(text)) {
        dismissTimer = window.setTimeout(() => setTtsStatus(null), 5000);
      }
    };
    window.addEventListener('ongvang-tts-status', handleTtsStatus);
    return () => {
      window.removeEventListener('ongvang-tts-status', handleTtsStatus);
      if (dismissTimer) window.clearTimeout(dismissTimer);
    };
  }, []);

  // Initialize saved profile, custom font, cloud author info, question overrides, and persistent student auth session
  useEffect(() => {
    let active = true;
    const saved = getCurrentStudent();
    if (saved) {
      setStudent(saved);
    }
    const savedFont = getSavedFontData();
    if (savedFont) {
      applyFontToDOM(savedFont);
    }

    // Hydrate public author metadata and question bank overrides from Firestore (safe offline fallback)
    fetchOnlineAuthorInfo()
      .then((cloudAuthor) => {
        if (active && cloudAuthor) setAuthor(cloudAuthor);
      })
      .catch(() => {});
    hydrateQuestionBankFromFirestore().catch(() => {});

    // Keep React student state synchronized whenever GameContainer or offline sync updates stars/completedGames
    const handleStudentUpdated = () => {
      if (!active) return;
      setStudent(getCurrentStudent());
    };
    window.addEventListener(STUDENT_PROFILE_UPDATED_EVENT, handleStudentUpdated);

    // Persistent Firebase Auth student session: auto-hydrate + real-time official star sync
    let unsubscribeProfileSnapshot: (() => void) | null = null;
    const unsubscribeAuth = subscribeStudentAuthState((fbUser) => {
      if (!active) return;
      if (unsubscribeProfileSnapshot) {
        unsubscribeProfileSnapshot();
        unsubscribeProfileSnapshot = null;
      }
      if (fbUser?.uid) {
        const activeUid = fbUser.uid;
        hydrateStudentCloudSession(activeUid)
          .then((cloudProfile) => {
            if (!active || !cloudProfile) return;
            setStudent(cloudProfile);
            syncStudentAdaptiveFromCloud(activeUid, cloudProfile.id).catch(() => {});
          })
          .catch(() => {});

        // Live listener on students/{authUid} so official Firestore-confirmed stars sync immediately
        unsubscribeProfileSnapshot = subscribeStudentProfileInFirestore(
          activeUid,
          (liveProfile) => {
            if (!active) return;
            saveCurrentStudent(liveProfile);
            setStudent(liveProfile);
          }
        );
      } else {
        // Still flush any unauthenticated pending queue items if online
        syncPendingGameResults().catch(() => {});
      }
    });

    return () => {
      active = false;
      if (unsubscribeProfileSnapshot) {
        unsubscribeProfileSnapshot();
        unsubscribeProfileSnapshot = null;
      }
      window.removeEventListener(STUDENT_PROFILE_UPDATED_EVENT, handleStudentUpdated);
      unsubscribeAuth();
    };
  }, []);

  // Always start at top when opening homepage, switching views, or opening a game
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
  }, [currentScreen, selectedGame?.id]);

  // Sync assignments & completion submissions from server on load/profile change/window focus
  useEffect(() => {
    if (!student) return;
    let active = true;
    const syncStudentAssignments = () => {
      Promise.all([
        fetchOnlineAssignments({
          schoolId: student.schoolId,
          classId: student.classId,
          schoolName: student.schoolName,
          className: student.className,
        }),
        fetchOnlineSubmissions({
          studentId: student.id,
          schoolId: student.schoolId,
          classId: student.classId,
          schoolName: student.schoolName,
          className: student.className,
        }),
        fetchOnlineGameResults({
          studentId: student.id,
          schoolId: student.schoolId,
          classId: student.classId,
          className: student.className,
          mode: 'assignment',
        }),
      ])
        .then(() => {
          if (active) setAssignmentSyncTick((t) => t + 1);
        })
        .catch(() => {});
    };

    syncStudentAssignments();

    const handleLocalUpdate = () => {
      if (active) setAssignmentSyncTick((t) => t + 1);
    };
    const handleFocus = () => {
      syncStudentAssignments();
    };

    window.addEventListener(ASSIGNMENTS_UPDATED_EVENT, handleLocalUpdate);
    window.addEventListener('storage', handleLocalUpdate);
    window.addEventListener('focus', handleFocus);
    return () => {
      active = false;
      window.removeEventListener(ASSIGNMENTS_UPDATED_EVENT, handleLocalUpdate);
      window.removeEventListener('storage', handleLocalUpdate);
      window.removeEventListener('focus', handleFocus);
    };
  }, [student?.id, student?.schoolId, student?.classId, student?.schoolName, student?.className]);

  void assignmentSyncTick;
  // Huy hiệu số trên nút BÀI CÔ GIAO chỉ đếm số bài học sinh còn phải hoàn thành
  const activeAssignmentCount = student ? getPendingAssignmentCountForStudent(student) : 0;

  const handlePlayAssignment = (assignment: AssignmentItem) => {
    const game = ALL_GAMES.find((g) => g.id === assignment.gameId);
    if (game) {
      sound.playPop();
      setSelectedSubject(assignment.subject);
      setSelectedSemester(inferSemesterForAssignment(assignment));
      setSelectedGame(game);
      setGameMode('assignment');
      setCurrentAssignment(assignment);
      setCurrentScreen('game_play');
    }
  };

  // Direct Teacher Portal Routing: /giao-vien
  if (currentPath.startsWith('/giao-vien') || currentPath.startsWith('/teacher')) {
    return <TeacherPortalPage onNavigateToStudent={() => navigateTo('/')} />;
  }

  const handleStartLearning = () => {
    sound.playPop();
    setCurrentAssignment(null);
    if (gameMode === 'assignment') setGameMode('practice');
    if (!student) {
      setIsProfileModalOpen(true);
    } else {
      setCurrentScreen('subject_doors');
      sound.speakVietnamese('Chào mừng bạn đến với hai cánh cửa kỳ diệu: Toán Học và Tiếng Việt!');
    }
  };

  const handleSelectSubject = (subj: Subject) => {
    sound.playPop();
    setCurrentAssignment(null);
    if (gameMode === 'assignment') setGameMode('practice');
    setSelectedSubject(subj);
    setSelectedGroupFilter('all');
    setSelectedLevelFilter('all');
    setSelectedWeekFilter((prev) => ({ ...prev, mode: 'all_semester' }));
    setCurrentScreen('semester_select');
    if (subj === 'math') {
      sound.speakVietnamese('Chào mừng bạn đến với Thế giới Toán học! Bé hãy chọn Học kì 1 hoặc Học kì 2 nhé!');
    } else {
      sound.speakVietnamese('Chào mừng bạn đến với Thế giới Tiếng Việt! Bé hãy chọn Học kì 1 hoặc Học kì 2 nhé!');
    }
  };

  const handleSelectSemester = (sem: Semester) => {
    sound.playPop();
    setCurrentAssignment(null);
    if (gameMode === 'assignment') setGameMode('practice');
    setSelectedSemester(sem);
    setSelectedGroupFilter('all');
    setSelectedLevelFilter('all');
    setHasPickedGlobalWeek(false);
    setSelectedWeekFilter({
      mode: 'all_semester',
      completedWeek: sem === 'hk2' ? 19 : 1,
    });
    setCurrentScreen('game_catalog');
    const subjectLabel = selectedSubject === 'math' ? 'Toán học' : 'Tiếng Việt';
    const semLabel = sem === 'hk1' ? 'Học kì 1' : 'Học kì 2';
    sound.speakVietnamese(`Cùng Ong Vàng khám phá các trò chơi ${subjectLabel} ${semLabel} nhé!`);
  };

  const handleStartGame = (game: GameDefinition) => {
    if (!game.isAvailableInPhase1) return;
    sound.playPop();
    // Launching directly from catalog is always Free Play (practice/test), never an assigned task
    setCurrentAssignment(null);
    if (gameMode === 'assignment') {
      setGameMode('practice');
    }
    setSelectedGame(game);
    // Toàn bộ trò chơi Tiếng Việt và Toán (cả HK I & HK II) đều đi qua màn hình chọn tuần học thống nhất
    if (
      (game.subject === 'vietnamese' || game.subject === 'math') &&
      (selectedSemester === 'hk1' || selectedSemester === 'hk2')
    ) {
      setCurrentScreen('game_week_select');
    } else {
      setCurrentScreen('game_play');
    }
  };

  const handleConfirmWeekAndStartPlay = (config: WeekFilterConfig) => {
    setSelectedWeekFilter(config);
    setHasPickedGlobalWeek(true);
    setCurrentScreen('game_play');
  };

  const handleChangeWeekFromPlay = () => {
    if (!selectedGame || gameMode === 'assignment') return;
    sound.playPop();
    setCurrentScreen('game_week_select');
  };

  const handleBackToMenu = () => {
    sound.playPop();
    setSelectedGame(null);
    setCurrentAssignment(null);
    if (gameMode === 'assignment') {
      setGameMode('practice');
    }
    setCurrentScreen('game_catalog');
  };

  // Verified dynamic game counts from curriculum (25 Math + 27 Vietnamese = 52 total)
  const mathGameCount = ALL_GAMES.filter((g) => g.subject === 'math').length;
  const vietnameseGameCount = ALL_GAMES.filter((g) => g.subject === 'vietnamese').length;
  const mathGroupCount = new Set(ALL_GAMES.filter((g) => g.subject === 'math').map((g) => g.groupName)).size;
  const vietnameseGroupCount = new Set(ALL_GAMES.filter((g) => g.subject === 'vietnamese').map((g) => g.groupName)).size;
  const totalGameCount = ALL_GAMES.length;

  // Games in the selected subject (across whole year & per semester, ordered by curriculum progression)
  const allGamesForSelectedSubject = ALL_GAMES.filter((g) => g.subject === selectedSubject);
  const hk1GamesForSubject = getGamesForSubjectAndSemester(selectedSubject, 'hk1');
  const hk2GamesForSubject = getGamesForSubjectAndSemester(selectedSubject, 'hk2');
  const sharedGamesForSubject = allGamesForSelectedSubject.filter(
    (g) => isGameInSemester(g, 'hk1') && isGameInSemester(g, 'hk2')
  );

  // Ordered games in the selected semester (display numbers #1..#N are anchored to this full semester list)
  const currentSubjectGames = getGamesForSubjectAndSemester(selectedSubject, selectedSemester);
  const semesterGroupSet = new Set(currentSubjectGames.map((g) => g.groupName));
  const availableGroups = Array.from(
    new Set(allGamesForSelectedSubject.map((g) => g.groupName))
  ).filter((group) => semesterGroupSet.has(group));
  const semesterDisplayNumberMap = new Map<string, number>();
  currentSubjectGames.forEach((g, idx) => semesterDisplayNumberMap.set(g.id, idx + 1));

  // Bộ lọc tuần học thống nhất cho Tiếng Việt và Toán (cả HK I Tuần 1–18 & HK II Tuần 19–35)
  const isVnWeeklyCatalog =
    (selectedSubject === 'vietnamese' || selectedSubject === 'math') &&
    (selectedSemester === 'hk1' || selectedSemester === 'hk2');
  const catalogWeeksList = selectedSemester === 'hk2' ? HK2_WEEKS : HK1_WEEKS;
  const catalogMinWeek = selectedSemester === 'hk2' ? 19 : 1;
  const catalogMaxWeek = selectedSemester === 'hk2' ? 35 : 18;
  const catalogSemesterLabel = selectedSemester === 'hk2' ? 'Học kì II' : 'Học kì I';
  const isCatalogWeekFilterOn =
    isVnWeeklyCatalog && hasPickedGlobalWeek && isWeekFilterActive(selectedWeekFilter);
  const weekQuestionCountMap = new Map<string, number>();
  const totalBankCountMap = new Map<string, number>();
  const availableWeeksLabelMap = new Map<string, string>();
  if (isVnWeeklyCatalog) {
    for (const g of currentSubjectGames) {
      const allSem = getApprovedQuestionsForGame(g.id, selectedSemester);
      totalBankCountMap.set(g.id, allSem.length);
      const weeksPresent = Array.from(
        getApprovedWeekMapForGame(g.id, selectedSemester).values()
      ).filter((w) => w >= catalogMinWeek && w <= catalogMaxWeek);
      availableWeeksLabelMap.set(g.id, formatWeeksRangeLabel(weeksPresent));
      weekQuestionCountMap.set(
        g.id,
        isCatalogWeekFilterOn
          ? getApprovedQuestionsForGame(g.id, selectedSemester, selectedWeekFilter).length
          : allSem.length
      );
    }
  }
  const weekScopedGames = isCatalogWeekFilterOn
    ? currentSubjectGames.filter((g) => (weekQuestionCountMap.get(g.id) || 0) > 0)
    : currentSubjectGames;
  const totalMatchingWeekQuestions = isVnWeeklyCatalog
    ? Array.from(weekQuestionCountMap.values()).reduce((sum, n) => sum + n, 0)
    : 0;
  const selectedWeekSyllabus =
    isVnWeeklyCatalog && hasPickedGlobalWeek
      ? selectedSubject === 'math'
        ? selectedSemester === 'hk2'
          ? getMathHk2WeekSyllabus(selectedWeekFilter.completedWeek)
          : getMathHk1WeekSyllabus(selectedWeekFilter.completedWeek)
        : selectedSemester === 'hk2'
        ? getVnHk2WeekSyllabus(selectedWeekFilter.completedWeek)
        : getVnHk1WeekSyllabus(selectedWeekFilter.completedWeek)
      : undefined;

  const levelCountsInCatalog = {
    1: weekScopedGames.filter((g) => getGameLevelForSemester(g, selectedSemester) === 1).length,
    2: weekScopedGames.filter((g) => getGameLevelForSemester(g, selectedSemester) === 2).length,
    3: weekScopedGames.filter((g) => getGameLevelForSemester(g, selectedSemester) === 3).length,
  };

  const filteredGames = weekScopedGames.filter((g) => {
    if (selectedGroupFilter !== 'all' && g.groupName !== selectedGroupFilter) return false;
    if (selectedLevelFilter !== 'all' && getGameLevelForSemester(g, selectedSemester) !== selectedLevelFilter) {
      return false;
    }
    return true;
  });

  const effectivePlaySemester: Semester =
    gameMode === 'assignment' && currentAssignment
      ? inferSemesterForAssignment(currentAssignment)
      : selectedSemester;
  const isFreePlayVnWeekly =
    gameMode !== 'assignment' &&
    (selectedGame?.subject === 'vietnamese' || selectedGame?.subject === 'math') &&
    (effectivePlaySemester === 'hk1' || effectivePlaySemester === 'hk2');
  const effectivePlayWeekFilter: WeekFilterConfig | null = isFreePlayVnWeekly
    ? selectedWeekFilter
    : null;
  const effectivePlayWeekKey = getWeekFilterSessionKey(effectivePlayWeekFilter, effectivePlaySemester);
  const effectivePlayLevel: DifficultyLevel =
    selectedGame
      ? gameMode === 'assignment' && currentAssignment
        ? currentAssignment.level
        : getGameLevelForSemester(selectedGame, effectivePlaySemester)
      : 1;

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF7] text-slate-800">
      {/* Universal Top Header */}
      <Navbar
        student={student}
        author={author}
        onOpenProfile={() => setIsProfileModalOpen(true)}
        onOpenAuthor={() => setIsAuthorModalOpen(true)}
        onOpenTeacher={() => setIsTeacherDashboardOpen(true)}
        onOpenCertificate={() => {
          if (!student) {
            setIsProfileModalOpen(true);
          } else {
            setIsCertificateOpen(true);
          }
        }}
        onGoHome={() => {
          setCurrentAssignment(null);
          if (gameMode === 'assignment') setGameMode('practice');
          setCurrentScreen('welcome');
          if (typeof window !== 'undefined') {
            window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
          }
        }}
        onOpenAssignments={() => {
          if (!student) {
            setIsProfileModalOpen(true);
          } else {
            setIsAssignmentsModalOpen(true);
          }
        }}
        activeAssignmentCount={activeAssignmentCount}
        onNavigateToTeacherPortal={() => navigateTo('/giao-vien')}
      />

      {ttsStatus && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-4 top-[76px] z-[90] w-[min(22rem,calc(100vw-2rem))] rounded-2xl border border-amber-200 bg-white/95 px-4 py-3 shadow-xl backdrop-blur"
        >
          <p className="text-sm font-bold text-amber-950">{ttsStatus.text}</p>
          {ttsStatus.progress !== null && ttsStatus.progress < 1 && (
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-amber-100">
              <div
                className="h-full rounded-full bg-amber-500 transition-[width]"
                style={{ width: `${Math.max(2, Math.min(100, ttsStatus.progress * 100))}%` }}
              />
            </div>
          )}
          {ttsStatus.text.includes('Đang tải') && (
            <p className="mt-1 text-xs text-slate-600">Chỉ tải mô hình lần đầu; câu nói được xử lý ngay trên máy.</p>
          )}
        </div>
      )}

      {/* Main App Content Viewport */}
      <main className="relative z-0 grow max-w-7xl w-full mx-auto px-3.5 sm:px-6 lg:px-8 pt-5 pb-6 sm:pt-7 sm:pb-8 flex flex-col">
        {/* ======================= VIEW 1: TRANG CHÀO MỪNG (WELCOME - KHU VƯỜN TRI THỨC) ======================= */}
        {currentScreen === 'welcome' && (
          <HomeGardenView
            student={student}
            totalGameCount={totalGameCount}
            mathGameCount={mathGameCount}
            vietnameseGameCount={vietnameseGameCount}
            activeAssignmentCount={activeAssignmentCount}
            onSelectSubject={handleSelectSubject}
            onOpenGuide={() => setIsGuideOpen(true)}
            onOpenAssignments={() => {
              if (!student) {
                setIsProfileModalOpen(true);
              } else {
                setIsAssignmentsModalOpen(true);
              }
            }}
            onOpenProfile={() => setIsProfileModalOpen(true)}
            onOpenCertificate={() => setIsCertificateOpen(true)}
            onNavigateToTeacherPortal={() => navigateTo('/giao-vien')}
          />
        )}

        {/* ======================= VIEW 2: HAI CÁNH CỬA MÔN HỌC (SUBJECT DOORS) ======================= */}
        {currentScreen === 'subject_doors' && (
          <div className="space-y-6 my-auto py-4 animate-fade-in max-w-4xl mx-auto w-full">
            {/* Header with Greeting & Student Recap */}
            <div className="flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5 bg-white/90 rounded-3xl border-2 border-amber-200 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-amber-400 flex items-center justify-center text-2xl shadow">
                  🐝
                </div>
                <div>
                  <h2 className="text-lg sm:text-xl font-black text-slate-800">
                    Chào bé {student?.fullName || 'yêu'}!
                  </h2>
                  <p className="text-xs text-slate-500 font-semibold">
                    Lớp {student?.className || '1'} – {student?.schoolName || 'Tiểu học'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-amber-100 text-amber-900 font-black text-sm">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-600 animate-sparkle" />
                  <span>{student?.starsCount || 0} Ngôi Sao</span>
                </div>
              </div>
            </div>

            {/* Instruction Title */}
            <div className="text-center space-y-1">
              <h3 className="text-2xl sm:text-3xl font-black text-amber-950 uppercase tracking-tight">
                HÃY CHỌN CÁNH CỬA HỌC TẬP
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 font-medium">
                Khám phá {mathGameCount} trò chơi Toán học và {vietnameseGameCount} trò chơi Tiếng Việt lớp 1
              </p>
            </div>

            {/* The Two Great Doors */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              {/* DOOR 1: THẾ GIỚI TOÁN HỌC */}
              <div
                onClick={() => handleSelectSubject('math')}
                className="group relative rounded-3xl p-6 sm:p-8 bg-gradient-to-b from-amber-400 via-orange-400 to-amber-500 border-4 border-amber-300 shadow-2xl hover:shadow-amber-500/30 hover:scale-[1.02] active:scale-95 transition-all cursor-pointer text-white flex flex-col justify-between min-h-[320px] btn-game-3d"
              >
                <div className="space-y-4">
                  <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm border border-white/40 flex items-center justify-center text-4xl shadow-inner group-hover:scale-110 transition-transform">
                    🔢
                  </div>
                  <div>
                    <span className="text-xs font-black tracking-widest uppercase text-amber-100 bg-amber-800/30 px-3 py-1 rounded-full">
                      {mathGameCount} TRÒ CHƠI TƯƠNG TÁC
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight mt-2">
                      THẾ GIỚI TOÁN HỌC
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-amber-50 font-medium leading-relaxed">
                    Khám phá số học, hình học, so sánh, toa tàu số đến 100, đo lường và lâu đài phép tính diệu kỳ!
                  </p>
                </div>

                <div className="pt-6 flex items-center justify-between border-t border-white/20">
                  <span className="text-xs font-black text-white/90">{mathGroupCount} Nhóm kiến thức GDPT 2018</span>
                  <div className="w-10 h-10 rounded-full bg-white text-amber-900 flex items-center justify-center font-black group-hover:translate-x-1 transition-transform shadow-md">
                    <ChevronRight className="w-6 h-6" />
                  </div>
                </div>
              </div>

              {/* DOOR 2: THẾ GIỚI TIẾNG VIỆT */}
              <div
                onClick={() => handleSelectSubject('vietnamese')}
                className="group relative rounded-3xl p-6 sm:p-8 bg-gradient-to-b from-emerald-500 via-teal-500 to-emerald-600 border-4 border-emerald-300 shadow-2xl hover:shadow-emerald-500/30 hover:scale-[1.02] active:scale-95 transition-all cursor-pointer text-white flex flex-col justify-between min-h-[320px] btn-game-3d"
              >
                <div className="space-y-4">
                  <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm border border-white/40 flex items-center justify-center text-4xl shadow-inner group-hover:scale-110 transition-transform">
                    🌸
                  </div>
                  <div>
                    <span className="text-xs font-black tracking-widest uppercase text-emerald-100 bg-emerald-800/30 px-3 py-1 rounded-full">
                      {vietnameseGameCount} TRÒ CHƠI TƯƠNG TÁC
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight mt-2">
                      THẾ GIỚI TIẾNG VIỆT
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-emerald-50 font-medium leading-relaxed">
                    Vườn chữ cái, khu rừng âm vần kỳ diệu, ghép tiếng, dấu thanh, chính tả và 8 trò chơi vận dụng Tiếng Việt lớp 1!
                  </p>
                </div>

                <div className="pt-6 flex items-center justify-between border-t border-white/20">
                  <span className="text-xs font-black text-white/90">{vietnameseGroupCount} Nhóm kiến thức GDPT 2018</span>
                  <div className="w-10 h-10 rounded-full bg-white text-emerald-900 flex items-center justify-center font-black group-hover:translate-x-1 transition-transform shadow-md">
                    <ChevronRight className="w-6 h-6" />
                  </div>
                </div>
              </div>
            </div>

            {/* Back to Home Button */}
            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => setCurrentScreen('welcome')}
                className="text-xs font-bold text-slate-500 hover:text-slate-800 inline-flex items-center gap-1 transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Quay lại trang giới thiệu
              </button>
            </div>
          </div>
        )}

        {/* ======================= VIEW 2.5: CHỌN HỌC KÌ (SEMESTER SELECT - KHU VƯỜN TRI THỨC) ======================= */}
        {currentScreen === 'semester_select' && (
          <SemesterGardenView
            selectedSubject={selectedSubject}
            hk1Games={hk1GamesForSubject}
            hk2Games={hk2GamesForSubject}
            totalSubjectGamesCount={allGamesForSelectedSubject.length}
            sharedGamesCount={sharedGamesForSubject.length}
            onGoHome={() => setCurrentScreen('welcome')}
            onSwitchSubject={handleSelectSubject}
            onSelectSemester={handleSelectSemester}
          />
        )}

        {/* ======================= VIEW 3: DANH SÁCH TRÒ CHƠI THEO HỌC KÌ (GAME CATALOG) ======================= */}
        {currentScreen === 'game_catalog' && (
          <div className="w-full max-w-6xl mx-auto space-y-5 animate-fade-in">
            {/* Compact Unified Header + Upgraded Cognitive Level Selector */}
            <GameCatalogHeader
              selectedSubject={selectedSubject}
              selectedSemester={selectedSemester}
              gameMode={gameMode}
              totalSemesterGames={currentSubjectGames.length}
              totalScopedGames={weekScopedGames.length}
              selectedLevelFilter={selectedLevelFilter}
              levelCounts={levelCountsInCatalog}
              availableGroups={availableGroups}
              selectedGroupFilter={selectedGroupFilter}
              onChangeSemester={() => setCurrentScreen('semester_select')}
              onGoHome={() => setCurrentScreen('welcome')}
              onSelectMode={(mode) => {
                setCurrentAssignment(null);
                if (mode === 'assignment') {
                  if (!student) {
                    setIsProfileModalOpen(true);
                  } else {
                    setIsAssignmentsModalOpen(true);
                  }
                } else {
                  setGameMode(mode);
                }
              }}
              onSelectLevel={setSelectedLevelFilter}
              onSelectGroup={setSelectedGroupFilter}
            />

            {/* Bộ lọc luyện tập theo tuần học (áp dụng cho Tiếng Việt HK I/II và Toán HK I, giữ nguyên logic) */}
            {isVnWeeklyCatalog && (
              <div
                className={`p-3.5 sm:p-4 rounded-[22px] border-[1.5px] border-b-[3px] space-y-3 ${
                  selectedSubject === 'math'
                    ? 'bg-[#FFFDF7] border-[#FDE68A] border-b-[#F5C15C]'
                    : 'bg-[#F5FDF9] border-[#BBF0D5] border-b-[#7BD5AA]'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div
                      className={`w-9 h-9 rounded-2xl text-white flex items-center justify-center shrink-0 ${
                        selectedSubject === 'math' ? 'bg-[#FF8A34]' : 'bg-[#23A36B]'
                      }`}
                    >
                      <Calendar className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <h3
                        className={`text-sm sm:text-[15px] font-extrabold ${
                          selectedSubject === 'math' ? 'text-[#7C2D12]' : 'text-[#0F5132]'
                        }`}
                      >
                        Luyện tập theo tuần học ({catalogSemesterLabel})
                      </h3>
                      <p className="text-xs font-semibold text-slate-600">
                        {hasPickedGlobalWeek ? (
                          <>
                            Đang chọn:{' '}
                            <strong
                              className={
                                selectedSubject === 'math' ? 'text-[#C8640A]' : 'text-[#157A52]'
                              }
                            >
                              {getWeekFilterSummaryLabel(selectedWeekFilter, selectedSemester)}
                            </strong>
                            <span>
                              {' '}
                              · {weekScopedGames.length} trò chơi ({totalMatchingWeekQuestions} câu hỏi)
                            </span>
                          </>
                        ) : (
                          <>
                            Hiển thị đủ{' '}
                            <strong
                              className={
                                selectedSubject === 'math' ? 'text-[#C8640A]' : 'text-[#157A52]'
                              }
                            >
                              {currentSubjectGames.length} trò chơi {catalogSemesterLabel}
                            </strong>{' '}
                            · Chọn tuần đã học nếu bé muốn ôn theo tuần
                          </>
                        )}
                      </p>
                    </div>
                  </div>

                  {/* Chọn Tuần học (HK I: Tuần 1–18; HK II: Tuần 19–35) */}
                  <div className="flex items-center gap-2">
                    <label
                      htmlFor="vn-weekly-completed-week"
                      className="text-xs font-extrabold text-slate-700 whitespace-nowrap"
                    >
                      Chọn tuần:
                    </label>
                    <select
                      id="vn-weekly-completed-week"
                      value={hasPickedGlobalWeek ? String(selectedWeekFilter.completedWeek) : ''}
                      onChange={(e) => {
                        const raw = e.target.value;
                        if (!raw) {
                          setHasPickedGlobalWeek(false);
                          setSelectedWeekFilter({ mode: 'all_semester', completedWeek: catalogMinWeek });
                          return;
                        }
                        const nextWeek = Number(raw);
                        setHasPickedGlobalWeek(true);
                        setSelectedWeekFilter((prev) => ({
                          mode:
                            nextWeek === catalogMinWeek
                              ? 'single_week'
                              : prev.mode === 'cumulative_to_week'
                              ? 'cumulative_to_week'
                              : 'single_week',
                          completedWeek: nextWeek,
                        }));
                      }}
                      className={`min-h-[40px] px-3 py-1.5 rounded-xl bg-white border-[1.5px] text-xs sm:text-sm font-extrabold focus:outline-none cursor-pointer ${
                        selectedSubject === 'math'
                          ? 'border-[#FFC107]/85 text-[#7C2D12] focus:border-[#FF8A34]'
                          : 'border-[#45C98A]/85 text-[#0F5132] focus:border-[#23A36B]'
                      }`}
                    >
                      <option value="">
                        Tất cả (Tuần {catalogMinWeek}–{catalogMaxWeek})
                      </option>
                      {catalogWeeksList.map((w) => (
                        <option key={w} value={w}>
                          Tuần {w}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Trọng tâm kiến thức của tuần đang chọn */}
                {hasPickedGlobalWeek && selectedWeekSyllabus && (
                  <div
                    className={`px-3.5 py-2 rounded-2xl bg-white border text-xs text-slate-700 font-semibold leading-relaxed ${
                      selectedSubject === 'math' ? 'border-[#FDE68A]' : 'border-[#BBF0D5]'
                    }`}
                  >
                    <span
                      className={`font-extrabold ${
                        selectedSubject === 'math' ? 'text-[#B45309]' : 'text-[#157A52]'
                      }`}
                    >
                      Trọng tâm Tuần {selectedWeekSyllabus.week}:
                    </span>{' '}
                    {selectedWeekSyllabus.focusSummary}
                  </div>
                )}

                {/* Hai chế độ luyện tập tinh giản */}
                {hasPickedGlobalWeek && (
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    {(
                      selectedWeekFilter.completedWeek === catalogMinWeek
                        ? (['single_week'] as WeekFilterMode[])
                        : (['single_week', 'cumulative_to_week'] as WeekFilterMode[])
                    ).map((modeKey) => {
                      const active = selectedWeekFilter.mode === modeKey;
                      const shortLabel =
                        modeKey === 'single_week'
                          ? `Luyện tập trong tuần (Tuần ${selectedWeekFilter.completedWeek})`
                          : selectedWeekFilter.completedWeek === catalogMaxWeek
                          ? `Ôn tập tổng hợp (Tuần ${catalogMinWeek}–${catalogMaxWeek} · Toàn ${catalogSemesterLabel})`
                          : `Ôn tập tổng hợp (Tuần ${catalogMinWeek}–${selectedWeekFilter.completedWeek})`;
                      return (
                        <button
                          key={modeKey}
                          type="button"
                          onClick={() =>
                            setSelectedWeekFilter((prev) => ({
                              ...prev,
                              mode: modeKey,
                            }))
                          }
                          title={getWeekModeLabel(modeKey, selectedSemester)}
                          className={`px-3.5 py-2 rounded-xl font-bold transition-all cursor-pointer border ${
                            active
                              ? selectedSubject === 'math'
                                ? 'bg-[#F47B20] text-white border-[#C85A0A] shadow-xs'
                                : 'bg-[#23A36B] text-white border-[#157A52] shadow-xs'
                              : selectedSubject === 'math'
                              ? 'bg-white text-slate-700 border-[#FDE68A] hover:bg-[#FFF8DE]'
                              : 'bg-white text-slate-700 border-[#BBF0D5] hover:bg-[#EBFBF3]'
                          }`}
                        >
                          {shortLabel}
                        </button>
                      );
                    })}
                    <button
                      type="button"
                      onClick={() => {
                        setHasPickedGlobalWeek(false);
                        setSelectedWeekFilter({ mode: 'all_semester', completedWeek: catalogMinWeek });
                      }}
                      className="px-3 py-2 rounded-xl font-bold text-slate-600 bg-white hover:bg-slate-100 border border-slate-200 transition-all cursor-pointer"
                    >
                      Bỏ lọc tuần
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Games Grid (ưu tiên 3 thẻ/hàng trên máy tính, 2 thẻ trên tablet, 1–2 thẻ gọn gàng trên mobile) */}
            {filteredGames.length === 0 ? (
              <div className="p-6 sm:p-8 rounded-[24px] bg-white border-2 border-dashed border-[#FFC107] text-center space-y-3">
                <Calendar className="w-10 h-10 mx-auto text-[#FF8A34]" />
                <h3 className="text-base sm:text-lg font-extrabold text-slate-800">
                  Chưa có câu hỏi trong phạm vi {getWeekFilterSummaryLabel(selectedWeekFilter, selectedSemester)}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto leading-relaxed">
                  Hệ thống chỉ lấy câu hỏi đã gắn đúng tuần học và tuyệt đối không lấy kiến thức của tuần sau. Bé hoặc thầy cô có thể chuyển sang ôn tập tích lũy từ Tuần {catalogMinWeek} đến Tuần {selectedWeekFilter.completedWeek} hoặc xem toàn {catalogSemesterLabel}.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                  {selectedWeekFilter.mode === 'single_week' && (
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedWeekFilter((prev) => ({ ...prev, mode: 'cumulative_to_week' }))
                      }
                      className="px-4 py-2.5 rounded-xl bg-[#23A36B] hover:bg-[#1C8E5B] text-white font-bold text-xs cursor-pointer"
                    >
                      Ôn tập từ Tuần {catalogMinWeek} đến Tuần {selectedWeekFilter.completedWeek}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setHasPickedGlobalWeek(false);
                      setSelectedWeekFilter((prev) => ({ ...prev, mode: 'all_semester' }));
                      setSelectedGroupFilter('all');
                      setSelectedLevelFilter('all');
                    }}
                    className="px-4 py-2.5 rounded-xl bg-[#FF8A34] hover:bg-[#E46B12] text-white font-bold text-xs cursor-pointer"
                  >
                    Xem toàn {catalogSemesterLabel}
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                {filteredGames.map((game) => (
                  <GameCard
                    key={`${game.id}-${selectedSemester}`}
                    game={game}
                    semester={selectedSemester}
                    displayNumber={
                      semesterDisplayNumberMap.get(game.id) ??
                      getGameDisplayNumberForSemester(game, selectedSemester)
                    }
                    isCompleted={student?.completedGames?.includes(game.id)}
                    hideLevelBadge={selectedLevelFilter !== 'all'}
                    totalBankCount={
                      isVnWeeklyCatalog ? totalBankCountMap.get(game.id) : undefined
                    }
                    matchingQuestionCount={
                      isVnWeeklyCatalog ? weekQuestionCountMap.get(game.id) : undefined
                    }
                    availableWeeksLabel={
                      isVnWeeklyCatalog ? availableWeeksLabelMap.get(game.id) : undefined
                    }
                    isWeekFilterActive={isCatalogWeekFilterOn}
                    defaultTurnCount={10}
                    onPlay={handleStartGame}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* ======================= VIEW 3.5: MÀN HÌNH CHỌN TUẦN TRONG TỪNG TRÒ CHƠI (TV HK I & HK II) ======================= */}
        {currentScreen === 'game_week_select' && selectedGame && (
          <div className="my-auto py-2 animate-fade-in">
            <VietnameseWeekSelector
              key={`week-select-${selectedGame.id}-${selectedSemester}`}
              game={selectedGame}
              gameMode={gameMode}
              semester={selectedSemester}
              student={student}
              inheritedWeek={hasPickedGlobalWeek ? selectedWeekFilter.completedWeek : null}
              inheritedMode={selectedWeekFilter.mode}
              onStartPlay={handleConfirmWeekAndStartPlay}
              onBackToCatalog={handleBackToMenu}
            />
          </div>
        )}

        {/* ======================= VIEW 4: MÀN HÌNH CHƠI TRÒ CHƠI TƯƠNG TÁC ======================= */}
        {currentScreen === 'game_play' && selectedGame && (
          <div className="my-auto py-2 animate-fade-in">
            {/* Math Game 1: Bé vui đếm số */}
            {selectedGame.id === 'math-1' && (
              <MathGame1_DemSo
                key={`${selectedGame.id}-${effectivePlayWeekKey}-${gameMode}-${currentAssignment?.id || 'free'}`}
                game={selectedGame}
                student={student}
                mode={gameMode}
                level={effectivePlayLevel}
                semester={effectivePlaySemester}
                weekFilter={effectivePlayWeekFilter}
                assignment={gameMode === 'assignment' ? currentAssignment : null}
                onChangeWeek={isFreePlayVnWeekly ? handleChangeWeekFromPlay : undefined}
                onBackToMenu={handleBackToMenu}
              />
            )}

            {/* Math Game 2: Ai nhiều hơn, ai ít hơn & Điền dấu so sánh */}
            {selectedGame.id === 'math-4' && (
              <MathGame2_SoSanh
                key={`${selectedGame.id}-${effectivePlayWeekKey}-${gameMode}-${currentAssignment?.id || 'free'}`}
                game={selectedGame}
                student={student}
                mode={gameMode}
                level={effectivePlayLevel}
                semester={effectivePlaySemester}
                weekFilter={effectivePlayWeekFilter}
                assignment={gameMode === 'assignment' ? currentAssignment : null}
                onChangeWeek={isFreePlayVnWeekly ? handleChangeWeekFromPlay : undefined}
                onBackToMenu={handleBackToMenu}
              />
            )}

            {/* Math Game 3: Thử tài cộng */}
            {selectedGame.id === 'math-7' && (
              <MathGame3_PhepCong
                key={`${selectedGame.id}-${effectivePlayWeekKey}-${gameMode}-${currentAssignment?.id || 'free'}`}
                game={selectedGame}
                student={student}
                mode={gameMode}
                level={effectivePlayLevel}
                semester={effectivePlaySemester}
                weekFilter={effectivePlayWeekFilter}
                assignment={gameMode === 'assignment' ? currentAssignment : null}
                onChangeWeek={isFreePlayVnWeekly ? handleChangeWeekFromPlay : undefined}
                onBackToMenu={handleBackToMenu}
              />
            )}

            {/* Vietnamese Game 1: Tìm chữ cái bí mật */}
            {selectedGame.id === 'tv-1' && (
              <VietnameseGame1_ChuCai
                key={`${selectedGame.id}-${effectivePlayWeekKey}-${gameMode}-${currentAssignment?.id || 'free'}`}
                game={selectedGame}
                student={student}
                mode={gameMode}
                level={effectivePlayLevel}
                semester={effectivePlaySemester}
                weekFilter={effectivePlayWeekFilter}
                assignment={gameMode === 'assignment' ? currentAssignment : null}
                onChangeWeek={isFreePlayVnWeekly ? handleChangeWeekFromPlay : undefined}
                onBackToMenu={handleBackToMenu}
              />
            )}

            {/* Vietnamese Game 2: Bé vui ghép tiếng (tv-4) */}
            {selectedGame.id === 'tv-4' && (
              <VietnameseGame2_GhepVan
                key={`${selectedGame.id}-${effectivePlayWeekKey}-${gameMode}-${currentAssignment?.id || 'free'}`}
                game={selectedGame}
                student={student}
                mode={gameMode}
                level={effectivePlayLevel}
                semester={effectivePlaySemester}
                weekFilter={effectivePlayWeekFilter}
                assignment={gameMode === 'assignment' ? currentAssignment : null}
                onChangeWeek={isFreePlayVnWeekly ? handleChangeWeekFromPlay : undefined}
                onBackToMenu={handleBackToMenu}
              />
            )}

            {/* Vietnamese Game 3: Ghép tiếng thành từ & Tìm từ theo tranh */}
            {selectedGame.id === 'tv-10' && (
              <VietnameseGame3_GhepTu
                key={`${selectedGame.id}-${effectivePlayWeekKey}-${gameMode}-${currentAssignment?.id || 'free'}`}
                game={selectedGame}
                student={student}
                mode={gameMode}
                level={effectivePlayLevel}
                semester={effectivePlaySemester}
                weekFilter={effectivePlayWeekFilter}
                assignment={gameMode === 'assignment' ? currentAssignment : null}
                onChangeWeek={isFreePlayVnWeekly ? handleChangeWeekFromPlay : undefined}
                onBackToMenu={handleBackToMenu}
              />
            )}

            {/* Remaining Math Games */}
            {selectedGame.subject === 'math' &&
              selectedGame.id !== 'math-1' &&
              selectedGame.id !== 'math-4' &&
              selectedGame.id !== 'math-7' && (
                <InteractiveMathSuite
                  key={`${selectedGame.id}-${effectivePlayWeekKey}-${gameMode}-${currentAssignment?.id || 'free'}`}
                  game={selectedGame}
                  student={student}
                  mode={gameMode}
                  level={effectivePlayLevel}
                  semester={effectivePlaySemester}
                  weekFilter={effectivePlayWeekFilter}
                  assignment={gameMode === 'assignment' ? currentAssignment : null}
                  onChangeWeek={isFreePlayVnWeekly ? handleChangeWeekFromPlay : undefined}
                  onBackToMenu={handleBackToMenu}
                />
              )}

            {/* 7 Trò chơi Vận dụng mới Tiếng Việt – Học kì I (tv-21 .. tv-27) */}
            {APPLIED_VN_HK1_IDS.has(selectedGame.id) && (
              <AppliedVietnameseHK1Suite
                key={`${selectedGame.id}-${effectivePlayWeekKey}-${gameMode}-${currentAssignment?.id || 'free'}`}
                game={selectedGame}
                student={student}
                mode={gameMode}
                level={effectivePlayLevel}
                semester={effectivePlaySemester}
                weekFilter={effectivePlayWeekFilter}
                assignment={gameMode === 'assignment' ? currentAssignment : null}
                onChangeWeek={isFreePlayVnWeekly ? handleChangeWeekFromPlay : undefined}
                onBackToMenu={handleBackToMenu}
              />
            )}

            {/* Remaining Vietnamese Games */}
            {selectedGame.subject === 'vietnamese' &&
              selectedGame.id !== 'tv-1' &&
              selectedGame.id !== 'tv-4' &&
              selectedGame.id !== 'tv-10' &&
              !APPLIED_VN_HK1_IDS.has(selectedGame.id) && (
                <InteractiveVietnameseSuite
                  key={`${selectedGame.id}-${effectivePlayWeekKey}-${gameMode}-${currentAssignment?.id || 'free'}`}
                  game={selectedGame}
                  student={student}
                  mode={gameMode}
                  level={effectivePlayLevel}
                  semester={effectivePlaySemester}
                  weekFilter={effectivePlayWeekFilter}
                  assignment={gameMode === 'assignment' ? currentAssignment : null}
                  onChangeWeek={isFreePlayVnWeekly ? handleChangeWeekFromPlay : undefined}
                  onBackToMenu={handleBackToMenu}
                />
              )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer
        className="mt-auto py-4 px-4 border-t border-amber-200/60 bg-white/85 backdrop-blur-xs text-center space-y-1"
        style={{ fontFamily: "'UTM AVo', 'Nunito', 'Quicksand', sans-serif" }}
      >
        <p className="text-xs text-slate-600 font-medium tracking-wide">
          © 2026 Học vui cùng Ong Vàng
        </p>
        <p className="text-[11px] sm:text-xs text-slate-500 font-normal">
          Thiết kế bởi cô Võ Thị Hồng Đào
        </p>
      </footer>

      {/* ======================= MODALS ======================= */}
      <StudentProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        currentProfile={student}
        onSave={(updated) => {
          setStudent(updated);
          setCurrentScreen('subject_doors');
        }}
      />

      <AuthorModal
        isOpen={isAuthorModalOpen}
        onClose={() => setIsAuthorModalOpen(false)}
        onAuthorUpdated={(info) => setAuthor(info)}
      />

      <TeacherDashboard
        isOpen={isTeacherDashboardOpen}
        onClose={() => setIsTeacherDashboardOpen(false)}
        onOpenAiGenerator={() => setIsAiGeneratorOpen(true)}
        onOpenFontManager={() => setIsFontManagerOpen(true)}
      />

      <AiQuestionGeneratorModal
        isOpen={isAiGeneratorOpen}
        onClose={() => setIsAiGeneratorOpen(false)}
      />

      <FontManagerModal
        isOpen={isFontManagerOpen}
        onClose={() => setIsFontManagerOpen(false)}
      />

      <CertificateModal
        isOpen={isCertificateOpen}
        onClose={() => setIsCertificateOpen(false)}
        student={student}
      />

      <GuideModal
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
      />

      <StudentAssignmentsModal
        isOpen={isAssignmentsModalOpen}
        onClose={() => setIsAssignmentsModalOpen(false)}
        student={student}
        onOpenProfile={() => setIsProfileModalOpen(true)}
        onPlayAssignment={handlePlayAssignment}
      />
    </div>
  );
}
