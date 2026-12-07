/**
 * Standardized Vietnamese Date & Time Formatting Utilities
 * - Display date format: DD/MM/YYYY (e.g. 07/12/2026 = ngày 7 tháng 12 năm 2026)
 * - Display time format: 24-hour (HH:mm or HH:mm:ss)
 * - Fixed timezone: Asia/Ho_Chi_Minh (UTC+7, no DST)
 * - Storage compatibility: keeps Firestore ISO timestamps and YYYY-MM-DD (or optional YYYY-MM-DDTHH:mm) due dates unchanged.
 */

export const VIETNAM_TIMEZONE = 'Asia/Ho_Chi_Minh';
const VIETNAM_UTC_OFFSET_HOURS = 7;

export interface ParsedYmd {
  year: number;
  month: number; // 1..12
  day: number; // 1..31
}

export interface ParsedDueDate extends ParsedYmd {
  ymd: string; // 'YYYY-MM-DD'
  hour: number; // 0..23 (default 23)
  minute: number; // 0..59 (default 59)
  hasExplicitTime: boolean;
}

export interface AssignmentDateValidationResult {
  valid: boolean;
  error?: string;
  assignedDateYmd: string;
  dueDateStorage?: string;
}

function pad2(n: number): string {
  return String(Math.floor(Math.abs(n))).padStart(2, '0');
}

export function isValidCalendarDate(year: number, month: number, day: number): boolean {
  if (!Number.isInteger(year) || !Number.isInteger(month) || !Number.isInteger(day)) return false;
  if (year < 1900 || year > 2100 || month < 1 || month > 12 || day < 1 || day > 31) return false;
  const d = new Date(Date.UTC(year, month - 1, day));
  return (
    d.getUTCFullYear() === year &&
    d.getUTCMonth() === month - 1 &&
    d.getUTCDate() === day
  );
}

/**
 * Strictly parses a standard storage date string 'YYYY-MM-DD'.
 */
export function parseYmdStrict(ymd?: string | null): ParsedYmd | null {
  if (!ymd || typeof ymd !== 'string') return null;
  const match = ymd.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (!isValidCalendarDate(year, month, day)) return null;
  return { year, month, day };
}

/**
 * Strictly parses a 24-hour time string 'HH:mm'.
 */
export function parseTimeHmStrict(timeHm?: string | null): { hour: number; minute: number } | null {
  if (!timeHm || typeof timeHm !== 'string') return null;
  const match = timeHm.trim().match(/^(\d{2}):(\d{2})$/);
  if (!match) return null;
  const hour = Number(match[1]);
  const minute = Number(match[2]);
  if (!Number.isInteger(hour) || !Number.isInteger(minute)) return null;
  if (hour < 0 || hour > 23 || minute < 0 || minute > 59) return null;
  return { hour, minute };
}

/**
 * Strictly parses stored assignment due date:
 * - 'YYYY-MM-DD' -> defaults to 23:59 Vietnam time (backward compatible with all existing assignments)
 * - 'YYYY-MM-DDTHH:mm' or 'YYYY-MM-DD HH:mm' -> exact Vietnam time
 */
export function parseDueDateStrict(dueDate?: string | null): ParsedDueDate | null {
  if (!dueDate || typeof dueDate !== 'string') return null;
  const trimmed = dueDate.trim();
  const ymdOnly = parseYmdStrict(trimmed);
  if (ymdOnly) {
    return {
      ...ymdOnly,
      ymd: toYmdString(ymdOnly.year, ymdOnly.month, ymdOnly.day),
      hour: 23,
      minute: 59,
      hasExplicitTime: false,
    };
  }
  const match = trimmed.match(/^(\d{4}-\d{2}-\d{2})[T ](\d{2}:\d{2})$/);
  if (!match) return null;
  const parsedDate = parseYmdStrict(match[1]);
  const parsedTime = parseTimeHmStrict(match[2]);
  if (!parsedDate || !parsedTime) return null;
  return {
    ...parsedDate,
    ymd: toYmdString(parsedDate.year, parsedDate.month, parsedDate.day),
    hour: parsedTime.hour,
    minute: parsedTime.minute,
    hasExplicitTime: true,
  };
}

/**
 * Formats year/month/day into standard storage string 'YYYY-MM-DD'.
 */
