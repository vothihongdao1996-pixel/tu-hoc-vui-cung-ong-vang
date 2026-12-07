/**
 * Independent Direct-Firestore Backup & Dry-Run Restore Validator (Sole Super Admin Only)
 * - Reads all 12 persistent collections directly from Firestore (zero Express/RAM dependency on Vercel)
 * - No 500-item localStorage truncation; merges safely while preserving inactive teacher status
 * - Strictly excludes all passwords, PINs, hashes, session tokens, and secrets
 * - Includes browser-only diagnostic & optional export for local custom font / IndexedDB audio clips
 * - Never modifies or deletes any live data
 */

import { getAuthHeaders } from './auth';
import { getTodayYmdVietnam } from './dateFormat';
import {
  fetchAllFirestoreCollectionsForBackup,
  isFirebaseSuperAdminSignedIn,
} from './firestoreStore';

export const BACKUP_COLLECTION_NAMES = [
  'schools',
  'classes',
  'teachers',
  'teacherAccess',
  'students',
  'studentAdaptive',
  'assignments',
  'submissions',
  'results',
  'customQuestions',
  'questionOverrides',
  'appConfig',
] as const;

export type BackupCollectionName = (typeof BACKUP_COLLECTION_NAMES)[number];

export interface IndependentBackupSummary {
  fileName: string;
  exportedAt: string;
  source: 'firestore_direct' | 'firestore_and_server' | 'fallback_server_browser';
  integritySha256: string;
  firestoreCounts: Record<BackupCollectionName, number>;
  serverCounts: Record<string, number>;
  browserCounts: Record<string, number>;
  mergedCounts: Record<BackupCollectionName, number>;
  inactiveTeachersPreserved: string[];
  warnings: string[];
  verified: boolean;
}

export interface LocalTeacherMediaDiagnostic {
  hasCustomFont: boolean;
  customFontSizeBytes: number;
  idbAudioClipCount: number;
  idbAudioTotalBytes: number;
  idbAudioKeys: string[];
  checkedAt: string;
}

export interface DryRunRestoreValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
  counts: Record<BackupCollectionName, number>;
  inactiveTeachersPreserved: string[];
  hasChecksumMatch: boolean | null;
}

const SAFE_LOCAL_KEYS = {
  schools: 'ongvang_schools',
  classes: 'ongvang_classes',
  teachers: 'ongvang_all_teachers',
  students: 'ongvang_all_students',
  assignments: 'ongvang_assignments',
  submissions: 'ongvang_assignment_submissions',
  results: 'ongvang_game_results',
  pendingSyncResults: 'ongvang_pending_sync_results',
  customQuestions: 'ongvang_custom_questions',
  bankCustomQuestions: 'ongvang_bank_custom_questions',
  bankQuestionOverrides: 'ongvang_bank_question_overrides',
  authorInfo: 'ongvang_author_info',
} as const;

const FORBIDDEN_SECRET_KEY_REGEX =
  /^(password|passwordHash|pin|pinHash|pinSalt|activationTokenHash|authorPasskeyHashes|revokedSessions|sessionToken|ongvang_session_token|idToken|accessToken|refreshToken|privateKey|clientSecret)$/i;

function safeReadLocalJson<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined' || typeof localStorage === 'undefined') return fallback;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function stripSecretsDeep(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map(stripSecretsDeep);
  }
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      if (FORBIDDEN_SECRET_KEY_REGEX.test(k)) continue;
      out[k] = stripSecretsDeep(v);
    }
    return out;
  }
  return value;
}

function findSecretKeysDeep(value: unknown, path = ''): string[] {
  const found: string[] = [];
  if (Array.isArray(value)) {
    value.forEach((item, idx) => {
      found.push(...findSecretKeysDeep(item, `${path}[${idx}]`));
    });
    return found;
  }
  if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      const nextPath = path ? `${path}.${k}` : k;
      if (FORBIDDEN_SECRET_KEY_REGEX.test(k)) {
        found.push(nextPath);
      } else {
        found.push(...findSecretKeysDeep(v, nextPath));
      }
    }
  }
  return found;
}

