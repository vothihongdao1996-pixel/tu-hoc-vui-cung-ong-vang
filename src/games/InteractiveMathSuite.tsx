import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Home, RotateCcw } from 'lucide-react';
import {
  GameDefinition,
  StudentProfile,
  GameMode,
  DifficultyLevel,
  AssignmentItem,
  Semester,
  WeekFilterConfig,
} from '../types';
import { GameContainer } from '../components/GameContainer';
import { sound } from '../utils/sound';
import { ChiecTuLanh3DSvg } from '../components/ShapeCardGraphics';
import { ShapeVisualOptionGrid } from '../components/ShapeVisualOptionGrid';
import {
  shuffleMathOptions,
  formatConciseClockOption,
  buildMathWordProblemSpeech,
} from '../utils/mathOptionShuffle';
import { getApprovedWeekMapForGame, getAssignmentQuestionsForPlay } from '../utils/questionBank';
import { getRichBankForGameBySemester } from '../utils/semesterClassifier';
import { sampleGameSession } from '../utils/sessionSampler';
import { MATH_HK1_GAME_IDS, MATH_HK2_GAME_IDS, sampleSmartVnHk1Session } from '../utils/smartVnHk1Selector';
import {
  filterPoolByWeekScope,
  getWeekFilterSessionKey,
  getWeekFilterSummaryLabel,
  isWeekFilterActive,
} from '../utils/weekFilter';
import { AppliedMathGamesSuite } from './AppliedMathGamesSuite';
import { MathGame3_GhepTheSo } from './MathGame3_GhepTheSo';
import {
  MATH2_MISSING_NUMBER_BANK30,
  MATH3_GROUP_MATCH_BANK30,
  MATH5_SYMBOL_COMPARE_BANK30,
  MATH6_ORDER_NUMBERS_BANK30,
  MATH8_SUBTRACTION_BANK30,
  MATH9_EQUATION_CHOICE_BANK30,
  MATH10_GEOMETRY_BANK30,
  MATH11_PICTURE_WORD_BANK30,
  MATH12_CHALLENGE_BANK30,
  MATH13_TENS_UNITS_BANK30,
  MATH14_TRAIN_100_BANK30,
  MATH15_3D_SHAPES_BANK30,
  MATH16_MEASUREMENT_BANK30,
  MATH17_CLOCK_BANK30,
  MATH18_CALENDAR_BANK30,
  MATH19_ROBOT_PATH_BANK30,
} from '../data/questionsMathBank30';
import { MATH20_MARKET_BANK, RichMarketQuestion } from '../data/questionsMath20Market';

interface InteractiveMathSuiteProps {
  game: GameDefinition;
  student: StudentProfile | null;
  mode: GameMode;
  level: DifficultyLevel;
  semester?: Semester;
  weekFilter?: WeekFilterConfig | null;
  assignment?: AssignmentItem | null;
  onChangeWeek?: () => void;
  onBackToMenu: () => void;
}

