import React, { useState, useEffect, useMemo } from 'react';
import { Volume2, Sparkles, RefreshCw, CheckCircle2, ArrowRight, Home } from 'lucide-react';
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
import {
  buildPhonicsLetterExplanationSpeech,
  formatSpellingRuleForSpeech,
  getPhonicsSpeechText,
  isPronunciationBlockedForStudents,
} from '../utils/vietnamesePhonics';
import {
  ToneMarkSvg,
  parseToneOption,
  buildToneExplanation,
} from '../components/VietnameseToneMark';
import {
  buildFindRhymeExplanation,
  buildSyllableSpellingGuide,
  getToneSpokenLabel,
  normalizeToneName,
} from '../utils/vietnameseSyllableComposer';
import {
  getApprovedWeekMapForGame,
  getAssignmentQuestionsForPlay,
  getFindRhymeQuestionsForPlay,
} from '../utils/questionBank';
import { getRichBankForGameBySemester } from '../utils/semesterClassifier';
import { sampleGameSession } from '../utils/sessionSampler';
import {
  sampleSmartVnHk1Session,
  VN_HK1_GAME_IDS,
  VN_HK2_GAME_IDS,
} from '../utils/smartVnHk1Selector';
import {
  filterPoolByWeekScope,
  getWeekFilterSessionKey,
  getWeekFilterSummaryLabel,
  isWeekFilterActive,
} from '../utils/weekFilter';
import { getGameNameForSemester } from '../data/curriculum';
import {
  TV2_AUDIO_LETTER_BANK30,
  TV3_MATCH_LETTER_BANK30,
  TV5_FIND_RHYME_BANK30,
  TV6_RHYME_CHOICE_BANK30,
  TV7_TONE_BANK30,
  TV8_SPELLING_MACHINE_BANK30,
  TV9_SPELLING_BANK30,
} from '../data/questionsVietnameseBank30A';
import {
  TV11_PUZZLE_WORD_BANK30,
  TV12_PICTURE_WORD_BANK30,
  TV13_FILL_SENTENCE_BANK30,
  TV14_ARRANGE_SENTENCE_BANK30,
  TV15_READING_SENTENCE_BANK30,
  TV16_CHALLENGE_BANK30,
  TV17_READING_BANK30,
  TV18_LISTENING_STORY_BANK30,
  TV19_STORY_ORDER_BANK30,
  TV20_POSTCARD_BANK30,
} from '../data/questionsVietnameseBank30B';