function mergeByIdPreservingInactive<
  T extends { id?: string; _docId?: string; authUid?: string; status?: string; username?: string },
>(primaryList: T[], secondaryList: T[]): T[] {
  const map = new Map<string, T>();
  const getKey = (item: T) =>
    item._docId || item.authUid || item.id || item.username || JSON.stringify(item);

  for (const item of primaryList) {
    map.set(getKey(item), item);
  }
  for (const item of secondaryList) {
    const key = getKey(item);
    const existing = map.get(key);
    if (!existing) {
      map.set(key, item);
    } else if (existing.status === 'inactive' || item.status === 'inactive') {
      map.set(key, {
        ...item,
        ...existing,
        status: 'inactive',
      });
    }
  }
  return Array.from(map.values());
}

export async function sha256Hex(text: string): Promise<string> {
  try {
    if (typeof crypto !== 'undefined' && crypto.subtle) {
      const encoded = new TextEncoder().encode(text);
      const digest = await crypto.subtle.digest('SHA-256', encoded);
      return Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    }
  } catch {
    // Fallback below if WebCrypto unavailable
  }
  return `len-${text.length}`;
}

function emptyCollectionCounts(): Record<BackupCollectionName, number> {
  return {
    schools: 0,
    classes: 0,
    teachers: 0,
    teacherAccess: 0,
    students: 0,
    studentAdaptive: 0,
    assignments: 0,
    submissions: 0,
    results: 0,
    customQuestions: 0,
    questionOverrides: 0,
    appConfig: 0,
  };
}

/**
 * Dry-run restore validator (strictly read-only, never writes to Firestore).
 * Validates all 12 collections, absence of secrets/PINs, required entities, and optional SHA-256 checksum.
 */
export async function validateBackupBundleForRestore(
  bundle: Record<string, unknown>
): Promise<DryRunRestoreValidationResult> {
  const errors: string[] = [];
  const warnings: string[] = [];
  const counts = emptyCollectionCounts();

  if (!bundle || typeof bundle !== 'object') {
    return {
      valid: false,
      errors: ['Tệp sao lưu không phải đối tượng JSON hợp lệ.'],
      warnings,
      counts,
      inactiveTeachersPreserved: [],
      hasChecksumMatch: null,
    };
  }

  // 1. Secret / PIN leak check
  const leakedKeys = findSecretKeysDeep(bundle);
  if (leakedKeys.length > 0) {
    errors.push(
      `Phát hiện khóa nhạy cảm không được phép trong bản sao lưu: ${leakedKeys.slice(0, 5).join(', ')}`
    );
  }

  // 2. Checksum verification if integritySha256 exists
  let hasChecksumMatch: boolean | null = null;
  if (typeof bundle.integritySha256 === 'string' && bundle.integritySha256.length > 0) {
    const { integritySha256, ...coreWithoutHash } = bundle;
    const recomputed = await sha256Hex(JSON.stringify(coreWithoutHash));
    hasChecksumMatch = recomputed === integritySha256;
    if (!hasChecksumMatch) {
      errors.push('Mã toàn vẹn SHA-256 không khớp với nội dung tệp sao lưu.');
    }
  }

  // 3. Support both v2 (mergedCollections / firestoreData) and v1 (mergedPreview)
  const merged = (bundle.mergedCollections ||
    bundle.mergedPreview ||
    bundle.firestoreData) as Record<string, unknown> | undefined;

  if (!merged || typeof merged !== 'object') {
    errors.push('Thiếu dữ liệu tổng hợp (mergedCollections/mergedPreview) trong bản sao lưu.');
    return {
      valid: false,
      errors,
      warnings,
      counts,
      inactiveTeachersPreserved: [],
      hasChecksumMatch,
    };
  }

  for (const col of BACKUP_COLLECTION_NAMES) {
    const val = merged[col];
    if (Array.isArray(val)) {
      counts[col] = val.length;
    } else if (col === 'questionOverrides' && val && typeof val === 'object') {
      counts[col] = Object.keys(val as Record<string, unknown>).length;
    } else if (col === 'appConfig' && val && typeof val === 'object') {
      counts[col] = 1;
    } else {
      counts[col] = 0;
    }
  }

  if (counts.schools < 1) {
    errors.push('Thiếu dữ liệu trường học trong bản sao lưu.');
  }
  if (counts.classes < 26) {
    errors.push(`Số lượng lớp học trong bản sao lưu chưa đủ 26 lớp (hiện có ${counts.classes}).`);
  }
  if (counts.teachers < 1) {
    errors.push('Thiếu danh sách giáo viên trong bản sao lưu.');
  }
  if (counts.students === 0) {
    warnings.push('Chưa có hồ sơ học sinh nào trong bảng students (bình thường nếu học sinh chưa chuyển sang tài khoản PIN).');
  }

  const teachersArr = Array.isArray(merged.teachers)
    ? (merged.teachers as Array<{ fullName?: string; username?: string; status?: string }>)
    : [];
  const inactiveTeachersPreserved = teachersArr
    .filter((t) => t?.status === 'inactive')
    .map((t) => `${t.fullName || t.username} (inactive)`);

  return {
    valid: errors.length === 0,
    errors,
    warnings,
    counts,
    inactiveTeachersPreserved,
    hasChecksumMatch,
  };
}

