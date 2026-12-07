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
import { SoSanhQuestion } from '../data/questions';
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

interface MathGame2Props {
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

export const MathGame2_SoSanh: React.FC<MathGame2Props> = ({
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
  const [selectedSymbol, setSelectedSymbol] = useState<string | null>(null);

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

  const fullSemesterBank = useMemo(
    () => getRichBankForGameBySemester<SoSanhQuestion>('math-4', resolvedSemester),
    [resolvedSemester]
  );

  const approvedWeekMap = useMemo(
    () => getApprovedWeekMapForGame('math-4', resolvedSemester),
    [resolvedSemester]
  );

  const weekFilteredBank = useMemo(() => {
    if (!isWeekFilterActive(weekFilter)) return fullSemesterBank;
    return filterPoolByWeekScope(fullSemesterBank, weekFilter, resolvedSemester, approvedWeekMap, 18);
  }, [fullSemesterBank, approvedWeekMap, resolvedSemester, weekFilter?.mode, weekFilter?.completedWeek]);

  const freePlayPool = useMemo(() => {
    if (activeAssignment) return [];
    if (weekFilteredBank.length === 0) return [];
    if (resolvedSemester === 'hk1') {
      return sampleSmartVnHk1Session('math-4', weekFilteredBank, {
        count: Math.min(10, weekFilteredBank.length),
        weekFilter,
        weekMap: approvedWeekMap,
        defaultWeek: 18,
        studentId: student?.id,
        scopeKey: weekFilterKey,
      });
    }
    return sampleGameSession('math-4', weekFilteredBank, {
      count: Math.min(10, weekFilteredBank.length),
      semesterKey: weekFilterKey,
    });
  }, [
    activeAssignment?.id,
    weekFilteredBank,
    approvedWeekMap,
    resolvedSemester,
    weekFilter?.mode,
    weekFilter?.completedWeek,
    student?.id,
    weekFilterKey,
    sessionSeed,
  ]);

  useEffect(() => {
    setSelectedSymbol(null);
  }, [currentIdx, activeAssignment?.id, sessionSeed, weekFilterKey]);

  if (!activeAssignment && isWeekFilterActive(weekFilter) && weekFilteredBank.length === 0) {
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
    const richData = bankQ.data && typeof bankQ.data.leftCount === 'number' ? (bankQ.data as SoSanhQuestion) : null;

    if (!richData) {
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
          explanation={bankQ.explanation}
          onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
          onRestartGame={() => {
            setCurrentIdx(0);
            setSelectedSymbol(null);
            setSessionSeed((s) => s + 1);
          }}
          onBackToMenu={onBackToMenu}
        >
          {({ handleAnswerSubmit, hasSubmitted, isCorrect }) => (
            <div className="w-full max-w-xl mx-auto space-y-5 text-center">
              {bankQ.imageEmoji && (
                <div className="p-6 bg-amber-50 rounded-3xl border-3 border-amber-300 text-4xl">
                  {bankQ.imageEmoji}
                </div>
              )}
              <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
                {bankQ.options.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    disabled={hasSubmitted}
                    onClick={() => {
                      if (hasSubmitted) return;
                      setSelectedSymbol(opt);
                      handleAnswerSubmit(opt.trim() === bankQ.correctAnswer.trim());
                    }}
                    className={`py-4 rounded-2xl font-black text-2xl shadow-md transition-all cursor-pointer ${
                      selectedSymbol === opt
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

  const activePool: SoSanhQuestion[] =
    activeAssignment && assignedBankQuestions.length > 0
      ? assignedBankQuestions.map((b) => b.data as SoSanhQuestion)
      : freePlayPool.length > 0
      ? freePlayPool
      : fullSemesterBank;

  const question: SoSanhQuestion = activePool[currentIdx % activePool.length];
  const questionWeek =
    typeof (question as any).week === 'number'
      ? (question as any).week
      : approvedWeekMap.get(question.id) ?? 18;
  // Tuần 3 học Bài 3 "Nhiều hơn, ít hơn, bằng nhau" — CHƯA học các dấu >, <, = (Tuần 4 mới học Bài 4)
  const isWordCompareOnly = questionWeek === 3;
  const wordCompareLabel =
    question.correctSymbol === '>'
      ? 'nhiều hơn'
      : question.correctSymbol === '<'
      ? 'ít hơn'
      : 'bằng';

  // Hướng nghiêng của cân (CHỈ kích hoạt sau khi học sinh trả lời ĐÚNG)
  const compareDirection: 'left' | 'right' | 'equal' =
    question.leftCount > question.rightCount
      ? 'left'
      : question.leftCount < question.rightCount
      ? 'right'
      : 'equal';

  const getEmojiSizeClass = (count: number) =>
    count <= 4
      ? 'text-4xl sm:text-5xl md:text-[52px]'
      : 'text-3xl sm:text-4xl md:text-5xl';

  return (
    <GameContainer
      game={game}
      student={student}
      mode={mode}
      level={level}
      semester={semester}
      weekFilter={weekFilter}
      assignment={activeAssignment}
      totalQuestions={activePool.length}
      currentQuestionIndex={currentIdx}
      activeQuestion={question}
      promptText={question.prompt}
      instructions={
        isWordCompareOnly
          ? 'Quan sát số lượng hai bên và chọn Nhiều hơn, Bằng nhau hoặc Ít hơn cho phù hợp nhé!'
          : 'Quan sát số lượng hai bên và chọn dấu >, < hoặc = phù hợp vào ô chính giữa nhé!'
      }
      hint={question.hint}
      explanation={
        isWordCompareOnly
          ? `Đúng rồi! Bên trái có ${question.leftCount} ${question.leftItem}, bên phải có ${question.rightCount} ${question.rightItem}. Vậy số ${question.leftItem} ${wordCompareLabel} số ${question.rightItem}!`
          : `Đúng rồi! Bên trái có ${question.leftCount} ${question.leftItem}, bên phải có ${question.rightCount} ${question.rightItem}. Vì ${question.leftCount} ${question.correctSymbol === '>' ? 'lớn hơn' : question.correctSymbol === '<' ? 'bé hơn' : 'bằng'} ${question.rightCount}, nên dấu ${question.correctSymbol} là đáp án chính xác!`
      }
      hintLevel2={
        isWordCompareOnly
          ? `Bên trái có ${question.leftCount} hình, bên phải có ${question.rightCount} hình. Con hãy so sánh xem bên trái nhiều hơn, ít hơn hay bằng nhau so với bên phải nhé!`
          : `Bên trái có ${question.leftCount} hình, bên phải có ${question.rightCount} hình. Con hãy so sánh xem ${question.leftCount} lớn hơn, bé hơn hay bằng ${question.rightCount} nhé!`
      }
      onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
      onRestartGame={() => {
        setCurrentIdx(0);
        setSelectedSymbol(null);
        setSessionSeed((s) => s + 1);
      }}
      onChangeWeek={onChangeWeek}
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

        // Hai khung đồ vật LUÔN giữ ngay ngắn (không xoay nghiêng chữ/số/hình), chỉ dịch chuyển lên/xuống nhẹ khi trả lời đúng
        const leftTrayOffsetClass = !showScaleResult
          ? 'translate-y-0'
          : compareDirection === 'left'
          ? 'translate-y-2.5 sm:translate-y-3.5 border-emerald-400 ring-2 ring-emerald-200'
          : compareDirection === 'right'
          ? '-translate-y-2.5 sm:-translate-y-3.5'
          : 'translate-y-0 border-emerald-400 ring-2 ring-emerald-200';

        const rightTrayOffsetClass = !showScaleResult
          ? 'translate-y-0'
          : compareDirection === 'right'
          ? 'translate-y-2.5 sm:translate-y-3.5 border-emerald-400 ring-2 ring-emerald-200'
          : compareDirection === 'left'
          ? '-translate-y-2.5 sm:-translate-y-3.5'
          : 'translate-y-0 border-emerald-400 ring-2 ring-emerald-200';

        const activeSelected = hasSubmitted ? selectedSymbol : null;

        return (
          <div className="w-full max-w-3xl mx-auto space-y-3.5 sm:space-y-4 text-center">
            {/* 1. Instruction */}
            <div className="flex items-center justify-between px-1">
              <p className="text-sm sm:text-lg font-bold text-emerald-900 flex items-center gap-2">
                <span>👉</span>
                <span>
                  {isWordCompareOnly
                    ? 'Quan sát, đếm số lượng hai bên rồi chọn từ so sánh phù hợp:'
                    : 'Quan sát, đếm số lượng hai bên rồi chọn dấu so sánh:'}
                </span>
              </p>
            </div>

            {/* 2. Balance Scale Stage — Nằm ngang cân đối trước khi trả lời, chỉ nghiêng nhẹ sau khi trả lời ĐÚNG */}
            <div className="relative px-2.5 py-4 sm:p-6 md:p-7 bg-gradient-to-b from-sky-100/90 via-amber-50/70 to-emerald-100/90 rounded-3xl border-3 border-amber-300 shadow-inner overflow-hidden">
              {/* Two Upright Side Trays + Middle ? Box */}
              <div className="flex items-center justify-between gap-2 sm:gap-4 py-3 sm:py-4">
                {/* Left Group (Luôn ngay ngắn, không xoay nghiêng) */}
                <div
                  className={`flex-1 min-w-0 bg-white/95 p-2.5 sm:p-4 md:p-5 rounded-2xl sm:rounded-3xl border-2 sm:border-3 border-amber-300 shadow-md transition-all duration-700 ease-out ${leftTrayOffsetClass}`}
                >
                  {showScaleResult && (
                    <div className="text-xl sm:text-3xl font-black text-emerald-700 mb-1 animate-fade-in">
                      {question.leftCount}
                    </div>
                  )}
                  <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2.5 min-h-[76px] py-1">
                    {Array.from({ length: question.leftCount }).map((_, i) => (
                      <span
                        key={i}
                        className={`${getEmojiSizeClass(question.leftCount)} leading-none select-none`}
                      >
                        {question.leftEmoji}
                      </span>
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm font-bold text-slate-700 mt-1.5 leading-tight">
                    {question.leftItem}
                  </p>
                </div>

                {/* Middle Comparison Box (Hiển thị ? khi chưa trả lời hoặc khi bấm Thử lại) */}
                <div
                  className={`${isWordCompareOnly ? 'px-2.5 min-w-[78px] sm:min-w-[104px] h-14 sm:h-20 text-sm sm:text-base' : 'w-14 h-14 sm:w-20 sm:h-20 math-number-display'} shrink-0 rounded-2xl sm:rounded-3xl border-2 sm:border-3 flex items-center justify-center font-black shadow-inner transition-all duration-300 ${
                    activeSelected
                      ? isCorrect
                        ? 'bg-emerald-50 border-emerald-500 border-solid text-emerald-600 scale-105'
                        : 'bg-rose-50 border-rose-400 border-solid text-rose-600'
                      : 'bg-amber-100 border-dashed border-amber-500 text-amber-600'
                  }`}
                >
                  {activeSelected ? (
                    <span className="leading-tight">
                      {isWordCompareOnly
                        ? activeSelected === '>'
                          ? 'Nhiều hơn'
                          : activeSelected === '<'
                          ? 'Ít hơn'
                          : 'Bằng nhau'
                        : activeSelected}
                    </span>
                  ) : (
                    <span className="math-number-display">?</span>
                  )}
                </div>

                {/* Right Group (Luôn ngay ngắn, không xoay nghiêng) */}
                <div
                  className={`flex-1 min-w-0 bg-white/95 p-2.5 sm:p-4 md:p-5 rounded-2xl sm:rounded-3xl border-2 sm:border-3 border-amber-300 shadow-md transition-all duration-700 ease-out ${rightTrayOffsetClass}`}
                >
                  {showScaleResult && (
                    <div className="text-xl sm:text-3xl font-black text-emerald-700 mb-1 animate-fade-in">
                      {question.rightCount}
                    </div>
                  )}
                  <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2.5 min-h-[76px] py-1">
                    {Array.from({ length: question.rightCount }).map((_, i) => (
                      <span
                        key={i}
                        className={`${getEmojiSizeClass(question.rightCount)} leading-none select-none`}
                      >
                        {question.rightEmoji}
                      </span>
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm font-bold text-slate-700 mt-1.5 leading-tight">
                    {question.rightItem}
                  </p>
                </div>
              </div>

              {/* Thanh cân & Trụ cân (Nằm ngang 0° trước khi trả lời; chỉ nghiêng nhẹ về phía nhiều hơn khi trả lời ĐÚNG) */}
              <div className="mt-1 flex flex-col items-center">
                <div
                  className="w-[82%] max-w-md h-2.5 sm:h-3 rounded-full bg-gradient-to-r from-amber-500 via-amber-600 to-amber-500 shadow-sm transition-transform duration-700 ease-out origin-center"
                  style={{ transform: `rotate(${beamAngle}deg)` }}
                />
                <div className="w-0 h-0 border-l-[14px] border-l-transparent border-r-[14px] border-r-transparent border-b-[20px] border-b-amber-700 -mt-0.5" />
                <div className="w-24 h-2.5 bg-amber-800 rounded-full" />
              </div>

              {/* Thông điệp trạng thái cân sau khi trả lời */}
              {showScaleResult && (
                <div className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-100/90 border border-emerald-300 text-emerald-900 text-xs sm:text-sm font-extrabold animate-fade-in">
                  <span>⚖️</span>
                  <span>
                    {compareDirection === 'left'
                      ? 'Bên trái nhiều hơn nên chiếc cân nghiêng sang bên trái!'
                      : compareDirection === 'right'
                      ? 'Bên phải nhiều hơn nên chiếc cân nghiêng sang bên phải!'
                      : 'Hai bên có số lượng bằng nhau nên chiếc cân thăng bằng!'}
                  </span>
                </div>
              )}
              {hasSubmitted && isCorrect === false && (
                <div className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-100/95 border border-amber-300 text-amber-950 text-xs sm:text-sm font-bold animate-fade-in">
                  <span>🐝</span>
                  <span>Bé hãy quan sát, đếm lại từng bên rồi so sánh nhé!</span>
                </div>
              )}
            </div>

            {/* 3. Big Options Buttons (Tuần 3: Nhiều hơn / Bằng nhau / Ít hơn — không dùng ký hiệu >, <, =; Tuần 4–18: >, =, <) */}
            <div className="space-y-2 pt-1">
              <p className="text-sm sm:text-base font-bold text-slate-700 tracking-wide">
                {isWordCompareOnly ? 'So với bên phải, bên trái:' : 'Chọn dấu so sánh đúng:'}
              </p>
              <div className="grid grid-cols-3 gap-2.5 sm:gap-5 max-w-md mx-auto">
                {(isWordCompareOnly
                  ? [
                      { sym: '>', mainText: 'Nhiều hơn', label: 'Trái nhiều hơn' },
                      { sym: '=', mainText: 'Bằng nhau', label: 'Hai bên bằng nhau' },
                      { sym: '<', mainText: 'Ít hơn', label: 'Trái ít hơn' },
                    ]
                  : [
                      { sym: '>', mainText: '>', label: 'Lớn hơn (>)' },
                      { sym: '=', mainText: '=', label: 'Bằng nhau (=)' },
                      { sym: '<', mainText: '<', label: 'Bé hơn (<)' },
                    ]
                ).map(({ sym, mainText, label }) => {
                  const isSelected = activeSelected === sym;
                  let btnStyle = 'bg-white border-3 border-amber-300 text-amber-950 hover:bg-amber-100 shadow-md hover:shadow-lg';

                  if (isSelected) {
                    if (hasSubmitted) {
                      btnStyle = isCorrect
                        ? 'bg-emerald-500 border-3 border-emerald-600 text-white ring-4 ring-emerald-200 shadow-xl'
                        : 'bg-rose-500 border-3 border-rose-600 text-white ring-4 ring-rose-200 shadow-xl';
                    } else {
                      btnStyle = 'bg-amber-400 border-3 border-amber-500 text-amber-950 ring-4 ring-amber-200 shadow-xl scale-102';
                    }
                  }

                  return (
                    <button
                      key={sym}
                      type="button"
                      disabled={hasSubmitted}
                      onClick={() => {
                        if (hasSubmitted) return;
                        setSelectedSymbol(sym);
                        handleAnswerSubmit(sym === question.correctSymbol);
                      }}
                      className={`py-2.5 px-2 min-h-[80px] sm:min-h-[92px] rounded-3xl font-black transition-all active:scale-95 flex flex-col items-center justify-center gap-1 cursor-pointer btn-game-3d ${btnStyle}`}
                    >
                      <div className="flex items-center gap-1.5">
                        <span className={isWordCompareOnly ? 'text-lg sm:text-2xl' : 'math-option-digit'}>
                          {mainText}
                        </span>
                        {isSelected && hasSubmitted && (
                          isCorrect ? (
                            <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6 text-white shrink-0" />
                          ) : (
                            <XCircle className="w-5 h-5 sm:w-6 sm:h-6 text-white shrink-0" />
                          )
                        )}
                      </div>
                      <span className="text-xs sm:text-sm font-bold opacity-85 leading-tight">{label}</span>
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
