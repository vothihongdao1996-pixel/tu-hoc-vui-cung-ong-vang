import React, { useState, useEffect, useMemo } from 'react';
import { RefreshCw, CheckCircle2, Home } from 'lucide-react';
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
import { GhepTuQuestion } from '../data/questions';
import { TV10_GHEP_TU_BANK30 } from '../data/questionsVietnameseBank30A';
import { getApprovedWeekMapForGame, getAssignmentQuestionsForPlay } from '../utils/questionBank';
import { getRichBankForGameBySemester } from '../utils/semesterClassifier';
import { sampleSmartVnHk1Session } from '../utils/smartVnHk1Selector';
import {
  filterPoolByWeekScope,
  getWeekFilterSessionKey,
  getWeekFilterSummaryLabel,
  isWeekFilterActive,
} from '../utils/weekFilter';
import { getGameNameForSemester } from '../data/curriculum';
import { sound } from '../utils/sound';

interface VietnameseGame3Props {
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

export const VietnameseGame3_GhepTu: React.FC<VietnameseGame3Props> = ({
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
  const [selectedStandardOpt, setSelectedStandardOpt] = useState<string | null>(null);

  const resolvedSemester: Semester = semester || 'hk2';
  const weekFilterKey = getWeekFilterSessionKey(weekFilter, resolvedSemester);

  const activeAssignment = mode === 'assignment' && assignment?.gameId === game.id ? assignment : null;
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

  const approvedWeekMap = useMemo(
    () => getApprovedWeekMapForGame(game.id, resolvedSemester),
    [game.id, resolvedSemester]
  );

  const weekScopedPool: GhepTuQuestion[] = useMemo(() => {
    const rawBank = getRichBankForGameBySemester('tv-10', resolvedSemester) as GhepTuQuestion[];
    const source = rawBank.length > 0 ? rawBank : TV10_GHEP_TU_BANK30;
    if (!isWeekFilterActive(weekFilter)) return source;
    return filterPoolByWeekScope(source, weekFilter, resolvedSemester, approvedWeekMap, game.week);
  }, [resolvedSemester, approvedWeekMap, game.week, weekFilter?.mode, weekFilter?.completedWeek]);

  const activePool: GhepTuQuestion[] = useMemo(() => {
    if (activeAssignment && assignedBankQuestions.length > 0) {
      const usedRichIds = new Set<string>(
        assignedBankQuestions
          .filter((b) => b.data && Array.isArray(b.data.syllables))
          .map((b) => (b.data as GhepTuQuestion).id)
      );
      let unusedIdx = 0;
      const unusedFallbacks = weekScopedPool.filter((q) => !usedRichIds.has(q.id));
      const fallbackRich =
        (assignedBankQuestions.find((b) => b.data && Array.isArray(b.data.syllables))
          ?.data as GhepTuQuestion | undefined) ??
        weekScopedPool[0] ??
        TV10_GHEP_TU_BANK30[0];
      return assignedBankQuestions
        .map((b) => {
          if (b.data && Array.isArray(b.data.syllables)) {
            return b.data as GhepTuQuestion;
          }
          const uniqueFallback = unusedFallbacks[unusedIdx++];
          return uniqueFallback ?? fallbackRich;
        })
        .filter(Boolean);
    }
    if (weekScopedPool.length === 0) return [];
    return sampleSmartVnHk1Session('tv-10', weekScopedPool, {
      count: Math.min(10, weekScopedPool.length),
      weekFilter,
      weekMap: approvedWeekMap,
      defaultWeek: game.week,
      studentId: student?.id,
      scopeKey: weekFilterKey,
      semester: resolvedSemester,
    });
  }, [
    activeAssignment,
    assignedBankQuestions,
    weekScopedPool,
    weekFilter?.mode,
    weekFilter?.completedWeek,
    approvedWeekMap,
    game.week,
    student?.id,
    weekFilterKey,
    resolvedSemester,
    sessionSeed,
  ]);

  const question: GhepTuQuestion | undefined =
    activePool.length > 0 ? activePool[currentIdx % activePool.length] : undefined;

  // Syllables placed in the tray
  const [assembledSyllables, setAssembledSyllables] = useState<string[]>([]);
  // Syllables remaining to be picked
  const [availableSyllables, setAvailableSyllables] = useState<string[]>(() =>
    question ? [...question.syllables] : []
  );

  useEffect(() => {
    setSelectedStandardOpt(null);
    setAssembledSyllables([]);
    setAvailableSyllables(question ? [...question.syllables] : []);
  }, [currentIdx, question?.id, sessionSeed, weekFilterKey]);

  if (!activeAssignment && isWeekFilterActive(weekFilter) && activePool.length === 0) {
    return (
      <div className="w-full max-w-2xl mx-auto bg-white rounded-3xl p-6 sm:p-10 border-4 border-amber-300 shadow-xl text-center space-y-5">
        <div className="text-6xl">{game.icon}</div>
        <h2 className="text-xl sm:text-2xl font-black text-slate-800">
          {getGameNameForSemester(game, resolvedSemester)}
        </h2>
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

  if (!question) return null;

  if (activeAssignment && assignedBankQuestions.length > 0) {
    const bankQ = assignedBankQuestions[currentIdx % assignedBankQuestions.length];
    const hasRich = bankQ.data && Array.isArray(bankQ.data.syllables);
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
          instructions="Bé hãy đọc kỹ câu hỏi và chọn đáp án đúng nhé!"
          hint={bankQ.hint}
          explanation={bankQ.explanation}
          onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
          onRestartGame={() => {
            setCurrentIdx(0);
            setSelectedStandardOpt(null);
            setSessionSeed((s) => s + 1);
          }}
          onBackToMenu={onBackToMenu}
        >
          {({ handleAnswerSubmit, hasSubmitted, isCorrect }) => (
            <div className="w-full max-w-xl mx-auto space-y-5 text-center">
              <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
                {bankQ.options.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    disabled={hasSubmitted}
                    onClick={() => {
                      if (hasSubmitted) return;
                      setSelectedStandardOpt(opt);
                      handleAnswerSubmit(opt.trim() === bankQ.correctAnswer.trim());
                    }}
                    className={`py-4 px-4 rounded-2xl font-black text-xl shadow-md transition-all cursor-pointer ${
                      selectedStandardOpt === opt
                        ? hasSubmitted
                          ? isCorrect
                            ? 'bg-emerald-500 text-white'
                            : 'bg-rose-500 text-white'
                          : 'bg-emerald-300'
                        : 'bg-white border-2 border-emerald-300 text-emerald-950 hover:bg-emerald-50'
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

  // Pick a syllable piece
  const handlePickSyllable = (syl: string, index: number) => {
    sound.playPop();
    setAssembledSyllables((prev) => [...prev, syl]);
    setAvailableSyllables((prev) => prev.filter((_, i) => i !== index));
  };

  // Remove a syllable piece back to pool
  const handleRemoveAssembled = (syl: string, index: number) => {
    sound.playPop();
    setAssembledSyllables((prev) => prev.filter((_, i) => i !== index));
    setAvailableSyllables((prev) => [...prev, syl]);
  };

  const handleResetTiles = () => {
    sound.playPop();
    setAssembledSyllables([]);
    setAvailableSyllables([...question.syllables]);
  };

  return (
    <GameContainer
      game={game}
      student={student}
      mode={mode}
      level={level}
      semester={semester}
      assignment={activeAssignment}
      totalQuestions={activePool.length}
      currentQuestionIndex={currentIdx}
      promptText={question.prompt}
      instructions="Quan sát bức tranh thật kỹ, chạm vào từng mảnh ghép tiếng để ghép thành từ hoàn chỉnh chỉ bức tranh nhé!"
      hint={question.hint}
      explanation={`Đúng rồi! Các tiếng ghép lại thành từ hoàn chỉnh "${question.correctWord}" chỉ đúng sự vật trong tranh!`}
      hintLevel2={`Con hãy nhìn tranh vẽ và đọc thử xem sự vật này tên là gì: tiếng nào đọc trước, tiếng nào đọc sau nhé!`}
      onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
      onRestartGame={() => {
        setCurrentIdx(0);
        setSessionSeed((s) => s + 1);
      }}
      weekFilter={weekFilter}
      onChangeWeek={onChangeWeek}
      onBackToMenu={onBackToMenu}
    >
      {({ handleAnswerSubmit, hasSubmitted, isCorrect }) => {
        const assembledWord = assembledSyllables.join(' ');
        const isReadyToCheck = assembledSyllables.length === question.syllables.length;

        return (
          <div className="w-full max-w-2xl mx-auto space-y-5 text-center">
            {/* 1. Instruction & Picture Stage (No duplicate question) */}
            <div className="flex items-center justify-between px-2 py-1">
              <p className="text-base sm:text-lg md:text-[20px] font-bold text-emerald-900 flex items-center gap-2">
                <span>👉</span>
                <span>Nhìn tranh và chạm các mảnh tiếng để ghép thành từ:</span>
              </p>
            </div>

            {/* 2. Image Observation Stage with Big Illustration */}
            <div className="p-6 sm:p-8 bg-gradient-to-b from-amber-50 to-rose-50/50 rounded-3xl border-3 border-amber-300 shadow-inner flex flex-col items-center justify-center gap-2">
              <span className="text-7xl sm:text-8xl animate-float select-none">{question.imageEmoji}</span>
              <p className="text-base sm:text-lg font-bold text-slate-700">{question.labelDescription}</p>
            </div>

            {/* 3. Assembled Word Output Slot */}
            <div className="space-y-2">
              <div className="flex items-center justify-between px-2">
                <span className="text-xs sm:text-sm font-bold text-slate-500 uppercase">Khay ghép từ của bé:</span>
                {assembledSyllables.length > 0 && !hasSubmitted && (
                  <button
                    type="button"
                    onClick={handleResetTiles}
                    className="text-xs sm:text-sm font-bold text-amber-800 hover:text-amber-950 flex items-center gap-1 cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" /> Xếp lại từ đầu
                  </button>
                )}
              </div>

              <div className="min-h-[84px] sm:min-h-[96px] p-4 bg-white rounded-3xl border-3 border-dashed border-amber-400 flex items-center justify-center gap-3 shadow-inner">
                {assembledSyllables.length === 0 ? (
                  <span className="text-sm sm:text-base font-semibold text-slate-400">
                    Chạm các mảnh tiếng ở dưới để đưa vào khay...
                  </span>
                ) : (
                  assembledSyllables.map((syl, i) => (
                    <button
                      key={i}
                      type="button"
                      disabled={hasSubmitted}
                      onClick={() => handleRemoveAssembled(syl, i)}
                      className={`h-16 sm:h-20 min-h-[64px] px-6 py-2 rounded-3xl font-black text-2xl sm:text-3xl shadow-md transition-all cursor-pointer flex items-center justify-center ${
                        hasSubmitted
                          ? isCorrect
                            ? 'bg-emerald-500 text-white'
                            : 'bg-rose-500 text-white'
                          : 'bg-amber-400 text-amber-950 hover:bg-amber-500 hover:text-white'
                      }`}
                      title="Chạm để gỡ ra"
                    >
                      {syl}
                    </button>
                  ))
                )}
              </div>
            </div>

            {/* 4. Available Syllable Pieces */}
            <div className="space-y-2 pt-1">
              <p className="text-xs sm:text-sm font-bold text-slate-600 uppercase tracking-wider">
                Các mảnh ghép tiếng sẵn có:
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                {availableSyllables.map((syl, idx) => (
                  <button
                    key={`${syl}-${idx}`}
                    type="button"
                    disabled={hasSubmitted}
                    onClick={() => handlePickSyllable(syl, idx)}
                    className="h-16 sm:h-18 px-7 py-3 rounded-3xl bg-amber-100 hover:bg-amber-200 border-3 border-amber-300 text-amber-950 font-black text-2xl sm:text-3xl shadow-md transition-all active:scale-95 cursor-pointer"
                  >
                    {syl}
                  </button>
                ))}
              </div>
            </div>

            {/* 5. Submit Action */}
            {!hasSubmitted && isReadyToCheck && (
              <button
                type="button"
                onClick={() => {
                  handleAnswerSubmit(assembledWord === question.correctWord);
                }}
                className="w-full h-16 sm:h-18 rounded-3xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-black text-lg sm:text-xl shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
              >
                <CheckCircle2 className="w-6 h-6 text-white" />
                KIỂM TRA TỪ "{assembledWord.toUpperCase()}"
              </button>
            )}
          </div>
        );
      }}
    </GameContainer>
  );
};