export function verifyIndependentBackupBundle(bundle: Record<string, unknown>): {
  valid: boolean;
  errors: string[];
} {
  const errors: string[] = [];
  const leaked = findSecretKeysDeep(bundle);
  if (leaked.length > 0) {
    errors.push(`Phát hiện khóa nhạy cảm không được phép trong bản sao lưu: ${leaked.slice(0, 5).join(', ')}`);
  }

  const merged = (bundle.mergedCollections || bundle.mergedPreview) as
    | Record<string, unknown>
    | undefined;
  if (!merged || !Array.isArray(merged.schools) || merged.schools.length === 0) {
    errors.push('Thiếu dữ liệu trường học trong bản sao lưu.');
  }
  if (!merged || !Array.isArray(merged.classes) || merged.classes.length < 26) {
    errors.push('Số lượng lớp học trong bản sao lưu chưa đủ 26 lớp.');
  }
  if (!merged || !Array.isArray(merged.teachers) || merged.teachers.length === 0) {
    errors.push('Thiếu danh sách giáo viên trong bản sao lưu.');
  }

  return { valid: errors.length === 0, errors };
}

function triggerBlobDownload(blob: Blob, fileName: string): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = fileName;
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

/**
 * Inspects browser-local custom font and IndexedDB pronunciation audio clips (strictly read-only).
 * Never uploads binary data to Firestore.
 */
