/**
 * Unified Question Content Fingerprinting, Deduplication & Non-Repeating Sampling Engine
 * Applies uniformly across all 52 Grade 1 games (25 Math + 27 Vietnamese), both HK I & HK II,
 * and all play modes: Self-study, Weekly practice, Cumulative review, and Teacher assignments.
 *
 * Core guarantees:
 * 1. Deduplicates by BOTH question ID AND normalized real content fingerprint.
 * 2. Invariant to question ID differences and option ordering (shuffling options NEVER creates a new fingerprint).
 * 3. Sampling without replacement (Fisher-Yates): NEVER repeats questions to pad count and NEVER pulls unlearned weeks/semesters.
 * 4. Prioritizes unseen questions (by both ID and content fingerprint) on new rounds and assignment retries when pool allows.
 */

import { Semester, WeekFilterConfig } from '../types';
import { extractAssignmentWeekScopeLabel } from './weekFilter';

/**
 * Normalizes Vietnamese/Unicode text for content-level deduplication.
 * Preserves Vietnamese diacritics and math operators (+, -, =, <, >) while stripping
 * decorative quotes/punctuation and normalizing case & whitespace.
 */
export function normalizeQuestionText(value: unknown): string {
  if (value === null || value === undefined) return '';
  return String(value)
    .normalize('NFC')
    .toLowerCase()
    .replace(/[“”‘’"'`«»]/g, '')
    .replace(/[.,!?:;…()[\]{}–—_]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeNumber(value: unknown): string {
  if (typeof value === 'number' && Number.isFinite(value)) return String(value);
  const parsed = Number(value);
  if (value !== '' && value !== null && value !== undefined && Number.isFinite(parsed)) {
    return String(parsed);
  }
  return normalizeQuestionText(value);
}

function normalizeOptionLabel(opt: unknown): string {
  if (opt && typeof opt === 'object') {
    const o = opt as Record<string, unknown>;
    return normalizeQuestionText(o.label ?? o.text ?? o.name ?? o.value ?? '');
  }
  return normalizeQuestionText(opt);
}

function normalizeSortedList(values: unknown): string {
  if (!Array.isArray(values)) return '';
  return values.map(normalizeOptionLabel).filter(Boolean).sort().join('||');
}

function resolveCorrectOptionByIndex(raw: Record<string, unknown>, fallbackAnswer: unknown): string {
  if (Array.isArray(raw.options) && typeof raw.correctIndex === 'number') {
    const picked = raw.options[raw.correctIndex];
    if (picked !== undefined) return normalizeOptionLabel(picked);
  }
  return normalizeQuestionText(fallbackAnswer);
}

function inferDemSoItemType(raw: Record<string, unknown>, outer: Record<string, unknown>): string {
  const direct = normalizeQuestionText(raw.itemType ?? outer.itemType);
  if (direct) return direct;
  const emoji = String(raw.imageEmoji ?? outer.imageEmoji ?? '');
  if (emoji.includes('🍓')) return 'strawberry';
  if (emoji.includes('🥕')) return 'carrot';
  if (emoji.includes('🌻') || emoji.includes('🌸')) return 'flower';
  if (emoji.includes('⭐')) return 'star';
  if (emoji.includes('🍎')) return 'apple';
  if (emoji.includes('🐝')) return 'bee';
  return normalizeQuestionText(emoji) || 'bee';
}

/**
 * Computes a deterministic, option-order-invariant, ID-independent content fingerprint
 * for any question in any of the 52 games. Works identically on both StandardBankQuestion
 * wrappers (with or without `.data`) and raw rich game question objects.
 */
export function getQuestionContentFingerprint(gameId: string, question: unknown): string {
  if (!question || typeof question !== 'object') return `${gameId}:empty`;

  const outer = question as Record<string, unknown>;
  const hasRichData = Boolean(outer.data && typeof outer.data === 'object');
  const d = (hasRichData ? outer.data : outer) as Record<string, unknown>;

  const promptNorm = normalizeQuestionText(d.prompt ?? outer.prompt);
  const ansNorm = normalizeQuestionText(d.correctAnswer ?? outer.correctAnswer);

  // If a custom/standard question lacks rich game fields, fingerprint by prompt + answer + sorted options
  const standardFallback = () => {
    const opts = Array.isArray(outer.options)
      ? normalizeSortedList(outer.options)
      : Array.isArray(d.options)
      ? normalizeSortedList(d.options)
      : '';
    return `${gameId}:std|${promptNorm}|${ansNorm}|${opts}`;
  };

  switch (gameId) {
    // ==================== 25 MATH GAMES ====================
    case 'math-1': {
      const count = d.count ?? outer.itemCount ?? outer.correctAnswer;
      const itemType = inferDemSoItemType(d, outer);
      if (count === undefined || count === null || count === '') return standardFallback();
      return `math-1|${normalizeNumber(count)}|${itemType}`;
    }

    case 'math-2': {
      if (Array.isArray(d.sequence)) {
        const seq = d.sequence.map((x) => (x === null || x === undefined ? '?' : normalizeNumber(x))).join(',');
        return `math-2|${seq}|${normalizeNumber(d.missingIndex)}|${ansNorm}`;
      }
      return standardFallback();
    }

    case 'math-3': {
      if (Array.isArray(d.groups) && d.groups.length === 3) {
        const sig = d.groups
          .map((g: any) => `${normalizeNumber(g?.count)}:${normalizeQuestionText(g?.emoji)}`)
          .sort()
          .join('|');
        return `math-3-groups|${sig}`;
      }
      if (d.count !== undefined || d.itemsEmoji !== undefined) {
        return `math-3|${normalizeNumber(d.count)}|${normalizeQuestionText(d.itemsEmoji)}|${normalizeQuestionText(d.label)}|${promptNorm}`;
      }
      return standardFallback();
    }

    case 'math-4': {
      if (d.leftCount !== undefined && d.rightCount !== undefined) {
        return `math-4|${normalizeQuestionText(d.questionType)}|${normalizeNumber(d.leftCount)}|${normalizeQuestionText(d.leftItem ?? d.leftEmoji)}|${normalizeNumber(d.rightCount)}|${normalizeQuestionText(d.rightItem ?? d.rightEmoji)}|${normalizeQuestionText(d.correctSymbol ?? outer.correctAnswer)}`;
      }
      return standardFallback();
    }

    case 'math-5': {
      if (d.numA !== undefined && d.numB !== undefined) {
        return `math-5|${normalizeNumber(d.numA)}|${normalizeNumber(d.numB)}|${normalizeQuestionText(d.correctSymbol ?? outer.correctAnswer)}`;
      }
      return standardFallback();
    }

    case 'math-6': {
      if (Array.isArray(d.correctOrder) || Array.isArray(d.numbers)) {
        const ord = Array.isArray(d.correctOrder)
          ? d.correctOrder.map(normalizeNumber).join(',')
          : '';
        const nums = Array.isArray(d.numbers)
          ? d.numbers.map(normalizeNumber).sort().join(',')
          : '';
        return `math-6|${normalizeQuestionText(d.orderType)}|${ord}|${nums}`;
      }
      return standardFallback();
    }

    case 'math-7': {
      if (d.numA !== undefined && d.numB !== undefined) {
        return `math-7|${normalizeNumber(d.numA)}+${normalizeNumber(d.numB)}=${normalizeNumber(d.result ?? outer.correctAnswer)}`;
      }
      return standardFallback();
    }

    case 'math-8': {
      if (d.numA !== undefined && d.numB !== undefined) {
        return `math-8|${normalizeNumber(d.numA)}-${normalizeNumber(d.numB)}=${normalizeNumber(d.result ?? outer.correctAnswer)}`;
      }
      return standardFallback();
    }

    case 'math-9': {
      if (d.story !== undefined || d.correctEquation !== undefined) {
        return `math-9|${normalizeQuestionText(d.story)}|${normalizeQuestionText(d.correctEquation ?? outer.correctAnswer)}`;
      }
      return standardFallback();
    }

    case 'math-10': {
      if (d.targetShape !== undefined) {
        const correctLabel = resolveCorrectOptionByIndex(d, outer.correctAnswer);
        return `math-10|${normalizeQuestionText(d.targetShape)}|${correctLabel}`;
      }
      return standardFallback();
    }

    case 'math-11': {
      if (d.story !== undefined || d.question !== undefined) {
        return `math-11|${normalizeQuestionText(d.story)}|${normalizeQuestionText(d.question)}|${ansNorm}`;
      }
      return standardFallback();
    }

    case 'math-12':
      return `math-12|${promptNorm}|${ansNorm}`;

    case 'math-13': {
      if (d.number !== undefined) {
        return `math-13|${normalizeNumber(d.number)}|${normalizeNumber(d.tens)}|${normalizeNumber(d.units)}`;
      }
      return standardFallback();
    }

    case 'math-14':
      return `math-14|${promptNorm}|${ansNorm}`;

    case 'math-15': {
      if (d.targetShapeName !== undefined || typeof d.correctIndex === 'number') {
        const correctLabel = resolveCorrectOptionByIndex(d, outer.correctAnswer);
        return `math-15|${normalizeQuestionText(d.targetShapeName)}|${promptNorm}|${correctLabel}`;
      }
      return `math-15|${promptNorm}|${ansNorm}`;
    }

    case 'math-16': {
      if (d.itemName !== undefined || d.lengthCm !== undefined) {
        return `math-16|${normalizeQuestionText(d.itemName)}|${normalizeNumber(d.lengthCm)}|${promptNorm}`;
      }
      return standardFallback();
    }

    case 'math-17': {
      if (d.hour !== undefined) {
        return `math-17|${normalizeNumber(d.hour)}|${promptNorm}|${ansNorm}`;
      }
      return standardFallback();
    }

    case 'math-18':
      return `math-18|${promptNorm}|${ansNorm}`;

    case 'math-19': {
      if (d.situation !== undefined) {
        return `math-19|${normalizeQuestionText(d.situation)}|${promptNorm}|${ansNorm}`;
      }
      return standardFallback();
    }

    case 'math-20': {
      if (d.kind !== undefined || d.itemA !== undefined) {
        return `math-20|${normalizeQuestionText(d.kind)}|${normalizeQuestionText(d.itemA)}|${normalizeNumber(d.priceA)}|${normalizeQuestionText(d.itemB)}|${normalizeNumber(d.priceB)}|${normalizeNumber(d.total)}|${promptNorm}`;
      }
      return standardFallback();
    }

    case 'math-21': {
      if (d.displayHour !== undefined || d.answerHour !== undefined) {
        return `math-21|${normalizeQuestionText(d.kind)}|${normalizeNumber(d.displayHour)}|${normalizeQuestionText(d.activityLabel)}|${normalizeQuestionText(d.timeOfDay)}|${normalizeNumber(d.answerHour)}`;
      }
      return standardFallback();
    }

    case 'math-22': {
      if (d.startCount !== undefined && d.changeCount !== undefined) {
        return `math-22|${normalizeQuestionText(d.operation)}|${normalizeNumber(d.startCount)}|${normalizeNumber(d.changeCount)}|${normalizeNumber(d.answer)}|${normalizeQuestionText(d.itemName)}|${normalizeQuestionText(d.actorA)}|${normalizeQuestionText(d.actorB)}`;
      }
      return standardFallback();
    }

    case 'math-23': {
      if (Array.isArray(d.objects)) {
        const objs = d.objects
          .map((o: any) => `${normalizeQuestionText(o?.name)}:${normalizeNumber(o?.lengthCm)}`)
          .sort()
          .join(',');
        return `math-23|${normalizeQuestionText(d.mode)}|${objs}|${normalizeNumber(d.answerCm)}|${promptNorm}`;
      }
      return standardFallback();
    }

    case 'math-24': {
      if (d.visualKey !== undefined || d.objectLabel !== undefined) {
        return `math-24|${normalizeQuestionText(d.kind)}|${normalizeQuestionText(d.visualKey)}|${normalizeQuestionText(d.objectLabel)}|${promptNorm}|${ansNorm}`;
      }
      return standardFallback();
    }

    case 'math-25': {
      if (d.todayDay !== undefined) {
        return `math-25|${normalizeQuestionText(d.todayDay)}|${promptNorm}|${ansNorm}`;
      }
      return standardFallback();
    }

    // ==================== 27 VIETNAMESE GAMES ====================
    case 'tv-1': {
      const letter = normalizeQuestionText(d.targetLetter ?? outer.correctAnswer);
      if (letter) return `tv-1|${letter}`;
      return standardFallback();
    }

    case 'tv-2': {
      const target = normalizeQuestionText(d.correctLetter ?? outer.correctAnswer);
      const spoken = normalizeQuestionText(d.soundToSpeak);
      if (target || spoken) {
        return `tv-2|${spoken}|${target}|${Boolean(d.isWordOrRhymeMode)}`;
      }
      return standardFallback();
    }

    case 'tv-3': {
      if (d.itemName !== undefined || d.correctLetter !== undefined) {
        return `tv-3|${normalizeQuestionText(d.matchMode)}|${normalizeQuestionText(d.itemName)}|${normalizeQuestionText(d.correctLetter ?? outer.correctAnswer)}`;
      }
      return standardFallback();
    }

    case 'tv-4': {
      if (d.resultWord !== undefined || d.rhyme !== undefined) {
        return `tv-4|${normalizeQuestionText(d.resultWord ?? outer.correctAnswer)}|${normalizeQuestionText(d.initialSound)}|${normalizeQuestionText(d.rhyme)}|${normalizeQuestionText(d.tone)}`;
      }
      return standardFallback();
    }

    case 'tv-5': {
      if (d.incompleteWord !== undefined || d.correctRhyme !== undefined) {
        return `tv-5|${normalizeQuestionText(d.incompleteWord)}|${normalizeQuestionText(d.correctRhyme ?? outer.correctAnswer)}|${normalizeQuestionText(d.meaning)}`;
      }
      return standardFallback();
    }

    case 'tv-6': {
      if (d.targetRhyme !== undefined) {
        return `tv-6|${normalizeQuestionText(d.targetRhyme)}|${ansNorm}`;
      }
      return standardFallback();
    }

    case 'tv-7': {
      if (d.baseWord !== undefined) {
        return `tv-7|${normalizeQuestionText(d.baseWord)}|${ansNorm}`;
      }
      return standardFallback();
    }

    case 'tv-8': {
      if (d.result !== undefined || d.firstSound !== undefined) {
        return `tv-8|${normalizeQuestionText(d.firstSound)}|${normalizeQuestionText(d.rhyme)}|${normalizeQuestionText(d.tone)}|${normalizeQuestionText(d.result ?? outer.correctAnswer)}`;
      }
      return standardFallback();
    }

    case 'tv-9': {
      if (d.correctWord !== undefined || d.wrongWord !== undefined) {
        return `tv-9|${normalizeQuestionText(d.correctWord ?? outer.correctAnswer)}|${normalizeQuestionText(d.wrongWord)}`;
      }
      return standardFallback();
    }

    case 'tv-10': {
      if (d.correctWord !== undefined) {
        const sylls = normalizeSortedList(d.syllables);
        return `tv-10|${normalizeQuestionText(d.correctWord)}|${sylls}`;
      }
      return standardFallback();
    }

    case 'tv-11': {
      if (d.clue !== undefined) {
        return `tv-11|${normalizeQuestionText(d.clue)}|${ansNorm}`;
      }
      return standardFallback();
    }

    case 'tv-12':
      return `tv-12|${promptNorm}|${ansNorm}|${normalizeQuestionText(d.imageEmoji ?? outer.imageEmoji)}`;

    case 'tv-13': {
      if (d.incompleteSentence !== undefined || d.correctWord !== undefined) {
        return `tv-13|${normalizeQuestionText(d.incompleteSentence)}|${normalizeQuestionText(d.correctWord ?? outer.correctAnswer)}`;
      }
      return standardFallback();
    }

    case 'tv-14': {
      if (d.correctSentence !== undefined) {
        return `tv-14|${normalizeQuestionText(d.correctSentence)}`;
      }
      return standardFallback();
    }

    case 'tv-15': {
      if (d.sentence !== undefined) {
        return `tv-15|${normalizeQuestionText(d.sentence)}|${promptNorm}|${ansNorm}`;
      }
      return standardFallback();
    }

    case 'tv-16':
      return `tv-16|${promptNorm}|${ansNorm}`;

    case 'tv-17': {
      if (d.passageText !== undefined || d.questionText !== undefined) {
        return `tv-17|${normalizeQuestionText(d.passageText)}|${normalizeQuestionText(d.questionText)}|${ansNorm}`;
      }
      return standardFallback();
    }

    case 'tv-18': {
      if (d.audioText !== undefined || d.question !== undefined) {
        return `tv-18|${normalizeQuestionText(d.audioText)}|${normalizeQuestionText(d.question)}|${ansNorm}`;
      }
      return standardFallback();
    }

    case 'tv-19': {
      if (d.title !== undefined || Array.isArray(d.steps)) {
        const steps = Array.isArray(d.steps) ? d.steps.map(normalizeQuestionText).join('|') : '';
        return `tv-19|${normalizeQuestionText(d.title)}|${steps}|${promptNorm}|${ansNorm}`;
      }
      return standardFallback();
    }

    case 'tv-20': {
      if (d.receiver !== undefined) {
        return `tv-20|${normalizeQuestionText(d.receiver)}|${promptNorm}|${ansNorm}`;
      }
      return standardFallback();
    }

    case 'tv-21': {
      if (d.sceneCaption !== undefined) {
        return `tv-21|${normalizeQuestionText(d.sceneCaption)}|${promptNorm}|${ansNorm}`;
      }
      return standardFallback();
    }

    case 'tv-22': {
      if (d.fullSentence !== undefined || d.sentenceBefore !== undefined) {
        return `tv-22|${normalizeQuestionText(d.fullSentence)}|${normalizeQuestionText(d.sentenceBefore)}|${normalizeQuestionText(d.sentenceAfter)}|${ansNorm}`;
      }
      return standardFallback();
    }

    case 'tv-23': {
      if (d.completedPhrase !== undefined || d.incompleteSyllable !== undefined) {
        return `tv-23|${normalizeQuestionText(d.contextPrefix)}|${normalizeQuestionText(d.incompleteSyllable)}|${normalizeQuestionText(d.completedPhrase)}|${ansNorm}`;
      }
      return standardFallback();
    }

    case 'tv-24': {
      if (d.correctSentence !== undefined) {
        return `tv-24|${normalizeQuestionText(d.correctSentence)}`;
      }
      return standardFallback();
    }

    case 'tv-25': {
      if (d.audioText !== undefined) {
        return `tv-25|${normalizeQuestionText(d.kind)}|${normalizeQuestionText(d.audioText)}|${ansNorm}`;
      }
      return standardFallback();
    }

    case 'tv-26': {
      if (Array.isArray(d.pairs)) {
        const pairsKey = d.pairs
          .map((p: any) => `${normalizeQuestionText(p?.word)}:${normalizeQuestionText(p?.emoji)}`)
          .sort()
          .join('|');
        return `tv-26|${pairsKey}`;
      }
      return standardFallback();
    }

    case 'tv-27': {
      if (d.sceneTitle !== undefined) {
        return `tv-27|${normalizeQuestionText(d.sceneTitle)}|${promptNorm}|${ansNorm}`;
      }
      return standardFallback();
    }

    default:
      return standardFallback();
  }
}

/**
 * Unbiased Fisher-Yates shuffle returning a new array.
 */
export function fisherYatesShuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Deduplicates a list of questions by BOTH ID and normalized content fingerprint.
 * Optionally prefers items carrying rich `.data` payload when a duplicate pair contains
 * one item with `.data` and one without.
 */
export function dedupeQuestionsByIdAndContent<T extends { id?: string; data?: unknown }>(
  gameId: string,
  items: T[],
  options: { preferRichData?: boolean } = {}
): T[] {
  if (!Array.isArray(items) || items.length === 0) return [];
  const { preferRichData = true } = options;

  const seenIds = new Set<string>();
  const fpToIndex = new Map<string, number>();
  const result: T[] = [];

  for (const item of items) {
    if (!item || typeof item !== 'object') continue;
    const id = typeof item.id === 'string' ? item.id : '';
    if (id && seenIds.has(id)) continue;

    const fp = getQuestionContentFingerprint(gameId, item);
    const existingIdx = fpToIndex.get(fp);
    if (existingIdx !== undefined) {
      if (preferRichData) {
        const existing = result[existingIdx];
        const existingHasData = Boolean(existing && existing.data && typeof existing.data === 'object');
        const nextHasData = Boolean(item.data && typeof item.data === 'object');
        if (!existingHasData && nextHasData) {
          result[existingIdx] = item;
          if (id) seenIds.add(id);
        }
      }
      continue;
    }

    if (id) seenIds.add(id);
    fpToIndex.set(fp, result.length);
    result.push(item);
  }

  return result;
}

/**
 * Parses a `[Phạm vi: ...]` prefix stored inside `assignment.instructions` back into
 * its exact Semester and WeekFilterConfig so assignment deduplication and retry freshness
 * NEVER escape the teacher's selected week or semester scope.
 */
export function parseAssignmentScopeFromInstructions(
  instructions?: string | null
): { semester?: Semester; weekFilter?: WeekFilterConfig } {
  const label = extractAssignmentWeekScopeLabel(instructions);
  if (!label) return {};

  const norm = label.normalize('NFC').toLowerCase();
  const inferredSemester: Semester | undefined = norm.includes('học kì ii')
    ? 'hk2'
    : norm.includes('học kì i')
    ? 'hk1'
    : undefined;

  // Match range: "Tuần A–B" or "Tuần A - B"
  const rangeMatch = label.match(/tuần\s*(\d+)\s*[–\-]\s*(\d+)/i);
  if (rangeMatch) {
    const startWeek = parseInt(rangeMatch[1], 10);
    const endWeek = parseInt(rangeMatch[2], 10);
    const sem: Semester = inferredSemester || (endWeek >= 19 ? 'hk2' : 'hk1');
    if (norm.includes('toàn học kì')) {
      return { semester: sem, weekFilter: { mode: 'all_semester', completedWeek: endWeek } };
    }
    if (norm.includes('hai tuần gần nhất')) {
      return { semester: sem, weekFilter: { mode: 'last_two_weeks', completedWeek: endWeek } };
    }
    if (startWeek === (sem === 'hk2' ? 19 : 1)) {
      return { semester: sem, weekFilter: { mode: 'cumulative_to_week', completedWeek: endWeek } };
    }
    return { semester: sem, weekFilter: { mode: 'cumulative_to_week', completedWeek: endWeek } };
  }

  // Match single week: "Tuần W"
  const singleMatch = label.match(/tuần\s*(\d+)/i);
  if (singleMatch) {
    const w = parseInt(singleMatch[1], 10);
    const sem: Semester = inferredSemester || (w >= 19 ? 'hk2' : 'hk1');
    return {
      semester: sem,
      weekFilter: { mode: 'single_week', completedWeek: w },
    };
  }

  return inferredSemester ? { semester: inferredSemester } : {};
}

// ==================== ASSIGNMENT RETRY RECENT HISTORY ====================

const ASSIGN_RECENT_PREFIX = 'ong_vang_assign_recent_v1_';

interface AssignmentRecentState {
  seenIds: string[];
  seenFingerprints: string[];
  lastRoundIds: string[];
  lastRoundFingerprints: string[];
}

function getAssignRecentStorageKey(studentId: string | null | undefined, assignmentId: string): string {
  const safeStudent = (studentId || 'guest').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 48) || 'guest';
  const safeAssign = (assignmentId || 'default').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64) || 'default';
  return `${ASSIGN_RECENT_PREFIX}${safeStudent}_${safeAssign}`;
}

export function loadAssignmentRecentState(
  studentId: string | null | undefined,
  assignmentId: string
): AssignmentRecentState {
  const empty: AssignmentRecentState = {
    seenIds: [],
    seenFingerprints: [],
    lastRoundIds: [],
    lastRoundFingerprints: [],
  };
  try {
    if (typeof localStorage === 'undefined' || !assignmentId) return empty;
    const raw = localStorage.getItem(getAssignRecentStorageKey(studentId, assignmentId));
    if (!raw) return empty;
    const parsed = JSON.parse(raw);
    return {
      seenIds: Array.isArray(parsed.seenIds) ? parsed.seenIds.filter((x: unknown): x is string => typeof x === 'string') : [],
      seenFingerprints: Array.isArray(parsed.seenFingerprints)
        ? parsed.seenFingerprints.filter((x: unknown): x is string => typeof x === 'string')
        : [],
      lastRoundIds: Array.isArray(parsed.lastRoundIds)
        ? parsed.lastRoundIds.filter((x: unknown): x is string => typeof x === 'string')
        : [],
      lastRoundFingerprints: Array.isArray(parsed.lastRoundFingerprints)
        ? parsed.lastRoundFingerprints.filter((x: unknown): x is string => typeof x === 'string')
        : [],
    };
  } catch {
    return empty;
  }
}

export function saveAssignmentRecentState(
  studentId: string | null | undefined,
  assignmentId: string,
  pickedIds: string[],
  pickedFingerprints: string[],
  uniquePoolSize: number
): void {
  try {
    if (typeof localStorage === 'undefined' || !assignmentId || pickedIds.length === 0) return;
    const prev = loadAssignmentRecentState(studentId, assignmentId);
    const mergedIds = Array.from(new Set([...prev.seenIds, ...pickedIds]));
    const mergedFps = Array.from(new Set([...prev.seenFingerprints, ...pickedFingerprints]));

    // Reset full cycle once all unique questions in scope have been seen, while keeping lastRound to avoid back-to-back repeats
    const cycleComplete = mergedFps.length >= uniquePoolSize;
    const nextState: AssignmentRecentState = {
      seenIds: cycleComplete ? pickedIds : mergedIds.slice(-120),
      seenFingerprints: cycleComplete ? pickedFingerprints : mergedFps.slice(-120),
      lastRoundIds: pickedIds,
      lastRoundFingerprints: pickedFingerprints,
    };
    localStorage.setItem(getAssignRecentStorageKey(studentId, assignmentId), JSON.stringify(nextState));
  } catch {
    // Ignore storage quota / SSR errors
  }
}
