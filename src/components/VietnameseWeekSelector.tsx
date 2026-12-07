import React, { useMemo, useState, useEffect } from 'react';
import {
  ArrowLeft,
  Calendar,
  Play,
  Volume2,
  BookOpen,
  Calculator,
  Sparkles,
  AlertCircle,
  Check,
  CheckCircle2,
} from 'lucide-react';
import {
  DifficultyLevel,
  GameDefinition,
  GameMode,
  Semester,
  StudentProfile,
  WeekFilterConfig,
  WeekFilterMode,
} from '../types';
import { getGeneratedGameArtwork } from '../utils/generatedGameArtwork';
import {
  getGameLevelForSemester,
  getGameNameForSemester,
} from '../data/curriculum';
import { getApprovedQuestionsForGame } from '../utils/questionBank';
import {
  HK1_WEEKS,
  HK2_WEEKS,
  formatWeeksRangeLabel,
  getWeekFilterSummaryLabel,
} from '../utils/weekFilter';
import { getVnHk1WeekSyllabus } from '../data/vnHk1WeeklySyllabus';
import { getVnHk2WeekSyllabus } from '../data/vnHk2WeeklySyllabus';
import { getMathHk1WeekSyllabus } from '../data/mathHk1WeeklySyllabus';
import { getMathHk2WeekSyllabus } from '../data/mathHk2WeeklySyllabus';
import { sound } from '../utils/sound';
import {
  getAllGameResults,
  STUDENT_PROFILE_UPDATED_EVENT,
} from '../utils/storage';
import {
  getCompletedWeeksForGame,
  STUDENT_WEEK_PROGRESS_UPDATED_EVENT,
} from '../utils/weekProgress';

interface VietnameseWeekSelectorProps {
  game: GameDefinition;
  gameMode: GameMode;
  semester?: Semester;
  /** Hồ sơ học sinh hiện tại để hiển thị đúng trạng thái hoàn thành theo từng tuần & chế độ */
  student?: StudentProfile | null;
  /** Tuần học đã chọn trước đó ở màn hình chung hoặc trò chơi trước (null nếu chưa chọn — không mặc định tuần cuối) */
  inheritedWeek: number | null;
  /** Chế độ luyện tập kế thừa từ màn hình chung (nếu có) */
  inheritedMode: WeekFilterMode;
  onStartPlay: (config: WeekFilterConfig) => void;
  onBackToCatalog: () => void;
}

type StudentPracticeMode = 'single_week' | 'cumulative_to_week';

const DEFAULT_MAX_QUESTIONS_PER_TURN = 10;
const MASCOT_3D_SRC = '/assets/home/mascot-ong-vang-gen.webp';
const WEEK_GUIDE_PROMPT = 'Bé hãy chọn tuần học và cùng Ong Vàng luyện tập nhé!';

const LEVEL_TEXT: Record<DifficultyLevel, string> = {
  1: 'Mức 1 · Nhận biết',
  2: 'Mức 2 · Thông hiểu',
  3: 'Mức 3 · Vận dụng',
};

