import { TeacherAccount, UserRole, ClassEntity } from '../types';
import { getClasses } from './storage';
import { signInWithGooglePopup, signOutGoogle } from './firebaseAuth';
import {
  isFirebaseSuperAdminSignedIn,
  fetchTeachersFromFirestore,
  upsertTeacherInFirestore,
  deleteTeacherInFirestore,
} from './firestoreStore';

const STORAGE_KEYS = {
  CURRENT_TEACHER: 'ongvang_current_teacher',
  AUTH_TOKEN: 'ongvang_session_token',
  AUTH_METHOD: 'ongvang_auth_method',
  ALL_TEACHERS: 'ongvang_all_teachers',
  CLASSES: 'ongvang_classes',
};

export const AUTH_STATE_CHANGED_EVENT = 'ongvang:auth-state-changed';

function notifyAuthStateChanged(): void {
  if (typeof window !== 'undefined') {
    try {
      window.dispatchEvent(new CustomEvent(AUTH_STATE_CHANGED_EVENT));
    } catch {}
  }
}

export function getAuthToken(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
  } catch {
    return null;
  }
}

export function getAuthMethod(): 'password' | 'google' | null {
  try {
    const val = localStorage.getItem(STORAGE_KEYS.AUTH_METHOD);
    return val === 'google' ? 'google' : val === 'password' ? 'password' : null;
  } catch {
    return null;
  }
}

export function getAuthHeaders(): Record<string, string> {
  const token = getAuthToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

function setSessionState(token: string, teacher: TeacherAccount, authMethod: 'password' | 'google'): void {
  const cleanTeacher: TeacherAccount = {
    ...teacher,
    password: undefined,
    passwordHash: undefined,
    activationTokenHash: undefined,
  };
  localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, token);
  localStorage.setItem(STORAGE_KEYS.AUTH_METHOD, authMethod);
  localStorage.setItem(STORAGE_KEYS.CURRENT_TEACHER, JSON.stringify(cleanTeacher));
  notifyAuthStateChanged();
}

function clearSessionState(): void {
  localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
  localStorage.removeItem(STORAGE_KEYS.AUTH_METHOD);
  localStorage.removeItem(STORAGE_KEYS.CURRENT_TEACHER);
  notifyAuthStateChanged();
}

function isRemovedDemoAccount(acc: Partial<TeacherAccount>): boolean {
  const id = String(acc.id || '').trim();
  const username = String(acc.username || '').trim().toLowerCase();
  const email = String(acc.email || '').trim().toLowerCase();

  if (
    id === 'admin-tdn' ||
    username === 'admin.trandainghia' ||
    id === 'admin-super' ||
    username === 'admin.tong' ||
    email === 'admin@ongvang.edu.vn'
  ) {
    return true;
  }

  // Only remove the legacy Kim Đồng demo seed account, never a real teacher named Lan at Trần Đại Nghĩa
  if (id === 'gv-lan' && (acc.schoolId === 'sch-kd-01' || acc.schoolName?.includes('Kim Đồng'))) {
    return true;
  }
  if (acc.schoolId === 'sch-kd-01' || acc.schoolName?.includes('Kim Đồng')) {
    return true;
  }
  return false;
}

/**
 * Lấy danh sách giáo viên đã đồng bộ ở bộ nhớ cục bộ (không tự nâng quyền, không lưu mật khẩu)
 */
export function getTeacherAccounts(): TeacherAccount[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.ALL_TEACHERS);
    if (!raw) return [];
    let accounts: TeacherAccount[] = JSON.parse(raw);
    if (!Array.isArray(accounts)) return [];

    const filtered = accounts
      .filter((acc) => !isRemovedDemoAccount(acc))
      .map((acc) => ({
        ...acc,
        password: undefined,
        passwordHash: undefined,
        activationTokenHash: undefined,
      }));

    if (filtered.length !== accounts.length) {
      localStorage.setItem(STORAGE_KEYS.ALL_TEACHERS, JSON.stringify(filtered));
    }
    return filtered;
  } catch {
    return [];
  }
}

