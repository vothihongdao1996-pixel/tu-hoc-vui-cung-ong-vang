/**
 * Bộ xử lý văn bản toán học chuyên dụng cho hệ thống Text-to-Speech (Web Speech API)
 * Web App "Học vui cùng Ong Vàng - Tự học Toán và Tiếng Việt lớp 1"
 * 
 * Mục đích:
 * - Giữ nguyên hiển thị ký hiệu toán học trên màn hình (>, <, =, +, -, −).
 * - Chuyển đổi chính xác các ký hiệu toán học thành lời đọc tiếng Việt trước khi truyền vào SpeechSynthesisUtterance.
 * - Hỗ trợ đọc số tự nhiên trong phạm vi 0 - 100 theo chuẩn Chương trình GDPT 2018 (Kết nối tri thức).
 */

/**
 * Đọc số tự nhiên từ 0 đến 100 thành chữ tiếng Việt chuẩn cho học sinh lớp 1
 */
export function numberToVietnameseWords(n: number): string {
  if (n < 0 || n > 100 || !Number.isInteger(n)) return String(n);
  if (n === 0) return 'không';
  if (n === 100) return 'một trăm';

  const units = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];

  // Số từ 1 đến 9
  if (n < 10) {
    return units[n];
  }

  // Số từ 10 đến 19
  if (n >= 10 && n < 20) {
    if (n === 10) return 'mười';
    if (n === 15) return 'mười lăm';
    return `mười ${units[n % 10]}`;
  }

  // Số từ 20 đến 99
  const tens = Math.floor(n / 10);
  const rem = n % 10;
  const tensWord = `${units[tens]} mươi`;

  if (rem === 0) {
    return tensWord;
  }
  if (rem === 1) {
    return `${tensWord} mốt`;
  }
  if (rem === 4) {
    return `${tensWord} tư`;
  }
  if (rem === 5) {
    return `${tensWord} lăm`;
  }
  return `${tensWord} ${units[rem]}`;
}

/**
 * Viết hoa chữ cái đầu câu hoặc sau các dấu ngắt câu (. ! ?)
 */
function capitalizeSentences(text: string): string {
  return text.replace(/(^\s*|[.!?]\s+)([a-zà-ỹ])/g, (_, prefix, char) => {
    return prefix + char.toUpperCase();
  });
}

/**
 * Xử lý văn bản toán học để chuyển thành lời nói tiếng Việt tự nhiên và chính xác.
 * Áp dụng cho:
 * 1. Ký hiệu so sánh: > ("lớn hơn"), < ("bé hơn"), = ("bằng")
 * 2. Ký hiệu phép tính: + ("cộng"), - / − ("trừ"), × / * ("nhân"), ÷ / : ("chia")
 * 3. Ký hiệu sau từ "dấu": "dấu >" -> "dấu lớn hơn", "dấu <" -> "dấu bé hơn", "dấu =" -> "dấu bằng"
 * 4. Khử đọc trùng lặp: "dấu lớn hơn (>)" -> "dấu lớn hơn", "phép cộng (+)" -> "phép cộng"
 * 5. Đọc phép tính hỏi đáp: "= ?" -> "bằng mấy?"
 * 6. Đọc số tự nhiên 0-100 thành từ tiếng Việt chuẩn
 */
