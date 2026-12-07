import { initializeApp, getApps, getApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  User,
} from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);

const SCOPES = [
  'https://www.googleapis.com/auth/userinfo.email',
  'https://www.googleapis.com/auth/userinfo.profile',
];

function createGoogleProvider(): GoogleAuthProvider {
  const provider = new GoogleAuthProvider();
  SCOPES.forEach((scope) => provider.addScope(scope));
  provider.setCustomParameters({
    prompt: 'select_account',
  });
  return provider;
}

// Keep Google OAuth access token strictly in memory (never in localStorage/sessionStorage)
let cachedGoogleAccessToken: string | null = null;

export interface GooglePopupAuthResult {
  idToken: string;
  user: User;
  email: string;
  displayName: string;
}

export function getGoogleOAuthConfigSummary() {
  return {
    configured: Boolean(firebaseConfig?.apiKey && firebaseConfig?.projectId && firebaseConfig?.authDomain),
    projectId: firebaseConfig?.projectId || '',
    authDomain: firebaseConfig?.authDomain || '',
  };
}

export async function signInWithGooglePopup(): Promise<GooglePopupAuthResult> {
  const provider = createGoogleProvider();
  try {
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    cachedGoogleAccessToken = credential?.accessToken || null;

    const idToken = await result.user.getIdToken(true);
    const email = (result.user.email || '').trim().toLowerCase();

    if (!idToken || !email) {
      throw new Error('Không nhận được thông tin xác thực email từ Google.');
    }

    return {
      idToken,
      user: result.user,
      email,
      displayName: result.user.displayName || email,
    };
  } catch (err: any) {
    const code = err?.code || '';
    if (code === 'auth/popup-blocked') {
      throw new Error(
        'Trình duyệt đang chặn cửa sổ đăng nhập Google (popup). Vui lòng cho phép mở popup rồi bấm thử lại.'
      );
    }
    if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
      throw new Error('Cửa sổ đăng nhập Google đã được đóng trước khi hoàn tất.');
    }
    if (code === 'auth/unauthorized-domain') {
      const currentHost = typeof window !== 'undefined' ? window.location.hostname : '';
      throw new Error(
        `Tên miền hiện tại (${currentHost}) chưa được thêm vào Authorized Domains trong Firebase Authentication của dự án ${firebaseConfig.projectId}.`
      );
    }
    if (code === 'auth/network-request-failed') {
      throw new Error('Không thể kết nối tới dịch vụ xác thực Google. Vui lòng kiểm tra mạng.');
    }
    throw new Error(err?.message || 'Đăng nhập Google chưa thành công.');
  }
}

export async function signOutGoogle(): Promise<void> {
  cachedGoogleAccessToken = null;
  try {
    await signOut(auth);
  } catch {
    // Ignore client Firebase signOut errors during logout cleanup
  }
}

export function getMemoryGoogleAccessToken(): string | null {
  return cachedGoogleAccessToken;
}

// ==================== STUDENT ID + 6-DIGIT PIN AUTH (FIREBASE EMAIL/PASSWORD) ====================

const STUDENT_EMAIL_DOMAIN = '@hs.ongvang.local';
const STUDENT_EMAIL_REGEX = /^stu-[a-z0-9_-]+@hs\.ongvang\.local$/;
const PIN_GUARD_STORAGE_KEY = 'ongvang_pin_guard_v1';

const TRIVIAL_PINS = new Set([
  '000000',
  '111111',
  '222222',
  '333333',
  '444444',
  '555555',
  '666666',
  '777777',
  '888888',
  '999999',
  '123456',
  '654321',
  '012345',
  '543210',
  '121212',
  '112233',
  '123123',
]);

export function normalizeStudentCode(raw: string): string {
  return String(raw || '')
    .trim()
    .replace(/\s+/g, '')
    .toUpperCase()
    .slice(0, 40);
}

export function isValidStudentCodeFormat(raw: string): boolean {
  const normalized = normalizeStudentCode(raw);
  return /^[A-Z0-9_-]{3,40}$/.test(normalized);
}

export function generateStableStudentCode(): string {
  const chars = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'; // Avoid confusing 0/O/1/I
  let suffix = '';
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    const bytes = new Uint8Array(6);
    crypto.getRandomValues(bytes);
    for (let i = 0; i < 6; i++) {
      suffix += chars[bytes[i] % chars.length];
    }
  } else {
    for (let i = 0; i < 6; i++) {
      suffix += chars[Math.floor(Math.random() * chars.length)];
    }
  }
  return `HS-${suffix}`;
}

export function buildStudentSyntheticEmail(studentId: string): string {
  const normalized = normalizeStudentCode(studentId);
  if (!isValidStudentCodeFormat(normalized)) {
    throw new Error('Mã học sinh không hợp lệ (chỉ gồm chữ cái không dấu, chữ số, dấu gạch ngang).');
  }
  return `stu-${normalized.toLowerCase()}${STUDENT_EMAIL_DOMAIN}`;
}

