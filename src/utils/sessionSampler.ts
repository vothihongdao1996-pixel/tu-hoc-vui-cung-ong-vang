/**
 * Smart Session Sampler for Grade 1 Games (Học vui cùng Ong Vàng)
 * - Selects up to `count` (default 10) unique-content questions per Free Practice / Test session
 * - Deduplicates by BOTH question ID and normalized content fingerprint (option-order invariant)
 * - Minimizes consecutive-session repeats via localStorage sliding history (ID + content fingerprint)
 * - Orders questions cleanly from Easy -> Medium -> Harder within each round
 * - Never repeats questions to pad count
 */

import {
  fisherYatesShuffle,
  getQuestionContentFingerprint,
} from './questionDeduplicator';

const RECENT_STORAGE_PREFIX = 'ong_vang_recent_qids_v1_';

interface RecentSessionHistory {
  ids: string[];
  fps: string[];
}

function loadRecentHistory(historyKey: string): RecentSessionHistory {
  try {
    if (typeof localStorage === 'undefined') return { ids: [], fps: [] };
    const raw = localStorage.getItem(`${RECENT_STORAGE_PREFIX}${historyKey}`);
    if (!raw) return { ids: [], fps: [] };
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return {
        ids: parsed.filter((x): x is string => typeof x === 'string'),
        fps: [],
      };
    }
    if (parsed && typeof parsed === 'object') {
      return {
        ids: Array.isArray(parsed.ids)
          ? parsed.ids.filter((x: unknown): x is string => typeof x === 'string')
          : [],
        fps: Array.isArray(parsed.fps)
          ? parsed.fps.filter((x: unknown): x is string => typeof x === 'string')
          : [],
      };
    }
    return { ids: [], fps: [] };
  } catch {
    return { ids: [], fps: [] };
  }
}

function saveRecentHistory(
  historyKey: string,
  pickedIds: string[],
  pickedFps: string[],
  uniquePoolSize: number
): void {
  try {
    if (typeof localStorage === 'undefined') return;
    if (uniquePoolSize <= pickedIds.length) {
      // Toàn bộ ngân hàng phù hợp đã được dùng trong 1 lượt → reset để lượt sau xáo trộn tự nhiên
      localStorage.removeItem(`${RECENT_STORAGE_PREFIX}${historyKey}`);
      return;
    }
    const prev = loadRecentHistory(historyKey);
    // Giữ tối thiểu toàn bộ câu vừa làm (tối đa uniquePoolSize - 1 hoặc 40) để lượt chơi lại luôn ưu tiên câu chưa xuất hiện
    const maxHistory = Math.min(40, Math.max(pickedIds.length, uniquePoolSize - 1));
    const mergedIds = [
      ...pickedIds,
      ...prev.ids.filter((id) => !pickedIds.includes(id)),
    ].slice(0, maxHistory);
    const mergedFps = [
      ...pickedFps,
      ...prev.fps.filter((fp) => !pickedFps.includes(fp)),
    ].slice(0, maxHistory);
    localStorage.setItem(
      `${RECENT_STORAGE_PREFIX}${historyKey}`,
      JSON.stringify({ ids: mergedIds, fps: mergedFps })
    );
  } catch {
    // Ignore storage quota / SSR errors
  }
}

export interface SampleSessionOptions<T> {
  /** Number of questions per Free Play / Test round (default: 10) */
  count?: number;
  /** Optional difficulty extractor returning 1 (Dễ), 2 (Trung bình), or 3 (Khó/Vận dụng) */
  getTier?: (item: T, indexInPool: number, poolLength: number) => 1 | 2 | 3;
  /** Whether to record picked IDs & fingerprints into recent history (default: true) */
  recordHistory?: boolean;
  /** Optional semester/scope key ('hk1' | 'hk2' | weekFilterKey) so sliding history never mixes across scopes */
  semesterKey?: string;
}

function defaultTier<T>(_item: T, index: number, total: number): 1 | 2 | 3 {
  if (total <= 3) return 1;
  const ratio = index / total;
  if (ratio < 0.34) return 1;
  if (ratio < 0.68) return 2;
  return 3;
}

/**
 * Sample a balanced, non-repeating session of up to `count` (default 10) unique-content questions
 * from `pool`, prioritizing questions not seen in recent rounds (by BOTH ID and content fingerprint)
 * and ordering Easy -> Medium -> Harder.
 */
