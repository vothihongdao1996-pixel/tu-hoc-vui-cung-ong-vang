/**
 * Công cụ tổng hợp danh mục kiểm tra phát âm Tiếng Việt lớp 1 – Học kì I
 * và lớp lưu trữ bền vững cho bản thu âm của giáo viên (Project Disk + IndexedDB dự phòng).
 */

import { getRichBankForGameBySemester } from './semesterClassifier';
import { getAuthHeaders } from './auth';
import {
  clearManifestPhonicsOverride,
  clearPhonicsAudioOverride,
  clearWordAudioOverride,
  ensureTeacherAudioManifestLoaded,
  getPhonicsEntry,
  getPhonicsSpeechText,
  getPronunciationAuditStatus,
  getPronunciationStorageMode,
  getTeacherAudioOverrideMeta,
  normalizeVietnameseKey,
  PronunciationAuditStatus,
  registerPhonicsAudioOverride,
  registerPhonicsRuntimeSource,
  registerWordAudioOverride,
  resolvePhonicsAudioKey,
  setPronunciationAuditStatusLocal,
  toVietnameseAudioSlug,
} from './vietnamesePhonics';

export type PronunciationCategory = 'phonics' | 'rhyme' | 'word';
export type ConfusableOnsetGroup = 'r-d-gi' | 'ch-tr' | 's-x' | 'n-l' | null;

export interface PronunciationInventoryItem {
  /** Khóa duy nhất: phonics:tr | rhyme:au | word:rau */
  key: string;
  category: PronunciationCategory;
  /** Văn bản gốc chuẩn NFC tiếng Việt (tuyệt đối không thay đổi chính tả) */
  text: string;
  /** Văn bản TTS dùng để phát âm tự động (vd: tr -> "trờ", rau -> "rau") */
  ttsSpeechText: string;
  /** Tên tệp ASCII không trùng dấu/thanh để lưu vào public/assets/audio/ */
  slug: string;
  /** Các trò chơi HK I sử dụng mục này */
  games: string[];
  /** Các tuần học kì I sử dụng mục này */
  weeks: number[];
  /** Nhóm cặp âm dễ nhầm (nếu thuộc r-d-gi, ch-tr, s-x, n-l) */
  confusableGroup: ConfusableOnsetGroup;
}

const GAME_LABELS: Record<string, string> = {
  'tv-1': 'Vườn hoa chữ cái',
  'tv-2': 'Nghe âm – chọn chữ',
  'tv-4': 'Bé vui ghép tiếng',
  'tv-25': 'Đôi tai siêu thính',
};

export function getListeningGameLabel(gameId: string): string {
  return GAME_LABELS[gameId] || gameId;
}

export function detectConfusableOnsetGroup(text: string, category: PronunciationCategory): ConfusableOnsetGroup {
  if (category === 'rhyme') return null;
  const norm = normalizeVietnameseKey(text);
  if (!norm) return null;
  const tokens = norm.split(/\s+/);
  for (const tok of tokens) {
    if (/^(?:tr|ch)/.test(tok)) return 'ch-tr';
    if (/^(?:gi|r|d(?!đ))/.test(tok)) return 'r-d-gi';
    if (/^(?:s|x)/.test(tok)) return 's-x';
    if (/^(?:n(?![gh])|l)/.test(tok)) return 'n-l';
  }
  return null;
}

let cachedHk1Inventory: PronunciationInventoryItem[] | null = null;

/**
 * Quét toàn bộ ngân hàng trò chơi luyện nghe Tiếng Việt lớp 1 – Học kì I
 * (tv-1, tv-2, tv-4, tv-25) để lập danh sách đầy đủ toàn bộ âm, vần và tiếng.
 */