/**
 * Lưu / cập nhật danh sách giáo viên cục bộ sau khi máy chủ xác nhận
 */
export function replaceTeacherAccountsCache(accounts: TeacherAccount[]): void {
  try {
    const sanitized = accounts
      .filter((acc) => !isRemovedDemoAccount(acc))
      .map((acc) => ({
        ...acc,
        password: undefined,
        passwordHash: undefined,
        activationTokenHash: undefined,
      }));
    localStorage.setItem(STORAGE_KEYS.ALL_TEACHERS, JSON.stringify(sanitized));
  } catch (e) {
    console.error('Failed to update teacher cache', e);
  }
}

export function saveTeacherAccount(account: TeacherAccount): void {
  try {
    const all = getTeacherAccounts();
    const sanitized: TeacherAccount = {
      ...account,
      password: undefined,
      passwordHash: undefined,
      activationTokenHash: undefined,
    };
    const idx = all.findIndex((t) => t.id === sanitized.id || t.username === sanitized.username);
    if (idx >= 0) {
      all[idx] = { ...all[idx], ...sanitized };
    } else {
      all.push(sanitized);
    }
    localStorage.setItem(STORAGE_KEYS.ALL_TEACHERS, JSON.stringify(all));

    const current = getCurrentTeacher();
    if (current && (current.id === sanitized.id || current.username === sanitized.username)) {
      localStorage.setItem(STORAGE_KEYS.CURRENT_TEACHER, JSON.stringify({ ...current, ...sanitized }));
    }
  } catch (e) {
    console.error('Failed to save teacher account', e);
  }
}

/**
 * Lấy thông tin phiên giáo viên hiện tại (chỉ hợp lệ khi có token phiên máy chủ)
 */
export function getCurrentTeacher(): TeacherAccount | null {
  try {
    const token = getAuthToken();
    const raw = localStorage.getItem(STORAGE_KEYS.CURRENT_TEACHER);
    if (!token || !raw) return null;

    const teacher: TeacherAccount = JSON.parse(raw);
    if (isRemovedDemoAccount(teacher) || teacher.status === 'inactive') {
      clearSessionState();
      return null;
    }

    return teacher;
  } catch {
    return null;
  }
}

/**
 * Kiểm tra & làm mới phiên đăng nhập thực tế với máy chủ (/api/auth/me)
 */
export async function refreshTeacherSession(): Promise<{
  authenticated: boolean;
  authMethod: 'password' | 'google' | null;
  teacher: TeacherAccount | null;
}> {
  const token = getAuthToken();
  if (!token) {
    return { authenticated: false, authMethod: null, teacher: null };
  }

  try {
    const res = await fetch('/api/auth/me', {
      method: 'GET',
      headers: {
        ...getAuthHeaders(),
      },
      credentials: 'include',
    });

    if (res.status === 401 || res.status === 403) {
      clearSessionState();
      return { authenticated: false, authMethod: null, teacher: null };
    }

    if (!res.ok) {
      return { authenticated: Boolean(getCurrentTeacher()), authMethod: getAuthMethod(), teacher: getCurrentTeacher() };
    }

    const data = await res.json();
    if (data?.authenticated && data?.teacher) {
      const method: 'password' | 'google' = data.authMethod === 'google' ? 'google' : 'password';
      setSessionState(token, data.teacher, method);
      return { authenticated: true, authMethod: method, teacher: data.teacher };
    }

    clearSessionState();
    return { authenticated: false, authMethod: null, teacher: null };
  } catch {
    const cached = getCurrentTeacher();
    return { authenticated: Boolean(cached), authMethod: getAuthMethod(), teacher: cached };
  }
}

/**
 * Đăng nhập giáo viên qua Backend API (/api/auth/login)
 */
