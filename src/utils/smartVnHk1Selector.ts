/**
 * Bộ chọn câu hỏi thông minh cho toàn bộ 17 trò chơi Tiếng Việt lớp 1 – Học kì I
 * (Bộ sách Kết nối tri thức với cuộc sống)
 *
 * Nguyên tắc cốt lõi:
 * 1. Giữ thống nhất tối đa 10 câu hỏi/lượt chơi (nếu ngân hàng khả dụng >= 10).
 * 2. Chế độ "Luyện tập trong tuần" (single_week): tập trung hoàn toàn vào bộ câu hỏi của tuần được chọn.
 * 3. Chế độ "Ôn tập tổng hợp" (cumulative_to_week / all_semester):
 *    - Phân bổ hợp lý theo tuần (ví dụ Tuần 1–3 với 10 câu: Tuần 1 = 3, Tuần 2 = 3, Tuần 3 = 4).
 *    - Khi số tuần > 10: luân phiên đều các nhóm tuần qua nhiều lượt chơi, luôn ưu tiên tuần mới nhất và tuần/kĩ năng học sinh còn yếu.
 * 4. Không lặp câu hỏi trong cùng một lượt chơi.
 * 5. Ưu tiên tuyệt đối câu hỏi chưa xuất hiện; chỉ dùng lại câu cũ khi đã khai thác hết toàn bộ câu phù hợp chưa xuất hiện.
 * 6. Ghi nhận các câu trả lời sai theo học sinh + trò chơi + nhóm kĩ năng/tuần để ưu tiên củng cố bằng các câu hỏi tương tự ở lượt sau.
 * 7. Đảo thứ tự câu hỏi trong lượt và đảo vị trí các phương án trả lời khi không ảnh hưởng nội dung chuyên môn.
 */

import { Semester, WeekFilterConfig, StudentAdaptiveCloudDoc } from '../types';
import { parseToneOption } from '../components/VietnameseToneMark';
import { normalizeToneName } from './vietnameseSyllableComposer';
import {
  isFirebaseStudentSignedIn,
  getCurrentStudentAuthUid,
} from './firebaseAuth';
import {
  saveStudentAdaptiveToFirestore,
  fetchStudentAdaptiveFromFirestore,
} from './firestoreStore';
import { getQuestionContentFingerprint } from './questionDeduplicator';

export const VN_HK1_GAME_IDS = new Set<string>([
  'tv-1',
  'tv-2',
  'tv-3',
  'tv-4',
  'tv-5',
  'tv-6',
  'tv-7',
  'tv-8',
  'tv-9',
  'tv-16',
  'tv-21',
  'tv-22',
  'tv-23',
  'tv-24',
  'tv-25',
  'tv-26',
  'tv-27',
]);

export const VN_HK2_GAME_IDS = new Set<string>([
  'tv-2',
  'tv-3',
  'tv-7',
  'tv-9',
  'tv-10',
  'tv-11',
  'tv-12',
  'tv-13',
  'tv-14',
  'tv-15',
  'tv-16',
  'tv-17',
  'tv-18',
  'tv-19',
  'tv-20',
]);

export const MATH_HK1_GAME_IDS = new Set<string>([
  'math-1',
  'math-2',
  'math-3',
  'math-4',
  'math-5',
  'math-6',
  'math-7',
  'math-8',
  'math-9',
  'math-10',
  'math-11',
  'math-12',
  'math-15',
  'math-19',
  'math-20',
  'math-22',
  'math-24',
]);

export const MATH_HK2_GAME_IDS = new Set<string>([
  'math-2',
  'math-5',
  'math-6',
  'math-7',
  'math-8',
  'math-9',
  'math-11',
  'math-12',
  'math-13',
  'math-14',
  'math-16',
  'math-17',
  'math-18',
  'math-20',
  'math-21',
  'math-22',
  'math-23',
  'math-24',
  'math-25',
]);

const SMART_STATE_PREFIX = 'ong_vang_smart_vnhk1_v1_';

interface SeenScopeState {
  seenIds: string[];
  seenFingerprints: string[];
  lastRoundIds: string[];
  lastRoundFingerprints: string[];
  lastFirstId: string | null;
  lastFirstFingerprint: string | null;
  roundCount: number;
  weekCoverage: Record<string, { count: number; lastRound: number }>;
}

interface SkillWeaknessEntry {
  score: number;
  wrongCount: number;
  lastWrongAt: number;
  wrongQuestionIds: string[];
  week: number;
}

interface WeekWeaknessEntry {
  score: number;
  wrongCount: number;
  lastWrongAt: number;
}

interface QuestionWeaknessEntry {
  wrongCount: number;
  lastWrongAt: number;
  skillTag: string;
  week: number;
}

export interface GameWeaknessState {
  skills: Record<string, SkillWeaknessEntry>;
  weeks: Record<string, WeekWeaknessEntry>;
  wrongQuestions: Record<string, QuestionWeaknessEntry>;
}

export interface SmartVnHk1SampleOptions {
  count?: number;
  semester?: Semester;
  weekFilter?: WeekFilterConfig | null;
  weekMap?: Map<string, number>;
  defaultWeek?: number;
  studentId?: string | null;
  scopeKey: string;
  recordHistory?: boolean;
  shuffleOptions?: boolean;
}

function normalizeStudentKey(studentId?: string | null): string {
  const cleaned = (studentId || 'guest').trim().replace(/[^a-zA-Z0-9_-]/g, '_');
  return cleaned || 'guest';
}

function seenStorageKey(studentId: string | null | undefined, gameId: string, scopeKey: string): string {
  return `${SMART_STATE_PREFIX}seen_${normalizeStudentKey(studentId)}_${gameId}_${scopeKey}`;
}

function weaknessStorageKey(studentId: string | null | undefined, gameId: string): string {
  return `${SMART_STATE_PREFIX}weak_${normalizeStudentKey(studentId)}_${gameId}`;
}

