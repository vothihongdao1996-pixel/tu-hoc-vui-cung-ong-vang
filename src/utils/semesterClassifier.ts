/**
 * Bộ phân loại & cung cấp ngân hàng câu hỏi tách biệt tuyệt đối theo Học kì I (Tuần 1-18) và Học kì II (Tuần 19-35)
 * Bám sát Kế hoạch giáo dục khối 1 năm học 2026-2027 – Trường Tiểu học Trần Đại Nghĩa (Kết nối tri thức với cuộc sống)
 *
 * Nguyên tắc vàng:
 * 1. Trong HK I tuyệt đối KHÔNG xuất hiện kiến thức/câu hỏi HK II (số > 10, phép tính PV 20-100, đo cm, xem giờ, lịch tuần, chính tả tr/ch, s/x, l/n, d/r/gi...).
 * 2. Trong 1 lượt chơi không bao giờ trộn lẫn HK I và HK II.
 * 3. Hỗ trợ suy luận học kì cho Bài cô giao cũ và Lịch sử kết quả học tập mà không cần thay đổi firestore.rules.
 */

import type { AssignmentItem, GameResultRecord, Semester } from '../types';
import { ALL_GAMES } from '../data/curriculum';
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
  MATH21_DAILY_CLOCK_QUESTIONS,
  MATH22_SHARING_QUESTIONS,
  MATH23_MEASURE_QUESTIONS,
  MATH24_GEOMETRY_QUESTIONS,
  MATH25_CALENDAR_QUESTIONS,
} from '../data/questionsMathApplied5';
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

/**
 * Các ID câu hỏi gốc trong tv-16 thuộc phạm vi Học kì I (Bảng chữ cái, thanh điệu, vần cơ bản, c/k, g/gh, ng/ngh)
 */
const TV16_ORIGINAL_HK1_IDS = new Set([
  'tvc-1',
  'tvc-2',
  'tvc-e1',
  'tvc-e2',
  'tvc-e3',
  'tvc-e11',
  'tvc-e12',
  'tvc-e13',
  'tvc-e14',
  'tvc-e15',
  'tvc-e16',
  'tvc-e17',
  'tvc-e18',
  'tvc-e23',
]);

/**
 * Các ID câu hỏi gốc trong tv-9 thuộc phạm vi Học kì II (chính tả tr/ch, s/x, l/n, d/r/gi)
 */
const TV9_ORIGINAL_HK2_IDS = new Set([
  'sp-e23',
  'sp-e24',
  'sp-e25',
  'sp-e26',
  'sp-e27',
]);

/**
 * Trích xuất các con số nhỏ (< 200) xuất hiện trong chuỗi (dùng để nhận diện PV 0-10 vs PV 11-100)
 */
function extractSmallNumbers(text: string): number[] {
  if (!text) return [];
  const matches = text.match(/\d+/g);
  if (!matches) return [];
  return matches
    .map((m) => parseInt(m, 10))
    .filter((n) => !isNaN(n) && n >= 0 && n <= 150);
}

/**
 * Phân loại chính xác một câu hỏi (gốc, bổ sung, hoặc giáo viên/AI tạo) vào 'hk1' hoặc 'hk2'.
 */