export function buildHk1PronunciationInventory(): PronunciationInventoryItem[] {
  if (cachedHk1Inventory) return cachedHk1Inventory;

  const map = new Map<
    string,
    {
      category: PronunciationCategory;
      text: string;
      games: Set<string>;
      weeks: Set<number>;
    }
  >();

  const registerItem = (category: PronunciationCategory, rawText: string, gameId: string, week?: number) => {
    const text = normalizeVietnameseKey(rawText);
    if (!text) return;
    const key = `${category}:${text}`;
    let entry = map.get(key);
    if (!entry) {
      entry = { category, text, games: new Set(), weeks: new Set() };
      map.set(key, entry);
    }
    entry.games.add(gameId);
    if (typeof week === 'number' && week >= 1 && week <= 18) {
      entry.weeks.add(week);
    }
  };

  // 1. TV-1: Vườn hoa chữ cái (HK1)
  for (const q of getRichBankForGameBySemester('tv-1', 'hk1') as any[]) {
    if (q?.targetLetter) {
      registerItem('phonics', String(q.targetLetter), 'tv-1', q.week);
    }
  }

  // 2. TV-2: Nghe âm – chọn chữ (HK1: Tuần 1-7 âm/chữ cái; Tuần 8-18 tiếng chứa vần)
  for (const q of getRichBankForGameBySemester('tv-2', 'hk1') as any[]) {
    const isWordMode =
      Boolean(q?.isWordOrRhymeMode) ||
      (Array.isArray(q?.options) && q.options.some((o: string) => String(o).length > 3));
    if (isWordMode) {
      const targetWord = String(q?.soundToSpeak || q?.correctLetter || '');
      registerItem('word', targetWord, 'tv-2', q?.week);
    } else if (q?.correctLetter) {
      registerItem('phonics', String(q.correctLetter), 'tv-2', q?.week);
    }
  }

  // 3. TV-4: Bé vui ghép tiếng (HK1: âm đầu + vần được đọc khi học sinh chạm thẻ)
  for (const q of getRichBankForGameBySemester('tv-4', 'hk1') as any[]) {
    const initials: string[] = [
      ...(q?.initial ? [String(q.initial)] : []),
      ...(Array.isArray(q?.initialOptions) ? q.initialOptions.map(String) : []),
    ];
    for (const init of initials) {
      const norm = normalizeVietnameseKey(init);
      if (norm && getPhonicsEntry(norm)) {
        registerItem('phonics', norm, 'tv-4', q?.week);
      }
    }

    const rhymes: string[] = [
      ...(q?.rhyme ? [String(q.rhyme)] : []),
      ...(Array.isArray(q?.rhymeOptions) ? q.rhymeOptions.map(String) : []),
    ];
    for (const r of rhymes) {
      const norm = normalizeVietnameseKey(r);
      if (!norm) continue;
      if (getPhonicsEntry(norm)) {
        registerItem('phonics', norm, 'tv-4', q?.week);
      } else {
        registerItem('rhyme', norm, 'tv-4', q?.week);
      }
    }
  }

  // 4. TV-25: Đôi tai siêu thính (HK1)
  for (const q of getRichBankForGameBySemester('tv-25', 'hk1') as any[]) {
    if (q?.audioText) {
      registerItem('word', String(q.audioText), 'tv-25', q?.week);
    }
  }

  const categoryOrder: Record<PronunciationCategory, number> = {
    word: 0,
    phonics: 1,
    rhyme: 2,
  };

  const result: PronunciationInventoryItem[] = Array.from(map.entries()).map(([key, item]) => {
    const ttsSpeechText =
      item.category === 'phonics'
        ? getPhonicsSpeechText(item.text, { mode: 'sound' })
        : item.text;
    const slug =
      item.category === 'phonics'
        ? resolvePhonicsAudioKey(item.text)
        : toVietnameseAudioSlug(item.text);

    return {
      key,
      category: item.category,
      text: item.text,
      ttsSpeechText,
      slug,
      games: Array.from(item.games).sort(),
      weeks: Array.from(item.weeks).sort((a, b) => a - b),
      confusableGroup: detectConfusableOnsetGroup(item.text, item.category),
    };
  });

  // Sắp xếp dễ tra cứu: nhóm âm dễ nhầm lên trước trong mỗi loại, sau đó theo tuần và bảng chữ cái tiếng Việt
  result.sort((a, b) => {
    if (categoryOrder[a.category] !== categoryOrder[b.category]) {
      return categoryOrder[a.category] - categoryOrder[b.category];
    }
    const wA = a.weeks[0] ?? 99;
    const wB = b.weeks[0] ?? 99;
    if (wA !== wB) return wA - wB;
    return a.text.localeCompare(b.text, 'vi-VN');
  });

  cachedHk1Inventory = result;
  return result;
}

