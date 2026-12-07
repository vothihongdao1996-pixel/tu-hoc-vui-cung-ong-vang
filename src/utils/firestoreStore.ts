/**
 * Minimal Firestore Persistent Storage Client Layer (Ready for Controlled Activation)
 * - Uses the provisioned free-tier Firestore database from firebase-applet-config.json
 * - Strictly enforces blueprint schema constraints & never writes passwords/hashes
 * - Implements startup testConnection() and structured handleFirestoreError()
 * - Does NOT alter UI, 40 games, Google OAuth flow, or migrate real student data automatically
 */

import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import {
  getFirestore,
  doc,
  getDoc,
  getDocFromServer,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  runTransaction,
  collection,
  query,
  where,
  orderBy,
  startAfter,
  documentId,
  limit,
  onSnapshot,
  serverTimestamp,
  Firestore,
  type Query,
  type QuerySnapshot,
  type QueryDocumentSnapshot,
  type DocumentData,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import type {
  SchoolEntity,
  ClassEntity,
  TeacherAccount,
  AssignmentItem,
  AssignmentSubmission,
  GameResultRecord,
  StudentProfile,
  StudentProgressSummary,
  StudentAdaptiveCloudDoc,
  QuestionOverrideCloudDoc,
  AuthorInfo,
} from '../types';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);

// CRITICAL: Pass firebaseConfig.firestoreDatabaseId so SDK connects to the exact provisioned database
const db: Firestore = firebaseConfig.firestoreDatabaseId
  ? getFirestore(app, firebaseConfig.firestoreDatabaseId)
  : getFirestore(app);

export function getFirestoreInstance(): Firestore {
  return db;
}

export function getFirestoreConfigSummary() {
  return {
    projectId: firebaseConfig.projectId || '',
    firestoreDatabaseId: firebaseConfig.firestoreDatabaseId || '(default)',
    configured: Boolean(firebaseConfig.projectId && firebaseConfig.firestoreDatabaseId),
  };
}

export function getCurrentFirebaseAuthUser() {
  return auth.currentUser;
}

export function isFirebaseVerifiedUserSignedIn(): boolean {
  return Boolean(auth.currentUser && auth.currentUser.email && auth.currentUser.emailVerified);
}

export function isFirebaseSuperAdminSignedIn(): boolean {
  return Boolean(
    auth.currentUser &&
      auth.currentUser.emailVerified &&
      (auth.currentUser.email || '').trim().toLowerCase() === 'vothihongdao1996@gmail.com'
  );
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid ?? null,
      email: auth.currentUser?.email ?? null,
      emailVerified: auth.currentUser?.emailVerified ?? null,
      isAnonymous: auth.currentUser?.isAnonymous ?? null,
      tenantId: auth.currentUser?.tenantId ?? null,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

/**
 * Converts technical Firestore/Firebase errors (including JSON-serialized handleFirestoreError payloads)
 * into short, clear Vietnamese messages suitable for UI display without exposing UIDs, emails, or tokens.
 */
export function formatFriendlyFirestoreError(
  error: unknown,
  fallbackMessage = 'Không thể thực hiện thao tác lúc này. Vui lòng thử lại sau.'
): string {
  const rawMessage = error instanceof Error ? error.message : String(error || '');
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code?: unknown }).code || '')
      : '';

  // Preserve clean, already-localized business validation messages (never containing JSON/UID/email)
  const trimmed = rawMessage.trim();
  const looksTechnical =
    trimmed.startsWith('{') ||
    trimmed.includes('"authInfo"') ||
    trimmed.includes('"userId"') ||
    trimmed.includes('FirebaseError') ||
    trimmed.includes('Missing or insufficient permissions') ||
    trimmed.includes('permission-denied') ||
    trimmed.includes('@');

  if (trimmed && !looksTechnical) {
    return trimmed;
  }

  // Extract underlying error text if wrapped in handleFirestoreError JSON
  let innerText = rawMessage;
  if (trimmed.startsWith('{')) {
    try {
      const parsed = JSON.parse(trimmed);
      if (parsed && typeof parsed.error === 'string') {
        innerText = parsed.error;
      }
    } catch {
      // ignore JSON parse errors
    }
  }

  const combined = `${code} ${innerText}`.toLowerCase();

  if (
    combined.includes('permission-denied') ||
    combined.includes('missing or insufficient permissions') ||
    combined.includes('unauthorized')
  ) {
    return 'Bạn chưa có quyền thực hiện thao tác này hoặc phiên đăng nhập Google cần được xác thực lại. Vui lòng đăng nhập lại bằng tài khoản Google đã được phân quyền.';
  }
  if (combined.includes('failed-precondition') || combined.includes('aborted')) {
    return 'Dữ liệu hồ sơ vừa được cập nhật ở một phiên khác. Vui lòng tải lại danh sách và kiểm tra trạng thái mới nhất.';
  }
  if (
    combined.includes('unavailable') ||
    combined.includes('client is offline') ||
    combined.includes('network')
  ) {
    return 'Không thể kết nối tới máy chủ dữ liệu. Vui lòng kiểm tra kết nối mạng và thử lại.';
  }
  if (combined.includes('resource-exhausted') || combined.includes('quota')) {
    return 'Hệ thống tạm thời vượt giới hạn truy cập trong ngày. Vui lòng thử lại sau.';
  }

  return fallbackMessage;
}

export interface StudentResultStarBreakdown {
  totalResultStars: number;
  totalResultRounds: number;
  cloudCreditedStars: number;
  cloudCreditedRounds: number;
  legacyUncreditedStars: number;
  legacyUncreditedRounds: number;
  suggestedLegacyStarsToAdd: number;
  isLegacyReviewed: boolean;
  approvedLegacyStars: number;
  unrecognizedLegacyStars: number;
}

/**
 * Separates a student's Firestore game results into:
 * 1) Post-PIN cloud rounds (r.studentAuthUid === student.authUid or r.id === student.lastAppliedRoundId),
 *    whose stars were ALREADY atomically credited to students/{authUid}.starsCount.
 * 2) Pre-PIN legacy rounds (without matching studentAuthUid), which have NOT yet been added to starsCount.
 * Also accounts for legacyStarsStatus ('approved' | 'rejected') so approved/rejected legacy stars are
 * never mislabeled as pending/uncredited or suggested for double-crediting.
 */
export function computeStudentResultStarBreakdown(
  student: Pick<
    StudentProfile,
    | 'id'
    | 'authUid'
    | 'starsCount'
    | 'legacyStarsClaimed'
    | 'legacyStarsStatus'
    | 'legacyStarsApprovedCount'
    | 'lastAppliedRoundId'
  >,
  results: GameResultRecord[]
): StudentResultStarBreakdown {
  const normStudentId = (student.id || '').trim().toUpperCase();
  const studentAuthUid = (student.authUid || '').trim();
  const lastAppliedRoundId = (student.lastAppliedRoundId || '').trim();
  const claimed = Math.max(0, Math.round(student.legacyStarsClaimed || 0));
  const status = student.legacyStarsStatus || 'none';
  const isLegacyReviewed = status === 'approved' || status === 'rejected';
  const approvedLegacyStars =
    status === 'approved'
      ? Math.max(
          0,
          Math.min(
            claimed,
            Math.round(
              typeof student.legacyStarsApprovedCount === 'number'
                ? student.legacyStarsApprovedCount
                : claimed
            )
          )
        )
      : 0;
  const unrecognizedLegacyStars = isLegacyReviewed
    ? Math.max(0, claimed - approvedLegacyStars)
    : 0;

  let cloudCreditedStars = 0;
  let cloudCreditedRounds = 0;
  let legacyUncreditedStars = 0;
  let legacyUncreditedRounds = 0;

  for (const r of results) {
    const rAuthUid = (r.studentAuthUid || '').trim();
    const rStudentId = (r.studentId || '').trim().toUpperCase();
    const matchesByUid = Boolean(studentAuthUid && rAuthUid && rAuthUid === studentAuthUid);
    const matchesByCode = Boolean(normStudentId && rStudentId && rStudentId === normStudentId);

    if (!matchesByUid && !matchesByCode) continue;

    // If a result belongs to a DIFFERENT cloud authUid despite sharing a code, ignore it
    if (rAuthUid && studentAuthUid && rAuthUid !== studentAuthUid) continue;

    const rawEarned = typeof r.starsEarned === 'number' ? r.starsEarned : r.totalCorrect || 0;
    const earned = Math.max(0, Math.round(rawEarned));

    const isAlreadyCreditedCloudRound =
      matchesByUid || Boolean(lastAppliedRoundId && r.id === lastAppliedRoundId);

    if (isAlreadyCreditedCloudRound) {
      cloudCreditedStars += earned;
      cloudCreditedRounds += 1;
    } else {
      legacyUncreditedStars += earned;
      legacyUncreditedRounds += 1;
    }
  }

  const totalResultStars = cloudCreditedStars + legacyUncreditedStars;
  const totalResultRounds = cloudCreditedRounds + legacyUncreditedRounds;
  const suggestedLegacyStarsToAdd = isLegacyReviewed
    ? 0
    : Math.min(claimed, legacyUncreditedStars);

  return {
    totalResultStars,
    totalResultRounds,
    cloudCreditedStars,
    cloudCreditedRounds,
    legacyUncreditedStars,
    legacyUncreditedRounds,
    suggestedLegacyStarsToAdd,
    isLegacyReviewed,
    approvedLegacyStars,
    unrecognizedLegacyStars,
  };
}

/**
 * Verifies Firestore connectivity without writing or reading any real user data.
 */
export async function testFirestoreConnection(): Promise<{
  reachable: boolean;
  offline: boolean;
  message: string;
}> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    return { reachable: true, offline: false, message: 'Firestore kết nối thành công.' };
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error);
    if (msg.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
      return {
        reachable: false,
        offline: true,
        message: 'Không thể kết nối Firestore (client is offline). Vui lòng kiểm tra cấu hình Firebase.',
      };
    }
    // Permission-denied on denied /test/connection confirms Firestore server responded and rules are active
    if (msg.toLowerCase().includes('permission') || msg.toLowerCase().includes('insufficient')) {
      return {
        reachable: true,
        offline: false,
        message: 'Firestore đang hoạt động và bộ quy tắc bảo mật mặc định từ chối đang có hiệu lực.',
      };
    }
    return { reachable: false, offline: false, message: msg };
  }
}

// ==================== BLUEPRINT-VALIDATED PAYLOAD SANITIZERS ====================

const ID_PATTERN = /^[a-zA-Z0-9_-]+$/;
const CODE_PATTERN = /^[A-Z0-9_-]+$/;
const USERNAME_PATTERN = /^[a-z0-9._-]+$/;
const OWNER_EMAIL = 'vothihongdao1996@gmail.com';

function sanitizeId(raw: string, maxLen = 64): string {
  const cleaned = String(raw || '').trim().slice(0, maxLen);
  if (!cleaned || !ID_PATTERN.test(cleaned)) {
    throw new Error(`Mã định danh không hợp lệ theo lược đồ Firestore: "${cleaned}"`);
  }
  return cleaned;
}

function clampString(raw: unknown, maxLen: number): string {
  return String(raw ?? '').trim().slice(0, maxLen);
}

