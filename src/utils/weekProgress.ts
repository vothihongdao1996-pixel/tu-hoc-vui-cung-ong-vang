/**
 * Student Per-Week & Per-Practice-Mode Completion Tracker (Option 1 — Zero firestore.rules changes)
 *
 * Principles:
 * - Tracks completion strictly per (student, gameId, semester, practiceMode, week).
 * - Distinguishes 'single_week' ("Luyện tập trong tuần") vs 'cumulative_to_week' ("Ôn tập tổng hợp").
 * - Uses official completed Firestore `results` (isCompleted === true) + pending local completed rounds.
 * - For legacy Firestore results without unambiguous mode info: NEVER guesses; only marks when exact mode is encoded.
 * - Never fabricates fake completion data; never marks incomplete/exited rounds.
 * - Uses existing `roundId` format (`res-sw-...` / `res-cw-...`) which stays <= 30 chars and matches `^[a-zA-Z0-9_\-]+$`,
 *   fully preserving `firestore.rules`, `Update Action C`, `starLedger`, and anti-duplicate star credit.
 */

import type {
  GameMode,
  GameResultRecord,
  Semester,
  StudentProfile,
  WeekFilterConfig,
} from '../types';

export type PracticeWeekMode = 'single_week' | 'cumulative_to_week';

export interface ParsedCompletedWeekEntry {
  gameId: string;
  semester: Semester;
  practiceMode: PracticeWeekMode;
  week: number;
}

const WEEK_PROGRESS_STORAGE_KEY = 'ongvang_week_progress_v1';
export const STUDENT_WEEK_PROGRESS_UPDATED_EVENT = 'ongvang:student-week-progress-updated';

const ROUND_ID_SAFE_PATTERN = /^[a-zA-Z0-9_-]{2,80}$/;

function notifyWeekProgressUpdated(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(STUDENT_WEEK_PROGRESS_UPDATED_EVENT));
  }
}

/**
 * Generates a unique, rules-compliant roundId for a new round.
 * - Single-week practice ("Luyện tập trong tuần"): `res-sw-<ts>-<rand>`
 * - Cumulative practice ("Ôn tập tổng hợp"): `res-cw-<ts>-<rand>`
 * - Assignments or unscoped rounds: `res-<ts>-<rand>` (unchanged)
 *
 * Guaranteed length ~24–27 chars (strictly within firestore.rules [2..80] and ^[a-zA-Z0-9_\-]+$).
 */
export function buildPracticeRoundId(
  weekFilter?: WeekFilterConfig | null,
  mode?: GameMode
): string {
  const ts = Date.now();
  const rand = Math.random().toString(36).slice(2, 8).padEnd(6, '0');
  let prefix = 'res';
  if (mode !== 'assignment') {
    if (weekFilter?.mode === 'single_week') {
      prefix = 'res-sw';
    } else if (weekFilter?.mode === 'cumulative_to_week') {
      prefix = 'res-cw';
    }
  }
  const candidate = `${prefix}-${ts}-${rand}`;
  return ROUND_ID_SAFE_PATTERN.test(candidate) ? candidate : `res-${ts}-${rand}`;
}

/**
 * Extracts the exact practice mode ONLY when deterministically encoded in the result data.
 * Never guesses for legacy results without explicit mode metadata.
 */
export function extractPracticeModeFromResult(
  result?: GameResultRecord | null
): PracticeWeekMode | null {
  if (!result || result.isCompleted !== true) return null;
  if (result.mode === 'assignment') return null;

  const id = typeof result.id === 'string' ? result.id.trim() : '';
  if (id.startsWith('res-sw-')) return 'single_week';
  if (id.startsWith('res-cw-')) return 'cumulative_to_week';

  // Legacy records (e.g. `res-17...`) do not store single_week vs cumulative_to_week unambiguously.
  // Per specification: do NOT guess.
  return null;
}

/**
 * Extracts a validated (gameId, semester, practiceMode, week) tuple from a completed result record.
 * Returns null if the round was not validly completed or lacks unambiguous week/mode metadata.
 */