function loadSeenState(
  studentId: string | null | undefined,
  gameId: string,
  scopeKey: string
): SeenScopeState {
  const empty: SeenScopeState = {
    seenIds: [],
    seenFingerprints: [],
    lastRoundIds: [],
    lastRoundFingerprints: [],
    lastFirstId: null,
    lastFirstFingerprint: null,
    roundCount: 0,
    weekCoverage: {},
  };
  try {
    if (typeof localStorage === 'undefined') return empty;
    const raw = localStorage.getItem(seenStorageKey(studentId, gameId, scopeKey));
    if (!raw) return empty;
    const parsed = JSON.parse(raw);
    return {
      seenIds: Array.isArray(parsed.seenIds)
        ? parsed.seenIds.filter((x: unknown): x is string => typeof x === 'string')
        : [],
      seenFingerprints: Array.isArray(parsed.seenFingerprints)
        ? parsed.seenFingerprints.filter((x: unknown): x is string => typeof x === 'string')
        : [],
      lastRoundIds: Array.isArray(parsed.lastRoundIds)
        ? parsed.lastRoundIds.filter((x: unknown): x is string => typeof x === 'string')
        : [],
      lastRoundFingerprints: Array.isArray(parsed.lastRoundFingerprints)
        ? parsed.lastRoundFingerprints.filter((x: unknown): x is string => typeof x === 'string')
        : [],
      lastFirstId: typeof parsed.lastFirstId === 'string' ? parsed.lastFirstId : null,
      lastFirstFingerprint:
        typeof parsed.lastFirstFingerprint === 'string' ? parsed.lastFirstFingerprint : null,
      roundCount: typeof parsed.roundCount === 'number' ? parsed.roundCount : 0,
      weekCoverage:
        parsed.weekCoverage && typeof parsed.weekCoverage === 'object' ? parsed.weekCoverage : {},
    };
  } catch {
    return empty;
  }
}

function saveSeenState(
  studentId: string | null | undefined,
  gameId: string,
  scopeKey: string,
  state: SeenScopeState
): void {
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(seenStorageKey(studentId, gameId, scopeKey), JSON.stringify(state));
    if (studentId) {
      scheduleCloudAdaptiveSync(studentId);
    }
  } catch {
    // Ignore storage quota or SSR errors
  }
}

export function getVnHk1WeaknessSnapshot(
  gameId: string,
  studentId?: string | null
): GameWeaknessState {
  const empty: GameWeaknessState = {
    skills: {},
    weeks: {},
    wrongQuestions: {},
  };
  try {
    if (typeof localStorage === 'undefined') return empty;
    const raw = localStorage.getItem(weaknessStorageKey(studentId, gameId));
    if (!raw) return empty;
    const parsed = JSON.parse(raw);
    return {
      skills: parsed.skills && typeof parsed.skills === 'object' ? parsed.skills : {},
      weeks: parsed.weeks && typeof parsed.weeks === 'object' ? parsed.weeks : {},
      wrongQuestions:
        parsed.wrongQuestions && typeof parsed.wrongQuestions === 'object'
          ? parsed.wrongQuestions
          : {},
    };
  } catch {
    return empty;
  }
}

function saveWeaknessState(
  studentId: string | null | undefined,
  gameId: string,
  state: GameWeaknessState
): void {
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(weaknessStorageKey(studentId, gameId), JSON.stringify(state));
    if (studentId) {
      scheduleCloudAdaptiveSync(studentId);
    }
  } catch {
    // Ignore storage quota or SSR errors
  }
}

/**
 * Xóa trạng thái lịch sử thông minh (hữu ích cho kiểm thử tự động).
 */
export function resetVnHk1SmartState(gameId?: string, studentId?: string | null): void {
  try {
    if (typeof localStorage === 'undefined') return;
    const studentPrefix = studentId ? normalizeStudentKey(studentId) : null;
    const keysToRemove: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k || !k.startsWith(SMART_STATE_PREFIX)) continue;
      if (studentPrefix && !k.includes(`_${studentPrefix}_`)) continue;
      if (gameId && !k.includes(`_${gameId}`)) continue;
      keysToRemove.push(k);
    }
    keysToRemove.forEach((k) => localStorage.removeItem(k));
  } catch {
    // Ignore
  }
}

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function detectSpellingRuleTag(text: string): string {
  const lower = (text || '').toLocaleLowerCase('vi-VN');
  if (/(ng\/ngh|ngh\/ng|\bngh\b)/.test(lower)) return 'ng_ngh';
  if (/(g\/gh|gh\/g|\bgh\b)/.test(lower)) return 'g_gh';
  if (/(c\/k|k\/c|\bk\b)/.test(lower)) return 'c_k';
  return 'general';
}

function detectRhymeGroupTag(rhyme: string): string {
  const r = (rhyme || '').trim().toLocaleLowerCase('vi-VN');
  if (!r) return 'basic';
  if (['ia', 'ua', 'ưa'].includes(r)) return 'ia_ua_ua';
  if (r.endsWith('ng') || r.endsWith('c')) return 'end_ng_c';
  if (r.endsWith('nh') || r.endsWith('ch')) return 'end_nh_ch';
  if (r.endsWith('n') || r.endsWith('t')) return 'end_n_t';
  if (r.endsWith('m') || r.endsWith('p')) return 'end_m_p';
  if (r.endsWith('i') || r.endsWith('y')) return 'end_i_y';
  if (r.endsWith('o') || r.endsWith('u')) return 'end_o_u';
  return `rhyme_${r}`;
}

/**
 * Xác định nhãn nhóm kiến thức (skillTag) để hệ thống nhận diện "câu hỏi tương tự"
 * khi củng cố kiến thức học sinh từng trả lời sai.
 */