export function buildSchoolDocPayload(school: SchoolEntity) {
  const id = sanitizeId(school.id, 64);
  const code = clampString(school.code, 32).toUpperCase();
  if (!CODE_PATTERN.test(code)) {
    throw new Error(`Mã trường không hợp lệ: "${code}"`);
  }
  return {
    id,
    code,
    name: clampString(school.name, 160),
    ...(school.province ? { province: clampString(school.province, 80) } : {}),
    academicYear: clampString(school.academicYear || '2025-2026', 20),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
}

export function buildClassDocPayload(cls: ClassEntity) {
  const id = sanitizeId(cls.id, 64);
  const schoolId = sanitizeId(cls.schoolId, 64);
  const joinCode = clampString(cls.joinCode, 32).toUpperCase();
  if (!CODE_PATTERN.test(joinCode)) {
    throw new Error(`Mã lớp không hợp lệ: "${joinCode}"`);
  }
  return {
    id,
    schoolId,
    schoolName: clampString(cls.schoolName, 160),
    name: clampString(cls.name, 32),
    academicYear: clampString(cls.academicYear || '2025-2026', 20),
    joinCode,
    ...(typeof cls.studentCount === 'number'
      ? { studentCount: Math.max(0, Math.min(100, Math.round(cls.studentCount))) }
      : {}),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
}

/**
 * Strips all passwords/hashes and strictly enforces sole Super Admin & inactive preservation.
 */
export function buildTeacherDocPayload(teacher: TeacherAccount, sessionVersion = 1) {
  const id = sanitizeId(teacher.id, 64);
  const username = clampString(teacher.username, 64).toLowerCase();
  if (!USERNAME_PATTERN.test(username)) {
    throw new Error(`Tên đăng nhập không hợp lệ: "${username}"`);
  }
  const email = teacher.email ? clampString(teacher.email, 160).toLowerCase() : undefined;
  const isOwner = id === 'gv-dao' || username === 'giaovien.dao' || email === OWNER_EMAIL;

  const safeRole: TeacherAccount['role'] = isOwner
    ? 'quan_tri_chinh'
    : teacher.role === 'quan_tri_truong'
    ? 'quan_tri_truong'
    : 'giao_vien';

  const safeStatus: 'active' | 'pending' | 'inactive' = isOwner
    ? 'active'
    : teacher.status === 'inactive'
    ? 'inactive'
    : teacher.status === 'pending'
    ? 'pending'
    : 'active';

  const assignedClasses = (teacher.assignedClasses || [])
    .map((c) => clampString(c, 80))
    .filter(Boolean)
    .slice(0, 30);
  const assignedClassIds = (teacher.assignedClassIds || [])
    .map((cid) => clampString(cid, 80))
    .filter((cid) => ID_PATTERN.test(cid))
    .slice(0, 30);

  const avatarUrl =
    teacher.avatarUrl && /^https:\/\/.{1,492}$/.test(teacher.avatarUrl.trim())
      ? teacher.avatarUrl.trim()
      : undefined;

  return {
    id,
    username,
    fullName: clampString(teacher.fullName, 120),
    role: safeRole,
    status: safeStatus,
    schoolId: sanitizeId(teacher.schoolId || 'sch-tdn-01', 64),
    schoolName: clampString(teacher.schoolName || 'Trường Tiểu học Trần Đại Nghĩa', 160),
    assignedClasses,
    assignedClassIds,
    ...(email ? { email } : {}),
    ...(avatarUrl ? { avatarUrl } : {}),
    ...(safeStatus === 'inactive' && teacher.disabledAt
      ? { disabledAt: clampString(teacher.disabledAt, 40) }
      : {}),
    ...(safeStatus === 'inactive' && teacher.disabledBy
      ? { disabledBy: clampString(teacher.disabledBy, 120) }
      : {}),
    ...(safeStatus === 'active' && teacher.reactivatedAt
      ? { reactivatedAt: clampString(teacher.reactivatedAt, 40) }
      : {}),
    sessionVersion: Math.max(1, Math.min(100000, Math.round(sessionVersion))),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
}

function normalizeLookupText(raw?: string): string {
  return String(raw || '')
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

export interface VerifiedSchoolClassRef {
  schoolId: string;
  schoolName: string;
  classId: string;
  className: string;
}

/**
 * Strictly verifies school and class identity before mapping schoolId/classId.
 * Never guesses or silently falls back to a different school or class.
 */
export function resolveVerifiedSchoolAndClass(
  input: {
    schoolId?: string;
    schoolName?: string;
    classId?: string;
    className?: string;
  },
  schools: SchoolEntity[],
  classes: ClassEntity[]
): VerifiedSchoolClassRef {
  let matchedSchool: SchoolEntity | undefined;

  if (input.schoolId && input.schoolId.trim()) {
    const cleanSchoolId = sanitizeId(input.schoolId, 64);
    matchedSchool = schools.find((s) => s.id === cleanSchoolId);
    if (!matchedSchool) {
      throw new Error(`Không tìm thấy trường với mã schoolId="${cleanSchoolId}" — từ chối tự ý gán trường.`);
    }
    if (
      input.schoolName &&
      normalizeLookupText(input.schoolName) !== normalizeLookupText(matchedSchool.name)
    ) {
      throw new Error(
        `Tên trường "${input.schoolName}" không khớp với schoolId="${cleanSchoolId}" ("${matchedSchool.name}") — từ chối ánh xạ sai trường.`
      );
    }
  } else {
    const targetSchoolName = normalizeLookupText(input.schoolName);
    if (!targetSchoolName) {
      throw new Error('Thiếu cả schoolId và schoolName — không thể xác minh trường học.');
    }
    const candidates = schools.filter((s) => normalizeLookupText(s.name) === targetSchoolName);
    if (candidates.length !== 1) {
      throw new Error(
        candidates.length === 0
          ? `Không tìm thấy trường khớp chính xác với "${input.schoolName}" — từ chối tự ý gán trường.`
          : `Phát hiện ${candidates.length} trường trùng tên "${input.schoolName}" — cần xác minh schoolId rõ ràng.`
      );
    }
    matchedSchool = candidates[0];
  }

  let matchedClass: ClassEntity | undefined;
  const schoolClasses = classes.filter((c) => c.schoolId === matchedSchool!.id);

  if (input.classId && input.classId.trim()) {
    const cleanClassId = sanitizeId(input.classId, 64);
    matchedClass = schoolClasses.find((c) => c.id === cleanClassId);
    if (!matchedClass) {
      throw new Error(
        `Không tìm thấy lớp classId="${cleanClassId}" thuộc trường "${matchedSchool.name}" — từ chối ánh xạ sai lớp.`
      );
    }
    if (
      input.className &&
      normalizeLookupText(input.className) !== normalizeLookupText(matchedClass.name)
    ) {
      throw new Error(
        `Tên lớp "${input.className}" không khớp với classId="${cleanClassId}" ("${matchedClass.name}") — từ chối ánh xạ sai lớp.`
      );
    }
  } else {
    const targetClassName = normalizeLookupText(input.className);
    if (!targetClassName) {
      throw new Error('Thiếu cả classId và className — không thể xác minh lớp học.');
    }
    const candidates = schoolClasses.filter((c) => normalizeLookupText(c.name) === targetClassName);
    if (candidates.length !== 1) {
      throw new Error(
        candidates.length === 0
          ? `Không tìm thấy lớp "${input.className}" trong trường "${matchedSchool.name}" — từ chối tự ý gán lớp.`
          : `Phát hiện ${candidates.length} lớp trùng tên "${input.className}" trong trường "${matchedSchool.name}" — cần xác minh classId rõ ràng.`
      );
    }
    matchedClass = candidates[0];
  }

  return {
    schoolId: matchedSchool.id,
    schoolName: matchedSchool.name,
    classId: matchedClass.id,
    className: matchedClass.name,
  };
}

export function buildSubmissionDocPayload(
  submission: AssignmentSubmission,
  schools: SchoolEntity[],
  classes: ClassEntity[]
) {
  const verified = resolveVerifiedSchoolAndClass(submission, schools, classes);
  const id = sanitizeId(submission.id, 80);
  const assignmentId = sanitizeId(submission.assignmentId, 80);
  const studentId = sanitizeId(submission.studentId, 80);
  const totalQuestions = Math.round(submission.totalQuestions);
  const score = Math.round(submission.score);
  const correctFirstTry = Math.round(submission.correctFirstTry);

  if (totalQuestions < 1 || totalQuestions > 50) {
    throw new Error(`Số câu hỏi bài nộp không hợp lệ: ${totalQuestions}`);
  }
  if (score < 0 || score > totalQuestions) {
    throw new Error(`Điểm bài nộp (${score}) vượt quá tổng số câu (${totalQuestions}).`);
  }
  if (correctFirstTry < 0 || correctFirstTry > totalQuestions) {
    throw new Error(`Số câu đúng lần đầu (${correctFirstTry}) vượt quá tổng số câu (${totalQuestions}).`);
  }

  const firstAttemptTotal =
    typeof submission.firstAttemptTotalQuestions === 'number'
      ? Math.round(submission.firstAttemptTotalQuestions)
      : undefined;
  const firstAttemptScore =
    typeof submission.firstAttemptScore === 'number'
      ? Math.round(submission.firstAttemptScore)
      : undefined;

  if (firstAttemptTotal !== undefined && (firstAttemptTotal < 1 || firstAttemptTotal > 50)) {
    throw new Error(`firstAttemptTotalQuestions không hợp lệ: ${firstAttemptTotal}`);
  }
  if (firstAttemptScore !== undefined) {
    const maxFirst = firstAttemptTotal ?? totalQuestions;
    if (firstAttemptScore < 0 || firstAttemptScore > maxFirst) {
      throw new Error(`firstAttemptScore (${firstAttemptScore}) vượt quá giới hạn (${maxFirst}).`);
    }
  }

  const studentAuthUid = submission.studentAuthUid
    ? sanitizeId(submission.studentAuthUid, 128)
    : undefined;

  return {
    id,
    assignmentId,
    studentId,
    ...(studentAuthUid ? { studentAuthUid } : {}),
    studentName: clampString(submission.studentName, 120),
    schoolId: verified.schoolId,
    schoolName: verified.schoolName,
    classId: verified.classId,
    className: verified.className,
    score,
    totalQuestions,
    ...(typeof submission.convertedScore10 === 'number'
      ? { convertedScore10: Math.max(0, Math.min(10, Number(submission.convertedScore10))) }
      : {}),
    correctFirstTry,
    starsEarned: Math.max(0, Math.min(500, Math.round(submission.starsEarned || 0))),
    durationSeconds: Math.max(0, Math.min(7200, Math.round(submission.durationSeconds || 0))),
    isCompleted: Boolean(submission.isCompleted),
    ...(typeof submission.attemptNumber === 'number'
      ? { attemptNumber: Math.max(1, Math.min(50, Math.round(submission.attemptNumber))) }
      : {}),
    ...(typeof submission.isRetry === 'boolean' ? { isRetry: submission.isRetry } : {}),
    ...(typeof submission.isLateSubmission === 'boolean'
      ? { isLateSubmission: submission.isLateSubmission }
      : {}),
    ...(firstAttemptScore !== undefined ? { firstAttemptScore } : {}),
    ...(firstAttemptTotal !== undefined ? { firstAttemptTotalQuestions: firstAttemptTotal } : {}),
    submittedAt: clampString(submission.submittedAt || new Date().toISOString(), 40),
    createdAt: serverTimestamp(),
  };
}

export function buildGameResultDocPayload(
  result: GameResultRecord,
  schools: SchoolEntity[],
  classes: ClassEntity[],
  options?: { allowTeacherMetadata?: boolean }
) {
  const verified = resolveVerifiedSchoolAndClass(result, schools, classes);
  const id = sanitizeId(result.id, 80);
  const studentId = sanitizeId(result.studentId, 80);
  const totalQuestions = Math.round(result.totalQuestions);
  const totalCorrect = Math.round(result.totalCorrect);
  const correctFirstTry = Math.round(result.correctFirstTry);

  if (totalQuestions < 1 || totalQuestions > 100) {
    throw new Error(`totalQuestions không hợp lệ: ${totalQuestions}`);
  }
  if (totalCorrect < 0 || totalCorrect > totalQuestions) {
    throw new Error(`totalCorrect (${totalCorrect}) vượt quá totalQuestions (${totalQuestions}).`);
  }
  if (correctFirstTry < 0 || correctFirstTry > totalQuestions) {
    throw new Error(`correctFirstTry (${correctFirstTry}) vượt quá totalQuestions (${totalQuestions}).`);
  }

  const studentAuthUid = result.studentAuthUid
    ? sanitizeId(result.studentAuthUid, 128)
    : undefined;
  const computedStarsEarned =
    typeof result.starsEarned === 'number'
      ? Math.max(0, Math.min(totalCorrect, Math.min(100, Math.round(result.starsEarned))))
      : Math.max(0, Math.min(totalCorrect, 100));
  const safeStudentName = clampString(result.studentName, 120);
  const safeGameName = clampString(result.gameName, 120);
  const safeLevel: 1 | 2 | 3 = result.level === 2 ? 2 : result.level === 3 ? 3 : 1;
  const safeMode: 'practice' | 'test' | 'assignment' =
    result.mode === 'assignment' ? 'assignment' : result.mode === 'test' ? 'test' : 'practice';
  const safeSubject: 'math' | 'vietnamese' = result.subject === 'vietnamese' ? 'vietnamese' : 'math';

  return {
    id,
    studentId,
    ...(studentAuthUid ? { studentAuthUid } : {}),
    studentName: safeStudentName.length >= 2 ? safeStudentName : 'Học sinh',
    schoolId: verified.schoolId,
    schoolName: verified.schoolName,
    classId: verified.classId,
    className: verified.className,
    gameId: clampString(result.gameId, 32).toLowerCase(),
    gameName: safeGameName.length >= 2 ? safeGameName : 'Trò chơi',
    subject: safeSubject,
    ...(result.semester === 'hk1' || result.semester === 'hk2' ? { semester: result.semester } : {}),
    ...(typeof result.week === 'number' && result.week >= 1 && result.week <= 35
      ? { week: Math.round(result.week) }
      : {}),
    mode: safeMode,
    level: safeLevel,
    totalQuestions,
    correctFirstTry,
    totalCorrect,
    incorrectCount: Math.max(0, Math.min(500, Math.round(result.incorrectCount ?? Math.max(0, totalQuestions - totalCorrect)))),
    hintsUsed: Math.max(0, Math.min(500, Math.round(result.hintsUsed || 0))),
    retryCount: Math.max(0, Math.min(500, Math.round(result.retryCount || 0))),
    questionReplayCount: Math.max(0, Math.min(500, Math.round(result.questionReplayCount || 0))),
    starsEarned: computedStarsEarned,
    durationSeconds: Math.max(0, Math.min(7200, Math.round(result.durationSeconds || 0))),
    ...(result.startedAt ? { startedAt: clampString(result.startedAt, 40) } : {}),
    isCompleted: result.isCompleted !== false,
    ...(result.assignmentId ? { assignmentId: sanitizeId(result.assignmentId, 80) } : {}),
    ...(typeof result.attemptNumber === 'number'
      ? { attemptNumber: Math.max(1, Math.min(50, Math.round(result.attemptNumber))) }
      : {}),
    ...(typeof result.isRetry === 'boolean' ? { isRetry: result.isRetry } : {}),
    ...(typeof result.isLateSubmission === 'boolean'
      ? { isLateSubmission: result.isLateSubmission }
      : {}),
    ...(options?.allowTeacherMetadata && result.notes ? { notes: clampString(result.notes, 500) } : {}),
    ...(options?.allowTeacherMetadata && result.teacherEvaluation
      ? {
          teacherEvaluation: {
            selfLearningLevel: result.teacherEvaluation.selfLearningLevel,
            comment: clampString(result.teacherEvaluation.comment, 500),
            evaluatedAt: clampString(result.teacherEvaluation.evaluatedAt, 40),
            evaluatedBy: clampString(result.teacherEvaluation.evaluatedBy, 120),
          },
        }
      : {}),
    timestamp: clampString(result.timestamp || new Date().toISOString(), 40),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
}

export interface CustomQuestionInput {
  id: string;
  gameId: string;
  subject: 'math' | 'vietnamese';
  topic: string;
  week: number;
  level: 1 | 2 | 3;
  prompt: string;
  options: string[];
  correctAnswer: string;
  hint?: string;
  explanation?: string;
  imageEmoji?: string;
  itemCount?: number;
  itemType?: string;
  itemGraphicType?: string;
  validationStatus?: 'valid' | 'needs_review';
  validationNotes?: string;
  isOriginal?: boolean;
  isCustom?: boolean;
  data?: Record<string, unknown>;
  status: 'pending' | 'approved' | 'hidden';
  createdBy: string;
}

export function buildCustomQuestionDocPayload(q: CustomQuestionInput) {
  const id = sanitizeId(q.id, 80);
  const options = (q.options || []).map((o) => clampString(o, 160)).filter(Boolean).slice(0, 6);
  if (options.length < 2) {
    throw new Error(`Câu hỏi "${id}" phải có ít nhất 2 phương án trả lời.`);
  }
  if (q.data && typeof q.data === 'object' && Object.keys(q.data).length > 30) {
    throw new Error(`Trường data của câu hỏi "${id}" vượt quá giới hạn 30 khóa.`);
  }

  return {
    id,
    gameId: clampString(q.gameId, 32).toLowerCase(),
    subject: q.subject,
    topic: clampString(q.topic, 160),
    week: Math.max(1, Math.min(35, Math.round(q.week || 1))),
    level: q.level,
    prompt: clampString(q.prompt, 400),
    options,
    correctAnswer: clampString(q.correctAnswer, 160),
    ...(q.hint ? { hint: clampString(q.hint, 300) } : {}),
    ...(q.explanation ? { explanation: clampString(q.explanation, 400) } : {}),
    ...(q.imageEmoji ? { imageEmoji: clampString(q.imageEmoji, 32) } : {}),
    ...(typeof q.itemCount === 'number'
      ? { itemCount: Math.max(0, Math.min(100, Math.round(q.itemCount))) }
      : {}),
    ...(q.itemType ? { itemType: clampString(q.itemType, 40) } : {}),
    ...(q.itemGraphicType ? { itemGraphicType: clampString(q.itemGraphicType, 40) } : {}),
    ...(q.validationStatus ? { validationStatus: q.validationStatus } : {}),
    ...(q.validationNotes ? { validationNotes: clampString(q.validationNotes, 400) } : {}),
    ...(typeof q.isOriginal === 'boolean' ? { isOriginal: q.isOriginal } : {}),
    ...(typeof q.isCustom === 'boolean' ? { isCustom: q.isCustom } : {}),
    ...(q.data && typeof q.data === 'object' && !Array.isArray(q.data) ? { data: q.data } : {}),
    status: q.status,
    createdBy: clampString(q.createdBy || 'Võ Thị Hồng Đào', 120),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
}

export function buildAssignmentDocPayload(
  assignment: AssignmentItem,
  schools: SchoolEntity[],
  classes: ClassEntity[]
) {
  const verified = resolveVerifiedSchoolAndClass(assignment, schools, classes);
  const id = sanitizeId(assignment.id, 80);
  const teacherId = sanitizeId(assignment.teacherId || 'gv-dao', 64);
  const questionIds = Array.isArray(assignment.questionIds)
    ? assignment.questionIds.map((qid) => clampString(qid, 80)).filter(Boolean).slice(0, 50)
    : undefined;

  return {
    id,
    teacherId,
    teacherName: clampString(assignment.teacherName || 'Võ Thị Hồng Đào', 120),
    schoolId: verified.schoolId,
    schoolName: verified.schoolName,
    classId: verified.classId,
    className: verified.className,
    title: clampString(assignment.title, 200),
    subject: assignment.subject,
    gameId: clampString(assignment.gameId, 32).toLowerCase(),
    gameName: clampString(assignment.gameName, 120),
    level: assignment.level,
    questionCount: Math.max(1, Math.min(50, Math.round(assignment.questionCount || 5))),
    ...(questionIds && questionIds.length > 0 ? { questionIds } : {}),
    instructions: clampString(assignment.instructions || '', 600),
    ...(assignment.dueDate ? { dueDate: clampString(assignment.dueDate, 40) } : {}),
    ...(typeof assignment.allowLateSubmission === 'boolean'
      ? { allowLateSubmission: assignment.allowLateSubmission }
      : {}),
    status: assignment.status === 'closed' ? ('closed' as const) : ('active' as const),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
}

// ==================== TIMESTAMP NORMALIZATION & SPARK QUOTA CACHE ====================

function normalizeTimestampToIso(value: unknown, fallbackIso?: string): string {
  if (typeof value === 'string' && value.trim()) return value;
  if (value && typeof value === 'object' && 'toDate' in value && typeof (value as { toDate: () => Date }).toDate === 'function') {
    try {
      return (value as { toDate: () => Date }).toDate().toISOString();
    } catch {}
  }
  return fallbackIso || new Date().toISOString();
}

const CATALOG_CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes to minimize Spark daily reads
let schoolsCache: { ts: number; data: SchoolEntity[] } | null = null;
let classesCache: { ts: number; data: ClassEntity[] } | null = null;

export function invalidateFirestoreCatalogCache(): void {
  schoolsCache = null;
  classesCache = null;
}

// ==================== FIRESTORE PERSISTENT OPERATIONS ====================

export async function fetchSchoolsFromFirestore(forceRefresh = false): Promise<SchoolEntity[]> {
  if (!forceRefresh && schoolsCache && Date.now() - schoolsCache.ts < CATALOG_CACHE_TTL_MS) {
    return schoolsCache.data;
  }
  const pathStr = 'schools';
  try {
    const snap = await getDocs(query(collection(db, pathStr), limit(50)));
    const data = snap.docs.map((d) => {
      const raw = d.data();
      return {
        ...(raw as SchoolEntity),
        createdAt: normalizeTimestampToIso(raw.createdAt),
      };
    });
    if (data.length > 0) {
      schoolsCache = { ts: Date.now(), data };
    }
    return data;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, pathStr);
  }
}

export async function upsertSchoolInFirestore(school: SchoolEntity): Promise<'created' | 'updated' | 'skipped'> {
  const id = sanitizeId(school.id, 64);
  const pathStr = `schools/${id}`;
  try {
    const ref = doc(db, 'schools', id);
    const existingSnap = await getDoc(ref);
    const payload = buildSchoolDocPayload(school);
    if (existingSnap.exists()) {
      const { createdAt: _c, id: _i, ...updatable } = payload;
      await updateDoc(ref, updatable);
      invalidateFirestoreCatalogCache();
      return 'updated';
    }
    await setDoc(ref, payload);
    invalidateFirestoreCatalogCache();
    return 'created';
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, pathStr);
  }
}

export async function deleteSchoolInFirestore(schoolId: string): Promise<void> {
  const id = sanitizeId(schoolId, 64);
  if (id === 'sch-tdn-01') return;
  const pathStr = `schools/${id}`;
  try {
    await deleteDoc(doc(db, 'schools', id));
    invalidateFirestoreCatalogCache();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, pathStr);
  }
}

export async function fetchClassesFromFirestore(
  schoolId?: string,
  forceRefresh = false
): Promise<ClassEntity[]> {
  if (!forceRefresh && classesCache && Date.now() - classesCache.ts < CATALOG_CACHE_TTL_MS) {
    return schoolId
      ? classesCache.data.filter((c) => c.schoolId === schoolId)
      : classesCache.data;
  }
  const pathStr = 'classes';
  try {
    const validSchoolId =
      schoolId && ID_PATTERN.test(schoolId.trim()) ? sanitizeId(schoolId, 64) : undefined;
    const q = validSchoolId
      ? query(collection(db, pathStr), where('schoolId', '==', validSchoolId), limit(50))
      : query(collection(db, pathStr), limit(50));
    const snap = await getDocs(q);
    const data = snap.docs
      .map((d) => {
        const raw = d.data();
        return {
          ...(raw as ClassEntity),
          teacherIds: [],
          createdAt: normalizeTimestampToIso(raw.createdAt),
        };
      })
      .sort((a, b) => a.name.localeCompare(b.name, 'vi', { numeric: true }));
    if (!schoolId && data.length > 0) {
      classesCache = { ts: Date.now(), data };
    }
    return data;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, pathStr);
  }
}

export async function upsertClassInFirestore(cls: ClassEntity): Promise<'created' | 'updated'> {
  const id = sanitizeId(cls.id, 64);
  const pathStr = `classes/${id}`;
  try {
    const ref = doc(db, 'classes', id);
    const existingSnap = await getDoc(ref);
    const payload = buildClassDocPayload(cls);
    if (existingSnap.exists()) {
      const { createdAt: _c, id: _i, schoolId: _s, ...updatable } = payload;
      await updateDoc(ref, updatable);
      invalidateFirestoreCatalogCache();
      return 'updated';
    }
    await setDoc(ref, payload);
    invalidateFirestoreCatalogCache();
    return 'created';
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, pathStr);
  }
}

export async function deleteClassInFirestore(classId: string): Promise<void> {
  const id = sanitizeId(classId, 64);
  const pathStr = `classes/${id}`;
  try {
    await deleteDoc(doc(db, 'classes', id));
    invalidateFirestoreCatalogCache();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, pathStr);
  }
}

export async function fetchTeachersFromFirestore(): Promise<TeacherAccount[]> {
  const pathStr = 'teachers';
  try {
    const snap = await getDocs(collection(db, pathStr));
    return snap.docs.map((d) => {
      const raw = d.data();
      return {
        ...(raw as TeacherAccount),
        createdAt: normalizeTimestampToIso(raw.createdAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, pathStr);
  }
}

export async function upsertTeacherInFirestore(
  teacher: TeacherAccount,
  options?: { preserveExistingInactive?: boolean }
): Promise<'created' | 'updated' | 'skipped_inactive'> {
  const id = sanitizeId(teacher.id, 64);
  const pathStr = `teachers/${id}`;
  try {
    const ref = doc(db, 'teachers', id);
    const existingSnap = await getDoc(ref);
    if (existingSnap.exists()) {
      const existingData = existingSnap.data();
      // Never allow stale browser data to reactivate an inactive teacher
      if (options?.preserveExistingInactive && existingData.status === 'inactive' && teacher.status !== 'inactive') {
        return 'skipped_inactive';
      }
      const nextPayload = buildTeacherDocPayload(
        teacher,
        (Number(existingData.sessionVersion) || 1) + (teacher.status === 'inactive' ? 1 : 0)
      );
      const { createdAt: _ignoreCreated, id: _ignoreId, username: _ignoreUsername, ...updatable } = nextPayload;
      await updateDoc(ref, updatable);
      return 'updated';
    } else {
      const createPayload = buildTeacherDocPayload(teacher, teacher.status === 'inactive' ? 2 : 1);
      await setDoc(ref, createPayload);
      return 'created';
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, pathStr);
  }
}

export async function syncSuperAdminTeacherAccessDoc(allClassIds: string[]): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified || (user.email || '').trim().toLowerCase() !== OWNER_EMAIL) {
    return;
  }
  const uid = sanitizeId(user.uid, 128);
  const pathStr = `teacherAccess/${uid}`;
  try {
    const ref = doc(db, 'teacherAccess', uid);
    const safeClassIds = allClassIds.map((c) => clampString(c, 80)).filter((c) => ID_PATTERN.test(c)).slice(0, 30);
    const payload = {
      teacherId: 'gv-dao',
      email: OWNER_EMAIL,
      role: 'quan_tri_chinh',
      status: 'active',
      schoolId: 'sch-tdn-01',
      assignedClassIds: safeClassIds,
      sessionVersion: 1,
      updatedAt: serverTimestamp(),
    };
    const snap = await getDoc(ref);
    if (snap.exists()) {
      const { teacherId: _ignoreTid, ...updatable } = payload;
      await updateDoc(ref, updatable);
    } else {
      await setDoc(ref, payload);
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, pathStr);
  }
}

export async function deleteTeacherInFirestore(teacherId: string): Promise<void> {
  const id = sanitizeId(teacherId, 64);
  if (id === 'gv-dao') return;
  const pathStr = `teachers/${id}`;
  try {
    await deleteDoc(doc(db, 'teachers', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, pathStr);
  }
}

export async function fetchActiveAssignmentsFromFirestore(classId?: string): Promise<AssignmentItem[]> {
  const pathStr = 'assignments';
  try {
    const validClassId =
      classId && ID_PATTERN.test(classId.trim()) ? sanitizeId(classId, 64) : undefined;
    const q = validClassId
      ? query(
          collection(db, pathStr),
          where('status', '==', 'active'),
          where('classId', '==', validClassId),
          limit(100)
        )
      : query(collection(db, pathStr), where('status', '==', 'active'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const raw = d.data();
      return {
        ...(raw as AssignmentItem),
        createdAt: normalizeTimestampToIso(raw.createdAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, pathStr);
  }
}

export async function fetchAllAssignmentsForAdminFromFirestore(): Promise<AssignmentItem[]> {
  const pathStr = 'assignments';
  try {
    const snap = await getDocs(collection(db, pathStr));
    return snap.docs.map((d) => {
      const raw = d.data();
      return {
        ...(raw as AssignmentItem),
        createdAt: normalizeTimestampToIso(raw.createdAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, pathStr);
  }
}

export async function upsertAssignmentInFirestore(
  assignment: AssignmentItem,
  schools: SchoolEntity[],
  classes: ClassEntity[]
): Promise<'created' | 'updated'> {
  const payload = buildAssignmentDocPayload(assignment, schools, classes);
  const pathStr = `assignments/${payload.id}`;
  try {
    const ref = doc(db, 'assignments', payload.id);
    const existingSnap = await getDoc(ref);
    if (existingSnap.exists()) {
      const {
        title,
        instructions,
        dueDate,
        allowLateSubmission,
        status,
        questionCount,
        questionIds,
        level,
        updatedAt,
      } = payload;
      await updateDoc(ref, {
        title,
        instructions,
        ...(dueDate !== undefined ? { dueDate } : {}),
        ...(allowLateSubmission !== undefined ? { allowLateSubmission } : {}),
        status,
        questionCount,
        ...(questionIds !== undefined ? { questionIds } : {}),
        level,
        updatedAt,
      });
      return 'updated';
    }
    await setDoc(ref, payload);
    return 'created';
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, pathStr);
  }
}

// ==================== PERSISTENT STUDENT ACCOUNTS & ATOMIC STAR LEDGER ====================

function mapDocToStudentProfile(raw: Record<string, any>, authUid: string): StudentProfile {
  return {
    id: String(raw.studentId || ''),
    authUid: String(raw.authUid || authUid),
    fullName: String(raw.fullName || ''),
    schoolId: String(raw.schoolId || ''),
    schoolName: String(raw.schoolName || ''),
    classId: String(raw.classId || ''),
    className: String(raw.className || ''),
    avatarSeed: raw.avatarSeed ? String(raw.avatarSeed) : undefined,
    starsCount: typeof raw.starsCount === 'number' ? raw.starsCount : 0,
    completedGames: Array.isArray(raw.completedGames) ? raw.completedGames.map(String) : [],
    completedRoundsCount: typeof raw.completedRoundsCount === 'number' ? raw.completedRoundsCount : 0,
    lastAppliedRoundId: raw.lastAppliedRoundId ? String(raw.lastAppliedRoundId) : undefined,
    progressSummary:
      raw.progressSummary && typeof raw.progressSummary === 'object'
        ? (raw.progressSummary as StudentProgressSummary)
        : undefined,
    legacyStarsClaimed: typeof raw.legacyStarsClaimed === 'number' ? raw.legacyStarsClaimed : 0,
    legacyStarsStatus:
      raw.legacyStarsStatus === 'pending_review' ||
      raw.legacyStarsStatus === 'approved' ||
      raw.legacyStarsStatus === 'rejected'
        ? raw.legacyStarsStatus
        : 'none',
    legacyMigratedAt: raw.legacyMigratedAt ? String(raw.legacyMigratedAt) : undefined,
    legacyStarsApprovedCount:
      typeof raw.legacyStarsApprovedCount === 'number' ? raw.legacyStarsApprovedCount : undefined,
    legacyStarsReviewedBy: raw.legacyStarsReviewedBy ? String(raw.legacyStarsReviewedBy) : undefined,
    legacyStarsReviewedByEmail: raw.legacyStarsReviewedByEmail
      ? String(raw.legacyStarsReviewedByEmail)
      : undefined,
    legacyStarsReviewedAt: raw.legacyStarsReviewedAt ? String(raw.legacyStarsReviewedAt) : undefined,
    legacyStarsReviewNote: raw.legacyStarsReviewNote ? String(raw.legacyStarsReviewNote) : undefined,
    parentNoticeAccepted: Boolean(raw.parentNoticeAccepted),
    createdAt: normalizeTimestampToIso(raw.createdAt),
    isVerified: true,
  };
}

export async function fetchStudentProfileFromFirestore(authUid: string): Promise<StudentProfile | null> {
  const uid = sanitizeId(authUid, 128);
  const pathStr = `students/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'students', uid));
    if (!snap.exists()) return null;
    return mapDocToStudentProfile(snap.data(), uid);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, pathStr);
  }
}

/**
 * Real-time subscription to the authenticated student's own Firestore profile (`students/{authUid}`).
 * Automatically syncs official star updates (e.g., after teacher approves legacy stars or across devices)
 * without requiring a full page reload, while staying Spark-friendly (1 read per real document change).
 */
export function subscribeStudentProfileInFirestore(
  authUid: string,
  onProfileChange: (profile: StudentProfile) => void,
  onError?: (err: unknown) => void
): () => void {
  let uid = '';
  try {
    uid = sanitizeId(authUid, 128);
  } catch {
    return () => {};
  }
  const ref = doc(db, 'students', uid);
  return onSnapshot(
    ref,
    (snap) => {
      if (!snap.exists()) return;
      const profile = mapDocToStudentProfile(snap.data(), uid);
      onProfileChange(profile);
    },
    (error) => {
      if (onError) {
        onError(error);
      } else {
        console.warn('[Firestore] Student profile listener paused:', error?.message || error);
      }
    }
  );
}

export async function fetchStudentsFromFirestore(classFilter?: {
  classId?: string;
  schoolId: string;
}): Promise<StudentProfile[]> {
  const pathStr = 'students';
  try {
    let q;
    if (isFirebaseSuperAdminSignedIn() && !classFilter) {
      q = collection(db, pathStr);
    } else if (classFilter?.classId && classFilter?.schoolId) {
      q = query(
        collection(db, pathStr),
        where('classId', '==', sanitizeId(classFilter.classId)),
        where('schoolId', '==', sanitizeId(classFilter.schoolId)),
        limit(100)
      );
    } else if (classFilter?.schoolId) {
      q = query(
        collection(db, pathStr),
        where('schoolId', '==', sanitizeId(classFilter.schoolId)),
        limit(100)
      );
    } else {
      q = collection(db, pathStr);
    }
    const snap = await getDocs(q);
    return snap.docs.map((d) => mapDocToStudentProfile(d.data(), d.id));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, pathStr);
  }
}

/**
 * RBAC-scoped student profile fetcher:
 * - Super Admin: reads all students
 * - Active School Admin: reads students within their schoolId
 * - Active Class Teacher: reads students only within their assigned (schoolId, classId) pairs
 * - Inactive / unauthorized teacher: returns []
 */
export async function fetchStudentsForTeacherScope(teacher: {
  role: 'hoc_sinh' | 'giao_vien' | 'quan_tri_truong' | 'quan_tri_chinh';
  status?: 'active' | 'pending' | 'inactive';
  schoolId?: string;
  assignedClassIds?: string[];
}): Promise<StudentProfile[]> {
  if (teacher.role === 'hoc_sinh' || (teacher.status && teacher.status !== 'active')) {
    return [];
  }
  if (teacher.role === 'quan_tri_chinh' && isFirebaseSuperAdminSignedIn()) {
    return await fetchStudentsFromFirestore();
  }
  const schoolId =
    teacher.schoolId && ID_PATTERN.test(teacher.schoolId.trim()) ? sanitizeId(teacher.schoolId, 64) : '';
  if (!schoolId) return [];

  if (teacher.role === 'quan_tri_truong') {
    return await fetchStudentsFromFirestore({ schoolId });
  }

  const classIds = Array.from(
    new Set(
      (teacher.assignedClassIds || [])
        .map((c) => String(c || '').trim())
        .filter((c) => ID_PATTERN.test(c))
    )
  );
  if (classIds.length === 0) return [];

  const chunks = await Promise.all(
    classIds.map((classId) =>
      fetchStudentsFromFirestore({ schoolId, classId }).catch(() => [] as StudentProfile[])
    )
  );
  const byUid = new Map<string, StudentProfile>();
  chunks.flat().forEach((st) => {
    byUid.set(st.authUid || st.id, st);
  });
  return Array.from(byUid.values());
}

/**
 * RBAC-scoped game results fetcher for teacher/admin verification of student stars.
 */
export async function fetchResultsForTeacherScope(teacher: {
  role: 'hoc_sinh' | 'giao_vien' | 'quan_tri_truong' | 'quan_tri_chinh';
  status?: 'active' | 'pending' | 'inactive';
  schoolId?: string;
  assignedClassIds?: string[];
}): Promise<GameResultRecord[]> {
  if (teacher.role === 'hoc_sinh' || (teacher.status && teacher.status !== 'active')) {
    return [];
  }
  if (teacher.role === 'quan_tri_chinh' && isFirebaseSuperAdminSignedIn()) {
    return await fetchResultsFromFirestore();
  }
  const schoolId =
    teacher.schoolId && ID_PATTERN.test(teacher.schoolId.trim()) ? sanitizeId(teacher.schoolId, 64) : '';
  if (!schoolId) return [];

  if (teacher.role === 'quan_tri_truong') {
    const pathStr = 'results';
    try {
      const q = query(collection(db, pathStr), where('schoolId', '==', schoolId), limit(200));
      const snap = await getDocs(q);
      return snap.docs.map((d) => d.data() as GameResultRecord);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, pathStr);
    }
  }

  const classIds = Array.from(
    new Set(
      (teacher.assignedClassIds || [])
        .map((c) => String(c || '').trim())
        .filter((c) => ID_PATTERN.test(c))
    )
  );
  if (classIds.length === 0) return [];

  const chunks = await Promise.all(
    classIds.map((classId) =>
      fetchResultsFromFirestore({ schoolId, classId }).catch(() => [] as GameResultRecord[])
    )
  );
  const byId = new Map<string, GameResultRecord>();
  chunks.flat().forEach((r) => {
    byId.set(r.id, r);
  });
  return Array.from(byId.values());
}

/**
 * Creates a brand-new or legacy-migrated student document in Firestore under students/{authUid}.
 * Security invariant: starsCount always starts at 0; unverified local stars go into legacyStarsClaimed (pending_review).
 */
export async function createOrMigrateStudentProfileInFirestore(
  input: {
    authUid: string;
    studentId: string;
    fullName: string;
    schoolId?: string;
    schoolName: string;
    classId?: string;
    className: string;
    avatarSeed?: string;
    completedGames?: string[];
    legacyStarsClaimed?: number;
    parentNoticeAccepted?: boolean;
  },
  schools: SchoolEntity[],
  classes: ClassEntity[]
): Promise<StudentProfile> {
  const authUid = sanitizeId(input.authUid, 128);
  const studentId = sanitizeId(input.studentId, 40);
  const verified = resolveVerifiedSchoolAndClass(input, schools, classes);
  const pathStr = `students/${authUid}`;

  const safeCompletedGames = Array.from(
    new Set((input.completedGames || []).map((g) => clampString(g, 80)).filter(Boolean))
  ).slice(0, 60);

  const claimedStars = Math.max(0, Math.min(50000, Math.round(input.legacyStarsClaimed || 0)));
  const isLegacyMigration = claimedStars > 0;

  try {
    const ref = doc(db, 'students', authUid);
    const existingSnap = await getDoc(ref);
    if (existingSnap.exists()) {
      return mapDocToStudentProfile(existingSnap.data(), authUid);
    }

    const payload = {
      authUid,
      studentId,
      fullName: clampString(input.fullName, 120),
      schoolId: verified.schoolId,
      schoolName: verified.schoolName,
      classId: verified.classId,
      className: verified.className,
      ...(input.avatarSeed ? { avatarSeed: clampString(input.avatarSeed, 32) } : {}),
      starsCount: 0,
      completedGames: safeCompletedGames,
      completedRoundsCount: 0,
      progressSummary: {
        totalRounds: 0,
        mathRounds: 0,
        vietnameseRounds: 0,
      },
      legacyStarsClaimed: claimedStars,
      legacyStarsStatus: isLegacyMigration ? ('pending_review' as const) : ('none' as const),
      ...(isLegacyMigration ? { legacyMigratedAt: new Date().toISOString() } : {}),
      parentNoticeAccepted: Boolean(input.parentNoticeAccepted ?? true),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    await setDoc(ref, payload);
    const createdSnap = await getDoc(ref);
    if (createdSnap.exists()) {
      return mapDocToStudentProfile(createdSnap.data(), authUid);
    }
    return mapDocToStudentProfile(
      { ...payload, createdAt: new Date().toISOString() },
      authUid
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, pathStr);
  }
}

export async function updateStudentBasicProfileInFirestore(
  authUid: string,
  updates: {
    fullName: string;
    schoolId?: string;
    schoolName: string;
    classId?: string;
    className: string;
    avatarSeed?: string;
    parentNoticeAccepted?: boolean;
  },
  schools: SchoolEntity[],
  classes: ClassEntity[]
): Promise<StudentProfile | null> {
  const uid = sanitizeId(authUid, 128);
  const verified = resolveVerifiedSchoolAndClass(updates, schools, classes);
  const pathStr = `students/${uid}`;
  try {
    const ref = doc(db, 'students', uid);
    await updateDoc(ref, {
      fullName: clampString(updates.fullName, 120),
      schoolId: verified.schoolId,
      schoolName: verified.schoolName,
      classId: verified.classId,
      className: verified.className,
      ...(updates.avatarSeed ? { avatarSeed: clampString(updates.avatarSeed, 32) } : {}),
      ...(typeof updates.parentNoticeAccepted === 'boolean'
        ? { parentNoticeAccepted: updates.parentNoticeAccepted }
        : {}),
      updatedAt: serverTimestamp(),
    });
    return await fetchStudentProfileFromFirestore(uid);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, pathStr);
  }
}

/**
 * Assigned active teacher or Sole Super Admin: atomically approves or rejects a student's
 * pending legacy star claim using a Firestore Transaction (prevents double-approval, caps at
 * legacyStarsClaimed, and records reviewer name, verified email, timestamp, and optional note).
 */
export async function reviewStudentLegacyStarsInFirestore(
  authUid: string,
  decision: 'approved' | 'rejected',
  approvedStarsToAdd = 0,
  reviewer?: {
    reviewerName: string;
    note?: string;
  }
): Promise<StudentProfile | null> {
  const uid = sanitizeId(authUid, 128);
  const pathStr = `students/${uid}`;
  const currentUser = auth.currentUser;
  const reviewerEmail = (currentUser?.email || '').trim().toLowerCase();
  if (!currentUser || !currentUser.emailVerified || !reviewerEmail) {
    throw new Error(
      'Vui lòng đăng nhập Google bằng tài khoản Giáo viên hoặc Quản trị viên chính đã xác thực để phê duyệt sao cũ.'
    );
  }

  // Ensure Firebase Auth ID token is fresh before starting the Firestore transaction
  try {
    await currentUser.getIdToken();
  } catch {
    throw new Error(
      'Phiên đăng nhập Google đã hết hạn. Vui lòng đăng nhập lại bằng Google rồi thử lại.'
    );
  }

  const rawReviewerName = clampString(
    reviewer?.reviewerName || currentUser.displayName || 'Giáo viên',
    120
  );
  const safeReviewerName = rawReviewerName.length >= 2 ? rawReviewerName : 'Giáo viên';
  const safeNote = reviewer?.note ? clampString(reviewer.note, 300) : '';
  const reviewedAtIso = new Date().toISOString();

  try {
    const ref = doc(db, 'students', uid);
    const committedProfile = await runTransaction(db, async (tx) => {
      const snap = await tx.get(ref);
      if (!snap.exists()) {
        throw new Error('Không tìm thấy hồ sơ học sinh trên hệ thống.');
      }
      const raw = snap.data();
      if (raw.legacyStarsStatus !== 'pending_review') {
        const statusLabel =
          raw.legacyStarsStatus === 'approved'
            ? 'đã được duyệt trước đó'
            : raw.legacyStarsStatus === 'rejected'
            ? 'đã bị từ chối trước đó'
            : 'không có yêu cầu sao cũ đang chờ đối chiếu';
        throw new Error(`Hồ sơ này ${statusLabel}. Không thể duyệt lại để tránh cộng trùng sao.`);
      }

      const claimed =
        typeof raw.legacyStarsClaimed === 'number'
          ? Math.max(0, Math.round(raw.legacyStarsClaimed))
          : 0;
      if (claimed <= 0) {
        throw new Error('Hồ sơ không có số sao cũ đề nghị đối chiếu hợp lệ.');
      }

      const currentStars =
        typeof raw.starsCount === 'number' ? Math.max(0, Math.round(raw.starsCount)) : 0;
      let safeApprovedCount = 0;

      if (decision === 'approved') {
        if (!Number.isFinite(approvedStarsToAdd) || !Number.isInteger(approvedStarsToAdd)) {
          throw new Error('Số sao duyệt phải là số nguyên hợp lệ.');
        }
        if (approvedStarsToAdd < 0 || approvedStarsToAdd > claimed) {
          throw new Error(
            `Số sao duyệt thực tế (${approvedStarsToAdd}) không được nhỏ hơn 0 hoặc vượt quá số sao cũ đề nghị (${claimed}).`
          );
        }
        safeApprovedCount = approvedStarsToAdd;
      }

      const nextStars = currentStars + safeApprovedCount;
      if (nextStars > 100000) {
        throw new Error('Tổng số sao vượt quá giới hạn hệ thống (100.000 sao).');
      }

      const updateFields: Record<string, unknown> = {
        starsCount: nextStars,
        legacyStarsStatus: decision,
        legacyStarsApprovedCount: safeApprovedCount,
        legacyStarsReviewedBy: safeReviewerName,
        legacyStarsReviewedByEmail: reviewerEmail,
        legacyStarsReviewedAt: reviewedAtIso,
        updatedAt: serverTimestamp(),
      };
      if (safeNote) {
        updateFields.legacyStarsReviewNote = safeNote;
      }

      tx.update(ref, updateFields);

      return mapDocToStudentProfile(
        {
          ...raw,
          ...updateFields,
          updatedAt: reviewedAtIso,
        },
        uid
      );
    });

    return committedProfile;
  } catch (error: any) {
    // Re-throw friendly validation / double-approval guard errors directly for UI display
    const msg = error instanceof Error ? error.message : String(error);
    if (
      msg.includes('Hồ sơ này') ||
      msg.includes('Số sao duyệt') ||
      msg.includes('Không tìm thấy hồ sơ') ||
      msg.includes('Tổng số sao vượt quá') ||
      msg.includes('Phiên đăng nhập Google')
    ) {
      throw error;
    }
    handleFirestoreError(error, OperationType.UPDATE, pathStr);
  }
}

/**
 * Commits a completed student round safely & idempotently using an atomic per-roundId ledger:
 *  1. Creates immutable results/{roundId} bound to the authenticated student (append-only).
 *  2. Runs an atomic Firestore Transaction writing BOTH:
 *       - immutable receipt students/{authUid}/starLedger/{roundId}
 *       - official starsCount & progress update on students/{authUid}
 *     Firestore Security Rules enforce !exists(starLedger/{roundId}) && existsAfter(starLedger/{roundId})
 *     plus exact starsCount == existing.starsCount + result.starsEarned, guaranteeing at-most-once star credit
 *     per unique roundId even if rounds sync out of order or after profile updates.
 *  3. Persists submissions/{submissionId} (best-effort) when mode === 'assignment'.
 */
export async function commitCompletedRoundAtomically(
  params: {
    authUid: string;
    result: GameResultRecord;
    submission?: AssignmentSubmission;
  },
  schools: SchoolEntity[],
  classes: ClassEntity[]
): Promise<{
  status: 'committed' | 'already_applied';
  verifiedByLedger: boolean;
  profile: StudentProfile | null;
}> {
  const uid = sanitizeId(params.authUid, 128);
  const roundId = sanitizeId(params.result.id, 80);

  const currentUser = auth.currentUser;
  if (!currentUser || currentUser.uid !== uid) {
    throw new Error('Phiên đăng nhập học sinh không khớp hoặc chưa sẵn sàng để đồng bộ sao.');
  }

  // Ensure Firebase Auth ID token is fresh before starting Firestore writes
  try {
    await currentUser.getIdToken();
  } catch {
    throw new Error('Phiên đăng nhập học sinh đã hết hạn. Vui lòng đăng nhập lại để đồng bộ.');
  }

  const persistSubmissionBestEffort = async (studentData: Record<string, any>) => {
    if (!params.submission) return;
    try {
      const subRaw = buildSubmissionDocPayload(
        {
          ...params.submission,
          studentId: String(studentData.studentId || params.submission.studentId),
          studentAuthUid: uid,
          schoolId: String(studentData.schoolId || params.submission.schoolId || ''),
          schoolName: String(studentData.schoolName || params.submission.schoolName || ''),
          classId: String(studentData.classId || params.submission.classId || ''),
          className: String(studentData.className || params.submission.className || ''),
        },
        schools,
        classes
      );

      // Verify the parent assignment exists in Firestore before creating the submission
      // so local/Express-only assignments never cause a permission error.
      const assignmentRef = doc(db, 'assignments', subRaw.assignmentId);
      const assignmentSnap = await getDoc(assignmentRef).catch(() => null);
      if (!assignmentSnap || !assignmentSnap.exists()) {
        console.warn(
          `[Firestore] Bỏ qua ghi submissions cho bài tập "${subRaw.assignmentId}" vì bài tập chưa tồn tại trên Firestore.`
        );
        return;
      }

      // Guarantee append-only create (submissions allow create only, never overwrite)
      const baseSubId =
        subRaw.isRetry &&
        subRaw.attemptNumber &&
        subRaw.attemptNumber > 1 &&
        !subRaw.id.endsWith(`-att${subRaw.attemptNumber}`)
          ? sanitizeId(`${subRaw.id}-att${subRaw.attemptNumber}`, 80)
          : subRaw.id;
      const subDocId = sanitizeId(
        baseSubId.includes(roundId.slice(-6)) ? baseSubId : `${baseSubId}-${roundId.slice(-6)}`,
        80
      );
      await setDoc(doc(db, 'submissions', subDocId), { ...subRaw, id: subDocId });
    } catch (subErr) {
      console.warn('[Firestore] Không thể ghi bản ghi submissions sau khi đã lưu kết quả và sao:', subErr);
    }
  };

  const studentRef = doc(db, 'students', uid);
  const resultRef = doc(db, 'results', roundId);
  const ledgerRef = doc(db, 'students', uid, 'starLedger', roundId);

  // Step 0: Read authoritative student profile and per-roundId credit ledger directly from server
  let initialStudentData: Record<string, any>;
  try {
    const [initialStudentSnap, initialLedgerSnap] = await Promise.all([
      getDocFromServer(studentRef),
      getDocFromServer(ledgerRef),
    ]);
    if (!initialStudentSnap.exists()) {
      throw new Error('Không tìm thấy hồ sơ học sinh trên Firestore để đồng bộ.');
    }
    initialStudentData = initialStudentSnap.data();

    // Verified Idempotency Gate #1: round is explicitly recorded in immutable starLedger/{roundId}
    // or matches the exact lastAppliedRoundId on students/{uid}
    if (initialLedgerSnap.exists() || initialStudentData.lastAppliedRoundId === roundId) {
      return {
        status: 'already_applied',
        verifiedByLedger: true,
        profile: mapDocToStudentProfile(initialStudentData, uid),
      };
    }
  } catch (readErr: any) {
    if (readErr instanceof Error && readErr.message.includes('Không tìm thấy hồ sơ')) {
      throw readErr;
    }
    handleFirestoreError(readErr, OperationType.GET, `students/${uid}+starLedger/${roundId}`);
  }

  // Step 1: Verify whether immutable results/{roundId} already exists on server; create it if not.
  // NEVER swallow permission-denied or read errors as already_applied.
  let resultAlreadyExistsOnServer = false;
  try {
    const existingResultSnap = await getDocFromServer(resultRef);
    if (existingResultSnap.exists()) {
      const existingResult = existingResultSnap.data();
      if (existingResult.studentAuthUid !== uid) {
        throw new Error(
          `Bản ghi kết quả "${roundId}" không thuộc tài khoản học sinh hiện tại nên không thể cộng sao.`
        );
      }
      if (existingResult.isCompleted !== true) {
        throw new Error(
          `Bản ghi kết quả "${roundId}" chưa ở trạng thái hoàn thành hợp lệ trên máy chủ.`
        );
      }
      // Step 1 previously succeeded while Step 2 had not yet recorded starLedger/{roundId} — resume Step 2 safely.
      resultAlreadyExistsOnServer = true;
    }
  } catch (checkErr: any) {
    if (
      checkErr instanceof Error &&
      (checkErr.message.includes('không thuộc tài khoản') ||
        checkErr.message.includes('chưa ở trạng thái hoàn thành'))
    ) {
      throw checkErr;
    }
    handleFirestoreError(checkErr, OperationType.GET, `results/${roundId}`);
  }

  if (!resultAlreadyExistsOnServer) {
    const safeTotalQuestions = Math.max(
      1,
      Math.min(100, Math.round(params.result.totalQuestions || 1))
    );
    const safeTotalCorrect = Math.max(
      0,
      Math.min(safeTotalQuestions, Math.round(params.result.totalCorrect || 0))
    );
    const safeCorrectFirstTry = Math.max(
      0,
      Math.min(safeTotalQuestions, Math.round(params.result.correctFirstTry || 0))
    );
    const starsEarned = Math.max(
      0,
      Math.min(
        safeTotalCorrect,
        Math.min(100, Math.round(params.result.starsEarned ?? safeTotalCorrect))
      )
    );

    const enrichedResult: GameResultRecord = {
      ...params.result,
      id: roundId,
      studentId: String(initialStudentData.studentId || params.result.studentId),
      studentAuthUid: uid,
      schoolId: String(initialStudentData.schoolId || params.result.schoolId || ''),
      schoolName: String(initialStudentData.schoolName || params.result.schoolName || ''),
      classId: String(initialStudentData.classId || params.result.classId || ''),
      className: String(initialStudentData.className || params.result.className || ''),
      totalQuestions: safeTotalQuestions,
      totalCorrect: safeTotalCorrect,
      correctFirstTry: safeCorrectFirstTry,
      starsEarned,
      isCompleted: true,
    };
    const resultPayload = buildGameResultDocPayload(enrichedResult, schools, classes);

    try {
      await setDoc(resultRef, resultPayload);
    } catch (createErr) {
      handleFirestoreError(createErr, OperationType.CREATE, `results/${roundId}`);
    }
  }

  // Step 2: Atomically write immutable students/{authUid}/starLedger/{roundId} AND increment starsCount on students/{authUid}.
  // Server rules verify !exists(starLedger/{roundId}) && existsAfter(starLedger/{roundId}) + exact starsEarned math.
  let txOutcome: {
    status: 'committed' | 'already_applied';
    verifiedByLedger: boolean;
    studentData: Record<string, any>;
  };
  try {
    txOutcome = await runTransaction(db, async (tx) => {
      const txStudentSnap = await tx.get(studentRef);
      if (!txStudentSnap.exists()) {
        throw new Error('Không tìm thấy hồ sơ học sinh trên Firestore để đồng bộ.');
      }
      const txResultSnap = await tx.get(resultRef);
      if (!txResultSnap.exists()) {
        throw new Error('Chưa tìm thấy bản ghi kết quả lượt chơi trên máy chủ.');
      }
      const txLedgerSnap = await tx.get(ledgerRef);

      const sData = txStudentSnap.data();
      const rData = txResultSnap.data();

      if (rData.studentAuthUid !== uid) {
        throw new Error(
          `Bản ghi kết quả "${roundId}" không khớp tài khoản học sinh khi đối chiếu giao dịch.`
        );
      }
      if (rData.isCompleted !== true) {
        throw new Error(
          `Bản ghi kết quả "${roundId}" chưa hoàn thành hợp lệ nên không thể cộng sao.`
        );
      }

      // Verified Idempotency Gate #2 inside transaction lock (strictly by unique roundId receipt)
      if (txLedgerSnap.exists() || sData.lastAppliedRoundId === roundId) {
        return {
          status: 'already_applied' as const,
          verifiedByLedger: true,
          studentData: sData,
        };
      }

      const currentStars =
        typeof sData.starsCount === 'number' ? Math.max(0, Math.round(sData.starsCount)) : 0;
      const currentRounds =
        typeof sData.completedRoundsCount === 'number'
          ? Math.max(0, Math.round(sData.completedRoundsCount))
          : 0;
      const authoritativeStarsEarned =
        typeof rData.starsEarned === 'number'
          ? Math.max(0, Math.min(100, Math.round(rData.starsEarned)))
          : 0;

      const prevGames: string[] = Array.isArray(sData.completedGames)
        ? sData.completedGames.map(String)
        : [];
      const resultGameId = clampString(
        String(rData.gameId || params.result.gameId || ''),
        32
      ).toLowerCase();
      const nextCompletedGames =
        resultGameId && !prevGames.includes(resultGameId) && prevGames.length < 60
          ? [...prevGames, resultGameId]
          : prevGames.slice(0, 60);

      const prevSummary =
        sData.progressSummary && typeof sData.progressSummary === 'object'
          ? (sData.progressSummary as Partial<StudentProgressSummary>)
          : {};
      const resultSubject = rData.subject === 'vietnamese' ? 'vietnamese' : 'math';
      const nextSummary: StudentProgressSummary = {
        totalRounds: (Number(prevSummary.totalRounds) || currentRounds) + 1,
        mathRounds:
          (Number(prevSummary.mathRounds) || 0) + (resultSubject === 'math' ? 1 : 0),
        vietnameseRounds:
          (Number(prevSummary.vietnameseRounds) || 0) + (resultSubject === 'vietnamese' ? 1 : 0),
        lastPlayedAt: String(rData.timestamp || params.result.timestamp || new Date().toISOString()),
        lastGameId: resultGameId || String(params.result.gameId || ''),
      };

      const nextStars = currentStars + authoritativeStarsEarned;
      const nextRounds = currentRounds + 1;

      tx.set(ledgerRef, {
        roundId,
        authUid: uid,
        studentId: String(sData.studentId),
        starsEarned: authoritativeStarsEarned,
        appliedAt: serverTimestamp(),
      });

      tx.update(studentRef, {
        starsCount: nextStars,
        completedGames: nextCompletedGames,
        completedRoundsCount: nextRounds,
        lastAppliedRoundId: roundId,
        progressSummary: nextSummary,
        updatedAt: serverTimestamp(),
      });

      return {
        status: 'committed' as const,
        verifiedByLedger: true,
        studentData: {
          ...sData,
          starsCount: nextStars,
          completedGames: nextCompletedGames,
          completedRoundsCount: nextRounds,
          lastAppliedRoundId: roundId,
          progressSummary: nextSummary,
        },
      };
    });
  } catch (updateErr: any) {
    if (
      updateErr instanceof Error &&
      (updateErr.message.includes('Không tìm thấy hồ sơ') ||
        updateErr.message.includes('Chưa tìm thấy bản ghi') ||
        updateErr.message.includes('không khớp tài khoản') ||
        updateErr.message.includes('chưa hoàn thành hợp lệ'))
    ) {
      throw updateErr;
    }
    handleFirestoreError(updateErr, OperationType.WRITE, `students/${uid}+starLedger/${roundId}`);
  }

  // Step 3: Persist assignment submission cleanly once the round is committed
  if (txOutcome.status === 'committed') {
    await persistSubmissionBestEffort(txOutcome.studentData);
  }

  return {
    status: txOutcome.status,
    verifiedByLedger: txOutcome.verifiedByLedger,
    profile: mapDocToStudentProfile(txOutcome.studentData, uid),
  };
}

const STUDENT_RESULTS_PAGE_SIZE = 50; // Strictly <= 50 matching firestore.rules allow list
const STUDENT_RESULTS_MAX_PAGES = 40; // Up to 2,000 results per student across full school year
const STUDENT_RESULTS_CACHE_TTL_MS = 5 * 60 * 1000; // 5-minute TTL to minimize Spark daily reads

const studentResultsCache = new Map<string, { ts: number; data: GameResultRecord[] }>();
const studentResultsInFlight = new Map<string, Promise<GameResultRecord[]>>();

export function clearStudentResultsCache(authUid?: string): void {
  if (authUid) {
    studentResultsCache.delete(authUid);
    studentResultsInFlight.delete(authUid);
  } else {
    studentResultsCache.clear();
    studentResultsInFlight.clear();
  }
}

export function appendCachedStudentResult(authUid: string, result: GameResultRecord): void {
  if (!authUid || !result?.id) return;
  const cached = studentResultsCache.get(authUid);
  if (!cached) return;
  const idx = cached.data.findIndex((r) => r.id === result.id);
  const nextData =
    idx >= 0
      ? cached.data.map((r, i) => (i === idx ? result : r))
      : [result, ...cached.data];
  studentResultsCache.set(authUid, { ts: cached.ts, data: nextData });
}

/**
 * Fetches all official Firestore `results` for the authenticated student using deterministic pagination
 * (`orderBy(documentId())` + `startAfter(lastDoc)` + `limit(50)`), staying 100% within `firestore.rules`
 * (`request.query.limit <= 50`) and requiring zero custom composite indexes.
 * Uses per-UID in-memory TTL cache and in-flight deduplication to keep Spark read usage minimal.
 */
export async function fetchStudentResultsFromFirestore(
  authUid: string,
  options?: { forceRefresh?: boolean }
): Promise<GameResultRecord[]> {
  const uid = sanitizeId(authUid, 128);
  const forceRefresh = Boolean(options?.forceRefresh);

  if (!forceRefresh) {
    const cached = studentResultsCache.get(uid);
    if (cached && Date.now() - cached.ts < STUDENT_RESULTS_CACHE_TTL_MS) {
      return cached.data;
    }
    const existingPromise = studentResultsInFlight.get(uid);
    if (existingPromise) {
      return existingPromise;
    }
  }

  const pathStr = 'results';
  const fetchPromise = (async (): Promise<GameResultRecord[]> => {
    try {
      const collected: GameResultRecord[] = [];
      const seenIds = new Set<string>();
      let lastDoc: QueryDocumentSnapshot<DocumentData> | null = null;

      for (let page = 0; page < STUDENT_RESULTS_MAX_PAGES; page++) {
        const pageQuery: Query<DocumentData> = lastDoc
          ? query(
              collection(db, pathStr),
              where('studentAuthUid', '==', uid),
              orderBy(documentId()),
              startAfter(lastDoc),
              limit(STUDENT_RESULTS_PAGE_SIZE)
            )
          : query(
              collection(db, pathStr),
              where('studentAuthUid', '==', uid),
              orderBy(documentId()),
              limit(STUDENT_RESULTS_PAGE_SIZE)
            );

        let snap: QuerySnapshot<DocumentData>;
        try {
          snap = await getDocs(pageQuery);
        } catch (pageErr: any) {
          // Safe fallback if a first-page index/precondition quirk occurs
          const errCode = String(pageErr?.code || '');
          if (page === 0 && errCode.includes('failed-precondition')) {
            const fallbackSnap = await getDocs(
              query(
                collection(db, pathStr),
                where('studentAuthUid', '==', uid),
                limit(STUDENT_RESULTS_PAGE_SIZE)
              )
            );
            fallbackSnap.docs.forEach((d) => {
              if (!seenIds.has(d.id)) {
                seenIds.add(d.id);
                collected.push(d.data() as GameResultRecord);
              }
            });
            break;
          }
          throw pageErr;
        }

        if (snap.empty) break;

        snap.docs.forEach((d) => {
          if (!seenIds.has(d.id)) {
            seenIds.add(d.id);
            collected.push(d.data() as GameResultRecord);
          }
        });

        if (snap.docs.length < STUDENT_RESULTS_PAGE_SIZE) {
          break;
        }
        lastDoc = snap.docs[snap.docs.length - 1];
      }

      studentResultsCache.set(uid, { ts: Date.now(), data: collected });
      return collected;
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, pathStr);
    } finally {
      studentResultsInFlight.delete(uid);
    }
  })();

  studentResultsInFlight.set(uid, fetchPromise);
  return fetchPromise;
}

export async function fetchStudentSubmissionsFromFirestore(
  authUid: string
): Promise<AssignmentSubmission[]> {
  const uid = sanitizeId(authUid, 128);
  const pathStr = 'submissions';
  try {
    const q = query(collection(db, pathStr), where('studentAuthUid', '==', uid), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as AssignmentSubmission);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, pathStr);
  }
}

// ==================== STUDENT ADAPTIVE LEARNING STATE ====================

export async function fetchStudentAdaptiveFromFirestore(
  authUid: string
): Promise<StudentAdaptiveCloudDoc | null> {
  const uid = sanitizeId(authUid, 128);
  const pathStr = `studentAdaptive/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'studentAdaptive', uid));
    if (!snap.exists()) return null;
    const raw = snap.data();
    return {
      authUid: String(raw.authUid || uid),
      studentId: String(raw.studentId || ''),
      seenByScope: raw.seenByScope && typeof raw.seenByScope === 'object' ? raw.seenByScope : {},
      weaknessByGame:
        raw.weaknessByGame && typeof raw.weaknessByGame === 'object' ? raw.weaknessByGame : {},
      updatedAt: normalizeTimestampToIso(raw.updatedAt),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, pathStr);
  }
}

export async function saveStudentAdaptiveToFirestore(
  authUid: string,
  studentId: string,
  seenByScope: Record<string, string[]>,
  weaknessByGame: Record<string, Record<string, number>>
): Promise<void> {
  const uid = sanitizeId(authUid, 128);
  const safeStudentId = sanitizeId(studentId, 40);
  const pathStr = `studentAdaptive/${uid}`;

  // Enforce strict size bounds matching firestore.rules (<= 60 keys each)
  const boundedSeen: Record<string, string[]> = {};
  Object.entries(seenByScope || {})
    .slice(-60)
    .forEach(([k, arr]) => {
      if (Array.isArray(arr)) {
        boundedSeen[clampString(k, 80)] = arr.map((x) => clampString(x, 80)).slice(-40);
      }
    });

  const boundedWeakness: Record<string, Record<string, number>> = {};
  Object.entries(weaknessByGame || {})
    .slice(-60)
    .forEach(([gameKey, bucket]) => {
      if (bucket && typeof bucket === 'object') {
        const cleanBucket: Record<string, number> = {};
        Object.entries(bucket)
          .slice(0, 30)
          .forEach(([tag, val]) => {
            if (typeof val === 'number' && Number.isFinite(val)) {
              cleanBucket[clampString(tag, 60)] = Math.max(0, Math.min(1000, Math.round(val)));
            }
          });
        boundedWeakness[clampString(gameKey, 60)] = cleanBucket;
      }
    });

  try {
    const ref = doc(db, 'studentAdaptive', uid);
    const existingSnap = await getDoc(ref);
    if (existingSnap.exists()) {
      await updateDoc(ref, {
        seenByScope: boundedSeen,
        weaknessByGame: boundedWeakness,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        authUid: uid,
        studentId: safeStudentId,
        seenByScope: boundedSeen,
        weaknessByGame: boundedWeakness,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, pathStr);
  }
}

// ==================== QUESTION OVERRIDES & APP CONFIG (AUTHOR INFO) ====================

export async function fetchQuestionOverridesFromFirestore(): Promise<
  Record<string, QuestionOverrideCloudDoc>
> {
  const pathStr = 'questionOverrides';
  try {
    const snap = await getDocs(query(collection(db, pathStr), limit(200)));
    const map: Record<string, QuestionOverrideCloudDoc> = {};
    snap.docs.forEach((d) => {
      const raw = d.data();
      map[d.id] = {
        ...(raw as QuestionOverrideCloudDoc),
        id: d.id,
        updatedAt: normalizeTimestampToIso(raw.updatedAt),
      };
    });
    return map;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, pathStr);
  }
}

export async function upsertQuestionOverrideInFirestore(
  override: Omit<QuestionOverrideCloudDoc, 'updatedAt'>
): Promise<'created' | 'updated'> {
  const id = sanitizeId(override.id, 80);
  const pathStr = `questionOverrides/${id}`;
  const cleanOptions = Array.isArray(override.options)
    ? override.options.map((o) => clampString(o, 160)).filter(Boolean).slice(0, 6)
    : undefined;

  const payload = {
    id,
    ...(override.status ? { status: override.status } : {}),
    ...(override.prompt !== undefined ? { prompt: clampString(override.prompt, 400) } : {}),
    ...(cleanOptions && cleanOptions.length >= 2 ? { options: cleanOptions } : {}),
    ...(override.correctAnswer !== undefined
      ? { correctAnswer: clampString(override.correctAnswer, 160) }
      : {}),
    ...(override.hint !== undefined ? { hint: clampString(override.hint, 300) } : {}),
    ...(override.explanation !== undefined
      ? { explanation: clampString(override.explanation, 400) }
      : {}),
    ...(override.topic !== undefined ? { topic: clampString(override.topic, 160) } : {}),
    ...(typeof override.week === 'number'
      ? { week: Math.max(1, Math.min(35, Math.round(override.week))) }
      : {}),
    ...(override.level === 1 || override.level === 2 || override.level === 3
      ? { level: override.level }
      : {}),
    updatedBy: clampString(override.updatedBy || 'Võ Thị Hồng Đào', 120),
    updatedAt: serverTimestamp(),
  };

  try {
    const ref = doc(db, 'questionOverrides', id);
    const existingSnap = await getDoc(ref);
    if (existingSnap.exists()) {
      const { id: _ignoreId, ...updatable } = payload;
      await updateDoc(ref, updatable);
      return 'updated';
    }
    await setDoc(ref, payload);
    return 'created';
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, pathStr);
  }
}

export async function fetchAuthorInfoFromFirestore(): Promise<AuthorInfo | null> {
  const pathStr = 'appConfig/authorInfo';
  try {
    const snap = await getDoc(doc(db, 'appConfig', 'authorInfo'));
    if (!snap.exists()) return null;
    const raw = snap.data();
    return {
      fullName: String(raw.fullName || ''),
      unit: String(raw.unit || ''),
      location: String(raw.location || ''),
      role: String(raw.role || ''),
      bio: String(raw.bio || ''),
      avatarUrl: String(raw.avatarUrl || ''),
      updatedAt: normalizeTimestampToIso(raw.updatedAt),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, pathStr);
  }
}

export async function upsertAuthorInfoInFirestore(
  info: AuthorInfo,
  updatedBy = 'Võ Thị Hồng Đào'
): Promise<'created' | 'updated'> {
  const pathStr = 'appConfig/authorInfo';
  const safeAvatar =
    info.avatarUrl && /^https:\/\/.{1,492}$/.test(info.avatarUrl.trim())
      ? info.avatarUrl.trim()
      : '';
  const payload = {
    id: 'authorInfo',
    fullName: clampString(info.fullName, 120),
    unit: clampString(info.unit, 160),
    location: clampString(info.location, 160),
    role: clampString(info.role, 200),
    bio: clampString(info.bio, 1000),
    avatarUrl: safeAvatar,
    updatedBy: clampString(updatedBy, 120),
    updatedAt: serverTimestamp(),
  };
  try {
    const ref = doc(db, 'appConfig', 'authorInfo');
    const existingSnap = await getDoc(ref);
    if (existingSnap.exists()) {
      const { id: _ignoreId, ...updatable } = payload;
      await updateDoc(ref, updatable);
      return 'updated';
    }
    await setDoc(ref, payload);
    return 'created';
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, pathStr);
  }
}

// ==================== DIRECT 12-COLLECTION FIRESTORE BACKUP READER ====================

function serializeFirestoreDocData(raw: Record<string, any>): Record<string, any> {
  const out: Record<string, any> = {};
  Object.entries(raw || {}).forEach(([k, v]) => {
    // Defense-in-depth: never export secret/credential fields
    if (/password|pin|token|secret/i.test(k)) return;
    if (v && typeof v === 'object' && 'toDate' in v && typeof v.toDate === 'function') {
      try {
        out[k] = v.toDate().toISOString();
      } catch {
        out[k] = null;
      }
    } else {
      out[k] = v;
    }
  });
  return out;
}

export interface DirectFirestoreBackupPayload {
  collections: {
    schools: Record<string, any>[];
    classes: Record<string, any>[];
    teachers: Record<string, any>[];
    teacherAccess: Record<string, any>[];
    students: Record<string, any>[];
    studentAdaptive: Record<string, any>[];
    assignments: Record<string, any>[];
    submissions: Record<string, any>[];
    results: Record<string, any>[];
    customQuestions: Record<string, any>[];
    questionOverrides: Record<string, any>[];
    appConfig: Record<string, any>[];
  };
  warnings: string[];
}

/**
 * Reads all 12 persistent collections directly from Firestore (zero Express/RAM/localStorage truncation).
 * Works on Vercel static/serverless deployments as long as Super Admin is signed in via Google.
 */
export async function fetchAllFirestoreCollectionsForBackup(): Promise<DirectFirestoreBackupPayload> {
  const names = [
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

  const collections: DirectFirestoreBackupPayload['collections'] = {
    schools: [],
    classes: [],
    teachers: [],
    teacherAccess: [],
    students: [],
    studentAdaptive: [],
    assignments: [],
    submissions: [],
    results: [],
    customQuestions: [],
    questionOverrides: [],
    appConfig: [],
  };
  const warnings: string[] = [];

  await Promise.all(
    names.map(async (colName) => {
      try {
        const snap = await getDocs(collection(db, colName));
        collections[colName] = snap.docs.map((d) => ({
          _docId: d.id,
          ...serializeFirestoreDocData(d.data()),
        }));
      } catch (err: any) {
        warnings.push(
          `Chưa đọc được bảng "${colName}" từ Firestore: ${err?.message || 'thiếu quyền hoặc chưa triển khai rules mới'}`
        );
      }
    })
  );

  return { collections, warnings };
}


export async function deleteAssignmentInFirestore(assignmentId: string): Promise<void> {
  const id = sanitizeId(assignmentId, 80);
  const pathStr = `assignments/${id}`;
  try {
    await deleteDoc(doc(db, 'assignments', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, pathStr);
  }
}

export async function fetchSubmissionsFromFirestore(classFilter?: {
  classId: string;
  schoolId: string;
}): Promise<AssignmentSubmission[]> {
  const pathStr = 'submissions';
  try {
    const q = classFilter && !isFirebaseSuperAdminSignedIn()
      ? query(
          collection(db, pathStr),
          where('classId', '==', sanitizeId(classFilter.classId)),
          where('schoolId', '==', sanitizeId(classFilter.schoolId)),
          limit(200)
        )
      : collection(db, pathStr);
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as AssignmentSubmission);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, pathStr);
  }
}

export async function saveSubmissionToFirestore(
  submission: AssignmentSubmission,
  schools: SchoolEntity[],
  classes: ClassEntity[]
): Promise<'created' | 'skipped_existing'> {
  const rawPayload = buildSubmissionDocPayload(submission, schools, classes);
  // Ensure retries by students use append-only create without overwriting first attempt
  const docId =
    rawPayload.isRetry && rawPayload.attemptNumber && rawPayload.attemptNumber > 1 && !rawPayload.id.endsWith(`-att${rawPayload.attemptNumber}`)
      ? sanitizeId(`${rawPayload.id}-att${rawPayload.attemptNumber}`, 80)
      : rawPayload.id;
  const payload = { ...rawPayload, id: docId };
  const pathStr = `submissions/${docId}`;
  try {
    const ref = doc(db, 'submissions', docId);
    if (isFirebaseSuperAdminSignedIn()) {
      const existingSnap = await getDoc(ref);
      if (existingSnap.exists()) {
        return 'skipped_existing';
      }
    }
    await setDoc(ref, payload);
    return 'created';
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, pathStr);
  }
}

export async function fetchResultsFromFirestore(classFilter?: {
  classId: string;
  schoolId: string;
}): Promise<GameResultRecord[]> {
  const pathStr = 'results';
  try {
    const q = classFilter && !isFirebaseSuperAdminSignedIn()
      ? query(
          collection(db, pathStr),
          where('classId', '==', sanitizeId(classFilter.classId)),
          where('schoolId', '==', sanitizeId(classFilter.schoolId)),
          limit(200)
        )
      : collection(db, pathStr);
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as GameResultRecord);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, pathStr);
  }
}

export async function saveGameResultToFirestore(
  result: GameResultRecord,
  schools: SchoolEntity[],
  classes: ClassEntity[],
  options?: { allowTeacherMetadata?: boolean }
): Promise<'created' | 'skipped_existing'> {
  const payload = buildGameResultDocPayload(result, schools, classes, options);
  const pathStr = `results/${payload.id}`;
  try {
    const ref = doc(db, 'results', payload.id);
    if (isFirebaseSuperAdminSignedIn()) {
      const existingSnap = await getDoc(ref);
      if (existingSnap.exists()) {
        return 'skipped_existing';
      }
    }
    await setDoc(ref, payload);
    return 'created';
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, pathStr);
  }
}

