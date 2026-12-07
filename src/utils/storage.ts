/**
 * Local Storage & State Management
 * Supports multiple schools, students, teacher reports, and author data.
 */

import {
  StudentProfile,
  AuthorInfo,
  GameResultRecord,
  QuestionItem,
  AssignmentItem,
  AssignmentSubmission,
  SchoolEntity,
  ClassEntity,
  PendingSyncRecord,
  InProgressRoundDraft,
} from '../types';
import {
  isFirebaseSuperAdminSignedIn,
  isFirebaseVerifiedUserSignedIn,
  fetchSchoolsFromFirestore,
  upsertSchoolInFirestore,
  deleteSchoolInFirestore,
  fetchClassesFromFirestore,
  upsertClassInFirestore,
  deleteClassInFirestore,
  fetchActiveAssignmentsFromFirestore,
  fetchAllAssignmentsForAdminFromFirestore,
  upsertAssignmentInFirestore,
  deleteAssignmentInFirestore,
  fetchSubmissionsFromFirestore,
  saveSubmissionToFirestore,
  fetchResultsFromFirestore,
  saveGameResultToFirestore,
  updateResultEvaluationInFirestore,
  fetchStudentProfileFromFirestore,
  fetchStudentResultsFromFirestore,
  fetchStudentSubmissionsFromFirestore,
  appendCachedStudentResult,
  clearStudentResultsCache,
  commitCompletedRoundAtomically,
  fetchAuthorInfoFromFirestore,
  upsertAuthorInfoInFirestore,
} from './firestoreStore';
import {
  isFirebaseStudentSignedIn,
  getCurrentStudentAuthUid,
} from './firebaseAuth';
import {
  recordCompletedWeekFromResult,
  syncWeekProgressFromResults,
} from './weekProgress';

const STORAGE_KEYS = {
  CURRENT_STUDENT: 'ongvang_current_student',
  ALL_STUDENTS: 'ongvang_all_students',
  GAME_RESULTS: 'ongvang_game_results',
  AUTHOR_INFO: 'ongvang_author_info',
  CUSTOM_QUESTIONS: 'ongvang_custom_questions',
  CUSTOM_FONT: 'ongvang_custom_font_data',
  ASSIGNMENTS: 'ongvang_assignments',
  ASSIGNMENT_SUBMISSIONS: 'ongvang_assignment_submissions',
  SCHOOLS: 'ongvang_schools',
  CLASSES: 'ongvang_classes',
  PENDING_SYNC_RESULTS: 'ongvang_pending_sync_results',
  IN_PROGRESS_ROUND_DRAFT: 'ongvang_in_progress_round_draft',
};

export const ASSIGNMENTS_UPDATED_EVENT = 'ongvang:assignments-updated';
export const STUDENT_PROFILE_UPDATED_EVENT = 'ongvang:student-profile-updated';

function notifyAssignmentsUpdated(): void {
  if (typeof window !== 'undefined') {
    try {
      window.dispatchEvent(new CustomEvent(ASSIGNMENTS_UPDATED_EVENT));
    } catch {}
  }
}

export function notifyStudentProfileUpdated(): void {
  if (typeof window !== 'undefined') {
    try {
      window.dispatchEvent(new CustomEvent(STUDENT_PROFILE_UPDATED_EVENT));
    } catch {}
  }
}

function getAuthHeadersFromStorage(): Record<string, string> {
  if (typeof window === 'undefined') return {};
  try {
    const token = localStorage.getItem('ongvang_session_token');
    return token ? { Authorization: `Bearer ${token}` } : {};
  } catch {
    return {};
  }
}

// Default author portrait stored statically in public/assets/author/ for reliable Vercel deployment
export const DEFAULT_AUTHOR_AVATAR_URL = '/assets/author/vo-thi-hong-dao.jpg';

// Default initial author info based on user requirements
export const DEFAULT_AUTHOR_INFO: AuthorInfo = {
  fullName: 'Võ Thị Hồng Đào',
  unit: 'Trường Tiểu học Trần Đại Nghĩa',
  location: 'Hòa Xuân – Đà Nẵng',
  role: 'Giáo viên thiết kế ý tưởng và phát triển ứng dụng học tập',
  bio: 'Sáng kiến kinh nghiệm: "Ứng dụng trí tuệ nhân tạo trong thiết kế website trò chơi học tập tương tác nhằm phát triển năng lực tự học cho học sinh lớp 1". Giúp các em học sinh lớp 1 tự tin, hứng thú và chủ động tiếp thu kiến thức Toán và Tiếng Việt theo Chương trình GDPT 2018.',
  avatarUrl: DEFAULT_AUTHOR_AVATAR_URL,
  updatedAt: new Date().toISOString(),
};

// Common school suggestions
export const SUGGESTED_SCHOOLS = [
  'Trường Tiểu học Trần Đại Nghĩa',
  'Trường Tiểu học Phan Chu Trinh',
  'Trường Tiểu học Lê Lai',
  'Trường Tiểu học Núi Thành',
  'Trường Tiểu học Huỳnh Ngọc Huệ',
  'Trường Tiểu học Phù Đổng',
  'Trường Tiểu học Võ Thị Sáu',
  'Trường Tiểu học Hoàng Diệu',
  'Trường Tiểu học Bế Văn Đàn',
];

// ======================== QUẢN LÝ TRƯỜNG TIỂU HỌC ========================

export const DEFAULT_SCHOOLS: SchoolEntity[] = [
  {
    id: 'sch-tdn-01',
    code: 'TDN-01',
    name: 'Trường Tiểu học Trần Đại Nghĩa',
    province: 'Đà Nẵng',
    academicYear: '2025-2026',
    createdAt: '2026-01-01T00:00:00.000Z',
  },
];

// Generator for 26 classes (1/1 to 1/26)
export function generateClasses1To26(schoolId: string, schoolName: string, schoolCode: string): ClassEntity[] {
  const cleanCode = schoolCode.replace(/[^A-Z0-9]/g, '');
  return Array.from({ length: 26 }, (_, i) => {
    const num = i + 1;
    const pad = num < 10 ? `0${num}` : `${num}`;
    return {
      id: `cls-${cleanCode.toLowerCase()}-1${pad}`,
      schoolId,
      schoolName,
      name: `1/${num}`,
      academicYear: '2025-2026',
      joinCode: `${cleanCode}1${pad}`,
      teacherIds: schoolId === 'sch-tdn-01' && (num === 1 || num === 2) ? ['gv-dao'] : [],
      studentCount: 32,
      createdAt: '2026-01-01T00:00:00.000Z',
    };
  });
}

export const DEFAULT_CLASSES: ClassEntity[] = [
  ...generateClasses1To26('sch-tdn-01', 'Trường Tiểu học Trần Đại Nghĩa', 'TDN'),
];

export function getSchools(searchQuery?: string): SchoolEntity[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SCHOOLS);
    let list: SchoolEntity[] = raw ? JSON.parse(raw) : [];
    if (list.length === 0) {
      list = DEFAULT_SCHOOLS;
      localStorage.setItem(STORAGE_KEYS.SCHOOLS, JSON.stringify(list));
    }

    // Tự động dọn dẹp các trường mẫu bị loại bỏ (KD-01, LQD-01) khỏi localStorage
    const origLen = list.length;
    list = list.filter(
      (s) =>
        s.id !== 'sch-kd-01' &&
        s.id !== 'sch-lqd-01' &&
        s.code !== 'KD-01' &&
        s.code !== 'LQD-01' &&
        !s.name.includes('Kim Đồng') &&
        !s.name.includes('Lê Quý Đôn')
    );
    if (list.length !== origLen) {
      localStorage.setItem(STORAGE_KEYS.SCHOOLS, JSON.stringify(list));
    }

    if (searchQuery) {
      const q = searchQuery.trim().toLowerCase();
      return list.filter((s) => s.name.toLowerCase().includes(q) || s.code.toLowerCase().includes(q));
    }
    return list;
  } catch {
    return DEFAULT_SCHOOLS;
  }
}

export function saveSchool(school: SchoolEntity): void {
  try {
    const list = getSchools();
    const idx = list.findIndex((s) => s.id === school.id);
    if (idx >= 0) {
      list[idx] = school;
    } else {
      list.unshift(school);
    }
    localStorage.setItem(STORAGE_KEYS.SCHOOLS, JSON.stringify(list));
  } catch (e) {
    console.error('Failed to save school', e);
  }
}

/**
 * Normalizes a class name for comparison, e.g. "LỚP 1/8" -> "1/8", "  1/8 " -> "1/8"
 */
export function normalizeClassName(name: string): string {
  if (!name) return '';
  return name
    .trim()
    .toUpperCase()
    .replace(/^LỚP\s+/i, '')
    .replace(/^LOP\s+/i, '')
    .replace(/\s+/g, '')
    .trim();
}

export function getClasses(schoolId?: string, searchQuery?: string): ClassEntity[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CLASSES);
    let list: ClassEntity[] = raw ? JSON.parse(raw) : [];
    if (list.length === 0) {
      list = DEFAULT_CLASSES;
      localStorage.setItem(STORAGE_KEYS.CLASSES, JSON.stringify(list));
    }

    // Tự động thu hồi và làm sạch ID tài khoản không hợp lệ hoặc tài khoản mẫu Kim Đồng khỏi phân công lớp
    let isPruned = false;
    list = list.map((c) => {
      const isKimDongClass = c.schoolId === 'sch-kd-01' || Boolean(c.schoolName?.includes('Kim Đồng'));
      const hasInvalidTeacherId =
        c.teacherIds &&
        (c.teacherIds.includes('admin-super') ||
          c.teacherIds.includes('admin-tdn') ||
          (isKimDongClass && c.teacherIds.includes('gv-lan')));
      if (hasInvalidTeacherId) {
        isPruned = true;
        return {
          ...c,
          teacherIds: c.teacherIds.filter(
            (tid) => tid !== 'admin-super' && tid !== 'admin-tdn' && !(isKimDongClass && tid === 'gv-lan')
          ),
        };
      }
      return c;
    });

    // Tự động dọn dẹp các lớp mẫu thuộc trường KD-01 / LQD-01 khỏi localStorage
    const origClassLen = list.length;
    list = list.filter(
      (c) =>
        c.schoolId !== 'sch-kd-01' &&
        c.schoolId !== 'sch-lqd-01' &&
        !c.id.startsWith('cls-kd-') &&
        !c.id.startsWith('cls-lqd-') &&
        !c.joinCode.startsWith('KD')
    );
    if (list.length !== origClassLen) {
      isPruned = true;
    }

    if (isPruned) {
      localStorage.setItem(STORAGE_KEYS.CLASSES, JSON.stringify(list));
    }

    if (schoolId) {
      list = list.filter((c) => c.schoolId === schoolId);
    }
    if (searchQuery) {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter((c) => c.name.toLowerCase().includes(q) || c.joinCode.toLowerCase().includes(q));
    }
    return list;
  } catch {
    return DEFAULT_CLASSES;
  }
}

