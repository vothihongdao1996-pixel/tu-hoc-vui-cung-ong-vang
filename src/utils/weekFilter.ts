/**
 * Bộ lọc tuần học chuẩn hóa cho Tiếng Việt lớp 1 (và hỗ trợ mở rộng theo học kì)
 * Nguyên tắc bắt buộc:
 * 1. Hoạt động thực tế trực tiếp trên ngân hàng câu hỏi (theo trường week của từng câu hỏi).
 * 2. Tuyệt đối KHÔNG lấy câu hỏi từ các tuần chưa học (week > completedWeek).
 * 3. Hỗ trợ đầy đủ 4 chế độ lọc kết hợp với "Tuần đã học xong":
 *    - all_semester: Ôn tập toàn học kì
 *    - single_week: Luyện tập riêng từng tuần
 *    - last_two_weeks: Ôn tập hai tuần gần nhất
 *    - cumulative_to_week: Ôn tập từ tuần 1 đến tuần đã học
 */

import { Semester, WeekFilterConfig, WeekFilterMode } from '../types';

export const HK1_WEEKS: number[] = Array.from({ length: 18 }, (_, i) => i + 1);
export const HK2_WEEKS: number[] = Array.from({ length: 17 }, (_, i) => i + 19);

export function getSemesterWeekBounds(semester: Semester = 'hk1'): { min: number; max: number } {
  return semester === 'hk2' ? { min: 19, max: 35 } : { min: 1, max: 18 };
}

export function clampWeekToSemester(week: number, semester: Semester = 'hk1'): number {
  const { min, max } = getSemesterWeekBounds(semester);
  const rounded = Math.round(Number(week) || min);
  return Math.max(min, Math.min(max, rounded));
}

export function isWeekFilterActive(config?: WeekFilterConfig | null): boolean {
  return Boolean(config && config.mode !== 'all_semester');
}

/**
 * Trả về danh sách chính xác các số tuần được phép lấy câu hỏi theo bộ lọc hiện tại.
 */
export function getAllowedWeeksForFilter(
  config?: WeekFilterConfig | null,
  semester: Semester = 'hk1'
): number[] {
  const { min, max } = getSemesterWeekBounds(semester);
  if (!config || config.mode === 'all_semester') {
    return Array.from({ length: max - min + 1 }, (_, i) => min + i);
  }

  const target = clampWeekToSemester(config.completedWeek, semester);
  switch (config.mode) {
    case 'single_week':
      return [target];
    case 'last_two_weeks': {
      const prev = Math.max(min, target - 1);
      return prev === target ? [target] : [prev, target];
    }
    case 'cumulative_to_week':
      return Array.from({ length: target - min + 1 }, (_, i) => min + i);
    default:
      return Array.from({ length: max - min + 1 }, (_, i) => min + i);
  }
}

/**
 * Kiểm tra nghiêm ngặt một câu hỏi có thuộc phạm vi tuần được chọn hay không.
 * Tuyệt đối không cho phép câu hỏi ở tuần lớn hơn tuần đã học (week > completedWeek).
 */
export function isQuestionWeekAllowed(
  questionWeek: number | undefined | null,
  config?: WeekFilterConfig | null,
  semester: Semester = 'hk1'
): boolean {
  const { min, max } = getSemesterWeekBounds(semester);
  if (typeof questionWeek !== 'number' || Number.isNaN(questionWeek)) {
    return !isWeekFilterActive(config);
  }
  if (questionWeek < min || questionWeek > max) {
    return false;
  }
  if (!config || config.mode === 'all_semester') {
    return true;
  }
  const allowed = getAllowedWeeksForFilter(config, semester);
  return allowed.includes(questionWeek);
}

/**
 * Lọc danh sách câu hỏi rich hoặc chuẩn theo phạm vi tuần.
 * - Tuyệt đối KHÔNG lấy câu hỏi ở tuần chưa học (week > completedWeek).
 * - Chế độ `single_week` ("Luyện tập trong tuần"):
 *   + Lấy ĐÚNG bộ câu hỏi riêng của tuần được chọn (`week === target`).
 *   + KHÔNG lấy câu hỏi cộng dồn từ các tuần trước để thay thế cho bộ câu hỏi riêng của từng tuần.
 * - Chế độ `cumulative_to_week` ("Ôn tập tổng hợp"):
 *   + Lấy toàn bộ câu hỏi đã học từ Tuần 1 đến hết tuần được chọn (`min <= week <= target`).
 * - Nếu câu hỏi không có sẵn trường `week`, sử dụng `fallbackWeekById` (từ ngân hàng chuẩn hóa)
 *   hoặc `defaultGameWeek`.
 */
