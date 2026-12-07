/**
 * Question Bank Manager (Ngân hàng câu hỏi chuẩn hóa & mở rộng)
 * Quản lý ngân hàng câu hỏi chuẩn hóa GDPT 2018 cho 45 trò chơi Toán & Tiếng Việt
 * Hỗ trợ giáo viên: Xem, thêm mới, chỉnh sửa, xem trước (chơi thử), duyệt và ẩn câu hỏi
 */

import { AssignmentItem, Semester, WeekFilterConfig } from '../types';
import { ALL_GAMES, getGameNameForSemester } from '../data/curriculum';
import { classifyQuestionSemester } from './semesterClassifier';
import {
  filterPoolByWeekScope,
  getWeekFilterSummaryLabel,
  isWeekFilterActive,
} from './weekFilter';
import {
  dedupeQuestionsByIdAndContent,
  fisherYatesShuffle,
  getQuestionContentFingerprint,
  loadAssignmentRecentState,
  parseAssignmentScopeFromInstructions,
  saveAssignmentRecentState,
} from './questionDeduplicator';
import { buildToneExplanation } from '../components/VietnameseToneMark';
import {
  buildFindRhymeExplanation,
  buildSyllableSpellingGuide,
  normalizeToneName,
} from './vietnameseSyllableComposer';
import {
  isFirebaseVerifiedUserSignedIn,
  isFirebaseSuperAdminSignedIn,
  upsertCustomQuestionInFirestore,
  fetchCustomQuestionsFromFirestore,
  upsertQuestionOverrideInFirestore,
  fetchQuestionOverridesFromFirestore,
} from './firestoreStore';
import {
  DEM_SO_QUESTIONS,
  DemSoQuestion,
} from '../data/questions';
import {
  FIND_RHYME_QUESTIONS,
  FindRhymeQuestion,
} from '../data/questionsAll';
import {
  MATH1_DEM_SO_BANK30,
  MATH2_MISSING_NUMBER_BANK30,
  MATH3_GROUP_MATCH_BANK30,
  MATH4_SO_SANH_BANK30,
  MATH5_SYMBOL_COMPARE_BANK30,
  MATH6_ORDER_NUMBERS_BANK30,
  MATH7_PHEP_CONG_BANK30,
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
import { MATH20_MARKET_BANK } from '../data/questionsMath20Market';
import {
  MATH1_WEEKLY_HK1,
  MATH2_WEEKLY_HK1,
  MATH3_WEEKLY_HK1,
} from '../data/questionsMathHk1WeeklyNB1';
import {
  MATH4_WEEKLY_HK1,
  MATH7_WEEKLY_HK1,
  MATH8_WEEKLY_HK1,
  MATH10_WEEKLY_HK1,
} from '../data/questionsMathHk1WeeklyNB2';
import {
  MATH5_WEEKLY_HK1,
  MATH6_WEEKLY_HK1,
  MATH9_WEEKLY_HK1,
} from '../data/questionsMathHk1WeeklyTH1';
import {
  MATH11_WEEKLY_HK1,
  MATH15_WEEKLY_HK1,
  MATH19_WEEKLY_HK1,
} from '../data/questionsMathHk1WeeklyTH2';
import { MATH12_WEEKLY_HK1 } from '../data/questionsMathHk1WeeklyVD1';
import {
  MATH20_WEEKLY_HK1,
  MATH22_WEEKLY_HK1,
  MATH24_WEEKLY_HK1,
} from '../data/questionsMathHk1WeeklyVD2';
import {
  TV1_CHU_CAI_BANK30,
  TV2_AUDIO_LETTER_BANK30,
  TV3_MATCH_LETTER_BANK30,
  TV4_GHEP_VAN_BANK30,
  TV5_FIND_RHYME_BANK30,
  TV6_RHYME_CHOICE_BANK30,
  TV7_TONE_BANK30,
  TV8_SPELLING_MACHINE_BANK30,
  TV9_SPELLING_BANK30,
  TV10_GHEP_TU_BANK30,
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
import {
  MATH21_DAILY_CLOCK_QUESTIONS,
  MATH22_SHARING_QUESTIONS,
  MATH23_MEASURE_QUESTIONS,
  MATH24_GEOMETRY_QUESTIONS,
  MATH25_CALENDAR_QUESTIONS,
} from '../data/questionsMathApplied5';
import {
  TV5_ADVANCED_DRAFT_QUESTIONS,
  TV17_ADVANCED_DRAFT_QUESTIONS,
} from '../data/questionsVietnameseAdvanced';
import {
  MATH9_BATCH1_QUESTIONS,
  MATH10_BATCH1_QUESTIONS,
  TV6_BATCH1_QUESTIONS,
  TV15_BATCH1_QUESTIONS,
} from '../data/questionsBatch1';
import {
  TV11_WEEK18_QUESTIONS,
  TV12_WEEK18_QUESTIONS,
  TV13_WEEK18_QUESTIONS,
  TV14_WEEK18_QUESTIONS,
  TV16_WEEK18_QUESTIONS,
  TV18_WEEK18_QUESTIONS,
  TV19_WEEK18_QUESTIONS,
  TV20_WEEK18_QUESTIONS,
} from '../data/questionsWeek18Plus';
import {
  TV2_REMAINING_QUESTIONS,
  TV3_REMAINING_QUESTIONS,
  TV4_REMAINING_QUESTIONS,
  TV7_REMAINING_QUESTIONS,
  TV8_REMAINING_QUESTIONS,
  TV9_REMAINING_QUESTIONS,
  TV10_REMAINING_QUESTIONS,
  TV11_EXTRA_QUESTION,
  TV12_EXTRA_QUESTION,
  TV16_EXTRA_QUESTION,
  TV18_EXTRA_QUESTION,
  TV19_EXTRA_QUESTION,
  TV20_EXTRA_QUESTION,
} from '../data/questionsVietnameseRemaining';
import {
  MATH3_EXPANDED_QUESTIONS,
  MATH6_EXPANDED_QUESTIONS,
  MATH8_EXPANDED_QUESTIONS,
  MATH11_EXPANDED_QUESTIONS,
  MATH12_EXPANDED_QUESTIONS,
  MATH13_EXPANDED_QUESTIONS,
  MATH14_EXPANDED_QUESTIONS,
  MATH15_EXPANDED_QUESTIONS,
  MATH16_EXPANDED_QUESTIONS,
  MATH17_EXPANDED_QUESTIONS,
  MATH18_EXPANDED_QUESTIONS,
  MATH19_EXPANDED_QUESTIONS,
  MATH20_EXPANDED_QUESTIONS,
} from '../data/questionsMathExpanded';
import {
  MATH2_HK1_EXTRA,
  MATH5_HK1_EXTRA,
  MATH6_HK1_EXTRA,
  MATH7_HK2_EXTRA,
  MATH8_HK1_EXTRA,
  MATH8_HK2_EXTRA,
  MATH9_HK1_EXTRA,
  MATH11_HK1_EXTRA,
  MATH12_HK1_EXTRA,
  MATH20_HK1_EXTRA,
  MATH22_HK1_EXTRA,
  MATH24_HK2_EXTRA,
  TV2_HK2_EXTRA,
  TV3_HK2_EXTRA,
  TV7_HK2_EXTRA,
  TV9_HK2_EXTRA,
  TV16_HK1_EXTRA,
  TV16_HK2_EXTRA,
} from '../data/questionsSemesterBank';
import {
  TV21_SELECT_WORD_HK1,
  TV22_COMPLETE_SENTENCE_HK1,
  TV23_SPELLING_APPLY_HK1,
  TV24_SENTENCE_TRAIN_HK1,
  TV25_SUPER_EAR_HK1,
  TV26_PICTURE_PAIR_HK1,
  TV27_PICTURE_SENTENCE_HK1,
} from '../data/questionsVietnameseAppliedHK1';
import {
  TV1_WEEKLY_HK1,
  TV2_WEEKLY_HK1,
  TV3_WEEKLY_HK1,
  TV8_WEEKLY_HK1,
} from '../data/questionsVnHk1WeeklyNB';
import {
  TV4_WEEKLY_HK1,
  TV5_WEEKLY_HK1,
  TV6_WEEKLY_HK1,
  TV7_WEEKLY_HK1,
  TV9_WEEKLY_HK1,
} from '../data/questionsVnHk1WeeklyTH';
import {
  TV21_WEEKLY_HK1,
  TV22_WEEKLY_HK1,
  TV23_WEEKLY_HK1,
  TV24_WEEKLY_HK1,
  TV25_WEEKLY_HK1,
  TV26_WEEKLY_HK1,
  TV27_WEEKLY_HK1,
  TV16_WEEKLY_HK1,
} from '../data/questionsVnHk1WeeklyVD';
import {
  TV2_WEEKLY_HK2,
  TV3_WEEKLY_HK2,
  TV7_WEEKLY_HK2,
} from '../data/questionsVnHk2WeeklyNB';
import {
  TV9_WEEKLY_HK2,
  TV10_WEEKLY_HK2,
  TV11_WEEKLY_HK2,
  TV12_WEEKLY_HK2,
} from '../data/questionsVnHk2WeeklyTH1';
import { TV13_WEEKLY_HK2 } from '../data/questionsVnHk2WeeklyTv13';
import { TV14_WEEKLY_HK2 } from '../data/questionsVnHk2WeeklyTv14';
import { TV15_WEEKLY_HK2 } from '../data/questionsVnHk2WeeklyTv15';
import { TV16_WEEKLY_HK2 } from '../data/questionsVnHk2WeeklyTv16';
import { TV17_WEEKLY_HK2 } from '../data/questionsVnHk2WeeklyTv17';
import { TV18_WEEKLY_HK2 } from '../data/questionsVnHk2WeeklyTv18';
import { TV19_WEEKLY_HK2 } from '../data/questionsVnHk2WeeklyTv19';
import { TV20_WEEKLY_HK2 } from '../data/questionsVnHk2WeeklyTv20';
import {
  MATH2_WEEKLY_HK2,
  MATH5_WEEKLY_HK2,
  MATH6_WEEKLY_HK2,
  MATH13_WEEKLY_HK2,
  MATH14_WEEKLY_HK2,
} from '../data/questionsMathHk2WeeklyNum';
import {
  MATH7_WEEKLY_HK2,
  MATH8_WEEKLY_HK2,
  MATH9_WEEKLY_HK2,
  MATH11_WEEKLY_HK2,
  MATH12_WEEKLY_HK2,
} from '../data/questionsMathHk2WeeklyCalc';
import {
  MATH16_WEEKLY_HK2,
  MATH17_WEEKLY_HK2,
  MATH18_WEEKLY_HK2,
  MATH20_WEEKLY_HK2,
  MATH21_WEEKLY_HK2,
  MATH22_WEEKLY_HK2,
  MATH23_WEEKLY_HK2,
  MATH24_WEEKLY_HK2,
  MATH25_WEEKLY_HK2,
} from '../data/questionsMathHk2WeeklyLife';

function normalizeHk2LegacyWeek(
  gameId: string,
  items: StandardBankQuestion[],
  fallbackWeek: number
): StandardBankQuestion[] {
  const safeWeek = Math.max(19, Math.min(35, fallbackWeek));
  return items.map((q) => {
    if (classifyQuestionSemester(gameId, q) === 'hk2' && (typeof q.week !== 'number' || q.week < 19 || q.week > 35)) {
      return { ...q, week: safeWeek };
    }
    return q;
  });
}

export interface StandardBankQuestion {
  id: string;
  gameId: string;
  gameName: string;
  subject: 'math' | 'vietnamese';
  semester?: Semester;
  topic: string;
  week: number;
  level: 1 | 2 | 3;
  prompt: string;
  options: string[];
  correctAnswer: string;
  hint: string;
  explanation: string;
  imageEmoji?: string;
  itemCount?: number; // Số lượng đối tượng thực tế cần đếm/minh họa
  itemType?: string;  // Loại đối tượng ('bee', 'strawberry', 'carrot', 'flower', 'star', 'apple', 'fish', etc.)
  itemGraphicType?: string; // 'bee_svg' | 'strawberry' | 'carrot' | 'flower' | 'star' | 'apple' | 'fish'
  status: 'approved' | 'pending' | 'hidden';
  validationStatus?: 'valid' | 'needs_review'; // 'needs_review' nếu phát hiện hình ảnh/phương án không khớp đáp án
  validationNotes?: string; // Ghi chú sư phạm khi phát hiện lỗi không khớp
  isOriginal: boolean;
  isCustom?: boolean;
  createdAt: string;
  createdBy?: string;
  data?: any;
}

const STORAGE_KEYS = {
  BANK_OVERRIDES: 'ongvang_bank_question_overrides',
  CUSTOM_QUESTIONS: 'ongvang_bank_custom_questions',
};

// ItemType to Emoji for DemSo questions
const DEM_SO_ITEM_META: Record<string, { emoji: string; label: string }> = {
  bee: { emoji: '🐝', label: 'chú ong vàng' },
  strawberry: { emoji: '🍓', label: 'quả dâu tây' },
  carrot: { emoji: '🥕', label: 'củ cà rốt' },
  flower: { emoji: '🌻', label: 'bông hoa hướng dương' },
  star: { emoji: '⭐', label: 'ngôi sao' },
  apple: { emoji: '🍎', label: 'quả táo đỏ' },
  banana: { emoji: '🍌', label: 'quả chuối vàng' },
  orange: { emoji: '🍊', label: 'quả cam chín' },
  watermelon: { emoji: '🍉', label: 'miếng dưa hấu' },
  grape: { emoji: '🍇', label: 'chùm nho tím' },
  butterfly: { emoji: '🦋', label: 'chú bướm xinh' },
  fish: { emoji: '🐠', label: 'chú cá vàng' },
  duck: { emoji: '🦆', label: 'chú vịt con' },
  chick: { emoji: '🐥', label: 'chú gà con' },
  rabbit: { emoji: '🐰', label: 'chú thỏ trắng' },
  balloon: { emoji: '🎈', label: 'quả bóng bay' },
  pencil: { emoji: '✏️', label: 'chiếc bút chì' },
  book: { emoji: '📘', label: 'quyển sách' },
  leaf: { emoji: '🍃', label: 'chiếc lá xanh' },
  cupcake: { emoji: '🧁', label: 'chiếc bánh ngọt' },
};

export function demSoItemTypeToEmoji(type: string): string {
  return DEM_SO_ITEM_META[type]?.emoji || '🐝';
}

function dedupeById(items: StandardBankQuestion[]): StandardBankQuestion[] {
  const seen = new Set<string>();
  const result: StandardBankQuestion[] = [];
  for (const item of items) {
    if (item && item.id && !seen.has(item.id)) {
      seen.add(item.id);
      result.push(item);
    }
  }
  return result;
}

function uniqueOptionsWithAnswer(
  correct: string,
  candidates: string[],
  fallbacks: string[] = [],
  minCount = 3
): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  const pushIfNew = (val: string) => {
    const trimmed = (val || '').trim();
    const key = trimmed.toLowerCase();
    if (trimmed && !seen.has(key)) {
      seen.add(key);
      out.push(trimmed);
    }
  };
  pushIfNew(correct);
  for (const c of candidates) pushIfNew(c);
  for (const f of fallbacks) {
    if (out.length >= minCount) break;
    pushIfNew(f);
  }
  return out;
}

function tierFromIndex(index: number, total: number): 1 | 2 | 3 {
  if (total <= 3) return 1;
  const ratio = index / total;
  if (ratio < 0.34) return 1;
  if (ratio < 0.68) return 2;
  return 3;
}

/**
 * Chuyển đổi toàn bộ câu hỏi gốc của 45 trò chơi sang chuẩn StandardBankQuestion
 */
function getOriginalQuestionsForGame(gameId: string): StandardBankQuestion[] {
  const game = ALL_GAMES.find((g) => g.id === gameId);
  const gameName = game ? game.name : 'Trò chơi tương tác';
  const subject = game ? game.subject : 'math';
  const topic = game ? game.curriculumTopic : 'Kiến thức lớp 1';
  const week = game ? game.week : 1;

  // Helper xác định tuần cho câu hỏi Toán (cả HK I và HK II):
  // - Câu có trường week tường minh (bộ theo tuần mới) giữ nguyên tuần 1..18 hoặc 19..35
  // - Câu HK I gốc chưa gắn tuần đặt vào Tuần 18 (Ôn tập cuối HK I)
  // - Câu HK II gốc chưa gắn tuần đặt vào Tuần 35 (Ôn tập cuối HK II) để không lọt kiến thức vượt tuần vào Tuần 19–34
  const resolveMathHk1OrLegacyWeek = (qObj: any, fallbackWeek = week): number => {
    if (typeof qObj?.week === 'number') return qObj.week;
    const sem = classifyQuestionSemester(gameId, qObj);
    if (sem === 'hk1') return 18;
    if (sem === 'hk2') return 35;
    return fallbackWeek;
  };
  const normalizeLegacyMathHk1Extras = (items: StandardBankQuestion[]): StandardBankQuestion[] =>
    items.map((item) => {
      const sem = classifyQuestionSemester(gameId, item);
      if (sem === 'hk1' && !item.id.includes('-hk1-w')) {
        return { ...item, week: 18 };
      }
      if (sem === 'hk2' && !item.id.includes('-hk2-w')) {
        return { ...item, week: 35 };
      }
      return item;
    });

  switch (gameId) {
    // ==================== TOÁN HỌC (25 TRÒ CHƠI) ====================
    case 'math-1': { // Bé vui đếm số
      const allMath1 = [...MATH1_WEEKLY_HK1, ...MATH1_DEM_SO_BANK30];
      return allMath1.map((q, idx) => {
        const emoji = demSoItemTypeToEmoji(q.itemType);
        const repeatedEmoji = q.count === 0 ? '' : Array(q.count).fill(emoji).join(' ');
        const itemName = DEM_SO_ITEM_META[q.itemType]?.label || 'quả táo đỏ';

        return {
          id: q.id,
          gameId,
          gameName,
          subject,
          topic,
          week: resolveMathHk1OrLegacyWeek(q),
          level: tierFromIndex(idx, allMath1.length),
          prompt: q.prompt,
          options: q.options.map(String),
          correctAnswer: String(q.count),
          hint: q.hint,
          explanation: q.count === 0
            ? /lá sen|ao sen|sen/i.test(q.prompt)
              ? 'Đúng rồi! Trên chiếc lá sen không có chú ong nào cả (số lượng là 0).'
              : `Đúng rồi! Trong hình không có ${itemName} nào cả (số lượng là 0).`
            : `Đúng rồi! Có tất cả ${q.count} ${itemName}.`,
          imageEmoji: repeatedEmoji,
          itemCount: q.count,
          itemType: q.itemType,
          itemGraphicType: q.itemType === 'bee' ? 'bee_svg' : q.itemType,
          status: 'approved',
          validationStatus: 'valid',
          isOriginal: true,
          createdAt: '2026-01-01T00:00:00.000Z',
          createdBy: 'Bộ GDPT 2018 (Kết nối tri thức)',
          data: q,
        };
      });
    }

    case 'math-2': { // Tìm số còn thiếu
      const allMath2 = [...MATH2_WEEKLY_HK1, ...MATH2_WEEKLY_HK2, ...MATH2_MISSING_NUMBER_BANK30, ...MATH2_HK1_EXTRA];
      return allMath2.map((q, idx) => ({
        id: q.id,
        gameId,
        gameName,
        subject,
        topic: q.ruleDescription || topic,
        week: resolveMathHk1OrLegacyWeek(q),
        level: tierFromIndex(idx, allMath2.length),
        prompt: q.prompt,
        options: q.options.map(String),
        correctAnswer: String(q.correctAnswer),
        hint: q.hint,
        explanation: `Đúng rồi! Số còn thiếu là ${q.correctAnswer}. ${q.ruleDescription}!`,
        imageEmoji: '🚂',
        status: 'approved',
        validationStatus: 'valid',
        isOriginal: true,
        createdAt: '2026-01-01T00:00:00.000Z',
        createdBy: 'Bộ GDPT 2018 (Kết nối tri thức)',
        data: q,
      }));
    }

    case 'math-3': { // Ghép số với nhóm đồ vật
      const allMath3 = [...MATH3_WEEKLY_HK1, ...MATH3_GROUP_MATCH_BANK30];
      const baseMath3: StandardBankQuestion[] = allMath3.map((q, idx) => {
        const emoji = q.itemsEmoji || '🐠';
        const repeatedEmoji = q.count === 0 ? '' : Array(q.count).fill(emoji).join(' ');
        const itemType = q.itemsEmoji === '🐠' ? 'fish' : q.itemsEmoji === '🍓' ? 'strawberry' : 'star';

        return {
          id: q.id,
          gameId,
          gameName,
          subject,
          topic,
          week: resolveMathHk1OrLegacyWeek(q),
          level: tierFromIndex(idx, allMath3.length),
          prompt: q.prompt,
          options: q.options.map(String),
          correctAnswer: String(q.count),
          hint: q.hint,
          explanation: `Đúng rồi! Có tất cả ${q.count} ${q.label}!`,
          imageEmoji: repeatedEmoji,
          itemCount: q.count,
          itemType,
          itemGraphicType: itemType,
          status: 'approved',
          validationStatus: 'valid',
          isOriginal: true,
          createdAt: '2026-01-01T00:00:00.000Z',
          createdBy: 'Bộ GDPT 2018 (Kết nối tri thức)',
          data: q,
        };
      });
      return dedupeById([...baseMath3, ...normalizeLegacyMathHk1Extras(MATH3_EXPANDED_QUESTIONS)]);
    }

    case 'math-4': { // Ai nhiều hơn, ai ít hơn
      const allMath4 = [...MATH4_WEEKLY_HK1, ...MATH4_SO_SANH_BANK30];
      return allMath4.map((q, idx) => {
        const resolvedWeek = resolveMathHk1OrLegacyWeek(q);
        const wordLabel = q.correctSymbol === '>' ? 'nhiều hơn' : q.correctSymbol === '<' ? 'ít hơn' : 'bằng nhau';
        return {
          id: q.id,
          gameId,
          gameName,
          subject,
          topic,
          week: resolvedWeek,
          level: tierFromIndex(idx, allMath4.length),
          prompt: q.prompt,
          options: ['>', '<', '='],
          correctAnswer: q.correctSymbol,
          hint: q.hint,
          explanation: resolvedWeek === 3
            ? `Chính xác! ${q.leftCount} ${q.leftItem} ${wordLabel} ${q.rightCount} ${q.rightItem}!`
            : `Chính xác! ${q.leftCount} ${q.leftItem} so với ${q.rightCount} ${q.rightItem} -> dấu "${q.correctSymbol}"!`,
          imageEmoji: `${Array(q.leftCount).fill(q.leftEmoji).join(' ')} ⚖️ ${Array(q.rightCount).fill(q.rightEmoji).join(' ')}`,
          status: 'approved',
          validationStatus: 'valid',
          isOriginal: true,
          createdAt: '2026-01-01T00:00:00.000Z',
          createdBy: 'Bộ GDPT 2018 (Kết nối tri thức)',
          data: q,
        };
      });
    }

    case 'math-5': { // Điền dấu so sánh
      const allMath5 = [...MATH5_WEEKLY_HK1, ...MATH5_WEEKLY_HK2, ...MATH5_SYMBOL_COMPARE_BANK30, ...MATH5_HK1_EXTRA];
      return allMath5.map((q, idx) => ({
        id: q.id,
        gameId,
        gameName,
        subject,
        topic,
        week: resolveMathHk1OrLegacyWeek(q),
        level: tierFromIndex(idx, allMath5.length),
        prompt: q.prompt,
        options: ['>', '<', '='],
        correctAnswer: q.correctSymbol,
        hint: q.hint,
        explanation: `Chính xác! ${q.numA} ${q.correctSymbol} ${q.numB}!`,
        imageEmoji: '🔣',
        status: 'approved',
        isOriginal: true,
        createdAt: '2026-01-01T00:00:00.000Z',
        createdBy: 'Bộ GDPT 2018 (Kết nối tri thức)',
        data: q,
      }));
    }

    case 'math-6': { // Sắp xếp các số
      const allMath6 = [...MATH6_WEEKLY_HK1, ...MATH6_WEEKLY_HK2, ...MATH6_ORDER_NUMBERS_BANK30, ...MATH6_HK1_EXTRA];
      const baseMath6: StandardBankQuestion[] = allMath6.map((q, idx) => {
        const correctStr = q.correctOrder.join(' - ');
        const reversedStr = [...q.correctOrder].reverse().join(' - ');
        const origStr = q.numbers.join(' - ');
        const swapped = q.correctOrder.length >= 2
          ? [q.correctOrder[1], q.correctOrder[0], ...q.correctOrder.slice(2)].join(' - ')
          : `${correctStr} (đảo)`;
        return {
          id: q.id,
          gameId,
          gameName,
          subject,
          topic,
          week: resolveMathHk1OrLegacyWeek(q),
          level: tierFromIndex(idx, allMath6.length),
          prompt: q.prompt,
          options: uniqueOptionsWithAnswer(correctStr, [reversedStr, origStr, swapped], [], 3),
          correctAnswer: correctStr,
          hint: q.hint,
          explanation: `Đúng rồi! Thứ tự chính xác là: ${q.correctOrder.join(' -> ')}!`,
          imageEmoji: '📊',
          status: 'approved',
          isOriginal: true,
          createdAt: '2026-01-01T00:00:00.000Z',
          createdBy: 'Bộ GDPT 2018 (Kết nối tri thức)',
          data: q,
        };
      });
      return dedupeById([...baseMath6, ...normalizeLegacyMathHk1Extras(MATH6_EXPANDED_QUESTIONS)]);
    }

    case 'math-7': { // Thử tài cộng
      const allMath7 = [...MATH7_WEEKLY_HK1, ...MATH7_WEEKLY_HK2, ...MATH7_PHEP_CONG_BANK30, ...MATH7_HK2_EXTRA];
      return allMath7.map((q, idx) => ({
        id: q.id,
        gameId,
        gameName,
        subject,
        topic,
        week: resolveMathHk1OrLegacyWeek(q),
        level: tierFromIndex(idx, allMath7.length),
        prompt: q.prompt,
        options: q.options.map(String),
        correctAnswer: String(q.result),
        hint: q.hint,
        explanation: `Đúng rồi! ${q.numA} + ${q.numB} = ${q.result}. Con tính rất giỏi!`,
        imageEmoji: q.visualEmoji || '➕',
        status: 'approved',
        isOriginal: true,
        createdAt: '2026-01-01T00:00:00.000Z',
        createdBy: 'Bộ GDPT 2018 (Kết nối tri thức)',
        data: q,
      }));
    }

    case 'math-8': { // Cao thủ trừ
      const allMath8 = [...MATH8_WEEKLY_HK1, ...MATH8_WEEKLY_HK2, ...MATH8_SUBTRACTION_BANK30, ...MATH8_HK1_EXTRA, ...MATH8_HK2_EXTRA];
      const baseMath8: StandardBankQuestion[] = allMath8.map((q, idx) => ({
        id: q.id,
        gameId,
        gameName,
        subject,
        topic,
        week: resolveMathHk1OrLegacyWeek(q),
        level: tierFromIndex(idx, allMath8.length),
        prompt: q.prompt,
        options: q.options.map(String),
        correctAnswer: String(q.result),
        hint: q.hint,
        explanation: `Đúng rồi! ${q.numA} - ${q.numB} = ${q.result}. Trừ rất chuẩn xác!`,
        imageEmoji: q.visualEmoji || '➖',
        status: 'approved',
        isOriginal: true,
        createdAt: '2026-01-01T00:00:00.000Z',
        createdBy: 'Bộ GDPT 2018 (Kết nối tri thức)',
        data: q,
      }));
      return dedupeById([...baseMath8, ...normalizeLegacyMathHk1Extras(MATH8_EXPANDED_QUESTIONS)]);
    }

    case 'math-9': { // Tìm phép tính đúng
      const allMath9 = [...MATH9_WEEKLY_HK1, ...MATH9_WEEKLY_HK2, ...MATH9_EQUATION_CHOICE_BANK30, ...MATH9_HK1_EXTRA];
      const baseMath9: StandardBankQuestion[] = allMath9.map((q, idx) => ({
        id: q.id,
        gameId,
        gameName,
        subject,
        topic,
        week: resolveMathHk1OrLegacyWeek(q),
        level: tierFromIndex(idx, allMath9.length),
        prompt: `${q.story}\n${q.prompt}`,
        options: q.options,
        correctAnswer: q.correctEquation,
        hint: q.hint,
        explanation: `Đúng rồi! Phép tính đúng là: ${q.correctEquation}!`,
        imageEmoji: q.icon || '🎯',
        status: 'approved',
        isOriginal: true,
        createdAt: '2026-01-01T00:00:00.000Z',
        createdBy: 'Bộ GDPT 2018 (Kết nối tri thức)',
        data: q,
      }));
      return dedupeById([...baseMath9, ...normalizeLegacyMathHk1Extras(MATH9_BATCH1_QUESTIONS)]);
    }

    case 'math-10': { // Săn tìm hình học
      const allMath10 = [...MATH10_WEEKLY_HK1, ...MATH10_GEOMETRY_BANK30];
      const baseMath10: StandardBankQuestion[] = allMath10.map((q, idx) => ({
        id: q.id,
        gameId,
        gameName,
        subject,
        topic,
        week: resolveMathHk1OrLegacyWeek(q),
        level: tierFromIndex(idx, allMath10.length),
        prompt: q.prompt,
        options: q.options.map((o) => o.label),
        correctAnswer: q.options[q.correctIndex].label,
        hint: q.hint,
        explanation: `Đúng rồi! ${q.options[q.correctIndex].label} có dạng ${q.targetShape}!`,
        imageEmoji: q.options[q.correctIndex].emoji || '📐',
        status: 'approved',
        isOriginal: true,
        createdAt: '2026-01-01T00:00:00.000Z',
        createdBy: 'Bộ GDPT 2018 (Kết nối tri thức)',
        data: q,
      }));
      return dedupeById([...baseMath10, ...normalizeLegacyMathHk1Extras(MATH10_BATCH1_QUESTIONS)]);
    }

    case 'math-11': { // Giải toán qua tranh
      const allMath11 = [...MATH11_WEEKLY_HK1, ...MATH11_WEEKLY_HK2, ...MATH11_PICTURE_WORD_BANK30, ...MATH11_HK1_EXTRA];
      const baseMath11: StandardBankQuestion[] = allMath11.map((q, idx) => ({
        id: q.id,
        gameId,
        gameName,
        subject,
        topic,
        week: resolveMathHk1OrLegacyWeek(q),
        level: tierFromIndex(idx, allMath11.length),
        prompt: `${q.story}\n${q.question}`,
        options: q.options.map(String),
        correctAnswer: String(q.correctAnswer),
        hint: q.hint,
        explanation: `Đúng rồi! Đáp số của bài toán là ${q.correctAnswer}!`,
        imageEmoji: q.imageEmoji || '🖼️',
        status: 'approved',
        isOriginal: true,
        createdAt: '2026-01-01T00:00:00.000Z',
        createdBy: 'Bộ GDPT 2018 (Kết nối tri thức)',
        data: q,
      }));
      // MATH14_EXPANDED_QUESTIONS chứa pwm-draft-1..4 thuộc math-11
      return dedupeById([...baseMath11, ...normalizeLegacyMathHk1Extras(MATH14_EXPANDED_QUESTIONS)]);
    }

    case 'math-12': { // Chinh phục thử thách Toán
      const allMath12 = [...MATH12_WEEKLY_HK1, ...MATH12_WEEKLY_HK2, ...MATH12_CHALLENGE_BANK30, ...MATH12_HK1_EXTRA];
      const baseMath12: StandardBankQuestion[] = allMath12.map((q, idx) => ({
        id: q.id,
        gameId,
        gameName,
        subject,
        topic,
        week: resolveMathHk1OrLegacyWeek(q),
        level: tierFromIndex(idx, allMath12.length),
        prompt: q.prompt,
        options: q.options.map(String),
        correctAnswer: String(q.correctAnswer),
        hint: q.hint,
        explanation: `Đúng rồi! Đáp án chính xác là ${q.correctAnswer}!`,
        imageEmoji: '🏆',
        status: 'approved',
        isOriginal: true,
        createdAt: '2026-01-01T00:00:00.000Z',
        createdBy: 'Bộ GDPT 2018 (Kết nối tri thức)',
        data: q,
      }));
      // MATH16_EXPANDED_QUESTIONS chứa mc-draft-1..4 thuộc math-12
      return dedupeById([...baseMath12, ...normalizeLegacyMathHk1Extras(MATH16_EXPANDED_QUESTIONS)]);
    }

    case 'math-13': { // Xây nhà số học (Chục và Đơn vị)
      const allMath13 = [...MATH13_WEEKLY_HK2, ...MATH13_TENS_UNITS_BANK30];
      const baseMath13: StandardBankQuestion[] = allMath13.map((q, idx) => ({
        id: q.id,
        gameId,
        gameName,
        subject,
        topic,
        week: resolveMathHk1OrLegacyWeek(q),
        level: tierFromIndex(idx, allMath13.length),
        prompt: q.prompt,
        options: q.options.map(String),
        correctAnswer: String(q.number),
        hint: q.hint,
        explanation: `Đúng rồi! Số gồm ${q.tens} chục và ${q.units} đơn vị là số ${q.number}!`,
        imageEmoji: '🧱',
        status: 'approved',
        isOriginal: true,
        createdAt: '2026-01-01T00:00:00.000Z',
        createdBy: 'Bộ GDPT 2018 (Kết nối tri thức)',
        data: q,
      }));
      // MATH12_EXPANDED_QUESTIONS chứa tu-draft-1..3 thuộc math-13
      return dedupeById([...baseMath13, ...normalizeLegacyMathHk1Extras(MATH12_EXPANDED_QUESTIONS)]);
    }

    case 'math-14': { // Chuyến tàu số đến 100
      const allMath14 = [...MATH14_WEEKLY_HK2, ...MATH14_TRAIN_100_BANK30];
      const baseMath14: StandardBankQuestion[] = allMath14.map((q, idx) => ({
        id: q.id,
        gameId,
        gameName,
        subject,
        topic,
        week: resolveMathHk1OrLegacyWeek(q),
        level: tierFromIndex(idx, allMath14.length),
        prompt: q.prompt,
        options: q.options.map(String),
        correctAnswer: String(q.correctAnswer),
        hint: q.hint,
        explanation: `Đúng rồi! Đáp án chính xác là ${q.correctAnswer}.`,
        imageEmoji: '💯',
        status: 'approved',
        isOriginal: true,
        createdAt: '2026-01-01T00:00:00.000Z',
        createdBy: 'Bộ GDPT 2018 (Kết nối tri thức)',
        data: q,
      }));
      // MATH13_EXPANDED_QUESTIONS chứa tr-draft-1..4 thuộc math-14
      return dedupeById([...baseMath14, ...normalizeLegacyMathHk1Extras(MATH13_EXPANDED_QUESTIONS)]);
    }

    case 'math-15': { // Bé làm kiến trúc sư (Khối lập phương & Khối hộp chữ nhật)
      const allMath15 = [...MATH15_WEEKLY_HK1, ...MATH15_3D_SHAPES_BANK30];
      const baseMath15: StandardBankQuestion[] = allMath15.map((q, idx) => {
        const correctOpt = q.options[q.correctIndex];
        return {
          id: q.id,
          gameId,
          gameName,
          subject,
          topic,
          week: resolveMathHk1OrLegacyWeek(q),
          level: tierFromIndex(idx, allMath15.length),
          prompt: q.prompt,
          options: q.options.map((o) => o.label),
          correctAnswer: correctOpt.label,
          hint: q.hint,
          explanation: (q as any).explanation || `Đúng rồi! ${correctOpt.label} có dạng ${q.targetShapeName}!`,
          imageEmoji: q.id === 'shape-1' ? undefined : ((q as any).icon || correctOpt.emoji || '🧊'),
          status: 'approved',
          isOriginal: true,
          createdAt: '2026-01-01T00:00:00.000Z',
          createdBy: 'Bộ GDPT 2018 (Kết nối tri thức)',
          data: {
            ...q,
            hasCardOptions: true,
            optionDetails: q.options,
          },
        };
      });
      // MATH11_EXPANDED_QUESTIONS chứa shape-draft-1..4 thuộc math-15
      return dedupeById([...baseMath15, ...normalizeLegacyMathHk1Extras(MATH11_EXPANDED_QUESTIONS)]);
    }

    case 'math-16': { // Thước đo tài ba (Đo độ dài cm)
      const allMath16 = [...MATH16_WEEKLY_HK2, ...MATH16_MEASUREMENT_BANK30];
      const baseMath16: StandardBankQuestion[] = allMath16.map((q, idx) => ({
        id: q.id,
        gameId,
        gameName,
        subject,
        topic,
        week: resolveMathHk1OrLegacyWeek(q),
        level: tierFromIndex(idx, allMath16.length),
        prompt: q.prompt,
        options: q.options.map((n) => `${n} cm`),
        correctAnswer: `${q.lengthCm} cm`,
        hint: q.hint,
        explanation: `Đúng rồi! ${q.itemName} dài ${q.lengthCm} cm!`,
        imageEmoji: q.itemEmoji || '📏',
        status: 'approved',
        isOriginal: true,
        createdAt: '2026-01-01T00:00:00.000Z',
        createdBy: 'Bộ GDPT 2018 (Kết nối tri thức)',
        data: q,
      }));
      // MATH15_EXPANDED_QUESTIONS chứa meas-draft-1..3 thuộc math-16
      return dedupeById([...baseMath16, ...normalizeLegacyMathHk1Extras(MATH15_EXPANDED_QUESTIONS)]);
    }

    case 'math-17': { // Đồng hồ kỳ diệu
      const allMath17 = [...MATH17_WEEKLY_HK2, ...MATH17_CLOCK_BANK30];
      const baseMath17: StandardBankQuestion[] = allMath17.map((q, idx) => ({
        id: q.id,
        gameId,
        gameName,
        subject,
        topic,
        week: resolveMathHk1OrLegacyWeek(q),
        level: tierFromIndex(idx, allMath17.length),
        prompt: q.prompt,
        options: q.options,
        correctAnswer: q.correctAnswer,
        hint: q.hint,
        explanation: `Đúng rồi! Kim ngắn chỉ số ${q.hour}, kim dài chỉ số 12 là ${q.correctAnswer}!`,
        imageEmoji: '⏰',
        status: 'approved',
        isOriginal: true,
        createdAt: '2026-01-01T00:00:00.000Z',
        createdBy: 'Bộ GDPT 2018 (Kết nối tri thức)',
        data: q,
      }));
      return dedupeById([...baseMath17, ...normalizeLegacyMathHk1Extras(MATH17_EXPANDED_QUESTIONS)]);
    }

    case 'math-18': { // Lịch của bé
      const allMath18 = [...MATH18_WEEKLY_HK2, ...MATH18_CALENDAR_BANK30];
      const baseMath18: StandardBankQuestion[] = allMath18.map((q, idx) => ({
        id: q.id,
        gameId,
        gameName,
        subject,
        topic,
        week: resolveMathHk1OrLegacyWeek(q),
        level: tierFromIndex(idx, allMath18.length),
        prompt: q.prompt,
        options: q.options,
        correctAnswer: q.correctAnswer,
        hint: q.hint,
        explanation: `Đúng rồi! Đáp án chính xác là: ${q.correctAnswer}!`,
        imageEmoji: '📅',
        status: 'approved',
        isOriginal: true,
        createdAt: '2026-01-01T00:00:00.000Z',
        createdBy: 'Bộ GDPT 2018 (Kết nối tri thức)',
        data: q,
      }));
      return dedupeById([...baseMath18, ...normalizeLegacyMathHk1Extras(MATH18_EXPANDED_QUESTIONS)]);
    }

    case 'math-19': { // Robot tìm đường
      const allMath19 = [...MATH19_WEEKLY_HK1, ...MATH19_ROBOT_PATH_BANK30];
      const baseMath19: StandardBankQuestion[] = allMath19.map((q, idx) => ({
        id: q.id,
        gameId,
        gameName,
        subject,
        topic,
        week: resolveMathHk1OrLegacyWeek(q),
        level: tierFromIndex(idx, allMath19.length),
        prompt: q.prompt,
        options: q.options,
        correctAnswer: q.correctAnswer,
        hint: q.hint,
        explanation: `Đúng rồi! Đáp án chính xác là ${q.correctAnswer}.`,
        imageEmoji: '🤖',
        status: 'approved',
        isOriginal: true,
        createdAt: '2026-01-01T00:00:00.000Z',
        createdBy: 'Bộ GDPT 2018 (Kết nối tri thức)',
        data: q,
      }));
      return dedupeById([...baseMath19, ...normalizeLegacyMathHk1Extras(MATH19_EXPANDED_QUESTIONS)]);
    }

    case 'math-20': { // Siêu thị Ong Vàng (theo tuần HK I PV 10 + HK II PV 100 không nhớ, 100% đơn vị "đồng")
      const allMath20 = [...MATH20_WEEKLY_HK1, ...MATH20_WEEKLY_HK2, ...MATH20_MARKET_BANK, ...MATH20_HK1_EXTRA];
      const baseMath20: StandardBankQuestion[] = allMath20.map((q) => {
        const isPick = q.kind === 'affordable_pick' && Array.isArray(q.itemOptions) && q.itemOptions.length > 0;
        const formattedOptions = isPick
          ? q.itemOptions!.map((it) => `${it.itemName} (${it.price} đồng)`)
          : q.options.map((n) => `${n} đồng`);
        const matchedPick = isPick
          ? q.itemOptions!.find(
              (it) =>
                it.itemName === q.correctItemLabel ||
                `${it.itemName} (${it.price} đồng)` === q.correctItemLabel
            ) || q.itemOptions![0]
          : null;
        const formattedCorrect = isPick && matchedPick
          ? `${matchedPick.itemName} (${matchedPick.price} đồng)`
          : `${q.total} đồng`;

        return {
          id: q.id,
          gameId,
          gameName,
          subject,
          topic,
          week: resolveMathHk1OrLegacyWeek(q),
          level: q.subLevel,
          prompt: q.prompt,
          options: formattedOptions,
          correctAnswer: formattedCorrect,
          hint: q.hint,
          explanation: q.explanation,
          imageEmoji: q.itemA.toLowerCase().includes('vở')
            ? '📘'
            : q.itemA.toLowerCase().includes('bút chì')
            ? '✏️'
            : q.itemA.toLowerCase().includes('sữa')
            ? '🥛'
            : q.itemA.toLowerCase().includes('bánh')
            ? '🍪'
            : q.itemA.toLowerCase().includes('táo')
            ? '🍎'
            : '🛒',
          status: 'approved',
          isOriginal: true,
          createdAt: '2026-01-01T00:00:00.000Z',
          createdBy: 'Bộ GDPT 2018 (Kết nối tri thức)',
          data: q,
        };
      });
      return dedupeById([...baseMath20, ...normalizeLegacyMathHk1Extras(MATH20_EXPANDED_QUESTIONS)]);
    }

    case 'math-21': { // Một ngày của bé
      return [...MATH21_WEEKLY_HK2, ...MATH21_DAILY_CLOCK_QUESTIONS].map((q) => ({
        id: q.id,
        gameId,
        gameName,
        subject,
        topic,
        week: resolveMathHk1OrLegacyWeek(q),
        level: q.subLevel,
        prompt: q.prompt,
        options: q.optionHours.map((h) => `${h} giờ`),
        correctAnswer: `${q.answerHour} giờ`,
        hint: q.hint,
        explanation: q.explanation,
        imageEmoji: q.activityIcon,
        status: 'approved' as const,
        isOriginal: true,
        createdAt: '2026-01-01T00:00:00.000Z',
        createdBy: 'Bộ GDPT 2018 (Kết nối tri thức)',
        data: q,
      }));
    }

    case 'math-22': { // Bé chia sẻ cùng bạn (theo tuần HK I PV 10 + HK II PV 100 không nhớ)
      return [...MATH22_WEEKLY_HK1, ...MATH22_WEEKLY_HK2, ...MATH22_SHARING_QUESTIONS, ...MATH22_HK1_EXTRA].map((q) => ({
        id: q.id,
        gameId,
        gameName,
        subject,
        topic,
        week: resolveMathHk1OrLegacyWeek(q),
        level: q.subLevel,
        prompt: q.prompt,
        options: q.options.map((n) => `${n} ${q.unit}`),
        correctAnswer: `${q.answer} ${q.unit}`,
        hint: q.hint,
        explanation: q.explanation,
        imageEmoji: q.itemEmoji,
        status: 'approved' as const,
        isOriginal: true,
        createdAt: '2026-01-01T00:00:00.000Z',
        createdBy: 'Bộ GDPT 2018 (Kết nối tri thức)',
        data: q,
      }));
    }

    case 'math-23': { // Bé tập đo độ dài
      return [...MATH23_WEEKLY_HK2, ...MATH23_MEASURE_QUESTIONS].map((q) => ({
        id: q.id,
        gameId,
        gameName,
        subject,
        topic,
        week: resolveMathHk1OrLegacyWeek(q),
        level: q.subLevel,
        prompt: q.prompt,
        options: q.optionsCm.map((n) => `${n} xăng-ti-mét`),
        correctAnswer: `${q.answerCm} xăng-ti-mét`,
        hint: q.hint,
        explanation: q.explanation,
        imageEmoji: '📐',
        status: 'approved' as const,
        isOriginal: true,
        createdAt: '2026-01-01T00:00:00.000Z',
        createdBy: 'Bộ GDPT 2018 (Kết nối tri thức)',
        data: q,
      }));
    }

    case 'math-24': { // Thám tử hình học (theo tuần HK I + HK II Ôn tập hình học Bài 40)
      return [...MATH24_WEEKLY_HK1, ...MATH24_WEEKLY_HK2, ...MATH24_GEOMETRY_QUESTIONS, ...MATH24_HK2_EXTRA].map((q) => ({
        id: q.id,
        gameId,
        gameName,
        subject,
        topic,
        week: resolveMathHk1OrLegacyWeek(q),
        level: q.subLevel,
        prompt: q.prompt,
        options: q.options,
        correctAnswer: q.correctAnswer,
        hint: q.hint,
        explanation: q.explanation,
        imageEmoji: '🕵️',
        status: 'approved' as const,
        isOriginal: true,
        createdAt: '2026-01-01T00:00:00.000Z',
        createdBy: 'Bộ GDPT 2018 (Kết nối tri thức)',
        data: q,
      }));
    }

    case 'math-25': { // Lịch tuần của bé
      return [...MATH25_WEEKLY_HK2, ...MATH25_CALENDAR_QUESTIONS].map((q) => ({
        id: q.id,
        gameId,
        gameName,
        subject,
        topic,
        week: resolveMathHk1OrLegacyWeek(q),
        level: q.subLevel,
        prompt: q.prompt,
        options: q.options,
        correctAnswer: q.correctAnswer,
        hint: q.hint,
        explanation: q.explanation,
        imageEmoji: q.schedule.find((s) => s.day === q.todayDay)?.icon || '🗓️',
        status: 'approved' as const,
        isOriginal: true,
        createdAt: '2026-01-01T00:00:00.000Z',
        createdBy: 'Bộ GDPT 2018 (Kết nối tri thức)',
        data: q,
      }));
    }

    // ==================== TIẾNG VIỆT (20 TRÒ CHƠI) ====================
    case 'tv-1': { // Tìm chữ cái bí mật (Tuần 1–7 theo PPCT + Tuần 18 ôn tập tổng hợp)
      const allTv1 = [...TV1_WEEKLY_HK1, ...TV1_CHU_CAI_BANK30];
      return allTv1.map((q, idx) => ({
        id: q.id,
        gameId,
        gameName,
        subject,
        topic,
        week: typeof (q as any).week === 'number' ? (q as any).week : 18,
        level: tierFromIndex(idx, allTv1.length),
        prompt: q.prompt,
        options: q.options,
        correctAnswer: q.targetLetter,
        hint: q.hint,
        explanation: `Đúng rồi! Chữ cái cần tìm là "${q.targetLetter}" (${q.targetLetterUpper})!`,
        imageEmoji: '🌸',
        status: 'approved',
        isOriginal: true,
        createdAt: '2026-01-01T00:00:00.000Z',
        createdBy: 'Bộ GDPT 2018 (Kết nối tri thức)',
        data: q,
      }));
    }

    case 'tv-2': { // Nghe âm – chọn chữ (HK I Tuần 1–18 + HK II Tuần 19–35)
      const allTv2 = [...TV2_WEEKLY_HK1, ...TV2_AUDIO_LETTER_BANK30, ...TV2_HK2_EXTRA, ...TV2_WEEKLY_HK2];
      const baseTv2: StandardBankQuestion[] = allTv2.map((q, idx) => {
        const isHk2 = q.id.includes('-hk2-') || (q as any).semester === 'hk2';
        const isWordMode = Boolean((q as any).isWordOrRhymeMode);
        return {
          id: q.id,
          gameId,
          gameName,
          subject,
          topic: isHk2
            ? 'Nghe – nhận biết tiếng, từ ngữ quen thuộc (8 chủ điểm HK II)'
            : isWordMode
            ? 'Nghe và nhận biết tiếng chứa vần đã học theo tuần'
            : topic,
          week: typeof (q as any).week === 'number' ? (q as any).week : isHk2 ? 35 : 18,
          level: tierFromIndex(idx, allTv2.length),
          prompt: q.prompt,
          options: q.options,
          correctAnswer: q.correctLetter,
          hint: q.hint,
          explanation: isHk2
            ? `Đúng rồi! Từ ngữ đọc lên là "${q.correctLetter}"!`
            : isWordMode
            ? `Đúng rồi! Tiếng vừa đọc là “${q.correctLetter}”!`
            : `Đúng rồi! Âm "${q.soundToSpeak}" ghi bằng con chữ "${q.correctLetter}"!`,
          imageEmoji: '🎧',
          status: 'approved',
          isOriginal: true,
          createdAt: '2026-01-01T00:00:00.000Z',
          createdBy: 'Bộ GDPT 2018 (Kết nối tri thức)',
          data: q,
        };
      });
      return dedupeById([...baseTv2, ...TV2_REMAINING_QUESTIONS]);
    }

    case 'tv-3': { // Ghép chữ với hình ảnh (HK I Tuần 1–18 + HK II Tuần 19–35)
      const allTv3 = [...TV3_WEEKLY_HK1, ...TV3_MATCH_LETTER_BANK30, ...TV3_HK2_EXTRA, ...TV3_WEEKLY_HK2];
      const baseTv3: StandardBankQuestion[] = allTv3.map((q, idx) => {
        const isHk2 = q.id.includes('-hk2-') || (q as any).semester === 'hk2';
        const isRhymeMode = (q as any).matchMode === 'rhyme';
        return {
          id: q.id,
          gameId,
          gameName,
          subject,
          topic: isHk2
            ? 'Nhận biết từ ngữ quen thuộc theo hình ảnh (8 chủ điểm HK II)'
            : isRhymeMode
            ? 'Nhận biết vần trong tiếng qua hình ảnh'
            : topic,
          week: typeof (q as any).week === 'number' ? (q as any).week : isHk2 ? 35 : 18,
          level: tierFromIndex(idx, allTv3.length),
          prompt: q.prompt,
          options: q.options,
          correctAnswer: q.correctLetter,
          hint: q.hint,
          explanation: isHk2
            ? `Đúng rồi! Hình ảnh này là "${q.itemName}"!`
            : isRhymeMode
            ? `Đúng rồi! Tiếng “${q.itemName.toLocaleLowerCase('vi-VN')}” có chứa vần “${q.correctLetter}”!`
            : `Đúng rồi! Tiếng “${q.itemName.toLocaleLowerCase('vi-VN')}” bắt đầu bằng âm “${q.correctLetter}”!`,
          imageEmoji: q.imageEmoji || '🖼️',
          status: 'approved',
          isOriginal: true,
          createdAt: '2026-01-01T00:00:00.000Z',
          createdBy: 'Bộ GDPT 2018 (Kết nối tri thức)',
          data: q,
        };
      });
      return dedupeById([...baseTv3, ...TV3_REMAINING_QUESTIONS]);
    }

    case 'tv-4': { // Ghép âm thành tiếng & Dấu thanh (Tuần 2–17 theo PPCT + Tuần 18 ôn tập)
      const allTv4 = [...TV4_WEEKLY_HK1, ...TV4_GHEP_VAN_BANK30];
      const baseTv4: StandardBankQuestion[] = allTv4.map((q, idx) => ({
        id: q.id,
        gameId,
        gameName,
        subject,
        topic,
        week: typeof (q as any).week === 'number' ? (q as any).week : 18,
        level: tierFromIndex(idx, allTv4.length),
        prompt: q.prompt,
        options: uniqueOptionsWithAnswer(
          q.resultWord,
          [
            `${q.initialSound}${q.rhyme}`,
            `${q.initialSoundOptions[1] || 'm'}${q.rhyme}`,
            `${q.initialSound}${q.rhymeOptions[1] || 'a'}`,
          ],
          ['ba', 'ca', 'na', 'la', 'me'],
          4
        ),
        correctAnswer: q.resultWord,
        hint: q.hint,
        explanation: `Đúng rồi! ${buildSyllableSpellingGuide(q.initialSound, q.rhyme, normalizeToneName(q.tone), q.resultWord).display}`,
        imageEmoji: q.imageEmoji || '🌲',
        status: 'approved',
        isOriginal: true,
        createdAt: '2026-01-01T00:00:00.000Z',
        createdBy: 'Bộ GDPT 2018 (Kết nối tri thức)',
        data: q,
      }));
      return dedupeById([...baseTv4, ...TV4_REMAINING_QUESTIONS]);
    }

    case 'tv-5': { // Tìm vần phù hợp (Tuần 6–17 theo PPCT + Tuần 18 ôn tập)
      const allTv5 = [...TV5_WEEKLY_HK1, ...TV5_FIND_RHYME_BANK30];
      const tv5BaseQuestions: StandardBankQuestion[] = allTv5.map((q, idx) => ({
        id: q.id,
        gameId,
        gameName,
        subject,
        topic,
        week: typeof (q as any).week === 'number' ? (q as any).week : 18,
        level: tierFromIndex(idx, allTv5.length),
        prompt: q.prompt,
        options: q.options,
        correctAnswer: q.correctRhyme,
        hint: q.hint,
        explanation: `Đúng rồi! ${buildFindRhymeExplanation(q.incompleteWord, q.correctRhyme).display}`,
        imageEmoji: q.imageEmoji || '🧩',
        status: 'approved',
        isOriginal: true,
        createdAt: '2026-01-01T00:00:00.000Z',
        createdBy: 'Bộ GDPT 2018 (Kết nối tri thức)',
        data: q,
      }));
      return dedupeById([...tv5BaseQuestions, ...TV5_ADVANCED_DRAFT_QUESTIONS]);
    }

    case 'tv-6': { // Chọn tiếng có vần đã học (Tuần 6–17 theo PPCT + Tuần 18 ôn tập)
      const allTv6 = [...TV6_WEEKLY_HK1, ...TV6_RHYME_CHOICE_BANK30];
      const baseTv6: StandardBankQuestion[] = allTv6.map((q, idx) => ({
        id: q.id,
        gameId,
        gameName,
        subject,
        topic,
        week: typeof (q as any).week === 'number' ? (q as any).week : 18,
        level: tierFromIndex(idx, allTv6.length),
        prompt: q.prompt,
        options: q.options,
        correctAnswer: q.correctAnswer,
        hint: q.hint,
        explanation: `Đúng rồi! Đáp án chính xác là "${q.correctAnswer}"!`,
        imageEmoji: '🧺',
        status: 'approved',
        isOriginal: true,
        createdAt: '2026-01-01T00:00:00.000Z',
        createdBy: 'Bộ GDPT 2018 (Kết nối tri thức)',
        data: q,
      }));
      return dedupeById([...baseTv6, ...TV6_BATCH1_QUESTIONS]);
    }

    case 'tv-7': { // Dấu thanh kỳ diệu (HK I Tuần 1–18 + HK II Tuần 19–35)
      const allTv7 = [...TV7_WEEKLY_HK1, ...TV7_TONE_BANK30, ...TV7_HK2_EXTRA, ...TV7_WEEKLY_HK2];
      const baseTv7: StandardBankQuestion[] = allTv7.map((q, idx) => {
        const isHk2 = q.id.includes('-hk2-') || (q as any).semester === 'hk2';
        return {
          id: q.id,
          gameId,
          gameName,
          subject,
          topic: isHk2 ? 'Nhận biết dấu thanh trong từ ngữ quen thuộc (8 chủ điểm HK II)' : topic,
          week: typeof (q as any).week === 'number' ? (q as any).week : isHk2 ? 35 : 18,
          level: tierFromIndex(idx, allTv7.length),
          prompt: q.prompt,
          options: q.options,
          correctAnswer: q.correctAnswer,
          hint: q.hint,
          explanation: buildToneExplanation(q.baseWord, q.correctAnswer).display,
          imageEmoji: '🪄',
          status: 'approved',
          isOriginal: true,
          createdAt: '2026-01-01T00:00:00.000Z',
          createdBy: 'Bộ GDPT 2018 (Kết nối tri thức)',
          data: q,
        };
      });
      return dedupeById([...baseTv7, ...TV7_REMAINING_QUESTIONS]);
    }

    case 'tv-8': { // Bé vui ghép tiếng (Tuần 2–17 theo PPCT + Tuần 18 ôn tập)
      const allTv8 = [...TV8_WEEKLY_HK1, ...TV8_SPELLING_MACHINE_BANK30];
      const baseTv8: StandardBankQuestion[] = allTv8.map((q, idx) => ({
        id: q.id,
        gameId,
        gameName,
        subject,
        topic,
        week: typeof (q as any).week === 'number' ? (q as any).week : 18,
        level: tierFromIndex(idx, allTv8.length),
        prompt: q.prompt,
        options: q.options,
        correctAnswer: q.result,
        hint: q.hint,
        explanation: `Đúng rồi! ${buildSyllableSpellingGuide(q.firstSound, q.rhyme, normalizeToneName(q.tone), q.result).display}`,
        imageEmoji: q.imageEmoji || '⚙️',
        status: 'approved',
        isOriginal: true,
        createdAt: '2026-01-01T00:00:00.000Z',
        createdBy: 'Bộ GDPT 2018 (Kết nối tri thức)',
        data: q,
      }));
      return dedupeById([...baseTv8, ...TV8_REMAINING_QUESTIONS]);
    }

    case 'tv-9': { // Bắt lỗi chính tả (HK I Tuần 4–18 + HK II Tuần 19–35)
      const allTv9 = [...TV9_WEEKLY_HK1, ...TV9_SPELLING_BANK30, ...TV9_HK2_EXTRA, ...TV9_WEEKLY_HK2];
      const baseTv9: StandardBankQuestion[] = allTv9.map((q, idx) => ({
        id: q.id,
        gameId,
        gameName,
        subject,
        topic,
        week:
          typeof (q as any).week === 'number'
            ? (q as any).week
            : classifyQuestionSemester('tv-9', q) === 'hk2'
            ? 35
            : 18,
        level: tierFromIndex(idx, allTv9.length),
        prompt: q.prompt,
        options: q.options,
        correctAnswer: q.correctWord,
        hint: q.hint,
        explanation: `Đúng rồi! Từ viết đúng chính tả là “${q.correctWord}”. Quy tắc: ${q.ruleExplanation.trim().replace(/[.!?]+$/, '')}.`,
        imageEmoji: '🔍',
        status: 'approved',
        isOriginal: true,
        createdAt: '2026-01-01T00:00:00.000Z',
        createdBy: 'Bộ GDPT 2018 (Kết nối tri thức)',
        data: q,
      }));
      return dedupeById([...baseTv9, ...normalizeHk2LegacyWeek('tv-9', TV9_REMAINING_QUESTIONS, 35)]);
    }

    case 'tv-10': { // Ghép tiếng thành từ (HK II Tuần 19–35)
      const allTv10 = [...TV10_GHEP_TU_BANK30, ...TV10_WEEKLY_HK2];
      const fallbackWeek = Math.max(19, week);
      const baseTv10: StandardBankQuestion[] = allTv10.map((q, idx) => ({
        id: q.id,
        gameId,
        gameName,
        subject,
        topic,
        week: typeof (q as any).week === 'number' ? (q as any).week : fallbackWeek,
        level: tierFromIndex(idx, allTv10.length),
        prompt: q.prompt,
        options: uniqueOptionsWithAnswer(
          q.correctWord,
          q.options || [],
          ['bông hoa', 'cây xanh', 'đám mây', 'ngôi sao', 'mặt trời'],
          4
        ),
        correctAnswer: q.correctWord,
        hint: q.hint,
        explanation: q.labelDescription
          ? `Đúng rồi! Từ ghép chỉ hình ảnh là "${q.correctWord}" (${q.labelDescription})!`
          : `Đúng rồi! Từ ghép chính xác là "${q.correctWord}"!`,
        imageEmoji: q.imageEmoji || '🪴',
        status: 'approved',
        isOriginal: true,
        createdAt: '2026-01-01T00:00:00.000Z',
        createdBy: 'Bộ GDPT 2018 (Kết nối tri thức)',
        data: q,
      }));
      return dedupeById([...baseTv10, ...normalizeHk2LegacyWeek('tv-10', TV10_REMAINING_QUESTIONS, fallbackWeek)]);
    }

    case 'tv-11': { // Lật mảnh ghép đoán từ (HK II Tuần 19–35)
      const allTv11 = [...TV11_PUZZLE_WORD_BANK30, ...TV11_WEEKLY_HK2];
      const fallbackWeek = Math.max(19, week);
      const baseTv11: StandardBankQuestion[] = allTv11.map((q, idx) => ({
        id: q.id,
        gameId,
        gameName,
        subject,
        topic,
        week: typeof (q as any).week === 'number' ? (q as any).week : fallbackWeek,
        level: tierFromIndex(idx, allTv11.length),
        prompt: q.prompt,
        options: q.options,
        correctAnswer: q.correctAnswer,
        hint: q.hint,
        explanation: `Đúng rồi! Từ ngữ câu đố nhắc tới là: "${q.correctAnswer}"!`,
        imageEmoji: q.imageEmoji || '🃏',
        status: 'approved',
        isOriginal: true,
        createdAt: '2026-01-01T00:00:00.000Z',
        createdBy: 'Bộ GDPT 2018 (Kết nối tri thức)',
        data: q,
      }));
      return dedupeById([
        ...baseTv11,
        ...normalizeHk2LegacyWeek('tv-11', [...TV11_WEEK18_QUESTIONS, ...TV11_EXTRA_QUESTION], fallbackWeek),
      ]);
    }

    case 'tv-12': { // Tìm từ theo tranh (HK II Tuần 19–35)
      const allTv12 = [...TV12_PICTURE_WORD_BANK30, ...TV12_WEEKLY_HK2];
      const fallbackWeek = Math.max(19, week);
      const baseTv12: StandardBankQuestion[] = allTv12.map((q, idx) => ({
        id: q.id,
        gameId,
        gameName,
        subject,
        topic,
        week: typeof (q as any).week === 'number' ? (q as any).week : fallbackWeek,
        level: tierFromIndex(idx, allTv12.length),
        prompt: q.prompt,
        options: q.options,
        correctAnswer: q.correctAnswer,
        hint: q.hint,
        explanation: `Đúng rồi! Bức tranh minh họa từ: "${q.correctAnswer}"!`,
        imageEmoji: q.imageEmoji || '🎨',
        status: 'approved',
        isOriginal: true,
        createdAt: '2026-01-01T00:00:00.000Z',
        createdBy: 'Bộ GDPT 2018 (Kết nối tri thức)',
        data: q,
      }));
      return dedupeById([
        ...baseTv12,
        ...normalizeHk2LegacyWeek('tv-12', [...TV12_WEEK18_QUESTIONS, ...TV12_EXTRA_QUESTION], fallbackWeek),
      ]);
    }

    case 'tv-13': { // Điền từ vào câu (HK II Tuần 19–35)
      const allTv13 = [...TV13_FILL_SENTENCE_BANK30, ...TV13_WEEKLY_HK2];
      const fallbackWeek = Math.max(19, week);
      const baseTv13: StandardBankQuestion[] = allTv13.map((q, idx) => ({
        id: q.id,
        gameId,
        gameName,
        subject,
        topic,
        week: typeof (q as any).week === 'number' ? (q as any).week : fallbackWeek,
        level: tierFromIndex(idx, allTv13.length),
        prompt: q.prompt,
        options: q.options,
        correctAnswer: q.correctWord,
        hint: q.hint,
        explanation: `Đúng rồi! Điền từ "${q.correctWord}" tạo thành câu hoàn chỉnh: "${q.incompleteSentence.replace('...', q.correctWord)}"!`,
        imageEmoji: '✍️',
        status: 'approved',
        isOriginal: true,
        createdAt: '2026-01-01T00:00:00.000Z',
        createdBy: 'Bộ GDPT 2018 (Kết nối tri thức)',
        data: q,
      }));
      return dedupeById([...baseTv13, ...normalizeHk2LegacyWeek('tv-13', TV13_WEEK18_QUESTIONS, fallbackWeek)]);
    }

    case 'tv-14': { // Xếp từ thành câu (HK II Tuần 19–35)
      const allTv14 = [...TV14_ARRANGE_SENTENCE_BANK30, ...TV14_WEEKLY_HK2];
      const fallbackWeek = Math.max(19, week);
      const baseTv14: StandardBankQuestion[] = allTv14.map((q, idx) => {
        const rev = [...q.scrambledWords].reverse().join(' ');
        const scr = q.scrambledWords.join(' ');
        const rot = [...q.scrambledWords.slice(1), q.scrambledWords[0]].join(' ');
        return {
          id: q.id,
          gameId,
          gameName,
          subject,
          topic,
          week: typeof (q as any).week === 'number' ? (q as any).week : fallbackWeek,
          level: tierFromIndex(idx, allTv14.length),
          prompt: q.prompt,
          options: uniqueOptionsWithAnswer(q.correctSentence, [rev, scr, rot], [], 3),
          correctAnswer: q.correctSentence,
          hint: q.hint,
          explanation: `Đúng rồi! Câu văn hoàn chỉnh là: "${q.correctSentence}"!`,
          imageEmoji: '🛤️',
          status: 'approved',
          isOriginal: true,
          createdAt: '2026-01-01T00:00:00.000Z',
          createdBy: 'Bộ GDPT 2018 (Kết nối tri thức)',
          data: q,
        };
      });
      return dedupeById([...baseTv14, ...normalizeHk2LegacyWeek('tv-14', TV14_WEEK18_QUESTIONS, fallbackWeek)]);
    }

    case 'tv-15': { // Luyện đọc câu ngắn (HK II Tuần 19–35)
      const allTv15 = [...TV15_READING_SENTENCE_BANK30, ...TV15_WEEKLY_HK2];
      const fallbackWeek = Math.max(19, week);
      const baseTv15: StandardBankQuestion[] = allTv15.map((q, idx) => ({
        id: q.id,
        gameId,
        gameName,
        subject,
        topic,
        week: typeof (q as any).week === 'number' ? (q as any).week : fallbackWeek,
        level: tierFromIndex(idx, allTv15.length),
        prompt: q.prompt,
        options: q.options,
        correctAnswer: q.correctAnswer,
        hint: q.hint,
        explanation: `Đúng rồi! Đáp án chính xác trong câu văn là "${q.correctAnswer}"!`,
        imageEmoji: '📖',
        status: 'approved',
        isOriginal: true,
        createdAt: '2026-01-01T00:00:00.000Z',
        createdBy: 'Bộ GDPT 2018 (Kết nối tri thức)',
        data: q,
      }));
      return dedupeById([...baseTv15, ...normalizeHk2LegacyWeek('tv-15', TV15_BATCH1_QUESTIONS, fallbackWeek)]);
    }

    case 'tv-16': { // Vượt thử thách Tiếng Việt (HK I Tuần 1–18 + HK II Tuần 19–35)
      const allTv16 = [
        ...TV16_WEEKLY_HK1,
        ...TV16_CHALLENGE_BANK30,
        ...TV16_HK1_EXTRA,
        ...TV16_HK2_EXTRA,
        ...TV16_WEEKLY_HK2,
      ];
      const baseTv16: StandardBankQuestion[] = allTv16.map((q, idx) => ({
        id: q.id,
        gameId,
        gameName,
        subject,
        topic,
        week:
          typeof (q as any).week === 'number'
            ? (q as any).week
            : q.id.includes('-hk2-')
            ? 35
            : q.id.includes('-hk1-')
            ? 18
            : classifyQuestionSemester('tv-16', q) === 'hk2'
            ? 35
            : week,
        level: tierFromIndex(idx, allTv16.length),
        prompt: q.prompt,
        options: q.options.map(String),
        correctAnswer: String(q.correctAnswer),
        hint: q.hint,
        explanation: `Đúng rồi! "${q.correctAnswer}" là đáp án thử thách chính xác!`,
        imageEmoji: '⛵',
        status: 'approved',
        isOriginal: true,
        createdAt: '2026-01-01T00:00:00.000Z',
        createdBy: 'Bộ GDPT 2018 (Kết nối tri thức)',
        data: q,
      }));
      return dedupeById([
        ...baseTv16,
        ...normalizeHk2LegacyWeek('tv-16', [...TV16_WEEK18_QUESTIONS, ...TV16_EXTRA_QUESTION], 35),
      ]);
    }

    case 'tv-17': { // Thám tử đọc hiểu (HK II Tuần 19–35)
      const allTv17 = [...TV17_READING_BANK30, ...TV17_WEEKLY_HK2];
      const fallbackWeek = Math.max(19, week);
      const tv17BaseQuestions: StandardBankQuestion[] = allTv17.map((q, idx) => ({
        id: q.id,
        gameId,
        gameName,
        subject,
        topic,
        week: typeof (q as any).week === 'number' ? (q as any).week : fallbackWeek,
        level: tierFromIndex(idx, allTv17.length),
        prompt: `${q.passageText}\n\n👉 Câu hỏi: ${q.questionText}`,
        options: q.options,
        correctAnswer: q.correctAnswer,
        hint: q.hint,
        explanation: `Đúng rồi! Chi tiết trong bài đọc cho biết đáp án là: "${q.correctAnswer}"!`,
        imageEmoji: '🕵️‍♂️',
        status: 'approved',
        isOriginal: true,
        createdAt: '2026-01-01T00:00:00.000Z',
        createdBy: 'Bộ GDPT 2018 (Kết nối tri thức)',
        data: q,
      }));
      return dedupeById([...tv17BaseQuestions, ...normalizeHk2LegacyWeek('tv-17', TV17_ADVANCED_DRAFT_QUESTIONS, fallbackWeek)]);
    }

    case 'tv-18': { // Tai nghe tinh tường (HK II Tuần 19–35)
      const allTv18 = [...TV18_LISTENING_STORY_BANK30, ...TV18_WEEKLY_HK2];
      const fallbackWeek = Math.max(19, week);
      const baseTv18: StandardBankQuestion[] = allTv18.map((q, idx) => ({
        id: q.id,
        gameId,
        gameName,
        subject,
        topic,
        week: typeof (q as any).week === 'number' ? (q as any).week : fallbackWeek,
        level: tierFromIndex(idx, allTv18.length),
        prompt: q.prompt,
        options: q.options,
        correctAnswer: q.correctAnswer,
        hint: q.hint,
        explanation: `Đúng rồi! Chi tiết câu chuyện: "${q.correctAnswer}"!`,
        imageEmoji: '👂',
        status: 'approved',
        isOriginal: true,
        createdAt: '2026-01-01T00:00:00.000Z',
        createdBy: 'Bộ GDPT 2018 (Kết nối tri thức)',
        data: q,
      }));
      return dedupeById([
        ...baseTv18,
        ...normalizeHk2LegacyWeek('tv-18', [...TV18_WEEK18_QUESTIONS, ...TV18_EXTRA_QUESTION], fallbackWeek),
      ]);
    }

    case 'tv-19': { // Sắp xếp tranh kể chuyện (HK II Tuần 19–35)
      const allTv19 = [...TV19_STORY_ORDER_BANK30, ...TV19_WEEKLY_HK2];
      const fallbackWeek = Math.max(19, week);
      const baseTv19: StandardBankQuestion[] = allTv19.map((q, idx) => ({
        id: q.id,
        gameId,
        gameName,
        subject,
        topic,
        week: typeof (q as any).week === 'number' ? (q as any).week : fallbackWeek,
        level: tierFromIndex(idx, allTv19.length),
        prompt: q.prompt,
        options: q.options,
        correctAnswer: q.correctAnswer,
        hint: q.hint,
        explanation: `Đúng rồi! Trình tự câu chuyện: ${q.correctAnswer}!`,
        imageEmoji: '🎬',
        status: 'approved',
        isOriginal: true,
        createdAt: '2026-01-01T00:00:00.000Z',
        createdBy: 'Bộ GDPT 2018 (Kết nối tri thức)',
        data: q,
      }));
      return dedupeById([
        ...baseTv19,
        ...normalizeHk2LegacyWeek('tv-19', [...TV19_WEEK18_QUESTIONS, ...TV19_EXTRA_QUESTION], fallbackWeek),
      ]);
    }

    case 'tv-20': { // Bưu thiếp yêu thương (HK II Tuần 19–35)
      const allTv20 = [...TV20_POSTCARD_BANK30, ...TV20_WEEKLY_HK2];
      const fallbackWeek = Math.max(19, week);
      const baseTv20: StandardBankQuestion[] = allTv20.map((q, idx) => ({
        id: q.id,
        gameId,
        gameName,
        subject,
        topic,
        week: typeof (q as any).week === 'number' ? (q as any).week : fallbackWeek,
        level: tierFromIndex(idx, allTv20.length),
        prompt: q.prompt,
        options: q.options,
        correctAnswer: q.correctAnswer,
        hint: q.hint,
        explanation: `Đúng rồi! Lời chúc bưu thiếp ý nghĩa: "${q.correctAnswer}"!`,
        imageEmoji: '💌',
        status: 'approved',
        isOriginal: true,
        createdAt: '2026-01-01T00:00:00.000Z',
        createdBy: 'Bộ GDPT 2018 (Kết nối tri thức)',
        data: q,
      }));
      return dedupeById([
        ...baseTv20,
        ...normalizeHk2LegacyWeek('tv-20', [...TV20_WEEK18_QUESTIONS, ...TV20_EXTRA_QUESTION], fallbackWeek),
      ]);
    }

    case 'tv-21': { // Bé tinh mắt chọn từ (Vận dụng HK I: Tuần 2–18)
      return [...TV21_WEEKLY_HK1, ...TV21_SELECT_WORD_HK1].map((q) => ({
        id: q.id,
        gameId,
        gameName,
        subject,
        semester: 'hk1' as Semester,
        topic: q.topic || topic,
        week: q.week,
        level: 3 as const,
        prompt: q.prompt,
        options: q.options,
        correctAnswer: q.correctAnswer,
        hint: q.hint,
        explanation: q.explanation,
        imageEmoji: q.imageEmoji,
        status: 'approved' as const,
        validationStatus: 'valid' as const,
        isOriginal: true,
        createdAt: '2026-01-01T00:00:00.000Z',
        createdBy: 'Bộ GDPT 2018 (Kết nối tri thức)',
        data: q,
      }));
    }

    case 'tv-22': { // Mảnh ghép câu thần kỳ (Vận dụng HK I: Tuần 2–18)
      return [...TV22_WEEKLY_HK1, ...TV22_COMPLETE_SENTENCE_HK1].map((q) => ({
        id: q.id,
        gameId,
        gameName,
        subject,
        semester: 'hk1' as Semester,
        topic: q.topic || topic,
        week: q.week,
        level: 3 as const,
        prompt: `${q.prompt}: "${q.sentenceBefore} ... ${q.sentenceAfter}"`.replace(/\s+/g, ' ').trim(),
        options: q.options,
        correctAnswer: q.correctAnswer,
        hint: q.hint,
        explanation: q.explanation,
        imageEmoji: q.imageEmoji,
        status: 'approved' as const,
        validationStatus: 'valid' as const,
        isOriginal: true,
        createdAt: '2026-01-01T00:00:00.000Z',
        createdBy: 'Bộ GDPT 2018 (Kết nối tri thức)',
        data: q,
      }));
    }

    case 'tv-23': { // Ong Vàng viết đúng (Vận dụng chính tả HK I: Tuần 4–18)
      return [...TV23_WEEKLY_HK1, ...TV23_SPELLING_APPLY_HK1].map((q) => ({
        id: q.id,
        gameId,
        gameName,
        subject,
        semester: 'hk1' as Semester,
        topic: q.topic || topic,
        week: q.week,
        level: 3 as const,
        prompt: `${q.prompt} (${q.contextPrefix ? `${q.contextPrefix}` : ''}${q.incompleteSyllable})`,
        options: q.options,
        correctAnswer: q.correctAnswer,
        hint: q.ruleHint,
        explanation: q.explanation,
        imageEmoji: q.imageEmoji,
        status: 'approved' as const,
        validationStatus: 'valid' as const,
        isOriginal: true,
        createdAt: '2026-01-01T00:00:00.000Z',
        createdBy: 'Bộ GDPT 2018 (Kết nối tri thức)',
        data: q,
      }));
    }

    case 'tv-24': { // Đoàn tàu câu chữ (Vận dụng HK I: Tuần 3–18)
      return [...TV24_WEEKLY_HK1, ...TV24_SENTENCE_TRAIN_HK1].map((q) => {
        const scrambledStr = q.scrambledWords.join(' ');
        const reversedStr = [...q.scrambledWords].reverse().join(' ');
        const swappedStr =
          q.scrambledWords.length >= 2
            ? [q.scrambledWords[1], q.scrambledWords[0], ...q.scrambledWords.slice(2)].join(' ')
            : `${q.correctSentence} (đảo)`;
        return {
          id: q.id,
          gameId,
          gameName,
          subject,
          semester: 'hk1' as Semester,
          topic: q.topic || topic,
          week: q.week,
          level: 3 as const,
          prompt: `${q.prompt} (${q.scrambledWords.join(' / ')})`,
          options: uniqueOptionsWithAnswer(q.correctSentence, [scrambledStr, reversedStr, swappedStr], [], 3),
          correctAnswer: q.correctSentence,
          hint: q.hint,
          explanation: q.explanation,
          imageEmoji: q.imageEmoji,
          status: 'approved' as const,
          validationStatus: 'valid' as const,
          isOriginal: true,
          createdAt: '2026-01-01T00:00:00.000Z',
          createdBy: 'Bộ GDPT 2018 (Kết nối tri thức)',
          data: q,
        };
      });
    }

    case 'tv-25': { // Đôi tai siêu thính (Vận dụng HK I: Tuần 1–18)
      return [...TV25_WEEKLY_HK1, ...TV25_SUPER_EAR_HK1].map((q) => ({
        id: q.id,
        gameId,
        gameName,
        subject,
        semester: 'hk1' as Semester,
        topic: q.topic || topic,
        week: q.week,
        level: 3 as const,
        prompt: q.prompt,
        options: q.options.map((o) => o.label),
        correctAnswer: q.correctAnswer,
        hint: q.hint,
        explanation: q.explanation,
        imageEmoji: q.options.find((o) => o.label === q.correctAnswer)?.emoji || '🎧',
        status: 'approved' as const,
        validationStatus: 'valid' as const,
        isOriginal: true,
        createdAt: '2026-01-01T00:00:00.000Z',
        createdBy: 'Bộ GDPT 2018 (Kết nối tri thức)',
        data: q,
      }));
    }

    case 'tv-26': { // Tìm bạn cho tranh (Vận dụng HK I: Tuần 1–18)
      return [...TV26_WEEKLY_HK1, ...TV26_PICTURE_PAIR_HK1].map((q) => {
        const correctSummary = q.pairs.map((p) => `${p.emoji} ${p.word}`).join(' • ');
        const rotatedWords = [...q.pairs.slice(1).map((p) => p.word), q.pairs[0].word];
        const wrongSummaryA = q.pairs.map((p, idx) => `${p.emoji} ${rotatedWords[idx]}`).join(' • ');
        const reversedWords = [...q.pairs.map((p) => p.word)].reverse();
        const wrongSummaryB = q.pairs.map((p, idx) => `${p.emoji} ${reversedWords[idx]}`).join(' • ');
        return {
          id: q.id,
          gameId,
          gameName,
          subject,
          semester: 'hk1' as Semester,
          topic: q.topic || topic,
          week: q.week,
          level: 3 as const,
          prompt: q.prompt,
          options: uniqueOptionsWithAnswer(correctSummary, [wrongSummaryA, wrongSummaryB], [], 3),
          correctAnswer: correctSummary,
          hint: q.hint,
          explanation: q.explanation,
          imageEmoji: q.pairs.map((p) => p.emoji).join(' '),
          status: 'approved' as const,
          validationStatus: 'valid' as const,
          isOriginal: true,
          createdAt: '2026-01-01T00:00:00.000Z',
          createdBy: 'Bộ GDPT 2018 (Kết nối tri thức)',
          data: q,
        };
      });
    }

    case 'tv-27': { // Bé đọc tranh, hiểu câu (Vận dụng HK I: Tuần 3–18)
      return [...TV27_WEEKLY_HK1, ...TV27_PICTURE_SENTENCE_HK1].map((q) => ({
        id: q.id,
        gameId,
        gameName,
        subject,
        semester: 'hk1' as Semester,
        topic: q.topic || topic,
        week: q.week,
        level: 3 as const,
        prompt: q.prompt,
        options: q.options,
        correctAnswer: q.correctAnswer,
        hint: q.hint,
        explanation: q.explanation,
        imageEmoji: q.sceneEmojis,
        status: 'approved' as const,
        validationStatus: 'valid' as const,
        isOriginal: true,
        createdAt: '2026-01-01T00:00:00.000Z',
        createdBy: 'Bộ GDPT 2018 (Kết nối tri thức)',
        data: q,
      }));
    }

    default:
      return [];
  }
}

/**
 * Lấy danh sách ghi đè (overrides) và câu hỏi tự tạo từ localStorage
 */
function getStoredOverrides(): Record<string, Partial<StandardBankQuestion>> {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.BANK_OVERRIDES);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveStoredOverrides(overrides: Record<string, Partial<StandardBankQuestion>>): void {
  try {
    localStorage.setItem(STORAGE_KEYS.BANK_OVERRIDES, JSON.stringify(overrides));
  } catch (e) {
    console.error('Failed to save bank overrides', e);
  }
}

function getStoredCustomQuestions(): StandardBankQuestion[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CUSTOM_QUESTIONS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveStoredCustomQuestions(questions: StandardBankQuestion[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.CUSTOM_QUESTIONS, JSON.stringify(questions));
  } catch (e) {
    console.error('Failed to save custom bank questions', e);
  }
}

/**
 * Kiểm tra tính nhất quán giữa nội dung câu hỏi, số lượng hình ảnh, các phương án và đáp án đúng
 */
export function checkQuestionConsistency(q: StandardBankQuestion): {
  isValid: boolean;
  status: 'valid' | 'needs_review';
  reasons: string[];
} {
  const reasons: string[] = [];
  const cleanAns = (q.correctAnswer || '').trim().toLowerCase();
  const cleanOptions = (q.options || []).map((o) => o.trim().toLowerCase());

  // 1. Kiểm tra các phương án trả lời
  if (cleanOptions.length < 2) {
    reasons.push('Câu hỏi phải có ít nhất 2 phương án trả lời.');
  }

  const matchCount = cleanOptions.filter((o) => o === cleanAns).length;
  if (matchCount === 0) {
    reasons.push(`Đáp án đúng ("${q.correctAnswer}") không nằm trong danh sách các phương án trả lời.`);
  } else if (matchCount > 1) {
    reasons.push(`Có ${matchCount} phương án bị trùng lặp với đáp án đúng.`);
  }

  // 2. Kiểm tra câu hỏi đếm số lượng hình ảnh (math-1, math-3 hoặc câu có itemCount cụ thể)
  const isCountingGame = q.gameId === 'math-1' || q.gameId === 'math-3';
  const hasItemCount = q.itemCount !== undefined && q.itemCount !== null;
  const isCounting = isCountingGame || hasItemCount;

  if (isCounting) {
    const targetCount = parseInt(q.correctAnswer, 10);
    if (isNaN(targetCount) || targetCount < 0) {
      reasons.push(`Đáp án đúng ("${q.correctAnswer}") phải là một con số nguyên không âm cho bài tập đếm.`);
    } else {
      // Xác định số lượng hình ảnh thực tế hiển thị
      let visualCount = q.itemCount;
      if (visualCount === undefined) {
        if (q.data && typeof q.data.count === 'number') {
          visualCount = q.data.count;
        } else if (q.imageEmoji) {
          const tokens = q.imageEmoji.trim().split(/\s+/).filter(Boolean);
          visualCount = tokens.length;
        }
      }

      if (visualCount !== undefined && visualCount !== targetCount) {
        reasons.push(
          `Số lượng hình ảnh hiển thị (${visualCount} đối tượng) không khớp với đáp án đúng (${targetCount})!`
        );
      }
    }
  }

  // 3. Kiểm tra câu hỏi so sánh (math-4)
  if (q.gameId === 'math-4' && q.data) {
    const { leftCount, rightCount, correctSymbol } = q.data;
    if (typeof leftCount === 'number' && typeof rightCount === 'number') {
      const expectedSymbol = leftCount > rightCount ? '>' : leftCount < rightCount ? '<' : '=';
      if (correctSymbol !== expectedSymbol) {
        reasons.push(
          `Phép so sánh không khớp: Bên trái ${leftCount}, bên phải ${rightCount} nhưng đáp án là "${correctSymbol}"!`
        );
      }
    }
  }

  return {
    isValid: reasons.length === 0,
    status: reasons.length === 0 ? 'valid' : 'needs_review',
    reasons,
  };
}

/**
 * Rà soát tính nhất quán của toàn bộ câu hỏi trong 45 trò chơi
 */
export function auditAllQuestionsConsistency(): {
  total: number;
  validCount: number;
  needsReviewCount: number;
  flaggedQuestions: StandardBankQuestion[];
} {
  let total = 0;
  let validCount = 0;
  let needsReviewCount = 0;
  const flaggedQuestions: StandardBankQuestion[] = [];

  for (const game of ALL_GAMES) {
    const questions = getAllStandardQuestionsForGame(game.id);
    for (const q of questions) {
      total++;
      if (q.validationStatus === 'needs_review') {
        needsReviewCount++;
        flaggedQuestions.push(q);
      } else {
        validCount++;
      }
    }
  }

  return { total, validCount, needsReviewCount, flaggedQuestions };
}

/**
 * Lấy toàn bộ câu hỏi (bao gồm cả gốc, đã sửa, tự tạo, đã duyệt, chưa duyệt, đang ẩn) của một trò chơi.
 * Nếu truyền `semester`, lọc tuyệt đối các câu hỏi thuộc học kì đó.
 */
export function getAllStandardQuestionsForGame(
  gameId: string,
  semester?: Semester
): StandardBankQuestion[] {
  const originals = getOriginalQuestionsForGame(gameId);
  const overrides = getStoredOverrides();
  const customs = getStoredCustomQuestions().filter((q) => q.gameId === gameId);

  // Apply overrides to originals
  const mergedOriginals = originals.map((q) => {
    if (overrides[q.id]) {
      const over = overrides[q.id];
      // Migration: If legacy override had a single emoji for math-1, preserve original's multi-item count & imageEmoji
      const isLegacySingleEmoji = q.gameId === 'math-1' && over.imageEmoji && !over.imageEmoji.includes(' ') && q.itemCount && q.itemCount > 1;

      return {
        ...q,
        ...over,
        imageEmoji: isLegacySingleEmoji ? q.imageEmoji : (over.imageEmoji || q.imageEmoji),
        itemCount: q.itemCount ?? over.itemCount,
        itemType: q.itemType ?? over.itemType,
        itemGraphicType: q.itemGraphicType ?? over.itemGraphicType,
      };
    }
    return q;
  });

  const all = [...mergedOriginals, ...customs];

  // Run automated consistency verification + semester classification on every question
  const enriched = all.map((q) => {
    const check = checkQuestionConsistency(q);
    const computedSemester = classifyQuestionSemester(gameId, q);
    return {
      ...q,
      semester: computedSemester,
      validationStatus: check.status,
      validationNotes: check.reasons.length > 0 ? check.reasons.join('; ') : undefined,
    };
  });

  if (semester) {
    return enriched.filter((q) => q.semester === semester);
  }
  return enriched;
}

/**
 * Lấy danh sách câu hỏi đã duyệt gốc (chưa khử trùng nội dung) để tra cứu ID cũ
 * và ánh xạ đầy đủ ID -> tuần học (`getApprovedWeekMapForGame`).
 */
function getRawApprovedQuestionsForGame(
  gameId: string,
  semester?: Semester,
  weekFilter?: WeekFilterConfig | null
): StandardBankQuestion[] {
  const all = getAllStandardQuestionsForGame(gameId, semester);
  // Exclude questions that are hidden OR need review per Requirement 6 & 10!
  const approved = all.filter((q) => q.status === 'approved' && q.validationStatus !== 'needs_review');
  if (isWeekFilterActive(weekFilter)) {
    const resolvedSemester: Semester = semester || 'hk1';
    return filterPoolByWeekScope(approved, weekFilter, resolvedSemester);
  }
  return approved;
}

/**
 * Lấy danh sách câu hỏi đang HOẠT ĐỘNG (Đã duyệt, KHÔNG bị ẩn, KHÔNG lỗi) và ĐÃ KHỬ TRÙNG LẶP
 * theo cả mã câu hỏi lẫn nội dung thực tế trong đúng phạm vi học kì + tuần học đã chọn.
 * Tuyệt đối không lấy câu hỏi từ các tuần chưa học và không tính câu trùng nội dung là câu riêng biệt.
 */
export function getApprovedQuestionsForGame(
  gameId: string,
  semester?: Semester,
  weekFilter?: WeekFilterConfig | null
): StandardBankQuestion[] {
  const rawScoped = getRawApprovedQuestionsForGame(gameId, semester, weekFilter);
  return dedupeQuestionsByIdAndContent(gameId, rawScoped, { preferRichData: true });
}

/**
 * Trả về bản đồ ID câu hỏi -> Tuần học (`week`) cho các trò chơi dùng rich bank
 * để áp dụng bộ lọc tuần học nhất quán với ngân hàng câu hỏi chuẩn hóa.
 */
export function getApprovedWeekMapForGame(
  gameId: string,
  semester?: Semester
): Map<string, number> {
  const approved = getRawApprovedQuestionsForGame(gameId, semester);
  const map = new Map<string, number>();
  for (const q of approved) {
    if (typeof q.week === 'number') {
      map.set(q.id, q.week);
    }
  }
  return map;
}

/**
 * Thống kê số lượng câu hỏi của một trò chơi (có hỗ trợ lọc theo học kì)
 */
export function getQuestionCountForGame(
  gameId: string,
  semester?: Semester
): {
  total: number;
  approved: number;
  pending: number;
  hidden: number;
} {
  const all = getAllStandardQuestionsForGame(gameId, semester);
  const approved = all.filter((q) => q.status === 'approved').length;
  const pending = all.filter((q) => q.status === 'pending').length;
  const hidden = all.filter((q) => q.status === 'hidden').length;
  return {
    total: all.length,
    approved,
    pending,
    hidden,
  };
}

/**
 * Thêm câu hỏi mới do giáo viên soạn
 */
export function saveCustomBankQuestion(
  params: Omit<StandardBankQuestion, 'id' | 'createdAt' | 'isOriginal'> & { id?: string }
): { success: boolean; error?: string; question?: StandardBankQuestion } {
  // 1. Validation
  if (!params.prompt || params.prompt.trim().length < 5) {
    return { success: false, error: 'Nội dung câu hỏi phải có ít nhất 5 ký tự.' };
  }
  if (!params.options || params.options.length < 2) {
    return { success: false, error: 'Phải có ít nhất 2 phương án trả lời.' };
  }
  if (!params.correctAnswer || !params.options.includes(params.correctAnswer)) {
    return { success: false, error: 'Đáp án đúng phải trùng khớp với một trong các phương án trả lời.' };
  }
  if (!params.hint || params.hint.trim().length < 3) {
    return { success: false, error: 'Vui lòng nhập lời gợi ý hướng dẫn học sinh khi gặp khó khăn.' };
  }

  const game = ALL_GAMES.find((g) => g.id === params.gameId);
  const targetId = params.id || `custom-${params.gameId}-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

  const newQ: StandardBankQuestion = {
    ...params,
    id: targetId,
    gameName: game ? game.name : params.gameName,
    subject: game ? game.subject : params.subject,
    prompt: params.prompt.trim(),
    hint: params.hint.trim(),
    explanation: (params.explanation || `Đúng rồi! Đáp án chính xác là: ${params.correctAnswer}!`).trim(),
    options: params.options.map((o) => o.trim()),
    isOriginal: false,
    isCustom: true,
    createdAt: new Date().toISOString(),
    status: params.status || 'approved',
  };

  const customs = getStoredCustomQuestions();
  const existingIdx = customs.findIndex((q) => q.id === targetId);
  if (existingIdx >= 0) {
    customs[existingIdx] = { ...customs[existingIdx], ...newQ };
  } else {
    customs.unshift(newQ);
  }
  saveStoredCustomQuestions(customs);

  if (isFirebaseVerifiedUserSignedIn()) {
    upsertCustomQuestionInFirestore({
      id: newQ.id,
      gameId: newQ.gameId,
      subject: newQ.subject,
      topic: newQ.topic,
      week: newQ.week,
      level: newQ.level,
      prompt: newQ.prompt,
      options: newQ.options,
      correctAnswer: newQ.correctAnswer,
      hint: newQ.hint,
      explanation: newQ.explanation,
      imageEmoji: newQ.imageEmoji,
      itemCount: newQ.itemCount,
      itemType: newQ.itemType,
      itemGraphicType: newQ.itemGraphicType,
      validationStatus: newQ.validationStatus,
      validationNotes: newQ.validationNotes,
      isOriginal: newQ.isOriginal,
      isCustom: newQ.isCustom,
      data: newQ.data && typeof newQ.data === 'object' && !Array.isArray(newQ.data) ? newQ.data : undefined,
      status: newQ.status,
      createdBy: newQ.createdBy || 'Võ Thị Hồng Đào',
    }).catch(() => {});
  }

  return { success: true, question: newQ };
}

/**
 * Duyệt đồng loạt nhiều câu hỏi vào Ngân hàng
 */
export function batchApproveCustomBankQuestions(
  questions: (Omit<StandardBankQuestion, 'id' | 'createdAt' | 'isOriginal'> & { id?: string })[]
): { success: boolean; approvedCount: number; questions: StandardBankQuestion[] } {
  const approvedList: StandardBankQuestion[] = [];
  for (const q of questions) {
    const res = saveCustomBankQuestion({ ...q, status: 'approved' });
    if (res.success && res.question) {
      approvedList.push(res.question);
    }
  }
  return { success: true, approvedCount: approvedList.length, questions: approvedList };
}

/**
 * Cập nhật nội dung câu hỏi (áp dụng cho cả câu hỏi gốc và câu hỏi tự tạo)
 */
export function updateBankQuestion(
  updated: StandardBankQuestion
): { success: boolean; error?: string } {
  if (!updated.prompt || updated.prompt.trim().length < 5) {
    return { success: false, error: 'Nội dung câu hỏi phải có ít nhất 5 ký tự.' };
  }
  if (!updated.options || updated.options.length < 2) {
    return { success: false, error: 'Phải có ít nhất 2 phương án trả lời.' };
  }
  if (!updated.correctAnswer || !updated.options.includes(updated.correctAnswer)) {
    return { success: false, error: 'Đáp án đúng phải trùng khớp với một trong các phương án trả lời.' };
  }
  if (!updated.hint || updated.hint.trim().length < 3) {
    return { success: false, error: 'Vui lòng nhập lời gợi ý hướng dẫn học sinh.' };
  }

  if (updated.isOriginal) {
    // Save to overrides
    const overrides = getStoredOverrides();
    overrides[updated.id] = {
      prompt: updated.prompt.trim(),
      options: updated.options.map((o) => o.trim()),
      correctAnswer: updated.correctAnswer.trim(),
      hint: updated.hint.trim(),
      explanation: updated.explanation.trim(),
      imageEmoji: updated.imageEmoji,
      level: updated.level,
      status: updated.status,
    };
    saveStoredOverrides(overrides);

    if (isFirebaseVerifiedUserSignedIn()) {
      upsertQuestionOverrideInFirestore({
        id: updated.id,
        prompt: updated.prompt.trim(),
        options: updated.options.map((o) => o.trim()),
        correctAnswer: updated.correctAnswer.trim(),
        hint: updated.hint.trim(),
        explanation: updated.explanation.trim(),
        topic: updated.topic,
        week: updated.week,
        level: updated.level,
        status: updated.status,
        updatedBy: updated.createdBy || 'Võ Thị Hồng Đào',
      }).catch(() => {});
    }
  } else {
    // Save to custom questions list
    const customs = getStoredCustomQuestions();
    const idx = customs.findIndex((q) => q.id === updated.id);
    if (idx >= 0) {
      customs[idx] = {
        ...customs[idx],
        ...updated,
        prompt: updated.prompt.trim(),
        options: updated.options.map((o) => o.trim()),
        correctAnswer: updated.correctAnswer.trim(),
        hint: updated.hint.trim(),
        explanation: updated.explanation.trim(),
      };
      saveStoredCustomQuestions(customs);
      if (isFirebaseVerifiedUserSignedIn()) {
        const q = customs[idx];
        upsertCustomQuestionInFirestore({
          id: q.id,
          gameId: q.gameId,
          subject: q.subject,
          topic: q.topic,
          week: q.week,
          level: q.level,
          prompt: q.prompt,
          options: q.options,
          correctAnswer: q.correctAnswer,
          hint: q.hint,
          explanation: q.explanation,
          imageEmoji: q.imageEmoji,
          itemCount: q.itemCount,
          itemType: q.itemType,
          itemGraphicType: q.itemGraphicType,
          validationStatus: q.validationStatus,
          validationNotes: q.validationNotes,
          isOriginal: q.isOriginal,
          isCustom: q.isCustom,
          data: q.data && typeof q.data === 'object' && !Array.isArray(q.data) ? q.data : undefined,
          status: q.status,
          createdBy: q.createdBy || 'Võ Thị Hồng Đào',
        }).catch(() => {});
      }
    }
  }

  return { success: true };
}

/**
 * Bật/tắt trạng thái ẩn câu hỏi
 */
export function toggleHideBankQuestion(id: string): { success: boolean; newStatus?: 'approved' | 'hidden' } {
  const customs = getStoredCustomQuestions();
  const customQ = customs.find((q) => q.id === id);

  if (customQ) {
    customQ.status = customQ.status === 'hidden' ? 'approved' : 'hidden';
    saveStoredCustomQuestions(customs);
    if (isFirebaseVerifiedUserSignedIn()) {
      upsertCustomQuestionInFirestore({
        id: customQ.id,
        gameId: customQ.gameId,
        subject: customQ.subject,
        topic: customQ.topic,
        week: customQ.week,
        level: customQ.level,
        prompt: customQ.prompt,
        options: customQ.options,
        correctAnswer: customQ.correctAnswer,
        hint: customQ.hint,
        explanation: customQ.explanation,
        status: customQ.status,
        createdBy: customQ.createdBy || 'Võ Thị Hồng Đào',
      }).catch(() => {});
    }
    return { success: true, newStatus: customQ.status };
  }

  // Original question override
  const overrides = getStoredOverrides();
  const currentOverride = overrides[id] || {};
  const currentStatus = currentOverride.status || 'approved';
  const newStatus = currentStatus === 'hidden' ? 'approved' : 'hidden';
  overrides[id] = {
    ...currentOverride,
    status: newStatus,
  };
  saveStoredOverrides(overrides);
  if (isFirebaseVerifiedUserSignedIn()) {
    upsertQuestionOverrideInFirestore({
      id,
      status: newStatus,
      updatedBy: 'Võ Thị Hồng Đào',
    }).catch(() => {});
  }
  return { success: true, newStatus };
}

/**
 * Duyệt câu hỏi (chuyển trạng thái từ pending sang approved)
 */
export function approveBankQuestion(id: string): { success: boolean } {
  const customs = getStoredCustomQuestions();
  const customQ = customs.find((q) => q.id === id);

  if (customQ) {
    customQ.status = 'approved';
    saveStoredCustomQuestions(customs);
    if (isFirebaseVerifiedUserSignedIn()) {
      upsertCustomQuestionInFirestore({
        id: customQ.id,
        gameId: customQ.gameId,
        subject: customQ.subject,
        topic: customQ.topic,
        week: customQ.week,
        level: customQ.level,
        prompt: customQ.prompt,
        options: customQ.options,
        correctAnswer: customQ.correctAnswer,
        hint: customQ.hint,
        explanation: customQ.explanation,
        status: 'approved',
        createdBy: customQ.createdBy || 'Võ Thị Hồng Đào',
      }).catch(() => {});
    }
    return { success: true };
  }

  const overrides = getStoredOverrides();
  overrides[id] = {
    ...(overrides[id] || {}),
    status: 'approved',
  };
  saveStoredOverrides(overrides);
  if (isFirebaseVerifiedUserSignedIn()) {
    upsertQuestionOverrideInFirestore({
      id,
      status: 'approved',
      updatedBy: 'Võ Thị Hồng Đào',
    }).catch(() => {});
  }
  return { success: true };
}

/**
 * Tải đồng bộ câu hỏi tự tạo và bảng ghi đè câu hỏi gốc từ Firestore về localStorage
 */
export async function hydrateQuestionBankFromFirestore(): Promise<{
  customCount: number;
  overrideCount: number;
}> {
  let customCount = 0;
  let overrideCount = 0;

  try {
    const cloudOverrides = await fetchQuestionOverridesFromFirestore();
    const entries = Object.entries(cloudOverrides || {});
    if (entries.length > 0) {
      const localOverrides = getStoredOverrides();
      entries.forEach(([qId, ov]) => {
        localOverrides[qId] = {
          ...(localOverrides[qId] || {}),
          ...(ov.status ? { status: ov.status } : {}),
          ...(ov.prompt ? { prompt: ov.prompt } : {}),
          ...(ov.options ? { options: ov.options } : {}),
          ...(ov.correctAnswer ? { correctAnswer: ov.correctAnswer } : {}),
          ...(ov.hint ? { hint: ov.hint } : {}),
          ...(ov.explanation ? { explanation: ov.explanation } : {}),
          ...(ov.topic ? { topic: ov.topic } : {}),
          ...(typeof ov.week === 'number' ? { week: ov.week } : {}),
          ...(ov.level ? { level: ov.level } : {}),
        };
      });
      saveStoredOverrides(localOverrides);
      overrideCount = entries.length;
    }
  } catch {
    // Offline or rules not deployed yet
  }

  try {
    const cloudCustom = await fetchCustomQuestionsFromFirestore(isFirebaseSuperAdminSignedIn());
    if (Array.isArray(cloudCustom) && cloudCustom.length > 0) {
      const localCustom = getStoredCustomQuestions();
      const map = new Map<string, StandardBankQuestion>();
      localCustom.forEach((q) => map.set(q.id, q));
      cloudCustom.forEach((cq) => {
        const game = ALL_GAMES.find((g) => g.id === cq.gameId);
        map.set(cq.id, {
          ...(map.get(cq.id) || {}),
          id: cq.id,
          gameId: cq.gameId,
          gameName: game?.name || cq.gameId,
          subject: cq.subject,
          topic: cq.topic,
          week: cq.week,
          level: cq.level,
          prompt: cq.prompt,
          options: cq.options,
          correctAnswer: cq.correctAnswer,
          hint: cq.hint || '',
          explanation: cq.explanation || '',
          imageEmoji: cq.imageEmoji,
          itemCount: cq.itemCount,
          itemType: cq.itemType,
          itemGraphicType: cq.itemGraphicType,
          status: cq.status,
          validationStatus: cq.validationStatus,
          validationNotes: cq.validationNotes,
          isOriginal: false,
          isCustom: true,
          createdAt: new Date().toISOString(),
          createdBy: cq.createdBy,
          data: cq.data,
        });
      });
      saveStoredCustomQuestions(Array.from(map.values()));
      customCount = cloudCustom.length;
    }
  } catch {
    // Offline or rules not deployed yet
  }

  return { customCount, overrideCount };
}

/**
 * Xóa câu hỏi tự tạo của giáo viên (câu hỏi gốc chỉ có thể ẩn, không bị xóa mất)
 */
export function deleteCustomBankQuestion(id: string): { success: boolean; error?: string } {
  const customs = getStoredCustomQuestions();
  const idx = customs.findIndex((q) => q.id === id);

  if (idx >= 0) {
    customs.splice(idx, 1);
    saveStoredCustomQuestions(customs);
    return { success: true };
  }

  return {
    success: false,
    error: 'Không thể xóa câu hỏi chuẩn hóa gốc của Bộ Giáo Dục GDPT 2018. Thầy/Cô có thể bấm "Ẩn câu hỏi" nếu không muốn sử dụng.',
  };
}

// ==================== CUNG CẤP CÂU HỎI THỰC TẾ CHO TRÒ CHƠI HỌC SINH ====================

/**
 * Chọn chính xác danh sách ID câu hỏi đã duyệt & hợp lệ khi giáo viên giao bài.
 * - Khử trùng tuyệt đối theo CẢ mã câu hỏi lẫn nội dung thực tế (không coi khác mã hoặc đảo đáp án là câu khác).
 * - Lấy mẫu ngẫu nhiên không hoàn lại (Fisher-Yates) bảo đảm đủ số lượng câu thực sự khác nhau.
 * - Tuyệt đối không lấy câu ở tuần chưa học, học kì khác hoặc lặp lại câu để đủ số lượng.
 */
export function selectQuestionIdsForAssignment(
  gameId: string,
  requestedCount: number,
  preferredLevel?: 1 | 2 | 3,
  semester?: Semester,
  weekFilter?: WeekFilterConfig | null
): {
  success: boolean;
  availableCount: number;
  questionIds: string[];
  error?: string;
} {
  const approved = getApprovedQuestionsForGame(gameId, semester, weekFilter);
  const game = ALL_GAMES.find((g) => g.id === gameId);
  const gameLabel = game ? getGameNameForSemester(game, semester) : gameId;
  const semText = semester === 'hk1' ? ' (Học kì I)' : semester === 'hk2' ? ' (Học kì II)' : '';
  const weekScopeText =
    weekFilter && isWeekFilterActive(weekFilter)
      ? ` trong phạm vi ${getWeekFilterSummaryLabel(weekFilter, semester || 'hk1')}`
      : '';
  const count = Math.max(1, Math.floor(Number(requestedCount) || 5));

  if (approved.length < count) {
    return {
      success: false,
      availableCount: approved.length,
      questionIds: [],
      error: `Trò chơi "${gameLabel}"${semText}${weekScopeText} hiện chỉ có ${approved.length} câu hỏi khác nhau đã duyệt hợp lệ (đang yêu cầu ${count} câu). Hệ thống không tự lấy câu ở tuần chưa học và không lặp câu — Thầy/Cô vui lòng chọn số câu ≤ ${approved.length}, mở rộng phạm vi tuần hoặc bổ sung câu hỏi cho tuần này.`,
    };
  }

  const orderWithShuffle = (list: StandardBankQuestion[]): StandardBankQuestion[] => {
    if (!preferredLevel) return fisherYatesShuffle(list);
    return [
      ...fisherYatesShuffle(list.filter((q) => q.level === preferredLevel)),
      ...fisherYatesShuffle(list.filter((q) => q.level !== preferredLevel)),
    ];
  };

  // Khi phạm vi gồm nhiều tuần (2 tuần gần nhất / tích lũy / toàn học kì), phân bổ ngẫu nhiên cân đối qua các tuần
  const distinctWeeks = Array.from(new Set(approved.map((q) => q.week))).sort((a, b) => b - a);
  const uniqueIds: string[] = [];
  const seenIds = new Set<string>();
  const seenFps = new Set<string>();

  const tryAdd = (q: StandardBankQuestion): boolean => {
    if (uniqueIds.length >= count) return false;
    if (!q || !q.id || seenIds.has(q.id)) return false;
    const fp = getQuestionContentFingerprint(gameId, q);
    if (seenFps.has(fp)) return false;
    seenIds.add(q.id);
    seenFps.add(fp);
    uniqueIds.push(q.id);
    return true;
  };

  if (distinctWeeks.length > 1) {
    const byWeek = new Map<number, StandardBankQuestion[]>();
    for (const w of distinctWeeks) {
      byWeek.set(
        w,
        orderWithShuffle(approved.filter((q) => q.week === w))
      );
    }
    const cursorByWeek = new Map<number, number>();
    let progress = true;
    while (uniqueIds.length < count && progress) {
      progress = false;
      // Mỗi vòng duyệt ngẫu nhiên thứ tự tuần để bài giao đa dạng, không lặp khuôn mẫu giữa các tuần
      const weekOrder = fisherYatesShuffle(distinctWeeks);
      for (const w of weekOrder) {
        if (uniqueIds.length >= count) break;
        const bucket = byWeek.get(w) || [];
        let cursor = cursorByWeek.get(w) || 0;
        while (cursor < bucket.length) {
          const candidate = bucket[cursor++];
          if (tryAdd(candidate)) {
            progress = true;
            break;
          }
        }
        cursorByWeek.set(w, cursor);
      }
    }
  } else {
    const shuffled = orderWithShuffle(approved);
    for (const q of shuffled) {
      tryAdd(q);
      if (uniqueIds.length >= count) break;
    }
  }

  return {
    success: uniqueIds.length >= count,
    availableCount: approved.length,
    questionIds: uniqueIds,
    ...(uniqueIds.length < count
      ? {
          error: `Trò chơi "${gameLabel}"${semText}${weekScopeText} chỉ chọn được ${uniqueIds.length} câu hỏi không trùng lặp (đang yêu cầu ${count} câu).`,
        }
      : {}),
  };
}

export interface AssignmentPlayOptions {
  studentId?: string | null;
  /** 0 = lượt làm đầu tiên của phiên; > 0 = học sinh bấm Làm lại -> ưu tiên câu chưa xuất hiện nếu kho đủ */
  attemptSeed?: number;
  semester?: Semester;
  recordHistory?: boolean;
}

/**
 * Suy luận phạm vi học kì và tuần học của một bài tập giáo viên giao để việc loại bỏ câu trùng
 * hoặc lấy câu mới khi làm lại tuyệt đối không lấy vượt sang tuần chưa học hay học kì khác.
 */
function inferAssignmentScope(
  gameId: string,
  assignment: AssignmentItem,
  rawAllMap: Map<string, StandardBankQuestion>,
  fallbackSemester?: Semester
): { semester?: Semester; weekFilter?: WeekFilterConfig | null } {
  const parsed = parseAssignmentScopeFromInstructions(assignment.instructions);
  if (parsed.semester || parsed.weekFilter) {
    return {
      semester: parsed.semester || fallbackSemester,
      weekFilter: parsed.weekFilter || null,
    };
  }

  // Suy luận học kì từ các questionIds đã lưu trong bài tập (nếu tất cả thuộc cùng 1 học kì)
  if (Array.isArray(assignment.questionIds) && assignment.questionIds.length > 0) {
    const matchedSemesters = new Set<Semester>();
    for (const qid of assignment.questionIds) {
      const m = rawAllMap.get(qid);
      if (m?.semester) matchedSemesters.add(m.semester);
    }
    if (matchedSemesters.size === 1) {
      return {
        semester: Array.from(matchedSemesters)[0],
        weekFilter: null,
      };
    }
  }

  if (fallbackSemester) {
    return { semester: fallbackSemester, weekFilter: null };
  }

  const game = ALL_GAMES.find((g) => g.id === gameId);
  if (game && Array.isArray(game.semesters) && game.semesters.length === 1) {
    return { semester: game.semesters[0], weekFilter: null };
  }
  return { semester: undefined, weekFilter: null };
}

/**
 * Lấy đúng tập câu hỏi dành riêng cho một "Bài cô giao" (theo questionIds và questionCount).
 * - Khử trùng tuyệt đối theo CẢ mã câu hỏi lẫn nội dung thực tế (kể cả với bài tập đã giao từ trước).
 * - Bù các suất bị trùng/ẩn ngẫu nhiên không hoàn lại trong ĐÚNG phạm vi học kì & tuần của bài tập.
 * - Khi học sinh làm lại (`attemptSeed > 0`), ưu tiên các câu chưa xuất hiện ở lượt trước nếu phạm vi bài tập đủ câu.
 * - Không bao giờ trả về vượt quá `assignment.questionCount` và không bao giờ lặp câu để đủ số lượng.
 */
export function getAssignmentQuestionsForPlay(
  gameId: string,
  assignment: AssignmentItem,
  options: AssignmentPlayOptions = {}
): StandardBankQuestion[] {
  const { studentId, attemptSeed = 0, semester, recordHistory = true } = options;
  const rawAll = getRawApprovedQuestionsForGame(gameId);
  if (rawAll.length === 0) return [];

  const rawAllMap = new Map(rawAll.map((q) => [q.id, q]));
  const scope = inferAssignmentScope(gameId, assignment, rawAllMap, semester);
  const scopedUniquePool = getApprovedQuestionsForGame(gameId, scope.semester, scope.weekFilter);
  const effectivePool =
    scopedUniquePool.length > 0
      ? scopedUniquePool
      : dedupeQuestionsByIdAndContent(gameId, rawAll, { preferRichData: true });

  if (effectivePool.length === 0) return [];

  const requestedCount = Math.max(1, Math.floor(Number(assignment.questionCount) || 5));
  const selected: StandardBankQuestion[] = [];
  const seenIds = new Set<string>();
  const seenFps = new Set<string>();

  const trySelect = (q: StandardBankQuestion | undefined): boolean => {
    if (!q || !q.id || selected.length >= requestedCount) return false;
    if (seenIds.has(q.id)) return false;
    const fp = getQuestionContentFingerprint(gameId, q);
    if (seenFps.has(fp)) return false;
    seenIds.add(q.id);
    seenFps.add(fp);
    selected.push(q);
    return true;
  };

  const recentState = loadAssignmentRecentState(studentId, assignment.id);
  const recentSeenIdSet = new Set(recentState.seenIds);
  const recentSeenFpSet = new Set(recentState.seenFingerprints);
  const lastRoundIdSet = new Set(recentState.lastRoundIds);
  const lastRoundFpSet = new Set(recentState.lastRoundFingerprints);

  // Liên kết ID đã thấy trong pool hiện tại -> fingerprint tương ứng
  for (const q of effectivePool) {
    const fp = getQuestionContentFingerprint(gameId, q);
    if (recentSeenIdSet.has(q.id)) recentSeenFpSet.add(fp);
    if (lastRoundIdSet.has(q.id)) lastRoundFpSet.add(fp);
  }

  const isRecentSeen = (q: StandardBankQuestion): boolean => {
    const fp = getQuestionContentFingerprint(gameId, q);
    return recentSeenIdSet.has(q.id) || recentSeenFpSet.has(fp);
  };
  const isInLastRound = (q: StandardBankQuestion): boolean => {
    const fp = getQuestionContentFingerprint(gameId, q);
    return lastRoundIdSet.has(q.id) || lastRoundFpSet.has(fp);
  };

  const shuffleByLevelPreference = (items: StandardBankQuestion[]): StandardBankQuestion[] => [
    ...fisherYatesShuffle(items.filter((q) => q.level === assignment.level)),
    ...fisherYatesShuffle(items.filter((q) => q.level !== assignment.level)),
  ];

  // Khi học sinh LÀM LẠI (attemptSeed > 0) và phạm vi bài tập có nhiều câu khác nhau hơn số câu yêu cầu:
  // ưu tiên tuyệt đối câu chưa xuất hiện ở lượt trước!
  const shouldPrioritizeFreshOnRetry =
    attemptSeed > 0 && effectivePool.length > requestedCount;

  if (!shouldPrioritizeFreshOnRetry && Array.isArray(assignment.questionIds) && assignment.questionIds.length > 0) {
    // Lượt đầu tiên: giữ tối đa các câu hợp lệ, không trùng nội dung mà giáo viên đã giao
    for (const qid of assignment.questionIds) {
      trySelect(rawAllMap.get(qid));
      if (selected.length >= requestedCount) break;
    }
  }

  // Bù các suất còn thiếu (do bài giao cũ có câu trùng nội dung / câu bị ẩn, hoặc đang ở chế độ Làm lại ưu tiên câu mới)
  if (selected.length < requestedCount) {
    const unseenPool = shuffleByLevelPreference(effectivePool.filter((q) => !isRecentSeen(q)));
    const olderSeenPool = shuffleByLevelPreference(
      effectivePool.filter((q) => isRecentSeen(q) && !isInLastRound(q))
    );
    const lastRoundPool = shuffleByLevelPreference(effectivePool.filter((q) => isInLastRound(q)));

    for (const candidate of [...unseenPool, ...olderSeenPool, ...lastRoundPool]) {
      trySelect(candidate);
      if (selected.length >= requestedCount) break;
    }
  }

  // Khi làm lại nhưng tổng kho <= requestedCount, vẫn đảo thứ tự ngẫu nhiên cho lượt mới sinh động
  const finalResult =
    attemptSeed > 0 && selected.length >= 2
      ? fisherYatesShuffle(selected)
      : selected;

  if (recordHistory && finalResult.length > 0) {
    saveAssignmentRecentState(
      studentId,
      assignment.id,
      finalResult.map((q) => q.id),
      finalResult.map((q) => getQuestionContentFingerprint(gameId, q)),
      effectivePool.length
    );
  }

  return finalResult.slice(0, requestedCount);
}

function mapStandardToDemSoQuestion(q: StandardBankQuestion): DemSoQuestion {
  const parsedAns = parseInt(q.correctAnswer, 10);
  const count = q.itemCount !== undefined
    ? q.itemCount
    : !isNaN(parsedAns)
    ? parsedAns
    : (q.data && typeof q.data.count === 'number' ? q.data.count : 3);

  let itemType: DemSoQuestion['itemType'] = 'bee';
  if (q.itemType && Object.prototype.hasOwnProperty.call(DEM_SO_ITEM_META, q.itemType)) {
    itemType = q.itemType as DemSoQuestion['itemType'];
  } else if (q.data?.itemType && Object.prototype.hasOwnProperty.call(DEM_SO_ITEM_META, q.data.itemType)) {
    itemType = q.data.itemType as DemSoQuestion['itemType'];
  } else if (q.imageEmoji) {
    const matched = Object.entries(DEM_SO_ITEM_META).find(([, meta]) =>
      q.imageEmoji!.includes(meta.emoji)
    );
    if (matched) itemType = matched[0] as DemSoQuestion['itemType'];
    else if (q.imageEmoji.includes('🌸')) itemType = 'flower';
    else itemType = 'bee';
  }

  const opts = q.options.map((o) => parseInt(o, 10)).filter((n) => !isNaN(n));
  if (!opts.includes(count)) opts.push(count);

  return {
    id: q.id,
    itemType,
    count,
    options: opts.length >= 2 ? opts : [Math.max(0, count - 1), count, count + 1, count + 2],
    prompt: q.prompt,
    hint: q.hint,
    ...(typeof q.week === 'number' ? { week: q.week } : {}),
  } as DemSoQuestion;
}

/**
 * Lấy danh sách câu hỏi đang hoạt động cho trò "Bé vui đếm số" (math-1)
 */
export function getDemSoQuestionsForPlay(
  assignment?: AssignmentItem | null,
  semester?: Semester,
  playOptions?: AssignmentPlayOptions
): DemSoQuestion[] {
  if (assignment && assignment.gameId === 'math-1') {
    const assigned = getAssignmentQuestionsForPlay('math-1', assignment, {
      ...playOptions,
      semester: playOptions?.semester ?? semester,
    });
    if (assigned.length > 0) {
      return assigned.map(mapStandardToDemSoQuestion);
    }
  }

  const approved = getRawApprovedQuestionsForGame('math-1', semester);
  if (approved.length === 0) {
    return DEM_SO_QUESTIONS;
  }

  return approved.map(mapStandardToDemSoQuestion);
}

function mapStandardToFindRhymeQuestion(q: StandardBankQuestion): FindRhymeQuestion {
  if (q.data && q.isOriginal && q.data.incompleteWord) {
    return q.data as FindRhymeQuestion;
  }

  return {
    id: q.id,
    incompleteWord: q.prompt.includes('"') ? (q.prompt.match(/"([^"]+)"/)?.[1] || 'từ...') : 'từ...',
    meaning: q.hint || 'Quan sát tranh và tìm vần thích hợp nhé!',
    imageEmoji: q.imageEmoji || '💐',
    correctRhyme: q.correctAnswer,
    options: q.options,
    prompt: q.prompt,
    hint: q.hint,
  };
}

/**
 * Lấy danh sách câu hỏi đang hoạt động cho trò "Tìm vần phù hợp" (tv-5)
 */
export function getFindRhymeQuestionsForPlay(
  assignment?: AssignmentItem | null,
  semester?: Semester,
  playOptions?: AssignmentPlayOptions
): FindRhymeQuestion[] {
  if (assignment && assignment.gameId === 'tv-5') {
    const assigned = getAssignmentQuestionsForPlay('tv-5', assignment, {
      ...playOptions,
      semester: playOptions?.semester ?? semester,
    });
    if (assigned.length > 0) {
      return assigned.map(mapStandardToFindRhymeQuestion);
    }
  }

  const approved = getRawApprovedQuestionsForGame('tv-5', semester);
  if (approved.length === 0) {
    return FIND_RHYME_QUESTIONS;
  }

  return approved.map(mapStandardToFindRhymeQuestion);
}