export function saveClass(cls: ClassEntity): { success: boolean; error?: string } {
  try {
    const list = getClasses();
    const normName = normalizeClassName(cls.name);

    // Kiểm tra trùng lớp trong cùng trường và năm học
    const duplicate = list.find(
      (c) =>
        c.id !== cls.id &&
        c.schoolId === cls.schoolId &&
        c.academicYear === cls.academicYear &&
        normalizeClassName(c.name) === normName
    );

    if (duplicate) {
      return {
        success: false,
        error: `Trường này đã có lớp mang tên "${cls.name}" (Mã: ${duplicate.joinCode}) trong năm học ${cls.academicYear}. Không thể tạo lớp trùng lặp!`,
      };
    }

    const idx = list.findIndex((c) => c.id === cls.id);
    if (idx >= 0) {
      list[idx] = cls;
    } else {
      list.push(cls);
    }
    localStorage.setItem(STORAGE_KEYS.CLASSES, JSON.stringify(list));
    return { success: true };
  } catch (e) {
    console.error('Failed to save class', e);
    return { success: false, error: 'Lỗi khi lưu lớp học.' };
  }
}

export interface ClassUsageCheckResult {
  hasLinkedData: boolean;
  studentsCount: number;
  teachersCount: number;
  assignmentsCount: number;
  resultsCount: number;
  details: string[];
}

/**
 * Kiểm tra dữ liệu liên kết của một mã lớp (học sinh, giáo viên phân công, bài tập, kết quả học tập)
 */
export function checkClassUsage(classIdOrCode: string): ClassUsageCheckResult {
  const result: ClassUsageCheckResult = {
    hasLinkedData: false,
    studentsCount: 0,
    teachersCount: 0,
    assignmentsCount: 0,
    resultsCount: 0,
    details: [],
  };

  try {
    const classes = getClasses();
    const targetClass = classes.find(
      (c) => c.id === classIdOrCode || c.joinCode === classIdOrCode
    );

    const targetId = targetClass ? targetClass.id : classIdOrCode;
    const targetCode = targetClass ? targetClass.joinCode : classIdOrCode;

    // 1. Kiểm tra học sinh
    const students = getAllStudents();
    const currentStudent = getCurrentStudent();
    const allStudents = [...students];
    if (currentStudent && !allStudents.some((s) => s.id === currentStudent.id)) {
      allStudents.push(currentStudent);
    }
    const matchingStudents = allStudents.filter(
      (s) => s.classId === targetId || s.joinCode === targetCode
    );
    result.studentsCount = matchingStudents.length;
    if (result.studentsCount > 0) {
      result.details.push(`${result.studentsCount} học sinh đang liên kết với mã lớp này`);
    }

    // 2. Kiểm tra giáo viên được phân công
    const rawTeachers = localStorage.getItem('ongvang_all_teachers');
    const teachers: Array<{ id: string; fullName: string; assignedClassIds?: string[] }> = rawTeachers ? JSON.parse(rawTeachers) : [];
    const matchingTeachers = teachers.filter(
      (t) => t.assignedClassIds && t.assignedClassIds.includes(targetId)
    );
    result.teachersCount = matchingTeachers.length;
    if (result.teachersCount > 0) {
      result.details.push(
        `${result.teachersCount} giáo viên được phân công vào mã lớp (${matchingTeachers.map((t) => t.fullName).join(', ')})`
      );
    }

    // 3. Kiểm tra bài tập cô giao
    const rawAssignments = localStorage.getItem(STORAGE_KEYS.ASSIGNMENTS);
    const assignments: AssignmentItem[] = rawAssignments ? JSON.parse(rawAssignments) : [];
    const matchingAssignments = assignments.filter((a) => a.classId === targetId);
    result.assignmentsCount = matchingAssignments.length;
    if (result.assignmentsCount > 0) {
      result.details.push(`${result.assignmentsCount} bài tập giao cho mã lớp này`);
    }

    // 4. Kiểm tra kết quả học tập
    const results = getAllGameResults();
    const matchingResults = results.filter((r) => r.classId === targetId);
    result.resultsCount = matchingResults.length;
    if (result.resultsCount > 0) {
      result.details.push(`${result.resultsCount} kết quả học tập liên kết trực tiếp`);
    }

    result.hasLinkedData =
      result.studentsCount > 0 ||
      result.teachersCount > 0 ||
      result.assignmentsCount > 0 ||
      result.resultsCount > 0;

    return result;
  } catch (e) {
    console.error('Failed to check class usage', e);
    return result;
  }
}

/**
 * Xóa an toàn lớp học: chỉ cho phép xóa nếu không có dữ liệu liên kết
 */
export function deleteClassSafe(classIdOrCode: string): { success: boolean; error?: string; message?: string } {
  try {
    const list = getClasses();
    const targetIdx = list.findIndex((c) => c.id === classIdOrCode || c.joinCode === classIdOrCode);
    if (targetIdx === -1) {
      return { success: false, error: 'Không tìm thấy lớp học cần xóa.' };
    }

    const target = list[targetIdx];
    const usage = checkClassUsage(target.id);

    if (usage.hasLinkedData) {
      return {
        success: false,
        error: `Không thể tự động xóa lớp ${target.name} (${target.joinCode}) vì đang có dữ liệu liên kết: ${usage.details.join('; ')}.`,
      };
    }

    // Xóa lớp
    list.splice(targetIdx, 1);
    localStorage.setItem(STORAGE_KEYS.CLASSES, JSON.stringify(list));
    return {
      success: true,
      message: `Đã xóa an toàn lớp ${target.name} (Mã: ${target.joinCode}). Không có dữ liệu nào bị ảnh hưởng.`,
    };
  } catch (e) {
    return { success: false, error: String(e) };
  }
}

/**
 * Xóa an toàn trường tiểu học:
 * - Bảo vệ tuyệt đối Trường Tiểu học Trần Đại Nghĩa (sch-tdn-01)
 * - Kiểm tra dữ liệu học sinh đang học
 * - Xóa sạch trường và toàn bộ các lớp trực thuộc khỏi cơ sở dữ liệu
 */
export function deleteSchoolSafe(schoolId: string): { success: boolean; error?: string; message?: string } {
  try {
    if (schoolId === 'sch-tdn-01' || schoolId.toUpperCase().includes('TDN')) {
      return {
        success: false,
        error: 'Trường Tiểu học Trần Đại Nghĩa là trường chính thức của dự án và tác giả Sáng kiến, được bảo vệ không thể xóa.',
      };
    }

    const schools = getSchools();
    const targetIdx = schools.findIndex((s) => s.id === schoolId || s.code === schoolId);
    if (targetIdx === -1) {
      return { success: false, error: 'Không tìm thấy trường học cần xóa.' };
    }
    const target = schools[targetIdx];

    // Kiểm tra học sinh đang liên kết
    const allStudents = getAllStudents();
    const linkedStudents = allStudents.filter((s) => s.schoolId === target.id);
    if (linkedStudents.length > 0) {
      return {
        success: false,
        error: `Không thể xóa vì đang có ${linkedStudents.length} học sinh liên kết với trường này.`,
      };
    }

    // Xóa trường khỏi danh sách
    schools.splice(targetIdx, 1);
    localStorage.setItem(STORAGE_KEYS.SCHOOLS, JSON.stringify(schools));

    // Thu hồi toàn bộ các lớp trực thuộc
    const rawClasses = localStorage.getItem(STORAGE_KEYS.CLASSES);
    let classes: ClassEntity[] = rawClasses ? JSON.parse(rawClasses) : [];
    classes = classes.filter((c) => c.schoolId !== target.id);
    localStorage.setItem(STORAGE_KEYS.CLASSES, JSON.stringify(classes));

    // Dọn dẹp bài tập liên kết nếu có
    const rawAssign = localStorage.getItem(STORAGE_KEYS.ASSIGNMENTS);
    if (rawAssign) {
      let assigns: AssignmentItem[] = JSON.parse(rawAssign);
      assigns = assigns.filter((a) => a.schoolId !== target.id);
      localStorage.setItem(STORAGE_KEYS.ASSIGNMENTS, JSON.stringify(assigns));
    }

    return {
      success: true,
      message: `Đã xóa an toàn trường "${target.name}" (Mã: ${target.code}) cùng toàn bộ các lớp trực thuộc.`,
    };
  } catch (e) {
    return { success: false, error: String(e) };
  }
}

/**
 * Xử lý chính xác bản ghi lớp dư TDN01LP18:
 * - Kiểm tra dữ liệu liên kết
 * - Nếu không có dữ liệu: xóa đúng bản ghi lớp dư TDN01LP18
 * - Bảo đảm giữ nguyên lớp 1/8 chính thức (Mã TDN108, ID cls-tdn-108) và toàn bộ 25 lớp khác
 */
