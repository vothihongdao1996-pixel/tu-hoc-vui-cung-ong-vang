import React, { useState, useEffect, useMemo } from 'react';
import { Volume2, CheckCircle2, Home } from 'lucide-react';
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
import { ToneMarkSvg, VietnameseToneKey } from '../components/VietnameseToneMark';
import { GhepVanQuestion } from '../data/questions';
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
import { getPhonicsEntry } from '../utils/vietnamesePhonics';
import {
  VietnameseToneName,
  normalizeToneName,
  getToneSpokenLabel,
  composeVietnameseSyllable,
  buildSyllableSpellingGuide,
} from '../utils/vietnameseSyllableComposer';

interface VietnameseGame2Props {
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

export const VietnameseGame2_GhepVan: React.FC<VietnameseGame2Props> = ({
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
    () => getRichBankForGameBySemester<GhepVanQuestion>(game.id, resolvedSemester),
    [game.id, resolvedSemester]
  );

  const approvedWeekMap = useMemo(
    () => getApprovedWeekMapForGame(game.id, resolvedSemester),
    [game.id, resolvedSemester]
  );

  const weekFilteredBank = useMemo(() => {
    if (!isWeekFilterActive(weekFilter)) return fullSemesterBank;
    return filterPoolByWeekScope(fullSemesterBank, weekFilter, resolvedSemester, approvedWeekMap, 18);
  }, [fullSemesterBank, approvedWeekMap, resolvedSemester, weekFilter?.mode, weekFilter?.completedWeek]);

  const activePool: GhepVanQuestion[] = useMemo(() => {
    if (activeAssignment && assignedBankQuestions.length > 0) {
      const usedRichIds = new Set<string>(
        assignedBankQuestions
          .filter((b) => b.data && Array.isArray(b.data.rhymeOptions))
          .map((b) => (b.data as GhepVanQuestion).id)
      );
      let unusedIdx = 0;
      const unusedFallbacks = fullSemesterBank.filter((q) => !usedRichIds.has(q.id));
      const fallbackRich =
        (assignedBankQuestions.find((b) => b.data && Array.isArray(b.data.rhymeOptions))
          ?.data as GhepVanQuestion | undefined) ?? fullSemesterBank[0];
      return assignedBankQuestions
        .map((b) => {
          if (b.data && Array.isArray(b.data.rhymeOptions)) {
            return b.data as GhepVanQuestion;
          }
          const uniqueFallback = unusedFallbacks[unusedIdx++];
          return uniqueFallback ?? fallbackRich;
        })
        .filter(Boolean);
    }
    if (weekFilteredBank.length === 0) return [];
    if (resolvedSemester === 'hk1') {
      return sampleSmartVnHk1Session('tv-4', weekFilteredBank, {
        count: Math.min(10, weekFilteredBank.length),
        weekFilter,
        weekMap: approvedWeekMap,
        defaultWeek: 18,
        studentId: student?.id,
        scopeKey: weekFilterKey,
      });
    }
    return sampleGameSession('tv-4', weekFilteredBank, {
      count: Math.min(10, weekFilteredBank.length),
      semesterKey: weekFilterKey,
    });
  }, [activeAssignment, assignedBankQuestions, weekFilteredBank, approvedWeekMap, resolvedSemester, weekFilter?.mode, weekFilter?.completedWeek, student?.id, weekFilterKey, sessionSeed]);

  const safePool = activePool.length > 0 ? activePool : fullSemesterBank;
  const question: GhepVanQuestion = safePool[currentIdx % safePool.length];
  const hasInitialSound = Boolean(question.initialSound && question.initialSound.trim().length > 0);
  const targetTone = normalizeToneName(question.tone);

  // Không tự động chọn sẵn đáp án đúng khi bắt đầu mỗi câu hỏi
  const [selectedInitial, setSelectedInitial] = useState<string | null>(null);
  const [selectedRhyme, setSelectedRhyme] = useState<string | null>(null);
  const [selectedTone, setSelectedTone] = useState<VietnameseToneName | null>(null);
  const [incompleteNotice, setIncompleteNotice] = useState<string | null>(null);

  useEffect(() => {
    setSelectedStandardOpt(null);
    setSelectedInitial(null);
    setSelectedRhyme(null);
    setSelectedTone(null);
    setIncompleteNotice(null);
  }, [currentIdx, question.id, sessionSeed, weekFilterKey]);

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
    const hasRich = bankQ.data && Array.isArray(bankQ.data.rhymeOptions);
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
          instructions="Em hãy đọc kỹ câu hỏi và chọn đáp án đúng nhé!"
          hint={bankQ.hint}
          explanation={bankQ.explanation}
          onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
          onRestartGame={() => {
            setCurrentIdx(0);
            setSelectedStandardOpt(null);
            setSessionSeed((s) => s + 1);
          }}
          weekFilter={weekFilter}
          onChangeWeek={onChangeWeek}
          onBackToMenu={onBackToMenu}
        >
          {({ handleAnswerSubmit, hasSubmitted, isCorrect }) => (
            <div className="w-full max-w-xl mx-auto space-y-5 text-center">
              <div className="grid grid-cols-2 gap-3.5 max-w-lg mx-auto">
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
                    className={`min-h-[80px] py-3.5 px-4 rounded-2xl font-black text-[34px] sm:text-[42px] leading-[1.35] shadow-md transition-all cursor-pointer btn-game-3d ${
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

  // Phát âm chuẩn Tiếng Việt lớp 1 ngay khi học sinh chạm vào từng thẻ
  const handleSelectInitial = (init: string) => {
    setSelectedInitial(init);
    setIncompleteNotice(null);
    sound.speakPhonicsSound(init, { repeat: 1 });
  };

  const handleSelectRhyme = (rhyme: string) => {
    setSelectedRhyme(rhyme);
    setIncompleteNotice(null);
    if (getPhonicsEntry(rhyme)) {
      sound.speakPhonicsSound(rhyme, { repeat: 1 });
    } else {
      sound.speakVietnamese(rhyme, undefined, {
        skipMathFormatting: true,
        skipVietnamesePhonicsFormatting: true,
        rate: 0.82,
      });
    }
  };

  const handleSelectTone = (tone: VietnameseToneName) => {
    setSelectedTone(tone);
    setIncompleteNotice(null);
    sound.speakVietnamese(getToneSpokenLabel(tone), undefined, {
      skipMathFormatting: true,
      skipVietnamesePhonicsFormatting: true,
      rate: 0.85,
    });
  };

  // Ghép trung thực tiếng theo lựa chọn hiện tại của học sinh (tuyệt đối không tiết lộ đáp án đúng)
  const effectiveInitial = hasInitialSound ? selectedInitial : '';
  const isAllSelected =
    (hasInitialSound ? selectedInitial !== null : true) &&
    selectedRhyme !== null &&
    selectedTone !== null;

  const getComposedDisplay = (): { text: string; isPlaceholder: boolean } => {
    if (isAllSelected && selectedRhyme && selectedTone) {
      return {
        text: composeVietnameseSyllable(effectiveInitial || '', selectedRhyme, selectedTone),
        isPlaceholder: false,
      };
    }
    if (selectedRhyme && selectedTone) {
      const partial = composeVietnameseSyllable('', selectedRhyme, selectedTone);
      return { text: hasInitialSound ? `…${partial}` : partial, isPlaceholder: false };
    }
    if (selectedInitial && selectedRhyme) {
      return { text: `${selectedInitial}${selectedRhyme}`, isPlaceholder: false };
    }
    if (selectedInitial) {
      return { text: `${selectedInitial}…`, isPlaceholder: false };
    }
    if (selectedRhyme) {
      return { text: hasInitialSound ? `…${selectedRhyme}` : selectedRhyme, isPlaceholder: false };
    }
    return { text: '…', isPlaceholder: true };
  };

  const composedDisplay = getComposedDisplay();

  const spellingGuide = buildSyllableSpellingGuide(
    question.initialSound || '',
    question.rhyme,
    targetTone,
    question.resultWord
  );

  const handlePlaySpellingAndRead = () => {
    sound.speakVietnamese(spellingGuide.speech, undefined, {
      skipMathFormatting: true,
      skipVietnamesePhonicsFormatting: true,
      rate: 0.8,
    });
  };

  // Chuẩn hóa danh sách thanh điệu không bị trùng lặp
  const normalizedToneChoices = useMemo(() => {
    const seen = new Set<VietnameseToneName>();
    const list: VietnameseToneName[] = [];
    for (const item of question.toneOptions) {
      const key = normalizeToneName(item.name);
      if (!seen.has(key)) {
        seen.add(key);
        list.push(key);
      }
    }
    return list;
  }, [question.id, question.toneOptions]);

  const stepRhymeNumber = hasInitialSound ? 2 : 1;
  const stepToneNumber = hasInitialSound ? 3 : 2;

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
      promptText={question.prompt}
      speechText={question.prompt}
      instructions={
        hasInitialSound
          ? 'Em hãy lần lượt chọn âm đầu, vần và dấu thanh để ghép tiếng, rồi bấm Kiểm tra nhé!'
          : 'Em hãy chọn vần và dấu thanh để ghép tiếng, rồi bấm Kiểm tra nhé!'
      }
      hint={question.hint}
      explanation={`Đúng rồi! ${spellingGuide.display}`}
      explanationSpeech={`Đúng rồi! ${spellingGuide.speech}`}
      hintLevel2={
        hasInitialSound
          ? `Con hãy đọc chậm tiếng “${question.resultWord}” để nghe rõ âm đầu, vần rồi chọn đúng dấu thanh nhé!`
          : `Con hãy đọc chậm tiếng “${question.resultWord}” để nghe rõ vần và dấu thanh nhé!`
      }
      onNextQuestion={() => setCurrentIdx((prev) => prev + 1)}
      onRestartGame={() => {
        setCurrentIdx(0);
        setSessionSeed((s) => s + 1);
      }}
      weekFilter={weekFilter}
          onChangeWeek={onChangeWeek}
          onBackToMenu={onBackToMenu}
    >
      {({ handleAnswerSubmit, hasSubmitted, isCorrect }) => (
        <div className="w-full max-w-3xl mx-auto space-y-4 sm:space-y-5 text-center">
          {/* 1. Hình ảnh minh họa trực quan & Tiếng mục tiêu */}
          <div className="p-4 sm:p-5 bg-gradient-to-r from-amber-50 via-white to-emerald-50 rounded-3xl border-2 border-emerald-200 shadow-sm flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5">
            {question.imageEmoji && (
              <span
                className="text-[68px] sm:text-[84px] leading-none select-none shrink-0"
                role="img"
                aria-label={question.meaning}
              >
                {question.imageEmoji}
              </span>
            )}
            <div className="text-center sm:text-left">
              <p className="text-lg sm:text-2xl font-extrabold text-emerald-950 leading-snug">
                Em hãy ghép tiếng{' '}
                <strong className="text-3xl sm:text-4xl font-black text-rose-600 inline-block">
                  “{question.resultWord}”
                </strong>
              </p>
            </div>
          </div>

          {/* 2. Bảng ghép tiếng kiểu bộ đồ dùng học Tiếng Việt lớp 1 */}
          <div className="p-4 sm:p-6 bg-gradient-to-b from-amber-50/90 to-white rounded-3xl border-3 border-amber-300 shadow-md space-y-4 sm:space-y-5">
            <div className="text-sm sm:text-base font-black text-amber-900 tracking-wide">
              BÉ VUI GHÉP TIẾNG
            </div>

            {/* Bước 1: Chọn âm đầu (chỉ hiển thị với tiếng có âm đầu) */}
            {hasInitialSound && (
              <div className="p-3.5 sm:p-4 bg-white rounded-3xl border-2 border-amber-200 shadow-inner space-y-3">
                <div className="flex items-center justify-between px-1">
                  <span className="text-sm sm:text-base font-black text-amber-900">
                    Bước 1: Chọn âm đầu
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {question.initialSoundOptions.map((init) => {
                    const isSelected = selectedInitial === init;
                    return (
                      <button
                        key={init}
                        type="button"
                        disabled={hasSubmitted}
                        onClick={() => handleSelectInitial(init)}
                        className={`min-h-[76px] sm:min-h-[92px] py-2.5 px-2 rounded-2xl font-black transition-all flex items-center justify-center overflow-visible cursor-pointer select-none whitespace-nowrap normal-case leading-[1.35] text-[40px] sm:text-[48px] md:text-[52px] btn-game-3d ${
                          isSelected
                            ? 'bg-amber-500 text-white shadow-md ring-3 ring-amber-300'
                            : 'bg-amber-50 hover:bg-amber-100 text-slate-900 border-2 border-amber-200'
                        }`}
                      >
                        <span className="inline-block leading-[1.35]">{init}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Bước 2: Chọn vần */}
            <div className="p-3.5 sm:p-4 bg-white rounded-3xl border-2 border-sky-200 shadow-inner space-y-3">
              <div className="flex items-center justify-between px-1">
                <span className="text-sm sm:text-base font-black text-sky-900">
                  Bước {stepRhymeNumber}: Chọn vần
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {question.rhymeOptions.map((rhyme) => {
                  const isSelected = selectedRhyme === rhyme;
                  const isLongRhyme = rhyme.length >= 3;
                  return (
                    <button
                      key={rhyme}
                      type="button"
                      disabled={hasSubmitted}
                      onClick={() => handleSelectRhyme(rhyme)}
                      className={`min-h-[76px] sm:min-h-[92px] py-2.5 px-2 rounded-2xl font-black transition-all flex items-center justify-center overflow-visible cursor-pointer select-none whitespace-nowrap normal-case leading-[1.35] btn-game-3d ${
                        isLongRhyme
                          ? 'text-[36px] sm:text-[44px] md:text-[48px]'
                          : 'text-[40px] sm:text-[48px] md:text-[52px]'
                      } ${
                        isSelected
                          ? 'bg-sky-500 text-white shadow-md ring-3 ring-sky-300'
                          : 'bg-sky-50 hover:bg-sky-100 text-slate-900 border-2 border-sky-200'
                      }`}
                    >
                      <span className="inline-block leading-[1.35]">{rhyme}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bước 3: Chọn thanh (dùng kí hiệu dấu thanh trực quan chuẩn SGK) */}
            <div className="p-3.5 sm:p-4 bg-white rounded-3xl border-2 border-rose-200 shadow-inner space-y-3">
              <div className="flex items-center justify-between px-1">
                <span className="text-sm sm:text-base font-black text-rose-900">
                  Bước {stepToneNumber}: Chọn thanh
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {normalizedToneChoices.map((toneKey) => {
                  const isSelected = selectedTone === toneKey;
                  const spokenLabel = getToneSpokenLabel(toneKey);
                  return (
                    <button
                      key={toneKey}
                      type="button"
                      disabled={hasSubmitted}
                      aria-label={spokenLabel}
                      onClick={() => handleSelectTone(toneKey)}
                      className={`min-h-[76px] sm:min-h-[92px] py-2.5 px-3 rounded-2xl font-black transition-all flex items-center justify-center overflow-visible cursor-pointer select-none btn-game-3d ${
                        isSelected
                          ? 'bg-rose-500 text-white shadow-md ring-3 ring-rose-300'
                          : 'bg-rose-50 hover:bg-rose-100 text-slate-900 border-2 border-rose-200'
                      }`}
                    >
                      {toneKey === 'ngang' ? (
                        <span className="text-lg sm:text-xl font-black leading-tight">
                          Không dấu
                        </span>
                      ) : (
                        <ToneMarkSvg
                          tone={toneKey as VietnameseToneKey}
                          className="w-11 h-11 sm:w-13 sm:h-13 md:w-14 md:h-14"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Khung hiển thị tiếng học sinh ghép được (trung tính, không tiết lộ đáp án trước khi kiểm tra) */}
            <div className="p-4 sm:p-5 bg-gradient-to-r from-amber-50 via-white to-amber-50 rounded-3xl border-3 border-dashed border-amber-300 flex flex-col items-center justify-center gap-3">
              <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5">
                <span className="text-base sm:text-lg font-extrabold text-slate-700">
                  Tiếng em ghép được:
                </span>
                <span
                  className={`min-w-[120px] sm:min-w-[150px] px-7 py-2 rounded-3xl shadow-sm border-2 font-black leading-[1.35] text-[48px] sm:text-[56px] md:text-[62px] select-none ${
                    hasSubmitted && isCorrect
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-400'
                      : hasSubmitted && isCorrect === false
                        ? 'bg-rose-50 text-rose-700 border-rose-300'
                        : composedDisplay.isPlaceholder
                          ? 'bg-white text-slate-300 border-amber-200'
                          : 'bg-white text-slate-900 border-amber-300'
                  }`}
                >
                  {composedDisplay.text}
                </span>
              </div>

              {/* Chỉ sau khi ghép đúng: hiển thị đánh vần & nút nghe đánh vần + đọc trơn */}
              {hasSubmitted && isCorrect && (
                <div className="pt-1 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <span className="text-base sm:text-lg font-extrabold text-emerald-800 bg-emerald-50 px-4 py-2 rounded-2xl border border-emerald-200">
                    {spellingGuide.display}
                  </span>
                  <button
                    type="button"
                    onClick={handlePlaySpellingAndRead}
                    className="px-5 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm sm:text-base flex items-center gap-2 shadow-md transition-all active:scale-95 cursor-pointer"
                  >
                    <Volume2 className="w-5 h-5" />
                    Nghe đánh vần và đọc trơn
                  </button>
                </div>
              )}
            </div>

            {incompleteNotice && !hasSubmitted && (
              <p className="text-sm sm:text-base font-bold text-amber-800 bg-amber-100/80 border border-amber-300 rounded-2xl py-2 px-4">
                {incompleteNotice}
              </p>
            )}

            {/* 4. Nút kiểm tra */}
            {!hasSubmitted && (
              <button
                type="button"
                onClick={() => {
                  if (!isAllSelected) {
                    const msg = hasInitialSound
                      ? 'Con hãy chọn đủ âm đầu, vần và dấu thanh trước khi kiểm tra nhé!'
                      : 'Con hãy chọn đủ vần và dấu thanh trước khi kiểm tra nhé!';
                    setIncompleteNotice(msg);
                    sound.speakVietnamese(msg);
                    return;
                  }
                  const checkCorrect =
                    (effectiveInitial || '') === (question.initialSound || '') &&
                    selectedRhyme === question.rhyme &&
                    selectedTone === targetTone;
                  handleAnswerSubmit(checkCorrect);
                }}
                className="w-full h-16 sm:h-18 rounded-3xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-black text-lg sm:text-xl shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer btn-game-3d"
              >
                <CheckCircle2 className="w-6 h-6 text-white" />
                KIỂM TRA
              </button>
            )}
          </div>
        </div>
      )}
    </GameContainer>
  );
};