interface InteractiveVietnameseSuiteProps {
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

export const InteractiveVietnameseSuite: React.FC<InteractiveVietnameseSuiteProps> = ({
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
  const [selectedWordIndices, setSelectedWordIndices] = useState<number[]>([]);
  const [flippedPuzzleTiles, setFlippedPuzzleTiles] = useState<boolean[]>([false, false, false, false]);

  const gameNumber = game.number;
  const resolvedSemester: Semester = semester || 'hk1';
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

  const assignedFindRhymeQuestions = useMemo(
    () =>
      activeAssignment && gameNumber === 5
        ? getFindRhymeQuestionsForPlay(activeAssignment, resolvedSemester, {
            studentId: student?.id,
            attemptSeed: sessionSeed,
            semester: resolvedSemester,
          })
        : [],
    [
      activeAssignment?.id,
      activeAssignment?.questionCount,
      activeAssignment?.questionIds?.join(','),
      gameNumber,
      student?.id,
      sessionSeed,
      resolvedSemester,
    ]
  );

  const approvedWeekMap = useMemo(
    () => getApprovedWeekMapForGame(game.id, resolvedSemester),
    [game.id, resolvedSemester]
  );

  // Chế độ Tự học (Luyện tập / Thử sức độc lập): lọc nghiêm ngặt theo Học kì và Tuần đã học (tuyệt đối không lấy câu ở tuần chưa học)
  const semesterRichBank = useMemo(() => {
    const rawBank =
      gameNumber === 5
        ? getFindRhymeQuestionsForPlay(null, semester)
        : getRichBankForGameBySemester(game.id, semester);
    const resolvedDefaultWeek = resolvedSemester === 'hk2' ? Math.max(19, game.week) : game.week;
    const weekScoped = !isWeekFilterActive(weekFilter)
      ? rawBank
      : filterPoolByWeekScope(rawBank, weekFilter, resolvedSemester, approvedWeekMap, resolvedDefaultWeek);
    if (gameNumber === 2 && weekScoped.length > 0) {
      const cleanPool = weekScoped.filter((q: any) => {
        const isWord =
          Boolean(q?.isWordOrRhymeMode) ||
          (Array.isArray(q?.options) && q.options.some((o: string) => String(o).length > 3)) ||
          resolvedSemester === 'hk2';
        const targetText = isWord ? String(q?.soundToSpeak || q?.correctLetter || '') : String(q?.correctLetter || '');
        return !isPronunciationBlockedForStudents(targetText, {
          isWordMode: isWord,
          fallbackKey: q?.correctLetter,
          category: isWord ? 'word' : 'phonics',
        });
      });
      if (cleanPool.length > 0) return cleanPool;
    }
    return weekScoped;
  }, [game.id, game.week, gameNumber, semester, resolvedSemester, approvedWeekMap, weekFilter?.mode, weekFilter?.completedWeek]);

  const freePlayPool = useMemo(() => {
    if (activeAssignment) return [];
    if (semesterRichBank.length === 0) return [];
    if (
      (resolvedSemester === 'hk1' && VN_HK1_GAME_IDS.has(game.id)) ||
      (resolvedSemester === 'hk2' && VN_HK2_GAME_IDS.has(game.id))
    ) {
      const resolvedDefaultWeek = resolvedSemester === 'hk2' ? Math.max(19, game.week) : game.week;
      return sampleSmartVnHk1Session(game.id, semesterRichBank, {
        count: Math.min(10, semesterRichBank.length),
        weekFilter,
        weekMap: approvedWeekMap,
        defaultWeek: resolvedDefaultWeek,
        studentId: student?.id,
        scopeKey: weekFilterKey,
        semester: resolvedSemester,
      });
    }
    return sampleGameSession(game.id, semesterRichBank, {
      count: Math.min(10, semesterRichBank.length),
      semesterKey: weekFilterKey,
    });
  }, [activeAssignment?.id, game.id, game.week, resolvedSemester, semesterRichBank, approvedWeekMap, weekFilter?.mode, weekFilter?.completedWeek, student?.id, weekFilterKey, sessionSeed]);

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
    if (semesterRichBank.length > 0) return semesterRichBank as T[];
    return fallback;
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedAns(null);
    setSelectedWordIndices([]);
    setFlippedPuzzleTiles([false, false, false, false]);
    setSessionSeed((s) => s + 1);
  };

  useEffect(() => {
    setSelectedAns(null);
    setSelectedWordIndices([]);
    setFlippedPuzzleTiles([false, false, false, false]);
  }, [currentIdx, game.id, semester, activeAssignment?.id, sessionSeed, weekFilterKey]);

  // Trạng thái rỗng khi bộ lọc tuần đang bật và trò chơi chưa có câu hỏi trong phạm vi tuần đã chọn
  if (!activeAssignment && isWeekFilterActive(weekFilter) && semesterRichBank.length === 0) {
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

  // Fallback standard card if teacher approved custom/expanded question without legacy .data payload in assignment mode
  if (activeAssignment && assignedBankQuestions.length > 0 && gameNumber !== 5) {
    const bankQ = assignedBankQuestions[currentIdx % assignedBankQuestions.length];
    if (!bankQ.data) {
      const isTv2Fallback = gameNumber === 2;
      const isTv9Fallback = gameNumber === 9;
      const isTv2WordFallback =
        isTv2Fallback && (bankQ.options.some((o) => o.trim().length > 2) || semester === 'hk2');
      const playTv2FallbackTwice = () => {
        if (isTv2WordFallback) {
          sound.speakPhonicsSound(bankQ.correctAnswer, {
            overrideSpeechText: bankQ.correctAnswer,
            repeat: 2,
            pauseMs: 1000,
          });
        } else {
          sound.speakPhonicsSound(bankQ.correctAnswer, {
            repeat: 2,
            pauseMs: 1000,
          });
        }
      };
      const fallbackExplanation =
        bankQ.explanation || `Đúng rồi! Đáp án chính xác là "${bankQ.correctAnswer}"!`;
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
          promptText={isTv2Fallback ? 'Nghe và chọn tiếng đúng.' : bankQ.prompt}
          onAutoSpeakQuestion={isTv2Fallback ? playTv2FallbackTwice : undefined}
          onReplayQuestion={isTv2Fallback ? playTv2FallbackTwice : undefined}
          instructions={
            isTv2Fallback
              ? 'Nghe và chọn tiếng đúng.'
              : 'Bé hãy đọc kỹ câu hỏi và chọn đáp án đúng nhé!'
          }
          hint={bankQ.hint}
          hintSpeech={isTv9Fallback ? formatSpellingRuleForSpeech(bankQ.hint) : undefined}
          explanation={fallbackExplanation}
          explanationSpeech={
            isTv9Fallback ? formatSpellingRuleForSpeech(fallbackExplanation) : undefined
          }
          hideDefaultHintBanner={isTv9Fallback}
          largeFeedbackText={isTv9Fallback}
          onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
          onRestartGame={handleRestart}
          weekFilter={weekFilter}
        onChangeWeek={onChangeWeek}
        onBackToMenu={onBackToMenu}
        >
          {({ handleAnswerSubmit, hasSubmitted, isCorrect, showHint }) => {
            const isHk1LetterFallback =
              (gameNumber === 2 || gameNumber === 3) &&
              semester !== 'hk2' &&
              bankQ.options.every((o) => o.trim().length <= 3);
            const isTv7ToneFallback =
              gameNumber === 7 &&
              bankQ.options.some((o) => parseToneOption(o).toneKey !== null);
            const isTv6Fallback = gameNumber === 6;
            const fallbackHintSpeech = isTv9Fallback
              ? formatSpellingRuleForSpeech(bankQ.hint)
              : bankQ.hint;
            const isTv6LongFallback =
              isTv6Fallback && bankQ.options.some((o) => o.trim().length > 12);
            return (
              <div className={`w-full ${isTv9Fallback || isTv6Fallback ? 'max-w-3xl' : 'max-w-2xl'} mx-auto space-y-5 text-center`}>
                {isTv9Fallback && showHint && !hasSubmitted && (
                  <div className="p-4 sm:p-5 bg-amber-50 rounded-2xl border-2 border-amber-300 shadow-xs text-left space-y-2 animate-fade-in">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm sm:text-base font-black text-amber-900 uppercase tracking-wide">
                        💡 Quy tắc gợi nhớ:
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          sound.stopAll();
                          sound.replaySpeech(fallbackHintSpeech);
                        }}
                        className="py-1.5 px-3 rounded-xl bg-amber-200 hover:bg-amber-300 active:scale-95 text-amber-950 font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 transition-all cursor-pointer"
                        title="Nghe lại quy tắc gợi nhớ"
                      >
                        <Volume2 className="w-4 h-4 shrink-0" />
                        <span>Nghe gợi ý</span>
                      </button>
                    </div>
                    <p className="text-lg sm:text-2xl font-extrabold text-slate-800 leading-relaxed">
                      {bankQ.hint}
                    </p>
                  </div>
                )}
                {bankQ.imageEmoji && !isTv9Fallback && (
                  <div
                    className={`bg-emerald-50 rounded-3xl border-3 border-emerald-300 flex items-center justify-center ${
                      gameNumber === 3 && isHk1LetterFallback
                        ? 'p-6 sm:p-8 text-[88px] sm:text-[108px] leading-none'
                        : 'p-6 text-5xl'
                    }`}
                  >
                    {bankQ.imageEmoji}
                  </div>
                )}
                <div
                  className={`grid mx-auto ${
                    isHk1LetterFallback
                      ? 'gap-3.5 sm:gap-4 grid-cols-2 sm:grid-cols-4 max-w-sm sm:max-w-2xl'
                      : isTv7ToneFallback
                        ? 'grid-cols-2 gap-3.5 sm:gap-4 max-w-md sm:max-w-2xl'
                        : isTv9Fallback || isTv6Fallback
                          ? 'grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 max-w-2xl'
                          : 'grid-cols-2 gap-3 max-w-md'
                  }`}
                >
                  {bankQ.options.map((opt) => {
                    const parsedTone = isTv7ToneFallback ? parseToneOption(opt) : null;
                    const isLongToneWord = parsedTone ? parsedTone.word.length >= 5 : false;
                    const isLongSpellingPhrase = isTv9Fallback && opt.trim().length > 11;
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={hasSubmitted}
                        aria-label={
                          parsedTone && parsedTone.toneLabel
                            ? `${parsedTone.word}, ${parsedTone.toneLabel}`
                            : undefined
                        }
                        onClick={() => {
                          if (hasSubmitted) return;
                          setSelectedAns(opt);
                          handleAnswerSubmit(opt.trim() === bankQ.correctAnswer.trim());
                        }}
                        className={`rounded-2xl font-black shadow-md transition-all active:scale-95 btn-game-3d flex items-center justify-center overflow-visible cursor-pointer select-none ${
                          isHk1LetterFallback
                            ? 'min-h-[84px] sm:min-h-[96px] py-3.5 sm:py-4 px-2 text-[42px] sm:text-[48px] md:text-[52px] leading-[1.35] tracking-normal normal-case whitespace-nowrap'
                            : isTv7ToneFallback
                              ? 'min-h-[84px] sm:min-h-[96px] py-3 sm:py-4 px-3 sm:px-4 gap-1.5 sm:gap-2 leading-[1.35] tracking-normal normal-case whitespace-nowrap'
                              : isTv9Fallback
                                ? `min-h-[76px] sm:min-h-[92px] py-4 sm:py-5 px-4 sm:px-6 leading-[1.35] tracking-normal break-words text-center ${
                                    isLongSpellingPhrase
                                      ? 'text-[28px] sm:text-[34px] md:text-[36px]'
                                      : 'text-[32px] sm:text-[38px] md:text-[42px]'
                                  }`
                                : isTv6Fallback
                                  ? `min-h-[72px] sm:min-h-[88px] py-3.5 sm:py-4 px-4 sm:px-6 leading-[1.35] tracking-normal break-words text-center ${
                                      isTv6LongFallback
                                        ? 'text-[26px] sm:text-[32px] md:text-[36px]'
                                        : 'text-[30px] sm:text-[36px] md:text-[38px]'
                                    }`
                                  : 'py-4 px-4 text-lg'
                        } ${
                          selectedAns === opt
                            ? hasSubmitted
                              ? isCorrect
                                ? 'bg-emerald-500 text-white'
                                : 'bg-rose-500 text-white'
                              : 'bg-emerald-300'
                            : 'bg-white border-2 border-emerald-300 text-emerald-950 hover:bg-emerald-50'
                        }`}
                      >
                        {parsedTone ? (
                          <>
                            <span
                              className={`inline-block leading-[1.35] ${
                                isLongToneWord
                                  ? 'text-[32px] sm:text-[40px] md:text-[44px]'
                                  : 'text-[36px] sm:text-[42px] md:text-[46px]'
                              }`}
                            >
                              {parsedTone.word}
                            </span>
                            {parsedTone.toneKey && (
                              <span
                                className="inline-flex items-center gap-0.5 text-[24px] sm:text-[28px] md:text-[32px] font-bold opacity-85 leading-none shrink-0"
                                aria-hidden="true"
                              >
                                <span>(</span>
                                <ToneMarkSvg
                                  tone={parsedTone.toneKey}
                                  className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8"
                                />
                                <span>)</span>
                              </span>
                            )}
                          </>
                        ) : (
                          <span className={isHk1LetterFallback ? 'inline-block leading-[1.35]' : undefined}>
                            {opt}
                          </span>
                        )}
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
  }

  // Render TV 2: Nghe âm – chọn chữ (HK I Tuần 1–7: chữ cái/âm đơn; HK I Tuần 8–17: nghe tiếng chứa vần đã học; HK II: từ ngữ theo chủ điểm)
  if (gameNumber === 2) {
    const pool = resolvePool(TV2_AUDIO_LETTER_BANK30);
    const q = pool[currentIdx % pool.length];
    const isHk1SyllableMode = Boolean((q as any).isWordOrRhymeMode) && semester !== 'hk2';
    const isWordMode =
      isHk1SyllableMode || q.options.some((opt: string) => opt.length > 3) || semester === 'hk2';
    const distinctIY =
      !isWordMode &&
      q.options.some((o: string) => o.toLowerCase() === 'i') &&
      q.options.some((o: string) => o.toLowerCase() === 'y');
    const distinctGGh =
      !isWordMode &&
      q.options.some((o: string) => o.toLowerCase() === 'g') &&
      q.options.some((o: string) => o.toLowerCase() === 'gh');
    const distinctNgNgh =
      !isWordMode &&
      q.options.some((o: string) => o.toLowerCase() === 'ng') &&
      q.options.some((o: string) => o.toLowerCase() === 'ngh');
    const displayPrompt = 'Nghe và chọn tiếng đúng.';
    const spokenPhoneme = isWordMode
      ? q.soundToSpeak
      : getPhonicsSpeechText(q.correctLetter, {
          mode: 'sound',
          distinctIY,
          distinctGGh,
          distinctNgNgh,
        });

    const playTargetTwice = () => {
      if (isWordMode) {
        sound.speakPhonicsSound(q.correctLetter, {
          overrideSpeechText: q.soundToSpeak,
          repeat: 2,
          pauseMs: 1000,
        });
      } else {
        sound.speakPhonicsSound(q.correctLetter, {
          repeat: 2,
          pauseMs: 1000,
          distinctIY,
          distinctGGh,
          distinctNgNgh,
        });
      }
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
        promptText={displayPrompt}
        onAutoSpeakQuestion={playTargetTwice}
        onReplayQuestion={playTargetTwice}
        instructions={
          isHk1SyllableMode
            ? 'Nghe và chọn tiếng đúng.'
            : isWordMode
            ? 'Nghe và chọn từ đúng.'
            : 'Nghe âm mẫu và chọn chữ đúng.'
        }
        hint={q.hint}
        explanation={
          isHk1SyllableMode
            ? `Đúng rồi! Tiếng vừa đọc là “${q.correctLetter}”!`
            : isWordMode
            ? `Đúng rồi! Ong Vàng đọc là "${q.soundToSpeak}", đáp án chính xác là "${q.correctLetter}"!`
            : `Đúng rồi! Âm mẫu là "${spokenPhoneme}", ghi bằng con chữ ${q.correctLetter.toUpperCase()} (${q.correctLetter})!`
        }
        explanationSpeech={
          isHk1SyllableMode
            ? `Đúng rồi! Tiếng vừa đọc là ${q.correctLetter}!`
            : isWordMode
            ? `Đúng rồi! Ong Vàng đọc là ${q.soundToSpeak}, đáp án chính xác là ${q.correctLetter}!`
            : buildPhonicsLetterExplanationSpeech(q.correctLetter, {
                distinctIY,
                extraNote: 'Con đã nghe và chọn đúng con chữ rồi đấy!',
              })
        }
        hintLevel2="Con hãy bấm nghe lại một lần nữa và quan sát kỹ các đáp án để chọn nhé!"
        onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
        onRestartGame={handleRestart}
        weekFilter={weekFilter}
        onChangeWeek={onChangeWeek}
        onBackToMenu={onBackToMenu}
      >
        {({ handleAnswerSubmit, hasSubmitted, isCorrect }) => (
          <div className="w-full max-w-xl mx-auto space-y-6 text-center">
            <div className="p-6 bg-gradient-to-r from-emerald-50 via-teal-50 to-emerald-50 rounded-3xl border-3 border-emerald-300 flex flex-col items-center gap-3 shadow-inner">
              <span className="text-5xl animate-bounce">🎧</span>
              <button
                type="button"
                onClick={playTargetTwice}
                className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm flex items-center gap-2 shadow-md transition-all active:scale-95 cursor-pointer"
              >
                <Volume2 className="w-5 h-5" />{' '}
                {isHk1SyllableMode
                  ? 'Bấm để nghe tiếng mẫu'
                  : isWordMode
                  ? 'Bấm để nghe từ mẫu'
                  : 'Bấm để nghe âm mẫu'}
              </button>
            </div>

            <div
              className={`grid mx-auto ${
                isHk1SyllableMode
                  ? 'gap-3.5 sm:gap-4 grid-cols-2 max-w-lg sm:max-w-xl'
                  : isWordMode
                  ? 'gap-3 sm:gap-4 grid-cols-2 max-w-lg'
                  : 'gap-3.5 sm:gap-4 grid-cols-2 sm:grid-cols-4 max-w-sm sm:max-w-xl'
              }`}
            >
              {q.options.map((letter) => (
                <button
                  key={letter}
                  type="button"
                  disabled={hasSubmitted}
                  onClick={() => {
                    if (hasSubmitted) return;
                    setSelectedAns(letter);
                    handleAnswerSubmit(letter === q.correctLetter);
                  }}
                  className={`rounded-2xl font-black shadow-md transition-all active:scale-95 btn-game-3d flex items-center justify-center overflow-visible cursor-pointer select-none ${
                    isHk1SyllableMode
                      ? 'min-h-[82px] sm:min-h-[94px] py-3.5 sm:py-4 px-3 text-[34px] sm:text-[40px] md:text-[44px] leading-[1.35] tracking-normal normal-case whitespace-nowrap'
                      : isWordMode
                      ? 'py-4 px-3 text-lg sm:text-xl'
                      : 'min-h-[84px] sm:min-h-[96px] py-3.5 sm:py-4 px-2 text-[42px] sm:text-[48px] md:text-[52px] leading-[1.35] tracking-normal normal-case whitespace-nowrap'
                  } ${
                    selectedAns === letter
                      ? hasSubmitted
                        ? isCorrect
                          ? 'bg-emerald-500 text-white'
                          : 'bg-rose-500 text-white'
                        : 'bg-emerald-300'
                      : 'bg-white border-2 border-emerald-300 text-emerald-950 hover:bg-emerald-50'
                  }`}
                >
                  <span className="inline-block leading-[1.35]">{letter}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </GameContainer>
    );
  }

  // Render TV 3: Ghép chữ với hình ảnh (HK I Tuần 1–7: âm đầu; HK I Tuần 8–17: vần trong tiếng; HK II: từ ngữ theo tranh chủ điểm)
  if (gameNumber === 3) {
    const pool = resolvePool(TV3_MATCH_LETTER_BANK30);
    const q = pool[currentIdx % pool.length];
    const isRhymeMode = (q as any).matchMode === 'rhyme' && semester !== 'hk2';
    const isWordMode = !isRhymeMode && (q.options.some((opt: string) => opt.length > 3) || semester === 'hk2');
    const lowerItemName = q.itemName.toLocaleLowerCase('vi-VN');
    const spokenInit =
      isWordMode || isRhymeMode
        ? q.correctLetter
        : getPhonicsSpeechText(q.correctLetter, { mode: 'sound' });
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
        instructions={
          isWordMode
            ? 'Quan sát hình ảnh và chọn từ ngữ gọi tên đúng với tranh nhé!'
            : isRhymeMode
            ? 'Quan sát hình ảnh và chọn vần có trong tiếng tương ứng nhé!'
            : 'Quan sát hình ảnh và chọn âm đầu của tiếng tương ứng nhé!'
        }
        hint={q.hint}
        explanation={
          isWordMode
            ? `Đúng rồi! Hình ảnh này chính là "${q.itemName}"!`
            : isRhymeMode
            ? `Đúng rồi! Tiếng “${lowerItemName}” có chứa vần “${q.correctLetter}”!`
            : `Đúng rồi! Tiếng “${lowerItemName}” bắt đầu bằng âm “${q.correctLetter}”!`
        }
        explanationSpeech={
          isWordMode
            ? `Đúng rồi! Hình ảnh này chính là ${q.itemName}!`
            : isRhymeMode
            ? `Đúng rồi! Tiếng ${lowerItemName} có chứa vần ${q.correctLetter}!`
            : `Đúng rồi! Tiếng ${lowerItemName} bắt đầu bằng âm ${spokenInit}!`
        }
        hintLevel2={
          isWordMode
            ? 'Con hãy quan sát kỹ hình ảnh và đọc nhẩm từng từ để chọn từ đúng nhé!'
            : isRhymeMode
            ? `Con hãy đọc chậm tiếng “${lowerItemName}” và chú ý phần vần đứng sau âm đầu nhé!`
            : `Con hãy đọc to tiếng “${lowerItemName}” để nghe rõ âm đầu nhé!`
        }
        hintLevel2Speech={
          isWordMode
            ? undefined
            : isRhymeMode
            ? `Con hãy đọc chậm tiếng ${lowerItemName} và chú ý phần vần đứng sau âm đầu nhé!`
            : `Con hãy đọc to tiếng ${lowerItemName} để nghe rõ âm đầu nhé!`
        }
        onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
        onRestartGame={handleRestart}
        weekFilter={weekFilter}
        onChangeWeek={onChangeWeek}
        onBackToMenu={onBackToMenu}
      >
        {({ handleAnswerSubmit, hasSubmitted, isCorrect }) => (
          <div className="w-full max-w-2xl mx-auto space-y-6 text-center">
            <div
              className={`bg-gradient-to-b from-amber-50 to-emerald-50 rounded-3xl border-3 border-emerald-300 shadow-inner flex flex-col items-center justify-center ${
                isWordMode ? 'p-6 gap-2' : 'p-6 sm:p-8 gap-3 sm:gap-4'
              }`}
            >
              <span
                className={`animate-float select-none ${
                  isWordMode
                    ? 'text-7xl'
                    : 'text-[88px] sm:text-[108px] md:text-[120px] leading-none'
                }`}
              >
                {q.imageEmoji}
              </span>
              {(!isWordMode || hasSubmitted) && (
                <span
                  className={
                    isWordMode
                      ? 'text-base font-bold text-slate-800'
                      : 'text-[28px] sm:text-[34px] md:text-[38px] font-black text-emerald-950 leading-[1.3] tracking-normal normal-case px-5 py-1.5 rounded-2xl bg-white/85 border border-emerald-200/90 shadow-sm'
                  }
                >
                  {q.itemName}
                </span>
              )}
            </div>

            <div
              className={`grid mx-auto ${
                isWordMode
                  ? 'gap-3 grid-cols-2 max-w-lg'
                  : isRhymeMode
                  ? 'gap-3.5 sm:gap-4 grid-cols-2 sm:grid-cols-4 max-w-md sm:max-w-2xl'
                  : 'gap-3.5 sm:gap-4 grid-cols-2 sm:grid-cols-4 max-w-sm sm:max-w-2xl'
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
                    handleAnswerSubmit(opt === q.correctLetter);
                  }}
                  className={`rounded-2xl font-black shadow-md transition-all active:scale-95 btn-game-3d flex items-center justify-center overflow-visible cursor-pointer select-none ${
                    isWordMode
                      ? 'py-4 px-3 text-lg sm:text-xl'
                      : isRhymeMode
                      ? 'min-h-[84px] sm:min-h-[96px] py-3.5 sm:py-4 px-2.5 text-[34px] sm:text-[40px] md:text-[44px] leading-[1.35] tracking-normal normal-case whitespace-nowrap'
                      : 'min-h-[84px] sm:min-h-[96px] py-3.5 sm:py-4 px-2 text-[42px] sm:text-[48px] md:text-[52px] leading-[1.35] tracking-normal normal-case whitespace-nowrap'
                  } ${
                    selectedAns === opt
                      ? hasSubmitted
                        ? isCorrect
                          ? 'bg-emerald-500 text-white'
                          : 'bg-rose-500 text-white'
                        : 'bg-emerald-300'
                      : 'bg-white border-2 border-emerald-300 text-emerald-950 hover:bg-emerald-50'
                  }`}
                >
                  <span className={isWordMode ? undefined : 'inline-block leading-[1.35]'}>{opt}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </GameContainer>
    );
  }

  // Render TV 5: Tìm vần phù hợp
  if (gameNumber === 5) {
    const activeQuestions: typeof TV5_FIND_RHYME_BANK30 =
      activeAssignment && assignedFindRhymeQuestions.length > 0
        ? assignedFindRhymeQuestions
        : freePlayPool.length > 0
        ? (freePlayPool as typeof TV5_FIND_RHYME_BANK30)
        : TV5_FIND_RHYME_BANK30;
    const q = activeQuestions[currentIdx % activeQuestions.length];
    const rhymeGuide = buildFindRhymeExplanation(q.incompleteWord, q.correctRhyme);
    const hintText = (q.hint || q.meaning || 'Con hãy quan sát tranh và đọc thử từng vần nhé!').trim();
    const maxRhymeLen = Math.max(...q.options.map((r) => r.trim().length), 2);
    const rhymeBtnSizeClass =
      maxRhymeLen >= 4
        ? 'text-[32px] sm:text-[40px] md:text-[44px]'
        : maxRhymeLen === 3
          ? 'text-[38px] sm:text-[46px] md:text-[50px]'
          : 'text-[42px] sm:text-[50px] md:text-[54px]';

    const dotIdx = q.incompleteWord.indexOf('...');
    const beforeDots = dotIdx >= 0 ? q.incompleteWord.slice(0, dotIdx) : q.incompleteWord;
    const afterDots = dotIdx >= 0 ? q.incompleteWord.slice(dotIdx + 3) : '';

    return (
      <GameContainer
        game={game}
        student={student}
        mode={mode}
        level={level}
        semester={semester}
        assignment={activeAssignment}
        totalQuestions={activeQuestions.length}
        currentQuestionIndex={currentIdx}
        activeQuestion={q}
        promptText={q.prompt}
        speechText="Quan sát tranh và chọn vần phù hợp điền vào chỗ chấm."
        instructions="Quan sát tranh và chọn vần phù hợp điền vào chỗ chấm nhé!"
        hint={hintText}
        hintSpeech={hintText}
        explanation={rhymeGuide.display}
        explanationSpeech={rhymeGuide.speech}
        hideDefaultHintBanner={true}
        largeFeedbackText={true}
        onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
        onRestartGame={handleRestart}
        weekFilter={weekFilter}
        onChangeWeek={onChangeWeek}
        onBackToMenu={onBackToMenu}
      >
        {({ handleAnswerSubmit, hasSubmitted, isCorrect, showHint }) => (
          <div className="w-full max-w-3xl mx-auto space-y-5 sm:space-y-6 text-center">
            {showHint && !hasSubmitted && (
              <div className="p-4 sm:p-5 bg-amber-50 rounded-2xl border-2 border-amber-300 shadow-xs text-left space-y-2 animate-fade-in">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm sm:text-base font-black text-amber-900 uppercase tracking-wide">
                    💡 Gợi ý:
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      sound.stopAll();
                      sound.replaySpeech(hintText);
                    }}
                    className="py-1.5 px-3 rounded-xl bg-amber-200 hover:bg-amber-300 active:scale-95 text-amber-950 font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 transition-all cursor-pointer"
                    title="Nghe lại gợi ý"
                  >
                    <Volume2 className="w-4 h-4 shrink-0" />
                    <span>Nghe gợi ý</span>
                  </button>
                </div>
                <p className="text-lg sm:text-2xl font-extrabold text-slate-800 leading-relaxed">
                  {hintText}
                </p>
              </div>
            )}

            <div className="p-5 sm:p-7 bg-gradient-to-r from-emerald-50 via-teal-50 to-emerald-50 rounded-3xl border-3 border-emerald-300 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 shadow-inner">
              <span
                className="text-[84px] sm:text-[104px] leading-none select-none shrink-0"
                aria-hidden="true"
              >
                {q.imageEmoji}
              </span>
              <div className="text-center sm:text-left">
                {hasSubmitted && isCorrect ? (
                  <span className="text-[40px] sm:text-[52px] md:text-[56px] font-black text-emerald-950 leading-[1.3] tracking-normal block">
                    {beforeDots}
                    <span className="text-emerald-600 underline decoration-emerald-400 decoration-4 underline-offset-4">
                      {q.correctRhyme}
                    </span>
                    {afterDots}
                  </span>
                ) : (
                  <span className="text-[40px] sm:text-[52px] md:text-[56px] font-black text-emerald-950 leading-[1.3] tracking-normal block">
                    {beforeDots}
                    <span className="text-amber-600">...</span>
                    {afterDots}
                  </span>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4 max-w-md sm:max-w-3xl mx-auto">
              {q.options.map((rhyme) => (
                <button
                  key={rhyme}
                  type="button"
                  disabled={hasSubmitted}
                  onClick={() => {
                    if (hasSubmitted) return;
                    setSelectedAns(rhyme);
                    handleAnswerSubmit(rhyme === q.correctRhyme);
                  }}
                  className={`min-h-[84px] sm:min-h-[104px] py-3.5 sm:py-4 px-2 sm:px-3 rounded-2xl font-black leading-[1.35] tracking-normal whitespace-nowrap overflow-visible flex items-center justify-center shadow-md transition-all active:scale-95 btn-game-3d cursor-pointer select-none ${rhymeBtnSizeClass} ${
                    selectedAns === rhyme
                      ? hasSubmitted
                        ? isCorrect
                          ? 'bg-emerald-500 text-white'
                          : 'bg-rose-500 text-white'
                        : 'bg-emerald-300'
                      : 'bg-white border-2 border-emerald-300 text-emerald-950 hover:bg-emerald-50'
                  }`}
                >
                  <span className="inline-block leading-[1.35]">{rhyme}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </GameContainer>
    );
  }

  // Render TV 9: Bắt lỗi chính tả
  if (gameNumber === 9) {
    const pool = resolvePool(TV9_SPELLING_BANK30);
    const q = pool[currentIdx % pool.length];
    const cleanRule = (q.ruleExplanation || q.hint || '').trim().replace(/[.!?]+$/, '');
    const hintText = (q.hint || cleanRule).trim();
    const hintSpeechText = formatSpellingRuleForSpeech(hintText);
    const explanationText = `Từ viết đúng chính tả là “${q.correctWord}”. Quy tắc: ${cleanRule}.`;
    const explanationSpeechText = formatSpellingRuleForSpeech(explanationText);
    const hasLongOption = q.options.some((w) => w.trim().length > 11);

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
        instructions="Bé hãy nhớ lại các quy tắc chính tả và chọn từ viết đúng nhé!"
        hint={hintText}
        hintSpeech={hintSpeechText}
        explanation={explanationText}
        explanationSpeech={explanationSpeechText}
        hideDefaultHintBanner={true}
        largeFeedbackText={true}
        onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
        onRestartGame={handleRestart}
        weekFilter={weekFilter}
        onChangeWeek={onChangeWeek}
        onBackToMenu={onBackToMenu}
      >
        {({ handleAnswerSubmit, hasSubmitted, isCorrect, showHint }) => (
          <div className="w-full max-w-3xl mx-auto space-y-5 sm:space-y-6 text-center">
            {showHint && !hasSubmitted && (
              <div className="p-4 sm:p-5 bg-amber-50 rounded-2xl border-2 border-amber-300 shadow-xs text-left space-y-2 animate-fade-in">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm sm:text-base font-black text-amber-900 uppercase tracking-wide">
                    💡 Quy tắc gợi nhớ:
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      sound.stopAll();
                      sound.replaySpeech(hintSpeechText);
                    }}
                    className="py-1.5 px-3 rounded-xl bg-amber-200 hover:bg-amber-300 active:scale-95 text-amber-950 font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 transition-all cursor-pointer"
                    title="Nghe lại quy tắc gợi nhớ"
                  >
                    <Volume2 className="w-4 h-4 shrink-0" />
                    <span>Nghe gợi ý</span>
                  </button>
                </div>
                <p className="text-lg sm:text-2xl font-extrabold text-slate-800 leading-relaxed">
                  {hintText}
                </p>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 max-w-2xl mx-auto">
              {q.options.map((word) => (
                <button
                  key={word}
                  type="button"
                  disabled={hasSubmitted}
                  onClick={() => {
                    if (hasSubmitted) return;
                    setSelectedAns(word);
                    handleAnswerSubmit(word === q.correctWord);
                  }}
                  className={`min-h-[76px] sm:min-h-[92px] py-4 sm:py-5 px-4 sm:px-6 rounded-2xl font-black leading-[1.35] tracking-normal break-words overflow-visible flex items-center justify-center text-center shadow-md transition-all active:scale-95 btn-game-3d cursor-pointer select-none ${
                    hasLongOption
                      ? 'text-[28px] sm:text-[34px] md:text-[36px]'
                      : 'text-[32px] sm:text-[38px] md:text-[42px]'
                  } ${
                    selectedAns === word
                      ? hasSubmitted
                        ? isCorrect
                          ? 'bg-emerald-500 text-white'
                          : 'bg-rose-500 text-white'
                        : 'bg-emerald-300'
                      : 'bg-white border-2 border-emerald-300 text-emerald-950 hover:bg-emerald-50'
                  }`}
                >
                  <span className="inline-block leading-[1.35]">{word}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </GameContainer>
    );
  }

  // Render TV 13: Điền từ vào câu
  if (gameNumber === 13) {
    const pool = resolvePool(TV13_FILL_SENTENCE_BANK30);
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
        instructions="Chọn từ ngữ thích hợp điền vào dấu chấm để tạo câu hoàn chỉnh nhé!"
        hint={q.hint}
        explanation={`Đúng rồi! Điền từ "${q.correctWord}" giúp câu văn hoàn chỉnh và có nghĩa rõ ràng!`}
        hintLevel2="Con hãy đọc nhẩm cả câu văn sau khi ghép từ vào xem câu đã trôi chảy và có nghĩa chưa nhé!"
        onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
        onRestartGame={handleRestart}
        weekFilter={weekFilter}
        onChangeWeek={onChangeWeek}
        onBackToMenu={onBackToMenu}
      >
        {({ handleAnswerSubmit, hasSubmitted, isCorrect }) => (
          <div className="w-full max-w-xl mx-auto space-y-6 text-center">
            <div className="p-6 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-3xl border-3 border-emerald-300 shadow-inner">
              <p className="text-xl sm:text-2xl font-black text-slate-800 leading-relaxed">
                {q.incompleteSentence.replace('...', selectedAns ? `[ ${selectedAns} ]` : '[ ... ]')}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-md mx-auto">
              {q.options.map((word) => (
                <button
                  key={word}
                  type="button"
                  disabled={hasSubmitted}
                  onClick={() => {
                    if (hasSubmitted) return;
                    setSelectedAns(word);
                    handleAnswerSubmit(word === q.correctWord);
                  }}
                  className={`py-3.5 px-3 rounded-2xl font-bold text-base shadow-md transition-all active:scale-95 btn-game-3d ${
                    selectedAns === word
                      ? hasSubmitted
                        ? isCorrect
                          ? 'bg-emerald-500 text-white'
                          : 'bg-rose-500 text-white'
                        : 'bg-emerald-300'
                      : 'bg-white border-2 border-emerald-300 text-emerald-950 hover:bg-emerald-50'
                  }`}
                >
                  {word}
                </button>
              ))}
            </div>
          </div>
        )}
      </GameContainer>
    );
  }

  // Render TV 14: Xếp từ thành câu
  if (gameNumber === 14) {
    const pool = resolvePool(TV14_ARRANGE_SENTENCE_BANK30);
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
        instructions="Chạm vào từng từ ngữ theo thứ tự đúng để tạo thành câu hoàn chỉnh nhé!"
        hint={q.hint}
        explanation={`Đúng rồi! Câu văn hoàn chỉnh là: "${q.correctSentence}"!`}
        hintLevel2="Chủ ngữ đứng ở đầu câu, tiếp theo là từ chỉ hoạt động hoặc đặc điểm, con thử lại nhé!"
        onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
        onRestartGame={handleRestart}
        weekFilter={weekFilter}
        onChangeWeek={onChangeWeek}
        onBackToMenu={onBackToMenu}
      >
        {({ handleAnswerSubmit, hasSubmitted }) => (
          <div className="w-full max-w-xl mx-auto space-y-6 text-center">
            {/* Output Sentence Line */}
            <div className="p-6 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-3xl border-3 border-dashed border-emerald-300 shadow-inner min-h-[80px] flex items-center justify-center gap-2 flex-wrap">
              {selectedWordIndices.length === 0 ? (
                <span className="text-xs text-slate-400 italic">Chạm vào các từ bên dưới để ghép câu...</span>
              ) : (
                selectedWordIndices.map((wordIdx, i) => (
                  <span
                    key={`${wordIdx}-${i}`}
                    className="px-4 py-2 bg-emerald-500 text-white font-black text-lg sm:text-xl rounded-2xl shadow animate-bounce"
                  >
                    {q.scrambledWords[wordIdx]}
                  </span>
                ))
              )}
            </div>

            {/* Word Tiles */}
            <div className="flex flex-wrap items-center justify-center gap-3">
              {q.scrambledWords.map((w, idx) => {
                const isPicked = selectedWordIndices.includes(idx);
                return (
                  <button
                    key={`${w}-${idx}`}
                    type="button"
                    disabled={isPicked || hasSubmitted}
                    onClick={() => {
                      sound.playPop();
                      const nextIndices = [...selectedWordIndices, idx];
                      setSelectedWordIndices(nextIndices);
                      if (nextIndices.length === q.scrambledWords.length) {
                        const built = nextIndices.map((i) => q.scrambledWords[i]).join(' ');
                        handleAnswerSubmit(built === q.correctSentence);
                      }
                    }}
                    className={`py-3 px-5 rounded-2xl font-black text-lg sm:text-xl shadow transition-all active:scale-95 ${
                      isPicked
                        ? 'bg-slate-200 text-slate-400 border border-slate-300'
                        : 'bg-white border-2 border-emerald-300 text-emerald-950 hover:bg-emerald-100 btn-game-3d'
                    }`}
                  >
                    {w}
                  </button>
                );
              })}
            </div>

            {!hasSubmitted && selectedWordIndices.length > 0 && (
              <button
                type="button"
                onClick={() => setSelectedWordIndices([])}
                className="text-xs text-emerald-800 font-bold underline"
              >
                Xếp lại từ đầu
              </button>
            )}
          </div>
        )}
      </GameContainer>
    );
  }

  // Render TV 17: Thám tử đọc hiểu
  if (gameNumber === 17) {
    const pool = resolvePool(TV17_READING_BANK30);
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
        instructions="Bé hãy đọc kỹ đoạn văn ngắn dưới đây và trả lời câu hỏi nhé!"
        hint={q.hint}
        explanation={`Đúng rồi! Đáp án "${q.correctAnswer}" hoàn toàn chính xác theo chi tiết bài đọc!`}
        hintLevel2="Con hãy đọc lại câu văn trong đoạn trích để tìm chi tiết nhắc đến câu hỏi nhé!"
        onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
        onRestartGame={handleRestart}
        weekFilter={weekFilter}
        onChangeWeek={onChangeWeek}
        onBackToMenu={onBackToMenu}
      >
        {({ handleAnswerSubmit, hasSubmitted, isCorrect }) => (
          <div className="w-full max-w-xl mx-auto space-y-6 text-center">
            {/* Passage Text */}
            <div className="p-6 bg-gradient-to-r from-amber-50 to-orange-50 rounded-3xl border-3 border-amber-300 shadow-md text-left space-y-2">
              <span className="text-xs font-bold text-amber-900 uppercase">📖 ĐOẠN VĂN ĐỌC HIỂU:</span>
              <p className="text-base sm:text-lg font-bold text-slate-800 leading-relaxed indent-4">
                "{q.passageText}"
              </p>
            </div>

            {/* Question */}
            <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-sm">
              <p className="text-sm font-black text-rose-700">❓ {q.questionText}</p>
            </div>

            <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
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
                  className={`py-3.5 px-4 rounded-2xl font-bold text-sm sm:text-base shadow-md transition-all active:scale-95 btn-game-3d ${
                    selectedAns === opt
                      ? hasSubmitted
                        ? isCorrect
                          ? 'bg-emerald-500 text-white'
                          : 'bg-rose-500 text-white'
                        : 'bg-amber-300 text-amber-950'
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

  // Render TV 6: Chọn tiếng có vần đã học
  if (gameNumber === 6) {
    const pool = resolvePool(TV6_RHYME_CHOICE_BANK30);
    const q = pool[currentIdx % pool.length];
    const displayTargetRhyme = (q.targetRhyme || '').normalize('NFC').toLocaleLowerCase('vi-VN');
    const hasLongOption = q.options.some((opt) => opt.trim().length > 12);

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
        instructions="Bé hãy tìm từ chứa vần đã học theo yêu cầu nhé!"
        hint={q.hint}
        explanation={`Đúng rồi! Từ "${q.correctAnswer}" chứa đúng vần "${displayTargetRhyme}"!`}
        hintLevel2="Con hãy đọc thầm từng từ và quan sát kỹ các chữ cái tạo nên vần nhé!"
        onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
        onRestartGame={handleRestart}
        weekFilter={weekFilter}
        onChangeWeek={onChangeWeek}
        onBackToMenu={onBackToMenu}
      >
        {({ handleAnswerSubmit, hasSubmitted, isCorrect }) => (
          <div className="w-full max-w-3xl mx-auto space-y-5 sm:space-y-6 text-center">
            <div className="p-4 sm:p-5 bg-emerald-100 rounded-2xl border border-emerald-300 max-w-xl mx-auto">
              <span className="text-xs sm:text-sm font-bold text-emerald-900 uppercase">
                VẦN CẦN TÌM:
              </span>
              <p className="text-[40px] sm:text-[50px] md:text-[54px] font-black text-emerald-700 normal-case leading-[1.3] tracking-normal mt-1 overflow-visible">
                {displayTargetRhyme}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 max-w-2xl mx-auto">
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
                  className={`min-h-[72px] sm:min-h-[88px] py-3.5 sm:py-4 px-4 sm:px-6 rounded-2xl font-black leading-[1.35] tracking-normal break-words overflow-visible flex items-center justify-center text-center shadow-md transition-all active:scale-95 btn-game-3d cursor-pointer select-none ${
                    hasLongOption
                      ? 'text-[28px] sm:text-[34px] md:text-[36px]'
                      : 'text-[30px] sm:text-[36px] md:text-[38px]'
                  } ${
                    selectedAns === opt
                      ? hasSubmitted
                        ? isCorrect
                          ? 'bg-emerald-500 text-white'
                          : 'bg-rose-500 text-white'
                        : 'bg-emerald-300'
                      : 'bg-white border-2 border-emerald-300 text-emerald-950 hover:bg-emerald-50'
                  }`}
                >
                  <span className="inline-block leading-[1.35]">{opt}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </GameContainer>
    );
  }

  // Render TV 7: Dấu thanh kỳ diệu
  if (gameNumber === 7) {
    const pool = resolvePool(TV7_TONE_BANK30);
    const q = pool[currentIdx % pool.length];
    const toneExpl = buildToneExplanation(q.baseWord, q.correctAnswer);
    const normalizedPrompt = (q.prompt || '').normalize('NFC').trim();
    const normalizedMeaning = (q.targetMeaning || '').normalize('NFC').trim();
    const promptIncludesMeaning =
      Boolean(normalizedMeaning) &&
      (normalizedPrompt
        .toLocaleLowerCase('vi-VN')
        .includes(normalizedMeaning.toLocaleLowerCase('vi-VN')) ||
        /để được tiếng chỉ/i.test(normalizedPrompt));

    // Giọng đọc đầy đủ cả yêu cầu và nội dung mô tả ý nghĩa, có ngắt nghỉ tự nhiên cho học sinh lớp 1
    const rawQuestionSpeech = promptIncludesMeaning
      ? normalizedPrompt.replace(
          /(tiếng\s+[“"][^”"]+[”"])\s+(để\s+được\s+tiếng\s+chỉ)/iu,
          '$1, $2'
        )
      : normalizedMeaning
        ? `${normalizedPrompt.replace(/[:.\s]+$/, '')}. ${normalizedMeaning}.`
        : normalizedPrompt;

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
        speechText={rawQuestionSpeech}
        instructions="Chọn dấu thanh thích hợp để tạo thành tiếng đúng nhé!"
        hint={q.hint}
        explanation={toneExpl.display}
        explanationSpeech={toneExpl.speech}
        hintLevel2="Con hãy thử lần lượt dấu sắc, dấu huyền, dấu hỏi, dấu ngã, dấu nặng để tìm tiếng đúng nhé!"
        onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
        onRestartGame={handleRestart}
        weekFilter={weekFilter}
        onChangeWeek={onChangeWeek}
        onBackToMenu={onBackToMenu}
      >
        {({ handleAnswerSubmit, hasSubmitted, isCorrect }) => (
          <div className="w-full max-w-2xl mx-auto space-y-6 text-center">
            <div className="p-6 sm:p-8 bg-gradient-to-r from-pink-50 to-emerald-50 rounded-3xl border-3 border-emerald-300 shadow-inner flex flex-col items-center justify-center">
              <span className="text-sm sm:text-base font-extrabold text-emerald-800 tracking-normal">
                Tiếng chưa có dấu thanh
              </span>
              <p className="text-[44px] sm:text-[52px] md:text-[56px] font-black text-rose-600 leading-[1.3] tracking-normal normal-case mt-2 select-none">
                {q.baseWord}
              </p>
              {!promptIncludesMeaning && normalizedMeaning && (
                <p className="text-base sm:text-lg font-bold text-slate-700 mt-2.5 leading-relaxed">
                  💡 Gợi ý: {q.targetMeaning}
                </p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3.5 sm:gap-4 max-w-md sm:max-w-2xl mx-auto">
              {q.options.map((opt) => {
                const parsed = parseToneOption(opt);
                const isLongWord = parsed.word.length >= 5;
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={hasSubmitted}
                    aria-label={parsed.toneLabel ? `${parsed.word}, ${parsed.toneLabel}` : parsed.word}
                    onClick={() => {
                      if (hasSubmitted) return;
                      setSelectedAns(opt);
                      handleAnswerSubmit(opt === q.correctAnswer);
                    }}
                    className={`min-h-[84px] sm:min-h-[96px] py-3 sm:py-4 px-3 sm:px-4 rounded-2xl font-black shadow-md transition-all active:scale-95 btn-game-3d flex items-center justify-center gap-1.5 sm:gap-2 overflow-visible cursor-pointer select-none whitespace-nowrap normal-case tracking-normal ${
                      selectedAns === opt
                        ? hasSubmitted
                          ? isCorrect
                            ? 'bg-emerald-500 text-white'
                            : 'bg-rose-500 text-white'
                          : 'bg-emerald-300'
                        : 'bg-white border-2 border-emerald-300 text-emerald-950 hover:bg-emerald-50'
                    }`}
                  >
                    <span
                      className={`inline-block leading-[1.35] ${
                        isLongWord
                          ? 'text-[32px] sm:text-[40px] md:text-[44px]'
                          : 'text-[36px] sm:text-[42px] md:text-[46px]'
                      }`}
                    >
                      {parsed.word}
                    </span>
                    {parsed.toneKey && (
                      <span
                        className="inline-flex items-center gap-0.5 text-[24px] sm:text-[28px] md:text-[32px] font-bold opacity-85 leading-none shrink-0"
                        aria-hidden="true"
                      >
                        <span>(</span>
                        <ToneMarkSvg
                          tone={parsed.toneKey}
                          className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8"
                        />
                        <span>)</span>
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </GameContainer>
    );
  }

  // Render TV 8: Bé vui ghép tiếng
  if (gameNumber === 8) {
    const pool = resolvePool(TV8_SPELLING_MACHINE_BANK30);
    const q = pool[currentIdx % pool.length];
    const toneKey = normalizeToneName(q.tone);
    const spokenInit = getPhonicsSpeechText(q.firstSound, { mode: 'sound' });
    const spokenTone = getToneSpokenLabel(toneKey);
    const promptDisplay = 'Bé hãy ghép các âm và dấu thanh để tạo thành tiếng đúng nhé!';
    const promptSpeech =
      toneKey === 'ngang'
        ? `${promptDisplay} Âm đầu ${spokenInit}, vần ${q.rhyme}, không dấu.`
        : `${promptDisplay} Âm đầu ${spokenInit}, vần ${q.rhyme}, ${spokenTone}.`;
    const hintDisplay =
      toneKey === 'ngang'
        ? `Con hãy quan sát kỹ và ghép âm đầu “${q.firstSound}” với vần “${q.rhyme}”, không thêm dấu thanh để tìm tiếng đúng nhé!`
        : `Con hãy quan sát kỹ và ghép âm đầu “${q.firstSound}” với vần “${q.rhyme}”, rồi thêm ${spokenTone} để tìm tiếng đúng nhé!`;
    const hintSpeech =
      toneKey === 'ngang'
        ? `Con hãy quan sát kỹ và ghép âm đầu ${spokenInit} với vần ${q.rhyme}, không thêm dấu thanh để tìm tiếng đúng nhé!`
        : `Con hãy quan sát kỹ và ghép âm đầu ${spokenInit} với vần ${q.rhyme}, rồi thêm ${spokenTone} để tìm tiếng đúng nhé!`;
    const spellingGuide = buildSyllableSpellingGuide(q.firstSound, q.rhyme, toneKey, q.result);
    const hasLongWordOption = q.options.some((opt) => opt.trim().length >= 5);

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
        promptText={promptDisplay}
        speechText={promptSpeech}
        instructions={promptDisplay}
        hint={hintDisplay}
        hintSpeech={hintSpeech}
        explanation={spellingGuide.display}
        explanationSpeech={spellingGuide.speech}
        hideDefaultHintBanner={true}
        largeFeedbackText={true}
        onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
        onRestartGame={handleRestart}
        weekFilter={weekFilter}
        onChangeWeek={onChangeWeek}
        onBackToMenu={onBackToMenu}
      >
        {({ handleAnswerSubmit, hasSubmitted, isCorrect, showHint }) => (
          <div className="w-full max-w-3xl mx-auto space-y-5 sm:space-y-6 text-center">
            {showHint && !hasSubmitted && (
              <div className="p-4 sm:p-5 bg-amber-50 rounded-2xl border-2 border-amber-300 shadow-xs text-left space-y-2 animate-fade-in">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm sm:text-base font-black text-amber-900 uppercase tracking-wide">
                    💡 Gợi ý:
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      sound.stopAll();
                      sound.replaySpeech(hintSpeech);
                    }}
                    className="py-1.5 px-3 rounded-xl bg-amber-200 hover:bg-amber-300 active:scale-95 text-amber-950 font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 transition-all cursor-pointer"
                    title="Nghe lại gợi ý"
                  >
                    <Volume2 className="w-4 h-4 shrink-0" />
                    <span>Nghe gợi ý</span>
                  </button>
                </div>
                <p className="text-lg sm:text-2xl font-extrabold text-slate-800 leading-relaxed">
                  {hintDisplay}
                </p>
              </div>
            )}

            {/* Khung ghép tiếng trực quan: Âm đầu + Vần + Kí hiệu dấu thanh -> Ô kết quả */}
            <div className="p-4 sm:p-6 bg-gradient-to-r from-amber-50 via-teal-50 to-emerald-50 rounded-3xl border-3 border-emerald-300 shadow-inner flex flex-wrap items-center justify-center gap-2.5 sm:gap-4">
              {/* Ô Âm đầu */}
              <div className="flex flex-col items-center gap-1">
                <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-wide text-emerald-800">
                  Âm đầu
                </span>
                <div className="min-w-[70px] sm:min-w-[88px] min-h-[72px] sm:min-h-[88px] px-3.5 sm:px-5 py-2 bg-white rounded-2xl border-2 border-emerald-200 shadow-sm flex items-center justify-center overflow-visible">
                  <span className="text-[34px] sm:text-[44px] md:text-[46px] font-black text-emerald-700 leading-[1.3] normal-case">
                    {q.firstSound}
                  </span>
                </div>
              </div>

              <span className="text-2xl sm:text-3xl font-black text-emerald-400 mt-4 select-none" aria-hidden="true">
                +
              </span>

              {/* Ô Vần */}
              <div className="flex flex-col items-center gap-1">
                <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-wide text-teal-800">
                  Vần
                </span>
                <div className="min-w-[76px] sm:min-w-[96px] min-h-[72px] sm:min-h-[88px] px-3.5 sm:px-5 py-2 bg-white rounded-2xl border-2 border-teal-200 shadow-sm flex items-center justify-center overflow-visible">
                  <span className="text-[34px] sm:text-[42px] md:text-[46px] font-black text-teal-700 leading-[1.3] normal-case">
                    {q.rhyme}
                  </span>
                </div>
              </div>

              <span className="text-2xl sm:text-3xl font-black text-emerald-400 mt-4 select-none" aria-hidden="true">
                +
              </span>

              {/* Ô Dấu thanh (kí hiệu trực quan chuẩn SGK) */}
              <div className="flex flex-col items-center gap-1">
                <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-wide text-pink-800">
                  Thanh
                </span>
                <div
                  aria-label={spokenTone}
                  className="min-w-[72px] sm:min-w-[92px] min-h-[72px] sm:min-h-[88px] px-3 sm:px-4 py-2 bg-white rounded-2xl border-2 border-pink-200 shadow-sm flex items-center justify-center overflow-visible"
                >
                  {toneKey === 'ngang' ? (
                    <span className="text-sm sm:text-base font-black text-slate-600 leading-tight whitespace-nowrap">
                      Không dấu
                    </span>
                  ) : (
                    <ToneMarkSvg
                      tone={toneKey}
                      className="w-10 h-10 sm:w-12 sm:h-12 text-pink-600 shrink-0"
                    />
                  )}
                </div>
              </div>

              {/* Mũi tên ghép tiếng thay cho dấu bằng */}
              <ArrowRight
                className="w-7 h-7 sm:w-9 sm:h-9 text-emerald-600 mt-4 shrink-0 stroke-[3]"
                aria-hidden="true"
              />

              {/* Ô Kết quả: luôn hiển thị ? trước khi học sinh chọn đúng */}
              <div className="flex flex-col items-center gap-1">
                <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-wide text-emerald-900">
                  Tiếng ghép
                </span>
                <div
                  className={`min-w-[88px] sm:min-w-[116px] min-h-[72px] sm:min-h-[88px] px-4 sm:px-5 py-2 rounded-2xl border-2 flex items-center justify-center gap-2.5 transition-all overflow-visible ${
                    hasSubmitted && isCorrect
                      ? 'bg-emerald-500 border-emerald-600 text-white shadow-md scale-105'
                      : 'bg-emerald-100 border-dashed border-emerald-500 text-emerald-950 shadow-inner'
                  }`}
                >
                  {hasSubmitted && isCorrect ? (
                    <>
                      <span className="text-[36px] sm:text-[44px] md:text-[46px] font-black leading-[1.3] normal-case">
                        {q.result}
                      </span>
                      {'imageEmoji' in q && q.imageEmoji && (
                        <span
                          className="text-[40px] sm:text-[48px] leading-none select-none shrink-0"
                          aria-hidden="true"
                        >
                          {q.imageEmoji}
                        </span>
                      )}
                    </>
                  ) : (
                    <span className="text-[38px] sm:text-[46px] font-black leading-none select-none">
                      ?
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Các nút chọn đáp án cỡ chữ lớn */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4 max-w-md sm:max-w-3xl mx-auto">
              {q.options.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  disabled={hasSubmitted}
                  onClick={() => {
                    if (hasSubmitted) return;
                    setSelectedAns(opt);
                    handleAnswerSubmit(opt === q.result);
                  }}
                  className={`min-h-[82px] sm:min-h-[98px] py-3.5 sm:py-4 px-2 sm:px-3 rounded-2xl font-black leading-[1.35] tracking-normal whitespace-nowrap overflow-visible flex items-center justify-center shadow-md transition-all active:scale-95 btn-game-3d cursor-pointer select-none ${
                    hasLongWordOption
                      ? 'text-[32px] sm:text-[38px] md:text-[42px]'
                      : 'text-[36px] sm:text-[42px] md:text-[46px]'
                  } ${
                    selectedAns === opt
                      ? hasSubmitted
                        ? isCorrect
                          ? 'bg-emerald-500 text-white'
                          : 'bg-rose-500 text-white'
                        : 'bg-emerald-300'
                      : 'bg-white border-2 border-emerald-300 text-emerald-950 hover:bg-emerald-50'
                  }`}
                >
                  <span className="inline-block leading-[1.35]">{opt}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </GameContainer>
    );
  }

  // Render TV 11: Lật mảnh ghép đoán từ
  if (gameNumber === 11) {
    const pool = resolvePool(TV11_PUZZLE_WORD_BANK30);
    const q = pool[currentIdx % pool.length];
    const openedCount = flippedPuzzleTiles.filter(Boolean).length;
    const allOpened = openedCount === 4;
    const togglePuzzleTile = (idx: number) => {
      sound.playPop();
      setFlippedPuzzleTiles((prev) => prev.map((v, i) => (i === idx ? true : v)));
    };
    const revealAllTiles = () => {
      sound.playPop();
      setFlippedPuzzleTiles([true, true, true, true]);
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
        promptText={q.prompt}
        instructions="Bé hãy chạm lật các mảnh ghép bí ẩn để nhìn bức tranh và đọc gợi ý, rồi đoán từ đúng nhé!"
        hint={q.hint}
        explanation={`Đúng rồi! Mảnh ghép bức tranh chỉ "${q.correctAnswer}"!`}
        hintLevel2="Con hãy chạm lật các mảnh ghép số 1, 2, 3, 4 để nhìn rõ bức tranh và đọc câu gợi ý nhé!"
        onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
        onRestartGame={handleRestart}
        weekFilter={weekFilter}
        onChangeWeek={onChangeWeek}
        onBackToMenu={onBackToMenu}
      >
        {({ handleAnswerSubmit, hasSubmitted, isCorrect }) => (
          <div className="w-full max-w-xl mx-auto space-y-5 text-center">
            <div className="p-5 bg-gradient-to-b from-sky-50 to-emerald-50 rounded-3xl border-3 border-emerald-300 shadow-inner flex flex-col items-center gap-3">
              {/* Khung tranh có 4 mảnh ghép có thể lật mở tương tác */}
              <div className="relative w-40 h-40 sm:w-44 sm:h-44 rounded-3xl bg-white border-3 border-emerald-200 shadow-sm flex items-center justify-center overflow-hidden select-none">
                <span className="text-7xl sm:text-8xl">{q.imageEmoji}</span>
                {!hasSubmitted && !allOpened && (
                  <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 gap-1 p-1">
                    {flippedPuzzleTiles.map((opened, tileIdx) =>
                      opened ? (
                        <div key={tileIdx} className="rounded-xl bg-transparent pointer-events-none" />
                      ) : (
                        <button
                          key={tileIdx}
                          type="button"
                          onClick={() => togglePuzzleTile(tileIdx)}
                          className="rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-black text-xl shadow-md flex flex-col items-center justify-center transition-all active:scale-95 cursor-pointer border-2 border-white/80"
                          title={`Lật mảnh ghép số ${tileIdx + 1}`}
                        >
                          <span>{tileIdx + 1}</span>
                          <span className="text-[10px] font-bold opacity-90">Lật</span>
                        </button>
                      )
                    )}
                  </div>
                )}
              </div>

              {!hasSubmitted && !allOpened && (
                <button
                  type="button"
                  onClick={revealAllTiles}
                  className="px-3.5 py-1.5 rounded-full bg-amber-100 hover:bg-amber-200 text-amber-950 font-bold text-xs border border-amber-300 transition-all cursor-pointer"
                >
                  ✨ Mở nhanh cả 4 mảnh ghép ({openedCount}/4 đã mở)
                </button>
              )}

              <p className="text-sm sm:text-base font-bold text-slate-800 bg-white/80 px-4 py-2 rounded-2xl border border-emerald-200 leading-relaxed">
                💡 “{q.clue}”
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
              {q.options.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  disabled={hasSubmitted}
                  onClick={() => {
                    if (hasSubmitted) return;
                    setFlippedPuzzleTiles([true, true, true, true]);
                    setSelectedAns(opt);
                    handleAnswerSubmit(opt === q.correctAnswer);
                  }}
                  className={`py-4 px-4 rounded-2xl font-black text-base sm:text-lg shadow-md transition-all active:scale-95 btn-game-3d cursor-pointer ${
                    selectedAns === opt
                      ? hasSubmitted
                        ? isCorrect
                          ? 'bg-emerald-500 text-white'
                          : 'bg-rose-500 text-white'
                        : 'bg-emerald-300'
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

  // Render TV 12: Tìm từ theo tranh
  if (gameNumber === 12) {
    const pool = resolvePool(TV12_PICTURE_WORD_BANK30);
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
        instructions="Quan sát bức tranh và chọn từ ngữ gọi tên sự vật chính xác nhất nhé!"
        hint={q.hint}
        explanation={`Đúng rồi! Bức tranh minh họa chính xác từ "${q.correctAnswer}"!`}
        hintLevel2="Con hãy nhìn kỹ bức tranh và đọc các đáp án để chọn từ chỉ đúng sự vật nhé!"
        onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
        onRestartGame={handleRestart}
        weekFilter={weekFilter}
        onChangeWeek={onChangeWeek}
        onBackToMenu={onBackToMenu}
      >
        {({ handleAnswerSubmit, hasSubmitted, isCorrect }) => (
          <div className="w-full max-w-xl mx-auto space-y-6 text-center">
            <div className="p-6 bg-gradient-to-b from-amber-50 to-emerald-50 rounded-3xl border-3 border-emerald-300 shadow-inner flex flex-col items-center">
              <span className="text-7xl">{q.imageEmoji}</span>
            </div>

            <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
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
                  className={`py-4 px-4 rounded-2xl font-black text-lg shadow-md transition-all active:scale-95 btn-game-3d ${
                    selectedAns === opt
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

  // Render TV 15: Luyện đọc câu ngắn
  if (gameNumber === 15) {
    const pool = resolvePool(TV15_READING_SENTENCE_BANK30);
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
        instructions="Bé hãy bấm loa nghe Ong Vàng đọc câu và trả lời câu hỏi nhé!"
        hint={q.hint}
        explanation={`Đúng rồi! Từ "${q.correctAnswer}" là đáp án chính xác trong câu văn!`}
        hintLevel2="Con hãy bấm nghe Ong Vàng đọc lại một lần nữa để nhận ra từ cần tìm nhé!"
        onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
        onRestartGame={handleRestart}
        weekFilter={weekFilter}
        onChangeWeek={onChangeWeek}
        onBackToMenu={onBackToMenu}
      >
        {({ handleAnswerSubmit, hasSubmitted, isCorrect }) => (
          <div className="w-full max-w-xl mx-auto space-y-6 text-center">
            <div className="p-6 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-3xl border-3 border-emerald-300 shadow-inner space-y-3">
              <p className="text-xl sm:text-2xl font-black text-emerald-950 leading-relaxed">
                "{q.sentence}"
              </p>
              <button
                type="button"
                onClick={() =>
                  sound.speakVietnamese(q.sentence, undefined, {
                    skipMathFormatting: true,
                    skipVietnamesePhonicsFormatting: true,
                  })
                }
                className="px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs inline-flex items-center gap-2 shadow cursor-pointer active:scale-95"
              >
                <Volume2 className="w-4 h-4" /> Nghe Ong Vàng đọc mẫu
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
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
                  className={`py-3.5 px-4 rounded-2xl font-bold text-base shadow-md transition-all active:scale-95 btn-game-3d ${
                    selectedAns === opt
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

  // Render TV 16: HK I = Hành trình tìm mật tri thức | HK II = Vượt thử thách Tiếng Việt
  if (gameNumber === 16) {
    const pool = resolvePool(TV16_CHALLENGE_BANK30);
    const q = pool[currentIdx % pool.length];
    const isHk1HoneyQuest = resolvedSemester === 'hk1';

    if (isHk1HoneyQuest) {
      const totalStations = Math.max(1, pool.length);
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
          instructions="Ong Vàng đang bay qua từng bông hoa tìm mật tri thức! Bé hãy vận dụng kiến thức đã học để vượt qua chặng này nhé!"
          hint={q.hint}
          explanation={`Đúng rồi! “${q.correctAnswer}” là đáp án chính xác giúp Ong Vàng thu thêm giọt mật tri thức!`}
          hintLevel2="Bé hãy nghe lại câu hỏi và suy nghĩ kỹ về âm, vần, dấu thanh và chính tả đã học nhé!"
          largeFeedbackText
          onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
          onRestartGame={handleRestart}
          weekFilter={weekFilter}
        onChangeWeek={onChangeWeek}
        onBackToMenu={onBackToMenu}
        >
          {({ handleAnswerSubmit, hasSubmitted, isCorrect }) => (
            <div className="w-full max-w-2xl mx-auto space-y-5 text-center">
              {/* Thanh chặng Hành trình tìm mật tri thức */}
              <div className="p-4 sm:p-5 bg-gradient-to-r from-amber-50 via-yellow-50 to-emerald-50 rounded-3xl border-3 border-amber-300 shadow-inner space-y-3">
                <div className="flex items-center justify-between text-xs sm:text-sm font-black text-amber-900">
                  <span>🐝 Chặng {currentIdx + 1} / {totalStations}</span>
                  <span>🍯 Hành trình tìm mật tri thức</span>
                </div>
                <div className="flex items-center justify-center gap-1.5 sm:gap-2 flex-wrap">
                  {Array.from({ length: totalStations }, (_, idx) => {
                    const reached = idx < currentIdx;
                    const active = idx === currentIdx;
                    return (
                      <div
                        key={idx}
                        className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-sm sm:text-base font-black border-2 transition-all ${
                          reached
                            ? 'bg-amber-400 border-amber-500 text-amber-950 shadow-xs'
                            : active
                            ? 'bg-emerald-500 border-emerald-600 text-white scale-110 shadow-md'
                            : 'bg-white border-amber-200 text-amber-400'
                        }`}
                      >
                        {reached ? '🍯' : active ? '🐝' : '🌸'}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3.5 max-w-xl mx-auto">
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
                    className={`min-h-[82px] py-4 px-5 rounded-2xl font-black text-[28px] sm:text-[36px] leading-[1.35] shadow-md transition-all active:scale-95 cursor-pointer btn-game-3d ${
                      selectedAns === opt
                        ? hasSubmitted
                          ? isCorrect
                            ? 'bg-emerald-500 text-white border-2 border-emerald-600'
                            : 'bg-rose-500 text-white border-2 border-rose-600'
                          : 'bg-amber-300 border-2 border-amber-400'
                        : hasSubmitted && opt === q.correctAnswer
                        ? 'bg-emerald-100 border-3 border-emerald-500 text-emerald-950'
                        : 'bg-white border-2 border-amber-300 text-slate-900 hover:bg-amber-50'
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

    const hasLongOption = q.options.some((opt) => opt.length > 10);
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
        instructions="Thử thách tổng hợp kiến thức Tiếng Việt dành cho bé tự tin tiến bộ!"
        hint={q.hint}
        explanation={`Đúng rồi! "${q.correctAnswer}" là đáp án chính xác cho thử thách Tiếng Việt!`}
        hintLevel2="Con hãy đọc kỹ câu hỏi và suy nghĩ về các bài học đã qua để chọn đáp án phù hợp nhé!"
        onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
        onRestartGame={handleRestart}
        weekFilter={weekFilter}
        onChangeWeek={onChangeWeek}
        onBackToMenu={onBackToMenu}
      >
        {({ handleAnswerSubmit, hasSubmitted, isCorrect }) => (
          <div className="w-full max-w-2xl mx-auto space-y-6 text-center">
            <div className="p-6 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-3xl border-3 border-emerald-300 shadow-lg text-white">
              <span className="text-4xl block mb-2">⭐</span>
              <p className="text-lg sm:text-2xl font-black leading-snug">{q.prompt}</p>
            </div>

            <div
              className={`grid gap-3 mx-auto ${
                hasLongOption
                  ? 'grid-cols-1 sm:grid-cols-2 max-w-xl'
                  : 'grid-cols-2 sm:grid-cols-4 max-w-lg'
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
                  className={`py-4 px-4 rounded-2xl font-black shadow-md transition-all active:scale-95 btn-game-3d cursor-pointer ${
                    hasLongOption ? 'text-base sm:text-lg leading-snug' : 'text-xl'
                  } ${
                    selectedAns === opt
                      ? hasSubmitted
                        ? isCorrect
                          ? 'bg-emerald-500 text-white'
                          : 'bg-rose-500 text-white'
                        : 'bg-emerald-300'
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

  // Render TV 18: Tai nghe tinh tường
  if (gameNumber === 18) {
    const pool = resolvePool(TV18_LISTENING_STORY_BANK30);
    const q = pool[currentIdx % pool.length];
    const playStoryAndQuestion = () => {
      sound.speakVietnamese(`${q.audioText} ${q.question}`, undefined, {
        skipMathFormatting: true,
        skipVietnamesePhonicsFormatting: true,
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
        promptText={q.prompt}
        onAutoSpeakQuestion={playStoryAndQuestion}
        onReplayQuestion={playStoryAndQuestion}
        instructions="Lắng nghe mẩu chuyện ngắn và chọn câu trả lời đúng nhé!"
        hint={q.hint}
        explanation={`Đúng rồi! Chi tiết trong câu chuyện cho biết đáp án chính xác là "${q.correctAnswer}"!`}
        hintLevel2="Con hãy bấm nghe lại mẩu chuyện ngắn của Ong Vàng để tìm câu trả lời nhé!"
        onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
        onRestartGame={handleRestart}
        weekFilter={weekFilter}
        onChangeWeek={onChangeWeek}
        onBackToMenu={onBackToMenu}
      >
        {({ handleAnswerSubmit, hasSubmitted, isCorrect }) => (
          <div className="w-full max-w-xl mx-auto space-y-6 text-center">
            <div className="p-6 bg-gradient-to-r from-teal-50 to-emerald-50 rounded-3xl border-3 border-emerald-300 shadow-inner flex flex-col items-center gap-3">
              <span className="text-5xl animate-bounce">📻</span>
              <button
                type="button"
                onClick={() =>
                  sound.speakVietnamese(q.audioText, undefined, {
                    skipMathFormatting: true,
                    skipVietnamesePhonicsFormatting: true,
                  })
                }
                className="px-6 py-3 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm flex items-center gap-2 shadow transition-all active:scale-95"
              >
                <Volume2 className="w-5 h-5" /> Bấm nghe mẩu chuyện
              </button>
              <p className="text-xs text-slate-500 italic mt-1 font-medium">Bé lắng nghe kỹ giọng đọc của Ong Vàng nhé!</p>
            </div>

            <div className="p-3 bg-white rounded-2xl border border-slate-200 shadow-sm">
              <p className="text-sm font-black text-emerald-800">❓ {q.question}</p>
            </div>

            <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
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
                  className={`py-3.5 px-4 rounded-2xl font-bold text-base shadow-md transition-all active:scale-95 btn-game-3d ${
                    selectedAns === opt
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

  // Render TV 19: Sắp xếp tranh kể chuyện
  if (gameNumber === 19) {
    const pool = resolvePool(TV19_STORY_ORDER_BANK30);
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
        instructions="Quan sát các bước trong câu chuyện và trả lời câu hỏi theo đúng trình tự nhé!"
        hint={q.hint}
        explanation={`Đúng rồi! Bước "${q.correctAnswer}" là đáp án chính xác theo trình tự câu chuyện!`}
        hintLevel2="Con hãy đọc kỹ các bước theo thứ tự diễn ra tự nhiên rồi chọn đáp án phù hợp nhé!"
        onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
        onRestartGame={handleRestart}
        weekFilter={weekFilter}
        onChangeWeek={onChangeWeek}
        onBackToMenu={onBackToMenu}
      >
        {({ handleAnswerSubmit, hasSubmitted, isCorrect }) => (
          <div className="w-full max-w-xl mx-auto space-y-4 sm:space-y-5 text-center">
            <div className="p-4 sm:p-6 bg-gradient-to-r from-emerald-50 via-pink-50 to-emerald-50 rounded-3xl border-3 border-emerald-300 shadow-inner space-y-3">
              <span className="text-xs font-bold text-emerald-800 uppercase block">{q.title}</span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {q.steps.map((st) => (
                  <div key={st.num} className="p-3 bg-white rounded-2xl border shadow-sm flex sm:flex-col items-center gap-2.5 sm:gap-1.5 text-left sm:text-center">
                    <span className="w-7 h-7 rounded-full bg-emerald-500 text-white font-black text-xs flex items-center justify-center shrink-0">
                      {st.num}
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-slate-700 leading-snug">{st.desc}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-md mx-auto">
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
                  className={`py-3.5 px-3 rounded-2xl font-bold text-sm shadow-md transition-all active:scale-95 btn-game-3d ${
                    selectedAns === opt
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

  // Render TV 20: Bưu thiếp yêu thương
  if (gameNumber === 20) {
    const pool = resolvePool(TV20_POSTCARD_BANK30);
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
        instructions="Cùng chú Ong Vàng chọn lời chúc ý nghĩa nhất ghi vào bưu thiếp nhé!"
        hint={q.hint}
        explanation={`Đúng rồi! Lời chúc "${q.correctAnswer}" thể hiện trọn vẹn tình cảm yêu quý và lòng biết ơn!`}
        hintLevel2="Con hãy chọn câu chúc sức khỏe và niềm vui thật ấm áp gửi đến người nhận nhé!"
        onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
        onRestartGame={handleRestart}
        weekFilter={weekFilter}
        onChangeWeek={onChangeWeek}
        onBackToMenu={onBackToMenu}
      >
        {({ handleAnswerSubmit, hasSubmitted, isCorrect }) => (
          <div className="w-full max-w-xl mx-auto space-y-6 text-center">
            {/* Postcard Graphic */}
            <div className="p-6 bg-gradient-to-r from-pink-50 via-amber-50 to-pink-50 rounded-3xl border-4 border-dashed border-pink-300 shadow-md">
              <span className="text-3xl block">💌</span>
              <span className="text-xs font-bold text-pink-700 uppercase mt-1 block">BƯU THIẾP GỬI: {q.receiver}</span>
              <p className="text-sm font-semibold text-slate-600 mt-2">
                {selectedAns ? `"${selectedAns}"` : 'Chọn lời chúc để điền vào bưu thiếp...'}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 max-w-md mx-auto">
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
                  className={`py-3.5 px-4 rounded-2xl font-bold text-sm text-left shadow-md transition-all active:scale-95 btn-game-3d ${
                    selectedAns === opt
                      ? hasSubmitted
                        ? isCorrect
                          ? 'bg-emerald-500 text-white'
                          : 'bg-rose-500 text-white'
                        : 'bg-pink-300 text-pink-950'
                      : 'bg-white border-2 border-pink-200 text-slate-800 hover:bg-pink-50'
                  }`}
                >
                  ❤️ {opt}
                </button>
              ))}
            </div>
          </div>
        )}
      </GameContainer>
    );
  }

  return (
    <div className="text-center p-8 bg-white rounded-3xl border-2 border-emerald-200">
      <h3 className="text-xl font-bold">{game.name}</h3>
      <p className="text-sm text-slate-500 mt-2">Trò chơi đang sẵn sàng cho bé khám phá!</p>
      <button
        onClick={onBackToMenu}
        className="mt-4 px-6 py-2.5 rounded-2xl bg-emerald-500 text-white font-bold"
      >
        Quay lại
      </button>
    </div>
  );
};
