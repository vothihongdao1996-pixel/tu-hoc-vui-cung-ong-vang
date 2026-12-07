/**
 * Content Quality Audit Engine ("Kiểm định học liệu")
 * Rà soát toàn diện toàn bộ trò chơi & ngân hàng câu hỏi Toán + Tiếng Việt lớp 1 (HK I & HK II).
 *
 * Nguyên tắc:
 * - Chỉ đọc dữ liệu (read-only), KHÔNG tự ý sửa ngân hàng câu hỏi gốc.
 * - KHÔNG cộng điểm, cộng sao hay tạo lịch sử học tập giả khi xem trước / kiểm định.
 * - Tái sử dụng nguyên trạng hệ thống kiểm tra phát âm (`vietnamesePhonics.ts`), không tạo hệ thống phát âm trùng lặp.
 * - Phân biệt rõ 3 nhóm phát hiện: Lỗi đã xác minh (`verified`), Lỗi nghi ngờ (`suspected`), Cần giáo viên kiểm tra trực tiếp (`manual_review`).
 */

import { DifficultyLevel, Semester, Subject } from '../types';
import {
  ALL_GAMES,
  getGameLevelForSemester,
  getGameNameForSemester,
} from '../data/curriculum';
import { getTextMaxRequiredWeek } from '../data/vnHk1WeeklySyllabus';
import {
  getAllStandardQuestionsForGame,
  StandardBankQuestion,
} from './questionBank';
import { formatDateTimeVi } from './dateFormat';
import {
  getPronunciationAuditStatus,
  getTeacherAudioOverrideMeta,
  isPronunciationBlockedForStudents,
} from './vietnamesePhonics';

export type ContentAuditStatus =
  | 'unreviewed'
  | 'passed'
  | 'content_error'
  | 'answer_error'
  | 'week_error'
  | 'audio_error'
  | 'image_error'
  | 'ui_error'
  | 'function_error';

export type AuditFindingSeverity = 'verified' | 'suspected' | 'manual_review';

export type AuditFindingCategory =
  | 'content'
  | 'answer'
  | 'week'
  | 'audio'
  | 'image'
  | 'ui'
  | 'function';

export interface AutoAuditFinding {
  code: string;
  severity: AuditFindingSeverity;
  category: AuditFindingCategory;
  message: string;
}

export interface ContentAuditReviewRecord {
  status: ContentAuditStatus;
  note: string;
  updatedAt: string;
  updatedBy?: string;
}

export interface ContentAuditItem {
  /** Khóa duy nhất của câu hỏi trong phiên kiểm định: `${semester}:${gameId}:${id}` */
  auditKey: string;
  question: StandardBankQuestion;
  subject: Subject;
  semester: Semester;
  gameId: string;
  gameName: string;
  week: number;
  level: DifficultyLevel;
  isListeningQuestion: boolean;
  listeningTargetText?: string;
  listeningCategory?: 'phonics' | 'rhyme' | 'word';
  pronunciationStatus: 'unverified' | 'approved' | 'needs_fix' | null;
  hasTeacherAudio: boolean;
  autoFindings: AutoAuditFinding[];
  verifiedCount: number;
  suspectedCount: number;
  manualReviewCount: number;
}

export interface ContentAuditSummary {
  totalGames: number;
  totalGameSemesterViews: number;
  totalQuestions: number;
  mathHk1Count: number;
  mathHk2Count: number;
  vnHk1Count: number;
  vnHk2Count: number;
  questionsWithVerifiedError: number;
  questionsWithSuspectedIssue: number;
  questionsNeedingManualCheck: number;
  totalVerifiedFindings: number;
  totalSuspectedFindings: number;
  totalManualFindings: number;
  findingsByCode: Record<string, { severity: AuditFindingSeverity; category: AuditFindingCategory; count: number; sampleIds: string[] }>;
}

export interface ContentAuditStatusMeta {
  value: ContentAuditStatus;
  label: string;
  shortLabel: string;
  isError: boolean;
  badgeClass: string;
}