// ==================== INDEXEDDB LOCAL FALLBACK PERSISTENCE ====================

const IDB_NAME = 'ongvang_teacher_pronunciation_db_v1';
const IDB_STORE = 'audio_clips';

interface StoredIdbAudioClip {
  key: string; // e.g. "word:rau"
  category: PronunciationCategory;
  text: string;
  slug: string;
  mimeType: string;
  blob: Blob;
  savedAt: string;
}

let idbHydrated = false;
const activeIdbObjectUrls = new Map<string, string>();

function openAudioIdb(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || typeof indexedDB === 'undefined') {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE, { keyPath: 'key' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function putIdbAudioClip(clip: StoredIdbAudioClip): Promise<boolean> {
  const db = await openAudioIdb();
  if (!db) return false;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).put(clip);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    } catch {
      resolve(false);
    }
  });
}

async function deleteIdbAudioClip(key: string): Promise<void> {
  const db = await openAudioIdb();
  if (!db) return;
  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).delete(key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

async function getAllIdbAudioClips(): Promise<StoredIdbAudioClip[]> {
  const db = await openAudioIdb();
  if (!db) return [];
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const req = tx.objectStore(IDB_STORE).getAll();
      req.onsuccess = () => resolve(Array.isArray(req.result) ? req.result : []);
      req.onerror = () => resolve([]);
    } catch {
      resolve([]);
    }
  });
}

function registerIdbClipInRuntime(clip: StoredIdbAudioClip) {
  if (typeof URL === 'undefined' || typeof URL.createObjectURL !== 'function') return;
  const prevUrl = activeIdbObjectUrls.get(clip.key);
  if (prevUrl) {
    try {
      URL.revokeObjectURL(prevUrl);
    } catch {
      // Ignore
    }
  }
  const blobUrl = URL.createObjectURL(clip.blob);
  activeIdbObjectUrls.set(clip.key, blobUrl);

  if (clip.category === 'phonics') {
    registerPhonicsAudioOverride(clip.text, blobUrl, false);
    registerPhonicsRuntimeSource(clip.text, 'browser_idb');
  } else {
    registerWordAudioOverride(clip.text, blobUrl, false, 'browser_idb');
  }
}

/**
 * Nạp đồng bộ cả manifest trên máy chủ (public/assets/audio/teacher-audio-manifest.json)
 * và mọi bản thu cục bộ trong IndexedDB (dự phòng khi chạy trên môi trường serverless chỉ đọc).
 */
export async function hydrateTeacherPronunciationAudio(forceReloadManifest = false): Promise<void> {
  await ensureTeacherAudioManifestLoaded(forceReloadManifest);
  if (idbHydrated && !forceReloadManifest) return;
  idbHydrated = true;

  const clips = await getAllIdbAudioClips();
  for (const clip of clips) {
    // Chỉ nạp từ IndexedDB nếu chưa có file dự án trên máy chủ cho mục này
    const projectMeta = getTeacherAudioOverrideMeta(clip.text, clip.category);
    if (projectMeta.source !== 'project_file') {
      registerIdbClipInRuntime(clip);
    }
  }
}

// ==================== TEACHER AUDIT ACTIONS (SERVER + FALLBACK) ====================

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Không thể chuyển đổi tệp âm thanh.'));
      }
    };
    reader.onerror = () => reject(new Error('Lỗi đọc dữ liệu âm thanh.'));
    reader.readAsDataURL(blob);
  });
}

export interface SaveAuditStatusResult {
  ok: boolean;
  persistedToProjectDisk: boolean;
  message: string;
}