export async function loginTeacherWithServer(
  username: string,
  pass: string
): Promise<{ success: boolean; teacher?: TeacherAccount; error?: string }> {
  const cleanUsername = username.trim();
  const cleanPass = pass.trim();
  if (!cleanUsername || !cleanPass) {
    return { success: false, error: 'Vui lòng nhập đầy đủ tên đăng nhập và mật khẩu.' };
  }

  try {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ username: cleanUsername, password: cleanPass }),
    });
    const data = await res.json().catch(() => null);

    if (!res.ok || !data?.token || !data?.teacher) {
      return {
        success: false,
        error: data?.error || 'Tên đăng nhập hoặc mật khẩu / mã kích hoạt không chính xác.',
      };
    }

    setSessionState(data.token, data.teacher, 'password');
    saveTeacherAccount(data.teacher);
    return { success: true, teacher: data.teacher };
  } catch {
    return {
      success: false,
      error: 'Không thể kết nối máy chủ xác thực. Vui lòng thử lại.',
    };
  }
}

/**
 * Đăng nhập / Khôi phục tài khoản qua Google OAuth (xác thực ID token trên máy chủ)
 */
export async function loginWithGoogleOAuth(): Promise<{
  success: boolean;
  teacher?: TeacherAccount;
  error?: string;
}> {
  try {
    const googleResult = await signInWithGooglePopup();
    const res = await fetch('/api/auth/google', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ idToken: googleResult.idToken }),
    });

    const data = await res.json().catch(() => null);
    if (!res.ok || !data?.token || !data?.teacher) {
      await signOutGoogle();
      return {
        success: false,
        error: data?.error || 'Tài khoản Google chưa được cấp quyền trên hệ thống.',
      };
    }

    setSessionState(data.token, data.teacher, 'google');
    saveTeacherAccount(data.teacher);
    return { success: true, teacher: data.teacher };
  } catch (err: any) {
    return {
      success: false,
      error: err?.message || 'Đăng nhập Google không thành công.',
    };
  }
}

/**
 * Đăng xuất an toàn phía máy chủ và xóa phiên cục bộ
 */
export async function logoutTeacherFromServer(): Promise<void> {
  const token = getAuthToken();
  try {
    if (token) {
      await fetch('/api/auth/logout', {
        method: 'POST',
        headers: {
          ...getAuthHeaders(),
        },
        credentials: 'include',
      });
    }
  } catch {
    // Ignore network errors during logout
  }
  await signOutGoogle();
  clearSessionState();
}

export function logoutTeacher(): void {
  void logoutTeacherFromServer();
}

/**
 * Đổi hoặc đặt lại mật khẩu đăng nhập trên máy chủ (yêu cầu mật khẩu hiện tại hoặc phiên Google chính chủ)
 */
export async function changeTeacherPasswordOnServer(params: {
  currentPassword?: string;
  newPassword: string;
}): Promise<{ success: boolean; message?: string; error?: string; teacher?: TeacherAccount }> {
  try {
    const res = await fetch('/api/auth/change-password', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeaders(),
      },
      credentials: 'include',
      body: JSON.stringify(params),
    });
    const data = await res.json().catch(() => null);
    if (!res.ok || !data?.success) {
      return {
        success: false,
        error: data?.error || 'Không thể cập nhật mật khẩu.',
      };
    }
    if (data.teacher) {
      saveTeacherAccount(data.teacher);
    }
    return {
      success: true,
      message: data.message || 'Đã cập nhật mật khẩu thành công!',
      teacher: data.teacher,
    };
  } catch {
    return {
      success: false,
      error: 'Không thể kết nối máy chủ để cập nhật mật khẩu.',
    };
  }
}

/**
 * Lấy danh sách giáo viên từ máy chủ (có kiểm tra xác thực RBAC)
 */
export async function fetchOnlineTeachers(schoolId?: string): Promise<TeacherAccount[]> {
  if (isFirebaseSuperAdminSignedIn()) {
    try {
      const fsTeachers = await fetchTeachersFromFirestore();
      if (Array.isArray(fsTeachers) && fsTeachers.length > 0) {
        const filtered = schoolId
          ? fsTeachers.filter((t) => t.schoolId === schoolId || t.role === 'quan_tri_chinh')
          : fsTeachers;
        replaceTeacherAccountsCache(fsTeachers);
        return filtered;
      }
    } catch {
      // Fallback to Express server below
    }
  }
  try {
    const qs = schoolId ? `?schoolId=${encodeURIComponent(schoolId)}` : '';
    const res = await fetch(`/api/teachers${qs}`, {
      headers: {
        ...getAuthHeaders(),
      },
      credentials: 'include',
    });
    if (!res.ok) return getTeacherAccounts();
    const list: TeacherAccount[] = await res.json();
    if (Array.isArray(list)) {
      return list;
    }
  } catch {
    // Ignore and return cached
  }
  return getTeacherAccounts();
}