export function classifyQuestionSemester(gameId: string, q: any): Semester {
  if (!q) return 'hk1';

  // 1. Ưu tiên trường semester tường minh nếu có
  if (q.semester === 'hk1' || q.semester === 'hk2') {
    return q.semester;
  }

  const idStr = String(q.id || '');
  // 2. Nhận diện theo tiền tố ID bổ sung học kì
  if (idStr.includes('-hk1-')) return 'hk1';
  if (idStr.includes('-hk2-')) return 'hk2';

  // 3. Nếu là trò chơi chỉ thuộc 1 học kì duy nhất -> trả về đúng học kì đó
  const game = ALL_GAMES.find((g) => g.id === gameId);
  if (game && game.semesters.length === 1) {
    return game.semesters[0];
  }

  // 4. Với câu hỏi tùy chỉnh do GV/AI tạo (có week cụ thể và không thuộc tập gốc)
  if (q.isCustom && typeof q.week === 'number') {
    return q.week >= 19 ? 'hk2' : 'hk1';
  }

  // 5. Phân loại chi tiết cho 16 trò chơi dùng chung cả 2 học kì
  const raw = q.data && typeof q.data === 'object' ? q.data : q;
  const promptText = String(q.prompt || raw.prompt || '');
  const hintText = String(q.hint || raw.hint || '');

  switch (gameId) {
    case 'math-2': {
      // Dãy số còn thiếu: HK1 toàn bộ số trong dãy và đáp án <= 10
      const seq: number[] = Array.isArray(raw.sequence)
        ? raw.sequence.filter((x: any): x is number => typeof x === 'number')
        : [];
      const ansNum = Number(raw.correctAnswer ?? q.correctAnswer);
      const nums = seq.length > 0
        ? [...seq, ...(isNaN(ansNum) ? [] : [ansNum])]
        : extractSmallNumbers(`${promptText} ${q.correctAnswer || ''}`);
      return nums.length > 0 && Math.max(...nums) <= 10 ? 'hk1' : 'hk2';
    }

    case 'math-5': {
      // Điền dấu so sánh: HK1 numA & numB <= 10
      if (typeof raw.numA === 'number' && typeof raw.numB === 'number') {
        return Math.max(raw.numA, raw.numB) <= 10 ? 'hk1' : 'hk2';
      }
      const nums = extractSmallNumbers(promptText);
      return nums.length > 0 && Math.max(...nums) <= 10 ? 'hk1' : 'hk2';
    }

    case 'math-6': {
      // Sắp xếp các số: HK1 toàn bộ số <= 10
      if (Array.isArray(raw.numbers) && raw.numbers.length > 0) {
        return Math.max(...raw.numbers) <= 10 ? 'hk1' : 'hk2';
      }
      const nums = extractSmallNumbers(promptText);
      return nums.length > 0 && Math.max(...nums) <= 10 ? 'hk1' : 'hk2';
    }

    case 'math-7': {
      // Thử tài cộng: HK1 tổng và các số hạng <= 10
      if (typeof raw.numA === 'number' && typeof raw.numB === 'number') {
        const res = typeof raw.result === 'number' ? raw.result : raw.numA + raw.numB;
        return Math.max(raw.numA, raw.numB, res) <= 10 ? 'hk1' : 'hk2';
      }
      const nums = extractSmallNumbers(`${promptText} ${q.correctAnswer || ''}`);
      return nums.length > 0 && Math.max(...nums) <= 10 ? 'hk1' : 'hk2';
    }

    case 'math-8': {
      // Cao thủ trừ: HK1 số bị trừ <= 10
      if (typeof raw.numA === 'number' && typeof raw.numB === 'number') {
        return Math.max(raw.numA, raw.numB, raw.result ?? 0) <= 10 ? 'hk1' : 'hk2';
      }
      const nums = extractSmallNumbers(`${promptText} ${q.correctAnswer || ''}`);
      return nums.length > 0 && Math.max(...nums) <= 10 ? 'hk1' : 'hk2';
    }

    case 'math-9': {
      // Tìm phép tính đúng: HK1 các số trong phép tính đúng <= 10
      const eq = String(raw.correctEquation || q.correctAnswer || '');
      const nums = extractSmallNumbers(eq || promptText);
      return nums.length > 0 && Math.max(...nums) <= 10 ? 'hk1' : 'hk2';
    }

    case 'math-11': {
      // Giải toán qua tranh: HK1 các số trong đề bài & đáp án <= 10
      const combined = `${raw.story || ''} ${raw.question || ''} ${promptText} ${raw.correctAnswer ?? q.correctAnswer ?? ''}`;
      const nums = extractSmallNumbers(combined);
      return nums.length > 0 && Math.max(...nums) <= 10 ? 'hk1' : 'hk2';
    }

    case 'math-12': {
      // Chinh phục thử thách Toán: HK1 PV 0-10 & hình học cơ bản; HK2 PV 11-100, chục/đơn vị, đo cm, đồng hồ, lịch
      if (/hai chữ số|tròn chục|chục|đơn vị|xăng-ti-mét|\bcm\b|đồng hồ|mấy giờ|thứ\s+(hai|ba|tư|năm|sáu|bảy)|chủ nhật|tuần lễ/i.test(`${promptText} ${hintText}`)) {
        return 'hk2';
      }
      const nums = extractSmallNumbers(`${promptText} ${raw.correctAnswer ?? q.correctAnswer ?? ''}`);
      if (nums.length > 0 && Math.max(...nums) > 10) return 'hk2';
      return typeof q.week === 'number' && q.week >= 19 ? 'hk2' : 'hk1';
    }

    case 'math-20': {
      // Siêu thị Ong Vàng: HK1 mọi giá tiền, ngân sách, tổng <= 10 đồng; HK2 > 10 đồng
      if (typeof raw.priceA === 'number') {
        const prices = [
          raw.priceA,
          raw.priceB || 0,
          raw.budget || 0,
          raw.total || 0,
          ...(Array.isArray(raw.itemOptions) ? raw.itemOptions.map((it: any) => it.price || 0) : []),
        ];
        return Math.max(...prices) <= 10 ? 'hk1' : 'hk2';
      }
      const nums = extractSmallNumbers(`${promptText} ${q.correctAnswer || ''}`);
      return nums.length > 0 && Math.max(...nums) <= 10 ? 'hk1' : 'hk2';
    }

    case 'math-22': {
      // Bé chia sẻ cùng bạn: HK1 mọi số lượng <= 10
      if (typeof raw.startCount === 'number' && typeof raw.changeCount === 'number') {
        return Math.max(raw.startCount, raw.changeCount, raw.answer ?? 0) <= 10 ? 'hk1' : 'hk2';
      }
      const nums = extractSmallNumbers(`${promptText} ${q.correctAnswer || ''}`);
      return nums.length > 0 && Math.max(...nums) <= 10 ? 'hk1' : 'hk2';
    }

    case 'math-24': {
      // Thám tử hình học: tập gốc m24-1..30 là HK1; tập m24-hk2-1..20 (hoặc week >= 19) là HK2 Bài 40
      if (typeof q.week === 'number' && q.week >= 19) return 'hk2';
      return 'hk1';
    }

    case 'tv-2':
    case 'tv-3':
    case 'tv-7': {
      // Tập gốc học âm chữ / dấu thanh cơ bản là HK1; tập -hk2- (hoặc week >= 19) là HK2 (Mức 1 gắn 8 chủ điểm)
      if (typeof q.week === 'number' && q.week >= 19) return 'hk2';
      return 'hk1';
    }

    case 'tv-9': {
      // Chính tả: HK1 c/k, g/gh, ng/ngh; HK2 ch/tr, s/x, l/n, d/r/gi
      if (TV9_ORIGINAL_HK2_IDS.has(idStr)) return 'hk2';
      const rule = `${raw.ruleExplanation || ''} ${hintText} ${promptText}`;
      if (/ch\/tr|tr\/ch|s\/x|x\/s|l\/n|n\/l|d\/r\/gi|viết bằng (tr|s|x|ch|l|n|r|gi|d)\b/i.test(rule)) {
        return 'hk2';
      }
      if (typeof q.week === 'number' && q.week >= 19) return 'hk2';
      return 'hk1';
    }

    case 'tv-16': {
      // Thử thách Tiếng Việt
      if (TV16_ORIGINAL_HK1_IDS.has(idStr)) return 'hk1';
      if (idStr.startsWith('tvc-w18-') || idStr.startsWith('tvc-draft-') || idStr.startsWith('tvc-extra-')) {
        return 'hk2';
      }
      if (idStr.startsWith('tvc-e')) return 'hk2';
      if (typeof q.week === 'number') return q.week >= 19 ? 'hk2' : 'hk1';
      return 'hk2';
    }

    default:
      if (typeof q.week === 'number') return q.week >= 19 ? 'hk2' : 'hk1';
      return 'hk1';
  }
}