export function validateStudentPin(pin: string, strictForCreation = true): { valid: boolean; reason?: string } {
  const clean = String(pin || '').trim();
  if (!/^\d{6}$/.test(clean)) {
    return { valid: false, reason: 'Mã PIN phải gồm đúng 6 chữ số (ví dụ: 240819).' };
  }
  if (strictForCreation) {
    if (TRIVIAL_PINS.has(clean) || /^(\d)\1{5}$/.test(clean)) {
      return {
        valid: false,
        reason: 'Mã PIN quá đơn giản (như 000000, 111111, 123456). Phụ huynh hãy chọn 6 số dễ nhớ hơn như ngày tháng sinh của bé.',
      };
    }
  }
  return { valid: true };
}

/**
 * Derives a high-entropy internal credential from (studentId, pin6) using PBKDF2-SHA256 in browser memory.
 * Never persists the PIN or the derived password anywhere in storage or logs.
 */
async function deriveInternalStudentCredential(studentId: string, pin6: string): Promise<string> {
  const normalizedCode = normalizeStudentCode(studentId).toLowerCase();
  const encoder = new TextEncoder();
  const salt = encoder.encode(`ongvang-g1-pin-v1::${firebaseConfig.projectId}::${normalizedCode}`);
  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    encoder.encode(`${normalizedCode}::${pin6}`),
    { name: 'PBKDF2' },
    false,
    ['deriveBits']
  );
  const derivedBits = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt,
      iterations: 120000,
      hash: 'SHA-256',
    },
    keyMaterial,
    256
  );
  const bytes = new Uint8Array(derivedBits);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  const b64url = btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
  return `Ov1!${b64url}`;
}

interface PinLockState {
  failedCount: number;
  lockedUntilMs: number;
  lastAttemptMs: number;
}

