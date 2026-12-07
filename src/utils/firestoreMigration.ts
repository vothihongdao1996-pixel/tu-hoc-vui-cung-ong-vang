/**
 * Controlled Idempotent Firestore Migration & 1-to-1 Reconciliation Engine
 * - Strictly requires verified Google Sign-In as sole Super Admin (vothihongdao1996@gmail.com)
 * - Merges Server + Browser localStorage without deleting or duplicating records
 * - Permanently preserves inactive status (e.g. Nguyễn Mai Lan + classes 1/9, 1/10)
 * - Never writes passwords, hashes, tokens, or secrets to Firestore
 * - Reconciles live Firestore counts & key invariants 1-to-1 after migration
 */

import { getAuthHeaders } from './auth';
import {
  isFirebaseSuperAdminSignedIn,
  getCurrentFirebaseAuthUser,
  testFirestoreConnection,
  fetchSchoolsFromFirestore,
  fetchClassesFromFirestore,
  fetchTeachersFromFirestore,
  fetchAllAssignmentsForAdminFromFirestore,
  fetchSubmissionsFromFirestore,
  fetchResultsFromFirestore,
  fetchCustomQuestionsFromFirestore,
  upsertSchoolInFirestore,
  upsertClassInFirestore,
  upsertTeacherInFirestore,
  syncSuperAdminTeacherAccessDoc,
  upsertAssignmentInFirestore,
  saveSubmissionToFirestore,
  saveGameResultToFirestore,
  upsertCustomQuestionInFirestore,
  invalidateFirestoreCatalogCache,
  type CustomQuestionInput,
} from './firestoreStore';
import type {
  SchoolEntity,
  ClassEntity,
  TeacherAccount,
  AssignmentItem,
  AssignmentSubmission,
  GameResultRecord,
} from '../types';

export interface CollectionCountMap {
  schools: number;
  classes: number;
  teachers: number;
  assignments: number;
  submissions: number;
  results: number;
  customQuestions: number;
}

export interface PreMigrationAuditResult {
  firebaseConnected: boolean;
  firebaseAuthEmail: string | null;
  firebaseEmailVerified: boolean;
  isSuperAdminReady: boolean;
  sourceCounts: CollectionCountMap;
  firestoreCounts: CollectionCountMap;
  ownerTeacherSummary: string;
  inactiveTeachersDetected: Array<{
    id: string;
    fullName: string;
    username: string;
    assignedClasses: string[];
    status: string;
  }>;
  mergedDataset: MergedSourceDataset;
}

export interface MergedSourceDataset {
  schools: SchoolEntity[];
  classes: ClassEntity[];
  teachers: TeacherAccount[];
  assignments: AssignmentItem[];
  submissions: AssignmentSubmission[];
  results: GameResultRecord[];
  customQuestions: CustomQuestionInput[];
}

export interface MigrationReconciliationReport {
  completedAt: string;
  success: boolean;
  beforeCounts: CollectionCountMap;
  afterFirestoreCounts: CollectionCountMap;
  writtenSummary: Record<string, number>;
  ownerVerified: boolean;
  ownerDetail: string;
  inactiveTeachersVerified: Array<{
    id: string;
    fullName: string;
    status: string;
    assignedClasses: string[];
  }>;
  classes26Verified: boolean;
  errors: string[];
}