export function toYmdString(year: number, month: number, day: number): string {
  return `${String(year).padStart(4, '0')}-${pad2(month)}-${pad2(day)}`;
}

/**
 * Builds the canonical Firestore storage value for dueDate:
 * - If no custom time or time is 23:59, returns 'YYYY-MM-DD' (keeps existing storage format unchanged).
 * - If a custom 24h time 'HH:mm' is chosen, returns 'YYYY-MM-DDTHH:mm' (16 chars <= Firestore 40-char rule).
 */
export function buildDueDateStorageValue(ymd?: string | null, timeHm?: string | null): string | undefined {
  const parsedDate = parseYmdStrict(ymd);
  if (!parsedDate) return undefined;
  const normYmd = toYmdString(parsedDate.year, parsedDate.month, parsedDate.day);
  if (!timeHm || !timeHm.trim()) return normYmd;
  const parsedTime = parseTimeHmStrict(timeHm);
  if (!parsedTime) return normYmd;
  if (parsedTime.hour === 23 && parsedTime.minute === 59) return normYmd;
  return `${normYmd}T${pad2(parsedTime.hour)}:${pad2(parsedTime.minute)}`;
}

/**
 * Strictly parses a Vietnamese date input 'DD/MM/YYYY' (or 'D/M/YYYY' / 'DD-MM-YYYY')
 * and converts it to storage 'YYYY-MM-DD'. NEVER interprets as MM/DD/YYYY.
 */
export function parseDdMmYyyyToYmd(raw?: string | null): string | null {
  if (!raw || typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  const match = trimmed.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);
  if (!match) return null;
  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);
  if (!isValidCalendarDate(year, month, day)) return null;
  return toYmdString(year, month, day);
}

/**
 * Extracts year, month, day, hour, minute, second in Vietnam timezone (Asia/Ho_Chi_Minh).
 */
export function getVietnamDateParts(date: Date): {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  second: number;
} | null {
  if (Number.isNaN(date.getTime())) return null;
  try {
    const formatter = new Intl.DateTimeFormat('en-GB', {
      timeZone: VIETNAM_TIMEZONE,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });
    const parts = formatter.formatToParts(date);
    const getNum = (type: Intl.DateTimeFormatPartTypes): number => {
      const found = parts.find((p) => p.type === type)?.value;
      return found ? Number(found) : 0;
    };
    const rawHour = getNum('hour');
    return {
      year: getNum('year'),
      month: getNum('month'),
      day: getNum('day'),
      // Normalize rare ICU midnight '24' to '00'
      hour: rawHour === 24 ? 0 : rawHour,
      minute: getNum('minute'),
      second: getNum('second'),
    };
  } catch {
    // Safe UTC+7 fallback if Intl timeZone is unavailable
    const shifted = new Date(date.getTime() + VIETNAM_UTC_OFFSET_HOURS * 60 * 60 * 1000);
    return {
      year: shifted.getUTCFullYear(),
      month: shifted.getUTCMonth() + 1,
      day: shifted.getUTCDate(),
      hour: shifted.getUTCHours(),
      minute: shifted.getUTCMinutes(),
      second: shifted.getUTCSeconds(),
    };
  }
}

/**
 * Computes the exact UTC millisecond timestamp representing the end of the given Vietnam due date/time
 * (inclusive of the entire chosen minute, i.e., :59.999 seconds in Asia/Ho_Chi_Minh).
 */
export function getDueDeadlineUtcMsVietnam(dueDate?: string | null): number | null {
  const parsed = parseDueDateStrict(dueDate);
  if (!parsed) return null;
  return Date.UTC(
    parsed.year,
    parsed.month - 1,
    parsed.day,
    parsed.hour - VIETNAM_UTC_OFFSET_HOURS,
    parsed.minute,
    59,
    999
  );
}

/**
 * Formats either a 'YYYY-MM-DD', 'YYYY-MM-DDTHH:mm', or an ISO timestamp into 'DD/MM/YYYY' (Asia/Ho_Chi_Minh).
 */