/**
 * Tìm các tài khoản giáo viên thực tế còn lưu cục bộ chưa có trên máy chủ (ví dụ trước khi lưu đĩa)
 */
export function findUnsyncedLocalTeachers(serverTeachers: TeacherAccount[]): TeacherAccount[] {
  const local = getTeacherAccounts();
  return local.filter((lt) => {
    if (
      isRemovedDemoAccount(lt) ||
      lt.id === 'gv-dao' ||
      lt.username.toLowerCase() === 'giaovien.dao'
    ) {
      return false;
    }
    const ltEmail = lt.email?.trim().toLowerCase();
    const existsOnServer = serverTeachers.some(
      (st) =>
        st.id === lt.id ||
        st.username.toLowerCase() === lt.username.toLowerCase() ||
        (ltEmail && st.email?.trim().toLowerCase() === ltEmail)
    );
    return !existsOnServer;
  });
}

export async function syncLocalTeachersToServer(
  teachersToSync: TeacherAccount[]
): Promise<{ success: boolean; syncedCount: number; teachers?: TeacherAccount[]; error?: string }> {
  try {
    const res = await fetch('/api/teachers/sync', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeaders(),
      },
      credentials: 'include',
      body: JSON.stringify({ teachers: teachersToSync }),
    });
    const data = await res.json().catch(() => null);
    if (!res.ok || !data?.success) {
      return { success: false, syncedCount: 0, error: data?.error || 'Không thể đồng bộ giáo viên.' };
    }
    if (Array.isArray(data.teachers)) {
      replaceTeacherAccountsCache(data.teachers);
      if (isFirebaseSuperAdminSignedIn()) {
        Promise.allSettled(
          (data.teachers as TeacherAccount[]).map((t) =>
            upsertTeacherInFirestore(t, { preserveExistingInactive: true })
          )
        ).catch(() => {});
      }
    }
    return {
      success: true,
      syncedCount: Number(data.syncedCount) || 0,
      teachers: data.teachers,
    };
  } catch {
    return { success: false, syncedCount: 0, error: 'Lỗi kết nối máy chủ khi đồng bộ giáo viên.' };
  }
}

/**
 * Chuyển trạng thái tài khoản giáo viên (Vô hiệu hóa mềm / Kích hoạt lại) — chỉ Quản trị viên chính
 */
export async function setTeacherAccountStatusOnServer(
  teacherId: string,
  status: 'active' | 'inactive',
  teacherSnapshot?: TeacherAccount
): Promise<{ success: boolean; message?: string; teacher?: TeacherAccount; error?: string }> {
  try {
    const safeSnapshot =
      status === 'inactive' && teacherSnapshot
        ? {
            id: teacherSnapshot.id,
            username: teacherSnapshot.username,
            fullName: teacherSnapshot.fullName,
            role: teacherSnapshot.role,
            schoolId: teacherSnapshot.schoolId,
            schoolName: teacherSnapshot.schoolName,
            assignedClasses: teacherSnapshot.assignedClasses,
            assignedClassIds: teacherSnapshot.assignedClassIds,
            email: teacherSnapshot.email,
            createdAt: teacherSnapshot.createdAt,
          }
        : undefined;

    const res = await fetch(`/api/teachers/${encodeURIComponent(teacherId)}/status`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeaders(),
      },
      credentials: 'include',
      body: JSON.stringify({ status, teacherSnapshot: safeSnapshot }),
    });
    const data = await res.json().catch(() => null);
    if (!res.ok || !data?.success) {
      return {
        success: false,
        error: data?.error || 'Không thể cập nhật trạng thái tài khoản giáo viên.',
      };
    }
    if (data.teacher) {
      saveTeacherAccount(data.teacher);
      if (isFirebaseSuperAdminSignedIn()) {
        await upsertTeacherInFirestore(data.teacher, {
          preserveExistingInactive: status !== 'active',
        }).catch(() => {});
      }
    }
    return {
      success: true,
      message: data.message,
      teacher: data.teacher,
    };
  } catch {
    return {
      success: false,
      error: 'Không thể kết nối máy chủ để cập nhật trạng thái tài khoản.',
    };
  }
}