export function extractVnHk1SkillTag(gameId: string, q: any, resolvedWeek: number): string {
  if (!q || typeof q !== 'object') return `${gameId}:w${resolvedWeek}`;

  switch (gameId) {
    case 'tv-1': {
      const letter = String(q.targetLetter || '').trim().toLocaleLowerCase('vi-VN');
      if (['a', 'ă', 'â', 'e', 'ê', 'i', 'o', 'ô', 'ơ', 'u', 'ư', 'y'].includes(letter)) {
        return `tv1:w${resolvedWeek}:vowel`;
      }
      if (letter.length >= 2) {
        return `tv1:w${resolvedWeek}:digraph`;
      }
      return `tv1:w${resolvedWeek}:consonant`;
    }

    case 'tv-2': {
      const mode = q.isWordOrRhymeMode ? 'rhyme_word' : 'letter';
      return `tv2:w${resolvedWeek}:${mode}`;
    }

    case 'tv-3': {
      const mode = q.matchMode === 'rhyme' ? 'rhyme' : 'initial';
      return `tv3:w${resolvedWeek}:${mode}`;
    }

    case 'tv-4': {
      const tone = normalizeToneName(q.tone || 'ngang');
      const rGroup = detectRhymeGroupTag(q.rhyme || '');
      return `tv4:w${resolvedWeek}:${rGroup}:${tone}`;
    }

    case 'tv-5': {
      const rGroup = detectRhymeGroupTag(q.correctRhyme || '');
      return `tv5:w${resolvedWeek}:${rGroup}`;
    }

    case 'tv-6': {
      const rGroup = detectRhymeGroupTag(q.targetRhyme || '');
      return `tv6:w${resolvedWeek}:${rGroup}`;
    }

    case 'tv-7': {
      const parsed = parseToneOption(String(q.correctAnswer || ''));
      const toneKey = parsed.toneKey || 'other';
      return `tv7:tone_${toneKey}`;
    }

    case 'tv-8': {
      const tone = normalizeToneName(q.tone || 'ngang');
      return `tv8:w${resolvedWeek}:tone_${tone}`;
    }

    case 'tv-9': {
      const rule = detectSpellingRuleTag(
        `${q.ruleExplanation || ''} ${q.correctWord || ''} ${q.wrongWord || ''}`
      );
      return `tv9:rule_${rule}`;
    }

    case 'tv-23': {
      const rule = detectSpellingRuleTag(
        `${q.ruleHint || ''} ${q.correctAnswer || ''} ${q.explanation || ''}`
      );
      return `tv23:rule_${rule}`;
    }

    case 'tv-25': {
      const kind = q.kind || 'audio';
      return `tv25:w${resolvedWeek}:${kind}`;
    }

    case 'tv-16': {
      const rule = detectSpellingRuleTag(`${q.prompt || ''} ${q.hint || ''} ${q.topic || ''}`);
      if (rule !== 'general') return `tv16:rule_${rule}`;
      return `tv16:w${resolvedWeek}`;
    }

    case 'math-1':
    case 'math-3': {
      const cnt = typeof q.count === 'number' ? q.count : 0;
      return `${gameId}:w${resolvedWeek}:${cnt <= 5 ? 'pv5' : 'pv10'}`;
    }

    case 'math-4':
    case 'math-5': {
      const sym = String(q.correctSymbol || '=');
      return `${gameId}:w${resolvedWeek}:sym_${sym}`;
    }

    case 'math-6': {
      const dir = q.orderType === 'desc' ? 'desc' : 'asc';
      return `${gameId}:w${resolvedWeek}:${dir}`;
    }

    case 'math-7':
    case 'math-8': {
      const hasZero = q.numA === 0 || q.numB === 0 || q.result === 0;
      return `${gameId}:w${resolvedWeek}:${hasZero ? 'zero' : 'std'}`;
    }

    case 'math-9': {
      const eq = String(q.correctEquation || '');
      return `${gameId}:w${resolvedWeek}:${eq.includes('-') ? 'sub' : 'add'}`;
    }

    case 'math-10': {
      return `${gameId}:shape_${String(q.targetShape || 'flat')}`;
    }

    case 'math-15': {
      return `${gameId}:solid_${String(q.targetShapeName || '3d')}`;
    }

    case 'math-20': {
      return `${gameId}:w${resolvedWeek}:${String(q.kind || 'market')}`;
    }

    case 'math-22': {
      return `${gameId}:w${resolvedWeek}:${String(q.operation || 'add')}`;
    }

    case 'math-24': {
      return `${gameId}:w${resolvedWeek}:${String(q.kind || 'geo')}`;
    }

    default:
      return `${gameId}:w${resolvedWeek}`;
  }
}

/**
 * Ghi nhận kết quả trả lời (đúng/sai) của học sinh để điều chỉnh ưu tiên củng cố
 * bằng các câu hỏi tương tự ở các lượt chơi tiếp theo.
 */
export function recordVnHk1QuestionOutcome(params: {
  gameId: string;
  studentId?: string | null;
  question: any;
  week?: number;
  isCorrect: boolean;
  isFirstAttempt: boolean;
}): void {
  const { gameId, studentId, question, isCorrect, isFirstAttempt } = params;
  const isTracked =
    VN_HK1_GAME_IDS.has(gameId) ||
    VN_HK2_GAME_IDS.has(gameId) ||
    MATH_HK1_GAME_IDS.has(gameId) ||
    MATH_HK2_GAME_IDS.has(gameId);
  if (!isTracked || !question || !question.id) return;

  const resolvedWeek =
    typeof params.week === 'number' && params.week >= 1 && params.week <= 35
      ? params.week
      : typeof question.week === 'number' && question.week >= 1 && question.week <= 35
      ? question.week
      : 18;
  const skillTag = extractVnHk1SkillTag(gameId, question, resolvedWeek);
  const weekKey = String(resolvedWeek);
  const qId = String(question.id);
  const now = Date.now();

  const state = getVnHk1WeaknessSnapshot(gameId, studentId);

  if (!isCorrect) {
    // Tăng trọng số kiến thức cần củng cố (kĩ năng + tuần + câu cụ thể)
    const prevSkill = state.skills[skillTag] || {
      score: 0,
      wrongCount: 0,
      lastWrongAt: now,
      wrongQuestionIds: [],
      week: resolvedWeek,
    };
    const updatedWrongIds = prevSkill.wrongQuestionIds.includes(qId)
      ? prevSkill.wrongQuestionIds
      : [...prevSkill.wrongQuestionIds, qId].slice(-12);
    state.skills[skillTag] = {
      score: Math.min(12, prevSkill.score + (isFirstAttempt ? 3 : 1.5)),
      wrongCount: prevSkill.wrongCount + 1,
      lastWrongAt: now,
      wrongQuestionIds: updatedWrongIds,
      week: resolvedWeek,
    };

    const prevWeek = state.weeks[weekKey] || {
      score: 0,
      wrongCount: 0,
      lastWrongAt: now,
    };
    state.weeks[weekKey] = {
      score: Math.min(15, prevWeek.score + (isFirstAttempt ? 2.5 : 1)),
      wrongCount: prevWeek.wrongCount + 1,
      lastWrongAt: now,
    };

    const prevQ = state.wrongQuestions[qId] || {
      wrongCount: 0,
      lastWrongAt: now,
      skillTag,
      week: resolvedWeek,
    };
    state.wrongQuestions[qId] = {
      wrongCount: prevQ.wrongCount + 1,
      lastWrongAt: now,
      skillTag,
      week: resolvedWeek,
    };
  } else {
    // Học sinh trả lời đúng -> giảm dần trọng số yếu (đặc biệt khi đúng ngay lần đầu)
    const decaySkill = isFirstAttempt ? 2 : 0.5;
    const decayWeek = isFirstAttempt ? 1.5 : 0.4;

    if (state.skills[skillTag]) {
      const nextScore = state.skills[skillTag].score - decaySkill;
      if (nextScore <= 0) {
        delete state.skills[skillTag];
      } else {
        state.skills[skillTag] = {
          ...state.skills[skillTag],
          score: nextScore,
        };
      }
    }

    if (state.weeks[weekKey]) {
      const nextScore = state.weeks[weekKey].score - decayWeek;
      if (nextScore <= 0) {
        delete state.weeks[weekKey];
      } else {
        state.weeks[weekKey] = {
          ...state.weeks[weekKey],
          score: nextScore,
        };
      }
    }

    if (isFirstAttempt && state.wrongQuestions[qId]) {
      delete state.wrongQuestions[qId];
    }
  }

  saveWeaknessState(studentId, gameId, state);
}

