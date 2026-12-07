import React, { useState, useEffect, useMemo } from 'react';
import { Volume2, CheckCircle2, XCircle, Sparkles, Home } from 'lucide-react';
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
import { ChuCaiQuestion } from '../data/questions';
import { getRichBankForGameBySemester } from '../utils/semesterClassifier';
import { getApprovedWeekMapForGame, getAssignmentQuestionsForPlay } from '../utils/questionBank';
import { sampleGameSession } from '../utils/sessionSampler';
import { sampleSmartVnHk1Session } from '../utils/smartVnHk1Selector';
import {
  filterPoolByWeekScope,
  getWeekFilterSessionKey,
  getWeekFilterSummaryLabel,
  isWeekFilterActive,
} from '../utils/weekFilter';
import { sound } from '../utils/sound';
import {
  buildPhonicsLetterExplanationSpeech,
  getPhonicsEntry,
  getPhonicsSpeechText,
  isPronunciationBlockedForStudents,
} from '../utils/vietnamesePhonics';

const TV1_STANDARD_PROMPT = 'Nghe và chọn chữ cái đúng.';

interface VietnameseGame1Props {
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

export const VietnameseGame1_ChuCai: React.FC<VietnameseGame1Props> = ({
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
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null);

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
    () => getRichBankForGameBySemester<ChuCaiQuestion>(game.id, resolvedSemester),
    [game.id, resolvedSemester]
  );

  const approvedWeekMap = useMemo(
    () => getApprovedWeekMapForGame(game.id, resolvedSemester),
    [game.id, resolvedSemester]
  );

  const weekFilteredBank = useMemo(() => {
    const scoped = !isWeekFilterActive(weekFilter)
      ? fullSemesterBank
      : filterPoolByWeekScope(fullSemesterBank, weekFilter, resolvedSemester, approvedWeekMap, 18);
    const cleanPool = scoped.filter(
      (q) =>
        !isPronunciationBlockedForStudents(q.targetLetter, {
          isWordMode: false,
          category: 'phonics',
        })
    );
    return cleanPool.length > 0 ? cleanPool : scoped;
  }, [fullSemesterBank, approvedWeekMap, resolvedSemester, weekFilter?.mode, weekFilter?.completedWeek]);

  const freePlayPool = useMemo(() => {
    if (activeAssignment) return [];
    if (weekFilteredBank.length === 0) return [];
    if (resolvedSemester === 'hk1') {
      return sampleSmartVnHk1Session('tv-1', weekFilteredBank, {
        count: Math.min(10, weekFilteredBank.length),
        weekFilter,
        weekMap: approvedWeekMap,
        defaultWeek: 18,
        studentId: student?.id,
        scopeKey: weekFilterKey,
      });
    }
    return sampleGameSession('tv-1', weekFilteredBank, {
      count: Math.min(10, weekFilteredBank.length),
      semesterKey: weekFilterKey,
    });
  }, [activeAssignment?.id, weekFilteredBank, approvedWeekMap, resolvedSemester, weekFilter?.mode, weekFilter?.completedWeek, student?.id, weekFilterKey, sessionSeed]);