export async function savePronunciationAuditStatus(
  item: PronunciationInventoryItem,
  status: PronunciationAuditStatus,
  teacherName?: string
): Promise<SaveAuditStatusResult> {
  try {
    const res = await fetch('/api/teacher/pronunciation/status', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeaders(),
      },
      credentials: 'include',
      body: JSON.stringify({ itemKey: item.key, status }),
    });

    if (res.status === 401) {
      return {
        ok: false,
        persistedToProjectDisk: false,
        message: 'Phiên đăng nhập giáo viên đã hết hạn. Vui lòng đăng nhập lại.',
      };
    }

    const data = await res.json().catch(() => ({}));
    const persisted = Boolean(res.ok && data?.persistedToProjectDisk);
    setPronunciationAuditStatusLocal(item.key, status, teacherName, !persisted);

    return {
      ok: res.ok,
      persistedToProjectDisk: persisted,
      message: persisted
        ? status === 'needs_fix'
          ? `Đã đánh dấu “${item.text}” là Đọc sai và khóa giọng máy đối với học sinh.`
          : status === 'approved'
          ? `Đã xác nhận “${item.text}” phát âm Đọc đúng.`
          : `Đã đặt lại trạng thái cho “${item.text}”.`
        : status === 'needs_fix'
        ? `Đã đánh dấu “${item.text}” là Đọc sai (lưu cục bộ trên trình duyệt này do máy chủ chỉ đọc).`
        : `Đã cập nhật trạng thái cho “${item.text}” (lưu cục bộ trên trình duyệt này).`,
    };
  } catch {
    setPronunciationAuditStatusLocal(item.key, status, teacherName, true);
    return {
      ok: true,
      persistedToProjectDisk: false,
      message: `Đã lưu trạng thái “${item.text}” cục bộ trên trình duyệt.`,
    };
  }
}

export interface SaveTeacherAudioResult {
  ok: boolean;
  persistedToProjectDisk: boolean;
  audioUrl?: string;
  message: string;
}

export async function saveTeacherReplacementAudio(
  item: PronunciationInventoryItem,
  blob: Blob,
  teacherName?: string
): Promise<SaveTeacherAudioResult> {
  if (!blob || blob.size === 0) {
    return { ok: false, persistedToProjectDisk: false, message: 'Bản thu âm đang trống.' };
  }
  if (blob.size > 1200 * 1024) {
    return {
      ok: false,
      persistedToProjectDisk: false,
      message: 'Tệp âm thanh vượt quá 1,2 MB. Vui lòng chọn tệp ngắn hơn (1–5 giây).',
    };
  }

  const mimeType = (blob.type || 'audio/webm').split(';')[0].trim().toLowerCase();
  const base64 = await blobToBase64(blob);

  try {
    const res = await fetch('/api/teacher/pronunciation/audio', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeaders(),
      },
      credentials: 'include',
      body: JSON.stringify({
        category: item.category,
        text: item.text,
        slug: item.slug,
        mimeType,
        audioBase64: base64,
      }),
    });

    if (res.status === 401) {
      return {
        ok: false,
        persistedToProjectDisk: false,
        message: 'Phiên đăng nhập giáo viên đã hết hạn. Vui lòng đăng nhập lại.',
      };
    }

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return {
        ok: false,
        persistedToProjectDisk: false,
        message: data?.error || 'Không thể lưu bản thu âm.',
      };
    }

    if (data.persistedToProjectDisk && typeof data.audioUrl === 'string') {
      // Đã lưu bền vững vào public/assets/audio/ + teacher-audio-manifest.json
      await deleteIdbAudioClip(item.key);
      const bustUrl = data.audioUrl;
      if (item.category === 'phonics') {
        registerPhonicsAudioOverride(item.text, bustUrl, false);
        registerPhonicsRuntimeSource(item.text, 'project_file');
      } else {
        registerWordAudioOverride(item.text, bustUrl, false, 'project_file');
      }
      setPronunciationAuditStatusLocal(item.key, 'approved', teacherName, false);
      await ensureTeacherAudioManifestLoaded(true);

      return {
        ok: true,
        persistedToProjectDisk: true,
        audioUrl: bustUrl,
        message: `Đã lưu bản thu “${item.text}” vào kho âm thanh dự án (${data.rawAudioUrl || bustUrl}) và đồng bộ cho toàn bộ trò chơi.`,
      };
    }

    // Môi trường serverless chỉ đọc (vd: Vercel): lưu dự phòng vào IndexedDB trên trình duyệt giáo viên
    const clip: StoredIdbAudioClip = {
      key: item.key,
      category: item.category,
      text: item.text,
      slug: item.slug,
      mimeType,
      blob,
      savedAt: new Date().toISOString(),
    };
    await putIdbAudioClip(clip);
    registerIdbClipInRuntime(clip);
    setPronunciationAuditStatusLocal(item.key, 'approved', teacherName, true);

    return {
      ok: true,
      persistedToProjectDisk: false,
      audioUrl: activeIdbObjectUrls.get(item.key),
      message: `Đã lưu bản thu “${item.text}” vào bộ nhớ trình duyệt (IndexedDB). Do môi trường hiện tại là máy chủ chỉ đọc, bản thu sẽ dùng ngay trên trình duyệt này; để đồng bộ cho mọi thiết bị học sinh hãy lưu tại bản AI Studio trước khi triển khai.`,
    };
  } catch {
    const clip: StoredIdbAudioClip = {
      key: item.key,
      category: item.category,
      text: item.text,
      slug: item.slug,
      mimeType,
      blob,
      savedAt: new Date().toISOString(),
    };
    await putIdbAudioClip(clip);
    registerIdbClipInRuntime(clip);
    setPronunciationAuditStatusLocal(item.key, 'approved', teacherName, true);

    return {
      ok: true,
      persistedToProjectDisk: false,
      audioUrl: activeIdbObjectUrls.get(item.key),
      message: `Đã lưu tạm bản thu “${item.text}” trên trình duyệt này (IndexedDB).`,
    };
  }
}

