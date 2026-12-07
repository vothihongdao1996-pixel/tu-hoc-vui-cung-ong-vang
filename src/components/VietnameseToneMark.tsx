import React from 'react';

export type VietnameseToneKey = 'huyền' | 'sắc' | 'hỏi' | 'ngã' | 'nặng';

export interface ParsedToneOption {
  /** Tiếng có dấu thanh (ví dụ: "bà") */
  word: string;
  /** Khóa dấu thanh chuẩn hóa (nếu có) */
  toneKey: VietnameseToneKey | null;
  /** Tên đầy đủ của dấu thanh dùng cho giọng đọc & giải thích (ví dụ: "dấu huyền") */
  toneLabel: string | null;
}

const TONE_KEY_MAP: Record<string, VietnameseToneKey> = {
  'huyền': 'huyền',
  'sắc': 'sắc',
  'hỏi': 'hỏi',
  'ngã': 'ngã',
  'nặng': 'nặng',
};

/**
 * Tách tiếng và dấu thanh từ chuỗi đáp án dạng "bà (dấu huyền)"
 * Giữ nguyên giá trị dữ liệu gốc để không ảnh hưởng tới lưu trữ & chấm điểm.
 */
export function parseToneOption(rawOption: string): ParsedToneOption {
  const normalized = (rawOption || '').normalize('NFC').trim();
  const match = normalized.match(/^(.+?)\s*\(\s*(?:dấu\s+|thanh\s+)?(huyền|sắc|hỏi|ngã|nặng)\s*\)$/iu);
  if (!match) {
    return { word: normalized, toneKey: null, toneLabel: null };
  }
  const word = match[1].trim();
  const rawTone = match[2].toLocaleLowerCase('vi-VN');
  const toneKey = TONE_KEY_MAP[rawTone] || null;
  return {
    word,
    toneKey,
    toneLabel: toneKey ? `dấu ${toneKey}` : null,
  };
}

/**
 * Tạo lời giải hiển thị và lời giải giọng đọc tách bạch cho trò chơi Dấu thanh kì diệu.
 * Giọng đọc luôn đọc đầy đủ tên dấu thanh (không đọc kí hiệu hay dấu câu).
 */
export function buildToneExplanation(
  baseWord: string,
  correctOption: string
): { display: string; speech: string } {
  const cleanBase = (baseWord || '').normalize('NFC').trim();
  const parsed = parseToneOption(correctOption);
  if (parsed.toneLabel && cleanBase) {
    return {
      display: `Đúng rồi! Thêm ${parsed.toneLabel} vào tiếng “${cleanBase}”, ta được tiếng “${parsed.word}”.`,
      speech: `Đúng rồi! Thêm ${parsed.toneLabel} vào tiếng ${cleanBase}, ta được tiếng ${parsed.word}.`,
    };
  }
  return {
    display: `Đúng rồi! Tiếng đúng là “${parsed.word}”.`,
    speech: `Đúng rồi! Tiếng đúng là ${parsed.word}.`,
  };
}

/**
 * Kí hiệu 5 dấu thanh tiếng Việt vẽ bằng SVG chuẩn theo sách giáo khoa Tiếng Việt lớp 1
 * (Kết nối tri thức với cuộc sống). Không dùng dấu câu thông thường thay thế.
 */
export const ToneMarkSvg: React.FC<{
  tone: VietnameseToneKey;
  className?: string;
}> = ({ tone, className = 'w-7 h-7' }) => {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className={`inline-block shrink-0 ${className}`}
    >
      {tone === 'huyền' && (
        /* Dấu huyền: nét xiên thẳng từ trên-trái xuống dưới-phải */
        <path
          d="M8.5 7.5 L19.5 19.5"
          stroke="currentColor"
          strokeWidth="3.4"
          strokeLinecap="round"
        />
      )}

      {tone === 'sắc' && (
        /* Dấu sắc: nét xiên thẳng từ trên-phải xuống dưới-trái */
        <path
          d="M19.5 7.5 L8.5 19.5"
          stroke="currentColor"
          strokeWidth="3.4"
          strokeLinecap="round"
        />
      )}

      {tone === 'hỏi' && (
        /* Dấu hỏi tiếng Việt chuẩn SGK lớp 1: móc cong nhỏ gọn không có dấu chấm, khác hẳn dấu chấm hỏi (?) */
        <path
          d="M10 10.2 C10.4 6.2 17.8 6.2 17.8 10.6 C17.8 13.8 13.8 14.4 13.8 17.5 C13.8 18.9 14.8 19.8 16.2 19.6"
          stroke="currentColor"
          strokeWidth="3.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}

      {tone === 'ngã' && (
        /* Dấu ngã: nét lượn sóng mềm mại lên rồi xuống rồi vút nhẹ lên */
        <path
          d="M4.8 16.8 C7.8 9.2 11.8 9.2 14 14 C16.2 18.8 20.2 18.8 23.2 11.2"
          stroke="currentColor"
          strokeWidth="3.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}

      {tone === 'nặng' && (
        /* Dấu nặng: chấm tròn đặc đặt cân đối ở phần dưới */
        <circle cx="14" cy="19.5" r="3.6" fill="currentColor" />
      )}
    </svg>
  );
};