/**
 * Đảo vị trí phương án trả lời an toàn cho từng trò chơi Tiếng Việt HK I
 * mà không làm sai lệch nội dung chuyên môn hay thay đổi dữ liệu ngân hàng gốc.
 */
export function shuffleQuestionOptionsForGame<T extends Record<string, any>>(
  gameId: string,
  q: T
): T {
  if (!q || typeof q !== 'object') return q;

  // TV-4: Đảo thứ tự thẻ âm đầu, thẻ vần và thẻ dấu thanh (mỗi hàng độc lập, kiểm tra theo giá trị)
  if (gameId === 'tv-4') {
    const cloned: Record<string, any> = { ...q };
    if (Array.isArray(q.initialSoundOptions) && q.initialSoundOptions.length > 1) {
      cloned.initialSoundOptions = shuffleArray(q.initialSoundOptions);
    }
    if (Array.isArray(q.rhymeOptions) && q.rhymeOptions.length > 1) {
      cloned.rhymeOptions = shuffleArray(q.rhymeOptions);
    }
    if (Array.isArray(q.toneOptions) && q.toneOptions.length > 1) {
      cloned.toneOptions = shuffleArray(q.toneOptions);
    }
    return cloned as T;
  }

  // TV-24: Xáo trộn lại các toa chữ, đảm bảo KHÔNG trùng sẵn với câu đáp án đúng
  if (gameId === 'tv-24' && Array.isArray(q.scrambledWords) && q.scrambledWords.length > 1) {
    const targetLower = String(q.correctSentence || '')
      .trim()
      .toLocaleLowerCase('vi-VN');
    let candidate = shuffleArray(q.scrambledWords);
    let attempts = 0;
    while (
      attempts < 8 &&
      candidate.join(' ').trim().toLocaleLowerCase('vi-VN') === targetLower
    ) {
      candidate = shuffleArray(q.scrambledWords);
      attempts++;
    }
    if (candidate.join(' ').trim().toLocaleLowerCase('vi-VN') === targetLower) {
      candidate = [...q.scrambledWords].reverse();
    }
    return { ...q, scrambledWords: candidate } as T;
  }

  // TV-26: Xáo trộn cột tranh và cột từ, đảm bảo không xếp thẳng hàng 1-1 sẵn
  if (gameId === 'tv-26' && Array.isArray(q.pairs) && Array.isArray(q.shuffledWordOrder)) {
    const shuffledPairs = shuffleArray(q.pairs);
    let shuffledWords = shuffleArray(q.shuffledWordOrder);
    if (shuffledPairs.length >= 2) {
      let attempts = 0;
      while (
        attempts < 8 &&
        shuffledPairs.every((p: any, idx: number) => p.word === shuffledWords[idx])
      ) {
        shuffledWords = shuffleArray(q.shuffledWordOrder);
        attempts++;
      }
      if (shuffledPairs.every((p: any, idx: number) => p.word === shuffledWords[idx])) {
        shuffledWords = [...shuffledWords.slice(1), shuffledWords[0]];
      }
    }
    return {
      ...q,
      pairs: shuffledPairs,
      shuffledWordOrder: shuffledWords,
    } as T;
  }

  // MATH-4 & MATH-5: Giữ nguyên thứ tự cố định các nút dấu so sánh (>, =, <)
  if (gameId === 'math-4' || gameId === 'math-5') {
    return { ...q };
  }

  // MATH-6: Giữ nguyên mảng đáp án chuẩn `correctOrder`; đảo nhẹ `numbers` nhưng không để trùng `correctOrder`
  if (gameId === 'math-6' && Array.isArray(q.numbers) && Array.isArray(q.correctOrder)) {
    const targetKey = q.correctOrder.join(',');
    let candidate = shuffleArray(q.numbers);
    let attempts = 0;
    while (attempts < 8 && candidate.join(',') === targetKey) {
      candidate = shuffleArray(q.numbers);
      attempts++;
    }
    if (candidate.join(',') === targetKey) {
      candidate = [...q.numbers];
    }
    return { ...q, numbers: candidate } as T;
  }

  // MATH-10 & MATH-15: Các trò chơi chấm đáp án theo `correctIndex` -> đảo `options` đồng thời cập nhật lại `correctIndex`
  if (
    (gameId === 'math-10' || gameId === 'math-15') &&
    Array.isArray(q.options) &&
    typeof q.correctIndex === 'number' &&
    q.correctIndex >= 0 &&
    q.correctIndex < q.options.length
  ) {
    const tagged = q.options.map((opt: any, idx: number) => ({
      opt,
      isCorrect: idx === q.correctIndex,
    }));
    const shuffled = shuffleArray(tagged);
    const nextCorrectIndex = shuffled.findIndex((entry) => entry.isCorrect);
    return {
      ...q,
      options: shuffled.map((entry) => entry.opt),
      correctIndex: nextCorrectIndex >= 0 ? nextCorrectIndex : 0,
    } as T;
  }

  // MATH-20 (Siêu thị Ong Vàng): Nếu là dạng chọn món đồ vừa tiền (`itemOptions`) thì đảo `itemOptions`
  if (gameId === 'math-20' && q.kind === 'affordable_pick' && Array.isArray(q.itemOptions) && q.itemOptions.length > 1) {
    return {
      ...q,
      itemOptions: shuffleArray(q.itemOptions),
    } as T;
  }

  // Tất cả các trò chơi trắc nghiệm còn lại (kiểm tra đáp án theo giá trị/nhãn, không phụ thuộc chỉ số)
  if (Array.isArray(q.options) && q.options.length > 1) {
    return {
      ...q,
      options: shuffleArray(q.options),
    } as T;
  }

  return { ...q };
}

/**
 * Tính phân bổ chỉ tiêu câu hỏi theo tuần cho chế độ Ôn tập tổng hợp:
 * - Nếu số tuần K <= targetCount (1..10 tuần):
 *   Chia đều base = floor(targetCount / K), phần dư rem = targetCount % K cộng cho rem tuần mới nhất.
 *   Ví dụ: Tuần 1–3 (K=3, target=10) -> { 1: 3, 2: 3, 3: 4 }.
 * - Nếu số tuần K > targetCount (11..18 tuần):
 *   Luân phiên đều các nhóm tuần qua nhiều lượt chơi:
 *   + Luôn giữ 2 tuần mới nhất (ưu tiên kiến thức mới),
 *   + Ưu tiên tối đa 3 tuần có kiến thức học sinh còn yếu,
 *   + Các suất còn lại phân bổ đều trên các tuần ít được ôn nhất / chưa xuất hiện trong chu kỳ luân phiên.
 */