export function removeDuplicateClassTDN01LP18(): {
  found: boolean;
  deleted: boolean;
  hasLinkedData: boolean;
  message: string;
  officialClassRetained: boolean;
  details?: string[];
} {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CLASSES);
    let classes: ClassEntity[] = raw ? JSON.parse(raw) : DEFAULT_CLASSES;

    // Tìm bản ghi lớp dư có mã TDN01LP18
    const dupIndex = classes.findIndex(
      (c) =>
        c.joinCode === 'TDN01LP18' ||
        c.id === 'TDN01LP18' ||
        c.id.includes('tdn01lp18') ||
        c.id.includes('tdn-01-lp18') ||
        (c.schoolId === 'sch-tdn-01' && normalizeClassName(c.name) === '1/8' && c.joinCode !== 'TDN108')
    );

    // Kiểm tra lớp 1/8 chính thức có còn nguyên vẹn không
    const officialExists = classes.some(
      (c) =>
        (c.schoolId === 'sch-tdn-01' || c.schoolName.includes('Trần Đại Nghĩa')) &&
        (c.joinCode === 'TDN108' || c.id === 'cls-tdn-108')
    );

    if (dupIndex === -1) {
      return {
        found: false,
        deleted: false,
        hasLinkedData: false,
        message: 'Không còn bản ghi lớp dư TDN01LP18 trong hệ thống. Lớp 1/8 chính thức (Mã: TDN108) vẫn hoạt động bình thường.',
        officialClassRetained: officialExists,
      };
    }

    const dupClass = classes[dupIndex];
    const usage = checkClassUsage(dupClass.id);

    if (usage.hasLinkedData) {
      return {
        found: true,
        deleted: false,
        hasLinkedData: true,
        message: `Lớp dư ${dupClass.joinCode} (${dupClass.name}) đang có dữ liệu liên kết. Không tự động xóa để bảo vệ an toàn dữ liệu.`,
        officialClassRetained: officialExists,
        details: usage.details,
      };
    }

    // Xóa ĐÚNG bản ghi lớp dư TDN01LP18
    classes.splice(dupIndex, 1);
    localStorage.setItem(STORAGE_KEYS.CLASSES, JSON.stringify(classes));

    return {
      found: true,
      deleted: true,
      hasLinkedData: false,
      message: `Đã xóa chính xác bản ghi lớp dư ${dupClass.name} (Mã: ${dupClass.joinCode}, ID: ${dupClass.id}). Lớp không có dữ liệu liên kết. Lớp 1/8 chính thức (Mã: TDN108) và toàn bộ các lớp khác được bảo toàn nguyên vẹn.`,
      officialClassRetained: true,
    };
  } catch (e) {
    console.error('Failed to remove duplicate class TDN01LP18', e);
    return {
      found: false,
      deleted: false,
      hasLinkedData: false,
      message: 'Lỗi khi xử lý lớp dư: ' + String(e),
      officialClassRetained: true,
    };
  }
}

export function batchCreate26ClassesForSchool(school: SchoolEntity, academicYear: string = '2025-2026'): { count: number; classes: ClassEntity[] } {
  try {
    const all = getClasses();
    const existingForSchool = all.filter((c) => c.schoolId === school.id && c.academicYear === academicYear);
    const existingNames = new Set(existingForSchool.map((c) => normalizeClassName(c.name)));

    const cleanCode = school.code.replace(/[^A-Z0-9]/g, '');
    const created: ClassEntity[] = [];

    for (let i = 1; i <= 26; i++) {
      const cName = `1/${i}`;
      if (!existingNames.has(normalizeClassName(cName))) {
        const pad = i < 10 ? `0${i}` : `${i}`;
        const newClass: ClassEntity = {
          id: `cls-${cleanCode.toLowerCase()}-1${pad}`,
          schoolId: school.id,
          schoolName: school.name,
          name: cName,
          academicYear,
          joinCode: `${cleanCode}1${pad}`,
          teacherIds: [],
          studentCount: 32,
          createdAt: new Date().toISOString(),
        };
        all.push(newClass);
        created.push(newClass);
      }
    }

    localStorage.setItem(STORAGE_KEYS.CLASSES, JSON.stringify(all));
    return { count: created.length, classes: created };
  } catch (e) {
    console.error('Failed to batch create 26 classes', e);
    return { count: 0, classes: [] };
  }
}

export function assignTeachersToClass(classId: string, teacherIds: string[]): boolean {
  try {
    const all = getClasses();
    const target = all.find((c) => c.id === classId || c.joinCode === classId);
    if (target) {
      target.teacherIds = [...teacherIds];
      localStorage.setItem(STORAGE_KEYS.CLASSES, JSON.stringify(all));
      return true;
    }
    return false;
  } catch (e) {
    console.error('Failed to assign teachers to class', e);
    return false;
  }
}

export async function fetchOnlineSchools(): Promise<SchoolEntity[]> {
  try {
    const fsSchools = await fetchSchoolsFromFirestore();
    if (Array.isArray(fsSchools) && fsSchools.length > 0) {
      localStorage.setItem(STORAGE_KEYS.SCHOOLS, JSON.stringify(fsSchools));
      return fsSchools;
    }
  } catch {
    // Fallback to Express server below
  }
  try {
    const res = await fetch('/api/schools', {
      headers: { ...getAuthHeadersFromStorage() },
      credentials: 'include',
    });
    if (res.ok) {
      const list: SchoolEntity[] = await res.json();
      if (Array.isArray(list) && list.length > 0) {
        localStorage.setItem(STORAGE_KEYS.SCHOOLS, JSON.stringify(list));
        return list;
      }
    }
  } catch {
    // fallback to local cache
  }
  return getSchools();
}

export async function fetchOnlineClasses(schoolId?: string): Promise<ClassEntity[]> {
  try {
    const fsClasses = await fetchClassesFromFirestore(schoolId);
    if (Array.isArray(fsClasses) && fsClasses.length > 0) {
      if (!schoolId) {
        localStorage.setItem(STORAGE_KEYS.CLASSES, JSON.stringify(fsClasses));
      } else {
        const existing = getClasses();
        const map = new Map<string, ClassEntity>();
        existing.forEach((c) => map.set(c.id, c));
        fsClasses.forEach((c) => map.set(c.id, c));
        localStorage.setItem(STORAGE_KEYS.CLASSES, JSON.stringify(Array.from(map.values())));
      }
      return fsClasses;
    }
  } catch {
    // Fallback to Express server below
  }
  try {
    const qs = schoolId ? `?schoolId=${encodeURIComponent(schoolId)}` : '';
    const headers = getAuthHeadersFromStorage();
    const res = await fetch(`/api/classes${qs}`, {
      headers,
      credentials: 'include',
    });
    if (res.ok) {
      const serverList: ClassEntity[] = await res.json();
      if (Array.isArray(serverList)) {
        if (headers.Authorization) {
          if (!schoolId) {
            localStorage.setItem(STORAGE_KEYS.CLASSES, JSON.stringify(serverList));
          } else {
            const existing = getClasses();
            const map = new Map<string, ClassEntity>();
            existing.forEach((c) => map.set(c.id, c));
            serverList.forEach((c) => map.set(c.id, c));
            localStorage.setItem(STORAGE_KEYS.CLASSES, JSON.stringify(Array.from(map.values())));
          }
        }
        return serverList;
      }
    }
  } catch {
    // fallback to local cache
  }
  return getClasses(schoolId);
}

export async function saveSchoolOnline(school: SchoolEntity): Promise<{
  success: boolean;
  school?: SchoolEntity;
  error?: string;
}> {
  try {
    const res = await fetch('/api/schools', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeadersFromStorage(),
      },
      credentials: 'include',
      body: JSON.stringify(school),
    });
    const data = await res.json().catch(() => null);
    if (!res.ok) {
      return { success: false, error: data?.error || 'Không thể lưu trường học lên máy chủ.' };
    }
    const saved: SchoolEntity = data?.id ? data : school;
    saveSchool(saved);
    if (isFirebaseSuperAdminSignedIn()) {
      upsertSchoolInFirestore(saved).catch(() => {});
    }
    return { success: true, school: saved };
  } catch {
    return { success: false, error: 'Lỗi kết nối máy chủ khi lưu trường học.' };
  }
}

export async function deleteSchoolOnline(schoolId: string): Promise<{
  success: boolean;
  message?: string;
  error?: string;
}> {
  try {
    const res = await fetch(`/api/schools/${encodeURIComponent(schoolId)}`, {
      method: 'DELETE',
      headers: { ...getAuthHeadersFromStorage() },
      credentials: 'include',
    });
    const data = await res.json().catch(() => null);
    if (!res.ok) {
      return { success: false, error: data?.error || 'Không thể xóa trường học trên máy chủ.' };
    }
    deleteSchoolSafe(schoolId);
    if (isFirebaseSuperAdminSignedIn()) {
      deleteSchoolInFirestore(schoolId).catch(() => {});
    }
    return { success: true, message: data?.message };
  } catch {
    return { success: false, error: 'Lỗi kết nối máy chủ khi xóa trường học.' };
  }
}

export async function saveClassOnline(cls: ClassEntity): Promise<{
  success: boolean;
  classItem?: ClassEntity;
  error?: string;
}> {
  try {
    const res = await fetch('/api/classes', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeadersFromStorage(),
      },
      credentials: 'include',
      body: JSON.stringify(cls),
    });
    const data = await res.json().catch(() => null);
    if (!res.ok) {
      return { success: false, error: data?.error || 'Không thể tạo lớp học trên máy chủ.' };
    }
    const saved: ClassEntity = data?.id ? data : cls;
    saveClass(saved);
    if (isFirebaseVerifiedUserSignedIn()) {
      upsertClassInFirestore(saved).catch(() => {});
    }
    return { success: true, classItem: saved };
  } catch {
    return { success: false, error: 'Lỗi kết nối máy chủ khi tạo lớp học.' };
  }
}

export async function batchCreate26ClassesOnline(
  school: SchoolEntity,
  academicYear: string = '2025-2026'
): Promise<{ success: boolean; count: number; classes: ClassEntity[]; error?: string }> {
  try {
    const res = await fetch('/api/classes/batch-26', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeadersFromStorage(),
      },
      credentials: 'include',
      body: JSON.stringify({ schoolId: school.id, academicYear }),
    });
    const data = await res.json().catch(() => null);
    if (!res.ok) {
      return {
        success: false,
        count: 0,
        classes: [],
        error: data?.error || 'Không thể tạo hàng loạt 26 lớp trên máy chủ.',
      };
    }
    const createdClasses: ClassEntity[] = Array.isArray(data?.classes) ? data.classes : [];
    if (isFirebaseVerifiedUserSignedIn() && createdClasses.length > 0) {
      Promise.allSettled(createdClasses.map((c) => upsertClassInFirestore(c))).catch(() => {});
    }
    await fetchOnlineClasses(school.id);
    return {
      success: true,
      count: Number(data?.createdCount) || 0,
      classes: createdClasses,
    };
  } catch {
    return { success: false, count: 0, classes: [], error: 'Lỗi kết nối máy chủ khi tạo lớp.' };
  }
}

export async function deleteClassOnline(classIdOrCode: string): Promise<{
  success: boolean;
  message?: string;
  error?: string;
}> {
  try {
    const res = await fetch(`/api/classes/${encodeURIComponent(classIdOrCode)}`, {
      method: 'DELETE',
      headers: { ...getAuthHeadersFromStorage() },
      credentials: 'include',
    });
    const data = await res.json().catch(() => null);
    if (!res.ok) {
      return { success: false, error: data?.error || 'Không thể xóa lớp học trên máy chủ.' };
    }
    deleteClassSafe(classIdOrCode);
    if (isFirebaseSuperAdminSignedIn()) {
      deleteClassInFirestore(classIdOrCode).catch(() => {});
    }
    return { success: true, message: data?.message };
  } catch {
    return { success: false, error: 'Lỗi kết nối máy chủ khi xóa lớp học.' };
  }
}