/**
 * Xóa vĩnh viễn tài khoản giáo viên khỏi bộ nhớ đệm cục bộ (chỉ gọi sau khi máy chủ xác nhận xóa)
 */
export function deleteTeacherAccount(teacherIdOrUsername: string): { success: boolean; message: string; error?: string } {
  try {
    const cleanId = teacherIdOrUsername.trim().toLowerCase();
    const all = getTeacherAccounts();
    const target = all.find(
      (t) => t.id === teacherIdOrUsername || t.username.toLowerCase() === cleanId
    );

    if (
      target &&
      (target.id === 'gv-dao' ||
        target.username.toLowerCase() === 'giaovien.dao' ||
        target.email?.toLowerCase() === 'vothihongdao1996@gmail.com')
    ) {
      return {
        success: false,
        message: 'Quyền bị từ chối: Tuyệt đối không thể xóa tài khoản Quản trị viên chính Cô Võ Thị Hồng Đào.',
        error: 'Quyền bị từ chối: Tuyệt đối không thể xóa tài khoản Quản trị viên chính Cô Võ Thị Hồng Đào.',
      };
    }

    const targetId = target ? target.id : teacherIdOrUsername;
    const targetUser = target ? target.username : cleanId;

    const rawClasses = localStorage.getItem(STORAGE_KEYS.CLASSES);
    if (rawClasses) {
      let classes: ClassEntity[] = JSON.parse(rawClasses);
      classes = classes.map((c) =>
        c.teacherIds && c.teacherIds.includes(targetId)
          ? { ...c, teacherIds: c.teacherIds.filter((tid) => tid !== targetId) }
          : c
      );
      localStorage.setItem(STORAGE_KEYS.CLASSES, JSON.stringify(classes));
    }

    const updatedTeachers = all.filter(
      (t) => t.id !== targetId && t.username.toLowerCase() !== targetUser.toLowerCase()
    );
    localStorage.setItem(STORAGE_KEYS.ALL_TEACHERS, JSON.stringify(updatedTeachers));

    if (isFirebaseSuperAdminSignedIn()) {
      deleteTeacherInFirestore(targetId).catch(() => {});
    }

    return {
      success: true,
      message: `Đã xóa tài khoản khỏi bộ nhớ cục bộ.`,
    };
  } catch (err: any) {
    return {
      success: false,
      message: err.message || 'Lỗi khi xóa tài khoản giáo viên.',
      error: err.message || 'Lỗi khi xóa tài khoản giáo viên.',
    };
  }
}

/**
 * Lấy danh sách thực thể Lớp học được phân quyền cho giáo viên
 */
export function getAuthorizedClassEntities(
  teacher: TeacherAccount | null,
  targetSchoolId?: string
): ClassEntity[] {
  if (!teacher) return [];

  const allClasses = getClasses();

  if (teacher.role === 'quan_tri_chinh') {
    if (targetSchoolId) {
      return allClasses.filter((c) => c.schoolId === targetSchoolId);
    }
    return allClasses;
  }

  if (teacher.role === 'quan_tri_truong') {
    const schoolId = teacher.schoolId;
    if (schoolId) {
      return allClasses.filter((c) => c.schoolId === schoolId);
    }
    return allClasses.filter(
      (c) => c.schoolName.trim().toLowerCase() === teacher.schoolName.trim().toLowerCase()
    );
  }

  return allClasses.filter((c) => {
    if (c.teacherIds && c.teacherIds.includes(teacher.id)) return true;
    if (teacher.assignedClassIds && teacher.assignedClassIds.includes(c.id)) return true;

    const schoolMatches = teacher.schoolId
      ? c.schoolId === teacher.schoolId
      : c.schoolName.trim().toLowerCase() === teacher.schoolName.trim().toLowerCase();

    const nameMatches = teacher.assignedClasses?.some(
      (assignedName) => assignedName.trim().toLowerCase() === c.name.trim().toLowerCase()
    );

    return schoolMatches && nameMatches;
  });
}

