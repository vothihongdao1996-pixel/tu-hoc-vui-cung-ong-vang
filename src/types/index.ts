/**
 * Học Vui Cùng Ong Vàng - Types
 * Sáng kiến kinh nghiệm - GDPT 2018 Lớp 1
 */

export type Subject = 'math' | 'vietnamese';

export type Semester = 'hk1' | 'hk2';

export type GameMode = 'practice' | 'test' | 'assignment';

export type DifficultyLevel = 1 | 2 | 3; // 1: Nhận biết, 2: Thông hiểu, 3: Vận dụng

export interface SchoolEntity {
  id: string; // e.g. 'sch-tdn-01'
  code: string; // e.g. 'TDN-01', unique identifier
  name: string; // e.g. 'Trường Tiểu học Trần Đại Nghĩa'
  province?: string; // e.g. 'Đà Nẵng'
  academicYear: string; // e.g. '2025-2026'
  createdAt: string;
}

export interface ClassEntity {
  id: string; // e.g. 'cls-tdn-101'
  schoolId: string; // Foreign key referencing SchoolEntity.id
  schoolName: string;
  name: string; // e.g. '1/1', '1/26', '1A', '1B', '1.1'
  academicYear: string; // e.g. '2025-2026'
  joinCode: string; // Unique Class Code for student verification, e.g. 'TDN101'
  teacherIds: string[]; // Teacher IDs assigned to this class
  studentCount?: number;
  createdAt: string;
}

export interface StudentProgressSummary {
  totalRounds: number;
  mathRounds: number;
  vietnameseRounds: number;
  lastPlayedAt?: string;
  lastGameId?: string;
}

export interface StudentProfile {
  id: string; // e.g. HS-839201
  authUid?: string; // Firebase Auth UID for authenticated student profile
  fullName: string;
  schoolId?: string; // Foreign key
  schoolName: string;
  classId?: string; // Foreign key
  className: string;
  joinCode?: string; // Verification code
  isVerified?: boolean;
  avatarSeed?: string;
  createdAt: string;
  starsCount: number;
  completedGames: string[]; // game IDs
  completedRoundsCount?: number;
  lastAppliedRoundId?: string;
  progressSummary?: StudentProgressSummary;
  legacyStarsClaimed?: number;
  legacyStarsStatus?: 'none' | 'pending_review' | 'approved' | 'rejected';
  legacyMigratedAt?: string;
  legacyStarsApprovedCount?: number;
  legacyStarsReviewedBy?: string;
  legacyStarsReviewedByEmail?: string;
  legacyStarsReviewedAt?: string;
  legacyStarsReviewNote?: string;
  parentNoticeAccepted?: boolean;
}

export type WeekFilterMode =
  | 'all_semester'
  | 'single_week'
  | 'last_two_weeks'
  | 'cumulative_to_week';

export interface WeekFilterConfig {
  mode: WeekFilterMode;
  completedWeek: number; // Tuần đã học xong (HK I: 1..18, HK II: 19..35)
}

export interface GameDefinition {
  id: string;
  subject: Subject;
  number: number; // 1 to 25 (math), 1 to 27 (vietnamese)
  groupName: string;
  name: string;
  description: string;
  scene: string; // e.g. "Vườn số kỳ diệu", "Vườn hoa chữ cái"
  icon: string;
  isAvailableInPhase1: boolean;
  defaultLevel: DifficultyLevel;
  curriculumTopic: string;
  week: number;
  semesters: Semester[]; // Học kì áp dụng theo Kế hoạch giáo dục khối 1
  semesterNames?: Partial<Record<Semester, string>>; // Tên hiển thị riêng theo học kì (giữ nguyên ID và lịch sử)
  semesterDescriptions?: Partial<Record<Semester, string>>; // Mô tả hiển thị riêng theo học kì
  semesterLevels?: Partial<Record<Semester, DifficultyLevel>>; // Cấu hình mức độ riêng theo từng học kì (giữ nguyên defaultLevel ở HK I)
  semesterWeeks?: Partial<Record<Semester, string>>; // Tiến độ tuần hiển thị theo từng học kì
  semesterTopics?: Partial<Record<Semester, string>>; // Chủ đề kiến thức hiển thị theo từng học kì
}

export interface AuthorInfo {
  fullName: string;
  unit: string;
  location: string;
  role: string;
  bio: string;
  avatarUrl: string;
  updatedAt: string;
}

export interface TeacherEvaluation {
  selfLearningLevel: 'chua_dat' | 'dat' | 'tot' | 'xuat_sac';
  comment: string;
  evaluatedAt: string;
  evaluatedBy: string;
}

