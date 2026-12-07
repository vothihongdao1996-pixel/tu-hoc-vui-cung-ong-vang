import React, { useState, useEffect, useMemo } from 'react';
import { Volume2, RotateCcw, CheckCircle2, Sparkles, Link2, Home } from 'lucide-react';
import {
  AssignmentItem,
  DifficultyLevel,
  GameDefinition,
  GameMode,
  Semester,
  StudentProfile,
  WeekFilterConfig,
} from '../types';
import { GameContainer } from '../components/GameContainer';
import {
  TV21_SELECT_WORD_HK1,
  TV22_COMPLETE_SENTENCE_HK1,
  TV23_SPELLING_APPLY_HK1,
  TV24_SENTENCE_TRAIN_HK1,
  TV25_SUPER_EAR_HK1,
  TV26_PICTURE_PAIR_HK1,
  TV27_PICTURE_SENTENCE_HK1,
  Tv21SelectWordQuestion,
  Tv22CompleteSentenceQuestion,
  Tv23SpellingApplyQuestion,
  Tv24SentenceTrainQuestion,
  Tv25SuperEarQuestion,
  Tv26PicturePairQuestion,
  Tv27PictureSentenceQuestion,
} from '../data/questionsVietnameseAppliedHK1';
import {
  getApprovedWeekMapForGame,
  getAssignmentQuestionsForPlay,
} from '../utils/questionBank';
import { getRichBankForGameBySemester } from '../utils/semesterClassifier';
import { sampleSmartVnHk1Session } from '../utils/smartVnHk1Selector';
import {
  filterPoolByWeekScope,
  getWeekFilterSessionKey,
  getWeekFilterSummaryLabel,
  isWeekFilterActive,
} from '../utils/weekFilter';
import { sound } from '../utils/sound';
import { isPronunciationBlockedForStudents } from '../utils/vietnamesePhonics';
import { formatSpellingRuleForSpeech } from '../utils/vietnamesePhonics';