/**
 * Trả về kho câu hỏi giàu cấu trúc (rich objects) ĐẦY ĐỦ cho một trò chơi (cả HK1 + HK2)
 */
export function getFullRichBankForGame(gameId: string): any[] {
  switch (gameId) {
    case 'math-1': return [...MATH1_WEEKLY_HK1, ...MATH1_DEM_SO_BANK30];
    case 'math-2': return [...MATH2_WEEKLY_HK1, ...MATH2_WEEKLY_HK2, ...MATH2_MISSING_NUMBER_BANK30, ...MATH2_HK1_EXTRA];
    case 'math-3': return [...MATH3_WEEKLY_HK1, ...MATH3_GROUP_MATCH_BANK30];
    case 'math-4': return [...MATH4_WEEKLY_HK1, ...MATH4_SO_SANH_BANK30];
    case 'math-5': return [...MATH5_WEEKLY_HK1, ...MATH5_WEEKLY_HK2, ...MATH5_SYMBOL_COMPARE_BANK30, ...MATH5_HK1_EXTRA];
    case 'math-6': return [...MATH6_WEEKLY_HK1, ...MATH6_WEEKLY_HK2, ...MATH6_ORDER_NUMBERS_BANK30, ...MATH6_HK1_EXTRA];
    case 'math-7': return [...MATH7_WEEKLY_HK1, ...MATH7_WEEKLY_HK2, ...MATH7_PHEP_CONG_BANK30, ...MATH7_HK2_EXTRA];
    case 'math-8': return [...MATH8_WEEKLY_HK1, ...MATH8_WEEKLY_HK2, ...MATH8_SUBTRACTION_BANK30, ...MATH8_HK1_EXTRA, ...MATH8_HK2_EXTRA];
    case 'math-9': return [...MATH9_WEEKLY_HK1, ...MATH9_WEEKLY_HK2, ...MATH9_EQUATION_CHOICE_BANK30, ...MATH9_HK1_EXTRA];
    case 'math-10': return [...MATH10_WEEKLY_HK1, ...MATH10_GEOMETRY_BANK30];
    case 'math-11': return [...MATH11_WEEKLY_HK1, ...MATH11_WEEKLY_HK2, ...MATH11_PICTURE_WORD_BANK30, ...MATH11_HK1_EXTRA];
    case 'math-12': return [...MATH12_WEEKLY_HK1, ...MATH12_WEEKLY_HK2, ...MATH12_CHALLENGE_BANK30, ...MATH12_HK1_EXTRA];
    case 'math-13': return [...MATH13_WEEKLY_HK2, ...MATH13_TENS_UNITS_BANK30];
    case 'math-14': return [...MATH14_WEEKLY_HK2, ...MATH14_TRAIN_100_BANK30];
    case 'math-15': return [...MATH15_WEEKLY_HK1, ...MATH15_3D_SHAPES_BANK30];
    case 'math-16': return [...MATH16_WEEKLY_HK2, ...MATH16_MEASUREMENT_BANK30];
    case 'math-17': return [...MATH17_WEEKLY_HK2, ...MATH17_CLOCK_BANK30];
    case 'math-18': return [...MATH18_WEEKLY_HK2, ...MATH18_CALENDAR_BANK30];
    case 'math-19': return [...MATH19_WEEKLY_HK1, ...MATH19_ROBOT_PATH_BANK30];
    case 'math-20': return [...MATH20_WEEKLY_HK1, ...MATH20_WEEKLY_HK2, ...MATH20_MARKET_BANK, ...MATH20_HK1_EXTRA];
    case 'math-21': return [...MATH21_WEEKLY_HK2, ...MATH21_DAILY_CLOCK_QUESTIONS];
    case 'math-22': return [...MATH22_WEEKLY_HK1, ...MATH22_WEEKLY_HK2, ...MATH22_SHARING_QUESTIONS, ...MATH22_HK1_EXTRA];
    case 'math-23': return [...MATH23_WEEKLY_HK2, ...MATH23_MEASURE_QUESTIONS];
    case 'math-24': return [...MATH24_WEEKLY_HK1, ...MATH24_WEEKLY_HK2, ...MATH24_GEOMETRY_QUESTIONS, ...MATH24_HK2_EXTRA];
    case 'math-25': return [...MATH25_WEEKLY_HK2, ...MATH25_CALENDAR_QUESTIONS];
    case 'tv-1': return [...TV1_WEEKLY_HK1, ...TV1_CHU_CAI_BANK30];
    case 'tv-2': return [...TV2_WEEKLY_HK1, ...TV2_AUDIO_LETTER_BANK30, ...TV2_HK2_EXTRA, ...TV2_WEEKLY_HK2];
    case 'tv-3': return [...TV3_WEEKLY_HK1, ...TV3_MATCH_LETTER_BANK30, ...TV3_HK2_EXTRA, ...TV3_WEEKLY_HK2];
    case 'tv-4': return [...TV4_WEEKLY_HK1, ...TV4_GHEP_VAN_BANK30];
    case 'tv-5': return [...TV5_WEEKLY_HK1, ...TV5_FIND_RHYME_BANK30];
    case 'tv-6': return [...TV6_WEEKLY_HK1, ...TV6_RHYME_CHOICE_BANK30];
    case 'tv-7': return [...TV7_WEEKLY_HK1, ...TV7_TONE_BANK30, ...TV7_HK2_EXTRA, ...TV7_WEEKLY_HK2];
    case 'tv-8': return [...TV8_WEEKLY_HK1, ...TV8_SPELLING_MACHINE_BANK30];
    case 'tv-9': return [...TV9_WEEKLY_HK1, ...TV9_SPELLING_BANK30, ...TV9_HK2_EXTRA, ...TV9_WEEKLY_HK2];
    case 'tv-10': return [...TV10_GHEP_TU_BANK30, ...TV10_WEEKLY_HK2];
    case 'tv-11': return [...TV11_PUZZLE_WORD_BANK30, ...TV11_WEEKLY_HK2];
    case 'tv-12': return [...TV12_PICTURE_WORD_BANK30, ...TV12_WEEKLY_HK2];
    case 'tv-13': return [...TV13_FILL_SENTENCE_BANK30, ...TV13_WEEKLY_HK2];
    case 'tv-14': return [...TV14_ARRANGE_SENTENCE_BANK30, ...TV14_WEEKLY_HK2];
    case 'tv-15': return [...TV15_READING_SENTENCE_BANK30, ...TV15_WEEKLY_HK2];
    case 'tv-16': return [...TV16_WEEKLY_HK1, ...TV16_CHALLENGE_BANK30, ...TV16_HK1_EXTRA, ...TV16_HK2_EXTRA, ...TV16_WEEKLY_HK2];
    case 'tv-17': return [...TV17_READING_BANK30, ...TV17_WEEKLY_HK2];
    case 'tv-18': return [...TV18_LISTENING_STORY_BANK30, ...TV18_WEEKLY_HK2];
    case 'tv-19': return [...TV19_STORY_ORDER_BANK30, ...TV19_WEEKLY_HK2];
    case 'tv-20': return [...TV20_POSTCARD_BANK30, ...TV20_WEEKLY_HK2];
    case 'tv-21': return [...TV21_WEEKLY_HK1, ...TV21_SELECT_WORD_HK1];
    case 'tv-22': return [...TV22_WEEKLY_HK1, ...TV22_COMPLETE_SENTENCE_HK1];
    case 'tv-23': return [...TV23_WEEKLY_HK1, ...TV23_SPELLING_APPLY_HK1];
    case 'tv-24': return [...TV24_WEEKLY_HK1, ...TV24_SENTENCE_TRAIN_HK1];
    case 'tv-25': return [...TV25_WEEKLY_HK1, ...TV25_SUPER_EAR_HK1];
    case 'tv-26': return [...TV26_WEEKLY_HK1, ...TV26_PICTURE_PAIR_HK1];
    case 'tv-27': return [...TV27_WEEKLY_HK1, ...TV27_PICTURE_SENTENCE_HK1];
    default: return [];
  }
}