export async function inspectLocalTeacherMediaAssets(): Promise<LocalTeacherMediaDiagnostic> {
  const checkedAt = new Date().toISOString();
  let hasCustomFont = false;
  let customFontSizeBytes = 0;

  if (typeof localStorage !== 'undefined') {
    try {
      const fontRaw = localStorage.getItem('ongvang_custom_font_data');
      if (fontRaw && fontRaw.length > 0) {
        hasCustomFont = true;
        customFontSizeBytes = new Blob([fontRaw]).size;
      }
    } catch {}
  }

  let idbAudioClipCount = 0;
  let idbAudioTotalBytes = 0;
  const idbAudioKeys: string[] = [];

  if (typeof window !== 'undefined' && typeof indexedDB !== 'undefined') {
    try {
      const clips = await new Promise<Array<{ key?: string; blob?: Blob }>>((resolve) => {
        const req = indexedDB.open('ongvang_teacher_pronunciation_db_v1', 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains('audio_clips')) {
            db.createObjectStore('audio_clips', { keyPath: 'key' });
          }
        };
        req.onsuccess = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains('audio_clips')) {
            db.close();
            resolve([]);
            return;
          }
          try {
            const tx = db.transaction('audio_clips', 'readonly');
            const store = tx.objectStore('audio_clips');
            const getAllReq = store.getAll();
            getAllReq.onsuccess = () => {
              db.close();
              resolve(Array.isArray(getAllReq.result) ? getAllReq.result : []);
            };
            getAllReq.onerror = () => {
              db.close();
              resolve([]);
            };
          } catch {
            db.close();
            resolve([]);
          }
        };
        req.onerror = () => resolve([]);
      });

      idbAudioClipCount = clips.length;
      for (const c of clips) {
        if (c?.key) idbAudioKeys.push(String(c.key));
        if (c?.blob && typeof c.blob.size === 'number') {
          idbAudioTotalBytes += c.blob.size;
        }
      }
    } catch {}
  }

  return {
    hasCustomFont,
    customFontSizeBytes,
    idbAudioClipCount,
    idbAudioTotalBytes,
    idbAudioKeys,
    checkedAt,
  };
}

function blobToBase64DataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(typeof reader.result === 'string' ? reader.result : '');
    reader.onerror = () => reject(new Error('Không thể đọc dữ liệu âm thanh cục bộ.'));
    reader.readAsDataURL(blob);
  });
}

/**
 * Exports browser-local custom font and IndexedDB pronunciation audio clips into a separate local JSON file
 * so teachers can keep them safely without putting binaries into Firestore.
 */
export async function exportLocalTeacherMediaJson(): Promise<{
  fileName: string;
  hasCustomFont: boolean;
  clipCount: number;
}> {
  const customFontRaw =
    typeof localStorage !== 'undefined' ? localStorage.getItem('ongvang_custom_font_data') : null;

  const exportedClips: Array<{
    key: string;
    category?: string;
    text?: string;
    slug?: string;
    mimeType?: string;
    savedAt?: string;
    dataUrl: string;
  }> = [];

  if (typeof window !== 'undefined' && typeof indexedDB !== 'undefined') {
    const rawClips = await new Promise<any[]>((resolve) => {
      const req = indexedDB.open('ongvang_teacher_pronunciation_db_v1', 1);
      req.onsuccess = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains('audio_clips')) {
          db.close();
          resolve([]);
          return;
        }
        try {
          const tx = db.transaction('audio_clips', 'readonly');
          const getAllReq = tx.objectStore('audio_clips').getAll();
          getAllReq.onsuccess = () => {
            db.close();
            resolve(Array.isArray(getAllReq.result) ? getAllReq.result : []);
          };
          getAllReq.onerror = () => {
            db.close();
            resolve([]);
          };
        } catch {
          db.close();
          resolve([]);
        }
      };
      req.onerror = () => resolve([]);
    });

    for (const c of rawClips) {
      if (c?.blob instanceof Blob) {
        const dataUrl = await blobToBase64DataUrl(c.blob);
        exportedClips.push({
          key: String(c.key || ''),
          category: c.category,
          text: c.text,
          slug: c.slug,
          mimeType: c.mimeType || c.blob.type,
          savedAt: c.savedAt,
          dataUrl,
        });
      }
    }
  }

  const exportedAt = new Date().toISOString();
  const payload = {
    formatVersion: 'ongvang-local-media-backup-v1',
    exportedAt,
    note: 'Tệp sao lưu riêng cho phông chữ tiểu học và giọng đọc ghi âm cục bộ trên trình duyệt giáo viên (không lưu trên Firestore).',
    customFontData: customFontRaw || null,
    pronunciationAudioClips: exportedClips,
  };

  const fileName = `ongvang-backup-media-cuc-bo-${exportedAt.slice(0, 10)}.json`;
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: 'application/json;charset=utf-8',
  });
  triggerBlobDownload(blob, fileName);

  return {
    fileName,
    hasCustomFont: Boolean(customFontRaw),
    clipCount: exportedClips.length,
  };
}