export function filterPoolByWeekScope<T extends { id?: string; week?: number }>(
  items: T[],
  config?: WeekFilterConfig | null,
  semester: Semester = 'hk1',
  fallbackWeekById?: Map<string, number>,
  defaultGameWeek?: number
): T[] {
  if (!Array.isArray(items) || items.length === 0) return [];
  if (!config || config.mode === 'all_semester') return items;

  const { min, max } = getSemesterWeekBounds(semester);
  const resolveItemWeek = (item: T): number | undefined => {
    const w =
      typeof item.week === 'number'
        ? item.week
        : item.id && fallbackWeekById?.has(item.id)
          ? fallbackWeekById.get(item.id)
          : defaultGameWeek;
    if (typeof w !== 'number' || Number.isNaN(w) || w < min || w > max) return undefined;
    return w;
  };

  const allowedSet = new Set(getAllowedWeeksForFilter(config, semester));
  return items.filter((item) => {
    const resolvedWeek = resolveItemWeek(item);
    if (typeof resolvedWeek !== 'number') return false;
    return allowedSet.has(resolvedWeek);
  });
}

/**
 * Nhãn ngắn gọn, rõ ràng hiển thị phạm vi tuần đang lọc
 */
export function getWeekFilterSummaryLabel(
  config: WeekFilterConfig,
  semester: Semester = 'hk1'
): string {
  const { min, max } = getSemesterWeekBounds(semester);
  const w = clampWeekToSemester(config.completedWeek, semester);
  switch (config.mode) {
    case 'single_week':
      return `Luyện tập trong tuần (Tuần ${w})`;
    case 'last_two_weeks': {
      const start = Math.max(min, w - 1);
      return start === w ? `Tuần ${w}` : `Ôn tập hai tuần gần nhất (Tuần ${start}–${w})`;
    }
    case 'cumulative_to_week':
      if (w === min) return `Luyện tập trong tuần (Tuần ${min})`;
      if (semester === 'hk1' && w === max) {
        return `Ôn tập tổng hợp (Tuần ${min}–${max} · Toàn Học kì I)`;
      }
      if (semester === 'hk2' && w === max) {
        return `Ôn tập tổng hợp (Tuần ${min}–${max} · Toàn Học kì II)`;
      }
      return `Ôn tập tổng hợp (Tuần ${min}–${w})`;
    case 'all_semester':
    default:
      return semester === 'hk1'
        ? `Ôn tập tổng hợp (Tuần ${min}–${max} · Toàn Học kì I)`
        : `Ôn tập tổng hợp (Tuần ${min}–${max} · Toàn Học kì II)`;
  }
}

export function getWeekFilterSessionKey(
  config?: WeekFilterConfig | null,
  semester: Semester = 'hk1'
): string {
  if (!config || config.mode === 'all_semester') return semester;
  const w = clampWeekToSemester(config.completedWeek, semester);
  return `${semester}_${config.mode}_w${w}`;
}

export function getWeekModeLabel(mode: WeekFilterMode, semester: Semester = 'hk1'): string {
  switch (mode) {
    case 'single_week':
      return 'Luyện tập trong tuần';
    case 'last_two_weeks':
      return 'Ôn tập hai tuần gần nhất';
    case 'cumulative_to_week':
      return 'Ôn tập tổng hợp';
    case 'all_semester':
    default:
      return semester === 'hk2'
        ? 'Ôn tập tổng hợp toàn Học kì II'
        : 'Ôn tập tổng hợp toàn Học kì I';
  }
}

/**
 * Định dạng danh sách các tuần có câu hỏi thành chuỗi ngắn gọn, chính xác (vd: "Tuần 6 – 18" hoặc "Tuần 1 – 7, Tuần 18")
 */
export function formatWeeksRangeLabel(weeks: number[]): string {
  const sorted = Array.from(
    new Set(weeks.filter((w) => typeof w === 'number' && Number.isFinite(w)))
  ).sort((a, b) => a - b);
  if (sorted.length === 0) return 'Chưa có câu hỏi';

  const segments: string[] = [];
  let start = sorted[0];
  let prev = sorted[0];
  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i] === prev + 1) {
      prev = sorted[i];
    } else {
      segments.push(start === prev ? `Tuần ${start}` : `Tuần ${start} – ${prev}`);
      start = sorted[i];
      prev = sorted[i];
    }
  }
  segments.push(start === prev ? `Tuần ${start}` : `Tuần ${start} – ${prev}`);
  return segments.join(', ');
}

/**
 * Tách nhãn phạm vi tuần học được gắn sẵn trong instructions của Bài cô giao (nếu có)
 */
export function extractAssignmentWeekScopeLabel(instructions?: string | null): string | null {
  if (!instructions) return null;
  const match = instructions.match(/\[Phạm vi:\s*([^\]]+)\]/i);
  return match ? match[1].trim() : null;
}

/**
 * Loại bỏ các tiền tố siêu dữ liệu [Ngày giao: ...] và [Phạm vi: ...] để hiển thị lời nhắn sạch của giáo viên
 */
export function stripAssignmentWeekScopePrefix(instructions?: string | null): string {
  if (!instructions) return '';
  return instructions
    .replace(/\[Ngày giao:\s*\d{1,2}\/\d{1,2}\/\d{4}\]\s*/gi, '')
    .replace(/\[Phạm vi:\s*[^\]]+\]\s*/gi, '')
    .trim();
}


