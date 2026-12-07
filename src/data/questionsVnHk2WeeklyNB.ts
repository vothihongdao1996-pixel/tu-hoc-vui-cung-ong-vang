/**
 * Ngân hàng câu hỏi chuẩn hóa theo tuần (Tuần 19 – Tuần 35) – Tiếng Việt lớp 1 Học kì II
 * Bộ sách: Kết nối tri thức với cuộc sống
 * Bám sát tài liệu phân phối chương trình "Toan TV khoi 1.pdf" (trang 11–24)
 *
 * Nhóm Mức 1 – Nhận biết (3 trò chơi):
 * - tv-2: Nghe âm – chọn chữ (17 tuần × 10 câu = 170 câu mới)
 * - tv-3: Ghép chữ với hình ảnh (17 tuần × 10 câu = 170 câu mới)
 * - tv-7: Dấu thanh kỳ diệu (17 tuần × 10 câu = 170 câu mới)
 *
 * Nguyên tắc chất lượng:
 * - Học đến tuần nào chỉ dùng từ ngữ, chủ điểm của tuần đó (không đưa kiến thức tuần sau).
 * - Gợi ý (hint) tuyệt đối KHÔNG chứa đáp án đúng.
 * - Các phương án được xoay vị trí tự nhiên, không dồn đáp án đúng ở vị trí đầu tiên.
 */

import { AudioLetterQuestion, MatchLetterImageQuestion } from './questionsAll';

export type WeeklyHk2AudioQuestion = AudioLetterQuestion & { week: number; semester: 'hk2' };
export type WeeklyHk2MatchQuestion = MatchLetterImageQuestion & { week: number; semester: 'hk2' };
export interface WeeklyHk2ToneQuestion {
  id: string;
  baseWord: string;
  targetMeaning: string;
  correctAnswer: string;
  options: string[];
  prompt: string;
  hint: string;
  week: number;
  semester: 'hk2';
}

function rotateOptions(options: string[], seed: number): string[] {
  const n = options.length;
  if (n <= 1) return [...options];
  const shift = ((seed % n) + n) % n;
  return [...options.slice(shift), ...options.slice(0, shift)];
}

// =========================================================================
// 1. TV-2: NGHE ÂM – CHỌN CHỮ (TUẦN 19 – TUẦN 35: 170 CÂU)
// [week, word, distractors(3), safeHint]
// =========================================================================
type Tv2Seed = [number, string, [string, string, string], string];

