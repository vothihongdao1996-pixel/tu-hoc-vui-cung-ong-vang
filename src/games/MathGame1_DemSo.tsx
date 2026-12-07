import React, { useState, useEffect, useMemo } from 'react';
import { CheckCircle2, XCircle, Sparkles, Home, RotateCcw } from 'lucide-react';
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
import { DemSoQuestion } from '../data/questions';
import { getApprovedWeekMapForGame, getDemSoQuestionsForPlay } from '../utils/questionBank';
import { sampleGameSession } from '../utils/sessionSampler';
import { sampleSmartVnHk1Session } from '../utils/smartVnHk1Selector';
import {
  filterPoolByWeekScope,
  getWeekFilterSessionKey,
  getWeekFilterSummaryLabel,
  isWeekFilterActive,
} from '../utils/weekFilter';
import { sound } from '../utils/sound';
import { CuteLotusLeafSvg } from '../components/CountingVisualStage';
import { shuffleMathOptions } from '../utils/mathOptionShuffle';

interface MathGame1Props {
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

export const MathGame1_DemSo: React.FC<MathGame1Props> = ({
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
  const [countedIndices, setCountedIndices] = useState<number[]>([]);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const activeAssignment = mode === 'assignment' && assignment?.gameId === game.id ? assignment : null;
  const resolvedSemester: Semester = semester || 'hk1';
  const weekFilterKey = getWeekFilterSessionKey(weekFilter, resolvedSemester);

  const fullSemesterBank = useMemo(
    () => getDemSoQuestionsForPlay(null, resolvedSemester),
    [resolvedSemester]
  );

  const approvedWeekMap = useMemo(
    () => getApprovedWeekMapForGame('math-1', resolvedSemester),
    [resolvedSemester]
  );

  const weekFilteredBank = useMemo(() => {
    if (!isWeekFilterActive(weekFilter)) return fullSemesterBank;
    return filterPoolByWeekScope(fullSemesterBank, weekFilter, resolvedSemester, approvedWeekMap, 18);
  }, [fullSemesterBank, approvedWeekMap, resolvedSemester, weekFilter?.mode, weekFilter?.completedWeek]);

  const activeQuestions = useMemo(() => {
    if (activeAssignment) {
      return getDemSoQuestionsForPlay(activeAssignment, resolvedSemester, {
        studentId: student?.id,
        attemptSeed: sessionSeed,
        semester: resolvedSemester,
      });
    }
    if (weekFilteredBank.length === 0) return [];
    if (resolvedSemester === 'hk1') {
      return sampleSmartVnHk1Session('math-1', weekFilteredBank, {
        count: Math.min(10, weekFilteredBank.length),
        weekFilter,
        weekMap: approvedWeekMap,
        defaultWeek: 18,
        studentId: student?.id,
        scopeKey: weekFilterKey,
      });
    }
    return sampleGameSession('math-1', weekFilteredBank, {
      count: Math.min(10, weekFilteredBank.length),
      semesterKey: weekFilterKey,
    });
  }, [
    activeAssignment?.id,
    activeAssignment?.questionCount,
    activeAssignment?.questionIds?.join(','),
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
    setCountedIndices([]);
    setSelectedOption(null);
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

  const safeActiveQuestions = activeQuestions.length > 0 ? activeQuestions : fullSemesterBank;
  const question: DemSoQuestion = safeActiveQuestions[currentIdx % safeActiveQuestions.length];

  // Touch item to count (1-to-1 correspondence)
  const handleItemClick = (idx: number) => {
    sound.playPop();
    setCountedIndices((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  };

  const getItemLabel = (type: string) => {
    switch (type) {
      case 'bee':
        return 'chú ong vàng';
      case 'strawberry':
        return 'quả dâu tây';
      case 'carrot':
        return 'củ cà rốt';
      case 'flower':
        return 'bông hoa';
      case 'star':
        return 'ngôi sao';
      case 'apple':
        return 'quả táo';
      case 'banana':
        return 'quả chuối';
      case 'orange':
        return 'quả cam';
      case 'watermelon':
        return 'miếng dưa hấu';
      case 'grape':
        return 'chùm nho';
      case 'butterfly':
        return 'chú bướm';
      case 'fish':
        return 'chú cá';
      case 'duck':
        return 'chú vịt';
      case 'chick':
        return 'chú gà con';
      case 'rabbit':
        return 'chú thỏ';
      case 'balloon':
        return 'quả bóng bay';
      case 'pencil':
        return 'chiếc bút chì';
      case 'book':
        return 'quyển sách';
      case 'leaf':
        return 'chiếc lá';
      case 'cupcake':
        return 'chiếc bánh ngọt';
      default:
        return 'hình vẽ';
    }
  };

  // Render high-fidelity cartoon item with dynamic sizing based on question count
  const renderItemGraphic = (type: string, count: number) => {
    let beeSize = 'w-18 h-18 sm:w-22 sm:h-22 md:w-24 md:h-24';
    let emojiSize = 'text-5xl sm:text-6xl';

    if (count === 1) {
      beeSize = 'w-36 h-36 sm:w-48 sm:h-48 md:w-56 md:h-56';
      emojiSize = 'text-7xl sm:text-8xl md:text-9xl';
    } else if (count <= 3) {
      beeSize = 'w-24 h-24 sm:w-30 sm:h-30 md:w-36 md:h-36';
      emojiSize = 'text-6xl sm:text-7xl md:text-8xl';
    } else if (count <= 6) {
      beeSize = 'w-18 h-18 sm:w-22 sm:h-22 md:w-24 md:h-24';
      emojiSize = 'text-5xl sm:text-6xl';
    } else {
      beeSize = 'w-14 h-14 sm:w-16 sm:h-16 md:w-18 md:h-18';
      emojiSize = 'text-3xl sm:text-4xl md:text-5xl';
    }

    switch (type) {
      case 'bee':
        return (
          <div className={`${beeSize} flex items-center justify-center animate-float select-none`}>
            {/* 3D Animated Bee Graphic */}
            <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md select-none">
              {/* Wings */}
              <ellipse cx="38" cy="30" rx="16" ry="10" transform="rotate(-30 38 30)" fill="#BAE6FD" fillOpacity="0.85" stroke="#38BDF8" strokeWidth="2" className="animate-wing origin-[45px_35px]" />
              <ellipse cx="62" cy="30" rx="16" ry="10" transform="rotate(30 62 30)" fill="#BAE6FD" fillOpacity="0.85" stroke="#38BDF8" strokeWidth="2" className="animate-wing origin-[55px_35px]" />
              {/* Bee body */}
              <ellipse cx="50" cy="55" rx="28" ry="24" fill="#FBBF24" stroke="#D97706" strokeWidth="3" />
              {/* Stripes */}
              <path d="M 32 45 Q 50 49 68 45" stroke="#78350F" strokeWidth="5" strokeLinecap="round" />
              <path d="M 28 56 Q 50 61 72 56" stroke="#78350F" strokeWidth="5" strokeLinecap="round" />
              <path d="M 33 67 Q 50 71 67 67" stroke="#78350F" strokeWidth="4.5" strokeLinecap="round" />
              {/* Eyes */}
              <circle cx="42" cy="48" r="4.5" fill="#78350F" />
              <circle cx="40.5" cy="46.5" r="1.5" fill="white" />
              <circle cx="58" cy="48" r="4.5" fill="#78350F" />
              <circle cx="56.5" cy="46.5" r="1.5" fill="white" />
              {/* Rosy Cheeks */}
              <circle cx="35" cy="54" r="3" fill="#FDA4AF" opacity="0.8" />
              <circle cx="65" cy="54" r="3" fill="#FDA4AF" opacity="0.8" />
              {/* Smile */}
              <path d="M 46 54 Q 50 58 54 54" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" fill="none" />
              {/* Stinger */}
              <polygon points="50,80 47,88 53,88" fill="#78350F" />
            </svg>
          </div>
        );
      case 'strawberry':
        return <span className={`${emojiSize} filter drop-shadow-md select-none animate-float leading-none`}>🍓</span>;
      case 'carrot':
        return <span className={`${emojiSize} filter drop-shadow-md select-none animate-float leading-none`}>🥕</span>;
      case 'flower':
        return <span className={`${emojiSize} filter drop-shadow-md select-none animate-float leading-none`}>🌻</span>;
      case 'star':
        return <span className={`${emojiSize} filter drop-shadow-md select-none animate-pulse-gentle leading-none`}>⭐</span>;
      case 'apple':
        return <span className={`${emojiSize} filter drop-shadow-md select-none animate-float leading-none`}>🍎</span>;
      case 'banana':
        return <span className={`${emojiSize} filter drop-shadow-md select-none animate-float leading-none`}>🍌</span>;
      case 'orange':
        return <span className={`${emojiSize} filter drop-shadow-md select-none animate-float leading-none`}>🍊</span>;
      case 'watermelon':
        return <span className={`${emojiSize} filter drop-shadow-md select-none animate-float leading-none`}>🍉</span>;
      case 'grape':
        return <span className={`${emojiSize} filter drop-shadow-md select-none animate-float leading-none`}>🍇</span>;
      case 'butterfly':
        return <span className={`${emojiSize} filter drop-shadow-md select-none animate-float leading-none`}>🦋</span>;
      case 'fish':
        return <span className={`${emojiSize} filter drop-shadow-md select-none animate-float leading-none`}>🐠</span>;
      case 'duck':
        return <span className={`${emojiSize} filter drop-shadow-md select-none animate-float leading-none`}>🦆</span>;
      case 'chick':
        return <span className={`${emojiSize} filter drop-shadow-md select-none animate-float leading-none`}>🐥</span>;
      case 'rabbit':
        return <span className={`${emojiSize} filter drop-shadow-md select-none animate-float leading-none`}>🐰</span>;
      case 'balloon':
        return <span className={`${emojiSize} filter drop-shadow-md select-none animate-float leading-none`}>🎈</span>;
      case 'pencil':
        return <span className={`${emojiSize} filter drop-shadow-md select-none animate-float leading-none`}>✏️</span>;
      case 'book':
        return <span className={`${emojiSize} filter drop-shadow-md select-none animate-float leading-none`}>📘</span>;
      case 'leaf':
        return <span className={`${emojiSize} filter drop-shadow-md select-none animate-float leading-none`}>🍃</span>;
      case 'cupcake':
        return <span className={`${emojiSize} filter drop-shadow-md select-none animate-float leading-none`}>🧁</span>;
      default:
        return <span className={`${emojiSize} filter drop-shadow-md select-none leading-none`}>🐝</span>;
    }
  };

  return (
    <GameContainer
      game={game}
      student={student}
      mode={mode}
      level={level}
      semester={semester}
      weekFilter={weekFilter}
      assignment={activeAssignment}
      totalQuestions={safeActiveQuestions.length}
      currentQuestionIndex={currentIdx}
      activeQuestion={question}
      promptText={question.prompt}
      instructions="Quan sát hình vẽ và chọn số lượng đúng nhé!"
      hint={question.hint}
      explanation={
        question.count === 0
          ? `Đúng rồi! Trong hình không có ${getItemLabel(question.itemType)} nào (số lượng là 0).`
          : `Đúng rồi! Có tất cả ${question.count} ${getItemLabel(question.itemType)}.`
      }
      hintLevel2="Con hãy chạm vào từng hình vẽ từ trái sang phải để đánh dấu và đếm lần lượt nhé!"
      onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
      onRestartGame={() => {
        setCurrentIdx(0);
        setCountedIndices([]);
        setSelectedOption(null);
        setSessionSeed((s) => s + 1);
      }}
      onChangeWeek={onChangeWeek}
      onBackToMenu={onBackToMenu}
    >
      {({ handleAnswerSubmit, hasSubmitted, isCorrect }) => {
        // Dynamic item button sizing & padding based on question.count
        const safeCount = question.count;
        let itemBtnClass = 'w-22 h-22 sm:w-26 sm:h-26 md:w-30 md:h-30 p-2.5 sm:p-3';
        let stagePaddingClass = 'py-4 px-3 sm:py-5 sm:px-6';
        let stageMinHeightClass = 'min-h-[170px] sm:min-h-[200px]';

        if (safeCount <= 1) {
          itemBtnClass = 'w-44 h-44 sm:w-56 sm:h-56 md:w-64 md:h-64 p-4 sm:p-6';
          stagePaddingClass = 'py-5 px-4 sm:py-7 sm:px-6';
          stageMinHeightClass = 'min-h-[180px] sm:min-h-[220px]';
        } else if (safeCount <= 3) {
          itemBtnClass = 'w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44 p-3 sm:p-4';
          stagePaddingClass = 'py-5 px-4 sm:py-6 sm:px-6';
          stageMinHeightClass = 'min-h-[170px] sm:min-h-[210px]';
        } else if (safeCount <= 6) {
          itemBtnClass = 'w-22 h-22 sm:w-26 sm:h-26 md:w-30 md:h-30 p-2.5 sm:p-3';
          stagePaddingClass = 'py-4 px-3 sm:py-5 sm:px-6';
          stageMinHeightClass = 'min-h-[170px] sm:min-h-[200px]';
        } else {
          itemBtnClass = 'w-18 h-18 sm:w-20 sm:h-20 md:w-24 md:h-24 p-2 sm:p-2.5';
          stagePaddingClass = 'py-4 px-3 sm:py-5 sm:px-4';
          stageMinHeightClass = 'min-h-[180px] sm:min-h-[220px]';
        }

        const isLotusPond = safeCount === 0 && /lá sen|ao sen/i.test(question.prompt);
        const stageBgClass = isLotusPond
          ? 'bg-gradient-to-b from-sky-50 via-teal-50/70 to-emerald-50 border-teal-300'
          : 'bg-amber-50/70 border-amber-300';

        const renderSingleItemBtn = (idx: number) => {
          const isCounted = countedIndices.includes(idx);

          return (
            <button
              key={idx}
              type="button"
              onClick={() => handleItemClick(idx)}
              className={`relative ${itemBtnClass} rounded-3xl transition-all duration-200 transform cursor-pointer active:scale-95 flex items-center justify-center ${
                isCounted
                  ? 'bg-amber-100 shadow-lg border-3 border-amber-500 scale-105 ring-4 ring-amber-300/70'
                  : 'bg-white/95 hover:bg-white shadow-md border-2 border-amber-200 hover:border-amber-400 hover:scale-105'
              }`}
              title="Chạm để đánh dấu đã đếm"
            >
              {renderItemGraphic(question.itemType, safeCount)}

              {/* Gentle glow sparkle when touched - NO NUMBER DIGIT */}
              {isCounted && (
                <span className="absolute -top-1.5 -right-1.5 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-amber-500 text-white flex items-center justify-center shadow-md ring-2 ring-white">
                  <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </span>
              )}
            </button>
          );
        };

        return (
          <div className="w-full max-w-2xl mx-auto space-y-4 text-center">
            {/* 1. Helper Bar (Tap-to-mark & Reset without revealing tapped count) */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-2 py-1">
              <div className="text-sm sm:text-base md:text-lg font-bold text-emerald-900 flex items-center gap-2">
                <span>
                  {safeCount === 0
                    ? 'Quan sát khung hình và chọn số lượng đúng:'
                    : `Chạm vào từng ${getItemLabel(question.itemType)} để đánh dấu khi đếm:`}
                </span>
              </div>
              {safeCount > 0 && countedIndices.length > 0 && (
                <button
                  type="button"
                  onClick={() => setCountedIndices([])}
                  className="math-reset-btn"
                >
                  <RotateCcw className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                  <span>Đếm lại</span>
                </button>
              )}
            </div>

            {/* 2. Clean Neutral Interactive Counting Stage */}
            <div
              className={`relative ${stagePaddingClass} ${stageBgClass} ${stageMinHeightClass} rounded-3xl border-3 shadow-inner flex flex-col items-center justify-center overflow-hidden transition-all`}
            >
              {/* Exactly render question.count items */}
              {safeCount === 0 ? (
                <div className="py-2 px-4 flex flex-col items-center justify-center w-full max-w-md mx-auto">
                  {isLotusPond ? (
                    <button
                      type="button"
                      onClick={() => sound.playPop()}
                      className="relative w-56 h-40 sm:w-72 sm:h-52 md:w-80 md:h-56 flex items-center justify-center cursor-pointer active:scale-98 transition-transform"
                      title="Chiếc lá sen"
                    >
                      <CuteLotusLeafSvg />
                    </button>
                  ) : (
                    <div className="w-48 h-32 sm:w-60 sm:h-40 flex items-center justify-center rounded-3xl bg-white/80 border-2 border-dashed border-amber-300" />
                  )}
                </div>
              ) : safeCount <= 6 ? (
                <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-6 md:gap-8 w-full max-w-xl mx-auto py-1">
                  {Array.from({ length: safeCount }).map((_, idx) => renderSingleItemBtn(idx))}
                </div>
              ) : (
                /* 7-10 objects: Two organized rows for easy counting */
                <div className="flex flex-col items-center justify-center gap-3 sm:gap-4 md:gap-5 w-full max-w-xl mx-auto py-1">
                  {/* Row 1 */}
                  <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 md:gap-5">
                    {Array.from({ length: Math.ceil(safeCount / 2) }).map((_, idx) => renderSingleItemBtn(idx))}
                  </div>
                  {/* Row 2 */}
                  <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 md:gap-5">
                    {Array.from({ length: Math.floor(safeCount / 2) }).map((_, idx) =>
                      renderSingleItemBtn(Math.ceil(safeCount / 2) + idx)
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* 3. Big Number Answer Buttons (Touchscreen optimized, large bold digits) */}
            <div className="space-y-2 pt-1">
              <p className="text-sm sm:text-base font-extrabold text-slate-700">
                Chọn số lượng đúng
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-xl mx-auto">
                {shuffleMathOptions(question.options, `m1-${question.id}-${currentIdx}-${sessionSeed}`).map((opt) => {
                  const isSelected = hasSubmitted && selectedOption === opt;
                  let btnStyle =
                    'bg-white border-3 border-amber-300 text-amber-950 hover:bg-amber-100 hover:border-amber-400 shadow-md hover:shadow-lg';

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
                        setSelectedOption(opt);
                        handleAnswerSubmit(opt === question.count);
                      }}
                      className={`min-h-[76px] sm:min-h-[88px] rounded-3xl math-option-digit transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer btn-game-3d ${btnStyle}`}
                    >
                      <span>{opt}</span>
                      {isSelected && hasSubmitted && (
                        isCorrect ? (
                          <CheckCircle2 className="w-7 h-7 sm:w-8 sm:h-8 text-white shrink-0" />
                        ) : (
                          <XCircle className="w-7 h-7 sm:w-8 sm:h-8 text-white shrink-0" />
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