/**
 * Normalizes Vietnamese names: trims spaces and capitalizes words cleanly
 */
export function normalizeVietnameseText(str: string): string {
  if (!str) return '';
  return str
    .trim()
    .replace(/\s+/g, ' ');
}

export function generateStudentId(): string {
  const rand = Math.floor(100000 + Math.random() * 900000);
  return `HS-${rand}`;
}

export function getCurrentStudent(): StudentProfile | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CURRENT_STUDENT);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function saveCurrentStudent(profile: StudentProfile): void {
  try {
    localStorage.setItem(STORAGE_KEYS.CURRENT_STUDENT, JSON.stringify(profile));
    
    // Also update in all students list
    const all = getAllStudents();
    const idx = all.findIndex((s) => s.id === profile.id);
    if (idx >= 0) {
      all[idx] = profile;
    } else {
      all.push(profile);
    }
    localStorage.setItem(STORAGE_KEYS.ALL_STUDENTS, JSON.stringify(all));
    notifyAssignmentsUpdated();
    notifyStudentProfileUpdated();
  } catch (e) {
    console.error('Failed to save student profile', e);
  }
}

export function clearCurrentStudentLocalSession(): void {
  try {
    clearStudentResultsCache();
    localStorage.removeItem(STORAGE_KEYS.CURRENT_STUDENT);
    notifyStudentProfileUpdated();
    notifyAssignmentsUpdated();
  } catch {}
}

export function getAllStudents(): StudentProfile[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.ALL_STUDENTS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function addStarToStudent(count: number = 1): number {
  const current = getCurrentStudent();
  if (!current) return 0;
  current.starsCount = (current.starsCount || 0) + count;
  saveCurrentStudent(current);
  return current.starsCount;
}

export function markGameCompleted(gameId: string): void {
  const current = getCurrentStudent();
  if (!current) return;
  if (!current.completedGames) current.completedGames = [];
  if (!current.completedGames.includes(gameId)) {
    current.completedGames.push(gameId);
  }
  saveCurrentStudent(current);
}

export function getAuthorInfo(): AuthorInfo {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.AUTHOR_INFO);
    if (!raw) return DEFAULT_AUTHOR_INFO;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_AUTHOR_INFO,
      ...parsed,
      avatarUrl:
        typeof parsed?.avatarUrl === 'string' && parsed.avatarUrl.trim()
          ? parsed.avatarUrl
          : DEFAULT_AUTHOR_AVATAR_URL,
    };
  } catch {
    return DEFAULT_AUTHOR_INFO;
  }
}

export function saveAuthorInfo(info: AuthorInfo): void {
  try {
    localStorage.setItem(STORAGE_KEYS.AUTHOR_INFO, JSON.stringify(info));
    if (isFirebaseSuperAdminSignedIn()) {
      upsertAuthorInfoInFirestore(info, info.fullName || 'Võ Thị Hồng Đào').catch(() => {});
    }
  } catch (e) {
    console.error('Failed to save author info', e);
  }
}

export async function fetchOnlineAuthorInfo(): Promise<AuthorInfo> {
  try {
    const cloudInfo = await fetchAuthorInfoFromFirestore();
    if (cloudInfo && cloudInfo.fullName) {
      const merged: AuthorInfo = {
        ...DEFAULT_AUTHOR_INFO,
        ...cloudInfo,
        avatarUrl:
          typeof cloudInfo.avatarUrl === 'string' && cloudInfo.avatarUrl.trim()
            ? cloudInfo.avatarUrl
            : DEFAULT_AUTHOR_AVATAR_URL,
      };
      localStorage.setItem(STORAGE_KEYS.AUTHOR_INFO, JSON.stringify(merged));
      return merged;
    }
  } catch {
    // Fallback to local cache
  }
  return getAuthorInfo();
}

// ==================== IN-PROGRESS ROUND DRAFT (LIGHTWEIGHT LOCAL ONLY) ====================

export function saveInProgressRoundDraft(draft: InProgressRoundDraft): void {
  try {
    localStorage.setItem(STORAGE_KEYS.IN_PROGRESS_ROUND_DRAFT, JSON.stringify(draft));
  } catch {}
}

export function getInProgressRoundDraft(): InProgressRoundDraft | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.IN_PROGRESS_ROUND_DRAFT);
    return raw ? (JSON.parse(raw) as InProgressRoundDraft) : null;
  } catch {
    return null;
  }
}

export function clearInProgressRoundDraft(): void {
  try {
    localStorage.removeItem(STORAGE_KEYS.IN_PROGRESS_ROUND_DRAFT);
  } catch {}
}

// ==================== STRUCTURED OFFLINE SYNC QUEUE (ATOMIC & IDEMPOTENT) ====================

function normalizePendingSyncList(rawList: unknown): PendingSyncRecord[] {
  if (!Array.isArray(rawList)) return [];
  return rawList
    .map((item: any): PendingSyncRecord | null => {
      if (!item || typeof item !== 'object') return null;
      // New structured format
      if (item.roundId && item.result && typeof item.result === 'object') {
        return {
          roundId: String(item.roundId),
          studentId: String(item.studentId || item.result.studentId || ''),
          studentAuthUid: item.studentAuthUid || item.result.studentAuthUid,
          starsEarned: Number(item.starsEarned ?? item.result.starsEarned ?? item.result.totalCorrect ?? 0),
          result: item.result as GameResultRecord,
          submission: item.submission as AssignmentSubmission | undefined,
          syncStatus: item.syncStatus === 'failed' ? 'failed' : 'pending',
          createdAt: String(item.createdAt || item.result.timestamp || new Date().toISOString()),
          lastAttemptAt: item.lastAttemptAt ? String(item.lastAttemptAt) : undefined,
          retryCount: Number(item.retryCount || 0),
          lastError: item.lastError ? String(item.lastError) : undefined,
        };
      }
      // Backward compatibility with legacy raw GameResultRecord items
      if (item.id && item.gameId) {
        return {
          roundId: String(item.id),
          studentId: String(item.studentId || ''),
          studentAuthUid: item.studentAuthUid,
          starsEarned: Number(item.starsEarned ?? item.totalCorrect ?? 0),
          result: item as GameResultRecord,
          syncStatus: 'pending',
          createdAt: String(item.timestamp || new Date().toISOString()),
          retryCount: 0,
        };
      }
      return null;
    })
    .filter((x): x is PendingSyncRecord => x !== null);
}

export function getPendingSyncRecords(): PendingSyncRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PENDING_SYNC_RESULTS);
    if (!raw) return [];
    return normalizePendingSyncList(JSON.parse(raw));
  } catch {
    return [];
  }
}

function writePendingSyncRecords(records: PendingSyncRecord[]): void {
  try {
    // Cap at 100 pending rounds to keep localStorage safe
    localStorage.setItem(STORAGE_KEYS.PENDING_SYNC_RESULTS, JSON.stringify(records.slice(-100)));
  } catch (e) {
    console.error('Failed to persist pending sync queue', e);
  }
}

export function enqueuePendingRoundSync(record: PendingSyncRecord): void {
  const list = getPendingSyncRecords();
  if (!list.some((r) => r.roundId === record.roundId)) {
    list.push(record);
    writePendingSyncRecords(list);
  }
}

/**
 * Returns pending/unsynced stars separately from the student's official Firestore-confirmed starsCount.
 */
export function getPendingSyncStarsForStudent(
  studentId: string,
  authUid?: string | null
): { pendingStars: number; pendingRoundsCount: number; failedRoundsCount: number } {
  const normalizedStudentId = (studentId || '').trim();
  const normalizedAuthUid = (authUid || '').trim();
  const records = getPendingSyncRecords().filter(
    (rec) =>
      (normalizedAuthUid && rec.studentAuthUid === normalizedAuthUid) ||
      (normalizedStudentId && rec.studentId === normalizedStudentId)
  );
  let pendingStars = 0;
  let failedRoundsCount = 0;
  for (const rec of records) {
    pendingStars += Math.max(0, Math.round(rec.starsEarned || 0));
    if (rec.syncStatus === 'failed') {
      failedRoundsCount += 1;
    }
  }
  return {
    pendingStars,
    pendingRoundsCount: records.length,
    failedRoundsCount,
  };
}

let isSyncingPendingQueue = false;

/**
 * Flushes pending offline rounds to Firestore safely without double-counting stars or duplicating results.
 * NEVER removes a record until Firestore explicitly confirms atomic ledger commit or verified ledger receipt,
 * and preserves any new rounds enqueued while an async sync pass is in flight.
 */
export async function syncPendingGameResults(): Promise<number> {
  if (isSyncingPendingQueue) return 0;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return 0;
  isSyncingPendingQueue = true;

  try {
    const snapshotList = getPendingSyncRecords();
    if (snapshotList.length === 0) return 0;

    let synced = 0;
    const completedRoundIds = new Set<string>();
    const failedUpdatesByRoundId = new Map<string, PendingSyncRecord>();
    const schools = getSchools();
    const classes = getClasses();
    const activeStudentAuthUid = getCurrentStudentAuthUid();
    const studentSignedIn = isFirebaseStudentSignedIn() && Boolean(activeStudentAuthUid);

    for (const item of snapshotList) {
      const targetAuthUid = item.studentAuthUid || item.result.studentAuthUid;
      try {
        if (targetAuthUid) {
          // Authenticated student round: only sync when this exact student's Firebase Auth session is active
          if (!studentSignedIn || activeStudentAuthUid !== targetAuthUid) {
            continue;
          }
          const outcome = await commitCompletedRoundAtomically(
            {
              authUid: targetAuthUid,
              result: item.result,
              submission: item.submission,
            },
            schools,
            classes
          );
          const isVerifiedCredited =
            outcome.status === 'committed' ||
            (outcome.status === 'already_applied' && outcome.verifiedByLedger === true);
          if (!isVerifiedCredited) {
            throw new Error(
              'Firestore chưa xác nhận ghi nhận mã lượt chơi vào sổ cái sao (starLedger).'
            );
          }
          completedRoundIds.add(item.roundId);
          synced++;
          if (outcome.profile) {
            const current = getCurrentStudent();
            if (current && current.authUid === outcome.profile.authUid) {
              saveCurrentStudent(outcome.profile);
            }
          }
        } else {
          // Legacy unauthenticated fallback (append-only create in Firestore)
          await saveGameResultToFirestore(item.result, schools, classes, {
            allowTeacherMetadata: false,
          });
          if (item.submission) {
            await saveSubmissionToFirestore(item.submission, schools, classes).catch(() => {});
          }
          completedRoundIds.add(item.roundId);
          synced++;
        }

        // Best-effort sync to Express dev API when available (non-blocking for Vercel)
        fetch('/api/results', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(item.result),
        }).catch(() => {});
      } catch (err: any) {
        failedUpdatesByRoundId.set(item.roundId, {
          ...item,
          syncStatus: 'failed',
          lastAttemptAt: new Date().toISOString(),
          retryCount: (item.retryCount || 0) + 1,
          lastError: err instanceof Error ? err.message.slice(0, 200) : String(err).slice(0, 200),
        });
      }
    }

    // Re-read latest queue before writing so any round completed mid-sync is preserved cleanly
    const latestList = getPendingSyncRecords();
    const nextQueue: PendingSyncRecord[] = [];
    for (const rec of latestList) {
      if (completedRoundIds.has(rec.roundId)) continue;
      nextQueue.push(failedUpdatesByRoundId.get(rec.roundId) || rec);
    }
    writePendingSyncRecords(nextQueue);
    if (synced > 0 || failedUpdatesByRoundId.size > 0) {
      notifyAssignmentsUpdated();
    }
    return synced;
  } catch {
    return 0;
  } finally {
    isSyncingPendingQueue = false;
  }
}