export function formatDateVi(value?: string | Date | null, fallback = '—'): string {
  if (!value) return fallback;
  if (typeof value === 'string') {
    const parsedDue = parseDueDateStrict(value);
    if (parsedDue) {
      return `${pad2(parsedDue.day)}/${pad2(parsedDue.month)}/${parsedDue.year}`;
    }
  }
  const d = value instanceof Date ? value : new Date(value);
  const parts = getVietnamDateParts(d);
  if (!parts) return typeof value === 'string' ? value : fallback;
  return `${pad2(parts.day)}/${pad2(parts.month)}/${parts.year}`;
}

/**
 * Formats an assignment due date in Vietnamese format 'HH:mm DD/MM/YYYY' (default 23:59 if date-only).
 */
export function formatDueDateVi(
  dueDate?: string | null,
  options?: { includeTime?: boolean; fallback?: string }
): string {
  const includeTime = options?.includeTime ?? true;
  const fallback = options?.fallback ?? '—';
  if (!dueDate) return fallback;
  const parsed = parseDueDateStrict(dueDate);
  if (!parsed) return formatDateVi(dueDate, fallback);
  const datePart = `${pad2(parsed.day)}/${pad2(parsed.month)}/${parsed.year}`;
  if (!includeTime) return datePart;
  return `${pad2(parsed.hour)}:${pad2(parsed.minute)} ${datePart}`;
}

/**
 * Formats a 'YYYY-MM-DD' (or 'YYYY-MM-DDTHH:mm') string into explicit Vietnamese prose:
 * 'Ngày 07 tháng 12 năm 2026'.
 */
export function formatDateLongVi(ymd?: string | null): string {
  const parsed = parseDueDateStrict(ymd);
  if (!parsed) return '';
  return `Ngày ${pad2(parsed.day)} tháng ${pad2(parsed.month)} năm ${parsed.year}`;
}

/**
 * Formats an ISO timestamp, 'YYYY-MM-DDTHH:mm', or Date into 24-hour 'HH:mm DD/MM/YYYY' in Asia/Ho_Chi_Minh.
 */
export function formatDateTimeVi(value?: string | Date | null, fallback = '—'): string {
  if (!value) return fallback;
  if (typeof value === 'string') {
    const ymdOnly = parseYmdStrict(value);
    if (ymdOnly) {
      return `${pad2(ymdOnly.day)}/${pad2(ymdOnly.month)}/${ymdOnly.year}`;
    }
    const parsedDue = parseDueDateStrict(value);
    if (parsedDue && parsedDue.hasExplicitTime) {
      return `${pad2(parsedDue.hour)}:${pad2(parsedDue.minute)} ${pad2(parsedDue.day)}/${pad2(parsedDue.month)}/${parsedDue.year}`;
    }
  }
  const d = value instanceof Date ? value : new Date(value);
  const parts = getVietnamDateParts(d);
  if (!parts) return typeof value === 'string' ? value : fallback;
  return `${pad2(parts.hour)}:${pad2(parts.minute)} ${pad2(parts.day)}/${pad2(parts.month)}/${parts.year}`;
}

/**
 * Formats an ISO timestamp or Date into 24-hour 'HH:mm:ss' in Asia/Ho_Chi_Minh.
 */
export function formatTimeVi(value?: string | Date | null, fallback = ''): string {
  if (!value) return fallback;
  const d = value instanceof Date ? value : new Date(value);
  const parts = getVietnamDateParts(d);
  if (!parts) return fallback;
  return `${pad2(parts.hour)}:${pad2(parts.minute)}:${pad2(parts.second)}`;
}

/**
 * Returns today's calendar date as 'YYYY-MM-DD' in Vietnam timezone (Asia/Ho_Chi_Minh).
 */
export function getTodayYmdVietnam(now: Date = new Date()): string {
  const parts = getVietnamDateParts(now);
  if (!parts) {
    const shifted = new Date(now.getTime() + VIETNAM_UTC_OFFSET_HOURS * 60 * 60 * 1000);
    return toYmdString(shifted.getUTCFullYear(), shifted.getUTCMonth() + 1, shifted.getUTCDate());
  }
  return toYmdString(parts.year, parts.month, parts.day);
}

/**
 * Adds N days to a 'YYYY-MM-DD' string using pure UTC calendar math (zero timezone drift).
 */
export function addDaysToYmd(ymd: string, days: number): string {
  const parsed = parseYmdStrict(ymd);
  if (!parsed) return ymd;
  const d = new Date(Date.UTC(parsed.year, parsed.month - 1, parsed.day + days));
  return toYmdString(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate());
}

