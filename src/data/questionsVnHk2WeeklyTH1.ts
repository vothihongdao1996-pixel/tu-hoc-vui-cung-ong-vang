/**
 * Ngân hàng câu hỏi chuẩn hóa theo tuần (Tuần 19 – Tuần 35) – Tiếng Việt lớp 1 Học kì II
 * Bộ sách: Kết nối tri thức với cuộc sống (Tài liệu "Toan TV khoi 1.pdf", trang 11–24)
 *
 * Nhóm Mức 2 – Thông hiểu (Phần 1 — 4 trò chơi):
 * - tv-9:  Bắt lỗi chính tả (17 tuần × 10 câu = 170 câu mới)
 * - tv-10: Ghép tiếng thành từ (17 tuần × 10 câu = 170 câu mới)
 * - tv-11: Lật mảnh ghép đoán từ (17 tuần × 10 câu = 170 câu mới)
 * - tv-12: Tìm từ theo tranh (17 tuần × 10 câu = 170 câu mới)
 */

import { GhepTuQuestion } from './questions';
import { SpellingQuestion } from './questionsAll';

export type WeeklyHk2SpellingQuestion = SpellingQuestion & { week: number; semester: 'hk2' };
export type WeeklyHk2GhepTuQuestion = GhepTuQuestion & { week: number; semester: 'hk2' };
export type WeeklyHk2PuzzleWordQuestion = {
  id: string;
  week: number;
  semester: 'hk2';
  imageEmoji: string;
  clue: string;
  correctAnswer: string;
  options: string[];
  prompt: string;
  hint: string;
};
export type WeeklyHk2PictureWordQuestion = {
  id: string;
  week: number;
  semester: 'hk2';
  imageEmoji: string;
  correctAnswer: string;
  options: string[];
  prompt: string;
  hint: string;
};

function rotateOptions(options: string[], seed: number): string[] {
  const n = options.length;
  if (n <= 1) return [...options];
  const shift = ((seed % n) + n) % n;
  return [...options.slice(shift), ...options.slice(0, shift)];
}

const RULE_CHTR = 'Phân biệt âm đầu ch và tr: phát âm tr uốn lưỡi, ch đọc nhẹ thẳng lưỡi. Bé đọc chậm và nhớ mặt chữ đúng của từ nhé!';
const RULE_SX = 'Phân biệt âm đầu s và x: phát âm s uốn lưỡi, x đọc nhẹ thẳng lưỡi. Bé nhớ nghĩa của từ để chọn đúng âm đầu nhé!';
const RULE_LN = 'Phân biệt âm đầu l và n: phát âm l uốn đầu lưỡi chạm lợi trên, n đọc nhẹ qua mũi nhé!';
const RULE_DRGI = 'Phân biệt âm đầu d, r và gi: âm r uốn lưỡi rõ ràng, âm d và gi đọc nhẹ hơn. Bé nhớ mặt chữ chuẩn nhé!';
const RULE_CK_G = 'Quy tắc chính tả: k, gh, ngh đi với e, ê, i; còn c, g, ng đi với các nguyên âm còn lại nhé!';

// =========================================================================
// 1. TV-9: BẮT LỖI CHÍNH TẢ (TUẦN 19 – TUẦN 35: 170 CÂU)
// [week, wrongWord, correctWord, distractors, prompt, ruleType]
// =========================================================================
type RuleType = 'chtr' | 'sx' | 'ln' | 'drgi' | 'ckg';
type Tv9Seed = [number, string, string, string[], string, RuleType];

function getRuleText(r: RuleType): string {
  switch (r) {
    case 'chtr': return RULE_CHTR;
    case 'sx': return RULE_SX;
    case 'ln': return RULE_LN;
    case 'drgi': return RULE_DRGI;
    case 'ckg': return RULE_CK_G;
  }
}

