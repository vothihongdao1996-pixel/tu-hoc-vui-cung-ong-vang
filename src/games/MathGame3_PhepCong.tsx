import React, { useState, useEffect, useMemo } from 'react';
import { CheckCircle2, XCircle, Home } from 'lucide-react';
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
import { PhepCongQuestion } from '../data/questions';
import { getApprovedWeekMapForGame, getAssignmentQuestionsForPlay } from '../utils/questionBank';
import { getRichBankForGameBySemester } from '../utils/semesterClassifier';
import { sampleGameSession } from '../utils/sessionSampler';
import { sampleSmartVnHk1Session } from '../utils/smartVnHk1Selector';
import {
  filterPoolByWeekScope,
  getWeekFilterSessionKey,
  getWeekFilterSummaryLabel,
  isWeekFilterActive,
} from '../utils/weekFilter';
import { shuffleMathOptions } from '../utils/mathOptionShuffle';

interface MathGame3Props {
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

export const MathGame3_PhepCong: React.FC<MathGame3Props> = ({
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
  const [selectedAns, setSelectedAns] = useState<number | null>(null);
  const [selectedTextAns, setSelectedTextAns] = useState<string | null>(null);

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

  const weekFilterKey = getWeekFilterSessionKey(weekFilter, resolvedSemester);

  const semesterBank = useMemo(
    () => getRichBankForGameBySemester('math-7', resolvedSemester) as PhepCongQuestion[],
    [resolvedSemester]
  );

  const approvedWeekMap = useMemo(
    () => getApprovedWeekMapForGame('math-7', resolvedSemester),
    [resolvedSemester]
  );

  const isMathWeekly = resolvedSemester === 'hk1' || resolvedSemester === 'hk2';
  const defaultWeek = resolvedSemester === 'hk2' ? 35 : 18;

  const weekFilteredBank = useMemo(() => {
    if (!isMathWeekly || !isWeekFilterActive(weekFilter)) return semesterBank;
    return filterPoolByWeekScope(semesterBank, weekFilter, resolvedSemester, approvedWeekMap, defaultWeek);
  }, [semesterBank, approvedWeekMap, isMathWeekly, resolvedSemester, defaultWeek, weekFilter?.mode, weekFilter?.completedWeek]);

  const freePlayPool = useMemo(() => {
    if (activeAssignment) return [];
    if (weekFilteredBank.length === 0) return [];
    if (isMathWeekly) {
      return sampleSmartVnHk1Session('math-7', weekFilteredBank, {
        count: Math.min(10, weekFilteredBank.length),
        semester: resolvedSemester,
        weekFilter,
        weekMap: approvedWeekMap,
        defaultWeek,
        studentId: student?.id,
        scopeKey: weekFilterKey,
      });
    }
    return sampleGameSession('math-7', weekFilteredBank, {
      count: Math.min(10, weekFilteredBank.length),
      semesterKey: resolvedSemester,
    });
  }, [
    activeAssignment?.id,
    weekFilteredBank,
    approvedWeekMap,
    isMathWeekly,
    resolvedSemester,
    defaultWeek,
    weekFilter?.mode,
    weekFilter?.completedWeek,
    student?.id,
    weekFilterKey,
    sessionSeed,
  ]);

  useEffect(() => {
    setSelectedAns(null);
    setSelectedTextAns(null);
  }, [currentIdx, activeAssignment?.id, sessionSeed, weekFilterKey]);

  if (!activeAssignment && isMathWeekly && isWeekFilterActive(weekFilter) && weekFilteredBank.length === 0) {
    return (
      <div className="w-full max-w-2xl mx-auto bg-white rounded-3xl p-6 sm:p-10 border-4 border-amber-300 shadow-xl text-center space-y-5">
        <div className="text-6xl">{game.icon}</div>
        <h2 className="text-xl sm:text-2xl font-black text-slate-800">{game.name}</h2>
        <div className="p-4 rounded-2xl bg-amber-50 border-2 border-amber-200 text-amber-950 font-bold text-sm sm:text-base leading-relaxed">
          Chưa có câu hỏi của trò chơi này trong phạm vi{' '}
          <span className="text-orange-700 font-black">
            {getWeekFilterSummaryLabel(weekFilter!, resolvedSemester)}
          </span>
          . Hệ thống không lấy câu hỏi ở các tuần chưa học.
        </div>
        <button
          type="button"
          onClick={onChangeWeek || onBackToMenu}
          className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm inline-flex items-center gap-2 shadow-md cursor-pointer"
        >
          <Home className="w-4 h-4" /> Quay lại chọn tuần hoặc trò chơi khác
        </button>
      </div>
    );
  }

  if (activeAssignment && assignedBankQuestions.length > 0) {
    const bankQ = assignedBankQuestions[currentIdx % assignedBankQuestions.length];
    const hasRich = bankQ.data && typeof bankQ.data.numA === 'number';
    if (!hasRich) {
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
          instructions="Bé hãy tính toán và chọn đáp án đúng nhé!"
          hint={bankQ.hint}
          explanation={bankQ.explanation}
          onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
          onRestartGame={() => {
            setCurrentIdx(0);
            setSelectedTextAns(null);
            setSessionSeed((s) => s + 1);
          }}
          onBackToMenu={onBackToMenu}
        >
          {({ handleAnswerSubmit, hasSubmitted, isCorrect }) => (
            <div className="w-full max-w-xl mx-auto space-y-5 text-center">
              {bankQ.imageEmoji && (
                <div className="p-6 bg-amber-50 rounded-3xl border-3 border-amber-300 text-5xl">
                  {bankQ.imageEmoji}
                </div>
              )}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 max-w-xl mx-auto">
                {bankQ.options.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    disabled={hasSubmitted}
                    onClick={() => {
                      if (hasSubmitted) return;
                      setSelectedTextAns(opt);
                      handleAnswerSubmit(opt.trim() === bankQ.correctAnswer.trim());
                    }}
                    className={`h-18 rounded-3xl font-black text-2xl transition-all cursor-pointer ${
                      selectedTextAns === opt
                        ? hasSubmitted
                          ? isCorrect
                            ? 'bg-emerald-500 text-white'
                            : 'bg-rose-500 text-white'
                          : 'bg-amber-400 text-amber-950'
                        : 'bg-white border-3 border-amber-300 text-amber-950 hover:bg-amber-100'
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

  const activePool: PhepCongQuestion[] =
    activeAssignment && assignedBankQuestions.length > 0
      ? assignedBankQuestions.map((b) => b.data as PhepCongQuestion)
      : freePlayPool.length > 0
      ? freePlayPool
      : semesterBank;

  const question: PhepCongQuestion = activePool[currentIdx % activePool.length];

  return (
    <GameContainer
      game={game}
      student={student}
      mode={mode}
      level={level}
      semester={semester}
      weekFilter={isMathWeekly ? weekFilter : null}
      assignment={activeAssignment}
      totalQuestions={activePool.length}
      currentQuestionIndex={currentIdx}
      activeQuestion={question}
      promptText={question.prompt}
      instructions="Thực hiện phép cộng và chọn kết quả đúng nhé!"
      hint={question.hint}
      explanation={
        question.numA <= 10 && question.numB <= 10
          ? `Đúng rồi! ${question.numA} cộng ${question.numB} bằng ${question.result}.`
          : `Đúng rồi! ${question.numA} + ${question.numB} = ${question.result}.`
      }
      hintLevel2={
        question.numA <= 10 && question.numB <= 10
          ? `Con hãy đếm ${question.numA} đồ vật rồi đếm thêm ${question.numB} đồ vật nữa để tìm tổng nhé!`
          : 'Con cộng hàng đơn vị với hàng đơn vị, rồi cộng hàng chục với hàng chục nhé!'
      }
      onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
      onRestartGame={() => {
        setCurrentIdx(0);
        setSelectedAns(null);
        setSessionSeed((s) => s + 1);
      }}
      onChangeWeek={isMathWeekly ? onChangeWeek : undefined}
      onBackToMenu={onBackToMenu}
    >
      {({ handleAnswerSubmit, hasSubmitted, isCorrect }) => {
        const showFilledResult = hasSubmitted && isCorrect === true;
        const shuffledOptions = shuffleMathOptions(
          question.options,
          `m7-${question.id}-${currentIdx}-${sessionSeed}`
        );

        return (
          <div className="w-full max-w-3xl mx-auto space-y-4 text-center">
            {/* 1. Visual Math Addition Stage */}
            <div className="p-3.5 sm:p-6 md:p-7 bg-gradient-to-r from-amber-50 via-orange-50 to-amber-50 rounded-3xl border-3 border-amber-300 shadow-inner flex flex-col items-center justify-center gap-3">
              {/* Visual Equation Card */}
              <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 md:gap-5 font-black text-amber-950 w-full">
                {/* Group A */}
                <div className="flex flex-col items-center gap-2 p-3 sm:p-4 rounded-3xl bg-white shadow-md border-2 border-amber-300 min-w-[104px] sm:min-w-[148px] max-w-full">
                  <span className="math-number-display text-amber-950">{question.numA}</span>
                  {question.numA <= 10 && (
                    <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 max-w-[190px] sm:max-w-[240px]">
                      {Array.from({ length: question.numA }).map((_, i) => (
                        <span key={i} className="text-3xl sm:text-4xl md:text-5xl leading-none select-none">
                          {question.visualEmoji}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Plus Sign */}
                <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-amber-400 text-amber-950 flex items-center justify-center shadow-md math-number-display shrink-0">
                  +
                </div>

                {/* Group B */}
                <div className="flex flex-col items-center gap-2 p-3 sm:p-4 rounded-3xl bg-white shadow-md border-2 border-amber-300 min-w-[104px] sm:min-w-[148px] max-w-full">
                  <span className="math-number-display text-amber-950">{question.numB}</span>
                  {question.numB <= 10 && (
                    <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 max-w-[190px] sm:max-w-[240px]">
                      {Array.from({ length: question.numB }).map((_, i) => (
                        <span key={i} className="text-3xl sm:text-4xl md:text-5xl leading-none select-none">
                          {question.visualEmoji}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Equal Sign */}
                <div className="math-number-display text-amber-700">=</div>

                {/* Result Placeholder (Chỉ điền số sau khi học sinh trả lời đúng) */}
                <div
                  className={`min-w-[68px] h-[68px] sm:min-w-[84px] sm:h-[84px] px-3 rounded-3xl border-3 flex items-center justify-center math-number-display shadow-inner shrink-0 transition-all ${
                    showFilledResult
                      ? 'bg-emerald-500 border-emerald-600 text-white'
                      : 'bg-amber-200/90 border-dashed border-amber-500 text-amber-700'
                  }`}
                >
                  {showFilledResult ? question.result : '?'}
                </div>
              </div>
            </div>

            {/* 2. Big Answer Buttons */}
            <div className="space-y-2 pt-1">
              <p className="text-sm sm:text-base font-extrabold text-slate-700">
                Chọn kết quả đúng
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-xl mx-auto">
                {shuffledOptions.map((opt) => {
                  const isSelected = hasSubmitted && selectedAns === opt;
                  let btnStyle = 'bg-white border-3 border-amber-300 text-amber-950 hover:bg-amber-100 shadow-md hover:shadow-lg';

                  if (isSelected) {
                    btnStyle = isCorrect
                      ? 'bg-emerald-500 border-3 border-emerald-600 text-white ring-4 ring-emerald-200 shadow-xl'
                      : 'bg-rose-500 border-3 border-rose-600 text-white ring-4 ring-rose-200 shadow-xl';
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={hasSubmitted}
                      onClick={() => {
                        if (hasSubmitted) return;
                        setSelectedAns(opt);
                        handleAnswerSubmit(opt === question.result);
                      }}
                      className={`min-h-[76px] sm:min-h-[88px] rounded-3xl math-option-digit transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer btn-game-3d ${btnStyle}`}
                    >
                      <span>{opt}</span>
                      {isSelected && hasSubmitted && (
                        isCorrect ? (
                          <CheckCircle2 className="w-7 h-7 text-white shrink-0" />
                        ) : (
                          <XCircle className="w-7 h-7 text-white shrink-0" />
                        )
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        );
      }}
    </GameContainer>
  );
};