const TV2_HK2_SEEDS: Tv2Seed[] = [
  // Tuần 19: Tôi là học sinh lớp 1, Đôi tai xấu xí, Bạn của gió
  [19, 'lớp học', ['nớp học', 'lốp học', 'lớp họp'], 'Hãy lắng nghe thật kĩ âm đầu của tiếng thứ nhất nhé!'],
  [19, 'đôi tai', ['đôi tay', 'đội tai', 'đôi tài'], 'Lắng nghe vần ở tiếng thứ hai để chọn đúng nhé!'],
  [19, 'xấu xí', ['sấu xí', 'xấu sí', 'xâu xí'], 'Chú ý cả hai tiếng đều dùng cùng một âm đầu nhẹ nhé!'],
  [19, 'cơn gió', ['cơn dớ', 'cơm gió', 'cơn giỏ'], 'Nghe kĩ thanh điệu ở tiếng thứ hai nhé!'],
  [19, 'máy bay', ['mái bay', 'máy bày', 'mảy bay'], 'Chú ý vần của tiếng thứ nhất và thanh không dấu ở tiếng thứ hai!'],
  [19, 'chú thỏ', ['trú thỏ', 'chú thọ', 'chú thơ'], 'Hãy nghe kĩ tiếng thứ nhất có uốn lưỡi hay không nhé!'],
  [19, 'học sinh', ['học xinh', 'họt sinh', 'học sính'], 'Chú ý phân biệt âm đầu uốn lưỡi ở tiếng thứ hai!'],
  [19, 'bạn mới', ['bàn mới', 'bạn mơi', 'bản mới'], 'Nghe rõ dấu thanh ở cả hai tiếng nhé!'],
  [19, 'trò chơi', ['chò chơi', 'trò trơi', 'trỏ chơi'], 'Tiếng đầu đọc uốn lưỡi, tiếng sau đọc thẳng lưỡi nhé!'],
  [19, 'nghe lời', ['ge lời', 'nghe nời', 'nghe lợi'], 'Nhớ quy tắc chính tả đứng trước e và âm đầu tiếng thứ hai nhé!'],

  // Tuần 20: Giải thưởng tình bạn, Sinh nhật của voi con, Ôn tập Tôi và các bạn
  [20, 'tình bạn', ['tính bạn', 'tình bàn', 'tỉn bạn'], 'Hãy nghe kĩ thanh huyền và thanh nặng trong từ này!'],
  [20, 'sinh nhật', ['xinh nhật', 'sinh nhặt', 'sính nhật'], 'Nghe kĩ âm đầu tiếng thứ nhất và vần ở tiếng thứ hai nhé!'],
  [20, 'voi con', ['vơi con', 'voi côn', 'vòi con'], 'Lắng nghe vần ở tiếng đầu tiên thật rõ nhé!'],
  [20, 'giải thưởng', ['dải thưởng', 'giải thướng', 'rải thưởng'], 'Nghe kĩ âm đầu và dấu thanh ở tiếng thứ hai nhé!'],
  [20, 'chia sẻ', ['tria sẻ', 'chia xẻ', 'chia sẽ'], 'Chú ý âm đầu tiếng sau và thanh hỏi nhẹ nhàng nhé!'],
  [20, 'bánh kem', ['bánh cem', 'bành kem', 'bảnh kem'], 'Nhớ quy tắc chữ cái đứng trước âm e ở tiếng thứ hai!'],
  [20, 'vui vẻ', ['vui vẽ', 'vùi vẻ', 'vui vé'], 'Nghe kĩ dấu thanh ở tiếng thứ hai nhé!'],
  [20, 'động viên', ['đống viên', 'động viền', 'đông viên'], 'Chú ý thanh nặng ở tiếng đầu và vần ở tiếng sau!'],
  [20, 'món quà', ['món qùa', 'mòn quà', 'món quả'], 'Nghe rõ thanh sắc và thanh huyền trong hai tiếng nhé!'],
  [20, 'hát múa', ['hát mua', 'hạt múa', 'hát mùa'], 'Chú ý thanh sắc xuất hiện ở cả hai tiếng!'],

  // Tuần 21: Nụ hôn trên bàn tay, Làm anh, Cả nhà đi chơi núi (GDĐP núi Đà Nẵng)
  [21, 'nụ hôn', ['lụ hôn', 'nụ hòn', 'nủ hôn'], 'Nghe kĩ âm đầu tiếng thứ nhất và thanh nặng nhé!'],
  [21, 'bàn tay', ['bàn tai', 'bạn tay', 'bản tay'], 'Phân biệt vần của tiếng thứ hai cho thật chính xác!'],
  [21, 'làm anh', ['nàm anh', 'lám anh', 'làm ánh'], 'Chú ý âm đầu của tiếng thứ nhất nhé!'],
  [21, 'nhường em', ['nhướng em', 'nường em', 'nhường êm'], 'Nghe kĩ thanh huyền ở tiếng đầu tiên nhé!'],
  [21, 'ngọn núi', ['ngọn lúi', 'ngón núi', 'ngọn nùi'], 'Chú ý thanh nặng ở tiếng đầu và thanh sắc ở tiếng sau!'],
  [21, 'cả nhà', ['cá nhà', 'cả nhả', 'cà nhà'], 'Lắng nghe thanh hỏi rồi đến thanh huyền nhé!'],
  [21, 'sườn núi', ['xườn núi', 'sườn lúi', 'sươn núi'], 'Nghe kĩ âm đầu uốn lưỡi ở tiếng thứ nhất!'],
  [21, 'leo núi', ['neo núi', 'leo lúi', 'lèo núi'], 'Phân biệt âm đầu của cả hai tiếng thật rõ nhé!'],
  [21, 'dắt tay', ['giắt tay', 'rắt tay', 'dắt tai'], 'Chú ý âm đầu tiếng đầu và vần tiếng sau nhé!'],
  [21, 'yêu thương', ['iêu thương', 'yêu thưởng', 'yêu thường'], 'Lắng nghe cả hai tiếng đều không mang dấu thanh!'],

  // Tuần 22: Quạt cho bà ngủ, Bữa cơm gia đình, Ngôi nhà, Ôn tập Mái ấm gia đình
  [22, 'cái quạt', ['cái quặt', 'cài quạt', 'cải quạt'], 'Nghe kĩ vần của tiếng thứ hai nhé!'],
  [22, 'bữa cơm', ['bửa cơm', 'bữa cớm', 'bưa cơm'], 'Chú ý thanh ngã ở tiếng đầu tiên!'],
  [22, 'ngôi nhà', ['ngồi nhà', 'ngôi nhả', 'ngói nhà'], 'Lắng nghe thanh điệu của tiếng thứ nhất và thứ hai!'],
  [22, 'bà ngủ', ['bà ngũ', 'bá ngủ', 'bạ ngủ'], 'Chú ý thanh huyền đi cùng thanh hỏi nhé!'],
  [22, 'sum vầy', ['xum vầy', 'sum vây', 'súm vầy'], 'Nghe kĩ âm đầu tiếng đầu và dấu thanh tiếng sau!'],
  [22, 'mái ngói', ['máy ngói', 'mái ngồi', 'mai ngói'], 'Chú ý vần của tiếng thứ nhất nhé!'],
  [22, 'nấu ăn', ['lấu ăn', 'nâu ăn', 'nấu ăng'], 'Nghe kĩ âm đầu tiếng thứ nhất và vần tiếng thứ hai!'],
  [22, 'dọn bàn', ['giọn bàn', 'rọn bàn', 'dọn bạn'], 'Chú ý âm đầu tiếng thứ nhất và thanh huyền tiếng sau!'],
  [22, 'ấm áp', ['ầm áp', 'ấm ắp', 'ẩm áp'], 'Nghe kĩ thanh sắc ở cả hai tiếng nhé!'],
  [22, 'chăm sóc', ['trăm sóc', 'chăm xóc', 'chầm sóc'], 'Tiếng đầu đọc nhẹ thẳng lưỡi, tiếng sau uốn lưỡi nhé!'],

  // Tuần 23: Tôi đi học, Đi học, Hoa yêu thương
  [23, 'đi học', ['đi họt', 'đì học', 'đi hóc'], 'Lắng nghe âm cuối của tiếng thứ hai nhé!'],
  [23, 'cô giáo', ['cô dáo', 'cô ráo', 'cồ giáo'], 'Chú ý âm đầu và dấu sắc ở tiếng thứ hai!'],
  [23, 'bông hoa', ['bồng hoa', 'bông hóa', 'bông họa'], 'Cả hai tiếng đều đọc bằng thanh ngang nhé!'],
  [23, 'con đường', ['con đướng', 'côn đường', 'con đườn'], 'Nghe kĩ thanh huyền và âm cuối ở tiếng thứ hai!'],
  [23, 'quyển sách', ['quyển xách', 'quyền sách', 'quyển sạch'], 'Chú ý thanh hỏi rồi đến âm đầu uốn lưỡi ở tiếng sau!'],
  [23, 'cặp sách', ['cắp sách', 'cặp xách', 'cập sách'], 'Nghe kĩ dấu nặng ở tiếng đầu và âm đầu tiếng sau!'],
  [23, 'bút chì', ['bút trì', 'bụt chì', 'bút chỉ'], 'Chú ý âm đầu thẳng lưỡi và thanh huyền ở tiếng thứ hai!'],
  [23, 'ngôi trường', ['ngôi chường', 'ngồi trường', 'ngôi trương'], 'Tiếng thứ hai đọc uốn lưỡi và có thanh huyền nhé!'],
  [23, 'tưới cây', ['tươi cây', 'tưới cấy', 'tười cây'], 'Lắng nghe thanh sắc ở tiếng đầu tiên!'],
  [23, 'đến lớp', ['đến nớp', 'đèn lớp', 'đền lớp'], 'Chú ý phân biệt âm đầu ở tiếng thứ hai nhé!'],

  // Tuần 24: Cây bàng và lớp học, Bác trống trường, Giờ ra chơi, Ôn tập Mái trường
  [24, 'cây bàng', ['cây bảng', 'cấy bàng', 'cây bàn'], 'Nghe kĩ thanh huyền và vần của tiếng thứ hai!'],
  [24, 'trống trường', ['chống trường', 'trống chường', 'trồng trường'], 'Cả hai tiếng đều bắt đầu bằng âm uốn lưỡi nhé!'],
  [24, 'ra chơi', ['da chơi', 'gia chơi', 'ra trơi'], 'Chú ý âm đầu uốn lưỡi ở tiếng đầu và thẳng lưỡi ở tiếng sau!'],
  [24, 'sân trường', ['xân trường', 'sân chường', 'sấn trường'], 'Cả hai tiếng đều có âm đầu đọc uốn lưỡi nhé!'],
  [24, 'nhảy dây', ['nhảy giây', 'nhạy dây', 'nhảy đây'], 'Nghe kĩ âm đầu của tiếng thứ hai!'],
  [24, 'tán lá', ['tán ná', 'tàn lá', 'tản lá'], 'Chú ý âm đầu tiếng thứ hai và thanh sắc ở cả hai tiếng!'],
  [24, 'tiếng trống', ['tiếng chống', 'tiềng trống', 'tiếng trồng'], 'Tiếng thứ hai có âm đầu uốn lưỡi và thanh sắc nhé!'],
  [24, 'bảng đen', ['bàng đen', 'bảng đẹn', 'báng đen'], 'Nghe kĩ thanh hỏi ở tiếng đầu tiên!'],
  [24, 'đoàn kết', ['đoán kết', 'đoàn cết', 'đoàn kêt'], 'Chú ý quy tắc chữ đứng trước ê ở tiếng thứ hai!'],
  [24, 'sạch đẹp', ['xạch đẹp', 'sách đẹp', 'sạch đẹm'], 'Nghe kĩ âm đầu tiếng đầu và thanh nặng ở cả hai tiếng!'],

  // Tuần 25: Rửa tay trước khi ăn, Lời chào, Khi mẹ vắng nhà
  [25, 'rửa tay', ['dửa tay', 'rửa tai', 'rữa tay'], 'Nghe rõ thanh hỏi ở tiếng đầu và vần ở tiếng sau!'],
  [25, 'xà phòng', ['sà phòng', 'xả phòng', 'xà phồng'], 'Tiếng đầu có âm nhẹ thẳng lưỡi và cả hai mang thanh huyền!'],
  [25, 'lời chào', ['nời chào', 'lời trào', 'lợi chào'], 'Chú ý âm đầu tiếng đầu và âm đầu nhẹ ở tiếng sau!'],
  [25, 'lễ phép', ['nễ phép', 'lẽ phép', 'lễ phét'], 'Nghe kĩ thanh ngã ở tiếng đầu và vần ở tiếng sau!'],
  [25, 'vắng nhà', ['vằng nhà', 'vắng nhả', 'vặng nhà'], 'Chú ý thanh sắc rồi đến thanh huyền nhé!'],
  [25, 'nước sạch', ['lước sạch', 'nước xạch', 'nước sách'], 'Nghe kĩ âm đầu và thanh nặng ở tiếng thứ hai!'],
  [25, 'khóa cửa', ['khóa cữa', 'khoa cửa', 'khỏa cửa'], 'Chú ý thanh sắc ở tiếng đầu và thanh hỏi ở tiếng sau!'],
  [25, 'người lạ', ['người nạ', 'ngươi lạ', 'người lá'], 'Phân biệt âm đầu ở tiếng thứ hai cho đúng nhé!'],
  [25, 'sạch sẽ', ['xạch sẽ', 'sạch sẻ', 'sách sẽ'], 'Cả hai tiếng đều dùng cùng âm đầu uốn lưỡi, tiếng sau thanh ngã!'],
  [25, 'vâng lời', ['vầng lời', 'vâng nời', 'vâng lợi'], 'Chú ý âm đầu của tiếng thứ hai nhé!'],

  // Tuần 26: Nếu không may bị lạc, Đèn giao thông, Ôn tập Điều em cần biết
  [26, 'bị lạc', ['bị nạc', 'bí lạc', 'bị lạt'], 'Nghe kĩ âm đầu và âm cuối của tiếng thứ hai nhé!'],
  [26, 'bình tĩnh', ['bình tỉnh', 'bính tĩnh', 'bình tịnh'], 'Chú ý thanh ngã ở tiếng thứ hai nhé!'],
  [26, 'đèn đỏ', ['đèn đó', 'đến đỏ', 'đèn đọ'], 'Lắng nghe thanh huyền rồi đến thanh hỏi nhé!'],
  [26, 'đèn xanh', ['đèn sanh', 'đến xanh', 'đèn xành'], 'Chú ý âm đầu nhẹ thẳng lưỡi ở tiếng thứ hai!'],
  [26, 'đèn vàng', ['đèn váng', 'đèn vảng', 'đến vàng'], 'Cả hai tiếng đều mang thanh huyền nhé!'],
  [26, 'giao thông', ['dao thông', 'rao thông', 'giao thống'], 'Chú ý âm đầu của tiếng thứ nhất nhé!'],
  [26, 'công an', ['cồng an', 'công ang', 'cống an'], 'Lắng nghe âm cuối ở tiếng thứ hai thật rõ!'],
  [26, 'bảo vệ', ['báo vệ', 'bảo vẽ', 'bào vệ'], 'Nghe kĩ thanh hỏi đi cùng thanh nặng nhé!'],
  [26, 'dừng lại', ['rừng lại', 'giừng lại', 'dừng nại'], 'Chú ý âm đầu của cả hai tiếng nhé!'],
  [26, 'an toàn', ['ang toàn', 'an toán', 'àn toàn'], 'Nghe kĩ âm cuối tiếng đầu và thanh huyền tiếng sau!'],

  // Tuần 27: Kiến và chim bồ câu, Câu chuyện của rễ, Câu hỏi của sói
  [27, 'con kiến', ['con ciến', 'con kiền', 'côn kiến'], 'Nhớ quy tắc chữ đứng trước iê và thanh sắc nhé!'],
  [27, 'bồ câu', ['bố câu', 'bồ cầu', 'bổ câu'], 'Nghe kĩ thanh huyền ở tiếng đầu và thanh ngang ở tiếng sau!'],
  [27, 'rễ cây', ['dễ cây', 'giễ cây', 'rể cây'], 'Chú ý âm đầu uốn lưỡi và thanh ngã ở tiếng thứ nhất!'],
  [27, 'con sói', ['con xói', 'con sòi', 'côn sói'], 'Tiếng thứ hai có âm đầu uốn lưỡi và thanh sắc nhé!'],
  [27, 'chiếc lá', ['triếc lá', 'chiếc ná', 'chiết lá'], 'Chú ý âm đầu tiếng đầu và âm đầu tiếng sau!'],
  [27, 'giúp đỡ', ['dúp đỡ', 'giúp đở', 'giụp đỡ'], 'Nghe kĩ thanh sắc và thanh ngã trong từ nhé!'],
  [27, 'con sóc', ['con xóc', 'con sọc', 'côn sóc'], 'Chú ý âm đầu uốn lưỡi ở tiếng thứ hai nhé!'],
  [27, 'thân cây', ['thần cây', 'thân cấy', 'tân cây'], 'Cả hai tiếng đều không mang dấu thanh nhé!'],
  [27, 'câu hỏi', ['cầu hỏi', 'câu hõi', 'câu hòi'], 'Nghe kĩ thanh hỏi ở tiếng thứ hai nhé!'],
  [27, 'tự tin', ['tứ tin', 'tự tín', 'từ tin'], 'Chú ý thanh nặng ở tiếng đầu và thanh ngang ở tiếng sau!'],

  // Tuần 28: Chú bé chăn cừu, Tiếng vọng của núi, Ôn tập Bài học từ cuộc sống
  [28, 'chăn cừu', ['trăn cừu', 'chăn cứu', 'chằn cừu'], 'Tiếng đầu không uốn lưỡi, tiếng sau mang thanh huyền nhé!'],
  [28, 'đàn cừu', ['đán cừu', 'đàn cứu', 'đạn cừu'], 'Cả hai tiếng đều mang thanh huyền nhé!'],
  [28, 'trung thực', ['chung thực', 'trung thức', 'trùng thực'], 'Nghe kĩ âm đầu uốn lưỡi ở tiếng đầu và thanh nặng ở tiếng sau!'],
  [28, 'tiếng vọng', ['tiềng vọng', 'tiếng vóng', 'tiếng vòng'], 'Chú ý thanh sắc rồi đến thanh nặng nhé!'],
  [28, 'vách núi', ['vách lúi', 'vạch núi', 'vách nùi'], 'Nghe kĩ thanh sắc ở cả hai tiếng và âm đầu tiếng sau!'],
  [28, 'nói dối', ['lói dối', 'nói rối', 'nói giối'], 'Chú ý âm đầu của cả hai tiếng nhé!'],
  [28, 'nhẹ nhàng', ['nhé nhàng', 'nhẹ nháng', 'nhẻ nhàng'], 'Nghe rõ thanh nặng rồi đến thanh huyền!'],
  [28, 'tin yêu', ['tín yêu', 'tin yếu', 'tìn yêu'], 'Cả hai tiếng đều đọc bằng thanh ngang nhé!'],
  [28, 'lời hay', ['nời hay', 'lời hai', 'lợi hay'], 'Chú ý âm đầu tiếng đầu và vần tiếng sau nhé!'],
  [28, 'suy nghĩ', ['xuy nghĩ', 'suy nghỉ', 'suy ngĩ'], 'Chú ý âm đầu uốn lưỡi tiếng đầu và quy tắc chính tả tiếng sau!'],

  // Tuần 29: Loài chim của biển cả, Bảy sắc cầu vồng, Chúa tể rừng xanh
  [29, 'hải âu', ['hãi âu', 'hải ầu', 'hài âu'], 'Nghe kĩ thanh hỏi ở tiếng đầu tiên!'],
  [29, 'biển cả', ['biến cả', 'biển cá', 'biện cả'], 'Cả hai tiếng đều mang thanh hỏi nhé!'],
  [29, 'cầu vồng', ['câu vồng', 'cầu vòng', 'cẩu vồng'], 'Cả hai tiếng đều mang thanh huyền và chú ý vần tiếng sau!'],
  [29, 'bảy sắc', ['bẫy sắc', 'bảy xắc', 'bày sắc'], 'Chú ý thanh hỏi tiếng đầu và âm đầu uốn lưỡi tiếng sau!'],
  [29, 'rừng xanh', ['dừng xanh', 'rừng sanh', 'giừng xanh'], 'Tiếng đầu uốn lưỡi, tiếng sau đọc nhẹ thẳng lưỡi nhé!'],
  [29, 'chúa tể', ['trúa tể', 'chúa tễ', 'chùa tể'], 'Nghe kĩ âm đầu tiếng đầu và thanh hỏi ở tiếng sau!'],
  [29, 'con hổ', ['con hồ', 'con hỗ', 'côn hổ'], 'Chú ý thanh hỏi ở tiếng thứ hai nhé!'],
  [29, 'sóng vỗ', ['xóng vỗ', 'sóng vổ', 'sòng vỗ'], 'Nghe kĩ âm đầu uốn lưỡi tiếng đầu và thanh ngã tiếng sau!'],
  [29, 'cánh chim', ['cánh trim', 'cành chim', 'cảnh chim'], 'Chú ý âm đầu thẳng lưỡi ở tiếng thứ hai nhé!'],
  [29, 'bầu trời', ['bầu chời', 'bấu trời', 'bầu trơi'], 'Tiếng thứ hai đọc uốn lưỡi và có thanh huyền nhé!'],

  // Tuần 30: Cuộc thi tài năng rừng xanh, Cây liễu dẻo dai, Ôn tập Thiên nhiên kì thú
  [30, 'tài năng', ['tài lăng', 'tái năng', 'tải năng'], 'Nghe kĩ thanh huyền tiếng đầu và âm đầu tiếng sau!'],
  [30, 'cây liễu', ['cây niễu', 'cây liểu', 'cấy liễu'], 'Chú ý âm đầu và thanh ngã ở tiếng thứ hai nhé!'],
  [30, 'dẻo dai', ['rẻo dai', 'dẽo dai', 'dẻo giai'], 'Cả hai tiếng đều bắt đầu bằng cùng một âm đầu nhẹ nhé!'],
  [30, 'cơn bão', ['cơn bảo', 'cơm bão', 'cơn báo'], 'Nghe kĩ thanh ngã ở tiếng thứ hai nhé!'],
  [30, 'họa mi', ['hóa mi', 'họa mì', 'hỏa mi'], 'Chú ý thanh nặng ở tiếng đầu tiên!'],
  [30, 'mềm mại', ['mếm mại', 'mềm mái', 'mểm mại'], 'Lắng nghe thanh huyền đi cùng thanh nặng nhé!'],
  [30, 'cuộc thi', ['cuốc thi', 'cuộc thì', 'cuộc thí'], 'Nghe kĩ thanh nặng ở tiếng thứ nhất!'],
  [30, 'sóc nâu', ['xóc nâu', 'sóc lâu', 'sọc nâu'], 'Chú ý âm đầu của cả hai tiếng nhé!'],
  [30, 'cành cây', ['cánh cây', 'cành cấy', 'cảnh cây'], 'Nghe rõ thanh huyền ở tiếng thứ nhất!'],
  [30, 'gió mạnh', ['dó mạnh', 'ró mạnh', 'gió mánh'], 'Chú ý âm đầu tiếng đầu và thanh nặng ở tiếng sau!'],

  // Tuần 31: Tia nắng đi đâu, Trong giấc mơ buổi sáng, Ngày mới bắt đầu, Hỏi mẹ
  [31, 'tia nắng', ['tia lắng', 'tía nắng', 'tia nằng'], 'Chú ý âm đầu và thanh sắc ở tiếng thứ hai nhé!'],
  [31, 'giấc mơ', ['dấc mơ', 'giất mơ', 'giấc mờ'], 'Nghe kĩ âm đầu và âm cuối của tiếng thứ nhất!'],
  [31, 'buổi sáng', ['buổi xáng', 'buỗi sáng', 'buổi sàng'], 'Chú ý thanh hỏi tiếng đầu và âm đầu uốn lưỡi tiếng sau!'],
  [31, 'ngày mới', ['ngày mơi', 'ngáy mới', 'ngảy mới'], 'Lắng nghe thanh huyền rồi đến thanh sắc nhé!'],
  [31, 'bình minh', ['bính minh', 'bình mính', 'bỉnh minh'], 'Nghe kĩ thanh huyền ở tiếng đầu và thanh ngang ở tiếng sau!'],
  [31, 'dậy sớm', ['rậy sớm', 'dậy xớm', 'giậy sớm'], 'Chú ý âm đầu tiếng đầu và âm đầu uốn lưỡi tiếng sau!'],
  [31, 'giọt sương', ['dọt sương', 'giọt xương', 'rọt sương'], 'Tiếng thứ hai có âm đầu đọc uốn lưỡi nhé!'],
  [31, 'mặt trời', ['mặt chời', 'mắt trời', 'mặt trơi'], 'Chú ý vần tiếng đầu và âm đầu uốn lưỡi tiếng sau!'],
  [31, 'hỏi mẹ', ['hõi mẹ', 'hòi mẹ', 'hỏi mé'], 'Nghe kĩ thanh hỏi đi cùng thanh nặng nhé!'],
  [31, 'đám mây', ['đàm mây', 'đám mấy', 'đảm mây'], 'Chú ý thanh sắc ở tiếng đầu và thanh ngang ở tiếng sau!'],

  // Tuần 32: Những cánh cò, Buổi trưa hè, Hoa phượng, Ôn tập Thế giới trong mắt em
  [32, 'cánh cò', ['cành cò', 'cánh có', 'cảnh cò'], 'Nghe rõ thanh sắc rồi đến thanh huyền nhé!'],
  [32, 'trưa hè', ['chưa hè', 'trưa hé', 'trứa hè'], 'Tiếng thứ nhất có âm đầu đọc uốn lưỡi nhé!'],
  [32, 'hoa phượng', ['hoa phướng', 'hóa phượng', 'hoa phương'], 'Chú ý thanh nặng ở tiếng thứ hai nhé!'],
  [32, 'tiếng ve', ['tiềng ve', 'tiếng vè', 'tiếng vé'], 'Nghe kĩ thanh sắc ở tiếng đầu và thanh ngang ở tiếng sau!'],
  [32, 'mùa hè', ['mua hè', 'múa hè', 'mùa hé'], 'Cả hai tiếng đều mang thanh huyền nhé!'],
  [32, 'đồng lúa', ['đồng núa', 'đống lúa', 'đồng lùa'], 'Chú ý âm đầu và thanh sắc ở tiếng thứ hai!'],
  [32, 'nắng gắt', ['lắng gắt', 'nắng gặt', 'nằng gắt'], 'Chú ý âm đầu tiếng đầu và thanh sắc ở cả hai tiếng!'],
  [32, 'ao sen', ['ao xen', 'ào sen', 'ao sên'], 'Tiếng thứ hai có âm đầu đọc uốn lưỡi nhé!'],
  [32, 'đỏ rực', ['đỏ dực', 'đó rực', 'đỏ rức'], 'Chú ý thanh hỏi tiếng đầu và âm đầu uốn lưỡi tiếng sau!'],
  [32, 'yên tĩnh', ['yên tỉnh', 'iên tĩnh', 'yến tĩnh'], 'Chú ý thanh ngã ở tiếng thứ hai nhé!'],

  // Tuần 33: Cậu bé thông minh, Lính cứu hỏa, Lớn lên bạn làm gì?
  [33, 'thông minh', ['thống minh', 'thông mính', 'tông minh'], 'Cả hai tiếng đều đọc bằng thanh ngang nhé!'],
  [33, 'cứu hỏa', ['cứu hõa', 'cưu hỏa', 'cừu hỏa'], 'Nghe kĩ thanh sắc rồi đến thanh hỏi nhé!'],
  [33, 'ước mơ', ['ướt mơ', 'ước mờ', 'ươc mơ'], 'Chú ý vần và thanh sắc ở tiếng thứ nhất!'],
  [33, 'bác sĩ', ['bác xĩ', 'bác sỉ', 'bạc sĩ'], 'Tiếng thứ hai đọc uốn lưỡi và mang thanh ngã nhé!'],
  [33, 'ngọn lửa', ['ngọn nửa', 'ngón lửa', 'ngọn lữa'], 'Chú ý âm đầu và thanh hỏi ở tiếng thứ hai!'],
  [33, 'dũng cảm', ['rũng cảm', 'dủng cảm', 'giũng cảm'], 'Nghe kĩ thanh ngã rồi đến thanh hỏi nhé!'],
  [33, 'lớn lên', ['nớn lên', 'lớn nên', 'lờn lên'], 'Cả hai tiếng đều dùng cùng một âm đầu nhé!'],
  [33, 'câu đố', ['cầu đố', 'câu đồ', 'câu đổ'], 'Chú ý thanh ngang đi cùng thanh sắc!'],
  [33, 'nghề nghiệp', ['ngề nghiệp', 'nghề nhiếp', 'nghe nghiệp'], 'Nhớ quy tắc chữ đứng trước ê và thanh nặng ở tiếng sau!'],
  [33, 'kĩ sư', ['cĩ sư', 'kĩ xư', 'kỉ sư'], 'Chú ý quy tắc chữ đứng trước i và âm đầu uốn lưỡi ở tiếng sau!'],

  // Tuần 34: Ruộng bậc thang ở Sa Pa, Nhớ ơn, Du lịch biển Việt Nam (GDĐP Mỹ Khê, Thành Điện Hải)
  [34, 'bậc thang', ['bắc thang', 'bậc tháng', 'bật thang'], 'Nghe kĩ vần và thanh nặng ở tiếng thứ nhất!'],
  [34, 'nhớ ơn', ['nhờ ơn', 'nhớ ớn', 'nhở ơn'], 'Chú ý thanh sắc ở tiếng đầu và thanh ngang ở tiếng sau!'],
  [34, 'du lịch', ['ru lịch', 'du nịch', 'giu lịch'], 'Chú ý âm đầu tiếng đầu và âm đầu tiếng sau!'],
  [34, 'bãi biển', ['bải biển', 'bãi biến', 'bài biển'], 'Nghe kĩ thanh ngã rồi đến thanh hỏi nhé!'],
  [34, 'cát trắng', ['cát chắng', 'cạt trắng', 'cát trằng'], 'Tiếng thứ hai có âm đầu uốn lưỡi và thanh sắc nhé!'],
  [34, 'lúa chín', ['núa chín', 'lúa trín', 'lùa chín'], 'Chú ý âm đầu của cả hai tiếng nhé!'],
  [34, 'quê hương', ['cuê hương', 'quế hương', 'quê hướng'], 'Cả hai tiếng đều đọc bằng thanh ngang nhé!'],
  [34, 'đất nước', ['đấc nước', 'đất lước', 'đắt nước'], 'Chú ý vần tiếng đầu và âm đầu tiếng sau!'],
  [34, 'lịch sử', ['nịch sử', 'lịch xử', 'lịch sữ'], 'Chú ý âm đầu tiếng đầu và âm đầu uốn lưỡi tiếng sau!'],
  [34, 'tự hào', ['từ hào', 'tự háo', 'tứ hào'], 'Nghe kĩ thanh nặng rồi đến thanh huyền nhé!'],

  // Tuần 35: Ôn tập tổng hợp cuối năm (8 chủ điểm Tuần 19–34)
  [35, 'chăm chỉ', ['trăm chỉ', 'chăm chị', 'chầm chỉ'], 'Cả hai tiếng đều dùng âm đầu thẳng lưỡi nhé!'],
  [35, 'sáng tạo', ['xáng tạo', 'sáng táo', 'sàng tạo'], 'Tiếng đầu có âm đầu uốn lưỡi và thanh sắc nhé!'],
  [35, 'trung thu', ['chung thu', 'trung thú', 'trùng thu'], 'Nghe kĩ âm đầu uốn lưỡi ở tiếng thứ nhất!'],
  [35, 'nắng sớm', ['lắng sớm', 'nắng xớm', 'nằng sớm'], 'Chú ý âm đầu tiếng đầu và âm đầu uốn lưỡi tiếng sau!'],
  [35, 'rừng núi', ['dừng núi', 'rừng lúi', 'giừng núi'], 'Tiếng đầu uốn lưỡi, tiếng sau mang thanh sắc nhé!'],
  [35, 'giữ gìn', ['dữ gìn', 'giử gìn', 'rữ gìn'], 'Cả hai tiếng cùng dùng một âm đầu, tiếng đầu thanh ngã!'],
  [35, 'truyền thống', ['chuyền thống', 'truyền thông', 'truyên thống'], 'Tiếng đầu đọc uốn lưỡi, tiếng sau mang thanh sắc nhé!'],
  [35, 'nỗ lực', ['lỗ lực', 'nổ lực', 'nỗ nực'], 'Nghe kĩ âm đầu và thanh ngã ở tiếng đầu nhé!'],
  [35, 'xa xôi', ['sa xôi', 'xa sôi', 'xá xôi'], 'Cả hai tiếng đều dùng cùng âm đầu nhẹ thẳng lưỡi!'],
  [35, 'thân thiện', ['thần thiện', 'thân thiến', 'tân thiện'], 'Chú ý thanh ngang đi cùng thanh nặng nhé!'],
];