/**
 * Returns true if 'YYYY-MM-DD' (or date portion of dueDate) is strictly before today's date in Vietnam (Asia/Ho_Chi_Minh).
 */
export function isYmdInPastVietnam(ymd?: string | null, now: Date = new Date()): boolean {
  const parsed = parseDueDateStrict(ymd);
  if (!parsed) return false;
  return parsed.ymd < getTodayYmdVietnam(now);
}

/**
 * Returns true if the assignment due date (default 23:59:59 VN time, or explicit HH:mm:59 VN time)
 * has strictly passed compared to `now` in Asia/Ho_Chi_Minh.
 */
export function isDueDatePassedVietnam(dueDate?: string | null, now: Date = new Date()): boolean {
  const deadlineMs = getDueDeadlineUtcMsVietnam(dueDate);
  if (deadlineMs === null) return false;
  return now.getTime() > deadlineMs;
}

/**
 * Converts an ISO timestamp (or YYYY-MM-DD / YYYY-MM-DDTHH:mm) to 'YYYY-MM-DD' in Vietnam timezone (Asia/Ho_Chi_Minh).
 */
export function getVietnamYmdFromIso(iso?: string | null): string | null {
  if (!iso) return null;
  const direct = parseDueDateStrict(iso);
  if (direct) return direct.ymd;
  const d = new Date(iso);
  const parts = getVietnamDateParts(d);
  if (!parts) return null;
  return toYmdString(parts.year, parts.month, parts.day);
}

/**
 * Checks whether an ISO timestamp falls on today's calendar day in Vietnam (Asia/Ho_Chi_Minh).
 */
export function isIsoInTodayVietnam(iso?: string | null, now: Date = new Date()): boolean {
  const ymd = getVietnamYmdFromIso(iso);
  if (!ymd) return false;
  return ymd === getTodayYmdVietnam(now);
}

/**
 * Checks whether an ISO timestamp falls within the last N Vietnam calendar days (inclusive of today).
 */
export function isIsoWithinLastDaysVietnam(
  iso?: string | null,
  days: number = 7,
  now: Date = new Date()
): boolean {
  const ymd = getVietnamYmdFromIso(iso);
  if (!ymd || days < 1) return false;
  const todayYmd = getTodayYmdVietnam(now);
  const startYmd = addDaysToYmd(todayYmd, -(days - 1));
  return ymd >= startYmd && ymd <= todayYmd;
}

/**
 * Determines whether a submission timestamp occurred strictly after the assignment's due date/time
 * (default 23:59:59 in Asia/Ho_Chi_Minh is considered on time; 00:00:00 next day is late).
 */
export function isSubmittedAfterDueDateVietnam(
  submittedIso?: string | null,
  dueDate?: string | null
): boolean {
  if (!submittedIso || !dueDate) return false;
  const parsedDue = parseDueDateStrict(dueDate);
  if (!parsedDue) return false;

  // If submittedIso is a date-only string 'YYYY-MM-DD', compare calendar days directly
  const subDateOnly = parseYmdStrict(submittedIso);
  if (subDateOnly) {
    return toYmdString(subDateOnly.year, subDateOnly.month, subDateOnly.day) > parsedDue.ymd;
  }

  const subDate = new Date(submittedIso);
  if (Number.isNaN(subDate.getTime())) return false;
  const deadlineMs = getDueDeadlineUtcMsVietnam(dueDate);
  if (deadlineMs === null) return false;
  return subDate.getTime() > deadlineMs;
}

/**
 * Validates assigned date & due date when a teacher creates a new assignment (Asia/Ho_Chi_Minh):
 * - Assigned date defaults to today in Vietnam timezone.
 * - Due date must not be before assigned date.
 * - Due date/time must not already be in the past in Vietnam timezone.
 * - Default due time is 23:59 when no specific hour/minute is selected.
 */
