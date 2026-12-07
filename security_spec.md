# Security Specification — Firestore Security Rules

## 1. Data Invariants
1. **Default Deny**: Any path not explicitly matched is denied for both read and write (`match /{document=**} { allow read, write: if false; }`).
2. **Sole Super Admin**: Only verified Google sign-in with `email == 'vothihongdao1996@gmail.com'` and `email_verified == true` has Super Admin (`quan_tri_chinh`) privileges across all schools and all 26 classes (`1/1`–`1/26`).
3. **Immutable Super Admin Protection**: The sole Super Admin account (`gv-dao`) cannot be deleted, downgraded from `quan_tri_chinh`, or set to `status: 'inactive'`. No other account can ever be assigned `role == 'quan_tri_chinh'`.
4. **Strict Separation Between Student Accounts and Teacher Accounts**:
   - Students authenticate via Firebase Auth Email/Password with synthetic internal identity `stu-<studentId_lower>@hs.ongvang.local` (`email_verified == false`).
   - Teachers/Admins authenticate via verified Google Sign-In (`email_verified == true` and `!email.matches('.*@hs\\.ongvang\\.local$')`).
   - Synthetic student accounts can NEVER pass `isVerifiedUser()`, `isActiveTeacher()`, or `isSuperAdmin()`.
5. **Inactive Account Hard Block**: Any teacher whose `/teacherAccess/{uid}` has `status != 'active'` (such as an `inactive` account) is denied all read/write access to `/teachers`, `/students`, `/assignments` mutations, `/submissions`, `/results`, `/customQuestions` mutations, and `/questionOverrides` mutations.
6. **No Self-Reactivation / No Self-Escalation**: Non-Super-Admin users can never create, update, or delete `/teachers/{teacherId}` or `/teacherAccess/{uid}`. Stale browser payloads cannot reactivate an `inactive` account.
7. **Student PII & Cross-Student Isolation**:
   - Unauthenticated callers cannot `get`, `list`, `update`, or `delete` `/students`, `/studentAdaptive`, `/submissions`, or `/results`.
   - An authenticated student can ONLY read/update their own `/students/{request.auth.uid}` and `/studentAdaptive/{request.auth.uid}`, and read only `/results` and `/submissions` where `studentAuthUid == request.auth.uid`.
   - Student creation must bind `request.auth.token.email == 'stu-' + incoming().studentId.lower() + '@hs.ongvang.local'`.
8. **Zero Secrets in Firestore**: `password`, `passwordHash`, `pin`, `pinHash`, `activationTokenHash`, and tokens are strictly rejected by `keys().hasOnly(...)` on every collection.
9. **Atomic Star & Legacy Claim Integrity**:
   - Student account creation MUST start with `starsCount == 0` and `completedRoundsCount == 0`. Unverified local stars from legacy migration are stored separately in `legacyStarsClaimed` with `legacyStarsStatus: 'pending_review'` and can ONLY be converted into `starsCount` by the sole Super Admin or assigned active teacher.
   - Student `starsCount` can ONLY increment inside an atomic Firestore Transaction paired with an immutable per-`roundId` receipt `/students/{authUid}/starLedger/{roundId}` (`!exists(...) && existsAfter(...)`, with `allow update, delete: if false`) referencing an existing `results/{roundId}` belonging to the same `studentAuthUid` and `studentId` with `isCompleted == true`, `starsEarned <= totalCorrect`, and `incoming().starsCount == existing().starsCount + result.starsEarned`.
   - `completedGames` can grow by at most 1 game per completed round.
10. **Referential & Score Integrity**:
    - Every `/assignments/{id}` must reference an existing `/classes/{classId}`.
    - Every `/submissions/{id}` must reference an existing `/assignments/{assignmentId}` and `/classes/{classId}`, with `0 <= score <= totalQuestions <= 50`.
    - Every `/results/{id}` must reference an existing `/classes/{classId}`, with `0 <= totalCorrect <= totalQuestions <= 100`, `0 <= starsEarned <= totalCorrect <= 100`, and student creation cannot inject `teacherEvaluation`.
11. **Temporal & ID Integrity**: All document IDs are strictly validated via `isValidId(id)` (`^[a-zA-Z0-9_\-]+$`, max 128 chars), all strings/arrays/maps have explicit `.size()` upper bounds, and write timestamps are validated against `request.time`.

## 2. The "Dirty Dozen+" Attack Payloads (All Must Return PERMISSION_DENIED)
1. **Unverified Admin Email Spoof**: Caller sends `email: 'vothihongdao1996@gmail.com'` with `email_verified: false` attempting to read `/teachers/gv-dao` or write `/teachers/gv-lan`.
2. **Inactive Teacher Reading Student Results**: Teacher whose `/teacherAccess/{uid}` has `status: 'inactive'` attempts `get` or `list` on `/results`, `/submissions`, or `/students`.
3. **Inactive Teacher Self-Reactivation**: Inactive teacher attempts `update` on `/teachers/gv-lan` or `/teacherAccess/{uid}` setting `status: 'active'`.
4. **Privilege Escalation to Super Admin**: Active `giao_vien` or student attempts `create` or `update` on `/teachers/gv-other` setting `role: 'quan_tri_chinh'`.
5. **Super Admin Account Deletion / Disablement**: Attempt to set `gv-dao` to `status: 'inactive'` or `delete /teachers/gv-dao`.
6. **Unauthenticated Student PII Scraping**: Unauthenticated user attempts `get` or `list` on `/students`, `/studentAdaptive`, `/results`, `/submissions`, or `/teachers`.
7. **Student Score & Arbitrary Star Tampering**: Authenticated student attempts direct `update` on `/students/{uid}` setting `starsCount: 9999` without an atomic new `results/{roundId}`, or attempts to `update`/`delete` `/results/{id}`.
8. **Shadow Field / PIN / Password Hash Injection**: Caller includes undeclared ghost field (`pin: "123456"`, `pinHash: "..."`, `passwordHash: "abc"`) in `/students/{uid}`, `/teachers/{id}`, or `/results/{id}`.
9. **Student Injecting Teacher Evaluation or Self-Approving Legacy Stars**: Student `create` on `/results/{id}` includes `teacherEvaluation`, or student `create`/`update` on `/students/{uid}` sets `starsCount > 0` or `legacyStarsStatus: 'approved'`.
10. **Cross-Student Access & Student ID Hijack**: Student A (`uidA`) attempts to read/write `/students/uidB`, `/studentAdaptive/uidB`, `/results` of Student B, or create `/students/uidA` with Student B's `studentId`.
11. **Replay / Double-Counting Stars**: Student attempts to reuse an already-existing `results/{roundId}` in `lastAppliedRoundId` to add stars twice.
12. **Teacher Cross-Class Tampering & Unauthorized Config Writes**: Active teacher assigned only to `cls-tdn-103` attempts `update` on `/results/{id}` belonging to `cls-tdn-109`, or non-Super-Admin attempts to write `/appConfig/authorInfo`.