function safeReadLocalArray<T>(key: string): T[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function isRemovedDemoTeacher(t: Partial<TeacherAccount>): boolean {
  const u = (t.username || '').trim().toLowerCase();
  const id = (t.id || '').trim().toLowerCase();
  return u === 'admin.tong' || u === 'admin.trandainghia' || id === 'admin-super' || id === 'gv-tdn-admin';
}

function mergeEntitiesById<T extends { id?: string }>(serverList: T[], localList: T[]): T[] {
  const map = new Map<string, T>();
  for (const item of serverList) {
    if (item?.id) map.set(item.id, item);
  }
  for (const item of localList) {
    if (item?.id && !map.has(item.id)) {
      map.set(item.id, item);
    }
  }
  return Array.from(map.values());
}

function mergeTeachersPreservingInactive(
  serverTeachers: TeacherAccount[],
  localTeachers: TeacherAccount[]
): TeacherAccount[] {
  const map = new Map<string, TeacherAccount>();
  for (const t of serverTeachers) {
    if (!t?.id || isRemovedDemoTeacher(t)) continue;
    map.set(t.id, { ...t, password: undefined, passwordHash: undefined, activationTokenHash: undefined });
  }
  for (const t of localTeachers) {
    if (!t?.id || isRemovedDemoTeacher(t)) continue;
    const clean: TeacherAccount = {
      ...t,
      password: undefined,
      passwordHash: undefined,
      activationTokenHash: undefined,
    };
    const existing = map.get(t.id);
    if (!existing) {
      map.set(t.id, clean);
    } else {
      const isOwner =
        existing.id === 'gv-dao' ||
        existing.username.toLowerCase() === 'giaovien.dao' ||
        existing.email?.toLowerCase() === 'vothihongdao1996@gmail.com';
      const resolvedStatus = isOwner
        ? 'active'
        : existing.status === 'inactive' || clean.status === 'inactive'
        ? 'inactive'
        : existing.status || clean.status || 'active';
      map.set(t.id, {
        ...existing,
        ...clean,
        status: resolvedStatus,
        assignedClasses:
          clean.assignedClasses?.length ? clean.assignedClasses : existing.assignedClasses || [],
        assignedClassIds:
          clean.assignedClassIds?.length ? clean.assignedClassIds : existing.assignedClassIds || [],
      });
    }
  }
  return Array.from(map.values());
}

function normalizeCustomQuestionItem(raw: any): CustomQuestionInput | null {
  if (!raw || !raw.id || !raw.gameId) return null;
  const prompt = String(raw.prompt || raw.promptText || '').trim();
  const options = Array.isArray(raw.options)
    ? raw.options.map((o: unknown) => String(o)).filter(Boolean)
    : Array.isArray(raw.data?.options)
    ? raw.data.options.map((o: unknown) => String(o)).filter(Boolean)
    : [];
  const correctAnswer = String(raw.correctAnswer || raw.data?.correctAnswer || options[0] || '').trim();
  if (prompt.length < 3 || options.length < 2 || !correctAnswer) return null;

  return {
    id: String(raw.id),
    gameId: String(raw.gameId),
    subject: raw.subject === 'vietnamese' ? 'vietnamese' : 'math',
    topic: String(raw.topic || 'Ôn tập lớp 1'),
    week: Math.max(1, Math.min(35, Number(raw.week) || 1)),
    level: raw.level === 2 ? 2 : raw.level === 3 ? 3 : 1,
    prompt,
    options,
    correctAnswer,
    hint: raw.hint ? String(raw.hint) : undefined,
    explanation: raw.explanation ? String(raw.explanation) : undefined,
    imageEmoji: raw.imageEmoji ? String(raw.imageEmoji) : undefined,
    itemCount: typeof raw.itemCount === 'number' ? raw.itemCount : undefined,
    itemType: raw.itemType ? String(raw.itemType) : undefined,
    itemGraphicType: raw.itemGraphicType ? String(raw.itemGraphicType) : undefined,
    validationStatus:
      raw.validationStatus === 'valid' || raw.validationStatus === 'needs_review'
        ? raw.validationStatus
        : undefined,
    validationNotes: raw.validationNotes ? String(raw.validationNotes) : undefined,
    isOriginal: typeof raw.isOriginal === 'boolean' ? raw.isOriginal : undefined,
    isCustom: typeof raw.isCustom === 'boolean' ? raw.isCustom : true,
    data: raw.data && typeof raw.data === 'object' && !Array.isArray(raw.data) ? raw.data : undefined,
    status: raw.status === 'pending' || raw.status === 'hidden' ? raw.status : 'approved',
    createdBy: String(raw.createdBy || 'Võ Thị Hồng Đào'),
  };
}

async function fetchMergedSourceDataset(): Promise<MergedSourceDataset> {
  let serverData: Record<string, any> = {};
  try {
    const res = await fetch('/api/admin/backup/data', {
      headers: { ...getAuthHeaders() },
      credentials: 'include',
      cache: 'no-store',
    });
    if (res.ok) {
      const json = await res.json();
      serverData = json?.data || {};
    }
  } catch {
    // Fallback to localStorage if server request fails
  }

  const schools = mergeEntitiesById<SchoolEntity>(
    Array.isArray(serverData.schools) ? serverData.schools : [],
    safeReadLocalArray<SchoolEntity>('ongvang_schools')
  );
  const classes = mergeEntitiesById<ClassEntity>(
    Array.isArray(serverData.classes) ? serverData.classes : [],
    safeReadLocalArray<ClassEntity>('ongvang_classes')
  );
  const teachers = mergeTeachersPreservingInactive(
    Array.isArray(serverData.teachers) ? serverData.teachers : [],
    safeReadLocalArray<TeacherAccount>('ongvang_all_teachers')
  );
  const assignments = mergeEntitiesById<AssignmentItem>(
    Array.isArray(serverData.assignments) ? serverData.assignments : [],
    safeReadLocalArray<AssignmentItem>('ongvang_assignments')
  );
  const submissions = mergeEntitiesById<AssignmentSubmission>(
    Array.isArray(serverData.submissions) ? serverData.submissions : [],
    safeReadLocalArray<AssignmentSubmission>('ongvang_assignment_submissions')
  );
  const results = mergeEntitiesById<GameResultRecord>(
    Array.isArray(serverData.results) ? serverData.results : [],
    [
      ...safeReadLocalArray<GameResultRecord>('ongvang_game_results'),
      ...safeReadLocalArray<GameResultRecord>('ongvang_pending_sync_results'),
    ]
  );

  const rawQuestions = [
    ...safeReadLocalArray<any>('ongvang_bank_custom_questions'),
    ...safeReadLocalArray<any>('ongvang_custom_questions'),
  ];
  const qMap = new Map<string, CustomQuestionInput>();
  for (const rq of rawQuestions) {
    const norm = normalizeCustomQuestionItem(rq);
    if (norm && !qMap.has(norm.id)) {
      qMap.set(norm.id, norm);
    }
  }

  return {
    schools,
    classes,
    teachers,
    assignments,
    submissions,
    results,
    customQuestions: Array.from(qMap.values()),
  };
}

async function readCurrentFirestoreCounts(): Promise<CollectionCountMap> {
  const isSuper = isFirebaseSuperAdminSignedIn();
  const [schools, classes] = await Promise.all([
    fetchSchoolsFromFirestore(true).catch(() => []),
    fetchClassesFromFirestore(undefined, true).catch(() => []),
  ]);

  if (!isSuper) {
    const activeAssigns = await fetchAllAssignmentsForAdminFromFirestore().catch(() => []);
    return {
      schools: schools.length,
      classes: classes.length,
      teachers: 0,
      assignments: activeAssigns.length,
      submissions: 0,
      results: 0,
      customQuestions: 0,
    };
  }

  const [teachers, assignments, submissions, results, customQuestions] = await Promise.all([
    fetchTeachersFromFirestore().catch(() => []),
    fetchAllAssignmentsForAdminFromFirestore().catch(() => []),
    fetchSubmissionsFromFirestore().catch(() => []),
    fetchResultsFromFirestore().catch(() => []),
    fetchCustomQuestionsFromFirestore(true).catch(() => []),
  ]);

  return {
    schools: schools.length,
    classes: classes.length,
    teachers: teachers.length,
    assignments: assignments.length,
    submissions: submissions.length,
    results: results.length,
    customQuestions: customQuestions.length,
  };
}

export async function collectPreMigrationAudit(): Promise<PreMigrationAuditResult> {
  const [conn, mergedDataset, firestoreCounts] = await Promise.all([
    testFirestoreConnection(),
    fetchMergedSourceDataset(),
    readCurrentFirestoreCounts(),
  ]);

  const fbUser = getCurrentFirebaseAuthUser();
  const owner = mergedDataset.teachers.find(
    (t) =>
      t.id === 'gv-dao' ||
      t.email?.toLowerCase() === 'vothihongdao1996@gmail.com'
  );
  const inactiveTeachersDetected = mergedDataset.teachers
    .filter((t) => t.status === 'inactive')
    .map((t) => ({
      id: t.id,
      fullName: t.fullName,
      username: t.username,
      assignedClasses: t.assignedClasses || [],
      status: t.status || 'inactive',
    }));

  return {
    firebaseConnected: conn.reachable,
    firebaseAuthEmail: fbUser?.email || null,
    firebaseEmailVerified: Boolean(fbUser?.emailVerified),
    isSuperAdminReady: isFirebaseSuperAdminSignedIn(),
    sourceCounts: {
      schools: mergedDataset.schools.length,
      classes: mergedDataset.classes.length,
      teachers: mergedDataset.teachers.length,
      assignments: mergedDataset.assignments.length,
      submissions: mergedDataset.submissions.length,
      results: mergedDataset.results.length,
      customQuestions: mergedDataset.customQuestions.length,
    },
    firestoreCounts,
    ownerTeacherSummary: owner
      ? `${owner.fullName} (${owner.role} – ${owner.status || 'active'})`
      : 'Chưa phát hiện hồ sơ gv-dao',
    inactiveTeachersDetected,
    mergedDataset,
  };
}

export async function runControlledFirestoreMigration(): Promise<MigrationReconciliationReport> {
  if (!isFirebaseSuperAdminSignedIn()) {
    throw new Error(
      'Vui lòng đăng nhập bằng tài khoản Google Quản trị viên chính (vothihongdao1996@gmail.com) để thực hiện chuyển dữ liệu an toàn lên Firestore.'
    );
  }

  const audit = await collectPreMigrationAudit();
  const { mergedDataset, sourceCounts } = audit;
  const errors: string[] = [];
  const writtenSummary: Record<string, number> = {
    schools: 0,
    classes: 0,
    teachers: 0,
    assignments: 0,
    submissions: 0,
    results: 0,
    customQuestions: 0,
  };

  // 1. Schools (parent first)
  for (const school of mergedDataset.schools) {
    try {
      await upsertSchoolInFirestore(school);
      writtenSummary.schools++;
    } catch (err: any) {
      errors.push(`Trường "${school.name}" (${school.id}): ${err?.message || err}`);
    }
  }

  // 2. Classes (26 classes)
  for (const cls of mergedDataset.classes) {
    try {
      await upsertClassInFirestore(cls);
      writtenSummary.classes++;
    } catch (err: any) {
      errors.push(`Lớp "${cls.name}" (${cls.id}): ${err?.message || err}`);
    }
  }

  // 3. Teachers (preserving inactive status permanently, zero passwords/hashes) + Super Admin teacherAccess/{uid}
  for (const teacher of mergedDataset.teachers) {
    try {
      await upsertTeacherInFirestore(teacher, { preserveExistingInactive: true });
      writtenSummary.teachers++;
    } catch (err: any) {
      errors.push(`Giáo viên "${teacher.fullName}" (${teacher.id}): ${err?.message || err}`);
    }
  }
  try {
    await syncSuperAdminTeacherAccessDoc(mergedDataset.classes.map((c) => c.id));
  } catch (err: any) {
    errors.push(`teacherAccess Quản trị viên chính: ${err?.message || err}`);
  }

  // 4. Assignments (verified schoolId/classId)
  for (const assignment of mergedDataset.assignments) {
    try {
      await upsertAssignmentInFirestore(assignment, mergedDataset.schools, mergedDataset.classes);
      writtenSummary.assignments++;
    } catch (err: any) {
      errors.push(`Bài giao "${assignment.title}" (${assignment.id}): ${err?.message || err}`);
    }
  }

  // 5. Submissions (verified schoolId/classId, preserving firstAttemptScore/firstAttemptTotalQuestions)
  for (const sub of mergedDataset.submissions) {
    try {
      await saveSubmissionToFirestore(sub, mergedDataset.schools, mergedDataset.classes);
      writtenSummary.submissions++;
    } catch (err: any) {
      errors.push(`Bài nộp ${sub.id}: ${err?.message || err}`);
    }
  }

  // 6. Game Results (verified schoolId/classId, preserving teacherEvaluation & attemptNumber/isRetry)
  for (const res of mergedDataset.results) {
    try {
      await saveGameResultToFirestore(res, mergedDataset.schools, mergedDataset.classes, {
        allowTeacherMetadata: true,
      });
      writtenSummary.results++;
    } catch (err: any) {
      errors.push(`Kết quả ${res.id}: ${err?.message || err}`);
    }
  }

  // 7. Custom Questions (preserving visual metadata & data map)
  for (const q of mergedDataset.customQuestions) {
    try {
      await upsertCustomQuestionInFirestore(q);
      writtenSummary.customQuestions++;
    } catch (err: any) {
      errors.push(`Câu hỏi ${q.id}: ${err?.message || err}`);
    }
  }

  // 8. Live 1-to-1 Post-Migration Reconciliation directly from Firestore
  invalidateFirestoreCatalogCache();
  const [
    fsSchools,
    fsClasses,
    fsTeachers,
    fsAssignments,
    fsSubmissions,
    fsResults,
    fsQuestions,
  ] = await Promise.all([
    fetchSchoolsFromFirestore(true),
    fetchClassesFromFirestore(undefined, true),
    fetchTeachersFromFirestore(),
    fetchAllAssignmentsForAdminFromFirestore(),
    fetchSubmissionsFromFirestore(),
    fetchResultsFromFirestore(),
    fetchCustomQuestionsFromFirestore(true),
  ]);

  const ownerDoc = fsTeachers.find((t) => t.id === 'gv-dao');
  const ownerVerified = Boolean(
    ownerDoc &&
      ownerDoc.role === 'quan_tri_chinh' &&
      ownerDoc.status === 'active' &&
      ownerDoc.email?.toLowerCase() === 'vothihongdao1996@gmail.com'
  );

  const inactiveTeachersVerified = fsTeachers
    .filter((t) => t.status === 'inactive')
    .map((t) => ({
      id: t.id,
      fullName: t.fullName,
      status: t.status || 'inactive',
      assignedClasses: t.assignedClasses || [],
    }));

  const afterFirestoreCounts: CollectionCountMap = {
    schools: fsSchools.length,
    classes: fsClasses.length,
    teachers: fsTeachers.length,
    assignments: fsAssignments.length,
    submissions: fsSubmissions.length,
    results: fsResults.length,
    customQuestions: fsQuestions.length,
  };

  return {
    completedAt: new Date().toISOString(),
    success: errors.length === 0 && ownerVerified && fsClasses.length >= 26,
    beforeCounts: sourceCounts,
    afterFirestoreCounts,
    writtenSummary,
    ownerVerified,
    ownerDetail: ownerDoc
      ? `${ownerDoc.fullName} (${ownerDoc.role} – ${ownerDoc.status})`
      : 'Không tìm thấy gv-dao trên Firestore',
    inactiveTeachersVerified,
    classes26Verified: fsClasses.length >= 26,
    errors,
  };
}
