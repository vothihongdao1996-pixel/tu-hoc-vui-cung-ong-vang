/**
 * Chính sách tổ chức phát âm thanh thống nhất cho toàn bộ trò chơi Toán & Tiếng Việt lớp 1 (HK I & HK II):
 * 1. Phân biệt rõ lời hướng dẫn chung (chỉ đọc 1 lần đầu lượt chơi) với nội dung riêng của từng câu hỏi.
 * 2. Không lặp lại câu hướng dẫn chung giống hệt nhau ở câu 2..N.
 * 3. Loại bỏ câu khen lặp đôi khi ghép lời khen + lời giải thích.
 */

export function normalizeSpeechCompare(text: string): string {
  if (!text) return '';
  return text
    .normalize('NFC')
    .toLocaleLowerCase('vi-VN')
    .replace(/[“”"'`.,!?;:()[\]{}…\-–—•]/g, ' ')
    .replace(/\b(bé hãy|con hãy|em hãy|các con hãy|hãy|nhé|nha|nào|thật kỹ|thật kĩ|thật rõ|ngay nhé)\b/giu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Kiểm tra chuỗi có chứa nội dung riêng biệt của một câu hỏi cụ thể hay không
 * (con số, phép tính, từ trong ngoặc kép, dấu hỏi kèm từ để hỏi cụ thể, chỗ trống trong câu...).
 */
export function hasQuestionSpecificContent(text: string): boolean {
  if (!text) return false;
  const normalized = text.normalize('NFC').trim();
  if (!normalized) return false;

  // Chứa chữ số hoặc ký hiệu toán học
  if (/\d|[+=<>×÷]/.test(normalized)) return true;

  // Chứa từ/tiếng mục tiêu đặt trong ngoặc kép hoặc dấu nháy
  if (/[“"][^”"]{1,60}[”"]/.test(normalized)) return true;

  // Chứa chỗ trống điền từ trong câu (vd: "Con ... đang ngủ", "quả ___")
  if (/(?:\.\.\.|…|_{2,})/.test(normalized)) return true;

  // Chứa câu hỏi có nội dung riêng sau dấu hai chấm (vd: "So sánh: ...", "Tìm từ: ...")
  const colonIdx = normalized.indexOf(':');
  if (colonIdx >= 0 && normalized.slice(colonIdx + 1).trim().length >= 2) {
    return true;
  }

  // Chứa câu hỏi trực tiếp có dấu hỏi và từ nghi vấn cụ thể
  const lower = normalized.toLocaleLowerCase('vi-VN');
  if (
    normalized.includes('?') &&
    /(bao nhiêu|mấy|nào|gì|ở đâu|khi nào|ai |tại sao|vì sao|đúng hay sai|nhiều hơn|ít hơn|lớn hơn|bé hơn|trước|sau|hôm qua|hôm nay|ngày mai)/.test(
      lower
    )
  ) {
    return true;
  }

  // Các câu mô tả câu hỏi cụ thể (chứa tên đối tượng, phép tính, vần/chữ cụ thể)
  if (/(từ nào|tiếng nào|chữ nào|hình nào|số nào|phép tính nào|câu nào|bạn nào|con vật nào)/.test(lower)) {
    return true;
  }

  return false;
}

/**
 * Kiểm tra nội dung câu hỏi có thực chất chỉ là lời hướng dẫn chung lặp lại hay không.
 */
export function isEquivalentToGeneralInstruction(
  questionText: string,
  generalInstruction: string
): boolean {
  if (!questionText) return true;
  if (hasQuestionSpecificContent(questionText)) return false;

  const normQ = normalizeSpeechCompare(questionText);
  const normI = normalizeSpeechCompare(generalInstruction);
  if (!normQ) return true;
  if (!normI) return false;

  if (normQ === normI || normI.includes(normQ) || normQ.includes(normI)) {
    return true;
  }

  const qTokens = new Set(normQ.split(' ').filter((w) => w.length > 1));
  const iTokens = new Set(normI.split(' ').filter((w) => w.length > 1));
  if (qTokens.size === 0 || iTokens.size === 0) return false;

  let overlap = 0;
  qTokens.forEach((tok) => {
    if (iTokens.has(tok)) overlap += 1;
  });
  const ratio = overlap / Math.min(qTokens.size, iTokens.size);
  return ratio >= 0.65;
}

/**
 * Ở câu 2..N của các trò chơi không phải trò luyện nghe mẫu:
 * Nếu nội dung prompt không chứa thông tin riêng của câu hỏi hiện tại VÀ giống hệt lời hướng dẫn chung
 * hoặc giống hệt câu hướng dẫn chung đã đọc ở câu trước → bỏ qua tự động đọc lặp để tránh nhàm chán.
 */
export function shouldSkipRepeatedGenericPrompt(
  currentSpeech: string,
  previousSpeech: string,
  generalInstruction: string
): boolean {
  if (!currentSpeech || !currentSpeech.trim()) return true;
  if (hasQuestionSpecificContent(currentSpeech)) return false;

  if (isEquivalentToGeneralInstruction(currentSpeech, generalInstruction)) {
    return true;
  }

  const normCur = normalizeSpeechCompare(currentSpeech);
  const normPrev = normalizeSpeechCompare(previousSpeech);
  if (normCur && normPrev && normCur === normPrev) {
    return true;
  }

  return false;
}

/**
 * Loại bỏ lời khen mở đầu trùng lặp (vd: "Đúng rồi!", "Chính xác!") ở đầu lời giải thích
 * khi hệ thống đã ghép sẵn lời khen ngắn gọn phía trước.
 */
export function stripDuplicateLeadPraise(explanation: string): string {
  if (!explanation) return '';
  const cleaned = explanation
    .trim()
    .replace(
      /^(?:đúng rồi|chính xác|tuyệt vời|giỏi lắm|giỏi quá|hoan hô|xuất sắc)(?:\s+bé ơi|\s+con ơi)?[!.,:]\s*/iu,
      ''
    )
    .trim();
  return cleaned || explanation.trim();
}