export async function removeTeacherReplacementAudio(
  item: PronunciationInventoryItem
): Promise<{ ok: boolean; message: string }> {
  await deleteIdbAudioClip(item.key);
  const prevUrl = activeIdbObjectUrls.get(item.key);
  if (prevUrl) {
    try {
      URL.revokeObjectURL(prevUrl);
    } catch {
      // Ignore
    }
    activeIdbObjectUrls.delete(item.key);
  }

  if (item.category === 'phonics') {
    clearPhonicsAudioOverride(item.text, true);
    clearManifestPhonicsOverride(item.text);
  } else {
    clearWordAudioOverride(item.text, true);
  }
  setPronunciationAuditStatusLocal(item.key, 'unverified', undefined, true);

  try {
    const res = await fetch('/api/teacher/pronunciation/audio', {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeaders(),
      },
      credentials: 'include',
      body: JSON.stringify({ category: item.category, text: item.text }),
    });
    if (res.ok) {
      await ensureTeacherAudioManifestLoaded(true);
    }
  } catch {
    // Non-fatal
  }

  return { ok: true, message: `Đã xóa bản thu thay thế của “${item.text}”.` };
}

export function resolveItemAuditSnapshot(item: PronunciationInventoryItem): {
  status: PronunciationAuditStatus;
  updatedBy?: string;
  teacherAudioUrl: string | null;
  teacherAudioSource: 'project_file' | 'browser_idb' | null;
  sourceBadgeText: string;
  sourceBadgeTone: 'emerald' | 'sky' | 'rose' | 'amber';
  storageMode: 'project_disk' | 'readonly_serverless' | 'unknown';
} {
  const meta = getTeacherAudioOverrideMeta(item.text, item.category);
  const statusRec = getPronunciationAuditStatus(item.text, item.category);
  const effectiveStatus: PronunciationAuditStatus =
    meta.url ? 'approved' : statusRec?.status || 'unverified';

  let sourceBadgeText = 'TinyVoca-Vi (tổng hợp ngay trong trình duyệt)';
  let sourceBadgeTone: 'emerald' | 'sky' | 'rose' | 'amber' = 'amber';

  if (meta.url && meta.source === 'project_file') {
    sourceBadgeText = 'Bản thu giáo viên (tệp dự án)';
    sourceBadgeTone = 'emerald';
  } else if (meta.url && meta.source === 'browser_idb') {
    sourceBadgeText = 'Bản thu giáo viên (trình duyệt)';
    sourceBadgeTone = 'sky';
  } else if (effectiveStatus === 'needs_fix') {
    sourceBadgeText = 'Đã khóa giọng máy (Đọc sai – chờ thu âm)';
    sourceBadgeTone = 'rose';
  }

  return {
    status: effectiveStatus,
    updatedBy: statusRec?.updatedBy,
    teacherAudioUrl: meta.url,
    teacherAudioSource: meta.source,
    sourceBadgeText,
    sourceBadgeTone,
    storageMode: getPronunciationStorageMode(),
  };
}