export function extractCompletedWeekEntryFromResult(
  result?: GameResultRecord | null
): ParsedCompletedWeekEntry | null {
  if (!result || result.isCompleted !== true) return null;
  const practiceMode = extractPracticeModeFromResult(result);
  if (!practiceMode) return null;

  const gameId = typeof result.gameId === 'string' ? result.gameId.trim().toLowerCase() : '';
  if (!gameId) return null;

  const week = typeof result.week === 'number' ? Math.round(result.week) : NaN;
  if (!Number.isInteger(week) || week < 1 || week > 35) return null;

  const semester: Semester =
    result.semester === 'hk1' || result.semester === 'hk2'
      ? result.semester
      : week <= 18
      ? 'hk1'
      : 'hk2';

  // Enforce strict curriculum semester-week consistency
  if (semester === 'hk1' && (week < 1 || week > 18)) return null;
  if (semester === 'hk2' && (week < 19 || week > 35)) return null;

  return { gameId, semester, practiceMode, week };
}

/**
 * Canonical compact completion key inside a student's week-progress set.
 */
export function makeWeekCompletionKey(
  gameId: string,
  semester: Semester,
  practiceMode: PracticeWeekMode,
  week: number
): string {
  return `${gameId.trim().toLowerCase()}__${semester}__${practiceMode}__w${week}`;
}

/**
 * Resolves the stable storage scope key for a student profile or result record.
 */
export function getStudentProgressScopeKey(identity?: {
  authUid?: string | null;
  studentAuthUid?: string | null;
  id?: string | null;
  studentId?: string | null;
} | null): string | null {
  if (!identity) return null;
  const uid = (identity.authUid || identity.studentAuthUid || '').trim();
  if (uid) return `uid:${uid}`;
  const sid = (identity.studentId || identity.id || '').trim().toLowerCase();
  if (sid) return `sid:${sid}`;
  return null;
}

/**
 * Strictly checks whether a GameResultRecord belongs to the given StudentProfile.
 */
export function doesResultBelongToStudent(
  result: GameResultRecord,
  student: StudentProfile
): boolean {
  const stuUid = (student.authUid || '').trim();
  const resUid = (result.studentAuthUid || '').trim();
  if (stuUid && resUid) {
    return stuUid === resUid;
  }
  const stuId = (student.id || '').trim().toLowerCase();
  const resId = (result.studentId || '').trim().toLowerCase();
  if (stuId && resId) {
    return stuId === resId;
  }
  return false;
}

type PersistedWeekProgressStore = Record<string, string[]>;