/**
 * Primary Super Admin Backup:
 * - Reads directly from Firestore across all 12 collections (works on Vercel without Express API)
 * - Optionally merges Express dev API if reachable (ignored cleanly on 404/network error)
 * - Strips all secrets/PINs, computes SHA-256, validates via dry-run validator, and downloads JSON.
 */
export async function downloadIndependentDataBackup(): Promise<IndependentBackupSummary> {
  const warnings: string[] = [];

  // 1. Direct Firestore read (12 persistent collections, no 500-item cap)
  let firestoreCollections = {
    schools: [] as Record<string, any>[],
    classes: [] as Record<string, any>[],
    teachers: [] as Record<string, any>[],
    teacherAccess: [] as Record<string, any>[],
    students: [] as Record<string, any>[],
    studentAdaptive: [] as Record<string, any>[],
    assignments: [] as Record<string, any>[],
    submissions: [] as Record<string, any>[],
    results: [] as Record<string, any>[],
    customQuestions: [] as Record<string, any>[],
    questionOverrides: [] as Record<string, any>[],
    appConfig: [] as Record<string, any>[],
  };
  let hasFirestoreData = false;

  if (isFirebaseSuperAdminSignedIn()) {
    try {
      const fsRes = await fetchAllFirestoreCollectionsForBackup();
      firestoreCollections = stripSecretsDeep(
        fsRes.collections
      ) as typeof firestoreCollections;
      warnings.push(...fsRes.warnings);
      hasFirestoreData =
        firestoreCollections.schools.length > 0 ||
        firestoreCollections.classes.length > 0 ||
        firestoreCollections.teachers.length > 0;
    } catch (err: any) {
      warnings.push(
        `Không thể đọc trực tiếp Firestore: ${err?.message || 'lỗi kết nối hoặc chưa đăng nhập Google Quản trị chính'}`
      );
    }
  } else {
    warnings.push(
      'Chưa phát hiện phiên Firebase Google của Quản trị viên chính; hệ thống sẽ thử đọc nguồn dự phòng.'
    );
  }

  // 2. Optional Express server read (works in local dev, gracefully skipped on Vercel static build)
  let serverData: Record<string, unknown> = {};
  let serverIntegritySha256: string | null = null;
  let exportedBy = 'Võ Thị Hồng Đào';
  let hasServerData = false;

  try {
    const response = await fetch('/api/admin/backup/data', {
      method: 'GET',
      headers: {
        ...getAuthHeaders(),
      },
      credentials: 'include',
      cache: 'no-store',
    });
    if (response.ok) {
      const serverPayload = await response.json();
      serverData = (stripSecretsDeep(serverPayload.data || {}) || {}) as Record<string, unknown>;
      serverIntegritySha256 = serverPayload.integritySha256 || null;
      if (serverPayload.exportedBy) exportedBy = serverPayload.exportedBy;
      hasServerData = true;
    }
  } catch {
    // Expected on Vercel static/serverless deployment without Express server
  }

  if (!hasFirestoreData && !hasServerData) {
    throw new Error(
      'Cần đăng nhập Google bằng tài khoản Quản trị viên chính để đọc trực tiếp 12 bảng dữ liệu từ Firestore.'
    );
  }

  // 3. Browser local cache (merged safely without overriding Firestore authoritative records)
  const localOverridesObj = safeReadLocalJson<Record<string, any>>(
    SAFE_LOCAL_KEYS.bankQuestionOverrides,
    {}
  );
  const localOverridesArr = Object.entries(localOverridesObj || {}).map(([id, val]) => ({
    id,
    ...(val && typeof val === 'object' ? val : {}),
  }));
  const localAuthor = safeReadLocalJson<Record<string, any> | null>(
    SAFE_LOCAL_KEYS.authorInfo,
    null
  );

  const browserData = stripSecretsDeep({
    schools: safeReadLocalJson(SAFE_LOCAL_KEYS.schools, []),
    classes: safeReadLocalJson(SAFE_LOCAL_KEYS.classes, []),
    teachers: safeReadLocalJson(SAFE_LOCAL_KEYS.teachers, []),
    students: safeReadLocalJson(SAFE_LOCAL_KEYS.students, []),
    assignments: safeReadLocalJson(SAFE_LOCAL_KEYS.assignments, []),
    submissions: safeReadLocalJson(SAFE_LOCAL_KEYS.submissions, []),
    results: safeReadLocalJson(SAFE_LOCAL_KEYS.results, []),
    pendingSyncResults: safeReadLocalJson(SAFE_LOCAL_KEYS.pendingSyncResults, []),
    customQuestions: safeReadLocalJson(SAFE_LOCAL_KEYS.customQuestions, []),
    bankCustomQuestions: safeReadLocalJson(SAFE_LOCAL_KEYS.bankCustomQuestions, []),
    questionOverrides: localOverridesArr,
    appConfig: localAuthor ? [{ _docId: 'authorInfo', id: 'authorInfo', ...localAuthor }] : [],
  }) as Record<string, unknown>;

  const pendingExtractedResults = (
    (browserData.pendingSyncResults as Array<any>) || []
  ).map((p) => (p && typeof p === 'object' && p.result ? p.result : p));

  const mergedCollections: Record<BackupCollectionName, any[]> = {
    schools: mergeByIdPreservingInactive(
      mergeByIdPreservingInactive(
        firestoreCollections.schools,
        (serverData.schools as any[]) || []
      ),
      (browserData.schools as any[]) || []
    ),
    classes: mergeByIdPreservingInactive(
      mergeByIdPreservingInactive(
        firestoreCollections.classes,
        (serverData.classes as any[]) || []
      ),
      (browserData.classes as any[]) || []
    ),
    teachers: mergeByIdPreservingInactive(
      mergeByIdPreservingInactive(
        firestoreCollections.teachers,
        (serverData.teachers as any[]) || []
      ),
      (browserData.teachers as any[]) || []
    ),
    teacherAccess: firestoreCollections.teacherAccess,
    students: mergeByIdPreservingInactive(
      firestoreCollections.students,
      (browserData.students as any[]) || []
    ),
    studentAdaptive: firestoreCollections.studentAdaptive,
    assignments: mergeByIdPreservingInactive(
      mergeByIdPreservingInactive(
        firestoreCollections.assignments,
        (serverData.assignments as any[]) || []
      ),
      (browserData.assignments as any[]) || []
    ),
    submissions: mergeByIdPreservingInactive(
      mergeByIdPreservingInactive(
        firestoreCollections.submissions,
        (serverData.submissions as any[]) || []
      ),
      (browserData.submissions as any[]) || []
    ),
    results: mergeByIdPreservingInactive(
      mergeByIdPreservingInactive(
        firestoreCollections.results,
        (serverData.results as any[]) || []
      ),
      [
        ...((browserData.results as any[]) || []),
        ...pendingExtractedResults,
      ]
    ),
    customQuestions: mergeByIdPreservingInactive(
      firestoreCollections.customQuestions,
      [
        ...((browserData.customQuestions as any[]) || []),
        ...((browserData.bankCustomQuestions as any[]) || []),
      ]
    ),
    questionOverrides: mergeByIdPreservingInactive(
      firestoreCollections.questionOverrides,
      (browserData.questionOverrides as any[]) || []
    ),
    appConfig: mergeByIdPreservingInactive(
      firestoreCollections.appConfig,
      (browserData.appConfig as any[]) || []
    ),
  };

  const exportedAt = new Date().toISOString();
  const source: IndependentBackupSummary['source'] = hasFirestoreData
    ? hasServerData
      ? 'firestore_and_server'
      : 'firestore_direct'
    : 'fallback_server_browser';

  const payloadCore = {
    formatVersion: 'ongvang-independent-backup-v2-firestore-direct',
    exportedAt,
    exportedBy,
    source,
    privacyNotice:
      'Tệp sao lưu chứa họ tên và kết quả học tập của học sinh (không chứa mật khẩu, mã PIN hay phiên đăng nhập). Vui lòng lưu trữ riêng tư trên máy tính cá nhân hoặc Google Drive cá nhân, không chia sẻ công khai.',
    notBackedUpNotice: [
      'Tài khoản xác thực Firebase Authentication (email/UID/mã PIN nội bộ) không thể xuất ra JSON từ trình duyệt.',
      'Phông chữ tiểu học tải riêng (ongvang_custom_font_data) và giọng đọc ghi âm cục bộ trong IndexedDB cần xuất bằng nút sao lưu media cục bộ riêng nếu có.',
    ],
    firestoreWarnings: warnings,
    serverIntegritySha256,
    firestoreData: firestoreCollections,
    serverData,
    browserData,
    mergedCollections,
    // Keep legacy key alias for backward compatibility with older validators
    mergedPreview: mergedCollections,
  };

  const integritySha256 = await sha256Hex(JSON.stringify(payloadCore));
  const finalBundle = {
    ...payloadCore,
    integritySha256,
  };

  const dryRun = await validateBackupBundleForRestore(finalBundle);
  if (!dryRun.valid) {
    throw new Error(`Kiểm tra tính đầy đủ bản sao lưu không đạt: ${dryRun.errors.join(' ')}`);
  }

  const dateTag = exportedAt.slice(0, 10);
  const fileName = `ongvang-backup-firestore-12bang-${dateTag}.json`;
  const blob = new Blob([JSON.stringify(finalBundle, null, 2)], {
    type: 'application/json;charset=utf-8',
  });
  triggerBlobDownload(blob, fileName);

  const countCollections = (obj: Record<string, any>): Record<BackupCollectionName, number> => {
    const out = emptyCollectionCounts();
    for (const col of BACKUP_COLLECTION_NAMES) {
      out[col] = Array.isArray(obj[col]) ? obj[col].length : 0;
    }
    return out;
  };

  const countPartial = (obj: Record<string, unknown>) => ({
    schools: Array.isArray(obj.schools) ? obj.schools.length : 0,
    classes: Array.isArray(obj.classes) ? obj.classes.length : 0,
    teachers: Array.isArray(obj.teachers) ? obj.teachers.length : 0,
    students: Array.isArray(obj.students) ? obj.students.length : 0,
    assignments: Array.isArray(obj.assignments) ? obj.assignments.length : 0,
    submissions: Array.isArray(obj.submissions) ? obj.submissions.length : 0,
    results: Array.isArray(obj.results) ? obj.results.length : 0,
    customQuestions: Array.isArray(obj.customQuestions) ? obj.customQuestions.length : 0,
  });

  return {
    fileName,
    exportedAt,
    source,
    integritySha256,
    firestoreCounts: countCollections(firestoreCollections),
    serverCounts: countPartial(serverData),
    browserCounts: countPartial(browserData),
    mergedCounts: dryRun.counts,
    inactiveTeachersPreserved: dryRun.inactiveTeachersPreserved,
    warnings: [...warnings, ...dryRun.warnings],
    verified: true,
  };
}