export const VietnameseWeekSelector: React.FC<VietnameseWeekSelectorProps> = ({
  game,
  gameMode,
  semester = 'hk1',
  student = null,
  inheritedWeek,
  inheritedMode,
  onStartPlay,
  onBackToCatalog,
}) => {
  const [mascotFailed, setMascotFailed] = useState(false);
  const [artworkFailed, setArtworkFailed] = useState(false);
  const [progressTick, setProgressTick] = useState(0);

  useEffect(() => {
    const handleRefreshProgress = () => setProgressTick((n) => n + 1);
    window.addEventListener(STUDENT_WEEK_PROGRESS_UPDATED_EVENT, handleRefreshProgress);
    window.addEventListener(STUDENT_PROFILE_UPDATED_EVENT, handleRefreshProgress);
    return () => {
      window.removeEventListener(STUDENT_WEEK_PROGRESS_UPDATED_EVENT, handleRefreshProgress);
      window.removeEventListener(STUDENT_PROFILE_UPDATED_EVENT, handleRefreshProgress);
    };
  }, []);

  const isHk2 = semester === 'hk2';
  const isMath = game.subject === 'math';
  const gardenName = isMath ? 'Vườn số vui nhộn' : 'Vườn chữ diệu kỳ';
  const subjectLabel = isMath ? 'Toán học' : 'Tiếng Việt';
  const weeksList = isHk2 ? HK2_WEEKS : HK1_WEEKS;
  const minWeek = isHk2 ? 19 : 1;
  const maxWeek = isHk2 ? 35 : 18;
  const semesterLabel = isHk2 ? 'Học kì II' : 'Học kì I';

  const displayName = getGameNameForSemester(game, semester);
  const displayLevel: DifficultyLevel = getGameLevelForSemester(game, semester);
  const artworkSrc = getGeneratedGameArtwork(game.id);

  // Tính toàn bộ thống kê câu hỏi thực tế của riêng trò chơi này theo từng tuần trong học kì
  const bankStats = useMemo(() => {
    const allApproved = getApprovedQuestionsForGame(game.id, semester);
    const directRawByWeek: Record<number, number> = {};
    const weeklyPracticeByWeek: Record<number, number> = {};
    const cumulativeByWeek: Record<number, number> = {};
    const activeDirectWeeks: number[] = [];

    for (const w of weeksList) {
      const weeklyPractice = getApprovedQuestionsForGame(game.id, semester, {
        mode: 'single_week',
        completedWeek: w,
      }).length;
      const cum = getApprovedQuestionsForGame(game.id, semester, {
        mode: 'cumulative_to_week',
        completedWeek: w,
      }).length;

      // Số câu không trùng thực tế của riêng tuần w (không bị khử trùng nhầm bởi các tuần khác)
      directRawByWeek[w] = weeklyPractice;
      weeklyPracticeByWeek[w] = weeklyPractice;
      cumulativeByWeek[w] = cum;
      if (weeklyPractice > 0) activeDirectWeeks.push(w);
    }

    return {
      totalBankCount: allApproved.length,
      directRawByWeek,
      weeklyPracticeByWeek,
      cumulativeByWeek,
      activeDirectWeeks,
      availableWeeksText: formatWeeksRangeLabel(activeDirectWeeks),
    };
  }, [game.id, semester, weeksList]);

  // Mặc định chọn "Luyện tập trong tuần"; chỉ kế thừa "Ôn tập tổng hợp" nếu tuần > minWeek
  const [selectedMode, setSelectedMode] = useState<StudentPracticeMode>(() => {
    if (
      inheritedWeek &&
      inheritedWeek > minWeek &&
      inheritedWeek <= maxWeek &&
      (bankStats.cumulativeByWeek[inheritedWeek] || 0) > 0 &&
      (inheritedMode === 'cumulative_to_week' ||
        (inheritedWeek === maxWeek && inheritedMode === 'all_semester'))
    ) {
      return 'cumulative_to_week';
    }
    return 'single_week';
  });

  // Không mặc định chọn tuần cuối: chỉ kế thừa khi học sinh đã chủ động chọn tuần trước đó và tuần đó đủ điều kiện của trò chơi
  const [selectedWeek, setSelectedWeek] = useState<number | null>(() => {
    if (!inheritedWeek || inheritedWeek < minWeek || inheritedWeek > maxWeek) {
      return null;
    }
    const wantsCumulative =
      inheritedWeek > minWeek &&
      (inheritedMode === 'cumulative_to_week' ||
        (inheritedWeek === maxWeek && inheritedMode === 'all_semester'));
    const hasQuestionsForMode = wantsCumulative
      ? (bankStats.cumulativeByWeek[inheritedWeek] || 0) > 0
      : (bankStats.weeklyPracticeByWeek[inheritedWeek] || 0) > 0;
    return hasQuestionsForMode ? inheritedWeek : null;
  });

  // Khi chọn tuần đầu học kì (Tuần 1 ở HK I hoặc Tuần 19 ở HK II), luôn giữ duy nhất chế độ "Luyện tập trong tuần"
  const isSingleModeOnly = selectedWeek === minWeek;

  useEffect(() => {
    if (isSingleModeOnly && selectedMode !== 'single_week') {
      setSelectedMode('single_week');
    }
  }, [isSingleModeOnly, selectedMode]);

  const activeMode: StudentPracticeMode = isSingleModeOnly ? 'single_week' : selectedMode;

  const completedWeeksSet = useMemo(() => {
    void progressTick;
    return getCompletedWeeksForGame(
      student,
      game.id,
      semester,
      activeMode,
      getAllGameResults()
    );
  }, [student, game.id, semester, activeMode, progressTick]);

  const effectiveCountForSelection = useMemo(() => {
    if (selectedWeek === null) return 0;
    if (activeMode === 'cumulative_to_week') {
      return bankStats.cumulativeByWeek[selectedWeek] || 0;
    }
    return bankStats.weeklyPracticeByWeek[selectedWeek] || 0;
  }, [selectedWeek, activeMode, bankStats]);

  const questionsInTurn = Math.min(DEFAULT_MAX_QUESTIONS_PER_TURN, effectiveCountForSelection);
  const canStart = selectedWeek !== null && effectiveCountForSelection > 0;

  const selectedSyllabus = selectedWeek
    ? isMath
      ? isHk2
        ? getMathHk2WeekSyllabus(selectedWeek)
        : getMathHk1WeekSyllabus(selectedWeek)
      : isHk2
      ? getVnHk2WeekSyllabus(selectedWeek)
      : getVnHk1WeekSyllabus(selectedWeek)
    : undefined;

  const getAvailableCountForWeek = (weekNum: number): number =>
    activeMode === 'cumulative_to_week'
      ? bankStats.cumulativeByWeek[weekNum] || 0
      : bankStats.weeklyPracticeByWeek[weekNum] || 0;

  const handleSelectWeek = (weekNum: number) => {
    if (getAvailableCountForWeek(weekNum) === 0) return;
    sound.playPop();
    setSelectedWeek(weekNum);
    if (weekNum === minWeek) {
      setSelectedMode('single_week');
    }
  };

  const handleSpeakGuide = () => {
    sound.stopAll();
    sound.speakVietnamese(WEEK_GUIDE_PROMPT);
  };

  const handleConfirmStart = () => {
    if (!canStart || selectedWeek === null) return;
    sound.playPop();
    onStartPlay({
      mode: activeMode,
      completedWeek: selectedWeek,
    });
  };

  const selectionSummaryTitle = useMemo(() => {
    if (selectedWeek === null) {
      return 'Bé hãy chọn một tuần học ở trên nhé!';
    }
    if (activeMode === 'cumulative_to_week') {
      return `Ôn tập kiến thức đã học đến tuần ${selectedWeek}`;
    }
    return `Luyện tập tuần ${selectedWeek}`;
  }, [selectedWeek, activeMode]);

  return (
    <div className="w-full max-w-5xl mx-auto space-y-4 sm:space-y-5 animate-fade-in">
      {/* ==================== 1. COMPACT UNIFIED PAGE HEADER ==================== */}
      <section
        aria-label={`Chọn tuần học - ${displayName}`}
        className={`relative overflow-hidden rounded-[24px] border-[1.5px] border-b-[3px] ${
          isMath
            ? 'bg-gradient-to-r from-[#FFFDF7] via-[#FFF8DE] to-[#FFF2CC] border-[#FFC107]/85 border-b-[#EE9B12]/85 shadow-[0_10px_24px_-14px_rgba(180,83,9,0.20)]'
            : 'bg-gradient-to-r from-[#FFFDF7] via-[#F2FCF7] to-[#E3F8EE] border-[#45C98A]/85 border-b-[#22A06B]/85 shadow-[0_10px_24px_-14px_rgba(16,120,80,0.16)]'
        }`}
      >
        {/* Top Accent Rim matching Stage 1–3 */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 h-1.5 ${
            isMath
              ? 'bg-gradient-to-r from-[#FFC107] via-[#FF8A34] to-[#FFA726]'
              : 'bg-gradient-to-r from-[#45C98A] via-[#26B080] to-[#1B996E]'
          }`}
        />

        <div className="px-4 py-3.5 sm:px-5 sm:py-4 space-y-3">
          {/* Top Navigation Row */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                sound.stopAll();
                onBackToCatalog();
              }}
              className={`min-h-[40px] px-3.5 py-2 rounded-2xl bg-white text-slate-800 border-[1.5px] border-b-[3px] font-extrabold text-xs sm:text-sm inline-flex items-center gap-1.5 shadow-2xs active:translate-y-0.5 transition-all cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 ${
                isMath
                  ? 'border-[#FFC107]/80 hover:bg-[#FFF8DE] focus-visible:ring-[#FFC107]'
                  : 'border-[#45C98A]/80 hover:bg-[#F2FCF7] focus-visible:ring-[#45C98A]'
              }`}
            >
              <ArrowLeft
                className={`w-4 h-4 shrink-0 ${isMath ? 'text-[#FF8A34]' : 'text-[#23A36B]'}`}
              />
              <span>Quay lại danh mục</span>
            </button>

            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs sm:text-[13px] font-extrabold">
              <span className={isMath ? 'text-[#C8640A]' : 'text-[#188055]'}>{gardenName}</span>
              <span aria-hidden="true" className="text-slate-300">
                •
              </span>
              <span className="text-slate-700">{subjectLabel}</span>
              <span aria-hidden="true" className="text-slate-300">
                •
              </span>
              <span className="text-slate-700">{semesterLabel}</span>
              {gameMode === 'test' && (
                <>
                  <span aria-hidden="true" className="text-slate-300">
                    •
                  </span>
                  <span className={isMath ? 'text-[#B45309]' : 'text-[#0F5132]'}>
                    Thử sức độc lập
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Game Identity + Ong Vàng Mini Guide */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 pt-0.5">
            <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
              {/* Small Representative 3D Game Artwork */}
              <div
                className={`w-20 sm:w-24 aspect-[5/3] rounded-[14px] overflow-hidden border shrink-0 flex items-center justify-center ${
                  isMath
                    ? 'border-[#FCD34D] bg-[#FFF6DA]'
                    : 'border-[#86E0B5] bg-[#EBFBF3]'
                }`}
              >
                {!artworkFailed ? (
                  <img
                    src={artworkSrc}
                    alt={displayName}
                    loading="eager"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setArtworkFailed(true)}
                    className="w-full h-full object-contain"
                  />
                ) : isMath ? (
                  <Calculator className="w-7 h-7 text-[#FF8A34]" />
                ) : (
                  <BookOpen className="w-7 h-7 text-[#23A36B]" />
                )}
              </div>

              <div className="min-w-0">
                <h1
                  className={`text-xl sm:text-2xl font-extrabold leading-tight break-words ${
                    isMath ? 'text-[#7C2D12]' : 'text-[#0F5132]'
                  }`}
                >
                  {displayName}
                </h1>
                <p className="text-xs sm:text-[13px] font-bold text-slate-600 mt-0.5">
                  <span className={isMath ? 'text-[#C8640A]' : 'text-[#188055]'}>
                    {LEVEL_TEXT[displayLevel]}
                  </span>
                  {bankStats.availableWeeksText && (
                    <>
                      <span aria-hidden="true" className="mx-1.5 text-slate-300">
                        •
                      </span>
                      <span>Tuần phù hợp: {bankStats.availableWeeksText}</span>
                    </>
                  )}
                </p>
              </div>
            </div>

            {/* Approved 3D Ong Vàng Mini Guide + Manual Audio Button (never auto-played) */}
            <div
              className={`flex items-center gap-2.5 px-3 py-2 rounded-2xl bg-white/95 border shadow-2xs shrink-0 self-start md:self-auto ${
                isMath ? 'border-[#FFC107]/70' : 'border-[#45C98A]/70'
              }`}
            >
              <div
                className={`w-11 h-11 rounded-full overflow-hidden border-2 shrink-0 flex items-center justify-center ${
                  isMath
                    ? 'bg-[#FFF7DC] border-[#FFC107]'
                    : 'bg-[#E9FAF1] border-[#45C98A]'
                }`}
              >
                {!mascotFailed ? (
                  <img
                    src={MASCOT_3D_SRC}
                    alt="Ong Vàng đồng hành"
                    loading="eager"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setMascotFailed(true)}
                    className="w-full h-full object-cover object-top scale-110"
                  />
                ) : (
                  <Sparkles
                    className={`w-5 h-5 ${isMath ? 'text-[#FF8A34]' : 'text-[#23A36B]'}`}
                  />
                )}
              </div>

              <div className="min-w-0">
                <p className="text-xs sm:text-[13px] font-extrabold text-slate-800 leading-snug">
                  “{WEEK_GUIDE_PROMPT}”
                </p>
                <button
                  type="button"
                  onClick={handleSpeakGuide}
                  className={`mt-1 inline-flex items-center gap-1 text-[11px] sm:text-xs font-extrabold transition-colors cursor-pointer ${
                    isMath
                      ? 'text-[#D4620E] hover:text-[#B44D06]'
                      : 'text-[#188055] hover:text-[#0F613F]'
                  }`}
                >
                  <Volume2 className="w-3.5 h-3.5 shrink-0" />
                  <span>Nghe hướng dẫn</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 2. TWO PRACTICE MODES (UNIFIED SUBJECT PALETTE) ==================== */}
      <section
        aria-label="Chọn chế độ luyện tập"
        className={`rounded-[24px] p-4 sm:p-5 border-[1.5px] border-b-[3px] space-y-3 ${
          isMath
            ? 'bg-[#FFFDF7] border-[#FDE68A] border-b-[#F5C15C]'
            : 'bg-[#FAFFFC] border-[#BBF0D5] border-b-[#7BD5AA]'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2
            className={`text-base sm:text-lg font-extrabold ${
              isMath ? 'text-[#7C2D12]' : 'text-[#0F5132]'
            }`}
          >
            Chọn chế độ luyện tập
          </h2>
          {isSingleModeOnly && (
            <span className="text-xs font-bold text-slate-500">
              Tuần {minWeek} luyện tập trực tiếp kiến thức trong tuần
            </span>
          )}
        </div>

        <div
          className={`grid gap-3 ${
            isSingleModeOnly ? 'grid-cols-1 max-w-xl' : 'grid-cols-1 sm:grid-cols-2'
          }`}
        >
          {/* Mode 1: Luyện tập trong tuần */}
          {(() => {
            const isActive = activeMode === 'single_week';
            return (
              <button
                type="button"
                aria-pressed={isActive}
                onClick={() => {
                  sound.playPop();
                  setSelectedMode('single_week');
                }}
                className={`text-left p-3.5 sm:p-4 rounded-[20px] border-[1.5px] border-b-[3px] transition-all flex items-center gap-3.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${
                  isActive
                    ? isMath
                      ? 'bg-[#FFF6DA] border-[#FF8A34] border-b-[#D4620E] shadow-xs focus-visible:ring-[#FFC107]'
                      : 'bg-[#E6F9EF] border-[#23A36B] border-b-[#157A52] shadow-xs focus-visible:ring-[#45C98A]'
                    : isMath
                    ? 'bg-white border-[#FDE68A] hover:border-[#FFC107] hover:bg-[#FFFBF0] focus-visible:ring-[#FFC107]'
                    : 'bg-white border-[#CBEFDA] hover:border-[#45C98A] hover:bg-[#F4FCF8] focus-visible:ring-[#45C98A]'
                }`}
              >
                <div
                  className={`w-11 h-11 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center shrink-0 transition-colors ${
                    isActive
                      ? isMath
                        ? 'bg-gradient-to-br from-[#FFC107] to-[#FF8A34] text-white'
                        : 'bg-gradient-to-br from-[#45C98A] to-[#23A36B] text-white'
                      : isMath
                      ? 'bg-[#FFF4D1] text-[#D4620E]'
                      : 'bg-[#E6F9EF] text-[#188055]'
                  }`}
                >
                  <Calendar className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-sm sm:text-base font-extrabold leading-snug ${
                        isMath ? 'text-[#7C2D12]' : 'text-[#0F5132]'
                      }`}
                    >
                      Luyện tập trong tuần
                    </span>
                    {isActive && (
                      <CheckCircle2
                        className={`w-5 h-5 shrink-0 ${
                          isMath ? 'text-[#F47B20]' : 'text-[#1E9C6B]'
                        }`}
                      />
                    )}
                  </div>
                  <p className="text-xs sm:text-[13px] text-slate-600 font-medium mt-0.5 leading-snug">
                    Luyện tập kiến thức của tuần đã chọn.
                  </p>
                </div>
              </button>
            );
          })()}

          {/* Mode 2: Ôn tập tổng hợp kiến thức đã học */}
          {!isSingleModeOnly &&
            (() => {
              const isActive = activeMode === 'cumulative_to_week';
              return (
                <button
                  type="button"
                  aria-pressed={isActive}
                  aria-label="Ôn tập tổng hợp kiến thức đã học"
                  onClick={() => {
                    sound.playPop();
                    setSelectedMode('cumulative_to_week');
                  }}
                  className={`text-left p-3.5 sm:p-4 rounded-[20px] border-[1.5px] border-b-[3px] transition-all flex items-center gap-3.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${
                    isActive
                      ? isMath
                        ? 'bg-[#FFF6DA] border-[#FF8A34] border-b-[#D4620E] shadow-xs focus-visible:ring-[#FFC107]'
                        : 'bg-[#E6F9EF] border-[#23A36B] border-b-[#157A52] shadow-xs focus-visible:ring-[#45C98A]'
                      : isMath
                      ? 'bg-white border-[#FDE68A] hover:border-[#FFC107] hover:bg-[#FFFBF0] focus-visible:ring-[#FFC107]'
                      : 'bg-white border-[#CBEFDA] hover:border-[#45C98A] hover:bg-[#F4FCF8] focus-visible:ring-[#45C98A]'
                  }`}
                >
                  <div
                    className={`w-11 h-11 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center shrink-0 transition-colors ${
                      isActive
                        ? isMath
                          ? 'bg-gradient-to-br from-[#FFC107] to-[#FF8A34] text-white'
                          : 'bg-gradient-to-br from-[#45C98A] to-[#23A36B] text-white'
                        : isMath
                        ? 'bg-[#FFF4D1] text-[#D4620E]'
                        : 'bg-[#E6F9EF] text-[#188055]'
                    }`}
                  >
                    <BookOpen className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-sm sm:text-base font-extrabold leading-snug ${
                          isMath ? 'text-[#7C2D12]' : 'text-[#0F5132]'
                        }`}
                      >
                        Ôn tập tổng hợp
                      </span>
                      {isActive && (
                        <CheckCircle2
                          className={`w-5 h-5 shrink-0 ${
                            isMath ? 'text-[#F47B20]' : 'text-[#1E9C6B]'
                          }`}
                        />
                      )}
                    </div>
                    <p className="text-xs sm:text-[13px] text-slate-600 font-medium mt-0.5 leading-snug">
                      Ôn lại kiến thức đã học đến tuần đã chọn.
                    </p>
                  </div>
                </button>
              );
            })()}
        </div>
      </section>

      {/* ==================== 3. CLEAN RESPONSIVE WEEK GRID ==================== */}
      <section
        aria-label={`Chọn tuần học từ tuần ${minWeek} đến tuần ${maxWeek}`}
        className={`rounded-[24px] p-4 sm:p-5 border-[1.5px] border-b-[3px] space-y-3.5 ${
          isMath
            ? 'bg-[#FFFDF7] border-[#FDE68A] border-b-[#F5C15C]'
            : 'bg-[#FAFFFC] border-[#BBF0D5] border-b-[#7BD5AA]'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2
              className={`text-base sm:text-lg font-extrabold ${
                isMath ? 'text-[#7C2D12]' : 'text-[#0F5132]'
              }`}
            >
              Chọn tuần học ({semesterLabel}: Tuần {minWeek} – Tuần {maxWeek})
            </h2>
            <p className="text-xs sm:text-[13px] text-slate-600 font-medium mt-0.5">
              Chỉ mở các tuần phù hợp với chương trình; không xuất hiện kiến thức của tuần chưa học.
            </p>
          </div>

          {selectedWeek !== null && (
            <span
              className={`px-3 py-1 rounded-xl text-xs sm:text-sm font-extrabold whitespace-nowrap ${
                isMath
                  ? 'bg-[#FFF2CC] text-[#9A3412] border border-[#FCD34D]'
                  : 'bg-[#E3F8EE] text-[#0F5132] border border-[#86E0B5]'
              }`}
            >
              Đang chọn: Tuần {selectedWeek}
            </span>
          )}
        </div>

        {/* Clean Week Tiles: 3 cols mobile, 4–5 cols tablet, 6 cols desktop */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-2.5 sm:gap-3">
          {weeksList.map((w) => {
            const availableCount = getAvailableCountForWeek(w);
            const hasWeekBank = availableCount > 0;
            const isSelected = selectedWeek === w;
            const isWeekDone = hasWeekBank && completedWeeksSet.has(w);

            return (
              <button
                key={w}
                type="button"
                disabled={!hasWeekBank}
                aria-pressed={isSelected}
                aria-label={
                  hasWeekBank
                    ? isWeekDone
                      ? `Tuần ${w} (Đã xong)`
                      : `Tuần ${w}`
                    : `Tuần ${w} chưa có nội dung cho trò chơi này`
                }
                title={
                  hasWeekBank
                    ? activeMode === 'cumulative_to_week'
                      ? `Tuần ${w}${isWeekDone ? ' · Đã xong' : ''} (${availableCount} câu ôn tập từ Tuần ${minWeek} đến Tuần ${w})`
                      : `Tuần ${w}${isWeekDone ? ' · Đã xong' : ''} (${availableCount} câu trong ngân hàng tuần này)`
                    : `Tuần ${w}: chưa có nội dung phù hợp cho trò chơi này`
                }
                onClick={() => handleSelectWeek(w)}
                className={`relative rounded-2xl p-2.5 sm:p-3 min-h-[82px] sm:min-h-[88px] border-[1.5px] border-b-[3px] flex flex-col items-center justify-center gap-0.5 transition-all select-none focus-visible:outline-none focus-visible:ring-2 ${
                  !hasWeekBank
                    ? 'bg-slate-50/90 border-slate-200/80 border-b-slate-200 text-slate-300 cursor-not-allowed'
                    : isSelected
                    ? isMath
                      ? 'bg-gradient-to-b from-[#FF9C3B] to-[#F47B20] border-[#C85A0A] border-b-[#B44D06] text-white shadow-sm cursor-pointer focus-visible:ring-[#FFC107]'
                      : 'bg-gradient-to-b from-[#34C585] to-[#1E9C6B] border-[#14704C] border-b-[#0E593B] text-white shadow-sm cursor-pointer focus-visible:ring-[#45C98A]'
                    : isWeekDone
                    ? 'bg-[#EAFBF1] border-[#45C98A] border-b-[#22A06B] hover:bg-[#DCF7E8] hover:border-[#23A36B] text-[#0F5132] active:translate-y-0.5 cursor-pointer focus-visible:ring-[#45C98A]'
                    : isMath
                    ? 'bg-white border-[#FCD34D]/90 border-b-[#F5B942] hover:bg-[#FFF8DE] hover:border-[#FFA726] text-[#7C2D12] active:translate-y-0.5 cursor-pointer focus-visible:ring-[#FFC107]'
                    : 'bg-white border-[#86E0B5]/90 border-b-[#45C98A] hover:bg-[#EBFBF3] hover:border-[#23A36B] text-[#0F5132] active:translate-y-0.5 cursor-pointer focus-visible:ring-[#45C98A]'
                }`}
              >
                {isSelected && (
                  <span
                    aria-hidden="true"
                    className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-white/25 text-white flex items-center justify-center"
                  >
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </span>
                )}

                <span
                  className={`text-[11px] sm:text-xs font-bold leading-none ${
                    isSelected
                      ? 'text-white/90'
                      : !hasWeekBank
                      ? 'text-slate-300'
                      : isWeekDone
                      ? 'text-[#188055]'
                      : 'text-slate-500'
                  }`}
                >
                  Tuần
                </span>
                <span className="text-2xl sm:text-[26px] font-extrabold leading-tight">
                  {w}
                </span>

                {isWeekDone && (
                  <span
                    className={`inline-flex items-center justify-center gap-0.5 text-[10px] sm:text-[11px] font-extrabold leading-none mt-0.5 ${
                      isSelected ? 'text-white/95' : 'text-[#15803D]'
                    }`}
                  >
                    <Check className="w-3 h-3 stroke-[3] shrink-0" />
                    <span>Đã xong</span>
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Selected Week Syllabus Focus (1 clean line when a week is selected) */}
        {selectedSyllabus && (
          <div
            className={`px-3.5 py-2.5 rounded-2xl bg-white border text-xs sm:text-[13px] text-slate-700 font-medium leading-relaxed ${
              isMath ? 'border-[#FDE68A]' : 'border-[#BBF0D5]'
            }`}
          >
            <span className={`font-extrabold ${isMath ? 'text-[#B45309]' : 'text-[#157A52]'}`}>
              Trọng tâm Tuần {selectedSyllabus.week}:
            </span>{' '}
            {selectedSyllabus.focusSummary}
          </div>
        )}
      </section>

      {/* ==================== 4. CONCISE CONFIRMATION & START PLAY BAR ==================== */}
      <section
        aria-label="Xác nhận và bắt đầu chơi"
        className={`rounded-[24px] p-4 sm:p-5 border-[1.5px] border-b-[3px] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 ${
          isMath
            ? 'bg-gradient-to-r from-[#FFFDF7] to-[#FFF6DA] border-[#FFC107]/85 border-b-[#EE9B12]/85'
            : 'bg-gradient-to-r from-[#FFFDF7] to-[#EBFBF3] border-[#45C98A]/85 border-b-[#22A06B]/85'
        }`}
      >
        <div className="space-y-1 min-w-0">
          <p
            className={`text-base sm:text-lg font-extrabold leading-snug ${
              isMath ? 'text-[#7C2D12]' : 'text-[#0F5132]'
            }`}
          >
            {selectionSummaryTitle}
          </p>

          {selectedWeek === null ? (
            <p className="text-xs sm:text-[13px] text-slate-600 font-medium">
              Tổng ngân hàng {semesterLabel.toLowerCase()}:{' '}
              <strong className="text-slate-800">{bankStats.totalBankCount} câu</strong> · Chọn tuần để xem số câu phù hợp.
            </p>
          ) : effectiveCountForSelection === 0 ? (
            <div className="flex items-start gap-1.5 text-xs sm:text-[13px] text-rose-700 font-bold">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>
                Phạm vi {getWeekFilterSummaryLabel({ mode: activeMode, completedWeek: selectedWeek }, semester)} chưa có câu hỏi phù hợp.
              </span>
            </div>
          ) : (
            <p className="text-xs sm:text-[13px] text-slate-600 font-semibold">
              Ngân hàng phù hợp:{' '}
              <strong className={isMath ? 'text-[#B45309]' : 'text-[#157A52]'}>
                {effectiveCountForSelection} câu
              </strong>
              <span aria-hidden="true" className="mx-1.5 text-slate-300">
                •
              </span>
              Mỗi lượt chơi:{' '}
              <strong className="text-slate-800">{questionsInTurn} câu</strong>
            </p>
          )}
        </div>

        <button
          type="button"
          disabled={!canStart}
          onClick={handleConfirmStart}
          className={`w-full sm:w-auto min-w-[210px] min-h-[50px] px-7 py-3 rounded-2xl border-b-[4px] font-extrabold text-sm sm:text-base inline-flex items-center justify-center gap-2 transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 ${
            canStart
              ? isMath
                ? 'bg-gradient-to-b from-[#FF9C3B] to-[#F47B20] hover:from-[#FF8F29] hover:to-[#E46B12] border-[#C85A0A] text-white shadow-sm active:translate-y-0.5 cursor-pointer focus-visible:ring-[#FFC107]'
                : 'bg-gradient-to-b from-[#34C585] to-[#1E9C6B] hover:from-[#2AB97A] hover:to-[#188B5E] border-[#14704C] text-white shadow-sm active:translate-y-0.5 cursor-pointer focus-visible:ring-[#45C98A]'
              : 'bg-slate-200 border-slate-300 text-slate-400 cursor-not-allowed'
          }`}
        >
          <Play className="w-4 h-4 fill-current shrink-0" />
          <span>{canStart ? 'Bắt đầu chơi' : 'Chọn tuần học'}</span>
        </button>
      </section>
    </div>
  );
};