interface AppliedVietnameseHK1SuiteProps {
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

const PAIR_BADGE_STYLES = [
  {
    bg: 'bg-amber-500 text-white border-amber-600',
    card: 'bg-amber-50 border-amber-400 ring-2 ring-amber-300',
    label: 'Cặp 1',
  },
  {
    bg: 'bg-sky-500 text-white border-sky-600',
    card: 'bg-sky-50 border-sky-400 ring-2 ring-sky-300',
    label: 'Cặp 2',
  },
  {
    bg: 'bg-purple-500 text-white border-purple-600',
    card: 'bg-purple-50 border-purple-400 ring-2 ring-purple-300',
    label: 'Cặp 3',
  },
];

export const AppliedVietnameseHK1Suite: React.FC<AppliedVietnameseHK1SuiteProps> = ({
  game,
  student,
  mode,
  level,
  semester = 'hk1',
  weekFilter,
  assignment,
  onChangeWeek,
  onBackToMenu,
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [sessionSeed, setSessionSeed] = useState(0);
  const [selectedAns, setSelectedAns] = useState<string | null>(null);

  // tv-24 (Đoàn tàu câu chữ): danh sách chỉ số từ đã xếp lên tàu
  const [trainIndices, setTrainIndices] = useState<number[]>([]);

  // tv-26 (Tìm bạn cho tranh): đang chọn ảnh nào & bản đồ pairId -> word
  const [activePictureId, setActivePictureId] = useState<string | null>(null);
  const [matchedPairs, setMatchedPairs] = useState<Record<string, string>>({});

  const activeAssignment = mode === 'assignment' && assignment?.gameId === game.id ? assignment : null;
  const assignedBankQuestions = useMemo(
    () =>
      activeAssignment
        ? getAssignmentQuestionsForPlay(game.id, activeAssignment, {
            studentId: student?.id,
            attemptSeed: sessionSeed,
            semester,
          })
        : [],
    [
      activeAssignment?.id,
      activeAssignment?.questionCount,
      activeAssignment?.questionIds?.join(','),
      game.id,
      student?.id,
      sessionSeed,
      semester,
    ]
  );

  const weekFilterKey = getWeekFilterSessionKey(weekFilter, semester);

  const approvedWeekMap = useMemo(
    () => getApprovedWeekMapForGame(game.id, semester),
    [game.id, semester]
  );

  const weekFilteredRichBank = useMemo(() => {
    const rich = getRichBankForGameBySemester<any>(game.id, semester);
    const weekScoped = !isWeekFilterActive(weekFilter)
      ? rich
      : filterPoolByWeekScope(rich, weekFilter, semester, approvedWeekMap, game.week);
    if (game.id === 'tv-25' && weekScoped.length > 0) {
      const cleanPool = weekScoped.filter(
        (q: any) =>
          !isPronunciationBlockedForStudents(String(q?.audioText || ''), {
            isWordMode: true,
            category: 'word',
          })
      );
      if (cleanPool.length > 0) return cleanPool;
    }
    return weekScoped;
  }, [game.id, game.week, semester, approvedWeekMap, weekFilter?.mode, weekFilter?.completedWeek]);

  const freePlayPool = useMemo(() => {
    if (activeAssignment) return [];
    if (weekFilteredRichBank.length === 0) return [];
    return sampleSmartVnHk1Session(game.id, weekFilteredRichBank, {
      count: Math.min(10, weekFilteredRichBank.length),
      weekFilter,
      weekMap: approvedWeekMap,
      defaultWeek: game.week,
      studentId: student?.id,
      scopeKey: weekFilterKey,
    });
  }, [activeAssignment?.id, game.id, game.week, weekFilteredRichBank, approvedWeekMap, weekFilter?.mode, weekFilter?.completedWeek, student?.id, weekFilterKey, sessionSeed]);

  useEffect(() => {
    setSelectedAns(null);
    setTrainIndices([]);
    setActivePictureId(null);
    setMatchedPairs({});
  }, [currentIdx, game.id, semester, activeAssignment?.id, sessionSeed, weekFilterKey]);

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedAns(null);
    setTrainIndices([]);
    setActivePictureId(null);
    setMatchedPairs({});
    setSessionSeed((s) => s + 1);
  };

  // Trạng thái rỗng khi lọc theo tuần chưa có câu hỏi (tuyệt đối không tự lấy câu ở tuần chưa học)
  if (!activeAssignment && isWeekFilterActive(weekFilter) && weekFilteredRichBank.length === 0) {
    return (
      <div className="w-full max-w-2xl mx-auto bg-white rounded-3xl p-6 sm:p-10 border-4 border-amber-300 shadow-xl text-center space-y-5">
        <div className="text-6xl">{game.icon}</div>
        <h2 className="text-xl sm:text-2xl font-black text-slate-800">{game.name}</h2>
        <div className="p-4 rounded-2xl bg-amber-50 border-2 border-amber-200 text-amber-950 font-bold text-sm sm:text-base leading-relaxed">
          Chưa có câu hỏi của trò chơi này trong phạm vi{' '}
          <span className="text-orange-700 font-black">
            {getWeekFilterSummaryLabel(weekFilter!, semester)}
          </span>
          . Để bảo đảm học sinh chỉ luyện đúng kiến thức đã học, hệ thống không lấy câu hỏi ở các tuần sau.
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

  // Fallback chuẩn cho câu hỏi tự tạo không có trường .data trong chế độ Bài cô giao
  if (activeAssignment && assignedBankQuestions.length > 0) {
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
          instructions="Bé hãy suy nghĩ kỹ và chọn đáp án đúng nhé!"
          hint={bankQ.hint}
          explanation={bankQ.explanation || `Đúng rồi! Đáp án chính xác là "${bankQ.correctAnswer}"!`}
          largeFeedbackText
          onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
          onRestartGame={handleRestart}
          weekFilter={weekFilter}
        onChangeWeek={onChangeWeek}
        onBackToMenu={onBackToMenu}
        >
          {({ handleAnswerSubmit, hasSubmitted, isCorrect }) => (
            <div className="w-full max-w-xl mx-auto space-y-5 text-center">
              {bankQ.imageEmoji && (
                <div className="p-5 bg-emerald-50 rounded-3xl border-3 border-emerald-200 text-6xl">
                  {bankQ.imageEmoji}
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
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
                    className={`min-h-[76px] py-4 px-5 rounded-2xl font-black text-2xl sm:text-3xl leading-[1.35] shadow-md transition-all cursor-pointer btn-game-3d ${
                      selectedAns === opt
                        ? hasSubmitted
                          ? isCorrect
                            ? 'bg-emerald-500 text-white border-2 border-emerald-600'
                            : 'bg-rose-500 text-white border-2 border-rose-600'
                          : 'bg-emerald-300 border-2 border-emerald-400'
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

  const resolvePool = <T,>(fallback: T[]): T[] => {
    if (activeAssignment && assignedBankQuestions.length > 0) {
      const fallbackRich =
        (assignedBankQuestions.find((b) => Boolean(b.data))?.data as T | undefined) ??
        (weekFilteredRichBank[0] as T | undefined) ??
        fallback[0];
      return assignedBankQuestions.map((b) => (b.data as T) || fallbackRich);
    }
    if (freePlayPool.length > 0) return freePlayPool as T[];
    if (weekFilteredRichBank.length > 0) return weekFilteredRichBank as T[];
    return fallback;
  };

  // ==================== TV-21: BÉ TINH MẮT CHỌN TỪ ====================
  if (game.id === 'tv-21') {
    const pool = resolvePool<Tv21SelectWordQuestion>(TV21_SELECT_WORD_HK1);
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
        activeQuestion={q}
        promptText={q.prompt}
        instructions="Bé hãy quan sát thật kĩ bức tranh và chọn từ ngữ phù hợp nhé!"
        hint={q.hint}
        explanation={q.explanation}
        largeFeedbackText
        onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
        onRestartGame={handleRestart}
        weekFilter={weekFilter}
        onChangeWeek={onChangeWeek}
        onBackToMenu={onBackToMenu}
      >
        {({ handleAnswerSubmit, hasSubmitted, isCorrect }) => (
          <div className="w-full max-w-2xl mx-auto space-y-6 text-center">
            <div className="p-6 sm:p-8 bg-gradient-to-b from-amber-50 via-white to-emerald-50 rounded-3xl border-3 border-emerald-300 shadow-inner flex flex-col items-center justify-center gap-3">
              <span
                className="text-7xl sm:text-8xl select-none leading-none drop-shadow-sm"
                role="img"
                aria-label={q.sceneCaption}
              >
                {q.imageEmoji}
              </span>
              <span className="px-3.5 py-1 rounded-full bg-white/90 border border-emerald-200 text-xs sm:text-sm font-bold text-emerald-800">
                Quan sát tranh và chọn từ đúng
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-w-xl mx-auto">
              {q.options.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  disabled={hasSubmitted}
                  onClick={() => {
                    if (hasSubmitted) return;
                    setSelectedAns(opt);
                    handleAnswerSubmit(opt === q.correctAnswer);
                  }}
                  className={`min-h-[82px] py-4 px-5 rounded-2xl font-black text-[28px] sm:text-[34px] leading-[1.35] shadow-md transition-all active:scale-95 cursor-pointer btn-game-3d ${
                    selectedAns === opt
                      ? hasSubmitted
                        ? isCorrect
                          ? 'bg-emerald-500 text-white border-2 border-emerald-600'
                          : 'bg-rose-500 text-white border-2 border-rose-600'
                        : 'bg-emerald-300 border-2 border-emerald-400'
                      : hasSubmitted && opt === q.correctAnswer
                      ? 'bg-emerald-100 border-3 border-emerald-500 text-emerald-950'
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

  // ==================== TV-22: MẢNH GHÉP CÂU THẦN KỲ ====================
  if (game.id === 'tv-22') {
    const pool = resolvePool<Tv22CompleteSentenceQuestion>(TV22_COMPLETE_SENTENCE_HK1);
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
        activeQuestion={q}
        promptText={q.prompt}
        instructions="Bé hãy chọn tiếng còn thiếu để hoàn thành câu có nghĩa nhé!"
        hint={q.hint}
        explanation={q.explanation}
        largeFeedbackText
        onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
        onRestartGame={handleRestart}
        weekFilter={weekFilter}
        onChangeWeek={onChangeWeek}
        onBackToMenu={onBackToMenu}
      >
        {({ handleAnswerSubmit, hasSubmitted, isCorrect }) => (
          <div className="w-full max-w-2xl mx-auto space-y-6 text-center">
            <div className="p-5 sm:p-7 bg-gradient-to-br from-sky-50 via-white to-amber-50 rounded-3xl border-3 border-sky-300 shadow-inner space-y-4">
              <div className="text-6xl sm:text-7xl select-none leading-none">{q.imageEmoji}</div>
              <div className="text-2xl sm:text-4xl font-black text-slate-900 leading-[1.6] tracking-normal">
                {q.sentenceBefore && <span>{q.sentenceBefore} </span>}
                <span
                  className={`inline-flex items-center justify-center min-w-[96px] sm:min-w-[120px] px-4 py-1 mx-1 rounded-2xl border-3 transition-all ${
                    hasSubmitted && isCorrect
                      ? 'bg-emerald-500 text-white border-emerald-600'
                      : selectedAns
                      ? 'bg-amber-200 text-amber-950 border-amber-400'
                      : 'bg-white text-sky-600 border-dashed border-sky-400'
                  }`}
                >
                  {selectedAns || '...'}
                </span>
                {q.sentenceAfter && <span> {q.sentenceAfter}</span>}
              </div>

              {hasSubmitted && isCorrect && (
                <button
                  type="button"
                  onClick={() =>
                    sound.speakVietnamese(q.fullSentence, undefined, {
                      skipMathFormatting: true,
                      skipVietnamesePhonicsFormatting: true,
                    })
                  }
                  className="px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs sm:text-sm inline-flex items-center gap-1.5 shadow cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" /> Nghe cả câu hoàn chỉnh
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3.5 max-w-lg mx-auto">
              {q.options.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  disabled={hasSubmitted}
                  onClick={() => {
                    if (hasSubmitted) return;
                    setSelectedAns(opt);
                    handleAnswerSubmit(opt === q.correctAnswer);
                  }}
                  className={`min-h-[82px] py-3.5 px-5 rounded-2xl font-black text-[28px] sm:text-[36px] leading-[1.35] shadow-md transition-all active:scale-95 cursor-pointer btn-game-3d ${
                    selectedAns === opt
                      ? hasSubmitted
                        ? isCorrect
                          ? 'bg-emerald-500 text-white border-2 border-emerald-600'
                          : 'bg-rose-500 text-white border-2 border-rose-600'
                        : 'bg-sky-300 border-2 border-sky-400'
                      : hasSubmitted && opt === q.correctAnswer
                      ? 'bg-emerald-100 border-3 border-emerald-500 text-emerald-950'
                      : 'bg-white border-2 border-sky-300 text-slate-900 hover:bg-sky-50'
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

  // ==================== TV-23: ONG VÀNG VIẾT ĐÚNG (c/k, g/gh, ng/ngh) ====================
  if (game.id === 'tv-23') {
    const pool = resolvePool<Tv23SpellingApplyQuestion>(TV23_SPELLING_APPLY_HK1);
    const q = pool[currentIdx % pool.length];
    const spokenRuleHint = formatSpellingRuleForSpeech(q.ruleHint);
    const spokenExplanation = formatSpellingRuleForSpeech(q.explanation);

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
        activeQuestion={q}
        promptText={q.prompt}
        instructions="Bé hãy nhớ quy tắc chính tả c/k, g/gh, ng/ngh để điền chữ cái còn thiếu nhé!"
        hint={q.ruleHint}
        hintSpeech={spokenRuleHint}
        explanation={q.explanation}
        explanationSpeech={spokenExplanation}
        hideDefaultHintBanner
        largeFeedbackText
        onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
        onRestartGame={handleRestart}
        weekFilter={weekFilter}
        onChangeWeek={onChangeWeek}
        onBackToMenu={onBackToMenu}
      >
        {({ handleAnswerSubmit, hasSubmitted, isCorrect, showHint }) => {
          const suffix = q.incompleteSyllable.replace(/^\.+/, '');
          return (
            <div className="w-full max-w-2xl mx-auto space-y-5 text-center">
              <div className="p-6 sm:p-8 bg-gradient-to-b from-amber-50 via-yellow-50/70 to-white rounded-3xl border-3 border-amber-300 shadow-inner space-y-4">
                <div className="text-6xl sm:text-7xl select-none leading-none">{q.imageEmoji}</div>

                <div className="flex flex-wrap items-center justify-center gap-2 text-[36px] sm:text-[48px] font-black text-slate-900 leading-[1.3]">
                  {q.contextPrefix && (
                    <span className="text-slate-700">{q.contextPrefix.trim()}</span>
                  )}
                  <span className="inline-flex items-center">
                    <span
                      className={`inline-flex items-center justify-center min-w-[74px] sm:min-w-[96px] px-3 py-1 rounded-2xl border-3 mr-1 transition-all ${
                        hasSubmitted && isCorrect
                          ? 'bg-emerald-500 text-white border-emerald-600'
                          : selectedAns
                          ? 'bg-amber-300 text-amber-950 border-amber-500'
                          : 'bg-white text-amber-600 border-dashed border-amber-400'
                      }`}
                    >
                      {selectedAns || '?'}
                    </span>
                    <span className="text-emerald-900">{suffix}</span>
                  </span>
                </div>

                {hasSubmitted && isCorrect && (
                  <div className="inline-flex items-center gap-2 px-5 py-2 rounded-2xl bg-emerald-100 border-2 border-emerald-400 text-emerald-950 text-xl sm:text-2xl font-black">
                    <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                    <span>{q.completedPhrase}</span>
                  </div>
                )}
              </div>

              {/* Chỉ hiện khung Quy tắc gợi nhớ khi học sinh chủ động bấm nút Gợi ý */}
              {showHint && !hasSubmitted && (
                <div className="p-4 sm:p-5 rounded-3xl bg-sky-50 border-3 border-sky-300 text-sky-950 text-left space-y-2 shadow-sm">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs sm:text-sm font-black uppercase tracking-wider text-sky-700 flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-sky-500" /> Quy tắc chính tả gợi nhớ
                    </span>
                    <button
                      type="button"
                      onClick={() => sound.speakVietnamese(spokenRuleHint)}
                      className="px-3 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" /> Nghe quy tắc
                    </button>
                  </div>
                  <p className="text-base sm:text-xl font-extrabold leading-relaxed">{q.ruleHint}</p>
                </div>
              )}

              <div
                className={`grid gap-4 max-w-md mx-auto ${
                  q.options.length === 2 ? 'grid-cols-2' : 'grid-cols-3'
                }`}
              >
                {q.options.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    disabled={hasSubmitted}
                    onClick={() => {
                      if (hasSubmitted) return;
                      setSelectedAns(opt);
                      handleAnswerSubmit(opt === q.correctAnswer);
                    }}
                    className={`min-h-[88px] py-4 px-5 rounded-3xl font-black text-[34px] sm:text-[44px] leading-none shadow-md transition-all active:scale-95 cursor-pointer btn-game-3d ${
                      selectedAns === opt
                        ? hasSubmitted
                          ? isCorrect
                            ? 'bg-emerald-500 text-white border-2 border-emerald-600'
                            : 'bg-rose-500 text-white border-2 border-rose-600'
                          : 'bg-amber-300 border-2 border-amber-500'
                        : hasSubmitted && opt === q.correctAnswer
                        ? 'bg-emerald-100 border-3 border-emerald-500 text-emerald-950'
                        : 'bg-white border-3 border-amber-300 text-amber-950 hover:bg-amber-50'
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

  // ==================== TV-24: ĐOÀN TÀU CÂU CHỮ ====================
  if (game.id === 'tv-24') {
    const pool = resolvePool<Tv24SentenceTrainQuestion>(TV24_SENTENCE_TRAIN_HK1);
    const q = pool[currentIdx % pool.length];

    const builtWords = trainIndices.map((idx) => q.scrambledWords[idx]);
    const builtSentence = builtWords.join(' ');
    const isComplete = trainIndices.length === q.scrambledWords.length;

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
        activeQuestion={q}
        promptText={q.prompt}
        instructions="Bé hãy bấm chọn từng toa chữ theo đúng thứ tự để tạo thành câu có nghĩa nhé!"
        hint={q.hint}
        explanation={q.explanation}
        largeFeedbackText
        onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
        onRestartGame={handleRestart}
        weekFilter={weekFilter}
        onChangeWeek={onChangeWeek}
        onBackToMenu={onBackToMenu}
      >
        {({ handleAnswerSubmit, hasSubmitted, isCorrect }) => (
          <div className="w-full max-w-2xl mx-auto space-y-5 text-center">
            {/* Minh họa & Đoàn tàu đang ghép */}
            <div className="p-5 sm:p-6 bg-gradient-to-r from-sky-50 via-emerald-50 to-amber-50 rounded-3xl border-3 border-emerald-300 shadow-inner space-y-4">
              <div className="text-5xl sm:text-6xl select-none">{q.imageEmoji}</div>

              <div className="flex flex-wrap items-center justify-center gap-2 min-h-[76px] p-3 rounded-2xl bg-white/90 border-2 border-dashed border-emerald-300">
                <span className="text-3xl sm:text-4xl mr-1 select-none" aria-hidden="true">
                  🚂
                </span>
                {builtWords.length === 0 ? (
                  <span className="text-sm sm:text-base font-bold text-slate-400">
                    Bấm vào các toa chữ bên dưới để ghép lên đoàn tàu...
                  </span>
                ) : (
                  trainIndices.map((wordIdx, pos) => (
                    <button
                      key={`${wordIdx}-${pos}`}
                      type="button"
                      disabled={hasSubmitted}
                      onClick={() => {
                        if (hasSubmitted) return;
                        setTrainIndices((prev) => prev.filter((_, i) => i !== pos));
                      }}
                      title="Bấm để gỡ toa chữ này xuống"
                      className={`px-4 py-2.5 rounded-2xl font-black text-xl sm:text-2xl shadow-sm transition-all cursor-pointer border-2 ${
                        hasSubmitted
                          ? isCorrect
                            ? 'bg-emerald-500 text-white border-emerald-600'
                            : 'bg-rose-500 text-white border-rose-600'
                          : 'bg-amber-400 hover:bg-amber-500 text-amber-950 border-amber-500'
                      }`}
                    >
                      {q.scrambledWords[wordIdx]}
                    </button>
                  ))
                )}
              </div>

              {hasSubmitted && isCorrect && (
                <button
                  type="button"
                  onClick={() =>
                    sound.speakVietnamese(q.correctSentence, undefined, {
                      skipMathFormatting: true,
                      skipVietnamesePhonicsFormatting: true,
                    })
                  }
                  className="px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs sm:text-sm inline-flex items-center gap-1.5 shadow cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" /> Nghe câu hoàn chỉnh
                </button>
              )}
            </div>

            {/* Các toa chữ chờ chọn */}
            <div className="flex flex-wrap items-center justify-center gap-3">
              {q.scrambledWords.map((word, idx) => {
                const used = trainIndices.includes(idx);
                return (
                  <button
                    key={`${word}-${idx}`}
                    type="button"
                    disabled={used || hasSubmitted}
                    onClick={() => {
                      if (used || hasSubmitted) return;
                      sound.speakVietnamese(word, undefined, {
                        skipMathFormatting: true,
                        skipVietnamesePhonicsFormatting: true,
                      });
                      setTrainIndices((prev) => [...prev, idx]);
                    }}
                    className={`min-w-[84px] px-5 py-3.5 rounded-2xl font-black text-2xl sm:text-3xl shadow-md transition-all btn-game-3d ${
                      used
                        ? 'bg-slate-100 text-slate-300 border-2 border-slate-200 cursor-default shadow-none'
                        : 'bg-white hover:bg-emerald-50 text-emerald-950 border-2 border-emerald-300 cursor-pointer active:scale-95'
                    }`}
                  >
                    {word}
                  </button>
                );
              })}
            </div>

            {/* Nút Xếp lại & Kiểm tra */}
            {!hasSubmitted && (
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <button
                  type="button"
                  disabled={trainIndices.length === 0}
                  onClick={() => setTrainIndices([])}
                  className="px-5 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-700 font-bold text-sm inline-flex items-center gap-2 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" /> Xếp lại
                </button>
                <button
                  type="button"
                  disabled={!isComplete}
                  onClick={() => {
                    if (!isComplete) return;
                    const normalizedBuilt = builtSentence.trim().toLocaleLowerCase('vi-VN');
                    const normalizedTarget = q.correctSentence.trim().toLocaleLowerCase('vi-VN');
                    handleAnswerSubmit(normalizedBuilt === normalizedTarget);
                  }}
                  className="px-7 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white font-black text-base inline-flex items-center gap-2 shadow-md cursor-pointer active:scale-95"
                >
                  <CheckCircle2 className="w-5 h-5" /> KIỂM TRA
                </button>
              </div>
            )}
          </div>
        )}
      </GameContainer>
    );
  }

  // ==================== TV-25: ĐÔI TAI SIÊU THÍNH ====================
  if (game.id === 'tv-25') {
    const pool = resolvePool<Tv25SuperEarQuestion>(TV25_SUPER_EAR_HK1);
    const q = pool[currentIdx % pool.length];

    const speakTargetAudio = () => {
      sound.speakPhonicsSound(q.audioText, {
        overrideSpeechText: q.audioText,
        repeat: 2,
        pauseMs: 1000,
      });
    };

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
        activeQuestion={q}
        promptText={q.prompt}
        onAutoSpeakQuestion={speakTargetAudio}
        onReplayQuestion={speakTargetAudio}
        instructions="Nghe từ mẫu và chọn đáp án đúng."
        hint={q.hint}
        explanation={q.explanation}
        largeFeedbackText
        onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
        onRestartGame={handleRestart}
        weekFilter={weekFilter}
        onChangeWeek={onChangeWeek}
        onBackToMenu={onBackToMenu}
      >
        {({ handleAnswerSubmit, hasSubmitted, isCorrect }) => (
          <div className="w-full max-w-2xl mx-auto space-y-6 text-center">
            {/* Bảng phát âm trung tâm */}
            <div className="p-6 bg-gradient-to-r from-indigo-50 via-sky-50 to-emerald-50 rounded-3xl border-3 border-sky-300 shadow-inner flex flex-col items-center gap-3">
              <div className="text-5xl">🎧</div>
              <button
                type="button"
                onClick={speakTargetAudio}
                className="px-6 py-3.5 rounded-2xl bg-sky-600 hover:bg-sky-700 active:scale-95 text-white font-black text-base sm:text-lg inline-flex items-center gap-2 shadow-lg cursor-pointer"
              >
                <Volume2 className="w-6 h-6" /> Bấm để nghe từ cần tìm
              </button>
              <p className="text-xs sm:text-sm font-bold text-sky-900/80">
                {q.kind === 'audio_to_picture'
                  ? 'Nghe rõ từ vừa đọc và chọn bức tranh tương ứng'
                  : 'Nghe rõ từ vừa đọc và chọn cách viết đúng chính tả, đúng dấu thanh'}
              </p>
            </div>

            {q.kind === 'audio_to_picture' ? (
              <div className="grid grid-cols-2 gap-4 max-w-xl mx-auto">
                {q.options.map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    disabled={hasSubmitted}
                    onClick={() => {
                      if (hasSubmitted) return;
                      setSelectedAns(opt.label);
                      handleAnswerSubmit(opt.label === q.correctAnswer);
                    }}
                    className={`min-h-[126px] p-4 rounded-3xl flex flex-col items-center justify-center gap-2 shadow-md transition-all active:scale-95 cursor-pointer btn-game-3d ${
                      selectedAns === opt.label
                        ? hasSubmitted
                          ? isCorrect
                            ? 'bg-emerald-500 text-white border-3 border-emerald-600'
                            : 'bg-rose-500 text-white border-3 border-rose-600'
                          : 'bg-sky-200 border-3 border-sky-400'
                        : hasSubmitted && opt.label === q.correctAnswer
                        ? 'bg-emerald-100 border-3 border-emerald-500 text-emerald-950'
                        : 'bg-white border-3 border-sky-200 hover:bg-sky-50 text-slate-900'
                    }`}
                  >
                    <span className="text-6xl sm:text-7xl leading-none select-none">
                      {opt.emoji || '🖼️'}
                    </span>
                    {hasSubmitted && (
                      <span className="text-lg sm:text-xl font-black mt-1">{opt.label}</span>
                    )}
                  </button>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3.5 max-w-xl mx-auto">
                {q.options.map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    disabled={hasSubmitted}
                    onClick={() => {
                      if (hasSubmitted) return;
                      setSelectedAns(opt.label);
                      handleAnswerSubmit(opt.label === q.correctAnswer);
                    }}
                    className={`min-h-[84px] py-4 px-5 rounded-2xl font-black text-[28px] sm:text-[36px] leading-[1.35] shadow-md transition-all active:scale-95 cursor-pointer btn-game-3d ${
                      selectedAns === opt.label
                        ? hasSubmitted
                          ? isCorrect
                            ? 'bg-emerald-500 text-white border-2 border-emerald-600'
                            : 'bg-rose-500 text-white border-2 border-rose-600'
                          : 'bg-sky-200 border-2 border-sky-400'
                        : hasSubmitted && opt.label === q.correctAnswer
                        ? 'bg-emerald-100 border-3 border-emerald-500 text-emerald-950'
                        : 'bg-white border-2 border-sky-300 text-slate-900 hover:bg-sky-50'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </GameContainer>
    );
  }

  // ==================== TV-26: TÌM BẠN CHO TRANH (GHÉP 3 CẶP) ====================
  if (game.id === 'tv-26') {
    const pool = resolvePool<Tv26PicturePairQuestion>(TV26_PICTURE_PAIR_HK1);
    const q = pool[currentIdx % pool.length];

    const pairIndexByPictureId = new Map<string, number>();
    const pairIndexByWord = new Map<string, number>();
    q.pairs.forEach((p, idx) => {
      if (matchedPairs[p.id]) {
        pairIndexByPictureId.set(p.id, idx);
        pairIndexByWord.set(matchedPairs[p.id], idx);
      }
    });

    const allLinked = q.pairs.every((p) => Boolean(matchedPairs[p.id]));

    const handleClickPicture = (picId: string, hasSubmitted: boolean) => {
      if (hasSubmitted) return;
      if (activePictureId === picId) {
        setActivePictureId(null);
      } else {
        setActivePictureId(picId);
      }
    };

    const handleClickWord = (word: string, hasSubmitted: boolean) => {
      if (hasSubmitted) return;
      sound.speakVietnamese(word, undefined, {
        skipMathFormatting: true,
        skipVietnamesePhonicsFormatting: true,
      });

      if (!activePictureId) {
        // Nếu từ này đang được ghép với 1 tranh thì gỡ ra để bé dễ đổi
        const linkedEntry = Object.entries(matchedPairs).find(([, w]) => w === word);
        if (linkedEntry) {
          setMatchedPairs((prev) => {
            const next = { ...prev };
            delete next[linkedEntry[0]];
            return next;
          });
        }
        return;
      }

      setMatchedPairs((prev) => {
        const next: Record<string, string> = {};
        // Gỡ word này khỏi tranh cũ (nếu có) để mỗi từ chỉ nối với 1 tranh
        for (const [k, v] of Object.entries(prev)) {
          if (v !== word && k !== activePictureId) {
            next[k] = v;
          }
        }
        next[activePictureId] = word;
        return next;
      });
      setActivePictureId(null);
    };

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
        activeQuestion={q}
        promptText={q.prompt}
        instructions="Bé hãy bấm vào một bức tranh bên trái rồi bấm vào từ phù hợp bên phải để ghép đủ 3 cặp nhé!"
        hint={q.hint}
        explanation={q.explanation}
        largeFeedbackText
        onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
        onRestartGame={handleRestart}
        weekFilter={weekFilter}
        onChangeWeek={onChangeWeek}
        onBackToMenu={onBackToMenu}
      >
        {({ handleAnswerSubmit, hasSubmitted }) => (
          <div className="w-full max-w-2xl mx-auto space-y-5">
            <div className="text-center text-xs sm:text-sm font-bold text-slate-600 bg-amber-50 border border-amber-200 rounded-2xl px-4 py-2">
              {activePictureId
                ? '👉 Giờ bé hãy bấm vào thẻ từ tương ứng ở cột bên phải!'
                : '👆 Bước 1: Bấm chọn 1 hình ảnh bên trái • Bước 2: Bấm chọn thẻ từ đúng bên phải'}
            </div>

            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              {/* Cột trái: 3 hình ảnh */}
              <div className="space-y-3">
                <p className="text-center text-xs font-black uppercase tracking-wider text-emerald-700">
                  Hình ảnh
                </p>
                {q.pairs.map((pair, idx) => {
                  const linkedWord = matchedPairs[pair.id];
                  const badgeStyle = PAIR_BADGE_STYLES[idx % PAIR_BADGE_STYLES.length];
                  const isActive = activePictureId === pair.id;
                  const isPairRight = hasSubmitted && linkedWord === pair.word;
                  const isPairWrong = hasSubmitted && linkedWord !== pair.word;

                  return (
                    <button
                      key={pair.id}
                      type="button"
                      disabled={hasSubmitted}
                      onClick={() => handleClickPicture(pair.id, hasSubmitted)}
                      className={`w-full min-h-[96px] p-3.5 rounded-3xl border-3 flex items-center justify-between gap-2 transition-all cursor-pointer shadow-sm ${
                        isPairRight
                          ? 'bg-emerald-50 border-emerald-500'
                          : isPairWrong
                          ? 'bg-rose-50 border-rose-500'
                          : isActive
                          ? 'bg-amber-100 border-amber-500 ring-4 ring-amber-200 scale-[1.02]'
                          : linkedWord
                          ? badgeStyle.card
                          : 'bg-white border-emerald-200 hover:bg-emerald-50'
                      }`}
                    >
                      <span className="text-5xl sm:text-6xl select-none mx-auto">{pair.emoji}</span>
                      {linkedWord && (
                        <span
                          className={`px-2.5 py-1 rounded-xl text-xs font-black shrink-0 border ${
                            isPairRight
                              ? 'bg-emerald-500 text-white border-emerald-600'
                              : isPairWrong
                              ? 'bg-rose-500 text-white border-rose-600'
                              : badgeStyle.bg
                          }`}
                        >
                          {idx + 1}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Cột phải: 3 thẻ từ */}
              <div className="space-y-3">
                <p className="text-center text-xs font-black uppercase tracking-wider text-sky-700">
                  Tiếng / Từ
                </p>
                {q.shuffledWordOrder.map((word) => {
                  const linkedPicIdx = pairIndexByWord.get(word);
                  const isLinked = linkedPicIdx !== undefined;
                  const badgeStyle = isLinked
                    ? PAIR_BADGE_STYLES[linkedPicIdx % PAIR_BADGE_STYLES.length]
                    : null;
                  const matchedPic = isLinked ? q.pairs[linkedPicIdx] : null;
                  const isWordRight = hasSubmitted && matchedPic?.word === word;
                  const isWordWrong = hasSubmitted && matchedPic && matchedPic.word !== word;

                  return (
                    <button
                      key={word}
                      type="button"
                      disabled={hasSubmitted}
                      onClick={() => handleClickWord(word, hasSubmitted)}
                      className={`w-full min-h-[96px] px-4 py-3.5 rounded-3xl border-3 flex items-center justify-between gap-2 transition-all cursor-pointer shadow-sm ${
                        isWordRight
                          ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                          : isWordWrong
                          ? 'bg-rose-50 border-rose-500 text-rose-950'
                          : badgeStyle
                          ? `${badgeStyle.card} text-slate-900`
                          : activePictureId
                          ? 'bg-white border-sky-400 hover:bg-sky-50 text-slate-900 animate-pulse'
                          : 'bg-white border-sky-200 hover:bg-sky-50 text-slate-900'
                      }`}
                    >
                      <span className="font-black text-2xl sm:text-3xl leading-snug mx-auto">
                        {word}
                      </span>
                      {isLinked && badgeStyle && (
                        <span
                          className={`px-2.5 py-1 rounded-xl text-xs font-black shrink-0 border ${
                            isWordRight
                              ? 'bg-emerald-500 text-white border-emerald-600'
                              : isWordWrong
                              ? 'bg-rose-500 text-white border-rose-600'
                              : badgeStyle.bg
                          }`}
                        >
                          {linkedPicIdx! + 1}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {!hasSubmitted && (
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <button
                  type="button"
                  disabled={Object.keys(matchedPairs).length === 0}
                  onClick={() => {
                    setMatchedPairs({});
                    setActivePictureId(null);
                  }}
                  className="px-5 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-700 font-bold text-sm inline-flex items-center gap-2 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" /> Ghép lại
                </button>
                <button
                  type="button"
                  disabled={!allLinked}
                  onClick={() => {
                    if (!allLinked) return;
                    const allCorrect = q.pairs.every((p) => matchedPairs[p.id] === p.word);
                    handleAnswerSubmit(allCorrect);
                  }}
                  className="px-7 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white font-black text-base inline-flex items-center gap-2 shadow-md cursor-pointer active:scale-95"
                >
                  <Link2 className="w-5 h-5" /> KIỂM TRA ({Object.keys(matchedPairs).length}/{q.pairs.length})
                </button>
              </div>
            )}
          </div>
        )}
      </GameContainer>
    );
  }

  // ==================== TV-27: BÉ ĐỌC TRANH, HIỂU CÂU ====================
  const pool27 = resolvePool<Tv27PictureSentenceQuestion>(TV27_PICTURE_SENTENCE_HK1);
  const q27 = pool27[currentIdx % pool27.length];

  return (
    <GameContainer
      game={game}
      student={student}
      mode={mode}
      level={level}
      semester={semester}
      assignment={activeAssignment}
      totalQuestions={pool27.length}
      currentQuestionIndex={currentIdx}
      activeQuestion={q27}
      promptText={q27.prompt}
      instructions="Bé hãy quan sát tranh và chọn câu mô tả đúng nhất nội dung bức tranh nhé!"
      hint={q27.hint}
      explanation={q27.explanation}
      largeFeedbackText
      onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
      onRestartGame={handleRestart}
      weekFilter={weekFilter}
        onChangeWeek={onChangeWeek}
        onBackToMenu={onBackToMenu}
    >
      {({ handleAnswerSubmit, hasSubmitted, isCorrect }) => (
        <div className="w-full max-w-2xl mx-auto space-y-5 text-center">
          <div className="p-6 sm:p-8 bg-gradient-to-b from-amber-50 via-white to-sky-50 rounded-3xl border-3 border-amber-300 shadow-inner flex flex-col items-center gap-2.5">
            <div className="text-6xl sm:text-7xl tracking-widest select-none leading-none">
              {q27.sceneEmojis}
            </div>
            <span className="px-4 py-1 rounded-full bg-white border border-amber-200 text-xs sm:text-sm font-extrabold text-amber-900">
              {q27.sceneTitle}
            </span>
          </div>

          <div className="space-y-3 max-w-xl mx-auto">
            {q27.options.map((sentenceOpt) => (
              <div key={sentenceOpt} className="flex items-stretch gap-2">
                <button
                  type="button"
                  disabled={hasSubmitted}
                  onClick={() => {
                    if (hasSubmitted) return;
                    setSelectedAns(sentenceOpt);
                    handleAnswerSubmit(sentenceOpt === q27.correctAnswer);
                  }}
                  className={`flex-1 text-left py-4 px-5 rounded-2xl font-black text-xl sm:text-2xl leading-snug shadow-md transition-all active:scale-[0.99] cursor-pointer btn-game-3d ${
                    selectedAns === sentenceOpt
                      ? hasSubmitted
                        ? isCorrect
                          ? 'bg-emerald-500 text-white border-2 border-emerald-600'
                          : 'bg-rose-500 text-white border-2 border-rose-600'
                        : 'bg-emerald-300 border-2 border-emerald-400'
                      : hasSubmitted && sentenceOpt === q27.correctAnswer
                      ? 'bg-emerald-100 border-3 border-emerald-500 text-emerald-950'
                      : 'bg-white border-2 border-emerald-300 text-slate-900 hover:bg-emerald-50'
                  }`}
                >
                  {sentenceOpt}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    sound.speakVietnamese(sentenceOpt, undefined, {
                      skipMathFormatting: true,
                      skipVietnamesePhonicsFormatting: true,
                      rate: 0.86,
                    })
                  }
                  title="Bấm để nghe đọc câu này"
                  className="px-3.5 rounded-2xl bg-sky-100 hover:bg-sky-200 text-sky-800 border-2 border-sky-300 flex items-center justify-center shrink-0 cursor-pointer active:scale-95"
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </GameContainer>
  );
};