export const InteractiveMathSuite: React.FC<InteractiveMathSuiteProps> = ({
  game,
  student,
  mode,
  level,
  semester,
  weekFilter,
  assignment,
  onChangeWeek,
  onBackToMenu,
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [sessionSeed, setSessionSeed] = useState(0);

  // Interaction states
  const [selectedAns, setSelectedAns] = useState<any>(null);
  const [orderedItems, setOrderedItems] = useState<number[]>([]);

  const gameNumber = game.number;
  const activeAssignment = mode === 'assignment' && assignment?.gameId === game.id ? assignment : null;
  const resolvedSemester: Semester = semester || 'hk1';
  const assignedBankQuestions = useMemo(
    () =>
      activeAssignment
        ? getAssignmentQuestionsForPlay(game.id, activeAssignment, {
            studentId: student?.id,
            attemptSeed: sessionSeed,
            semester: resolvedSemester,
          })
        : [],
    [
      activeAssignment?.id,
      activeAssignment?.questionCount,
      activeAssignment?.questionIds?.join(','),
      game.id,
      student?.id,
      sessionSeed,
      resolvedSemester,
    ]
  );

  const isMathHk1Weekly =
    (resolvedSemester === 'hk1' && MATH_HK1_GAME_IDS.has(game.id)) ||
    (resolvedSemester === 'hk2' && MATH_HK2_GAME_IDS.has(game.id));
  const defaultWeek = resolvedSemester === 'hk2' ? 35 : 18;
  const resolvedWeekFilter = isMathHk1Weekly ? weekFilter : null;
  const resolvedOnChangeWeek = isMathHk1Weekly ? onChangeWeek : undefined;
  const weekFilterKey = getWeekFilterSessionKey(resolvedWeekFilter, resolvedSemester);

  // Sample 10 non-repeating questions STRICTLY from the active semester's bank for Free Play / Test mode;
  // keep exact teacher-configured assignment questions untouched in Assignment mode.
  const semesterRichBank = useMemo(
    () => getRichBankForGameBySemester(game.id, resolvedSemester),
    [game.id, resolvedSemester]
  );

  const approvedWeekMap = useMemo(
    () => (isMathHk1Weekly ? getApprovedWeekMapForGame(game.id, resolvedSemester) : new Map<string, number>()),
    [game.id, resolvedSemester, isMathHk1Weekly]
  );

  const weekFilteredBank = useMemo(() => {
    if (!isMathHk1Weekly || !isWeekFilterActive(resolvedWeekFilter)) return semesterRichBank;
    return filterPoolByWeekScope(semesterRichBank, resolvedWeekFilter, resolvedSemester, approvedWeekMap, defaultWeek);
  }, [
    semesterRichBank,
    approvedWeekMap,
    isMathHk1Weekly,
    resolvedSemester,
    defaultWeek,
    resolvedWeekFilter?.mode,
    resolvedWeekFilter?.completedWeek,
  ]);

  const freePlayPool = useMemo(() => {
    if (activeAssignment) return [];
    if (!weekFilteredBank || weekFilteredBank.length === 0) return [];
    if (isMathHk1Weekly) {
      return sampleSmartVnHk1Session(game.id, weekFilteredBank, {
        count: Math.min(10, weekFilteredBank.length),
        semester: resolvedSemester,
        weekFilter: resolvedWeekFilter,
        weekMap: approvedWeekMap,
        defaultWeek,
        studentId: student?.id,
        scopeKey: weekFilterKey,
      });
    }
    return sampleGameSession(game.id, weekFilteredBank, { count: 10, semesterKey: resolvedSemester });
  }, [
    activeAssignment?.id,
    game.id,
    weekFilteredBank,
    isMathHk1Weekly,
    resolvedWeekFilter?.mode,
    resolvedWeekFilter?.completedWeek,
    approvedWeekMap,
    student?.id,
    weekFilterKey,
    resolvedSemester,
    sessionSeed,
  ]);

  const resolvePool = <T,>(fallback: T[]): T[] => {
    if (activeAssignment && assignedBankQuestions.length > 0) {
      const usedRichIds = new Set<string>(
        assignedBankQuestions
          .filter((b) => Boolean(b.data))
          .map((b) => String((b.data as any)?.id || b.id))
      );
      const unusedFallbacks = (semesterRichBank as T[]).filter(
        (item: any) => !usedRichIds.has(String(item?.id || ''))
      );
      let unusedIdx = 0;
      const fallbackRich =
        (assignedBankQuestions.find((b) => Boolean(b.data))?.data as T | undefined) ??
        (semesterRichBank[0] as T | undefined) ??
        fallback[0];
      return assignedBankQuestions.map((b) => {
        if (b.data) return b.data as T;
        const uniqueFallback = unusedFallbacks[unusedIdx++];
        return uniqueFallback ?? fallbackRich;
      });
    }
    if (freePlayPool.length > 0) return freePlayPool as T[];
    if (weekFilteredBank.length > 0) return weekFilteredBank as T[];
    if (semesterRichBank.length > 0) return semesterRichBank as T[];
    return fallback;
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedAns(null);
    setOrderedItems([]);
    setSessionSeed((s) => s + 1);
  };

  useEffect(() => {
    setSelectedAns(null);
    setOrderedItems([]);
  }, [currentIdx, game.id, resolvedSemester, activeAssignment?.id, sessionSeed, weekFilterKey]);

  // Delegate 5 Applied Math games (math-21..25) to dedicated AppliedMathGamesSuite
  if (gameNumber >= 21 && gameNumber <= 25) {
    return (
      <AppliedMathGamesSuite
        game={game}
        student={student}
        mode={mode}
        level={level}
        semester={semester}
        weekFilter={weekFilter}
        assignment={assignment}
        onChangeWeek={onChangeWeek}
        onBackToMenu={onBackToMenu}
      />
    );
  }

  if (!activeAssignment && isMathHk1Weekly && isWeekFilterActive(resolvedWeekFilter) && weekFilteredBank.length === 0) {
    return (
      <div className="w-full max-w-2xl mx-auto bg-white rounded-3xl p-6 sm:p-10 border-4 border-amber-300 shadow-xl text-center space-y-5">
        <div className="text-6xl">{game.icon}</div>
        <h2 className="text-xl sm:text-2xl font-black text-slate-800">{game.name}</h2>
        <div className="p-4 rounded-2xl bg-amber-50 border-2 border-amber-200 text-amber-950 font-bold text-sm sm:text-base leading-relaxed">
          Chưa có câu hỏi của trò chơi này trong phạm vi{' '}
          <span className="text-orange-700 font-black">
            {getWeekFilterSummaryLabel(resolvedWeekFilter!, resolvedSemester)}
          </span>
          . Hệ thống không lấy câu hỏi ở các tuần chưa học.
        </div>
        <button
          type="button"
          onClick={resolvedOnChangeWeek || onBackToMenu}
          className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm inline-flex items-center gap-2 shadow-md cursor-pointer"
        >
          <Home className="w-4 h-4" /> Quay lại chọn tuần hoặc trò chơi khác
        </button>
      </div>
    );
  }

  // Fallback standard card if teacher approved custom/expanded question without legacy .data payload in assignment mode
  if (activeAssignment && assignedBankQuestions.length > 0 && gameNumber !== 11) {
    const bankQ = assignedBankQuestions[currentIdx % assignedBankQuestions.length];
    if (!bankQ.data) {
      return (
        <GameContainer
          game={game}
          student={student}
          mode={mode}
          level={level}
          semester={semester}
        assignment={activeAssignment}
          totalQuestions={assignedBankQuestions.length}
          currentQuestionIndex={currentIdx}
          promptText={bankQ.prompt}
          instructions="Bé hãy đọc kỹ câu hỏi và chọn đáp án đúng nhé!"
          hint={bankQ.hint}
          explanation={bankQ.explanation || `Đúng rồi! Đáp án chính xác là ${bankQ.correctAnswer}!`}
          onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
          onRestartGame={handleRestart}
          onBackToMenu={onBackToMenu}
        >
          {({ handleAnswerSubmit, hasSubmitted, isCorrect }) => (
            <div className="w-full max-w-xl mx-auto space-y-5 text-center">
              {bankQ.itemGraphicType === 'refrigerator_3d' ? (
                <div className="p-5 bg-sky-50/70 rounded-3xl border-2 border-sky-200 flex justify-center">
                  <ChiecTuLanh3DSvg className="w-40 h-48 sm:w-48 sm:h-56 object-contain" />
                </div>
              ) : bankQ.imageEmoji ? (
                <div className="p-6 bg-amber-50 rounded-3xl border-3 border-amber-300 text-5xl">
                  {bankQ.imageEmoji}
                </div>
              ) : null}
              <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
                {bankQ.options.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    disabled={hasSubmitted}
                    onClick={() => {
                      if (hasSubmitted) return;
                      setSelectedAns(opt);
                      handleAnswerSubmit(opt.trim() === bankQ.correctAnswer.trim());
                    }}
                    className={`py-4 px-4 rounded-2xl font-black text-xl shadow-md transition-all active:scale-95 btn-game-3d ${
                      selectedAns === opt
                        ? hasSubmitted
                          ? isCorrect
                            ? 'bg-emerald-500 text-white'
                            : 'bg-rose-500 text-white'
                          : 'bg-amber-400 text-amber-950'
                        : 'bg-white border-2 border-amber-300 text-amber-950 hover:bg-amber-50'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}
        </GameContainer>
      );
    }
  }

  // Render Game 2: Tìm số còn thiếu
  if (gameNumber === 2) {
    const pool = resolvePool(MATH2_MISSING_NUMBER_BANK30);
    const q = pool[currentIdx % pool.length];
    const hasThreeDigitInSeq = q.sequence.some((n) => n !== null && Math.abs(n) >= 100) || Math.abs(q.correctAnswer) >= 100;

    return (
      <GameContainer
        game={game}
        student={student}
        mode={mode}
        level={level}
        semester={semester}
        weekFilter={resolvedWeekFilter}
        assignment={activeAssignment}
        totalQuestions={pool.length}
        currentQuestionIndex={currentIdx}
        activeQuestion={q}
        promptText={q.prompt}
        instructions="Quan sát dãy số và chọn số còn thiếu vào ô có dấu hỏi nhé!"
        hint={q.hint}
        explanation={`Đúng rồi! Số còn thiếu trong dãy số là ${q.correctAnswer}. ${q.ruleDescription}.`}
        hintLevel2="Quan sát các số đứng trước và đứng sau ô có dấu hỏi để tìm quy luật của dãy số nhé!"
        onChangeWeek={resolvedOnChangeWeek}
        onNextQuestion={() => {
          setSelectedAns(null);
          setCurrentIdx((prev) => prev + 1);
        }}
        onRestartGame={handleRestart}
        onBackToMenu={onBackToMenu}
      >
        {({ handleAnswerSubmit, hasSubmitted, isCorrect }) => (
          <div className="w-full max-w-3xl mx-auto space-y-4 sm:space-y-5 text-center">
            {/* Đoàn tàu dãy số sinh động, tận dụng toàn chiều rộng */}
            <div className="w-full px-2.5 sm:px-5 pt-4 sm:pt-5 pb-4 bg-gradient-to-b from-sky-50 via-white to-amber-50/80 rounded-3xl border-3 border-sky-200 shadow-inner overflow-hidden">
              <div className="relative w-full pb-3.5">
                {/* Hàng đầu tàu + 5 toa tàu nối liền nhau */}
                <div className="flex items-end justify-center w-full">
                  {/* Đầu tàu hỏa mini (hiển thị từ máy tính bảng / máy tính để tối ưu không gian điện thoại) */}
                  <div
                    className="hidden sm:flex shrink-0 items-end mr-0.5 translate-y-3 select-none"
                    aria-hidden="true"
                  >
                    <svg
                      viewBox="0 0 92 96"
                      className="w-[78px] md:w-[92px] h-auto block"
                    >
                      {/* Khói tàu trắng nhẹ */}
                      <circle cx="26" cy="14" r="6" fill="#e0f2fe" stroke="#bae6fd" strokeWidth="1.5" />
                      <circle cx="37" cy="9" r="8" fill="#f0f9ff" stroke="#bae6fd" strokeWidth="1.5" />
                      {/* Ống khói */}
                      <rect x="20" y="24" width="12" height="18" rx="2.5" fill="#1e293b" />
                      <rect x="17" y="21" width="18" height="5" rx="2" fill="#dc2626" />
                      {/* Cabin lái tàu */}
                      <rect x="46" y="16" width="42" height="62" rx="7" fill="#ef4444" stroke="#991b1b" strokeWidth="3" />
                      <rect x="42" y="12" width="50" height="8" rx="4" fill="#fbbf24" stroke="#b45309" strokeWidth="2.2" />
                      <rect x="54" y="26" width="26" height="22" rx="4" fill="#e0f2fe" stroke="#991b1b" strokeWidth="2.5" />
                      {/* Thân mũi tàu */}
                      <path
                        d="M14 42 H48 V78 H14 Q8 78 8 72 V48 Q8 42 14 42 Z"
                        fill="#dc2626"
                        stroke="#991b1b"
                        strokeWidth="3"
                      />
                      {/* Đèn pha vàng & cản trước */}
                      <circle cx="10" cy="54" r="5" fill="#fde047" stroke="#b45309" strokeWidth="2" />
                      <polygon points="10,78 2,86 14,86" fill="#f59e0b" stroke="#92400e" strokeWidth="2" strokeLinejoin="round" />
                      {/* Hai bánh xe đầu tàu */}
                      <circle cx="28" cy="82" r="11" fill="#1e293b" stroke="#0f172a" strokeWidth="2.5" />
                      <circle cx="28" cy="82" r="4.5" fill="#fbbf24" />
                      <circle cx="68" cy="80" r="13" fill="#1e293b" stroke="#0f172a" strokeWidth="2.5" />
                      <circle cx="68" cy="80" r="5.5" fill="#fbbf24" />
                    </svg>
                  </div>

                  {/* Thanh nối đầu tàu với toa đầu tiên */}
                  <div
                    className="hidden sm:block w-2.5 h-2.5 mb-7 bg-slate-700 rounded-xs shrink-0"
                    aria-hidden="true"
                  />

                  {/* 5 toa tàu dãy số */}
                  <div className="flex-1 flex items-end justify-between min-w-0">
                    {q.sequence.map((num, i) => {
                      const isMissing = num === null;
                      const showFilledValue = isMissing && hasSubmitted && isCorrect === true;
                      const displayedValue = isMissing
                        ? showFilledValue
                          ? q.correctAnswer
                          : '?'
                        : num;
                      const isThreeDigit = String(displayedValue).length >= 3;

                      return (
                        <React.Fragment key={i}>
                          {i > 0 && (
                            <div
                              className="w-1.5 sm:w-2.5 md:w-3 h-2 sm:h-2.5 mb-7 sm:mb-8 bg-slate-700 rounded-xs shrink-0"
                              aria-hidden="true"
                            />
                          )}
                          <div className="flex-1 min-w-0 flex flex-col items-center">
                            {/* Nóc toa tàu */}
                            <div
                              className={`w-[92%] h-2.5 sm:h-3 rounded-t-xl border-x-2 border-t-2 transition-colors ${
                                isMissing
                                  ? showFilledValue
                                    ? 'bg-emerald-500 border-emerald-700'
                                    : 'bg-amber-400 border-amber-600'
                                  : 'bg-sky-500 border-sky-700'
                              }`}
                            />
                            {/* Thân toa tàu */}
                            <div
                              className={`relative w-full h-[86px] sm:h-[104px] md:h-[114px] px-1 rounded-2xl flex items-center justify-center shadow-md border-3 transition-all ${
                                isMissing
                                  ? showFilledValue
                                    ? 'bg-emerald-50 border-emerald-500 ring-4 ring-emerald-200/80'
                                    : 'bg-amber-100/95 border-dashed border-amber-500'
                                  : 'bg-white border-sky-400'
                              }`}
                            >
                              {/* Ô khung chữ số sáng rõ */}
                              <div
                                className={`w-[88%] h-[74%] rounded-xl flex items-center justify-center px-0.5 ${
                                  isMissing
                                    ? showFilledValue
                                      ? 'bg-emerald-500 text-white shadow-inner'
                                      : 'bg-amber-200/75 text-amber-900'
                                    : 'bg-sky-50/70 text-slate-900'
                                }`}
                              >
                                <span
                                  className={`font-black tabular-nums leading-none whitespace-nowrap select-none ${
                                    isThreeDigit || hasThreeDigitInSeq
                                      ? 'text-2xl sm:text-3xl md:text-4xl'
                                      : 'text-3xl sm:text-4xl md:text-[44px]'
                                  }`}
                                >
                                  {displayedValue}
                                </span>
                              </div>

                              {/* Bánh xe toa tàu sinh động */}
                              <div
                                className="absolute -bottom-3 sm:-bottom-3.5 inset-x-0 flex items-center justify-around px-1.5 sm:px-3"
                                aria-hidden="true"
                              >
                                <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-slate-800 border-2 border-slate-950 flex items-center justify-center shadow-xs">
                                  <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-amber-400" />
                                </div>
                                <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-slate-800 border-2 border-slate-950 flex items-center justify-center shadow-xs">
                                  <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-amber-400" />
                                </div>
                              </div>
                            </div>
                          </div>
                        </React.Fragment>
                      );
                    })}
                  </div>
                </div>

                {/* Đường ray tàu hỏa phía dưới */}
                <div className="mt-3 sm:mt-3.5 w-full flex flex-col items-center" aria-hidden="true">
                  <div className="w-full h-1.5 bg-slate-500 rounded-full shadow-2xs" />
                  <div className="w-[96%] flex items-center justify-between px-1 mt-0.5">
                    {Array.from({ length: 14 }).map((_, idx) => (
                      <div key={idx} className="w-2.5 sm:w-3.5 h-1.5 bg-amber-800/70 rounded-xs" />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Các ô đáp án số lớn rõ nét */}
            <div className="space-y-2.5">
              <p className="text-sm sm:text-base font-extrabold text-slate-700">
                Chọn số thích hợp
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 w-full max-w-2xl mx-auto">
                {shuffleMathOptions(q.options, `m2-${q.id}-${currentIdx}-${sessionSeed}`).map((opt) => {
                  const isPicked = selectedAns === opt;
                  const isTrueOption = opt === q.correctAnswer;
                  const optIsThreeDigit = String(opt).length >= 3;

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={hasSubmitted}
                      aria-label={`Chọn số ${opt}`}
                      onClick={() => {
                        if (hasSubmitted) return;
                        setSelectedAns(opt);
                        handleAnswerSubmit(opt === q.correctAnswer);
                      }}
                      className={`min-h-[76px] sm:min-h-[88px] px-3 py-3 rounded-2xl whitespace-nowrap flex items-center justify-center shadow-md transition-all active:scale-95 btn-game-3d ${
                        optIsThreeDigit
                          ? 'text-3xl sm:text-4xl font-black tabular-nums leading-none'
                          : 'math-option-digit'
                      } ${
                        isPicked
                          ? hasSubmitted
                            ? isCorrect
                              ? 'bg-emerald-500 border-2 border-emerald-600 text-white ring-4 ring-emerald-200'
                              : 'bg-rose-500 border-2 border-rose-600 text-white ring-4 ring-rose-200'
                            : 'bg-amber-400 border-2 border-amber-500 text-amber-950'
                          : hasSubmitted && isTrueOption
                            ? 'bg-emerald-50 border-2 border-emerald-500 text-emerald-800 ring-2 ring-emerald-300'
                            : 'bg-white border-2 border-amber-300 text-amber-950 hover:bg-amber-50 hover:border-amber-400'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </GameContainer>
    );
  }

  // Render Game 5: Điền dấu so sánh (Thống nhất cơ chế cân thăng bằng ở cả Học kì I & Học kì II)
  if (gameNumber === 5) {
    const pool = resolvePool(MATH5_SYMBOL_COMPARE_BANK30);
    const q = pool[currentIdx % pool.length];
    const compareDirection: 'left' | 'right' | 'equal' =
      q.numA > q.numB ? 'left' : q.numA < q.numB ? 'right' : 'equal';

    return (
      <GameContainer
        game={game}
        student={student}
        mode={mode}
        level={level}
        semester={semester}
        weekFilter={resolvedWeekFilter}
        assignment={activeAssignment}
        totalQuestions={pool.length}
        currentQuestionIndex={currentIdx}
        activeQuestion={q}
        promptText={q.prompt}
        instructions="So sánh hai số và chọn dấu lớn hơn (>), bằng (=) hoặc bé hơn (<) vào ô trống nhé!"
        hint={q.hint}
        explanation={`Đúng rồi! Số ${q.numA} ${q.correctSymbol === '>' ? 'lớn hơn' : q.correctSymbol === '<' ? 'bé hơn' : 'bằng'} số ${q.numB}. Do đó ta chọn dấu ${q.correctSymbol}!`}
        hintLevel2={
          resolvedSemester === 'hk1'
            ? 'Con hãy đếm thứ tự các số từ 0 đến 10: số đứng trước thì bé hơn, số đứng sau thì lớn hơn nhé!'
            : 'So sánh chữ số hàng chục trước: nếu hàng chục bằng nhau thì so sánh tiếp chữ số hàng đơn vị nhé!'
        }
        onChangeWeek={resolvedOnChangeWeek}
        onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
        onRestartGame={handleRestart}
        onBackToMenu={onBackToMenu}
      >
        {({ handleAnswerSubmit, hasSubmitted, isCorrect }) => {
          const showScaleResult = hasSubmitted && isCorrect === true;
          const beamAngle = !showScaleResult
            ? 0
            : compareDirection === 'left'
            ? -4.5
            : compareDirection === 'right'
            ? 4.5
            : 0;

          const leftCardOffsetClass = !showScaleResult
            ? 'translate-y-0'
            : compareDirection === 'left'
            ? 'translate-y-2.5 sm:translate-y-3 border-emerald-400 ring-2 ring-emerald-200'
            : compareDirection === 'right'
            ? '-translate-y-2.5 sm:-translate-y-3'
            : 'translate-y-0 border-emerald-400 ring-2 ring-emerald-200';

          const rightCardOffsetClass = !showScaleResult
            ? 'translate-y-0'
            : compareDirection === 'right'
            ? 'translate-y-2.5 sm:translate-y-3 border-emerald-400 ring-2 ring-emerald-200'
            : compareDirection === 'left'
            ? '-translate-y-2.5 sm:-translate-y-3'
            : 'translate-y-0 border-emerald-400 ring-2 ring-emerald-200';

          const activeSelected = hasSubmitted ? selectedAns : null;

          return (
            <div className="w-full max-w-xl mx-auto space-y-4 sm:space-y-5 text-center">
              <div className="px-4 py-5 sm:p-7 bg-gradient-to-b from-amber-50 via-orange-50/70 to-amber-50 rounded-3xl border-3 border-amber-300 shadow-inner">
                <div className="flex items-center justify-center gap-3 sm:gap-6 py-2.5 sm:py-3">
                  <div
                    className={`math-number-display text-amber-950 bg-white px-5 py-3.5 sm:px-7 sm:py-4 rounded-2xl shadow border-2 border-amber-200 min-w-[80px] sm:min-w-[108px] transition-all duration-700 ease-out ${leftCardOffsetClass}`}
                  >
                    {q.numA}
                  </div>

                  <div
                    className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border-2 sm:border-3 flex items-center justify-center math-number-display shadow-inner shrink-0 transition-all duration-300 ${
                      activeSelected
                        ? isCorrect
                          ? 'bg-emerald-50 border-emerald-500 border-solid text-emerald-600 scale-105'
                          : 'bg-rose-50 border-rose-400 border-solid text-rose-600'
                        : 'bg-amber-100 border-dashed border-amber-500 text-amber-600'
                    }`}
                  >
                    {activeSelected || '?'}
                  </div>

                  <div
                    className={`math-number-display text-amber-950 bg-white px-5 py-3.5 sm:px-7 sm:py-4 rounded-2xl shadow border-2 border-amber-200 min-w-[80px] sm:min-w-[108px] transition-all duration-700 ease-out ${rightCardOffsetClass}`}
                  >
                    {q.numB}
                  </div>
                </div>

                {/* Thanh cân & Trụ cân (Nằm ngang trước khi trả lời; chỉ nghiêng về phía số lớn hơn khi trả lời ĐÚNG) */}
                <div className="mt-2 flex flex-col items-center">
                  <div
                    className="w-[78%] max-w-xs h-2.5 rounded-full bg-gradient-to-r from-amber-500 via-amber-600 to-amber-500 shadow-sm transition-transform duration-700 ease-out origin-center"
                    style={{ transform: `rotate(${beamAngle}deg)` }}
                  />
                  <div className="w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-b-[18px] border-b-amber-700 -mt-0.5" />
                  <div className="w-20 h-2 bg-amber-800 rounded-full" />
                </div>

                {showScaleResult && (
                  <div className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-100/90 border border-emerald-300 text-emerald-900 text-xs sm:text-sm font-extrabold animate-fade-in">
                    <span>⚖️</span>
                    <span>
                      {compareDirection === 'left'
                        ? `Số ${q.numA} lớn hơn số ${q.numB} nên cân nghiêng sang bên trái!`
                        : compareDirection === 'right'
                        ? `Số ${q.numB} lớn hơn số ${q.numA} nên cân nghiêng sang bên phải!`
                        : `Hai số bằng nhau nên chiếc cân thăng bằng!`}
                    </span>
                  </div>
                )}
                {hasSubmitted && isCorrect === false && (
                  <div className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-100/95 border border-amber-300 text-amber-950 text-xs sm:text-sm font-bold animate-fade-in">
                    <span>🐝</span>
                    <span>Bé hãy quan sát kỹ hai số và so sánh lại nhé!</span>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-3 gap-3 sm:gap-4 max-w-md mx-auto">
                {[
                  { sym: '>', label: 'Lớn hơn' },
                  { sym: '=', label: 'Bằng nhau' },
                  { sym: '<', label: 'Bé hơn' },
                ].map(({ sym, label }) => {
                  const isSelected = activeSelected === sym;
                  return (
                    <button
                      key={sym}
                      type="button"
                      disabled={hasSubmitted}
                      onClick={() => {
                        if (hasSubmitted) return;
                        setSelectedAns(sym);
                        handleAnswerSubmit(sym === q.correctSymbol);
                      }}
                      className={`py-3 px-2 min-h-[82px] sm:min-h-[92px] rounded-2xl shadow-md transition-all active:scale-95 btn-game-3d flex flex-col items-center justify-center gap-1 cursor-pointer ${
                        isSelected
                          ? hasSubmitted
                            ? isCorrect
                              ? 'bg-emerald-500 text-white border-2 border-emerald-600'
                              : 'bg-rose-500 text-white border-2 border-rose-600'
                            : 'bg-amber-400 text-amber-950 border-2 border-amber-500'
                          : 'bg-white border-2 border-amber-300 text-amber-950 hover:bg-amber-50'
                      }`}
                    >
                      <span className="math-option-digit">{sym}</span>
                      <span className="text-xs sm:text-sm font-bold opacity-85 leading-tight">{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        }}
      </GameContainer>
    );
  }

  // Render Game 6: Sắp xếp các số
  if (gameNumber === 6) {
    const pool = resolvePool(MATH6_ORDER_NUMBERS_BANK30);
    const q = pool[currentIdx % pool.length];
    const hasThreeDigit = q.numbers.some((n) => Math.abs(n) >= 100);
    const numFontClass = hasThreeDigit
      ? 'text-3xl sm:text-4xl md:text-[42px]'
      : 'text-4xl sm:text-[42px] md:text-5xl';
    const gridColsClass =
      q.numbers.length === 3
        ? 'grid-cols-3'
        : q.numbers.length === 5
          ? 'grid-cols-5'
          : 'grid-cols-4';

    return (
      <GameContainer
        game={game}
        student={student}
        mode={mode}
        level={level}
        semester={semester}
        weekFilter={resolvedWeekFilter}
        assignment={activeAssignment}
        totalQuestions={pool.length}
        currentQuestionIndex={currentIdx}
        activeQuestion={q}
        promptText={q.prompt}
        instructions="Bé chạm vào từng số để xếp vào các ô trống theo đúng thứ tự yêu cầu. Nếu xếp nhầm, bé chạm vào số đã xếp hoặc bấm nút Làm lại màu cam nhé!"
        hint={q.hint}
        explanation={`Đúng rồi! Thứ tự các số được xếp chính xác là: ${q.correctOrder.join(', ')}!`}
        hintLevel2="Con hãy tìm số bé nhất để xếp trước (nếu xếp từ bé đến lớn), hoặc tìm số lớn nhất để xếp trước (nếu xếp từ lớn đến bé) nhé!"
        onChangeWeek={resolvedOnChangeWeek}
        onNextQuestion={() => {
          setOrderedItems([]);
          setCurrentIdx((prev) => prev + 1);
        }}
        onRestartGame={handleRestart}
        onBackToMenu={onBackToMenu}
      >
        {({ handleAnswerSubmit, hasSubmitted, isCorrect }) => {
          return (
            <div className="w-full max-w-2xl mx-auto space-y-4 sm:space-y-5 text-center">
              {/* Khay sắp xếp với các ô trống định sẵn */}
              <div className="p-3.5 sm:p-5 bg-gradient-to-b from-sky-50 via-white to-sky-50/40 rounded-3xl border-3 border-sky-200 shadow-inner">
                <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-sky-100 border border-sky-200 text-sky-900 font-black text-base sm:text-lg mb-3.5 sm:mb-4">
                  {q.orderType === 'asc' ? 'Từ bé đến lớn →' : 'Từ lớn đến bé →'}
                </div>

                <div className={`grid ${gridColsClass} gap-2.5 sm:gap-4 w-full`}>
                  {q.numbers.map((_, slotIdx) => {
                    const placedVal = orderedItems[slotIdx];
                    const isFilled = placedVal !== undefined;
                    const isNextSlot = !hasSubmitted && slotIdx === orderedItems.length;
                    const isSlotRight = hasSubmitted && placedVal === q.correctOrder[slotIdx];

                    if (isFilled) {
                      const filledStyle = hasSubmitted
                        ? isCorrect || isSlotRight
                          ? 'bg-emerald-500 border-emerald-600 text-white ring-4 ring-emerald-200/80'
                          : 'bg-rose-500 border-rose-600 text-white ring-4 ring-rose-200/80'
                        : 'bg-gradient-to-b from-amber-300 to-amber-400 border-amber-500 text-amber-950 hover:brightness-105 active:scale-95 cursor-pointer btn-game-3d';

                      return (
                        <button
                          key={`slot-${slotIdx}`}
                          type="button"
                          disabled={hasSubmitted}
                          aria-label={`Bỏ số ${placedVal} ra khỏi khay`}
                          onClick={() => {
                            if (hasSubmitted) return;
                            sound.playPop();
                            setOrderedItems((prev) => prev.filter((_, idx) => idx !== slotIdx));
                          }}
                          className={`w-full h-[76px] sm:h-[96px] md:h-[104px] px-1 rounded-2xl sm:rounded-3xl border-3 font-black tabular-nums leading-none whitespace-nowrap flex items-center justify-center shadow-md transition-all ${numFontClass} ${filledStyle}`}
                        >
                          {placedVal}
                        </button>
                      );
                    }

                    return (
                      <div
                        key={`slot-${slotIdx}`}
                        aria-label={`Ô trống thứ ${slotIdx + 1}`}
                        className={`w-full h-[76px] sm:h-[96px] md:h-[104px] rounded-2xl sm:rounded-3xl border-3 border-dashed flex items-center justify-center transition-colors ${
                          isNextSlot
                            ? 'border-amber-400 bg-amber-50/75 shadow-inner'
                            : 'border-sky-300/90 bg-white/85'
                        }`}
                      >
                        <span
                          className={`text-2xl sm:text-3xl font-black select-none ${
                            isNextSlot ? 'text-amber-400' : 'text-sky-200'
                          }`}
                        >
                          ?
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Vùng lựa chọn các thẻ số lớn */}
              <div className={`grid ${gridColsClass} gap-2.5 sm:gap-4 w-full`}>
                {q.numbers.map((num) => {
                  const isPicked = orderedItems.includes(num);
                  return (
                    <button
                      key={num}
                      type="button"
                      disabled={isPicked || hasSubmitted}
                      aria-label={`Chọn số ${num}`}
                      onClick={() => {
                        if (isPicked || hasSubmitted) return;
                        sound.playPop();
                        const next = [...orderedItems, num];
                        setOrderedItems(next);
                        if (next.length === q.numbers.length) {
                          const correct = next.every((val, idx) => val === q.correctOrder[idx]);
                          handleAnswerSubmit(correct);
                        }
                      }}
                      className={`w-full h-[78px] sm:h-[98px] md:h-[106px] px-1 rounded-2xl sm:rounded-3xl font-black tabular-nums leading-none whitespace-nowrap flex items-center justify-center transition-all ${numFontClass} ${
                        isPicked
                          ? 'bg-slate-100/85 text-slate-300 border-2 border-dashed border-slate-300 shadow-none cursor-default'
                          : 'bg-white border-3 border-amber-300 text-amber-950 shadow-md hover:bg-amber-50 hover:border-amber-400 active:scale-95 cursor-pointer btn-game-3d'
                      }`}
                    >
                      {num}
                    </button>
                  );
                })}
              </div>

              {/* Nút Làm lại nổi bật màu cam có biểu tượng mũi tên xoay vòng */}
              {!hasSubmitted && (
                <div className="pt-0.5 flex justify-center">
                  <button
                    type="button"
                    disabled={orderedItems.length === 0}
                    onClick={() => {
                      if (orderedItems.length === 0) return;
                      sound.playPop();
                      setOrderedItems([]);
                    }}
                    className={`inline-flex items-center justify-center gap-2.5 min-h-[52px] sm:min-h-[56px] px-7 sm:px-9 py-3 rounded-2xl font-black text-base sm:text-lg shadow-md transition-all active:scale-95 ${
                      orderedItems.length > 0
                        ? 'bg-orange-500 hover:bg-orange-600 text-white border-2 border-orange-600 cursor-pointer btn-game-3d'
                        : 'bg-orange-100 text-orange-400 border-2 border-orange-200 cursor-not-allowed opacity-75'
                    }`}
                  >
                    <RotateCcw className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.75]" />
                    <span>Làm lại</span>
                  </button>
                </div>
              )}
            </div>
          );
        }}
      </GameContainer>
    );
  }

  // Render Game 8: Cao thủ trừ
  if (gameNumber === 8) {
    const pool = resolvePool(MATH8_SUBTRACTION_BANK30);
    const q = pool[currentIdx % pool.length];
    return (
      <GameContainer
        game={game}
        student={student}
        mode={mode}
        level={level}
        semester={semester}
        weekFilter={resolvedWeekFilter}
        assignment={activeAssignment}
        totalQuestions={pool.length}
        currentQuestionIndex={currentIdx}
        activeQuestion={q}
        promptText={q.prompt}
        instructions="Thực hiện phép tính trừ và chọn đáp số chính xác nhé!"
        hint={q.hint}
        explanation={`Đúng rồi! ${q.numA} trừ ${q.numB} bằng ${q.result}. Bớt đi ${q.numB} thì còn lại đúng ${q.result}!`}
        hintLevel2={
          resolvedSemester === 'hk1'
            ? 'Con hãy đếm bớt đi đúng số lượng bị trừ để tìm ra phần còn lại nhé!'
            : 'Con lấy hàng đơn vị trừ hàng đơn vị, rồi lấy hàng chục trừ hàng chục để tìm ra kết quả nhé!'
        }
        onChangeWeek={resolvedOnChangeWeek}
        onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
        onRestartGame={handleRestart}
        onBackToMenu={onBackToMenu}
      >
        {({ handleAnswerSubmit, hasSubmitted, isCorrect }) => {
          const showFilledResult = hasSubmitted && isCorrect === true;
          const shuffledOptions = shuffleMathOptions(q.options, `m8-${q.id}-${currentIdx}-${sessionSeed}`);
          return (
            <div className="w-full max-w-2xl mx-auto space-y-4 sm:space-y-5 text-center">
              <div className="p-4 sm:p-7 bg-gradient-to-r from-rose-50 via-amber-50 to-rose-50 rounded-3xl border-3 border-rose-300 shadow-inner flex flex-wrap items-center justify-center gap-3 sm:gap-5 math-number-display text-slate-900">
                <span className="px-4 py-2.5 sm:px-6 sm:py-3.5 bg-white rounded-2xl shadow border-2 border-rose-200 min-w-[72px] sm:min-w-[92px]">
                  {q.numA}
                </span>
                <span className="w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-rose-500 text-white flex items-center justify-center shadow-sm">
                  −
                </span>
                <span className="px-4 py-2.5 sm:px-6 sm:py-3.5 bg-white rounded-2xl shadow border-2 border-rose-200 min-w-[72px] sm:min-w-[92px]">
                  {q.numB}
                </span>
                <span className="text-slate-500">=</span>
                <span
                  className={`min-w-[68px] h-[68px] sm:min-w-[84px] sm:h-[84px] px-3 rounded-2xl border-3 flex items-center justify-center shadow-inner transition-all ${
                    showFilledResult
                      ? 'bg-emerald-500 border-emerald-600 text-white'
                      : 'bg-rose-100 border-dashed border-rose-400 text-rose-600'
                  }`}
                >
                  {showFilledResult ? q.result : '?'}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-xl mx-auto">
                {shuffledOptions.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    disabled={hasSubmitted}
                    onClick={() => {
                      if (hasSubmitted) return;
                      setSelectedAns(opt);
                      handleAnswerSubmit(opt === q.result);
                    }}
                    className={`min-h-[76px] sm:min-h-[88px] rounded-2xl math-option-digit shadow-md transition-all active:scale-95 btn-game-3d flex items-center justify-center cursor-pointer ${
                      hasSubmitted && selectedAns === opt
                        ? isCorrect
                          ? 'bg-emerald-500 text-white border-2 border-emerald-600 ring-4 ring-emerald-200'
                          : 'bg-rose-500 text-white border-2 border-rose-600 ring-4 ring-rose-200'
                        : 'bg-white border-2 border-rose-300 text-slate-900 hover:bg-rose-50'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          );
        }}
      </GameContainer>
    );
  }

  // Render Game 10: Săn tìm hình học (Hình phẳng: hình vuông, hình tròn, hình tam giác, hình chữ nhật)
  if (gameNumber === 10) {
    const pool = resolvePool(MATH10_GEOMETRY_BANK30);
    const q = pool[currentIdx % pool.length];
    const flatShapeDetail: Record<string, string> = {
      'hình tròn': 'có đường viền cong tròn đều, không có góc cạnh nên có dạng hình tròn',
      'hình vuông': 'có 4 cạnh thẳng dài bằng nhau và 4 góc vuông nên có dạng hình vuông',
      'hình tam giác': 'có đúng 3 cạnh thẳng và 3 góc nên có dạng hình tam giác',
      'hình chữ nhật': 'có 2 cạnh dài bằng nhau và 2 cạnh ngắn bằng nhau nên có dạng hình chữ nhật',
    };
    const correctObjLabel = q.options[q.correctIndex]?.label || '';
    const detailText = flatShapeDetail[q.targetShape] || `có dạng ${q.targetShape}`;

    return (
      <GameContainer
        game={game}
        student={student}
        mode={mode}
        level={level}
        semester={semester}
        weekFilter={resolvedWeekFilter}
        assignment={activeAssignment}
        totalQuestions={pool.length}
        currentQuestionIndex={currentIdx}
        activeQuestion={q}
        promptText={q.prompt}
        instructions="Quan sát hình ảnh các đồ vật và chọn vật có dạng hình theo yêu cầu nhé!"
        hint={q.hint}
        explanation={`Đúng rồi! ${correctObjLabel} ${detailText}.`}
        hintLevel2={`Con hãy quan sát kỹ các cạnh và đường viền của từng đồ vật để tìm ${q.targetShape} nhé!`}
        onChangeWeek={resolvedOnChangeWeek}
        onNextQuestion={() => {
          setCurrentIdx((prev) => prev + 1);
          setSelectedAns(null);
        }}
        onRestartGame={handleRestart}
        onBackToMenu={onBackToMenu}
      >
        {({ handleAnswerSubmit, hasSubmitted }) => (
          <ShapeVisualOptionGrid
            options={q.options}
            correctIndex={q.correctIndex}
            shuffleKey={`m10-${q.id}-${currentIdx}-${sessionSeed}`}
            selectedOriginalIdx={typeof selectedAns === 'number' ? selectedAns : null}
            hasSubmitted={hasSubmitted}
            onSelect={(originalIdx, isCorrectOpt) => {
              setSelectedAns(originalIdx);
              handleAnswerSubmit(isCorrectOpt);
            }}
          />
        )}
      </GameContainer>
    );
  }

  // Render Game 13: Xây nhà số học (Chục và Đơn vị)
  if (gameNumber === 13) {
    const pool = resolvePool(MATH13_TENS_UNITS_BANK30);
    const q = pool[currentIdx % pool.length];
    return (
      <GameContainer
        game={game}
        student={student}
        mode={mode}
        level={level}
        semester={semester}
        assignment={activeAssignment}
        totalQuestions={pool.length}
        currentQuestionIndex={currentIdx}
        promptText={q.prompt}
        instructions="Bé hãy ghép số theo đúng hàng chục và hàng đơn vị nhé!"
        hint={q.hint}
        explanation={`Đúng rồi! ${q.tens} chục và ${q.units} đơn vị ghép lại chính xác là số ${q.number}!`}
        hintLevel2={`Chữ số hàng chục là ${q.tens}, chữ số hàng đơn vị là ${q.units}. Ghép lại ta được số nào nhỉ?`}
        onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
        onRestartGame={handleRestart}
        onBackToMenu={onBackToMenu}
      >
        {({ handleAnswerSubmit, hasSubmitted, isCorrect }) => (
          <div className="w-full max-w-2xl mx-auto space-y-4 sm:space-y-5 text-center">
            {/* Building Blocks */}
            <div className="p-4 sm:p-6 bg-gradient-to-b from-amber-50 to-orange-50 rounded-3xl border-3 border-amber-300 flex flex-wrap items-center justify-center gap-3 sm:gap-6 shadow-inner">
              <div className="px-5 py-3.5 sm:px-7 sm:py-4 bg-white rounded-2xl border-2 border-amber-300 shadow min-w-[132px] sm:min-w-[164px]">
                <span className="text-xs sm:text-sm font-black text-amber-700 block mb-1">HÀNG CHỤC</span>
                <span className="math-number-display text-amber-950 block">{q.tens}</span>
                <span className="text-sm sm:text-base font-extrabold text-amber-800">chục</span>
              </div>
              <span className="math-number-display text-amber-600">+</span>
              <div className="px-5 py-3.5 sm:px-7 sm:py-4 bg-white rounded-2xl border-2 border-sky-300 shadow min-w-[132px] sm:min-w-[164px]">
                <span className="text-xs sm:text-sm font-black text-sky-700 block mb-1">HÀNG ĐƠN VỊ</span>
                <span className="math-number-display text-sky-900 block">{q.units}</span>
                <span className="text-sm sm:text-base font-extrabold text-sky-700">đơn vị</span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-xl mx-auto">
              {shuffleMathOptions(q.options, `m13-${q.id}-${currentIdx}-${sessionSeed}`).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  disabled={hasSubmitted}
                  onClick={() => {
                    if (hasSubmitted) return;
                    setSelectedAns(opt);
                    handleAnswerSubmit(opt === q.number);
                  }}
                  className={`min-h-[76px] sm:min-h-[88px] rounded-2xl math-option-digit shadow-md transition-all active:scale-95 btn-game-3d flex items-center justify-center cursor-pointer ${
                    hasSubmitted && selectedAns === opt
                      ? isCorrect
                        ? 'bg-emerald-500 text-white border-2 border-emerald-600 ring-4 ring-emerald-200'
                        : 'bg-rose-500 text-white border-2 border-rose-600 ring-4 ring-rose-200'
                      : 'bg-white border-2 border-amber-300 text-amber-950 hover:bg-amber-50'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        )}
      </GameContainer>
    );
  }

  // Render Game 16: Thước đo tài ba (cm)
  if (gameNumber === 16) {
    const pool = resolvePool(MATH16_MEASUREMENT_BANK30);
    const q = pool[currentIdx % pool.length];
    const rulerMax = Math.max(10, q.lengthCm);
    const pctWidth = Math.min(100, Math.max(5, (q.lengthCm / rulerMax) * 100));
    return (
      <GameContainer
        game={game}
        student={student}
        mode={mode}
        level={level}
        semester={semester}
        assignment={activeAssignment}
        totalQuestions={pool.length}
        currentQuestionIndex={currentIdx}
        promptText={q.prompt}
        instructions="Quan sát đồ vật đặt trên thước kẻ và đọc độ dài xăng-ti-mét (cm) chính xác nhé!"
        hint={q.hint}
        explanation={`Đúng rồi! Đồ vật dài đúng ${q.lengthCm} xăng-ti-mét (cm) khi đặt đầu mút từ vạch số 0 trên thước kẻ!`}
        hintLevel2="Con nhìn vào vạch số trên thước kẻ nơi điểm cuối của đồ vật chạm vào nhé!"
        onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
        onRestartGame={handleRestart}
        onBackToMenu={onBackToMenu}
      >
        {({ handleAnswerSubmit, hasSubmitted, isCorrect }) => (
          <div className="w-full max-w-2xl mx-auto space-y-4 sm:space-y-5 text-center">
            {/* Visual Ruler with Object */}
            <div className="p-4 sm:p-6 bg-amber-50 rounded-3xl border-3 border-amber-300 shadow-inner space-y-4">
              <div className="flex items-center justify-center gap-3">
                <span className="text-6xl sm:text-7xl leading-none select-none">{q.itemEmoji}</span>
                <span className="text-lg sm:text-xl font-black text-slate-800">{q.itemName}</span>
              </div>

              {/* Graphic Ruler with aligned object length bar */}
              <div className="p-3 sm:p-4 bg-amber-200/95 rounded-2xl border-2 border-amber-500 shadow-md">
                <div className="relative mb-2.5 px-1">
                  <div
                    className="h-9 sm:h-11 rounded-r-full bg-gradient-to-r from-sky-500 to-indigo-600 border-2 border-indigo-800 shadow-sm flex items-center justify-end pr-2.5 transition-all duration-300"
                    style={{ width: `${pctWidth}%` }}
                  >
                    <span className="text-lg sm:text-xl font-black text-white leading-none">{q.itemEmoji}</span>
                  </div>
                </div>
                <div className="flex justify-between border-t-3 border-amber-900 pt-1 text-xs sm:text-base font-black text-amber-950 px-0.5 sm:px-1 tabular-nums">
                  {Array.from({ length: rulerMax + 1 }).map((_, cm) => (
                    <div key={cm} className="flex flex-col items-center">
                      <div className="h-3.5 w-0.5 bg-amber-900 mb-0.5"></div>
                      <span>{cm}</span>
                    </div>
                  ))}
                </div>
                <span className="text-xs sm:text-sm text-amber-900 font-black block text-right mt-1.5">
                  Đơn vị: cm
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-xl mx-auto">
              {shuffleMathOptions(q.options, `m16-${q.id}-${currentIdx}-${sessionSeed}`).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  disabled={hasSubmitted}
                  onClick={() => {
                    if (hasSubmitted) return;
                    setSelectedAns(opt);
                    handleAnswerSubmit(opt === q.lengthCm);
                  }}
                  className={`min-h-[74px] sm:min-h-[84px] px-2 rounded-2xl math-option-label tabular-nums shadow-md transition-all active:scale-95 btn-game-3d flex items-center justify-center cursor-pointer whitespace-nowrap ${
                    hasSubmitted && selectedAns === opt
                      ? isCorrect
                        ? 'bg-emerald-500 text-white border-2 border-emerald-600 ring-4 ring-emerald-200'
                        : 'bg-rose-500 text-white border-2 border-rose-600 ring-4 ring-rose-200'
                      : 'bg-white border-2 border-amber-300 text-amber-950 hover:bg-amber-50'
                  }`}
                >
                  {opt} cm
                </button>
              ))}
            </div>
          </div>
        )}
      </GameContainer>
    );
  }

  // Render Game 17: Đồng hồ kỳ diệu
  if (gameNumber === 17) {
    const pool = resolvePool(MATH17_CLOCK_BANK30);
    const q = pool[currentIdx % pool.length];
    return (
      <GameContainer
        game={game}
        student={student}
        mode={mode}
        level={level}
        semester={semester}
        assignment={activeAssignment}
        totalQuestions={pool.length}
        currentQuestionIndex={currentIdx}
        promptText={q.prompt}
        instructions="Quan sát kim ngắn và kim dài trên mặt đồng hồ để nhận biết giờ đúng nhé!"
        hint={q.hint}
        explanation={`Đúng rồi! Kim ngắn chỉ số ${q.hour}, kim dài chỉ số 12, nên đồng hồ chỉ đúng ${q.correctAnswer}.`}
        hintLevel2="Khi kim dài chỉ số 12, kim ngắn chỉ vào số nào thì đồng hồ đang chỉ đúng số giờ đó!"
        onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
        onRestartGame={handleRestart}
        onBackToMenu={onBackToMenu}
      >
        {({ handleAnswerSubmit, hasSubmitted, isCorrect }) => {
          const hourRad = (((q.hour % 12) * 30 - 90) * Math.PI) / 180;
          const hourX = 100 + 40 * Math.cos(hourRad);
          const hourY = 100 + 40 * Math.sin(hourRad);
          const shuffledOptions = shuffleMathOptions(q.options, `m17-${q.id}-${currentIdx}-${sessionSeed}`);
          return (
          <div className="w-full max-w-2xl mx-auto space-y-4 sm:space-y-5 text-center">
            {/* Full 12-Hour Analog Clock SVG — phóng to rõ số, phân biệt rõ kim ngắn và kim dài */}
            <div className="w-60 h-60 sm:w-72 sm:h-72 mx-auto flex items-center justify-center">
              <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md" role="img" aria-label={`Đồng hồ chỉ ${q.hour} giờ`}>
                <circle cx="100" cy="100" r="95" fill="#f59e0b" />
                <circle cx="100" cy="100" r="86" fill="#ffffff" stroke="#b45309" strokeWidth="3.5" />
                {Array.from({ length: 12 }).map((_, idx) => {
                  const n = idx + 1;
                  const rad = ((n * 30 - 90) * Math.PI) / 180;
                  const isQuarter = n % 3 === 0;
                  const x1 = 100 + (isQuarter ? 77 : 79) * Math.cos(rad);
                  const y1 = 100 + (isQuarter ? 77 : 79) * Math.sin(rad);
                  const x2 = 100 + 84 * Math.cos(rad);
                  const y2 = 100 + 84 * Math.sin(rad);
                  const tx = 100 + 64 * Math.cos(rad);
                  const ty = 100 + 64 * Math.sin(rad);
                  return (
                    <g key={n}>
                      <line
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke={isQuarter ? '#78350f' : '#94a3b8'}
                        strokeWidth={isQuarter ? '3.5' : '2.2'}
                        strokeLinecap="round"
                      />
                      <text
                        x={tx}
                        y={ty}
                        textAnchor="middle"
                        dominantBaseline="central"
                        fontSize={isQuarter ? '21' : '18'}
                        fontWeight="900"
                        fill={n === 12 ? '#0284c7' : '#0f172a'}
                      >
                        {n}
                      </text>
                    </g>
                  );
                })}
                {/* Kim dài (phút - màu xanh đậm, dài chạm gần số 12) */}
                <line x1="100" y1="100" x2="100" y2="28" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" />
                {/* Kim ngắn (giờ - màu đỏ nổi bật, ngắn và dày rõ rệt) */}
                <line x1="100" y1="100" x2={hourX} y2={hourY} stroke="#dc2626" strokeWidth="8.5" strokeLinecap="round" />
                <circle cx="100" cy="100" r="8" fill="#dc2626" stroke="#ffffff" strokeWidth="2.5" />
              </svg>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-2xl mx-auto">
              {shuffledOptions.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  disabled={hasSubmitted}
                  onClick={() => {
                    if (hasSubmitted) return;
                    setSelectedAns(opt);
                    handleAnswerSubmit(opt === q.correctAnswer);
                  }}
                  className={`min-h-[74px] sm:min-h-[84px] px-3 rounded-2xl math-option-label tabular-nums shadow-md transition-all active:scale-95 btn-game-3d flex items-center justify-center whitespace-nowrap cursor-pointer ${
                    hasSubmitted && selectedAns === opt
                      ? isCorrect
                        ? 'bg-emerald-500 text-white border-2 border-emerald-600 ring-4 ring-emerald-200'
                        : 'bg-rose-500 text-white border-2 border-rose-600 ring-4 ring-rose-200'
                      : 'bg-white border-2 border-amber-300 text-amber-950 hover:bg-amber-50'
                  }`}
                >
                  {formatConciseClockOption(opt)}
                </button>
              ))}
            </div>
          </div>
          );
        }}
      </GameContainer>
    );
  }

  // Render Game 18: Lịch của bé
  if (gameNumber === 18) {
    const pool = resolvePool(MATH18_CALENDAR_BANK30);
    const q = pool[currentIdx % pool.length];
    return (
      <GameContainer
        game={game}
        student={student}
        mode={mode}
        level={level}
        semester={semester}
        assignment={activeAssignment}
        totalQuestions={pool.length}
        currentQuestionIndex={currentIdx}
        promptText={q.prompt}
        instructions="Đọc kỹ câu hỏi về các ngày trong tuần và chọn đáp án đúng nhé!"
        hint={q.hint}
        explanation={`Đúng rồi! Đáp án chính xác là ${q.correctAnswer}.`}
        hintLevel2="Một tuần lễ có 7 ngày, bắt đầu từ Thứ Hai và kết thúc là Chủ nhật, con nhẩm lại nhé!"
        onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
        onRestartGame={handleRestart}
        onBackToMenu={onBackToMenu}
      >
        {({ handleAnswerSubmit, hasSubmitted, isCorrect }) => (
          <div className="w-full max-w-2xl mx-auto space-y-5 text-center">
            {/* Minh họa tờ lịch tuần trực quan sinh động (không tiết lộ đáp án) */}
            <div className="max-w-md mx-auto p-3.5 sm:p-4 bg-gradient-to-b from-rose-50 to-amber-50/70 rounded-3xl border-3 border-rose-200 shadow-inner">
              <div className="bg-white rounded-2xl border-2 border-rose-300 overflow-hidden shadow-sm">
                <div className="bg-rose-500 text-white px-4 py-2 flex items-center justify-between">
                  <span className="w-3 h-3 rounded-full bg-white/90" aria-hidden="true" />
                  <span className="text-sm sm:text-base font-black tracking-wide uppercase">Lịch tuần của bé</span>
                  <span className="w-3 h-3 rounded-full bg-white/90" aria-hidden="true" />
                </div>
                <div className="grid grid-cols-7 gap-1 p-2.5 sm:p-3 text-xs sm:text-sm font-black">
                  {['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map((dayCode, idx) => (
                    <div
                      key={dayCode}
                      className={`py-2 rounded-xl border ${
                        idx >= 5
                          ? 'bg-rose-50 border-rose-200 text-rose-700'
                          : 'bg-amber-50/80 border-amber-200 text-slate-800'
                      }`}
                    >
                      {dayCode}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4 max-w-xl mx-auto">
              {shuffleMathOptions(q.options, `m18-${q.id}-${currentIdx}-${sessionSeed}`).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  disabled={hasSubmitted}
                  onClick={() => {
                    if (hasSubmitted) return;
                    setSelectedAns(opt);
                    handleAnswerSubmit(opt === q.correctAnswer);
                  }}
                  className={`min-h-[72px] sm:min-h-[84px] px-4 rounded-2xl math-option-label shadow-md transition-all active:scale-95 btn-game-3d flex items-center justify-center cursor-pointer ${
                    hasSubmitted && selectedAns === opt
                      ? isCorrect
                        ? 'bg-emerald-500 text-white border-2 border-emerald-600 ring-4 ring-emerald-200'
                        : 'bg-rose-500 text-white border-2 border-rose-600 ring-4 ring-rose-200'
                      : 'bg-white border-2 border-amber-300 text-amber-950 hover:bg-amber-50'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        )}
      </GameContainer>
    );
  }

  // Render Game 20: Siêu thị Ong Vàng (36 câu ngân hàng, 10 câu/lượt, đủ 5 dạng tình huống mua sắm)
  if (gameNumber === 20) {
    const pool = resolvePool<RichMarketQuestion>(MATH20_MARKET_BANK);
    const q = pool[currentIdx % pool.length];

    const renderMarketItemVisual = (itemName: string) => {
      const normalized = itemName.toLowerCase();

      // Giữ nguyên biểu tượng bút chì đang hiển thị đúng (tăng kích thước rõ nét trên điện thoại & máy tính)
      if (normalized.includes('bút chì') && !normalized.includes('gọt') && !normalized.includes('hộp bút')) {
        return (
          <div className="h-16 sm:h-20 flex items-center justify-center" aria-hidden="true">
            <span className="text-5xl sm:text-6xl leading-none block select-none">✏️</span>
          </div>
        );
      }

      // Quyển vở ô ly: hình minh họa vở ô ly học sinh tiểu học rõ nét, sinh động
      if (normalized.includes('vở')) {
        return (
          <div className="h-16 sm:h-20 flex items-center justify-center">
            <svg
              viewBox="0 0 64 64"
              className="w-16 h-16 sm:w-20 sm:h-20 mx-auto drop-shadow-xs"
              role="img"
              aria-label={itemName}
            >
              <rect x="20" y="9" width="34" height="46" rx="4" fill="#ffffff" stroke="#0284c7" strokeWidth="2.5" />
              <path
                d="M42 15 H51 M42 21 H51 M42 27 H51 M42 33 H51 M42 39 H51 M42 45 H51 M46 11 V53 M50 11 V53"
                stroke="#7dd3fc"
                strokeWidth="1.2"
              />
              <line x1="43" y1="11" x2="43" y2="53" stroke="#fb7185" strokeWidth="1.3" />
              <rect x="10" y="7" width="32" height="48" rx="4" fill="#38bdf8" stroke="#0369a1" strokeWidth="2.5" />
              <rect x="10" y="7" width="7" height="48" rx="2.5" fill="#0284c7" />
              <rect x="20" y="16" width="18" height="14" rx="2.5" fill="#ffffff" stroke="#e0f2fe" strokeWidth="1.5" />
              <line x1="23" y1="21" x2="35" y2="21" stroke="#0284c7" strokeWidth="1.8" strokeLinecap="round" />
              <line x1="23" y1="26" x2="32" y2="26" stroke="#38bdf8" strokeWidth="1.8" strokeLinecap="round" />
              <path
                d="M29 36 L30.6 39.3 L34.2 39.8 L31.6 42.3 L32.2 45.9 L29 44.2 L25.8 45.9 L26.4 42.3 L23.8 39.8 L27.4 39.3 Z"
                fill="#fde047"
                stroke="#ca8a04"
                strokeWidth="1"
              />
            </svg>
          </div>
        );
      }

      // Hộp sáp màu
      if (normalized.includes('sáp màu') || normalized.includes('bút màu')) {
        return (
          <div className="h-16 sm:h-20 flex items-center justify-center">
            <svg
              viewBox="0 0 64 64"
              className="w-16 h-16 sm:w-20 sm:h-20 mx-auto drop-shadow-xs"
              role="img"
              aria-label={itemName}
            >
              <polygon points="18,12 22,19 14,19" fill="#ef4444" />
              <rect x="14" y="19" width="8" height="14" fill="#ef4444" stroke="#b91c1c" strokeWidth="1.2" />
              <polygon points="27,9 31,17 23,17" fill="#22c55e" />
              <rect x="23" y="17" width="8" height="16" fill="#22c55e" stroke="#15803d" strokeWidth="1.2" />
              <polygon points="37,9 41,17 33,17" fill="#3b82f6" />
              <rect x="33" y="17" width="8" height="16" fill="#3b82f6" stroke="#1d4ed8" strokeWidth="1.2" />
              <polygon points="46,12 50,19 42,19" fill="#f97316" />
              <rect x="42" y="19" width="8" height="14" fill="#f97316" stroke="#c2410c" strokeWidth="1.2" />
              <rect x="10" y="28" width="44" height="28" rx="5" fill="#fde047" stroke="#ca8a04" strokeWidth="2.5" />
              <rect x="14" y="36" width="36" height="12" rx="3" fill="#ffffff" />
              <circle cx="22" cy="42" r="3" fill="#ef4444" />
              <circle cx="32" cy="42" r="3" fill="#22c55e" />
              <circle cx="42" cy="42" r="3" fill="#3b82f6" />
            </svg>
          </div>
        );
      }

      // Chiếc thước kẻ
      if (normalized.includes('thước')) {
        return (
          <div className="h-16 sm:h-20 flex items-center justify-center">
            <svg
              viewBox="0 0 64 64"
              className="w-16 h-16 sm:w-20 sm:h-20 mx-auto drop-shadow-xs"
              role="img"
              aria-label={itemName}
            >
              <g transform="rotate(-24 32 32)">
                <rect x="6" y="22" width="52" height="20" rx="3.5" fill="#fbbf24" stroke="#b45309" strokeWidth="2.5" />
                <line x1="14" y1="22" x2="14" y2="32" stroke="#78350f" strokeWidth="2" strokeLinecap="round" />
                <line x1="20" y1="22" x2="20" y2="28" stroke="#78350f" strokeWidth="1.6" strokeLinecap="round" />
                <line x1="26" y1="22" x2="26" y2="32" stroke="#78350f" strokeWidth="2" strokeLinecap="round" />
                <line x1="32" y1="22" x2="32" y2="28" stroke="#78350f" strokeWidth="1.6" strokeLinecap="round" />
                <line x1="38" y1="22" x2="38" y2="32" stroke="#78350f" strokeWidth="2" strokeLinecap="round" />
                <line x1="44" y1="22" x2="44" y2="28" stroke="#78350f" strokeWidth="1.6" strokeLinecap="round" />
                <line x1="50" y1="22" x2="50" y2="32" stroke="#78350f" strokeWidth="2" strokeLinecap="round" />
                <circle cx="53" cy="36" r="2" fill="#fffbeb" stroke="#b45309" strokeWidth="1.2" />
              </g>
            </svg>
          </div>
        );
      }

      // Cục tẩy học sinh (hồng – xanh bọc giấy chuẩn tiểu học)
      if (normalized.includes('tẩy') || normalized.includes('gôm')) {
        return (
          <div className="h-16 sm:h-20 flex items-center justify-center">
            <svg viewBox="0 0 64 64" className="w-16 h-16 sm:w-20 sm:h-20 mx-auto drop-shadow-xs" role="img" aria-label={itemName}>
              <g transform="rotate(-18 32 32)">
                <rect x="10" y="20" width="44" height="24" rx="6" fill="#fda4af" stroke="#be123c" strokeWidth="2.4" />
                <rect x="10" y="20" width="22" height="24" rx="5" fill="#38bdf8" stroke="#0369a1" strokeWidth="2.4" />
                <line x1="16" y1="27" x2="26" y2="27" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
                <line x1="16" y1="35" x2="24" y2="35" stroke="#e0f2fe" strokeWidth="2" strokeLinecap="round" />
              </g>
            </svg>
          </div>
        );
      }

      // Hộp bút học sinh
      if (normalized.includes('hộp bút')) {
        return (
          <div className="h-16 sm:h-20 flex items-center justify-center">
            <svg viewBox="0 0 64 64" className="w-16 h-16 sm:w-20 sm:h-20 mx-auto drop-shadow-xs" role="img" aria-label={itemName}>
              <rect x="8" y="20" width="48" height="26" rx="7" fill="#34d399" stroke="#047857" strokeWidth="2.5" />
              <line x1="12" y1="28" x2="52" y2="28" stroke="#065f46" strokeWidth="2" strokeDasharray="3 2" />
              <circle cx="48" cy="28" r="3.5" fill="#fde047" stroke="#92400e" strokeWidth="1.5" />
              <rect x="16" y="34" width="22" height="5" rx="2.5" fill="#ffffff" fillOpacity="0.85" />
            </svg>
          </div>
        );
      }

      // Bình nước học sinh
      if (normalized.includes('bình nước')) {
        return (
          <div className="h-16 sm:h-20 flex items-center justify-center">
            <svg viewBox="0 0 64 64" className="w-16 h-16 sm:w-20 sm:h-20 mx-auto drop-shadow-xs" role="img" aria-label={itemName}>
              <rect x="24" y="8" width="16" height="8" rx="3" fill="#0284c7" stroke="#075985" strokeWidth="2" />
              <rect x="19" y="16" width="26" height="40" rx="8" fill="#38bdf8" stroke="#0369a1" strokeWidth="2.5" />
              <rect x="22" y="28" width="20" height="14" rx="3" fill="#ffffff" fillOpacity="0.85" />
              <circle cx="32" cy="35" r="4" fill="#fbbf24" />
            </svg>
          </div>
        );
      }

      // Bảng con học sinh lớp 1
      if (normalized.includes('bảng con')) {
        return (
          <div className="h-16 sm:h-20 flex items-center justify-center">
            <svg viewBox="0 0 64 64" className="w-16 h-16 sm:w-20 sm:h-20 mx-auto drop-shadow-xs" role="img" aria-label={itemName}>
              <rect x="8" y="14" width="48" height="36" rx="5" fill="#15803d" stroke="#92400e" strokeWidth="4" />
              <path d="M16 26 H48 M16 34 H48 M16 42 H48" stroke="#86efac" strokeWidth="1" strokeOpacity="0.55" />
              <text x="32" y="37" textAnchor="middle" fontSize="13" fontWeight="900" fill="#ffffff">1+2</text>
            </svg>
          </div>
        );
      }

      if (normalized.includes('cặp') || normalized.includes('ba lô') || normalized.includes('balo')) {
        return (
          <div className="h-16 sm:h-20 flex items-center justify-center" aria-hidden="true">
            <span className="text-5xl sm:text-6xl leading-none block select-none">🎒</span>
          </div>
        );
      }
      if (normalized.includes('sách') || normalized.includes('truyện')) {
        return (
          <div className="h-16 sm:h-20 flex items-center justify-center" aria-hidden="true">
            <span className="text-5xl sm:text-6xl leading-none block select-none">📖</span>
          </div>
        );
      }
      if (normalized.includes('sữa')) {
        return (
          <div className="h-16 sm:h-20 flex items-center justify-center" aria-hidden="true">
            <span className="text-5xl sm:text-6xl leading-none block select-none">🥛</span>
          </div>
        );
      }
      if (normalized.includes('bánh')) {
        return (
          <div className="h-16 sm:h-20 flex items-center justify-center" aria-hidden="true">
            <span className="text-5xl sm:text-6xl leading-none block select-none">🍪</span>
          </div>
        );
      }
      if (normalized.includes('táo')) {
        return (
          <div className="h-16 sm:h-20 flex items-center justify-center" aria-hidden="true">
            <span className="text-5xl sm:text-6xl leading-none block select-none">🍎</span>
          </div>
        );
      }

      return (
        <div className="h-16 sm:h-20 flex items-center justify-center" aria-hidden="true">
          <span className="text-5xl sm:text-6xl leading-none block select-none">🛍️</span>
        </div>
      );
    };

    const scenarioKind = q.kind || 'total_sum';
    const marketInstructions =
      scenarioKind === 'change_left'
        ? 'Tính số tiền còn lại sau khi mua đồ và chọn đáp án đúng nhé!'
        : scenarioKind === 'compare_price'
        ? 'So sánh giá tiền hai món đồ và chọn đáp án đúng nhé!'
        : scenarioKind === 'affordable_pick'
        ? 'Xem số tiền đang có và chọn món đồ phù hợp có thể mua được nhé!'
        : scenarioKind === 'need_more'
        ? 'Tính số tiền cần thêm để đủ mua món đồ và chọn đáp án đúng nhé!'
        : 'Tính tổng số tiền cần trả khi mua hai món đồ và chọn đáp án đúng nhé!';

    const marketHintLevel2 =
      scenarioKind === 'change_left'
        ? 'Lấy số tiền đang có trừ đi giá tiền món đồ vừa mua nhé!'
        : scenarioKind === 'compare_price'
        ? 'Lấy giá tiền lớn hơn trừ đi giá tiền nhỏ hơn để tìm phần chênh lệch nhé!'
        : scenarioKind === 'affordable_pick'
        ? 'Tìm món đồ có giá tiền bé hơn hoặc bằng số tiền đang có nhé!'
        : scenarioKind === 'need_more'
        ? 'Lấy giá tiền món đồ trừ đi số tiền đang có để biết cần thêm bao nhiêu đồng nhé!'
        : 'Lấy giá tiền của hai món đồ cộng lại với nhau để tìm tổng số tiền nhé!';

    const marketExplanation =
      q.explanation ||
      (scenarioKind === 'affordable_pick'
        ? `Đúng rồi! Món đồ phù hợp là ${q.correctItemLabel}.`
        : `Đúng rồi! Kết quả chính xác là ${q.total} đồng.`);

    return (
      <GameContainer
        game={game}
        student={student}
        mode={mode}
        level={level}
        semester={semester}
        weekFilter={resolvedWeekFilter}
        assignment={activeAssignment}
        totalQuestions={pool.length}
        currentQuestionIndex={currentIdx}
        activeQuestion={q}
        promptText={q.prompt}
        instructions={marketInstructions}
        hint={q.hint}
        explanation={marketExplanation}
        hintLevel2={marketHintLevel2}
        onChangeWeek={resolvedOnChangeWeek}
        onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
        onRestartGame={handleRestart}
        onBackToMenu={onBackToMenu}
      >
        {({ handleAnswerSubmit, hasSubmitted, isCorrect }) => (
          <div className="w-full max-w-xl mx-auto space-y-5 text-center">
            {/* Visual Stage by Market Scenario Kind */}
            {scenarioKind === 'total_sum' && (
              <div className="p-3 sm:p-6 bg-gradient-to-r from-amber-50 via-rose-50 to-amber-50 rounded-3xl border-3 border-amber-300 shadow-inner flex items-center justify-center gap-2 sm:gap-6">
                <div className="flex-1 min-w-0 max-w-[165px] sm:max-w-[180px] p-2.5 sm:p-4 bg-white rounded-2xl border shadow text-center flex flex-col items-center justify-center gap-1">
                  {renderMarketItemVisual(q.itemA)}
                  <span className="text-xs sm:text-sm font-bold text-slate-700 leading-snug">{q.itemA}</span>
                  <span className="text-sm sm:text-base font-black text-rose-600 block whitespace-nowrap">{q.priceA} đồng</span>
                </div>
                <span className="text-2xl sm:text-3xl font-black text-amber-700 shrink-0">+</span>
                <div className="flex-1 min-w-0 max-w-[165px] sm:max-w-[180px] p-2.5 sm:p-4 bg-white rounded-2xl border shadow text-center flex flex-col items-center justify-center gap-1">
                  {renderMarketItemVisual(q.itemB || 'Chiếc bút chì')}
                  <span className="text-xs sm:text-sm font-bold text-slate-700 leading-snug">{q.itemB}</span>
                  <span className="text-sm sm:text-base font-black text-rose-600 block whitespace-nowrap">{q.priceB} đồng</span>
                </div>
              </div>
            )}

            {scenarioKind === 'change_left' && (
              <div className="p-3 sm:p-6 bg-gradient-to-r from-emerald-50 via-amber-50 to-rose-50 rounded-3xl border-3 border-amber-300 shadow-inner flex items-center justify-center gap-2 sm:gap-5">
                <div className="flex-1 min-w-0 max-w-[175px] p-2.5 sm:p-4 bg-white rounded-2xl border-2 border-emerald-200 shadow text-center flex flex-col items-center justify-center gap-1">
                  <span className="text-4xl leading-none" aria-hidden="true">💰</span>
                  <span className="text-xs sm:text-sm font-bold text-slate-600">Tiền đang có</span>
                  <span className="text-base sm:text-lg font-black text-emerald-700 whitespace-nowrap">{q.budget} đồng</span>
                </div>
                <span className="text-2xl sm:text-3xl font-black text-rose-600 shrink-0">−</span>
                <div className="flex-1 min-w-0 max-w-[175px] p-2.5 sm:p-4 bg-white rounded-2xl border-2 border-amber-200 shadow text-center flex flex-col items-center justify-center gap-1">
                  {renderMarketItemVisual(q.itemA)}
                  <span className="text-xs sm:text-sm font-bold text-slate-700 leading-snug">{q.itemA}</span>
                  <span className="text-sm sm:text-base font-black text-rose-600 whitespace-nowrap">{q.priceA} đồng</span>
                </div>
              </div>
            )}

            {scenarioKind === 'compare_price' && (
              <div className="p-3 sm:p-6 bg-gradient-to-r from-sky-50 via-amber-50 to-rose-50 rounded-3xl border-3 border-amber-300 shadow-inner flex items-center justify-center gap-2 sm:gap-5">
                <div className="flex-1 min-w-0 max-w-[175px] p-2.5 sm:p-4 bg-white rounded-2xl border-2 border-sky-200 shadow text-center flex flex-col items-center justify-center gap-1">
                  {renderMarketItemVisual(q.itemA)}
                  <span className="text-xs sm:text-sm font-bold text-slate-700 leading-snug">{q.itemA}</span>
                  <span className="text-sm sm:text-base font-black text-sky-700 whitespace-nowrap">{q.priceA} đồng</span>
                </div>
                <div className="flex flex-col items-center shrink-0">
                  <span className="text-2xl sm:text-3xl" aria-hidden="true">⚖️</span>
                  <span className="text-[11px] font-black text-amber-800 uppercase">So sánh</span>
                </div>
                <div className="flex-1 min-w-0 max-w-[175px] p-2.5 sm:p-4 bg-white rounded-2xl border-2 border-rose-200 shadow text-center flex flex-col items-center justify-center gap-1">
                  {renderMarketItemVisual(q.itemB || 'Chiếc bút chì')}
                  <span className="text-xs sm:text-sm font-bold text-slate-700 leading-snug">{q.itemB}</span>
                  <span className="text-sm sm:text-base font-black text-rose-600 whitespace-nowrap">{q.priceB} đồng</span>
                </div>
              </div>
            )}

            {scenarioKind === 'need_more' && (
              <div className="p-3.5 sm:p-6 bg-gradient-to-r from-amber-50 via-sky-50 to-emerald-50 rounded-3xl border-3 border-amber-300 shadow-inner flex flex-wrap sm:flex-nowrap items-center justify-center gap-2.5 sm:gap-5">
                <div className="flex-1 min-w-[110px] max-w-[165px] p-3 bg-white rounded-2xl border-2 border-emerald-200 shadow text-center flex flex-col items-center justify-center gap-1">
                  <span className="text-4xl sm:text-5xl leading-none" aria-hidden="true">👛</span>
                  <span className="text-xs font-bold text-slate-600">Đang có</span>
                  <span className="text-sm sm:text-base font-black text-emerald-700 whitespace-nowrap">{q.budget} đồng</span>
                </div>
                <div className="px-2.5 py-2 rounded-2xl bg-amber-200 border-2 border-dashed border-amber-500 text-amber-950 font-black text-xs sm:text-sm shrink-0">
                  + ? đồng ➔
                </div>
                <div className="flex-1 min-w-[110px] max-w-[175px] p-3 bg-white rounded-2xl border-2 border-rose-200 shadow text-center flex flex-col items-center justify-center gap-1">
                  {renderMarketItemVisual(q.itemA)}
                  <span className="text-xs sm:text-sm font-bold text-slate-700 leading-snug">{q.itemA}</span>
                  <span className="text-sm sm:text-base font-black text-rose-600 whitespace-nowrap">{q.priceA} đồng</span>
                </div>
              </div>
            )}

            {scenarioKind === 'affordable_pick' && Array.isArray(q.itemOptions) && q.itemOptions.length > 0 ? (
              <div className="space-y-4">
                <div className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-gradient-to-r from-emerald-50 to-amber-50 border-2 border-emerald-300 shadow-xs">
                  <span className="text-3xl leading-none" aria-hidden="true">💰</span>
                  <div className="text-left">
                    <span className="text-xs font-bold text-slate-600 block">Ví tiền của bé đang có:</span>
                    <span className="text-lg sm:text-xl font-black text-emerald-700 whitespace-nowrap">{q.budget} đồng</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:gap-4 max-w-xl mx-auto">
                  {shuffleMathOptions(q.itemOptions, `m20-items-${q.id}-${currentIdx}-${sessionSeed}`).map((itemOpt) => {
                    const isPicked = hasSubmitted && selectedAns === itemOpt.itemName;
                    return (
                      <button
                        key={itemOpt.itemName}
                        type="button"
                        disabled={hasSubmitted}
                        onClick={() => {
                          if (hasSubmitted) return;
                          setSelectedAns(itemOpt.itemName);
                          const isMatch =
                            itemOpt.itemName === q.correctItemLabel ||
                            `${itemOpt.itemName} (${itemOpt.price} đồng)` === q.correctItemLabel;
                          handleAnswerSubmit(isMatch);
                        }}
                        className={`p-3.5 sm:p-4 rounded-3xl flex flex-col items-center justify-center gap-1.5 shadow-md transition-all active:scale-95 btn-game-3d cursor-pointer ${
                          isPicked
                            ? isCorrect
                              ? 'bg-emerald-500 text-white border-2 border-emerald-600 ring-4 ring-emerald-200'
                              : 'bg-rose-500 text-white border-2 border-rose-600 ring-4 ring-rose-200'
                            : 'bg-white border-2 border-amber-300 text-amber-950 hover:bg-amber-50'
                        }`}
                      >
                        {renderMarketItemVisual(itemOpt.itemName)}
                        <span className={`text-sm sm:text-base font-extrabold leading-snug ${isPicked ? 'text-white' : 'text-slate-800'}`}>
                          {itemOpt.itemName}
                        </span>
                        <span className={`text-base sm:text-xl font-black whitespace-nowrap tabular-nums ${isPicked ? 'text-white' : 'text-rose-600'}`}>
                          {itemOpt.price} đồng
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-2xl mx-auto">
                {shuffleMathOptions(q.options, `m20-opts-${q.id}-${currentIdx}-${sessionSeed}`).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    disabled={hasSubmitted}
                    onClick={() => {
                      if (hasSubmitted) return;
                      setSelectedAns(opt);
                      handleAnswerSubmit(opt === q.total);
                    }}
                    className={`min-h-[72px] sm:min-h-[84px] px-2.5 sm:px-3 py-3 rounded-2xl math-option-label tabular-nums whitespace-nowrap flex items-center justify-center shadow-md transition-all active:scale-95 btn-game-3d cursor-pointer ${
                      hasSubmitted && selectedAns === opt
                        ? isCorrect
                          ? 'bg-emerald-500 text-white border-2 border-emerald-600 ring-4 ring-emerald-200'
                          : 'bg-rose-500 text-white border-2 border-rose-600 ring-4 ring-rose-200'
                        : 'bg-white border-2 border-amber-300 text-amber-950 hover:bg-amber-50'
                    }`}
                  >
                    {opt} đồng
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </GameContainer>
    );
  }

  // Render Game 3: Ghép số với nhóm đồ vật (3 nhóm đồ vật - 3 ô trống - 3 thẻ số xáo trộn)
  if (gameNumber === 3) {
    const pool = resolvePool(MATH3_GROUP_MATCH_BANK30);
    return (
      <MathGame3_GhepTheSo
        game={game}
        student={student}
        mode={mode}
        level={level}
        semester={semester}
        weekFilter={resolvedWeekFilter}
        assignment={activeAssignment}
        pool={pool}
        currentIdx={currentIdx}
        sessionSeed={sessionSeed}
        onChangeWeek={resolvedOnChangeWeek}
        onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
        onRestartGame={handleRestart}
        onBackToMenu={onBackToMenu}
      />
    );
  }

  // Render Game 9: Tìm phép tính đúng
  if (gameNumber === 9) {
    const pool = resolvePool(MATH9_EQUATION_CHOICE_BANK30);
    const q = pool[currentIdx % pool.length];
    return (
      <GameContainer
        game={game}
        student={student}
        mode={mode}
        level={level}
        semester={semester}
        weekFilter={resolvedWeekFilter}
        assignment={activeAssignment}
        totalQuestions={pool.length}
        currentQuestionIndex={currentIdx}
        activeQuestion={q}
        promptText={q.prompt}
        speechText={buildMathWordProblemSpeech(q.story, q.prompt)}
        instructions="Bé hãy đọc kỹ tình huống bài toán và chọn phép tính phù hợp nhất nhé!"
        hint={q.hint}
        explanation={`Đúng rồi! Phép tính ${q.correctEquation} diễn đạt chính xác tình huống trong bài!`}
        hintLevel2={
          typeof (q as any).week === 'number' && (q as any).week <= 10
            ? 'Con hãy gộp hai nhóm đồ vật lại với nhau bằng phép cộng (+) rồi tính tổng nhé!'
            : 'Nếu có thêm thì làm phép cộng (+), nếu bớt đi hoặc bán đi thì làm phép trừ (-) nhé!'
        }
        onChangeWeek={resolvedOnChangeWeek}
        onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
        onRestartGame={handleRestart}
        onBackToMenu={onBackToMenu}
      >
        {({ handleAnswerSubmit, hasSubmitted, isCorrect }) => (
          <div className="w-full max-w-2xl mx-auto space-y-4 sm:space-y-5 text-center">
            <div className="p-4 sm:p-6 bg-gradient-to-r from-amber-50 via-sky-50 to-amber-50 rounded-3xl border-3 border-amber-300 shadow-inner flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5">
              <span className="text-5xl sm:text-6xl leading-none shrink-0 select-none" aria-hidden="true">{q.icon}</span>
              <p className="math-word-problem text-slate-900 text-center sm:text-left">{q.story}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 max-w-2xl mx-auto">
              {shuffleMathOptions(q.options, `m9-${q.id}-${currentIdx}-${sessionSeed}`).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  disabled={hasSubmitted}
                  onClick={() => {
                    if (hasSubmitted) return;
                    setSelectedAns(opt);
                    handleAnswerSubmit(opt === q.correctEquation);
                  }}
                  className={`min-h-[74px] sm:min-h-[84px] py-3 px-4 rounded-2xl math-option-eq shadow-md transition-all active:scale-95 btn-game-3d flex items-center justify-center cursor-pointer ${
                    hasSubmitted && selectedAns === opt
                      ? isCorrect
                        ? 'bg-emerald-500 text-white border-2 border-emerald-600 ring-4 ring-emerald-200'
                        : 'bg-rose-500 text-white border-2 border-rose-600 ring-4 ring-rose-200'
                      : 'bg-white border-2 border-amber-300 text-amber-950 hover:bg-amber-50'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        )}
      </GameContainer>
    );
  }

  // Render Game 11: Giải toán qua tranh (10 câu/lượt Tự học; giữ tương thích hoàn toàn bài giao cũ)
  if (gameNumber === 11) {
    const isAssigned = Boolean(activeAssignment && assignedBankQuestions.length > 0);
    const picturePool = resolvePool(MATH11_PICTURE_WORD_BANK30);
    const currentBankQ = isAssigned ? assignedBankQuestions[currentIdx % assignedBankQuestions.length] : null;
    const isRichPicture = !isAssigned || Boolean(currentBankQ?.data && typeof currentBankQ.data.story === 'string');

    if (isRichPicture) {
      const q = isAssigned && currentBankQ?.data ? currentBankQ.data : picturePool[currentIdx % picturePool.length];
      const totalQCount = isAssigned ? assignedBankQuestions.length : picturePool.length;
      const headlinePrompt = q.question || q.prompt;
      return (
        <GameContainer
          game={game}
          student={student}
          mode={mode}
          level={level}
          semester={semester}
          weekFilter={resolvedWeekFilter}
          assignment={activeAssignment}
          totalQuestions={totalQCount}
          currentQuestionIndex={currentIdx}
          activeQuestion={q}
          promptText={headlinePrompt}
          speechText={buildMathWordProblemSpeech(q.story, q.question, q.prompt)}
          instructions="Bé hãy đọc kỹ bài toán và chọn đáp số đúng nhé!"
          hint={q.hint}
          explanation={`Đúng rồi! Đáp số của bài toán là ${q.correctAnswer}!`}
          hintLevel2={
            typeof (q as any).week === 'number' && (q as any).week <= 10
              ? 'Con hãy đọc kỹ câu chuyện và gộp hai số lượng lại bằng phép cộng nhé!'
              : 'Con hãy đọc kỹ câu chuyện để xác định nên làm phép cộng hay phép trừ nhé!'
          }
          onChangeWeek={resolvedOnChangeWeek}
          onNextQuestion={() => {
            setCurrentIdx((prev) => prev + 1);
            setSelectedAns(null);
          }}
          onRestartGame={handleRestart}
          onBackToMenu={onBackToMenu}
        >
          {({ handleAnswerSubmit, hasSubmitted, isCorrect }) => (
            <div className="w-full max-w-2xl mx-auto space-y-4 sm:space-y-5 text-center">
              <div className="p-4 sm:p-6 bg-gradient-to-r from-emerald-50 to-amber-50 rounded-3xl border-3 border-amber-300 shadow-inner flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5">
                <span className="text-6xl sm:text-7xl leading-none shrink-0 select-none" aria-hidden="true">{q.imageEmoji}</span>
                <p className="math-word-problem text-slate-900 text-center sm:text-left">{q.story}</p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-xl mx-auto">
                {shuffleMathOptions(q.options as number[], `m11-${q.id}-${currentIdx}-${sessionSeed}`).map((opt: number) => (
                  <button
                    key={opt}
                    type="button"
                    disabled={hasSubmitted}
                    onClick={() => {
                      if (hasSubmitted) return;
                      setSelectedAns(opt);
                      handleAnswerSubmit(opt === q.correctAnswer);
                    }}
                    className={`min-h-[76px] sm:min-h-[88px] rounded-2xl math-option-digit shadow-md transition-all active:scale-95 btn-game-3d flex items-center justify-center cursor-pointer ${
                      hasSubmitted && selectedAns === opt
                        ? isCorrect
                          ? 'bg-emerald-500 text-white border-2 border-emerald-600 ring-4 ring-emerald-200'
                          : 'bg-rose-500 text-white border-2 border-rose-600 ring-4 ring-rose-200'
                        : 'bg-white border-2 border-amber-300 text-amber-950 hover:bg-amber-50'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}
        </GameContainer>
      );
    }

    const totalQCount = assignedBankQuestions.length;
    const promptText = currentBankQ!.prompt;
    const hintText = currentBankQ!.hint;
    const explanationText = currentBankQ!.explanation || `Đúng rồi! Đáp án là ${currentBankQ!.correctAnswer}!`;
    const options = currentBankQ!.options;
    const correctAnswer = currentBankQ!.correctAnswer;

    const isRefrigeratorQ =
      currentBankQ?.id === 'shape-draft-3' ||
      currentBankQ?.itemGraphicType === 'refrigerator_3d' ||
      (currentBankQ?.prompt && currentBankQ.prompt.includes('tủ lạnh'));

    return (
      <GameContainer
        game={game}
        student={student}
        mode={mode}
        level={level}
        semester={semester}
        assignment={activeAssignment}
        totalQuestions={totalQCount}
        currentQuestionIndex={currentIdx}
        promptText={promptText}
        instructions="Quan sát hình ảnh minh họa và chọn đáp án chính xác nhé!"
        hint={hintText}
        explanation={explanationText}
        hintLevel2="Con hãy quan sát kỹ hình dạng và so sánh với các hình khối đã học nhé!"
        onNextQuestion={() => {
          setCurrentIdx((prev) => prev + 1);
          setSelectedAns(null);
        }}
        onRestartGame={handleRestart}
        onBackToMenu={onBackToMenu}
      >
        {({ handleAnswerSubmit, hasSubmitted }) => (
          <div className="w-full max-w-xl mx-auto space-y-5 text-center">
            {isRefrigeratorQ ? (
              <div className="w-full flex flex-col items-center justify-center">
                <div className="bg-gradient-to-b from-sky-50/90 via-white to-sky-50/60 p-4 sm:p-6 rounded-3xl border-3 border-sky-300 shadow-md max-w-sm sm:max-w-md w-full text-center">
                  <ChiecTuLanh3DSvg className="w-44 h-52 sm:w-56 sm:h-64 md:w-60 md:h-70 object-contain mx-auto" />
                  <div className="mt-3">
                    <span className="text-xs sm:text-sm font-black text-sky-950 bg-white/95 px-4 py-1.5 rounded-full border-2 border-sky-200 shadow-xs inline-flex items-center gap-1.5">
                      <span>❄️</span> Chiếc tủ lạnh gia đình
                    </span>
                  </div>
                </div>
              </div>
            ) : currentBankQ?.data?.hasCardOptions && currentBankQ.data.optionDetails ? (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {currentBankQ.data.optionDetails.map((opt: any, idx: number) => (
                  <div key={idx} className="p-3 bg-white rounded-2xl border-2 border-amber-200 text-center space-y-1">
                    <span className="text-3xl block">{opt.emoji}</span>
                    <span className="text-xs font-bold text-slate-700">{opt.label}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-5 bg-gradient-to-r from-sky-50 to-amber-50 rounded-3xl border-3 border-amber-300 shadow-inner text-center">
                <span className="text-5xl block select-none">{currentBankQ?.imageEmoji || '🧊'}</span>
              </div>
            )}

            <div className={`grid gap-3 max-w-md mx-auto ${options.length <= 4 && options.some(o => o.length > 6) ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-2 sm:grid-cols-4'}`}>
              {options.map((opt, optIdx) => {
                const label = String.fromCharCode(65 + optIdx);
                const isSelected = selectedAns === opt;
                const isCorrectAns = opt.trim().toLowerCase() === correctAnswer.trim().toLowerCase();

                let btnStyle = 'bg-white border-2 border-amber-300 text-amber-950 hover:bg-amber-50';
                if (hasSubmitted) {
                  if (isCorrectAns) {
                    btnStyle = 'bg-emerald-500 text-white border-2 border-emerald-600 shadow-lg';
                  } else if (isSelected) {
                    btnStyle = 'bg-rose-500 text-white border-2 border-rose-600 shadow-md';
                  } else {
                    btnStyle = 'bg-slate-100 text-slate-400 border border-slate-200 opacity-60';
                  }
                } else if (isSelected) {
                  btnStyle = 'bg-amber-400 text-amber-950 border-2 border-amber-500';
                }

                return (
                  <button
                    key={optIdx}
                    type="button"
                    disabled={hasSubmitted}
                    onClick={() => {
                      if (hasSubmitted) return;
                      setSelectedAns(opt);
                      handleAnswerSubmit(isCorrectAns);
                    }}
                    className={`p-3.5 sm:p-4 rounded-2xl font-black text-sm sm:text-base shadow-md transition-all active:scale-95 btn-game-3d flex items-center justify-between gap-2 text-left ${btnStyle}`}
                  >
                    <span className="w-7 h-7 rounded-xl bg-amber-100 text-amber-950 font-black text-xs flex items-center justify-center shrink-0">
                      {label}
                    </span>
                    <span className="flex-1">{opt}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </GameContainer>
    );
  }

  // Render Game 12: Chinh phục thử thách Toán
  if (gameNumber === 12) {
    const pool = resolvePool(MATH12_CHALLENGE_BANK30);
    const q = pool[currentIdx % pool.length];
    return (
      <GameContainer
        game={game}
        student={student}
        mode={mode}
        level={level}
        semester={semester}
        weekFilter={resolvedWeekFilter}
        assignment={activeAssignment}
        totalQuestions={pool.length}
        currentQuestionIndex={currentIdx}
        activeQuestion={q}
        promptText={q.prompt}
        instructions="Đọc kỹ câu hỏi và chọn đáp án đúng nhé!"
        hint={q.hint}
        explanation={`Đúng rồi! Đáp án chính xác là ${q.correctAnswer}.`}
        hintLevel2="Con hãy suy nghĩ kỹ về các số và phép tính đã học để chọn đáp án đúng nhé!"
        onChangeWeek={resolvedOnChangeWeek}
        onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
        onRestartGame={handleRestart}
        onBackToMenu={onBackToMenu}
      >
        {({ handleAnswerSubmit, hasSubmitted, isCorrect }) => {
          const shuffledOptions = shuffleMathOptions(q.options, `m12-${q.id}-${currentIdx}-${sessionSeed}`);
          const allShortDigits = shuffledOptions.every((o) => String(o).length <= 3);
          return (
            <div className="w-full max-w-2xl mx-auto space-y-5 text-center">
              <div className={`grid gap-3 sm:gap-4 mx-auto ${allShortDigits ? 'grid-cols-2 sm:grid-cols-4 max-w-xl' : 'grid-cols-1 sm:grid-cols-2 max-w-2xl'}`}>
                {shuffledOptions.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    disabled={hasSubmitted}
                    onClick={() => {
                      if (hasSubmitted) return;
                      setSelectedAns(opt);
                      handleAnswerSubmit(opt === q.correctAnswer);
                    }}
                    className={`min-h-[76px] sm:min-h-[88px] px-3 rounded-2xl shadow-md transition-all active:scale-95 btn-game-3d flex items-center justify-center cursor-pointer ${
                      allShortDigits ? 'math-option-digit' : 'math-option-label'
                    } ${
                      hasSubmitted && selectedAns === opt
                        ? isCorrect
                          ? 'bg-emerald-500 text-white border-2 border-emerald-600 ring-4 ring-emerald-200'
                          : 'bg-rose-500 text-white border-2 border-rose-600 ring-4 ring-rose-200'
                        : 'bg-white border-2 border-amber-300 text-amber-950 hover:bg-amber-50'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          );
        }}
      </GameContainer>
    );
  }

  // Render Game 14: Chuyến tàu số đến 100
  if (gameNumber === 14) {
    const pool = resolvePool(MATH14_TRAIN_100_BANK30);
    const q = pool[currentIdx % pool.length];
    return (
      <GameContainer
        game={game}
        student={student}
        mode={mode}
        level={level}
        semester={semester}
        assignment={activeAssignment}
        totalQuestions={pool.length}
        currentQuestionIndex={currentIdx}
        promptText={q.prompt}
        instructions="Đọc kỹ câu hỏi về các số đến 100 và chọn đáp án đúng nhé!"
        hint={q.hint}
        explanation={`Đúng rồi! Đáp án chính xác là ${q.correctAnswer}.`}
        hintLevel2="Đọc kỹ yêu cầu của đề bài và kiểm tra hàng chục, hàng đơn vị của các số nhé!"
        onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
        onRestartGame={handleRestart}
        onBackToMenu={onBackToMenu}
      >
        {({ handleAnswerSubmit, hasSubmitted, isCorrect }) => {
          const shuffledOptions = shuffleMathOptions(q.options, `m14-${q.id}-${currentIdx}-${sessionSeed}`);
          const allShortDigits = shuffledOptions.every((o) => String(o).length <= 3);
          return (
            <div className="w-full max-w-2xl mx-auto space-y-5 text-center">
              <div className={`grid gap-3 sm:gap-4 mx-auto ${allShortDigits ? 'grid-cols-2 sm:grid-cols-4 max-w-xl' : 'grid-cols-1 sm:grid-cols-2 max-w-2xl'}`}>
                {shuffledOptions.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    disabled={hasSubmitted}
                    onClick={() => {
                      if (hasSubmitted) return;
                      setSelectedAns(opt);
                      handleAnswerSubmit(opt === q.correctAnswer);
                    }}
                    className={`min-h-[76px] sm:min-h-[88px] px-3 rounded-2xl shadow-md transition-all active:scale-95 btn-game-3d flex items-center justify-center cursor-pointer ${
                      allShortDigits ? 'math-option-digit' : 'math-option-label'
                    } ${
                      hasSubmitted && selectedAns === opt
                        ? isCorrect
                          ? 'bg-emerald-500 text-white border-2 border-emerald-600 ring-4 ring-emerald-200'
                          : 'bg-rose-500 text-white border-2 border-rose-600 ring-4 ring-rose-200'
                        : 'bg-white border-2 border-amber-300 text-amber-950 hover:bg-amber-50'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          );
        }}
      </GameContainer>
    );
  }

  // Render Game 15: Bé làm kiến trúc sư - Nhận biết hình khối (Khối lập phương & Khối hộp chữ nhật)
  if (gameNumber === 15) {
    const pool = resolvePool(MATH15_3D_SHAPES_BANK30);
    const q = pool[currentIdx % pool.length];
    const correctObjLabel = q.options[q.correctIndex]?.label || '';
    const isCubeTarget = q.targetShapeName.toLowerCase().includes('lập phương');
    const fallbackExplanation = isCubeTarget
      ? `Đúng rồi! ${correctObjLabel} có 6 mặt đều là hình vuông bằng nhau nên có dạng khối lập phương.`
      : `Đúng rồi! ${correctObjLabel} có các mặt là hình chữ nhật nên có dạng khối hộp chữ nhật.`;

    return (
      <GameContainer
        game={game}
        student={student}
        mode={mode}
        level={level}
        semester={semester}
        weekFilter={resolvedWeekFilter}
        assignment={activeAssignment}
        totalQuestions={pool.length}
        currentQuestionIndex={currentIdx}
        activeQuestion={q}
        promptText={q.prompt}
        instructions="Quan sát hình ảnh các đồ vật và chọn vật có dạng hình khối theo yêu cầu nhé!"
        hint={q.hint}
        explanation={q.explanation || fallbackExplanation}
        hintLevel2="Con hãy quan sát hình khối 3 chiều của các đồ vật để phân biệt khối lập phương, khối hộp chữ nhật với hình tròn, hình trụ và hình phẳng nhé!"
        onChangeWeek={resolvedOnChangeWeek}
        onNextQuestion={() => {
          setCurrentIdx((prev) => prev + 1);
          setSelectedAns(null);
        }}
        onRestartGame={handleRestart}
        onBackToMenu={onBackToMenu}
      >
        {({ handleAnswerSubmit, hasSubmitted }) => (
          <ShapeVisualOptionGrid
            options={q.options}
            correctIndex={q.correctIndex}
            shuffleKey={`m15-${q.id}-${currentIdx}-${sessionSeed}`}
            selectedOriginalIdx={typeof selectedAns === 'number' ? selectedAns : null}
            hasSubmitted={hasSubmitted}
            onSelect={(originalIdx, isCorrectOpt) => {
              setSelectedAns(originalIdx);
              handleAnswerSubmit(isCorrectOpt);
            }}
          />
        )}
      </GameContainer>
    );
  }

  // Render Game 19: Robot tìm đường
  if (gameNumber === 19) {
    const pool = resolvePool(MATH19_ROBOT_PATH_BANK30);
    const q = pool[currentIdx % pool.length];
    return (
      <GameContainer
        game={game}
        student={student}
        mode={mode}
        level={level}
        semester={semester}
        weekFilter={resolvedWeekFilter}
        assignment={activeAssignment}
        totalQuestions={pool.length}
        currentQuestionIndex={currentIdx}
        activeQuestion={q}
        promptText={q.prompt}
        instructions="Đọc kỹ tình huống về vị trí, phương hướng và chọn đáp án đúng nhé!"
        hint={q.hint}
        explanation={`Đúng rồi! Đáp án chính xác là ${q.correctAnswer}.`}
        hintLevel2="Quan sát kỹ vị trí trái, phải, trên, dưới, trước, sau và ở giữa để chọn đúng nhé!"
        onChangeWeek={resolvedOnChangeWeek}
        onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
        onRestartGame={handleRestart}
        onBackToMenu={onBackToMenu}
      >
        {({ handleAnswerSubmit, hasSubmitted, isCorrect }) => {
          const ctxText = `${q.prompt} ${q.situation || ''}`.toLowerCase();
          const sceneIcon = ctxText.includes('robot')
            ? '🤖'
            : ctxText.includes('toa') || ctxText.includes('tàu')
            ? '🚂'
            : ctxText.includes('ong')
            ? '🐝'
            : ctxText.includes('sách') || ctxText.includes('vở') || ctxText.includes('bút') || ctxText.includes('bàn')
            ? '📚'
            : ctxText.includes('táo') || ctxText.includes('cam') || ctxText.includes('bánh') || ctxText.includes('quả')
            ? '🍎'
            : ctxText.includes('lớp') || ctxText.includes('bảng') || ctxText.includes('trường')
            ? '🏫'
            : '🧭';
          const shuffledOptions = shuffleMathOptions(q.options, `m19-${q.id}-${currentIdx}-${sessionSeed}`);
          return (
          <div className="w-full max-w-2xl mx-auto space-y-5 text-center">
            <div className="w-28 h-28 sm:w-32 sm:h-32 mx-auto bg-gradient-to-br from-sky-50 via-indigo-50 to-amber-50 rounded-3xl border-3 border-indigo-200 shadow-inner flex items-center justify-center">
              <span className="text-6xl sm:text-7xl leading-none select-none" aria-hidden="true">{sceneIcon}</span>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4 max-w-xl mx-auto">
              {shuffledOptions.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  disabled={hasSubmitted}
                  onClick={() => {
                    if (hasSubmitted) return;
                    setSelectedAns(opt);
                    handleAnswerSubmit(opt === q.correctAnswer);
                  }}
                  className={`min-h-[72px] sm:min-h-[84px] py-3.5 px-4 rounded-2xl math-option-label shadow-md transition-all active:scale-95 btn-game-3d flex items-center justify-center cursor-pointer ${
                    hasSubmitted && selectedAns === opt
                      ? isCorrect
                        ? 'bg-emerald-500 text-white border-2 border-emerald-600 ring-4 ring-emerald-200'
                        : 'bg-rose-500 text-white border-2 border-rose-600 ring-4 ring-rose-200'
                      : 'bg-white border-2 border-indigo-200 text-slate-900 hover:bg-indigo-50'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
          );
        }}
      </GameContainer>
    );
  }

  return (
    <div className="text-center p-8 bg-white rounded-3xl border-2 border-amber-200">
      <h3 className="text-xl font-bold">{game.name}</h3>
      <p className="text-sm text-slate-500 mt-2">Trò chơi đang sẵn sàng cho bé khám phá!</p>
      <button
        onClick={onBackToMenu}
        className="mt-4 px-6 py-2.5 rounded-2xl bg-amber-500 text-white font-bold"
      >
        Quay lại
      </button>
    </div>
  );
};