const TV9_HK2_SEEDS: Tv9Seed[] = [
  // Tuần 19: Tôi là học sinh lớp 1, Đôi tai xấu xí, Bạn của gió
  [19, 'nớp một', 'lớp một', ['nớp một', 'lốp một'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt l/n):', 'ln'],
  [19, 'sấu xí', 'xấu xí', ['sấu xí', 'xấu sí'], 'Chọn từ viết ĐÚNG CHÍNH TẢ trong bài Đôi tai ...:', 'sx'],
  [19, 'học xinh', 'học sinh', ['học xinh', 'học sính'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt s/x):', 'sx'],
  [19, 'trú thỏ', 'chú thỏ', ['trú thỏ', 'chú thọ'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt ch/tr):', 'chtr'],
  [19, 'cơn dó', 'cơn gió', ['cơn dó', 'cơn ró'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt d/r/gi):', 'drgi'],
  [19, 'chò chơi', 'trò chơi', ['chò chơi', 'trò trơi'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt ch/tr):', 'chtr'],
  [19, 'nghe nời', 'nghe lời', ['nghe nời', 'ge lời'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt l/n):', 'ln'],
  [19, 'kái cặp', 'cái cặp', ['kái cặp', 'cái kặp'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (quy tắc c/k):', 'ckg'],
  [19, 'ghế ngối', 'ghế ngồi', ['gế ngồi', 'nghế ngồi'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (quy tắc g/gh):', 'ckg'],
  [19, 'bạn nớp', 'bạn lớp', ['bạn nớp', 'bạn lốp'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt l/n):', 'ln'],

  // Tuần 20: Giải thưởng tình bạn, Sinh nhật của voi con, Ôn tập
  [20, 'xinh nhật', 'sinh nhật', ['xinh nhật', 'sinh nhặt'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt s/x):', 'sx'],
  [20, 'dải thưởng', 'giải thưởng', ['dải thưởng', 'rải thưởng'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt d/r/gi):', 'drgi'],
  [20, 'chia xẻ', 'chia sẻ', ['chia xẻ', 'tria sẻ'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt s/x):', 'sx'],
  [20, 'bánh cem', 'bánh kem', ['bánh cem', 'bánh khem'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (quy tắc c/k):', 'ckg'],
  [20, 'trúc mừng', 'chúc mừng', ['trúc mừng', 'chúc mứng'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt ch/tr):', 'chtr'],
  [20, 'ngọn lến', 'ngọn nến', ['ngọn lến', 'ngọn nện'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt l/n):', 'ln'],
  [20, 'dúp bạn', 'giúp bạn', ['dúp bạn', 'rúp bạn'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt d/r/gi):', 'drgi'],
  [20, 'xôi nổi', 'sôi nổi', ['xôi nổi', 'sôi lổi'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt s/x):', 'sx'],
  [20, 'chanh giành', 'tranh giành', ['chanh giành', 'tranh dành'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt ch/tr):', 'chtr'],
  [20, 'niềm vui', 'niềm vui', ['liềm vui', 'niếm vui'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt l/n):', 'ln'],

  // Tuần 21: Nụ hôn trên bàn tay, Làm anh, Cả nhà đi chơi núi
  [21, 'lụ hôn', 'nụ hôn', ['lụ hôn', 'nụ hòn'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt l/n):', 'ln'],
  [21, 'nàm anh', 'làm anh', ['nàm anh', 'lám anh'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt l/n):', 'ln'],
  [21, 'ngọn lúi', 'ngọn núi', ['ngọn lúi', 'ngọn nùi'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt l/n):', 'ln'],
  [21, 'xườn núi', 'sườn núi', ['xườn núi', 'sườn lúi'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt s/x):', 'sx'],
  [21, 'trơi núi', 'chơi núi', ['trơi núi', 'chơi lúi'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt ch/tr):', 'chtr'],
  [21, 'rắt tay', 'dắt tay', ['rắt tay', 'giắt tay'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt d/r/gi):', 'drgi'],
  [21, 'neo núi', 'leo núi', ['neo núi', 'leo lúi'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt l/n):', 'ln'],
  [21, 'xả dác', 'xả rác', ['sả rác', 'xả dác'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt s/x và d/r):', 'drgi'],
  [21, 'trên bàn tay', 'trên bàn tay', ['chên bàn tay', 'trên bàn tai'], 'Chọn cụm từ viết ĐÚNG CHÍNH TẢ (phân biệt ch/tr):', 'chtr'],
  [21, 'gìn rữ', 'gìn giữ', ['gìn dữ', 'rìn giữ'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt d/r/gi):', 'drgi'],

  // Tuần 22: Quạt cho bà ngủ, Bữa cơm gia đình, Ngôi nhà
  [22, 'xum vầy', 'sum vầy', ['xum vầy', 'sum vây'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt s/x):', 'sx'],
  [22, 'lấu cơm', 'nấu cơm', ['lấu cơm', 'nâu cơm'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt l/n):', 'ln'],
  [22, 'trăm sóc', 'chăm sóc', ['trăm sóc', 'chăm xóc'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt ch/tr và s/x):', 'chtr'],
  [22, 'giọn bàn', 'dọn bàn', ['giọn bàn', 'rọn bàn'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt d/r/gi):', 'drgi'],
  [22, 'trông nhà', 'trông nhà', ['chông nhà', 'trồng nhà'], 'Chọn từ viết ĐÚNG CHÍNH TẢ chỉ việc giữ gìn ngôi nhà:', 'chtr'],
  [22, 'xắp xếp', 'sắp xếp', ['xắp xếp', 'sắp sếp'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt s/x):', 'sx'],
  [22, 'chiếc dường', 'chiếc giường', ['chiếc dường', 'chiếc rường'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt d/r/gi):', 'drgi'],
  [22, 'cái trổi', 'cái chổi', ['cái trổi', 'cái chỗi'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt ch/tr):', 'chtr'],
  [22, 'ngoi nhà', 'ngôi nhà', ['ngôi nhả', 'nghôi nhà'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (quy tắc ng/ngh):', 'ckg'],
  [22, 'lời ru', 'lời ru', ['nời ru', 'lời du'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt l/n và d/r):', 'drgi'],

  // Tuần 23: Tôi đi học, Đi học, Hoa yêu thương
  [23, 'cô dáo', 'cô giáo', ['cô dáo', 'cô ráo'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt d/r/gi):', 'drgi'],
  [23, 'mái chường', 'mái trường', ['mái chường', 'mái trương'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt ch/tr):', 'chtr'],
  [23, 'quyển xách', 'quyển sách', ['quyển xách', 'quyền sách'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt s/x):', 'sx'],
  [23, 'bút trì', 'bút chì', ['bút trì', 'bút chỉ'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt ch/tr):', 'chtr'],
  [23, 'đến nớp', 'đến lớp', ['đến nớp', 'đền lớp'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt l/n):', 'ln'],
  [23, 'chậu kây', 'chậu cây', ['chậu kây', 'trậu cây'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (quy tắc c/k):', 'ckg'],
  [23, 'sanh tốt', 'xanh tốt', ['sanh tốt', 'xanh tót'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt s/x):', 'sx'],
  [23, 'chồng hoa', 'trồng hoa', ['chồng hoa', 'trống hoa'], 'Chọn từ viết ĐÚNG CHÍNH TẢ chỉ việc vun cây hoa:', 'chtr'],
  [23, 'rạy học', 'dạy học', ['rạy học', 'giạy học'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt d/r/gi):', 'drgi'],
  [23, 'lắng sớm', 'nắng sớm', ['lắng sớm', 'nắng xớm'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt l/n và s/x):', 'ln'],

  // Tuần 24: Cây bàng và lớp học, Bác trống trường, Giờ ra chơi
  [24, 'chống trường', 'trống trường', ['chống trường', 'trống chường'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt ch/tr):', 'chtr'],
  [24, 'xân trường', 'sân trường', ['xân trường', 'sân chường'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt s/x):', 'sx'],
  [24, 'da chơi', 'ra chơi', ['da chơi', 'gia chơi'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt d/r/gi):', 'drgi'],
  [24, 'nhảy giây', 'nhảy dây', ['nhảy giây', 'nhảy rây'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt d/r/gi):', 'drgi'],
  [24, 'tán ná', 'tán lá', ['tán ná', 'tàn lá'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt l/n):', 'ln'],
  [24, 'xạch đẹp', 'sạch đẹp', ['xạch đẹp', 'sách đẹp'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt s/x):', 'sx'],
  [24, 'giờ da chơi', 'giờ ra chơi', ['dờ ra chơi', 'giờ da chơi'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt d/r/gi):', 'drgi'],
  [24, 'xô đẩy', 'xô đẩy', ['sô đẩy', 'xô đẫy'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt s/x):', 'sx'],
  [24, 'chạy đùa', 'chạy đùa', ['trạy đùa', 'chạy đua'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt ch/tr):', 'chtr'],
  [24, 'bóng mát', 'cành bàng', ['kành bàng', 'cành bảng'], 'Chọn từ viết ĐÚNG CHÍNH TẢ chỉ cành của cây bàng:', 'ckg'],

  // Tuần 25: Rửa tay trước khi ăn, Lời chào, Khi mẹ vắng nhà
  [25, 'dửa tay', 'rửa tay', ['dửa tay', 'giửa tay'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt d/r/gi):', 'drgi'],
  [25, 'sà phòng', 'xà phòng', ['sà phòng', 'xả phòng'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt s/x):', 'sx'],
  [25, 'nời chào', 'lời chào', ['nời chào', 'lời trào'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt l/n và ch/tr):', 'ln'],
  [25, 'nễ phép', 'lễ phép', ['nễ phép', 'lẽ phép'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt l/n):', 'ln'],
  [25, 'xạch sẽ', 'sạch sẽ', ['xạch sẽ', 'sạch xẽ'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt s/x):', 'sx'],
  [25, 'người nạ', 'người lạ', ['người nạ', 'người lá'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt l/n):', 'ln'],
  [25, 'chước khi ăn', 'trước khi ăn', ['chước khi ăn', 'trước ci ăn'], 'Chọn cụm từ viết ĐÚNG CHÍNH TẢ (phân biệt ch/tr):', 'chtr'],
  [25, 'vâng nời', 'vâng lời', ['vâng nời', 'vâng lợi'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt l/n):', 'ln'],
  [25, 'lước sạch', 'nước sạch', ['lước sạch', 'nước xạch'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt l/n và s/x):', 'ln'],
  [25, 'đóng kửa', 'đóng cửa', ['đóng kửa', 'đóng cữa'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (quy tắc c/k):', 'ckg'],

  // Tuần 26: Nếu không may bị lạc, Đèn giao thông, Ôn tập
  [26, 'bị nạc', 'bị lạc', ['bị nạc', 'bí lạc'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt l/n):', 'ln'],
  [26, 'dao thông', 'giao thông', ['dao thông', 'rao thông'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt d/r/gi):', 'drgi'],
  [26, 'đèn sanh', 'đèn xanh', ['đèn sanh', 'đến xanh'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt s/x):', 'sx'],
  [26, 'rừng lại', 'dừng lại', ['rừng lại', 'giừng lại'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt d/r/gi):', 'drgi'],
  [26, 'đi trậm', 'đi chậm', ['đi trậm', 'đi chầm'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt ch/tr):', 'chtr'],
  [26, 'xe kộ', 'xe cộ', ['se cộ', 'xe kộ'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt s/x và c/k):', 'sx'],
  [26, 'vạch kẽ', 'vạch kẻ', ['vạch cẻ', 'vạch kẽ'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (quy tắc c/k):', 'ckg'],
  [26, 'người nớn', 'người lớn', ['người nớn', 'người lờn'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt l/n):', 'ln'],
  [26, 'chật tự', 'trật tự', ['chật tự', 'trật tứ'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt ch/tr):', 'chtr'],
  [26, 'số điện thoại', 'số điện thoại', ['xố điện thoại', 'sổ điện thoại'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt s/x):', 'sx'],

  // Tuần 27: Kiến và chim bồ câu, Câu chuyện của rễ, Câu hỏi của sói
  [27, 'con ciến', 'con kiến', ['con ciến', 'con kiền'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (quy tắc c/k):', 'ckg'],
  [27, 'dễ cây', 'rễ cây', ['dễ cây', 'giễ cây'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt d/r/gi):', 'drgi'],
  [27, 'con xói', 'con sói', ['con xói', 'con sòi'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt s/x):', 'sx'],
  [27, 'con xóc', 'con sóc', ['con xóc', 'con sọc'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt s/x):', 'sx'],
  [27, 'triếc lá', 'chiếc lá', ['triếc lá', 'chiếc ná'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt ch/tr và l/n):', 'chtr'],
  [27, 'dúp đỡ', 'giúp đỡ', ['dúp đỡ', 'rúp đỡ'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt d/r/gi):', 'drgi'],
  [27, 'câu truyện', 'câu chuyện', ['câu truyện', 'câu chuyền'], 'Chọn từ viết ĐÚNG CHÍNH TẢ trong tên bài Câu ... của rễ:', 'chtr'],
  [27, 'trim bồ câu', 'chim bồ câu', ['trim bồ câu', 'chim bố câu'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt ch/tr):', 'chtr'],
  [27, 'lòng đất', 'lòng đất', ['nòng đất', 'lòng đấc'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt l/n):', 'ln'],
  [27, 'xinh sống', 'sinh sống', ['xinh sống', 'sinh xống'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt s/x):', 'sx'],

  // Tuần 28: Chú bé chăn cừu, Tiếng vọng của núi
  [28, 'trăn cừu', 'chăn cừu', ['trăn cừu', 'chăn cứu'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt ch/tr):', 'chtr'],
  [28, 'chung thực', 'trung thực', ['chung thực', 'trung thức'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt ch/tr):', 'chtr'],
  [28, 'nói rối', 'nói dối', ['nói rối', 'nói giối'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt d/r/gi):', 'drgi'],
  [28, 'vách lúi', 'vách núi', ['vách lúi', 'vạch núi'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt l/n):', 'ln'],
  [28, 'nời hay', 'lời hay', ['nời hay', 'lời hai'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt l/n):', 'ln'],
  [28, 'xuy nghĩ', 'suy nghĩ', ['xuy nghĩ', 'suy ngĩ'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt s/x và ng/ngh):', 'sx'],
  [28, 'chú bé', 'chú bé', ['trú bé', 'chủ bé'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt ch/tr):', 'chtr'],
  [28, 'dọng nói', 'giọng nói', ['dọng nói', 'rọng nói'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt d/r/gi):', 'drgi'],
  [28, 'sườn đồi', 'sườn đồi', ['xườn đồi', 'sườn đổi'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt s/x):', 'sx'],
  [28, 'làm việc tốt', 'làm việc tốt', ['nàm việc tốt', 'làm việc tót'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt l/n):', 'ln'],

  // Tuần 29: Loài chim của biển cả, Bảy sắc cầu vồng, Chúa tể rừng xanh
  [29, 'bảy xắc', 'bảy sắc', ['bảy xắc', 'bẫy sắc'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt s/x):', 'sx'],
  [29, 'dừng xanh', 'rừng xanh', ['dừng xanh', 'rừng sanh'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt d/r và s/x):', 'drgi'],
  [29, 'trúa tể', 'chúa tể', ['trúa tể', 'chúa tễ'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt ch/tr):', 'chtr'],
  [29, 'xóng biển', 'sóng biển', ['xóng biển', 'sóng biến'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt s/x):', 'sx'],
  [29, 'bầu chời', 'bầu trời', ['bầu chời', 'bầu trơi'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt ch/tr):', 'chtr'],
  [29, 'noài chim', 'loài chim', ['noài chim', 'loài trim'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt l/n và ch/tr):', 'ln'],
  [29, 'sải cánh', 'sải cánh', ['xải cánh', 'sải cành'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt s/x):', 'sx'],
  [29, 'dực rỡ', 'rực rỡ', ['dực rỡ', 'giực rỡ'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt d/r/gi):', 'drgi'],
  [29, 'cơn mưa dào', 'cơn mưa rào', ['cơn mưa dào', 'cơn mưa giàu'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt d/r/gi):', 'drgi'],
  [29, 'lông vằn', 'lông vằn', ['nông vằn', 'lồng vằn'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt l/n):', 'ln'],

  // Tuần 30: Cuộc thi tài năng rừng xanh, Cây liễu dẻo dai
  [30, 'cây niễu', 'cây liễu', ['cây niễu', 'cây liểu'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt l/n):', 'ln'],
  [30, 'rẻo dai', 'dẻo dai', ['rẻo dai', 'giẻo dai'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt d/r/gi):', 'drgi'],
  [30, 'tài lăng', 'tài năng', ['tài lăng', 'tái năng'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt l/n):', 'ln'],
  [30, 'xóc nâu', 'sóc nâu', ['xóc nâu', 'sóc lâu'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt s/x và l/n):', 'sx'],
  [30, 'tranh tài', 'tranh tài', ['chanh tài', 'tranh tái'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt ch/tr):', 'chtr'],
  [30, 'dó mạnh', 'gió mạnh', ['dó mạnh', 'ró mạnh'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt d/r/gi):', 'drgi'],
  [30, 'neo trèo', 'leo trèo', ['neo trèo', 'leo chèo'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt l/n và ch/tr):', 'ln'],
  [30, 'rung rinh', 'rung rinh', ['dung dinh', 'giung rinh'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt d/r/gi):', 'drgi'],
  [30, 'xòe đuôi', 'xòe đuôi', ['sòe đuôi', 'xỏe đuôi'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt s/x):', 'sx'],
  [30, 'chống chọi', 'chống chọi', ['trống trọi', 'chống trọi'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt ch/tr):', 'chtr'],

  // Tuần 31: Tia nắng đi đâu, Trong giấc mơ buổi sáng, Ngày mới bắt đầu, Hỏi mẹ
  [31, 'tia lắng', 'tia nắng', ['tia lắng', 'tía nắng'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt l/n):', 'ln'],
  [31, 'dấc mơ', 'giấc mơ', ['dấc mơ', 'rấc mơ'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt d/r/gi):', 'drgi'],
  [31, 'buổi xáng', 'buổi sáng', ['buổi xáng', 'buỗi sáng'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt s/x):', 'sx'],
  [31, 'rậy sớm', 'dậy sớm', ['rậy sớm', 'dậy xớm'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt d/r và s/x):', 'drgi'],
  [31, 'giọt xương', 'giọt sương', ['giọt xương', 'dọt sương'], 'Chọn từ viết ĐÚNG CHÍNH TẢ chỉ giọt nước đọng trên lá sớm mai:', 'sx'],
  [31, 'mặt chời', 'mặt trời', ['mặt chời', 'mắt trời'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt ch/tr):', 'chtr'],
  [31, 'gà chống', 'gà trống', ['gà chống', 'gà trồng'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt ch/tr):', 'chtr'],
  [31, 'xớm mai', 'sớm mai', ['xớm mai', 'sờm mai'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt s/x):', 'sx'],
  [31, 'lấp lánh', 'lấp lánh', ['nấp nánh', 'lấp nánh'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt l/n):', 'ln'],
  [31, 'rạng rỡ', 'rạng rỡ', ['dạng rỡ', 'giạng rỡ'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt d/r/gi):', 'drgi'],

  // Tuần 32: Những cánh cò, Buổi trưa hè, Hoa phượng
  [32, 'chưa hè', 'trưa hè', ['chưa hè', 'trưa hé'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt ch/tr):', 'chtr'],
  [32, 'đồng núa', 'đồng lúa', ['đồng núa', 'đồng lùa'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt l/n):', 'ln'],
  [32, 'ao xen', 'ao sen', ['ao xen', 'ao sên'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt s/x):', 'sx'],
  [32, 'đỏ dực', 'đỏ rực', ['đỏ dực', 'đỏ giực'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt d/r/gi):', 'drgi'],
  [32, 'lắng gắt', 'nắng gắt', ['lắng gắt', 'nắng gặt'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt l/n):', 'ln'],
  [32, 'chắng muốt', 'trắng muốt', ['chắng muốt', 'trằng muốt'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt ch/tr):', 'chtr'],
  [32, 've sầu', 've sầu', ['ve xầu', 've sâu'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt s/x):', 'sx'],
  [32, 'dâm ran', 'râm ran', ['dâm ran', 'giâm ran'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt d/r/gi):', 'drgi'],
  [32, 'ngỉ hè', 'nghỉ hè', ['ngỉ hè', 'nghĩ hè'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (quy tắc ng/ngh):', 'ckg'],
  [32, 'chao lượn', 'chao lượn', ['trao lượn', 'chao nượn'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt ch/tr và l/n):', 'chtr'],

  // Tuần 33: Cậu bé thông minh, Lính cứu hỏa, Lớn lên bạn làm gì?
  [33, 'bác xĩ', 'bác sĩ', ['bác xĩ', 'bác sỉ'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt s/x):', 'sx'],
  [33, 'ngọn nửa', 'ngọn lửa', ['ngọn nửa', 'ngọn lữa'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt l/n):', 'ln'],
  [33, 'rũng cảm', 'dũng cảm', ['rũng cảm', 'giũng cảm'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt d/r/gi):', 'drgi'],
  [33, 'nớn lên', 'lớn lên', ['nớn lên', 'lớn nên'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt l/n):', 'ln'],
  [33, 'ngề nghiệp', 'nghề nghiệp', ['ngề nghiệp', 'nghề nhiếp'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (quy tắc ng/ngh):', 'ckg'],
  [33, 'cĩ sư', 'kĩ sư', ['cĩ sư', 'kĩ xư'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (quy tắc c/k và s/x):', 'ckg'],
  [33, 'chữa trái', 'chữa cháy', ['chữa trái', 'trữa cháy'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt ch/tr):', 'chtr'],
  [33, 'xây dựng', 'xây dựng', ['sây dựng', 'xây rựng'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt s/x và d/r):', 'sx'],
  [33, 'sáng ciến', 'sáng kiến', ['sáng ciến', 'xáng kiến'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (quy tắc c/k và s/x):', 'ckg'],
  [33, 'trí tuệ', 'trí tuệ', ['chí tuệ', 'trì tuệ'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt ch/tr):', 'chtr'],

  // Tuần 34: Ruộng bậc thang ở Sa Pa, Nhớ ơn, Du lịch biển Việt Nam
  [34, 'ruộng', 'ruộng bậc thang', ['duộng bậc thang', 'giuộng bậc thang'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt d/r/gi):', 'drgi'],
  [34, 'ru lịch', 'du lịch', ['ru lịch', 'du nịch'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt d/r và l/n):', 'drgi'],
  [34, 'cát chắng', 'cát trắng', ['cát chắng', 'cát trằng'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt ch/tr):', 'chtr'],
  [34, 'núa chín', 'lúa chín', ['núa chín', 'lúa trín'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt l/n và ch/tr):', 'ln'],
  [34, 'nịch sử', 'lịch sử', ['nịch sử', 'lịch xử'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt l/n và s/x):', 'ln'],
  [34, 'xanh biếc', 'xanh biếc', ['sanh biếc', 'xanh biết'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt s/x):', 'sx'],
  [34, 'trong sanh', 'trong xanh', ['chong xanh', 'trong sanh'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt ch/tr và s/x):', 'chtr'],
  [34, 'dòng xông', 'dòng sông', ['ròng sông', 'dòng xông'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt d/r và s/x):', 'drgi'],
  [34, 'biển xanh', 'biển xanh', ['biển sanh', 'biến xanh'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt s/x):', 'sx'],
  [34, 'lòng biết ơn', 'lòng biết ơn', ['nòng biết ơn', 'lòng biệt ơn'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt l/n):', 'ln'],

  // Tuần 35: Ôn tập tổng hợp cuối năm (8 chủ điểm HK II)
  [35, 'trăm chỉ', 'chăm chỉ', ['trăm chỉ', 'chăm chị'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt ch/tr):', 'chtr'],
  [35, 'xáng tạo', 'sáng tạo', ['xáng tạo', 'sáng táo'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt s/x):', 'sx'],
  [35, 'lỗ lực', 'nỗ lực', ['lỗ lực', 'nỗ nực'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt l/n):', 'ln'],
  [35, 'dữ gìn', 'giữ gìn', ['dữ gìn', 'rữ gìn'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt d/r/gi):', 'drgi'],
  [35, 'chuyền thống', 'truyền thống', ['chuyền thống', 'truyền thông'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt ch/tr):', 'chtr'],
  [35, 'sa xôi', 'xa xôi', ['sa xôi', 'xa sôi'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt s/x):', 'sx'],
  [35, 'dừng núi', 'rừng núi', ['dừng núi', 'rừng lúi'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt d/r và l/n):', 'drgi'],
  [35, 'kiên chì', 'kiên trì', ['ciên trì', 'kiên chì'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (quy tắc c/k và ch/tr):', 'chtr'],
  [35, 'ghi nhớ', 'ghi nhớ', ['gi nhớ', 'ghi nhờ'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (quy tắc g/gh):', 'ckg'],
  [35, 'nắng đẹp', 'nắng đẹp', ['lắng đẹp', 'nằng đẹp'], 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt l/n):', 'ln'],
];

export const TV9_WEEKLY_HK2: WeeklyHk2SpellingQuestion[] = TV9_HK2_SEEDS.map(
  ([week, wrongWord, correctWord, wrongOpts, prompt, ruleType], idx) => {
    const rule = getRuleText(ruleType);
    const uniqueWrong = wrongOpts.filter((o) => o !== correctWord);
    return {
      id: `sp-hk2-w${week}-${(idx % 10) + 1}`,
      week,
      semester: 'hk2',
      wrongWord,
      correctWord,
      options: rotateOptions([correctWord, ...uniqueWrong], idx + week),
      prompt,
      hint: rule,
      ruleExplanation: rule,
    };
  }
);

// =========================================================================
// 2. TV-10: GHÉP TIẾNG THÀNH TỪ (TUẦN 19 – TUẦN 35: 170 CÂU)
// [week, emoji, labelDescription, correctWord, scrambledSyllables, distractors(3), safeHint]
// =========================================================================
type Tv10Seed = [number, string, string, string, string[], [string, string, string], string];

const TV10_HK2_SEEDS: Tv10Seed[] = [
  // Tuần 19: Tôi và các bạn (Bài 1–3)
  [19, '🎒', 'Học sinh đeo trên vai đến trường', 'cặp sách', ['sách', 'cặp'], ['bút chì', 'quyển vở', 'bảng con'], 'Tiếng chỉ chiếc túi đứng trước, tiếng chỉ vật bên trong đứng sau nhé!'],
  [19, '🐇', 'Bạn vật có đôi tai dài rất thính', 'con thỏ', ['thỏ', 'con'], ['con mèo', 'con chó', 'con sóc'], 'Tiếng "con" đứng trước tên loài vật nhé!'],
  [19, '✈️', 'Phương tiện bay cao cùng làn gió', 'máy bay', ['bay', 'máy'], ['tàu hỏa', 'xe đạp', 'thuyền buồm'], 'Tiếng chỉ động cơ đứng trước, tiếng chỉ hoạt động trên không đứng sau!'],
  [19, '🌬️', 'Làn không khí thổi mát rượi', 'cơn gió', ['gió', 'cơn'], ['hạt mưa', 'tia nắng', 'đám mây'], 'Tiếng "cơn" đứng trước để chỉ làn gió thổi nhé!'],
  [19, '🪁', 'Đồ chơi bay bổng giữa trời xanh', 'cánh diều', ['diều', 'cánh'], ['quả bóng', 'chong chóng', 'bóng bay'], 'Tiếng "cánh" đứng trước tên món đồ chơi bay trên trời!'],
  [19, '👦', 'Người nhỏ tuổi đi học ở trường', 'học sinh', ['sinh', 'học'], ['cô giáo', 'bạn bè', 'thầy giáo'], 'Tiếng chỉ hoạt động học tập đứng trước nhé!'],
  [19, '👂', 'Bộ phận giúp bạn thỏ nghe rất rõ', 'đôi tai', ['tai', 'đôi'], ['đôi mắt', 'bàn tay', 'đôi chân'], 'Tiếng chỉ số lượng hai chiếc đứng trước nhé!'],
  [19, '📘', 'Dùng để ghi chép bài hằng ngày', 'quyển vở', ['vở', 'quyển'], ['bút chì', 'thước kẻ', 'cục tẩy'], 'Tiếng chỉ đơn vị cuốn sách vở đứng trước nhé!'],
  [19, '✏️', 'Dùng để viết nét chữ đầu tiên', 'bút chì', ['chì', 'bút'], ['thước kẻ', 'hộp màu', 'quyển sách'], 'Tiếng chỉ loại đồ dùng viết đứng trước nhé!'],
  [19, '🏫', 'Phòng bé ngồi nghe cô giảng bài', 'lớp học', ['học', 'lớp'], ['sân chơi', 'thư viện', 'ngôi nhà'], 'Tiếng chỉ đơn vị tập thể đứng trước, tiếng chỉ hoạt động đứng sau!'],

  // Tuần 20: Giải thưởng tình bạn, Sinh nhật của voi con
  [20, '🐘', 'Bạn nhỏ to khỏe có chiếc vòi dài', 'voi con', ['con', 'voi'], ['gấu con', 'thỏ con', 'mèo con'], 'Tên loài vật đứng trước, tiếng chỉ tuổi nhỏ đứng sau!'],
  [20, '🎂', 'Món bánh thơm ngọt có cắm nến', 'bánh kem', ['kem', 'bánh'], ['hộp quà', 'bóng bay', 'ngọn nến'], 'Tiếng chỉ món ăn đứng trước, tiếng chỉ lớp phủ ngọt đứng sau!'],
  [20, '🎁', 'Món đồ bọc giấy đẹp tặng bạn', 'món quà', ['quà', 'món'], ['bài hát', 'trò chơi', 'chiếc mũ'], 'Tiếng "món" đứng trước nhé!'],
  [20, '🏆', 'Phần thưởng vinh danh sự gắn bó', 'giải thưởng', ['thưởng', 'giải'], ['niềm vui', 'tình bạn', 'bài học'], 'Tiếng "giải" đứng trước nhé!'],
  [20, '🤝', 'Sự gắn bó thân thiết giữa các bạn', 'tình bạn', ['bạn', 'tình'], ['gia đình', 'mái trường', 'quê hương'], 'Tiếng chỉ tình cảm đứng trước, tiếng chỉ người cùng chơi đứng sau!'],
  [20, '🎈', 'Vật tròn bay nhẹ trang trí tiệc', 'bóng bay', ['bay', 'bóng'], ['quả cầu', 'cánh diều', 'hoa giấy'], 'Tiếng chỉ vật tròn đứng trước, tiếng chỉ chuyển động đứng sau!'],
  [20, '🕯️', 'Thắp sáng trên bánh mừng tuổi mới', 'ngọn nến', ['nến', 'ngọn'], ['tia nắng', 'bóng đèn', 'ngôi sao'], 'Tiếng "ngọn" đứng trước nhé!'],
  [20, '🎉', 'Ngày kỉ niệm tuổi mới của bạn', 'sinh nhật', ['nhật', 'sinh'], ['lễ hội', 'tết đến', 'khai giảng'], 'Tiếng "sinh" đứng trước nhé!'],
  [20, '🎵', 'Giai điệu vui các bạn cùng hát', 'bài hát', ['hát', 'bài'], ['câu chuyện', 'bức tranh', 'bài thơ'], 'Tiếng "bài" đứng trước nhé!'],
  [20, '😊', 'Cảm giác hân hoan khi chia sẻ', 'niềm vui', ['vui', 'niềm'], ['lời chào', 'ước mơ', 'nụ cười'], 'Tiếng "niềm" đứng trước nhé!'],

  // Tuần 21: Nụ hôn trên bàn tay, Làm anh, Cả nhà đi chơi núi
  [21, '😘', 'Cử chỉ trìu mến mẹ trao cho con', 'nụ hôn', ['hôn', 'nụ'], ['nụ cười', 'lời chào', 'bàn tay'], 'Tiếng "nụ" đứng trước nhé!'],
  [21, '🖐️', 'Có năm ngón xinh nắm tay mẹ', 'bàn tay', ['tay', 'bàn'], ['đôi mắt', 'bàn chân', 'đôi tai'], 'Tiếng "bàn" đứng trước nhé!'],
  [21, '⛰️', 'Địa hình cao hùng vĩ cả nhà tới thăm', 'ngọn núi', ['núi', 'ngọn'], ['dòng sông', 'bãi biển', 'cánh đồng'], 'Tiếng "ngọn" đứng trước nhé!'],
  [21, '👨‍👩‍👧‍👦', 'Tất cả người thân đi dã ngoại cùng nhau', 'cả nhà', ['nhà', 'cả'], ['bạn bè', 'thầy cô', 'lớp học'], 'Tiếng "cả" đứng trước nhé!'],
  [21, '👶', 'Người nhỏ tuổi được anh nhường đồ chơi', 'em bé', ['bé', 'em'], ['anh trai', 'chị gái', 'bạn nhỏ'], 'Tiếng chỉ vai vế trong gia đình đứng trước nhé!'],
  [21, '🥾', 'Đồ đi ở chân khi leo đồi dốc', 'đôi giày', ['giày', 'đôi'], ['chiếc mũ', 'cái áo', 'cái ô'], 'Tiếng chỉ hai chiếc giống nhau đứng trước nhé!'],
  [21, '🌲', 'Loài cây xanh trên sườn đồi cao', 'cây thông', ['thông', 'cây'], ['hoa sen', 'cây lúa', 'cây bàng'], 'Tiếng "cây" đứng trước tên loài cây nhé!'],
  [21, '📷', 'Dụng cụ chụp ảnh lưu giữ kỉ niệm', 'máy ảnh', ['ảnh', 'máy'], ['đồng hồ', 'điện thoại', 'cái quạt'], 'Tiếng "máy" đứng trước nhé!'],
  [21, '🧢', 'Đội trên đầu che nắng khi đi chơi', 'chiếc mũ', ['mũ', 'chiếc'], ['đôi dép', 'cặp sách', 'khăn quàng'], 'Tiếng "chiếc" đứng trước nhé!'],
  [21, '🧗', 'Hoạt động đi lên dốc cao cùng bố mẹ', 'leo núi', ['núi', 'leo'], ['bơi lội', 'đạp xe', 'nhảy dây'], 'Tiếng chỉ hoạt động đứng trước địa điểm nhé!'],

  // Tuần 22: Quạt cho bà ngủ, Bữa cơm gia đình, Ngôi nhà
  [22, '🏠', 'Mái ấm thân thương của mọi người', 'ngôi nhà', ['nhà', 'ngôi'], ['mái trường', 'công viên', 'nhà ga'], 'Tiếng "ngôi" đứng trước nhé!'],
  [22, '🍚', 'Món ăn sum vầy mỗi ngày của gia đình', 'bữa cơm', ['cơm', 'bữa'], ['ấm trà', 'nồi canh', 'quả táo'], 'Tiếng "bữa" đứng trước nhé!'],
  [22, '👵', 'Người lớn tuổi được cháu quạt cho ngủ', 'bà nội', ['nội', 'bà'], ['cô giáo', 'chị gái', 'em bé'], 'Tiếng chỉ người thân đứng trước nhé!'],
  [22, '🍲', 'Món ăn nóng hổi đặt giữa mâm cơm', 'nồi canh', ['canh', 'nồi'], ['đôi đũa', 'cái bát', 'ấm trà'], 'Tiếng chỉ đồ đựng đứng trước tên món ăn nhé!'],
  [22, '🥢', 'Dùng để gắp thức ăn trong bữa cơm', 'đôi đũa', ['đũa', 'đôi'], ['cái thìa', 'cái bát', 'chiếc đĩa'], 'Tiếng chỉ cặp hai chiếc đứng trước nhé!'],
  [22, '💨', 'Đồ vật tạo gió mát cho bà', 'cái quạt', ['quạt', 'cái'], ['bóng đèn', 'cái chổi', 'đồng hồ'], 'Tiếng "cái" đứng trước nhé!'],
  [22, '🏡', 'Phần lợp màu đỏ trên đỉnh nhà', 'mái ngói', ['ngói', 'mái'], ['cửa sổ', 'bức tường', 'sân gạch'], 'Tiếng "mái" đứng trước nhé!'],
  [22, '🧹', 'Dùng để quét dọn nhà cửa gọn gàng', 'cái chổi', ['chổi', 'cái'], ['cái bát', 'chiếc khăn', 'quyển sách'], 'Tiếng "cái" đứng trước nhé!'],
  [22, '🫖', 'Dùng để pha nước thơm mời ông bà', 'ấm trà', ['trà', 'ấm'], ['cốc sữa', 'bát cơm', 'nồi canh'], 'Tiếng chỉ vật đựng đứng trước nhé!'],
  [22, '❤️', 'Đông đủ bố mẹ con cái quây quần', 'sum vầy', ['vầy', 'sum'], ['lễ phép', 'chăm chỉ', 'trung thực'], 'Tiếng "sum" đứng trước nhé!'],

  // Tuần 23: Tôi đi học, Đi học, Hoa yêu thương
  [23, '🏫', 'Nơi bé học chữ cùng thầy cô bạn bè', 'mái trường', ['trường', 'mái'], ['ngôi nhà', 'công viên', 'bệnh viện'], 'Tiếng "mái" đứng trước nhé!'],
  [23, '👩‍🏫', 'Người dịu dàng dạy học mỗi ngày', 'cô giáo', ['giáo', 'cô'], ['bác sĩ', 'đầu bếp', 'họa sĩ'], 'Tiếng chỉ người phụ nữ đứng trước nhé!'],
  [23, '🌸', 'Nở tươi rực rỡ trong vườn trường', 'bông hoa', ['hoa', 'bông'], ['chiếc lá', 'hòn đá', 'đám mây'], 'Tiếng "bông" đứng trước nhé!'],
  [23, '🛣️', 'Lối nhỏ đưa bé đến lớp mỗi sáng', 'con đường', ['đường', 'con'], ['dòng sông', 'ngọn núi', 'bãi biển'], 'Tiếng "con" đứng trước nhé!'],
  [23, '🪴', 'Đặt cạnh cửa sổ cho lớp thêm xanh', 'chậu cây', ['cây', 'chậu'], ['bình hoa', 'tủ sách', 'bảng con'], 'Tiếng chỉ đồ đựng đứng trước nhé!'],
  [23, '💧', 'Chăm sóc cây hoa trong vườn trường', 'tưới hoa', ['hoa', 'tưới'], ['đọc sách', 'viết bài', 'vẽ tranh'], 'Tiếng chỉ hành động đứng trước nhé!'],
  [23, '📏', 'Dùng để kẻ dòng ngay ngắn trong vở', 'thước kẻ', ['kẻ', 'thước'], ['bút chì', 'cục tẩy', 'hộp bút'], 'Tiếng chỉ đồ dùng đứng trước nhé!'],
  [23, '🖍️', 'Dùng để tô tranh thêm sinh động', 'bút màu', ['màu', 'bút'], ['bút chì', 'quyển vở', 'cái kéo'], 'Tiếng "bút" đứng trước nhé!'],
  [23, '📚', 'Vật bé mở ra tập đọc mỗi ngày', 'quyển sách', ['sách', 'quyển'], ['cái bảng', 'viên phấn', 'cặp sách'], 'Tiếng "quyển" đứng trước nhé!'],
  [23, '🚶', 'Hoạt động đến trường mỗi buổi sáng', 'đi học', ['học', 'đi'], ['đi ngủ', 'nấu ăn', 'bơi lội'], 'Tiếng chỉ hoạt động di chuyển đứng trước nhé!'],

  // Tuần 24: Cây bàng và lớp học, Bác trống trường, Giờ ra chơi
  [24, '🌳', 'Loài cây tán rộng tỏa bóng giữa sân', 'cây bàng', ['bàng', 'cây'], ['cây thông', 'cây dừa', 'cây lúa'], 'Tiếng "cây" đứng trước tên loài cây nhé!'],
  [24, '🥁', 'Đánh vang báo giờ vào lớp và giải lao', 'trống trường', ['trường', 'trống'], ['bảng đen', 'cửa sổ', 'ghế đá'], 'Tiếng chỉ nhạc cụ báo giờ đứng trước nhé!'],
  [24, '🏃', 'Thời gian vui chơi giữa hai tiết học', 'ra chơi', ['chơi', 'ra'], ['vào lớp', 'đọc bài', 'làm toán'], 'Tiếng "ra" đứng trước nhé!'],
  [24, '🍃', 'Phủ xanh mát cả khoảng sân trường', 'tán lá', ['lá', 'tán'], ['bông hoa', 'gốc cây', 'hạt mưa'], 'Tiếng "tán" đứng trước nhé!'],
  [24, '🤸', 'Trò chơi bật nhảy qua sợi dây quay', 'nhảy dây', ['dây', 'nhảy'], ['đá cầu', 'kéo co', 'bắn bi'], 'Tiếng chỉ động tác đứng trước dụng cụ nhé!'],
  [24, '⚽', 'Trò chơi thể thao cùng bạn trên sân', 'đá bóng', ['bóng', 'đá'], ['nhảy dây', 'đọc sách', 'vẽ tranh'], 'Tiếng chỉ động tác chân đứng trước nhé!'],
  [24, '🏟️', 'Khoảng sân rộng nơi các bạn vui chơi', 'sân trường', ['trường', 'sân'], ['lớp học', 'thư viện', 'phòng bếp'], 'Tiếng "sân" đứng trước nhé!'],
  [24, '🪑', 'Đồ gỗ kê ngay ngắn trong lớp học', 'bàn ghế', ['ghế', 'bàn'], ['sách vở', 'bút thước', 'bảng phấn'], 'Tiếng chỉ mặt bàn đứng trước chỗ ngồi nhé!'],
  [24, '🗑️', 'Nơi bỏ giấy vụn giữ lớp sạch đẹp', 'thùng rác', ['rác', 'thùng'], ['hộp quà', 'giỏ hoa', 'cặp sách'], 'Tiếng "thùng" đứng trước nhé!'],
  [24, '🤝', 'Cùng chơi vui vẻ, không xô đẩy nhau', 'đoàn kết', ['kết', 'đoàn'], ['trung thực', 'dũng cảm', 'chăm chỉ'], 'Tiếng "đoàn" đứng trước nhé!'],

  // Tuần 25: Rửa tay trước khi ăn, Lời chào, Khi mẹ vắng nhà
  [25, '🧼', 'Tạo bọt thơm làm sạch vi khuẩn', 'xà phòng', ['phòng', 'xà'], ['khăn mặt', 'bàn chải', 'vòi nước'], 'Tiếng "xà" đứng trước nhé!'],
  [25, '👐', 'Thói quen vệ sinh trước mỗi bữa ăn', 'rửa tay', ['tay', 'rửa'], ['đánh răng', 'chải tóc', 'mặc áo'], 'Tiếng chỉ hành động làm sạch đứng trước nhé!'],
  [25, '👋', 'Câu nói lễ phép khi gặp người lớn', 'lời chào', ['chào', 'lời'], ['bài hát', 'câu đố', 'ước mơ'], 'Tiếng "lời" đứng trước nhé!'],
  [25, '🙇', 'Thái độ ngoan ngoãn, kính trọng', 'lễ phép', ['phép', 'lễ'], ['vui vẻ', 'nhanh nhẹn', 'mạnh mẽ'], 'Tiếng "lễ" đứng trước nhé!'],
  [25, '🔒', 'Việc cần làm khi ở nhà một mình', 'khóa cửa', ['cửa', 'khóa'], ['mở sách', 'tưới cây', 'gấp chăn'], 'Tiếng chỉ hành động bảo vệ đứng trước nhé!'],
  [25, '🚪', 'Người không quen không được mở cửa cho vào', 'người lạ', ['lạ', 'người'], ['người thân', 'bạn bè', 'thầy cô'], 'Tiếng "người" đứng trước nhé!'],
  [25, '💧', 'Dòng nước trong giúp đôi tay hết bẩn', 'nước sạch', ['sạch', 'nước'], ['bữa cơm', 'khăn giấy', 'xà phòng'], 'Tiếng chỉ chất lỏng đứng trước nhé!'],
  [25, '✨', 'Gọn gàng, không còn bụi bẩn', 'sạch sẽ', ['sẽ', 'sạch'], ['ấm áp', 'vui vẻ', 'rộng rãi'], 'Tiếng "sạch" đứng trước nhé!'],
  [25, '🏠', 'Khi bố mẹ có việc ra ngoài chưa về', 'vắng nhà', ['nhà', 'vắng'], ['đến lớp', 'đi chơi', 'về quê'], 'Tiếng "vắng" đứng trước nhé!'],
  [25, '😊', 'Biết nghe theo lời dặn của bố mẹ', 'vâng lời', ['lời', 'vâng'], ['học bài', 'giúp mẹ', 'rửa tay'], 'Tiếng "vâng" đứng trước nhé!'],

  // Tuần 26: Nếu không may bị lạc, Đèn giao thông
  [26, '🚦', 'Cột đèn ba màu điều khiển xe cộ', 'giao thông', ['thông', 'giao'], ['công viên', 'ngôi trường', 'gia đình'], 'Tiếng "giao" đứng trước nhé!'],
  [26, '🔴', 'Tín hiệu nhắc mọi xe phải dừng lại', 'đèn đỏ', ['đỏ', 'đèn'], ['đèn xanh', 'đèn vàng', 'đèn học'], 'Tiếng chỉ vật phát sáng đứng trước màu sắc nhé!'],
  [26, '🟢', 'Tín hiệu cho phép người và xe đi tiếp', 'đèn xanh', ['xanh', 'đèn'], ['đèn đỏ', 'đèn vàng', 'đèn pin'], 'Tiếng chỉ vật phát sáng đứng trước màu sắc nhé!'],
  [26, '🟡', 'Tín hiệu báo sắp đổi màu, cần đi chậm', 'đèn vàng', ['vàng', 'đèn'], ['đèn đỏ', 'đèn xanh', 'đèn lồng'], 'Tiếng chỉ vật phát sáng đứng trước màu sắc nhé!'],
  [26, '👮', 'Người đáng tin cậy giúp bé tìm bố mẹ', 'công an', ['an', 'công'], ['bác sĩ', 'họa sĩ', 'đầu bếp'], 'Tiếng "công" đứng trước nhé!'],
  [26, '🛡️', 'Người trực ở cổng siêu thị, trường học', 'bảo vệ', ['vệ', 'bảo'], ['phi công', 'ca sĩ', 'nông dân'], 'Tiếng "bảo" đứng trước nhé!'],
  [26, '😌', 'Không khóc hoảng sợ khi gặp sự cố', 'bình tĩnh', ['tĩnh', 'bình'], ['nhanh nhẹn', 'vui vẻ', 'chăm chỉ'], 'Tiếng "bình" đứng trước nhé!'],
  [26, '🛑', 'Không đi tiếp khi gặp tín hiệu đỏ', 'dừng lại', ['lại', 'dừng'], ['đi nhanh', 'chạy bộ', 'nhảy cao'], 'Tiếng chỉ hành động đứng yên đứng trước nhé!'],
  [26, '✅', 'Không gặp nguy hiểm khi đi đường', 'an toàn', ['toàn', 'an'], ['sạch sẽ', 'đoàn kết', 'hiếu thảo'], 'Tiếng "an" đứng trước nhé!'],
  [26, '🚶', 'Di chuyển bằng chân trên vỉa hè', 'đi bộ', ['bộ', 'đi'], ['đi học', 'đi chơi', 'đi ngủ'], 'Tiếng "đi" đứng trước nhé!'],

  // Tuần 27: Kiến và chim bồ câu, Câu chuyện của rễ, Câu hỏi của sói
  [27, '🐜', 'Bạn nhỏ chăm chỉ được chim cứu giúp', 'con kiến', ['kiến', 'con'], ['con ong', 'con bướm', 'con sóc'], 'Tiếng "con" đứng trước tên loài vật nhé!'],
  [27, '🕊️', 'Loài chim hiền lành thả lá cứu kiến', 'bồ câu', ['câu', 'bồ'], ['hải âu', 'họa mi', 'chim sẻ'], 'Tiếng "bồ" đứng trước nhé!'],
  [27, '🌱', 'Bộ phận bám sâu trong đất hút nước', 'rễ cây', ['cây', 'rễ'], ['tán lá', 'bông hoa', 'quả chín'], 'Tiếng chỉ bộ phận dưới đất đứng trước nhé!'],
  [27, '🐺', 'Loài thú dữ xuất hiện trong khu rừng', 'con sói', ['sói', 'con'], ['con thỏ', 'con cừu', 'con nai'], 'Tiếng "con" đứng trước tên loài thú nhé!'],
  [27, '🐿️', 'Bạn nhỏ đuôi xù sống vui vẻ trên cây', 'con sóc', ['sóc', 'con'], ['con mèo', 'con chó', 'con cá'], 'Tiếng "con" đứng trước tên loài vật nhé!'],
  [27, '🍂', 'Vật nhẹ nổi trên nước làm phao cứu kiến', 'chiếc lá', ['lá', 'chiếc'], ['bông hoa', 'hòn đá', 'cành khô'], 'Tiếng "chiếc" đứng trước nhé!'],
  [27, '🤝', 'Cùng nhau vượt qua lúc khó khăn', 'giúp đỡ', ['đỡ', 'giúp'], ['lắng nghe', 'chia sẻ', 'cảm ơn'], 'Tiếng "giúp" đứng trước nhé!'],
  [27, '🪵', 'Phần đứng vững nâng đỡ cành lá', 'thân cây', ['cây', 'thân'], ['rễ cây', 'chiếc lá', 'quả ngọt'], 'Tiếng "thân" đứng trước nhé!'],
  [27, '❓', 'Điều sói đặt ra cho chú sóc nhỏ', 'câu hỏi', ['hỏi', 'câu'], ['bài hát', 'câu chuyện', 'lời chào'], 'Tiếng "câu" đứng trước nhé!'],
  [27, '💪', 'Bình tĩnh, mạnh dạn trước tình huống khó', 'tự tin', ['tin', 'tự'], ['tự hào', 'hiếu thảo', 'lễ phép'], 'Tiếng "tự" đứng trước nhé!'],

  // Tuần 28: Chú bé chăn cừu, Tiếng vọng của núi
  [28, '🐑', 'Bầy cừu trắng ăn cỏ trên sườn đồi', 'đàn cừu', ['cừu', 'đàn'], ['đàn cá', 'đàn chim', 'đàn ong'], 'Tiếng chỉ số đông các con vật đứng trước nhé!'],
  [28, '👦', 'Công việc trông giữ cừu trên đồng cỏ', 'chăn cừu', ['cừu', 'chăn'], ['tưới cây', 'học bài', 'quét nhà'], 'Tiếng chỉ công việc chăm nom đứng trước nhé!'],
  [28, '⭐', 'Đức tính tốt đẹp, luôn nói đúng sự thật', 'trung thực', ['thực', 'trung'], ['dũng cảm', 'đoàn kết', 'lễ phép'], 'Tiếng "trung" đứng trước nhé!'],
  [28, '📣', 'Âm thanh dội lại từ vách núi cao', 'tiếng vọng', ['vọng', 'tiếng'], ['tiếng trống', 'tiếng ve', 'tiếng mưa'], 'Tiếng "tiếng" đứng trước nhé!'],
  [28, '⛰️', 'Sườn đá dựng đứng dội lại lời nói', 'vách núi', ['núi', 'vách'], ['bãi biển', 'cánh đồng', 'dòng suối'], 'Tiếng "vách" đứng trước nhé!'],
  [28, '❌', 'Thói xấu làm mọi người mất lòng tin', 'nói dối', ['dối', 'nói'], ['lễ phép', 'giúp đỡ', 'chia sẻ'], 'Tiếng chỉ hành động phát lời đứng trước nhé!'],
  [28, '💬', 'Cách nói êm ái, lịch sự với mọi người', 'nhẹ nhàng', ['nhàng', 'nhẹ'], ['vội vàng', 'ồn ào', 'nóng nảy'], 'Tiếng "nhẹ" đứng trước nhé!'],
  [28, '💖', 'Sự quý mến, tin tưởng của mọi người', 'tin yêu', ['yêu', 'tin'], ['niềm vui', 'ước mơ', 'tình bạn'], 'Tiếng "tin" đứng trước nhé!'],
  [28, '🗣️', 'Những câu nói đẹp mang lại niềm vui', 'lời hay', ['hay', 'lời'], ['bài thơ', 'trò chơi', 'món quà'], 'Tiếng "lời" đứng trước nhé!'],
  [28, '🤔', 'Cân nhắc kĩ trước khi nói và làm', 'suy nghĩ', ['nghĩ', 'suy'], ['lắng nghe', 'vui chơi', 'đọc sách'], 'Tiếng "suy" đứng trước nhé!'],

  // Tuần 29: Loài chim của biển cả, Bảy sắc cầu vồng, Chúa tể rừng xanh
  [29, '🐦', 'Loài chim cánh dài lượn trên mặt biển', 'hải âu', ['âu', 'hải'], ['bồ câu', 'họa mi', 'chim sẻ'], 'Tiếng "hải" đứng trước nhé!'],
  [29, '🌊', 'Vùng đại dương mênh mông rộng lớn', 'biển cả', ['cả', 'biển'], ['rừng xanh', 'ngọn núi', 'dòng sông'], 'Tiếng "biển" đứng trước nhé!'],
  [29, '🌈', 'Vòng cung bảy màu hiện ra sau cơn mưa', 'cầu vồng', ['vồng', 'cầu'], ['đám mây', 'tia nắng', 'mặt trăng'], 'Tiếng "cầu" đứng trước nhé!'],
  [29, '🎨', 'Bảy màu rực rỡ của cầu vồng sau mưa', 'bảy sắc', ['sắc', 'bảy'], ['ba màu', 'mây trắng', 'nắng vàng'], 'Tiếng chỉ số đếm đứng trước nhé!'],
  [29, '🐯', 'Loài thú oai phong có bộ lông vằn', 'con hổ', ['hổ', 'con'], ['con thỏ', 'con sóc', 'con cừu'], 'Tiếng "con" đứng trước tên loài thú nhé!'],
  [29, '🌲', 'Nơi sinh sống của muôn loài cây và thú', 'rừng xanh', ['xanh', 'rừng'], ['biển cả', 'cánh đồng', 'bầu trời'], 'Tiếng chỉ nơi nhiều cây cối đứng trước màu sắc nhé!'],
  [29, '👑', 'Danh hiệu oai vệ của loài hổ trong rừng', 'chúa tể', ['tể', 'chúa'], ['bạn bè', 'anh hùng', 'chiến sĩ'], 'Tiếng "chúa" đứng trước nhé!'],
  [29, '🌊', 'Chuyển động dập dờn trên mặt biển', 'sóng vỗ', ['vỗ', 'sóng'], ['gió thổi', 'mưa rơi', 'nắng lên'], 'Tiếng chỉ sự vật đứng trước hoạt động nhé!'],
  [29, '⛅', 'Khoảng không cao rộng phía trên đầu', 'bầu trời', ['trời', 'bầu'], ['mặt đất', 'đáy biển', 'sườn núi'], 'Tiếng "bầu" đứng trước nhé!'],
  [29, '🌧️', 'Những hạt nước rơi mát rượi từ mây', 'cơn mưa', ['mưa', 'cơn'], ['cơn gió', 'tia nắng', 'cầu vồng'], 'Tiếng "cơn" đứng trước nhé!'],

  // Tuần 30: Cuộc thi tài năng rừng xanh, Cây liễu dẻo dai
  [30, '🌿', 'Loài cây cành rủ mềm mại trước gió', 'cây liễu', ['liễu', 'cây'], ['cây bàng', 'cây thông', 'cây dừa'], 'Tiếng "cây" đứng trước tên loài cây nhé!'],
  [30, '💨', 'Đức tính mềm mại bền bỉ không dễ gãy', 'dẻo dai', ['dai', 'dẻo'], ['cứng rắn', 'vội vàng', 'ồn ào'], 'Tiếng "dẻo" đứng trước nhé!'],
  [30, '🌟', 'Khả năng giỏi giang riêng của mỗi bạn', 'tài năng', ['năng', 'tài'], ['niềm vui', 'bài học', 'ước mơ'], 'Tiếng "tài" đứng trước nhé!'],
  [30, '🌪️', 'Gió giật rất mạnh kèm mưa to', 'cơn bão', ['bão', 'cơn'], ['cơn gió', 'tia nắng', 'cầu vồng'], 'Tiếng "cơn" đứng trước nhé!'],
  [30, '🐦', 'Loài chim có giọng hót trong trẻo', 'họa mi', ['mi', 'họa'], ['hải âu', 'bồ câu', 'gà trống'], 'Tiếng "họa" đứng trước nhé!'],
  [30, '🍃', 'Uyển chuyển, dịu dàng đung đưa trong gió', 'mềm mại', ['mại', 'mềm'], ['mạnh mẽ', 'ồn ào', 'khô cứng'], 'Tiếng "mềm" đứng trước nhé!'],
  [30, '🏆', 'Sân chơi để các loài vật trổ tài', 'cuộc thi', ['thi', 'cuộc'], ['buổi học', 'giờ chơi', 'chuyến đi'], 'Tiếng "cuộc" đứng trước nhé!'],
  [30, '🐿️', 'Bạn thú nhỏ bộ lông màu nâu nhanh nhẹn', 'sóc nâu', ['nâu', 'sóc'], ['thỏ trắng', 'gấu đen', 'mèo vàng'], 'Tên con vật đứng trước màu lông nhé!'],
  [30, '🌳', 'Phần vươn ra từ thân mang nhiều lá', 'cành cây', ['cây', 'cành'], ['rễ cây', 'gốc cây', 'hạt giống'], 'Tiếng "cành" đứng trước nhé!'],
  [30, '🌬️', 'Làn gió thổi rất khỏe khi trời nổi giông', 'gió mạnh', ['mạnh', 'gió'], ['nắng ấm', 'mưa nhỏ', 'mây trắng'], 'Tiếng chỉ sự vật đứng trước đặc điểm nhé!'],

  // Tuần 31: Tia nắng đi đâu, Trong giấc mơ buổi sáng, Ngày mới bắt đầu, Hỏi mẹ
  [31, '☀️', 'Luồng sáng vàng ấm áp chiếu xuống sân', 'tia nắng', ['nắng', 'tia'], ['giọt sương', 'hạt mưa', 'đám mây'], 'Tiếng "tia" đứng trước nhé!'],
  [31, '🌅', 'Lúc mặt trời mới nhô lên đầu ngày', 'bình minh', ['minh', 'bình'], ['hoàng hôn', 'trưa hè', 'đêm khuya'], 'Tiếng "bình" đứng trước nhé!'],
  [31, '💭', 'Điều kì diệu bé thấy lúc ngủ say', 'giấc mơ', ['mơ', 'giấc'], ['bài thơ', 'câu chuyện', 'bức tranh'], 'Tiếng "giấc" đứng trước nhé!'],
  [31, '🌄', 'Khoảng thời gian đầu ngày tươi mới', 'buổi sáng', ['sáng', 'buổi'], ['buổi trưa', 'buổi tối', 'ban đêm'], 'Tiếng "buổi" đứng trước nhé!'],
  [31, '🌞', 'Khởi đầu tràn đầy năng lượng mỗi sáng', 'ngày mới', ['mới', 'ngày'], ['mùa hè', 'năm học', 'tuần lễ'], 'Tiếng "ngày" đứng trước nhé!'],
  [31, '⏰', 'Thói quen tốt để không đi học muộn', 'dậy sớm', ['sớm', 'dậy'], ['đi ngủ', 'nằm nghỉ', 'xem phim'], 'Tiếng chỉ hoạt động đứng trước thời điểm nhé!'],
  [31, '💧', 'Hạt nước nhỏ long lanh trên ngọn cỏ', 'giọt sương', ['sương', 'giọt'], ['tia nắng', 'cơn gió', 'đám mây'], 'Tiếng "giọt" đứng trước nhé!'],
  [31, '🐓', 'Cất tiếng gáy vang gọi mọi người dậy', 'gà trống', ['trống', 'gà'], ['vịt con', 'chim sẻ', 'mèo mướp'], 'Tên loài vật đứng trước nhé!'],
  [31, '🪟', 'Mở ra đón gió mát và ánh nắng mai', 'cửa sổ', ['sổ', 'cửa'], ['bàn học', 'giá sách', 'tấm bảng'], 'Tiếng "cửa" đứng trước nhé!'],
  [31, '☁️', 'Trôi bồng bềnh trên nền trời xanh', 'đám mây', ['mây', 'đám'], ['ngôi sao', 'mặt trăng', 'cầu vồng'], 'Tiếng "đám" đứng trước nhé!'],

  // Tuần 32: Những cánh cò, Buổi trưa hè, Hoa phượng
  [32, '🦢', 'Đôi cánh trắng bay lượn trên đồng lúa', 'cánh cò', ['cò', 'cánh'], ['cánh diều', 'cánh bướm', 'cánh hoa'], 'Tiếng "cánh" đứng trước tên loài chim nhé!'],
  [32, '🌺', 'Loài hoa đỏ rực báo hiệu mùa hè', 'hoa phượng', ['phượng', 'hoa'], ['hoa đào', 'hoa mai', 'hoa cúc'], 'Tiếng "hoa" đứng trước tên loài hoa nhé!'],
  [32, '☀️', 'Khoảng thời gian nắng ấm giữa ngày hạ', 'trưa hè', ['hè', 'trưa'], ['sáng sớm', 'chiều thu', 'đêm đông'], 'Tiếng chỉ buổi trong ngày đứng trước mùa nhé!'],
  [32, '🪲', 'Âm thanh râm ran trên tán cây ngày hạ', 'tiếng ve', ['ve', 'tiếng'], ['tiếng trống', 'tiếng mưa', 'tiếng gió'], 'Tiếng "tiếng" đứng trước nhé!'],
  [32, '🏖️', 'Mùa nắng rực rỡ, học sinh được nghỉ học', 'mùa hè', ['hè', 'mùa'], ['mùa xuân', 'mùa thu', 'mùa đông'], 'Tiếng "mùa" đứng trước nhé!'],
  [32, '🌾', 'Vùng ruộng mênh mông nơi chim cò kiếm ăn', 'đồng lúa', ['lúa', 'đồng'], ['bãi biển', 'khu rừng', 'ngọn núi'], 'Tiếng "đồng" đứng trước nhé!'],
  [32, '🪷', 'Nơi hoa sen hồng nở thơm ngát mùa hạ', 'ao sen', ['sen', 'ao'], ['vườn đào', 'đồi thông', 'sân trường'], 'Tiếng chỉ vùng nước nhỏ đứng trước tên hoa nhé!'],
  [32, '🍉', 'Loại quả vỏ xanh ruột đỏ ngọt mát', 'dưa hấu', ['hấu', 'dưa'], ['quả táo', 'quả cam', 'quả lê'], 'Tiếng "dưa" đứng trước nhé!'],
  [32, '🔥', 'Sắc màu tươi chói của chùm hoa phượng', 'đỏ rực', ['rực', 'đỏ'], ['xanh mát', 'trắng tinh', 'vàng nhạt'], 'Tiếng chỉ màu sắc đứng trước nhé!'],
  [32, '🤫', 'Không gian lắng đọng buổi trưa nắng', 'yên tĩnh', ['tĩnh', 'yên'], ['ồn ào', 'náo nhiệt', 'rộn ràng'], 'Tiếng "yên" đứng trước nhé!'],

  // Tuần 33: Cậu bé thông minh, Lính cứu hỏa, Lớn lên bạn làm gì?
  [33, '💡', 'Nhanh trí giải được các câu đố khó', 'thông minh', ['minh', 'thông'], ['chăm chỉ', 'dũng cảm', 'hiền lành'], 'Tiếng "thông" đứng trước nhé!'],
  [33, '🚒', 'Công việc dập tắt đám cháy cứu người', 'cứu hỏa', ['hỏa', 'cứu'], ['trồng cây', 'xây nhà', 'dạy học'], 'Tiếng chỉ hành động cứu giúp đứng trước nhé!'],
  [33, '🌟', 'Mong muốn tốt đẹp của em cho tương lai', 'ước mơ', ['mơ', 'ước'], ['niềm vui', 'bài học', 'kỉ niệm'], 'Tiếng "ước" đứng trước nhé!'],
  [33, '👩‍⚕️', 'Người khám và chữa bệnh cho mọi người', 'bác sĩ', ['sĩ', 'bác'], ['cô giáo', 'kĩ sư', 'họa sĩ'], 'Tiếng "bác" đứng trước nhé!'],
  [33, '🔥', 'Rất nóng và nguy hiểm, không được nghịch', 'ngọn lửa', ['lửa', 'ngọn'], ['giọt nước', 'tia nắng', 'cơn gió'], 'Tiếng "ngọn" đứng trước nhé!'],
  [33, '🦸', 'Không sợ hiểm nguy khi làm việc tốt', 'dũng cảm', ['cảm', 'dũng'], ['trung thực', 'lễ phép', 'nhẹ nhàng'], 'Tiếng "dũng" đứng trước nhé!'],
  [33, '🧑‍✈️', 'Người lái máy bay trên bầu trời', 'phi công', ['công', 'phi'], ['đầu bếp', 'bác sĩ', 'họa sĩ'], 'Tiếng "phi" đứng trước nhé!'],
  [33, '🧑‍🍳', 'Người nấu nhiều món ăn thơm ngon', 'đầu bếp', ['bếp', 'đầu'], ['kĩ sư', 'công an', 'ca sĩ'], 'Tiếng "đầu" đứng trước nhé!'],
  [33, '🧑‍🎨', 'Người vẽ nên những bức tranh tuyệt đẹp', 'họa sĩ', ['sĩ', 'họa'], ['bác sĩ', 'nhạc sĩ', 'phi công'], 'Tiếng "họa" đứng trước nhé!'],
  [33, '🏗️', 'Người thiết kế cầu đường, nhà cửa', 'kĩ sư', ['sư', 'kĩ'], ['bác sĩ', 'thầy giáo', 'đầu bếp'], 'Tiếng "kĩ" đứng trước nhé!'],

  // Tuần 34: Ruộng bậc thang ở Sa Pa, Nhớ ơn, Du lịch biển Việt Nam
  [34, '🏔️', 'Các thửa ruộng xếp tầng trên sườn núi', 'bậc thang', ['thang', 'bậc'], ['cánh đồng', 'dòng sông', 'bãi cát'], 'Tiếng "bậc" đứng trước nhé!'],
  [34, '💐', 'Tấm lòng trân trọng người có công', 'nhớ ơn', ['ơn', 'nhớ'], ['ước mơ', 'niềm vui', 'tình bạn'], 'Tiếng "nhớ" đứng trước nhé!'],
  [34, '🧳', 'Chuyến đi tham quan nhiều cảnh đẹp', 'du lịch', ['lịch', 'du'], ['học tập', 'thể thao', 'lao động'], 'Tiếng "du" đứng trước nhé!'],
  [34, '🏝️', 'Bờ cát đẹp ven đại dương như Mỹ Khê', 'bãi biển', ['biển', 'bãi'], ['ngọn núi', 'khu rừng', 'con đường'], 'Tiếng "bãi" đứng trước nhé!'],
  [34, '🏖️', 'Dải cát mịn sáng đẹp dọc bờ biển', 'cát trắng', ['trắng', 'cát'], ['sóng xanh', 'nắng vàng', 'mây hồng'], 'Tiếng chỉ sự vật đứng trước màu sắc nhé!'],
  [34, '🌾', 'Những bông lúa vàng ươm đến mùa gặt', 'lúa chín', ['chín', 'lúa'], ['lá xanh', 'hoa đỏ', 'cỏ non'], 'Tiếng chỉ loại cây đứng trước trạng thái nhé!'],
  [34, '🏡', 'Nơi chôn rau cắt rốn thân thương', 'quê hương', ['hương', 'quê'], ['lớp học', 'sân chơi', 'cửa hàng'], 'Tiếng "quê" đứng trước nhé!'],
  [34, '🇻🇳', 'Giang sơn Việt Nam tươi đẹp của chúng ta', 'đất nước', ['nước', 'đất'], ['ngôi nhà', 'khu vườn', 'con phố'], 'Tiếng "đất" đứng trước nhé!'],
  [34, '🏛️', 'Những dấu ấn đáng tự hào như Thành Điện Hải', 'lịch sử', ['sử', 'lịch'], ['địa lí', 'âm nhạc', 'mĩ thuật'], 'Tiếng "lịch" đứng trước nhé!'],
  [34, '🏅', 'Cảm xúc hãnh diện về quê hương tươi đẹp', 'tự hào', ['hào', 'tự'], ['tự tin', 'vui vẻ', 'bình tĩnh'], 'Tiếng "tự" đứng trước nhé!'],

  // Tuần 35: Ôn tập tổng hợp cuối năm (8 chủ điểm HK II)
  [35, '📚', 'Siêng năng học hành tiến bộ mỗi ngày', 'chăm chỉ', ['chỉ', 'chăm'], ['nhẹ nhàng', 'vui vẻ', 'dẻo dai'], 'Tiếng "chăm" đứng trước nhé!'],
  [35, '🎨', 'Nghĩ ra nhiều cách làm mới thật hay', 'sáng tạo', ['tạo', 'sáng'], ['trung thực', 'đoàn kết', 'an toàn'], 'Tiếng "sáng" đứng trước nhé!'],
  [35, '💪', 'Cố gắng hết mình để đạt kết quả tốt', 'nỗ lực', ['lực', 'nỗ'], ['bình tĩnh', 'dũng cảm', 'tự hào'], 'Tiếng "nỗ" đứng trước nhé!'],
  [35, '🌳', 'Bảo vệ thiên nhiên và trường lớp sạch đẹp', 'giữ gìn', ['gìn', 'giữ'], ['chia sẻ', 'động viên', 'chúc mừng'], 'Tiếng "giữ" đứng trước nhé!'],
  [35, '🕊️', 'Cuộc sống yên bình, tươi đẹp khắp nơi', 'hòa bình', ['bình', 'hòa'], ['hạnh phúc', 'tự hào', 'thân thiện'], 'Tiếng "hòa" đứng trước nhé!'],
  [35, '🤝', 'Cởi mở, gần gũi, chan hòa với bạn bè', 'thân thiện', ['thiện', 'thân'], ['dũng cảm', 'trung thực', 'thông minh'], 'Tiếng "thân" đứng trước nhé!'],
  [35, '💌', 'Tấm thiệp nhỏ ghi lời chúc yêu thương', 'bưu thiếp', ['thiếp', 'bưu'], ['quyển vở', 'tờ lịch', 'bức tranh'], 'Tiếng "bưu" đứng trước nhé!'],
  [35, '🎓', 'Đạt thành tích tốt sau năm học lớp 1', 'học giỏi', ['giỏi', 'học'], ['vui chơi', 'dậy sớm', 'nhảy dây'], 'Tiếng chỉ hoạt động học tập đứng trước nhé!'],
  [35, '🌄', 'Cảnh núi rừng hùng vĩ của đất nước ta', 'rừng núi', ['núi', 'rừng'], ['biển cả', 'cánh đồng', 'bầu trời'], 'Tiếng "rừng" đứng trước nhé!'],
  [35, '💖', 'Tình cảm tốt đẹp dành cho gia đình, thầy cô', 'biết ơn', ['ơn', 'biết'], ['lễ phép', 'chăm chỉ', 'đoàn kết'], 'Tiếng "biết" đứng trước nhé!'],
];

export const TV10_WEEKLY_HK2: WeeklyHk2GhepTuQuestion[] = TV10_HK2_SEEDS.map(
  ([week, imageEmoji, labelDescription, correctWord, syllables, distractors, hint], idx) => ({
    id: `gt-hk2-w${week}-${(idx % 10) + 1}`,
    week,
    semester: 'hk2',
    imageEmoji,
    labelDescription,
    syllables,
    correctWord,
    options: rotateOptions([correctWord, ...distractors], idx + week),
    prompt: 'Quan sát tranh và ghép các mảnh tiếng thành từ hoàn chỉnh nhé!',
    hint,
  })
);

// =========================================================================
// 3. TV-11: LẬT MẢNH GHÉP ĐOÁN TỪ (TUẦN 19 – TUẦN 35: 170 CÂU)
// [week, emoji, clue, correctAnswer, distractors(3), safeHint]
// =========================================================================
type Tv11Seed = [number, string, string, string, [string, string, string], string];

const TV11_HK2_SEEDS: Tv11Seed[] = [
  // Tuần 19
  [19, '🐇', 'Có đôi tai rất dài, ban đầu tự ti nhưng nhờ tai thính đã nghe rõ âm thanh từ xa', 'chú thỏ', ['chú mèo', 'chú gấu', 'chú vịt'], 'Bạn vật xuất hiện trong câu chuyện Đôi tai xấu xí!'],
  [19, '🌬️', 'Vô hình nhưng thổi mát rượi và nâng cánh diều bay cao giữa trời xanh', 'cơn gió', ['hạt mưa', 'đám mây', 'tia nắng'], 'Sự vật xuất hiện trong tên bài đọc Tuần 19!'],
  [19, '✈️', 'Có đôi cánh rộng lượn trên bầu trời, chở khách hoặc bảo vệ bầu trời Tổ quốc', 'máy bay', ['tàu hỏa', 'xe đạp', 'thuyền buồm'], 'Phương tiện gắn với trò chơi trong bài Bạn của gió!'],
  [19, '🎒', 'Đựng sách vở và bút thước, theo bé đến lớp mỗi sáng', 'cặp sách', ['đôi giày', 'cái mũ', 'hộp sữa'], 'Đồ dùng quen thuộc của học sinh lớp 1!'],
  [19, '🪁', 'Căng dây bay bổng trên đồng cỏ mỗi khi có gió thổi qua', 'cánh diều', ['quả bóng', 'cái ô', 'chiếc mũ'], 'Món đồ chơi tuổi thơ rất thích gió!'],
  [19, '📘', 'Có nhiều trang giấy kẻ ô li giúp bé tập viết chữ ngay ngắn', 'quyển vở', ['thước kẻ', 'cục tẩy', 'bảng con'], 'Đồ dùng bé mở ra luyện chữ hằng ngày!'],
  [19, '✏️', 'Thân gỗ nhỏ có ruột than giúp bé viết chữ và vẽ tranh', 'bút chì', ['cái kéo', 'hộp màu', 'quyển sách'], 'Đồ dùng học tập bé cầm trên tay phải để viết!'],
  [19, '👂', 'Giúp chúng ta lắng nghe lời cô giảng và tiếng bạn bè trò chuyện', 'đôi tai', ['đôi mắt', 'bàn tay', 'đôi chân'], 'Bộ phận nằm hai bên đầu giúp nghe âm thanh!'],
  [19, '🏫', 'Nơi bé bước vào học tập từ năm lên sáu tuổi', 'lớp một', ['nhà ga', 'bến xe', 'cửa hàng'], 'Cấp lớp đầu tiên ở bậc tiểu học trong bài đọc tuần này!'],
  [19, '🧸', 'Vật nhỏ xinh các bạn hay mang chơi cùng nhau trong giờ nghỉ', 'đồ chơi', ['bát cơm', 'cái nồi', 'cái chổi'], 'Món đồ mang lại niềm vui cho tuổi thơ!'],

  // Tuần 20
  [20, '🐘', 'Có chiếc vòi dài, được các bạn tổ chức bữa tiệc mừng tuổi thật ấm áp', 'voi con', ['hổ con', 'cáo con', 'rùa con'], 'Nhân vật chính trong bài Sinh nhật của ...!'],
  [20, '🏆', 'Phần thưởng cao quý vinh danh lòng tốt và sự gắn bó giữa các bạn', 'giải thưởng', ['quyển sách', 'bài hát', 'chiếc mũ'], 'Gắn với câu chuyện đẹp về lòng tốt và sự sẻ chia ở Tuần 20!'],
  [20, '🎂', 'Chiếc bánh thơm ngon cắm nến lung linh trong ngày vui của bạn', 'bánh sinh nhật', ['bát phở', 'đĩa xôi', 'ổ bánh mì'], 'Món bánh không thể thiếu trong tiệc mừng tuổi!'],
  [20, '🎁', 'Được bọc giấy hoa xinh xắn để gửi tặng bạn nhân dịp đặc biệt', 'hộp quà', ['cặp sách', 'hộp bút', 'túi gạo'], 'Bạn bè thường trao nhau để chúc mừng!'],
  [20, '🎈', 'Bơm căng bay lơ lửng nhiều màu sắc trong phòng tiệc', 'bóng bay', ['quả táo', 'quả cam', 'hòn bi'], 'Đồ trang trí nhẹ tênh nhiều màu sắc!'],
  [20, '🤝', 'Tình cảm quý giá khi các bạn biết động viên, giúp đỡ nhau', 'tình bạn', ['thời tiết', 'đồ vật', 'phương tiện'], 'Chủ điểm lớn của Tuần 19 và Tuần 20!'],
  [20, '🕯️', 'Cháy sáng dịu nhẹ, bạn nhỏ ước điều tốt đẹp trước khi thổi tắt', 'ngọn nến', ['tia chớp', 'bóng đèn', 'ngôi sao'], 'Thường được cắm trên chiếc bánh kem!'],
  [20, '🎵', 'Các bạn cùng vỗ tay ngân vang giai điệu Chúc mừng sinh nhật', 'bài hát', ['bức tranh', 'bài toán', 'bản đồ'], 'Âm nhạc vui tươi khiến bữa tiệc thêm rộn ràng!'],
  [20, '🎉', 'Lời nói vui vẻ gửi tới bạn khi bạn thêm tuổi mới hoặc đạt thành tích', 'lời chúc', ['lời mắng', 'tiếng khóc', 'câu đố'], 'Nói ra khiến bạn cảm thấy thật hạnh phúc!'],
  [20, '😊', 'Hành động san sẻ niềm vui, không tranh giành đồ chơi với bạn', 'chia sẻ', ['giành giật', 'trêu chọc', 'giận dỗi'], 'Đức tính đẹp giúp tình bạn thêm bền chặt!'],

  // Tuần 21
  [21, '😘', 'Mẹ đặt nhẹ vào lòng bàn tay con để con luôn cảm thấy ấm áp khi đi học', 'nụ hôn', ['cái bắt tay', 'bức ảnh', 'lời nhắc'], 'Xuất hiện ngay trong tên bài đọc đầu Tuần 21!'],
  [21, '🖐️', 'Có năm ngón xinh giữ trọn yêu thương của mẹ', 'bàn tay', ['bàn chân', 'đôi vai', 'đôi tai'], 'Bộ phận được nhắc trong bài Nụ hôn trên ...!'],
  [21, '👦', 'Biết nhường đồ chơi, dỗ dành khi em khóc và giúp đỡ em nhỏ', 'người anh', ['chú bác', 'ông nội', 'người lạ'], 'Nhân vật trong bài thơ Làm anh!'],
  [21, '⛰️', 'Cao hùng vĩ, không khí trong lành như Bà Nà, Ngũ Hành Sơn, Sơn Trà', 'ngọn núi', ['bãi cát', 'cánh đồng', 'ao cá'], 'Địa điểm gia đình tới thăm trong bài đọc Tuần 21!'],
  [21, '👨‍👩‍👧‍👦', 'Gồm bố mẹ và các con cùng đi chơi và yêu thương nhau', 'gia đình', ['siêu thị', 'nhà ga', 'bến cảng'], 'Mái ấm thân thương nhất của mỗi người!'],
  [21, '👶', 'Nhỏ tuổi nhất nhà, được anh chị cưng chiều nhường nhịn', 'em nhỏ', ['thầy giáo', 'bác sĩ', 'ông ngoại'], 'Người anh cần dịu dàng yêu thương!'],
  [21, '🌲', 'Loài cây xanh tỏa bóng mát dọc lối đi lên sườn đồi', 'cây rừng', ['đèn đường', 'bàn ghế', 'cửa kính'], 'Khi đi chơi núi cần bảo vệ, không bẻ cành!'],
  [21, '📷', 'Ghi lại những bức ảnh đẹp của cả nhà trong chuyến đi chơi', 'máy ảnh', ['cái quạt', 'ấm trà', 'bát cơm'], 'Thiết bị giúp lưu giữ kỉ niệm gia đình!'],
  [21, '🥾', 'Bảo vệ đôi chân đi vững vàng trên bậc đá đường dốc', 'đôi giày', ['cái mũ', 'chiếc khăn', 'đôi găng'], 'Đồ dùng không thể thiếu khi đi bộ đường xa!'],
  [21, '🗑️', 'Giữ gìn cảnh đẹp thiên nhiên khi đi dã ngoại bằng cách bỏ rác đúng chỗ', 'vệ sinh chung', ['bẻ cành hoa', 'vứt rác bừa', 'chạy tách đoàn'], 'Thói quen văn minh khi cả nhà đi chơi núi!'],

  // Tuần 22
  [22, '💨', 'Bạn nhỏ cầm trên tay phẩy gió dịu êm ru bà yên giấc trưa', 'chiếc quạt', ['quyển vở', 'bút chì', 'cái kéo'], 'Đồ vật gắn với bài thơ Quạt cho bà ngủ!'],
  [22, '👵', 'Tóc bạc hiền hậu, luôn kể chuyện và yêu thương cháu nhỏ', 'người bà', ['bạn học', 'em bé', 'chú công an'], 'Người thân được cháu chăm sóc trong bài thơ tuần này!'],
  [22, '🍚', 'Thời điểm cả gia đình quây quần bên mâm cơm nóng hổi', 'bữa cơm', ['giờ ra chơi', 'buổi kiểm tra', 'chuyến bay'], 'Khoảnh khắc ấm cúng sum họp của cả nhà vào buổi trưa hoặc tối!'],
  [22, '🏠', 'Có hàng xoan trước ngõ, có mái rạ, cửa sổ thân thương', 'ngôi nhà', ['bến xe', 'rạp phim', 'sân bay'], 'Xuất hiện trong bài thơ quen thuộc cuối Tuần 22!'],
  [22, '🍲', 'Món ăn có nước ngọt lành đặt ở giữa mâm cơm nhà', 'bát canh', ['cốc sữa', 'đĩa bánh', 'ấm trà'], 'Món ăn quen thuộc trong bữa cơm Việt Nam!'],
  [22, '🥢', 'Dụng cụ hai chiếc bằng tre hoặc gỗ dùng để gắp thức ăn', 'đôi đũa', ['cái thìa', 'cái nồi', 'cái chảo'], 'Bé thường giúp mẹ so xếp trước bữa ăn!'],
  [22, '🧹', 'Bé dùng để quét nhà sạch sẽ phụ giúp bố mẹ vừa sức', 'cái chổi', ['cái bảng', 'cây thước', 'hộp bút'], 'Đồ dùng quen thuộc giữ nhà cửa sạch đẹp!'],
  [22, '🛏️', 'Nơi êm ái để bà nằm nghỉ ngơi giấc trưa yên bình', 'chiếc giường', ['tủ sách', 'bàn học', 'cửa chính'], 'Đồ nội thất trong phòng ngủ gia đình!'],
  [22, '🫖', 'Đựng nước trà ấm cháu rót mời ông bà thưởng thức', 'ấm trà', ['nồi cơm', 'bình hoa', 'xô nước'], 'Đồ vật thường đặt trên bàn tiếp khách!'],
  [22, '❤️', 'Tấm lòng kính yêu, chăm sóc ông bà cha mẹ của con cháu', 'hiếu thảo', ['ích kỉ', 'lười biếng', 'cẩu thả'], 'Đức tính đẹp nhất trong mái ấm gia đình!'],

  // Tuần 23
  [23, '🏫', 'Nơi có bảng đen, phấn trắng, thầy cô và bạn bè mến yêu', 'mái trường', ['bến tàu', 'cửa hàng', 'nhà máy'], 'Chủ điểm lớn của Tuần 23 và Tuần 24!'],
  [23, '👩‍🏫', 'Người ân cần cầm tay nắn nót dạy bé từng con chữ đầu tiên', 'cô giáo', ['ca sĩ', 'đầu bếp', 'phi công'], 'Người mẹ hiền thứ hai của học sinh lớp 1!'],
  [23, '🌸', 'Bông hoa nở đẹp nhờ tình cảm chân thành và sự chăm chút', 'hoa yêu thương', ['hòn sỏi', 'đám mây', 'cơn gió'], 'Tên bài đọc rất hay ở Tuần 23!'],
  [23, '🛣️', 'Con đường uốn lượn rợp bóng cây đưa bé tới lớp mỗi sáng', 'đường đến trường', ['bãi đỗ xe', 'phòng bếp', 'nhà kho'], 'Hình ảnh đẹp trong bài thơ Đi học!'],
  [23, '📚', 'Gồm nhiều bài đọc hay giúp bé mở mang kiến thức mỗi ngày', 'sách Tiếng Việt', ['tờ lịch', 'hộp màu', 'cái thước'], 'Quyển sách thân thiết của học sinh lớp 1!'],
  [23, '🪴', 'Đặt trước hiên lớp, các bạn thay nhau tưới nước mỗi sáng', 'chậu hoa', ['cặp sách', 'hộp bút', 'thùng rác'], 'Giúp trường lớp thêm xanh tươi!'],
  [23, '📏', 'Đồ dùng phẳng có vạch số giúp bé kẻ đường thẳng tắp', 'thước kẻ', ['bút mực', 'cục tẩy', 'bảng con'], 'Đồ dùng học tập quen thuộc trong hộp bút!'],
  [23, '🖍️', 'Hộp nhiều sắc màu giúp bé vẽ trường lớp và bông hoa', 'bút sáp màu', ['phấn trắng', 'cục tẩy', 'cái kéo'], 'Dùng trong giờ học Mĩ thuật!'],
  [23, '🏫', 'Cảm giác hồi hộp, háo hức ngày đầu mẹ dắt tay tới trường', 'ngày đi học', ['ngày mưa bão', 'đêm khuya', 'buổi đi ngủ'], 'Kỉ niệm đáng nhớ trong bài Tôi đi học!'],
  [23, '🌿', 'Hành động tưới nước, nhặt lá úa giúp cây sân trường xanh tốt', 'chăm sóc cây', ['bẻ cành lá', 'hái hoa bừa', 'giẫm lên cỏ'], 'Việc làm tốt thể hiện tình yêu mái trường!'],

  // Tuần 24
  [24, '🌳', 'Tán lá xòe rộng như chiếc ô xanh che mát cho sân trường', 'cây bàng', ['cây lúa', 'cây cải', 'cây nấm'], 'Loài cây quen thuộc trong bài đọc Tuần 24!'],
  [24, '🥁', 'Đứng trên giá gỗ, đánh vang tiếng tùng tùng gọi học sinh vào lớp', 'bác trống trường', ['cây đàn', 'cái kèn', 'chiếc chuông'], 'Nhân vật thân thương được nhân hóa trong bài đọc Tuần 24!'],
  [24, '🏃', 'Khoảng thời gian các bạn ùa ra sân vui chơi giữa các tiết học', 'giờ ra chơi', ['giờ ngủ trưa', 'buổi tối', 'giờ kiểm tra'], 'Khoảng thời gian sôi nổi nhất ở trường!'],
  [24, '🤸', 'Trò chơi dân gian hai bạn quay dây, bạn ở giữa bật nhảy khéo léo', 'nhảy dây', ['đọc thầm', 'tập viết', 'vẽ tranh'], 'Trò chơi vận động vui khỏe trên sân trường!'],
  [24, '⚽', 'Quả cầu tròn lăn trên sân trong trận đấu giao hữu của các bạn', 'quả bóng', ['cánh diều', 'cục tẩy', 'viên phấn'], 'Dụng cụ chơi thể thao rất được yêu thích!'],
  [24, '🍃', 'Thay màu xanh non mùa xuân, xanh thẫm mùa hè, đỏ thắm mùa đông', 'lá bàng', ['lá lúa', 'lá sen', 'lá dừa'], 'Đặc điểm rất thú vị của cây xanh sân trường!'],
  [24, '🪑', 'Xếp thẳng hàng trong lớp để học sinh ngồi học ngay ngắn', 'bàn ghế', ['cổng trường', 'bồn hoa', 'cột cờ'], 'Đồ dùng lớp học bé cần giữ gìn, không vẽ bậy!'],
  [24, '🗑️', 'Đặt ở góc sân để các bạn bỏ vỏ bánh và giấy vụn đúng nơi quy định', 'thùng rác', ['tủ sách', 'bảng tin', 'giá trống'], 'Giúp sân trường luôn sạch đẹp!'],
  [24, '⏰', 'Báo thời gian chính xác giúp giờ học và giờ nghỉ diễn ra đúng lúc', 'đồng hồ', ['bản đồ', 'bức tranh', 'chậu cây'], 'Thường được treo ngay phía trên bảng lớp!'],
  [24, '🤝', 'Chơi hòa đồng cùng bạn, không chạy xô đẩy gây nguy hiểm', 'chơi an toàn', ['chen lấn nhau', 'leo trèo cao', 'trêu chọc bạn'], 'Quy tắc vàng trong giờ giải lao ở trường!'],

  // Tuần 25
  [25, '🧼', 'Tạo lớp bọt thơm đánh sạch bụi bẩn và vi khuẩn trên tay', 'xà phòng', ['kem đánh răng', 'khăn mặt', 'nước hoa'], 'Dùng kết hợp với nước sạch trước bữa ăn!'],
  [25, '👐', 'Việc nhất thiết phải làm sạch sẽ trước khi ăn và sau khi đi vệ sinh', 'rửa tay', ['xem ti vi', 'chơi game', 'đọc truyện'], 'Tên bài học kĩ năng đầu Tuần 25!'],
  [25, '👋', 'Thể hiện sự ngoan ngoãn khi gặp ông bà, thầy cô và khách đến nhà', 'lời chào', ['tiếng quát', 'cái cau mày', 'lời chê'], 'Bài thơ ngắn ý nghĩa trong Tuần 25!'],
  [25, '🔒', 'Đóng chốt cẩn thận, tuyệt đối không mở cho người lạ khi ở nhà một mình', 'cánh cửa', ['cửa sổ trời', 'ngăn bàn', 'hộp bút'], 'Kĩ năng bảo vệ bản thân trong bài Khi mẹ vắng nhà!'],
  [25, '🚰', 'Mở vừa đủ nước để làm ướt tay và tráng sạch bọt xà phòng', 'vòi nước', ['bóng đèn', 'cái quạt', 'chiếc chuông'], 'Nhớ khóa chặt sau khi dùng để tiết kiệm nước!'],
  [25, '🧻', 'Dùng để thấm khô đôi tay vừa rửa sạch thơm tho', 'khăn sạch', ['giấy nháp', 'vải bẩn', 'lá khô'], 'Bước cuối cùng sau khi rửa tay!'],
  [25, '📞', 'Thiết bị giúp bé gọi ngay cho bố mẹ khi có việc cần hỏi ý kiến', 'điện thoại', ['tờ báo', 'quyển truyện', 'thước kẻ'], 'Bé nên ghi nhớ số liên lạc của bố mẹ!'],
  [25, '🙅', 'Người không quen biết, bé không cung cấp địa chỉ nhà hay mở cửa cho vào', 'người lạ', ['ông bà', 'cô giáo', 'bố mẹ'], 'Cần hết sức cảnh giác để giữ an toàn!'],
  [25, '🍽️', 'Ngồi vào bàn ăn với đôi tay thơm sạch giúp bụng luôn khỏe mạnh', 'bữa ăn ngon', ['giấc ngủ sâu', 'chuyến đi chơi', 'buổi tập hát'], 'Lợi ích trực tiếp của việc vệ sinh tay!'],
  [25, '🙇', 'Nói năng dịu dàng, có thưa gửi với người lớn tuổi', 'lễ phép', ['nóng nảy', 'bướng bỉnh', 'lơ đãng'], 'Phẩm chất đáng khen của học sinh ngoan!'],

  // Tuần 26
  [26, '🚦', 'Đứng ở ngã tư có ba màu đỏ, vàng, xanh chỉ dẫn người đi đường', 'đèn giao thông', ['đèn bàn học', 'đèn ngủ', 'đèn pin'], 'Bài học an toàn đường phố trong Tuần 26!'],
  [26, '👮', 'Người mặc sắc phục đáng tin cậy mà bé có thể nhờ giúp khi bị lạc', 'chú công an', ['người đi đường lạ', 'bạn nhỏ', 'con vật'], 'Bài học kĩ năng Nếu không may bị lạc!'],
  [26, '🔴', 'Sáng lên báo hiệu mọi phương tiện phải dừng lại ngay trước vạch', 'đèn đỏ', ['đèn xanh', 'đèn vàng', 'đèn trắng'], 'Màu tín hiệu yêu cầu dừng xe!'],
  [26, '🟡', 'Báo hiệu chuẩn bị chuyển sang màu dừng, xe cần giảm tốc độ', 'đèn vàng', ['đèn đỏ', 'đèn xanh', 'đèn tím'], 'Màu tín hiệu nằm ở chính giữa cột đèn!'],
  [26, '🟢', 'Bật sáng báo hiệu người và phương tiện được phép đi qua', 'đèn xanh', ['đèn đỏ', 'đèn vàng', 'đèn cam'], 'Màu tín hiệu cho phép tiếp tục di chuyển!'],
  [26, '😌', 'Điều đầu tiên cần giữ khi lỡ rời tay bố mẹ ở nơi đông người', 'bình tĩnh', ['chạy lung tung', 'đi theo người lạ', 'la hét hoảng loạn'], 'Giữ đầu óc tỉnh táo sẽ tìm được cách xử lí đúng!'],
  [26, '🛡️', 'Người mặc đồng phục trực ở cổng siêu thị, trung tâm thương mại', 'chú bảo vệ', ['người bán bóng', 'khách qua đường', 'người lạ mặt'], 'Một người lớn đáng tin cậy bé có thể nhờ gọi bố mẹ!'],
  [26, '🪖', 'Đội cài quai chắc chắn khi ngồi sau xe máy của bố mẹ', 'mũ bảo hiểm', ['mũ len', 'mũ giấy', 'nón lá'], 'Bảo vệ an toàn cho vùng đầu khi đi đường!'],
  [26, '🦓', 'Lối sơn kẻ sọc trắng dành riêng cho người đi bộ băng qua đường', 'vạch kẻ đường', ['lòng đường xe chạy', 'bãi cỏ', 'vỉa hè'], 'Người đi bộ qua đường cần đi đúng lối này!'],
  [26, '📱', 'Dãy số quan trọng của bố mẹ mà bé cần thuộc lòng phòng khi cần', 'số điện thoại', ['biển số nhà', 'giờ ra chơi', 'ngày sinh nhật'], 'Giúp chú công an hoặc bảo vệ liên hệ với gia đình bé!'],

  // Tuần 27
  [27, '🐜', 'Bé nhỏ nhưng dũng cảm cắn vào chân thợ săn cứu bạn chim khỏi nguy hiểm', 'con kiến', ['con ong', 'con bướm', 'con dế'], 'Nhân vật nhỏ bé trong bài Kiến và chim bồ câu!'],
  [27, '🕊️', 'Nhanh trí thả chiếc lá xuống dòng nước làm phao cứu bạn kiến nhỏ', 'chim bồ câu', ['chim đại bàng', 'con vịt', 'con ngỗng'], 'Loài chim tốt bụng trong truyện ngụ ngôn Tuần 27!'],
  [27, '🌱', 'Ẩn sâu dưới mặt đất, âm thầm hút nước nuôi toàn bộ thân và lá xanh', 'rễ cây', ['bông hoa', 'quả chín', 'đám mây'], 'Nhân vật chính trong bài thơ Câu chuyện của rễ!'],
  [27, '🐺', 'Tỏ vẻ hung dữ hỏi sóc vì sao lúc nào cũng vui vẻ trên cành cao', 'con sói', ['con thỏ', 'con nai', 'con cừu'], 'Nhân vật trong bài Câu hỏi của sói!'],
  [27, '🐿️', 'Thông minh, tự tin trả lời rõ ràng vì sao mình luôn sống vui vẻ', 'con sóc', ['con gấu', 'con voi', 'con rùa'], 'Bạn nhỏ đuôi xù nhanh nhẹn sống trên cây!'],
  [27, '🍂', 'Nổi nhẹ trên mặt suối giúp kiến trèo lên bờ an toàn', 'chiếc lá', ['hòn đá nặng', 'cục sắt', 'viên gạch'], 'Vật chim bồ câu thả xuống dòng nước!'],
  [27, '🤝', 'Khi ta giúp người lúc khó khăn, ta cũng sẽ nhận lại yêu thương', 'lòng biết ơn', ['sự ích kỉ', 'thói kiêu ngạo', 'lòng ghen tị'], 'Bài học sâu sắc từ truyện Kiến và chim bồ câu!'],
  [27, '💧', 'Chất quý giá dưới lòng đất mà bộ rễ ngày đêm hút lên nuôi cây', 'nước và chất màu', ['cát sỏi', 'khói bụi', 'ánh đèn'], 'Giúp cây cối vươn cao, xanh lá, ra hoa!'],
  [27, '🌳', 'Không chỉ làm đẹp, cây lớn được là nhờ bộ rễ bền bỉ dưới đất', 'cây xanh', ['bức tường', 'ngôi nhà', 'con đường'], 'Cần chăm sóc và bảo vệ mỗi ngày!'],
  [27, '💬', 'Khôn ngoan, giữ sự điềm tĩnh khi đối diện tình huống khó xử', 'tự tin', ['rụt rè', 'sợ hãi', 'nóng giận'], 'Cách ứng xử hay của bạn sóc nhỏ!'],

  // Tuần 28
  [28, '🐑', 'Đàn vật hiền lành lông trắng được chú bé đưa lên đồi ăn cỏ', 'đàn cừu', ['đàn cá', 'đàn ong', 'đàn kiến'], 'Gắn liền với câu chuyện Chú bé chăn cừu!'],
  [28, '⭐', 'Luôn nói đúng sự thật để giữ vững niềm tin của mọi người xung quanh', 'trung thực', ['dối trá', 'kiêu căng', 'lười biếng'], 'Bài học lớn nhất từ chuyện Chú bé chăn cừu!'],
  [28, '📣', 'Âm thanh dội ngược trở lại y hệt lời mình vừa gọi vào vách đá', 'tiếng vọng', ['tiếng trống', 'tiếng chuông', 'tiếng mưa'], 'Hiện tượng âm thanh kì thú ở vách núi trong bài đọc cuối Tuần 28!'],
  [28, '⛰️', 'Bức tường đá tự nhiên cao lớn làm dội lại lời nói của bạn nhỏ', 'vách núi', ['mặt hồ', 'cánh đồng', 'sân trường'], 'Nơi xảy ra câu chuyện ở cuối Tuần 28!'],
  [28, '👨‍🌾', 'Những người dân tốt bụng từng chạy tới giúp nhưng mất niềm tin vì bị lừa', 'bác nông dân', ['chú phi công', 'cô ca sĩ', 'anh họa sĩ'], 'Nhân vật trong truyện Chú bé chăn cừu!'],
  [28, '💬', 'Nói điều dịu dàng, thân thiện thì sẽ nhận lại lời đáp ấm áp', 'lời nói đẹp', ['lời gắt gỏng', 'tiếng quát mắng', 'lời trêu chọc'], 'Thông điệp ý nghĩa từ bài Tiếng vọng của núi!'],
  [28, '❌', 'Kêu cứu giả nhiều lần khiến lúc gặp nguy thật không ai còn tin', 'nói dối', ['giúp bạn', 'lễ phép', 'chăm học'], 'Thói quen xấu tuyệt đối cần tránh xa!'],
  [28, '😊', 'Nở trên môi cùng lời chào thân thiện khiến ai cũng yêu quý', 'nụ cười', ['cái nhăn mặt', 'tiếng thở dài', 'nỗi giận'], 'Biểu cảm ấm áp lan tỏa niềm vui!'],
  [28, '💖', 'Điều quý giá dễ mất đi nếu ta không giữ chữ tín', 'niềm tin', ['đồ chơi', 'cái mũ', 'viên bi'], 'Cần vun đắp bằng sự chân thành mỗi ngày!'],
  [28, '🌿', 'Sườn đồi xanh rì nơi đàn cừu thảnh thơi gặm cỏ mỗi ngày', 'bãi cỏ', ['mặt biển', 'sân gạch', 'mái ngói'], 'Khung cảnh mở đầu truyện Chú bé chăn cừu!'],

  // Tuần 29
  [29, '🐦', 'Loài chim có sải cánh rộng bay lượn suốt ngày trên mặt biển bao la', 'chim hải âu', ['chim sâu', 'gà mái', 'vịt bầu'], 'Nhân vật chính trong bài Loài chim của biển cả!'],
  [29, '🌈', 'Hiện tượng thiên nhiên tuyệt đẹp gồm đỏ, cam, vàng, lục, lam, chàm, tím', 'cầu vồng', ['mặt trăng', 'cơn bão', 'đám mây'], 'Vẻ đẹp bảy sắc kì diệu xuất hiện sau cơn mưa khi có nắng!'],
  [29, '🐯', 'Loài thú lớn có bộ lông vằn oai phong, chạy rất nhanh trong rừng sâu', 'con hổ', ['con thỏ', 'con sóc', 'con rùa'], 'Được mệnh danh là Chúa tể rừng xanh!'],
  [29, '🌊', 'Nơi rộng lớn có sóng vỗ rì rào và nhiều loài cá sinh sống', 'biển cả', ['ao nhỏ', 'chậu nước', 'giếng làng'], 'Môi trường sống quen thuộc của chim hải âu!'],
  [29, '🌧️', 'Thường xuất hiện trước khi cầu vồng rực rỡ hiện lên trên nền trời', 'cơn mưa rào', ['trời hạn hán', 'đêm không mây', 'sương muối'], 'Khi có nắng chiếu qua hạt mưa sẽ thấy cầu vồng!'],
  [29, '🌲', 'Ngôi nhà chung xanh mát của hổ, hươu, chim muông cần được bảo vệ', 'rừng xanh', ['nhà ga', 'phố thị', 'bến xe'], 'Cần chung tay giữ gìn, không săn bắt thú quý!'],
  [29, '⛵', 'Vượt sóng ra khơi, thường gặp đàn hải âu bay theo làm bạn', 'con tàu biển', ['xe đạp', 'xe máy', 'xích lô'], 'Phương tiện quen thuộc trên đại dương!'],
  [29, '🐟', 'Bơi từng đàn dưới làn nước xanh, là nguồn thức ăn của chim biển', 'đàn cá', ['đàn kiến', 'đàn gà', 'đàn cừu'], 'Sinh vật quen thuộc dưới biển cả!'],
  [29, '☁️', 'Trôi nhẹ bồng bềnh trên nền trời xanh sau cơn mưa', 'đám mây', ['hòn đá', 'gốc cây', 'con đường'], 'Tạo nên bức tranh bầu trời thật thơ mộng!'],
  [29, '🛡️', 'Hành động giữ gìn môi trường sống, không săn bắt các loài vật quý hiếm', 'bảo vệ thiên nhiên', ['chặt phá rừng', 'xả rác xuống biển', 'bẫy chim thú'], 'Thông điệp nhân văn của chủ điểm Tuần 29!'],

  // Tuần 30
  [30, '🌿', 'Cành rủ mềm mại, biết uốn mình theo gió bão nên luôn vững vàng', 'cây liễu', ['cây khô', 'cành gãy', 'cột gỗ'], 'Loài cây dẻo dai trong bài đọc cuối Tuần 30!'],
  [30, '🏆', 'Ngày hội sôi nổi để các loài vật thể hiện khả năng đặc biệt của mình', 'cuộc thi tài năng', ['buổi đi ngủ', 'trận mưa đá', 'ngày mất điện'], 'Tên bài đọc rất thú vị ở Tuần 30!'],
  [30, '🐒', 'Khả năng leo trèo cực nhanh thoăn thoắt từ cành này sang cành khác', 'con khỉ', ['con rùa', 'con cá', 'con vịt'], 'Loài vật có tài năng leo trèo tuyệt đỉnh!'],
  [30, '🦚', 'Xòe bộ lông đuôi lộng lẫy rực rỡ sắc màu trình diễn điệu múa đẹp', 'con công', ['con quạ', 'con chuột', 'con lợn'], 'Loài chim nổi tiếng với tài múa tuyệt đẹp!'],
  [30, '🐦', 'Cất tiếng hót lảnh lót trong trẻo làm say mê cả khu rừng', 'chim họa mi', ['con cua', 'con ếch', 'con ốc'], 'Nghệ sĩ ca hát tài ba của rừng xanh!'],
  [30, '🌪️', 'Thử thách dữ dội khiến cây cứng giòn gãy cành nhưng cây liễu vẫn đứng vững', 'cơn bão lớn', ['giọt sương mai', 'cơn gió nhẹ', 'tia nắng ấm'], 'Thử thách trong câu chuyện Cây liễu dẻo dai!'],
  [30, '🦌', 'Bốn chân thon dài giúp chạy băng băng qua cánh rừng', 'con hươu', ['con ốc sên', 'con rùa', 'con cá'], 'Loài thú chạy nhanh trong rừng xanh!'],
  [30, '💪', 'Đặc tính mềm mại nhưng cực kì bền bỉ giúp vượt qua gió lớn', 'dẻo dai', ['giòn gãy', 'yếu ớt', 'nóng vội'], 'Từ khóa quan trọng trong tên bài đọc Tuần 30!'],
  [30, '🌟', 'Mỗi loài vật cũng như mỗi bạn nhỏ đều có thế mạnh riêng đáng quý', 'tài năng riêng', ['sự ganh tị', 'tính kiêu ngạo', 'lời chê bai'], 'Bài học tôn trọng bản thân và bạn bè!'],
  [30, '🌳', 'Chăm tưới nước, giữ gốc sạch để cây cối mãi xanh tươi tỏa bóng', 'giữ gìn cây xanh', ['bẻ cành non', 'khắc chữ lên thân', 'nhổ cây con'], 'Việc làm tốt giúp thiên nhiên thêm tươi đẹp!'],

  // Tuần 31
  [31, '☀️', 'Chiếu nhẹ qua khung cửa sổ đánh thức hoa cỏ và các bạn nhỏ mỗi sớm', 'tia nắng', ['hạt mưa', 'bông tuyết', 'bóng tối'], 'Luồng sáng ấm áp của mặt trời buổi sớm mai trong bài thơ Tuần 31!'],
  [31, '🌅', 'Khoảnh khắc tuyệt đẹp khi mặt trời ló rạng mở ra một ngày tràn đầy sức sống', 'ngày mới', ['đêm khuya', 'trời bão', 'giờ đi ngủ'], 'Tên bài đọc tươi vui ở Tuần 31!'],
  [31, '💭', 'Những hình ảnh ngọt ngào lung linh hiện lên khi bé ngủ ngon giấc', 'giấc mơ', ['bài tập', 'tờ giấy', 'chiếc cặp'], 'Thế giới tưởng tượng dịu êm khi bé chìm vào giấc ngủ!'],
  [31, '🐓', 'Cất vang tiếng gáy ò ó o báo hiệu trời đã sáng rõ', 'gà trống', ['mèo con', 'chó con', 'cá vàng'], 'Chiếc đồng hồ báo thức tự nhiên ở làng quê!'],
  [31, '💧', 'Long lanh như hạt ngọc nhỏ đậu trên cánh hoa, ngọn cỏ sáng sớm', 'giọt sương', ['viên phấn', 'hạt cát', 'hòn sỏi'], 'Vẻ đẹp tinh khôi của buổi sáng mai!'],
  [31, '🐝', 'Thức dậy thật sớm bay ra vườn hoa tìm mật ngọt', 'chú ong chăm chỉ', ['con dơi', 'con cú', 'con chuột'], 'Tấm gương lao động tích cực đầu ngày!'],
  [31, '❓', 'Bạn nhỏ tò mò đặt bao câu hỏi thú vị về mây, gió, cây cỏ với mẹ', 'hỏi mẹ', ['giận bạn', 'nói dối', 'quên bài'], 'Tên bài thơ dễ thương cuối Tuần 31!'],
  [31, '⏰', 'Thói quen thức dậy sớm, vệ sinh cá nhân và ăn sáng đủ bữa trước khi tới lớp', 'đi học đúng giờ', ['ngủ nướng muộn', 'bỏ bữa sáng', 'quên sách vở'], 'Thói quen tốt giúp bắt đầu ngày mới tràn năng lượng!'],
  [31, '🦋', 'Dập dờn đôi cánh rực rỡ bay quanh khóm hoa buổi sớm mai', 'bướm xinh', ['con kiến', 'con cá', 'con ốc'], 'Tô điểm cho bức tranh buổi sáng tươi đẹp!'],
  [31, '🪟', 'Mở rộng đón ánh nắng ban mai và làn gió trong lành vào phòng', 'cửa sổ', ['tủ quần áo', 'ngăn kéo', 'cái gương'], 'Nơi ánh nắng sớm ghé thăm căn phòng bé!'],

  // Tuần 32
  [32, '🦢', 'Bay dập dờn trắng muốt trên cánh đồng lúa xanh và đầm nước yên bình', 'những cánh cò', ['đàn gà rừng', 'bầy sói', 'đàn khỉ'], 'Tên bài đọc giàu chất thơ đầu Tuần 32!'],
  [32, '🌺', 'Nở từng chùm đỏ rực cả góc sân trường báo hiệu sắp đến kì nghỉ hè', 'hoa phượng', ['hoa đào', 'hoa mai', 'hoa tuyết'], 'Loài hoa học trò xuất hiện cuối Tuần 32!'],
  [32, '☀️', 'Khoảng thời gian yên ả với tiếng võng kẽo kẹt và tiếng ve râm ran', 'buổi trưa hè', ['đêm giao thừa', 'buổi sáng đông', 'chiều mưa bão'], 'Tên bài thơ êm dịu ở Tuần 32!'],
  [32, '🪲', 'Ẩn mình trong tán lá xanh cất lên dàn đồng ca râm ran mỗi mùa hạ', 'chú ve sầu', ['con cá vàng', 'con rùa', 'con thỏ'], 'Âm thanh đặc trưng của mùa hè!'],
  [32, '🪷', 'Nở hồng thắm thơm ngát giữa đầm nước xanh mát ngày hạ', 'hoa sen', ['hoa đào', 'hoa mai', 'hoa ban'], 'Loài hoa mùa hè thanh cao, ngát hương!'],
  [32, '🌾', 'Trải dài bát ngát, nơi đàn cò trắng kiếm ăn và nghỉ chân', 'cánh đồng lúa', ['nhà cao tầng', 'sân bay', 'bãi gửi xe'], 'Khung cảnh làng quê yên bình trong bài đọc!'],
  [32, '🍉', 'Quả tròn vỏ xanh ruột đỏ mọng nước giải nhiệt ngày nắng nóng', 'dưa hấu', ['củ khoai', 'hạt tiêu', 'củ tỏi'], 'Trái cây giải khát tuyệt vời mùa hè!'],
  [32, '🏖️', 'Khoảng thời gian vui chơi, nghỉ ngơi bổ ích sau khi hoàn thành lớp 1', 'kì nghỉ hè', ['tuần thi cử', 'ngày khai giảng', 'đêm Trung thu'], 'Mùa mà học sinh nào cũng háo hức chờ đón!'],
  [32, '👒', 'Đội khi đi dưới trời nắng trưa để bảo vệ sức khỏe không bị cảm nắng', 'chiếc mũ rộng vành', ['khăn quàng cổ', 'áo len dày', 'găng tay'], 'Đồ dùng hữu ích khi ra ngoài ngày hè!'],
  [32, '🌿', 'Giữ yên tĩnh, không xả rác xuống ao đầm để chim cò có nơi sinh sống', 'bảo vệ môi trường', ['ném đá dọa chim', 'xả rác xuống hồ', 'hái hoa phượng bừa'], 'Hành động đẹp của học sinh yêu thiên nhiên!'],

  // Tuần 33
  [33, '💡', 'Lanh lợi, nhanh trí đưa ra lời giải xuất sắc trước những thử thách khó', 'cậu bé thông minh', ['chú bé chăn cừu', 'bạn voi con', 'chú thỏ trắng'], 'Tên câu chuyện dân gian nổi tiếng đầu Tuần 33!'],
  [33, '🧑‍🚒', 'Mặc bộ đồ chống cháy, dũng cảm lao vào dập tắt đám cháy bảo vệ mọi người', 'lính cứu hỏa', ['ca sĩ', 'họa sĩ', 'nhạc sĩ'], 'Nghề nghiệp cao quý trong bài đọc Tuần 33!'],
  [33, '🚒', 'Sơn màu đỏ nổi bật, có còi hú, thang dài và vòi phun nước cực mạnh', 'xe cứu hỏa', ['xe đạp', 'xe xích lô', 'thuyền nan'], 'Phương tiện chuyên dụng của đội phòng cháy chữa cháy!'],
  [33, '📞', 'Số điện thoại khẩn cấp cần gọi ngay khi phát hiện có hỏa hoạn', 'số 114', ['số 100', 'số 200', 'số 500'], 'Con số quan trọng bé học được ở bài Lính cứu hỏa!'],
  [33, '👩‍⚕️', 'Khoác áo blouse trắng tận tâm chăm sóc và chữa lành bệnh cho mọi người', 'bác sĩ', ['phi công', 'đầu bếp', 'thợ mộc'], 'Một nghề nghiệp cao quý nhiều bạn nhỏ mơ ước!'],
  [33, '👩‍🏫', 'Truyền đạt tri thức và tình yêu thương cho biết bao thế hệ học trò', 'cô giáo', ['ngư dân', 'phi công', 'lính cứu hỏa'], 'Nghề trồng người vô cùng đáng kính trọng!'],
  [33, '🧑‍✈️', 'Điều khiển máy bay đưa hành khách an toàn vượt qua bầu trời rộng lớn', 'phi công', ['bác sĩ', 'nông dân', 'họa sĩ'], 'Nghề nghiệp gắn với bầu trời xanh!'],
  [33, '🔥', 'Rất nguy hiểm, có thể gây bỏng và cháy lớn nên trẻ nhỏ không được nghịch', 'ngọn lửa', ['giọt sương', 'cánh hoa', 'viên phấn'], 'Cần tránh xa diêm, bật lửa để giữ an toàn!'],
  [33, '🌟', 'Mỗi bạn nhỏ đều ấp ủ mong muốn làm một công việc có ích khi trưởng thành', 'ước mơ nghề nghiệp', ['trò đùa nghịch', 'cơn giận dỗi', 'sự lười biếng'], 'Chủ đề của bài thơ Lớn lên bạn làm gì?'],
  [33, '🧑‍🎨', 'Khéo léo cầm cọ vẽ nên những bức tranh tươi đẹp tô điểm cuộc sống', 'họa sĩ', ['bác sĩ', 'công an', 'kĩ sư'], 'Nghề nghiệp giàu trí tưởng tượng và sắc màu!'],

  // Tuần 34
  [34, '🏔️', 'Những thửa ruộng uốn lượn xếp từng bậc tuyệt đẹp trên sườn núi Tây Bắc', 'ruộng bậc thang', ['bãi biển', 'công viên', 'nhà ga'], 'Cảnh đẹp nổi tiếng ở Sa Pa trong bài đọc Tuần 34!'],
  [34, '🏝️', 'Cát trắng mịn, nước trong xanh ở phường An Hải, thành phố Đà Nẵng', 'biển Mỹ Khê', ['núi Sa Pa', 'hồ Gươm', 'rừng Cúc Phương'], 'Bãi biển nổi tiếng của Đà Nẵng theo tài liệu GDĐP!'],
  [34, '🏛️', 'Di tích lịch sử nổi tiếng thuộc phường Hải Châu, thành phố Đà Nẵng', 'Thành Điện Hải', ['chợ quê', 'công viên nước', 'nhà ga mới'], 'Công trình lịch sử đáng tự hào của Đà Nẵng!'],
  [34, '💐', 'Tấm lòng trân trọng, ghi nhớ công lao của ông bà, thầy cô và các anh hùng', 'lòng biết ơn', ['sự quên lãng', 'thói ích kỉ', 'lòng ghen tị'], 'Chủ đề sâu sắc của bài thơ Nhớ ơn!'],
  [34, '🌾', 'Vào mùa thu hoạch, cả sườn núi Sa Pa rực lên màu vàng óng ả', 'lúa chín vàng', ['hoa phượng đỏ', 'mây xám đen', 'lá khô nâu'], 'Vẻ đẹp trù phú của ruộng bậc thang!'],
  [34, '🚢', 'Đưa du khách ngắm nhìn biển đảo trong xanh và phong cảnh đất nước', 'du lịch biển', ['leo núi tuyết', 'đi học thêm', 'ngồi xem ti vi'], 'Tên bài đọc nổi bật ở Tuần 34!'],
  [34, '🇻🇳', 'Hình chữ S thân thương có núi cao, đồng bằng và bờ biển dài tươi đẹp', 'đất nước Việt Nam', ['một căn phòng', 'một sân bóng', 'một khu chợ'], 'Quê hương mà chúng em luôn yêu quý, tự hào!'],
  [34, '🐚', 'Những vật nhỏ xinh xắn sóng đánh dạt lên bãi cát trắng ven biển', 'vỏ sò biển', ['hạt ngô', 'viên phấn', 'chiếc lá bàng'], 'Kỉ vật thiên nhiên thường gặp khi dạo chơi bãi biển!'],
  [34, '🧹', 'Không vứt túi ni lông xuống cát hay nước biển khi đi tham quan', 'giữ biển sạch đẹp', ['xả rác ra bãi cát', 'bẻ san hô', 'vứt vỏ chai xuống nước'], 'Hành động văn minh của du khách nhỏ tuổi!'],
  [34, '🗺️', 'Giúp bé khám phá tên các vùng đất, danh lam thắng cảnh quê hương', 'bản đồ', ['tờ lịch', 'cái thước', 'hộp bút'], 'Đồ dùng học tập giúp nhận biết địa danh đất nước!'],

  // Tuần 35
  [35, '🎓', 'Thành quả xứng đáng sau 35 tuần học tập chăm chỉ năm lớp 1', 'hoàn thành lớp 1', ['mới đi mẫu giáo', 'quên hết bài', 'bỏ học giữa chừng'], 'Dấu mốc thật đáng tự hào vào cuối năm học!'],
  [35, '💌', 'Tấm thiệp xinh bé ghi lời cảm ơn và lời chúc gửi thầy cô, bố mẹ', 'bưu thiếp yêu thương', ['tờ giấy nháp', 'cái bảng đen', 'thùng rác'], 'Món quà tinh thần vô cùng ấm áp!'],
  [35, '📖', 'Rèn luyện đọc trơn, hiểu nội dung và kể lại chuyện hay mỗi ngày', 'kĩ năng đọc', ['trò chơi điện tử', 'xem hoạt hình', 'ngủ trưa'], 'Kĩ năng quan trọng giúp bé học giỏi Tiếng Việt!'],
  [35, '✍️', 'Viết chữ nắn nót, đúng quy tắc chính tả và đặt đúng dấu thanh', 'kĩ năng viết', ['chạy nhảy', 'bơi lội', 'ca hát'], 'Giúp bài vở của bé luôn sạch đẹp, chính xác!'],
  [35, '👂', 'Chăm chú lắng nghe thầy cô, bạn bè và trả lời câu hỏi rõ ràng', 'nói và nghe', ['nói chuyện riêng', 'lơ đãng', 'ngắt lời bạn'], 'Kĩ năng giao tiếp tốt được đánh giá cuối năm!'],
  [35, '🌟', 'Tám chủ điểm giàu yêu thương từ bạn bè, gia đình đến quê hương đất nước', 'Tiếng Việt lớp 1', ['trò chơi xếp hình', 'bản tin thời tiết', 'thực đơn bữa ăn'], 'Môn học giúp bé thêm yêu tiếng nói quê hương!'],
  [35, '🌳', 'Yêu cây xanh, bảo vệ loài vật và giữ môi trường sống sạch trong lành', 'sống xanh sạch', ['xả rác bừa bãi', 'bẻ cành hái hoa', 'phá tổ chim'], 'Bài học xuyên suốt các chủ điểm thiên nhiên!'],
  [35, '🚦', 'Tuân thủ đèn giao thông, rửa tay sạch và biết cách tự bảo vệ mình', 'kĩ năng an toàn', ['chạy xuống lòng đường', 'mở cửa cho người lạ', 'nghịch lửa'], 'Những điều bổ ích em cần nhớ mỗi ngày!'],
  [35, '👨‍👩‍👧‍👦', 'Biết kính yêu ông bà, hiếu thảo với cha mẹ và nhường nhịn em nhỏ', 'con ngoan', ['trẻ bướng bỉnh', 'bạn hay nói dối', 'người ích kỉ'], 'Niềm hạnh phúc lớn nhất của gia đình!'],
  [35, '🏅', 'Luôn trung thực, dũng cảm, chăm chỉ và biết sẻ chia với mọi người', 'trò giỏi', ['bạn đi học muộn', 'bạn hay quên vở', 'bạn hay trêu bạn'], 'Mục tiêu đẹp mà mọi bạn nhỏ đều hướng tới!'],
];

export const TV11_WEEKLY_HK2: WeeklyHk2PuzzleWordQuestion[] = TV11_HK2_SEEDS.map(
  ([week, imageEmoji, clue, correctAnswer, distractors, hint], idx) => ({
    id: `pw-hk2-w${week}-${(idx % 10) + 1}`,
    week,
    semester: 'hk2',
    imageEmoji,
    clue,
    correctAnswer,
    options: rotateOptions([correctAnswer, ...distractors], idx + week),
    prompt: 'Bé hãy lật mảnh ghép, đọc manh mối và đoán đúng từ ngữ nhé:',
    hint,
  })
);

// =========================================================================
// 4. TV-12: TÌM TỪ THEO TRANH (TUẦN 19 – TUẦN 35: 170 CÂU)
// [week, emoji, correctAnswer, distractors(3), safeHint]
// =========================================================================
type Tv12Seed = [number, string, string, [string, string, string], string];

const TV12_HK2_SEEDS: Tv12Seed[] = [
  // Tuần 19
  [19, '🎒', 'Cặp sách lớp 1', ['Đôi giày thể thao', 'Chiếc mũ vải', 'Hộp sữa tươi'], 'Đồ dùng học sinh đeo trên vai tới lớp!'],
  [19, '🐇', 'Chú thỏ tai dài', ['Chú mèo mướp', 'Chú vịt vàng', 'Chú gà con'], 'Nhân vật có đôi tai rất thính trong bài học tuần này!'],
  [19, '✈️', 'Máy bay trên trời', ['Tàu hỏa đường ray', 'Xe đạp hai bánh', 'Thuyền buồm'], 'Phương tiện sải cánh bay cao cùng làn gió!'],
  [19, '🪁', 'Cánh diều đón gió', ['Quả bóng tròn', 'Chiếc đèn lồng', 'Cái ô che mưa'], 'Đồ chơi bay bổng giữa trời nhờ có gió!'],
  [19, '📘', 'Quyển vở ô li', ['Cây thước kẻ', 'Cục tẩy trắng', 'Bảng con'], 'Dùng để bé nắn nót viết từng dòng chữ!'],
  [19, '✏️', 'Bút chì nhọn', ['Cái kéo giấy', 'Hộp sáp màu', 'Cặp sách mới'], 'Đồ dùng quen thuộc để tập viết chữ!'],
  [19, '👂', 'Đôi tai thính', ['Đôi mắt sáng', 'Bàn tay xinh', 'Đôi chân khỏe'], 'Bộ phận giúp nghe âm thanh thật rõ!'],
  [19, '🌬️', 'Cơn gió mát', ['Tia nắng vàng', 'Hạt mưa rơi', 'Đám mây trắng'], 'Thổi làm mát dịu không khí và xoay chong chóng!'],
  [19, '👦', 'Bạn học sinh nam', ['Ông nội tóc bạc', 'Bác nông dân', 'Chú bộ đội'], 'Một bạn nhỏ lớp 1 chăm ngoan!'],
  [19, '👧', 'Bạn học sinh nữ', ['Bà ngoại hiền', 'Cô đầu bếp', 'Bác bảo vệ'], 'Một bạn nhỏ lớp 1 dễ thương!'],

  // Tuần 20
  [20, '🐘', 'Chú voi con', ['Chú hổ vằn', 'Chú gấu trắng', 'Chú ngựa nâu'], 'Nhân vật chính trong bữa tiệc sinh nhật vui vẻ!'],
  [20, '🎂', 'Bánh sinh nhật', ['Bát phở nóng', 'Đĩa cơm trắng', 'Ổ bánh mì'], 'Chiếc bánh kem có cắm nến mừng tuổi mới!'],
  [20, '🎁', 'Hộp quà xinh', ['Hộp bút chì', 'Cặp sách đỏ', 'Giỏ đựng quả'], 'Bọc giấy đẹp thắt nơ tặng bạn thân!'],
  [20, '🏆', 'Giải thưởng tình bạn', ['Quyển truyện tranh', 'Cái đồng hồ', 'Chiếc bảng đen'], 'Chiếc cúp vàng vinh danh sự đoàn kết!'],
  [20, '🎈', 'Chùm bóng bay', ['Chùm nho tím', 'Giỏ táo đỏ', 'Bó hoa cúc'], 'Nhiều màu rực rỡ trang trí buổi tiệc!'],
  [20, '🤝', 'Bắt tay thân thiện', ['Chạy thi nhanh', 'Nhảy dây đều', 'Đọc sách thầm'], 'Cử chỉ gắn kết giữa những người bạn tốt!'],
  [20, '🕯️', 'Ngọn nến sáng', ['Bóng đèn tròn', 'Ngôi sao đêm', 'Tia nắng sớm'], 'Thắp lung linh trên mặt bánh kem!'],
  [20, '🎉', 'Pháo giấy chúc mừng', ['Hạt mưa phùn', 'Chiếc lá rơi', 'Bông tuyết trắng'], 'Tạo không khí rộn ràng trong ngày vui!'],
  [20, '🎵', 'Nốt nhạc vui tươi', ['Con chữ đẹp', 'Phép tính đúng', 'Bức tranh màu'], 'Giai điệu các bạn cùng hòa ca!'],
  [20, '🧁', 'Bánh kem nhỏ', ['Quả chuối chín', 'Củ cà rốt', 'Bắp ngô vàng'], 'Món bánh ngọt xinh xắn trên bàn tiệc!'],

  // Tuần 21
  [21, '🖐️', 'Bàn tay ấm áp', ['Đôi chân nhỏ', 'Đôi tai dài', 'Cái mũi xinh'], 'Nơi mẹ đặt nụ hôn yêu thương cho con!'],
  [21, '⛰️', 'Ngọn núi cao xanh', ['Bãi cát vàng', 'Cánh đồng lúa', 'Dòng sông dài'], 'Cảnh đẹp hùng vĩ cả nhà cùng tới thăm!'],
  [21, '👨‍👩‍👧‍👦', 'Gia đình hạnh phúc', ['Lớp học vui', 'Sân chơi lớn', 'Nhà ga đông'], 'Bố mẹ và các con bên nhau thật đầm ấm!'],
  [21, '👶', 'Em bé đáng yêu', ['Anh trai lớn', 'Ông nội già', 'Cô giáo hiền'], 'Thành viên nhỏ tuổi nhất cần được nhường nhịn!'],
  [21, '🥾', 'Đôi giày leo núi', ['Đôi dép nhựa', 'Chiếc mũ len', 'Cái áo mưa'], 'Giúp bước chân vững chắc khi đi dốc!'],
  [21, '🌲', 'Cây thông xanh', ['Bông hoa sen', 'Cây lúa chín', 'Cây hoa đào'], 'Mọc xanh tốt trên những ngọn núi cao!'],
  [21, '📷', 'Chiếc máy ảnh', ['Cái điện thoại', 'Chiếc đồng hồ', 'Cái quạt bàn'], 'Lưu giữ khoảnh khắc đẹp của gia đình!'],
  [21, '🧢', 'Chiếc mũ lưỡi trai', ['Cặp sách học', 'Quyển vở mới', 'Chiếc khăn mặt'], 'Đội che nắng khi đi chơi ngoài trời!'],
  [21, '🧺', 'Giỏ đồ dã ngoại', ['Hộp bút màu', 'Giá để sách', 'Thùng đựng rác'], 'Đựng trái cây, nước uống cho chuyến đi chơi!'],
  [21, '❤️', 'Trái tim yêu thương', ['Ngôi sao sáng', 'Đám mây xanh', 'Vầng trăng tròn'], 'Biểu tượng tình cảm ấm áp trong nhà!'],

  // Tuần 22
  [22, '👵', 'Bà nội tóc bạc', ['Chị gái nhỏ', 'Cô họa sĩ', 'Bạn cùng bàn'], 'Người thân hiền hậu luôn yêu thương cháu!'],
  [22, '🏠', 'Ngôi nhà mái đỏ', ['Nhà ga tàu hỏa', 'Siêu thị lớn', 'Bến xe khách'], 'Mái ấm thân thương của cả gia đình!'],
  [22, '🍚', 'Bát cơm trắng dẻo', ['Cốc sữa tươi', 'Đĩa bánh ngọt', 'Ly nước cam'], 'Món chính quen thuộc trong bữa cơm nhà!'],
  [22, '🍲', 'Nồi canh nóng hổi', ['Ấm pha trà', 'Bình cắm hoa', 'Cái chảo rán'], 'Món ăn thơm ngon giữa mâm cơm sum vầy!'],
  [22, '🥢', 'Đôi đũa gọn gàng', ['Cái thìa nhỏ', 'Cái bát sứ', 'Chiếc đĩa tròn'], 'Bé giúp mẹ xếp ngay ngắn trước bữa ăn!'],
  [22, '🛏️', 'Chiếc giường êm ái', ['Cái bàn học', 'Chiếc ghế gỗ', 'Tủ đựng sách'], 'Nơi bà nghỉ ngơi giấc ngủ trưa yên bình!'],
  [22, '🧹', 'Cái chổi quét nhà', ['Cái khăn lau', 'Xô đựng nước', 'Cây kéo giấy'], 'Đồ dùng giúp bé dọn nhà cửa sạch sẽ!'],
  [22, '🫖', 'Ấm trà thơm ngon', ['Nồi nấu canh', 'Cái bát ăn', 'Cốc nước lọc'], 'Cháu lễ phép rót mời ông bà thưởng thức!'],
  [22, '🛋️', 'Ghế phòng khách', ['Cánh cửa sổ', 'Mái ngói đỏ', 'Bậc cầu thang'], 'Nơi cả nhà ngồi quây quần trò chuyện!'],
  [22, '🍎', 'Quả táo đỏ tươi', ['Quả chuối vàng', 'Quả dưa hấu', 'Quả xoài chín'], 'Tráng miệng ngọt giòn sau bữa cơm gia đình!'],

  // Tuần 23
  [23, '🏫', 'Ngôi trường mến yêu', ['Bệnh viện lớn', 'Cửa hàng hoa', 'Bến cảng biển'], 'Nơi bé gặp thầy cô và bạn bè mỗi ngày!'],
  [23, '👩‍🏫', 'Cô giáo dịu dàng', ['Bác sĩ áo trắng', 'Chú đầu bếp', 'Anh phi công'], 'Người dạy bé học chữ và điều hay lẽ phải!'],
  [23, '🌸', 'Bông hoa tươi thắm', ['Chiếc lá khô', 'Hòn đá nhỏ', 'Đám mây xám'], 'Nở đẹp rực rỡ trong vườn trường em!'],
  [23, '📚', 'Chồng sách giáo khoa', ['Hộp bút chì', 'Cây thước gỗ', 'Cục tẩy nhỏ'], 'Những quyển sách đồng hành cùng bé lớp 1!'],
  [23, '🪴', 'Chậu cây xanh mát', ['Bình nước uống', 'Giỏ hoa quả', 'Tủ quần áo'], 'Đặt bên cửa sổ giúp lớp học thêm đẹp!'],
  [23, '📏', 'Chiếc thước kẻ', ['Cây bút mực', 'Quyển vở mới', 'Hộp sáp màu'], 'Giúp bé kẻ những nét thẳng thật đều!'],
  [23, '🖍️', 'Bút màu rực rỡ', ['Viên phấn trắng', 'Cái bảng con', 'Cục tẩy chì'], 'Dùng để tô màu cho bức tranh của bé!'],
  [23, '🛣️', 'Con đường đến trường', ['Dòng sông rộng', 'Ngọn núi cao', 'Bãi biển xanh'], 'Lối đi quen thuộc mỗi buổi sáng sớm!'],
  [23, '🚌', 'Xe buýt đưa đón', ['Xe đạp nhỏ', 'Thuyền buồm trắng', 'Máy bay giấy'], 'Phương tiện chở nhiều bạn học sinh đi học!'],
  [23, '🌻', 'Hoa hướng dương', ['Hoa hồng đỏ', 'Hoa sen hồng', 'Hoa cúc trắng'], 'Bông hoa vàng rực vươn về phía mặt trời!'],

  // Tuần 24
  [24, '🌳', 'Cây bàng sân trường', ['Bụi cỏ nhỏ', 'Cây lúa xanh', 'Bông hoa cúc'], 'Tán lá rộng xanh mát che nắng cho học sinh!'],
  [24, '🥁', 'Chiếc trống trường', ['Cây đàn gỗ', 'Cái kèn đồng', 'Chuông cửa nhà'], 'Vang lên tiếng tùng tùng báo giờ học và giờ chơi!'],
  [24, '⚽', 'Quả bóng tròn', ['Cánh diều giấy', 'Viên phấn trắng', 'Cái thước nhựa'], 'Bạn nhỏ cùng nhau đá trên sân giờ giải lao!'],
  [24, '🏸', 'Vợt đánh cầu lông', ['Sợi dây nhảy', 'Quả bóng bàn', 'Đôi giày chạy'], 'Dụng cụ chơi thể thao khéo léo trên sân!'],
  [24, '🍃', 'Chiếc lá xanh tươi', ['Bông hoa hồng', 'Hạt mưa rơi', 'Cành cây khô'], 'Rung rinh trên cành bàng đón gió mát!'],
  [24, '🪑', 'Chiếc ghế gỗ lớp học', ['Cánh cửa kính', 'Tấm bảng đen', 'Giá sách lớn'], 'Kê ngay ngắn bên bàn học của các bạn!'],
  [24, '⏰', 'Đồng hồ báo giờ', ['Tờ lịch treo', 'Cái quạt trần', 'Bóng đèn sáng'], 'Giúp thầy trò nhận biết đúng giờ vào lớp!'],
  [24, '🔔', 'Tiếng chuông ngân vang', ['Tiếng còi xe', 'Tiếng sấm rền', 'Tiếng mưa rơi'], 'Báo hiệu chuyển sang tiết học mới!'],
  [24, '🗑️', 'Thùng rác sạch sẽ', ['Hộp quà sinh nhật', 'Giỏ hoa tươi', 'Cặp sách mới'], 'Nơi bỏ giấy vụn giữ gìn vệ sinh sân trường!'],
  [24, '🤸', 'Tập thể dục giữa giờ', ['Ngồi đọc truyện', 'Vẽ tranh màu', 'Ăn bữa trưa'], 'Vận động đều đặn cho cơ thể dẻo dai!'],

  // Tuần 25
  [25, '🧼', 'Bánh xà phòng thơm', ['Tuýp kem đánh răng', 'Chiếc khăn bông', 'Cây bàn chải'], 'Giúp rửa sạch bụi bẩn và vi khuẩn trên tay!'],
  [25, '🚰', 'Vòi nước sạch', ['Bóng đèn điện', 'Cánh cửa gỗ', 'Cái quạt máy'], 'Mở vừa phải để rửa tay trước khi ăn!'],
  [25, '👋', 'Vẫy tay chào hỏi', ['Lắc đầu từ chối', 'Nhắm mắt ngủ', 'Khoanh tay im'], 'Cử chỉ thân thiện, lễ phép khi gặp mọi người!'],
  [25, '🚪', 'Cánh cửa đóng kín', ['Cái bàn ăn', 'Tủ đựng đồ', 'Bức tường gạch'], 'Luôn đóng chốt an toàn khi ở nhà một mình!'],
  [25, '🔒', 'Ổ khóa chắc chắn', ['Chiếc đèn pin', 'Cái chuông cửa', 'Cái gương soi'], 'Giữ an toàn cho ngôi nhà khi mẹ vắng nhà!'],
  [25, '🍽️', 'Bàn ăn sạch sẽ', ['Giờ ngủ trưa', 'Sân đá bóng', 'Phòng đọc sách'], 'Cần rửa tay thật sạch trước khi ngồi ăn!'],
  [25, '🧻', 'Cuộn khăn giấy', ['Quyển vở trắng', 'Chiếc lá xanh', 'Tấm khăn trải'], 'Dùng để lau khô tay sau khi rửa sạch!'],
  [25, '📞', 'Chiếc điện thoại', ['Tờ báo mới', 'Quyển sách dày', 'Cái đồng hồ'], 'Dùng gọi báo cho bố mẹ khi cần thiết!'],
  [25, '🪥', 'Bàn chải đánh răng', ['Cái lược chải tóc', 'Cái thìa ăn cơm', 'Cây bút chì'], 'Giữ hàm răng trắng sạch thơm tho mỗi ngày!'],
  [25, '🥛', 'Cốc sữa bổ dưỡng', ['Bát cơm trắng', 'Đĩa bánh rán', 'Quả táo đỏ'], 'Giúp bé khỏe mạnh và cao lớn hơn!'],

  // Tuần 26
  [26, '🚦', 'Đèn tín hiệu giao thông', ['Đèn bàn học sinh', 'Đèn pin cầm tay', 'Đèn lồng giấy'], 'Có ba màu đỏ, vàng, xanh điều tiết xe cộ!'],
  [26, '👮', 'Chú công an thân thiện', ['Bác nông dân', 'Chú đầu bếp', 'Anh họa sĩ'], 'Người sẵn sàng giúp đỡ khi bé lỡ bị lạc!'],
  [26, '🚗', 'Xe ô tô bốn bánh', ['Xe đạp hai bánh', 'Thuyền buồm trắng', 'Đoàn tàu hỏa'], 'Chạy trên đường phố và chấp hành tín hiệu đèn!'],
  [26, '🚲', 'Chiếc xe đạp', ['Máy bay phản lực', 'Tàu thủy lớn', 'Xe tải nặng'], 'Phương tiện hai bánh đi bằng sức đạp chân!'],
  [26, '🪖', 'Mũ bảo hiểm an toàn', ['Mũ len mùa đông', 'Mũ vải mềm', 'Chiếc nón lá'], 'Đội cài quai chắc khi ngồi sau xe máy!'],
  [26, '🚶', 'Người đi bộ đúng lối', ['Người bơi dưới hồ', 'Người đạp xe nhanh', 'Người lái tàu'], 'Đi trên vỉa hè và sang đường đúng vạch kẻ!'],
  [26, '🛑', 'Biển báo dừng lại', ['Biển tên lớp học', 'Tấm bảng đen', 'Tờ lịch bàn'], 'Nhắc mọi phương tiện dừng lại để bảo đảm an toàn!'],
  [26, '🏪', 'Cửa hàng đông người', ['Ngọn núi vắng', 'Cánh đồng lúa', 'Dòng suối nhỏ'], 'Nơi bé cần đi sát bên bố mẹ kẻo bị lạc!'],
  [26, '🔴', 'Đèn đỏ dừng lại', ['Đèn xanh được đi', 'Đèn vàng đi chậm', 'Đèn học màu trắng'], 'Tín hiệu nhắc mọi xe dừng trước vạch kẻ!'],
  [26, '🟢', 'Đèn xanh được đi', ['Đèn đỏ dừng lại', 'Đèn vàng đi chậm', 'Đèn pin chiếu sáng'], 'Tín hiệu cho phép người và xe tiếp tục đi!'],

  // Tuần 27
  [27, '🐜', 'Chú kiến chăm chỉ', ['Chú ong mật', 'Chú bướm vàng', 'Chú nhện nhỏ'], 'Nhân vật nhỏ bé trong bài Kiến và chim bồ câu!'],
  [27, '🕊️', 'Chim bồ câu hiền', ['Con đại bàng lớn', 'Con công múa', 'Con vịt bơi'], 'Loài chim thả chiếc lá cứu bạn kiến nhỏ!'],
  [27, '🐺', 'Con sói trong rừng', ['Con thỏ trắng', 'Con nai vàng', 'Con cừu non'], 'Nhân vật đặt câu hỏi cho chú sóc!'],
  [27, '🐿️', 'Chú sóc đuôi xù', ['Chú mèo con', 'Chú chó nhỏ', 'Chú gấu nâu'], 'Sống vui vẻ, tự tin trên cành cây cao!'],
  [27, '🌱', 'Cây non vươn lên', ['Hòn sỏi tròn', 'Đám mây trắng', 'Quả bóng bay'], 'Lớn xanh nhờ bộ rễ hút nước dưới đất!'],
  [27, '🍂', 'Chiếc lá rơi xuống nước', ['Bông tuyết trắng', 'Giọt mưa rào', 'Hòn đá cuội'], 'Trở thành chiếc phao cứu bạn kiến vào bờ!'],
  [27, '💧', 'Giọt nước mát lành', ['Hạt cát mịn', 'Ngọn lửa hồng', 'Tia nắng chói'], 'Rễ cây hút từ đất để nuôi thân và lá!'],
  [27, '🏹', 'Chiếc cung tên', ['Cây đàn ghi ta', 'Cái vợt cầu lông', 'Cây thước gỗ'], 'Đồ dùng của bác thợ săn trong câu chuyện!'],
  [27, '🌲', 'Khu rừng xanh tốt', ['Bãi cát trắng', 'Sân trường rộng', 'Con phố đông'], 'Nơi sinh sống của sóc và nhiều loài thú!'],
  [27, '🪵', 'Thân cây vững chắc', ['Cánh hoa mỏng', 'Hạt gạo trắng', 'Sợi dây mềm'], 'Nâng đỡ cành lá vươn cao đón nắng!'],

  // Tuần 28
  [28, '🐑', 'Chú cừu lông trắng', ['Chú bò sữa', 'Chú ngựa nâu', 'Chú lợn hồng'], 'Loài vật hiền lành ăn cỏ trên đồi!'],
  [28, '🏞️', 'Thung lũng giữa núi', ['Sân bóng đá', 'Phòng học lớp 1', 'Bến cảng lớn'], 'Nơi âm thanh vang xa rồi dội lại!'],
  [28, '📣', 'Tiếng gọi vang xa', ['Tiếng mưa rơi', 'Tiếng đồng hồ tích tắc', 'Tiếng gió nhẹ'], 'Vọng lại từ vách núi đá cao!'],
  [28, '🌾', 'Bãi cỏ xanh mướt', ['Mặt biển sóng vỗ', 'Bầu trời đêm', 'Sân gạch đỏ'], 'Nơi đàn cừu gặm cỏ mỗi ngày!'],
  [28, '⛰️', 'Vách núi đá cao', ['Mái nhà ngói', 'Cầu vồng bảy sắc', 'Đám mây trôi'], 'Tạo nên hiện tượng tiếng vọng thú vị!'],
  [28, '😊', 'Nụ cười thân thiện', ['Giọt nước mắt', 'Cái cau mày', 'Tiếng thở dài'], 'Mang lại niềm vui cho mọi người xung quanh!'],
  [28, '👨‍🌾', 'Bác nông dân tốt bụng', ['Chú phi công', 'Cô ca sĩ', 'Anh họa sĩ'], 'Luôn sẵn lòng chạy tới giúp khi nghe kêu cứu!'],
  [28, '🏡', 'Ngôi làng yên bình', ['Trạm tàu điện', 'Sân bay lớn', 'Nhà hát đông'], 'Nằm gần cánh đồng và sườn đồi xanh!'],
  [28, '🗣️', 'Lời nói nhẹ nhàng', ['Nét vẽ bút chì', 'Bước chân nhanh', 'Ánh mắt nhìn'], 'Nói lời hay ý đẹp sẽ nhận lại yêu thương!'],
  [28, '⭐', 'Ngôi sao trung thực', ['Đám mây xám', 'Hạt cát nhỏ', 'Cành cây khô'], 'Biểu tượng đức tính quý luôn nói sự thật!'],

  // Tuần 29
  [29, '🐦', 'Chim hải âu bay lượn', ['Gà trống gáy sáng', 'Vịt bầu bơi ao', 'Cú mèo ban đêm'], 'Loài chim cánh dài sống trên vùng biển cả!'],
  [29, '🌈', 'Bảy sắc cầu vồng', ['Vầng trăng khuyết', 'Ngôi sao đêm', 'Tia chớp sáng'], 'Hiện lên rực rỡ trên bầu trời sau mưa!'],
  [29, '🐯', 'Con hổ oai phong', ['Con thỏ trắng', 'Con dê con', 'Con rùa chậm'], 'Được gọi là chúa tể của rừng xanh!'],
  [29, '🌊', 'Sóng biển cuộn trào', ['Dòng suối nhỏ', 'Giọt sương sớm', 'Hạt mưa phùn'], 'Bạc đầu dập dờn trên đại dương bao la!'],
  [29, '🌧️', 'Cơn mưa rào mát', ['Ánh nắng gắt', 'Cơn gió khô', 'Đám mây đứng yên'], 'Rơi xuống làm cây cối tươi xanh!'],
  [29, '⛵', 'Chiếc thuyền buồm', ['Xe buýt thành phố', 'Tàu hỏa dài', 'Xe đạp nhỏ'], 'Lướt nhẹ trên mặt biển xanh nhờ gió đẩy!'],
  [29, '🐟', 'Chú cá bơi lội', ['Chú chim bay', 'Chú ong mật', 'Chú mèo mướp'], 'Sinh sống dưới làn nước biển trong xanh!'],
  [29, '☁️', 'Đám mây trắng xốp', ['Ngọn núi đá', 'Bông hoa đỏ', 'Chiếc lá xanh'], 'Trôi bồng bềnh trên nền trời cao!'],
  [29, '🌴', 'Cây dừa ven biển', ['Cây đào mùa xuân', 'Cây mai vàng', 'Cây lúa chín'], 'Tán lá xòe cao soi bóng xuống bờ cát!'],
  [29, '🦀', 'Con cua tám cẳng', ['Con gà mái', 'Con ngựa nâu', 'Con hổ vằn'], 'Bò ngang nhanh nhẹn trên bãi biển!'],

  // Tuần 30
  [30, '🦌', 'Chú hươu chạy nhanh', ['Chú vịt con', 'Chú cá vàng', 'Chú ếch xanh'], 'Loài thú có đôi gạc đẹp trong rừng xanh!'],
  [30, '🐒', 'Chú khỉ leo trèo', ['Chú rùa chậm', 'Chú lợn hồng', 'Chú bò sữa'], 'Thoăn thoắt đu cành thật tài tình!'],
  [30, '🦚', 'Chim công múa đẹp', ['Con quạ đen', 'Con gà trống', 'Con vịt bầu'], 'Xòe chiếc đuôi sặc sỡ trong cuộc thi tài năng!'],
  [30, '🐻', 'Chú gấu to khỏe', ['Chú mèo con', 'Chú chuột nhỏ', 'Chú sóc nâu'], 'Sống trong rừng xanh và rất thích mật ong!'],
  [30, '🌿', 'Cành liễu mềm mại', ['Thân gỗ khô', 'Hòn đá cứng', 'Cột sắt nặng'], 'Uốn mình dẻo dai trước gió bão mạnh!'],
  [30, '🌪️', 'Cơn bão gió mạnh', ['Tia nắng dịu', 'Giọt sương mai', 'Cầu vồng đẹp'], 'Thử thách sức bền bỉ của cây cối trong rừng!'],
  [30, '🦉', 'Chim cú mắt to', ['Chim sẻ nhỏ', 'Con vịt trắng', 'Con ong vàng'], 'Loài chim tinh mắt hoạt động vào ban đêm!'],
  [30, '🏅', 'Huy chương tài năng', ['Quyển vở viết', 'Chiếc mũ vải', 'Cái chuông nhỏ'], 'Phần thưởng trao cho bạn thể hiện xuất sắc!'],
  [30, '🎤', 'Giọng hót trong trẻo', ['Tiếng bước chân', 'Tiếng gõ cửa', 'Tiếng vỗ tay'], 'Tài năng ca hát của các loài chim rừng!'],
  [30, '🪵', 'Gốc cây bám chắc', ['Ngọn cỏ mềm', 'Cánh hoa rơi', 'Hạt đậu nhỏ'], 'Giữ vững thân cây đứng thẳng trước gió!'],

  // Tuần 31
  [31, '☀️', 'Ông mặt trời tỏa nắng', ['Chị Hằng Nga', 'Đám mây xám', 'Hạt mưa đêm'], 'Chiếu ánh sáng ấm áp mỗi buổi sáng mai!'],
  [31, '🌅', 'Bình minh rực rỡ', ['Đêm khuya thanh vắng', 'Buổi tối muộn', 'Trưa nắng gắt'], 'Khoảnh khắc đẹp mở đầu một ngày mới!'],
  [31, '🐓', 'Gà trống gáy sáng', ['Vịt con bơi ao', 'Mèo mướp ngủ', 'Cún con sủa'], 'Đánh thức mọi người dậy sớm đầu ngày!'],
  [31, '🦋', 'Bướm xinh dập dờn', ['Kiến nhỏ bò đất', 'Cá bơi dưới hồ', 'Ốc sên bò chậm'], 'Bay lượn trong khu vườn tràn ngập nắng mai!'],
  [31, '🐝', 'Chú ong chăm chỉ', ['Con nhện giăng tơ', 'Con sâu xanh', 'Con chuột nhắt'], 'Dậy sớm bay đi hút mật hoa ngọt lành!'],
  [31, '🪟', 'Cửa sổ đón nắng', ['Tấm bảng lớp', 'Chiếc giường ngủ', 'Tủ sách gỗ'], 'Mở ra đón ánh bình minh vào phòng bé!'],
  [31, '💭', 'Giấc mơ buổi sáng', ['Bữa cơm tối', 'Bài kiểm tra', 'Quyển truyện tranh'], 'Những hình ảnh đẹp khi bé ngủ ngon!'],
  [31, '💦', 'Giọt sương long lanh', ['Hạt cát nhỏ', 'Ngọn lửa hồng', 'Viên sỏi trắng'], 'Đọng trên lá cây vào buổi sớm tinh mơ!'],
  [31, '🛌', 'Bé thức dậy sớm', ['Bé đi ngủ muộn', 'Bé nằm xem phim', 'Bé bỏ bữa sáng'], 'Bắt đầu ngày mới vui vẻ đi học đúng giờ!'],
  [31, '🌼', 'Bông hoa cúc vàng', ['Quả táo đỏ', 'Củ khoai lang', 'Bắp ngô non'], 'Nở tươi rói đón ánh nắng ban mai!'],

  // Tuần 32
  [32, '🦢', 'Đàn cò trắng muốt', ['Đàn hổ dữ', 'Đàn gấu nâu', 'Đàn khỉ nhỏ'], 'Sải cánh bay lượn trên cánh đồng lúa xanh!'],
  [32, '🌺', 'Hoa phượng đỏ rực', ['Hoa đào hồng', 'Hoa mai vàng', 'Hoa tuyết trắng'], 'Loài hoa thân quen báo hiệu mùa hè tới!'],
  [32, '🪷', 'Hoa sen hồng thắm', ['Hoa cúc vàng', 'Hoa lan tím', 'Hoa hướng dương'], 'Tỏa hương thơm mát giữa mặt đầm ngày hạ!'],
  [32, '🍉', 'Miếng dưa hấu mát', ['Củ khoai nướng', 'Bát cháo nóng', 'Hạt lạc rang'], 'Loại quả giải nhiệt tuyệt vời ngày hè!'],
  [32, '🏖️', 'Kì nghỉ hè vui vẻ', ['Ngày khai giảng', 'Đêm Trung thu', 'Ngày Tết Nguyên đán'], 'Thời gian nghỉ ngơi, vui chơi sau năm học!'],
  [32, '🪲', 'Tiếng ve mùa hạ', ['Con cá biển', 'Con voi lớn', 'Con hổ vằn'], 'Ngân vang râm ran trên tán cây buổi trưa hè!'],
  [32, '👒', 'Nón rộng vành che nắng', ['Áo khoác lông', 'Khăn len dày', 'Găng tay ấm'], 'Che ánh nắng gay gắt những ngày tháng năm!'],
  [32, '🌾', 'Cánh đồng bát ngát', ['Sân bay lớn', 'Nhà ga đông', 'Siêu thị mới'], 'Nơi những cánh cò trắng hay sà xuống!'],
  [32, '🍦', 'Que kem mát lạnh', ['Bát phở nóng', 'Nồi canh chua', 'Ấm trà nóng'], 'Món ăn ngọt mát bé rất thích ngày hè!'],
  [32, '🌻', 'Nắng hè rực rỡ', ['Mưa phùn lạnh', 'Gió bấc rét', 'Sương mù dày'], 'Ánh nắng vàng chói chang giữa trời mùa hạ!'],

  // Tuần 33
  [33, '🚒', 'Xe cứu hỏa màu đỏ', ['Xe đạp hai bánh', 'Thuyền buồm trắng', 'Đoàn tàu hỏa'], 'Có còi hú và vòi phun nước đi dập lửa!'],
  [33, '🧑‍🚒', 'Chú lính cứu hỏa', ['Cô ca sĩ hát', 'Bác nông dân', 'Chú đưa thư'], 'Dũng cảm lao vào đám cháy cứu người!'],
  [33, '🔥', 'Ngọn lửa nguy hiểm', ['Giọt nước mát', 'Đám mây trắng', 'Bông tuyết nhỏ'], 'Rất nóng, học sinh không bao giờ được nghịch!'],
  [33, '👩‍⚕️', 'Bác sĩ khám bệnh', ['Phi công lái tàu', 'Họa sĩ vẽ tranh', 'Đầu bếp nấu ăn'], 'Người mặc áo trắng tận tâm cứu chữa bệnh nhân!'],
  [33, '🧑‍✈️', 'Chú phi công', ['Bác thợ mộc', 'Bác nông dân', 'Cô thủ thư'], 'Lái máy bay đưa hành khách đi muôn nơi!'],
  [33, '🧑‍🍳', 'Cô đầu bếp khéo tay', ['Bác sĩ bệnh viện', 'Chú công an', 'Anh kĩ sư'], 'Nấu nhiều món ăn thơm ngon bổ dưỡng!'],
  [33, '🧑‍🎨', 'Anh họa sĩ tài hoa', ['Cô nhạc sĩ', 'Chú phi công', 'Bác sĩ trẻ'], 'Sáng tạo nên những bức tranh đầy màu sắc!'],
  [33, '👷', 'Kĩ sư xây dựng', ['Ca sĩ sân khấu', 'Diễn viên kịch', 'Ngư dân đánh cá'], 'Thiết kế, xây nên cầu đường và nhà đẹp!'],
  [33, '💡', 'Ý tưởng thông minh', ['Trò đùa nghịch', 'Cơn buồn ngủ', 'Nỗi lo lắng'], 'Sáng kiến nhanh trí giải được câu đố khó!'],
  [33, '🌟', 'Ước mơ tươi sáng', ['Nỗi buồn chán', 'Cơn giận dữ', 'Giấc ngủ trưa'], 'Khát vọng làm nghề có ích khi lớn lên!'],

  // Tuần 34
  [34, '🏔️', 'Ruộng bậc thang Sa Pa', ['Bãi biển cát trắng', 'Công viên thành phố', 'Phố cổ nhỏ'], 'Những thửa ruộng xếp tầng tuyệt đẹp miền núi cao!'],
  [34, '🌾', 'Mùa lúa chín vàng', ['Mùa lá rụng khô', 'Mùa hoa phượng đỏ', 'Mùa tuyết rơi'], 'Nhuộm sắc vàng óng ả khắp bản làng vùng cao!'],
  [34, '🏝️', 'Bãi biển Mỹ Khê', ['Khu rừng nguyên sinh', 'Lớp học nhỏ', 'Con đường làng'], 'Bãi biển trong xanh ở phường An Hải, TP Đà Nẵng!'],
  [34, '🇻🇳', 'Cờ đỏ sao vàng', ['Tấm bưu thiếp', 'Bức tranh phong cảnh', 'Tờ lịch bàn'], 'Lá cờ thiêng liêng của Tổ quốc Việt Nam!'],
  [34, '🏛️', 'Di tích Thành Điện Hải', ['Siêu thị đông đúc', 'Sân bóng đá', 'Rạp chiếu phim'], 'Di tích lịch sử quý ở phường Hải Châu, TP Đà Nẵng!'],
  [34, '🚢', 'Tàu du lịch trên biển', ['Xe đạp nhỏ', 'Xe máy nhanh', 'Xe tải lớn'], 'Đưa du khách tham quan các hòn đảo xinh đẹp!'],
  [34, '🐚', 'Vỏ sò ven bờ cát', ['Hạt đậu xanh', 'Chiếc lá bàng', 'Viên phấn trắng'], 'Vật nhỏ xinh lấp lánh trên bãi biển!'],
  [34, '💐', 'Bó hoa nhớ ơn', ['Cặp sách đi học', 'Hộp bút màu', 'Chiếc nón lá'], 'Món quà trân trọng gửi người có công!'],
  [34, '🧳', 'Va li đi du lịch', ['Cái bảng con', 'Giá sách lớp', 'Cái chổi quét'], 'Đựng hành lí gọn gàng cho chuyến tham quan!'],
  [34, '🗺️', 'Bản đồ đất nước', ['Tờ lịch ngày', 'Quyển vở viết', 'Bức ảnh chân dung'], 'Thể hiện dáng hình chữ S thân yêu của Việt Nam!'],

  // Tuần 35
  [35, '📖', 'Quyển truyện đọc hay', ['Cái quạt máy', 'Đôi giày chạy', 'Bát cơm trắng'], 'Giúp bé rèn kĩ năng đọc trơn và hiểu chuyện!'],
  [35, '🏅', 'Học sinh chăm ngoan', ['Cơn bão lớn', 'Ngọn lửa cháy', 'Con sói dữ'], 'Phần thưởng tự hào vào dịp tổng kết cuối năm!'],
  [35, '💌', 'Bưu thiếp chúc mừng', ['Quyển lịch bàn', 'Tấm bảng đen', 'Cây thước gỗ'], 'Ghi những lời chúc ngọt ngào gửi thầy cô, bố mẹ!'],
  [35, '🕊️', 'Bồ câu hòa bình', ['Cơn gió bão', 'Ngọn lửa nóng', 'Con thú dữ'], 'Biểu tượng cuộc sống yên vui, hạnh phúc!'],
  [35, '🌳', 'Trồng cây gây rừng', ['Bẻ cành hái hoa', 'Xả rác bừa bãi', 'Chặt phá cây'], 'Việc làm đẹp giúp Trái Đất luôn xanh tươi!'],
  [35, '🎓', 'Lễ tổng kết lớp 1', ['Ngày đi lạc', 'Buổi quên vở', 'Cơn mưa bão'], 'Khoảnh khắc đáng nhớ khép lại năm học lớp 1!'],
  [35, '🌈', 'Thiên nhiên kì thú', ['Căn phòng kín', 'Bức tường xám', 'Bãi rác thải'], 'Vẻ đẹp rực rỡ muôn màu của thế giới quanh em!'],
  [35, '👨‍👩‍👧', 'Mái ấm yêu thương', ['Đường phố ồn ào', 'Bãi đỗ xe lớn', 'Nhà kho cũ'], 'Nơi bố mẹ và con cái luôn gắn bó, sẻ chia!'],
  [35, '🚦', 'Tuân thủ luật đường bộ', ['Vượt tín hiệu đỏ', 'Đùa nghịch trên đường', 'Đi ngược chiều'], 'Giúp mỗi chuyến đi của bé luôn bình an!'],
  [35, '🏫', 'Mái trường thân yêu', ['Bến xe buýt', 'Cửa hàng tạp hóa', 'Nhà máy lớn'], 'Lưu giữ biết bao kỉ niệm đẹp năm học đầu tiên!'],
];

export const TV12_WEEKLY_HK2: WeeklyHk2PictureWordQuestion[] = TV12_HK2_SEEDS.map(
  ([week, imageEmoji, correctAnswer, distractors, hint], idx) => ({
    id: `piw-hk2-w${week}-${(idx % 10) + 1}`,
    week,
    semester: 'hk2',
    imageEmoji,
    correctAnswer,
    options: rotateOptions([correctAnswer, ...distractors], idx + week),
    prompt: 'Quan sát hình ảnh và chọn từ ngữ miêu tả đúng nhất nhé:',
    hint,
  })
);