export function computeCumulativeWeekQuotas(
  availableWeeksSortedAsc: number[],
  targetCount: number,
  options?: {
    weakness?: GameWeaknessState;
    weekCoverage?: Record<string, { count: number; lastRound: number }>;
    unseenCountByWeek?: Map<number, number>;
  }
): Map<number, number> {
  const quotas = new Map<number, number>();
  const weeks = [...availableWeeksSortedAsc].sort((a, b) => a - b);
  const K = weeks.length;
  if (K === 0 || targetCount <= 0) return quotas;

  if (K <= targetCount) {
    const base = Math.floor(targetCount / K);
    const rem = targetCount % K;
    weeks.forEach((w, idx) => {
      // Phần dư cộng cho các tuần mới nhất (ở cuối mảng đã sắp tăng dần)
      quotas.set(w, base + (idx >= K - rem ? 1 : 0));
    });
    return quotas;
  }

  // K > targetCount (ví dụ 11..18 tuần với 10 câu/lượt)
  const weakness = options?.weakness;
  const coverage = options?.weekCoverage || {};
  const unseenMap = options?.unseenCountByWeek;

  const chosen = new Set<number>();

  // 1. Ưu tiên kiến thức mới: chọn 2 tuần mới nhất (ưu tiên tuần còn câu chưa xuất hiện)
  const newestCandidates = [...weeks].reverse();
  const newestUnseenFirst = [
    ...newestCandidates.filter((w) => (unseenMap ? (unseenMap.get(w) || 0) > 0 : true)),
    ...newestCandidates.filter((w) => (unseenMap ? (unseenMap.get(w) || 0) === 0 : false)),
  ];
  const newestTarget = Math.min(2, targetCount);
  for (const w of newestUnseenFirst) {
    if (chosen.size >= newestTarget) break;
    chosen.add(w);
  }

  // 2. Ưu tiên tuần có kiến thức học sinh còn yếu (tối đa 3 tuần yếu khác nhau)
  if (weakness) {
    const weakWeeks = weeks
      .filter((w) => !chosen.has(w) && (weakness.weeks[String(w)]?.score || 0) > 0)
      .sort((a, b) => {
        const wa = weakness.weeks[String(a)];
        const wb = weakness.weeks[String(b)];
        if (wb.score !== wa.score) return wb.score - wa.score;
        if (wb.lastWrongAt !== wa.lastWrongAt) return wb.lastWrongAt - wa.lastWrongAt;
        return b - a;
      });
    const maxWeakSlots = Math.min(3, targetCount - chosen.size);
    for (let i = 0; i < weakWeeks.length && i < maxWeakSlots; i++) {
      chosen.add(weakWeeks[i]);
    }
  }

  // 3. Luân phiên đều các tuần còn lại: ưu tiên tuần có số lần ôn ít nhất trong chu kỳ & còn câu mới
  const remainingSlots = targetCount - chosen.size;
  if (remainingSlots > 0) {
    const restWeeks = weeks.filter((w) => !chosen.has(w));

    // Nhóm các tuần theo (có câu mới hay không, số lần đã ôn trong chu kỳ)
    const getCoverageCount = (w: number) => coverage[String(w)]?.count || 0;
    const getLastRound = (w: number) => coverage[String(w)]?.lastRound || 0;
    const hasUnseen = (w: number) => (unseenMap ? (unseenMap.get(w) || 0) > 0 : true);

    // Sắp xếp để lấy ứng viên theo từng lớp ưu tiên, trong mỗi lớp chọn rải đều từ đầu đến cuối học kì
    const groupedBuckets: number[][] = [];
    const distinctTiers = Array.from(
      new Set(
        restWeeks.map((w) => `${hasUnseen(w) ? 0 : 1}_${String(getCoverageCount(w)).padStart(4, '0')}`)
      )
    ).sort();

    for (const tierKey of distinctTiers) {
      const bucket = restWeeks
        .filter(
          (w) =>
            `${hasUnseen(w) ? 0 : 1}_${String(getCoverageCount(w)).padStart(4, '0')}` === tierKey
        )
        .sort((a, b) => {
          const la = getLastRound(a);
          const lb = getLastRound(b);
          if (la !== lb) return la - lb;
          return a - b;
        });
      groupedBuckets.push(bucket);
    }

    let need = remainingSlots;
    for (const bucket of groupedBuckets) {
      if (need <= 0) break;
      if (bucket.length <= need) {
        bucket.forEach((w) => chosen.add(w));
        need -= bucket.length;
      } else {
        // Chọn rải đều theo khoảng cách trên danh sách tuần (để lượt 1 trải đều đầu–giữa–cuối, lượt 2 phủ nốt phần còn lại)
        const sortedByWeek = [...bucket].sort((a, b) => a - b);
        const pickedIndices = new Set<number>();
        const step = sortedByWeek.length / need;
        for (let i = 0; i < need; i++) {
          let idx = Math.floor(i * step);
          while (pickedIndices.has(idx) && idx < sortedByWeek.length - 1) idx++;
          pickedIndices.add(idx);
          chosen.add(sortedByWeek[idx]);
        }
        need = 0;
      }
    }
  }

  for (const w of Array.from(chosen).sort((a, b) => a - b)) {
    quotas.set(w, 1);
  }

  return quotas;
}

interface EnrichedCandidate<T> {
  item: T;
  id: string;
  fingerprint: string;
  week: number;
  skillTag: string;
}

/**
 * Chọn danh sách câu hỏi thông minh cho 1 lượt chơi (áp dụng đồng bộ cho các trò chơi Toán & Tiếng Việt lớp 1).
 * Đảm bảo khử trùng lặp tuyệt đối theo CẢ mã câu hỏi lẫn nội dung thực tế, lấy mẫu không hoàn lại,
 * và ưu tiên câu chưa xuất hiện ở lượt trước nếu ngân hàng còn đủ.
 */