export function validateAssignmentDatesVietnam(params: {
  assignedDateYmd?: string | null;
  dueDateYmd?: string | null;
  dueTimeHm?: string | null;
  now?: Date;
}): AssignmentDateValidationResult {
  const now = params.now ?? new Date();
  const todayYmd = getTodayYmdVietnam(now);
  const rawAssigned = (params.assignedDateYmd || '').trim() || todayYmd;
  const parsedAssigned = parseYmdStrict(rawAssigned);
  if (!parsedAssigned) {
    return {
      valid: false,
      assignedDateYmd: todayYmd,
      error: 'Ngày giao bài chưa hợp lệ. Vui lòng chọn đúng định dạng DD/MM/YYYY.',
    };
  }
  const assignedNorm = toYmdString(parsedAssigned.year, parsedAssigned.month, parsedAssigned.day);

  const rawDue = (params.dueDateYmd || '').trim();
  if (!rawDue) {
    return {
      valid: true,
      assignedDateYmd: assignedNorm,
      dueDateStorage: undefined,
    };
  }

  const parsedDueDate = parseYmdStrict(rawDue);
  if (!parsedDueDate) {
    return {
      valid: false,
      assignedDateYmd: assignedNorm,
      error: 'Hạn nộp chưa hợp lệ. Vui lòng nhập đúng định dạng DD/MM/YYYY (ví dụ: 07/12/2026).',
    };
  }
  const dueNorm = toYmdString(parsedDueDate.year, parsedDueDate.month, parsedDueDate.day);

  if (dueNorm < assignedNorm) {
    return {
      valid: false,
      assignedDateYmd: assignedNorm,
      error: `Hạn nộp (${formatDateVi(dueNorm)}) không được trước ngày giao bài (${formatDateVi(assignedNorm)}).`,
    };
  }

  if (dueNorm < todayYmd) {
    return {
      valid: false,
      assignedDateYmd: assignedNorm,
      error: `Không thể tạo bài tập mới có hạn nộp đã qua (${formatDateVi(dueNorm)} < hôm nay ${formatDateVi(todayYmd)}).`,
    };
  }

  const rawTime = (params.dueTimeHm || '').trim();
  if (rawTime && !parseTimeHmStrict(rawTime)) {
    return {
      valid: false,
      assignedDateYmd: assignedNorm,
      error: 'Giờ hạn nộp chưa hợp lệ (định dạng 24 giờ HH:mm).',
    };
  }

  const dueDateStorage = buildDueDateStorageValue(dueNorm, rawTime || undefined);
  if (dueDateStorage && isDueDatePassedVietnam(dueDateStorage, now)) {
    return {
      valid: false,
      assignedDateYmd: assignedNorm,
      error: `Thời điểm hạn nộp (${formatDueDateVi(dueDateStorage)}) đã qua so với hiện tại (giờ Việt Nam). Vui lòng chọn giờ hoặc ngày muộn hơn.`,
    };
  }

  return {
    valid: true,
    assignedDateYmd: assignedNorm,
    dueDateStorage,
  };
}

/**
 * Extracts explicit [Ngày giao: DD/MM/YYYY] metadata tag from assignment instructions if present.
 * Allows custom assigned dates while staying 100% compatible with existing Firestore security rules.
 */
export function extractAssignedDateYmdFromInstructions(instructions?: string | null): string | null {
  if (!instructions) return null;
  const match = instructions.match(/\[Ngày giao:\s*(\d{1,2}\/\d{1,2}\/\d{4})\]/i);
  if (!match) return null;
  return parseDdMmYyyyToYmd(match[1]);
}

/**
 * Resolves the official assigned date ('YYYY-MM-DD' in Asia/Ho_Chi_Minh) for an assignment:
 * prefers explicit [Ngày giao: DD/MM/YYYY] tag if set, otherwise falls back to createdAt in VN timezone.
 */
export function getAssignmentAssignedDateYmd(assignment?: {
  createdAt?: string | null;
  instructions?: string | null;
} | null): string | null {
  if (!assignment) return null;
  const tagged = extractAssignedDateYmdFromInstructions(assignment.instructions);
  if (tagged) return tagged;
  return getVietnamYmdFromIso(assignment.createdAt);
}

/**
 * Strips leading [Ngày giao: ...] metadata prefix from assignment instructions.
 */
export function stripAssignedDatePrefix(instructions?: string | null): string {
  if (!instructions) return '';
  return instructions.replace(/\[Ngày giao:\s*\d{1,2}\/\d{1,2}\/\d{4}\]\s*/gi, '').trim();
}