export function formatMathTextForSpeech(rawText: string): string {
  if (!rawText) return '';

  let text = rawText;

  // 1. Loại bỏ các biểu tượng emoji hình vẽ trước khi xử lý
  text = text.replace(/[🐝🌻🍓🥕⭐🍎🦆🛒✏️📦🎲⚽🥫📐🍉🔺🟠➡️⬆️⬇️⬅️📻💌📖❓💡▶️🔊]/g, ' ');

  // 2. Khử các trường hợp thừa hoặc lặp từ khi văn bản đã ghi cả chữ lẫn ký hiệu trong ngoặc
  // Ví dụ: "dấu lớn hơn (>)" -> "dấu lớn hơn"
  // "chọn dấu lớn hơn (>), bằng (=) hoặc bé hơn (<)" -> "chọn dấu lớn hơn, bằng hoặc bé hơn"
  text = text
    .replace(/(dấu\s+)?lớn hơn\s*\(\s*>\s*\)/gi, '$1lớn hơn')
    .replace(/(dấu\s+)?bé hơn\s*\(\s*<\s*\)/gi, '$1bé hơn')
    .replace(/(dấu\s+)?bằng\s*\(\s*=\s*\)/gi, '$1bằng')
    .replace(/(phép(\s+tính)?\s+)?cộng\s*\(\s*\+\s*\)/gi, '$1cộng')
    .replace(/(phép(\s+tính)?\s+)?trừ\s*\(\s*[-−]\s*\)/gi, '$1trừ');

  // 2b. Khử ký hiệu mũi tên "->" hoặc "→" trước khi xử lý "dấu -" và dấu ">"
  text = text.replace(/\s*(?:->|→)\s*/g, ', thành ');

  // 3. Xử lý "dấu" kèm ký hiệu toán học (kể cả có dấu ngoặc kép, ngoặc đơn hoặc dấu câu đi liền)
  // Ví dụ:
  // "Do đó ta chọn dấu >!" -> "Do đó ta chọn dấu lớn hơn!"
  // "chọn dấu >" -> "chọn dấu lớn hơn"
  // "dấu '='" -> "dấu bằng"
  text = text
    .replace(/\bdấu\s*["'“«(]?\s*>\s*["'”»)]?/gi, 'dấu lớn hơn')
    .replace(/\bdấu\s*["'“«(]?\s*<\s*["'”»)]?/gi, 'dấu bé hơn')
    .replace(/\bdấu\s*["'“«(]?\s*=\s*["'”»)]?/gi, 'dấu bằng')
    .replace(/\bdấu\s*["'“«(]?\s*\+\s*["'”»)]?/gi, 'dấu cộng')
    .replace(/\bdấu\s*["'“«(]?\s*[-−]\s*["'”»)]?/gi, 'dấu trừ');

  // 4. Xử lý phép tính hỏi đáp "= ?" hoặc "=?"
  // Ví dụ: "Thực hiện phép tính: 6 + 3 = ?" -> "Thực hiện phép tính: 6 + 3 bằng mấy?"
  text = text.replace(/=\s*\?/g, 'bằng mấy?');

  // 5. Xử lý các phép toán giữa các số hoặc biểu thức
  // Ví dụ: "35 > 28" -> "35 lớn hơn 28"
  // "35 < 42" -> "35 bé hơn 42"
  // "5 + 3 = 8" -> "5 cộng 3 bằng 8"
  // "9 − 4 = 5" -> "9 trừ 4 bằng 5"
  text = text.replace(/(\d+)\s*>\s*(\d+)/g, '$1 lớn hơn $2');
  text = text.replace(/(\d+)\s*<\s*(\d+)/g, '$1 bé hơn $2');
  text = text.replace(/(\d+)\s*=\s*(\d+)/g, '$1 bằng $2');
  text = text.replace(/(\d+)\s*\+\s*(\d+)/g, '$1 cộng $2');
  // Phép trừ: chỉ áp dụng khi dấu trừ nằm giữa hai số (không làm sai từ ghép có gạch nối như xăng-ti-mét)
  text = text.replace(/(\d+)\s*[-−]\s*(\d+)/g, '$1 trừ $2');
  // Phép nhân: "2 × 3"
  text = text.replace(/(\d+)\s*[×*]\s*(\d+)/g, '$1 nhân $2');
  // Phép chia: "10 ÷ 2" hoặc "10 : 2"
  text = text.replace(/(\d+)\s*÷\s*(\d+)/g, '$1 chia $2');
  text = text.replace(/(\d+)\s*:\s*(\d+)/g, '$1 chia $2');

  // 6. Xử lý các ký hiệu toán học đứng riêng lẻ hoặc trong danh sách lựa chọn
  // Ví dụ: "chọn dấu >, < hoặc =" -> "chọn dấu lớn hơn, bé hơn hoặc bằng"
  // "(>, <, =)" -> "(lớn hơn, bé hơn, bằng)"
  text = text.replace(/>/g, ' lớn hơn ');
  text = text.replace(/</g, ' bé hơn ');
  text = text.replace(/(?<=\s)=\s*(?=\s|[.!?]|$)/g, ' bằng ');
  text = text.replace(/\s*=\s*/g, ' bằng ');
  // Ký hiệu toán học trừ Unicode (U+2212)
  text = text.replace(/\s*−\s*/g, ' trừ ');

  // 7. Chuyển đổi số tự nhiên trong phạm vi 0 - 100 thành chữ tiếng Việt chuẩn
  // Tránh chuyển đổi các số gắn liền với dấu gạch chéo lớp học như 1/1 đến 1/26 hoặc năm như 2018
  text = text.replace(/(?<![\/\w])(\d{1,2}|100)(?![\/\w])/g, (match) => {
    const val = parseInt(match, 10);
    return numberToVietnameseWords(val);
  });

  // 8. Chuẩn hóa khoảng trắng và dấu câu
  text = text
    .replace(/\s+/g, ' ')
    .replace(/\s+([.,!?:;])/g, '$1')
    .trim();

  // 9. Viết hoa chữ cái đầu các câu cho mạch lạc
  text = capitalizeSentences(text);

  return text;
}