export const CONTENT_AUDIT_STATUS_LIST: ContentAuditStatusMeta[] = [
  {
    value: 'unreviewed',
    label: 'Chưa kiểm tra',
    shortLabel: 'Chưa kiểm tra',
    isError: false,
    badgeClass: 'bg-slate-100 text-slate-700 border-slate-300',
  },
  {
    value: 'passed',
    label: 'Đạt yêu cầu',
    shortLabel: 'Đạt yêu cầu',
    isError: false,
    badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-300',
  },
  {
    value: 'content_error',
    label: 'Lỗi chuyên môn',
    shortLabel: 'Lỗi chuyên môn',
    isError: true,
    badgeClass: 'bg-rose-100 text-rose-800 border-rose-300',
  },
  {
    value: 'answer_error',
    label: 'Lỗi đáp án',
    shortLabel: 'Lỗi đáp án',
    isError: true,
    badgeClass: 'bg-red-100 text-red-900 border-red-300',
  },
  {
    value: 'week_error',
    label: 'Lỗi phân tuần',
    shortLabel: 'Lỗi phân tuần',
    isError: true,
    badgeClass: 'bg-orange-100 text-orange-900 border-orange-300',
  },
  {
    value: 'audio_error',
    label: 'Lỗi âm thanh',
    shortLabel: 'Lỗi âm thanh',
    isError: true,
    badgeClass: 'bg-purple-100 text-purple-900 border-purple-300',
  },
  {
    value: 'image_error',
    label: 'Lỗi hình ảnh',
    shortLabel: 'Lỗi hình ảnh',
    isError: true,
    badgeClass: 'bg-amber-100 text-amber-900 border-amber-300',
  },
  {
    value: 'ui_error',
    label: 'Lỗi giao diện',
    shortLabel: 'Lỗi giao diện',
    isError: true,
    badgeClass: 'bg-sky-100 text-sky-900 border-sky-300',
  },
  {
    value: 'function_error',
    label: 'Lỗi chức năng',
    shortLabel: 'Lỗi chức năng',
    isError: true,
    badgeClass: 'bg-fuchsia-100 text-fuchsia-900 border-fuchsia-300',
  },
];

export const CONTENT_AUDIT_STATUS_MAP: Record<ContentAuditStatus, ContentAuditStatusMeta> =
  CONTENT_AUDIT_STATUS_LIST.reduce((acc, item) => {
    acc[item.value] = item;
    return acc;
  }, {} as Record<ContentAuditStatus, ContentAuditStatusMeta>);

const STORAGE_QA_REVIEWS_KEY = 'ongvang_content_qa_reviews_v1';

// Các trò chơi tương tác không theo dạng trắc nghiệm 4 đáp án đơn thuần
const NON_STANDARD_MCQ_GAMES = new Set([
  'math-6',  // Sắp xếp dãy số
  'tv-4',    // Ghép âm - vần - dấu thanh tương tác
  'tv-8',    // Cỗ máy đánh vần
  'tv-10',   // Ghép tiếng thành từ
  'tv-14',   // Sắp xếp câu
  'tv-24',   // Đoàn tàu câu chữ
  'tv-26',   // Nối cặp tranh - tiếng
]);

// Các trò chơi có thành phần đồ họa tự vẽ riêng (không cần imageEmoji)
const CUSTOM_VISUAL_GAMES = new Set([
  'math-1',
  'math-2',
  'math-3',
  'math-4',
  'math-5',
  'math-6',
  'math-7',
  'math-8',
  'math-10',
  'math-13',
  'math-14',
  'math-15',
  'math-16',
  'math-17',
  'math-18',
  'math-19',
  'math-20',
  'math-21',
  'math-22',
  'math-23',
  'math-24',
  'math-25',
  'tv-1',
  'tv-2',
  'tv-4',
  'tv-7',
  'tv-8',
  'tv-14',
  'tv-24',
  'tv-26',
]);