// Automatically sync when back online
if (typeof window !== 'undefined') {
  window.addEventListener('online', () => {
    syncPendingGameResults();
  });
}

/**
 * Unified atomic completion commit with local result cache + offline-safe Firestore ledger sync queue.
 * Official cloud starsCount is updated ONLY after Firestore commits students/{authUid} + starLedger/{roundId};
 * unconfirmed cloud rounds remain strictly isolated in PENDING_SYNC_RESULTS until verified.
 */
export function commitCompletedRoundWithOfflineSupport(params: {
  result: GameResultRecord;
  submission?: AssignmentSubmission;
  student?: StudentProfile | null;
}): void {
  const activeStudent = params.student || getCurrentStudent();
  const roundId = params.result.id;
  const starsEarned = Math.max(
    0,
    Math.min(
      Math.round(params.result.totalCorrect || 0),
      Math.round(params.result.starsEarned ?? params.result.totalCorrect ?? 0)
    )
  );
  const studentAuthUid =
    params.result.studentAuthUid || activeStudent?.authUid || getCurrentStudentAuthUid() || undefined;

  const enrichedResult: GameResultRecord = {
    ...params.result,
    studentAuthUid,
    starsEarned,
    isCompleted: true,
  };

  let enrichedSubmission: AssignmentSubmission | undefined;
  if (params.submission) {
    enrichedSubmission = cacheAssignmentSubmissionLocally({
      ...params.submission,
      studentAuthUid,
    });
  }

  // 1. Update local game results cache (deduped by roundId)
  let isDuplicateLocalRound = false;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.GAME_RESULTS);
    const results: GameResultRecord[] = raw ? JSON.parse(raw) : [];
    const existingIdx = results.findIndex((r) => r.id === roundId);
    isDuplicateLocalRound = existingIdx >= 0;
    if (existingIdx >= 0) {
      results[existingIdx] = enrichedResult;
    } else {
      results.unshift(enrichedResult);
    }
    if (results.length > 500) results.length = 500;
    localStorage.setItem(STORAGE_KEYS.GAME_RESULTS, JSON.stringify(results));

    // 2. For authenticated cloud students, NEVER optimistically add unconfirmed stars into official
    //    student.starsCount before Firestore confirms the atomic starLedger transaction.
    //    For local-only guest accounts (no studentAuthUid), update local stars directly.
    if (
      !studentAuthUid &&
      activeStudent &&
      !isDuplicateLocalRound &&
      activeStudent.lastAppliedRoundId !== roundId
    ) {
      const nextGames = Array.isArray(activeStudent.completedGames)
        ? [...activeStudent.completedGames]
        : [];
      if (!nextGames.includes(enrichedResult.gameId)) {
        nextGames.push(enrichedResult.gameId);
      }
      saveCurrentStudent({
        ...activeStudent,
        starsCount: (activeStudent.starsCount || 0) + starsEarned,
        completedGames: nextGames,
        completedRoundsCount: (activeStudent.completedRoundsCount || 0) + 1,
        lastAppliedRoundId: roundId,
      });
    }
  } catch (e) {
    console.error('Failed to cache completed round locally', e);
  }

  // 3. Enqueue BEFORE network write so refresh/offline never loses pending rounds
  enqueuePendingRoundSync({
    roundId,
    studentId: enrichedResult.studentId,
    studentAuthUid,
    starsEarned,
    result: enrichedResult,
    submission: enrichedSubmission,
    syncStatus: 'pending',
    createdAt: new Date().toISOString(),
    retryCount: 0,
  });
  recordCompletedWeekFromResult(enrichedResult);
  if (studentAuthUid) {
    appendCachedStudentResult(studentAuthUid, enrichedResult);
  }
  notifyAssignmentsUpdated();

  // 4. Immediately trigger background Firestore atomic starLedger + students/{authUid} sync
  syncPendingGameResults().catch(() => {});
}

/**
 * Hydrates an authenticated student's persistent profile, results, and submissions directly from Firestore.
 * Also flushes any pending offline rounds belonging to this student so multi-device stars stay exact.
 */