export async function downloadIndependentSourceBackup(): Promise<{
  fileName: string;
  sizeBytes: number;
}> {
  const response = await fetch('/api/admin/backup/source', {
    method: 'GET',
    headers: {
      ...getAuthHeaders(),
    },
    credentials: 'include',
    cache: 'no-store',
  });

  if (!response.ok) {
    let errMsg = `Không thể tải bản sao lưu mã nguồn (HTTP ${response.status}). Lưu ý: nút tải mã nguồn chỉ hoạt động trên máy chủ phát triển cục bộ; trên Vercel hãy sao lưu mã nguồn từ kho GitHub.`;
    try {
      const errJson = await response.json();
      if (errJson?.error) errMsg = errJson.error;
    } catch {}
    throw new Error(errMsg);
  }

  const blob = await response.blob();
  if (!blob || blob.size < 1024) {
    throw new Error('Tệp sao lưu mã nguồn trả về không đầy đủ.');
  }

  const dateTag = getTodayYmdVietnam();
  const fileName = `ongvang-backup-ma-nguon-${dateTag}.tar.gz`;
  triggerBlobDownload(blob, fileName);

  return {
    fileName,
    sizeBytes: blob.size,
  };
}

export async function downloadIndependentSourceZipBackup(): Promise<{
  fileName: string;
  sizeBytes: number;
}> {
  const response = await fetch('/api/admin/backup/source-zip', {
    method: 'GET',
    headers: {
      ...getAuthHeaders(),
    },
    credentials: 'include',
    cache: 'no-store',
  });

  if (!response.ok) {
    let errMsg = `Không thể tải bản sao lưu mã nguồn ZIP (HTTP ${response.status}). Lưu ý: nút tải mã nguồn chỉ hoạt động trên máy chủ phát triển cục bộ; trên Vercel hãy sao lưu mã nguồn từ kho GitHub.`;
    try {
      const errJson = await response.json();
      if (errJson?.error) errMsg = errJson.error;
    } catch {}
    throw new Error(errMsg);
  }

  const blob = await response.blob();
  if (!blob || blob.size < 1024) {
    throw new Error('Tệp sao lưu mã nguồn ZIP trả về không đầy đủ.');
  }

  const dateTag = getTodayYmdVietnam();
  const fileName = `ongvang-backup-ma-nguon-${dateTag}.zip`;
  triggerBlobDownload(blob, fileName);

  return {
    fileName,
    sizeBytes: blob.size,
  };
}