export interface GameResultRecord {
  id: string;
  studentId: string;
  studentAuthUid?: string;
  studentName: string;
  schoolId?: string;
  schoolName: string;
  classId?: string;
  className: string;
  gameId: string;
  gameName: string;
  subject: Subject;
  semester?: Semester;
  week?: number;
  mode: GameMode;
  level: DifficultyLevel;
  totalQuestions: number;
  correctFirstTry: number;
  totalCorrect: number;
  incorrectCount?: number;
  hintsUsed: number;
  retryCount: number;
  questionReplayCount?: number;
  starsEarned?: number;
  durationSeconds: number;
  startedAt?: string;
  timestamp: string;
  assignmentId?: string;
  isCompleted?: boolean;
  attemptNumber?: number;
  isRetry?: boolean;
  isLateSubmission?: boolean;
  teacherEvaluation?: TeacherEvaluation;
  notes?: string;
}

export interface QuestionItem {
  id: string;
  gameId: string;
  subject: Subject;
  level: DifficultyLevel;
  week?: number;
  topic: string;
  promptText: string;
  hint: string;
  data: any; // Game-specific payload
  explanation?: string;
}

export type UserRole = 'hoc_sinh' | 'giao_vien' | 'quan_tri_truong' | 'quan_tri_chinh';

export interface TeacherAccount {
  id: string;
  username: string;
  password?: string;
  passwordHash?: string;
  activationTokenHash?: string;
  status?: 'active' | 'pending' | 'inactive';
  disabledAt?: string;
  disabledBy?: string;
  reactivatedAt?: string;
  fullName: string;
  role: UserRole;
  schoolId?: string;
  schoolName: string;
  assignedClasses: string[]; // Tên các lớp (ví dụ: ['1/1', '1/2', '1/5'])
  assignedClassIds?: string[]; // IDs các lớp (ví dụ: ['cls-tdn-101', 'cls-tdn-105'])
  avatarUrl?: string;
  email?: string;
  googleSub?: string;
  googleEmailVerified?: boolean;
  createdAt: string;
}

export interface AssignmentItem {
  id: string;
  teacherId: string;
  teacherName: string;
  schoolId?: string;
  schoolName: string;
  classId?: string;
  className: string; // Lớp được giao (ví dụ: '1/1', '1A')
  title: string;
  subject: Subject;
  gameId: string;
  gameName: string;
  level: DifficultyLevel;
  questionCount: number;
  questionIds?: string[]; // Danh sách mã câu hỏi cụ thể tại thời điểm giao bài
  instructions: string;
  createdAt: string;
  dueDate?: string;
  allowLateSubmission?: boolean; // Mặc định true (cho phép nộp muộn để không gây áp lực cho học sinh lớp 1)
  status: 'active' | 'closed';
}

export interface AssignmentSubmission {
  id: string;
  assignmentId: string;
  studentId: string;
  studentAuthUid?: string;
  studentName: string;
  schoolId?: string;
  schoolName: string;
  classId?: string;
  className: string;
  score: number; // Số câu đúng thực tế (ví dụ: 5 trong 5/5)
  totalQuestions: number; // Tổng số câu được giao (ví dụ: 5)
  convertedScore10?: number; // Điểm quy đổi thang 10 (chỉ để tham khảo, phân biệt rõ với số câu đúng)
  correctFirstTry: number;
  starsEarned: number;
  durationSeconds: number;
  submittedAt: string;
  isCompleted: boolean;
  attemptNumber?: number; // Lượt làm (1 = lần đầu, >= 2 = làm lại)
  isRetry?: boolean;
  firstAttemptScore?: number; // Điểm lượt làm đầu tiên (giữ nguyên khi học sinh làm lại)
  firstAttemptTotalQuestions?: number;
  isLateSubmission?: boolean; // true nếu nộp sau ngày hạn nộp (không trừ điểm, không trừ sao)
}

export interface PendingSyncRecord {
  roundId: string;
  studentId: string;
  studentAuthUid?: string;
  starsEarned: number;
  result: GameResultRecord;
  submission?: AssignmentSubmission;
  syncStatus: 'pending' | 'syncing' | 'failed';
  createdAt: string;
  lastAttemptAt?: string;
  retryCount: number;
  lastError?: string;
}

export interface InProgressRoundDraft {
  roundId: string;
  studentId: string;
  gameId: string;
  mode: GameMode;
  level: DifficultyLevel;
  currentIndex: number;
  totalQuestions: number;
  temporaryStars: number;
  updatedAt: string;
}

export interface StudentAdaptiveCloudDoc {
  authUid: string;
  studentId: string;
  seenByScope: Record<string, string[]>;
  weaknessByGame: Record<string, Record<string, number>>;
  updatedAt: string;
}

export interface QuestionOverrideCloudDoc {
  id: string;
  status?: 'pending' | 'approved' | 'hidden';
  prompt?: string;
  options?: string[];
  correctAnswer?: string;
  hint?: string;
  explanation?: string;
  topic?: string;
  week?: number;
  level?: DifficultyLevel;
  updatedBy: string;
  updatedAt: string;
}