function readPinGuardMap(): Record<string, PinLockState> {
  try {
    if (typeof localStorage === 'undefined') return {};
    const raw = localStorage.getItem(PIN_GUARD_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function writePinGuardMap(map: Record<string, PinLockState>): void {
  try {
    if (typeof localStorage === 'undefined') return;
    // Keep map compact (max 30 recent student codes, metadata only, zero PINs)
    const entries = Object.entries(map)
      .sort((a, b) => (b[1]?.lastAttemptMs || 0) - (a[1]?.lastAttemptMs || 0))
      .slice(0, 30);
    localStorage.setItem(PIN_GUARD_STORAGE_KEY, JSON.stringify(Object.fromEntries(entries)));
  } catch {}
}

export function getStudentPinLockoutStatus(studentId: string): {
  locked: boolean;
  remainingSeconds: number;
  failedCount: number;
} {
  const key = normalizeStudentCode(studentId);
  if (!key) return { locked: false, remainingSeconds: 0, failedCount: 0 };
  const map = readPinGuardMap();
  const entry = map[key];
  if (!entry) return { locked: false, remainingSeconds: 0, failedCount: 0 };
  const now = Date.now();
  if (entry.lockedUntilMs > now) {
    return {
      locked: true,
      remainingSeconds: Math.ceil((entry.lockedUntilMs - now) / 1000),
      failedCount: entry.failedCount,
    };
  }
  return { locked: false, remainingSeconds: 0, failedCount: entry.failedCount };
}

function recordFailedStudentPinAttempt(studentId: string): { lockedSeconds: number; failedCount: number } {
  const key = normalizeStudentCode(studentId);
  const map = readPinGuardMap();
  const now = Date.now();
  const prev = map[key];
  // Reset counter if last attempt was > 30 minutes ago
  const baseCount = prev && now - prev.lastAttemptMs < 30 * 60 * 1000 ? prev.failedCount : 0;
  const failedCount = baseCount + 1;
  let lockedSeconds = 0;
  if (failedCount >= 8) {
    lockedSeconds = 300; // 5 minutes
  } else if (failedCount >= 5) {
    lockedSeconds = 60; // 1 minute
  }
  map[key] = {
    failedCount,
    lockedUntilMs: lockedSeconds > 0 ? now + lockedSeconds * 1000 : 0,
    lastAttemptMs: now,
  };
  writePinGuardMap(map);
  return { lockedSeconds, failedCount };
}

function clearStudentPinAttempts(studentId: string): void {
  const key = normalizeStudentCode(studentId);
  if (!key) return;
  const map = readPinGuardMap();
  if (map[key]) {
    delete map[key];
    writePinGuardMap(map);
  }
}

export function isStudentFirebaseUser(user: User | null | undefined): boolean {
  if (!user || !user.email) return false;
  return !user.emailVerified && STUDENT_EMAIL_REGEX.test(user.email.trim().toLowerCase());
}

export function isFirebaseStudentSignedIn(): boolean {
  return isStudentFirebaseUser(auth.currentUser);
}

export function getCurrentStudentAuthUid(): string | null {
  return isStudentFirebaseUser(auth.currentUser) && auth.currentUser ? auth.currentUser.uid : null;
}

export function subscribeStudentAuthState(callback: (user: User | null) => void): () => void {
  return onAuthStateChanged(auth, (user) => {
    callback(isStudentFirebaseUser(user) ? user : null);
  });
}

export async function signOutStudentAuth(): Promise<void> {
  if (isStudentFirebaseUser(auth.currentUser)) {
    try {
      await signOut(auth);
    } catch {
      // Ignore cleanup errors
    }
  }
}

export interface StudentPinAuthResult {
  uid: string;
  studentId: string;
  user: User;
}

function formatStudentAuthError(err: any, mode: 'register' | 'login', studentId?: string): Error {
  const code = err?.code || '';
  if (code === 'auth/operation-not-allowed') {
    return new Error(
      'Cổng đăng nhập Mã học sinh + PIN cần giáo viên bật mục "Email/Password" trong Firebase Console (Authentication → Sign-in method → Email/Password → Enable). Hiện tại chưa được bật trên dự án Firebase.'
    );
  }
  if (code === 'auth/too-many-requests') {
    return new Error(
      'Bạn đã thử đăng nhập quá nhiều lần liên tiếp. Vui lòng chờ vài phút rồi thử lại để bảo vệ hồ sơ của bé.'
    );
  }
  if (code === 'auth/network-request-failed') {
    return new Error('Không có kết nối mạng để xác thực hồ sơ. Vui lòng kiểm tra Wi-Fi/4G rồi thử lại.');
  }
  if (mode === 'register' && code === 'auth/email-already-in-use') {
    return new Error(
      `Mã học sinh ${studentId || ''} đã được đăng ký trước đó. Nếu bé đã có hồ sơ, hãy chuyển sang tab "Đăng nhập hồ sơ đã có".`
    );
  }
  if (
    mode === 'login' &&
    (code === 'auth/invalid-credential' ||
      code === 'auth/wrong-password' ||
      code === 'auth/user-not-found' ||
      code === 'auth/invalid-login-credentials')
  ) {
    return new Error('Mã học sinh hoặc mã PIN 6 chữ số chưa đúng. Phụ huynh kiểm tra lại giúp bé nhé.');
  }
  return new Error(err?.message || 'Chưa thể xác thực hồ sơ học sinh. Vui lòng thử lại.');
}

/**
 * Registers a new student identity in Firebase Auth (Email/Password) using Student ID + 6-digit PIN.
 */
export async function registerStudentWithPin(studentId: string, pin6: string): Promise<StudentPinAuthResult> {
  const normalizedCode = normalizeStudentCode(studentId);
  if (!isValidStudentCodeFormat(normalizedCode)) {
    throw new Error('Mã học sinh không hợp lệ.');
  }
  const pinCheck = validateStudentPin(pin6, true);
  if (!pinCheck.valid) {
    throw new Error(pinCheck.reason || 'Mã PIN không hợp lệ.');
  }

  const email = buildStudentSyntheticEmail(normalizedCode);
  const credential = await deriveInternalStudentCredential(normalizedCode, pin6);
  try {
    const res = await createUserWithEmailAndPassword(auth, email, credential);
    clearStudentPinAttempts(normalizedCode);
    return {
      uid: res.user.uid,
      studentId: normalizedCode,
      user: res.user,
    };
  } catch (err: any) {
    throw formatStudentAuthError(err, 'register', normalizedCode);
  }
}

/**
 * Signs in an existing student using Student ID + 6-digit PIN with brute-force lockout protection.
 */
export async function signInStudentWithPin(studentId: string, pin6: string): Promise<StudentPinAuthResult> {
  const normalizedCode = normalizeStudentCode(studentId);
  if (!isValidStudentCodeFormat(normalizedCode)) {
    throw new Error('Tên đăng nhập không đúng định dạng (ví dụ: 01-NGUYEN-MINH-AN).');
  }

  const lock = getStudentPinLockoutStatus(normalizedCode);
  if (lock.locked) {
    throw new Error(
      `Mã học sinh này đang tạm khóa do nhập sai mã PIN nhiều lần. Vui lòng thử lại sau ${lock.remainingSeconds} giây.`
    );
  }

  const pinCheck = validateStudentPin(pin6, false);
  if (!pinCheck.valid) {
    throw new Error(pinCheck.reason || 'Mã PIN phải gồm đúng 6 chữ số.');
  }

  const email = buildStudentSyntheticEmail(normalizedCode);
  const credential = await deriveInternalStudentCredential(normalizedCode, pin6);
  try {
    const res = await signInWithEmailAndPassword(auth, email, credential);
    clearStudentPinAttempts(normalizedCode);
    return {
      uid: res.user.uid,
      studentId: normalizedCode,
      user: res.user,
    };
  } catch (err: any) {
    const code = err?.code || '';
    if (
      code === 'auth/invalid-credential' ||
      code === 'auth/wrong-password' ||
      code === 'auth/user-not-found' ||
      code === 'auth/invalid-login-credentials'
    ) {
      const attempt = recordFailedStudentPinAttempt(normalizedCode);
      if (attempt.lockedSeconds > 0) {
        throw new Error(
          `Bạn đã nhập sai mã PIN ${attempt.failedCount} lần. Hồ sơ được tạm khóa ${attempt.lockedSeconds} giây để bảo vệ an toàn.`
        );
      }
    }
    throw formatStudentAuthError(err, 'login', normalizedCode);
  }
}
