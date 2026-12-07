import React, { useState, useEffect, useRef } from 'react';
import {
  Volume2,
  HelpCircle,
  RotateCcw,
  Home,
  CheckCircle2,
  XCircle,
  Star,
  Award,
  ArrowRight,
  Sparkles,
  Trophy,
  Calendar,
  BookOpen,
  Lightbulb,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import {
  GameMode,
  DifficultyLevel,
  GameDefinition,
  StudentProfile,
  AssignmentItem,
  Semester,
  WeekFilterConfig,
} from '../types';
import { inferPrimarySemesterForGame, getSemesterLabel, getLevelLabel, getGameNameForSemester } from '../data/curriculum';
import { inferSemesterForAssignment } from '../utils/semesterClassifier';
import {
  extractAssignmentWeekScopeLabel,
  getWeekFilterSummaryLabel,
} from '../utils/weekFilter';
import { buildPracticeRoundId } from '../utils/weekProgress';
import { recordVnHk1QuestionOutcome } from '../utils/smartVnHk1Selector';
import { OngVang } from './OngVang';
import { sound } from '../utils/sound';
import {
  isEquivalentToGeneralInstruction,
  shouldSkipRepeatedGenericPrompt,
} from '../utils/gameAudioPolicy';
import {
  getAssignmentsForStudent,
  getAssignmentSubmissions,
  commitCompletedRoundWithOfflineSupport,
  saveInProgressRoundDraft,
  clearInProgressRoundDraft,
} from '../utils/storage';
import { isSubmittedAfterDueDateVietnam } from '../utils/dateFormat';

interface GameContainerProps {
  game: GameDefinition;
  student: StudentProfile | null;
  mode: GameMode;
  level: DifficultyLevel;
  semester?: Semester;
  /** Phạm vi tuần đang luyện tập (dùng cho Tiếng Việt – Học kì I) */
  weekFilter?: WeekFilterConfig | null;
  assignment?: AssignmentItem | null;
  totalQuestions: number;
  currentQuestionIndex: number;
  /** Siêu dữ liệu câu hỏi đang hiển thị (dùng cho chọn câu hỏi thông minh Tiếng Việt HK I) */
  activeQuestion?: { id?: string; week?: number; [key: string]: any } | null;
  promptText: string;
  /** Nội dung đọc câu hỏi riêng (khi cần tách biệt giữa chữ hiển thị và âm thanh phát ra) */
  speechText?: string;
  /** Hàm tự động phát âm câu hỏi tùy biến (vd: trò chơi nghe âm / nhận biết chữ cái) */
  onAutoSpeakQuestion?: () => void;
  /** Hàm phát lại khi bấm nút "NGHE LẠI" (vd: đọc lại chữ cái / âm 2 lần có khoảng dừng) */
  onReplayQuestion?: () => void;
  instructions?: string;
  hint: string;
  /** Nội dung đọc gợi ý cấp 1 riêng (tùy chọn) */
  hintSpeech?: string;
  explanation?: string;       // Lời giải thích cụ thể khi học sinh làm đúng
  /** Nội dung đọc lời giải thích riêng chuẩn ngữ âm (tùy chọn) */
  explanationSpeech?: string;
  hintLevel2?: string;        // Gợi ý cấp độ 2 khi học sinh thử lại lần 2
  /** Nội dung đọc gợi ý cấp 2 riêng (tùy chọn) */
  hintLevel2Speech?: string;
  /** Ẩn khung gợi ý mặc định nhỏ khi trò chơi tự hiển thị khung quy tắc gợi nhớ cỡ lớn */
  hideDefaultHintBanner?: boolean;
  /** Tăng cỡ chữ khung lời giải thích / gợi ý phản hồi để học sinh lớp 1 dễ đọc */
  largeFeedbackText?: boolean;
  children: (helpers: {
    handleAnswerSubmit: (isCorrect: boolean) => void;
    hasSubmitted: boolean;
    isCorrect: boolean | null;
    showHint: boolean;
    attemptCount: number;
  }) => React.ReactNode;
  onNextQuestion: () => void;
  onRestartGame: () => void;
  /** Quay lại màn hình chọn tuần của chính trò chơi này (chỉ dùng cho tự luyện, không dùng cho Bài cô giao) */
  onChangeWeek?: () => void;
  onBackToMenu: () => void;
}

export const GameContainer: React.FC<GameContainerProps> = ({
  game,
  student,
  mode,
  level,
  semester,
  weekFilter,
  assignment,
  totalQuestions,
  currentQuestionIndex,
  activeQuestion,
  promptText,
  speechText,
  onAutoSpeakQuestion,
  onReplayQuestion,
  instructions = 'Bé hãy suy nghĩ và chọn câu trả lời đúng nhé!',
  hint,
  hintSpeech,
  explanation,
  explanationSpeech,
  hintLevel2,
  hintLevel2Speech,
  hideDefaultHintBanner = false,
  largeFeedbackText = false,
  children,
  onNextQuestion,
  onRestartGame,
  onChangeWeek,
  onBackToMenu,
}) => {
  const resolvedSemester: Semester =
    semester ||
    (mode === 'assignment' && assignment ? inferSemesterForAssignment(assignment) : inferPrimarySemesterForGame(game));
  const resolvedGameName = getGameNameForSemester(game, resolvedSemester);
  const activeWeekScopeBadge =
    mode === 'assignment' && assignment
      ? extractAssignmentWeekScopeLabel(assignment.instructions)
      : ((game.subject === 'vietnamese' && (resolvedSemester === 'hk1' || resolvedSemester === 'hk2')) ||
          (game.subject === 'math' && resolvedSemester === 'hk1')) &&
        weekFilter
      ? getWeekFilterSummaryLabel(weekFilter, resolvedSemester)
      : null;
  const [hasSubmitted, setHasSubmitted] = useState<boolean>(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [attemptCount, setAttemptCount] = useState<number>(0);
  const [incorrectCount, setIncorrectCount] = useState<number>(0);
  const [questionReplayCount, setQuestionReplayCount] = useState<number>(0);
  const [lastSpokenFeedback, setLastSpokenFeedback] = useState<string>('');
  const [lastSpokenFeedbackSpeech, setLastSpokenFeedbackSpeech] = useState<string>('');
  const [firstTryCorrectCount, setFirstTryCorrectCount] = useState<number>(0);
  const [totalCorrectCount, setTotalCorrectCount] = useState<number>(0);
  const [hintsUsedCount, setHintsUsedCount] = useState<number>(0);
  const [isGameOver, setIsGameOver] = useState<boolean>(false);
  const [wasSubmittedLate, setWasSubmittedLate] = useState<boolean>(false);
  const [roundSessionId, setRoundSessionId] = useState<number>(0);
  const [feedbackBadgeText, setFeedbackBadgeText] = useState<string>('');
  const startTimeRef = useRef<number>(Date.now());
  const startedAtIsoRef = useRef<string>(new Date().toISOString());
  const roundIdRef = useRef<string>(buildPracticeRoundId(weekFilter, mode));
  const hasFinishedRef = useRef<boolean>(false);
  const [mascotMood, setMascotMood] = useState<'greeting' | 'guide' | 'praise' | 'encourage' | 'celebrate'>('guide');
  const [mascotMsg, setMascotMsg] = useState<string>(instructions);

  // Theo dõi lượt chơi hiện tại để chỉ đọc lời hướng dẫn chung 1 lần đầu mỗi lượt chơi
  const lastRoundKeyRef = useRef<string>('');
  const hasSpokenRoundIntroRef = useRef<boolean>(false);
  const lastAutoSpokenSpeechRef = useRef<string>('');

  // Giữ tham chiếu mới nhất tới callback phát âm của câu hỏi hiện tại
  const autoSpeakRef = useRef(onAutoSpeakQuestion);
  const replaySpeakRef = useRef(onReplayQuestion);
  const speechTextRef = useRef(speechText);
  const promptTextRef = useRef(promptText);
  const instructionsRef = useRef(instructions);
  autoSpeakRef.current = onAutoSpeakQuestion;
  replaySpeakRef.current = onReplayQuestion;
  speechTextRef.current = speechText;
  promptTextRef.current = promptText;
  instructionsRef.current = instructions;

  // Dừng âm thanh cũ ngay khi chuyển câu và phát đúng nội dung câu hiện tại (chỉ đọc hướng dẫn chung 1 lần đầu lượt)
  useEffect(() => {
    sound.stopAll();
    setHasSubmitted(false);
    setIsCorrect(null);
    setShowHint(false);
    setAttemptCount(0);
    setLastSpokenFeedback('');
    setLastSpokenFeedbackSpeech('');
    setFeedbackBadgeText('');
    setMascotMood('guide');
    setMascotMsg(promptTextRef.current || instructionsRef.current);

    const roundKey = `${game.id}|${mode}|${assignment?.id || ''}|${roundSessionId}`;
    if (lastRoundKeyRef.current !== roundKey) {
      lastRoundKeyRef.current = roundKey;
      hasSpokenRoundIntroRef.current = false;
      lastAutoSpokenSpeechRef.current = '';
    }

    const isRoundStart = !hasSpokenRoundIntroRef.current;
    hasSpokenRoundIntroRef.current = true;

    const generalInstruction = (instructionsRef.current || '').trim();

    if (autoSpeakRef.current) {
      // Trò chơi luyện nghe âm / vần / tiếng / từ:
      // - Đầu lượt chơi: đọc lời hướng dẫn chung 1 lần duy nhất -> nghỉ ngắn -> phát mẫu 2 lần (không lời dẫn).
      // - Câu 2..N: chỉ phát mẫu cần nghe 2 lần, không lặp lại lời hướng dẫn chung.
      if (isRoundStart && generalInstruction) {
        sound.speakIntroThenAction(
          generalInstruction,
          () => {
            autoSpeakRef.current?.();
          },
          { pauseAfterIntroMs: 600 }
        );
      } else {
        autoSpeakRef.current();
      }
    } else {
      // Các trò chơi Toán & Tiếng Việt khác:
      // - Đầu lượt chơi: đọc lời hướng dẫn chung 1 lần; nếu câu 1 có nội dung cụ thể riêng thì đọc tiếp câu 1.
      // - Câu 2..N: chỉ đọc câu hỏi cụ thể của câu hiện tại, không lặp lại lời hướng dẫn chung giống nhau.
      const rawQuestionSpeech = (speechTextRef.current || promptTextRef.current || '').trim();

      if (isRoundStart) {
        if (generalInstruction) {
          if (!rawQuestionSpeech || isEquivalentToGeneralInstruction(rawQuestionSpeech, generalInstruction)) {
            sound.speakVietnamese(generalInstruction);
            lastAutoSpokenSpeechRef.current = rawQuestionSpeech || generalInstruction;
          } else {
            sound.speakIntroThenAction(
              generalInstruction,
              () => {
                sound.speakVietnamese(rawQuestionSpeech);
              },
              { pauseAfterIntroMs: 450 }
            );
            lastAutoSpokenSpeechRef.current = rawQuestionSpeech;
          }
        } else if (rawQuestionSpeech) {
          sound.speakVietnamese(rawQuestionSpeech);
          lastAutoSpokenSpeechRef.current = rawQuestionSpeech;
        }
      } else {
        if (
          rawQuestionSpeech &&
          !shouldSkipRepeatedGenericPrompt(rawQuestionSpeech, lastAutoSpokenSpeechRef.current, generalInstruction)
        ) {
          sound.speakVietnamese(rawQuestionSpeech);
        }
        lastAutoSpokenSpeechRef.current = rawQuestionSpeech;
      }
    }

    return () => {
      sound.stopAll();
    };
  }, [currentQuestionIndex, roundSessionId, game.id, mode, assignment?.id]);

  // Handler: "NGHE LẠI" (Chỉ phát nội dung mẫu / câu hỏi của câu hiện tại, không lặp lời hướng dẫn chung)
  const handleHearQuestionAgain = () => {
    setQuestionReplayCount((prev) => prev + 1);
    sound.stopAll();
    if (replaySpeakRef.current) {
      replaySpeakRef.current();
    } else {
      sound.replaySpeech(speechTextRef.current || promptTextRef.current || instructionsRef.current);
    }
  };

  // Handler: "Hướng dẫn" (Cho phép học sinh chủ động nghe lại lời hướng dẫn chung khi cần)
  const handleHearGeneralInstruction = () => {
    const generalText = (instructionsRef.current || promptTextRef.current || '').trim();
    if (!generalText) return;
    sound.stopAll();
    setMascotMood('guide');
    setMascotMsg(generalText);
    sound.speakVietnamese(generalText);
  };

  // Handler: "NGHE GIẢI THÍCH" (Explanation audio replay)
  const handleHearExplanationAgain = () => {
    const audioText = lastSpokenFeedbackSpeech || lastSpokenFeedback;
    if (!audioText) return;
    sound.stopAll();
    sound.replaySpeech(audioText);
  };

  const handleToggleHint = () => {
    if (mode === 'test') {
      sound.speakVietnamese('Ở chế độ Thử sức độc lập, gợi ý sẽ được ẩn để kiểm tra khả năng tự học của bé nhé!');
      setMascotMsg('Ở chế độ Thử sức độc lập, gợi ý sẽ được ẩn để kiểm tra khả năng tự học của bé nhé!');
      return;
    }
    const next = !showHint;
    setShowHint(next);
    if (next) {
      setHintsUsedCount((prev) => prev + 1);
      setMascotMood('guide');
      const useLevel2 = attemptCount >= 1 && Boolean(hintLevel2);
      const activeHint = useLevel2 ? (hintLevel2 as string) : hint;
      const activeHintSpeech = useLevel2 ? (hintLevel2Speech || activeHint) : (hintSpeech || activeHint);
      setMascotMsg(activeHint);
      setLastSpokenFeedback(activeHint);
      setLastSpokenFeedbackSpeech(activeHintSpeech);
      sound.stopAll();
      sound.speakVietnamese(activeHintSpeech);
    }
  };

  // Core answer submit handler
  const handleAnswerSubmit = (correct: boolean) => {
    if (hasSubmitted) return;

    sound.stopAll();
    setHasSubmitted(true);
    setIsCorrect(correct);

    // Ghi nhận kết quả trả lời cho hệ thống chọn câu hỏi thông minh (Tiếng Việt HK I/II & Toán HK I)
    if (
      ((game.subject === 'vietnamese' && (resolvedSemester === 'hk1' || resolvedSemester === 'hk2')) ||
        (game.subject === 'math' && resolvedSemester === 'hk1')) &&
      activeQuestion?.id
    ) {
      recordVnHk1QuestionOutcome({
        gameId: game.id,
        studentId: student?.id,
        question: activeQuestion,
        week: typeof activeQuestion.week === 'number' ? activeQuestion.week : undefined,
        isCorrect: correct,
        isFirstAttempt: attemptCount === 0,
      });
    }

    if (correct) {
      const nextCorrectTotal = totalCorrectCount + 1;
      setTotalCorrectCount(nextCorrectTotal);
      if (attemptCount === 0 && !showHint) {
        setFirstTryCorrectCount((prev) => prev + 1);
      }
      // Lưu nháp nhẹ tại thiết bị (không cộng sao chính thức cho tới khi hoàn thành lượt để đảm bảo đồng bộ nguyên tử)
      if (student?.id) {
        saveInProgressRoundDraft({
          roundId: roundIdRef.current,
          studentId: student.id,
          gameId: game.id,
          mode,
          level,
          currentIndex: currentQuestionIndex,
          totalQuestions,
          temporaryStars: nextCorrectTotal,
          updatedAt: new Date().toISOString(),
        });
      }
      setMascotMood('praise');

      // Determine explanation specific to question
      const resolvedExplanation =
        explanation ||
        (hint && hint.includes('!') ? hint : (
          game.subject === 'math'
            ? 'Con đã tính toán và chọn đúng số lượng rồi đấy!'
            : 'Con đã nhận diện đúng âm, vần và từ ngữ rồi đấy!'
        ));
      const resolvedExplanationSpeech = explanationSpeech || resolvedExplanation;

      const praisePhrase = sound.pickPraisePhrase();
      setFeedbackBadgeText(praisePhrase);
      setLastSpokenFeedback(resolvedExplanation);
      setLastSpokenFeedbackSpeech(resolvedExplanationSpeech);
      setMascotMsg(`${praisePhrase} ${resolvedExplanation}`);

      // Chime -> Concise diverse praise -> Explanation sequence
      sound.playCorrectFeedback(resolvedExplanationSpeech, undefined, praisePhrase);

      // Star Confetti celebration
      confetti({
        particleCount: 35,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#F59E0B', '#10B981', '#3B82F6', '#EC4899'],
      });
    } else {
      const nextAttempt = attemptCount + 1;
      setAttemptCount(nextAttempt);
      setIncorrectCount((prev) => prev + 1);
      setMascotMood('encourage');

      // Graduated hints: Level 1 on first error, Level 2 on subsequent errors
      const useLevel2 = nextAttempt >= 2 && Boolean(hintLevel2);
      const activeHint = useLevel2 ? (hintLevel2 as string) : hint;
      const activeHintSpeech = useLevel2 ? (hintLevel2Speech || activeHint) : (hintSpeech || activeHint);
      const encouragePhrase = sound.pickEncouragePhrase(nextAttempt >= 2);
      setFeedbackBadgeText(encouragePhrase);
      setLastSpokenFeedback(activeHint);
      setLastSpokenFeedbackSpeech(activeHintSpeech);
      setMascotMsg(
        mode === 'practice'
          ? `${encouragePhrase} ${activeHint}`
          : 'Bé đã ghi nhận câu trả lời. Cố gắng ở câu tiếp theo nhé!'
      );

      // Soft chime -> Concise diverse encouragement -> Specific Hint sequence
      sound.playIncorrectFeedback(activeHintSpeech, nextAttempt >= 2, undefined, encouragePhrase);
    }
  };

  const handleNext = () => {
    sound.stopAll();
    if (currentQuestionIndex + 1 >= totalQuestions) {
      handleFinishGame();
    } else {
      onNextQuestion();
    }
  };

  // Keyboard accessibility for desktop/laptop users (Windows & macOS)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (isGameOver) return;
      if (e.key === 'Enter' && hasSubmitted) {
        e.preventDefault();
        handleNext();
      } else if ((e.key === 'r' || e.key === 'R') && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        handleHearQuestionAgain();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [hasSubmitted, isGameOver, currentQuestionIndex, totalQuestions, promptText, instructions]);

  // Student taps "Thử lại": unlocks interaction, increments attempt without deducting score
  const handleTryAgainCurrent = () => {
    sound.stopAll();
    setHasSubmitted(false);
    setIsCorrect(null);
    setShowHint(false);
    setMascotMood('guide');
    const retryMsg = sound.pickRetryPhrase();
    setMascotMsg(retryMsg);
    sound.speakVietnamese(retryMsg);
  };

  const handleFinishGame = () => {
    if (hasFinishedRef.current) return;
    hasFinishedRef.current = true;
    setIsGameOver(true);
    clearInProgressRoundDraft();
    sound.playVictory();

    // Celebration confetti blast
    confetti({
      particleCount: 90,
      spread: 90,
      origin: { y: 0.6 },
      colors: ['#F59E0B', '#10B981', '#F43F5E', '#8B5CF6'],
    });

    const duration = Math.round((Date.now() - startTimeRef.current) / 1000);
    const finishedIso = new Date().toISOString();

    const activeStudent: StudentProfile = student || {
      id: `hs-tdn-${Date.now().toString().slice(-4)}`,
      fullName: 'Học sinh lớp 1',
      schoolName: 'Trường Tiểu học Trần Đại Nghĩa',
      className: '1/1',
      avatarSeed: 'bee',
      starsCount: 0,
      completedGames: [],
      createdAt: finishedIso,
    };

    let matchedAssignment: AssignmentItem | null =
      mode === 'assignment' && assignment ? assignment : null;
    let matchedAssignmentId: string | undefined = matchedAssignment?.id;

    if (mode === 'assignment' && !matchedAssignmentId) {
      const activeList = getAssignmentsForStudent({
        schoolId: activeStudent.schoolId,
        classId: activeStudent.classId,
        schoolName: activeStudent.schoolName,
        className: activeStudent.className,
      });
      const match = activeList.find((a) => a.gameId === game.id);
      if (match) {
        matchedAssignment = match;
        matchedAssignmentId = match.id;
      }
    }

    const safeTotal = Math.max(1, totalQuestions);
    const safeScore = Math.max(0, Math.min(safeTotal, totalCorrectCount));
    const convertedScore10 = Math.round((safeScore / safeTotal) * 10 * 10) / 10;
    const isLateSubmission =
      mode === 'assignment' && Boolean(matchedAssignment?.dueDate)
        ? isSubmittedAfterDueDateVietnam(finishedIso, matchedAssignment?.dueDate)
        : false;
    setWasSubmittedLate(isLateSubmission);

    let attemptNumber: number | undefined;
    let isRetry: boolean | undefined;
    let assignmentSubmissionPayload:
      | import('../types').AssignmentSubmission
      | undefined;

    // Nếu đang chơi theo chế độ "Bài cô giao", chuẩn bị bản ghi nộp bài để ghi nguyên tử cùng lượt chơi
    // Lưu ý: Nộp muộn vẫn giữ nguyên 100% điểm số và sao thưởng, không trừ điểm/sao của học sinh lớp 1.
    if (mode === 'assignment' && matchedAssignmentId) {
      const existingSubs = getAssignmentSubmissions(matchedAssignmentId);
      const prevSub = existingSubs.find((s) => s.studentId === activeStudent.id);
      attemptNumber = prevSub ? (prevSub.attemptNumber || 1) + 1 : 1;
      isRetry = attemptNumber > 1;

      assignmentSubmissionPayload = {
        id: `sub-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        assignmentId: matchedAssignmentId,
        schoolId: activeStudent.schoolId,
        classId: activeStudent.classId,
        studentId: activeStudent.id,
        studentAuthUid: activeStudent.authUid,
        studentName: activeStudent.fullName,
        schoolName: activeStudent.schoolName,
        className: activeStudent.className,
        score: safeScore,
        totalQuestions: safeTotal,
        convertedScore10,
        correctFirstTry: firstTryCorrectCount,
        starsEarned: safeScore,
        durationSeconds: duration,
        submittedAt: finishedIso,
        isCompleted: true,
        attemptNumber,
        isRetry,
        ...(isLateSubmission ? { isLateSubmission: true } : {}),
      };
    }

    const resolvedWeek =
      mode !== 'assignment' &&
      weekFilter?.completedWeek &&
      weekFilter.completedWeek >= 1 &&
      weekFilter.completedWeek <= 35
        ? weekFilter.completedWeek
        : typeof activeQuestion?.week === 'number' && activeQuestion.week >= 1 && activeQuestion.week <= 35
        ? activeQuestion.week
        : typeof game.week === 'number' && game.week >= 1 && game.week <= 35
        ? game.week
        : undefined;

    // Commit stars + completedGames + results/{roundId} (+ submissions) atomically with offline retry queue
    commitCompletedRoundWithOfflineSupport({
      student: student || null,
      submission: assignmentSubmissionPayload,
      result: {
        id: roundIdRef.current,
        studentId: activeStudent.id,
        studentAuthUid: activeStudent.authUid,
        studentName: activeStudent.fullName,
        schoolId: activeStudent.schoolId,
        schoolName: activeStudent.schoolName,
        classId: activeStudent.classId,
        className: activeStudent.className,
        gameId: game.id,
        gameName: resolvedGameName,
        subject: game.subject,
        semester: resolvedSemester,
        week: resolvedWeek,
        mode,
        level,
        totalQuestions: safeTotal,
        correctFirstTry: firstTryCorrectCount,
        totalCorrect: safeScore,
        incorrectCount: incorrectCount,
        hintsUsed: hintsUsedCount,
        retryCount: attemptCount,
        questionReplayCount: questionReplayCount,
        starsEarned: safeScore,
        durationSeconds: duration,
        startedAt: startedAtIsoRef.current,
        timestamp: finishedIso,
        assignmentId: matchedAssignmentId,
        isCompleted: true,
        attemptNumber,
        isRetry,
        ...(isLateSubmission ? { isLateSubmission: true } : {}),
      },
    });
  };

  const handleRestartFullRound = () => {
    sound.stopAll();
    clearInProgressRoundDraft();
    hasFinishedRef.current = false;
    startTimeRef.current = Date.now();
    startedAtIsoRef.current = new Date().toISOString();
    roundIdRef.current = buildPracticeRoundId(weekFilter, mode);
    setIsGameOver(false);
    setWasSubmittedLate(false);
    setHasSubmitted(false);
    setIsCorrect(null);
    setShowHint(false);
    setAttemptCount(0);
    setIncorrectCount(0);
    setQuestionReplayCount(0);
    setLastSpokenFeedback('');
    setLastSpokenFeedbackSpeech('');
    setFirstTryCorrectCount(0);
    setTotalCorrectCount(0);
    setHintsUsedCount(0);
    setMascotMood('guide');
    setMascotMsg(instructions);
    setRoundSessionId((prev) => prev + 1);
    onRestartGame();
  };

  const isMathGame = game.subject === 'math';

  return (
    <div className="w-full max-w-4xl mx-auto space-y-3 sm:space-y-4">
      {/* Game Header Bar */}
      <div className={`flex flex-wrap items-center justify-between gap-2 sm:gap-3 ${isMathGame ? 'p-2.5 sm:p-3.5' : 'p-3 sm:p-4'} bg-white/95 backdrop-blur-md rounded-3xl border-3 border-amber-300 shadow-md`}>
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            onClick={() => {
              sound.stopAll();
              onBackToMenu();
            }}
            className="p-2 sm:p-2.5 rounded-2xl bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold transition-all flex items-center gap-1.5 text-xs sm:text-sm cursor-pointer shrink-0"
            title="Quay lại danh sách trò chơi"
          >
            <Home className="w-4 h-4" /> Về Môn Học
          </button>
          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <span className="text-lg sm:text-xl">{game.icon}</span>
              <h2 className="text-sm sm:text-lg font-black text-slate-800 tracking-tight">{resolvedGameName}</h2>
              {mode === 'assignment' && assignment && (
                <span className="px-2.5 py-0.5 rounded-full bg-orange-100 border border-orange-300 text-orange-900 text-[11px] font-black">
                  🎯 Bài cô giao • {totalQuestions} câu
                </span>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-extrabold">
              <span
                className={`px-2 py-0.5 rounded-md ${
                  game.subject === 'math'
                    ? 'bg-amber-100 text-amber-900 border border-amber-200'
                    : 'bg-emerald-100 text-emerald-900 border border-emerald-200'
                }`}
              >
                {game.subject === 'math' ? 'Toán học' : 'Tiếng Việt'}
              </span>
              <span
                className={`px-2 py-0.5 rounded-md ${
                  resolvedSemester === 'hk1'
                    ? 'bg-orange-100 text-orange-900 border border-orange-200'
                    : 'bg-sky-100 text-sky-900 border border-sky-200'
                }`}
              >
                {getSemesterLabel(resolvedSemester)}
              </span>
              <span
                className={`px-2 py-0.5 rounded-md ${
                  level === 1
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    : level === 2
                    ? 'bg-sky-50 text-sky-800 border border-sky-200'
                    : 'bg-purple-50 text-purple-800 border border-purple-200'
                }`}
              >
                {getLevelLabel(level)}
              </span>
              {activeWeekScopeBadge && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-emerald-600 text-white font-black shadow-2xs">
                  <Calendar className="w-3 h-3 shrink-0" />
                  <span>{activeWeekScopeBadge}</span>
                </span>
              )}
              <span className="text-amber-800/80 font-semibold hidden sm:inline">
                • {mode === 'assignment' && assignment ? assignment.title : game.scene}
              </span>
            </div>
          </div>
        </div>

        {/* Progress & Stars */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="text-right">
            <span className="text-xs font-bold text-slate-500">
              Câu {Math.min(currentQuestionIndex + 1, totalQuestions)}/{totalQuestions}
            </span>
            <div className="w-20 sm:w-32 h-2.5 bg-slate-100 rounded-full overflow-hidden border border-amber-200 mt-1">
              <div
                className="h-full bg-gradient-to-r from-amber-400 to-amber-500 rounded-full transition-all duration-300"
                style={{ width: `${(Math.min(currentQuestionIndex + 1, totalQuestions) / Math.max(1, totalQuestions)) * 100}%` }}
              ></div>
            </div>
          </div>

          <div className="flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-2xl bg-amber-100 text-amber-900 font-black text-xs sm:text-sm shadow-xs">
            <Star className={`w-4 h-4 fill-amber-400 text-amber-500 ${isMathGame ? '' : 'animate-sparkle'}`} />
            <span>{(student?.starsCount || 0) + (isGameOver ? 0 : totalCorrectCount)}</span>
          </div>
        </div>
      </div>

      {/* Main Game Card */}
      {!isGameOver ? (
        <div
          className={`bg-white rounded-3xl border-4 border-amber-200 shadow-xl ${
            isMathGame ? 'p-3 sm:p-5 md:p-6 space-y-3 sm:space-y-4' : 'p-3 sm:p-6 md:p-7 space-y-4 sm:space-y-5'
          }`}
          style={{ fontFamily: "'UTM AVo', 'Nunito', 'Quicksand', sans-serif" }}
        >
          {/* Question Prompt Bar & Single Orange NGHE LẠI Button */}
          <div
            className={`bg-gradient-to-r from-amber-50 via-orange-50/70 to-amber-50 rounded-3xl border-2 border-amber-300 shadow-sm ${
              isMathGame
                ? 'p-3 sm:p-4 flex flex-col gap-2.5'
                : 'flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4 p-3 sm:p-4'
            }`}
          >
            <div className="flex items-start sm:items-center gap-2.5 sm:gap-3.5 grow min-w-0">
              <OngVang mood={mascotMood} size="sm" showSpeechBubble={false} showAudioBadge={false} />
              <div className="grow min-w-0">
                {!isMathGame && (
                  <span className="text-[11px] sm:text-xs font-black uppercase tracking-wider text-amber-800 block mb-0.5">
                    Câu hỏi:
                  </span>
                )}
                <h1
                  className={
                    isMathGame
                      ? 'math-prompt-text text-slate-900'
                      : 'text-base sm:text-2xl md:text-[26px] font-black text-slate-900 leading-snug'
                  }
                >
                  {promptText || instructions}
                </h1>
              </div>
            </div>

            {/* Controls Right Next to Question (Single Loa per button) */}
            <div
              className={`flex flex-wrap items-center gap-2 shrink-0 ${
                isMathGame ? 'justify-start sm:justify-end pt-0.5' : 'justify-end self-end sm:self-center'
              }`}
            >
              {/* NÚT NGHE LẠI CÂU HỎI: Duy nhất 1 nút màu cam, chữ "NGHE LẠI", 1 biểu tượng loa */}
              <button
                type="button"
                onClick={handleHearQuestionAgain}
                className="py-2 px-3.5 sm:py-2 sm:px-4 rounded-2xl bg-orange-500 hover:bg-orange-600 active:scale-95 text-white font-black text-xs sm:text-sm md:text-base flex items-center gap-1.5 sm:gap-2 shadow-md transition-all cursor-pointer border-2 border-orange-600 shrink-0 whitespace-nowrap"
                title="Bấm để nghe lại câu hỏi hoặc mẫu hiện tại"
              >
                <Volume2 className="w-4 h-4 sm:w-5 sm:h-5 text-white shrink-0" />
                <span>NGHE LẠI</span>
              </button>

              {mode === 'practice' && (
                <button
                  type="button"
                  onClick={handleToggleHint}
                  className={`py-2 px-3 sm:py-2 sm:px-4 rounded-2xl font-bold text-xs sm:text-sm md:text-base flex items-center gap-1.5 transition-all shadow-sm cursor-pointer active:scale-95 border-2 whitespace-nowrap ${
                    showHint
                      ? 'bg-emerald-600 text-white border-emerald-700 shadow-md'
                      : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border-emerald-300'
                  }`}
                  title="Xem gợi ý của Ong Vàng"
                >
                  {isMathGame ? (
                    <Lightbulb className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                  ) : (
                    <HelpCircle className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                  )}
                  <span>Gợi ý</span>
                </button>
              )}

              {/* NÚT NGHE HƯỚNG DẪN CHUNG: Học sinh chủ động bấm khi muốn nghe lại cách chơi */}
              <button
                type="button"
                onClick={handleHearGeneralInstruction}
                className="py-2 px-3 sm:py-2 sm:px-3.5 rounded-2xl bg-sky-50 hover:bg-sky-100 active:scale-95 text-sky-900 font-bold text-xs sm:text-sm md:text-base flex items-center gap-1.5 transition-all shadow-sm cursor-pointer border-2 border-sky-300 shrink-0 whitespace-nowrap"
                title="Bấm để nghe lại lời hướng dẫn cách chơi"
              >
                <BookOpen className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 text-sky-600" />
                <span>Hướng dẫn</span>
              </button>
            </div>
          </div>

          {/* Hint Card if toggled manually */}
          {showHint && !hideDefaultHintBanner && (
            <div
              className={`p-3 sm:p-4 bg-sky-50 border-2 border-sky-200 text-sky-950 rounded-2xl flex items-center gap-2.5 animate-fade-in shadow-xs ${
                isMathGame ? 'text-sm sm:text-base font-bold' : 'text-xs sm:text-sm font-semibold'
              }`}
            >
              {isMathGame ? (
                <Lightbulb className="w-5 h-5 text-amber-500 shrink-0" />
              ) : (
                <Sparkles className="w-4 h-4 text-sky-500 shrink-0" />
              )}
              <span>{attemptCount >= 1 && hintLevel2 ? hintLevel2 : hint}</span>
            </div>
          )}

          {/* Game Interactive Body (Injected by specific game component) */}
          <div className="min-h-[160px] flex items-center justify-center">
            {children({
              handleAnswerSubmit,
              hasSubmitted,
              isCorrect,
              showHint,
              attemptCount,
            })}
          </div>

          {/* Detailed Feedback & Replay Explanation Panel */}
          {hasSubmitted && (
            <div className="space-y-3 animate-fade-in">
              {isCorrect ? (
                /* Correct Answer Feedback Panel */
                <div className="p-4 sm:p-5 bg-gradient-to-r from-emerald-50 via-teal-50 to-emerald-50 border-3 border-emerald-400 rounded-3xl shadow-sm space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-emerald-500 text-white font-black text-sm sm:text-base shadow-sm ${
                        isMathGame ? '' : 'animate-bounce'
                      }`}
                    >
                      <CheckCircle2 className="w-5 h-5 text-white" /> {feedbackBadgeText || 'Đúng rồi! Giỏi quá!'}
                    </span>

                    {/* NÚT NGHE GIẢI THÍCH: Màu xanh lá, chữ "NGHE GIẢI THÍCH", 1 biểu tượng loa màu trắng */}
                    <button
                      type="button"
                      onClick={handleHearExplanationAgain}
                      className="py-2.5 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-black text-xs sm:text-sm flex items-center gap-1.5 shadow-md transition-all cursor-pointer border-2 border-emerald-700"
                      title="Bấm để nghe giải thích"
                    >
                      <Volume2 className="w-4 h-4 text-white shrink-0" />
                      <span>NGHE GIẢI THÍCH</span>
                    </button>
                  </div>

                  {lastSpokenFeedback && (
                    <div className="bg-white/90 rounded-2xl p-3 sm:p-4 border border-emerald-200">
                      <p
                        className={`${
                          largeFeedbackText || isMathGame
                            ? 'text-base sm:text-lg font-extrabold'
                            : 'text-xs sm:text-sm font-bold'
                        } text-emerald-900 leading-relaxed`}
                      >
                        💡 <strong>Lời giải thích:</strong> {lastSpokenFeedback}
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                /* Incorrect Answer Feedback Panel */
                <div className="p-4 sm:p-5 bg-gradient-to-r from-pink-50 via-rose-50 to-pink-50 border-3 border-pink-300 rounded-3xl shadow-sm space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-pink-100 border-2 border-pink-300 text-pink-900 font-black text-sm sm:text-base shadow-sm">
                      <XCircle className="w-5 h-5 text-pink-600" /> {feedbackBadgeText || 'Mình thử lại nhé!'}
                    </span>

                    {/* NÚT NGHE GIẢI THÍCH: Màu xanh lá, chữ "NGHE GIẢI THÍCH", 1 biểu tượng loa màu trắng */}
                    <button
                      type="button"
                      onClick={handleHearExplanationAgain}
                      className="py-2.5 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-black text-xs sm:text-sm flex items-center gap-1.5 shadow-md transition-all cursor-pointer border-2 border-emerald-700"
                      title="Bấm để nghe giải thích"
                    >
                      <Volume2 className="w-4 h-4 text-white shrink-0" />
                      <span>NGHE GIẢI THÍCH</span>
                    </button>
                  </div>

                  {lastSpokenFeedback && (
                    <div className="bg-white/90 rounded-2xl p-3 sm:p-4 border border-pink-200">
                      <p
                        className={`${
                          largeFeedbackText || isMathGame
                            ? 'text-base sm:text-lg font-extrabold'
                            : 'text-xs sm:text-sm font-bold'
                        } text-pink-900 leading-relaxed`}
                      >
                        💡 <strong>Gợi ý của Ong Vàng:</strong> {lastSpokenFeedback}
                      </p>
                    </div>
                  )}

                  {mode === 'practice' && attemptCount >= 2 && (
                    <p className="text-[11px] text-pink-800 font-semibold italic">
                      Bé đã thử {attemptCount} lần. Đừng nản lòng nhé, hãy bấm nút "Thử lại" bên dưới để hoàn thành thử thách!
                    </p>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Bottom Controls: Retry & Next Question (No duplicate question replay buttons) */}
          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs font-semibold text-slate-500">
              {hasSubmitted && !isCorrect && mode === 'practice' && (
                <span>Bé có thể suy nghĩ thêm và bấm Thử lại để chọn lại đáp án.</span>
              )}
            </div>

            <div className="flex items-center gap-2 ml-auto">
              {hasSubmitted && !isCorrect && mode === 'practice' && (
                <button
                  type="button"
                  onClick={handleTryAgainCurrent}
                  className="px-5 py-2.5 rounded-2xl bg-amber-100 hover:bg-amber-200 text-amber-950 font-black text-xs sm:text-sm flex items-center gap-2 transition-all shadow-sm active:scale-95 cursor-pointer border border-amber-300"
                >
                  <RotateCcw className="w-4 h-4" /> Thử lại
                </button>
              )}

              {hasSubmitted && (
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-6 py-2.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-black text-xs sm:text-sm flex items-center gap-2 shadow-md hover:scale-105 active:scale-95 transition-all btn-game-3d cursor-pointer"
                >
                  <span>{currentQuestionIndex + 1 >= totalQuestions ? 'XEM KẾT QUẢ' : 'CÂU TIẾP THEO'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* Round Completed Modal Card */
        <div className="bg-white rounded-3xl p-6 sm:p-10 border-4 border-amber-300 shadow-2xl text-center space-y-6 animate-fade-in">
          <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-tr from-amber-400 to-amber-500 text-amber-950 flex items-center justify-center shadow-lg animate-pulse-gentle">
            <Trophy className="w-10 h-10" />
          </div>

          <div>
            <h3 className="text-2xl sm:text-3xl font-black text-amber-950 uppercase tracking-tight">
              Hoan Hô! Bé Đã Hoàn Thành Thử Thách!
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 font-semibold mt-1">
              Trò chơi: <strong>{resolvedGameName}</strong> – {game.scene}
            </p>
            {activeWeekScopeBadge && (
              <div className="mt-2 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-900 text-xs sm:text-sm font-black">
                <Calendar className="w-4 h-4 shrink-0" />
                <span>Phạm vi luyện tập: {activeWeekScopeBadge}</span>
              </div>
            )}
          </div>

          <OngVang
            mood="celebrate"
            message={`Chúc mừng bạn ${student?.fullName || 'nhỏ'}! Bạn đã đạt ${totalCorrectCount}/${totalQuestions} câu đúng và nhận được ${totalCorrectCount} sao Ong Vàng!`}
            size="md"
            use3DArt={true}
            className="justify-center"
          />

          {/* Stats recap */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl mx-auto">
            <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-200">
              <p className="text-[10px] font-bold text-slate-500 uppercase">Số câu đúng</p>
              <p className="text-xl sm:text-2xl font-black text-emerald-700">
                {totalCorrectCount}/{totalQuestions}
              </p>
            </div>
            <div className="p-3 bg-amber-50 rounded-2xl border border-amber-200">
              <p className="text-[10px] font-bold text-slate-500 uppercase">Đúng lần 1</p>
              <p className="text-xl sm:text-2xl font-black text-amber-600">
                {firstTryCorrectCount}/{totalQuestions}
              </p>
            </div>
            <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200">
              <p className="text-[10px] font-bold text-slate-500 uppercase">Gợi ý đã dùng</p>
              <p className="text-xl sm:text-2xl font-black text-slate-700">{hintsUsedCount}</p>
            </div>
            <div className="p-3 bg-sky-50 rounded-2xl border border-sky-200">
              <p className="text-[10px] font-bold text-slate-500 uppercase">Sao Ong Vàng</p>
              <p className="text-xl sm:text-2xl font-black text-sky-600">+{totalCorrectCount} ⭐</p>
            </div>
          </div>

          {mode === 'assignment' && (
            <div className="space-y-2">
              <div className="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-2 rounded-2xl bg-orange-50 border border-orange-200 text-xs font-bold text-orange-950">
                <span>🎯 Kết quả bài cô giao:</span>
                <span className="text-emerald-700 font-black">
                  Số câu đúng thực tế: {totalCorrectCount}/{totalQuestions} câu
                </span>
                <span className="text-slate-400">•</span>
                <span className="text-amber-800">
                  Điểm quy đổi (thang 10): {Math.round((totalCorrectCount / Math.max(1, totalQuestions)) * 10 * 10) / 10}/10 điểm
                </span>
              </div>
              {wasSubmittedLate && (
                <p className="text-xs font-bold text-amber-800">
                  ⏰ Ghi nhận trạng thái <strong>Nộp muộn</strong> (vẫn giữ nguyên trọn vẹn điểm và sao thưởng của bé).
                </p>
              )}
            </div>
          )}

          {/* Action buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleRestartFullRound}
              className="px-6 py-3 rounded-2xl bg-amber-100 hover:bg-amber-200 text-amber-950 font-black text-sm flex items-center gap-2 transition-all cursor-pointer border-2 border-amber-300 whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4 shrink-0" /> Chơi lại
            </button>
            {onChangeWeek && mode !== 'assignment' && (
              <button
                type="button"
                onClick={() => {
                  sound.stopAll();
                  onChangeWeek();
                }}
                className="px-6 py-3 rounded-2xl bg-emerald-100 hover:bg-emerald-200 text-emerald-950 font-black text-sm flex items-center gap-2 transition-all cursor-pointer border-2 border-emerald-300 whitespace-nowrap"
              >
                <Calendar className="w-4 h-4 shrink-0" /> Chọn tuần khác
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                sound.stopAll();
                onBackToMenu();
              }}
              className="px-7 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 text-white font-black text-sm shadow-md hover:scale-105 active:scale-95 transition-all btn-game-3d flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <Home className="w-4 h-4 shrink-0" /> Chọn trò chơi khác
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