export function getAuthorizedClassesForTeacher(
  teacher: TeacherAccount | null,
  targetSchoolId?: string
): string[] {
  const entities = getAuthorizedClassEntities(teacher, targetSchoolId);
  return entities.map((c) => c.name);
}

export function isAuthorizedForClass(
  teacher: TeacherAccount | null,
  schoolNameOrId: string,
  classNameOrId: string
): boolean {
  if (!teacher) return false;
  if (teacher.role === 'quan_tri_chinh') return true;

  const entities = getAuthorizedClassEntities(teacher);
  return entities.some(
    (c) =>
      (c.id === classNameOrId || c.name.toLowerCase() === classNameOrId.toLowerCase()) &&
      (c.schoolId === schoolNameOrId || c.schoolName.toLowerCase() === schoolNameOrId.toLowerCase())
  );
}

/**
 * Xác thực hoặc cập nhật Passkey tác giả qua Backend API (bắt buộc phiên xác thực máy chủ)
 */
export async function elevateAuthorToSuperAdmin(
  teacher: TeacherAccount,
  passkey: string,
  newPasskey?: string
): Promise<{ success: boolean; message: string; updatedTeacher?: TeacherAccount }> {
  const cleanKey = passkey.trim();
  const cleanNewKey = (newPasskey || '').trim();

  if (!cleanKey && !cleanNewKey) {
    return {
      success: false,
      message: 'Vui lòng nhập Passkey hiện có hoặc Passkey mới cần thiết lập.',
    };
  }

  try {
    const response = await fetch('/api/auth/elevate-super-admin', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeaders(),
      },
      credentials: 'include',
      body: JSON.stringify({
        authorPasskey: cleanKey || undefined,
        newPasskey: cleanNewKey || undefined,
      }),
    });

    const data = await response.json().catch(() => null);
    if (!response.ok || !data?.success) {
      return {
        success: false,
        message: data?.error || 'Mã xác thực tác giả không chính xác.',
      };
    }

    const updated: TeacherAccount = data.teacher || { ...teacher, role: 'quan_tri_chinh' };
    if (data.token) {
      setSessionState(data.token, updated, getAuthMethod() || 'password');
    } else {
      saveTeacherAccount(updated);
    }

    return {
      success: true,
      message: data.message || 'Xác thực Passkey tác giả thành công!',
      updatedTeacher: updated,
    };
  } catch {
    return {
      success: false,
      message: 'Không thể kết nối máy chủ để xác thực Passkey.',
    };
  }
}

/**
 * Xác minh chủ sở hữu thông qua phiên Google OAuth đã xác thực trên máy chủ
 */
export async function verifyOwnerWithGoogleSession(): Promise<{
  success: boolean;
  message: string;
  updatedTeacher?: TeacherAccount;
}> {
  try {
    const response = await fetch('/api/auth/verify-owner', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeaders(),
      },
      credentials: 'include',
    });

    const data = await response.json().catch(() => null);
    if (!response.ok || !data?.success) {
      return {
        success: false,
        message: data?.error || 'Vui lòng đăng nhập bằng tài khoản Google chính chủ để xác minh.',
      };
    }

    if (data.teacher) {
      saveTeacherAccount(data.teacher);
    }
    return {
      success: true,
      message: data.message || 'Phiên đăng nhập Google chính chủ hợp lệ.',
      updatedTeacher: data.teacher,
    };
  } catch {
    return {
      success: false,
      message: 'Không thể kết nối máy chủ để xác minh chủ sở hữu.',
    };
  }
}