/**
 * Lấy kho câu hỏi giàu cấu trúc ĐÃ LỌC TUYỆT ĐỐI theo Học kì ('hk1' hoặc 'hk2').
 * Đảm bảo trong 1 lượt chơi:
 * - HK I: 100% câu hỏi HK I, tuyệt đối không lọt kiến thức HK II.
 * - HK II: 100% câu hỏi HK II (bao gồm câu ôn tập hình học Bài 40 ở math-24).
 */
export function getRichBankForGameBySemester<T = any>(
  gameId: string,
  semester?: Semester
): T[] {
  const full = getFullRichBankForGame(gameId);
  if (!semester) return full as T[];
  return full.filter((q) => classifyQuestionSemester(gameId, q) === semester) as T[];
}

/**
 * Suy luận học kì của một Bài cô giao (tương thích 100% với dữ liệu Firestore cũ không có trường semester)
 */
export function inferSemesterForAssignment(assignment: AssignmentItem): Semester {
  const game = ALL_GAMES.find((g) => g.id === assignment.gameId);
  if (game && game.semesters.length === 1) {
    return game.semesters[0];
  }

  // Kiểm tra dựa trên questionIds đã lưu trong assignment
  if (Array.isArray(assignment.questionIds) && assignment.questionIds.length > 0) {
    const fullRich = getFullRichBankForGame(assignment.gameId);
    const byId = new Map(fullRich.map((q) => [q.id, q]));
    let hk1Votes = 0;
    let hk2Votes = 0;
    for (const qid of assignment.questionIds) {
      if (qid.includes('-hk1-')) {
        hk1Votes++;
        continue;
      }
      if (qid.includes('-hk2-')) {
        hk2Votes++;
        continue;
      }
      const matched = byId.get(qid);
      if (matched) {
        if (classifyQuestionSemester(assignment.gameId, matched) === 'hk2') hk2Votes++;
        else hk1Votes++;
      }
    }
    if (hk1Votes > 0 || hk2Votes > 0) {
      return hk2Votes > hk1Votes ? 'hk2' : 'hk1';
    }
  }

  // Kiểm tra ghi chú giáo viên nếu có nhắc học kì
  const text = `${assignment.title || ''} ${assignment.instructions || ''}`.toLowerCase();
  if (text.includes('học kì ii') || text.includes('học kì 2') || text.includes('hk2') || text.includes('hk ii')) {
    return 'hk2';
  }
  if (text.includes('học kì i') || text.includes('học kì 1') || text.includes('hk1') || text.includes('hk i')) {
    return 'hk1';
  }

  return game && game.week >= 19 ? 'hk2' : 'hk1';
}

/**
 * Suy luận học kì của một bản ghi kết quả học tập (tương thích dữ liệu cũ)
 */
export function inferSemesterForResult(
  result: GameResultRecord,
  assignments: AssignmentItem[] = []
): Semester {
  if (result.assignmentId) {
    const matchedAssignment = assignments.find((a) => a.id === result.assignmentId);
    if (matchedAssignment) {
      return inferSemesterForAssignment(matchedAssignment);
    }
  }
  const game = ALL_GAMES.find((g) => g.id === result.gameId);
  if (game && game.semesters.length === 1) {
    return game.semesters[0];
  }
  // Trò chơi dùng chung: nếu lưu chi tiết câu hỏi hoặc mặc định theo tuần chính
  if (game && game.id === 'tv-7') {
    return result.level === 1 ? 'hk2' : 'hk1';
  }
  return game && game.week >= 19 ? 'hk2' : 'hk1';
}
