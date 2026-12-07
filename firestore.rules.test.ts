/**
 * Firestore Security Rules, Schema, Student PIN Auth & Backup Dry-Run Verification Suite
 * Strictly read-only / simulated test data ONLY — NEVER reads from or writes to live Firestore.
 */
import fs from 'node:fs';
import path from 'node:path';
import {
  resolveVerifiedSchoolAndClass,
  buildTeacherDocPayload,
  buildAssignmentDocPayload,
  buildSubmissionDocPayload,
  buildGameResultDocPayload,
  buildCustomQuestionDocPayload,
  computeStudentResultStarBreakdown,
  formatFriendlyFirestoreError,
} from './src/utils/firestoreStore';
import {
  formatDateVi,
  formatDateTimeVi,
  parseDdMmYyyyToYmd,
  isSubmittedAfterDueDateVietnam,
} from './src/utils/dateFormat';
import { getAssignmentQuestionsForPlay } from './src/utils/questionBank';
import {
  buildStudentSyntheticEmail,
  generateStableStudentCode,
  isValidStudentCodeFormat,
  normalizeStudentCode,
  validateStudentPin,
} from './src/utils/firebaseAuth';
import {
  stripSecretsDeep,
  sha256Hex,
  validateBackupBundleForRestore,
} from './src/utils/backupExport';
import { ALL_GAMES } from './src/data/curriculum';
import type { SchoolEntity, ClassEntity } from './src/types';

interface CheckResult {
  name: string;
  passed: boolean;
  detail?: string;
}

const results: CheckResult[] = [];
function assertCheck(name: string, passed: boolean, detail?: string) {
  results.push({ name, passed, detail });
  console.log(`${passed ? 'PASS' : 'FAIL'}: ${name}${detail ? ` — ${detail}` : ''}`);
}

function expectThrows(fn: () => unknown): boolean {
  try {
    fn();
    return false;
  } catch {
    return true;
  }
}