  useEffect(() => {
    setSelectedLetter(null);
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
    const hasRich = bankQ.data && typeof bankQ.data.targetLetter === 'string';
    if (!hasRich) {
      const targetEntry = getPhonicsEntry(bankQ.correctAnswer);
      const bankDistinctIY =
        bankQ.options.some((o) => o.trim().toLowerCase() === 'i') &&
        bankQ.options.some((o) => o.trim().toLowerCase() === 'y');
      const bankDistinctGGh =
        bankQ.options.some((o) => o.trim().toLowerCase() === 'g') &&
        bankQ.options.some((o) => o.trim().toLowerCase() === 'gh');
      const bankDistinctNgNgh =
        bankQ.options.some((o) => o.trim().toLowerCase() === 'ng') &&
        bankQ.options.some((o) => o.trim().toLowerCase() === 'ngh');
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
          promptText={targetEntry ? TV1_STANDARD_PROMPT : bankQ.prompt}
          onAutoSpeakQuestion={
            targetEntry
              ? () =>
                  sound.speakPhonicsSound(bankQ.correctAnswer, {
                    repeat: 2,
                    pauseMs: 1000,
                    distinctIY: bankDistinctIY,
                    distinctGGh: bankDistinctGGh,
                    distinctNgNgh: bankDistinctNgNgh,
                  })
              : undefined
          }
          onReplayQuestion={
            targetEntry
              ? () =>
                  sound.speakPhonicsSound(bankQ.correctAnswer, {
                    repeat: 2,
                    pauseMs: 1000,
                    distinctIY: bankDistinctIY,
                    distinctGGh: bankDistinctGGh,
                    distinctNgNgh: bankDistinctNgNgh,
                  })
              : undefined
          }
          instructions="Nghe âm mẫu và chọn bông hoa mang chữ cái đúng."
          hint={bankQ.hint}
          explanation={bankQ.explanation}
          explanationSpeech={
            targetEntry
              ? buildPhonicsLetterExplanationSpeech(bankQ.correctAnswer, { distinctIY: bankDistinctIY })
              : bankQ.explanation
          }
          onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
          onRestartGame={() => {
            setCurrentIdx(0);
            setSelectedLetter(null);
            setSessionSeed((s) => s + 1);
          }}
          weekFilter={weekFilter}
          onChangeWeek={onChangeWeek}
          onBackToMenu={onBackToMenu}
        >
          {({ handleAnswerSubmit, hasSubmitted, isCorrect }) => (
            <div className="w-full max-w-xl mx-auto space-y-5 text-center">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-xl mx-auto">
                {bankQ.options.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    disabled={hasSubmitted}
                    onClick={() => {
                      if (hasSubmitted) return;
                      setSelectedLetter(opt);
                      handleAnswerSubmit(opt.trim() === bankQ.correctAnswer.trim());
                    }}
                    className={`p-5 rounded-3xl font-black text-3xl transition-all cursor-pointer ${
                      selectedLetter === opt
                        ? hasSubmitted
                          ? isCorrect
                            ? 'bg-emerald-500 text-white'
                            : 'bg-rose-500 text-white'
                          : 'bg-emerald-400 text-emerald-950'
                        : 'bg-white border-3 border-emerald-300 text-emerald-950 hover:bg-emerald-50'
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

  const activePool: ChuCaiQuestion[] =
    activeAssignment && assignedBankQuestions.length > 0
      ? assignedBankQuestions.map((b) => b.data as ChuCaiQuestion)
      : freePlayPool.length > 0
      ? freePlayPool
      : fullSemesterBank;

  const question: ChuCaiQuestion = activePool[currentIdx % activePool.length];
  const distinctIY =
    question.options.some((o) => o.toLowerCase() === 'i') &&
    question.options.some((o) => o.toLowerCase() === 'y');
  const distinctGGh =
    question.options.some((o) => o.toLowerCase() === 'g') &&
    question.options.some((o) => o.toLowerCase() === 'gh');
  const distinctNgNgh =
    question.options.some((o) => o.toLowerCase() === 'ng') &&
    question.options.some((o) => o.toLowerCase() === 'ngh');
  const spokenSound = getPhonicsSpeechText(question.targetLetter, {
    mode: 'sound',
    distinctIY,
    distinctGGh,
    distinctNgNgh,
  });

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
      activeQuestion={question}
      promptText={TV1_STANDARD_PROMPT}
      onAutoSpeakQuestion={() =>
        sound.speakPhonicsSound(question.targetLetter, {
          repeat: 2,
          pauseMs: 1000,
          distinctIY,
          distinctGGh,
          distinctNgNgh,
        })
      }
      onReplayQuestion={() =>
        sound.speakPhonicsSound(question.targetLetter, {
          repeat: 2,
          pauseMs: 1000,
          distinctIY,
          distinctGGh,
          distinctNgNgh,
        })
      }
      instructions="Nghe âm mẫu và chọn bông hoa mang chữ cái đúng."
      hint={question.hint}
      explanation={`Đúng rồi! Đây là chữ cái ${question.targetLetterUpper} (${question.targetLetter}), phát âm là "${spokenSound}". Con ghi nhớ mặt chữ và âm đọc rất chính xác!`}
      explanationSpeech={buildPhonicsLetterExplanationSpeech(question.targetLetter, { distinctIY })}
      hintLevel2={`Con hãy nhìn kỹ các đặc điểm nét chữ: ${question.hint} Bấm nút Nghe Lại để nghe lại âm đọc và chọn lại nhé!`}
      onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
      onRestartGame={() => {
        setCurrentIdx(0);
        setSelectedLetter(null);
        setSessionSeed((s) => s + 1);
      }}
      weekFilter={weekFilter}
          onChangeWeek={onChangeWeek}
          onBackToMenu={onBackToMenu}
    >
      {({ handleAnswerSubmit, hasSubmitted, isCorrect }) => (
        <div className="w-full max-w-2xl mx-auto space-y-5 text-center">
          {/* 1. Instruction & Audio Guide Bar (No duplicate question) */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-2 py-1">
            <div className="text-base sm:text-lg md:text-[20px] font-bold text-emerald-900 flex items-center gap-2">
              <span className="text-xl">🌸</span>
              <span>Chạm chọn bông hoa mang chữ cái đúng nhé!</span>
            </div>
            <div className="px-4 py-1.5 rounded-full bg-emerald-600 text-white font-black text-sm sm:text-base shadow-sm flex items-center gap-1.5 shrink-0">
              <Sparkles className="w-4 h-4 animate-spin" style={{ animationDuration: '4s' }} />
              <span>Chữ cái lớp 1</span>
            </div>
          </div>

          {/* 2. Interactive Flower Garden Stage with Large Letters */}
          <div className="relative p-6 sm:p-8 md:p-10 bg-gradient-to-b from-sky-100/90 via-emerald-50/70 to-emerald-100/90 rounded-3xl border-3 border-emerald-300 shadow-inner overflow-hidden">
            {/* Nature accents */}
            <span className="absolute top-2 left-3 text-2xl select-none opacity-60">🌻</span>
            <span className="absolute top-2 right-4 text-2xl select-none opacity-60">🌼</span>
            <span className="absolute bottom-2 left-4 text-2xl select-none opacity-60">🌿</span>
            <span className="absolute bottom-2 right-5 text-2xl select-none opacity-60">🦋</span>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-xl mx-auto">
              {question.options.map((letter) => {
                const isSelected = selectedLetter === letter;
                let cardStyle =
                  'bg-white border-3 border-emerald-300 text-emerald-950 hover:bg-emerald-50 hover:border-emerald-500 shadow-md hover:shadow-lg';

                if (isSelected) {
                  if (hasSubmitted) {
                    cardStyle = isCorrect
                      ? 'bg-emerald-500 border-3 border-emerald-600 text-white ring-4 ring-emerald-200 shadow-xl'
                      : 'bg-rose-500 border-3 border-rose-600 text-white ring-4 ring-rose-200 shadow-xl';
                  } else {
                    cardStyle =
                      'bg-emerald-400 border-3 border-emerald-500 text-emerald-950 ring-4 ring-emerald-200 shadow-xl scale-102';
                  }
                }

                return (
                  <button
                    key={letter}
                    type="button"
                    disabled={hasSubmitted}
                    onClick={() => {
                      if (hasSubmitted) return;
                      setSelectedLetter(letter);
                      handleAnswerSubmit(letter === question.targetLetter);
                    }}
                    className={`relative p-4 sm:p-6 rounded-3xl min-h-[120px] sm:min-h-[140px] transition-all duration-200 active:scale-95 flex flex-col items-center justify-center gap-1.5 cursor-pointer ${cardStyle}`}
                  >
                    {/* Flower Petal Visual */}
                    <div className="text-3xl sm:text-4xl animate-pulse-gentle">🌸</div>

                    {/* Letter Display: 36-48px */}
                    <span className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-none">
                      {letter}
                    </span>

                    {/* Uppercase and feedback badge */}
                    <span className="text-xs sm:text-sm font-bold opacity-75">
                      ({letter.toUpperCase()})
                    </span>

                    {/* Feedback Icon when answered */}
                    {isSelected && hasSubmitted && (
                      <span className="absolute -top-3 -right-3 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white shadow-lg ring-2 ring-emerald-400 flex items-center justify-center">
                        {isCorrect ? (
                          <CheckCircle2 className="w-7 h-7 text-emerald-600 animate-bounce" />
                        ) : (
                          <XCircle className="w-7 h-7 text-rose-600" />
                        )}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </GameContainer>
  );
};