export async function downloadFirestoreRulesBackup(): Promise<{
  fileName: string;
  sizeBytes: number;
  sha256: string;
  source: 'server_live_file' | 'bundled_snapshot';
}> {
  let rulesText = '';
  let source: 'server_live_file' | 'bundled_snapshot' = 'server_live_file';

  try {
    const response = await fetch('/api/admin/backup/firestore-rules', {
      method: 'GET',
      headers: {
        ...getAuthHeaders(),
      },
      credentials: 'include',
      cache: 'no-store',
    });
    if (response.ok) {
      const txt = await response.text();
      if (txt.includes('rules_version') && txt.includes('service cloud.firestore')) {
        rulesText = txt;
        source = 'server_live_file';
      }
    }
  } catch {
    // Fall back to static bundled firestore.rules snapshot below
  }

  if (!rulesText) {
    if (!isFirebaseSuperAdminSignedIn()) {
      throw new Error('Chỉ Quản trị viên chính đã đăng nhập Google mới được tải quy tắc bảo mật Firestore.');
    }
    const rulesModule = await import('../../firestore.rules?raw');
    const bundledRules = typeof rulesModule?.default === 'string' ? rulesModule.default : '';
    if (!bundledRules || !bundledRules.includes('service cloud.firestore')) {
      throw new Error('Không thể đọc nội dung tệp firestore.rules mới nhất.');
    }
    rulesText = bundledRules;
    source = 'bundled_snapshot';
  }

  const sha256 = await sha256Hex(rulesText);
  const dateTag = getTodayYmdVietnam();
  const fileName = `ongvang-firestore-rules-${dateTag}.rules`;
  const blob = new Blob([rulesText], { type: 'text/plain;charset=utf-8' });
  triggerBlobDownload(blob, fileName);

  return {
    fileName,
    sizeBytes: blob.size,
    sha256,
    source,
  };
}