export function sampleGameSession<T extends { id: string }>(
  gameId: string,
  pool: T[],
  options: SampleSessionOptions<T> = {}
): T[] {
  const { count = 10, getTier = defaultTier, recordHistory = true, semesterKey } = options;
  if (!Array.isArray(pool) || pool.length === 0) return [];
  const historyKey = semesterKey ? `${gameId}_${semesterKey}` : gameId;

  // Deduplicate source pool by BOTH ID and normalized content fingerprint
  const seenSourceIds = new Set<string>();
  const seenSourceFps = new Set<string>();
  const uniquePool: { item: T; fp: string; tier: 1 | 2 | 3 }[] = [];

  pool.forEach((item, idx) => {
    if (!item || !item.id || seenSourceIds.has(item.id)) return;
    const fp = getQuestionContentFingerprint(gameId, item);
    if (seenSourceFps.has(fp)) return;
    seenSourceIds.add(item.id);
    seenSourceFps.add(fp);

    const rawTier = (item as any).subLevel;
    const tier: 1 | 2 | 3 =
      rawTier === 1 || rawTier === 2 || rawTier === 3
        ? rawTier
        : getTier(item, idx, pool.length);
    uniquePool.push({ item, fp, tier });
  });

  if (uniquePool.length === 0) return [];
  const targetCount = Math.min(Math.max(1, Math.floor(count)), uniquePool.length);

  const recentHistory = loadRecentHistory(historyKey);
  const recentIdSet = new Set(recentHistory.ids);
  const recentFpSet = new Set(recentHistory.fps);
  // Also map any recently seen ID in current pool to its fingerprint
  for (const entry of uniquePool) {
    if (recentIdSet.has(entry.item.id)) {
      recentFpSet.add(entry.fp);
    }
  }

  const isRecent = (entry: { item: T; fp: string }): boolean =>
    recentIdSet.has(entry.item.id) || recentFpSet.has(entry.fp);

  const pickFromBucket = (
    bucket: { item: T; fp: string; tier: 1 | 2 | 3 }[],
    need: number,
    alreadyPickedIds: Set<string>,
    alreadyPickedFps: Set<string>
  ): { item: T; fp: string; tier: 1 | 2 | 3 }[] => {
    const available = bucket.filter(
      (entry) => !alreadyPickedIds.has(entry.item.id) && !alreadyPickedFps.has(entry.fp)
    );
    const fresh = fisherYatesShuffle(available.filter((entry) => !isRecent(entry)));
    const stale = fisherYatesShuffle(available.filter((entry) => isRecent(entry)));
    const chosen: { item: T; fp: string; tier: 1 | 2 | 3 }[] = [];
    for (const candidate of [...fresh, ...stale]) {
      if (chosen.length >= need) break;
      if (alreadyPickedIds.has(candidate.item.id) || alreadyPickedFps.has(candidate.fp)) continue;
      alreadyPickedIds.add(candidate.item.id);
      alreadyPickedFps.add(candidate.fp);
      chosen.push(candidate);
    }
    return chosen;
  };

  const tier1 = uniquePool.filter((e) => e.tier === 1);
  const tier2 = uniquePool.filter((e) => e.tier === 2);
  const tier3 = uniquePool.filter((e) => e.tier === 3);

  const pickedIds = new Set<string>();
  const pickedFps = new Set<string>();
  let picked: { item: T; fp: string; tier: 1 | 2 | 3 }[] = [];

  if (targetCount === 10 && tier1.length > 0 && tier2.length > 0 && tier3.length > 0) {
    // Ideal Grade 1 progression: 3 Easy -> 4 Medium -> 3 Harder
    picked = [
      ...pickFromBucket(tier1, 3, pickedIds, pickedFps),
      ...pickFromBucket(tier2, 4, pickedIds, pickedFps),
      ...pickFromBucket(tier3, 3, pickedIds, pickedFps),
    ];
  }

  // Top up any shortfall without replacement (never exceeds uniquePool.length)
  if (picked.length < targetCount) {
    const remaining = pickFromBucket(uniquePool, targetCount - picked.length, pickedIds, pickedFps);
    picked = [...picked, ...remaining];
  }

  // Sort final round strictly from Easy (1) -> Medium (2) -> Harder (3)
  picked.sort((a, b) => a.tier - b.tier);

  const finalSlice = picked.slice(0, targetCount);
  if (recordHistory && finalSlice.length > 0) {
    saveRecentHistory(
      historyKey,
      finalSlice.map((e) => e.item.id),
      finalSlice.map((e) => e.fp),
      uniquePool.length
    );
  }
  return finalSlice.map((e) => e.item);
}