export const TV2_WEEKLY_HK2: WeeklyHk2AudioQuestion[] = TV2_HK2_SEEDS.map(
  ([week, word, distractors, hint], idx) => ({
    id: `al-hk2-w${week}-${(idx % 10) + 1}`,
    week,
    semester: 'hk2',
    soundToSpeak: word,
    correctLetter: word,
    isWordOrRhymeMode: true,
    options: rotateOptions([word, ...distractors], idx + week),
    prompt: 'Bé hãy nghe Ong Vàng đọc và chọn đúng từ ngữ nhé!',
    hint,
  })
);

// =========================================================================
// 2. TV-3: GHÉP CHỮ VỚI HÌNH ẢNH (TUẦN 19 – TUẦN 35: 170 CÂU)
// [week, emoji, correctWord, distractors(3), safeHint]
// =========================================================================
type Tv3Seed = [number, string, string, [string, string, string], string];

const TV3_HK2_SEEDS: Tv3Seed[] = [
  // Tuần 19: Tôi là học sinh lớp 1, Đôi tai xấu xí, Bạn của gió
  [19, '🎒', 'cặp sách', ['đôi giày', 'cái mũ', 'hộp sữa'], 'Đồ dùng bé đeo trên vai mỗi sáng đến lớp học.'],
  [19, '🐇', 'con thỏ', ['con mèo', 'con chó', 'con gà'], 'Bạn nhỏ có đôi tai rất dài và thích ăn cà rốt.'],
  [19, '✈️', 'máy bay', ['tàu thủy', 'xe đạp', 'ô tô'], 'Phương tiện có đôi cánh lượn cao trên bầu trời cùng làn gió.'],
  [19, '🌬️', 'cơn gió', ['hạt mưa', 'ngọn lửa', 'tia nắng'], 'Thổi mát rượi và làm cánh diều bay cao trên trời.'],
  [19, '🪁', 'cánh diều', ['quả bóng', 'chiếc mũ', 'đám mây'], 'Đồ chơi bay bổng giữa trời cao nhờ gió đẩy.'],
  [19, '👧', 'bạn gái', ['ông nội', 'bác sĩ', 'cô giáo'], 'Một bạn nhỏ lớp 1 dễ thương trong lớp của em.'],
  [19, '👦', 'bạn trai', ['bà ngoại', 'thầy giáo', 'chú bộ đội'], 'Một bạn học sinh lớp 1 cùng học cùng chơi với em.'],
  [19, '📘', 'quyển vở', ['cục tẩy', 'thước kẻ', 'bảng con'], 'Có nhiều trang kẻ ô li để bé luyện viết hằng ngày.'],
  [19, '✏️', 'bút chì', ['cái kéo', 'hộp màu', 'cặp sách'], 'Đồ dùng học tập nhỏ gọn giúp bé viết chữ và vẽ hình.'],
  [19, '👂', 'đôi tai', ['đôi mắt', 'bàn tay', 'đôi chân'], 'Bộ phận trên đầu giúp chúng ta nghe rõ mọi âm thanh.'],

  // Tuần 20: Giải thưởng tình bạn, Sinh nhật của voi con, Ôn tập Tôi và các bạn
  [20, '🐘', 'voi con', ['hươu cao cổ', 'gấu nâu', 'ngựa vằn'], 'Bạn nhỏ to khỏe có chiếc vòi dài thật đáng yêu.'],
  [20, '🎂', 'bánh sinh nhật', ['bát phở', 'đĩa cơm', 'ổ bánh mì'], 'Chiếc bánh ngọt có cắm nến sáng trong ngày mừng tuổi mới.'],
  [20, '🎁', 'hộp quà', ['cặp sách', 'hộp bút', 'túi vải'], 'Được gói giấy đẹp có nơ xinh để tặng bạn bè.'],
  [20, '🏆', 'giải thưởng', ['quyển sách', 'cái chuông', 'chiếc đèn'], 'Chiếc cúp lấp lánh dành tặng người xứng đáng.'],
  [20, '🎈', 'bóng bay', ['quả cam', 'hòn bi', 'quả táo'], 'Nhiều màu sắc rực rỡ thường trang trí trong buổi tiệc vui.'],
  [20, '🤝', 'bắt tay', ['vỗ tay', 'chạy bộ', 'nhảy dây'], 'Hành động thân thiện thể hiện sự gắn kết giữa hai người bạn.'],
  [20, '🎉', 'chúc mừng', ['tạm biệt', 'xin lỗi', 'cảm ơn'], 'Không khí rộn ràng pháo giấy khi bạn có tin vui.'],
  [20, '🕯️', 'ngọn nến', ['bóng đèn', 'ngôi sao', 'tia chớp'], 'Thắp sáng lung linh trên chiếc bánh tiệc mừng tuổi.'],
  [20, '🎵', 'bài hát', ['bức tranh', 'bài thơ', 'câu chuyện'], 'Giai điệu vui tươi các bạn cùng ngân vang trong ngày vui.'],
  [20, '🧁', 'bánh ngọt', ['quả dưa', 'bát canh', 'đĩa rau'], 'Món bánh nhỏ xinh có lớp kem thơm ngon.'],

  // Tuần 21: Nụ hôn trên bàn tay, Làm anh, Cả nhà đi chơi núi
  [21, '🖐️', 'bàn tay', ['bàn chân', 'cánh tay', 'đôi vai'], 'Có năm ngón xinh xắn giúp bé cầm bút và nắm lấy tay mẹ.'],
  [21, '❤️', 'yêu thương', ['giận dữ', 'buồn bã', 'lo lắng'], 'Tình cảm ấm áp gắn kết mọi thành viên trong tổ ấm.'],
  [21, '⛰️', 'ngọn núi', ['bãi biển', 'cánh đồng', 'dòng sông'], 'Nơi cao hùng vĩ cả gia đình cùng nhau đi tham quan.'],
  [21, '👨‍👩‍👧‍👦', 'cả nhà', ['lớp học', 'sân trường', 'thư viện'], 'Bố mẹ và các con quây quần vui vẻ bên nhau.'],
  [21, '👶', 'em bé', ['ông bà', 'anh trai', 'chị gái'], 'Thành viên nhỏ tuổi nhất được anh chị nhường nhịn.'],
  [21, '🥾', 'đôi giày', ['chiếc mũ', 'cái áo', 'đôi găng'], 'Đồ dùng đi vào chân để bước đi êm ái khi leo dốc.'],
  [21, '🌲', 'cây thông', ['hoa sen', 'cây lúa', 'hoa đào'], 'Loài cây xanh tán nhọn mọc nhiều trên vùng đồi cao.'],
  [21, '📷', 'máy ảnh', ['điện thoại', 'đồng hồ', 'cái quạt'], 'Giúp gia đình lưu lại những khoảnh khắc kỉ niệm đẹp.'],
  [21, '🧢', 'chiếc mũ', ['cái cặp', 'quyển vở', 'chiếc khăn'], 'Đội trên đầu để che nắng khi đi dã ngoại.'],
  [21, '🧺', 'giỏ đồ', ['hộp bút', 'tủ sách', 'bàn học'], 'Đựng trái cây và nước uống mang theo chuyến đi chơi.'],

  // Tuần 22: Quạt cho bà ngủ, Bữa cơm gia đình, Ngôi nhà
  [22, '👵', 'bà nội', ['cô giáo', 'chị gái', 'em bé'], 'Người lớn tuổi tóc bạc luôn yêu chiều cháu nhỏ.'],
  [22, '🏠', 'ngôi nhà', ['bến xe', 'nhà ga', 'siêu thị'], 'Mái ấm có cửa sổ, mái ngói nơi cả gia đình chung sống.'],
  [22, '🍚', 'bát cơm', ['cốc sữa', 'đĩa bánh', 'ly nước'], 'Hạt gạo trắng dẻo thơm có mặt trong bữa ăn hằng ngày.'],
  [22, '🍲', 'nồi canh', ['ấm trà', 'bình hoa', 'cái chảo'], 'Món ăn nóng hổi thơm ngon đặt giữa mâm.'],
  [22, '🥢', 'đôi đũa', ['cái thìa', 'cái bát', 'chiếc đĩa'], 'Dụng cụ quen thuộc giúp gắp thức ăn trong bữa ăn.'],
  [22, '🛏️', 'chiếc giường', ['cái bàn', 'cái ghế', 'tủ quần áo'], 'Nơi êm ái để bà và cả nhà nghỉ ngơi, ngủ ngon.'],
  [22, '🛋️', 'ghế ngồi', ['cửa sổ', 'mái ngói', 'cầu thang'], 'Đặt ở phòng khách để cả nhà ngồi trò chuyện sum vầy.'],
  [22, '🍎', 'quả táo', ['quả chuối', 'quả lê', 'quả cam'], 'Loại quả vỏ đỏ tươi thường dùng tráng miệng sau bữa ăn.'],
  [22, '🫖', 'ấm trà', ['cái nồi', 'cái bát', 'cốc nước'], 'Dụng cụ pha nước thơm mời ông bà thưởng thức.'],
  [22, '🧹', 'cái chổi', ['cái khăn', 'xô nước', 'cây kéo'], 'Đồ dùng giúp bé quét dọn sàn sạch sẽ phụ giúp bố mẹ.'],

  // Tuần 23: Tôi đi học, Đi học, Hoa yêu thương
  [23, '🏫', 'ngôi trường', ['công viên', 'bệnh viện', 'bưu điện'], 'Nơi có lớp học, thầy cô và bạn bè thân thương.'],
  [23, '👩‍🏫', 'cô giáo', ['bác sĩ', 'đầu bếp', 'ca sĩ'], 'Người dịu dàng dạy bé đọc chữ và làm toán mỗi ngày.'],
  [23, '🌸', 'bông hoa', ['chiếc lá', 'hòn đá', 'đám mây'], 'Nở rực rỡ, tỏa hương thơm trong vườn trường.'],
  [23, '📚', 'sách giáo khoa', ['hộp màu', 'thước kẻ', 'bảng con'], 'Những quyển tài liệu học tập quen thuộc trên bàn học.'],
  [23, '🖍️', 'bút màu', ['bút mực', 'cục tẩy', 'cái kéo'], 'Dùng để tô sắc rực rỡ cho những bức vẽ của bé.'],
  [23, '🪴', 'chậu cây', ['bình nước', 'giỏ hoa', 'cái lọ'], 'Đặt bên cửa sổ lớp để không gian thêm xanh mát.'],
  [23, '📏', 'thước kẻ', ['bút chì', 'quyển vở', 'hộp bút'], 'Giúp bé gạch chân và kẻ những đường thẳng tắp.'],
  [23, '🚌', 'xe buýt', ['xe đạp', 'thuyền buồm', 'máy bay'], 'Phương tiện lớn chở nhiều học sinh đến lớp.'],
  [23, '🛣️', 'con đường', ['dòng sông', 'khu rừng', 'ngọn núi'], 'Lối đi quen thuộc đưa bé từ nhà tới lớp mỗi sáng.'],
  [23, '🌻', 'hoa hướng dương', ['hoa hồng', 'hoa sen', 'hoa cúc'], 'Loài hoa cánh vàng rực luôn hướng về phía mặt trời.'],

  // Tuần 24: Cây bàng và lớp học, Bác trống trường, Giờ ra chơi
  [24, '🌳', 'cây bàng', ['hoa mai', 'bụi cỏ', 'cây nấm'], 'Tán lá rộng xanh mát tỏa bóng giữa sân trường em.'],
  [24, '🥁', 'trống trường', ['cây đàn', 'cái kèn', 'chiếc chuông'], 'Vang lên tiếng tùng tùng báo giờ vào lớp và nghỉ giải lao.'],
  [24, '⚽', 'quả bóng', ['cánh diều', 'con quay', 'viên phấn'], 'Tròn tròn giúp các bạn vui chơi trên sân vận động.'],
  [24, '🏸', 'cầu lông', ['nhảy dây', 'đá bóng', 'kéo co'], 'Trò chơi thể thao dùng vợt đánh qua lại thật khéo.'],
  [24, '🍃', 'chiếc lá', ['bông hoa', 'hạt mưa', 'cành khô'], 'Màu xanh tươi rung rinh trên tán cây trong gió.'],
  [24, '🪑', 'bàn ghế', ['cửa sổ', 'tấm bảng', 'giá sách'], 'Đồ dùng kê ngay ngắn trong phòng học cho học sinh ngồi.'],
  [24, '⏰', 'đồng hồ', ['tờ lịch', 'cái quạt', 'bóng đèn'], 'Có kim chỉ giờ nhắc nhở đúng thời gian học và chơi.'],
  [24, '🔔', 'tiếng chuông', ['tiếng còi', 'tiếng mưa', 'tiếng gió'], 'Âm thanh ngân vang báo hiệu chuyển tiết học.'],
  [24, '🗑️', 'thùng rác', ['hộp quà', 'giỏ hoa', 'tủ sách'], 'Nơi bỏ giấy vụn để giữ sân lớp luôn sạch đẹp.'],
  [24, '🤸', 'tập thể dục', ['đọc sách', 'vẽ tranh', 'nghe nhạc'], 'Vận động tay chân đều đặn giúp cơ thể khỏe mạnh.'],

  // Tuần 25: Rửa tay trước khi ăn, Lời chào, Khi mẹ vắng nhà
  [25, '🧼', 'xà phòng', ['kem đánh răng', 'khăn mặt', 'bàn chải'], 'Tạo bọt thơm giúp đánh bay vi khuẩn trên đôi tay.'],
  [25, '🚰', 'vòi nước', ['bóng đèn', 'cánh cửa', 'cái quạt'], 'Mở ra để có dòng nước sạch rửa tay trước bữa ăn.'],
  [25, '👋', 'vẫy tay chào', ['lắc đầu', 'nhắm mắt', 'ngồi im'], 'Cử chỉ thân thiện lễ phép khi gặp hoặc tạm biệt ai đó.'],
  [25, '🚪', 'cánh cửa', ['cái bàn', 'cái tủ', 'bức tường'], 'Cần đóng chốt cẩn thận khi ở nhà một mình.'],
  [25, '🔒', 'ổ khóa', ['chiếc đèn', 'cái chuông', 'tay nắm'], 'Giúp giữ an toàn cho ngôi nhà khi người lớn đi vắng.'],
  [25, '🍽️', 'bữa ăn', ['giờ ngủ', 'buổi học', 'chuyến đi'], 'Cần vệ sinh đôi tay sạch sẽ trước khi ngồi vào mâm.'],
  [25, '🧻', 'khăn giấy', ['quyển vở', 'lá cây', 'tấm vải'], 'Dùng để lau khô đôi tay sạch sau khi rửa.'],
  [25, '📞', 'điện thoại', ['tờ báo', 'quyển sách', 'đồng hồ'], 'Dùng để gọi cho bố mẹ khi có việc cần báo.'],
  [25, '🪥', 'bàn chải', ['cái lược', 'cái thìa', 'bút chì'], 'Đồ dùng vệ sinh răng miệng sạch thơm mỗi sáng tối.'],
  [25, '🥛', 'cốc sữa', ['bát cơm', 'đĩa bánh', 'quả cam'], 'Thức uống bổ dưỡng giúp bé cao lớn khỏe mạnh.'],

  // Tuần 26: Nếu không may bị lạc, Đèn giao thông, Ôn tập Điều em cần biết
  [26, '🚦', 'đèn giao thông', ['đèn học', 'đèn pin', 'đèn lồng'], 'Cột tín hiệu có ba màu đỏ, vàng, xanh ở ngã tư đường.'],
  [26, '👮', 'chú công an', ['bác nông dân', 'chú đầu bếp', 'anh họa sĩ'], 'Người mặc sắc phục giữ trật tự và sẵn sàng giúp đỡ khi bé bị lạc.'],
  [26, '🚗', 'xe ô tô', ['xe đạp', 'thuyền buồm', 'tàu hỏa'], 'Phương tiện bốn bánh chạy trên đường phố, dừng khi có tín hiệu đỏ.'],
  [26, '🚲', 'xe đạp', ['máy bay', 'tàu thủy', 'xe tải'], 'Phương tiện hai bánh đi bằng sức đạp chân rất thân thiện.'],
  [26, '🪖', 'mũ bảo hiểm', ['mũ len', 'mũ vải', 'nón lá'], 'Vật cứng bảo vệ đầu an toàn khi ngồi trên xe máy.'],
  [26, '🚶', 'đi bộ', ['bơi lội', 'đạp xe', 'bay lượn'], 'Di chuyển trên vỉa hè và qua đường đúng vạch kẻ trắng.'],
  [26, '🛑', 'biển dừng lại', ['biển chỉ đường', 'tấm bảng', 'tờ lịch'], 'Kí hiệu hình bát giác màu đỏ nhắc mọi người dừng xe.'],
  [26, '🏪', 'cửa hàng', ['ngọn núi', 'cánh đồng', 'dòng suối'], 'Nơi đông người mua sắm, bé cần đi sát bên bố mẹ kẻo lạc.'],
  [26, '🔴', 'tín hiệu đỏ', ['tín hiệu xanh', 'tín hiệu vàng', 'màu trắng'], 'Màu sáng trên trụ báo hiệu mọi xe phải dừng lại ngay.'],
  [26, '🟢', 'tín hiệu xanh', ['tín hiệu đỏ', 'tín hiệu vàng', 'màu tím'], 'Màu sáng trên trụ cho phép người và xe tiếp tục đi.'],

  // Tuần 27: Kiến và chim bồ câu, Câu chuyện của rễ, Câu hỏi của sói
  [27, '🐜', 'con kiến', ['con ong', 'con bướm', 'con nhện'], 'Loài vật bé nhỏ chăm chỉ xuất hiện trong truyện cùng chim bồ câu.'],
  [27, '🕊️', 'chim bồ câu', ['con đại bàng', 'con công', 'con vịt'], 'Loài chim hiền lành thả chiếc lá cứu bạn nhỏ khỏi dòng nước.'],
  [27, '🐺', 'con sói', ['con thỏ', 'con nai', 'con cừu'], 'Loài thú hung dữ trong rừng đặt câu hỏi cho chú sóc.'],
  [27, '🐿️', 'con sóc', ['con mèo', 'con chó', 'con gấu'], 'Bạn nhỏ đuôi xù nhanh nhẹn, sống vui vẻ trên cành cây.'],
  [27, '🌱', 'mầm cây', ['bông hoa', 'hòn đá', 'quả chín'], 'Nhú lên xanh non nhờ bộ rễ hút nước nuôi dưỡng dưới đất.'],
  [27, '🍂', 'chiếc lá khô', ['bông tuyết', 'giọt nước', 'đám mây'], 'Trôi trên mặt suối trở thành chiếc thuyền nhỏ cứu bạn kiến.'],
  [27, '💧', 'giọt nước', ['hạt cát', 'ngọn lửa', 'tia nắng'], 'Chất lỏng mát lành rễ cây hút từ lòng đất lên nuôi lá.'],
  [27, '🏹', 'cung tên', ['cây đàn', 'cái lưới', 'cây gậy'], 'Vật dụng của bác thợ săn trong câu chuyện ngụ ngôn.'],
  [27, '🌲', 'khu rừng', ['bãi cát', 'sân trường', 'con phố'], 'Nơi có nhiều cây cối xanh tốt và các loài thú sinh sống.'],
  [27, '🪵', 'thân gỗ', ['cánh hoa', 'hạt gạo', 'sợi dây'], 'Phần cứng cáp nâng đỡ cành lá của cây xanh.'],

  // Tuần 28: Chú bé chăn cừu, Tiếng vọng của núi
  [28, '🐑', 'con cừu', ['con bò', 'con ngựa', 'con lợn'], 'Loài vật hiền lành có bộ lông trắng xù ăn cỏ trên đồi.'],
  [28, '🏞️', 'thung lũng', ['sân bóng', 'phòng học', 'bến cảng'], 'Vùng đất thấp giữa các vách đá cao nơi âm thanh dội lại.'],
  [28, '📣', 'tiếng gọi', ['tiếng mưa', 'tiếng đồng hồ', 'tiếng gió'], 'Âm thanh vang to khiến vách đá vọng lại y hệt.'],
  [28, '🌾', 'bãi cỏ', ['mặt biển', 'bầu trời', 'sân gạch'], 'Nơi xanh mướt để đàn gia súc gặm ăn mỗi ngày.'],
  [28, '⛰️', 'vách núi', ['mái nhà', 'cầu vồng', 'đám mây'], 'Bức tường đá tự nhiên rất cao tạo nên âm thanh vang dội.'],
  [28, '😊', 'nụ cười', ['giọt nước mắt', 'cái nhăn mặt', 'tiếng thở dài'], 'Biểu cảm vui vẻ, thân thiện ai cũng yêu mến.'],
  [28, '👨‍🌾', 'bác nông dân', ['chú phi công', 'cô ca sĩ', 'anh họa sĩ'], 'Người lao động vất vả trên đồng ruộng, luôn sẵn lòng chạy tới giúp.'],
  [28, '🏡', 'ngôi làng', ['trạm tàu', 'sân bay', 'nhà hát'], 'Nơi có nhiều ngôi nhà yên bình gần cánh đồng và sườn đồi.'],
  [28, '🗣️', 'lời nói', ['nét vẽ', 'bước chân', 'ánh mắt'], 'Điều ta phát ra khi giao tiếp; nói dịu dàng sẽ nhận lại yêu thương.'],
  [28, '🧭', 'lối đi', ['chiếc cốc', 'quyển vở', 'cái ghế'], 'Hướng bước theo đường thẳng đúng đắn, không quanh co dối trá.'],

  // Tuần 29: Loài chim của biển cả, Bảy sắc cầu vồng, Chúa tể rừng xanh
  [29, '🐦', 'chim hải âu', ['con gà trống', 'con vịt bầu', 'con cú mèo'], 'Loài chim cánh dài bay lượn trên mặt đại dương bao la.'],
  [29, '🌈', 'cầu vồng', ['mặt trăng', 'ngôi sao', 'tia chớp'], 'Vòng cung rực rỡ bảy màu hiện ra sau cơn mưa rào.'],
  [29, '🐯', 'con hổ', ['con thỏ', 'con dê', 'con rùa'], 'Loài thú có bộ lông vằn oai phong được gọi là chúa tể rừng xanh.'],
  [29, '🌊', 'sóng biển', ['dòng suối', 'giọt sương', 'hạt mưa'], 'Cuộn trào trắng xóa trên mặt đại dương mênh mông.'],
  [29, '🌧️', 'cơn mưa', ['ánh nắng', 'cơn gió', 'đám mây'], 'Những hạt nước rơi từ bầu trời xuống làm mát cây cỏ.'],
  [29, '⛵', 'thuyền buồm', ['xe buýt', 'tàu hỏa', 'xe đạp'], 'Lướt nhẹ trên mặt biển nhờ cánh buồm đón gió.'],
  [29, '🐟', 'con cá', ['con chim', 'con ong', 'con mèo'], 'Sống dưới làn nước, là thức ăn quen thuộc của chim biển.'],
  [29, '☁️', 'đám mây', ['ngọn núi', 'bông hoa', 'chiếc lá'], 'Trôi bồng bềnh trắng xốp trên nền trời xanh.'],
  [29, '🌴', 'cây dừa', ['cây đào', 'cây mai', 'cây lúa'], 'Thân cao vươn thẳng ven bờ biển xanh cát trắng.'],
  [29, '🦀', 'con cua', ['con gà', 'con ngựa', 'con hổ'], 'Loài vật có tám cẳng hai càng bò ngang trên bãi cát.'],

  // Tuần 30: Cuộc thi tài năng rừng xanh, Cây liễu dẻo dai
  [30, '🦌', 'con hươu', ['con vịt', 'con cá', 'con ếch'], 'Loài thú chạy rất nhanh có đôi gạc đẹp trong rừng.'],
  [30, '🐒', 'con khỉ', ['con rùa', 'con lợn', 'con bò'], 'Loài vật leo trèo cực kì nhanh nhẹn trên cành cao.'],
  [30, '🦚', 'con công', ['con quạ', 'con gà', 'con vịt'], 'Loài chim có chiếc đuôi xòe rực rỡ múa rất đẹp.'],
  [30, '🐻', 'con gấu', ['con mèo', 'con chuột', 'con sóc'], 'Loài thú to khỏe thích ăn mật ong trong rừng.'],
  [30, '🌿', 'cành liễu', ['cành gai', 'thân tre', 'gốc đa'], 'Rủ xuống mềm mại, đung đưa dẻo dai trước gió mạnh.'],
  [30, '🌪️', 'cơn bão', ['tia nắng', 'giọt sương', 'cầu vồng'], 'Gió thổi rất dữ dội kèm mưa lớn làm cây cứng dễ gãy.'],
  [30, '🦉', 'chim cú', ['chim sẻ', 'con vịt', 'con ong'], 'Loài chim mắt to thường thức săn mồi vào ban đêm.'],
  [30, '🏅', 'huy chương', ['quyển vở', 'chiếc mũ', 'cái chuông'], 'Phần thưởng sáng lấp lánh trao cho bạn thể hiện xuất sắc.'],
  [30, '🎤', 'giọng hót', ['tiếng bước', 'tiếng gõ', 'tiếng vỗ'], 'Tài năng ca hát trong trẻo của các loài chim rừng.'],
  [30, '🪵', 'gốc cây', ['ngọn cỏ', 'cánh hoa', 'hạt đậu'], 'Phần bám chặt vào đất giữ cho cây đứng vững.'],

  // Tuần 31: Tia nắng đi đâu, Trong giấc mơ buổi sáng, Ngày mới bắt đầu, Hỏi mẹ
  [31, '☀️', 'ông mặt trời', ['chị hằng nga', 'đám mây xám', 'hạt mưa'], 'Tỏa ánh sáng ấm áp mỗi bình minh đánh thức muôn loài.'],
  [31, '🌅', 'bình minh', ['đêm khuya', 'buổi tối', 'trưa hè'], 'Khoảnh khắc mặt trời vừa nhô lên rực hồng mở đầu ngày mới.'],
  [31, '🐓', 'gà trống', ['vịt con', 'mèo mướp', 'cún con'], 'Cất tiếng gáy vang ò ó o gọi mọi người thức dậy sớm.'],
  [31, '🦋', 'con bướm', ['con kiến', 'con cá', 'con ốc'], 'Đôi cánh nhiều màu bay rập rờn trong khu vườn sáng sớm.'],
  [31, '🐝', 'con ong', ['con nhện', 'con sâu', 'con chuột'], 'Chăm chỉ dậy sớm bay đi tìm hoa lấy mật ngọt.'],
  [31, '🪟', 'cửa sổ', ['cái bảng', 'chiếc giường', 'tủ sách'], 'Nơi đón ánh sáng ban mai và gió mát vào phòng bé.'],
  [31, '💭', 'giấc mơ', ['bữa cơm', 'bài kiểm tra', 'quyển truyện'], 'Những hình ảnh kì diệu bé thấy khi đang ngủ say.'],
  [31, '💦', 'giọt sương', ['hạt cát', 'ngọn lửa', 'viên sỏi'], 'Đọng long lanh trên ngọn cỏ mỗi sáng tinh mơ.'],
  [31, '🛌', 'thức dậy', ['đi ngủ', 'nằm nghỉ', 'ngồi chơi'], 'Bắt đầu buổi sáng tươi vui để chuẩn bị đi học đúng giờ.'],
  [31, '🌼', 'hoa cúc', ['quả táo', 'củ khoai', 'hạt ngô'], 'Bông hoa nhỏ cánh vàng rực nở tươi đón ánh bình minh.'],

  // Tuần 32: Những cánh cò, Buổi trưa hè, Hoa phượng
  [32, '🦢', 'cánh cò', ['con hổ', 'con gấu', 'con khỉ'], 'Loài chim cổ cao, bộ lông trắng muốt bay trên đồng lúa.'],
  [32, '🌺', 'hoa phượng', ['hoa đào', 'hoa mai', 'hoa tuyết'], 'Nở đỏ rực sân trường báo hiệu mùa hè đã về.'],
  [32, '🪷', 'hoa sen', ['hoa hồng', 'hoa cúc', 'hoa lan'], 'Nở hồng thắm thơm ngát giữa mặt đầm ngày hạ.'],
  [32, '🍉', 'dưa hấu', ['khoai lang', 'củ gừng', 'hạt lạc'], 'Loại quả vỏ xanh ruột đỏ ngọt mát của mùa hạ.'],
  [32, '🏖️', 'kì nghỉ hè', ['ngày khai giảng', 'đêm Trung thu', 'ngày Tết'], 'Khoảng thời gian vui chơi sau khi kết thúc năm học.'],
  [32, '🐞', 'côn trùng', ['con cá', 'con voi', 'con hổ'], 'Những bạn vật nhỏ bé cất tiếng râm ran trên tán cây ngày hạ.'],
  [32, '👒', 'nón rộng vành', ['áo khoác dày', 'khăn len', 'găng tay'], 'Đội khi ra ngoài để che ánh nắng gay gắt buổi trưa.'],
  [32, '🌾', 'cánh đồng', ['sân bay', 'nhà ga', 'siêu thị'], 'Mênh mông lúa xanh nơi đàn chim trắng hay sà xuống kiếm ăn.'],
  [32, '🍦', 'que kem', ['bát phở', 'nồi canh', 'ấm trà'], 'Món ăn lạnh ngọt dịu mát trong những ngày oi bức.'],
  [32, '🌻', 'nắng hè', ['mưa phùn', 'gió bấc', 'sương mù'], 'Ánh sáng rực rỡ chói chang giữa trời trưa tháng năm.'],

  // Tuần 33: Cậu bé thông minh, Lính cứu hỏa, Lớn lên bạn làm gì?
  [33, '🚒', 'xe cứu hỏa', ['xe đạp', 'thuyền buồm', 'tàu hỏa'], 'Chiếc xe màu đỏ có còi hú và thang dài đi dập đám cháy.'],
  [33, '🧑‍🚒', 'lính cứu hỏa', ['cô ca sĩ', 'bác nông dân', 'chú đưa thư'], 'Người dũng cảm mặc đồ bảo hộ lao vào dập tắt ngọn lửa.'],
  [33, '🔥', 'ngọn lửa', ['giọt nước', 'đám mây', 'bông tuyết'], 'Rất nóng và nguy hiểm, trẻ em tuyệt đối không được nghịch.'],
  [33, '👩‍⚕️', 'bác sĩ', ['phi công', 'họa sĩ', 'đầu bếp'], 'Người mặc áo trắng tận tụy khám và chữa bệnh cho mọi người.'],
  [33, '🧑‍✈️', 'phi công', ['thợ mộc', 'nông dân', 'thủ thư'], 'Người lái chiếc máy bay đưa hành khách đi khắp muôn nơi.'],
  [33, '🧑‍🍳', 'đầu bếp', ['bác sĩ', 'công an', 'kĩ sư'], 'Người khéo léo nấu nhiều món ăn thơm ngon bổ dưỡng.'],
  [33, '🧑‍🎨', 'họa sĩ', ['nhạc sĩ', 'phi công', 'bác sĩ'], 'Người dùng cọ và sắc màu sáng tạo nên những bức tranh đẹp.'],
  [33, '👷', 'kĩ sư xây dựng', ['ca sĩ', 'diễn viên', 'ngư dân'], 'Người thiết kế và dựng nên những cây cầu, ngôi nhà cao tầng.'],
  [33, '💡', 'sáng kiến', ['câu đố', 'bài hát', 'trò chơi'], 'Ý tưởng hay, lanh lợi giúp giải quyết vấn đề khó khăn.'],
  [33, '🌟', 'ước mơ', ['nỗi buồn', 'cơn giận', 'giấc ngủ'], 'Điều tốt đẹp bé mong muốn làm được khi lớn lên.'],

  // Tuần 34: Ruộng bậc thang ở Sa Pa, Nhớ ơn, Du lịch biển Việt Nam (GDĐP Đà Nẵng)
  [34, '🏔️', 'vùng núi cao', ['bãi biển', 'công viên', 'phố cổ'], 'Nơi có khí hậu mát mẻ và những thửa ruộng uốn lượn như bậc thang.'],
  [34, '🌾', 'lúa chín vàng', ['lá non xanh', 'hoa phượng đỏ', 'mây trắng'], 'Nhuộm rực sắc vàng trên những thửa ruộng bậc thang vào mùa gặt.'],
  [34, '🏝️', 'bãi biển đẹp', ['khu rừng sâu', 'lớp học nhỏ', 'con đường làng'], 'Cát trắng mịn, nước trong xanh như ở Mỹ Khê (phường An Hải, Đà Nẵng).'],
  [34, '🇻🇳', 'cờ Tổ quốc', ['lá thư', 'bức tranh', 'tấm thiệp'], 'Nền đỏ tươi có ngôi sao vàng năm cánh ở chính giữa.'],
  [34, '🏛️', 'di tích lịch sử', ['siêu thị', 'sân bóng', 'rạp phim'], 'Công trình quý lưu giữ truyền thống như Thành Điện Hải ở Đà Nẵng.'],
  [34, '🚢', 'tàu du lịch', ['xe đạp', 'xe máy', 'xe tải'], 'Chở du khách ngắm cảnh vịnh và đảo xanh tươi của đất nước.'],
  [34, '🐚', 'vỏ sò biển', ['hạt đậu', 'chiếc lá', 'viên phấn'], 'Vật nhỏ xinh nhiều vân đẹp thường thấy trên bãi cát ven bờ.'],
  [34, '💐', 'bó hoa tươi', ['cặp sách', 'hộp bút', 'cái nón'], 'Món quà trang trọng thể hiện lòng tri ân sâu sắc.'],
  [34, '🧳', 'va li du lịch', ['bảng con', 'giá sách', 'cái chổi'], 'Đựng quần áo gọn gàng cho chuyến tham quan quê hương.'],
  [34, '🗺️', 'bản đồ Việt Nam', ['tờ lịch', 'quyển vở', 'bức ảnh'], 'Giúp bé nhìn thấy dáng hình chữ S thân thương của đất nước ta.'],

  // Tuần 35: Ôn tập cuối năm (tổng hợp 8 chủ điểm HK II)
  [35, '📖', 'quyển truyện', ['cái quạt', 'đôi giày', 'bát cơm'], 'Có nhiều câu chuyện hay để bé rèn kĩ năng đọc mỗi ngày.'],
  [35, '🏅', 'bé chăm ngoan', ['cơn bão', 'ngọn lửa', 'con sói'], 'Phần thưởng xứng đáng dành cho học sinh lớp 1 nỗ lực cả năm học.'],
  [35, '💌', 'tấm bưu thiếp', ['quyển lịch', 'tấm bảng', 'cái thước'], 'Ghi những lời chúc ấm áp gửi tặng thầy cô và người thân.'],
  [35, '🕊️', 'hòa bình', ['bão tố', 'nguy hiểm', 'giận dữ'], 'Biểu tượng chim trắng thể hiện cuộc sống yên vui, tươi đẹp.'],
  [35, '🌳', 'bảo vệ cây xanh', ['bẻ cành hoa', 'xả rác bừa', 'nghịch lửa'], 'Việc làm tốt giúp môi trường xung quanh luôn trong lành.'],
  [35, '🎓', 'học sinh giỏi', ['em bé nhỏ', 'con vật', 'đồ chơi'], 'Thành quả tự hào sau khi hoàn thành chương trình lớp 1.'],
  [35, '🌈', 'thiên nhiên tươi đẹp', ['căn phòng kín', 'bức tường', 'bãi rác'], 'Cảnh sắc rực rỡ muôn màu của đất trời quanh ta.'],
  [35, '👨‍👩‍👧', 'gia đình hạnh phúc', ['đường phố đông', 'bãi gửi xe', 'nhà kho'], 'Bố mẹ và con cái luôn yêu thương, đùm bọc lẫn nhau.'],
  [35, '🚦', 'an toàn giao thông', ['chạy trên đường', 'vượt tín hiệu', 'đùa nghịch'], 'Chấp hành đúng tín hiệu đèn giúp mọi người đi lại bình an.'],
  [35, '🏫', 'mái trường thân yêu', ['bến tàu', 'cửa hàng', 'nhà máy'], 'Nơi lưu giữ biết bao kỉ niệm đẹp năm học lớp 1 của bé.'],
];