export function sampleSmartVnHk1Session<T extends { id: string }>(
  gameId: string,
  pool: T[],
  options: SmartVnHk1SampleOptions
): T[] {
  const {
    count = 10,
    semester = 'hk1',
    weekFilter,
    weekMap,
    defaultWeek = semester === 'hk2' ? 35 : 18,
    studentId,
    scopeKey,
    recordHistory = true,
    shuffleOptions = true,
  } = options;

  if (!Array.isArray(pool) || pool.length === 0) return [];

  const minAllowedWeek = semester === 'hk2' ? 19 : 1;
  const maxAllowedWeek = semester === 'hk2' ? 35 : 18;

  // 1. Khử trùng theo CẢ mã câu hỏi lẫn nội dung thực tế (không coi khác mã / đảo đáp án là câu khác)
  const seenSourceIds = new Set<string>();
  const seenSourceFps = new Set<string>();
  const candidates: EnrichedCandidate<T>[] = [];
  for (const item of pool) {
    if (!item || !item.id || seenSourceIds.has(item.id)) continue;
    const fingerprint = getQuestionContentFingerprint(gameId, item);
    if (seenSourceFps.has(fingerprint)) continue;
    seenSourceIds.add(item.id);
    seenSourceFps.add(fingerprint);
    const rawW = (item as any).week;
    const week =
      typeof rawW === 'number' && rawW >= minAllowedWeek && rawW <= maxAllowedWeek
        ? rawW
        : weekMap?.get(item.id) ?? defaultWeek;
    const skillTag = extractVnHk1SkillTag(gameId, item, week);
    candidates.push({ item, id: item.id, fingerprint, week, skillTag });
  }

  if (candidates.length === 0) return [];
  const targetCount = Math.min(Math.max(1, Math.floor(count)), candidates.length);

  // 2. Tải lịch sử câu đã xuất hiện (theo cả ID và nội dung) và hồ sơ kiến thức còn yếu của học sinh
  const history = loadSeenState(studentId, gameId, scopeKey);
  const weakness = getVnHk1WeaknessSnapshot(gameId, studentId);

  const validIdSet = new Set(candidates.map((c) => c.id));
  const validFpSet = new Set(candidates.map((c) => c.fingerprint));
  let seenSet = new Set(history.seenIds.filter((id) => validIdSet.has(id)));
  let seenFpSet = new Set(history.seenFingerprints.filter((fp) => validFpSet.has(fp)));
  const lastRoundSet = new Set(history.lastRoundIds.filter((id) => validIdSet.has(id)));
  const lastRoundFpSet = new Set(history.lastRoundFingerprints.filter((fp) => validFpSet.has(fp)));

  // Liên kết ngược từ ID đã thấy -> nội dung đã thấy để ngăn câu trùng nội dung nhưng khác mã được xem là "chưa xuất hiện"
  for (const c of candidates) {
    if (seenSet.has(c.id)) seenFpSet.add(c.fingerprint);
    if (lastRoundSet.has(c.id)) lastRoundFpSet.add(c.fingerprint);
  }

  const isCandidateSeen = (c: EnrichedCandidate<T>) =>
    seenSet.has(c.id) || seenFpSet.has(c.fingerprint);
  const isCandidateInLastRound = (c: EnrichedCandidate<T>) =>
    lastRoundSet.has(c.id) || lastRoundFpSet.has(c.fingerprint);

  // Nếu TOÀN BỘ câu hỏi khác nhau phù hợp trong phạm vi đã xuất hiện hết -> bắt đầu chu kỳ mới (vẫn tránh lặp ngay lượt liền kề)
  const initialUnseenCount = candidates.filter((c) => !isCandidateSeen(c)).length;
  if (initialUnseenCount === 0) {
    seenSet = new Set<string>();
    seenFpSet = new Set<string>();
  }

  // Hàm chấm điểm ưu tiên củng cố kiến thức yếu cho từng câu hỏi ứng viên
  const getWeakReinforcementScore = (c: EnrichedCandidate<T>): number => {
    const skillEntry = weakness.skills[c.skillTag];
    const weekEntry = weakness.weeks[String(c.week)];
    const isExactWrongQ = Boolean(weakness.wrongQuestions[c.id]);

    let score = 0;
    if (skillEntry && skillEntry.score > 0) {
      score += isExactWrongQ ? skillEntry.score * 1.4 : skillEntry.score * 2.5 + 4;
    }
    if (weekEntry && weekEntry.score > 0) {
      score += weekEntry.score * 0.8;
    }
    return score;
  };

  // Xếp hạng ứng viên trong 1 tập (chỉ lấy unseen hoặc chỉ lấy seen)
  const sortCandidatesByPriority = (list: EnrichedCandidate<T>[], isSeenTier: boolean) => {
    const decorated = list.map((c) => ({
      c,
      weakScore: getWeakReinforcementScore(c),
      inLastRound: isCandidateInLastRound(c) ? 1 : 0,
      exactWrong: weakness.wrongQuestions[c.id] ? 1 : 0,
      rand: Math.random(),
    }));

    decorated.sort((a, b) => {
      if (isSeenTier) {
        if (a.inLastRound !== b.inLastRound) return a.inLastRound - b.inLastRound;
        if (Math.abs(b.weakScore - a.weakScore) > 0.01) return b.weakScore - a.weakScore;
        if (b.exactWrong !== a.exactWrong) return b.exactWrong - a.exactWrong;
        return a.rand - b.rand;
      }
      if (Math.abs(b.weakScore - a.weakScore) > 0.01) return b.weakScore - a.weakScore;
      return a.rand - b.rand;
    });

    return decorated.map((d) => d.c);
  };

  const picked: EnrichedCandidate<T>[] = [];
  const pickedIdSet = new Set<string>();
  const pickedFpSet = new Set<string>();

  const isAlreadyPicked = (c: EnrichedCandidate<T>) =>
    pickedIdSet.has(c.id) || pickedFpSet.has(c.fingerprint);

  const addCandidate = (c: EnrichedCandidate<T>) => {
    if (isAlreadyPicked(c) || picked.length >= targetCount) return false;
    pickedIdSet.add(c.id);
    pickedFpSet.add(c.fingerprint);
    picked.push(c);
    return true;
  };

  // Gom nhóm theo tuần
  const byWeek = new Map<number, EnrichedCandidate<T>[]>();
  for (const c of candidates) {
    const arr = byWeek.get(c.week) || [];
    arr.push(c);
    byWeek.set(c.week, arr);
  }
  const availableWeeks = Array.from(byWeek.keys()).sort((a, b) => a - b);

  const isSingleWeekMode =
    weekFilter?.mode === 'single_week' || availableWeeks.length <= 1;

  if (isSingleWeekMode) {
    // === CHẾ ĐỘ LUYỆN TẬP TRONG TUẦN ===
    const unseenList = sortCandidatesByPriority(
      candidates.filter((c) => !isCandidateSeen(c)),
      false
    );
    for (const c of unseenList) {
      if (picked.length >= targetCount) break;
      addCandidate(c);
    }

    if (picked.length < targetCount) {
      const seenList = sortCandidatesByPriority(
        candidates.filter((c) => !isAlreadyPicked(c)),
        true
      );
      for (const c of seenList) {
        if (picked.length >= targetCount) break;
        addCandidate(c);
      }
    }
  } else {
    // === CHẾ ĐỘ ÔN TẬP TỔNG HỢP (nhiều tuần) ===
    const unseenCountByWeek = new Map<number, number>();
    for (const w of availableWeeks) {
      const wItems = byWeek.get(w) || [];
      unseenCountByWeek.set(w, wItems.filter((c) => !isCandidateSeen(c)).length);
    }

    const quotas = computeCumulativeWeekQuotas(availableWeeks, targetCount, {
      weakness,
      weekCoverage: history.weekCoverage,
      unseenCountByWeek,
    });

    const pickedCountByWeek = new Map<number, number>();

    // Bước 1: Lấy đúng theo chỉ tiêu từng tuần từ nhóm CÂU CHƯA XUẤT HIỆN
    for (const [w, qNeed] of quotas.entries()) {
      const wItems = byWeek.get(w) || [];
      const wUnseen = sortCandidatesByPriority(
        wItems.filter((c) => !isCandidateSeen(c) && !isAlreadyPicked(c)),
        false
      );
      let taken = 0;
      for (const c of wUnseen) {
        if (taken >= qNeed || picked.length >= targetCount) break;
        if (addCandidate(c)) {
          taken++;
        }
      }
      pickedCountByWeek.set(w, taken);
    }

    // Bước 2: Nếu còn thiếu suất, ưu tiên lấy thêm CÂU CHƯA XUẤT HIỆN ở các tuần khả dụng khác trong phạm vi
    if (picked.length < targetCount) {
      const remainingUnseenWeeks = [...availableWeeks].sort((a, b) => {
        const wa = weakness.weeks[String(a)]?.score || 0;
        const wb = weakness.weeks[String(b)]?.score || 0;
        if (Math.abs(wb - wa) > 0.01) return wb - wa;
        const pa = pickedCountByWeek.get(a) || 0;
        const pb = pickedCountByWeek.get(b) || 0;
        if (pa !== pb) return pa - pb;
        return b - a;
      });

      let progress = true;
      while (picked.length < targetCount && progress) {
        progress = false;
        for (const w of remainingUnseenWeeks) {
          if (picked.length >= targetCount) break;
          const wItems = byWeek.get(w) || [];
          const nextUnseen = sortCandidatesByPriority(
            wItems.filter((c) => !isCandidateSeen(c) && !isAlreadyPicked(c)),
            false
          )[0];
          if (nextUnseen && addCandidate(nextUnseen)) {
            pickedCountByWeek.set(w, (pickedCountByWeek.get(w) || 0) + 1);
            progress = true;
          }
        }
      }
    }

    // Bước 3: CHỈ dùng lại câu cũ khi toàn bộ câu chưa xuất hiện trên các tuần phù hợp đã khai thác hết
    if (picked.length < targetCount) {
      for (const [w, qNeed] of quotas.entries()) {
        if (picked.length >= targetCount) break;
        const already = pickedCountByWeek.get(w) || 0;
        const deficit = qNeed - already;
        if (deficit <= 0) continue;
        const wItems = byWeek.get(w) || [];
        const wSeen = sortCandidatesByPriority(
          wItems.filter((c) => !isAlreadyPicked(c)),
          true
        );
        let taken = 0;
        for (const c of wSeen) {
          if (taken >= deficit || picked.length >= targetCount) break;
          if (addCandidate(c)) {
            taken++;
          }
        }
        pickedCountByWeek.set(w, already + taken);
      }

      if (picked.length < targetCount) {
        const fallbackSeen = sortCandidatesByPriority(
          candidates.filter((c) => !isAlreadyPicked(c)),
          true
        );
        for (const c of fallbackSeen) {
          if (picked.length >= targetCount) break;
          addCandidate(c);
        }
      }
    }
  }

  // 3. Đảo thứ tự câu hỏi trong lượt chơi (tránh trùng câu mở đầu theo cả ID và nội dung với lượt liền trước)
  let orderedPicked = shuffleArray(picked);
  if (
    orderedPicked.length >= 2 &&
    ((history.lastFirstId && orderedPicked[0].id === history.lastFirstId) ||
      (history.lastFirstFingerprint && orderedPicked[0].fingerprint === history.lastFirstFingerprint))
  ) {
    const swapIdx = orderedPicked.findIndex(
      (c) =>
        c.id !== history.lastFirstId &&
        c.fingerprint !== history.lastFirstFingerprint
    );
    if (swapIdx > 0) {
      [orderedPicked[0], orderedPicked[swapIdx]] = [orderedPicked[swapIdx], orderedPicked[0]];
    }
  }

  // 4. Đảo vị trí phương án trả lời an toàn (không sửa đổi dữ liệu gốc)
  const finalItems = orderedPicked.map((c) =>
    shuffleOptions ? shuffleQuestionOptionsForGame(gameId, c.item as any) : ({ ...c.item } as any)
  ) as T[];

  // 5. Cập nhật lịch sử câu đã xuất hiện (cả ID và nội dung) & vòng luân phiên tuần học
  if (recordHistory && orderedPicked.length > 0) {
    const nextRoundCount = history.roundCount + 1;
    const pickedIds = orderedPicked.map((c) => c.id);
    const pickedFps = orderedPicked.map((c) => c.fingerprint);
    const mergedSeenIds = new Set<string>([...seenSet, ...pickedIds]);
    const mergedSeenFps = new Set<string>([...seenFpSet, ...pickedFps]);

    // Nếu sau lượt này đã khai thác hết toàn bộ câu hỏi khác nhau trong ngân hàng phù hợp, reset ở lượt sau
    const cycleComplete = mergedSeenFps.size >= candidates.length;
    const nextSeenList = cycleComplete ? [] : Array.from(mergedSeenIds);
    const nextSeenFpList = cycleComplete ? [] : Array.from(mergedSeenFps);

    const nextCoverage: Record<string, { count: number; lastRound: number }> = {
      ...history.weekCoverage,
    };
    const weeksCoveredThisRound = new Set(orderedPicked.map((c) => c.week));
    for (const w of weeksCoveredThisRound) {
      const k = String(w);
      const prev = nextCoverage[k] || { count: 0, lastRound: 0 };
      nextCoverage[k] = {
        count: prev.count + 1,
        lastRound: nextRoundCount,
      };
    }

    saveSeenState(studentId, gameId, scopeKey, {
      seenIds: nextSeenList,
      seenFingerprints: nextSeenFpList,
      lastRoundIds: pickedIds,
      lastRoundFingerprints: pickedFps,
      lastFirstId: pickedIds[0] || null,
      lastFirstFingerprint: pickedFps[0] || null,
      roundCount: nextRoundCount,
      weekCoverage: nextCoverage,
    });
  }

  return finalItems;
}

