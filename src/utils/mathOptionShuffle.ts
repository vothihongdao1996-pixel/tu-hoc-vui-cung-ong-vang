/**
 * Tiện ích dùng chung cho chuẩn hóa giao diện và đáp án môn Toán lớp 1.
 * Chỉ dùng cho các trò chơi môn Toán, không ảnh hưởng môn Tiếng Việt.
 */

function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/**
 * Xáo trộn vị trí các phương án trả lời ổn định theo từng câu hỏi và lượt chơi
 * (Fisher-Yates có hạt giống từ seedKey), tránh nhảy thứ tự khi học sinh đang thao tác.
 */
export function shuffleMathOptions<T>(items: readonly T[], seedKey: string): T[] {
  const result = [...items];
  if (result.length <= 1) return result;
  let state = hashSeed(seedKey) || 1;
  const nextRand = () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(nextRand() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * Chuẩn hóa nhãn hiển thị đáp án đồng hồ ngắn gọn: "10 giờ đúng" -> "10 giờ".
 * Giữ nguyên giá trị gốc trong ngân hàng khi đối chiếu đáp án đúng.
 */
export function formatConciseClockOption(label: string): string {
  return label.replace(/\s+đúng$/i, '').trim();
}

/**
 * Tạo nội dung đọc hoàn chỉnh cho bài toán có lời văn để nút "Nghe lại" đọc trọn vẹn đề bài và câu hỏi,
 * không đọc lặp lại câu hướng dẫn chung chung.
 */
export function buildMathWordProblemSpeech(
  story?: string,
  question?: string,
  fallbackPrompt?: string
): string {
  const cleanStory = (story || '').trim();
  const cleanQuestion = (question || '').trim();
  const cleanFallback = (fallbackPrompt || '').trim();

  if (cleanStory && cleanQuestion) {
    return `${cleanStory} ${cleanQuestion}`;
  }
  if (cleanStory && cleanFallback) {
    const storySnippet = cleanStory.slice(0, 16).toLowerCase();
    if (cleanFallback.toLowerCase().includes(storySnippet)) {
      return cleanFallback;
    }
    return `${cleanStory} ${cleanFallback}`;
  }
  return cleanQuestion || cleanStory || cleanFallback;
}
