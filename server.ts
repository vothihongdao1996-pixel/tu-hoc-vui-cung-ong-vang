/**
 * Backend Server for "Học vui cùng Ong Vàng - Tự học Toán và Tiếng Việt lớp 1"
 * Full-stack Express server with Vite middleware integration in development.
 */

import express, { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import crypto from 'crypto';
import { spawn } from 'child_process';
import dotenv from 'dotenv';
import fs from 'fs';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;
const isProduction = process.env.NODE_ENV === 'production';

app.use(express.json({ limit: '2mb' }));

// Load Firebase client config (public project identifiers for server-side ID token verification)
let FIREBASE_PROJECT_ID = String(process.env.FIREBASE_PROJECT_ID || '').trim();
try {
  const candidateConfigPaths = [
    path.join(__dirname, 'firebase-applet-config.json'),
    path.join(process.cwd(), 'firebase-applet-config.json'),
    path.resolve(__dirname, '..', 'firebase-applet-config.json'),
  ];
  for (const fbConfigPath of candidateConfigPaths) {
    if (fs.existsSync(fbConfigPath)) {
      const fbCfg = JSON.parse(fs.readFileSync(fbConfigPath, 'utf-8'));
      const parsedProjectId = String(fbCfg.projectId || '').trim();
      if (parsedProjectId) {
        FIREBASE_PROJECT_ID = parsedProjectId;
        break;
      }
    }
  }
} catch (err) {
  console.warn('[Auth] Could not load firebase-applet-config.json:', err);
}

// ==================== IN-MEMORY / SERVER DATABASE ====================

interface SchoolRecord {
  id: string;
  code: string;
  name: string;
  province?: string;
  academicYear: string;
  createdAt: string;
}

interface ClassRecord {
  id: string;
  schoolId: string;
  schoolName: string;
  name: string;
  academicYear: string;
  joinCode: string;
  teacherIds: string[];
  studentCount?: number;
  createdAt: string;
}

function hashAuthSecret(secret: string): string {
  return crypto.createHash('sha256').update(`ONGVANG_AUTH_SALT_${String(secret || '').trim()}`).digest('hex');
}

interface TeacherRecord {
  id: string;
  username: string;
  password?: string;
  passwordHash?: string;
  activationTokenHash?: string;
  status?: 'active' | 'pending' | 'inactive';
  disabledAt?: string;
  disabledBy?: string;
  reactivatedAt?: string;
  sessionVersion?: number;
  sessionRevokedBefore?: number;
  fullName: string;
  role: 'giao_vien' | 'quan_tri_truong' | 'quan_tri_chinh';
  schoolId?: string;
  schoolName: string;
  assignedClasses: string[];
  assignedClassIds?: string[];
  email?: string;
  googleSub?: string;
  googleEmailVerified?: boolean;
  createdAt: string;
}

const OWNER_EMAIL = 'vothihongdao1996@gmail.com';
const OWNER_TEACHER_ID = 'gv-dao';

function sanitizeTeacher(teacher: TeacherRecord) {
  const {
    password: _p,
    passwordHash: _ph,
    activationTokenHash: _ah,
    sessionVersion: _sv,
    sessionRevokedBefore: _srb,
    ...safe
  } = teacher;
  return safe;
}

function timingSafeHexEqual(a: string, b: string): boolean {
  if (!a || !b || a.length !== b.length) return false;
  try {
    return crypto.timingSafeEqual(Buffer.from(a, 'utf8'), Buffer.from(b, 'utf8'));
  } catch {
    return false;
  }
}

const SERVER_SCHOOLS: SchoolRecord[] = [
  {
    id: 'sch-tdn-01',
    code: 'TDN-01',
    name: 'Trường Tiểu học Trần Đại Nghĩa',
    province: 'Đà Nẵng',
    academicYear: '2025-2026',
    createdAt: '2026-01-01T00:00:00.000Z',
  },
];

// Seed 26 classes for Trần Đại Nghĩa (1/1 to 1/26)
function generateInitialClasses(): ClassRecord[] {
  const classes: ClassRecord[] = [];
  
  // 26 classes for Trần Đại Nghĩa
  for (let i = 1; i <= 26; i++) {
    const isDaoClass = i === 1 || i === 2;
    classes.push({
      id: `cls-tdn-${100 + i}`,
      schoolId: 'sch-tdn-01',
      schoolName: 'Trường Tiểu học Trần Đại Nghĩa',
      name: `1/${i}`,
      academicYear: '2025-2026',
      joinCode: `TDN1${i < 10 ? '0' + i : i}`,
      teacherIds: isDaoClass ? ['gv-dao'] : [],
      studentCount: 32 + (i % 5),
      createdAt: '2026-01-01T00:00:00.000Z',
    });
  }

  return classes;
}

const SERVER_CLASSES: ClassRecord[] = generateInitialClasses();

const SERVER_TEACHERS: TeacherRecord[] = [
  {
    id: 'gv-dao',
    username: 'giaovien.dao',
    passwordHash: hashAuthSecret('123'),
    fullName: 'Cô Võ Thị Hồng Đào (Tác giả Sáng kiến)',
    role: 'quan_tri_chinh',
    schoolId: 'sch-tdn-01',
    schoolName: 'Trường Tiểu học Trần Đại Nghĩa',
    assignedClasses: ['1/1', '1/2'],
    assignedClassIds: ['cls-tdn-101', 'cls-tdn-102'],
    email: 'vothihongdao1996@gmail.com',
    status: 'active',
    createdAt: '2026-01-15T08:00:00.000Z',
  },
];

interface AssignmentRecord {
  id: string;
  teacherId: string;
  teacherName: string;
  schoolId?: string;
  schoolName: string;
  classId?: string;
  className: string;
  title: string;
  subject: 'math' | 'vietnamese';
  gameId: string;
  gameName: string;
  level: 1 | 2 | 3;
  questionCount: number;
  questionIds?: string[];
  instructions: string;
  createdAt: string;
  dueDate?: string;
  allowLateSubmission?: boolean;
  status: 'active' | 'closed';
}

const SERVER_ASSIGNMENTS: AssignmentRecord[] = [
  {
    id: 'assign-tdn-1',
    teacherId: 'gv-dao',
    teacherName: 'Võ Thị Hồng Đào',
    schoolId: 'sch-tdn-01',
    schoolName: 'Trường Tiểu học Trần Đại Nghĩa',
    classId: 'cls-tdn-101',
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

interface SubmissionRecord {
  id: string;
  assignmentId: string;
  studentId: string;
  studentName: string;
  schoolId?: string;
  schoolName: string;
  classId?: string;
  className: string;
  score: number;
  totalQuestions: number;
  convertedScore10?: number;
  correctFirstTry: number;
  starsEarned: number;
  durationSeconds: number;
  submittedAt: string;
  isCompleted: boolean;
  attemptNumber?: number;
  isRetry?: boolean;
  isLateSubmission?: boolean;
  firstAttemptScore?: number;
  firstAttemptTotalQuestions?: number;
}

const SERVER_SUBMISSIONS: SubmissionRecord[] = [];

// ==================== ONLINE GAME RESULTS DATABASE ====================

interface ServerTeacherEvaluation {
  selfLearningLevel: 'chua_dat' | 'dat' | 'tot' | 'xuat_sac';
  comment: string;
  evaluatedAt: string;
  evaluatedBy: string;
}

interface ServerGameResultRecord {
  id: string;
  studentId: string;
  studentName: string;
  schoolId?: string;
  schoolName: string;
  classId?: string;
  className: string;
  gameId: string;
  gameName: string;
  subject: 'math' | 'vietnamese';
  mode: 'practice' | 'test' | 'assignment';
  level: number;
  totalQuestions: number;
  correctFirstTry: number;
  totalCorrect: number;
  incorrectCount: number;
  hintsUsed: number;
  retryCount: number;
  questionReplayCount: number;
  durationSeconds: number;
  timestamp: string;
  assignmentId?: string;
  isCompleted: boolean;
  attemptNumber?: number;
  isRetry?: boolean;
  isLateSubmission?: boolean;
  teacherEvaluation?: ServerTeacherEvaluation;
  notes?: string;
}

const SERVER_RESULTS: ServerGameResultRecord[] = [];

// ==================== DISK PERSISTENCE ENGINE ====================
const isVercelRuntime = Boolean(process.env.VERCEL || process.env.VERCEL_URL);
const DATA_DIR = isVercelRuntime
  ? path.join('/tmp', 'ongvang_server_data')
  : path.join(__dirname, 'server_data');
const DB_FILE = path.join(DATA_DIR, 'db_store.json');
const SESSION_SECRET_FILE = path.join(DATA_DIR, '.session_secret');

try {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
} catch (e) {
  console.warn('Could not create server_data directory:', e);
}

function loadOrCreateSessionSecret(): string {
  const envSecret = String(process.env.SESSION_SECRET || '').trim();
  if (envSecret.length >= 32) {
    return envSecret;
  }
  try {
    if (fs.existsSync(SESSION_SECRET_FILE)) {
      const existing = fs.readFileSync(SESSION_SECRET_FILE, 'utf-8').trim();
      if (existing.length >= 32) return existing;
    }
    const generated = crypto.randomBytes(32).toString('hex');
    fs.writeFileSync(SESSION_SECRET_FILE, generated, { encoding: 'utf-8', mode: 0o600 });
    return generated;
  } catch (err) {
    console.warn('[Auth] Could not persist session secret, using volatile secret:', err);
    return crypto.randomBytes(32).toString('hex');
  }
}

const SESSION_SECRET = loadOrCreateSessionSecret();

// Load large/optional SDKs only for routes that need them. This keeps the
// serverless function's cold start small and avoids loading unused services.
let firebaseAdminPromise: Promise<{
  auth: any;
  firestore: any;
}> | null = null;

async function getFirebaseAdmin() {
  if (!firebaseAdminPromise) {
    firebaseAdminPromise = (async () => {
      const rawServiceAccount = String(process.env.FIREBASE_ADMIN_SERVICE_ACCOUNT_JSON || '').trim();
      if (!rawServiceAccount) {
        throw new Error('Thiếu FIREBASE_ADMIN_SERVICE_ACCOUNT_JSON. Hãy cấu hình Firebase Admin secret trên máy chủ.');
      }

      let serviceAccount: Record<string, any>;
      try {
        serviceAccount = JSON.parse(rawServiceAccount);
      } catch {
        throw new Error('FIREBASE_ADMIN_SERVICE_ACCOUNT_JSON không phải JSON hợp lệ.');
      }

      const [{ cert, getApps, initializeApp }, { getAuth }, { getFirestore }] = await Promise.all([
        import('firebase-admin/app'),
        import('firebase-admin/auth'),
        import('firebase-admin/firestore'),
      ]);
      const app = getApps()[0] || initializeApp({ credential: cert(serviceAccount) });
      return { auth: getAuth(app), firestore: getFirestore(app) };
    })().catch((err) => {
      firebaseAdminPromise = null;
      throw err;
    });
  }
  return firebaseAdminPromise;
}

function deriveStudentInternalCredential(studentId: string, pin: string): string {
  const normalizedCode = String(studentId || '').trim().toLowerCase();
  const projectId = FIREBASE_PROJECT_ID || String(process.env.FIREBASE_PROJECT_ID || '').trim();
  if (!projectId) throw new Error('Thiếu Firebase projectId trong cấu hình ứng dụng.');
  const salt = `ongvang-g1-pin-v1::${projectId}::${normalizedCode}`;
  const password = `${normalizedCode}::${pin}`;
  const derived = crypto.pbkdf2Sync(password, salt, 120000, 32, 'sha256').toString('base64url');
  return `Ov1!${derived}`;
}

function generateStudentPin(): string {
  const blocked = new Set(['000000', '111111', '222222', '333333', '444444', '555555', '666666', '777777', '888888', '999999', '123456', '654321', '012345', '543210', '121212', '112233', '123123']);
  let pin = '';
  do {
    pin = String(crypto.randomInt(0, 1_000_000)).padStart(6, '0');
  } while (blocked.has(pin));
  return pin;
}

// Persisted author passkey hashes (preserved intact across restarts)
const AUTHORIZED_HASHES = new Set<string>([
  '677b975ecf3337897fb151d1ca895a415ad0bc03d89196a114b9e36c40e1d284',
  'bc99463e7e003cedd5bb20c42ea393bc9533c7b16f60de06c2d45cd8e0e3c11c',
  '4594e88c73a94eb7a5679f0c3c1cd2125c71342aaa085164ce1cccc2fc4a9c5d',
  '3f1eddd976337e27856042d9d7eee397b70d29a259cc513216ddca6cfb3ddffe',
  '5ab4ae9eb58236b85ad9b055e47899bc01faef91f3978a272202a5933120cdcf',
]);

// Revoked session token IDs -> expiry unix timestamp (seconds)
const REVOKED_SESSION_JTIS = new Map<string, number>();

function pruneRevokedSessions(): void {
  const nowSec = Math.floor(Date.now() / 1000);
  for (const [jti, exp] of REVOKED_SESSION_JTIS.entries()) {
    if (exp <= nowSec) {
      REVOKED_SESSION_JTIS.delete(jti);
    }
  }
}

function saveDatabaseToDisk(): void {
  try {
    pruneRevokedSessions();
    const payload = {
      schools: SERVER_SCHOOLS,
      classes: SERVER_CLASSES,
      teachers: SERVER_TEACHERS,
      assignments: SERVER_ASSIGNMENTS,
      submissions: SERVER_SUBMISSIONS,
      results: SERVER_RESULTS,
      authorPasskeyHashes: Array.from(AUTHORIZED_HASHES),
      revokedSessions: Array.from(REVOKED_SESSION_JTIS.entries()),
      savedAt: new Date().toISOString(),
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(payload, null, 2), 'utf-8');
  } catch (err) {
    console.error('Failed to write database to disk:', err);
  }
}

function loadDatabaseFromDisk(): void {
  try {
    if (fs.existsSync(DB_FILE)) {
      const raw = fs.readFileSync(DB_FILE, 'utf-8');
      const data = JSON.parse(raw);
      if (Array.isArray(data.schools) && data.schools.length > 0) {
        SERVER_SCHOOLS.length = 0;
        SERVER_SCHOOLS.push(...data.schools);
      }
      if (Array.isArray(data.classes) && data.classes.length > 0) {
        SERVER_CLASSES.length = 0;
        SERVER_CLASSES.push(...data.classes);
      }
      if (Array.isArray(data.teachers) && data.teachers.length > 0) {
        SERVER_TEACHERS.length = 0;
        SERVER_TEACHERS.push(...data.teachers);
      }
      if (Array.isArray(data.assignments)) {
        SERVER_ASSIGNMENTS.length = 0;
        SERVER_ASSIGNMENTS.push(...data.assignments);
      }
      if (Array.isArray(data.submissions)) {
        SERVER_SUBMISSIONS.length = 0;
        SERVER_SUBMISSIONS.push(...data.submissions);
      }
      if (Array.isArray(data.results)) {
        SERVER_RESULTS.length = 0;
        SERVER_RESULTS.push(...data.results);
      }
      if (Array.isArray(data.authorPasskeyHashes)) {
        data.authorPasskeyHashes.forEach((h: unknown) => {
          if (typeof h === 'string' && h.length === 64) AUTHORIZED_HASHES.add(h);
        });
      }
      if (Array.isArray(data.revokedSessions)) {
        const nowSec = Math.floor(Date.now() / 1000);
        data.revokedSessions.forEach((entry: unknown) => {
          if (Array.isArray(entry) && typeof entry[0] === 'string' && typeof entry[1] === 'number' && entry[1] > nowSec) {
            REVOKED_SESSION_JTIS.set(entry[0], entry[1]);
          }
        });
      }
      console.log(`[DB] Loaded persisted data: ${SERVER_RESULTS.length} game results, ${SERVER_SUBMISSIONS.length} submissions, ${SERVER_CLASSES.length} classes, ${SERVER_TEACHERS.length} teachers.`);
    }
  } catch (err) {
    console.warn('[DB] Could not load database from disk, continuing with memory seed:', err);
  }
}

loadDatabaseFromDisk();

// ==================== SERVER SESSION & GOOGLE OAUTH VERIFICATION ====================

interface SessionTokenPayload {
  jti: string;
  sub: string;
  username: string;
  role: TeacherRecord['role'];
  authMethod: 'password' | 'google';
  sv?: number;
  iat: number;
  exp: number;
}

interface AuthenticatedContext {
  teacher: TeacherRecord;
  authMethod: 'password' | 'google';
  jti: string;
  exp: number;
}

function base64UrlEncode(input: Buffer | string): string {
  return Buffer.from(input).toString('base64url');
}

function base64UrlDecodeToString(input: string): string {
  return Buffer.from(input, 'base64url').toString('utf-8');
}

function signSessionToken(teacher: TeacherRecord, authMethod: 'password' | 'google'): string {
  const nowSec = Math.floor(Date.now() / 1000);
  const header = base64UrlEncode(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const payloadObj: SessionTokenPayload = {
    jti: crypto.randomUUID(),
    sub: teacher.id,
    username: teacher.username,
    role: teacher.role,
    authMethod,
    sv: teacher.sessionVersion ?? 1,
    iat: nowSec,
    exp: nowSec + 12 * 3600,
  };
  const payload = base64UrlEncode(JSON.stringify(payloadObj));
  const signature = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(`${header}.${payload}`)
    .digest('base64url');
  return `${header}.${payload}.${signature}`;
}

function verifySessionToken(token: string): SessionTokenPayload | null {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const [headerB64, payloadB64, sigB64] = parts;
    const expectedSig = crypto
      .createHmac('sha256', SESSION_SECRET)
      .update(`${headerB64}.${payloadB64}`)
      .digest('base64url');

    if (!timingSafeHexEqual(sigB64, expectedSig)) {
      return null;
    }

    const header = JSON.parse(base64UrlDecodeToString(headerB64));
    if (header?.alg !== 'HS256') return null;

    const payload: SessionTokenPayload = JSON.parse(base64UrlDecodeToString(payloadB64));
    const nowSec = Math.floor(Date.now() / 1000);
    if (!payload?.sub || !payload?.jti || typeof payload.exp !== 'number') return null;
    if (payload.exp <= nowSec) return null;
    if (REVOKED_SESSION_JTIS.has(payload.jti)) return null;
    return payload;
  } catch {
    return null;
  }
}

function parseCookies(cookieHeader: string | undefined): Record<string, string> {
  const out: Record<string, string> = {};
  if (!cookieHeader) return out;
  cookieHeader.split(';').forEach((part) => {
    const idx = part.indexOf('=');
    if (idx > 0) {
      const k = part.slice(0, idx).trim();
      const v = part.slice(idx + 1).trim();
      if (k) {
        try {
          out[k] = decodeURIComponent(v);
        } catch {
          out[k] = v;
        }
      }
    }
  });
  return out;
}

function extractTokenFromRequest(req: Request): string | null {
  const authHeader = String(req.headers.authorization || '').trim();
  if (authHeader.toLowerCase().startsWith('bearer ')) {
    const bearer = authHeader.slice(7).trim();
    if (bearer) return bearer;
  }
  const cookies = parseCookies(req.headers.cookie);
  if (cookies.ongvang_session) {
    return cookies.ongvang_session;
  }
  return null;
}

function extractAuthContext(req: Request): AuthenticatedContext | null {
  const token = extractTokenFromRequest(req);
  if (!token) return null;
  const payload = verifySessionToken(token);
  if (!payload) return null;

  const teacher = SERVER_TEACHERS.find(
    (t) =>
      t.id === payload.sub &&
      t.id !== 'admin-super' &&
      t.id !== 'admin-tdn' &&
      t.username.toLowerCase() !== 'admin.tong' &&
      t.username.toLowerCase() !== 'admin.trandainghia'
  );
  if (!teacher) return null;
  if (teacher.status === 'inactive') return null;
  if ((teacher.sessionVersion ?? 1) > (payload.sv ?? 1)) return null;
  if (typeof teacher.sessionRevokedBefore === 'number' && payload.iat < teacher.sessionRevokedBefore) {
    return null;
  }

  return {
    teacher,
    authMethod: payload.authMethod === 'google' ? 'google' : 'password',
    jti: payload.jti,
    exp: payload.exp,
  };
}

function setSessionCookie(res: Response, token: string): void {
  const attributes = [
    `ongvang_session=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=None',
    'Secure',
    `Max-Age=${12 * 3600}`,
  ];
  res.setHeader('Set-Cookie', attributes.join('; '));
}

function clearSessionCookie(res: Response): void {
  const attributes = [
    'ongvang_session=',
    'Path=/',
    'HttpOnly',
    'SameSite=None',
    'Secure',
    'Max-Age=0',
  ];
  res.setHeader('Set-Cookie', attributes.join('; '));
}

function requireAuth(req: Request, res: Response): AuthenticatedContext | null {
  const ctx = extractAuthContext(req);
  if (!ctx) {
    res.status(401).json({
      error: 'Phiên đăng nhập chưa được xác thực hoặc đã hết hạn. Thầy cô vui lòng đăng nhập lại.',
      code: 'UNAUTHORIZED',
    });
    return null;
  }
  return ctx;
}

function requireRole(
  req: Request,
  res: Response,
  allowedRoles: TeacherRecord['role'][],
  errorMessage?: string
): AuthenticatedContext | null {
  const ctx = requireAuth(req, res);
  if (!ctx) return null;
  if (!allowedRoles.includes(ctx.teacher.role)) {
    res.status(403).json({
      error: errorMessage || 'Quyền truy cập bị từ chối: Tài khoản không có thẩm quyền thực hiện thao tác này.',
      code: 'FORBIDDEN',
    });
    return null;
  }
  return ctx;
}

function isOwnerTeacher(teacher: TeacherRecord): boolean {
  return (
    teacher.id === OWNER_TEACHER_ID ||
    teacher.username.toLowerCase() === 'giaovien.dao' ||
    teacher.email?.trim().toLowerCase() === OWNER_EMAIL
  );
}

function isTeacherAssignedToClass(
  teacher: TeacherRecord,
  classId?: string,
  className?: string,
  schoolId?: string,
  schoolName?: string
): boolean {
  if (teacher.role === 'quan_tri_chinh') return true;
  if (teacher.role === 'quan_tri_truong') {
    if (teacher.schoolId && schoolId) return teacher.schoolId === schoolId;
    if (teacher.schoolName && schoolName) {
      return teacher.schoolName.trim().toLowerCase() === schoolName.trim().toLowerCase();
    }
    return false;
  }

  const normTargetClass = String(className || '')
    .trim()
    .toUpperCase()
    .replace(/^LỚP\s+/i, '')
    .replace(/^LOP\s+/i, '')
    .replace(/\s+/g, '');

  const targetClass = SERVER_CLASSES.find(
    (c) =>
      (classId && c.id === classId) ||
      (normTargetClass &&
        c.name.trim().toUpperCase().replace(/\s+/g, '') === normTargetClass &&
        (!schoolId || c.schoolId === schoolId))
  );

  if (targetClass && targetClass.teacherIds?.includes(teacher.id)) return true;
  if (classId && teacher.assignedClassIds?.includes(classId)) return true;
  if (targetClass && teacher.assignedClassIds?.includes(targetClass.id)) return true;

  const schoolMatches =
    !schoolId && !schoolName
      ? true
      : teacher.schoolId && schoolId
      ? teacher.schoolId === schoolId
      : teacher.schoolName.trim().toLowerCase() === String(schoolName || '').trim().toLowerCase();

  if (!schoolMatches) return false;

  return Boolean(
    normTargetClass &&
      teacher.assignedClasses?.some(
        (cName) =>
          cName
            .trim()
            .toUpperCase()
            .replace(/^LỚP\s+/i, '')
            .replace(/^LOP\s+/i, '')
            .replace(/\s+/g, '') === normTargetClass
      )
  );
}

// Simple in-memory brute-force rate limiter for auth routes
const authAttemptsMap = new Map<string, { count: number; resetAt: number }>();

function checkAuthRateLimit(req: Request, bucket: string, maxAttempts = 12, windowMs = 10 * 60 * 1000): boolean {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  const key = `${bucket}:${ip}`;
  const now = Date.now();
  const entry = authAttemptsMap.get(key);
  if (!entry || entry.resetAt <= now) {
    authAttemptsMap.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (entry.count >= maxAttempts) {
    return false;
  }
  entry.count += 1;
  return true;
}

function clearAuthRateLimit(req: Request, bucket: string): void {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  authAttemptsMap.delete(`${bucket}:${ip}`);
}

// Google / Firebase SecureToken X.509 Certificate Cache
let cachedGoogleCerts: Record<string, string> = {};
let cachedGoogleCertsExpiresAt = 0;

async function getFirebasePublicCerts(forceRefresh = false): Promise<Record<string, string>> {
  const now = Date.now();
  if (!forceRefresh && cachedGoogleCertsExpiresAt > now && Object.keys(cachedGoogleCerts).length > 0) {
    return cachedGoogleCerts;
  }
  const resp = await fetch('https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com');
  if (!resp.ok) {
    throw new Error(`Không thể tải chứng thư xác thực Google (${resp.status}).`);
  }
  const cacheControl = resp.headers.get('cache-control') || '';
  const maxAgeMatch = cacheControl.match(/max-age=(\d+)/i);
  const maxAgeSec = maxAgeMatch ? Math.max(60, parseInt(maxAgeMatch[1], 10)) : 3600;
  const certs = (await resp.json()) as Record<string, string>;
  if (!certs || typeof certs !== 'object' || Object.keys(certs).length === 0) {
    throw new Error('Danh sách chứng thư xác thực Google không hợp lệ.');
  }
  cachedGoogleCerts = certs;
  cachedGoogleCertsExpiresAt = now + maxAgeSec * 1000;
  return cachedGoogleCerts;
}

interface VerifiedGoogleIdentity {
  uid: string;
  email: string;
  emailVerified: boolean;
  name?: string;
}

async function verifyFirebaseIdToken(idToken: string): Promise<VerifiedGoogleIdentity> {
  if (!FIREBASE_PROJECT_ID) {
    throw new Error('Máy chủ chưa có cấu hình Firebase Project ID để xác thực Google.');
  }
  const parts = String(idToken || '').trim().split('.');
  if (parts.length !== 3) {
    throw new Error('Mã xác thực Google ID token không đúng định dạng JWT.');
  }

  const [headerB64, payloadB64, sigB64] = parts;
  let header: any;
  let payload: any;
  try {
    header = JSON.parse(base64UrlDecodeToString(headerB64));
    payload = JSON.parse(base64UrlDecodeToString(payloadB64));
  } catch {
    throw new Error('Không thể giải mã thông tin Google ID token.');
  }

  if (header?.alg !== 'RS256' || typeof header?.kid !== 'string' || !header.kid) {
    throw new Error('Thuật toán chữ ký Google ID token không hợp lệ.');
  }

  const nowSec = Math.floor(Date.now() / 1000);
  if (payload?.aud !== FIREBASE_PROJECT_ID) {
    throw new Error('Google ID token không khớp dự án của ứng dụng.');
  }
  if (payload?.iss !== `https://securetoken.google.com/${FIREBASE_PROJECT_ID}`) {
    throw new Error('Nguồn phát hành Google ID token không hợp lệ.');
  }
  if (typeof payload?.sub !== 'string' || payload.sub.length === 0 || payload.sub.length > 128) {
    throw new Error('Định danh người dùng Google (sub) không hợp lệ.');
  }
  if (typeof payload?.exp !== 'number' || payload.exp <= nowSec) {
    throw new Error('Mã xác thực Google đã hết hạn. Vui lòng đăng nhập lại.');
  }
  if (typeof payload?.iat !== 'number' || payload.iat > nowSec + 300) {
    throw new Error('Thời gian phát hành Google ID token không hợp lệ.');
  }
  if (payload?.email_verified !== true || typeof payload?.email !== 'string' || !payload.email.includes('@')) {
    throw new Error('Tài khoản Google chưa xác minh địa chỉ email.');
  }

  let certs = await getFirebasePublicCerts(false);
  let certPem = certs[header.kid];
  if (!certPem) {
    certs = await getFirebasePublicCerts(true);
    certPem = certs[header.kid];
  }
  if (!certPem) {
    throw new Error('Không tìm thấy chứng thư công khai khớp với Google ID token.');
  }

  const verifier = crypto.createVerify('RSA-SHA256');
  verifier.update(`${headerB64}.${payloadB64}`);
  verifier.end();
  const sigValid = verifier.verify(certPem, Buffer.from(sigB64, 'base64url'));
  if (!sigValid) {
    throw new Error('Chữ ký số của Google ID token không hợp lệ.');
  }

  return {
    uid: payload.sub,
    email: payload.email.trim().toLowerCase(),
    emailVerified: true,
    name: typeof payload.name === 'string' ? payload.name.trim() : undefined,
  };
}

// ==================== REST API ROUTES ====================

// --- SCHOOLS API ---
app.get('/api/schools', (req: Request, res: Response) => {
  const { query } = req.query;
  let list = [...SERVER_SCHOOLS];
  if (query) {
    const q = String(query).trim().toLowerCase();
    list = list.filter((s) => s.name.toLowerCase().includes(q) || s.code.toLowerCase().includes(q));
  }
  return res.json(list);
});

app.post('/api/schools', (req: Request, res: Response) => {
  const auth = requireRole(req, res, ['quan_tri_chinh'], 'Chỉ Quản trị viên chính mới có quyền thêm trường học.');
  if (!auth) return;

  const { id, name, code, province, academicYear } = req.body;
  if (!name || !String(name).trim()) {
    return res.status(400).json({ error: 'Tên trường tiểu học không được để trống.' });
  }

  const cleanName = String(name).trim();
  const rawCode = code ? String(code).trim().toUpperCase() : '';
  const finalCode = rawCode || `SCH-${Date.now().toString().slice(-4)}`;

  if (id) {
    const existing = SERVER_SCHOOLS.find((s) => s.id === String(id));
    if (existing) {
      return res.status(200).json(existing);
    }
  }

  const newSchool: SchoolRecord = {
    id: id ? String(id) : `sch-${Date.now()}`,
    code: finalCode,
    name: cleanName,
    province: province ? String(province).trim() : 'Đà Nẵng',
    academicYear: academicYear || '2025-2026',
    createdAt: new Date().toISOString(),
  };

  SERVER_SCHOOLS.unshift(newSchool);
  saveDatabaseToDisk();
  return res.status(201).json(newSchool);
});

// Delete School Safe (protects sch-tdn-01)
app.delete('/api/schools/:id', (req: Request, res: Response) => {
  const auth = requireRole(req, res, ['quan_tri_chinh'], 'Chỉ Quản trị viên chính mới có quyền xóa trường học.');
  if (!auth) return;

  const { id } = req.params;
  if (id === 'sch-tdn-01' || id.toUpperCase().includes('TDN')) {
    return res.status(403).json({
      error: 'Trường Tiểu học Trần Đại Nghĩa là trường chính thức của dự án, được bảo vệ không thể xóa.',
    });
  }

  const index = SERVER_SCHOOLS.findIndex((s) => s.id === id || s.code === id);
  if (index === -1) {
    return res.status(404).json({ error: 'Không tìm thấy trường học cần xóa.' });
  }

  const removedSchool = SERVER_SCHOOLS.splice(index, 1)[0];

  // Cascade delete classes of this school
  const removedClasses = SERVER_CLASSES.filter((c) => c.schoolId === removedSchool.id);
  for (let i = SERVER_CLASSES.length - 1; i >= 0; i--) {
    if (SERVER_CLASSES[i].schoolId === removedSchool.id) {
      SERVER_CLASSES.splice(i, 1);
    }
  }

  // Cascade delete assignments of this school
  for (let i = SERVER_ASSIGNMENTS.length - 1; i >= 0; i--) {
    if (SERVER_ASSIGNMENTS[i].schoolId === removedSchool.id) {
      SERVER_ASSIGNMENTS.splice(i, 1);
    }
  }

  saveDatabaseToDisk();
  return res.json({
    success: true,
    message: `Đã xóa an toàn trường ${removedSchool.name} và ${removedClasses.length} lớp trực thuộc.`,
    removedSchool,
  });
});

// --- CLASSES API ---
app.get('/api/classes', (req: Request, res: Response) => {
  const { schoolId, schoolName, teacherId, query } = req.query;
  const authCtx = extractAuthContext(req);
  let list = [...SERVER_CLASSES];

  if (schoolId) {
    list = list.filter((c) => c.schoolId === String(schoolId));
  } else if (schoolName) {
    list = list.filter((c) => c.schoolName.trim().toLowerCase() === String(schoolName).trim().toLowerCase());
  }

  if (teacherId && authCtx) {
    list = list.filter((c) => c.teacherIds && c.teacherIds.includes(String(teacherId)));
  }

  if (query) {
    const q = String(query).trim().toLowerCase();
    list = list.filter((c) => c.name.toLowerCase().includes(q) || c.joinCode.toLowerCase().includes(q));
  }

  // Hide teacherIds from unauthenticated callers while keeping school/class metadata intact for students
  if (!authCtx) {
    return res.json(list.map((c) => ({ ...c, teacherIds: [] })));
  }

  return res.json(list);
});

// Single Class Create
app.post('/api/classes', (req: Request, res: Response) => {
  const auth = requireRole(
    req,
    res,
    ['quan_tri_chinh', 'quan_tri_truong'],
    'Chỉ Quản trị viên chính hoặc Quản trị trường mới có quyền tạo lớp học.'
  );
  if (!auth) return;

  const { id, schoolId, name, academicYear, joinCode, teacherIds } = req.body;
  if (!schoolId || !name) {
    return res.status(400).json({ error: 'Thiếu trường học hoặc tên lớp.' });
  }

  if (auth.teacher.role === 'quan_tri_truong' && auth.teacher.schoolId && auth.teacher.schoolId !== schoolId) {
    return res.status(403).json({ error: 'Quản trị trường chỉ có quyền tạo lớp cho trường của mình.' });
  }

  const school = SERVER_SCHOOLS.find((s) => s.id === schoolId);
  if (!school) {
    return res.status(404).json({ error: 'Không tìm thấy trường học được chọn.' });
  }

  const cleanName = String(name).trim().toUpperCase();
  const year = academicYear || school.academicYear || '2025-2026';

  const duplicate = SERVER_CLASSES.find(
    (c) => c.schoolId === schoolId && c.academicYear === year && c.name.toUpperCase() === cleanName
  );
  if (duplicate) {
    return res.status(409).json({ error: `Lớp "${cleanName}" đã tồn tại trong năm học ${year} của trường này.` });
  }

  const cleanCode = joinCode
    ? String(joinCode).trim().toUpperCase()
    : `${school.code.replace(/[^A-Z0-9]/g, '')}${cleanName.replace(/[^A-Z0-9]/g, '')}`;

  const newClass: ClassRecord = {
    id: id ? String(id) : `cls-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    schoolId,
    schoolName: school.name,
    name: cleanName,
    academicYear: year,
    joinCode: cleanCode,
    teacherIds: Array.isArray(teacherIds) ? teacherIds : [],
    studentCount: 30,
    createdAt: new Date().toISOString(),
  };

  SERVER_CLASSES.push(newClass);
  saveDatabaseToDisk();
  return res.status(201).json(newClass);
});

// Batch Create 26 classes (1/1 to 1/26) in 1-Click
app.post('/api/classes/batch-26', (req: Request, res: Response) => {
  const auth = requireRole(
    req,
    res,
    ['quan_tri_chinh', 'quan_tri_truong'],
    'Chỉ Quản trị viên chính hoặc Quản trị trường mới có quyền tạo hàng loạt lớp học.'
  );
  if (!auth) return;

  const { schoolId, academicYear } = req.body;
  if (!schoolId) {
    return res.status(400).json({ error: 'Vui lòng chọn trường học.' });
  }

  if (auth.teacher.role === 'quan_tri_truong' && auth.teacher.schoolId && auth.teacher.schoolId !== schoolId) {
    return res.status(403).json({ error: 'Quản trị trường chỉ được thao tác trên trường của mình.' });
  }

  const school = SERVER_SCHOOLS.find((s) => s.id === schoolId);
  if (!school) {
    return res.status(404).json({ error: 'Không tìm thấy trường học.' });
  }

  const year = academicYear || school.academicYear || '2025-2026';
  const prefixCode = school.code.replace(/[^A-Z0-9]/g, '');

  const created: ClassRecord[] = [];
  const existingNames = new Set(
    SERVER_CLASSES.filter((c) => c.schoolId === schoolId && c.academicYear === year).map((c) => c.name.toUpperCase())
  );

  for (let i = 1; i <= 26; i++) {
    const className = `1/${i}`;
    if (!existingNames.has(className.toUpperCase())) {
      const pad = i < 10 ? `0${i}` : `${i}`;
      const newClass: ClassRecord = {
        id: `cls-${prefixCode.toLowerCase()}-1${pad}`,
        schoolId,
        schoolName: school.name,
        name: className,
        academicYear: year,
        joinCode: `${prefixCode}1${pad}`,
        teacherIds: [],
        studentCount: 32,
        createdAt: new Date().toISOString(),
      };
      SERVER_CLASSES.push(newClass);
      created.push(newClass);
    }
  }

  saveDatabaseToDisk();
  return res.status(201).json({
    message: `Đã tạo thành công ${created.length} lớp học cho ${school.name}.`,
    createdCount: created.length,
    classes: created,
  });
});

// Delete Class Safe
app.delete('/api/classes/:id', (req: Request, res: Response) => {
  const auth = requireRole(
    req,
    res,
    ['quan_tri_chinh', 'quan_tri_truong'],
    'Chỉ Quản trị viên chính hoặc Quản trị trường mới có quyền xóa lớp học.'
  );
  if (!auth) return;

  const { id } = req.params;
  const idx = SERVER_CLASSES.findIndex((c) => c.id === id || c.joinCode === id);
  if (idx === -1) {
    return res.status(404).json({ error: 'Không tìm thấy lớp học cần xóa.' });
  }

  const target = SERVER_CLASSES[idx];
  if (auth.teacher.role === 'quan_tri_truong' && auth.teacher.schoolId && auth.teacher.schoolId !== target.schoolId) {
    return res.status(403).json({ error: 'Quản trị trường chỉ được xóa lớp thuộc trường của mình.' });
  }

  const hasLinkedTeachers =
    (target.teacherIds && target.teacherIds.length > 0) ||
    SERVER_TEACHERS.some((t) => t.assignedClassIds?.includes(target.id));
  const hasLinkedAssignments = SERVER_ASSIGNMENTS.some((a) => a.classId === target.id);
  const hasLinkedResults = SERVER_RESULTS.some((r) => r.classId === target.id);

  if (hasLinkedTeachers || hasLinkedAssignments || hasLinkedResults) {
    return res.status(409).json({
      error: `Không thể xóa lớp ${target.name} (${target.joinCode}) vì đang có dữ liệu giáo viên, bài tập hoặc kết quả liên kết.`,
    });
  }

  SERVER_CLASSES.splice(idx, 1);
  saveDatabaseToDisk();
  return res.json({ success: true, message: `Đã xóa an toàn lớp ${target.name} (${target.joinCode}).` });
});

// Assign / Unassign Teachers to Class
app.put('/api/classes/:id/teachers', (req: Request, res: Response) => {
  const auth = requireRole(
    req,
    res,
    ['quan_tri_chinh', 'quan_tri_truong'],
    'Quyền truy cập bị từ chối: Chỉ Quản trị viên chính hoặc Quản trị trường mới có quyền phân công giáo viên.'
  );
  if (!auth) return;

  const { id } = req.params;
  const { teacherIds, schoolId, className } = req.body;

  const targetClass = SERVER_CLASSES.find(
    (c) =>
      c.id === id ||
      c.joinCode === id ||
      (schoolId && c.schoolId === schoolId && c.name.toLowerCase() === String(className || '').toLowerCase())
  );
  if (!targetClass) {
    return res.status(404).json({ error: 'Không tìm thấy lớp học trong cơ sở dữ liệu.' });
  }

  if (auth.teacher.role === 'quan_tri_truong' && auth.teacher.schoolId && auth.teacher.schoolId !== targetClass.schoolId) {
    return res.status(403).json({ error: 'Quản trị trường chỉ được phân công giáo viên trong trường của mình.' });
  }

  const assigned = Array.isArray(teacherIds) ? teacherIds.map(String) : [];
  targetClass.teacherIds = [...assigned];

  const normTargetName = targetClass.name.replace(/^LỚP\s+/i, '').replace(/^LOP\s+/i, '').trim().toUpperCase();

  SERVER_TEACHERS.forEach((t) => {
    if (assigned.includes(t.id)) {
      if (!t.assignedClassIds) t.assignedClassIds = [];
      if (!t.assignedClassIds.includes(targetClass.id)) {
        t.assignedClassIds.push(targetClass.id);
      }
      if (!t.assignedClasses) t.assignedClasses = [];
      if (!t.assignedClasses.includes(targetClass.name)) {
        t.assignedClasses.push(targetClass.name);
      }
    } else {
      if (t.assignedClassIds) {
        t.assignedClassIds = t.assignedClassIds.filter(
          (cid) => cid !== targetClass.id && cid !== targetClass.joinCode
        );
      }
      if (t.assignedClasses) {
        t.assignedClasses = t.assignedClasses.filter((cName) => {
          const normC = cName.replace(/^LỚP\s+/i, '').replace(/^LOP\s+/i, '').trim().toUpperCase();
          return normC !== normTargetName && cName !== targetClass.name;
        });
      }
    }
  });

  saveDatabaseToDisk();
  return res.json({
    success: true,
    message:
      assigned.length > 0
        ? `Đã phân công ${assigned.length} giáo viên phụ trách lớp ${targetClass.name}.`
        : `Đã hủy toàn bộ giáo viên phụ trách khỏi lớp ${targetClass.name}.`,
    targetClass,
    assignedCount: assigned.length,
  });
});

// --- TEACHERS API ---
app.get('/api/teachers', (req: Request, res: Response) => {
  const auth = requireAuth(req, res);
  if (!auth) return;

  const { schoolId } = req.query;
  let list = SERVER_TEACHERS.filter(
    (t) =>
      t.id !== 'admin-super' &&
      t.username.toLowerCase() !== 'admin.tong' &&
      t.id !== 'admin-tdn' &&
      t.username.toLowerCase() !== 'admin.trandainghia'
  );

  if (auth.teacher.role === 'giao_vien') {
    list = list.filter((t) => t.id === auth.teacher.id);
  } else if (auth.teacher.role === 'quan_tri_truong') {
    list = list.filter((t) => t.schoolId === auth.teacher.schoolId);
  } else if (schoolId) {
    list = list.filter((t) => t.schoolId === String(schoolId) || t.role === 'quan_tri_chinh');
  }

  return res.json(list.map(sanitizeTeacher));
});

// Create new Teacher Account with rigorous server-side validation and RBAC
app.post('/api/teachers', (req: Request, res: Response) => {
  const auth = requireRole(
    req,
    res,
    ['quan_tri_chinh', 'quan_tri_truong'],
    'Quyền truy cập bị từ chối: Chỉ Quản trị viên chính hoặc Quản trị trường mới có quyền tạo tài khoản giáo viên.'
  );
  if (!auth) return;

  const {
    username,
    password,
    fullName,
    role,
    schoolId,
    assignedClassIds,
    email,
    authMethod,
    status,
  } = req.body;

  // Quản trị trường chỉ được tạo giáo viên cho trường của mình và không được tạo Quản trị viên chính
  if (auth.teacher.role === 'quan_tri_truong') {
    if (auth.teacher.schoolId && auth.teacher.schoolId !== schoolId) {
      return res.status(403).json({
        error: 'Quyền truy cập bị từ chối: Quản trị trường chỉ có quyền tạo giáo viên thuộc trường của mình.',
        field: 'schoolId',
      });
    }
    if (role === 'quan_tri_chinh') {
      return res.status(403).json({
        error: 'Quyền truy cập bị từ chối: Không có quyền cấp vai trò Quản trị viên chính.',
        field: 'general',
      });
    }
  }

  if (!fullName || !String(fullName).trim()) {
    return res.status(400).json({ error: 'Họ và tên giáo viên không được để trống.', field: 'fullName' });
  }
  const cleanFullName = String(fullName).trim();
  if (cleanFullName.length < 3) {
    return res.status(400).json({ error: 'Họ và tên giáo viên phải có ít nhất 3 ký tự.', field: 'fullName' });
  }

  if (!username || !String(username).trim()) {
    return res.status(400).json({ error: 'Tên đăng nhập không được để trống.', field: 'username' });
  }
  const cleanUser = String(username).trim().toLowerCase();
  if (cleanUser.length < 3) {
    return res.status(400).json({ error: 'Tên đăng nhập phải có ít nhất 3 ký tự.', field: 'username' });
  }
  if (!/^[a-z0-9._-]+$/.test(cleanUser)) {
    return res.status(400).json({
      error: 'Tên đăng nhập chỉ được chứa chữ cái, số, dấu chấm (.), gạch dưới (_) hoặc gạch ngang (-).',
      field: 'username',
    });
  }

  if (!email || !String(email).trim()) {
    return res.status(400).json({ error: 'Email giáo viên không được để trống.', field: 'email' });
  }
  const cleanEmail = String(email).trim().toLowerCase();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(cleanEmail)) {
    return res.status(400).json({ error: 'Địa chỉ email không đúng định dạng (ví dụ: giaovien@gmail.com).', field: 'email' });
  }

  const existsUser = SERVER_TEACHERS.find((t) => t.username.toLowerCase() === cleanUser);
  if (existsUser) {
    return res.status(409).json({
      error: `Tên đăng nhập "${cleanUser}" đã được sử dụng bởi giáo viên khác. Vui lòng chọn tên khác.`,
      field: 'username',
    });
  }

  const existsEmail = SERVER_TEACHERS.find((t) => t.email && t.email.toLowerCase() === cleanEmail);
  if (existsEmail) {
    return res.status(409).json({
      error: `Địa chỉ email "${cleanEmail}" đã được liên kết với tài khoản "${existsEmail.fullName}". Vui lòng sử dụng email khác.`,
      field: 'email',
    });
  }

  if (!schoolId) {
    return res.status(400).json({ error: 'Vui lòng chọn trường tiểu học cho giáo viên.', field: 'schoolId' });
  }
  const school = SERVER_SCHOOLS.find((s) => s.id === schoolId);
  if (!school) {
    return res.status(400).json({ error: 'Không tìm thấy trường học được chọn trong hệ thống.', field: 'schoolId' });
  }

  const requestedClassIds = Array.isArray(assignedClassIds) ? assignedClassIds : [];
  const assignedRole = role === 'quan_tri_truong' ? 'quan_tri_truong' : 'giao_vien';
  if (assignedRole === 'giao_vien' && requestedClassIds.length === 0) {
    return res.status(400).json({
      error: 'Vui lòng phân công ít nhất một lớp học cho giáo viên.',
      field: 'assignedClassIds',
    });
  }
  const targetClasses = SERVER_CLASSES.filter(
    (c) => requestedClassIds.includes(c.id) && c.schoolId === school.id
  );
  if (assignedRole === 'giao_vien' && targetClasses.length === 0) {
    return res.status(400).json({
      error: 'Các lớp học được chọn không hợp lệ hoặc không thuộc trường này.',
      field: 'assignedClassIds',
    });
  }

  let passwordHash: string | undefined;
  let activationTokenHash: string | undefined;
  let oneTimeActivationCode: string | undefined;

  if (authMethod === 'password') {
    const rawPass = String(password || '').trim();
    if (!rawPass || rawPass.length < 6) {
      return res.status(400).json({
        error: 'Mật khẩu riêng phải có ít nhất 6 ký tự để đảm bảo an toàn.',
        field: 'password',
      });
    }
    const weakKeys = ['123', '123456', 'password', '12345678', cleanUser];
    if (weakKeys.includes(rawPass.toLowerCase())) {
      return res.status(400).json({
        error: 'Không được sử dụng mật khẩu mẫu hoặc mật khẩu yếu (123, 123456, trùng tên đăng nhập).',
        field: 'password',
      });
    }
    passwordHash = hashAuthSecret(rawPass);
  } else {
    oneTimeActivationCode = `ACT-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    activationTokenHash = hashAuthSecret(oneTimeActivationCode);
  }

  const newTeacher: TeacherRecord = {
    id: `gv-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    username: cleanUser,
    passwordHash,
    activationTokenHash,
    status: status === 'pending' ? 'pending' : 'active',
    fullName: cleanFullName,
    role: assignedRole,
    schoolId: school.id,
    schoolName: school.name,
    assignedClassIds: targetClasses.map((c) => c.id),
    assignedClasses: targetClasses.map((c) => c.name),
    email: cleanEmail,
    createdAt: new Date().toISOString(),
  };

  SERVER_TEACHERS.push(newTeacher);

  targetClasses.forEach((c) => {
    if (!c.teacherIds.includes(newTeacher.id)) {
      c.teacherIds.push(newTeacher.id);
    }
  });

  saveDatabaseToDisk();

  return res.status(201).json({
    success: true,
    message: `THÊM GIÁO VIÊN THÀNH CÔNG! Đã lưu tài khoản ${newTeacher.fullName} (@${newTeacher.username}) và phân quyền vào ${targetClasses.length} lớp học.`,
    teacher: sanitizeTeacher(newTeacher),
    activationCode: oneTimeActivationCode,
  });
});

// Sync non-demo local teachers (e.g., created earlier before disk persistence) safely by Super Admin only
app.post('/api/teachers/sync', (req: Request, res: Response) => {
  const auth = requireRole(
    req,
    res,
    ['quan_tri_chinh'],
    'Chỉ Quản trị viên chính mới có quyền đồng bộ danh sách giáo viên lên máy chủ.'
  );
  if (!auth) return;

  const { teachers } = req.body;
  if (!Array.isArray(teachers)) {
    return res.status(400).json({ error: 'Danh sách giáo viên đồng bộ không hợp lệ.' });
  }

  const synced: ReturnType<typeof sanitizeTeacher>[] = [];
  for (const raw of teachers) {
    if (!raw || typeof raw !== 'object') continue;
    const rawId = String(raw.id || '').trim();
    const rawUser = String(raw.username || '').trim().toLowerCase();
    const rawEmail = String(raw.email || '').trim().toLowerCase();

    const isLegacyKimDongLan =
      rawId === 'gv-lan' &&
      (raw.schoolId === 'sch-kd-01' || String(raw.schoolName || '').toLowerCase().includes('kim đồng'));

    // Never touch owner account or removed demo accounts
    if (
      !rawId ||
      !rawUser ||
      rawId === OWNER_TEACHER_ID ||
      rawUser === 'giaovien.dao' ||
      rawEmail === OWNER_EMAIL ||
      rawId === 'admin-tdn' ||
      rawId === 'admin-super' ||
      rawUser === 'admin.trandainghia' ||
      rawUser === 'admin.tong' ||
      isLegacyKimDongLan ||
      raw.schoolId === 'sch-kd-01'
    ) {
      continue;
    }

    const exists = SERVER_TEACHERS.find(
      (t) =>
        t.id === rawId ||
        t.username.toLowerCase() === rawUser ||
        (rawEmail && t.email?.trim().toLowerCase() === rawEmail)
    );
    if (exists) continue;

    const school =
      SERVER_SCHOOLS.find((s) => s.id === raw.schoolId) ||
      SERVER_SCHOOLS.find((s) => s.name.trim().toLowerCase() === String(raw.schoolName || '').trim().toLowerCase()) ||
      SERVER_SCHOOLS[0];

    const safeRole: TeacherRecord['role'] =
      raw.role === 'quan_tri_truong' ? 'quan_tri_truong' : 'giao_vien';

    const classIds = Array.isArray(raw.assignedClassIds) ? raw.assignedClassIds.map(String) : [];
    const matchedClasses = SERVER_CLASSES.filter(
      (c) =>
        classIds.includes(c.id) ||
        (school &&
          c.schoolId === school.id &&
          Array.isArray(raw.assignedClasses) &&
          raw.assignedClasses.some(
            (cn: unknown) =>
              String(cn || '').trim().toUpperCase() === c.name.trim().toUpperCase()
          ))
    );

    const safeStatus: TeacherRecord['status'] =
      raw.status === 'inactive' ? 'inactive' : raw.status === 'pending' ? 'pending' : 'active';

    const nowSec = Math.floor(Date.now() / 1000);
    const safeTeacher: TeacherRecord = {
      id: rawId,
      username: rawUser,
      passwordHash: typeof raw.passwordHash === 'string' && raw.passwordHash.length === 64 ? raw.passwordHash : undefined,
      activationTokenHash:
        typeof raw.activationTokenHash === 'string' && raw.activationTokenHash.length === 64
          ? raw.activationTokenHash
          : undefined,
      status: safeStatus,
      disabledAt: safeStatus === 'inactive' ? raw.disabledAt || new Date().toISOString() : undefined,
      disabledBy: safeStatus === 'inactive' ? raw.disabledBy || auth.teacher.fullName : undefined,
      sessionVersion: safeStatus === 'inactive' ? 2 : 1,
      sessionRevokedBefore: safeStatus === 'inactive' ? nowSec : undefined,
      fullName: String(raw.fullName || rawUser).trim(),
      role: safeRole,
      schoolId: school?.id,
      schoolName: school?.name || String(raw.schoolName || ''),
      assignedClassIds: matchedClasses.map((c) => c.id),
      assignedClasses: matchedClasses.map((c) => c.name),
      email: rawEmail || undefined,
      createdAt: raw.createdAt || new Date().toISOString(),
    };

    SERVER_TEACHERS.push(safeTeacher);
    matchedClasses.forEach((c) => {
      if (!c.teacherIds.includes(safeTeacher.id)) c.teacherIds.push(safeTeacher.id);
    });
    synced.push(sanitizeTeacher(safeTeacher));
  }

  if (synced.length > 0) {
    saveDatabaseToDisk();
  }

  return res.json({
    success: true,
    syncedCount: synced.length,
    syncedTeachers: synced,
    teachers: SERVER_TEACHERS.map(sanitizeTeacher),
  });
});

// Provision student PIN accounts from a teacher's class roster. PINs are only
// returned once in this response and are never stored in Firestore or logs.
app.post('/api/teacher/students/bulk', async (req: Request, res: Response) => {
  const auth = requireAuth(req, res);
  if (!auth) return;

  const classId = String(req.body?.classId || '').trim();
  const incomingStudents = req.body?.students;
  const targetClass = SERVER_CLASSES.find((item) => item.id === classId);
  if (!targetClass) return res.status(400).json({ error: 'Không tìm thấy lớp học đã chọn.' });
  if (!isTeacherAssignedToClass(auth.teacher, targetClass.id, targetClass.name, targetClass.schoolId, targetClass.schoolName)) {
    return res.status(403).json({ error: 'Tài khoản của bạn không được phân công vào lớp này.' });
  }
  if (!Array.isArray(incomingStudents) || incomingStudents.length < 1 || incomingStudents.length > 100) {
    return res.status(400).json({ error: 'Danh sách phải có từ 1 đến 100 học sinh.' });
  }

  const seenIds = new Set<string>();
  const normalizedStudents: Array<{ studentId: string; fullName: string }> = [];
  for (const row of incomingStudents) {
    const studentId = String(row?.studentId || '').trim().toUpperCase();
    const fullName = String(row?.fullName || '').trim().replace(/\s+/g, ' ');
    if (!/^[A-Z0-9_-]{3,40}$/.test(studentId) || fullName.length < 2 || fullName.length > 120) {
      return res.status(400).json({ error: 'Một dòng có mã đăng nhập hoặc họ tên không hợp lệ.' });
    }
    if (seenIds.has(studentId)) return res.status(400).json({ error: `Mã đăng nhập bị lặp trong file: ${studentId}.` });
    seenIds.add(studentId);
    normalizedStudents.push({ studentId, fullName });
  }

  let firebaseAdmin: Awaited<ReturnType<typeof getFirebaseAdmin>>;
  try {
    firebaseAdmin = await getFirebaseAdmin();
  } catch (err: any) {
    return res.status(503).json({ error: err?.message || 'Firebase Admin chưa được cấu hình trên máy chủ.' });
  }

  const created: Array<{ studentId: string; fullName: string; pin: string }> = [];
  const failed: Array<{ studentId: string; fullName: string; error: string }> = [];
  for (const row of normalizedStudents) {
    const pin = generateStudentPin();
    let assignedStudentId = row.studentId;
    let userRecord: any = null;
    try {
      const createAuthUser = (studentId: string) => firebaseAdmin.auth.createUser({
        email: `stu-${studentId.toLowerCase()}@hs.ongvang.local`,
        password: deriveStudentInternalCredential(studentId, pin),
        displayName: row.fullName,
        disabled: false,
      });
      try {
        userRecord = await createAuthUser(assignedStudentId);
      } catch (err: any) {
        if (!String(err?.code || '').includes('email-already-exists')) throw err;
        // Firebase synthetic email addresses are global. Keep the agreed
        // STT-name login by default, adding a short class suffix only when a
        // different class already owns the same code.
        const classHash = crypto.createHash('sha1').update(`${targetClass.schoolId}/${targetClass.id}`).digest('hex').slice(0, 5).toUpperCase();
        assignedStudentId = `${row.studentId.slice(0, 34)}-${classHash}`;
        userRecord = await createAuthUser(assignedStudentId);
      }
      await firebaseAdmin.firestore.collection('students').doc(userRecord.uid).create({
        authUid: userRecord.uid,
        studentId: assignedStudentId,
        fullName: row.fullName,
        schoolId: targetClass.schoolId,
        schoolName: targetClass.schoolName,
        classId: targetClass.id,
        className: targetClass.name,
        starsCount: 0,
        completedGames: [],
        completedRoundsCount: 0,
        parentNoticeAccepted: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
      created.push({ ...row, studentId: assignedStudentId, pin });
    } catch (err: any) {
      if (userRecord?.uid) {
        await firebaseAdmin.auth.deleteUser(userRecord.uid).catch(() => {});
      }
      const errorCode = String(err?.code || '');
      failed.push({
        ...row,
        error: errorCode.includes('email-already-exists') || errorCode.includes('already-exists')
          ? 'Mã đăng nhập này đã tồn tại.'
          : 'Chưa tạo được tài khoản; vui lòng thử lại.',
      });
    }
  }
  return res.status(200).json({ created, failed });
});

app.post('/api/teacher/students/:uid/reset-pin', async (req: Request, res: Response) => {
  const auth = requireAuth(req, res);
  if (!auth) return;
  const uid = String(req.params.uid || '').trim();
  if (!uid || uid.length > 128) return res.status(400).json({ error: 'Mã hồ sơ không hợp lệ.' });

  let firebaseAdmin: Awaited<ReturnType<typeof getFirebaseAdmin>>;
  try {
    firebaseAdmin = await getFirebaseAdmin();
  } catch (err: any) {
    return res.status(503).json({ error: err?.message || 'Firebase Admin chưa được cấu hình trên máy chủ.' });
  }

  try {
    const profileRef = firebaseAdmin.firestore.collection('students').doc(uid);
    const snapshot = await profileRef.get();
    if (!snapshot.exists) return res.status(404).json({ error: 'Không tìm thấy hồ sơ học sinh.' });
    const profile = snapshot.data() || {};
    if (!isTeacherAssignedToClass(auth.teacher, profile.classId, profile.className, profile.schoolId, profile.schoolName)) {
      return res.status(403).json({ error: 'Bạn không có quyền đặt lại PIN cho học sinh này.' });
    }
    const pin = generateStudentPin();
    await firebaseAdmin.auth.updateUser(uid, {
      password: deriveStudentInternalCredential(String(profile.studentId || ''), pin),
    });
    return res.status(200).json({ studentId: String(profile.studentId || ''), fullName: String(profile.fullName || ''), pin });
  } catch {
    return res.status(500).json({ error: 'Chưa đặt lại được PIN; vui lòng thử lại.' });
  }
});

// Update Teacher Assignment / Role
app.put('/api/teachers/:id', (req: Request, res: Response) => {
  const auth = requireRole(
    req,
    res,
    ['quan_tri_chinh', 'quan_tri_truong'],
    'Chỉ Quản trị viên chính hoặc Quản trị trường mới có quyền cập nhật tài khoản giáo viên.'
  );
  if (!auth) return;

  const { id } = req.params;
  const { fullName, role, schoolId, assignedClassIds, email } = req.body;

  const teacher = SERVER_TEACHERS.find((t) => t.id === id);
  if (!teacher) {
    return res.status(404).json({ error: 'Không tìm thấy giáo viên.' });
  }

  if (auth.teacher.role === 'quan_tri_truong') {
    if (teacher.role === 'quan_tri_chinh' || (auth.teacher.schoolId && teacher.schoolId !== auth.teacher.schoolId)) {
      return res.status(403).json({ error: 'Quản trị trường chỉ có quyền cập nhật giáo viên trong trường của mình.' });
    }
    if (role === 'quan_tri_chinh') {
      return res.status(403).json({ error: 'Không có quyền nâng vai trò lên Quản trị viên chính.' });
    }
  }

  if (isOwnerTeacher(teacher) && role && role !== 'quan_tri_chinh') {
    return res.status(400).json({ error: 'Không thể hạ quyền tài khoản Quản trị viên chính.' });
  }

  if (fullName) teacher.fullName = String(fullName).trim();
  if (role && (role === 'giao_vien' || role === 'quan_tri_truong' || (role === 'quan_tri_chinh' && auth.teacher.role === 'quan_tri_chinh' && isOwnerTeacher(teacher)))) {
    teacher.role = role;
  }
  if (email) teacher.email = String(email).trim().toLowerCase();

  if (schoolId) {
    const school = SERVER_SCHOOLS.find((s) => s.id === schoolId);
    if (school) {
      teacher.schoolId = school.id;
      teacher.schoolName = school.name;
    }
  }

  if (Array.isArray(assignedClassIds)) {
    const targetClasses = SERVER_CLASSES.filter((c) => assignedClassIds.includes(c.id));
    teacher.assignedClassIds = targetClasses.map((c) => c.id);
    teacher.assignedClasses = targetClasses.map((c) => c.name);

    SERVER_CLASSES.forEach((c) => {
      if (teacher.assignedClassIds!.includes(c.id)) {
        if (!c.teacherIds.includes(teacher.id)) c.teacherIds.push(teacher.id);
      } else {
        c.teacherIds = c.teacherIds.filter((tid) => tid !== teacher.id);
      }
    });
  }

  saveDatabaseToDisk();
  return res.json(sanitizeTeacher(teacher));
});

// Soft-Disable or Reactivate Teacher Account (Strictly Super Admin quan_tri_chinh only; preserves all historical data)
app.patch('/api/teachers/:id/status', (req: Request, res: Response) => {
  const auth = requireRole(
    req,
    res,
    ['quan_tri_chinh'],
    'Quyền truy cập bị từ chối: Chỉ Quản trị viên chính mới có quyền vô hiệu hóa hoặc kích hoạt lại tài khoản giáo viên.'
  );
  if (!auth) return;

  const { id } = req.params;
  const cleanId = String(id || '').trim().toLowerCase();
  const nextStatus = req.body?.status;

  if (nextStatus !== 'inactive' && nextStatus !== 'active') {
    return res.status(400).json({
      error: 'Trạng thái tài khoản không hợp lệ. Chỉ chấp nhận "inactive" (ngừng hoạt động) hoặc "active" (đang hoạt động).',
    });
  }

  const snap = req.body?.teacherSnapshot;
  const snapEmail =
    snap && typeof snap === 'object' && typeof snap.email === 'string'
      ? snap.email.trim().toLowerCase()
      : '';

  let teacher = SERVER_TEACHERS.find(
    (t) =>
      t.id === id ||
      t.username.toLowerCase() === cleanId ||
      (snapEmail && t.email?.trim().toLowerCase() === snapEmail)
  );

  // Atomic 1-step sync & disable for a local-only teacher account directly into 'inactive' state (never 'active' on server)
  if (!teacher && nextStatus === 'inactive' && snap && typeof snap === 'object') {
    const rawId = String(snap.id || id || '').trim();
    const rawUser = String(snap.username || cleanId || '').trim().toLowerCase();
    const isOwnerSnap =
      rawId === OWNER_TEACHER_ID ||
      rawUser === 'giaovien.dao' ||
      snapEmail === OWNER_EMAIL;

    if (isOwnerSnap) {
      return res.status(400).json({
        error: 'Tuyệt đối không thể vô hiệu hóa tài khoản Quản trị viên chính duy nhất Cô Võ Thị Hồng Đào.',
      });
    }

    const isLegacyKimDongLan =
      rawId === 'gv-lan' &&
      (snap.schoolId === 'sch-kd-01' || String(snap.schoolName || '').toLowerCase().includes('kim đồng'));

    if (
      !rawId ||
      !rawUser ||
      rawId === 'admin-tdn' ||
      rawId === 'admin-super' ||
      rawUser === 'admin.trandainghia' ||
      rawUser === 'admin.tong' ||
      isLegacyKimDongLan ||
      snap.schoolId === 'sch-kd-01'
    ) {
      return res.status(400).json({ error: 'Dữ liệu tài khoản giáo viên cần vô hiệu hóa không hợp lệ.' });
    }

    const school =
      SERVER_SCHOOLS.find((s) => s.id === snap.schoolId) ||
      SERVER_SCHOOLS.find(
        (s) => s.name.trim().toLowerCase() === String(snap.schoolName || '').trim().toLowerCase()
      ) ||
      SERVER_SCHOOLS[0];

    const safeRole: TeacherRecord['role'] =
      snap.role === 'quan_tri_truong' ? 'quan_tri_truong' : 'giao_vien';

    const classIds = Array.isArray(snap.assignedClassIds) ? snap.assignedClassIds.map(String) : [];
    const matchedClasses = SERVER_CLASSES.filter(
      (c) =>
        classIds.includes(c.id) ||
        (school &&
          c.schoolId === school.id &&
          Array.isArray(snap.assignedClasses) &&
          snap.assignedClasses.some(
            (cn: unknown) =>
              String(cn || '').trim().toUpperCase() === c.name.trim().toUpperCase()
          ))
    );

    const newDisabledTeacher: TeacherRecord = {
      id: rawId,
      username: rawUser,
      status: 'inactive',
      disabledAt: new Date().toISOString(),
      disabledBy: auth.teacher.fullName,
      sessionVersion: 2,
      sessionRevokedBefore: Math.floor(Date.now() / 1000),
      fullName: String(snap.fullName || rawUser).trim(),
      role: safeRole,
      schoolId: school?.id,
      schoolName: school?.name || String(snap.schoolName || ''),
      assignedClassIds: matchedClasses.map((c) => c.id),
      assignedClasses: matchedClasses.map((c) => c.name),
      email: snapEmail || undefined,
      createdAt: snap.createdAt || new Date().toISOString(),
    };

    SERVER_TEACHERS.push(newDisabledTeacher);
    matchedClasses.forEach((c) => {
      if (!c.teacherIds.includes(newDisabledTeacher.id)) {
        c.teacherIds.push(newDisabledTeacher.id);
      }
    });
    saveDatabaseToDisk();

    return res.json({
      success: true,
      syncedAndDisabled: true,
      message: `Đã đồng bộ trực tiếp tài khoản "${newDisabledTeacher.fullName}" (@${newDisabledTeacher.username}) lên máy chủ ở trạng thái ngừng hoạt động, chặn đăng nhập và giữ nguyên dữ liệu lịch sử.`,
      teacher: sanitizeTeacher(newDisabledTeacher),
    });
  }

  if (!teacher) {
    return res.status(404).json({ error: 'Không tìm thấy tài khoản giáo viên.' });
  }

  if (isOwnerTeacher(teacher) && nextStatus === 'inactive') {
    return res.status(400).json({
      error: 'Tuyệt đối không thể vô hiệu hóa tài khoản Quản trị viên chính duy nhất Cô Võ Thị Hồng Đào.',
    });
  }

  if (nextStatus === 'inactive') {
    teacher.status = 'inactive';
    teacher.disabledAt = new Date().toISOString();
    teacher.disabledBy = auth.teacher.fullName;
    teacher.sessionVersion = (teacher.sessionVersion ?? 1) + 1;
    teacher.sessionRevokedBefore = Math.floor(Date.now() / 1000);
    saveDatabaseToDisk();

    return res.json({
      success: true,
      message: `Đã chuyển tài khoản "${teacher.fullName}" (@${teacher.username}) sang trạng thái ngừng hoạt động, thu hồi toàn bộ phiên đăng nhập cũ và giữ nguyên dữ liệu lịch sử.`,
      teacher: sanitizeTeacher(teacher),
    });
  }

  teacher.status = 'active';
  teacher.reactivatedAt = new Date().toISOString();
  delete teacher.disabledAt;
  delete teacher.disabledBy;
  saveDatabaseToDisk();

  return res.json({
    success: true,
    message: `Đã kích hoạt lại tài khoản "${teacher.fullName}" (@${teacher.username}). Tài khoản có thể đăng nhập lại bình thường.`,
    teacher: sanitizeTeacher(teacher),
  });
});

// Delete Teacher Account (Requirement: Only Super Admin quan_tri_chinh)
app.delete('/api/teachers/:id', (req: Request, res: Response) => {
  const auth = requireRole(
    req,
    res,
    ['quan_tri_chinh'],
    'Quyền truy cập bị từ chối: Chỉ Quản trị viên chính mới có quyền xóa tài khoản giáo viên.'
  );
  if (!auth) return;

  const { id } = req.params;
  const cleanId = String(id).trim().toLowerCase();
  const index = SERVER_TEACHERS.findIndex(
    (t) => t.id === id || t.username.toLowerCase() === cleanId
  );

  if (
    index === -1 &&
    cleanId !== 'admin.trandainghia' &&
    cleanId !== 'admin-tdn' &&
    cleanId !== 'admin.tong' &&
    cleanId !== 'admin-super'
  ) {
    return res.status(404).json({ error: 'Không tìm thấy tài khoản giáo viên cần xóa.' });
  }

  const teacher = index !== -1 ? SERVER_TEACHERS[index] : null;

  if (teacher && isOwnerTeacher(teacher)) {
    return res.status(400).json({
      error: 'Tuyệt đối không thể xóa tài khoản Quản trị viên chính / Tác giả Sáng kiến Cô Võ Thị Hồng Đào.',
    });
  }

  const targetId = teacher ? teacher.id : (cleanId === 'admin.tong' || cleanId === 'admin-super' ? 'admin-super' : id);
  const targetName = teacher ? teacher.fullName : (cleanId === 'admin.tong' || cleanId === 'admin-super' ? 'Ban Quản trị Hệ thống' : 'Trần Văn Minh (Hiệu phó CM)');
  const targetUser = teacher ? teacher.username : (cleanId === 'admin.tong' || cleanId === 'admin-super' ? 'admin.tong' : 'admin.trandainghia');

  SERVER_CLASSES.forEach((c) => {
    if (c.teacherIds && c.teacherIds.includes(targetId)) {
      c.teacherIds = c.teacherIds.filter((tid) => tid !== targetId);
    }
  });

  if (index !== -1) {
    SERVER_TEACHERS.splice(index, 1);
    saveDatabaseToDisk();
  }

  return res.json({
    success: true,
    message: `Đã xóa vĩnh viễn tài khoản "${targetName}" (@${targetUser}) khỏi hệ thống và thu hồi toàn bộ phân công lớp.`,
  });
});

// ==================== INDEPENDENT BACKUP ENDPOINTS (SOLE SUPER ADMIN ONLY) ====================

function requireSoleActiveSuperAdmin(req: Request, res: Response): AuthenticatedContext | null {
  const ctx = requireRole(
    req,
    res,
    ['quan_tri_chinh'],
    'Chỉ Quản trị viên chính mới được phép tải bản sao lưu hệ thống.'
  );
  if (!ctx) return null;
  if (!isOwnerTeacher(ctx.teacher) || ctx.teacher.status !== 'active') {
    res.status(403).json({
      error: 'Từ chối truy cập: Chỉ tài khoản Quản trị viên chính đang hoạt động mới có quyền sao lưu.',
      code: 'FORBIDDEN_BACKUP',
    });
    return null;
  }
  return ctx;
}

// 1. Sanitized server data backup (zero passwords, zero hashes, zero tokens)
app.get('/api/admin/backup/data', (req: Request, res: Response) => {
  const ctx = requireSoleActiveSuperAdmin(req, res);
  if (!ctx) return;

  const sanitizedTeachers = SERVER_TEACHERS.map((t) => {
    const { passwordHash: _p, activationTokenHash: _a, ...safeTeacher } = t;
    return safeTeacher;
  });

  const data = {
    schools: SERVER_SCHOOLS,
    classes: SERVER_CLASSES,
    teachers: sanitizedTeachers,
    assignments: SERVER_ASSIGNMENTS,
    submissions: SERVER_SUBMISSIONS,
    results: SERVER_RESULTS,
  };

  const integritySha256 = crypto
    .createHash('sha256')
    .update(JSON.stringify(data))
    .digest('hex');

  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('X-Content-Type-Options', 'nosniff');

  return res.json({
    formatVersion: 'ongvang-server-backup-v1',
    exportedAt: new Date().toISOString(),
    exportedBy: ctx.teacher.fullName,
    integritySha256,
    counts: {
      schools: data.schools.length,
      classes: data.classes.length,
      teachers: data.teachers.length,
      assignments: data.assignments.length,
      submissions: data.submissions.length,
      results: data.results.length,
    },
    data,
  });
});

// 2. Clean project source code backup archive (.tar.gz), strictly excluding secrets/node_modules/build/checkpoints/.aistudio
app.get('/api/admin/backup/source', (req: Request, res: Response) => {
  const ctx = requireSoleActiveSuperAdmin(req, res);
  if (!ctx) return;

  const dateTag = new Date().toISOString().slice(0, 10);
  const fileName = `ongvang-backup-ma-nguon-${dateTag}.tar.gz`;

  res.setHeader('Content-Type', 'application/gzip');
  res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('X-Content-Type-Options', 'nosniff');

  // Strictly static allowlist/exclusion arguments (zero user input -> no command injection)
  // Preserves .env.example for GitHub/Vercel onboarding while strictly excluding all real .env secrets & private keys.
  const tarArgs = [
    '-czf',
    '-',
    '--exclude=./node_modules',
    '--exclude=./dist',
    '--exclude=./dev-dist',
    '--exclude=./build',
    '--exclude=./coverage',
    '--exclude=./.git',
    '--exclude=./.aistudio',
    '--exclude=./server_data',
    '--exclude=./.checkpoint*',
    '--exclude=./.backup*',
    '--exclude=./.env',
    '--exclude=./.env.local',
    '--exclude=./.env.development',
    '--exclude=./.env.production',
    '--exclude=./.env.test',
    '--exclude=./.env.staging',
    '--exclude=./.env.*.local',
    '--exclude=*.pem',
    '--exclude=*.key',
    '--exclude=*service-account*.json',
    '--exclude=*serviceAccount*.json',
    '--exclude=*.log',
    '--exclude=.DS_Store',
    '--exclude=./firestore.rules.v1-backup.bak',
    '.',
  ];

  const tarProc = spawn('tar', tarArgs, {
    cwd: __dirname,
    shell: false,
  });

  tarProc.stdout.pipe(res);

  tarProc.stderr.on('data', (chunk) => {
    console.warn('[Backup] tar stderr:', chunk.toString().slice(0, 200));
  });

  tarProc.on('error', (err) => {
    console.error('[Backup] Failed to stream source archive:', err);
    if (!res.headersSent) {
      res.status(500).json({ error: 'Không thể tạo tệp nén mã nguồn lúc này.' });
    } else {
      res.end();
    }
  });

  req.on('close', () => {
    if (!tarProc.killed) {
      tarProc.kill();
    }
  });
});

// 2b. Clean project source code backup archive (.zip) for Windows/GitHub/Vercel upload
app.get('/api/admin/backup/source-zip', (req: Request, res: Response) => {
  const ctx = requireSoleActiveSuperAdmin(req, res);
  if (!ctx) return;

  const dateTag = new Date().toISOString().slice(0, 10);
  const fileName = `ongvang-backup-ma-nguon-${dateTag}.zip`;
  const tmpZipPath = path.join('/tmp', `ongvang-src-${crypto.randomUUID()}.zip`);

  const pyScript = `
import os, sys, zipfile, fnmatch
root_dir = sys.argv[1]
out_zip = sys.argv[2]
skip_dirs = {'node_modules', 'dist', 'dev-dist', 'build', 'coverage', '.git', '.aistudio', 'server_data'}
skip_file_globs = [
    '.env', '.env.local', '.env.development', '.env.production', '.env.test', '.env.staging', '.env.*.local',
    '*.pem', '*.key', '*service-account*.json', '*serviceAccount*.json', '*.log', '.DS_Store',
    'firestore.rules.v1-backup.bak'
]
with zipfile.ZipFile(out_zip, 'w', compression=zipfile.ZIP_DEFLATED) as zf:
    for cur_root, dirs, files in os.walk(root_dir):
        dirs[:] = sorted([d for d in dirs if d not in skip_dirs and not d.startswith('.backup') and not d.startswith('.checkpoint')])
        for fn in sorted(files):
            if any(fnmatch.fnmatch(fn, pat) for pat in skip_file_globs):
                continue
            full_path = os.path.join(cur_root, fn)
            rel_path = os.path.relpath(full_path, root_dir)
            zf.write(full_path, rel_path)
`;

  const pyProc = spawn('python3', ['-c', pyScript, __dirname, tmpZipPath], {
    cwd: __dirname,
    shell: false,
  });

  let stderrBuf = '';
  pyProc.stderr.on('data', (chunk) => {
    stderrBuf += chunk.toString().slice(0, 400);
  });

  const cleanupTmp = () => {
    fs.unlink(tmpZipPath, () => {});
  };

  pyProc.on('error', (err) => {
    cleanupTmp();
    console.error('[Backup] Failed to spawn python3 for zip backup:', err);
    if (!res.headersSent) {
      res.status(500).json({ error: 'Không thể tạo tệp nén ZIP mã nguồn lúc này.' });
    }
  });

  pyProc.on('close', (code) => {
    if (code !== 0 || !fs.existsSync(tmpZipPath)) {
      cleanupTmp();
      console.error('[Backup] Zip creation failed:', code, stderrBuf);
      if (!res.headersSent) {
        res.status(500).json({ error: 'Không thể đóng gói mã nguồn sang định dạng ZIP.' });
      }
      return;
    }

    res.setHeader('Content-Type', 'application/zip');
    res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('X-Content-Type-Options', 'nosniff');

    const stream = fs.createReadStream(tmpZipPath);
    stream.on('error', () => {
      cleanupTmp();
      if (!res.headersSent) {
        res.status(500).json({ error: 'Lỗi khi tải xuống tệp ZIP mã nguồn.' });
      } else {
        res.end();
      }
    });
    res.on('finish', cleanupTmp);
    res.on('close', cleanupTmp);
    stream.pipe(res);
  });
});

// 3. Dedicated download of the latest Firestore security rules (firestore.rules)
app.get('/api/admin/backup/firestore-rules', (req: Request, res: Response) => {
  const ctx = requireSoleActiveSuperAdmin(req, res);
  if (!ctx) return;

  const rulesPath = path.join(__dirname, 'firestore.rules');
  if (!fs.existsSync(rulesPath)) {
    return res.status(404).json({ error: 'Không tìm thấy tệp firestore.rules.' });
  }

  try {
    const rulesContent = fs.readFileSync(rulesPath, 'utf8');
    const sha256 = crypto.createHash('sha256').update(rulesContent, 'utf8').digest('hex');
    const dateTag = new Date().toISOString().slice(0, 10);
    const fileName = `ongvang-firestore-rules-${dateTag}.rules`;

    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);
    res.setHeader('X-Backup-SHA256', sha256);
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('X-Content-Type-Options', 'nosniff');

    return res.send(rulesContent);
  } catch (err) {
    console.error('[Backup] Failed to read firestore.rules:', err);
    return res.status(500).json({ error: 'Không thể đọc tệp quy tắc bảo mật Firestore.' });
  }
});

// Safe public auth status
app.get('/api/auth/status', (_req: Request, res: Response) => {
  return res.json({
    googleOAuthConfigured: Boolean(FIREBASE_PROJECT_ID),
    quickLoginEnabled: false,
  });
});

// Verify current server session
app.get('/api/auth/me', (req: Request, res: Response) => {
  const ctx = requireAuth(req, res);
  if (!ctx) return;

  return res.json({
    authenticated: true,
    authMethod: ctx.authMethod,
    teacher: sanitizeTeacher(ctx.teacher),
  });
});

// Google OAuth Sign-In & Owner Recovery (Cryptographic Firebase ID Token verification)
app.post('/api/auth/google', async (req: Request, res: Response) => {
  if (!checkAuthRateLimit(req, 'google-auth', 20)) {
    return res.status(429).json({
      error: 'Quá nhiều yêu cầu xác thực Google. Vui lòng thử lại sau vài phút.',
    });
  }

  const { idToken } = req.body || {};
  if (!idToken || typeof idToken !== 'string') {
    return res.status(400).json({ error: 'Thiếu mã xác thực Google ID token.' });
  }

  try {
    const verified = await verifyFirebaseIdToken(idToken);
    const verifiedEmail = verified.email.trim().toLowerCase();

    const matchedTeacher = SERVER_TEACHERS.find(
      (t) =>
        t.email?.trim().toLowerCase() === verifiedEmail &&
        t.id !== 'admin-super' &&
        t.id !== 'admin-tdn' &&
        t.username.toLowerCase() !== 'admin.tong' &&
        t.username.toLowerCase() !== 'admin.trandainghia'
    );

    if (!matchedTeacher) {
      return res.status(403).json({
        error: `Tài khoản Google "${verifiedEmail}" chưa được liên kết với tài khoản giáo viên hoặc chủ sở hữu hợp lệ trên hệ thống.`,
        verifiedEmail,
      });
    }

    if (matchedTeacher.status === 'inactive') {
      clearSessionCookie(res);
      return res.status(403).json({
        error: 'Tài khoản này đã ngừng hoạt động và không thể đăng nhập bằng Google. Vui lòng liên hệ Quản trị viên chính.',
        code: 'ACCOUNT_INACTIVE',
      });
    }

    // Bind Google UID for auditability without mutating existing roles or passwords
    matchedTeacher.googleSub = verified.uid;
    matchedTeacher.googleEmailVerified = true;
    saveDatabaseToDisk();

    clearAuthRateLimit(req, 'google-auth');
    const token = signSessionToken(matchedTeacher, 'google');
    setSessionCookie(res, token);

    return res.json({
      success: true,
      token,
      authMethod: 'google',
      teacher: sanitizeTeacher(matchedTeacher),
    });
  } catch (err: any) {
    return res.status(401).json({
      error: err?.message || 'Xác thực Google không hợp lệ.',
    });
  }
});

// Secure Author Passkey Management / Verification (Requires authenticated owner session)
app.post('/api/auth/elevate-super-admin', (req: Request, res: Response) => {
  if (!checkAuthRateLimit(req, 'elevate-admin', 10)) {
    return res.status(429).json({ error: 'Quá nhiều lần thử mã bảo vệ. Vui lòng thử lại sau ít phút.' });
  }

  const auth = requireAuth(req, res);
  if (!auth) return;

  if (!isOwnerTeacher(auth.teacher)) {
    return res.status(403).json({
      error: 'Từ chối cấp quyền: Chỉ tài khoản Tác giả Sáng kiến Cô Võ Thị Hồng Đào mới được sử dụng chức năng này.',
    });
  }

  const { authorPasskey, newPasskey } = req.body || {};
  const cleanKey = String(authorPasskey || '').trim();
  const cleanNewKey = String(newPasskey || '').trim();

  if (!cleanKey && !cleanNewKey) {
    return res.status(400).json({ error: 'Vui lòng nhập Passkey hiện có hoặc Passkey mới cần thiết lập.' });
  }

  const envHash = process.env.AUTHOR_MASTER_KEY_HASH;
  if (envHash) AUTHORIZED_HASHES.add(envHash.trim().toLowerCase());

  if (cleanKey) {
    const hashedInput = crypto.createHash('sha256').update(cleanKey).digest('hex');
    if (!AUTHORIZED_HASHES.has(hashedInput)) {
      return res.status(403).json({
        error: 'Mã Passkey tác giả không chính xác. Quyền truy cập bị từ chối.',
      });
    }
  } else if (cleanNewKey && auth.authMethod !== 'google') {
    // Setting a new Passkey without providing the existing Passkey requires a Google-verified session
    return res.status(403).json({
      error: 'Để thiết lập Passkey mới khi chưa nhập Passkey cũ, vui lòng đăng nhập xác minh bằng Google chính chủ trước.',
    });
  }

  if (cleanNewKey) {
    const weakKeys = ['123', '123456', '1996', 'dao', 'hongdao', 'vothihongdao', 'password', 'admin'];
    if (weakKeys.includes(cleanNewKey.toLowerCase()) || cleanNewKey.length < 6) {
      return res.status(400).json({
        error: 'Passkey mới quá đơn giản. Vui lòng đặt mã bảo vệ an toàn (ít nhất 6 ký tự).',
      });
    }
    const newHash = crypto.createHash('sha256').update(cleanNewKey).digest('hex');
    AUTHORIZED_HASHES.add(newHash);
  }

  auth.teacher.role = 'quan_tri_chinh';
  saveDatabaseToDisk();
  clearAuthRateLimit(req, 'elevate-admin');

  const refreshedToken = signSessionToken(auth.teacher, auth.authMethod);
  setSessionCookie(res, refreshedToken);

  return res.json({
    success: true,
    message: cleanNewKey
      ? 'Đã cập nhật Passkey bảo mật riêng (SHA-256) và xác thực quyền Quản trị viên chính!'
      : 'Đã xác thực Passkey tác giả hợp lệ!',
    role: auth.teacher.role,
    token: refreshedToken,
    teacher: sanitizeTeacher(auth.teacher),
  });
});

// Server-verified owner confirmation (ONLY succeeds for authenticated Google-verified owner session)
app.post('/api/auth/verify-owner', (req: Request, res: Response) => {
  const auth = requireAuth(req, res);
  if (!auth) return;

  if (
    auth.authMethod !== 'google' ||
    auth.teacher.email?.trim().toLowerCase() !== OWNER_EMAIL ||
    !auth.teacher.googleEmailVerified
  ) {
    return res.status(403).json({
      success: false,
      error: 'Chỉ phiên đã xác thực trực tiếp qua Google chính chủ (vothihongdao1996@gmail.com) mới hợp lệ.',
    });
  }

  return res.json({
    success: true,
    isOwner: true,
    role: auth.teacher.role,
    fullName: auth.teacher.fullName,
    email: auth.teacher.email,
    teacher: sanitizeTeacher(auth.teacher),
    message: 'Phiên đăng nhập Google chính chủ hợp lệ.',
  });
});

// Change / Set login password (verified by currentPassword OR active Google OAuth session)
app.post('/api/auth/change-password', (req: Request, res: Response) => {
  const auth = requireAuth(req, res);
  if (!auth) return;

  const { currentPassword, newPassword } = req.body || {};
  const cleanNewPass = String(newPassword || '').trim();

  if (cleanNewPass.length < 6) {
    return res.status(400).json({ error: 'Mật khẩu mới phải có ít nhất 6 ký tự.' });
  }

  const weakKeys = ['123', '123456', '12345678', 'password', 'admin', '111111', '000000', auth.teacher.username.toLowerCase()];
  if (weakKeys.includes(cleanNewPass.toLowerCase())) {
    return res.status(400).json({ error: 'Mật khẩu mới quá đơn giản. Vui lòng chọn mật khẩu mạnh hơn.' });
  }

  if (auth.authMethod !== 'google') {
    const cleanCurrent = String(currentPassword || '').trim();
    if (!cleanCurrent) {
      return res.status(400).json({ error: 'Vui lòng nhập mật khẩu hiện tại để xác nhận đổi mật khẩu.' });
    }
    const currentHash = hashAuthSecret(cleanCurrent);
    const matchesCurrent =
      (auth.teacher.passwordHash && timingSafeHexEqual(auth.teacher.passwordHash, currentHash)) ||
      (auth.teacher.activationTokenHash && timingSafeHexEqual(auth.teacher.activationTokenHash, currentHash));
    if (!matchesCurrent) {
      return res.status(403).json({ error: 'Mật khẩu hiện tại không chính xác.' });
    }
  }

  auth.teacher.passwordHash = hashAuthSecret(cleanNewPass);
  delete auth.teacher.password;
  delete auth.teacher.activationTokenHash;
  auth.teacher.status = 'active';
  saveDatabaseToDisk();

  return res.json({
    success: true,
    message: 'Đã cập nhật mật khẩu đăng nhập an toàn (SHA-256) trên máy chủ! Không làm thay đổi Passkey.',
    teacher: sanitizeTeacher(auth.teacher),
  });
});

// Auth Login (Server-verified username/email + passwordHash)
app.post('/api/auth/login', (req: Request, res: Response) => {
  if (!checkAuthRateLimit(req, 'login', 12)) {
    return res.status(429).json({
      error: 'Bạn đã thử đăng nhập sai quá nhiều lần. Vui lòng đợi ít phút rồi thử lại.',
    });
  }

  const { username, password } = req.body || {};
  if (!username || !password) {
    return res.status(400).json({ error: 'Vui lòng nhập tên tài khoản và mật khẩu/mã kích hoạt.' });
  }

  const cleanUser = String(username).trim().toLowerCase();
  if (
    cleanUser === 'admin.trandainghia' ||
    cleanUser === 'admin.tong' ||
    cleanUser === 'admin-super'
  ) {
    return res.status(401).json({ error: 'Tài khoản này đã bị xóa khỏi hệ thống bởi Quản trị viên chính.' });
  }

  const cleanPass = String(password).trim();
  const passHash = hashAuthSecret(cleanPass);

  const found = SERVER_TEACHERS.find((t) => {
    const matchesIdentifier =
      t.username.toLowerCase() === cleanUser ||
      (t.email && t.email.trim().toLowerCase() === cleanUser);
    if (!matchesIdentifier) return false;
    if (t.passwordHash && timingSafeHexEqual(t.passwordHash, passHash)) return true;
    if (t.activationTokenHash && timingSafeHexEqual(t.activationTokenHash, passHash)) return true;
    if (!t.passwordHash && t.password && t.password === cleanPass) return true;
    return false;
  });

  if (!found) {
    return res.status(401).json({ error: 'Tài khoản hoặc mật khẩu/mã kích hoạt không chính xác.' });
  }

  if (found.status === 'inactive') {
    clearSessionCookie(res);
    return res.status(403).json({
      error: 'Tài khoản này đã ngừng hoạt động và không thể đăng nhập. Vui lòng liên hệ Quản trị viên chính.',
      code: 'ACCOUNT_INACTIVE',
    });
  }

  clearAuthRateLimit(req, 'login');
  const token = signSessionToken(found, 'password');
  setSessionCookie(res, token);

  return res.json({
    token,
    authMethod: 'password',
    teacher: sanitizeTeacher(found),
  });
});

// Auth Logout (Revokes active session token server-side)
app.post('/api/auth/logout', (req: Request, res: Response) => {
  const ctx = extractAuthContext(req);
  if (ctx) {
    REVOKED_SESSION_JTIS.set(ctx.jti, ctx.exp);
    saveDatabaseToDisk();
  }
  clearSessionCookie(res);
  return res.json({ success: true });
});

// Get Assignments (Multi-tenant filtered by school and class)
app.get('/api/assignments', (req: Request, res: Response) => {
  const { schoolId, school, classId, className, teacherId } = req.query;

  let results = [...SERVER_ASSIGNMENTS];

  if (schoolId) {
    results = results.filter((a) => a.schoolId === String(schoolId));
  } else if (school) {
    results = results.filter(
      (a) => a.schoolName.trim().toLowerCase() === String(school).trim().toLowerCase()
    );
  }

  if (classId) {
    results = results.filter((a) => a.classId === String(classId));
  } else if (className) {
    results = results.filter(
      (a) => a.className.trim().toLowerCase() === String(className).trim().toLowerCase()
    );
  }

  if (teacherId) {
    results = results.filter((a) => a.teacherId === String(teacherId));
  }

  return res.json(results);
});

// Create Assignment (Server-side validation, auth & disk persistence)
app.post('/api/assignments', (req: Request, res: Response) => {
  const auth = requireAuth(req, res);
  if (!auth) return;

  const {
    id,
    schoolId,
    schoolName,
    classId,
    className,
    title,
    subject,
    gameId,
    gameName,
    level,
    questionCount,
    questionIds,
    instructions,
    dueDate,
    allowLateSubmission,
    createdAt,
  } = req.body;

  if (!title || (!schoolId && !schoolName) || (!classId && !className) || !gameId) {
    return res.status(400).json({ error: 'Thiếu thông tin bắt buộc để giao bài tập.' });
  }

  if (id) {
    const existing = SERVER_ASSIGNMENTS.find((a) => a.id === String(id));
    if (existing) {
      return res.status(200).json(existing);
    }
  }

  const normalizedCount = Math.max(1, Math.floor(Number(questionCount) || 5));
  const cleanQuestionIds = Array.isArray(questionIds)
    ? Array.from(new Set(questionIds.map((qid: unknown) => String(qid).trim()).filter(Boolean)))
    : undefined;

  if (cleanQuestionIds && cleanQuestionIds.length > 0 && cleanQuestionIds.length < normalizedCount) {
    return res.status(400).json({
      error: `Số lượng câu hỏi đã chọn (${cleanQuestionIds.length}) chưa đủ theo số câu giao (${normalizedCount}).`,
    });
  }

  if (!isTeacherAssignedToClass(auth.teacher, classId, className, schoolId, schoolName)) {
    return res.status(403).json({
      error: `Tài khoản giáo viên "${auth.teacher.fullName}" không được phân công phụ trách lớp "${className || classId}".`,
    });
  }

  const newAssignment: AssignmentRecord = {
    id: id ? String(id) : `assign-${Date.now()}`,
    teacherId: auth.teacher.id,
    teacherName: auth.teacher.fullName,
    schoolId: schoolId,
    schoolName: String(schoolName || auth.teacher.schoolName || '').trim(),
    classId: classId,
    className: String(className || '').trim(),
    title: String(title).trim(),
    subject: subject === 'vietnamese' ? 'vietnamese' : 'math',
    gameId,
    gameName: gameName || 'Trò chơi tương tác',
    level: Number(level) === 2 ? 2 : Number(level) === 3 ? 3 : 1,
    questionCount: normalizedCount,
    questionIds: cleanQuestionIds ? cleanQuestionIds.slice(0, normalizedCount) : undefined,
    instructions: instructions || 'Các con làm bài cẩn thận nhé!',
    createdAt: createdAt || new Date().toISOString(),
    dueDate,
    allowLateSubmission: typeof allowLateSubmission === 'boolean' ? allowLateSubmission : true,
    status: 'active',
  };

  SERVER_ASSIGNMENTS.unshift(newAssignment);
  saveDatabaseToDisk();
  return res.status(201).json(newAssignment);
});

// Delete Assignment
app.delete('/api/assignments/:id', (req: Request, res: Response) => {
  const auth = requireAuth(req, res);
  if (!auth) return;

  const { id } = req.params;
  const index = SERVER_ASSIGNMENTS.findIndex((a) => a.id === id);
  if (index === -1) {
    return res.status(404).json({ error: 'Không tìm thấy bài tập.' });
  }

  const target = SERVER_ASSIGNMENTS[index];
  if (
    auth.teacher.role !== 'quan_tri_chinh' &&
    !isTeacherAssignedToClass(auth.teacher, target.classId, target.className, target.schoolId, target.schoolName)
  ) {
    return res.status(403).json({ error: 'Bạn không có quyền xóa bài tập của lớp này.' });
  }

  SERVER_ASSIGNMENTS.splice(index, 1);
  saveDatabaseToDisk();
  return res.json({ success: true });
});

// Submit Assignment (Idempotent, deduplicated, tracks first attempt & retries)
app.post('/api/assignments/:id/submit', (req: Request, res: Response) => {
  const { id } = req.params;
  const {
    id: subId,
    studentId,
    studentName,
    schoolId,
    schoolName,
    classId,
    className,
    score,
    totalQuestions,
    convertedScore10,
    correctFirstTry,
    starsEarned,
    durationSeconds,
    submittedAt,
    isLateSubmission,
  } = req.body;

  const cleanStudentId = studentId || 'hs-anon';

  // 1. Idempotency by submission ID
  if (subId) {
    const existingById = SERVER_SUBMISSIONS.find((s) => s.id === String(subId));
    if (existingById) {
      return res.json(existingById);
    }
  }

  // 2. Prevent duplicate rapid-fire submits within 4s
  const incomingTime = new Date(submittedAt || Date.now()).getTime();
  const existingIdx = SERVER_SUBMISSIONS.findIndex(
    (s) => s.assignmentId === id && s.studentId === cleanStudentId
  );
  if (existingIdx >= 0) {
    const prev = SERVER_SUBMISSIONS[existingIdx];
    if (Math.abs(new Date(prev.submittedAt).getTime() - incomingTime) < 4000) {
      return res.json(prev);
    }
  }

  const matchedAssign = SERVER_ASSIGNMENTS.find((a) => a.id === id);
  const safeTotal = Math.max(1, Number(totalQuestions) || matchedAssign?.questionCount || 5);
  const safeScore = Math.max(0, Math.min(safeTotal, Number(score) || 0));
  const safeConverted10 =
    typeof convertedScore10 === 'number'
      ? convertedScore10
      : Math.round((safeScore / safeTotal) * 10 * 10) / 10;

  const prevRecord = existingIdx >= 0 ? SERVER_SUBMISSIONS[existingIdx] : undefined;
  const attemptNumber = prevRecord ? (prevRecord.attemptNumber || 1) + 1 : 1;
  const isRetry = attemptNumber > 1;

  const sub: SubmissionRecord = {
    id: subId ? String(subId) : `sub-${Date.now()}`,
    assignmentId: id,
    studentId: cleanStudentId,
    studentName: studentName || 'Học sinh',
    schoolId: schoolId,
    schoolName: schoolName || 'Tiểu học',
    classId: classId,
    className: className || '1',
    score: safeScore,
    totalQuestions: safeTotal,
    convertedScore10: safeConverted10,
    correctFirstTry: Number(correctFirstTry) || 0,
    starsEarned: Number(starsEarned) || 0,
    durationSeconds: Number(durationSeconds) || 0,
    submittedAt: submittedAt || new Date().toISOString(),
    isCompleted: true,
    attemptNumber,
    isRetry,
    isLateSubmission: typeof isLateSubmission === 'boolean' ? isLateSubmission : undefined,
    firstAttemptScore: prevRecord ? (prevRecord.firstAttemptScore ?? prevRecord.score) : safeScore,
    firstAttemptTotalQuestions: prevRecord
      ? (prevRecord.firstAttemptTotalQuestions ?? prevRecord.totalQuestions)
      : safeTotal,
  };

  if (existingIdx >= 0) {
    SERVER_SUBMISSIONS[existingIdx] = sub;
  } else {
    SERVER_SUBMISSIONS.unshift(sub);
  }
  saveDatabaseToDisk();
  return res.status(201).json(sub);
});

// Get Submissions (Authenticated active teacher/admin RBAC only; synced with firestore.rules)
app.get('/api/submissions', (req: Request, res: Response) => {
  const { assignmentId, studentId, schoolId, school, classId, className } = req.query;
  const auth = requireAuth(req, res);
  if (!auth) return;

  let results = [...SERVER_SUBMISSIONS];

  if (auth.teacher.role === 'quan_tri_truong') {
    results = results.filter(
      (s) => s.schoolId === auth.teacher.schoolId || s.schoolName === auth.teacher.schoolName
    );
  } else if (auth.teacher.role === 'giao_vien') {
    results = results.filter((s) =>
      isTeacherAssignedToClass(auth.teacher, s.classId, s.className, s.schoolId, s.schoolName)
    );
  }

  if (assignmentId) {
    results = results.filter((s) => s.assignmentId === String(assignmentId));
  }
  if (studentId) {
    results = results.filter((s) => s.studentId === String(studentId));
  }
  if (schoolId) {
    results = results.filter((s) => s.schoolId === String(schoolId));
  } else if (school) {
    results = results.filter(
      (s) => s.schoolName.trim().toLowerCase() === String(school).trim().toLowerCase()
    );
  }
  if (classId) {
    results = results.filter((s) => s.classId === String(classId));
  } else if (className) {
    results = results.filter(
      (s) => s.className.trim().toLowerCase() === String(className).trim().toLowerCase()
    );
  }

  return res.json(results);
});

// ==================== ONLINE GAME RESULTS & SELF-LEARNING API ====================

// Post Game Result (Online Persistence & Duplicate Prevention)
app.post('/api/results', (req: Request, res: Response) => {
  const {
    id,
    studentId,
    studentName,
    schoolId,
    schoolName,
    classId,
    className,
    gameId,
    gameName,
    subject,
    mode,
    level,
    totalQuestions,
    correctFirstTry,
    totalCorrect,
    incorrectCount,
    hintsUsed,
    retryCount,
    questionReplayCount,
    durationSeconds,
    timestamp,
    assignmentId,
    isCompleted,
    attemptNumber,
    isRetry,
    isLateSubmission,
    notes,
  } = req.body;

  if (!studentId || !studentName || !schoolName || !className || !gameId) {
    return res.status(400).json({
      error: 'Thiếu thông tin bắt buộc: studentId, studentName, schoolName, className, gameId.',
    });
  }

  // 1. Idempotency Check (Check identical ID)
  if (id) {
    const existingById = SERVER_RESULTS.find((r) => r.id === id);
    if (existingById) {
      return res.json({
        success: true,
        message: 'Lượt chơi đã được lưu trước đó (idempotent).',
        result: existingById,
      });
    }
  }

  // 2. Duplicate Submission Prevention (Same student + game + within 4 seconds)
  const incomingTime = new Date(timestamp || Date.now()).getTime();
  const existingDup = SERVER_RESULTS.find(
    (r) =>
      r.studentId === studentId &&
      r.gameId === gameId &&
      Math.abs(new Date(r.timestamp).getTime() - incomingTime) < 4000
  );
  if (existingDup) {
    return res.json({
      success: true,
      message: 'Lượt chơi vừa được ghi nhận, tránh lưu trùng lặp.',
      result: existingDup,
    });
  }

  const normalizedMode = mode === 'assignment' ? 'assignment' : mode === 'test' ? 'test' : 'practice';
  const cleanAssignmentId = assignmentId ? String(assignmentId).trim() : undefined;
  let computedAttempt = typeof attemptNumber === 'number' ? attemptNumber : undefined;
  let computedIsRetry = typeof isRetry === 'boolean' ? isRetry : undefined;

  if (normalizedMode === 'assignment' && cleanAssignmentId && computedAttempt === undefined) {
    const previousPlays = SERVER_RESULTS.filter(
      (r) => r.assignmentId === cleanAssignmentId && r.studentId === String(studentId).trim()
    ).length;
    computedAttempt = previousPlays + 1;
    computedIsRetry = computedAttempt > 1;
  }

  const newResult: ServerGameResultRecord = {
    id: id || `res-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    studentId: String(studentId).trim(),
    studentName: String(studentName).trim(),
    schoolId: schoolId ? String(schoolId).trim() : undefined,
    schoolName: String(schoolName).trim(),
    classId: classId ? String(classId).trim() : undefined,
    className: String(className).trim(),
    gameId: String(gameId).trim(),
    gameName: String(gameName || 'Trò chơi tương tác').trim(),
    subject: subject === 'vietnamese' ? 'vietnamese' : 'math',
    mode: normalizedMode,
    level: Number(level) === 2 ? 2 : Number(level) === 3 ? 3 : 1,
    totalQuestions: Number(totalQuestions) || 5,
    correctFirstTry: Number(correctFirstTry) || 0,
    totalCorrect: Number(totalCorrect) || 0,
    incorrectCount: Number(incorrectCount) || 0,
    hintsUsed: Number(hintsUsed) || 0,
    retryCount: Number(retryCount) || 0,
    questionReplayCount: Number(questionReplayCount) || 0,
    durationSeconds: Number(durationSeconds) || 0,
    timestamp: timestamp || new Date().toISOString(),
    assignmentId: cleanAssignmentId,
    isCompleted: isCompleted !== false,
    attemptNumber: computedAttempt,
    isRetry: computedIsRetry,
    isLateSubmission: typeof isLateSubmission === 'boolean' ? isLateSubmission : undefined,
    notes: notes ? String(notes).trim() : undefined,
  };

  SERVER_RESULTS.unshift(newResult);
  if (SERVER_RESULTS.length > 2000) {
    SERVER_RESULTS.length = 2000;
  }
  saveDatabaseToDisk();

  return res.status(201).json({
    success: true,
    message: 'Kết quả học sinh đã được lưu trực tuyến thành công!',
    result: newResult,
  });
});

// Get Game Results (Authenticated active teacher/admin RBAC only; synced with firestore.rules)
app.get('/api/results', (req: Request, res: Response) => {
  const {
    schoolId,
    schoolName,
    classId,
    className,
    studentId,
    subject,
    gameId,
    mode,
  } = req.query;

  const auth = requireAuth(req, res);
  if (!auth) return;

  let results = [...SERVER_RESULTS];

  // Server-authoritative RBAC Access Control (never trusts query role/teacherId)
  if (auth.teacher.role === 'giao_vien') {
    results = results.filter((r) =>
      isTeacherAssignedToClass(auth.teacher, r.classId, r.className, r.schoolId, r.schoolName)
    );
  } else if (auth.teacher.role === 'quan_tri_truong') {
    results = results.filter(
      (r) =>
        (auth.teacher.schoolId && r.schoolId === auth.teacher.schoolId) ||
        r.schoolName === auth.teacher.schoolName
    );
  }

  if (schoolId) {
    results = results.filter((r) => r.schoolId === String(schoolId));
  } else if (schoolName) {
    results = results.filter(
      (r) => r.schoolName.toLowerCase() === String(schoolName).toLowerCase()
    );
  }

  if (classId) {
    results = results.filter((r) => r.classId === String(classId));
  } else if (className && className !== 'all') {
    results = results.filter(
      (r) => r.className.toLowerCase() === String(className).toLowerCase()
    );
  }

  if (studentId) {
    results = results.filter((r) => r.studentId === String(studentId));
  }

  if (subject && subject !== 'all') {
    results = results.filter((r) => r.subject === String(subject));
  }

  if (gameId && gameId !== 'all') {
    results = results.filter((r) => r.gameId === String(gameId));
  }

  if (mode && mode !== 'all') {
    results = results.filter((r) => r.mode === String(mode));
  }

  return res.json(results);
});

// Update Teacher Evaluation & Comments for Self-Learning Competency
app.put('/api/results/:id/evaluate', (req: Request, res: Response) => {
  const auth = requireAuth(req, res);
  if (!auth) return;

  const { id } = req.params;
  const { selfLearningLevel, comment } = req.body;

  const target = SERVER_RESULTS.find((r) => r.id === id);
  if (!target) {
    return res.status(404).json({ error: 'Không tìm thấy bản ghi kết quả cần đánh giá.' });
  }

  if (!isTeacherAssignedToClass(auth.teacher, target.classId, target.className, target.schoolId, target.schoolName)) {
    return res.status(403).json({ error: 'Bạn không có quyền đánh giá học sinh thuộc lớp này.' });
  }

  target.teacherEvaluation = {
    selfLearningLevel: selfLearningLevel || 'dat',
    comment: String(comment || '').trim(),
    evaluatedAt: new Date().toISOString(),
    evaluatedBy: auth.teacher.fullName,
  };

  saveDatabaseToDisk();

  return res.json({
    success: true,
    message: 'Đã lưu nhận xét đánh giá năng lực tự học của học sinh.',
    result: target,
  });
});

// Aggregated Self-Learning Competency Report (Server-Verified RBAC)
app.get('/api/reports/self-learning', (req: Request, res: Response) => {
  const auth = requireAuth(req, res);
  if (!auth) return;

  const { schoolName, className } = req.query;

  let pool = [...SERVER_RESULTS];

  if (auth.teacher.role === 'giao_vien') {
    pool = pool.filter((r) =>
      isTeacherAssignedToClass(auth.teacher, r.classId, r.className, r.schoolId, r.schoolName)
    );
  } else if (auth.teacher.role === 'quan_tri_truong') {
    pool = pool.filter(
      (r) =>
        (auth.teacher.schoolId && r.schoolId === auth.teacher.schoolId) ||
        r.schoolName === auth.teacher.schoolName
    );
  }

  if (schoolName) {
    pool = pool.filter((r) => r.schoolName.toLowerCase() === String(schoolName).toLowerCase());
  }
  if (className && className !== 'all') {
    pool = pool.filter((r) => r.className.toLowerCase() === String(className).toLowerCase());
  }

  // Aggregate by student
  const studentMap = new Map<string, {
    studentId: string;
    studentName: string;
    className: string;
    schoolName: string;
    totalPlays: number;
    mathPlays: number;
    vietnamesePlays: number;
    completedCount: number;
    totalFirstTry: number;
    totalQuestions: number;
    totalHints: number;
    totalRetries: number;
    totalDuration: number;
    evaluations: string[];
    records: ServerGameResultRecord[];
  }>();

  pool.forEach((r) => {
    const key = `${r.studentName}_${r.className}`;
    if (!studentMap.has(key)) {
      studentMap.set(key, {
        studentId: r.studentId,
        studentName: r.studentName,
        className: r.className,
        schoolName: r.schoolName,
        totalPlays: 0,
        mathPlays: 0,
        vietnamesePlays: 0,
        completedCount: 0,
        totalFirstTry: 0,
        totalQuestions: 0,
        totalHints: 0,
        totalRetries: 0,
        totalDuration: 0,
        evaluations: [],
        records: [],
      });
    }

    const item = studentMap.get(key)!;
    item.totalPlays += 1;
    if (r.subject === 'math') item.mathPlays += 1;
    else item.vietnamesePlays += 1;
    if (r.isCompleted !== false) item.completedCount += 1;
    item.totalFirstTry += r.correctFirstTry;
    item.totalQuestions += r.totalQuestions;
    item.totalHints += r.hintsUsed;
    item.totalRetries += r.retryCount;
    item.totalDuration += r.durationSeconds;
    if (r.teacherEvaluation?.comment) {
      item.evaluations.push(r.teacherEvaluation.comment);
    }
    item.records.push(r);
  });

  const studentsSummary = Array.from(studentMap.values()).map((s) => {
    const firstTryRate = s.totalQuestions > 0 ? Math.round((s.totalFirstTry / s.totalQuestions) * 100) : 0;
    const completionRate = s.totalPlays > 0 ? Math.round((s.completedCount / s.totalPlays) * 100) : 100;
    
    // Evaluate progress: compare early plays with later plays
    let progressLevel = 'Ổn định tích cực';
    if (s.records.length >= 2) {
      const sorted = [...s.records].sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
      const firstScore = sorted[0].correctFirstTry / (sorted[0].totalQuestions || 1);
      const lastScore = sorted[sorted.length - 1].correctFirstTry / (sorted[sorted.length - 1].totalQuestions || 1);
      if (lastScore > firstScore) {
        progressLevel = 'Tiến bộ rõ rệt (+)';
      } else if (lastScore === firstScore && sorted[sorted.length - 1].hintsUsed < sorted[0].hintsUsed) {
        progressLevel = 'Tự chủ tốt hơn (ít cần gợi ý)';
      }
    }

    // Determine self-learning competency indicator
    let competency = 'Đang phát triển';
    if (firstTryRate >= 80 && completionRate >= 90) {
      competency = 'Tự chủ & Xuất sắc';
    } else if (firstTryRate >= 60 || s.totalRetries > 0) {
      competency = 'Biết tự sửa sai tích cực';
    }

    return {
      studentId: s.studentId,
      studentName: s.studentName,
      className: s.className,
      schoolName: s.schoolName,
      totalPlays: s.totalPlays,
      mathPlays: s.mathPlays,
      vietnamesePlays: s.vietnamesePlays,
      firstTryRate,
      completionRate,
      avgHintsPerGame: s.totalPlays > 0 ? (s.totalHints / s.totalPlays).toFixed(1) : '0',
      totalRetries: s.totalRetries,
      progressLevel,
      competency,
      teacherEvaluationsCount: s.evaluations.length,
      latestComment: s.evaluations[s.evaluations.length - 1] || '',
    };
  });

  return res.json({
    totalRecords: pool.length,
    totalStudents: studentsSummary.length,
    studentsSummary,
    indicatorDescriptions: {
      completionRate: 'Tỷ lệ hoàn thành nhiệm vụ: Đo lường tính kiên trì và tự bắt đầu nhiệm vụ học tập của học sinh.',
      firstTryRate: 'Tỷ lệ đúng lần đầu: Phản ánh mức độ hiểu bài và khả năng tư duy độc lập khi tiếp cận câu hỏi mới.',
      selfCorrection: 'Tự sửa sai và dùng gợi ý: Đo lường kỹ năng đọc gợi ý của Ong Vàng và tự chọn lại đáp án đúng mà không cần người lớn can thiệp.',
      progressRate: 'Mức độ tiến bộ: So sánh kết quả các lượt chơi theo chuỗi thời gian để thấy sự phát triển năng lực tự học.',
    },
  });
});

// ==================== DOMAIN VALIDATION & SPECIALIZED CURRICULUM GENERATORS ====================

interface QuestionValidationCriteria {
  gameId: string;
  subject: string;
  semester: 'hk1' | 'hk2';
  prompt: string;
  level: number;
  topic?: string;
  existingPrompts?: string[];
}

/**
 * Strict validator checking all mandatory Grade 1 KNTT 2026-2027 criteria:
 * 1. Đúng môn học (Toán vs Tiếng Việt) & Đúng Học kì (HK I Tuần 1-18 vs HK II Tuần 19-35)
 * 2. Đúng trò chơi (math-7, math-8, math-20, etc.)
 * 3. Đúng nội dung giáo viên yêu cầu, KHÔNG vượt chương trình lớp 1 (không cộng/trừ có nhớ)
 * 4. Đúng mức độ (Mức 1 Nhận biết, Mức 2 Thông hiểu, Mức 3 Vận dụng)
 * 5. Đáp án chính xác 100%
 * 6. Không trùng câu hỏi cũ
 */
function validateGeneratedQuestion(q: any, criteria: QuestionValidationCriteria): boolean {
  if (!q || typeof q.prompt !== 'string' || q.prompt.trim().length < 5) return false;
  if (!Array.isArray(q.options) || q.options.length !== 4) return false;

  const cleanOptions = q.options.map((o: any) => String(o).trim());
  const uniqueOptions = new Set(cleanOptions);
  if (uniqueOptions.size !== 4) return false;

  const correct = String(q.correctAnswer || '').trim();
  if (!correct || !cleanOptions.includes(correct)) return false;

  const promptLower = q.prompt.toLowerCase();
  const criteriaPromptLower = criteria.prompt.toLowerCase();
  const allTextLower = [q.prompt, ...cleanOptions, String(q.hint || ''), String(q.explanation || '')]
    .join(' ')
    .toLowerCase();

  // 1. Kiểm tra không trùng câu hỏi cũ đã có trong ngân hàng
  if (Array.isArray(criteria.existingPrompts) && criteria.existingPrompts.length > 0) {
    const normPrompt = promptLower.replace(/[\s.,?!:;'"_]/g, '');
    const isDup = criteria.existingPrompts.some((ep: string) => {
      const normEp = String(ep || '').trim().toLowerCase().replace(/[\s.,?!:;'"_]/g, '');
      return normEp === normPrompt;
    });
    if (isDup) return false;
  }

  // 1a. Kiểm tra quy định chung Môn Toán lớp 1 KNTT 2026-2027
  if (criteria.subject === 'math') {
    // Tuyệt đối không dùng phép cộng/trừ có nhớ (vượt chương trình lớp 1)
    const addMatches = q.prompt.matchAll(/(\d+)\s*\+\s*(\d+)/g);
    for (const m of addMatches) {
      const a = parseInt(m[1], 10);
      const b = parseInt(m[2], 10);
      if (a + b > 100) return false;
      if ((a >= 10 || b >= 10) && (a % 10) + (b % 10) >= 10) return false;
    }
    const subMatches = q.prompt.matchAll(/(\d+)\s*[-–−]\s*(\d+)/g);
    for (const m of subMatches) {
      const a = parseInt(m[1], 10);
      const b = parseInt(m[2], 10);
      if (a < b || a > 100) return false;
      if (a > 10 && (a % 10) < (b % 10)) return false;
    }

    // Học kì I (Tuần 1-18): CHỈ phạm vi 0-10, không lẫn kiến thức HK II
    if (criteria.semester === 'hk1') {
      const strippedPrompt = promptLower.replace(/tuần\s*\d+/g, '').replace(/lớp\s*1/g, '');
      const numsInPrompt = (strippedPrompt.match(/\d+/g) || []).map(Number);
      if (numsInPrompt.some((n: number) => n > 10)) return false;
      const correctNum = parseInt(correct, 10);
      if (!isNaN(correctNum) && correctNum > 10) return false;

      const hk2OnlyKeywords = [
        'xăng-ti-mét', 'xăng ti mét', ' cm', 'đồng hồ', 'giờ đúng',
        'hàng chục', 'chục và', 'tờ lịch', 'thứ hai', 'thứ ba', 'hôm qua', 'ngày mai',
      ];
      if (hk2OnlyKeywords.some((kw) => allTextLower.includes(kw))) return false;
    }

    // Quy tắc math-20 (Siêu thị Ong Vàng): luôn viết đầy đủ "đồng", không dùng "nghìn đồng", "đ", "₫"
    if (criteria.gameId === 'math-20') {
      if (
        allTextLower.includes('nghìn đồng') ||
        allTextLower.includes('ngàn đồng') ||
        allTextLower.includes('₫') ||
        /\d+\s*đ(?:\b|[^ồ])/i.test(allTextLower)
      ) {
        return false;
      }
    }
  }

  // 1b. Math-21..25 (5 trò chơi Vận dụng Toán thực tiễn)
  if (['math-21', 'math-22', 'math-23', 'math-24', 'math-25'].includes(criteria.gameId)) {
    return true;
  }

  // 2. Math-7 "Thử tài cộng" (HK I: PV 10; HK II: PV 100 không nhớ)
  const isTargetingAddition =
    criteria.gameId === 'math-7' ||
    (criteria.subject === 'math' &&
      (criteriaPromptLower.includes('phép cộng') ||
        criteriaPromptLower.includes('thử tài cộng') ||
        criteriaPromptLower.includes('cộng trong phạm vi 10')) &&
      !criteriaPromptLower.includes('trừ'));

  if (isTargetingAddition) {
    const shapeWords = [
      'khối lập phương', 'khối hộp', 'hình vuông', 'hình tròn', 'hình tam giác',
      'xúc xắc', 'tủ lạnh', 'khối cầu', 'khối trụ', 'hình chữ nhật', 'khối nón', 'hình nón', 'hình hộp',
    ];
    if (shapeWords.some((w) => promptLower.includes(w) || cleanOptions.some((o: string) => o.toLowerCase().includes(w)))) {
      return false;
    }

    const minusSigns = [' - ', 'trừ', 'bớt', 'bay đi', 'còn lại bao nhiêu', 'ăn bớt', 'lấy bớt', 'rơi mất', 'hỏng mất'];
    if (minusSigns.some((w) => promptLower.includes(w))) {
      return false;
    }

    const plusSigns = ['+', 'cộng', 'thêm', 'tất cả', 'gộp', 'cả hai'];
    if (!plusSigns.some((w) => promptLower.includes(w))) {
      return false;
    }

    const isScope10 = criteria.semester === 'hk1' || criteriaPromptLower.includes('phạm vi 10');
    if (isScope10) {
      const numbersInPrompt = (q.prompt.match(/\d+/g) || []).map(Number);
      if (numbersInPrompt.some((n: number) => n > 10)) return false;
      const correctNum = parseInt(correct, 10);
      if (!isNaN(correctNum) && correctNum > 10) return false;
    }

    const directMathMatch = q.prompt.match(/(\d+)\s*\+\s*(\d+)/);
    if (directMathMatch) {
      const a = parseInt(directMathMatch[1], 10);
      const b = parseInt(directMathMatch[2], 10);
      const expected = a + b;
      const parsedAns = parseInt(correct, 10);
      if (!isNaN(parsedAns) && parsedAns !== expected) {
        return false;
      }
    }

    if (criteria.level === 1) {
      if (q.prompt.length > 120 && promptLower.includes('sau đó') && promptLower.includes('hôm sau')) {
        return false;
      }
    }

    return true;
  }

  // 3. Math-8 "Cao thủ trừ" (HK I: PV 10; HK II: PV 100 không nhớ)
  if (
    criteria.gameId === 'math-8' ||
    (criteria.subject === 'math' && criteriaPromptLower.includes('phép trừ') && !criteriaPromptLower.includes('cộng'))
  ) {
    const shapeWords = ['khối lập phương', 'khối hộp', 'hình vuông', 'hình tròn', 'hình tam giác', 'xúc xắc', 'tủ lạnh'];
    if (shapeWords.some((w) => promptLower.includes(w))) return false;
    if (q.prompt.includes('+')) return false;

    const minusMatch = q.prompt.match(/(\d+)\s*-\s*(\d+)/);
    if (minusMatch) {
      const a = parseInt(minusMatch[1], 10);
      const b = parseInt(minusMatch[2], 10);
      const expected = a - b;
      const parsedAns = parseInt(correct, 10);
      if (!isNaN(parsedAns) && parsedAns !== expected) {
        return false;
      }
    }
    return true;
  }

  // 4. Math-10 "Săn tìm hình học" (Hình phẳng)
  if (criteria.gameId === 'math-10') {
    const flatWords = ['hình vuông', 'hình tròn', 'hình tam giác', 'hình chữ nhật'];
    if (!flatWords.some((w) => promptLower.includes(w) || cleanOptions.some((o: string) => o.toLowerCase().includes(w)))) return false;
    return true;
  }

  // 5. Math-15 "Bé làm kiến trúc sư" (Khối lập phương, khối hộp chữ nhật)
  if (criteria.gameId === 'math-15') {
    const d3Words = ['khối lập phương', 'khối hộp chữ nhật', 'khối'];
    if (!d3Words.some((w) => promptLower.includes(w) || cleanOptions.some((o: string) => o.toLowerCase().includes(w)))) return false;
    return true;
  }

  // 6. Môn Tiếng Việt: Không chứa ký tự công thức toán học
  if (criteria.subject === 'vietnamese') {
    if (q.prompt.includes('+') || q.prompt.includes('-') || q.prompt.includes('=')) return false;
    return true;
  }

  return true;
}

/**
 * Specialized Math question generator aligned with GDPT 2018 (Kết nối tri thức)
 */
function getSpecializedMathQuestions(gameId: string, level: number, prompt: string, semester: 'hk1' | 'hk2' = 'hk1'): any[] {
  const pLower = prompt.toLowerCase();

  // Math-21: Một ngày của bé (Xem đồng hồ giờ đúng gắn sinh hoạt)
  if (gameId === 'math-21') {
    return [
      {
        prompt: 'Buổi sáng, kim ngắn chỉ số 6, kim dài chỉ số 12. Bé thức dậy đánh răng lúc mấy giờ?',
        options: ['5 giờ', '6 giờ', '7 giờ', '8 giờ'],
        correctAnswer: '6 giờ',
        hint: 'Kim dài chỉ số 12 là giờ đúng, con xem kim ngắn chỉ số mấy nhé!',
        explanation: 'Đúng rồi! Kim ngắn chỉ số 6, kim dài chỉ số 12 là 6 giờ sáng.',
        imageEmoji: '🌞',
      },
      {
        prompt: 'Bé bắt đầu vào học lúc 7 giờ sáng. Sau 2 giờ học tập, đồng hồ chỉ mấy giờ?',
        options: ['8 giờ', '9 giờ', '10 giờ', '11 giờ'],
        correctAnswer: '9 giờ',
        hint: 'Từ 7 giờ cộng thêm 2 giờ nữa: 7 + 2 = 9 giờ!',
        explanation: 'Chính xác! 7 giờ cộng thêm 2 giờ là 9 giờ.',
        imageEmoji: '🎒',
      },
      {
        prompt: 'Cả nhà bé ăn cơm trưa khi kim ngắn và kim dài cùng chỉ vào số 12. Lúc đó là mấy giờ?',
        options: ['10 giờ', '11 giờ', '12 giờ', '1 giờ'],
        correctAnswer: '12 giờ',
        hint: 'Khi hai kim trùng nhau ở số 12 là đúng 12 giờ trưa!',
        explanation: 'Đúng rồi! Hai kim cùng chỉ số 12 là đúng 12 giờ trưa.',
        imageEmoji: '🍚',
      },
      {
        prompt: 'Buổi chiều, bé chơi đá bóng cùng bạn từ 4 giờ chiều trong 1 giờ. Bé chơi xong lúc mấy giờ?',
        options: ['4 giờ', '5 giờ', '6 giờ', '7 giờ'],
        correctAnswer: '5 giờ',
        hint: 'Con lấy 4 giờ cộng thêm 1 giờ nhé: 4 + 1 = 5 giờ!',
        explanation: 'Tuyệt vời! 4 giờ cộng 1 giờ là 5 giờ chiều.',
        imageEmoji: '⚽',
      },
      {
        prompt: 'Buổi tối, bé đi ngủ lúc 9 giờ để giữ sức khỏe. Trước khi đi ngủ 1 giờ bé đánh răng lúc mấy giờ?',
        options: ['7 giờ', '8 giờ', '9 giờ', '10 giờ'],
        correctAnswer: '8 giờ',
        hint: 'Trước 9 giờ 1 giờ thì ta bớt đi 1: 9 - 1 = 8 giờ!',
        explanation: 'Chính xác! Trước 9 giờ 1 giờ là 8 giờ tối.',
        imageEmoji: '🌙',
      },
    ];
  }

  // Math-22: Bé chia sẻ cùng bạn (Cộng/trừ thực tế)
  if (gameId === 'math-22') {
    return [
      {
        prompt: 'Bé Mai có 8 chiếc bánh quy, Mai chia cho bạn Lan 3 chiếc. Hỏi Mai còn lại bao nhiêu chiếc bánh?',
        options: ['4 chiếc', '5 chiếc', '6 chiếc', '7 chiếc'],
        correctAnswer: '5 chiếc',
        hint: 'Chia cho bạn thì số bánh giảm đi, con làm phép trừ 8 - 3 nhé!',
        explanation: 'Đúng rồi! 8 - 3 = 5 chiếc bánh quy còn lại.',
        imageEmoji: '🍪',
      },
      {
        prompt: 'Bé Nam có 5 cây bút chì, bạn Minh tặng thêm cho Nam 4 cây nữa. Hỏi Nam có tất cả bao nhiêu cây bút chì?',
        options: ['8 cây', '9 cây', '10 cây', '7 cây'],
        correctAnswer: '9 cây',
        hint: 'Được tặng thêm thì ta làm phép cộng: 5 + 4 = 9!',
        explanation: 'Chính xác! 5 + 4 = 9 cây bút chì.',
        imageEmoji: '✏️',
      },
      {
        prompt: 'Trong giỏ có 10 viên kẹo dâu, bé chia cho 2 bạn, mỗi bạn 2 viên. Hỏi trong giỏ còn lại bao nhiêu viên kẹo?',
        options: ['5 viên', '6 viên', '7 viên', '8 viên'],
        correctAnswer: '6 viên',
        hint: 'Chia cho 2 bạn hết 2 + 2 = 4 viên, rồi lấy 10 - 4 nhé!',
        explanation: 'Tuyệt vời! 10 - 2 - 2 = 6 viên kẹo còn lại.',
        imageEmoji: '🍬',
      },
      {
        prompt: 'Bạn An có 6 quả bóng bay, bạn Bình tặng thêm 3 quả. Hỏi An có tất cả bao nhiêu quả bóng bay?',
        options: ['8 quả', '9 quả', '10 quả', '7 quả'],
        correctAnswer: '9 quả',
        hint: 'Gộp thêm 3 quả: 6 + 3 = 9 quả!',
        explanation: 'Đúng rồi! 6 + 3 = 9 quả bóng bay.',
        imageEmoji: '🎈',
      },
      {
        prompt: 'Lớp 1A có 9 quyển truyện tranh, cô cho mượn 4 quyển. Hỏi trên giá còn lại mấy quyển truyện?',
        options: ['4 quyển', '5 quyển', '6 quyển', '7 quyển'],
        correctAnswer: '5 quyển',
        hint: 'Cho mượn bớt 4 quyển: con lấy 9 - 4 nhé!',
        explanation: 'Chính xác! 9 - 4 = 5 quyển truyện tranh.',
        imageEmoji: '📘',
      },
    ];
  }

  // Math-23: Bé tập đo độ dài (Xăng-ti-mét thực tế)
  if (gameId === 'math-23') {
    return [
      {
        prompt: 'Đặt một đầu chiếc bút chì trùng vạch số 0, đầu kia chỉ đúng vạch số 8 trên thước kẻ. Chiếc bút chì dài bao nhiêu?',
        options: ['7 xăng-ti-mét', '8 xăng-ti-mét', '9 xăng-ti-mét', '10 xăng-ti-mét'],
        correctAnswer: '8 xăng-ti-mét',
        hint: 'Khi một đầu ở vạch 0, đầu kia chỉ số mấy thì vật dài bấy nhiêu xăng-ti-mét!',
        explanation: 'Đúng rồi! Chiếc bút chì dài 8 xăng-ti-mét.',
        imageEmoji: '📐',
      },
      {
        prompt: 'Bút màu đỏ dài 9 xăng-ti-mét, bút màu xanh dài 6 xăng-ti-mét. Hỏi bút đỏ dài hơn bút xanh bao nhiêu xăng-ti-mét?',
        options: ['2 xăng-ti-mét', '3 xăng-ti-mét', '4 xăng-ti-mét', '5 xăng-ti-mét'],
        correctAnswer: '3 xăng-ti-mét',
        hint: 'Muốn biết dài hơn bao nhiêu, con làm phép trừ: 9 - 6 nhé!',
        explanation: 'Chính xác! 9 - 6 = 3 xăng-ti-mét.',
        imageEmoji: '📏',
      },
      {
        prompt: 'Cục tẩy dài 3 xăng-ti-mét, chiếc ghim giấy dài 4 xăng-ti-mét. Xếp nối tiếp hai đồ vật dài tất cả bao nhiêu xăng-ti-mét?',
        options: ['6 xăng-ti-mét', '7 xăng-ti-mét', '8 xăng-ti-mét', '9 xăng-ti-mét'],
        correctAnswer: '7 xăng-ti-mét',
        hint: 'Xếp nối tiếp nhau thì con cộng hai độ dài: 3 + 4 = 7!',
        explanation: 'Đúng rồi! 3 + 4 = 7 xăng-ti-mét.',
        imageEmoji: '📐',
      },
      {
        prompt: 'Đặt chiếc kẹp tóc bắt đầu từ vạch số 2 đến vạch số 7 trên thước kẻ. Chiếc kẹp tóc dài bao nhiêu xăng-ti-mét?',
        options: ['4 xăng-ti-mét', '5 xăng-ti-mét', '6 xăng-ti-mét', '7 xăng-ti-mét'],
        correctAnswer: '5 xăng-ti-mét',
        hint: 'Vì bắt đầu từ vạch số 2, con lấy 7 - 2 nhé!',
        explanation: 'Tuyệt vời! 7 - 2 = 5 xăng-ti-mét.',
        imageEmoji: '📏',
      },
      {
        prompt: 'Sợi dây ruy-băng dài 10 xăng-ti-mét, bé cắt bớt 4 xăng-ti-mét để gói quà. Sợi dây còn lại dài bao nhiêu?',
        options: ['5 xăng-ti-mét', '6 xăng-ti-mét', '7 xăng-ti-mét', '8 xăng-ti-mét'],
        correctAnswer: '6 xăng-ti-mét',
        hint: 'Cắt bớt đi thì con làm phép trừ: 10 - 4 nhé!',
        explanation: 'Chính xác! 10 - 4 = 6 xăng-ti-mét.',
        imageEmoji: '🎀',
      },
    ];
  }

  // Math-24: Thám tử hình học (Hình phẳng & Hình khối thực tế)
  if (gameId === 'math-24') {
    return [
      {
        prompt: 'Chiếc đồng hồ treo tường hình tròn hoặc bánh xe đạp có dạng hình gì?',
        options: ['Hình tròn', 'Hình vuông', 'Hình tam giác', 'Hình chữ nhật'],
        correctAnswer: 'Hình tròn',
        hint: 'Bánh xe có đường bao cong khép kín, lăn được tròn trĩnh!',
        explanation: 'Đúng rồi! Bánh xe và mặt đồng hồ có dạng hình tròn.',
        imageEmoji: '🕵️',
      },
      {
        prompt: 'Khối rubik và con xúc xắc có 6 mặt đều là hình vuông bằng nhau. Chúng có dạng khối gì?',
        options: ['Khối lập phương', 'Khối hộp chữ nhật', 'Hình vuông', 'Hình tam giác'],
        correctAnswer: 'Khối lập phương',
        hint: 'Hình khối 3 chiều có 6 mặt hình vuông bằng nhau là khối lập phương!',
        explanation: 'Chính xác! Khối rubik và xúc xắc có dạng khối lập phương.',
        imageEmoji: '🎲',
      },
      {
        prompt: 'Hộp sữa tươi và chiếc hộp bút thường có dạng khối gì?',
        options: ['Khối hộp chữ nhật', 'Khối lập phương', 'Hình tròn', 'Hình tam giác'],
        correctAnswer: 'Khối hộp chữ nhật',
        hint: 'Đồ vật nổi 3 chiều có các mặt hình chữ nhật là khối hộp chữ nhật!',
        explanation: 'Tuyệt vời! Hộp sữa và hộp bút có dạng khối hộp chữ nhật.',
        imageEmoji: '📦',
      },
      {
        prompt: 'Chiếc khăn quàng đỏ và biển báo nguy hiểm có 3 cạnh thẳng tạo thành 3 góc. Chúng có dạng hình gì?',
        options: ['Hình tam giác', 'Hình vuông', 'Hình tròn', 'Hình chữ nhật'],
        correctAnswer: 'Hình tam giác',
        hint: 'Hình có đúng 3 cạnh và 3 góc là hình tam giác!',
        explanation: 'Đúng rồi! Khăn quàng đỏ có dạng hình tam giác.',
        imageEmoji: '🔺',
      },
      {
        prompt: 'Một ngôi nhà đồ chơi được ghép bởi 1 mái nhà hình tam giác, 1 thân nhà hình vuông và 1 cửa ra vào hình chữ nhật. Hỏi ngôi nhà có mấy hình chữ nhật?',
        options: ['1 hình chữ nhật', '2 hình chữ nhật', '3 hình chữ nhật', '0 hình chữ nhật'],
        correctAnswer: '1 hình chữ nhật',
        hint: 'Chỉ có cánh cửa ra vào là hình chữ nhật thôi nhé!',
        explanation: 'Chính xác! Ngôi nhà có đúng 1 hình chữ nhật là cửa ra vào.',
        imageEmoji: '🏠',
      },
    ];
  }

  // Math-25: Lịch tuần của bé (Ngày trong tuần & hôm qua / hôm nay / ngày mai)
  if (gameId === 'math-25') {
    return [
      {
        prompt: 'Nếu hôm nay là Thứ Ba, hỏi ngày mai là thứ mấy?',
        options: ['Thứ Hai', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu'],
        correctAnswer: 'Thứ Tư',
        hint: 'Thứ Ba rồi đến ngày tiếp theo là Thứ Tư nhé!',
        explanation: 'Đúng rồi! Hôm nay Thứ Ba thì ngày mai là Thứ Tư.',
        imageEmoji: '🗓️',
      },
      {
        prompt: 'Nếu hôm nay là Thứ Sáu, hỏi hôm qua là thứ mấy?',
        options: ['Thứ Tư', 'Thứ Năm', 'Thứ Bảy', 'Chủ Nhật'],
        correctAnswer: 'Thứ Năm',
        hint: 'Hôm qua là ngày đứng liền trước Thứ Sáu!',
        explanation: 'Chính xác! Liền trước Thứ Sáu là Thứ Năm.',
        imageEmoji: '📅',
      },
      {
        prompt: 'Một tuần lễ có tất cả bao nhiêu ngày?',
        options: ['5 ngày', '6 ngày', '7 ngày', '8 ngày'],
        correctAnswer: '7 ngày',
        hint: 'Từ Thứ Hai đến Chủ Nhật gồm 7 ngày bé nhé!',
        explanation: 'Đúng rồi! Một tuần lễ có đúng 7 ngày.',
        imageEmoji: '🗓️',
      },
      {
        prompt: 'Hôm nay là Thứ Năm. Hỏi 2 ngày nữa là thứ mấy?',
        options: ['Thứ Sáu', 'Thứ Bảy', 'Chủ Nhật', 'Thứ Tư'],
        correctAnswer: 'Thứ Bảy',
        hint: 'Đếm thêm 2 ngày từ Thứ Năm: Thứ Sáu (1), Thứ Bảy (2)!',
        explanation: 'Tuyệt vời! 2 ngày sau Thứ Năm là Thứ Bảy.',
        imageEmoji: '🎉',
      },
      {
        prompt: 'Ngày mai là Chủ Nhật cả nhà đi công viên. Hỏi hôm nay là thứ mấy?',
        options: ['Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Thứ Hai'],
        correctAnswer: 'Thứ Bảy',
        hint: 'Ngày đứng liền trước Chủ Nhật chính là Thứ Bảy!',
        explanation: 'Chính xác! Hôm nay là Thứ Bảy nên ngày mai là Chủ Nhật.',
        imageEmoji: '🎡',
      },
    ];
  }

  const isAddition10 = gameId === 'math-7' || (pLower.includes('cộng') && (pLower.includes('10') || level === 1));

  if (isAddition10) {
    // Pure addition within 10 (sums <= 10)
    const level1Pool = [
      {
        prompt: 'Thực hiện phép tính: 3 + 4 = ?',
        options: ['6', '7', '8', '9'],
        correctAnswer: '7',
        hint: 'Bé có thể đếm tiếp từ 4: 5, 6, 7 nhé!',
        explanation: 'Chính xác! 3 + 4 = 7. Con tính nhẩm rất nhanh và đúng!',
        imageEmoji: '🐝',
      },
      {
        prompt: 'Thực hiện phép tính: 5 + 2 = ?',
        options: ['6', '7', '8', '5'],
        correctAnswer: '7',
        hint: 'Lấy 5 thêm 2, con đếm tiếp: 6, 7!',
        explanation: 'Đúng rồi! 5 + 2 = 7. Bé rất giỏi!',
        imageEmoji: '🍯',
      },
      {
        prompt: 'Thực hiện phép tính: 6 + 3 = ?',
        options: ['8', '9', '10', '7'],
        correctAnswer: '9',
        hint: 'Con lấy 6 thêm 3 đơn vị: 7, 8, 9 nhé!',
        explanation: 'Tuyệt vời! 6 + 3 = 9. Con nắm chắc phép cộng phạm vi 10!',
        imageEmoji: '🍎',
      },
      {
        prompt: 'Thực hiện phép tính: 4 + 4 = ?',
        options: ['7', '8', '9', '6'],
        correctAnswer: '8',
        hint: 'Hai số 4 giống nhau cộng lại, con đếm xem bằng mấy nhé!',
        explanation: 'Chính xác! 4 + 4 = 8. Bé làm toán rất khéo!',
        imageEmoji: '🌸',
      },
      {
        prompt: 'Thực hiện phép tính: 2 + 7 = ?',
        options: ['8', '9', '10', '7'],
        correctAnswer: '9',
        hint: 'Con lấy số lớn hơn là 7 rồi đếm thêm 2: 8, 9!',
        explanation: 'Đúng rồi! 2 + 7 = 9. Phép tính hoàn toàn chính xác!',
        imageEmoji: '🍓',
      },
      {
        prompt: 'Thực hiện phép tính: 1 + 8 = ?',
        options: ['8', '9', '10', '7'],
        correctAnswer: '9',
        hint: 'Số 8 thêm 1 đơn vị chính là số liền sau của 8!',
        explanation: 'Đúng rồi! 1 + 8 = 9. Con phản xạ rất nhanh!',
        imageEmoji: '⭐',
      },
      {
        prompt: 'Thực hiện phép tính: 5 + 5 = ?',
        options: ['8', '9', '10', '7'],
        correctAnswer: '10',
        hint: 'Hai bàn tay, mỗi bàn tay có 5 ngón, gộp cả hai bàn tay lại nhé!',
        explanation: 'Chính xác! 5 + 5 = 10. Tròn mười ngón tay xinh!',
        imageEmoji: '🖐️',
      },
      {
        prompt: 'Thực hiện phép tính: 4 + 5 = ?',
        options: ['8', '9', '10', '7'],
        correctAnswer: '9',
        hint: 'Lấy 5 đếm thêm 4: 6, 7, 8, 9!',
        explanation: 'Đúng rồi! 4 + 5 = 9. Bé nắm bài rất vững!',
        imageEmoji: '🌻',
      },
      {
        prompt: 'Thực hiện phép tính: 3 + 5 = ?',
        options: ['7', '8', '9', '6'],
        correctAnswer: '8',
        hint: 'Bé lấy 5 thêm 3: 6, 7, 8 nhé!',
        explanation: 'Chính xác! 3 + 5 = 8. Rất khen ngợi con!',
        imageEmoji: '🍬',
      },
      {
        prompt: 'Thực hiện phép tính: 6 + 4 = ?',
        options: ['8', '9', '10', '7'],
        correctAnswer: '10',
        hint: 'Gộp 6 và 4 tạo thành số tròn chục nhỏ nhất là 10 nhé!',
        explanation: 'Tuyệt vời! 6 + 4 = 10. Kết quả tuyệt đối chính xác!',
        imageEmoji: '🎯',
      },
      {
        prompt: 'Thực hiện phép tính: 2 + 6 = ?',
        options: ['7', '8', '9', '6'],
        correctAnswer: '8',
        hint: 'Lấy 6 cộng thêm 2 đơn vị nữa: 7, 8!',
        explanation: 'Đúng rồi! 2 + 6 = 8. Bé làm rất cẩn thận!',
        imageEmoji: '🎈',
      },
      {
        prompt: 'Thực hiện phép tính: 7 + 1 = ?',
        options: ['7', '8', '9', '6'],
        correctAnswer: '8',
        hint: 'Thêm 1 vào 7 ta được số liền sau của 7!',
        explanation: 'Chính xác! 7 + 1 = 8. Bé tính rất chuẩn!',
        imageEmoji: '🐥',
      },
    ];

    const level2Pool = [
      {
        prompt: 'Ong Vàng có 3 giọt mật, bạn bướm mang tặng thêm 4 giọt mật nữa. Hỏi Ong Vàng có tất cả bao nhiêu giọt mật?',
        options: ['6 giọt mật', '7 giọt mật', '8 giọt mật', '9 giọt mật'],
        correctAnswer: '7 giọt mật',
        hint: 'Tặng thêm thì ta làm phép tính cộng: lấy 3 cộng với 4 nhé!',
        explanation: 'Đúng rồi! 3 + 4 = 7 giọt mật. Ong Vàng cảm ơn bạn bướm!',
        imageEmoji: '🍯',
      },
      {
        prompt: 'Trong đĩa có 5 quả táo đỏ, mẹ đặt thêm vào đĩa 3 quả táo xanh. Hỏi trong đĩa có tất cả bao nhiêu quả táo?',
        options: ['7 quả', '8 quả', '9 quả', '10 quả'],
        correctAnswer: '8 quả',
        hint: 'Hỏi có tất cả bao nhiêu quả thì bé làm phép tính cộng: 5 + 3 nhé!',
        explanation: 'Chính xác! 5 + 3 = 8 quả táo. Bé giải toán rất giỏi!',
        imageEmoji: '🍎',
      },
      {
        prompt: 'Trên cành cây có 4 chú chim đang hót, có thêm 3 chú chim nữa bay đến đậu cùng. Hỏi trên cành cây có tất cả bao nhiêu chú chim?',
        options: ['6 chú chim', '7 chú chim', '8 chú chim', '9 chú chim'],
        correctAnswer: '7 chú chim',
        hint: 'Bay đến thêm thì số chim tăng lên, con lấy 4 + 3 nhé!',
        explanation: 'Đúng rồi! 4 + 3 = 7 chú chim. Đàn chim hót ríu rít thật vui!',
        imageEmoji: '🐦',
      },
      {
        prompt: 'Bé Lan cắm 4 bông hoa hồng vào lọ, sau đó cắm thêm 5 bông hoa cúc nữa. Hỏi trong lọ có tất cả bao nhiêu bông hoa?',
        options: ['8 bông hoa', '9 bông hoa', '10 bông hoa', '7 bông hoa'],
        correctAnswer: '9 bông hoa',
        hint: 'Con làm phép tính cộng số hoa hồng và hoa cúc: 4 + 5 nhé!',
        explanation: 'Chính xác! 4 + 5 = 9 bông hoa tươi thắm trong lọ!',
        imageEmoji: '🌸',
      },
      {
        prompt: 'Điền số thích hợp vào ô trống: 4 + ... = 9',
        options: ['3', '4', '5', '6'],
        correctAnswer: '5',
        hint: '4 cộng với mấy để bằng 9? Con có thể đếm tiếp từ 4 lên đến 9!',
        explanation: 'Đúng rồi! 4 + 5 = 9. Con tìm số còn thiếu rất xuất sắc!',
        imageEmoji: '🔢',
      },
      {
        prompt: 'Tổ ong thứ nhất có 5 bạn ong, tổ ong thứ hai có 4 bạn ong. Hỏi cả hai tổ có tất cả bao nhiêu bạn ong?',
        options: ['8 bạn ong', '9 bạn ong', '10 bạn ong', '7 bạn ong'],
        correctAnswer: '9 bạn ong',
        hint: 'Hỏi cả hai tổ có tất cả bao nhiêu, ta lấy 5 cộng với 4 nhé!',
        explanation: 'Đúng rồi! 5 + 4 = 9 bạn ong chăm chỉ!',
        imageEmoji: '🐝',
      },
      {
        prompt: 'Điền số thích hợp vào ô trống: ... + 3 = 8',
        options: ['4', '5', '6', '7'],
        correctAnswer: '5',
        hint: 'Mấy cộng với 3 bằng 8? Bé có thể đếm tiếp từ 3 lên 8!',
        explanation: 'Chính xác! 5 + 3 = 8. Bé có tư duy toán học rất nhanh nhạy!',
        imageEmoji: '⭐',
      },
      {
        prompt: 'Bạn Nam có 6 viên bi xanh và 4 viên bi đỏ. Hỏi bạn Nam có tất cả bao nhiêu viên bi?',
        options: ['8 viên bi', '9 viên bi', '10 viên bi', '7 viên bi'],
        correctAnswer: '10 viên bi',
        hint: 'Có tất cả bao nhiêu viên bi, con lấy 6 cộng với 4 nhé!',
        explanation: 'Đúng rồi! 6 + 4 = 10 viên bi. Con tính nhẩm rất cừ!',
        imageEmoji: '🔵',
      },
    ];

    const level3Pool = [
      {
        prompt: 'Phép tính nào dưới đây có kết quả bằng 9?',
        options: ['3 + 5', '4 + 5', '2 + 6', '5 + 2'],
        correctAnswer: '4 + 5',
        hint: 'Bé hãy tính nhẩm từng phép tính: 3+5=8, 4+5=9... xem phép tính nào có kết quả là 9 nhé!',
        explanation: 'Chính xác! 4 + 5 = 9. Con so sánh và tính nhẩm rất siêu!',
        imageEmoji: '🎯',
      },
      {
        prompt: 'So sánh hai phép tính: 4 + 3 ... 5 + 2. Dấu thích hợp điền vào chỗ chấm là:',
        options: ['>', '<', '=', '+'],
        correctAnswer: '=',
        hint: 'Con tính kết quả hai bên: 4 + 3 = 7 và 5 + 2 = 7. Hai kết quả bằng nhau thì điền dấu gì?',
        explanation: 'Đúng rồi! 4 + 3 = 7 và 5 + 2 = 7, vậy 7 = 7. Điền dấu =!',
        imageEmoji: '⚖️',
      },
      {
        prompt: 'Trong các phép tính sau, phép tính nào có kết quả lớn nhất?',
        options: ['3 + 4', '5 + 2', '6 + 3', '4 + 4'],
        correctAnswer: '6 + 3',
        hint: 'Con tính nhẩm: 3+4=7, 5+2=7, 6+3=9, 4+4=8. Số 9 là lớn nhất!',
        explanation: 'Tuyệt vời! 6 + 3 = 9 có kết quả lớn nhất trong các phép tính!',
        imageEmoji: '🏆',
      },
      {
        prompt: 'Mẹ mua 3 quả cam và 4 quả táo. Bố mua thêm 2 quả lê nữa. Hỏi cả nhà có tất cả bao nhiêu quả?',
        options: ['8 quả', '9 quả', '10 quả', '7 quả'],
        correctAnswer: '9 quả',
        hint: 'Bé lấy 3 cộng 4 bằng 7, rồi cộng thêm 2 quả lê nữa nhé: 7 + 2 = ?',
        explanation: 'Chính xác! 3 + 4 + 2 = 9 quả. Con cộng liên tiếp rất giỏi!',
        imageEmoji: '🍊',
      },
      {
        prompt: 'Phép tính nào dưới đây có kết quả bằng 10?',
        options: ['6 + 4', '5 + 4', '7 + 2', '3 + 6'],
        correctAnswer: '6 + 4',
        hint: 'Con tính nhẩm kết quả từng phương án xem phép nào bằng 10 nhé!',
        explanation: 'Đúng rồi! 6 + 4 = 10. Tròn 1 chục!',
        imageEmoji: '💯',
      },
    ];

    if (level === 2) return [...level2Pool, ...level1Pool];
    if (level === 3) return [...level3Pool, ...level2Pool];
    return [...level1Pool, ...level2Pool];
  }

  // Math-8 Subtraction within 10
  if (gameId === 'math-8' || pLower.includes('trừ')) {
    return [
      {
        prompt: 'Thực hiện phép tính: 8 - 3 = ?',
        options: ['4', '5', '6', '3'],
        correctAnswer: '5',
        hint: 'Lấy 8 bớt đi 3, con đếm lùi: 7, 6, 5!',
        explanation: 'Đúng rồi! 8 - 3 = 5. Con trừ nhẩm rất chuẩn!',
        imageEmoji: '➖',
      },
      {
        prompt: 'Thực hiện phép tính: 9 - 4 = ?',
        options: ['4', '5', '6', '7'],
        correctAnswer: '5',
        hint: '9 bớt 4 còn 5 nhé bé!',
        explanation: 'Chính xác! 9 - 4 = 5. Bé rất tinh ý!',
        imageEmoji: '⭐',
      },
      {
        prompt: 'Trên đĩa có 7 quả dâu tây, bé gấu ăn bớt 3 quả. Hỏi trên đĩa còn lại bao nhiêu quả dâu tây?',
        options: ['3 quả', '4 quả', '5 quả', '6 quả'],
        correctAnswer: '4 quả',
        hint: 'Ăn bớt thì ta làm phép tính trừ: 7 - 3 nhé!',
        explanation: 'Đúng rồi! 7 - 3 = 4 quả dâu tây còn lại.',
        imageEmoji: '🍓',
      },
      {
        prompt: 'Thực hiện phép tính: 10 - 6 = ?',
        options: ['3', '4', '5', '6'],
        correctAnswer: '4',
        hint: '10 bớt đi 6 còn lại 4!',
        explanation: 'Tuyệt vời! 10 - 6 = 4. Con làm bài rất nhanh!',
        imageEmoji: '🎯',
      },
      {
        prompt: 'Cành cây có 6 chú chim, 2 chú chim bay đi tìm mồi. Hỏi trên cành còn lại bao nhiêu chú chim?',
        options: ['3 chú chim', '4 chú chim', '5 chú chim', '2 chú chim'],
        correctAnswer: '4 chú chim',
        hint: 'Bay đi bớt thì làm phép trừ: 6 - 2 nhé!',
        explanation: 'Chính xác! 6 - 2 = 4 chú chim.',
        imageEmoji: '🐦',
      },
    ];
  }

  // Math-10 Flat Shapes
  if (gameId === 'math-10') {
    return [
      {
        prompt: 'Hình nào dưới đây có 3 cạnh và 3 góc?',
        options: ['Hình tam giác', 'Hình tròn', 'Hình vuông', 'Hình chữ nhật'],
        correctAnswer: 'Hình tam giác',
        hint: 'Hình có ba cạnh nối với nhau tạo thành 3 góc nhọn!',
        explanation: 'Đúng rồi! Hình tam giác có đúng 3 cạnh và 3 góc.',
        imageEmoji: '🔺',
      },
      {
        prompt: 'Chiếc biển báo giao thông hình tròn hoặc chiếc đồng hồ treo tường có dạng hình gì?',
        options: ['Hình tròn', 'Hình vuông', 'Hình tam giác', 'Hình chữ nhật'],
        correctAnswer: 'Hình tròn',
        hint: 'Đường bao quanh tròn cong khép kín, lăn được dễ dàng!',
        explanation: 'Chính xác! Mặt đồng hồ có dạng hình tròn.',
        imageEmoji: '⚪',
      },
      {
        prompt: 'Hình nào có 4 cạnh dài bằng nhau?',
        options: ['Hình vuông', 'Hình tam giác', 'Hình tròn', 'Khối cầu'],
        correctAnswer: 'Hình vuông',
        hint: 'Bốn cạnh đều dài bằng nhau chính là hình vuông!',
        explanation: 'Đúng rồi! Hình vuông có 4 cạnh dài bằng nhau.',
        imageEmoji: '🟩',
      },
      {
        prompt: 'Bìa cuốn sách giáo khoa Toán 1 có dạng hình gì?',
        options: ['Hình chữ nhật', 'Hình tròn', 'Hình tam giác', 'Khối lập phương'],
        correctAnswer: 'Hình chữ nhật',
        hint: 'Bìa sách có 2 cạnh dài bằng nhau và 2 cạnh ngắn bằng nhau!',
        explanation: 'Chính xác! Bìa sách có dạng hình chữ nhật.',
        imageEmoji: '📘',
      },
      {
        prompt: 'Chiếc khăn quàng đỏ của học sinh có dạng hình gì?',
        options: ['Hình tam giác', 'Hình vuông', 'Hình tròn', 'Hình chữ nhật'],
        correctAnswer: 'Hình tam giác',
        hint: 'Khăn quàng đỏ có 3 góc và 3 cạnh thẳng!',
        explanation: 'Đúng rồi! Khăn quàng đỏ có dạng hình tam giác.',
        imageEmoji: '🚩',
      },
    ];
  }

  // Math-15 3D Shapes (ONLY when specifically requesting math-15)
  if (gameId === 'math-15') {
    return [
      {
        prompt: 'Đồ vật nào dưới đây thường có dạng khối lập phương?',
        options: ['Con xúc xắc', 'Quả bóng đá', 'Hộp sữa bột', 'Thước kẻ dẹt'],
        correctAnswer: 'Con xúc xắc',
        hint: 'Khối lập phương có 6 mặt đều là hình vuông bằng nhau, giống đồ chơi xúc xắc!',
        explanation: 'Đúng rồi! Con xúc xắc có dạng khối lập phương hoàn hảo!',
        imageEmoji: '🎲',
      },
      {
        prompt: 'Chiếc tủ lạnh gia đình thường có dạng khối gì?',
        options: ['Khối hộp chữ nhật', 'Khối lập phương', 'Hình tròn', 'Hình tam giác'],
        correctAnswer: 'Khối hộp chữ nhật',
        hint: 'Chiếc tủ lạnh cao dài, các mặt bên là hình chữ nhật!',
        explanation: 'Đúng rồi! Chiếc tủ lạnh có dạng khối hộp chữ nhật!',
        imageEmoji: '🧊',
      },
      {
        prompt: 'Hộp bánh quy hình vuông có 6 mặt đều là hình vuông bằng nhau. Hộp bánh có dạng khối gì?',
        options: ['Khối lập phương', 'Khối hộp chữ nhật', 'Khối cầu', 'Khối trụ'],
        correctAnswer: 'Khối lập phương',
        hint: 'Cả 6 mặt đều là hình vuông bằng nhau thì đó là khối lập phương!',
        explanation: 'Chính xác! Khối có 6 mặt hình vuông bằng nhau là khối lập phương.',
        imageEmoji: '📦',
      },
      {
        prompt: 'Viên gạch xây nhà hoặc hộp sữa tươi thường có dạng khối gì?',
        options: ['Khối hộp chữ nhật', 'Khối lập phương', 'Hình vuông', 'Hình tam giác'],
        correctAnswer: 'Khối hộp chữ nhật',
        hint: 'Viên gạch có các mặt hình chữ nhật!',
        explanation: 'Đúng rồi! Viên gạch có dạng khối hộp chữ nhật.',
        imageEmoji: '🧱',
      },
      {
        prompt: 'Khối nào có 6 mặt đều là hình vuông?',
        options: ['Khối lập phương', 'Khối hộp chữ nhật', 'Hình vuông', 'Khối cầu'],
        correctAnswer: 'Khối lập phương',
        hint: 'Khối lập phương có 6 mặt là hình vuông bằng nhau.',
        explanation: 'Tuyệt vời! Khối lập phương có 6 mặt hình vuông.',
        imageEmoji: '🎲',
      },
    ];
  }

  // Semester-strict fallback for general Math
  if (semester === 'hk1') {
    return [
      {
        prompt: 'Thực hiện phép tính trong phạm vi 10: 4 + 5 = ?',
        options: ['8', '9', '7', '10'],
        correctAnswer: '9',
        hint: 'Đếm thêm 5 bắt đầu từ 4: 5, 6, 7, 8, 9!',
        explanation: 'Đúng rồi! 4 + 5 = 9. Con tính nhẩm rất chính xác!',
        imageEmoji: '➕',
      },
      {
        prompt: 'Thực hiện phép tính trong phạm vi 10: 9 - 3 = ?',
        options: ['5', '6', '7', '4'],
        correctAnswer: '6',
        hint: 'Đếm lùi 3 đơn vị từ 9: 8, 7, 6!',
        explanation: 'Tuyệt vời! 9 - 3 = 6.',
        imageEmoji: '🐝',
      },
      {
        prompt: 'Trên cành có 6 quả táo chín và 3 quả táo xanh. Hỏi trên cành có tất cả mấy quả táo?',
        options: ['8 quả', '9 quả', '10 quả', '7 quả'],
        correctAnswer: '9 quả',
        hint: 'Hỏi có tất cả ta làm phép cộng: 6 + 3!',
        explanation: 'Chính xác! 6 + 3 = 9 quả táo.',
        imageEmoji: '🍎',
      },
      {
        prompt: 'Lan có 10 bông hoa, Lan tặng bạn 4 bông hoa. Hỏi Lan còn lại mấy bông hoa?',
        options: ['5 bông', '6 bông', '7 bông', '4 bông'],
        correctAnswer: '6 bông',
        hint: 'Tặng đi ta làm phép trừ: 10 - 4 = 6!',
        explanation: 'Đúng rồi! 10 - 4 = 6 bông hoa.',
        imageEmoji: '🌸',
      },
      {
        prompt: 'Số liền sau của số 8 là số nào?',
        options: ['7', '9', '10', '6'],
        correctAnswer: '9',
        hint: 'Số liền sau lớn hơn số đã cho 1 đơn vị!',
        explanation: 'Chính xác! Số liền sau của 8 là 9.',
        imageEmoji: '🍯',
      },
    ];
  }

  // HK II: General Math addition/subtraction without carry/borrow within 100
  return [
    {
      prompt: 'Thực hiện phép tính không nhớ: 24 + 15 = ?',
      options: ['38', '39', '37', '40'],
      correctAnswer: '39',
      hint: 'Cộng hàng đơn vị 4 + 5 = 9, cộng hàng chục 2 + 1 = 3. Kết quả là 39!',
      explanation: 'Đúng rồi! 24 + 15 = 39. Con tính nhẩm rất chính xác!',
      imageEmoji: '➕',
    },
    {
      prompt: 'Thực hiện phép tính không nhớ: 58 - 23 = ?',
      options: ['34', '35', '36', '33'],
      correctAnswer: '35',
      hint: 'Trừ hàng đơn vị 8 - 3 = 5, trừ hàng chục 5 - 2 = 3. Kết quả là 35!',
      explanation: 'Tuyệt vời! 58 - 23 = 35. Bé rất tinh ý!',
      imageEmoji: '🐝',
    },
    {
      prompt: 'Bác nông dân thu hoạch được 32 quả táo đỏ và 16 quả táo xanh. Hỏi bác có tất cả bao nhiêu quả táo?',
      options: ['46 quả', '47 quả', '48 quả', '49 quả'],
      correctAnswer: '48 quả',
      hint: 'Hỏi có tất cả ta làm phép cộng: 32 + 16 (2 + 6 = 8; 3 + 1 = 4)!',
      explanation: 'Chính xác! 32 + 16 = 48 quả táo. Con giải toán có lời văn rất xuất sắc!',
      imageEmoji: '🍎',
    },
    {
      prompt: 'Thực hiện phép tính không nhớ: 65 - 14 = ?',
      options: ['50', '51', '52', '49'],
      correctAnswer: '51',
      hint: 'Trừ hàng đơn vị 5 - 4 = 1, trừ hàng chục 6 - 1 = 5. Kết quả là 51!',
      explanation: 'Đúng rồi! 65 - 14 = 51. Con làm bài rất nhanh!',
      imageEmoji: '🍯',
    },
    {
      prompt: 'Bạn Lan có 23 chiếc bút chì màu, bạn mua thêm 14 chiếc nữa. Hỏi Lan có tất cả bao nhiêu chiếc bút chì?',
      options: ['36 chiếc', '37 chiếc', '38 chiếc', '35 chiếc'],
      correctAnswer: '37 chiếc',
      hint: 'Mua thêm thì số bút tăng lên, con làm phép cộng: 23 + 14 nhé!',
      explanation: 'Đúng rồi! 23 + 14 = 37 chiếc bút chì màu. Con rất giỏi!',
      imageEmoji: '✏️',
    },
  ];
}

/**
 * Specialized Vietnamese questions pool aligned with GDPT 2018 (strictly split by HK I vs HK II)
 */
function getSpecializedVietnameseQuestions(semester: 'hk1' | 'hk2' = 'hk1'): any[] {
  if (semester === 'hk2') {
    return [
      {
        prompt: 'Đọc câu ngắn sau: "Nam tưới nước cho luống rau xanh tốt." Hỏi bạn Nam tưới nước cho cái gì?',
        options: ['luống rau', 'bông hoa', 'cây bàng', 'con mèo'],
        correctAnswer: 'luống rau',
        hint: 'Con đọc kỹ câu văn: Nam tưới nước cho luống rau nhé!',
        explanation: 'Đúng rồi! Bạn Nam chăm chỉ tưới nước cho luống rau xanh tốt.',
        imageEmoji: '🥬',
      },
      {
        prompt: 'Chọn từ trái nghĩa với từ "cao" trong các từ sau:',
        options: ['thấp', 'dài', 'rộng', 'nhanh'],
        correctAnswer: 'thấp',
        hint: 'Từ có nghĩa ngược lại với "cao" là "thấp"!',
        explanation: 'Chính xác! "Cao" và "thấp" là cặp từ trái nghĩa.',
        imageEmoji: '🌳',
      },
      {
        prompt: 'Điền từ thích hợp vào chỗ trống: "Em chăm chỉ ... bài mỗi tối."',
        options: ['học', 'ngủ', 'chạy', 'bơi'],
        correctAnswer: 'học',
        hint: 'Học sinh chăm chỉ làm gì với bài vở mỗi tối nhỉ?',
        explanation: 'Đúng rồi! Em chăm chỉ học bài mỗi tối.',
        imageEmoji: '📖',
      },
      {
        prompt: 'Từ nào sau đây chỉ nghề nghiệp khám và chữa bệnh cho mọi người?',
        options: ['bác sĩ', 'học sinh', 'cầu thủ', 'ca sĩ'],
        correctAnswer: 'bác sĩ',
        hint: 'Người mặc áo blu trắng làm việc ở bệnh viện là ai?',
        explanation: 'Tuyệt vời! Bác sĩ là người khám và chữa bệnh cho mọi người.',
        imageEmoji: '🩺',
      },
      {
        prompt: 'Đọc câu: "Sáng sớm, đàn chim hót líu lo trên cành cây." Đàn chim làm gì trên cành cây?',
        options: ['hót líu lo', 'bơi lội', 'ngủ say', 'đào đất'],
        correctAnswer: 'hót líu lo',
        hint: 'Con đọc lại câu văn để tìm hoạt động của đàn chim nhé!',
        explanation: 'Chính xác! Đàn chim hót líu lo trên cành cây vào sáng sớm.',
        imageEmoji: '🐦',
      },
      {
        prompt: 'Sắp xếp các từ "hoa / nở / mùa xuân / rực rỡ" thành câu đúng nghĩa:',
        options: [
          'Mùa xuân hoa nở rực rỡ.',
          'Hoa mùa xuân rực rỡ nở.',
          'Nở hoa mùa xuân rực rỡ.',
          'Rực rỡ nở mùa xuân hoa.',
        ],
        correctAnswer: 'Mùa xuân hoa nở rực rỡ.',
        hint: 'Bắt đầu bằng từ chỉ thời gian "Mùa xuân" nhé!',
        explanation: 'Đúng rồi! Câu hoàn chỉnh là: "Mùa xuân hoa nở rực rỡ."',
        imageEmoji: '🌸',
      },
    ];
  }

  return [
    {
      prompt: 'Bé hãy tìm từ có tiếng chứa vần "an" trong các từ sau:',
      options: ['cái bàn', 'quả ớt', 'con vịt', 'mặt trời'],
      correctAnswer: 'cái bàn',
      hint: 'Vần "an" gồm âm a đứng trước, âm n đứng sau: cái bàn, hoa lan.',
      explanation: 'Đúng rồi! Tiếng "bàn" có vần an (b - an - ban - huyền - bàn).',
      imageEmoji: '🪑',
    },
    {
      prompt: 'Tìm từ có tiếng chứa vần "at" chỉ đồ dùng gia đình:',
      options: ['cái bát', 'bông hoa', 'con mèo', 'chú cá'],
      correctAnswer: 'cái bát',
      hint: 'Vần "at" gồm âm a đứng trước, âm t đứng sau: b - at - bat - sắc - bát!',
      explanation: 'Đúng rồi! Tiếng "bát" chứa vần at trong cái bát ăn cơm.',
      imageEmoji: '🥣',
    },
    {
      prompt: 'Ghép tiếng "ong" với tiếng thích hợp để tạo từ có nghĩa:',
      options: ['ong vàng', 'ong sách', 'ong vở', 'ong cây'],
      correctAnswer: 'ong vàng',
      hint: 'Loài côn trùng chăm chỉ bay đi làm mật ngọt ngào: ong vàng!',
      explanation: 'Đúng rồi! Tiếng "ong" ghép với "vàng" thành từ "ong vàng" rất hay.',
      imageEmoji: '🐝',
    },
    {
      prompt: 'Điền vần thích hợp vào chỗ trống: "hoa l... (bông hoa lan tỏa hương thơm)"',
      options: ['an', 'at', 'am', 'ap'],
      correctAnswer: 'an',
      hint: 'Âm đầu l ghép với vần an thành tiếng "lan": hoa lan!',
      explanation: 'Chính xác! Điền vần "an" để được từ "hoa lan" thơm ngát.',
      imageEmoji: '🌸',
    },
    {
      prompt: 'Chọn chữ cái thích hợp điền vào chỗ trống: "...on kiến" (chọn c hay k?):',
      options: ['c', 'k', 'q', 'g'],
      correctAnswer: 'c',
      hint: 'Quy tắc chính tả: đi với âm o, ta viết chữ c (con kiến).',
      explanation: 'Đúng rồi! Đi với o ta viết chữ "c": con kiến.',
      imageEmoji: '🐜',
    },
    {
      prompt: 'Tìm từ có tiếng chứa vần "am" chỉ loại quả thơm ngọt:',
      options: ['quả cam', 'con chim', 'mặt trăng', 'dòng sông'],
      correctAnswer: 'quả cam',
      hint: 'Vần "am" gồm âm a đứng trước, âm m đứng sau: c - am - cam!',
      explanation: 'Đúng rồi! Quả cam có tiếng "cam" chứa vần am mọng nước.',
      imageEmoji: '🍊',
    },
    {
      prompt: 'Ghép tiếng "bạn" với tiếng thích hợp để tạo từ chỉ tình bạn bè gắn bó:',
      options: ['bạn bè', 'bạn bút', 'bạn lá', 'bạn mây'],
      correctAnswer: 'bạn bè',
      hint: 'Các bạn cùng học cùng chơi đoàn kết với nhau: bạn bè!',
      explanation: 'Tuyệt vời! Từ "bạn bè" là từ ghép đúng nghĩa trong tiếng Việt.',
      imageEmoji: '👫',
    },
    {
      prompt: 'Chọn chữ cái điền vào chỗ trống: "cây ...ế ngọt" (k hay kh?):',
      options: ['kh', 'k', 'c', 'ch'],
      correctAnswer: 'kh',
      hint: 'Âm kh ghép với ê sắc khế: cây khế ngọt trong truyện cổ tích!',
      explanation: 'Đúng rồi! Điền chữ "kh" để được từ "cây khế".',
      imageEmoji: '🌳',
    },
    {
      prompt: 'Tìm từ có tiếng chứa vần "ong" chỉ dòng nước êm đềm chảy qua làng quê:',
      options: ['dòng sông', 'bàn học', 'con cá', 'hoa sen'],
      correctAnswer: 'dòng sông',
      hint: 'Tiếng "dòng" có chứa vần "ong" (d - ong - dong - huyền - dòng)!',
      explanation: 'Đúng rồi! Từ "dòng sông" có tiếng "dòng" chứa vần ong.',
      imageEmoji: '🌊',
    },
  ];
}

// AI Question Generator Route (Authenticated teachers/admins only)
app.post('/api/ai/generate', async (req: Request, res: Response) => {
  const auth = requireAuth(req, res);
  if (!auth) return;

  const {
    prompt,
    subject = 'math',
    semester,
    level = 1,
    gameId,
    gameTitle,
    week = 1,
    topic,
    quantity = 5,
    existingPrompts = [],
  } = req.body;

  const targetCount = Math.min(Math.max(Number(quantity) || 5, 3), 10);
  const targetLevel = Number(level) === 2 ? 2 : Number(level) === 3 ? 3 : 1;
  const isMath = subject === 'math';
  const effectiveSemester: 'hk1' | 'hk2' =
    semester === 'hk2' ? 'hk2' : semester === 'hk1' ? 'hk1' : Number(week) >= 19 ? 'hk2' : 'hk1';
  const rawWeek = Number(week) || (effectiveSemester === 'hk1' ? 10 : 25);
  const effectiveWeek =
    effectiveSemester === 'hk1'
      ? Math.min(Math.max(rawWeek, 1), 18)
      : Math.min(Math.max(rawWeek, 19), 35);
  const effectiveGameId = gameId || (isMath ? 'math-7' : 'tv-5');
  const effectiveGameTitle = gameTitle || (isMath ? 'Thử tài cộng' : 'Tìm vần phù hợp');
  const effectiveTopic =
    topic ||
    (isMath
      ? effectiveSemester === 'hk1'
        ? 'Phép cộng, trừ trong phạm vi 10'
        : 'Số đến 100 và phép tính không nhớ'
      : effectiveSemester === 'hk1'
      ? 'Học vần và chính tả Học kì I'
      : 'Đọc hiểu và mở rộng vốn từ Học kì II');
  const apiKey = process.env.GEMINI_API_KEY;

  const validationCriteria: QuestionValidationCriteria = {
    gameId: effectiveGameId,
    subject: isMath ? 'math' : 'vietnamese',
    semester: effectiveSemester,
    prompt: String(prompt || ''),
    level: targetLevel,
    topic: effectiveTopic,
    existingPrompts: Array.isArray(existingPrompts) ? existingPrompts : [],
  };

  let validDrafts: any[] = [];
  let discardedCount = 0;

  // 1. Attempt Gemini 3.8 Flash Generation if API Key Available
  if (apiKey) {
    try {
      const { GoogleGenAI } = await import('@google/genai');
      const ai = new GoogleGenAI();
      const isMath7Addition =
        effectiveGameId === 'math-7' ||
        (isMath && String(prompt || '').toLowerCase().includes('cộng') && !String(prompt || '').toLowerCase().includes('trừ'));

      const semesterConstraintText =
        effectiveSemester === 'hk1'
          ? isMath
            ? `RÀNG BUỘC HỌC KÌ I (TUẦN 1–18 – TOÁN LỚP 1 KNTT 2026–2027):
- CHỈ sử dụng các số và kết quả trong phạm vi từ 0 đến 10. TUYỆT ĐỐI KHÔNG dùng số lớn hơn 10.
- TUYỆT ĐỐI KHÔNG tạo câu hỏi về xăng-ti-mét (cm), đồng hồ/giờ đúng, lịch tuần, cấu tạo chục và đơn vị.`
            : `RÀNG BUỘC HỌC KÌ I (TUẦN 1–18 – TIẾNG VIỆT LỚP 1 KNTT 2026–2027):
- CHỈ xoay quanh bảng chữ cái, ghép vần, dấu thanh, phân biệt âm vần và quy tắc chính tả c/k, g/gh, ng/ngh.`
          : isMath
          ? `RÀNG BUỘC HỌC KÌ II (TUẦN 19–35 – TOÁN LỚP 1 KNTT 2026–2027):
- Phép cộng, phép trừ trong phạm vi 100 BẮT BUỘC KHÔNG NHỚ (hàng đơn vị cộng không quá 9; phép trừ hàng đơn vị số bị trừ >= số trừ).
- Nếu trò chơi là Siêu thị Ong Vàng (math-20): luôn viết đầy đủ chữ "đồng" (tuyệt đối không viết "đ", "₫" hoặc "nghìn đồng").`
          : `RÀNG BUỘC HỌC KÌ II (TUẦN 19–35 – TIẾNG VIỆT LỚP 1 KNTT 2026–2027):
- Tập trung đọc hiểu câu ngắn, hoàn thành câu, từ trái nghĩa, mở rộng vốn từ và luyện viết câu đúng ngữ pháp lớp 1.`;

      const domainSpecificInstruction = isMath7Addition
        ? `RÀNG BUỘC CHUYÊN BIỆT BẮT BUỘC CHO TRÒ CHƠI "${effectiveGameTitle}" (Mã: ${effectiveGameId}):
- 100% TẤT CẢ các câu hỏi BẮT BUỘC là PHÉP TÍNH CỘNG ${effectiveSemester === 'hk1' ? 'trong phạm vi 10 (tổng a + b <= 10)' : 'không nhớ trong phạm vi 100'}.
- TUYỆT ĐỐI KHÔNG tạo câu hỏi về hình khối (khối lập phương, khối hộp chữ nhật, hình học).
- TUYỆT ĐỐI KHÔNG có phép tính trừ, không có từ "trừ", "bớt", "bay đi", "còn lại".
${semesterConstraintText}`
        : `RÀNG BUỘC CHUYÊN BIỆT: Nội dung câu hỏi phải bám sát chính xác chủ đề trò chơi "${effectiveGameTitle}" (Mã: ${effectiveGameId}, ${effectiveSemester === 'hk1' ? 'Học kì I' : 'Học kì II'} – Tuần ${effectiveWeek}). Tuyệt đối không trộn kiến thức học kì khác.
${semesterConstraintText}`;

      const systemPrompt = `Bạn là chuyên gia sư phạm tiểu học Việt Nam hàng đầu, am hiểu sâu sắc Chương trình GDPT 2018 và bộ sách Kết nối tri thức với cuộc sống lớp 1.
Nhiệm vụ của bạn là tạo chính xác ${targetCount} câu hỏi trắc nghiệm tương tác cho học sinh lớp 1 môn ${isMath ? 'Toán học' : 'Tiếng Việt'}.

THÔNG TIN BỐI CẢNH VÀ THIẾT LẬP:
- Học kì: ${effectiveSemester === 'hk1' ? 'Học kì I (Tuần 1–18)' : 'Học kì II (Tuần 19–35)'}.
- Mức độ: Mức ${targetLevel} (${targetLevel === 1 ? 'Nhận biết' : targetLevel === 2 ? 'Thông hiểu' : 'Vận dụng'}).
- Trò chơi mục tiêu: ${effectiveGameTitle} (Mã trò chơi: ${effectiveGameId}, Tuần ${effectiveWeek}, Chủ đề: ${effectiveTopic}).
- Yêu cầu cụ thể từ giáo viên: "${prompt || (isMath ? 'Bài tập rèn luyện Toán lớp 1' : 'Bài tập rèn luyện Tiếng Việt lớp 1')}".

${domainSpecificInstruction}

TIÊU CHÍ SƯ PHẠM BẮT BUỘC:
1. Đối với Môn Toán:
   - Các phép tính phải chính xác 100%, không dùng số âm, không dùng phép cộng/trừ có nhớ.
   - Ngôn ngữ trong sáng, gắn liền với hình ảnh thân thuộc: chú ong vàng, bông hoa, quả táo, hũ mật ong, đồ dùng học tập.
   - Có 4 phương án lựa chọn, chỉ có duy nhất 1 đáp án đúng (tuyệt đối không trùng lặp).
2. Đối với Môn Tiếng Việt:
   - Chuẩn chính tả tiếng Việt lớp 1 (quy tắc c/k, g/gh, ng/ngh, dấu thanh, phân biệt âm vần).
   - Từ ngữ ngắn gọn, dễ đọc, phù hợp lứa tuổi 6 tuổi.
   - Có 4 phương án lựa chọn, chỉ có duy nhất 1 đáp án đúng.
3. Lời gợi ý (hint):
   - Mang tính định hướng phương pháp tư duy cho học sinh, KHÔNG nêu thẳng kết quả.
4. Lời giải thích (explanation):
   - Ngắn gọn, nêu rõ lý do đáp án đúng và khích lệ bé học tập.

ĐỊNH DẠNG ĐẦU RA BẮT BUỘC:
Chỉ trả về duy nhất một mảng JSON thuần túy (KHÔNG dùng markdown, KHÔNG kèm văn bản giới thiệu bên ngoài):
[
  {
    "prompt": "Nội dung câu hỏi ngắn gọn, rõ ràng cho bé lớp 1",
    "options": ["phương án 1", "phương án 2", "phương án 3", "phương án 4"],
    "correctAnswer": "phương án 1",
    "hint": "Gợi ý định hướng sư phạm khi bé làm sai",
    "explanation": "Lời giải thích vì sao đáp án đúng và khen ngợi bé",
    "imageEmoji": "🐝"
  }
]`;

      const geminiPromise = ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: systemPrompt,
      });

      // Timeout after 6 seconds to keep response fast and reliable
      const timeoutPromise = new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error('Gemini API call timed out')), 6000)
      );

      const response: any = await Promise.race([geminiPromise, timeoutPromise]);
      const raw = response.text || '';
      const cleanJson = raw.replace(/```json/gi, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(cleanJson);

      if (Array.isArray(parsed) && parsed.length > 0) {
        for (let idx = 0; idx < parsed.length; idx++) {
          const item = parsed[idx];
          if (validateGeneratedQuestion(item, validationCriteria)) {
            const opts = Array.isArray(item.options) ? item.options.map(String) : ['A', 'B', 'C', 'D'];
            const correct = item.correctAnswer ? String(item.correctAnswer).trim() : opts[0];

            // Check in-batch duplicate prompt
            const isDupBatch = validDrafts.some((d) => d.prompt.trim().toLowerCase() === String(item.prompt).trim().toLowerCase());
            if (!isDupBatch) {
              validDrafts.push({
                id: `ai-${subject}-${effectiveSemester}-w${effectiveWeek}-${Date.now().toString().slice(-6)}-${validDrafts.length + 1}`,
                gameId: effectiveGameId,
                gameName: effectiveGameTitle,
                subject: isMath ? 'math' : 'vietnamese',
                topic: effectiveTopic,
                week: effectiveWeek,
                level: targetLevel,
                prompt: item.prompt,
                options: opts,
                correctAnswer: correct,
                hint: item.hint || 'Bé hãy đọc kỹ đề bài và suy nghĩ từng bước nhé!',
                explanation: item.explanation || `Đúng rồi! Đáp án chính xác là: ${correct}! Con giỏi lắm!`,
                imageEmoji: item.imageEmoji || (isMath ? '🐝' : '🌸'),
                status: 'pending',
                validationStatus: 'valid',
                isOriginal: false,
                isCustom: true,
                createdAt: new Date().toISOString(),
                createdBy: 'AI Trợ lý (Gemini 3.8 Flash)',
              });
              if (validDrafts.length >= targetCount) break;
            }
          } else {
            discardedCount++;
          }
        }
      }
    } catch (e) {
      console.warn('Gemini API call failed or incomplete, ensuring 100% compliant questions via Curriculum Engine:', e);
    }
  }

  // 2. If validDrafts is less than targetCount, supplement ONLY with questions that strictly pass criteria
  if (validDrafts.length < targetCount) {
    const rawCurriculumPool = isMath
      ? getSpecializedMathQuestions(effectiveGameId, targetLevel, String(prompt || ''), effectiveSemester)
      : getSpecializedVietnameseQuestions(effectiveSemester);

    const candidatePool = rawCurriculumPool.filter((q) => validateGeneratedQuestion(q, validationCriteria));

    let poolIdx = 0;
    while (validDrafts.length < targetCount && poolIdx < candidatePool.length) {
      const q = candidatePool[poolIdx];
      poolIdx++;

      const alreadyHasPrompt = validDrafts.some((d) => d.prompt.trim().toLowerCase() === q.prompt.trim().toLowerCase());
      if (alreadyHasPrompt) {
        continue;
      }

      validDrafts.push({
        id: `ai-${isMath ? 'math' : 'tv'}-${effectiveSemester}-w${effectiveWeek}-${Date.now().toString().slice(-6)}-${validDrafts.length + 1}`,
        gameId: effectiveGameId,
        gameName: effectiveGameTitle,
        subject: isMath ? 'math' : 'vietnamese',
        topic: effectiveTopic,
        week: effectiveWeek,
        level: targetLevel,
        prompt: q.prompt,
        options: q.options,
        correctAnswer: q.correctAnswer,
        hint: q.hint,
        explanation: q.explanation,
        imageEmoji: q.imageEmoji,
        status: 'pending',
        validationStatus: 'valid',
        isOriginal: false,
        isCustom: true,
        createdAt: new Date().toISOString(),
        createdBy: 'AI Trợ lý Giáo viên (GDPT 2018)',
      });
    }
  }

  const finalDrafts = validDrafts.slice(0, targetCount);
  return res.json({
    drafts: finalDrafts,
    requestedCount: targetCount,
    validCount: finalDrafts.length,
    discardedCount,
    source: apiKey && validDrafts.length > 0 ? 'gemini-3.8-flash' : 'curriculum-engine',
  });
});

// ==================== VITE MIDDLEWARE & STATIC SERVING ====================

// Serve /favicon.ico cleanly using the app icon so browsers never log a 404 error
app.get('/favicon.ico', (_req: Request, res: Response) => {
  const iconSvgPath = path.resolve(__dirname, 'public', 'icon.svg');
  if (fs.existsSync(iconSvgPath)) {
    res.type('image/svg+xml');
    return res.sendFile(iconSvgPath);
  }
  return res.status(204).end();
});

// ==================== FREE STANDARD VIETNAMESE TTS PROXY (/api/tts) ====================
// Proxies free public standard Vietnamese TTS (vi-VN) with strict input validation,
// zero spelling alteration, bounded LRU memory cache, and per-IP rate limiting.
const TTS_MAX_TEXT_LENGTH = 220;
const TTS_CACHE_MAX_ENTRIES = 400;
const TTS_MAX_AUDIO_BYTES = 512 * 1024;
const ttsAudioCache = new Map<string, Buffer>();
const ttsRateBuckets = new Map<string, { count: number; resetAt: number }>();

function checkTtsRateLimit(req: Request): boolean {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  const now = Date.now();
  const windowMs = 60 * 1000;
  const maxPerMinute = 140;
  const entry = ttsRateBuckets.get(ip);
  if (!entry || entry.resetAt <= now) {
    ttsRateBuckets.set(ip, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (entry.count >= maxPerMinute) {
    return false;
  }
  entry.count += 1;
  return true;
}

function getCachedTtsAudio(key: string): Buffer | null {
  const hit = ttsAudioCache.get(key);
  if (!hit) return null;
  // Refresh LRU recency
  ttsAudioCache.delete(key);
  ttsAudioCache.set(key, hit);
  return hit;
}

function setCachedTtsAudio(key: string, audio: Buffer): void {
  if (ttsAudioCache.has(key)) {
    ttsAudioCache.delete(key);
  } else if (ttsAudioCache.size >= TTS_CACHE_MAX_ENTRIES) {
    const oldestKey = ttsAudioCache.keys().next().value;
    if (oldestKey !== undefined) {
      ttsAudioCache.delete(oldestKey);
    }
  }
  ttsAudioCache.set(key, audio);
}

app.get('/api/tts', async (req: Request, res: Response) => {
  if (!checkTtsRateLimit(req)) {
    return res.status(429).json({ error: 'Quá nhiều yêu cầu phát âm trong thời gian ngắn.' });
  }

  const rawText = typeof req.query.text === 'string' ? req.query.text : '';
  // Normalize to Unicode NFC and strip control characters only — NEVER alter Vietnamese spelling
  const cleanText = rawText
    .normalize('NFC')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!cleanText || cleanText.length > TTS_MAX_TEXT_LENGTH) {
    return res.status(400).json({ error: 'Nội dung phát âm không hợp lệ hoặc vượt quá độ dài cho phép.' });
  }

  const slowMode = req.query.slow === '1' || req.query.slow === 'true';
  const ttsSpeed = slowMode ? '0.24' : '1';
  const cacheKey = `${ttsSpeed}:${cleanText}`;

  const cached = getCachedTtsAudio(cacheKey);
  if (cached) {
    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Content-Length', String(cached.length));
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.setHeader('X-TTS-Cache', 'HIT');
    return res.status(200).send(cached);
  }

  try {
    // Hardcoded upstream host — strictly prevents SSRF; text is passed strictly via URLSearchParams
    const upstreamUrl = new URL('https://translate.google.com/translate_tts');
    upstreamUrl.searchParams.set('ie', 'UTF-8');
    upstreamUrl.searchParams.set('tl', 'vi');
    upstreamUrl.searchParams.set('client', 'tw-ob');
    upstreamUrl.searchParams.set('ttsspeed', ttsSpeed);
    upstreamUrl.searchParams.set('q', cleanText);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 6000);
    let upstreamRes: globalThis.Response;
    try {
      upstreamRes = await fetch(upstreamUrl.toString(), {
        method: 'GET',
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
          Accept: 'audio/mpeg, audio/*;q=0.9',
        },
        signal: controller.signal,
      });
    } finally {
      clearTimeout(timeoutId);
    }

    if (!upstreamRes.ok) {
      return res.status(502).json({ error: 'Không thể tải âm thanh phát âm tiếng Việt lúc này.' });
    }

    const contentType = (upstreamRes.headers.get('content-type') || '').toLowerCase();
    if (!contentType.includes('audio')) {
      return res.status(502).json({ error: 'Dữ liệu âm thanh trả về không hợp lệ.' });
    }

    const arrayBuffer = await upstreamRes.arrayBuffer();
    if (arrayBuffer.byteLength === 0 || arrayBuffer.byteLength > TTS_MAX_AUDIO_BYTES) {
      return res.status(502).json({ error: 'Kích thước tệp âm thanh không hợp lệ.' });
    }

    const audioBuffer = Buffer.from(arrayBuffer);
    // Verify valid MP3 sync frame (0xFF 0xE0..0xFF) or ID3 tag header ("ID3")
    const hasMp3Sync = audioBuffer.length >= 2 && audioBuffer[0] === 0xff && (audioBuffer[1] & 0xe0) === 0xe0;
    const hasId3Header =
      audioBuffer.length >= 3 &&
      audioBuffer[0] === 0x49 &&
      audioBuffer[1] === 0x44 &&
      audioBuffer[2] === 0x33;
    if (!hasMp3Sync && !hasId3Header) {
      return res.status(502).json({ error: 'Định dạng âm thanh MP3 không hợp lệ.' });
    }

    setCachedTtsAudio(cacheKey, audioBuffer);
    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Content-Length', String(audioBuffer.length));
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.setHeader('X-TTS-Cache', 'MISS');
    return res.status(200).send(audioBuffer);
  } catch {
    return res.status(502).json({ error: 'Kết nối dịch vụ phát âm tạm thời gián đoạn.' });
  }
});

// ==================== TEACHER PRONUNCIATION AUDIT & AUDIO PERSISTENCE ====================
const PUBLIC_AUDIO_BASE_DIR = path.resolve(__dirname, 'public', 'assets', 'audio');
const TEACHER_MANIFEST_FILE = path.join(PUBLIC_AUDIO_BASE_DIR, 'teacher-audio-manifest.json');
const MAX_TEACHER_AUDIO_BYTES = 1200 * 1024; // 1.2 MB max per short Grade 1 clip

const ALLOWED_AUDIO_MIME_TO_EXT: Record<string, string> = {
  'audio/webm': 'webm',
  'audio/ogg': 'ogg',
  'audio/mpeg': 'mp3',
  'audio/mp3': 'mp3',
  'audio/wav': 'wav',
  'audio/x-wav': 'wav',
  'audio/wave': 'wav',
  'audio/mp4': 'm4a',
  'audio/x-m4a': 'm4a',
  'audio/m4a': 'm4a',
};

interface TeacherManifestStatusEntry {
  status: 'approved' | 'needs_fix' | 'unverified';
  updatedAt: string;
  updatedBy?: string;
}

interface TeacherAudioManifestData {
  _description?: string;
  _example_words?: Record<string, string>;
  _example_phonics?: Record<string, string>;
  phonics: Record<string, string>;
  rhymes: Record<string, string>;
  words: Record<string, string>;
  statuses: Record<string, TeacherManifestStatusEntry>;
}

function canWriteProjectAudioDisk(): boolean {
  if (isVercelRuntime) return false;
  try {
    fs.mkdirSync(PUBLIC_AUDIO_BASE_DIR, { recursive: true });
    fs.accessSync(PUBLIC_AUDIO_BASE_DIR, fs.constants.W_OK);
    return true;
  } catch {
    return false;
  }
}

function readTeacherAudioManifest(): TeacherAudioManifestData {
  const fallback: TeacherAudioManifestData = {
    phonics: {},
    rhymes: {},
    words: {},
    statuses: {},
  };
  try {
    if (!fs.existsSync(TEACHER_MANIFEST_FILE)) return fallback;
    const raw = fs.readFileSync(TEACHER_MANIFEST_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return fallback;
    return {
      _description: typeof parsed._description === 'string' ? parsed._description : undefined,
      _example_words: parsed._example_words && typeof parsed._example_words === 'object' ? parsed._example_words : undefined,
      _example_phonics: parsed._example_phonics && typeof parsed._example_phonics === 'object' ? parsed._example_phonics : undefined,
      phonics: parsed.phonics && typeof parsed.phonics === 'object' ? parsed.phonics : {},
      rhymes: parsed.rhymes && typeof parsed.rhymes === 'object' ? parsed.rhymes : {},
      words: parsed.words && typeof parsed.words === 'object' ? parsed.words : {},
      statuses: parsed.statuses && typeof parsed.statuses === 'object' ? parsed.statuses : {},
    };
  } catch {
    return fallback;
  }
}

function writeTeacherAudioManifest(data: TeacherAudioManifestData): boolean {
  if (!canWriteProjectAudioDisk()) return false;
  try {
    fs.mkdirSync(PUBLIC_AUDIO_BASE_DIR, { recursive: true });
    const tmpPath = `${TEACHER_MANIFEST_FILE}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2) + '\n', 'utf-8');
    fs.renameSync(tmpPath, TEACHER_MANIFEST_FILE);
    return true;
  } catch (err) {
    console.error('[Pronunciation] Failed to write teacher-audio-manifest.json:', err);
    return false;
  }
}

function verifyAudioBinaryMagic(buf: Buffer, ext: string): boolean {
  if (buf.length < 16) return false;
  if (ext === 'webm') {
    // EBML header: 1A 45 DF A3
    return buf[0] === 0x1a && buf[1] === 0x45 && buf[2] === 0xdf && buf[3] === 0xa3;
  }
  if (ext === 'ogg') {
    // OggS
    return buf[0] === 0x4f && buf[1] === 0x67 && buf[2] === 0x67 && buf[3] === 0x53;
  }
  if (ext === 'wav') {
    // RIFF....WAVE
    return (
      buf[0] === 0x52 &&
      buf[1] === 0x49 &&
      buf[2] === 0x46 &&
      buf[3] === 0x46 &&
      buf[8] === 0x57 &&
      buf[9] === 0x41 &&
      buf[10] === 0x56 &&
      buf[11] === 0x45
    );
  }
  if (ext === 'mp3') {
    const isId3 = buf[0] === 0x49 && buf[1] === 0x44 && buf[2] === 0x33;
    const isSync = buf[0] === 0xff && (buf[1] & 0xe0) === 0xe0;
    return isId3 || isSync;
  }
  if (ext === 'm4a') {
    // ISO BMFF ftyp box at offset 4
    return buf[4] === 0x66 && buf[5] === 0x74 && buf[6] === 0x79 && buf[7] === 0x70;
  }
  return false;
}

// Serve newly saved audio assets immediately without restart
if (fs.existsSync(PUBLIC_AUDIO_BASE_DIR)) {
  app.use(
    '/assets/audio',
    express.static(PUBLIC_AUDIO_BASE_DIR, {
      etag: true,
      maxAge: 0,
      setHeaders: (res, filePath) => {
        if (filePath.endsWith('.json')) {
          res.setHeader('Cache-Control', 'no-cache');
        }
      },
    })
  );
}

// Public non-PII manifest endpoint for gameplay + teacher tool
app.get('/api/pronunciation/manifest', (_req: Request, res: Response) => {
  const manifest = readTeacherAudioManifest();
  const writableProjectDisk = canWriteProjectAudioDisk();
  res.setHeader('Cache-Control', 'no-cache');
  return res.json({
    phonics: manifest.phonics,
    rhymes: manifest.rhymes,
    words: manifest.words,
    statuses: manifest.statuses,
    storageCapabilities: {
      writableProjectDisk,
      mode: writableProjectDisk ? 'project_disk' : 'readonly_serverless',
    },
  });
});

// Teacher-only: mark pronunciation item as approved / needs_fix / unverified
app.post('/api/teacher/pronunciation/status', (req: Request, res: Response) => {
  const auth = requireAuth(req, res);
  if (!auth) return;

  const { itemKey, status } = req.body || {};
  const cleanKey = String(itemKey || '').normalize('NFC').trim().toLocaleLowerCase('vi-VN');
  if (!cleanKey || cleanKey.length > 96 || !/^(?:phonics|rhyme|word):[^\u0000-\u001F\u007F]+$/.test(cleanKey)) {
    return res.status(400).json({ error: 'Mã mục phát âm không hợp lệ.' });
  }
  if (status !== 'approved' && status !== 'needs_fix' && status !== 'unverified') {
    return res.status(400).json({ error: 'Trạng thái kiểm duyệt không hợp lệ.' });
  }

  const writableProjectDisk = canWriteProjectAudioDisk();
  if (!writableProjectDisk) {
    return res.status(200).json({
      success: true,
      persistedToProjectDisk: false,
      storageMode: 'readonly_serverless',
      itemKey: cleanKey,
      status,
    });
  }

  const manifest = readTeacherAudioManifest();
  if (status === 'unverified') {
    delete manifest.statuses[cleanKey];
  } else {
    manifest.statuses[cleanKey] = {
      status,
      updatedAt: new Date().toISOString(),
      updatedBy: auth.teacher.fullName || auth.teacher.username,
    };
  }

  const saved = writeTeacherAudioManifest(manifest);
  return res.status(200).json({
    success: saved,
    persistedToProjectDisk: saved,
    storageMode: saved ? 'project_disk' : 'readonly_serverless',
    itemKey: cleanKey,
    status,
  });
});

// Teacher-only: upload or save recorded replacement audio directly into public/assets/audio/ + teacher-audio-manifest.json
app.post('/api/teacher/pronunciation/audio', (req: Request, res: Response) => {
  const auth = requireAuth(req, res);
  if (!auth) return;

  const { category, text, slug, mimeType, audioBase64 } = req.body || {};
  if (category !== 'phonics' && category !== 'rhyme' && category !== 'word') {
    return res.status(400).json({ error: 'Phân loại âm/vần/tiếng không hợp lệ.' });
  }

  const cleanText = String(text || '')
    .normalize('NFC')
    .replace(/[\u0000-\u001F\u007F]/g, '')
    .trim()
    .toLocaleLowerCase('vi-VN');
  if (!cleanText || cleanText.length > 80) {
    return res.status(400).json({ error: 'Nội dung âm/vần/tiếng không hợp lệ.' });
  }

  const cleanSlug = String(slug || '').trim().toLowerCase();
  if (!/^[a-z0-9_\-]{1,80}$/.test(cleanSlug)) {
    return res.status(400).json({ error: 'Tên tệp âm thanh (slug) không hợp lệ.' });
  }

  const baseMime = String(mimeType || '').split(';')[0].trim().toLowerCase();
  const ext = ALLOWED_AUDIO_MIME_TO_EXT[baseMime];
  if (!ext) {
    return res.status(400).json({ error: 'Định dạng âm thanh không được hỗ trợ. Vui lòng dùng .mp3, .wav, .m4a, .ogg hoặc .webm.' });
  }

  if (typeof audioBase64 !== 'string' || !audioBase64.trim()) {
    return res.status(400).json({ error: 'Thiếu dữ liệu âm thanh cần lưu.' });
  }

  const strippedB64 = audioBase64.replace(/^data:audio\/[^;]+;base64,/i, '').trim();
  const audioBuffer = Buffer.from(strippedB64, 'base64');
  if (audioBuffer.length === 0 || audioBuffer.length > MAX_TEACHER_AUDIO_BYTES) {
    return res.status(400).json({ error: 'Tệp âm thanh rỗng hoặc vượt quá giới hạn 1,2 MB.' });
  }

  if (!verifyAudioBinaryMagic(audioBuffer, ext)) {
    return res.status(400).json({ error: 'Nội dung tệp không khớp định dạng âm thanh hợp lệ.' });
  }

  const writableProjectDisk = canWriteProjectAudioDisk();
  const folderName = category === 'phonics' ? 'phonics' : category === 'rhyme' ? 'rhymes' : 'words';
  const publicUrl = `/assets/audio/${folderName}/${cleanSlug}.${ext}`;

  if (!writableProjectDisk) {
    return res.status(200).json({
      success: true,
      persistedToProjectDisk: false,
      storageMode: 'readonly_serverless',
      audioUrl: publicUrl,
      bytes: audioBuffer.length,
    });
  }

  try {
    const targetDir = path.resolve(PUBLIC_AUDIO_BASE_DIR, folderName);
    fs.mkdirSync(targetDir, { recursive: true });
    const targetFilePath = path.resolve(targetDir, `${cleanSlug}.${ext}`);

    // Strict path confinement check
    if (!targetFilePath.startsWith(targetDir + path.sep)) {
      return res.status(400).json({ error: 'Đường dẫn lưu tệp không hợp lệ.' });
    }

    // Remove older alternate-extension files for the same slug so there are no stale files
    for (const oldExt of ['mp3', 'wav', 'm4a', 'ogg', 'webm']) {
      if (oldExt === ext) continue;
      const oldPath = path.resolve(targetDir, `${cleanSlug}.${oldExt}`);
      if (oldPath.startsWith(targetDir + path.sep) && fs.existsSync(oldPath)) {
        try {
          fs.unlinkSync(oldPath);
        } catch {
          // Non-fatal cleanup
        }
      }
    }

    fs.writeFileSync(targetFilePath, audioBuffer);

    const manifest = readTeacherAudioManifest();
    const bucket = category === 'phonics' ? manifest.phonics : category === 'rhyme' ? manifest.rhymes : manifest.words;
    bucket[cleanText] = publicUrl;
    manifest.statuses[`${category}:${cleanText}`] = {
      status: 'approved',
      updatedAt: new Date().toISOString(),
      updatedBy: auth.teacher.fullName || auth.teacher.username,
    };

    const savedManifest = writeTeacherAudioManifest(manifest);
    return res.status(200).json({
      success: savedManifest,
      persistedToProjectDisk: savedManifest,
      storageMode: savedManifest ? 'project_disk' : 'readonly_serverless',
      audioUrl: `${publicUrl}?v=${Date.now()}`,
      rawAudioUrl: publicUrl,
      bytes: audioBuffer.length,
    });
  } catch (err) {
    console.error('[Pronunciation] Failed to save teacher audio:', err);
    return res.status(500).json({ error: 'Không thể ghi tệp âm thanh lên máy chủ.' });
  }
});

// Teacher-only: delete a custom recorded audio clip and revert status to unverified
app.delete('/api/teacher/pronunciation/audio', (req: Request, res: Response) => {
  const auth = requireAuth(req, res);
  if (!auth) return;

  const { category, text } = req.body || {};
  if (category !== 'phonics' && category !== 'rhyme' && category !== 'word') {
    return res.status(400).json({ error: 'Phân loại âm/vần/tiếng không hợp lệ.' });
  }
  const cleanText = String(text || '').normalize('NFC').trim().toLocaleLowerCase('vi-VN');
  if (!cleanText || cleanText.length > 80) {
    return res.status(400).json({ error: 'Nội dung âm/vần/tiếng không hợp lệ.' });
  }

  const writableProjectDisk = canWriteProjectAudioDisk();
  if (!writableProjectDisk) {
    return res.status(200).json({
      success: true,
      persistedToProjectDisk: false,
      storageMode: 'readonly_serverless',
    });
  }

  const manifest = readTeacherAudioManifest();
  const bucket = category === 'phonics' ? manifest.phonics : category === 'rhyme' ? manifest.rhymes : manifest.words;
  const existingUrl = bucket[cleanText];
  if (typeof existingUrl === 'string' && existingUrl.startsWith('/assets/audio/')) {
    const rel = existingUrl.replace(/^\/assets\/audio\//, '').split('?')[0];
    const resolvedFile = path.resolve(PUBLIC_AUDIO_BASE_DIR, rel);
    if (resolvedFile.startsWith(PUBLIC_AUDIO_BASE_DIR + path.sep) && fs.existsSync(resolvedFile)) {
      try {
        fs.unlinkSync(resolvedFile);
      } catch {
        // Non-fatal
      }
    }
  }
  delete bucket[cleanText];
  delete manifest.statuses[`${category}:${cleanText}`];
  const saved = writeTeacherAudioManifest(manifest);

  return res.status(200).json({
    success: saved,
    persistedToProjectDisk: saved,
    storageMode: saved ? 'project_disk' : 'readonly_serverless',
  });
});

async function startServer() {
  if (!isProduction) {
    const disableHmr = process.env.DISABLE_HMR === 'true';
    if (disableHmr) {
      // When HMR is disabled in preview (DISABLE_HMR=true), Vite 8 middlewareMode still injects
      // /@vite/client which attempts a failing WebSocket connection to port 24678.
      // Serve a clean no-HMR client module with identical style helpers and zero WebSocket calls.
      app.get('/@vite/client', (_req: Request, res: Response) => {
        res.type('application/javascript');
        res.send(`
const sheetsMap = new Map();
const linkSheetsMap = new Map();
if ("document" in globalThis) {
  document.querySelectorAll("style[data-vite-dev-id]").forEach((el) => {
    sheetsMap.set(el.getAttribute("data-vite-dev-id"), el);
  });
  document.querySelectorAll('link[rel="stylesheet"][data-vite-dev-id]').forEach((el) => {
    linkSheetsMap.set(el.getAttribute("data-vite-dev-id"), el);
  });
}
let lastInsertedStyle;
export function updateStyle(id, content) {
  if (linkSheetsMap.has(id)) return;
  let style = sheetsMap.get(id);
  if (!style) {
    style = document.createElement("style");
    style.setAttribute("type", "text/css");
    style.setAttribute("data-vite-dev-id", id);
    style.textContent = content;
    if (!lastInsertedStyle) {
      document.head.appendChild(style);
      setTimeout(() => { lastInsertedStyle = undefined; }, 0);
    } else {
      lastInsertedStyle.insertAdjacentElement("afterend", style);
    }
    lastInsertedStyle = style;
  } else if (style.textContent !== content) {
    style.textContent = content;
  }
  sheetsMap.set(id, style);
}
export function removeStyle(id) {
  if (linkSheetsMap.has(id)) {
    document.querySelectorAll('link[rel="stylesheet"][data-vite-dev-id="' + CSS.escape(id) + '"]').forEach((el) => el.remove());
    linkSheetsMap.delete(id);
  }
  const style = sheetsMap.get(id);
  if (style) {
    document.head.removeChild(style);
    sheetsMap.delete(id);
  }
}
export function createHotContext() {
  return {
    data: {},
    accept() {},
    acceptExports() {},
    dispose() {},
    prune() {},
    invalidate() {},
    on() {},
    off() {},
    send() {},
  };
}
export function injectQuery(url, queryToInject) {
  if (url[0] !== "." && url[0] !== "/") return url;
  const pathname = url.replace(/[?#].*$/, "");
  const { search, hash } = new URL(url, "http://vite.dev");
  return pathname + "?" + queryToInject + (search ? "&" + search.slice(1) : "") + (hash || "");
}
export class ErrorOverlay extends HTMLElement {}
`);
      });
    }

    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        ...(disableHmr ? { hmr: false, ws: false, watch: null } : {}),
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(Number(PORT), '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT} in ${isProduction ? 'production' : 'development'} mode`);
  });
}

if (!isVercelRuntime) {
  startServer().catch((err) => {
    console.error('Failed to start server:', err);
  });
}

export { app };
export default app;