export async function hydrateStudentCloudSession(authUid: string): Promise<StudentProfile | null> {
  try {
    const cloudProfile = await fetchStudentProfileFromFirestore(authUid);
    if (!cloudProfile) return null;

    // Ensure catalog is cached before flushing pending rounds
    await Promise.all([fetchOnlineSchools(), fetchOnlineClasses()]).catch(() => {});

    // Check if there are pending local rounds for this student that haven't synced yet
    const pendingForStudent = getPendingSyncRecords().filter(
      (p) => p.studentAuthUid === authUid || p.studentId === cloudProfile.id
    );

    if (pendingForStudent.length > 0) {
      await syncPendingGameResults();
    }

    const latestProfile = (await fetchStudentProfileFromFirestore(authUid)) || cloudProfile;
    saveCurrentStudent(latestProfile);

    // Hydrate student's own results (paginated <= 50/page) & submissions from Firestore into local cache
    const [cloudResults, cloudSubs] = await Promise.all([
      fetchStudentResultsFromFirestore(authUid, { forceRefresh: true }).catch(
        () => [] as GameResultRecord[]
      ),
      fetchStudentSubmissionsFromFirestore(authUid).catch(() => [] as AssignmentSubmission[]),
    ]);

    // Synchronize student's per-week & per-mode completion state strictly from official Firestore results
    // plus any still-pending local completed rounds belonging to this student (never loses weeks > 500 results)
    const remainingPendingResults = getPendingSyncRecords()
      .filter((p) => p.studentAuthUid === authUid || p.studentId === latestProfile.id)
      .map((p) => p.result);
    syncWeekProgressFromResults(latestProfile, cloudResults, {
      replaceCloudSnapshot: true,
      pendingResults: remainingPendingResults,
    });

    if (cloudResults.length > 0) {
      const local = getAllGameResults();
      const map = new Map<string, GameResultRecord>();
      cloudResults.forEach((r) => map.set(r.id, r));
      local.forEach((r) => {
        if (!map.has(r.id)) map.set(r.id, r);
      });
      const combined = Array.from(map.values()).sort(
        (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      );
      localStorage.setItem(STORAGE_KEYS.GAME_RESULTS, JSON.stringify(combined.slice(0, 500)));
    }

    if (cloudSubs.length > 0) {
      const localSubs = getAssignmentSubmissions();
      const subMap = new Map<string, AssignmentSubmission>();
      cloudSubs.forEach((s) => subMap.set(`${s.assignmentId}__${s.studentId}`, s));
      localSubs.forEach((s) => {
        const key = `${s.assignmentId}__${s.studentId}`;
        if (!subMap.has(key)) subMap.set(key, s);
      });
      const mergedSubs = Array.from(subMap.values()).sort(
        (a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
      );
      localStorage.setItem(STORAGE_KEYS.ASSIGNMENT_SUBMISSIONS, JSON.stringify(mergedSubs));
    }

    notifyAssignmentsUpdated();
    notifyStudentProfileUpdated();
    return latestProfile;
  } catch (err) {
    console.warn('Could not hydrate student cloud session:', err);
    return getCurrentStudent();
  }
}

/**
 * Save Game Result (kept for backward compatibility with direct callers):
 * Delegates to offline-safe queue & Firestore sync.
 */
export function saveGameResult(result: GameResultRecord): void {
  try {
    // 1. Local backup
    const raw = localStorage.getItem(STORAGE_KEYS.GAME_RESULTS);
    const results: GameResultRecord[] = raw ? JSON.parse(raw) : [];
    const existingIdx = results.findIndex((r) => r.id === result.id);
    if (existingIdx >= 0) {
      results[existingIdx] = result;
    } else {
      results.unshift(result);
    }
    if (results.length > 500) results.length = 500;
    localStorage.setItem(STORAGE_KEYS.GAME_RESULTS, JSON.stringify(results));
    notifyAssignmentsUpdated();

    enqueuePendingRoundSync({
      roundId: result.id,
      studentId: result.studentId,
      studentAuthUid: result.studentAuthUid,
      starsEarned: result.starsEarned ?? result.totalCorrect ?? 0,
      result,
      syncStatus: 'pending',
      createdAt: new Date().toISOString(),
      retryCount: 0,
    });
    syncPendingGameResults().catch(() => {});
  } catch (e) {
    console.error('Failed to save game result', e);
  }
}

/**
 * Get all cached game results from localStorage
 */
export function getAllGameResults(): GameResultRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.GAME_RESULTS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

/**
 * Fetch online results from Firestore (when authenticated) or Express server with multi-device RBAC support
 */
export async function fetchOnlineGameResults(params?: {
  schoolId?: string;
  schoolName?: string;
  classId?: string;
  className?: string;
  studentId?: string;
  subject?: string;
  gameId?: string;
  mode?: string;
  teacherId?: string;
  role?: string;
}): Promise<GameResultRecord[]> {
  const studentAuthUid = getCurrentStudentAuthUid();
  if (isFirebaseStudentSignedIn() && studentAuthUid) {
    try {
      const fsResults = await fetchStudentResultsFromFirestore(studentAuthUid);
      if (Array.isArray(fsResults) && fsResults.length > 0) {
        const filtered = fsResults.filter((r) => {
          if (params?.schoolId && params.schoolId !== 'all' && r.schoolId && r.schoolId !== params.schoolId) return false;
          if (params?.schoolName && params.schoolName !== 'all' && r.schoolName !== params.schoolName) return false;
          if (params?.classId && params.classId !== 'all' && r.classId && r.classId !== params.classId) return false;
          if (params?.className && params.className !== 'all' && r.className !== params.className) return false;
          if (params?.studentId && params.studentId !== 'all' && r.studentId !== params.studentId) return false;
          if (params?.subject && params.subject !== 'all' && r.subject !== params.subject) return false;
          if (params?.gameId && params.gameId !== 'all' && r.gameId !== params.gameId) return false;
          if (params?.mode && params.mode !== 'all' && r.mode !== params.mode) return false;
          return true;
        });
        const local = getAllGameResults();
        const map = new Map<string, GameResultRecord>();
        fsResults.forEach((r) => map.set(r.id, r));
        local.forEach((r) => {
          if (!map.has(r.id)) map.set(r.id, r);
        });
        const combined = Array.from(map.values()).sort(
          (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
        );
        localStorage.setItem(STORAGE_KEYS.GAME_RESULTS, JSON.stringify(combined.slice(0, 500)));
        const activeStudent = getCurrentStudent();
        if (activeStudent) {
          const pendingForStudent = getPendingSyncRecords()
            .filter((p) => p.studentAuthUid === studentAuthUid || p.studentId === activeStudent.id)
            .map((p) => p.result);
          syncWeekProgressFromResults(activeStudent, fsResults, {
            replaceCloudSnapshot: true,
            pendingResults: pendingForStudent,
          });
        }
        notifyAssignmentsUpdated();
        return filtered.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
      }
      return getAllGameResults().filter((r) => {
        if (params?.schoolId && params.schoolId !== 'all' && r.schoolId && r.schoolId !== params.schoolId) return false;
        if (params?.schoolName && params.schoolName !== 'all' && r.schoolName !== params.schoolName) return false;
        if (params?.classId && params.classId !== 'all' && r.classId && r.classId !== params.classId) return false;
        if (params?.className && params.className !== 'all' && r.className !== params.className) return false;
        if (params?.studentId && params.studentId !== 'all' && r.studentId !== params.studentId) return false;
        if (params?.subject && params.subject !== 'all' && r.subject !== params.subject) return false;
        if (params?.gameId && params.gameId !== 'all' && r.gameId !== params.gameId) return false;
        if (params?.mode && params.mode !== 'all' && r.mode !== params.mode) return false;
        return true;
      });
    } catch {
      // Fall back to local cache below
    }
  }
  const hasValidClassFilter = Boolean(
    params?.classId &&
      params?.schoolId &&
      /^[a-zA-Z0-9_-]+$/.test(params.classId) &&
      /^[a-zA-Z0-9_-]+$/.test(params.schoolId)
  );
  if (isFirebaseVerifiedUserSignedIn() && (isFirebaseSuperAdminSignedIn() || hasValidClassFilter)) {
    try {
      const classFilter =
        hasValidClassFilter && !isFirebaseSuperAdminSignedIn()
          ? { classId: params!.classId!, schoolId: params!.schoolId! }
          : undefined;
      const fsResults = await fetchResultsFromFirestore(classFilter);
      if (Array.isArray(fsResults) && fsResults.length > 0) {
        const filtered = fsResults.filter((r) => {
          if (params?.schoolId && params.schoolId !== 'all' && r.schoolId && r.schoolId !== params.schoolId) return false;
          if (params?.schoolName && params.schoolName !== 'all' && r.schoolName !== params.schoolName) return false;
          if (params?.classId && params.classId !== 'all' && r.classId && r.classId !== params.classId) return false;
          if (params?.className && params.className !== 'all' && r.className !== params.className) return false;
          if (params?.studentId && params.studentId !== 'all' && r.studentId !== params.studentId) return false;
          if (params?.subject && params.subject !== 'all' && r.subject !== params.subject) return false;
          if (params?.gameId && params.gameId !== 'all' && r.gameId !== params.gameId) return false;
          if (params?.mode && params.mode !== 'all' && r.mode !== params.mode) return false;
          return true;
        });
        const local = getAllGameResults();
        const map = new Map<string, GameResultRecord>();
        fsResults.forEach((r) => map.set(r.id, r));
        local.forEach((r) => {
          if (!map.has(r.id)) map.set(r.id, r);
        });
        const combined = Array.from(map.values()).sort(
          (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
        );
        localStorage.setItem(STORAGE_KEYS.GAME_RESULTS, JSON.stringify(combined.slice(0, 500)));
        notifyAssignmentsUpdated();
        return filtered.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
      }
    } catch {
      // Fallback to Express server below
    }
  }
  const authHeaders = getAuthHeadersFromStorage();
  if (!authHeaders.Authorization) {
    return getAllGameResults().filter((r) => {
      if (params?.schoolId && params.schoolId !== 'all' && r.schoolId && r.schoolId !== params.schoolId) return false;
      if (params?.schoolName && params.schoolName !== 'all' && r.schoolName !== params.schoolName) return false;
      if (params?.classId && params.classId !== 'all' && r.classId && r.classId !== params.classId) return false;
      if (params?.className && params.className !== 'all' && r.className !== params.className) return false;
      if (params?.studentId && params.studentId !== 'all' && r.studentId !== params.studentId) return false;
      if (params?.subject && params.subject !== 'all' && r.subject !== params.subject) return false;
      if (params?.gameId && params.gameId !== 'all' && r.gameId !== params.gameId) return false;
      if (params?.mode && params.mode !== 'all' && r.mode !== params.mode) return false;
      return true;
    });
  }
  try {
    const query = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([k, v]) => {
        if (v && v !== 'all') query.append(k, String(v));
      });
    }

    const res = await fetch(`/api/results?${query.toString()}`, {
      headers: { ...authHeaders },
      credentials: 'include',
    });
    if (res.ok) {
      const serverResults: GameResultRecord[] = await res.json();
      if (Array.isArray(serverResults)) {
        // Merge with local results
        const local = getAllGameResults();
        const map = new Map<string, GameResultRecord>();
        serverResults.forEach((r) => map.set(r.id, r));
        local.forEach((r) => {
          if (!map.has(r.id)) map.set(r.id, r);
        });
        const combined = Array.from(map.values()).sort(
          (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
        );
        localStorage.setItem(STORAGE_KEYS.GAME_RESULTS, JSON.stringify(combined.slice(0, 500)));
        notifyAssignmentsUpdated();
        return serverResults;
      }
    }
  } catch (err) {
    console.warn('Could not fetch online game results, using local cache:', err);
  }
  return getAllGameResults();
}

/**
 * Submit Teacher Evaluation & Observation Notes for student's self-learning competency
 */
export async function submitOnlineTeacherEvaluation(
  resultId: string,
  selfLearningLevel: 'chua_dat' | 'dat' | 'tot' | 'xuat_sac',
  comment: string,
  evaluatedBy: string
): Promise<boolean> {
  let firestoreOk = false;
  if (isFirebaseVerifiedUserSignedIn()) {
    try {
      await updateResultEvaluationInFirestore(resultId, {
        selfLearningLevel,
        comment,
        evaluatedAt: new Date().toISOString(),
        evaluatedBy,
      });
      firestoreOk = true;
    } catch {
      // Continue to Express fallback
    }
  }
  try {
    const res = await fetch(`/api/results/${resultId}/evaluate`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeadersFromStorage(),
      },
      credentials: 'include',
      body: JSON.stringify({ selfLearningLevel, comment, evaluatedBy }),
    });
    return res.ok || firestoreOk;
  } catch {
    return firestoreOk;
  }
}

/**
 * Fetch aggregated self-learning analytics report from server
 */
export async function fetchSelfLearningReport(params: {
  schoolName?: string;
  className?: string;
  teacherId?: string;
  role?: string;
}): Promise<any> {
  try {
    const query = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => {
      if (v && v !== 'all') query.append(k, String(v));
    });
    const res = await fetch(`/api/reports/self-learning?${query.toString()}`, {
      headers: { ...getAuthHeadersFromStorage() },
      credentials: 'include',
    });
    if (res.ok) {
      return await res.json();
    }
  } catch (err) {
    console.warn('Could not fetch self-learning report:', err);
  }
  return null;
}

export function getCustomQuestions(): QuestionItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CUSTOM_QUESTIONS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveCustomQuestion(q: QuestionItem): void {
  try {
    const all = getCustomQuestions();
    all.push(q);
    localStorage.setItem(STORAGE_KEYS.CUSTOM_QUESTIONS, JSON.stringify(all));
  } catch (e) {
    console.error('Failed to save custom question', e);
  }
}

export function getSavedFontData(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEYS.CUSTOM_FONT);
  } catch {
    return null;
  }
}

export function saveFontData(base64Data: string, fontFormat: string = 'woff2'): void {
  try {
    localStorage.setItem(STORAGE_KEYS.CUSTOM_FONT, base64Data);
    applyFontToDOM(base64Data, fontFormat);
  } catch (e) {
    console.error('Failed to save font data', e);
  }
}

export function applyFontToDOM(base64Data: string, format: string = 'woff2'): void {
  const styleEl = document.getElementById('custom-font-style');
  if (styleEl) {
    styleEl.innerHTML = `
      @font-face {
        font-family: 'UTM AVo';
        src: url('${base64Data}') format('${format}');
        font-weight: normal;
        font-style: normal;
        font-display: swap;
      }
    `;
  }
}

// ======================== QUẢN LÝ BÀI CÔ GIAO ========================

// Dữ liệu bài giao mẫu ban đầu để kiểm thử
export const INITIAL_ASSIGNMENTS: AssignmentItem[] = [
  {
    id: 'assign-tdn-1',
    teacherId: 'gv-dao',
    teacherName: 'Võ Thị Hồng Đào',
    schoolName: 'Trường Tiểu học Trần Đại Nghĩa',
    className: '1/1',
    title: 'Bài tập tuần: Đếm số và so sánh trong phạm vi 10',
    subject: 'math',
    gameId: 'math-1',
    gameName: 'Bé vui đếm số',
    level: 1,
    questionCount: 5,
    instructions: 'Các con hãy đếm thật kỹ các nhóm đồ vật và chọn đúng số lượng nhé!',
    createdAt: new Date().toISOString(),
    dueDate: '2026-11-05',
    status: 'active',
  },
];