function normalizeCompare(str: string): string {
  return (str || '').normalize('NFC').trim().toLocaleLowerCase('vi-VN').replace(/\s+/g, ' ');
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function extractListeningMeta(
  q: StandardBankQuestion,
  semester: Semester
): {
  isListeningQuestion: boolean;
  listeningTargetText?: string;
  listeningCategory?: 'phonics' | 'rhyme' | 'word';
} {
  if (q.gameId === 'tv-1') {
    const target = (q.data?.targetLetter || q.correctAnswer || '').trim();
    return {
      isListeningQuestion: true,
      listeningTargetText: target,
      listeningCategory: 'phonics',
    };
  }
  if (q.gameId === 'tv-2') {
    const isWordMode =
      Boolean(q.data?.isWordOrRhymeMode) ||
      semester === 'hk2' ||
      q.options.some((o) => o.trim().length > 3);
    const target = (q.data?.soundToSpeak || q.data?.correctLetter || q.correctAnswer || '').trim();
    return {
      isListeningQuestion: true,
      listeningTargetText: target,
      listeningCategory: isWordMode ? 'word' : 'phonics',
    };
  }
  if (q.gameId === 'tv-25') {
    const target = (q.data?.audioText || q.correctAnswer || '').trim();
    return {
      isListeningQuestion: true,
      listeningTargetText: target,
      listeningCategory: 'word',
    };
  }
  if (q.gameId === 'tv-18' && q.data?.audioText) {
    return {
      isListeningQuestion: true,
      listeningTargetText: String(q.data.audioText).trim(),
      listeningCategory: 'word',
    };
  }
  return { isListeningQuestion: false };
}

function hasAnyVisualAsset(q: StandardBankQuestion): boolean {
  if (q.imageEmoji && q.imageEmoji.trim().length > 0) return true;
  if (CUSTOM_VISUAL_GAMES.has(q.gameId)) return true;
  const d = q.data;
  if (!d || typeof d !== 'object') return false;
  return Boolean(
    d.imageEmoji ||
      d.emoji ||
      d.visual ||
      d.sceneEmoji ||
      d.itemType ||
      d.itemGraphicType ||
      d.shape ||
      d.clockHour !== undefined ||
      d.rulerLength !== undefined ||
      d.pairs?.length ||
      d.items?.length ||
      d.steps?.length ||
      d.pictureEmoji ||
      d.leftEmoji ||
      d.rightEmoji ||
      d.options?.some?.((o: any) => typeof o === 'object' && (o.emoji || o.imageEmoji))
  );
}

/**
 * Kiểm tra tính đúng đắn của phép tính số học đơn giản trong câu hỏi Toán lớp 1
 */
function checkMathArithmetic(q: StandardBankQuestion): AutoAuditFinding[] {
  const findings: AutoAuditFinding[] = [];
  if (q.subject !== 'math') return findings;

  const ansStr = (q.correctAnswer || '').trim();
  const ansNum = /^-?\d+$/.test(ansStr) ? Number(ansStr) : null;

  // 1. Kiểm tra math-1: itemCount phải khớp đáp án số
  if (q.gameId === 'math-1' && typeof q.itemCount === 'number' && ansNum !== null) {
    if (q.itemCount !== ansNum) {
      findings.push({
        code: 'MATH_COUNT_MISMATCH',
        severity: 'verified',
        category: 'answer',
        message: `Số lượng đồ vật (${q.itemCount}) không khớp đáp án đúng (${ansNum}).`,
      });
    }
  }

  // 2. Kiểm tra phép cộng/trừ tường minh (hỗ trợ cả biểu thức 2 số lẫn nhiều số liên tiếp như "3 + 4 + 2 = ?", "10 - 4 - 2 = ?")
  const exprSource = `${q.data?.expression || ''} ${q.prompt || ''}`;
  const chainMatch = exprSource.match(/(?:^|[^\d])(\d{1,3}(?:\s*[+\-−]\s*\d{1,3})+)\s*=\s*\?(?:[^\d]|$)/);
  if (chainMatch && ansNum !== null) {
    const tokens = chainMatch[1].replace(/−/g, '-').match(/\d+|[+\-]/g);
    if (tokens && tokens.length >= 3) {
      let expected = Number(tokens[0]);
      for (let i = 1; i < tokens.length - 1; i += 2) {
        const op = tokens[i];
        const val = Number(tokens[i + 1]);
        expected = op === '+' ? expected + val : expected - val;
      }
      if (expected !== ansNum) {
        findings.push({
          code: 'MATH_ARITHMETIC_WRONG',
          severity: 'verified',
          category: 'answer',
          message: `Phép tính "${chainMatch[1].trim()} = ?" cho kết quả đúng là ${expected}, nhưng đáp án đang ghi "${ansStr}".`,
        });
      }
    }
  }

  // 3. Kiểm tra so sánh tường minh trong math-4 / math-5 (leftCount vs rightCount hoặc numA vs numB)
  if ((q.gameId === 'math-4' || q.gameId === 'math-5') && ['>', '<', '='].includes(ansStr)) {
    const leftVal =
      typeof q.data?.leftCount === 'number'
        ? q.data.leftCount
        : typeof q.data?.numA === 'number'
        ? q.data.numA
        : typeof q.data?.left === 'number'
        ? q.data.left
        : null;
    const rightVal =
      typeof q.data?.rightCount === 'number'
        ? q.data.rightCount
        : typeof q.data?.numB === 'number'
        ? q.data.numB
        : typeof q.data?.right === 'number'
        ? q.data.right
        : null;
    if (leftVal !== null && rightVal !== null) {
      const expectedSym = leftVal > rightVal ? '>' : leftVal < rightVal ? '<' : '=';
      if (expectedSym !== ansStr) {
        findings.push({
          code: 'MATH_COMPARE_WRONG',
          severity: 'verified',
          category: 'answer',
          message: `So sánh ${leftVal} và ${rightVal} phải là dấu "${expectedSym}", nhưng đáp án đang ghi "${ansStr}".`,
        });
      }
    }
  }

  return findings;
}

/**
 * Kiểm tra xem gợi ý có vô tình lộ sẵn đáp án đúng không (chỉ gắn cờ "nghi ngờ" để giáo viên xem xét)
 */
function checkHintLeakage(q: StandardBankQuestion): AutoAuditFinding | null {
  const hint = (q.hint || '').normalize('NFC').trim();
  const ans = (q.correctAnswer || '').normalize('NFC').trim();
  if (!hint || !ans) return null;

  // Bỏ qua các trò chơi mà bản chất bài là nghe / ghép tiếng mục tiêu đã cho sẵn trên đề
  if (q.gameId === 'tv-4' || q.gameId === 'tv-8' || q.gameId === 'tv-26') return null;

  const normHint = hint.toLocaleLowerCase('vi-VN');
  const normAns = ans.toLocaleLowerCase('vi-VN');

  // Nếu đáp án nằm nguyên trong dấu ngoặc kép của gợi ý (vd: gợi ý ghi "cái ghế" trong khi đáp án là "cái ghế")
  const quotedPattern = new RegExp(`[“"']${escapeRegExp(normAns)}[”"']`, 'i');
  if (quotedPattern.test(normHint)) {
    return {
      code: 'HINT_MAY_REVEAL_ANSWER',
      severity: 'suspected',
      category: 'content',
      message: `Gợi ý có chứa trực tiếp đáp án “${ans}” trong dấu ngoặc kép — cần giáo viên xem lại để tránh lộ đáp án.`,
    };
  }

  // Nếu đáp án là từ/cụm từ >= 3 ký tự (không phải dấu >, <, = hay số đơn lẻ) xuất hiện nguyên từ trong gợi ý
  if (normAns.length >= 3 && !/^[><=+\-\d\s]+$/.test(normAns)) {
    const wordBoundary = new RegExp(
      `(?:^|[\\s,.;:!?()“"'])${escapeRegExp(normAns)}(?:$|[\\s,.;:!?()”"'])`,
      'i'
    );
    // Loại trừ trường hợp đáp án vốn đã xuất hiện trong chính đề bài (ví dụ câu hỏi chính tả hỏi về từ đó)
    const promptHasAns = wordBoundary.test((q.prompt || '').normalize('NFC').toLocaleLowerCase('vi-VN'));
    if (!promptHasAns && wordBoundary.test(normHint)) {
      return {
        code: 'HINT_MAY_REVEAL_ANSWER',
        severity: 'suspected',
        category: 'content',
        message: `Gợi ý có chứa cụm từ trùng đáp án “${ans}” — cần kiểm tra xem có lộ đáp án trước khi học sinh chọn không.`,
      };
    }
  }

  return null;
}

/**
 * Kiểm tra tuần học Tiếng Việt HK I bằng bảng phân phối chương trình chính thức `vnHk1WeeklySyllabus.ts`
 */
function checkVietnameseHk1WeekAlignment(q: StandardBankQuestion, semester: Semester): AutoAuditFinding[] {
  const findings: AutoAuditFinding[] = [];
  if (q.subject !== 'vietnamese' || semester !== 'hk1') return findings;

  if (q.week < 1 || q.week > 18) {
    findings.push({
      code: 'WEEK_OUT_OF_RANGE',
      severity: 'verified',
      category: 'week',
      message: `Câu hỏi HK I có tuần học không hợp lệ (Tuần ${q.week}, hợp lệ từ Tuần 1–18).`,
    });
    return findings;
  }

  // Không áp kiểm tra âm-vần cho Tuần 18 (ôn tập tổng hợp toàn HK I) hoặc câu đọc hiểu chung
  if (q.week >= 18) return findings;

  // Chọn văn bản mục tiêu chính (tiếng/từ học sinh phải đọc/chọn) để đối chiếu với tuần đã học
  let targetToCheck = '';
  if (q.gameId === 'tv-2' && q.data?.isWordOrRhymeMode) {
    targetToCheck = String(q.data?.soundToSpeak || q.correctAnswer || '');
  } else if (q.gameId === 'tv-4') {
    targetToCheck = String(q.data?.resultWord || q.correctAnswer || '');
  } else if (q.gameId === 'tv-21') {
    targetToCheck = String(q.correctAnswer || '');
  } else if (q.gameId === 'tv-25') {
    // Riêng Tuần 1 (Làm quen) dạng audio_to_picture là nghe nói từ vựng trường lớp qua tranh, không yêu cầu đọc chữ
    if (!(q.week === 1 && q.data?.kind === 'audio_to_picture')) {
      targetToCheck = String(q.data?.audioText || q.correctAnswer || '');
    }
  } else if (q.gameId === 'tv-22') {
    targetToCheck = String(q.correctAnswer || '');
  }

  if (targetToCheck.trim()) {
    const check = getTextMaxRequiredWeek(targetToCheck);
    const overWeekTokens = check.audits.filter((a) => !a.validHk1 || a.week > q.week);
    if (overWeekTokens.length > 0) {
      const detail = overWeekTokens
        .map((t) => `“${t.token}” (cần Tuần ${t.validHk1 ? t.week : 'HK II'})`)
        .join(', ');
      findings.push({
        code: 'VN_HK1_SYLLABUS_WEEK_EXCEEDED',
        severity: 'suspected',
        category: 'week',
        message: `Tiếng/từ mục tiêu “${targetToCheck}” gắn ở Tuần ${q.week} nhưng chứa yếu tố học muộn hơn: ${detail}.`,
      });
    }
  }

  return findings;
}

/**
 * Kiểm tra hình thức chữ thường cho âm / vần ở các trò chơi Tiếng Việt lớp 1
 */
function checkLowercasePhonicsFormatting(q: StandardBankQuestion, semester: Semester): AutoAuditFinding | null {
  if (q.subject !== 'vietnamese' || semester !== 'hk1') return null;

  const isPhonicsLetterGame =
    q.gameId === 'tv-1' ||
    (q.gameId === 'tv-2' && !q.data?.isWordOrRhymeMode && q.options.every((o) => o.trim().length <= 3)) ||
    q.gameId === 'tv-5';

  if (!isPhonicsLetterGame) return null;

  const uppercaseOpts = q.options.filter((opt) => {
    const t = opt.trim();
    return t.length > 0 && t.length <= 4 && t !== t.toLocaleLowerCase('vi-VN');
  });

  if (uppercaseOpts.length > 0) {
    return {
      code: 'PHONICS_UPPERCASE_OPTION',
      severity: 'verified',
      category: 'ui',
      message: `Âm/vần nên hiển thị bằng chữ thường cho học sinh lớp 1, phát hiện phương án viết hoa: ${uppercaseOpts.join(', ')}.`,
    };
  }
  return null;
}

/**
 * Chạy toàn bộ quá trình rà soát tự động cho tất cả 52 trò chơi (Toán & Tiếng Việt, HK I & HK II)
 */
export function runFullContentAudit(): {
  items: ContentAuditItem[];
  summary: ContentAuditSummary;
} {
  const items: ContentAuditItem[] = [];
  const findingsByCode: ContentAuditSummary['findingsByCode'] = {};

  let mathHk1Count = 0;
  let mathHk2Count = 0;
  let vnHk1Count = 0;
  let vnHk2Count = 0;
  let totalGameSemesterViews = 0;

  const recordFindingStat = (f: AutoAuditFinding, auditKey: string) => {
    if (!findingsByCode[f.code]) {
      findingsByCode[f.code] = {
        severity: f.severity,
        category: f.category,
        count: 0,
        sampleIds: [],
      };
    }
    findingsByCode[f.code].count += 1;
    if (findingsByCode[f.code].sampleIds.length < 8) {
      findingsByCode[f.code].sampleIds.push(auditKey);
    }
  };

  for (const game of ALL_GAMES) {
    const semesters: Semester[] = game.semesters && game.semesters.length > 0 ? game.semesters : ['hk1'];

    for (const sem of semesters) {
      totalGameSemesterViews += 1;
      const gameName = getGameNameForSemester(game, sem);
      const defaultGameLevel = getGameLevelForSemester(game, sem);
      const questions = getAllStandardQuestionsForGame(game.id, sem);

      const seenPromptAnswer = new Map<string, string>();
      const seenIds = new Set<string>();

      for (const q of questions) {
        if (game.subject === 'math') {
          if (sem === 'hk1') mathHk1Count += 1;
          else mathHk2Count += 1;
        } else {
          if (sem === 'hk1') vnHk1Count += 1;
          else vnHk2Count += 1;
        }

        const auditKey = `${sem}:${game.id}:${q.id}`;
        const findings: AutoAuditFinding[] = [];

        // 1. Trùng ID trong cùng trò chơi + học kì
        if (seenIds.has(q.id)) {
          findings.push({
            code: 'DUPLICATE_QUESTION_ID',
            severity: 'verified',
            category: 'function',
            message: `Trùng mã câu hỏi "${q.id}" trong cùng trò chơi ${game.id} (${sem.toUpperCase()}).`,
          });
        } else {
          seenIds.add(q.id);
        }

        // 2. Thiếu nội dung câu hỏi hoặc đáp án đúng
        if (!q.prompt || !q.prompt.trim()) {
          findings.push({
            code: 'EMPTY_PROMPT',
            severity: 'verified',
            category: 'content',
            message: 'Thiếu nội dung câu hỏi (prompt trống).',
          });
        }
        if (!q.correctAnswer || !q.correctAnswer.trim()) {
          findings.push({
            code: 'EMPTY_CORRECT_ANSWER',
            severity: 'verified',
            category: 'answer',
            message: 'Thiếu đáp án đúng (correctAnswer trống).',
          });
        }

        // 3. Kiểm tra phương án lựa chọn (trùng lặp phương án & đáp án đúng có nằm trong options)
        const isNonMcq = NON_STANDARD_MCQ_GAMES.has(game.id);
        if (!isNonMcq) {
          if (!Array.isArray(q.options) || q.options.length < 2) {
            findings.push({
              code: 'INSUFFICIENT_OPTIONS',
              severity: 'verified',
              category: 'answer',
              message: `Số phương án lựa chọn quá ít (${q.options?.length || 0} phương án).`,
            });
          } else {
            const normOptions = q.options.map(normalizeCompare);
            const normCorrect = normalizeCompare(q.correctAnswer);

            // Kiểm tra đáp án trùng nhau trong danh sách lựa chọn
            const optSet = new Set<string>();
            const dupOpts: string[] = [];
            q.options.forEach((rawOpt, i) => {
              const key = normOptions[i];
              if (optSet.has(key)) dupOpts.push(rawOpt);
              else optSet.add(key);
            });
            if (dupOpts.length > 0) {
              findings.push({
                code: 'DUPLICATE_OPTIONS',
                severity: 'verified',
                category: 'answer',
                message: `Có phương án lựa chọn bị trùng lặp: ${dupOpts.join(', ')}.`,
              });
            }

            // Đáp án đúng phải nằm trong danh sách options
            if (normCorrect && !normOptions.includes(normCorrect)) {
              findings.push({
                code: 'ANSWER_NOT_IN_OPTIONS',
                severity: 'verified',
                category: 'answer',
                message: `Đáp án đúng “${q.correctAnswer}” không khớp bất kỳ phương án nào trong [${q.options.join(' | ')}].`,
              });
            }
          }
        }

        // 4. Kiểm tra phép tính / đếm / so sánh Toán học
        findings.push(...checkMathArithmetic(q));

        // 5. Kiểm tra phân tuần Tiếng Việt HK I
        findings.push(...checkVietnameseHk1WeekAlignment(q, sem));

        // 6. Kiểm tra chữ thường cho âm / vần
        const lowerFinding = checkLowercasePhonicsFormatting(q, sem);
        if (lowerFinding) findings.push(lowerFinding);

        // 7. Kiểm tra gợi ý lộ đáp án (nghi ngờ)
        const hintLeak = checkHintLeakage(q);
        if (hintLeak) findings.push(hintLeak);

        // 8. Kiểm tra thiếu gợi ý / giải thích
        if (!q.hint || q.hint.trim().length < 5) {
          findings.push({
            code: 'MISSING_OR_SHORT_HINT',
            severity: 'suspected',
            category: 'content',
            message: 'Gợi ý trống hoặc quá ngắn.',
          });
        }
        if (!q.explanation || q.explanation.trim().length < 6) {
          findings.push({
            code: 'MISSING_OR_SHORT_EXPLANATION',
            severity: 'suspected',
            category: 'content',
            message: 'Lời giải thích trống hoặc quá ngắn.',
          });
        }

        // 9. Kiểm tra trùng lặp câu hỏi + đáp án máy móc trong cùng trò chơi, học kì và cùng tuần
        const extraPayloadSig =
          q.data?.blankWord ||
          q.data?.fullWord ||
          q.data?.wordWithBlank ||
          q.data?.word ||
          q.data?.sentenceWithBlank ||
          q.data?.sentence ||
          q.data?.resultWord ||
          q.data?.audioText ||
          q.data?.question ||
          q.imageEmoji ||
          '';
        const dupSig = `w${q.week || 0}||${normalizeCompare(q.prompt)}||${normalizeCompare(q.correctAnswer)}||${normalizeCompare(
          String(extraPayloadSig)
        )}`;
        if (seenPromptAnswer.has(dupSig)) {
          findings.push({
            code: 'POSSIBLE_DUPLICATE_QUESTION',
            severity: 'suspected',
            category: 'content',
            message: `Nội dung và đáp án trùng lặp với câu "${seenPromptAnswer.get(dupSig)}" trong cùng Tuần ${q.week}.`,
          });
        } else {
          seenPromptAnswer.set(dupSig, q.id);
        }

        // 10. Kiểm tra hình ảnh khi đề bài yêu cầu quan sát tranh
        if (
          /(quan sát tranh|bức tranh|hình vẽ|hình ảnh|trong hình)/i.test(q.prompt || '') &&
          !hasAnyVisualAsset(q)
        ) {
          findings.push({
            code: 'MISSING_VISUAL_FOR_PICTURE_PROMPT',
            severity: 'suspected',
            category: 'image',
            message: 'Đề bài nhắc tới tranh/hình ảnh nhưng chưa có biểu tượng hoặc minh họa đi kèm.',
          });
        }

        // 11. Kiểm tra nguy cơ tràn giao diện điện thoại (phương án hoặc đề bài quá dài)
        const veryLongOpt = (q.options || []).find((o) => (o || '').trim().length > 52);
        if (veryLongOpt) {
          findings.push({
            code: 'LONG_OPTION_UI_RISK',
            severity: 'suspected',
            category: 'ui',
            message: `Có phương án khá dài (${veryLongOpt.trim().length} ký tự), cần kiểm tra hiển thị trên màn hình điện thoại.`,
          });
        }

        // 12. Tái sử dụng trạng thái kiểm tra phát âm đã xây dựng (không tạo hệ thống phát âm trùng lặp!)
        const listenMeta = extractListeningMeta(q, sem);
        let pronunciationStatus: 'unverified' | 'approved' | 'needs_fix' | null = null;
        let hasTeacherAudio = false;

        if (listenMeta.isListeningQuestion && listenMeta.listeningTargetText && listenMeta.listeningCategory) {
          const isWordMode = listenMeta.listeningCategory !== 'phonics';
          const statusRec = getPronunciationAuditStatus(
            listenMeta.listeningTargetText,
            listenMeta.listeningCategory
          );
          const audioMeta = getTeacherAudioOverrideMeta(
            listenMeta.listeningTargetText,
            listenMeta.listeningCategory
          );
          pronunciationStatus = statusRec?.status || 'unverified';
          hasTeacherAudio = Boolean(audioMeta.url);

          if (
            isPronunciationBlockedForStudents(listenMeta.listeningTargetText, {
              isWordMode,
              category: listenMeta.listeningCategory,
            })
          ) {
            findings.push({
              code: 'AUDIO_MARKED_NEEDS_FIX',
              severity: 'verified',
              category: 'audio',
              message: `Tiếng/âm mẫu “${listenMeta.listeningTargetText}” đang bị đánh dấu Đọc sai và chưa có bản thu thay thế (đã tự động khóa khỏi học sinh).`,
            });
          } else if (pronunciationStatus !== 'approved' && !hasTeacherAudio) {
            findings.push({
              code: 'AUDIO_NEEDS_TEACHER_LISTEN',
              severity: 'manual_review',
              category: 'audio',
              message: `Câu luyện nghe mẫu “${listenMeta.listeningTargetText}” chưa được giáo viên nghe kiểm chứng trực tiếp (không khẳng định đúng khi chưa nghe).`,
            });
          }
        }

        // 13. Cờ cảnh báo sẵn từ questionBank.ts (nếu có)
        if (q.validationStatus === 'needs_review') {
          findings.push({
            code: 'BANK_VALIDATION_NEEDS_REVIEW',
            severity: 'manual_review',
            category: 'content',
            message: q.validationNotes || 'Câu hỏi đang có cờ cần rà soát sư phạm trong ngân hàng.',
          });
        }

        let verifiedCount = 0;
        let suspectedCount = 0;
        let manualReviewCount = 0;
        for (const f of findings) {
          if (f.severity === 'verified') verifiedCount += 1;
          else if (f.severity === 'suspected') suspectedCount += 1;
          else manualReviewCount += 1;
          recordFindingStat(f, auditKey);
        }

        items.push({
          auditKey,
          question: q,
          subject: game.subject,
          semester: sem,
          gameId: game.id,
          gameName,
          week: q.week || game.week || 1,
          level: (q.level || defaultGameLevel) as DifficultyLevel,
          isListeningQuestion: listenMeta.isListeningQuestion,
          listeningTargetText: listenMeta.listeningTargetText,
          listeningCategory: listenMeta.listeningCategory,
          pronunciationStatus,
          hasTeacherAudio,
          autoFindings: findings,
          verifiedCount,
          suspectedCount,
          manualReviewCount,
        });
      }
    }
  }

  let questionsWithVerifiedError = 0;
  let questionsWithSuspectedIssue = 0;
  let questionsNeedingManualCheck = 0;
  let totalVerifiedFindings = 0;
  let totalSuspectedFindings = 0;
  let totalManualFindings = 0;

  for (const item of items) {
    if (item.verifiedCount > 0) questionsWithVerifiedError += 1;
    if (item.suspectedCount > 0) questionsWithSuspectedIssue += 1;
    if (item.manualReviewCount > 0) questionsNeedingManualCheck += 1;
    totalVerifiedFindings += item.verifiedCount;
    totalSuspectedFindings += item.suspectedCount;
    totalManualFindings += item.manualReviewCount;
  }

  return {
    items,
    summary: {
      totalGames: ALL_GAMES.length,
      totalGameSemesterViews,
      totalQuestions: items.length,
      mathHk1Count,
      mathHk2Count,
      vnHk1Count,
      vnHk2Count,
      questionsWithVerifiedError,
      questionsWithSuspectedIssue,
      questionsNeedingManualCheck,
      totalVerifiedFindings,
      totalSuspectedFindings,
      totalManualFindings,
      findingsByCode,
    },
  };
}

// ==================== LƯU TRẠNG THÁI & GHI CHÚ KIỂM ĐỊNH CỦA GIÁO VIÊN ====================

export function getContentAuditReviews(): Record<string, ContentAuditReviewRecord> {
  if (typeof window === 'undefined' || typeof localStorage === 'undefined') return {};
  try {
    const raw = localStorage.getItem(STORAGE_QA_REVIEWS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveContentAuditReview(
  auditKey: string,
  status: ContentAuditStatus,
  note: string,
  updatedBy?: string
): Record<string, ContentAuditReviewRecord> {
  const all = getContentAuditReviews();
  all[auditKey] = {
    status,
    note: note.trim(),
    updatedAt: new Date().toISOString(),
    updatedBy,
  };
  if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
    try {
      localStorage.setItem(STORAGE_QA_REVIEWS_KEY, JSON.stringify(all));
    } catch {
      // Ignore private browsing quota errors
    }
  }
  return all;
}

export function clearContentAuditReview(auditKey: string): Record<string, ContentAuditReviewRecord> {
  const all = getContentAuditReviews();
  delete all[auditKey];
  if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
    try {
      localStorage.setItem(STORAGE_QA_REVIEWS_KEY, JSON.stringify(all));
    } catch {
      // Ignore
    }
  }
  return all;
}

// ==================== XUẤT BÁO CÁO KIỂM ĐỊNH (CSV & JSON) ====================

function csvEscape(val: unknown): string {
  const s = String(val ?? '').replace(/\r?\n/g, ' ');
  if (/[",]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

export function buildContentAuditCsv(
  items: ContentAuditItem[],
  reviews: Record<string, ContentAuditReviewRecord>
): string {
  const headers = [
    'Mã kiểm định',
    'Môn học',
    'Học kì',
    'Mã trò chơi',
    'Tên trò chơi',
    'Tuần',
    'Mức độ',
    'Trạng thái kiểm định GV',
    'Ghi chú chỉnh sửa GV',
    'Số lỗi đã xác minh (tự động)',
    'Số lỗi nghi ngờ (tự động)',
    'Cần GV kiểm tra trực tiếp',
    'Chi tiết rà soát tự động',
    'Câu hỏi',
    'Đáp án đúng',
    'Các phương án',
    'Gợi ý',
    'Lời giải thích',
    'Người kiểm định',
    'Thời gian cập nhật',
  ];

  const levelLabel = (lvl: DifficultyLevel) =>
    lvl === 1 ? 'Nhận biết' : lvl === 2 ? 'Thông hiểu' : 'Vận dụng';

  const rows = items.map((item) => {
    const rev = reviews[item.auditKey];
    const statusKey: ContentAuditStatus = rev?.status || 'unreviewed';
    const statusLabel = CONTENT_AUDIT_STATUS_MAP[statusKey]?.label || 'Chưa kiểm tra';
    const findingsText = item.autoFindings
      .map(
        (f) =>
          `[${f.severity === 'verified' ? 'XÁC MINH' : f.severity === 'suspected' ? 'NGHI NGỜ' : 'CẦN NGHE/XEM'}] ${f.message}`
      )
      .join(' | ');

    return [
      item.auditKey,
      item.subject === 'math' ? 'Toán' : 'Tiếng Việt',
      item.semester === 'hk1' ? 'Học kì I' : 'Học kì II',
      item.gameId,
      item.gameName,
      `Tuần ${item.week}`,
      levelLabel(item.level),
      statusLabel,
      rev?.note || '',
      item.verifiedCount,
      item.suspectedCount,
      item.manualReviewCount,
      findingsText,
      item.question.prompt,
      item.question.correctAnswer,
      (item.question.options || []).join(' ; '),
      item.question.hint,
      item.question.explanation,
      rev?.updatedBy || '',
      rev?.updatedAt ? formatDateTimeVi(rev.updatedAt) : '',
    ].map(csvEscape);
  });

  // Thêm UTF-8 BOM để mở bằng Excel hiển thị chuẩn tiếng Việt có dấu
  return '\uFEFF' + [headers.map(csvEscape).join(','), ...rows.map((r) => r.join(','))].join('\n');
}

export function buildContentAuditJson(
  items: ContentAuditItem[],
  summary: ContentAuditSummary,
  reviews: Record<string, ContentAuditReviewRecord>
): string {
  const payload = {
    exportedAt: new Date().toISOString(),
    application: 'Học Vui Cùng Ong Vàng – Tự học Toán và Tiếng Việt lớp 1 (Kết nối tri thức)',
    summary,
    teacherReviewedCount: Object.keys(reviews).length,
    items: items.map((item) => {
      const rev = reviews[item.auditKey];
      return {
        auditKey: item.auditKey,
        subject: item.subject,
        semester: item.semester,
        gameId: item.gameId,
        gameName: item.gameName,
        week: item.week,
        level: item.level,
        teacherStatus: rev?.status || 'unreviewed',
        teacherStatusLabel: CONTENT_AUDIT_STATUS_MAP[rev?.status || 'unreviewed'].label,
        teacherNote: rev?.note || '',
        teacherUpdatedBy: rev?.updatedBy || null,
        teacherUpdatedAt: rev?.updatedAt || null,
        pronunciationStatus: item.pronunciationStatus,
        hasTeacherAudio: item.hasTeacherAudio,
        autoFindings: item.autoFindings,
        question: {
          id: item.question.id,
          prompt: item.question.prompt,
          correctAnswer: item.question.correctAnswer,
          options: item.question.options,
          hint: item.question.hint,
          explanation: item.question.explanation,
          imageEmoji: item.question.imageEmoji || null,
        },
      };
    }),
  };
  return JSON.stringify(payload, null, 2);
}