export const TV3_WEEKLY_HK2: WeeklyHk2MatchQuestion[] = TV3_HK2_SEEDS.map(
  ([week, imageEmoji, correctWord, distractors, hint], idx) => ({
    id: `ml-hk2-w${week}-${(idx % 10) + 1}`,
    week,
    semester: 'hk2',
    imageEmoji,
    itemName: correctWord,
    correctLetter: correctWord,
    options: rotateOptions([correctWord, ...distractors], idx + week),
    prompt: 'Quan sát hình ảnh và chọn từ ngữ phù hợp nhất nhé:',
    hint,
  })
);

// =========================================================================
// 3. TV-7: DẤU THANH KỲ DIỆU (TUẦN 19 – TUẦN 35: 170 CÂU)
// [week, baseWord, targetMeaning, correctOption, distractors(3), prompt]
// Lưu ý: KHÔNG rò rỉ đáp án hay tên dấu thanh trong hint!
// =========================================================================
type Tv7Seed = [number, string, string, string, [string, string, string], string];

const TV7_HK2_SEEDS: Tv7Seed[] = [
  // Tuần 19: Tôi là học sinh lớp 1, Đôi tai xấu xí, Bạn của gió
  [19, 'lơp', 'Nơi bé ngồi học cùng các bạn (... một)', 'lớp (dấu sắc)', ['lợp (dấu nặng)', 'lờp (dấu huyền)', 'lởp (dấu hỏi)'], 'Thêm dấu thanh vào tiếng “lơp” để hoàn thành cụm “... một”:'],
  [19, 'tho', 'Con vật có đôi tai dài (chú ...)', 'thỏ (dấu hỏi)', ['thò (dấu huyền)', 'thó (dấu sắc)', 'thọ (dấu nặng)'], 'Thêm dấu thanh vào tiếng “tho” để gọi tên con vật trong bài Đôi tai xấu xí:'],
  [19, 'gio', 'Làn không khí thổi mát (bạn của ...)', 'gió (dấu sắc)', ['giò (dấu huyền)', 'giỏ (dấu hỏi)', 'giọ (dấu nặng)'], 'Thêm dấu thanh vào tiếng “gio” để hoàn thành tên bài “Bạn của ...”:'],
  [19, 'ban', 'Người cùng học cùng chơi với em (... bè)', 'bạn (dấu nặng)', ['bàn (dấu huyền)', 'bán (dấu sắc)', 'bản (dấu hỏi)'], 'Thêm dấu thanh vào tiếng “ban” để hoàn thành từ “... bè”:'],
  [19, 'xâu', 'Không được đẹp mắt (... xí)', 'xấu (dấu sắc)', ['xầu (dấu huyền)', 'xẩu (dấu hỏi)', 'xậu (dấu nặng)'], 'Thêm dấu thanh vào tiếng “xâu” để hoàn thành từ “... xí”:'],
  [19, 'may', 'Phương tiện bay trên trời (... bay)', 'máy (dấu sắc)', ['mày (dấu huyền)', 'mảy (dấu hỏi)', 'mạy (dấu nặng)'], 'Thêm dấu thanh vào tiếng “may” để hoàn thành từ “... bay”:'],
  [19, 'hoc', 'Tiếp thu kiến thức ở trường (... sinh)', 'học (dấu nặng)', ['hóc (dấu sắc)', 'hòc (dấu huyền)', 'hỏc (dấu hỏi)'], 'Thêm dấu thanh vào tiếng “hoc” để hoàn thành từ “... sinh”:'],
  [19, 'ngươi', 'Chỉ con người nói chung (mọi ...)', 'người (dấu huyền)', ['ngưới (dấu sắc)', 'ngưởi (dấu hỏi)', 'ngượi (dấu nặng)'], 'Thêm dấu thanh vào tiếng “ngươi” để hoàn thành cụm “mọi ...”:'],
  [19, 'diêu', 'Đồ chơi bay nhờ gió (cánh ...)', 'diều (dấu huyền)', ['diếu (dấu sắc)', 'diểu (dấu hỏi)', 'diệu (dấu nặng)'], 'Thêm dấu thanh vào tiếng “diêu” để hoàn thành từ “cánh ...”:'],
  [19, 'thich', 'Rất muốn, rất ưa (... thú)', 'thích (dấu sắc)', ['thịch (dấu nặng)', 'thìch (dấu huyền)', 'thỉch (dấu hỏi)'], 'Thêm dấu thanh vào tiếng “thich” để hoàn thành từ “... thú”:'],

  // Tuần 20: Giải thưởng tình bạn, Sinh nhật của voi con, Ôn tập
  [20, 'tinh', 'Sự gắn bó yêu quý giữa các bạn (... bạn)', 'tình (dấu huyền)', ['tính (dấu sắc)', 'tỉnh (dấu hỏi)', 'tịnh (dấu nặng)'], 'Thêm dấu thanh vào tiếng “tinh” để hoàn thành từ “... bạn”:'],
  [20, 'thương', 'Phần quà vinh danh (giải ...)', 'thưởng (dấu hỏi)', ['thường (dấu huyền)', 'thướng (dấu sắc)', 'thượng (dấu nặng)'], 'Thêm dấu thanh vào tiếng “thương” để hoàn thành từ “giải ...”:'],
  [20, 'nhât', 'Ngày kỉ niệm ra đời (sinh ...)', 'nhật (dấu nặng)', ['nhất (dấu sắc)', 'nhầt (dấu huyền)', 'nhẩt (dấu hỏi)'], 'Thêm dấu thanh vào tiếng “nhât” để hoàn thành từ “sinh ...”:'],
  [20, 'qua', 'Vật tặng nhau nhân dịp vui (món ...)', 'quà (dấu huyền)', ['quá (dấu sắc)', 'quả (dấu hỏi)', 'quạ (dấu nặng)'], 'Thêm dấu thanh vào tiếng “qua” để hoàn thành từ “món ...”:'],
  [20, 'banh', 'Món ăn ngọt trong tiệc mừng (... kem)', 'bánh (dấu sắc)', ['bành (dấu huyền)', 'bảnh (dấu hỏi)', 'bạnh (dấu nặng)'], 'Thêm dấu thanh vào tiếng “banh” để hoàn thành từ “... kem”:'],
  [20, 've', 'Tươi cười rạng rỡ (vui ...)', 'vẻ (dấu hỏi)', ['vẽ (dấu ngã)', 'vé (dấu sắc)', 'vè (dấu huyền)'], 'Thêm dấu thanh vào tiếng “ve” để hoàn thành từ “vui ...”:'],
  [20, 'cung', 'Làm chung với nhau (... chơi)', 'cùng (dấu huyền)', ['cúng (dấu sắc)', 'củng (dấu hỏi)', 'cụng (dấu nặng)'], 'Thêm dấu thanh vào tiếng “cung” để hoàn thành cụm “... chơi”:'],
  [20, 'se', 'Cùng hưởng niềm vui với bạn (chia ...)', 'sẻ (dấu hỏi)', ['sẽ (dấu ngã)', 'sé (dấu sắc)', 'sè (dấu huyền)'], 'Thêm dấu thanh vào tiếng “se” để hoàn thành từ “chia ...”:'],
  [20, 'hat', 'Cất giọng theo nhạc (... múa)', 'hát (dấu sắc)', ['hạt (dấu nặng)', 'hàt (dấu huyền)', 'hảt (dấu hỏi)'], 'Thêm dấu thanh vào tiếng “hat” để hoàn thành từ “... múa”:'],
  [20, 'niêm', 'Cảm giác hân hoan (... vui)', 'niềm (dấu huyền)', ['niếm (dấu sắc)', 'niểm (dấu hỏi)', 'niệm (dấu nặng)'], 'Thêm dấu thanh vào tiếng “niêm” để hoàn thành từ “... vui”:'],

  // Tuần 21: Nụ hôn trên bàn tay, Làm anh, Cả nhà đi chơi núi
  [21, 'nu', 'Cử chỉ trìu mến của mẹ (... hôn)', 'nụ (dấu nặng)', ['nú (dấu sắc)', 'nù (dấu huyền)', 'nủ (dấu hỏi)'], 'Thêm dấu thanh vào tiếng “nu” để hoàn thành từ “... hôn”:'],
  [21, 'ban', 'Phần có năm ngón (... tay)', 'bàn (dấu huyền)', ['bán (dấu sắc)', 'bản (dấu hỏi)', 'bạn (dấu nặng)'], 'Thêm dấu thanh vào tiếng “ban” để hoàn thành từ “... tay”:'],
  [21, 'lam', 'Thực hiện một việc (... anh)', 'làm (dấu huyền)', ['lám (dấu sắc)', 'lảm (dấu hỏi)', 'lạm (dấu nặng)'], 'Thêm dấu thanh vào tiếng “lam” để hoàn thành tên bài “... anh”:'],
  [21, 'nhương', 'Dành phần hơn cho em nhỏ (... nhịn)', 'nhường (dấu huyền)', ['nhướng (dấu sắc)', 'nhưởng (dấu hỏi)', 'nhượng (dấu nặng)'], 'Thêm dấu thanh vào tiếng “nhương” để hoàn thành từ “... nhịn”:'],
  [21, 'nui', 'Địa hình cao lớn (đi chơi ...)', 'núi (dấu sắc)', ['nùi (dấu huyền)', 'nủi (dấu hỏi)', 'nụi (dấu nặng)'], 'Thêm dấu thanh vào tiếng “nui” để hoàn thành cụm “đi chơi ...”:'],
  [21, 'ca', 'Tất cả mọi người trong gia đình (... nhà)', 'cả (dấu hỏi)', ['cá (dấu sắc)', 'cà (dấu huyền)', 'cạ (dấu nặng)'], 'Thêm dấu thanh vào tiếng “ca” để hoàn thành cụm “... nhà”:'],
  [21, 'me', 'Người sinh thành yêu thương bé (bố ...)', 'mẹ (dấu nặng)', ['mé (dấu sắc)', 'mè (dấu huyền)', 'mẻ (dấu hỏi)'], 'Thêm dấu thanh vào tiếng “me” để hoàn thành từ “bố ...”:'],
  [21, 'nho', 'Ít tuổi hơn anh chị (em ...)', 'nhỏ (dấu hỏi)', ['nhó (dấu sắc)', 'nhò (dấu huyền)', 'nhọ (dấu nặng)'], 'Thêm dấu thanh vào tiếng “nho” để hoàn thành từ “em ...”:'],
  [21, 'đinh', 'Nơi cao nhất trên núi (... Quế)', 'đỉnh (dấu hỏi)', ['đình (dấu huyền)', 'đính (dấu sắc)', 'định (dấu nặng)'], 'Thêm dấu thanh vào tiếng “đinh” để hoàn thành địa danh “... Quế”:'],
  [21, 'ngon', 'Chỉ một quả núi cao (... núi)', 'ngọn (dấu nặng)', ['ngón (dấu sắc)', 'ngòn (dấu huyền)', 'ngỏn (dấu hỏi)'], 'Thêm dấu thanh vào tiếng “ngon” để hoàn thành từ “... núi”:'],

  // Tuần 22: Quạt cho bà ngủ, Bữa cơm gia đình, Ngôi nhà
  [22, 'quat', 'Đồ vật tạo gió mát (... cho bà ngủ)', 'quạt (dấu nặng)', ['quát (dấu sắc)', 'quàt (dấu huyền)', 'quảt (dấu hỏi)'], 'Thêm dấu thanh vào tiếng “quat” để hoàn thành tên bài “... cho bà ngủ”:'],
  [22, 'ngu', 'Nghỉ ngơi nhắm mắt (bà ...)', 'ngủ (dấu hỏi)', ['ngũ (dấu ngã)', 'ngú (dấu sắc)', 'ngù (dấu huyền)'], 'Thêm dấu thanh vào tiếng “ngu” để hoàn thành cụm “quạt cho bà ...”:'],
  [22, 'bưa', 'Lần ăn uống sum họp (... cơm)', 'bữa (dấu ngã)', ['bửa (dấu hỏi)', 'bứa (dấu sắc)', 'bừa (dấu huyền)'], 'Thêm dấu thanh vào tiếng “bưa” để hoàn thành từ “... cơm”:'],
  [22, 'đinh', 'Những người thân chung mái ấm (gia ...)', 'đình (dấu huyền)', ['đính (dấu sắc)', 'đỉnh (dấu hỏi)', 'định (dấu nặng)'], 'Thêm dấu thanh vào tiếng “đinh” để hoàn thành từ “gia ...”:'],
  [22, 'nha', 'Nơi gia đình sinh sống (ngôi ...)', 'nhà (dấu huyền)', ['nhá (dấu sắc)', 'nhả (dấu hỏi)', 'nhạ (dấu nặng)'], 'Thêm dấu thanh vào tiếng “nha” để hoàn thành từ “ngôi ...”:'],
  [22, 'ngoi', 'Vật lợp mái màu đỏ (mái ...)', 'ngói (dấu sắc)', ['ngòi (dấu huyền)', 'ngỏi (dấu hỏi)', 'ngọi (dấu nặng)'], 'Thêm dấu thanh vào tiếng “ngoi” để hoàn thành từ “mái ...”:'],
  [22, 'âm', 'Cảm giác dễ chịu, gần gũi (... áp)', 'ấm (dấu sắc)', ['ầm (dấu huyền)', 'ẩm (dấu hỏi)', 'ậm (dấu nặng)'], 'Thêm dấu thanh vào tiếng “âm” để hoàn thành từ “... áp”:'],
  [22, 'vây', 'Đoàn tụ đông đủ bên nhau (sum ...)', 'vầy (dấu huyền)', ['vấy (dấu sắc)', 'vẩy (dấu hỏi)', 'vậy (dấu nặng)'], 'Thêm dấu thanh vào tiếng “vây” để hoàn thành từ “sum ...”:'],
  [22, 'don', 'Thu xếp ngăn nắp (... dẹp)', 'dọn (dấu nặng)', ['dón (dấu sắc)', 'dòn (dấu huyền)', 'dỏn (dấu hỏi)'], 'Thêm dấu thanh vào tiếng “don” để hoàn thành từ “... dẹp”:'],
  [22, 'mai', 'Tổ ấm gia đình thân thương (... ấm)', 'mái (dấu sắc)', ['mài (dấu huyền)', 'mải (dấu hỏi)', 'mại (dấu nặng)'], 'Thêm dấu thanh vào tiếng “mai” để hoàn thành từ “... ấm”:'],

  // Tuần 23: Tôi đi học, Đi học, Hoa yêu thương
  [23, 'giao', 'Người dạy dỗ học sinh (cô ...)', 'giáo (dấu sắc)', ['giào (dấu huyền)', 'giảo (dấu hỏi)', 'giạo (dấu nặng)'], 'Thêm dấu thanh vào tiếng “giao” để hoàn thành từ “cô ...”:'],
  [23, 'đương', 'Lối nhỏ dẫn đến trường (con ...)', 'đường (dấu huyền)', ['đướng (dấu sắc)', 'đưởng (dấu hỏi)', 'đượng (dấu nặng)'], 'Thêm dấu thanh vào tiếng “đương” để hoàn thành từ “con ...”:'],
  [23, 'trương', 'Nơi bé đến học hằng ngày (mái ...)', 'trường (dấu huyền)', ['trướng (dấu sắc)', 'trưởng (dấu hỏi)', 'trượng (dấu nặng)'], 'Thêm dấu thanh vào tiếng “trương” để hoàn thành từ “mái ...”:'],
  [23, 'quyên', 'Đơn vị đếm sách vở (... sách)', 'quyển (dấu hỏi)', ['quyền (dấu huyền)', 'quyến (dấu sắc)', 'quyện (dấu nặng)'], 'Thêm dấu thanh vào tiếng “quyên” để hoàn thành từ “... sách”:'],
  [23, 'cap', 'Túi đeo đựng đồ học tập (... sách)', 'cặp (dấu nặng)', ['cắp (dấu sắc)', 'càp (dấu huyền)', 'cảp (dấu hỏi)'], 'Thêm dấu thanh vào tiếng “cap” để hoàn thành từ “... sách”:'],
  [23, 'chi', 'Dùng để viết vẽ (bút ...)', 'chì (dấu huyền)', ['chí (dấu sắc)', 'chỉ (dấu hỏi)', 'chị (dấu nặng)'], 'Thêm dấu thanh vào tiếng “chi” để hoàn thành từ “bút ...”:'],
  [23, 'tươi', 'Cho nước vào gốc cây (... hoa)', 'tưới (dấu sắc)', ['tười (dấu huyền)', 'tưởi (dấu hỏi)', 'tượi (dấu nặng)'], 'Thêm dấu thanh vào tiếng “tươi” để hoàn thành cụm “... hoa”:'],
  [23, 'mên', 'Quý trọng, gắn bó (mái trường ... yêu)', 'mến (dấu sắc)', ['mền (dấu huyền)', 'mển (dấu hỏi)', 'mện (dấu nặng)'], 'Thêm dấu thanh vào tiếng “mên” để hoàn thành cụm “mái trường ... yêu”:'],
  [23, 'trông', 'Gieo hạt, vun đất cho cây lên (... cây)', 'trồng (dấu huyền)', ['trống (dấu sắc)', 'trổng (dấu hỏi)', 'trộng (dấu nặng)'], 'Thêm dấu thanh vào tiếng “trông” để hoàn thành cụm “... cây”:'],
  [23, 'đên', 'Tới một nơi nào đó (... trường)', 'đến (dấu sắc)', ['đền (dấu huyền)', 'đển (dấu hỏi)', 'đện (dấu nặng)'], 'Thêm dấu thanh vào tiếng “đên” để hoàn thành cụm “... trường”:'],

  // Tuần 24: Cây bàng và lớp học, Bác trống trường, Giờ ra chơi
  [24, 'bang', 'Loài cây tán rộng giữa sân trường (cây ...)', 'bàng (dấu huyền)', ['bảng (dấu hỏi)', 'báng (dấu sắc)', 'bạng (dấu nặng)'], 'Thêm dấu thanh vào tiếng “bang” để hoàn thành từ “cây ...”:'],
  [24, 'trông', 'Đánh vang báo giờ học (bác ... trường)', 'trống (dấu sắc)', ['trồng (dấu huyền)', 'trổng (dấu hỏi)', 'trộng (dấu nặng)'], 'Thêm dấu thanh vào tiếng “trông” để hoàn thành cụm “bác ... trường”:'],
  [24, 'giơ', 'Khoảng thời gian nghỉ giữa tiết (... ra chơi)', 'giờ (dấu huyền)', ['giớ (dấu sắc)', 'giở (dấu hỏi)', 'giợ (dấu nặng)'], 'Thêm dấu thanh vào tiếng “giơ” để hoàn thành từ “... ra chơi”:'],
  [24, 'la', 'Màu xanh mọc trên cành (tán ...)', 'lá (dấu sắc)', ['là (dấu huyền)', 'lả (dấu hỏi)', 'lạ (dấu nặng)'], 'Thêm dấu thanh vào tiếng “la” để hoàn thành từ “tán ...”:'],
  [24, 'nhay', 'Trò chơi vận động giờ giải lao (... dây)', 'nhảy (dấu hỏi)', ['nháy (dấu sắc)', 'nhày (dấu huyền)', 'nhạy (dấu nặng)'], 'Thêm dấu thanh vào tiếng “nhay” để hoàn thành từ “... dây”:'],
  [24, 'đoan', 'Gắn bó, thương yêu nhau (... kết)', 'đoàn (dấu huyền)', ['đoán (dấu sắc)', 'đoản (dấu hỏi)', 'đoạn (dấu nặng)'], 'Thêm dấu thanh vào tiếng “đoan” để hoàn thành từ “... kết”:'],
  [24, 'bong', 'Khu vực mát dưới tán cây (... mát)', 'bóng (dấu sắc)', ['bòng (dấu huyền)', 'bỏng (dấu hỏi)', 'bọng (dấu nặng)'], 'Thêm dấu thanh vào tiếng “bong” để hoàn thành từ “... mát”:'],
  [24, 'tiêng', 'Âm thanh vang lên (... trống)', 'tiếng (dấu sắc)', ['tiềng (dấu huyền)', 'tiểng (dấu hỏi)', 'tiệng (dấu nặng)'], 'Thêm dấu thanh vào tiếng “tiêng” để hoàn thành từ “... trống”:'],
  [24, 'câu', 'Trò chơi dùng chân tâng (... đá)', 'cầu (dấu huyền)', ['cấu (dấu sắc)', 'cẩu (dấu hỏi)', 'cậu (dấu nặng)'], 'Thêm dấu thanh vào tiếng “câu” để hoàn thành cụm “đá ...”:'],
  [24, 'bac', 'Cách gọi thân thương chiếc trống (... trống trường)', 'bác (dấu sắc)', ['bạc (dấu nặng)', 'bàc (dấu huyền)', 'bảc (dấu hỏi)'], 'Thêm dấu thanh vào tiếng “bac” để hoàn thành cụm “... trống trường”:'],

  // Tuần 25: Rửa tay trước khi ăn, Lời chào, Khi mẹ vắng nhà
  [25, 'rưa', 'Làm sạch bằng nước (... tay)', 'rửa (dấu hỏi)', ['rữa (dấu ngã)', 'rứa (dấu sắc)', 'rừa (dấu huyền)'], 'Thêm dấu thanh vào tiếng “rưa” để hoàn thành cụm “... tay”:'],
  [25, 'chao', 'Câu nói lễ phép khi gặp mặt (lời ...)', 'chào (dấu huyền)', ['cháo (dấu sắc)', 'chảo (dấu hỏi)', 'chạo (dấu nặng)'], 'Thêm dấu thanh vào tiếng “chao” để hoàn thành từ “lời ...”:'],
  [25, 'lê', 'Cư xử ngoan ngoãn, kính trọng (... phép)', 'lễ (dấu ngã)', ['lể (dấu hỏi)', 'lế (dấu sắc)', 'lề (dấu huyền)'], 'Thêm dấu thanh vào tiếng “lê” để hoàn thành từ “... phép”:'],
  [25, 'văng', 'Không có mặt ở nhà (mẹ ... nhà)', 'vắng (dấu sắc)', ['vằng (dấu huyền)', 'vẳng (dấu hỏi)', 'vặng (dấu nặng)'], 'Thêm dấu thanh vào tiếng “văng” để hoàn thành cụm “khi mẹ ... nhà”:'],
  [25, 'cưa', 'Lối ra vào ngôi nhà (khóa ...)', 'cửa (dấu hỏi)', ['cữa (dấu ngã)', 'cứa (dấu sắc)', 'cừa (dấu huyền)'], 'Thêm dấu thanh vào tiếng “cưa” để hoàn thành cụm “khóa ...”:'],
  [25, 'la', 'Người không quen biết (người ...)', 'lạ (dấu nặng)', ['lá (dấu sắc)', 'là (dấu huyền)', 'lả (dấu hỏi)'], 'Thêm dấu thanh vào tiếng “la” để hoàn thành từ “người ...”:'],
  [25, 'sach', 'Không còn bụi bẩn (... sẽ)', 'sạch (dấu nặng)', ['sách (dấu sắc)', 'sàch (dấu huyền)', 'sảch (dấu hỏi)'], 'Thêm dấu thanh vào tiếng “sach” để hoàn thành từ “... sẽ”:'],
  [25, 'se', 'Gọn gàng, không bẩn (sạch ...)', 'sẽ (dấu ngã)', ['sẻ (dấu hỏi)', 'sé (dấu sắc)', 'sè (dấu huyền)'], 'Thêm dấu thanh vào tiếng “se” để hoàn thành từ “sạch ...”:'],
  [25, 'lơi', 'Câu nói dịu dàng (... chào)', 'lời (dấu huyền)', ['lới (dấu sắc)', 'lởi (dấu hỏi)', 'lợi (dấu nặng)'], 'Thêm dấu thanh vào tiếng “lơi” để hoàn thành từ “... chào”:'],
  [25, 'nươc', 'Dòng trong mát dùng để rửa tay (... sạch)', 'nước (dấu sắc)', ['nược (dấu nặng)', 'nươc (không dấu)', 'nườc (dấu huyền)'], 'Thêm dấu thanh vào tiếng “nươc” để hoàn thành từ “... sạch”:'],

  // Tuần 26: Nếu không may bị lạc, Đèn giao thông, Ôn tập
  [26, 'lac', 'Không thấy bố mẹ ở chỗ đông người (bị ...)', 'lạc (dấu nặng)', ['lác (dấu sắc)', 'làc (dấu huyền)', 'lảc (dấu hỏi)'], 'Thêm dấu thanh vào tiếng “lac” để hoàn thành cụm “bị ...”:'],
  [26, 'tinh', 'Không hoảng sợ, giữ đầu óc sáng suốt (bình ...)', 'tĩnh (dấu ngã)', ['tỉnh (dấu hỏi)', 'tính (dấu sắc)', 'tình (dấu huyền)'], 'Thêm dấu thanh vào tiếng “tinh” để hoàn thành từ “bình ...”:'],
  [26, 'đen', 'Thiết bị phát sáng tín hiệu (... giao thông)', 'đèn (dấu huyền)', ['đến (dấu sắc)', 'đển (dấu hỏi)', 'đện (dấu nặng)'], 'Thêm dấu thanh vào tiếng “đen” để hoàn thành từ “... giao thông”:'],
  [26, 'đo', 'Màu báo hiệu xe phải dừng lại (đèn ...)', 'đỏ (dấu hỏi)', ['đó (dấu sắc)', 'đò (dấu huyền)', 'đọ (dấu nặng)'], 'Thêm dấu thanh vào tiếng “đo” để hoàn thành từ “đèn ...”:'],
  [26, 'vang', 'Màu nhắc xe đi chậm lại (đèn ...)', 'vàng (dấu huyền)', ['váng (dấu sắc)', 'vảng (dấu hỏi)', 'vạng (dấu nặng)'], 'Thêm dấu thanh vào tiếng “vang” để hoàn thành từ “đèn ...”:'],
  [26, 'dưng', 'Không đi tiếp nữa (... lại)', 'dừng (dấu huyền)', ['dứng (dấu sắc)', 'dửng (dấu hỏi)', 'dựng (dấu nặng)'], 'Thêm dấu thanh vào tiếng “dưng” để hoàn thành cụm “... lại”:'],
  [26, 'bao', 'Người giữ an ninh ở tòa nhà (... vệ)', 'bảo (dấu hỏi)', ['báo (dấu sắc)', 'bào (dấu huyền)', 'bạo (dấu nặng)'], 'Thêm dấu thanh vào tiếng “bao” để hoàn thành từ “... vệ”:'],
  [26, 'toan', 'Không gặp nguy hiểm (an ...)', 'toàn (dấu huyền)', ['toán (dấu sắc)', 'toản (dấu hỏi)', 'toạn (dấu nặng)'], 'Thêm dấu thanh vào tiếng “toan” để hoàn thành từ “an ...”:'],
  [26, 'nhơ', 'Mong người lớn hỗ trợ (... giúp đỡ)', 'nhờ (dấu huyền)', ['nhớ (dấu sắc)', 'nhở (dấu hỏi)', 'nhợ (dấu nặng)'], 'Thêm dấu thanh vào tiếng “nhơ” để hoàn thành cụm “... giúp đỡ”:'],
  [26, 'mu', 'Đội khi đi xe máy (... bảo hiểm)', 'mũ (dấu ngã)', ['mủ (dấu hỏi)', 'mú (dấu sắc)', 'mù (dấu huyền)'], 'Thêm dấu thanh vào tiếng “mu” để hoàn thành từ “... bảo hiểm”:'],

  // Tuần 27: Kiến và chim bồ câu, Câu chuyện của rễ, Câu hỏi của sói
  [27, 'kiên', 'Loài vật nhỏ bé chăm chỉ (con ...)', 'kiến (dấu sắc)', ['kiền (dấu huyền)', 'kiển (dấu hỏi)', 'kiện (dấu nặng)'], 'Thêm dấu thanh vào tiếng “kiên” để gọi tên bạn nhỏ trong bài Kiến và chim bồ câu:'],
  [27, 'rê', 'Bộ phận bám sâu trong đất nuôi cây (... cây)', 'rễ (dấu ngã)', ['rể (dấu hỏi)', 'rế (dấu sắc)', 'rề (dấu huyền)'], 'Thêm dấu thanh vào tiếng “rê” để hoàn thành từ “... cây”:'],
  [27, 'soi', 'Loài thú xuất hiện trong bài Câu hỏi của ...', 'sói (dấu sắc)', ['sòi (dấu huyền)', 'sỏi (dấu hỏi)', 'sọi (dấu nặng)'], 'Thêm dấu thanh vào tiếng “soi” để hoàn thành tên bài “Câu hỏi của ...”:'],
  [27, 'bô', 'Loài chim hiền lành (... câu)', 'bồ (dấu huyền)', ['bố (dấu sắc)', 'bổ (dấu hỏi)', 'bộ (dấu nặng)'], 'Thêm dấu thanh vào tiếng “bô” để hoàn thành từ “... câu”:'],
  [27, 'đơ', 'Chung tay hỗ trợ bạn (giúp ...)', 'đỡ (dấu ngã)', ['đở (dấu hỏi)', 'đớ (dấu sắc)', 'đờ (dấu huyền)'], 'Thêm dấu thanh vào tiếng “đơ” để hoàn thành từ “giúp ...”:'],
  [27, 'hoi', 'Điều thắc mắc cần trả lời (câu ...)', 'hỏi (dấu hỏi)', ['hõi (dấu ngã)', 'hói (dấu sắc)', 'hòi (dấu huyền)'], 'Thêm dấu thanh vào tiếng “hoi” để hoàn thành từ “câu ...”:'],
  [27, 'cưu', 'Giúp thoát khỏi nguy hiểm (... bạn)', 'cứu (dấu sắc)', ['cừu (dấu huyền)', 'cửu (dấu hỏi)', 'cựu (dấu nặng)'], 'Thêm dấu thanh vào tiếng “cưu” để hoàn thành cụm “... bạn”:'],
  [27, 'chuyên', 'Bài kể thú vị (câu ...)', 'chuyện (dấu nặng)', ['chuyến (dấu sắc)', 'chuyền (dấu huyền)', 'chuyển (dấu hỏi)'], 'Thêm dấu thanh vào tiếng “chuyên” để hoàn thành từ “câu ...”:'],
  [27, 'soc', 'Bạn nhỏ nhanh nhẹn sống trên cây (con ...)', 'sóc (dấu sắc)', ['sọc (dấu nặng)', 'sòc (dấu huyền)', 'sỏc (dấu hỏi)'], 'Thêm dấu thanh vào tiếng “soc” để gọi tên con vật nhỏ bé trên cành cây:'],
  [27, 'biêt', 'Ghi nhớ công lao người giúp mình (... ơn)', 'biết (dấu sắc)', ['biệt (dấu nặng)', 'bièt (dấu huyền)', 'biẻt (dấu hỏi)'], 'Thêm dấu thanh vào tiếng “biêt” để hoàn thành từ “... ơn”:'],

  // Tuần 28: Chú bé chăn cừu, Tiếng vọng của núi, Ôn tập
  [28, 'cưu', 'Loài vật lông trắng hiền lành (đàn ...)', 'cừu (dấu huyền)', ['cứu (dấu sắc)', 'cửu (dấu hỏi)', 'cựu (dấu nặng)'], 'Thêm dấu thanh vào tiếng “cưu” để hoàn thành từ “đàn ...”:'],
  [28, 'vong', 'Âm thanh dội lại từ vách núi (tiếng ...)', 'vọng (dấu nặng)', ['vóng (dấu sắc)', 'vòng (dấu huyền)', 'vỏng (dấu hỏi)'], 'Thêm dấu thanh vào tiếng “vong” để hoàn thành từ “tiếng ...”:'],
  [28, 'thưc', 'Ngay thẳng, không gian dối (trung ...)', 'thực (dấu nặng)', ['thức (dấu sắc)', 'thừc (dấu huyền)', 'thửc (dấu hỏi)'], 'Thêm dấu thanh vào tiếng “thưc” để hoàn thành từ “trung ...”:'],
  [28, 'dôi', 'Nói điều không có thật (nói ...)', 'dối (dấu sắc)', ['dồi (dấu huyền)', 'dổi (dấu hỏi)', 'dội (dấu nặng)'], 'Thêm dấu thanh vào tiếng “dôi” để hoàn thành từ “nói ...”:'],
  [28, 'nhe', 'Âm thanh dịu dàng (... nhàng)', 'nhẹ (dấu nặng)', ['nhé (dấu sắc)', 'nhè (dấu huyền)', 'nhẻ (dấu hỏi)'], 'Thêm dấu thanh vào tiếng “nhe” để hoàn thành từ “... nhàng”:'],
  [28, 'đan', 'Nhiều con vật đi cùng nhau (... cừu)', 'đàn (dấu huyền)', ['đán (dấu sắc)', 'đản (dấu hỏi)', 'đạn (dấu nặng)'], 'Thêm dấu thanh vào tiếng “đan” để hoàn thành từ “... cừu”:'],
  [28, 'chu', 'Cách gọi cậu nhỏ (... bé chăn cừu)', 'chú (dấu sắc)', ['chù (dấu huyền)', 'chủ (dấu hỏi)', 'chụ (dấu nặng)'], 'Thêm dấu thanh vào tiếng “chu” để hoàn thành tên bài “... bé chăn cừu”:'],
  [28, 'nghi', 'Suy xét kĩ trước khi nói (suy ...)', 'nghĩ (dấu ngã)', ['nghỉ (dấu hỏi)', 'nghí (dấu sắc)', 'nghì (dấu huyền)'], 'Thêm dấu thanh vào tiếng “nghi” để hoàn thành từ “suy ...”:'],
  [28, 'nhang', 'Êm ái, dễ nghe (nhẹ ...)', 'nhàng (dấu huyền)', ['nháng (dấu sắc)', 'nhảng (dấu hỏi)', 'nhạng (dấu nặng)'], 'Thêm dấu thanh vào tiếng “nhang” để hoàn thành từ “nhẹ ...”:'],
  [28, 'đep', 'Tốt lành, đáng quý (lời hay ý ...)', 'đẹp (dấu nặng)', ['đép (dấu sắc)', 'đèp (dấu huyền)', 'đẻp (dấu hỏi)'], 'Thêm dấu thanh vào tiếng “đep” để hoàn thành cụm “lời hay ý ...”:'],

  // Tuần 29: Loài chim của biển cả, Bảy sắc cầu vồng, Chúa tể rừng xanh
  [29, 'biên', 'Vùng nước mặn rộng lớn (... cả)', 'biển (dấu hỏi)', ['biến (dấu sắc)', 'biền (dấu huyền)', 'biện (dấu nặng)'], 'Thêm dấu thanh vào tiếng “biên” để hoàn thành từ “... cả”:'],
  [29, 'hai', 'Loài chim cánh dài trên biển (... âu)', 'hải (dấu hỏi)', ['hãi (dấu ngã)', 'hái (dấu sắc)', 'hài (dấu huyền)'], 'Thêm dấu thanh vào tiếng “hai” để hoàn thành từ “... âu”:'],
  [29, 'vông', 'Vòng cung bảy màu sau mưa (cầu ...)', 'vồng (dấu huyền)', ['vống (dấu sắc)', 'vổng (dấu hỏi)', 'vộng (dấu nặng)'], 'Thêm dấu thanh vào tiếng “vông” để hoàn thành từ “cầu ...”:'],
  [29, 'bay', 'Số lượng màu của cầu vồng (... sắc)', 'bảy (dấu hỏi)', ['bẫy (dấu ngã)', 'báy (dấu sắc)', 'bày (dấu huyền)'], 'Thêm dấu thanh vào tiếng “bay” để hoàn thành cụm “... sắc cầu vồng”:'],
  [29, 'hô', 'Chúa tể của rừng xanh (con ...)', 'hổ (dấu hỏi)', ['hồ (dấu huyền)', 'hố (dấu sắc)', 'hộ (dấu nặng)'], 'Thêm dấu thanh vào tiếng “hô” để gọi tên chúa tể rừng xanh:'],
  [29, 'rưng', 'Nơi nhiều cây cối và thú sống (... xanh)', 'rừng (dấu huyền)', ['rứng (dấu sắc)', 'rửng (dấu hỏi)', 'rựng (dấu nặng)'], 'Thêm dấu thanh vào tiếng “rưng” để hoàn thành từ “... xanh”:'],
  [29, 'song', 'Nước biển dập dờn (... biển)', 'sóng (dấu sắc)', ['sòng (dấu huyền)', 'sỏng (dấu hỏi)', 'sọng (dấu nặng)'], 'Thêm dấu thanh vào tiếng “song” để hoàn thành từ “... biển”:'],
  [29, 'tê', 'Người đứng đầu muôn loài (chúa ...)', 'tể (dấu hỏi)', ['tễ (dấu ngã)', 'tế (dấu sắc)', 'tề (dấu huyền)'], 'Thêm dấu thanh vào tiếng “tê” để hoàn thành từ “chúa ...”:'],
  [29, 'trơi', 'Khoảng không xanh cao phía trên (bầu ...)', 'trời (dấu huyền)', ['trới (dấu sắc)', 'trởi (dấu hỏi)', 'trợi (dấu nặng)'], 'Thêm dấu thanh vào tiếng “trơi” để hoàn thành từ “bầu ...”:'],
  [29, 'vô', 'Âm thanh sóng đập vào bờ (sóng ...)', 'vỗ (dấu ngã)', ['vổ (dấu hỏi)', 'vố (dấu sắc)', 'vồ (dấu huyền)'], 'Thêm dấu thanh vào tiếng “vô” để hoàn thành cụm “sóng ...”:'],

  // Tuần 30: Cuộc thi tài năng rừng xanh, Cây liễu dẻo dai
  [30, 'liêu', 'Loài cây cành rủ mềm mại (cây ...)', 'liễu (dấu ngã)', ['liểu (dấu hỏi)', 'liếu (dấu sắc)', 'liều (dấu huyền)'], 'Thêm dấu thanh vào tiếng “liêu” để hoàn thành tên bài “Cây ... dẻo dai”:'],
  [30, 'deo', 'Mềm mại bền bỉ trước gió (... dai)', 'dẻo (dấu hỏi)', ['dẽo (dấu ngã)', 'déo (dấu sắc)', 'dèo (dấu huyền)'], 'Thêm dấu thanh vào tiếng “deo” để hoàn thành từ “... dai”:'],
  [30, 'tai', 'Khả năng nổi bật (... năng)', 'tài (dấu huyền)', ['tái (dấu sắc)', 'tải (dấu hỏi)', 'tại (dấu nặng)'], 'Thêm dấu thanh vào tiếng “tai” để hoàn thành từ “... năng”:'],
  [30, 'bao', 'Gió mưa rất mạnh (cơn ...)', 'bão (dấu ngã)', ['bảo (dấu hỏi)', 'báo (dấu sắc)', 'bào (dấu huyền)'], 'Thêm dấu thanh vào tiếng “bao” để hoàn thành từ “cơn ...”:'],
  [30, 'mêm', 'Nhẹ nhàng, uyển chuyển (... mại)', 'mềm (dấu huyền)', ['mếm (dấu sắc)', 'mểm (dấu hỏi)', 'mệm (dấu nặng)'], 'Thêm dấu thanh vào tiếng “mêm” để hoàn thành từ “... mại”:'],
  [30, 'manh', 'Có sức lực lớn (gió ...)', 'mạnh (dấu nặng)', ['mánh (dấu sắc)', 'mành (dấu huyền)', 'mảnh (dấu hỏi)'], 'Thêm dấu thanh vào tiếng “manh” để hoàn thành cụm “gió ...”:'],
  [30, 'cuôc', 'Sự kiện tranh tài (... thi)', 'cuộc (dấu nặng)', ['cuốc (dấu sắc)', 'cuồc (dấu huyền)', 'cuổc (dấu hỏi)'], 'Thêm dấu thanh vào tiếng “cuôc” để hoàn thành từ “... thi”:'],
  [30, 'canh', 'Phần vươn ra từ thân cây (... liễu)', 'cành (dấu huyền)', ['cánh (dấu sắc)', 'cảnh (dấu hỏi)', 'cạnh (dấu nặng)'], 'Thêm dấu thanh vào tiếng “canh” để hoàn thành từ “... liễu”:'],
  [30, 'hoa', 'Loài chim hót rất hay (... mi)', 'họa (dấu nặng)', ['hóa (dấu sắc)', 'hòa (dấu huyền)', 'hỏa (dấu hỏi)'], 'Thêm dấu thanh vào tiếng “hoa” để hoàn thành tên loài chim “... mi”:'],
  [30, 'vưng', 'Đứng chắc chắn không đổ (... vàng)', 'vững (dấu ngã)', ['vửng (dấu hỏi)', 'vứng (dấu sắc)', 'vừng (dấu huyền)'], 'Thêm dấu thanh vào tiếng “vưng” để hoàn thành từ “... vàng”:'],

  // Tuần 31: Tia nắng đi đâu, Trong giấc mơ buổi sáng, Ngày mới bắt đầu, Hỏi mẹ
  [31, 'năng', 'Ánh sáng ấm áp của mặt trời (tia ...)', 'nắng (dấu sắc)', ['nằng (dấu huyền)', 'nẳng (dấu hỏi)', 'nặng (dấu nặng)'], 'Thêm dấu thanh vào tiếng “năng” để hoàn thành từ “tia ...”:'],
  [31, 'buôi', 'Khoảng thời gian trong ngày (... sáng)', 'buổi (dấu hỏi)', ['buỗi (dấu ngã)', 'buối (dấu sắc)', 'buồi (dấu huyền)'], 'Thêm dấu thanh vào tiếng “buôi” để hoàn thành từ “... sáng”:'],
  [31, 'sang', 'Đầu ngày khi mặt trời lên (buổi ...)', 'sáng (dấu sắc)', ['sàng (dấu huyền)', 'sảng (dấu hỏi)', 'sạng (dấu nặng)'], 'Thêm dấu thanh vào tiếng “sang” để hoàn thành từ “buổi ...”:'],
  [31, 'mơi', 'Vừa bắt đầu, chưa cũ (ngày ...)', 'mới (dấu sắc)', ['mời (dấu huyền)', 'mởi (dấu hỏi)', 'mợi (dấu nặng)'], 'Thêm dấu thanh vào tiếng “mơi” để hoàn thành từ “ngày ...”:'],
  [31, 'ngay', 'Đơn vị thời gian có sáng trưa chiều tối (... mới)', 'ngày (dấu huyền)', ['ngáy (dấu sắc)', 'ngảy (dấu hỏi)', 'ngạy (dấu nặng)'], 'Thêm dấu thanh vào tiếng “ngay” để hoàn thành từ “... mới”:'],
  [31, 'sơm', 'Trước giờ muộn (dậy ...)', 'sớm (dấu sắc)', ['sờm (dấu huyền)', 'sởm (dấu hỏi)', 'sợm (dấu nặng)'], 'Thêm dấu thanh vào tiếng “sơm” để hoàn thành cụm “dậy ...”:'],
  [31, 'dây', 'Rời giường lúc bình minh (... sớm)', 'dậy (dấu nặng)', ['dấy (dấu sắc)', 'dầy (dấu huyền)', 'dẩy (dấu hỏi)'], 'Thêm dấu thanh vào tiếng “dây” để hoàn thành cụm “... sớm”:'],
  [31, 'binh', 'Lúc mặt trời mới mọc (... minh)', 'bình (dấu huyền)', ['bính (dấu sắc)', 'bỉnh (dấu hỏi)', 'bịnh (dấu nặng)'], 'Thêm dấu thanh vào tiếng “binh” để hoàn thành từ “... minh”:'],
  [31, 'giot', 'Hạt nước nhỏ long lanh trên lá (... sương)', 'giọt (dấu nặng)', ['giót (dấu sắc)', 'giòt (dấu huyền)', 'giỏt (dấu hỏi)'], 'Thêm dấu thanh vào tiếng “giot” để hoàn thành từ “... sương”:'],
  [31, 'đâu', 'Mở màn cho một việc (bắt ...)', 'đầu (dấu huyền)', ['đấu (dấu sắc)', 'đẩu (dấu hỏi)', 'đậu (dấu nặng)'], 'Thêm dấu thanh vào tiếng “đâu” để hoàn thành từ “bắt ...”:'],

  // Tuần 32: Những cánh cò, Buổi trưa hè, Hoa phượng
  [32, 'canh', 'Bộ phận giúp chim bay cao (... cò)', 'cánh (dấu sắc)', ['cành (dấu huyền)', 'cảnh (dấu hỏi)', 'cạnh (dấu nặng)'], 'Thêm dấu thanh vào tiếng “canh” để hoàn thành từ “... cò”:'],
  [32, 'co', 'Loài chim trắng bay trên đồng lúa (cánh ...)', 'cò (dấu huyền)', ['có (dấu sắc)', 'cỏ (dấu hỏi)', 'cọ (dấu nặng)'], 'Thêm dấu thanh vào tiếng “co” để hoàn thành từ “cánh ...”:'],
  [32, 'he', 'Mùa nắng ấm có hoa phượng nở (trưa ...)', 'hè (dấu huyền)', ['hé (dấu sắc)', 'hẻ (dấu hỏi)', 'hẹ (dấu nặng)'], 'Thêm dấu thanh vào tiếng “he” để hoàn thành từ “trưa ...”:'],
  [32, 'phương', 'Loài hoa đỏ rực sân trường (hoa ...)', 'phượng (dấu nặng)', ['phướng (dấu sắc)', 'phường (dấu huyền)', 'phưởng (dấu hỏi)'], 'Thêm dấu thanh vào tiếng “phương” để hoàn thành từ “hoa ...”:'],
  [32, 'lua', 'Cây lương thực trên đồng (đồng ...)', 'lúa (dấu sắc)', ['lùa (dấu huyền)', 'lủa (dấu hỏi)', 'lụa (dấu nặng)'], 'Thêm dấu thanh vào tiếng “lua” để hoàn thành từ “đồng ...”:'],
  [32, 'mua', 'Một khoảng thời tiết trong năm (... hè)', 'mùa (dấu huyền)', ['múa (dấu sắc)', 'mủa (dấu hỏi)', 'mụa (dấu nặng)'], 'Thêm dấu thanh vào tiếng “mua” để hoàn thành từ “... hè”:'],
  [32, 'rưc', 'Màu sắc chói lọi nổi bật (đỏ ...)', 'rực (dấu nặng)', ['rức (dấu sắc)', 'rừc (dấu huyền)', 'rửc (dấu hỏi)'], 'Thêm dấu thanh vào tiếng “rưc” để hoàn thành từ “đỏ ...”:'],
  [32, 'nghi', 'Tạm dừng học để vui chơi (... hè)', 'nghỉ (dấu hỏi)', ['nghĩ (dấu ngã)', 'nghí (dấu sắc)', 'nghì (dấu huyền)'], 'Thêm dấu thanh vào tiếng “nghi” để hoàn thành từ “... hè”:'],
  [32, 'trăng', 'Màu bộ lông của chim cò (màu ...)', 'trắng (dấu sắc)', ['trằng (dấu huyền)', 'trẳng (dấu hỏi)', 'trặng (dấu nặng)'], 'Thêm dấu thanh vào tiếng “trăng” để chỉ màu lông của chim cò:'],
  [32, 'đông', 'Khoảng đất rộng trồng lúa (cánh ...)', 'đồng (dấu huyền)', ['đống (dấu sắc)', 'đổng (dấu hỏi)', 'động (dấu nặng)'], 'Thêm dấu thanh vào tiếng “đông” để hoàn thành từ “cánh ...”:'],

  // Tuần 33: Cậu bé thông minh, Lính cứu hỏa, Lớn lên bạn làm gì?
  [33, 'câu', 'Cách gọi một bạn trai nhỏ (... bé thông minh)', 'cậu (dấu nặng)', ['cấu (dấu sắc)', 'cầu (dấu huyền)', 'cẩu (dấu hỏi)'], 'Thêm dấu thanh vào tiếng “câu” để hoàn thành tên bài “... bé thông minh”:'],
  [33, 'linh', 'Người làm nhiệm vụ dập cháy (... cứu hỏa)', 'lính (dấu sắc)', ['lình (dấu huyền)', 'lỉnh (dấu hỏi)', 'lịnh (dấu nặng)'], 'Thêm dấu thanh vào tiếng “linh” để hoàn thành từ “... cứu hỏa”:'],
  [33, 'hoa', 'Lửa cháy trong từ ghép (cứu ...)', 'hỏa (dấu hỏi)', ['hõa (dấu ngã)', 'hóa (dấu sắc)', 'hòa (dấu huyền)'], 'Thêm dấu thanh vào tiếng “hoa” để hoàn thành từ “cứu ...”:'],
  [33, 'lưa', 'Rất nóng, gây cháy (ngọn ...)', 'lửa (dấu hỏi)', ['lữa (dấu ngã)', 'lứa (dấu sắc)', 'lừa (dấu huyền)'], 'Thêm dấu thanh vào tiếng “lưa” để hoàn thành từ “ngọn ...”:'],
  [33, 'lơn', 'Trưởng thành theo thời gian (... lên)', 'lớn (dấu sắc)', ['lờn (dấu huyền)', 'lởn (dấu hỏi)', 'lợn (dấu nặng)'], 'Thêm dấu thanh vào tiếng “lơn” để hoàn thành tên bài “... lên bạn làm gì?”:'],
  [33, 'si', 'Người chữa bệnh cho mọi người (bác ...)', 'sĩ (dấu ngã)', ['sỉ (dấu hỏi)', 'sí (dấu sắc)', 'sì (dấu huyền)'], 'Thêm dấu thanh vào tiếng “si” để hoàn thành từ “bác ...”:'],
  [33, 'dung', 'Không sợ nguy hiểm (... cảm)', 'dũng (dấu ngã)', ['dủng (dấu hỏi)', 'dúng (dấu sắc)', 'dùng (dấu huyền)'], 'Thêm dấu thanh vào tiếng “dung” để hoàn thành từ “... cảm”:'],
  [33, 'cam', 'Gan dạ, mạnh mẽ (dũng ...)', 'cảm (dấu hỏi)', ['cám (dấu sắc)', 'càm (dấu huyền)', 'cạm (dấu nặng)'], 'Thêm dấu thanh vào tiếng “cam” để hoàn thành từ “dũng ...”:'],
  [33, 'nghê', 'Công việc có ích cho xã hội (... nghiệp)', 'nghề (dấu huyền)', ['nghế (dấu sắc)', 'nghể (dấu hỏi)', 'nghệ (dấu nặng)'], 'Thêm dấu thanh vào tiếng “nghê” để hoàn thành từ “... nghiệp”:'],
  [33, 'đô', 'Câu hỏi thử trí thông minh (câu ...)', 'đố (dấu sắc)', ['đồ (dấu huyền)', 'đổ (dấu hỏi)', 'độ (dấu nặng)'], 'Thêm dấu thanh vào tiếng “đô” để hoàn thành từ “câu ...”:'],

  // Tuần 34: Ruộng bậc thang ở Sa Pa, Nhớ ơn, Du lịch biển Việt Nam
  [34, 'ruông', 'Nơi bà con trồng lúa (... bậc thang)', 'ruộng (dấu nặng)', ['ruống (dấu sắc)', 'ruồng (dấu huyền)', 'ruổng (dấu hỏi)'], 'Thêm dấu thanh vào tiếng “ruông” để hoàn thành từ “... bậc thang”:'],
  [34, 'nhơ', 'Luôn ghi lòng tạc dạ (... ơn)', 'nhớ (dấu sắc)', ['nhờ (dấu huyền)', 'nhở (dấu hỏi)', 'nhợ (dấu nặng)'], 'Thêm dấu thanh vào tiếng “nhơ” để hoàn thành tên bài “... ơn”:'],
  [34, 'bai', 'Dải cát trải dài ven biển (... biển)', 'bãi (dấu ngã)', ['bải (dấu hỏi)', 'bái (dấu sắc)', 'bài (dấu huyền)'], 'Thêm dấu thanh vào tiếng “bai” để hoàn thành từ “... biển”:'],
  [34, 'lich', 'Đi tham quan cảnh đẹp (du ...)', 'lịch (dấu nặng)', ['lích (dấu sắc)', 'lìch (dấu huyền)', 'lỉch (dấu hỏi)'], 'Thêm dấu thanh vào tiếng “lich” để hoàn thành từ “du ...”:'],
  [34, 'cat', 'Hạt mịn phủ trắng bờ biển (... trắng)', 'cát (dấu sắc)', ['cạt (dấu nặng)', 'càt (dấu huyền)', 'cảt (dấu hỏi)'], 'Thêm dấu thanh vào tiếng “cat” để hoàn thành từ “... trắng”:'],
  [34, 'chin', 'Lúa đã ngả vàng đến mùa thu hoạch (lúa ...)', 'chín (dấu sắc)', ['chìn (dấu huyền)', 'chỉn (dấu hỏi)', 'chịn (dấu nặng)'], 'Thêm dấu thanh vào tiếng “chin” để hoàn thành cụm “lúa ...”:'],
  [34, 'đât', 'Giang sơn quê hương (... nước)', 'đất (dấu sắc)', ['đật (dấu nặng)', 'đầt (dấu huyền)', 'đẩt (dấu hỏi)'], 'Thêm dấu thanh vào tiếng “đât” để hoàn thành từ “... nước”:'],
  [34, 'hao', 'Vinh dự, hãnh diện (tự ...)', 'hào (dấu huyền)', ['háo (dấu sắc)', 'hảo (dấu hỏi)', 'hạo (dấu nặng)'], 'Thêm dấu thanh vào tiếng “hao” để hoàn thành từ “tự ...”:'],
  [34, 'thanh', 'Công trình di tích cổ (... Điện Hải)', 'thành (dấu huyền)', ['thánh (dấu sắc)', 'thảnh (dấu hỏi)', 'thạnh (dấu nặng)'], 'Thêm dấu thanh vào tiếng “thanh” để hoàn thành tên di tích “... Điện Hải”:'],
  [34, 'sư', 'Những chuyện xưa đáng nhớ (lịch ...)', 'sử (dấu hỏi)', ['sữ (dấu ngã)', 'sứ (dấu sắc)', 'sừ (dấu huyền)'], 'Thêm dấu thanh vào tiếng “sư” để hoàn thành từ “lịch ...”:'],

  // Tuần 35: Ôn tập tổng hợp cuối năm (8 chủ điểm HK II)
  [35, 'chi', 'Siêng năng học hành (chăm ...)', 'chỉ (dấu hỏi)', ['chí (dấu sắc)', 'chì (dấu huyền)', 'chị (dấu nặng)'], 'Thêm dấu thanh vào tiếng “chi” để hoàn thành từ “chăm ...”:'],
  [35, 'giư', 'Bảo vệ cẩn thận (... gìn)', 'giữ (dấu ngã)', ['giử (dấu hỏi)', 'giứ (dấu sắc)', 'giừ (dấu huyền)'], 'Thêm dấu thanh vào tiếng “giư” để hoàn thành từ “... gìn”:'],
  [35, 'tô', 'Đất nước thân yêu (... quốc)', 'tổ (dấu hỏi)', ['tố (dấu sắc)', 'tồ (dấu huyền)', 'tộ (dấu nặng)'], 'Thêm dấu thanh vào tiếng “tô” để hoàn thành từ “... quốc”:'],
  [35, 'hoa', 'Cuộc sống yên bình (... bình)', 'hòa (dấu huyền)', ['hóa (dấu sắc)', 'hỏa (dấu hỏi)', 'họa (dấu nặng)'], 'Thêm dấu thanh vào tiếng “hoa” để hoàn thành từ “... bình”:'],
  [35, 'nô', 'Cố gắng hết sức (... lực)', 'nỗ (dấu ngã)', ['nổ (dấu hỏi)', 'nố (dấu sắc)', 'nồ (dấu huyền)'], 'Thêm dấu thanh vào tiếng “nô” để hoàn thành từ “... lực”:'],
  [35, 'tao', 'Nghĩ ra cách làm mới hay (sáng ...)', 'tạo (dấu nặng)', ['táo (dấu sắc)', 'tào (dấu huyền)', 'tảo (dấu hỏi)'], 'Thêm dấu thanh vào tiếng “tao” để hoàn thành từ “sáng ...”:'],
  [35, 'thiên', 'Tốt bụng, chan hòa (thân ...)', 'thiện (dấu nặng)', ['thiến (dấu sắc)', 'thiền (dấu huyền)', 'thiển (dấu hỏi)'], 'Thêm dấu thanh vào tiếng “thiên” để hoàn thành từ “thân ...”:'],
  [35, 'gioi', 'Đạt kết quả học tập tốt (học ...)', 'giỏi (dấu hỏi)', ['giõi (dấu ngã)', 'giói (dấu sắc)', 'giòi (dấu huyền)'], 'Thêm dấu thanh vào tiếng “gioi” để hoàn thành cụm “học ...”:'],
  [35, 'thây', 'Người dạy học kính mến (... giáo)', 'thầy (dấu huyền)', ['thấy (dấu sắc)', 'thẩy (dấu hỏi)', 'thậy (dấu nặng)'], 'Thêm dấu thanh vào tiếng “thây” để hoàn thành từ “... giáo”:'],
  [35, 'vơ', 'Dùng để ghi chép bài học (quyển ...)', 'vở (dấu hỏi)', ['vỡ (dấu ngã)', 'vớ (dấu sắc)', 'vờ (dấu huyền)'], 'Thêm dấu thanh vào tiếng “vơ” để hoàn thành từ “quyển ...”:'],
];

export const TV7_WEEKLY_HK2: WeeklyHk2ToneQuestion[] = TV7_HK2_SEEDS.map(
  ([week, baseWord, targetMeaning, correctAnswer, distractors, prompt], idx) => ({
    id: `tone-hk2-w${week}-${(idx % 10) + 1}`,
    week,
    semester: 'hk2',
    baseWord,
    targetMeaning,
    correctAnswer,
    options: rotateOptions([correctAnswer, ...distractors], idx + week),
    prompt,
    hint: 'Con hãy đọc nhẩm cả cụm từ trong câu hỏi rồi thử ghép từng dấu thanh để nghe xem tiếng nào đúng nghĩa nhé!',
  })
);