export function getAssignments(params?: {
  schoolId?: string;
  classId?: string;
  schoolName?: string;
  className?: string;
  teacherId?: string;
}): AssignmentItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.ASSIGNMENTS);
    let list: AssignmentItem[] = raw ? JSON.parse(raw) : [];
    if (list.length === 0) {
      list = INITIAL_ASSIGNMENTS;
      localStorage.setItem(STORAGE_KEYS.ASSIGNMENTS, JSON.stringify(list));
    }

    // Tự động loại bỏ bài tập của trường Kim Đồng (assign-kd-1) nếu còn trong localStorage
    const origLen = list.length;
    list = list.filter(
      (a) =>
        a.id !== 'assign-kd-1' &&
        a.schoolId !== 'sch-kd-01' &&
        !a.schoolName?.includes('Kim Đồng')
    );
    if (list.length !== origLen) {
      localStorage.setItem(STORAGE_KEYS.ASSIGNMENTS, JSON.stringify(list));
    }

    if (!params) return list;

    if (params.schoolId) {
      list = list.filter((a) => a.schoolId === params.schoolId);
    } else if (params.schoolName) {
      list = list.filter((a) => a.schoolName.trim().toLowerCase() === params.schoolName?.trim().toLowerCase());
    }

    if (params.classId) {
      list = list.filter((a) => a.classId === params.classId);
    } else if (params.className) {
      list = list.filter((a) => a.className.trim().toLowerCase() === params.className?.trim().toLowerCase());
    }

    if (params.teacherId) {
      list = list.filter((a) => a.teacherId === params.teacherId);
    }

    return list;
  } catch {
    return INITIAL_ASSIGNMENTS;
  }
}

export function getAssignmentsForStudent(
  arg1?: string | { schoolId?: string; classId?: string; schoolName?: string; className?: string },
  arg2?: string
): AssignmentItem[] {
  let schoolId: string | undefined;
  let classId: string | undefined;
  let schoolName: string | undefined;
  let className: string | undefined;

  if (typeof arg1 === 'string') {
    schoolName = arg1;
    className = arg2;
  } else if (arg1 && typeof arg1 === 'object') {
    schoolId = arg1.schoolId;
    classId = arg1.classId;
    schoolName = arg1.schoolName;
    className = arg1.className;
  }

  if (!schoolId && !schoolName) return [];
  if (!classId && !className) return [];

  const all = getAssignments();
  return all.filter((a) => {
    if (a.status !== 'active') return false;

    // Strict check by school ID if available, else fallback to name
    const schoolMatches = schoolId && a.schoolId
      ? a.schoolId === schoolId
      : a.schoolName.trim().toLowerCase() === (schoolName || '').trim().toLowerCase();

    if (!schoolMatches) return false;

    // Strict check by class ID if available, else fallback to name
    const classMatches = classId && a.classId
      ? a.classId === classId
      : a.className.trim().toLowerCase() === (className || '').trim().toLowerCase();

    return classMatches;
  });
}

export function saveAssignment(assignment: AssignmentItem): void {
  try {
    const all = getAssignments();
    const idx = all.findIndex((a) => a.id === assignment.id);
    if (idx >= 0) {
      all[idx] = assignment;
    } else {
      all.unshift(assignment);
    }
    localStorage.setItem(STORAGE_KEYS.ASSIGNMENTS, JSON.stringify(all));
    notifyAssignmentsUpdated();

    // Also sync to backend server async (preserving client ID & questionIds)
    fetch('/api/assignments', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeadersFromStorage(),
      },
      credentials: 'include',
      body: JSON.stringify(assignment),
    }).catch(() => {});

    // Persist directly to Firestore when teacher/admin is authenticated with Firebase
    if (isFirebaseVerifiedUserSignedIn()) {
      upsertAssignmentInFirestore(assignment, getSchools(), getClasses()).catch((err) => {
        console.warn('[Firestore] Chưa thể đồng bộ bài tập vừa giao lên Firestore:', err);
      });
    } else {
      console.warn(
        '[Firestore] Bài tập được lưu cục bộ vì phiên đăng nhập Google giáo viên chưa hoạt động (lưu ý không đăng nhập học sinh chung trình duyệt khi giao bài).'
      );
    }
  } catch (e) {
    console.error('Failed to save assignment', e);
  }
}