async function runSuite() {
  const rulesPath = path.resolve(process.cwd(), 'firestore.rules');
  const blueprintPath = path.resolve(process.cwd(), 'firebase-blueprint.json');

  const rules = fs.readFileSync(rulesPath, 'utf-8');
  const blueprint = JSON.parse(fs.readFileSync(blueprintPath, 'utf-8'));

  // ==================== 1. STRUCTURAL & BLUEPRINT COMPLETENESS (13 PATHS: 12 COLLECTIONS + STAR LEDGER) ====================
  const blueprintCollections = Object.keys(blueprint.firestore || {});
  assertCheck(
    'Blueprint defines all 13 persistent Firestore paths (12 collections + students/{authUid}/starLedger/{roundId})',
    blueprintCollections.length === 13,
    blueprintCollections.join(', ')
  );

  for (const colPath of blueprintCollections) {
    const segments = colPath.split('/').filter(Boolean);
    const leafCollection = segments.length >= 4 ? segments[segments.length - 2] : segments[0];
    assertCheck(
      `firestore.rules contains explicit match block for /${leafCollection}`,
      rules.includes(`match /${leafCollection}/`)
    );
  }

  // ==================== 2. CORE SECURITY INVARIANTS (DIRTY DOZEN+) ====================
  assertCheck(
    'Invariant 1: Global default-deny catch-all at top of rules',
    /match \/\{document=\*\*\}\s*\{\s*allow read, write: if false;\s*\}/.test(rules)
  );

  assertCheck(
    'Invariant 2: Unverified admin email spoof blocked & synthetic student email rejected from isVerifiedUser()',
    rules.includes('request.auth.token.email_verified == true') &&
      rules.includes("!request.auth.token.email.matches('.*@hs\\\\.ongvang\\\\.local$')") &&
      rules.includes("isVerifiedUser() && request.auth.token.email.lower() == 'vothihongdao1996@gmail.com'")
  );

  assertCheck(
    'Invariant 3: isStudentUser() strictly requires synthetic @hs.ongvang.local email + email_verified == false',
    rules.includes("request.auth.token.email.matches('^stu-[a-z0-9_\\\\-]+@hs\\\\.ongvang\\\\.local$')") &&
      rules.includes('request.auth.token.email_verified == false')
  );

  assertCheck(
    'Invariant 4: Inactive teacher blocked from all active teacher operations & cannot self-reactivate',
    rules.includes("getTeacherAccess().status == 'active'") &&
      rules.includes('getTeacherAccess().email.lower() == request.auth.token.email.lower()') &&
      /match \/teachers\/\{teacherId\}[\s\S]*?allow update: if isSuperAdmin\(\)/.test(rules) &&
      /match \/teacherAccess\/\{uid\}[\s\S]*?allow update: if isSuperAdmin\(\)/.test(rules)
  );

  assertCheck(
    'Invariant 5: Sole Super Admin (gv-dao) cannot be downgraded, disabled, or deleted',
    rules.includes("(data.role != 'quan_tri_chinh' || isOwnerTeacherData(data, teacherId))") &&
      rules.includes("(!isOwnerTeacherData(data, teacherId) || (data.role == 'quan_tri_chinh' && data.status == 'active'))") &&
      rules.includes('!isOwnerTeacherData(existing(), teacherId)')
  );

  assertCheck(
    'Invariant 6: Student PII (students, studentAdaptive, submissions, results) forbids public/unauthenticated read & list',
    /match \/students\/\{authUid\}[\s\S]*?allow get: if isValidId\(authUid\) && \(\s*\(isStudentUser\(\) && request\.auth\.uid == authUid\)/.test(
      rules
    ) &&
      /match \/studentAdaptive\/\{authUid\}[\s\S]*?allow list: if isSuperAdmin\(\);/.test(rules) &&
      /match \/submissions\/\{submissionId\}[\s\S]*?allow list: if isSuperAdmin\(\)[\s\S]*?isActiveTeacherForClass[\s\S]*?isStudentUser\(\) && existing\(\)\.studentAuthUid == request\.auth\.uid/.test(
        rules
      ) &&
      /match \/results\/\{resultId\}[\s\S]*?allow list: if isSuperAdmin\(\)[\s\S]*?isActiveTeacherForClass[\s\S]*?isStudentUser\(\) && existing\(\)\.studentAuthUid == request\.auth\.uid/.test(
        rules
      )
  );

  assertCheck(
    'Invariant 7: Student account creation binds exact studentId to synthetic auth email and forces starsCount == 0',
    rules.includes("request.auth.token.email == 'stu-' + incoming().studentId.lower() + '@hs.ongvang.local'") &&
      rules.includes('incoming().starsCount == 0') &&
      rules.includes('incoming().completedRoundsCount == 0')
  );

  assertCheck(
    'Invariant 8: Server-verified student star ledger enforces atomic immutable per-roundId starLedger/{roundId} anti-replay (no fragile timestamp gate) & exact star math',
    rules.includes('exists(/databases/$(database)/documents/results/$(incoming().lastAppliedRoundId))') &&
      rules.includes('!exists(/databases/$(database)/documents/students/$(authUid)/starLedger/$(incoming().lastAppliedRoundId))') &&
      rules.includes('existsAfter(/databases/$(database)/documents/students/$(authUid)/starLedger/$(incoming().lastAppliedRoundId))') &&
      rules.includes('get(/databases/$(database)/documents/results/$(incoming().lastAppliedRoundId)).data') &&
      rules.includes('match /starLedger/{roundId}') &&
      rules.includes('isValidStarLedgerEntry(') &&
      rules.includes('isValidLedgerSourceResult(') &&
      rules.includes('getAfter(/databases/$(database)/documents/students/$(authUid)).data.lastAppliedRoundId == roundId') &&
      !rules.includes('resultData.createdAt > existingStudent.updatedAt') &&
      rules.includes('incomingStudent.starsCount == existingStudent.starsCount + resultData.starsEarned') &&
      rules.includes('isValidCommittedRoundResult(') &&
      rules.includes('incoming().completedRoundsCount == existing().completedRoundsCount + 1') &&
      rules.includes('incoming().completedGames.size() <= existing().completedGames.size() + 1')
  );

  assertCheck(
    'Invariant 9: Legacy local stars isolated in legacyStarsClaimed (pending_review) and cannot be self-approved by student',
    rules.includes("incoming().legacyStarsStatus in ['none', 'pending_review']") &&
      rules.includes("incoming().legacyStarsStatus == 'pending_review'") &&
      /affectedKeys\(\)\.hasOnly\(\[\s*'legacyStarsClaimed', 'legacyStarsStatus', 'legacyMigratedAt', 'completedGames', 'updatedAt'\s*\]\)/.test(
        rules
      )
  );

  assertCheck(
    'Invariant 10: Zero secret/PIN/password fields allowed in Firestore rules (all 12 collections use keys().hasOnly)',
    !rules.includes("'passwordHash'") &&
      !rules.includes("'password'") &&
      !rules.includes("'pin'") &&
      !rules.includes("'pinHash'") &&
      !rules.includes("'activationTokenHash'") &&
      (rules.match(/\.keys\(\)\.hasOnly\(/g) || []).length >= 12
  );

  assertCheck(
    'Invariant 11: Student result creation forbids injecting teacherEvaluation/notes & caps starsEarned <= totalCorrect <= 100',
    rules.includes("(isSuperAdmin() || (!('teacherEvaluation' in incoming()) && !('notes' in incoming())))") &&
      rules.includes('data.starsEarned >= 0 && data.starsEarned <= data.totalCorrect && data.starsEarned <= 100')
  );

  assertCheck(
    'Invariant 12: questionOverrides & appConfig restrict writes to active teachers / Super Admin only',
    /match \/questionOverrides\/\{questionId\}[\s\S]*?allow create: if isVerifiedUser\(\)[\s\S]*?\(isSuperAdmin\(\) \|\| isActiveTeacher\(\)\)/.test(
      rules
    ) &&
      /match \/appConfig\/\{configId\}[\s\S]*?allow create: if isSuperAdmin\(\)[\s\S]*?allow delete: if false;/.test(
        rules
      )
  );

  assertCheck(
    'Invariant 13: Legacy star review is isolated in its own allow update rule (no cross-branch getAfter), enforces RBAC, one-time pending_review transition, cap <= claimed, and case-insensitive reviewer email binding',
    /\/\/ Update Action A:[\s\S]*?allow update: if isVerifiedUser\(\)[\s\S]*?\(isSuperAdmin\(\) \|\| isActiveTeacherForClass\(existing\(\)\.classId, existing\(\)\.schoolId\)\)[\s\S]*?isRecentServerTimestamp\(incoming\(\)\.updatedAt\)[\s\S]*?existing\(\)\.legacyStarsStatus == 'pending_review'[\s\S]*?incoming\(\)\.legacyStarsReviewedByEmail\.lower\(\) == request\.auth\.token\.email\.lower\(\)[\s\S]*?incoming\(\)\.legacyStarsApprovedCount <= existing\(\)\.legacyStarsClaimed[\s\S]*?incoming\(\)\.starsCount == existing\(\)\.starsCount \+ incoming\(\)\.legacyStarsApprovedCount/.test(
      rules
    ) &&
      !/\/\/ Update Action A:[\s\S]*?\/\/ Update Action B:/.exec(rules)?.[0].includes('getAfter(')
  );

  assertCheck(
    'Invariant 14: Student account creation blocks injecting any legacy star approval audit fields',
    rules.includes("!('legacyStarsApprovedCount' in incoming())") &&
      rules.includes("!('legacyStarsReviewedBy' in incoming())") &&
      rules.includes("!('legacyStarsReviewedByEmail' in incoming())") &&
      rules.includes("!('legacyStarsReviewedAt' in incoming())") &&
      rules.includes("!('legacyStarsReviewNote' in incoming())")
  );

  // ==================== 3. 52 GAMES INTEGRITY CHECK (ZERO MODIFICATION) ====================
  const mathGames = ALL_GAMES.filter((g) => g.subject === 'math');
  const vnGames = ALL_GAMES.filter((g) => g.subject === 'vietnamese');
  assertCheck(
    'Curriculum Integrity: Exactly 52 games preserved (25 Math + 27 Vietnamese)',
    ALL_GAMES.length === 52 && mathGames.length === 25 && vnGames.length === 27,
    `total=${ALL_GAMES.length}, math=${mathGames.length}, vn=${vnGames.length}`
  );

  // ==================== 4. STUDENT ID + 6-DIGIT PIN AUTH LOGIC TESTS ====================
  const generatedCode = generateStableStudentCode();
  assertCheck(
    'Student Auth #1: Generated student code matches HS-XXXXXX format without confusing chars',
    /^HS-[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{6}$/.test(generatedCode),
    generatedCode
  );

  assertCheck(
    'Student Auth #2: Synthetic email binding normalizes spaces/case deterministically',
    buildStudentSyntheticEmail(' hs-482910 ') === 'stu-hs-482910@hs.ongvang.local' &&
      normalizeStudentCode(' hs-ab1234 ') === 'HS-AB1234' &&
      isValidStudentCodeFormat('HS-AB1234')
  );

  assertCheck(
    'Student Auth #3: Trivial PINs (000000, 111111, 123456, 654321) and non-6-digit PINs rejected on creation',
    !validateStudentPin('000000', true).valid &&
      !validateStudentPin('111111', true).valid &&
      !validateStudentPin('123456', true).valid &&
      !validateStudentPin('654321', true).valid &&
      !validateStudentPin('12345', true).valid &&
      !validateStudentPin('12ab56', true).valid &&
      validateStudentPin('240819', true).valid
  );

  // ==================== 5. SIMULATED PAYLOAD & STRICT SCHOOL/CLASS MAPPING ====================
  const mockSchools: SchoolEntity[] = [
    {
      id: 'sch-tdn-01',
      code: 'TDN-01',
      name: 'Trường Tiểu học Trần Đại Nghĩa',
      province: 'Đà Nẵng',
      academicYear: '2025-2026',
      createdAt: '2026-01-01T00:00:00.000Z',
    },
    {
      id: 'sch-other-02',
      code: 'OTH-02',
      name: 'Trường Tiểu học Khác',
      academicYear: '2025-2026',
      createdAt: '2026-01-01T00:00:00.000Z',
    },
  ];

  const mockClasses: ClassEntity[] = Array.from({ length: 26 }, (_, i) => {
    const n = i + 1;
    const pad = n < 10 ? `0${n}` : `${n}`;
    return {
      id: `cls-tdn-1${pad}`,
      schoolId: 'sch-tdn-01',
      schoolName: 'Trường Tiểu học Trần Đại Nghĩa',
      name: `1/${n}`,
      academicYear: '2025-2026',
      joinCode: `TDN1${pad}`,
      teacherIds: [],
      createdAt: '2026-01-01T00:00:00.000Z',
    };
  });
  mockClasses.push({
    id: 'cls-other-101',
    schoolId: 'sch-other-02',
    schoolName: 'Trường Tiểu học Khác',
    name: '1/1',
    academicYear: '2025-2026',
    joinCode: 'OTH101',
    teacherIds: [],
    createdAt: '2026-01-01T00:00:00.000Z',
  });

  const mappedLegacy = resolveVerifiedSchoolAndClass(
    { schoolName: 'Trường Tiểu học Trần Đại Nghĩa', className: '1/1' },
    mockSchools,
    mockClasses
  );
  assertCheck(
    'Simulated Mapping #1: Exact legacy schoolName/className resolves to sch-tdn-01 / cls-tdn-101',
    mappedLegacy.schoolId === 'sch-tdn-01' && mappedLegacy.classId === 'cls-tdn-101'
  );

  assertCheck(
    'Simulated Mapping #2: Unknown school or cross-school classId mismatch rejected',
    expectThrows(() =>
      resolveVerifiedSchoolAndClass({ schoolName: 'Trường Không Tồn Tại', className: '1/1' }, mockSchools, mockClasses)
    ) &&
      expectThrows(() =>
        resolveVerifiedSchoolAndClass(
          { schoolId: 'sch-tdn-01', schoolName: 'Trường Tiểu học Trần Đại Nghĩa', classId: 'cls-other-101', className: '1/1' },
          mockSchools,
          mockClasses
        )
      )
  );

  const simSub = buildSubmissionDocPayload(
    {
      id: 'sim-sub-001',
      assignmentId: 'assign-tdn-1',
      studentId: 'HS-999001',
      studentAuthUid: 'uid-sim-student-1',
      studentName: 'Học Sinh Giả Lập',
      schoolName: 'Trường Tiểu học Trần Đại Nghĩa',
      className: '1/1',
      score: 5,
      totalQuestions: 5,
      convertedScore10: 10,
      correctFirstTry: 4,
      starsEarned: 5,
      durationSeconds: 45,
      submittedAt: '2026-12-04T00:00:00.000Z',
      isCompleted: true,
      attemptNumber: 2,
      isRetry: true,
      firstAttemptScore: 3,
      firstAttemptTotalQuestions: 5,
    },
    mockSchools,
    mockClasses
  );
  assertCheck(
    'Simulated Payload #1: Submission preserves studentAuthUid, firstAttemptScore, attemptNumber & verified IDs',
    simSub.studentAuthUid === 'uid-sim-student-1' &&
      simSub.firstAttemptScore === 3 &&
      simSub.attemptNumber === 2 &&
      simSub.schoolId === 'sch-tdn-01' &&
      simSub.classId === 'cls-tdn-101'
  );

  const simRes = buildGameResultDocPayload(
    {
      id: 'sim-res-001',
      studentId: 'HS-999001',
      studentAuthUid: 'uid-sim-student-1',
      studentName: 'Học Sinh Giả Lập',
      schoolName: 'Trường Tiểu học Trần Đại Nghĩa',
      className: '1/9',
      gameId: 'math-1',
      gameName: 'Bé vui đếm số',
      subject: 'math',
      semester: 'hk1',
      week: 3,
      mode: 'test',
      level: 1,
      totalQuestions: 5,
      correctFirstTry: 4,
      totalCorrect: 5,
      incorrectCount: 1,
      hintsUsed: 1,
      retryCount: 1,
      questionReplayCount: 1,
      starsEarned: 99, // Attempted inflation must be clamped to totalCorrect (5)
      durationSeconds: 40,
      startedAt: '2026-12-03T23:59:20.000Z',
      timestamp: '2026-12-04T00:00:00.000Z',
      isCompleted: true,
      notes: 'Student trying to inject note',
    },
    mockSchools,
    mockClasses
  );
  assertCheck(
    'Simulated Payload #2: GameResult clamps inflated starsEarned to totalCorrect, preserves semester/week/startedAt/studentAuthUid, and strips notes',
    simRes.starsEarned === 5 &&
      simRes.semester === 'hk1' &&
      simRes.week === 3 &&
      simRes.studentAuthUid === 'uid-sim-student-1' &&
      simRes.classId === 'cls-tdn-109' &&
      !('notes' in simRes) &&
      !('teacherEvaluation' in simRes)
  );

  const simQuestion = buildCustomQuestionDocPayload({
    id: 'sim-q-001',
    gameId: 'math-1',
    subject: 'math',
    topic: 'Đếm số trong phạm vi 10',
    week: 3,
    level: 1,
    prompt: 'Có bao nhiêu chú ong vàng?',
    options: ['4', '5', '6', '7'],
    correctAnswer: '5',
    hint: 'Đếm từng chú ong từ trái sang phải',
    explanation: 'Có tất cả 5 chú ong vàng',
    imageEmoji: '🐝',
    itemCount: 5,
    itemType: 'bee',
    itemGraphicType: 'bee_svg',
    validationStatus: 'valid',
    validationNotes: 'Đã khớp số lượng minh họa và đáp án',
    isOriginal: false,
    isCustom: true,
    data: { visualGroup: 'garden', items: 5 },
    status: 'approved',
    createdBy: 'Võ Thị Hồng Đào',
  });
  assertCheck(
    'Simulated Payload #3: CustomQuestion preserves visual & validation metadata cleanly',
    simQuestion.imageEmoji === '🐝' &&
      simQuestion.itemCount === 5 &&
      simQuestion.validationStatus === 'valid'
  );

  const simInactiveTeacher = buildTeacherDocPayload(
    {
      id: 'gv-mailan-sim',
      username: 'nguyenmailan',
      passwordHash: 'SHOULD_BE_STRIPPED',
      fullName: 'Nguyễn Mai Lan',
      role: 'giao_vien',
      status: 'inactive',
      schoolId: 'sch-tdn-01',
      schoolName: 'Trường Tiểu học Trần Đại Nghĩa',
      assignedClasses: ['1/9', '1/10'],
      assignedClassIds: ['cls-tdn-109', 'cls-tdn-110'],
      disabledAt: '2026-11-24T00:00:00.000Z',
      disabledBy: 'Cô Võ Thị Hồng Đào',
      avatarUrl: 'javascript:alert(1)',
      createdAt: '2026-01-15T08:00:00.000Z',
    },
    2
  );
  assertCheck(
    'Simulated Payload #4: Inactive teacher preserves inactive status + 1/9, 1/10, strips passwordHash & rejects non-HTTPS avatarUrl',
    simInactiveTeacher.status === 'inactive' &&
      simInactiveTeacher.assignedClasses.join(',') === '1/9,1/10' &&
      !('passwordHash' in simInactiveTeacher) &&
      !('avatarUrl' in simInactiveTeacher)
  );

  // ==================== 6. BACKUP SECRET-STRIPPING & DRY-RUN RESTORE VALIDATION (SIMULATED DATA ONLY) ====================
  const dirtyObj = {
    studentId: 'HS-112233',
    pin: '240819',
    pinHash: 'abc',
    passwordHash: 'xyz',
    nested: { sessionToken: 'tok', safeField: 'ok' },
  };
  const cleanedObj = stripSecretsDeep(dirtyObj) as Record<string, any>;
  assertCheck(
    'Backup Security #1: stripSecretsDeep removes pin, pinHash, passwordHash, sessionToken recursively',
    cleanedObj.studentId === 'HS-112233' &&
      !('pin' in cleanedObj) &&
      !('pinHash' in cleanedObj) &&
      !('passwordHash' in cleanedObj) &&
      cleanedObj.nested?.safeField === 'ok' &&
      !('sessionToken' in (cleanedObj.nested || {}))
  );

  const simulatedBackupCore = {
    formatVersion: 'ongvang-independent-backup-v2-firestore-direct',
    exportedAt: '2026-12-04T00:00:00.000Z',
    exportedBy: 'Võ Thị Hồng Đào',
    source: 'firestore_direct',
    mergedCollections: {
      schools: [mockSchools[0]],
      classes: mockClasses.slice(0, 26),
      teachers: [
        { id: 'gv-dao', fullName: 'Võ Thị Hồng Đào', role: 'quan_tri_chinh', status: 'active' },
        { id: 'gv-lan', fullName: 'Nguyễn Mai Lan', role: 'giao_vien', status: 'inactive' },
      ],
      teacherAccess: [{ _docId: 'uid-admin', role: 'quan_tri_chinh', status: 'active' }],
      students: [{ authUid: 'uid-sim-student-1', studentId: 'HS-999001', starsCount: 15 }],
      studentAdaptive: [{ authUid: 'uid-sim-student-1', seenByScope: {}, weaknessByGame: {} }],
      assignments: [{ id: 'assign-1', classId: 'cls-tdn-101' }],
      submissions: [simSub],
      results: [simRes],
      customQuestions: [simQuestion],
      questionOverrides: [{ id: 'q-orig-1', status: 'approved' }],
      appConfig: [{ id: 'authorInfo', fullName: 'Võ Thị Hồng Đào' }],
    },
  };
  const validHash = await sha256Hex(JSON.stringify(simulatedBackupCore));
  const validBundle = { ...simulatedBackupCore, integritySha256: validHash };

  const dryRunValid = await validateBackupBundleForRestore(validBundle);
  assertCheck(
    'Backup Dry-Run #2: Valid 12-collection simulated bundle passes SHA-256 & preserves inactive teacher + 26 classes',
    dryRunValid.valid &&
      dryRunValid.hasChecksumMatch === true &&
      dryRunValid.counts.schools === 1 &&
      dryRunValid.counts.classes === 26 &&
      dryRunValid.counts.students === 1 &&
      dryRunValid.inactiveTeachersPreserved.length === 1,
    `counts=${JSON.stringify(dryRunValid.counts)}`
  );

  const tamperedBundle = { ...validBundle, integritySha256: 'deadbeef0000' };
  const dryRunTampered = await validateBackupBundleForRestore(tamperedBundle);
  assertCheck(
    'Backup Dry-Run #3: Tampered SHA-256 backup bundle is rejected',
    !dryRunTampered.valid && dryRunTampered.hasChecksumMatch === false
  );

  const leakedPinBundle = {
    ...simulatedBackupCore,
    mergedCollections: {
      ...simulatedBackupCore.mergedCollections,
      students: [{ authUid: 'u1', studentId: 'HS-999001', pin: '240819' }],
    },
  };
  const dryRunLeak = await validateBackupBundleForRestore(leakedPinBundle);
  assertCheck(
    'Backup Dry-Run #4: Backup bundle containing leaked pin field is rejected',
    !dryRunLeak.valid && dryRunLeak.errors.some((e) => e.includes('khóa nhạy cảm'))
  );

  // ==================== 7. LEGACY STAR APPROVAL RBAC, ANTI-DOUBLE-APPROVAL, STAR MATH & ERROR SANITIZER ====================
  type SimActor = {
    uid: string;
    email: string;
    emailVerified: boolean;
    teacherAccess?: {
      role: 'quan_tri_chinh' | 'quan_tri_truong' | 'giao_vien';
      status: 'active' | 'pending' | 'inactive';
      email: string;
      schoolId: string;
      assignedClassIds: string[];
    };
  };
  type SimStudentDoc = {
    authUid: string;
    studentId: string;
    schoolId: string;
    classId: string;
    starsCount: number;
    legacyStarsClaimed: number;
    legacyStarsStatus: 'none' | 'pending_review' | 'approved' | 'rejected';
    legacyStarsApprovedCount?: number;
    legacyStarsReviewedBy?: string;
    legacyStarsReviewedByEmail?: string;
    legacyStarsReviewedAt?: string;
  };

  // Mirrors firestore.rules Action A predicate verbatim for deterministic RBAC & state-transition matrix verification
  function evaluateLegacyReviewRule(
    actor: SimActor | null,
    existingDoc: SimStudentDoc,
    incomingDoc: SimStudentDoc
  ): boolean {
    if (!actor || !actor.emailVerified || /@hs\.ongvang\.local$/i.test(actor.email)) return false;
    const isSuper = actor.email.toLowerCase() === 'vothihongdao1996@gmail.com';
    const ta = actor.teacherAccess;
    const isActiveT =
      Boolean(ta) &&
      ta!.status === 'active' &&
      ta!.email.toLowerCase() === actor.email.toLowerCase();
    const isClassAuthorized =
      isActiveT &&
      ((ta!.role === 'quan_tri_truong' && ta!.schoolId === existingDoc.schoolId) ||
        ta!.assignedClassIds.includes(existingDoc.classId));
    if (!isSuper && !isClassAuthorized) return false;
    if (existingDoc.legacyStarsStatus !== 'pending_review' || existingDoc.legacyStarsClaimed <= 0) {
      return false;
    }
    if (incomingDoc.legacyStarsStatus !== 'approved' && incomingDoc.legacyStarsStatus !== 'rejected') {
      return false;
    }
    if (
      !incomingDoc.legacyStarsReviewedBy ||
      incomingDoc.legacyStarsReviewedBy.length < 2 ||
      !incomingDoc.legacyStarsReviewedByEmail ||
      incomingDoc.legacyStarsReviewedByEmail.toLowerCase() !== actor.email.toLowerCase() ||
      !incomingDoc.legacyStarsReviewedAt
    ) {
      return false;
    }
    const approvedCount = incomingDoc.legacyStarsApprovedCount ?? -1;
    if (incomingDoc.legacyStarsStatus === 'approved') {
      return (
        Number.isInteger(approvedCount) &&
        approvedCount >= 0 &&
        approvedCount <= existingDoc.legacyStarsClaimed &&
        incomingDoc.starsCount === existingDoc.starsCount + approvedCount
      );
    }
    return approvedCount === 0 && incomingDoc.starsCount === existingDoc.starsCount;
  }

  const pendingStudentDoc: SimStudentDoc = {
    authUid: 'uid-sim-binh',
    studentId: 'HS-234344',
    schoolId: 'sch-tdn-01',
    classId: 'cls-tdn-108',
    starsCount: 10,
    legacyStarsClaimed: 327,
    legacyStarsStatus: 'pending_review',
  };
  const buildApproveIncoming = (email: string, addStars: number): SimStudentDoc => ({
    ...pendingStudentDoc,
    starsCount: pendingStudentDoc.starsCount + addStars,
    legacyStarsStatus: 'approved',
    legacyStarsApprovedCount: addStars,
    legacyStarsReviewedBy: 'Cô Giáo Kiểm Thử',
    legacyStarsReviewedByEmail: email,
    legacyStarsReviewedAt: '2026-12-04T10:00:00.000Z',
  });

  const superAdminActor: SimActor = {
    uid: 'uid-super-admin',
    email: 'vothihongdao1996@gmail.com',
    emailVerified: true,
  };
  const assignedTeacherActor: SimActor = {
    uid: 'uid-gv-108',
    email: 'gv108@trandainghia.edu.vn',
    emailVerified: true,
    teacherAccess: {
      role: 'giao_vien',
      status: 'active',
      email: 'gv108@trandainghia.edu.vn',
      schoolId: 'sch-tdn-01',
      assignedClassIds: ['cls-tdn-108'],
    },
  };
  const outOfScopeTeacherActor: SimActor = {
    uid: 'uid-gv-109',
    email: 'gv109@trandainghia.edu.vn',
    emailVerified: true,
    teacherAccess: {
      role: 'giao_vien',
      status: 'active',
      email: 'gv109@trandainghia.edu.vn',
      schoolId: 'sch-tdn-01',
      assignedClassIds: ['cls-tdn-109', 'cls-tdn-110'],
    },
  };
  const inactiveTeacherActor: SimActor = {
    uid: 'uid-gv-inactive',
    email: 'mailan@trandainghia.edu.vn',
    emailVerified: true,
    teacherAccess: {
      role: 'giao_vien',
      status: 'inactive',
      email: 'mailan@trandainghia.edu.vn',
      schoolId: 'sch-tdn-01',
      assignedClassIds: ['cls-tdn-108'],
    },
  };
  const studentSelfActor: SimActor = {
    uid: 'uid-sim-binh',
    email: 'stu-hs-234344@hs.ongvang.local',
    emailVerified: false,
  };

  assertCheck(
    'RBAC Approval #1: Super Admin approves valid partial legacy stars (10 + 108 = 118) -> ALLOWED',
    evaluateLegacyReviewRule(superAdminActor, pendingStudentDoc, buildApproveIncoming(superAdminActor.email, 108))
  );
  assertCheck(
    'RBAC Approval #2: Active teacher assigned to class 1/8 approves pending stars -> ALLOWED',
    evaluateLegacyReviewRule(
      assignedTeacherActor,
      pendingStudentDoc,
      buildApproveIncoming(assignedTeacherActor.email, 108)
    )
  );
  assertCheck(
    'RBAC Approval #3: Active teacher outside class 1/8 & inactive teacher -> DENIED',
    !evaluateLegacyReviewRule(
      outOfScopeTeacherActor,
      pendingStudentDoc,
      buildApproveIncoming(outOfScopeTeacherActor.email, 108)
    ) &&
      !evaluateLegacyReviewRule(
        inactiveTeacherActor,
        pendingStudentDoc,
        buildApproveIncoming(inactiveTeacherActor.email, 108)
      )
  );
  assertCheck(
    'RBAC Approval #4: Student attempting to self-approve legacy stars -> DENIED',
    !evaluateLegacyReviewRule(
      studentSelfActor,
      pendingStudentDoc,
      buildApproveIncoming(studentSelfActor.email, 108)
    )
  );

  const alreadyApprovedDoc = buildApproveIncoming(superAdminActor.email, 108);
  assertCheck(
    'Anti-Double-Approval #5: Second approval attempt on already-approved profile -> DENIED (even for Super Admin)',
    !evaluateLegacyReviewRule(superAdminActor, alreadyApprovedDoc, {
      ...alreadyApprovedDoc,
      starsCount: alreadyApprovedDoc.starsCount + 108,
    })
  );
  assertCheck(
    'Integrity #6: Exceeding claimed cap (328 > 327) or mismatched star sum or spoofed reviewer email -> DENIED',
    !evaluateLegacyReviewRule(superAdminActor, pendingStudentDoc, buildApproveIncoming(superAdminActor.email, 328)) &&
      !evaluateLegacyReviewRule(superAdminActor, pendingStudentDoc, {
        ...buildApproveIncoming(superAdminActor.email, 108),
        starsCount: 999,
      }) &&
      !evaluateLegacyReviewRule(superAdminActor, pendingStudentDoc, buildApproveIncoming('fake@example.com', 108))
  );

  // Star breakdown anti-double-count verification (15 legacy rounds = 108 stars + 1 cloud round = 10 stars)
  const simBreakdownResults = [
    ...Array.from({ length: 15 }, (_, idx) => ({
      id: `res-legacy-${idx + 1}`,
      studentId: 'HS-234344',
      studentName: 'Học Sinh Giả Lập',
      schoolName: 'Trường Tiểu học Trần Đại Nghĩa',
      className: '1/8',
      gameId: 'math-1',
      gameName: 'Bé vui đếm số',
      subject: 'math' as const,
      mode: 'practice' as const,
      level: 1 as const,
      totalQuestions: 10,
      correctFirstTry: idx === 0 ? 10 : 7,
      totalCorrect: idx === 0 ? 10 : 7,
      incorrectCount: 0,
      hintsUsed: 0,
      retryCount: 0,
      questionReplayCount: 0,
      starsEarned: idx === 0 ? 10 : 7, // 10 + 14*7 = 108 stars
      durationSeconds: 30,
      timestamp: '2026-11-20T00:00:00.000Z',
      isCompleted: true,
    })),
    {
      id: 'res-cloud-new-1',
      studentId: 'HS-234344',
      studentAuthUid: 'uid-sim-binh',
      studentName: 'Học Sinh Giả Lập',
      schoolName: 'Trường Tiểu học Trần Đại Nghĩa',
      className: '1/8',
      gameId: 'math-1',
      gameName: 'Bé vui đếm số',
      subject: 'math' as const,
      mode: 'practice' as const,
      level: 1 as const,
      totalQuestions: 10,
      correctFirstTry: 10,
      totalCorrect: 10,
      incorrectCount: 0,
      hintsUsed: 0,
      retryCount: 0,
      questionReplayCount: 0,
      starsEarned: 10,
      durationSeconds: 25,
      timestamp: '2026-12-04T00:00:00.000Z',
      isCompleted: true,
    },
  ];
  const breakdown = computeStudentResultStarBreakdown(
    {
      id: 'HS-234344',
      authUid: 'uid-sim-binh',
      starsCount: 10,
      legacyStarsClaimed: 327,
      lastAppliedRoundId: 'res-cloud-new-1',
    },
    simBreakdownResults
  );
  assertCheck(
    'Star Suggestion Anti-Double-Count #7: 16 rounds (118 total) excludes 10 already-credited cloud stars -> suggests 108 (10 + 108 = 118)',
    breakdown.totalResultStars === 118 &&
      breakdown.totalResultRounds === 16 &&
      breakdown.cloudCreditedStars === 10 &&
      breakdown.cloudCreditedRounds === 1 &&
      breakdown.legacyUncreditedStars === 108 &&
      breakdown.legacyUncreditedRounds === 15 &&
      breakdown.suggestedLegacyStarsToAdd === 108,
    JSON.stringify(breakdown)
  );

  // Friendly error sanitizer verification (zero UID / email / raw JSON leakage)
  const rawPermissionErr = new Error(
    JSON.stringify({
      error: 'Missing or insufficient permissions.',
      authInfo: {
        userId: 'SECRET_UID_123456',
        email: 'vothihongdao1996@gmail.com',
        emailVerified: true,
      },
      operationType: 'update',
      path: 'students/uid-sim-binh',
    })
  );
  const friendlyMsg = formatFriendlyFirestoreError(rawPermissionErr);
  assertCheck(
    'Error Privacy #8: Technical Firestore permission JSON is converted to concise Vietnamese without UID/email',
    friendlyMsg.includes('chưa có quyền') &&
      !friendlyMsg.includes('SECRET_UID_123456') &&
      !friendlyMsg.includes('vothihongdao1996@gmail.com') &&
      !friendlyMsg.includes('authInfo') &&
      !friendlyMsg.includes('{'),
    friendlyMsg
  );

  // ==================== 8. VIETNAMESE DATE/TIME, LATE SUBMISSION, POST-APPROVAL STARS & QUESTION COUNT ====================
  assertCheck(
    'VN Date/Time #1: DD/MM/YYYY formatting, strict 05/12/2026 -> 2026-12-05 parsing, and 24h Asia/Ho_Chi_Minh timezone',
    formatDateVi('2026-12-05') === '05/12/2026' &&
      parseDdMmYyyyToYmd('05/12/2026') === '2026-12-05' &&
      parseDdMmYyyyToYmd('31/02/2026') === null &&
      formatDateTimeVi('2026-12-05T16:30:00.000Z') === '23:30 05/12/2026' &&
      formatDateTimeVi('2026-12-05T17:05:00.000Z') === '00:05 06/12/2026'
  );

  assertCheck(
    'Late Submission #2: Vietnam TZ boundary (23:59 on due date = on time; 00:01 next day = late)',
    !isSubmittedAfterDueDateVietnam('2026-12-05T16:59:00.000Z', '2026-12-05') &&
      isSubmittedAfterDueDateVietnam('2026-12-05T17:01:00.000Z', '2026-12-05') &&
      !isSubmittedAfterDueDateVietnam('2026-12-05T17:01:00.000Z', undefined)
  );

  const simAssignAllowLate = buildAssignmentDocPayload(
    {
      id: 'assign-sim-late',
      teacherId: 'gv-dao',
      teacherName: 'Võ Thị Hồng Đào',
      schoolName: 'Trường Tiểu học Trần Đại Nghĩa',
      className: '1/8',
      title: 'Bài tập kiểm thử hạn nộp',
      subject: 'math',
      gameId: 'math-1',
      gameName: 'Bé vui đếm số',
      level: 1,
      questionCount: 5,
      instructions: 'Làm 5 câu hỏi nhé!',
      createdAt: '2026-12-04T00:00:00.000Z',
      dueDate: '2026-12-05',
      allowLateSubmission: true,
      status: 'active',
    },
    mockSchools,
    mockClasses
  );
  const simLateSub = buildSubmissionDocPayload(
    {
      id: 'sim-sub-late',
      assignmentId: 'assign-sim-late',
      studentId: 'HS-999001',
      studentAuthUid: 'uid-sim-student-1',
      studentName: 'Học Sinh Giả Lập',
      schoolName: 'Trường Tiểu học Trần Đại Nghĩa',
      className: '1/8',
      score: 5,
      totalQuestions: 5,
      convertedScore10: 10,
      correctFirstTry: 5,
      starsEarned: 5,
      durationSeconds: 30,
      submittedAt: '2026-12-06T02:00:00.000Z',
      isCompleted: true,
      isLateSubmission: true,
    },
    mockSchools,
    mockClasses
  );
  const simLateRes = buildGameResultDocPayload(
    {
      id: 'sim-res-late',
      studentId: 'HS-999001',
      studentAuthUid: 'uid-sim-student-1',
      studentName: 'Học Sinh Giả Lập',
      schoolName: 'Trường Tiểu học Trần Đại Nghĩa',
      className: '1/8',
      gameId: 'math-1',
      gameName: 'Bé vui đếm số',
      subject: 'math',
      mode: 'assignment',
      level: 1,
      totalQuestions: 5,
      correctFirstTry: 5,
      totalCorrect: 5,
      incorrectCount: 0,
      hintsUsed: 0,
      retryCount: 0,
      questionReplayCount: 0,
      starsEarned: 5,
      durationSeconds: 30,
      timestamp: '2026-12-06T02:00:00.000Z',
      assignmentId: 'assign-sim-late',
      isCompleted: true,
      isLateSubmission: true,
    },
    mockSchools,
    mockClasses
  );

  assertCheck(
    'Late Submission #3: firestore.rules & payloads preserve allowLateSubmission and isLateSubmission without deducting stars',
    rules.includes("'allowLateSubmission'") &&
      rules.includes("'isLateSubmission'") &&
      simAssignAllowLate.allowLateSubmission === true &&
      simLateSub.isLateSubmission === true &&
      simLateSub.starsEarned === 5 &&
      simLateRes.isLateSubmission === true &&
      simLateRes.starsEarned === 5
  );

  const postApprovalBreakdown = computeStudentResultStarBreakdown(
    {
      id: 'HS-234344',
      authUid: 'uid-sim-binh',
      starsCount: 118,
      legacyStarsClaimed: 327,
      legacyStarsStatus: 'approved',
      legacyStarsApprovedCount: 108,
      lastAppliedRoundId: 'res-cloud-new-1',
    },
    simBreakdownResults
  );
  assertCheck(
    'Post-Approval Star Breakdown #4: Reviewed student clears pending suggestion, shows 108 approved & 219 unrecognized',
    postApprovalBreakdown.isLegacyReviewed === true &&
      postApprovalBreakdown.approvedLegacyStars === 108 &&
      postApprovalBreakdown.unrecognizedLegacyStars === 219 &&
      postApprovalBreakdown.suggestedLegacyStarsToAdd === 0 &&
      postApprovalBreakdown.cloudCreditedStars === 10,
    JSON.stringify(postApprovalBreakdown)
  );

  const fiveQuestionPlaySet = getAssignmentQuestionsForPlay('math-1', {
    id: 'assign-5q',
    teacherId: 'gv-dao',
    teacherName: 'Võ Thị Hồng Đào',
    schoolName: 'Trường Tiểu học Trần Đại Nghĩa',
    className: '1/8',
    title: 'Bài tập 5 câu',
    subject: 'math',
    gameId: 'math-1',
    gameName: 'Bé vui đếm số',
    level: 1,
    questionCount: 5,
    instructions: 'Làm 5 câu',
    createdAt: '2026-12-04T00:00:00.000Z',
    status: 'active',
  });
  assertCheck(
    'Assignment Question Count #5: 5-question assignment strictly returns exactly 5 questions (never 10)',
    fiveQuestionPlaySet.length === 5,
    `length=${fiveQuestionPlaySet.length}`
  );

  // ==================== 9. STUDENT EMAIL/PASSWORD ROUND COMMIT & ATOMIC PER-ROUNDID STAR LEDGER ====================
  type SimRoundResult = {
    id: string;
    studentAuthUid: string;
    studentId: string;
    isCompleted: boolean;
    starsEarned: number;
    createdAtMs: number;
  };
  type SimStudentStarLedger = {
    authUid: string;
    studentId: string;
    starsCount: number;
    completedRoundsCount: number;
    lastAppliedRoundId?: string;
    updatedAtMs: number;
  };
  type SimLedgerEntry = {
    roundId: string;
    authUid: string;
    studentId: string;
    starsEarned: number;
  };

  // Mirrors firestore.rules Update Action C + starLedger/{roundId} create rules verbatim
  function evaluateAtomicRoundCommitRules(
    actor: { uid: string; email: string; emailVerified: boolean } | null,
    existingStudent: SimStudentStarLedger,
    incomingStudent: SimStudentStarLedger,
    resultDoc: SimRoundResult | null,
    existingLedgerIds: Set<string>,
    incomingLedgerDoc: SimLedgerEntry | null
  ): boolean {
    if (!actor || actor.emailVerified !== false) return false;
    if (!/^stu-[a-z0-9_\-]+@hs\.ongvang\.local$/.test(actor.email)) return false;
    if (actor.uid !== existingStudent.authUid) return false;
    if (!incomingStudent.lastAppliedRoundId) return false;
    if (existingStudent.lastAppliedRoundId === incomingStudent.lastAppliedRoundId) return false;
    if (!resultDoc || resultDoc.id !== incomingStudent.lastAppliedRoundId) return false;
    if (resultDoc.studentAuthUid !== actor.uid) return false;
    if (resultDoc.studentId !== existingStudent.studentId) return false;
    if (resultDoc.isCompleted !== true) return false;
    if (!Number.isInteger(resultDoc.starsEarned) || resultDoc.starsEarned < 0 || resultDoc.starsEarned > 100) {
      return false;
    }
    // Atomic per-roundId ledger checks: !exists(starLedger/{roundId}) && existsAfter(starLedger/{roundId})
    if (existingLedgerIds.has(incomingStudent.lastAppliedRoundId)) return false;
    if (!incomingLedgerDoc) return false;
    if (incomingLedgerDoc.roundId !== incomingStudent.lastAppliedRoundId) return false;
    if (incomingLedgerDoc.authUid !== actor.uid) return false;
    if (incomingLedgerDoc.studentId !== existingStudent.studentId) return false;
    if (incomingLedgerDoc.starsEarned !== resultDoc.starsEarned) return false;
    // Exact star math & round counter increment (independent of result.createdAt vs student.updatedAt!)
    if (incomingStudent.starsCount !== existingStudent.starsCount + resultDoc.starsEarned) return false;
    if (incomingStudent.completedRoundsCount !== existingStudent.completedRoundsCount + 1) return false;
    return true;
  }

  const binhAuth = {
    uid: 'PoKGYrwJmpatPdJEoeC254vnuJg1',
    email: 'stu-hs-234344@hs.ongvang.local',
    emailVerified: false,
  };
  const binhLedger = new Set<string>(['res-prev-10']);
  const binhBefore: SimStudentStarLedger = {
    authUid: binhAuth.uid,
    studentId: 'HS-234344',
    starsCount: 118,
    completedRoundsCount: 1,
    lastAppliedRoundId: 'res-prev-10',
    updatedAtMs: 1_796_380_000_000,
  };
  const round5of5: SimRoundResult = {
    id: 'res-new-5of5',
    studentAuthUid: binhAuth.uid,
    studentId: 'HS-234344',
    isCompleted: true,
    starsEarned: 5,
    createdAtMs: 1_796_383_068_186,
  };
  const binhAfter5: SimStudentStarLedger = {
    ...binhBefore,
    starsCount: 123,
    completedRoundsCount: 2,
    lastAppliedRoundId: round5of5.id,
    updatedAtMs: 1_796_383_068_400,
  };
  const round5Ledger: SimLedgerEntry = {
    roundId: round5of5.id,
    authUid: binhAuth.uid,
    studentId: 'HS-234344',
    starsEarned: 5,
  };
  const roundNext3: SimRoundResult = {
    id: 'res-next-3of5',
    studentAuthUid: binhAuth.uid,
    studentId: 'HS-234344',
    isCompleted: true,
    starsEarned: 3,
    createdAtMs: 1_796_383_200_000,
  };
  const binhAfterNext3: SimStudentStarLedger = {
    ...binhAfter5,
    starsCount: 126,
    completedRoundsCount: 3,
    lastAppliedRoundId: roundNext3.id,
    updatedAtMs: 1_796_383_200_300,
  };
  const roundNext3Ledger: SimLedgerEntry = {
    roundId: roundNext3.id,
    authUid: binhAuth.uid,
    studentId: 'HS-234344',
    starsEarned: 3,
  };
  // Out-of-order delayed round whose result.createdAt is OLDER than student.updatedAt (previously dropped!)
  const delayedUncreditedRound: SimRoundResult = {
    id: 'res-delayed-uncredited-5',
    studentAuthUid: binhAuth.uid,
    studentId: 'HS-234344',
    isCompleted: true,
    starsEarned: 5,
    createdAtMs: 1_796_381_000_000, // strictly < binhAfterNext3.updatedAtMs
  };
  const binhAfterDelayed: SimStudentStarLedger = {
    ...binhAfterNext3,
    starsCount: 131,
    completedRoundsCount: 4,
    lastAppliedRoundId: delayedUncreditedRound.id,
    updatedAtMs: 1_796_383_400_000,
  };
  const delayedLedger: SimLedgerEntry = {
    roundId: delayedUncreditedRound.id,
    authUid: binhAuth.uid,
    studentId: 'HS-234344',
    starsEarned: 5,
  };

  const allowRound5 = evaluateAtomicRoundCommitRules(
    binhAuth,
    binhBefore,
    binhAfter5,
    round5of5,
    binhLedger,
    round5Ledger
  );
  if (allowRound5) binhLedger.add(round5of5.id);

  const allowRoundNext3 = evaluateAtomicRoundCommitRules(
    binhAuth,
    binhAfter5,
    binhAfterNext3,
    roundNext3,
    binhLedger,
    roundNext3Ledger
  );
  if (allowRoundNext3) binhLedger.add(roundNext3.id);

  const allowDelayedOnce = evaluateAtomicRoundCommitRules(
    binhAuth,
    binhAfterNext3,
    binhAfterDelayed,
    delayedUncreditedRound,
    binhLedger,
    delayedLedger
  );
  if (allowDelayedOnce) binhLedger.add(delayedUncreditedRound.id);

  assertCheck(
    'Student Round Commit #1: Email/Password student validly commits sequential + delayed out-of-order rounds (118 -> 123 -> 126 -> 131) -> ALLOWED',
    allowRound5 && allowRoundNext3 && allowDelayedOnce
  );

  assertCheck(
    'Student Round Commit #2: Replay of ANY credited roundId (immediate, after other rounds, or delayed round) -> DENIED by immutable starLedger',
    !evaluateAtomicRoundCommitRules(
      binhAuth,
      binhAfter5,
      { ...binhAfter5, starsCount: 128, completedRoundsCount: 3, updatedAtMs: 1_796_383_100_000 },
      round5of5,
      binhLedger,
      round5Ledger
    ) &&
      !evaluateAtomicRoundCommitRules(
        binhAuth,
        binhAfterNext3,
        {
          ...binhAfterNext3,
          starsCount: 131,
          completedRoundsCount: 4,
          lastAppliedRoundId: round5of5.id,
          updatedAtMs: 1_796_383_300_000,
        },
        round5of5,
        binhLedger,
        round5Ledger
      ) &&
      !evaluateAtomicRoundCommitRules(
        binhAuth,
        binhAfterDelayed,
        {
          ...binhAfterDelayed,
          starsCount: 136,
          completedRoundsCount: 5,
          lastAppliedRoundId: delayedUncreditedRound.id,
          updatedAtMs: 1_796_383_500_000,
        },
        delayedUncreditedRound,
        binhLedger,
        delayedLedger
      )
  );

  assertCheck(
    'Student Round Commit #3: Missing atomic starLedger receipt, inflated stars (+10 instead of +5), or cross-student hijack -> DENIED',
    !evaluateAtomicRoundCommitRules(
      binhAuth,
      binhBefore,
      { ...binhAfter5, lastAppliedRoundId: 'res-brand-new-no-ledger' },
      { ...round5of5, id: 'res-brand-new-no-ledger' },
      new Set<string>(),
      null
    ) &&
      !evaluateAtomicRoundCommitRules(
        binhAuth,
        binhBefore,
        { ...binhAfter5, starsCount: 128 },
        round5of5,
        new Set<string>(),
        round5Ledger
      ) &&
      !evaluateAtomicRoundCommitRules(
        { uid: 'other-student-uid', email: 'stu-hs-999999@hs.ongvang.local', emailVerified: false },
        binhBefore,
        binhAfter5,
        round5of5,
        new Set<string>(),
        round5Ledger
      )
  );

  const firestoreStoreSource = fs.readFileSync(
    path.resolve(process.cwd(), 'src/utils/firestoreStore.ts'),
    'utf-8'
  );
  const storageSource = fs.readFileSync(
    path.resolve(process.cwd(), 'src/utils/storage.ts'),
    'utf-8'
  );
  const appSource = fs.readFileSync(path.resolve(process.cwd(), 'src/App.tsx'), 'utf-8');
  assertCheck(
    'Student Round Commit #4: Client sync never converts permission-denied to already_applied, never drops unverified queue items, and separates official vs pending stars',
    !firestoreStoreSource.includes('compareFirestoreTimestamps') &&
      !firestoreStoreSource.includes("checkCode.includes('permission')") &&
      firestoreStoreSource.includes("'starLedger'") &&
      storageSource.includes('outcome.verifiedByLedger === true') &&
      storageSource.includes('getPendingSyncStarsForStudent') &&
      !appSource.includes('pendingExtraStars')
  );

  const failed = results.filter((r) => !r.passed);
  if (failed.length > 0) {
    console.error(`\nFAILED ${failed.length} security/schema/backup assertions.`);
    process.exit(1);
  }
  console.log(`\nALL ${results.length} FIRESTORE SECURITY, AUTH & BACKUP DRY-RUN ASSERTIONS PASSED.`);
}

runSuite().catch((err) => {
  console.error('Test suite crashed:', err);
  process.exit(1);
});