// ==================== COMPACT FIRESTORE ADAPTIVE STATE SYNC ====================

let adaptiveSyncTimer: ReturnType<typeof setTimeout> | null = null;

/**
 * Exports a compact, size-bounded snapshot of a student's seen question history and skill weaknesses
 * (strictly bounded to <= 60 scopes & <= 60 games to stay lightweight on Spark free tier).
 */
export function exportCompactAdaptiveState(studentId: string): {
  seenByScope: Record<string, string[]>;
  weaknessByGame: Record<string, Record<string, number>>;
} {
  const seenByScope: Record<string, string[]> = {};
  const weaknessByGame: Record<string, Record<string, number>> = {};

  try {
    if (typeof localStorage === 'undefined' || !studentId) {
      return { seenByScope, weaknessByGame };
    }
    const normStu = normalizeStudentKey(studentId);
    const seenPrefix = `${SMART_STATE_PREFIX}seen_${normStu}_`;
    const weakPrefix = `${SMART_STATE_PREFIX}weak_${normStu}_`;

    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (!key) continue;

      if (key.startsWith(seenPrefix) && Object.keys(seenByScope).length < 60) {
        const suffix = key.slice(seenPrefix.length).slice(0, 80);
        try {
          const parsed = JSON.parse(localStorage.getItem(key) || '{}');
          if (Array.isArray(parsed.seenIds) && parsed.seenIds.length > 0) {
            seenByScope[suffix] = parsed.seenIds
              .filter((x: unknown): x is string => typeof x === 'string')
              .slice(-40);
          }
        } catch {}
      } else if (key.startsWith(weakPrefix) && Object.keys(weaknessByGame).length < 60) {
        const gameId = key.slice(weakPrefix.length).slice(0, 60);
        try {
          const parsed = JSON.parse(localStorage.getItem(key) || '{}');
          const compactSkills: Record<string, number> = {};
          if (parsed.skills && typeof parsed.skills === 'object') {
            Object.entries(parsed.skills)
              .slice(0, 20)
              .forEach(([tag, entry]: [string, any]) => {
                const score = Math.round(Number(entry?.score || 0));
                if (score > 0) compactSkills[`s:${tag.slice(0, 56)}`] = Math.min(100, score);
              });
          }
          if (parsed.weeks && typeof parsed.weeks === 'object') {
            Object.entries(parsed.weeks)
              .slice(0, 10)
              .forEach(([wKey, entry]: [string, any]) => {
                const score = Math.round(Number(entry?.score || 0));
                if (score > 0) compactSkills[`w:${wKey.slice(0, 10)}`] = Math.min(100, score);
              });
          }
          if (Object.keys(compactSkills).length > 0) {
            weaknessByGame[gameId] = compactSkills;
          }
        } catch {}
      }
    }
  } catch {}

  return { seenByScope, weaknessByGame };
}