function readWeekProgressStore(): PersistedWeekProgressStore {
  if (typeof localStorage === 'undefined') return {};
  try {
    const raw = localStorage.getItem(WEEK_PROGRESS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    return parsed as PersistedWeekProgressStore;
  } catch {
    return {};
  }
}

function writeWeekProgressStore(store: PersistedWeekProgressStore): void {
  if (typeof localStorage === 'undefined') return;
  try {
    localStorage.setItem(WEEK_PROGRESS_STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

/**
 * Pure derivation of completed week numbers for a specific (student, gameId, semester, practiceMode)
 * from an array of GameResultRecord items.
 */
export function computeCompletedWeeksFromResults(
  student: StudentProfile | null,
  results: GameResultRecord[],
  gameId: string,
  semester: Semester,
  practiceMode: PracticeWeekMode
): Set<number> {
  const completed = new Set<number>();
  if (!student || !Array.isArray(results) || results.length === 0) return completed;

  const targetGameId = gameId.trim().toLowerCase();
  for (const r of results) {
    if (!doesResultBelongToStudent(r, student)) continue;
    const entry = extractCompletedWeekEntryFromResult(r);
    if (!entry) continue;
    if (
      entry.gameId === targetGameId &&
      entry.semester === semester &&
      entry.practiceMode === practiceMode
    ) {
      completed.add(entry.week);
    }
  }
  return completed;
}

/**
 * Rebuilds or merges the student's persisted per-week completion map from official Firestore results
 * (plus any optional pending local completed rounds not yet flushed).
 */
export function syncWeekProgressFromResults(
  student: StudentProfile | null,
  officialResults: GameResultRecord[],
  options?: {
    replaceCloudSnapshot?: boolean;
    pendingResults?: GameResultRecord[];
  }
): void {
  if (!student) return;
  const scopeKey = getStudentProgressScopeKey(student);
  if (!scopeKey) return;

  const store = readWeekProgressStore();
  const nextKeys = new Set<string>(
    options?.replaceCloudSnapshot ? [] : Array.isArray(store[scopeKey]) ? store[scopeKey] : []
  );

  const combinedSource = [
    ...(Array.isArray(officialResults) ? officialResults : []),
    ...(Array.isArray(options?.pendingResults) ? options.pendingResults : []),
  ];

  for (const r of combinedSource) {
    if (!doesResultBelongToStudent(r, student)) continue;
    const entry = extractCompletedWeekEntryFromResult(r);
    if (!entry) continue;
    nextKeys.add(makeWeekCompletionKey(entry.gameId, entry.semester, entry.practiceMode, entry.week));
  }

  store[scopeKey] = Array.from(nextKeys);
  // Keep secondary studentId bucket aligned if student also has authUid
  const sidKey = student.id ? `sid:${student.id.trim().toLowerCase()}` : null;
  if (sidKey && sidKey !== scopeKey && store[sidKey]) {
    delete store[sidKey];
  }

  writeWeekProgressStore(store);
  notifyWeekProgressUpdated();
}

/**
 * Immediately records a freshly completed valid round into the student's local week-progress cache.
 * Never marks incomplete rounds or rounds without unambiguous practice mode.
 */
export function recordCompletedWeekFromResult(result: GameResultRecord): void {
  const entry = extractCompletedWeekEntryFromResult(result);
  if (!entry) return;

  const scopeKey = getStudentProgressScopeKey({
    studentAuthUid: result.studentAuthUid,
    studentId: result.studentId,
  });
  if (!scopeKey) return;

  const store = readWeekProgressStore();
  const existing = new Set<string>(Array.isArray(store[scopeKey]) ? store[scopeKey] : []);
  const key = makeWeekCompletionKey(entry.gameId, entry.semester, entry.practiceMode, entry.week);
  if (!existing.has(key)) {
    existing.add(key);
    store[scopeKey] = Array.from(existing);
    writeWeekProgressStore(store);
  }
  notifyWeekProgressUpdated();
}

/**
 * Reads the complete set of completed week numbers for a student + game + semester + practiceMode.
 * Merges the student's persisted week-progress index (backed by full paginated Firestore hydration)
 * with any locally cached results for that same student.
 */
export function getCompletedWeeksForGame(
  student: StudentProfile | null,
  gameId: string,
  semester: Semester,
  practiceMode: PracticeWeekMode,
  localResultsFallback?: GameResultRecord[]
): Set<number> {
  const completed = new Set<number>();
  if (!student) return completed;

  const targetGameId = gameId.trim().toLowerCase();
  const prefix = `${targetGameId}__${semester}__${practiceMode}__w`;
  const store = readWeekProgressStore();

  const candidateScopeKeys: string[] = [];
  const primaryKey = getStudentProgressScopeKey(student);
  if (primaryKey) candidateScopeKeys.push(primaryKey);
  if (student.id) {
    const sidKey = `sid:${student.id.trim().toLowerCase()}`;
    if (!candidateScopeKeys.includes(sidKey)) candidateScopeKeys.push(sidKey);
  }

  for (const sk of candidateScopeKeys) {
    const arr = store[sk];
    if (!Array.isArray(arr)) continue;
    for (const k of arr) {
      if (typeof k === 'string' && k.startsWith(prefix)) {
        const w = Number(k.slice(prefix.length));
        if (Number.isInteger(w) && w >= 1 && w <= 35) {
          completed.add(w);
        }
      }
    }
  }

  if (Array.isArray(localResultsFallback) && localResultsFallback.length > 0) {
    const fromResults = computeCompletedWeeksFromResults(
      student,
      localResultsFallback,
      targetGameId,
      semester,
      practiceMode
    );
    fromResults.forEach((w) => completed.add(w));
  }

  return completed;
}