export async function updateResultEvaluationInFirestore(
  resultId: string,
  evaluation: {
    selfLearningLevel: 'chua_dat' | 'dat' | 'tot' | 'xuat_sac';
    comment: string;
    evaluatedAt: string;
    evaluatedBy: string;
  }
): Promise<void> {
  const id = sanitizeId(resultId, 80);
  const pathStr = `results/${id}`;
  try {
    await updateDoc(doc(db, 'results', id), {
      teacherEvaluation: {
        selfLearningLevel: evaluation.selfLearningLevel,
        comment: clampString(evaluation.comment, 500),
        evaluatedAt: clampString(evaluation.evaluatedAt, 40),
        evaluatedBy: clampString(evaluation.evaluatedBy, 120),
      },
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, pathStr);
  }
}

export async function fetchCustomQuestionsFromFirestore(
  includeAllForAdmin = false
): Promise<CustomQuestionInput[]> {
  const pathStr = 'customQuestions';
  try {
    const q =
      includeAllForAdmin && isFirebaseSuperAdminSignedIn()
        ? collection(db, pathStr)
        : query(collection(db, pathStr), where('status', '==', 'approved'), limit(200));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as CustomQuestionInput);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, pathStr);
  }
}

export async function upsertCustomQuestionInFirestore(
  question: CustomQuestionInput
): Promise<'created' | 'updated'> {
  const payload = buildCustomQuestionDocPayload(question);
  const pathStr = `customQuestions/${payload.id}`;
  try {
    const ref = doc(db, 'customQuestions', payload.id);
    const existingSnap = await getDoc(ref);
    if (existingSnap.exists()) {
      const { createdAt: _c, id: _i, gameId: _g, subject: _s, createdBy: _cb, ...updatable } = payload;
      await updateDoc(ref, updatable);
      return 'updated';
    }
    await setDoc(ref, payload);
    return 'created';
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, pathStr);
  }
}