/**
 * Hydrates local adaptive learning keys from Firestore without erasing fresher local entries.
 */
export function hydrateCompactAdaptiveState(
  studentId: string,
  cloudDoc: StudentAdaptiveCloudDoc | null
): void {
  if (!studentId || !cloudDoc || typeof localStorage === 'undefined') return;
  try {
    const normStu = normalizeStudentKey(studentId);
    const seenPrefix = `${SMART_STATE_PREFIX}seen_${normStu}_`;
    const weakPrefix = `${SMART_STATE_PREFIX}weak_${normStu}_`;
    const now = Date.now();

    Object.entries(cloudDoc.seenByScope || {}).forEach(([suffix, cloudIds]) => {
      if (!Array.isArray(cloudIds) || cloudIds.length === 0) return;
      const fullKey = `${seenPrefix}${suffix}`;
      try {
        const existingRaw = localStorage.getItem(fullKey);
        const existing = existingRaw ? JSON.parse(existingRaw) : null;
        const mergedSeen = Array.from(
          new Set([
            ...(Array.isArray(existing?.seenIds) ? existing.seenIds : []),
            ...cloudIds.filter((x): x is string => typeof x === 'string'),
          ])
        ).slice(-60);
        localStorage.setItem(
          fullKey,
          JSON.stringify({
            seenIds: mergedSeen,
            lastRoundIds: Array.isArray(existing?.lastRoundIds) ? existing.lastRoundIds : cloudIds.slice(-10),
            lastFirstId: existing?.lastFirstId ?? cloudIds[0] ?? null,
            roundCount: Number(existing?.roundCount || 1),
            weekCoverage:
              existing?.weekCoverage && typeof existing.weekCoverage === 'object'
                ? existing.weekCoverage
                : {},
          })
        );
      } catch {}
    });

    Object.entries(cloudDoc.weaknessByGame || {}).forEach(([gameId, compactBucket]) => {
      if (!compactBucket || typeof compactBucket !== 'object') return;
      const fullKey = `${weakPrefix}${gameId}`;
      try {
        const existing = getVnHk1WeaknessSnapshot(gameId, studentId);
        Object.entries(compactBucket).forEach(([k, val]) => {
          const score = Number(val || 0);
          if (score <= 0) return;
          if (k.startsWith('s:')) {
            const tag = k.slice(2);
            if (!existing.skills[tag] || existing.skills[tag].score < score) {
              existing.skills[tag] = {
                score,
                wrongCount: Math.max(1, existing.skills[tag]?.wrongCount || 1),
                lastWrongAt: existing.skills[tag]?.lastWrongAt || now,
                wrongQuestionIds: existing.skills[tag]?.wrongQuestionIds || [],
                week: existing.skills[tag]?.week || 1,
              };
            }
          } else if (k.startsWith('w:')) {
            const wKey = k.slice(2);
            if (!existing.weeks[wKey] || existing.weeks[wKey].score < score) {
              existing.weeks[wKey] = {
                score,
                wrongCount: Math.max(1, existing.weeks[wKey]?.wrongCount || 1),
                lastWrongAt: existing.weeks[wKey]?.lastWrongAt || now,
              };
            }
          }
        });
        localStorage.setItem(fullKey, JSON.stringify(existing));
      } catch {}
    });
  } catch {}
}

export function scheduleCloudAdaptiveSync(studentId: string): void {
  if (!studentId || !isFirebaseStudentSignedIn()) return;
  const authUid = getCurrentStudentAuthUid();
  if (!authUid) return;

  if (adaptiveSyncTimer) clearTimeout(adaptiveSyncTimer);
  adaptiveSyncTimer = setTimeout(() => {
    const uid = getCurrentStudentAuthUid();
    if (!uid || !isFirebaseStudentSignedIn()) return;
    const { seenByScope, weaknessByGame } = exportCompactAdaptiveState(studentId);
    if (Object.keys(seenByScope).length === 0 && Object.keys(weaknessByGame).length === 0) return;
    saveStudentAdaptiveToFirestore(uid, studentId, seenByScope, weaknessByGame).catch(() => {});
  }, 4000);
}

export async function syncStudentAdaptiveFromCloud(
  authUid: string,
  studentId: string
): Promise<void> {
  if (!authUid || !studentId) return;
  try {
    const cloudDoc = await fetchStudentAdaptiveFromFirestore(authUid);
    if (cloudDoc) {
      hydrateCompactAdaptiveState(studentId, cloudDoc);
    }
  } catch {
    // Offline or first login without adaptive state yet
  }
}