export async function fetchOnlineAssignments(params?: {
  schoolId?: string;
  schoolName?: string;
  classId?: string;
  className?: string;
  teacherId?: string;
}, options: { strict?: boolean } = {}): Promise<AssignmentItem[]> {
  try {
    const fsList = isFirebaseSuperAdminSignedIn()
      ? await fetchAllAssignmentsForAdminFromFirestore()
      : await fetchActiveAssignmentsFromFirestore(params?.classId);
    if (Array.isArray(fsList) && fsList.length > 0) {
      const local = getAssignments();
      const map = new Map<string, AssignmentItem>();
      fsList.forEach((a) => map.set(a.id, a));
      local.forEach((a) => {
        if (!map.has(a.id)) map.set(a.id, a);
      });
      const merged = Array.from(map.values()).sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      localStorage.setItem(STORAGE_KEYS.ASSIGNMENTS, JSON.stringify(merged));
      notifyAssignmentsUpdated();
      return fsList.filter((a) => {
        if (params?.schoolId && a.schoolId && a.schoolId !== params.schoolId) return false;
        if (params?.schoolName && a.schoolName !== params.schoolName) return false;
        if (params?.classId && a.classId && a.classId !== params.classId) return false;
        if (params?.className && a.className !== params.className) return false;
        if (params?.teacherId && a.teacherId !== params.teacherId) return false;
        return true;
      });
    }
    if (options.strict && Array.isArray(fsList)) {
      localStorage.setItem(STORAGE_KEYS.ASSIGNMENTS, JSON.stringify([]));
      notifyAssignmentsUpdated();
      return [];
    }
  } catch (err) {
    if (options.strict) throw err;
    // Fallback to Express server below
  }
  try {
    const query = new URLSearchParams();
    if (params?.schoolId) query.append('schoolId', params.schoolId);
    else if (params?.schoolName) query.append('school', params.schoolName);
    if (params?.classId) query.append('classId', params.classId);
    else if (params?.className) query.append('className', params.className);
    if (params?.teacherId) query.append('teacherId', params.teacherId);

    const res = await fetch(`/api/assignments?${query.toString()}`, {
      headers: { ...getAuthHeadersFromStorage() },
      credentials: 'include',
    });
    if (res.ok) {
      const serverList: AssignmentItem[] = await res.json();
      if (Array.isArray(serverList)) {
        if (options.strict) {
          localStorage.setItem(STORAGE_KEYS.ASSIGNMENTS, JSON.stringify(serverList));
          notifyAssignmentsUpdated();
          return serverList;
        }
        const local = getAssignments();
        const map = new Map<string, AssignmentItem>();
        serverList.forEach((a) => map.set(a.id, a));
        local.forEach((a) => {
          if (!map.has(a.id)) map.set(a.id, a);
        });
        const merged = Array.from(map.values()).sort(
          (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        localStorage.setItem(STORAGE_KEYS.ASSIGNMENTS, JSON.stringify(merged));
        notifyAssignmentsUpdated();
        return serverList;
      }
    }
    if (options.strict) {
      const payload = await res.json().catch(() => null);
      throw new Error(payload?.error || `Máy chủ không tải được bài tập (HTTP ${res.status}).`);
    }
  } catch (err) {
    if (options.strict) throw err;
    console.warn('Could not fetch online assignments, using local cache:', err);
  }
  return getAssignments(params);
}

export function deleteAssignment(id: string): void {
  try {
    const all = getAssignments();
    const filtered = all.filter((a) => a.id !== id);
    localStorage.setItem(STORAGE_KEYS.ASSIGNMENTS, JSON.stringify(filtered));
    notifyAssignmentsUpdated();

    fetch(`/api/assignments/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: { ...getAuthHeadersFromStorage() },
      credentials: 'include',
    }).catch(() => {});

    if (isFirebaseVerifiedUserSignedIn()) {
      deleteAssignmentInFirestore(id).catch(() => {});
    }
  } catch (e) {
    console.error('Failed to delete assignment', e);
  }
}

export function getAssignmentById(id: string): AssignmentItem | null {
  const all = getAssignments();
  return all.find((a) => a.id === id) || null;
}

// ======================== QUẢN LÝ NỘP BÀI CÔ GIAO ========================

export function getAssignmentSubmissions(assignmentId?: string): AssignmentSubmission[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.ASSIGNMENT_SUBMISSIONS);
    const all: AssignmentSubmission[] = raw ? JSON.parse(raw) : [];
    if (assignmentId) {
      return all.filter((s) => s.assignmentId === assignmentId);
    }
    return all;
  } catch {
    return [];
  }
}

export async function fetchOnlineSubmissions(params?: {
  assignmentId?: string;
  studentId?: string;
  schoolId?: string;
  schoolName?: string;
  classId?: string;
  className?: string;
}): Promise<AssignmentSubmission[]> {
  const studentAuthUid = getCurrentStudentAuthUid();
  if (isFirebaseStudentSignedIn() && studentAuthUid) {
    try {
      const fsSubs = await fetchStudentSubmissionsFromFirestore(studentAuthUid);
      if (Array.isArray(fsSubs) && fsSubs.length > 0) {
        const local = getAssignmentSubmissions();
        const map = new Map<string, AssignmentSubmission>();
        fsSubs.forEach((s) => map.set(`${s.assignmentId}__${s.studentId}`, s));
        local.forEach((s) => {
          const key = `${s.assignmentId}__${s.studentId}`;
          if (!map.has(key)) map.set(key, s);
        });
        const merged = Array.from(map.values()).sort(
          (a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
        );
        localStorage.setItem(STORAGE_KEYS.ASSIGNMENT_SUBMISSIONS, JSON.stringify(merged));
        notifyAssignmentsUpdated();
        return fsSubs.filter((s) => {
          if (params?.assignmentId && s.assignmentId !== params.assignmentId) return false;
          if (params?.studentId && s.studentId !== params.studentId) return false;
          if (params?.schoolId && s.schoolId && s.schoolId !== params.schoolId) return false;
          if (params?.schoolName && s.schoolName !== params.schoolName) return false;
          if (params?.classId && s.classId && s.classId !== params.classId) return false;
          if (params?.className && s.className !== params.className) return false;
          return true;
        });
      }
      return getAssignmentSubmissions(params?.assignmentId).filter((s) => {
        if (params?.studentId && s.studentId !== params.studentId) return false;
        if (params?.schoolId && s.schoolId && s.schoolId !== params.schoolId) return false;
        if (params?.schoolName && s.schoolName !== params.schoolName) return false;
        if (params?.classId && s.classId && s.classId !== params.classId) return false;
        if (params?.className && s.className !== params.className) return false;
        return true;
      });
    } catch {
      // Fall back to local cache below
    }
  }
  const hasValidClassFilter = Boolean(
    params?.classId &&
      params?.schoolId &&
      /^[a-zA-Z0-9_-]+$/.test(params.classId) &&
      /^[a-zA-Z0-9_-]+$/.test(params.schoolId)
  );
  if (isFirebaseVerifiedUserSignedIn() && (isFirebaseSuperAdminSignedIn() || hasValidClassFilter)) {
    try {
      const classFilter =
        hasValidClassFilter && !isFirebaseSuperAdminSignedIn()
          ? { classId: params!.classId!, schoolId: params!.schoolId! }
          : undefined;
      const fsSubs = await fetchSubmissionsFromFirestore(classFilter);
      if (Array.isArray(fsSubs) && fsSubs.length > 0) {
        const local = getAssignmentSubmissions();
        const map = new Map<string, AssignmentSubmission>();
        fsSubs.forEach((s) => map.set(`${s.assignmentId}__${s.studentId}`, s));
        local.forEach((s) => {
          const key = `${s.assignmentId}__${s.studentId}`;
          if (!map.has(key)) map.set(key, s);
        });
        const merged = Array.from(map.values()).sort(
          (a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
        );
        localStorage.setItem(STORAGE_KEYS.ASSIGNMENT_SUBMISSIONS, JSON.stringify(merged));
        notifyAssignmentsUpdated();
        return fsSubs.filter((s) => {
          if (params?.assignmentId && s.assignmentId !== params.assignmentId) return false;
          if (params?.studentId && s.studentId !== params.studentId) return false;
          if (params?.schoolId && s.schoolId && s.schoolId !== params.schoolId) return false;
          if (params?.schoolName && s.schoolName !== params.schoolName) return false;
          if (params?.classId && s.classId && s.classId !== params.classId) return false;
          if (params?.className && s.className !== params.className) return false;
          return true;
        });
      }
    } catch {
      // Fallback to Express server below
    }
  }
  const authHeaders = getAuthHeadersFromStorage();
  if (!authHeaders.Authorization) {
    return getAssignmentSubmissions(params?.assignmentId).filter((s) => {
      if (params?.studentId && s.studentId !== params.studentId) return false;
      if (params?.schoolId && s.schoolId && s.schoolId !== params.schoolId) return false;
      if (params?.schoolName && s.schoolName !== params.schoolName) return false;
      if (params?.classId && s.classId && s.classId !== params.classId) return false;
      if (params?.className && s.className !== params.className) return false;
      return true;
    });
  }
  try {
    const query = new URLSearchParams();
    if (params?.assignmentId) query.append('assignmentId', params.assignmentId);
    if (params?.studentId) query.append('studentId', params.studentId);
    if (params?.schoolId) query.append('schoolId', params.schoolId);
    else if (params?.schoolName) query.append('school', params.schoolName);
    if (params?.classId) query.append('classId', params.classId);
    else if (params?.className) query.append('className', params.className);

    const res = await fetch(`/api/submissions?${query.toString()}`, {
      headers: { ...authHeaders },
      credentials: 'include',
    });
    if (res.ok) {
      const serverSubs: AssignmentSubmission[] = await res.json();
      if (Array.isArray(serverSubs)) {
        const local = getAssignmentSubmissions();
        const map = new Map<string, AssignmentSubmission>();
        serverSubs.forEach((s) => map.set(`${s.assignmentId}__${s.studentId}`, s));
        local.forEach((s) => {
          const key = `${s.assignmentId}__${s.studentId}`;
          if (!map.has(key)) map.set(key, s);
        });
        const merged = Array.from(map.values()).sort(
          (a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
        );
        localStorage.setItem(STORAGE_KEYS.ASSIGNMENT_SUBMISSIONS, JSON.stringify(merged));
        notifyAssignmentsUpdated();
        return serverSubs;
      }
    }
  } catch (err) {
    console.warn('Could not fetch online submissions, using local cache:', err);
  }
  return getAssignmentSubmissions(params?.assignmentId);
}

export function getStudentSubmissions(studentId: string): AssignmentSubmission[] {
  const all = getAssignmentSubmissions();
  return all.filter((s) => s.studentId === studentId);
}

export function isAssignmentCompletedByStudent(assignmentId: string, studentId: string): boolean {
  const all = getAssignmentSubmissions(assignmentId);
  return all.some((s) => s.studentId === studentId && s.isCompleted);
}

function isSameStudentRecord(
  rec: { studentId?: string; studentName?: string; className?: string; schoolName?: string },
  student: Pick<StudentProfile, 'id' | 'fullName' | 'className' | 'schoolName'>
): boolean {
  if (rec.studentId && student.id && rec.studentId === student.id) {
    return true;
  }
  const recName = normalizeVietnameseText(rec.studentName || '').toLowerCase();
  const stuName = normalizeVietnameseText(student.fullName || '').toLowerCase();
  if (!recName || !stuName || recName !== stuName) return false;

  const recClass = normalizeClassName(rec.className || '');
  const stuClass = normalizeClassName(student.className || '');
  if (recClass && stuClass && recClass !== stuClass) return false;

  const recSchool = normalizeVietnameseText(rec.schoolName || '').toLowerCase();
  const stuSchool = normalizeVietnameseText(student.schoolName || '').toLowerCase();
  if (recSchool && stuSchool && recSchool !== stuSchool) return false;

  return true;
}

export function getSubmissionForStudentAssignment(
  assignmentId: string,
  student: Pick<StudentProfile, 'id' | 'fullName' | 'className' | 'schoolName'> | null | undefined
): AssignmentSubmission | null {
  if (!student || !assignmentId) return null;
  const subs = getAssignmentSubmissions(assignmentId);
  const completedById = subs.find((s) => s.studentId === student.id && s.isCompleted);
  if (completedById) return completedById;
  const completedByProfile = subs.find((s) => s.isCompleted && isSameStudentRecord(s, student));
  if (completedByProfile) return completedByProfile;
  return (
    subs.find((s) => s.studentId === student.id) ||
    subs.find((s) => isSameStudentRecord(s, student)) ||
    null
  );
}

export function isAssignmentCompletedForStudent(
  assignmentId: string,
  student: Pick<StudentProfile, 'id' | 'fullName' | 'className' | 'schoolName'> | null | undefined
): boolean {
  if (!student || !assignmentId) return false;
  const sub = getSubmissionForStudentAssignment(assignmentId, student);
  if (sub && sub.isCompleted) return true;

  const results = getAllGameResults();
  return results.some(
    (r) =>
      r.mode === 'assignment' &&
      r.assignmentId === assignmentId &&
      r.isCompleted &&
      isSameStudentRecord(r, student)
  );
}

export function getPendingAssignmentsForStudent(
  student: StudentProfile | null | undefined
): AssignmentItem[] {
  if (!student) return [];
  const assigned = getAssignmentsForStudent({
    schoolId: student.schoolId,
    classId: student.classId,
    schoolName: student.schoolName,
    className: student.className,
  });
  return assigned.filter((a) => !isAssignmentCompletedForStudent(a.id, student));
}

export function getPendingAssignmentCountForStudent(
  student: StudentProfile | null | undefined
): number {
  return getPendingAssignmentsForStudent(student).length;
}

function cacheAssignmentSubmissionLocally(submission: AssignmentSubmission): AssignmentSubmission {
  const all = getAssignmentSubmissions();
  const existingIdx = all.findIndex(
    (s) => s.assignmentId === submission.assignmentId && s.studentId === submission.studentId
  );

  const incomingTime = new Date(submission.submittedAt || Date.now()).getTime();
  if (existingIdx >= 0) {
    const prev = all[existingIdx];
    if (
      prev.id === submission.id ||
      Math.abs(new Date(prev.submittedAt).getTime() - incomingTime) < 4000
    ) {
      return prev;
    }
  }

  const prevRecord = existingIdx >= 0 ? all[existingIdx] : undefined;
  const attemptNumber =
    submission.attemptNumber ?? (prevRecord ? (prevRecord.attemptNumber || 1) + 1 : 1);
  const isRetry = submission.isRetry ?? attemptNumber > 1;
  const safeTotal = Math.max(1, Number(submission.totalQuestions) || 5);
  const safeScore = Math.max(0, Math.min(safeTotal, Number(submission.score) || 0));
  const convertedScore10 =
    submission.convertedScore10 ?? Math.round((safeScore / safeTotal) * 10 * 10) / 10;

  const enriched: AssignmentSubmission = {
    ...submission,
    score: safeScore,
    totalQuestions: safeTotal,
    convertedScore10,
    attemptNumber,
    isRetry,
    firstAttemptScore:
      submission.firstAttemptScore ??
      (prevRecord ? (prevRecord.firstAttemptScore ?? prevRecord.score) : safeScore),
    firstAttemptTotalQuestions:
      submission.firstAttemptTotalQuestions ??
      (prevRecord ? (prevRecord.firstAttemptTotalQuestions ?? prevRecord.totalQuestions) : safeTotal),
  };

  if (existingIdx >= 0) {
    all[existingIdx] = enriched;
  } else {
    all.unshift(enriched);
  }
  localStorage.setItem(STORAGE_KEYS.ASSIGNMENT_SUBMISSIONS, JSON.stringify(all));
  notifyAssignmentsUpdated();
  return enriched;
}

export function submitAssignmentResult(submission: AssignmentSubmission): AssignmentSubmission {
  try {
    const enriched = cacheAssignmentSubmissionLocally(submission);

    // Also sync to server
    fetch(`/api/assignments/${submission.assignmentId}/submit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(enriched),
    }).catch(() => {});

    // Persist directly to Firestore (no Google Sign-In required for students; append-only create)
    saveSubmissionToFirestore(enriched, getSchools(), getClasses()).catch(() => {});

    return enriched;
  } catch (e) {
    console.error('Failed to save assignment submission', e);
    return submission;
  }
}

