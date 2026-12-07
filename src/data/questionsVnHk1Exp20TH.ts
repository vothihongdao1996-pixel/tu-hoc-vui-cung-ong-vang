/**
 * Mở rộng ngân hàng lên 20 câu/tuần cho các tuần giàu kiến thức – MỨC 2: THÔNG HIỂU
 * Tiếng Việt lớp 1 – Học kì I (Kết nối tri thức với cuộc sống, bám sát Toan TV khoi 1.pdf).
 *
 * Mở rộng thêm 10 câu thực tế/tuần cho Tuần 8 – Tuần 17 (tổng 500 câu mới hoàn toàn không trùng lặp):
 * - tv-4 (Bé vui ghép tiếng): 100 câu (Tuần 8–17 → 20 câu/tuần).
 * - tv-5 (Tìm vần phù hợp): 100 câu (Tuần 8–17 → 20 câu/tuần; gợi ý không lộ đáp án).
 * - tv-6 (Chọn tiếng có vần đã học): 100 câu (Tuần 8–17 → 20 câu/tuần; vần chữ thường).
 * - tv-7 (Dấu thanh kỳ diệu): 100 câu (Tuần 8–17 → 20 câu/tuần).
 * - tv-9 (Bắt lỗi chính tả c/k, g/gh, ng/ngh): 100 câu (Tuần 8–17 → 20 câu/tuần).
 */

import type {
  WeeklyGhepVanQuestion,
  WeeklyFindRhymeQuestion,
  WeeklyRhymeChoiceQuestion,
  WeeklyToneQuestion,
  WeeklySpellingQuestion,
} from './questionsVnHk1WeeklyTH';

const TONE_BASIC = [
  { name: 'ngang', symbol: '' },
  { name: 'huyền', symbol: '`' },
  { name: 'sắc', symbol: '´' },
  { name: 'hỏi', symbol: '?' },
];

const TONE_NANG = [
  { name: 'ngang', symbol: '' },
  { name: 'huyền', symbol: '`' },
  { name: 'sắc', symbol: '´' },
  { name: 'nặng', symbol: '.' },
];

const TONE_SYMBOL_MAP: Record<string, string> = {
  ngang: '',
  huyền: '`',
  sắc: '´',
  hỏi: '?',
  ngã: '~',
  nặng: '.',
};

function mkTv4(
  id: string,
  week: number,
  initialSound: string,
  rhyme: string,
  tone: string,
  resultWord: string,
  meaning: string,
  imageEmoji: string,
  initialSoundOptions: string[],
  rhymeOptions: string[],
  toneOptions = TONE_BASIC
): WeeklyGhepVanQuestion {
  return {
    id,
    week,
    initialSound,
    rhyme,
    tone,
    toneSymbol: TONE_SYMBOL_MAP[tone] ?? '',
    resultWord,
    meaning,
    imageEmoji,
    prompt: `Em hãy ghép tiếng “${resultWord}”.`,
    hint: `Con hãy đọc chậm tiếng “${resultWord}” để chọn đúng âm đầu, vần và dấu thanh nhé!`,
    initialSoundOptions,
    rhymeOptions,
    toneOptions,
  };
}

function mkTv5(
  id: string,
  week: number,
  incompleteWord: string,
  meaning: string,
  imageEmoji: string,
  correctRhyme: string,
  options: string[]
): WeeklyFindRhymeQuestion {
  return {
    id,
    week,
    incompleteWord,
    meaning,
    imageEmoji,
    correctRhyme,
    options,
    prompt: `Quan sát tranh và chọn vần phù hợp điền vào chỗ chấm: “${incompleteWord}”`,
    hint: meaning,
  };
}

function mkTv6(
  id: string,
  week: number,
  targetRhyme: string,
  correctAnswer: string,
  options: string[]
): WeeklyRhymeChoiceQuestion {
  return {
    id,
    week,
    targetRhyme,
    prompt: `Tiếng nào dưới đây có chứa vần “${targetRhyme}”?`,
    options,
    correctAnswer,
    hint: `Con hãy đọc từng tiếng và tìm tiếng có phần vần là “${targetRhyme}” nhé!`,
  };
}

function mkTv7(
  id: string,
  week: number,
  baseWord: string,
  targetMeaning: string,
  correctAnswer: string,
  options: string[]
): WeeklyToneQuestion {
  return {
    id,
    week,
    baseWord,
    targetMeaning,
    prompt: `Thêm dấu thanh vào tiếng “${baseWord}” để được tiếng chỉ ${targetMeaning}:`,
    options,
    correctAnswer,
    hint: `Con hãy đọc thử từng tiếng rồi chọn tiếng chỉ ${targetMeaning} nhé!`,
  };
}

function mkTv9(
  id: string,
  week: number,
  wrongWord: string,
  correctWord: string,
  options: string[],
  ruleExplanation: string
): WeeklySpellingQuestion {
  return {
    id,
    week,
    wrongWord,
    correctWord,
    prompt: `Tìm từ viết ĐÚNG chính tả trong các từ sau:`,
    options,
    hint: ruleExplanation,
    ruleExplanation,
  };
}

const RULE_CK_K = 'Viết k trước các nguyên âm e, ê, i.';
const RULE_CK_C = 'Viết c trước các nguyên âm a, ă, â, o, ô, ơ, u, ư.';
const RULE_GGH_GH = 'Viết gh trước các nguyên âm e, ê, i.';
const RULE_GGH_G = 'Viết g trước các nguyên âm a, ă, â, o, ô, ơ, u, ư.';
const RULE_NG_NGH = 'Viết ngh trước các nguyên âm e, ê, i.';
const RULE_NG_NG = 'Viết ng trước các nguyên âm a, ă, â, o, ô, ơ, u, ư.';

// ============================================================================
// TV-4: MỞ RỘNG LÊN 20 CÂU/TUẦN (Tuần 8 – Tuần 17)
// ============================================================================
export const TV4_EXP20_HK1: WeeklyGhepVanQuestion[] = [
  // Tuần 8
  mkTv4('tv4-exp20-w8-1', 8, 'đ', 'an', 'huyền', 'đàn', 'Nhạc cụ phát ra âm thanh vui tai', '🎸', ['đ', 'd', 'b', 't'], ['an', 'ăn', 'ân', 'en'], TONE_BASIC),
  mkTv4('tv4-exp20-w8-2', 8, 'kh', 'ăn', 'ngang', 'khăn', 'Đồ dùng quàng cổ giữ ấm', '🧣', ['kh', 'ch', 'th', 'nh'], ['ăn', 'an', 'ân', 'en'], TONE_BASIC),
  mkTv4('tv4-exp20-w8-3', 8, 'ch', 'ân', 'ngang', 'chân', 'Bộ phận giúp bé bước đi', '🦶', ['ch', 'tr', 'kh', 'nh'], ['ân', 'ăn', 'an', 'in'], TONE_BASIC),
  mkTv4('tv4-exp20-w8-4', 8, 'c', 'on', 'ngang', 'con', 'Tiếng gọi chú vật nhỏ bé', '🐣', ['c', 'k', 'g', 't'], ['on', 'ôn', 'ơn', 'an'], TONE_BASIC),
  mkTv4('tv4-exp20-w8-5', 8, 'b', 'ôn', 'sắc', 'bốn', 'Con số đứng sau số ba', '4️⃣', ['b', 'đ', 't', 'm'], ['ôn', 'on', 'ơn', 'un'], TONE_BASIC),
  mkTv4('tv4-exp20-w8-6', 8, 's', 'ơn', 'ngang', 'sơn', 'Màu dùng để quét lên tường', '🎨', ['s', 'x', 'r', 't'], ['ơn', 'on', 'ôn', 'ân'], TONE_BASIC),
  mkTv4('tv4-exp20-w8-7', 8, 'đ', 'en', 'huyền', 'đèn', 'Vật phát sáng vào buổi tối', '💡', ['đ', 'd', 't', 'b'], ['en', 'ên', 'an', 'in'], TONE_BASIC),
  mkTv4('tv4-exp20-w8-8', 8, 'n', 'ên', 'sắc', 'nến', 'Cây sáp thắp sáng trên bánh sinh nhật', '🕯️', ['n', 'm', 'l', 't'], ['ên', 'en', 'ôn', 'in'], TONE_BASIC),
  mkTv4('tv4-exp20-w8-9', 8, 't', 'ăm', 'ngang', 'tăm', 'Que nhỏ bằng tre', '🥢', ['t', 'th', 'tr', 'c'], ['ăm', 'am', 'âm', 'ăn'], TONE_BASIC),
  mkTv4('tv4-exp20-w8-10', 8, 'ph', 'un', 'ngang', 'phun', 'Nước bắn thành tia lên cao', '⛲', ['ph', 'th', 'kh', 'nh'], ['un', 'in', 'ân', 'ôn'], TONE_BASIC),

  // Tuần 9
  mkTv4('tv4-exp20-w9-1', 9, 'x', 'om', 'sắc', 'xóm', 'Nơi có nhiều nhà ở gần nhau', '🏘️', ['x', 's', 'c', 'ch'], ['om', 'ôm', 'ơm', 'em'], TONE_BASIC),
  mkTv4('tv4-exp20-w9-2', 9, 'th', 'ơm', 'ngang', 'thơm', 'Mùi dễ chịu của hoa quả chín', '🍍', ['th', 'tr', 'ch', 'kh'], ['ơm', 'om', 'ôm', 'êm'], TONE_BASIC),
  mkTv4('tv4-exp20-w9-3', 9, 't', 'im', 'ngang', 'tim', 'Trái tim đỏ thắm', '❤️', ['t', 'th', 'ch', 'c'], ['im', 'em', 'êm', 'um'], TONE_BASIC),
  mkTv4('tv4-exp20-w9-4', 9, 'ch', 'um', 'huyền', 'chùm', 'Nhiều quả mọc sát nhau thành bó', '🍇', ['ch', 'tr', 'th', 'kh'], ['um', 'im', 'ôm', 'ơm'], TONE_BASIC),
  mkTv4('tv4-exp20-w9-5', 9, 't', 'ai', 'ngang', 'tai', 'Bộ phận giúp bé lắng nghe', '👂', ['t', 'th', 'm', 'b'], ['ai', 'ay', 'ây', 'oi'], TONE_BASIC),
  mkTv4('tv4-exp20-w9-6', 9, 'm', 'ay', 'sắc', 'máy', 'Chiếc máy bay trên bầu trời', '✈️', ['m', 'n', 'b', 't'], ['ay', 'ai', 'ây', 'ơi'], TONE_BASIC),
  mkTv4('tv4-exp20-w9-7', 9, 'c', 'ây', 'ngang', 'cây', 'Cây xanh tỏa bóng mát', '🌳', ['c', 'k', 'g', 't'], ['ây', 'ay', 'ai', 'ôi'], TONE_BASIC),
  mkTv4('tv4-exp20-w9-8', 9, 'c', 'oi', 'huyền', 'còi', 'Vật thổi ra tiếng kêu vang', '📣', ['c', 'g', 'v', 't'], ['oi', 'ôi', 'ơi', 'ai'], TONE_BASIC),
  mkTv4('tv4-exp20-w9-9', 9, 'ch', 'ôi', 'hỏi', 'chổi', 'Đồ dùng để quét nhà sạch sẽ', '🧹', ['ch', 'tr', 'th', 'nh'], ['ôi', 'oi', 'ơi', 'ây'], TONE_BASIC),
  mkTv4('tv4-exp20-w9-10', 9, 'b', 'ơi', 'ngang', 'bơi', 'Hoạt động dưới làn nước mát', '🏊', ['b', 'd', 'đ', 'v'], ['ơi', 'ôi', 'oi', 'ay'], TONE_BASIC),

  // Tuần 10
  mkTv4('tv4-exp20-w10-1', 10, 't', 'ui', 'sắc', 'túi', 'Đồ dùng đựng sách vở, đồ đạc', '👜', ['t', 'th', 'n', 'c'], ['ui', 'ưi', 'ao', 'âu'], TONE_BASIC),
  mkTv4('tv4-exp20-w10-2', 10, 'ng', 'ưi', 'hỏi', 'ngửi', 'Cảm nhận mùi hương bằng mũi', '👃', ['ng', 'nh', 'g', 'c'], ['ưi', 'ui', 'ơi', 'ưu'], TONE_BASIC),
  mkTv4('tv4-exp20-w10-3', 10, 'b', 'ao', 'sắc', 'báo', 'Tờ giấy in tin tức hằng ngày', '📰', ['b', 't', 'c', 'm'], ['ao', 'eo', 'au', 'âu'], TONE_BASIC),
  mkTv4('tv4-exp20-w10-4', 10, 'k', 'eo', 'sắc', 'kéo', 'Đồ dùng để cắt giấy thủ công', '✂️', ['k', 'c', 'h', 't'], ['eo', 'ao', 'êu', 'iu'], TONE_BASIC),
  mkTv4('tv4-exp20-w10-5', 10, 'c', 'au', 'ngang', 'cau', 'Loài cây thân cao thẳng tắp', '🌴', ['c', 'k', 'r', 't'], ['au', 'âu', 'ao', 'ưu'], TONE_BASIC),
  mkTv4('tv4-exp20-w10-6', 10, 'c', 'âu', 'huyền', 'cầu', 'Công trình bắc qua dòng nước', '🌉', ['c', 'g', 'b', 't'], ['âu', 'au', 'ao', 'êu'], TONE_BASIC),
  mkTv4('tv4-exp20-w10-7', 10, 'l', 'êu', 'huyền', 'lều', 'Ngôi nhà vải khi đi cắm trại', '⛺', ['l', 'n', 'm', 't'], ['êu', 'eo', 'âu', 'iu'], TONE_BASIC),
  mkTv4('tv4-exp20-w10-8', 10, 'd', 'iu', 'huyền', 'dìu', 'Đỡ tay dẫn người đi cùng', '🤝', ['d', 'đ', 'r', 'v'], ['iu', 'ưu', 'êu', 'ui'], TONE_BASIC),
  mkTv4('tv4-exp20-w10-9', 10, 'l', 'ưu', 'nặng', 'lựu', 'Loại quả tròn có nhiều hạt đỏ', '🍎', ['l', 'n', 'c', 't'], ['ưu', 'iu', 'êu', 'âu'], TONE_NANG),
  mkTv4('tv4-exp20-w10-10', 10, 'ch', 'ao', 'huyền', 'chào', 'Lời nói lễ phép khi gặp người lớn', '👋', ['ch', 'tr', 'th', 'kh'], ['ao', 'eo', 'au', 'âu'], TONE_BASIC),

  // Tuần 11
  mkTv4('tv4-exp20-w11-1', 11, 'h', 'ac', 'nặng', 'hạc', 'Loài chim chân cao, cổ dài', '🦢', ['h', 'k', 'b', 'c'], ['ac', 'ăc', 'oc', 'at'], TONE_NANG),
  mkTv4('tv4-exp20-w11-2', 11, 'b', 'ăc', 'sắc', 'bắc', 'Một trong bốn hướng chính trên la bàn', '🧭', ['b', 'c', 't', 'm'], ['ăc', 'ac', 'âc', 'ăt'], TONE_NANG),
  mkTv4('tv4-exp20-w11-3', 11, 'b', 'âc', 'nặng', 'bậc', 'Từng nấc của chiếc cầu thang', '🪜', ['b', 'c', 'g', 't'], ['âc', 'ăc', 'ac', 'ât'], TONE_NANG),
  mkTv4('tv4-exp20-w11-4', 11, 'c', 'oc', 'sắc', 'cóc', 'Con vật da sần hay kêu khi trời sắp mưa', '🐸', ['c', 's', 'g', 't'], ['oc', 'ôc', 'uc', 'ot'], TONE_NANG),
  mkTv4('tv4-exp20-w11-5', 11, 'g', 'ôc', 'sắc', 'gốc', 'Phần sát mặt đất của thân cây', '🪵', ['g', 'c', 'b', 't'], ['ôc', 'oc', 'âc', 'ôt'], TONE_NANG),
  mkTv4('tv4-exp20-w11-6', 11, 'ch', 'uc', 'sắc', 'chúc', 'Gửi lời tốt đẹp tới mọi người', '🎉', ['ch', 'tr', 'th', 'c'], ['uc', 'ưc', 'ôc', 'oc'], TONE_NANG),
  mkTv4('tv4-exp20-w11-7', 11, 's', 'ưc', 'sắc', 'sức', 'Khả năng khỏe mạnh của cơ thể', '💪', ['s', 'x', 'm', 't'], ['ưc', 'uc', 'oc', 'ơt'], TONE_NANG),
  mkTv4('tv4-exp20-w11-8', 11, 'h', 'at', 'sắc', 'hát', 'Cất giọng theo giai điệu âm nhạc', '🎤', ['h', 'b', 'm', 'c'], ['at', 'ăt', 'ât', 'ot'], TONE_NANG),
  mkTv4('tv4-exp20-w11-9', 11, 'đ', 'ât', 'sắc', 'đất', 'Nơi cây cối cắm rễ sinh sống', '🌱', ['đ', 'd', 'b', 't'], ['ât', 'ăt', 'at', 'ôt'], TONE_NANG),
  mkTv4('tv4-exp20-w11-10', 11, 'b', 'ôt', 'nặng', 'bột', 'Nguyên liệu mịn dùng làm bánh', '🥣', ['b', 'c', 'r', 't'], ['ôt', 'ot', 'ơt', 'ât'], TONE_NANG),

  // Tuần 12
  mkTv4('tv4-exp20-w12-1', 12, 'm', 'et', 'sắc', 'mét', 'Đơn vị đo độ dài', '📏', ['m', 'v', 'n', 't'], ['et', 'êt', 'it', 'ut'], TONE_NANG),
  mkTv4('tv4-exp20-w12-2', 12, 'k', 'êt', 'sắc', 'kết', 'Gắn bó thân thiết với bạn bè', '🤝', ['k', 'c', 't', 'h'], ['êt', 'et', 'it', 'ưt'], TONE_NANG),
  mkTv4('tv4-exp20-w12-3', 12, 'm', 'it', 'sắc', 'mít', 'Loại quả vỏ nhiều gai, múi vàng ngọt', '🍈', ['m', 'v', 'b', 't'], ['it', 'et', 'êt', 'ưt'], TONE_NANG),
  mkTv4('tv4-exp20-w12-4', 12, 'c', 'ut', 'sắc', 'cút', 'Loài chim nhỏ có trứng chấm nâu', '🐦', ['c', 'b', 'k', 't'], ['ut', 'ưt', 'it', 'ap'], TONE_NANG),
  mkTv4('tv4-exp20-w12-5', 12, 'n', 'ưt', 'sắc', 'nứt', 'Đường rạn nhỏ trên mặt đất khô', '🪨', ['n', 'm', 'l', 't'], ['ưt', 'ut', 'êt', 'ăp'], TONE_NANG),
  mkTv4('tv4-exp20-w12-6', 12, 'th', 'ap', 'sắc', 'tháp', 'Công trình kiến trúc vươn cao', '🗼', ['th', 'tr', 'ch', 'đ'], ['ap', 'ăp', 'âp', 'op'], TONE_NANG),
  mkTv4('tv4-exp20-w12-7', 12, 'b', 'ăp', 'sắc', 'bắp', 'Trái ngô vàng nhiều hạt đều nhau', '🌽', ['b', 'c', 't', 'g'], ['ăp', 'ap', 'âp', 'op'], TONE_NANG),
  mkTv4('tv4-exp20-w12-8', 12, 'g', 'âp', 'sắc', 'gấp', 'Xếp tờ giấy thành hình thuyền, hạc', '📄', ['g', 'c', 't', 'l'], ['âp', 'ăp', 'op', 'ôp'], TONE_NANG),
  mkTv4('tv4-exp20-w12-9', 12, 'h', 'op', 'nặng', 'họp', 'Mọi người quây quần cùng trao đổi', '🗣️', ['h', 'g', 'l', 'c'], ['op', 'ôp', 'ơp', 'âp'], TONE_NANG),
  mkTv4('tv4-exp20-w12-10', 12, 'l', 'ơp', 'nặng', 'lợp', 'Xếp ngói phủ kín lên mái nhà', '🏠', ['l', 'h', 'c', 't'], ['ơp', 'ôp', 'op', 'ăp'], TONE_NANG),

  // Tuần 13
  mkTv4('tv4-exp20-w13-1', 13, 'k', 'ep', 'nặng', 'kẹp', 'Đồ dùng giữ gọn tóc hoặc giấy tờ', '📎', ['k', 'c', 'd', 'b'], ['ep', 'êp', 'ip', 'up'], TONE_NANG),
  mkTv4('tv4-exp20-w13-2', 13, 'n', 'êp', 'sắc', 'nếp', 'Loại gạo dẻo dùng nấu xôi, gói bánh', '🌾', ['n', 'b', 'd', 't'], ['êp', 'ep', 'ip', 'up'], TONE_NANG),
  mkTv4('tv4-exp20-w13-3', 13, 'nh', 'ip', 'nặng', 'nhịp', 'Nhịp điệu đều đặn của bài hát', '🎵', ['nh', 'ng', 'ch', 'th'], ['ip', 'ep', 'êp', 'ich'], TONE_NANG),
  mkTv4('tv4-exp20-w13-4', 13, 'c', 'up', 'sắc', 'cúp', 'Phần thưởng trao cho đội chiến thắng', '🏆', ['c', 'b', 'k', 't'], ['up', 'ep', 'êp', 'ip'], TONE_NANG),
  mkTv4('tv4-exp20-w13-5', 13, 'v', 'ang', 'huyền', 'vàng', 'Màu tươi sáng của hoa mai, nắng mới', '🌟', ['v', 'b', 'h', 'c'], ['ang', 'ăng', 'âng', 'anh'], TONE_BASIC),
  mkTv4('tv4-exp20-w13-6', 13, 't', 'âng', 'huyền', 'tầng', 'Mỗi bậc nhà cao của ngôi trường', '🏢', ['t', 'th', 'tr', 'c'], ['âng', 'ăng', 'ang', 'inh'], TONE_BASIC),
  mkTv4('tv4-exp20-w13-7', 13, 'k', 'ênh', 'ngang', 'kênh', 'Dòng nước đào dẫn nước vào ruộng', '🌊', ['k', 'c', 'b', 'h'], ['ênh', 'anh', 'inh', 'êch'], TONE_BASIC),
  mkTv4('tv4-exp20-w13-8', 13, 'b', 'inh', 'huyền', 'bình', 'Đồ vật dùng để cắm hoa tươi', '🏺', ['b', 'x', 'h', 'l'], ['inh', 'ênh', 'anh', 'ich'], TONE_BASIC),
  mkTv4('tv4-exp20-w13-9', 13, 'g', 'ach', 'nặng', 'gạch', 'Viên đất nung màu đỏ dùng xây tường', '🧱', ['g', 's', 'c', 't'], ['ach', 'êch', 'ich', 'anh'], TONE_NANG),
  mkTv4('tv4-exp20-w13-10', 13, 'x', 'inh', 'ngang', 'xinh', 'Vẻ đẹp dễ thương, tươi tắn', '🌸', ['x', 's', 'b', 't'], ['inh', 'anh', 'ênh', 'ich'], TONE_BASIC),

  // Tuần 14
  mkTv4('tv4-exp20-w14-1', 14, 'v', 'ong', 'huyền', 'vòng', 'Hình tròn khép kín', '⭕', ['v', 'b', 's', 'c'], ['ong', 'ông', 'ung', 'ưng'], TONE_BASIC),
  mkTv4('tv4-exp20-w14-2', 14, 'b', 'ông', 'ngang', 'bông', 'Đóa hoa nở rực rỡ trên cành', '🌼', ['b', 's', 'c', 't'], ['ông', 'ong', 'ung', 'ưng'], TONE_BASIC),
  mkTv4('tv4-exp20-w14-3', 14, 'r', 'ưng', 'huyền', 'rừng', 'Nơi có rất nhiều cây cổ thụ xanh mát', '🌲', ['r', 'tr', 'th', 's'], ['ưng', 'ung', 'ông', 'ong'], TONE_BASIC),
  mkTv4('tv4-exp20-w14-4', 14, 's', 'ung', 'ngang', 'sung', 'Loại cây ra quả từng chùm ở thân', '🌳', ['s', 'x', 'th', 'r'], ['ung', 'ưng', 'ông', 'ong'], TONE_BASIC),
  mkTv4('tv4-exp20-w14-5', 14, 't', 'iên', 'huyền', 'tiền', 'Đồng xu dùng để mua bán', '🪙', ['t', 'k', 'b', 'th'], ['iên', 'iêng', 'iêm', 'iêu'], TONE_BASIC),
  mkTv4('tv4-exp20-w14-6', 14, 'ch', 'iêng', 'ngang', 'chiêng', 'Nhạc cụ bằng đồng gõ vang rền', '🥁', ['ch', 'tr', 't', 'th'], ['iêng', 'iên', 'iêm', 'iêu'], TONE_BASIC),
  mkTv4('tv4-exp20-w14-7', 14, 'k', 'iêm', 'sắc', 'kiếm', 'Thanh bảo kiếm trong truyện cổ tích', '⚔️', ['k', 'c', 't', 'ch'], ['iêm', 'iên', 'iêng', 'iêt'], TONE_BASIC),
  mkTv4('tv4-exp20-w14-8', 14, 'b', 'iêt', 'sắc', 'biết', 'Hiểu rõ một điều mới mẻ', '💡', ['b', 'v', 't', 'k'], ['iêt', 'iên', 'iêu', 'iêp'], TONE_NANG),
  mkTv4('tv4-exp20-w14-9', 14, 'ch', 'iêu', 'sắc', 'chiếu', 'Tấm cói dệt trải trên giường', '🛏️', ['ch', 'd', 't', 'th'], ['iêu', 'iên', 'iêng', 'iêt'], TONE_BASIC),
  mkTv4('tv4-exp20-w14-10', 14, 'th', 'iêp', 'nặng', 'thiệp', 'Tấm giấy đẹp ghi lời chúc mừng', '💌', ['th', 't', 'ch', 'v'], ['iêp', 'iêt', 'iêu', 'iêm'], TONE_NANG),

  // Tuần 15
  mkTv4('tv4-exp20-w15-1', 15, 'c', 'uôn', 'nặng', 'cuộn', 'Cuộn len tròn mềm mại', '🧶', ['c', 'k', 'm', 'b'], ['uôn', 'uông', 'uôc', 'uôi'], TONE_NANG),
  mkTv4('tv4-exp20-w15-2', 15, 'l', 'uông', 'sắc', 'luống', 'Hàng đất vun cao để trồng rau', '🥬', ['l', 'r', 'ch', 'b'], ['uông', 'uôn', 'uôc', 'uôt'], TONE_NANG),
  mkTv4('tv4-exp20-w15-3', 15, 'nh', 'uôm', 'nặng', 'nhuộm', 'Tạo màu sắc mới cho tấm vải', '🎨', ['nh', 'ng', 'b', 'ch'], ['uôm', 'uôn', 'uôt', 'uôi'], TONE_NANG),
  mkTv4('tv4-exp20-w15-4', 15, 't', 'uôt', 'sắc', 'tuốt', 'Tách hạt lúa chín khỏi bông', '🌾', ['t', 'ch', 'th', 'l'], ['uôt', 'uôc', 'uôn', 'uôi'], TONE_NANG),
  mkTv4('tv4-exp20-w15-5', 15, 'th', 'uôc', 'sắc', 'thuốc', 'Viên uống giúp mau khỏi ốm', '💊', ['th', 'tr', 'c', 'g'], ['uôc', 'uôt', 'uôn', 'uông'], TONE_NANG),
  mkTv4('tv4-exp20-w15-6', 15, 's', 'uôi', 'sắc', 'suối', 'Dòng nước trong chảy róc rách trên núi', '🏞️', ['s', 'x', 'ch', 'm'], ['uôi', 'ươi', 'uôt', 'uôn'], TONE_BASIC),
  mkTv4('tv4-exp20-w15-7', 15, 'r', 'ươu', 'nặng', 'rượu', 'Nước lên men đựng trong bình gốm', '🏺', ['r', 'h', 'b', 'c'], ['ươu', 'ươi', 'uôi', 'uôc'], TONE_NANG),
  mkTv4('tv4-exp20-w15-8', 15, 't', 'ươi', 'ngang', 'tươi', 'Hoa lá còn mới, tràn đầy sức sống', '🌺', ['t', 'c', 'b', 's'], ['ươi', 'uôi', 'ươu', 'uôt'], TONE_BASIC),
  mkTv4('tv4-exp20-w15-9', 15, 'g', 'uôc', 'sắc', 'guốc', 'Đôi giày làm bằng gỗ', '👡', ['g', 'c', 'th', 'b'], ['uôc', 'uôt', 'uông', 'ươu'], TONE_NANG),
  mkTv4('tv4-exp20-w15-10', 15, 'b', 'uôn', 'huyền', 'buồn', 'Cảm giác không vui', '😢', ['b', 'm', 'c', 'ch'], ['uôn', 'uôm', 'uông', 'uôi'], TONE_BASIC),

  // Tuần 16
  mkTv4('tv4-exp20-w16-1', 16, 'l', 'ươn', 'ngang', 'lươn', 'Con vật thân dài, trơn sống ở đồng', '🐍', ['l', 'v', 's', 'đ'], ['ươn', 'ương', 'ươt', 'ươc'], TONE_BASIC),
  mkTv4('tv4-exp20-w16-2', 16, 'đ', 'ương', 'huyền', 'đường', 'Con đường rộng rãi bé đi học', '🛣️', ['đ', 'tr', 'g', 'v'], ['ương', 'ươn', 'ươc', 'ươm'], TONE_BASIC),
  mkTv4('tv4-exp20-w16-3', 16, 'g', 'ươm', 'ngang', 'gươm', 'Vũ khí cổ trong truyền thuyết', '🗡️', ['g', 'b', 'c', 'th'], ['ươm', 'ương', 'ươn', 'ươc'], TONE_BASIC),
  mkTv4('tv4-exp20-w16-4', 16, 'l', 'ươt', 'sắc', 'lướt', 'Đi rất nhẹ và nhanh trên mặt sóng', '🏄', ['l', 'tr', 'n', 'th'], ['ươt', 'ươc', 'ươn', 'ươp'], TONE_NANG),
  mkTv4('tv4-exp20-w16-5', 16, 'l', 'ươc', 'nặng', 'lược', 'Đồ dùng hằng ngày để chải tóc gọn gàng', '🪮', ['l', 'th', 'n', 'tr'], ['ươc', 'ươt', 'ương', 'ươp'], TONE_NANG),
  mkTv4('tv4-exp20-w16-6', 16, 'h', 'ương', 'ngang', 'hương', 'Mùi thơm dịu nhẹ của bông hoa', '🌸', ['h', 'm', 'b', 'g'], ['ương', 'ươc', 'ươt', 'ươm'], TONE_BASIC),
  mkTv4('tv4-exp20-w16-7', 16, 'kh', 'oa', 'ngang', 'khoa', 'Sách bách khoa tri thức rộng mở', '📚', ['kh', 'l', 'x', 'h'], ['oa', 'oe', 'ươn', 'ương'], TONE_BASIC),
  mkTv4('tv4-exp20-w16-8', 16, 'kh', 'oe', 'ngang', 'khoe', 'Hoa tươi khoe sắc rực rỡ dưới nắng', '🌺', ['kh', 'h', 'x', 'l'], ['oe', 'oa', 'ươn', 'ươc'], TONE_BASIC),
  mkTv4('tv4-exp20-w16-9', 16, 't', 'oa', 'ngang', 'toa', 'Toa tàu dài nối tiếp nhau trên đường ray', '🚃', ['t', 'h', 'kh', 'l'], ['oa', 'oe', 'ươm', 'ương'], TONE_BASIC),
  mkTv4('tv4-exp20-w16-10', 16, 's', 'ươn', 'huyền', 'sườn', 'Phần dốc nghiêng bên cạnh ngọn núi', '⛰️', ['s', 'v', 'l', 'tr'], ['ươn', 'ương', 'ươt', 'ươc'], TONE_BASIC),

  // Tuần 17
  mkTv4('tv4-exp20-w17-1', 17, 'ng', 'oai', 'huyền', 'ngoài', 'Phía bên ngoài sân trường', '🌳', ['ng', 'x', 'h', 't'], ['oai', 'oan', 'oat', 'uân'], TONE_BASIC),
  mkTv4('tv4-exp20-w17-2', 17, 'đ', 'oan', 'huyền', 'đoàn', 'Đoàn tàu chạy trên đường ray', '🚂', ['đ', 't', 'ng', 'x'], ['oan', 'oai', 'oăn', 'uân'], TONE_BASIC),
  mkTv4('tv4-exp20-w17-3', 17, 'th', 'oăn', 'ngang', 'thoăn', 'Động tác tay làm nhanh nhẹn', '⚡', ['th', 'x', 'h', 't'], ['oăn', 'oan', 'oat', 'oăt'], TONE_BASIC),
  mkTv4('tv4-exp20-w17-4', 17, 'th', 'oat', 'sắc', 'thoát', 'Vượt qua khỏi tình huống nguy hiểm', '🏃', ['th', 'h', 'l', 't'], ['oat', 'oăt', 'oan', 'uât'], TONE_NANG),
  mkTv4('tv4-exp20-w17-5', 17, 'th', 'oăt', 'sắc', 'thoắt', 'Di chuyển cực nhanh trong chớp mắt', '🐇', ['th', 'h', 'x', 'l'], ['oăt', 'oat', 'oăn', 'uât'], TONE_NANG),
  mkTv4('tv4-exp20-w17-6', 17, 't', 'uân', 'huyền', 'tuần', 'Bảy ngày tạo thành một tuần lễ', '📅', ['t', 'x', 'h', 'th'], ['uân', 'oan', 'uyên', 'uât'], TONE_BASIC),
  mkTv4('tv4-exp20-w17-7', 17, 'l', 'uât', 'nặng', 'luật', 'Quy định mọi người cùng chấp hành', '⚖️', ['l', 'h', 't', 'th'], ['uât', 'oat', 'uân', 'uyêt'], TONE_NANG),
  mkTv4('tv4-exp20-w17-8', 17, 'ch', 'uân', 'hỏi', 'chuẩn', 'Đúng mực, chính xác và gọn gàng', '🎯', ['ch', 'th', 't', 'x'], ['uân', 'oan', 'uyên', 'uât'], TONE_BASIC),
  mkTv4('tv4-exp20-w17-9', 17, 'ch', 'uyên', 'nặng', 'chuyện', 'Lời kể hấp dẫn trong sách', '📖', ['ch', 'th', 't', 'x'], ['uyên', 'uyêt', 'uân', 'oan'], TONE_NANG),
  mkTv4('tv4-exp20-w17-10', 17, 'd', 'uyêt', 'nặng', 'duyệt', 'Xem kĩ rồi đồng ý thông qua', '✅', ['d', 't', 'th', 'ch'], ['uyêt', 'uyên', 'uât', 'oat'], TONE_NANG),
];

// ============================================================================
// TV-5: MỞ RỘNG LÊN 20 CÂU/TUẦN (Tuần 8 – Tuần 17; gợi ý KHÔNG lộ đáp án)
// ============================================================================
export const TV5_EXP20_HK1: WeeklyFindRhymeQuestion[] = [
  // Tuần 8
  mkTv5('tv5-exp20-w8-1', 8, 'đ... ca', 'Gảy dây phát ra tiếng nhạc vui tai cùng lời hát.', '🎸', 'àn', ['àn', 'ần', 'èn', 'ồn']),
  mkTv5('tv5-exp20-w8-2', 8, 'kh... đỏ', 'Đồ dùng bằng vải quàng cổ giữ ấm mùa lạnh.', '🧣', 'ăn', ['ăn', 'ân', 'en', 'ôn']),
  mkTv5('tv5-exp20-w8-3', 8, 'bàn ch...', 'Bộ phận phía dưới giúp bé đứng vững và bước đi.', '🦶', 'ân', ['ân', 'ăn', 'an', 'in']),
  mkTv5('tv5-exp20-w8-4', 8, 'số b...', 'Con số đứng ngay sau số ba và trước số năm.', '4️⃣', 'ốn', ['ốn', 'ón', 'ớn', 'ún']),
  mkTv5('tv5-exp20-w8-5', 8, 'lọ s...', 'Chất lỏng nhiều màu dùng để quét lên tường nhà.', '🎨', 'ơn', ['ơn', 'on', 'ôn', 'ân']),
  mkTv5('tv5-exp20-w8-6', 8, 'ngọn đ...', 'Đồ dùng tỏa ánh sáng giúp bé học bài buổi tối.', '💡', 'èn', ['èn', 'ền', 'àn', 'ìn']),
  mkTv5('tv5-exp20-w8-7', 8, 'ngọn n...', 'Thỏi sáp có bấc thắp sáng trên bánh sinh nhật.', '🕯️', 'ến', ['ến', 'én', 'ón', 'ấn']),
  mkTv5('tv5-exp20-w8-8', 8, 'gà c...', 'Chú gà bé xíu mới nở lông vàng óng.', '🐣', 'on', ['on', 'ôn', 'ơn', 'an']),
  mkTv5('tv5-exp20-w8-9', 8, 'ch... chỉ', 'Siêng năng học tập và làm việc tốt mỗi ngày.', '📚', 'ăm', ['ăm', 'âm', 'am', 'ăn']),
  mkTv5('tv5-exp20-w8-10', 8, 'ph... mưa', 'Dòng nước bắn cao thành tia nhỏ trên mặt hồ.', '⛲', 'un', ['un', 'in', 'ân', 'ôn']),

  // Tuần 9
  mkTv5('tv5-exp20-w9-1', 9, 'ngõ x...', 'Khu dân cư có nhiều ngôi nhà ở gần gũi nhau.', '🏘️', 'óm', ['óm', 'ôm', 'ơm', 'em']),
  mkTv5('tv5-exp20-w9-2', 9, 'cơm th...', 'Mùi dịu nhẹ hấp dẫn bốc lên từ bát cơm mới nấu.', '🍚', 'ơm', ['ơm', 'om', 'ôm', 'êm']),
  mkTv5('tv5-exp20-w9-3', 9, 'trái t...', 'Biểu tượng màu đỏ thể hiện tình yêu thương.', '❤️', 'im', ['im', 'em', 'êm', 'um']),
  mkTv5('tv5-exp20-w9-4', 9, 'ch... nho', 'Nhiều quả nho chín mọc sát nhau thành một bó.', '🍇', 'ùm', ['ùm', 'ìm', 'ôm', 'ơm']),
  mkTv5('tv5-exp20-w9-5', 9, 'đôi t...', 'Hai bộ phận ở hai bên đầu giúp bé lắng nghe.', '👂', 'ai', ['ai', 'ay', 'ây', 'oi']),
  mkTv5('tv5-exp20-w9-6', 9, 'm... bay', 'Phương tiện có cánh lớn chở người bay trên bầu trời.', '✈️', 'áy', ['áy', 'ái', 'ây', 'ới']),
  mkTv5('tv5-exp20-w9-7', 9, 'thân c...', 'Phần thân vươn cao nâng đỡ cành lá xanh mát.', '🌳', 'ây', ['ây', 'ay', 'ai', 'ôi']),
  mkTv5('tv5-exp20-w9-8', 9, 'cái c...', 'Dụng cụ nhỏ thổi ra âm thanh vang giòn.', '📣', 'òi', ['òi', 'ồi', 'ời', 'ài']),
  mkTv5('tv5-exp20-w9-9', 9, 'cái ch...', 'Đồ dùng quen thuộc giúp quét sạch sân nhà.', '🧹', 'ổi', ['ổi', 'ời', 'ải', 'ẩy']),
  mkTv5('tv5-exp20-w9-10', 9, 'bé b...', 'Hoạt động thể thao dưới nước giúp bé khỏe mạnh.', '🏊', 'ơi', ['ơi', 'ôi', 'oi', 'ay']),

  // Tuần 10
  mkTv5('tv5-exp20-w10-1', 10, 'cái t...', 'Đồ dùng có quai xách để đựng vật dụng hằng ngày.', '👜', 'úi', ['úi', 'ửi', 'áo', 'ấu']),
  mkTv5('tv5-exp20-w10-2', 10, 'bé ng... mùi', 'Hành động dùng mũi cảm nhận hương thơm của bông hoa.', '👃', 'ửi', ['ửi', 'ùi', 'ời', 'ứu']),
  mkTv5('tv5-exp20-w10-3', 10, 'tờ b...', 'Ấn phẩm in tin tức cho mọi người đọc mỗi sáng.', '📰', 'áo', ['áo', 'éo', 'áu', 'ấu']),
  mkTv5('tv5-exp20-w10-4', 10, 'cái k...', 'Dụng cụ có hai lưỡi sắc dùng để cắt giấy.', '✂️', 'éo', ['éo', 'áo', 'êu', 'íu']),
  mkTv5('tv5-exp20-w10-5', 10, 'cây c...', 'Loài cây thân thẳng cao thường trồng trước sân nhà.', '🌴', 'au', ['au', 'âu', 'ao', 'ưu']),
  mkTv5('tv5-exp20-w10-6', 10, 'cây c... gỗ', 'Công trình xây bắc ngang qua hai bờ dòng nước.', '🌉', 'ầu', ['ầu', 'àu', 'ào', 'ừu']),
  mkTv5('tv5-exp20-w10-7', 10, 'cắm l...', 'Ngôi nhà vải dựng trên bãi cỏ khi đi dã ngoại.', '⛺', 'ều', ['ều', 'èo', 'ầu', 'ìu']),
  mkTv5('tv5-exp20-w10-8', 10, 'quả l...', 'Loại quả vỏ đỏ cam, bên trong có nhiều hạt mọng nước.', '🍎', 'ựu', ['ựu', 'ìu', 'ều', 'ầu']),
  mkTv5('tv5-exp20-w10-9', 10, 'bé ch... cô', 'Hành động khoanh tay lễ phép khi gặp cô giáo.', '👋', 'ào', ['ào', 'èo', 'ầu', 'ùi']),
  mkTv5('tv5-exp20-w10-10', 10, 'bé k... to', 'Âm thanh cất lên gọi bạn hoặc tiếng chim hót.', '🔊', 'êu', ['êu', 'eo', 'âu', 'ưu']),

  // Tuần 11
  mkTv5('tv5-exp20-w11-1', 11, 'chim h...', 'Loài chim có cổ và đôi chân rất dài, dáng thanh mảnh.', '🦢', 'ạc', ['ạc', 'ặc', 'ọc', 'ạt']),
  mkTv5('tv5-exp20-w11-2', 11, 'gió b...', 'Hướng chỉ lên phía trên trên chiếc la bàn.', '🧭', 'ắc', ['ắc', 'ác', 'ấc', 'ắt']),
  mkTv5('tv5-exp20-w11-3', 11, 'b... gỗ', 'Từng nấc để chân bước lên cao trên cầu thang.', '🪜', 'ậc', ['ậc', 'ặc', 'ạc', 'ật']),
  mkTv5('tv5-exp20-w11-4', 11, 'con c...', 'Loài vật da sần hay nhảy trên sân khi sắp mưa.', '🐸', 'óc', ['óc', 'ốc', 'úc', 'ót']),
  mkTv5('tv5-exp20-w11-5', 11, 'g... cây', 'Phần thân to sát mặt đất bám rễ của cây cổ thụ.', '🪵', 'ốc', ['ốc', 'óc', 'ấc', 'ốt']),
  mkTv5('tv5-exp20-w11-6', 11, 'lời ch...', 'Câu nói vui tươi gửi tặng bạn nhân ngày sinh nhật.', '🎉', 'úc', ['úc', 'ức', 'óc', 'ốt']),
  mkTv5('tv5-exp20-w11-7', 11, 'có s...', 'Thể lực dẻo dai nhờ ăn đủ bữa và tập thể dục.', '💪', 'ức', ['ức', 'úc', 'óc', 'ớt']),
  mkTv5('tv5-exp20-w11-8', 11, 'bé ca h...', 'Cất tiếng ca vui tươi theo giai điệu bài nhạc.', '🎤', 'át', ['át', 'ắt', 'ất', 'ót']),
  mkTv5('tv5-exp20-w11-9', 11, 'mặt đ...', 'Lớp màu nâu ngoài vườn nuôi dưỡng cây xanh nảy mầm.', '🌱', 'ất', ['ất', 'ắt', 'át', 'ốt']),
  mkTv5('tv5-exp20-w11-10', 11, 'bát b...', 'Nguyên liệu trắng mịn dùng để nhào nặn làm bánh.', '🥣', 'ột', ['ột', 'ọt', 'ợt', 'ật']),

  // Tuần 12
  mkTv5('tv5-exp20-w12-1', 12, 'một m...', 'Đơn vị đo độ dài chuẩn bằng một trăm phân.', '📏', 'ét', ['ét', 'ết', 'ít', 'ứt']),
  mkTv5('tv5-exp20-w12-2', 12, 'k... bạn', 'Làm quen và trở thành những người bạn thân thiết.', '🤝', 'ết', ['ết', 'ét', 'ít', 'ứt']),
  mkTv5('tv5-exp20-w12-3', 12, 'quả m...', 'Loại quả to có vỏ gai, bên trong nhiều múi vàng thơm.', '🍈', 'ít', ['ít', 'ét', 'ết', 'ứt']),
  mkTv5('tv5-exp20-w12-4', 12, 'chim c...', 'Loài chim nhỏ sống gần mặt đất, trứng có đốm nâu.', '🐦', 'út', ['út', 'ứt', 'ít', 'áp']),
  mkTv5('tv5-exp20-w12-5', 12, 'khe n...', 'Vết tách nhỏ trên nền đất khô nẻ.', '🪨', 'ứt', ['ứt', 'út', 'ết', 'ắp']),
  mkTv5('tv5-exp20-w12-6', 12, 'ngọn th...', 'Công trình nhiều tầng xây dựng cao vút lên trời.', '🗼', 'áp', ['áp', 'ắp', 'ấp', 'óp']),
  mkTv5('tv5-exp20-w12-7', 12, 'b... ngô', 'Trái cây lương thực có nhiều hàng hạt màu vàng óng.', '🌽', 'ắp', ['ắp', 'áp', 'ấp', 'óp']),
  mkTv5('tv5-exp20-w12-8', 12, 'g... giấy', 'Khéo léo xếp tờ giấy vuông thành con hạc hoặc chiếc thuyền.', '📄', 'ấp', ['ấp', 'ắp', 'óp', 'ốp']),
  mkTv5('tv5-exp20-w12-9', 12, 'h... lớp', 'Mọi người tập trung cùng bàn bạc công việc chung.', '🗣️', 'ọp', ['ọp', 'ộp', 'ợp', 'ập']),
  mkTv5('tv5-exp20-w12-10', 12, 'l... mái ngói', 'Xếp đều các viên ngói đỏ phủ lên phần mái nhà.', '🏠', 'ợp', ['ợp', 'ộp', 'ọp', 'ắp']),

  // Tuần 13
  mkTv5('tv5-exp20-w13-1', 13, 'cái k... tóc', 'Đồ vật nhỏ xinh giúp giữ gọn mái tóc.', '📎', 'ẹp', ['ẹp', 'ệp', 'ịp', 'ụp']),
  mkTv5('tv5-exp20-w13-2', 13, 'gạo n...', 'Loại hạt dẻo thơm dùng nấu xôi hoặc gói bánh chưng.', '🌾', 'ếp', ['ếp', 'ép', 'íp', 'úp']),
  mkTv5('tv5-exp20-w13-3', 13, 'vỗ nh...', 'Gõ tay đều đặn theo từng phách của bài hát.', '🎵', 'ịp', ['ịp', 'ẹp', 'ệp', 'ịch']),
  mkTv5('tv5-exp20-w13-4', 13, 'cái c... vàng', 'Phần thưởng lấp lánh trao cho đội thắng cuộc.', '🏆', 'úp', ['úp', 'ép', 'ếp', 'íp']),
  mkTv5('tv5-exp20-w13-5', 13, 'sắc v...', 'Màu tươi rực rỡ của hoa cúc và ánh nắng.', '🌟', 'àng', ['àng', 'ằng', 'ầng', 'ành']),
  mkTv5('tv5-exp20-w13-6', 13, 'nhà cao t...', 'Tòa nhà xây nhiều lớp chồng lên nhau rất cao.', '🏢', 'ầng', ['ầng', 'ằng', 'àng', 'ình']),
  mkTv5('tv5-exp20-w13-7', 13, 'con k... xanh', 'Dòng nước nhỏ dẫn nước chảy qua cánh đồng.', '🌊', 'ênh', ['ênh', 'anh', 'inh', 'êch']),
  mkTv5('tv5-exp20-w13-8', 13, 'cái b... gốm', 'Đồ vật bằng gốm dùng để cắm những cành hoa tươi.', '🏺', 'ình', ['ình', 'ệnh', 'ành', 'ịch']),
  mkTv5('tv5-exp20-w13-9', 13, 'cục g... đỏ', 'Khối đất nung hình chữ nhật dùng để xây tường.', '🧱', 'ạch', ['ạch', 'ệch', 'ịch', 'ành']),
  mkTv5('tv5-exp20-w13-10', 13, 'bé x... đẹp', 'Dáng vẻ nhỏ nhắn, đáng yêu của em bé.', '🌸', 'inh', ['inh', 'anh', 'ênh', 'ich']),

  // Tuần 14
  mkTv5('tv5-exp20-w14-1', 14, 'v... tròn', 'Đường cong khép kín tròn đều nhau.', '⭕', 'òng', ['òng', 'ồng', 'ùng', 'ừng']),
  mkTv5('tv5-exp20-w14-2', 14, 'b... sen', 'Đóa sen hồng rực rỡ khoe sắc dưới nắng mai.', '🌼', 'ông', ['ông', 'ong', 'ung', 'ưng']),
  mkTv5('tv5-exp20-w14-3', 14, 'khu r... xanh', 'Vùng đất rộng có rất nhiều cây cổ thụ và chim muông.', '🌲', 'ừng', ['ừng', 'ùng', 'ồng', 'òng']),
  mkTv5('tv5-exp20-w14-4', 14, 'cây s...', 'Loài cây có quả nhỏ mọc thành từng chùm dày trên thân.', '🌳', 'ung', ['ung', 'ưng', 'ông', 'ong']),
  mkTv5('tv5-exp20-w14-5', 14, 'đồng t...', 'Vật dùng trao đổi khi đi chợ mua hàng hóa.', '🪙', 'iền', ['iền', 'iềng', 'iềm', 'iều']),
  mkTv5('tv5-exp20-w14-6', 14, 'cồng ch...', 'Nhạc cụ truyền thống bằng đồng của đồng bào Tây Nguyên.', '🥁', 'iêng', ['iêng', 'iên', 'iêm', 'iêu']),
  mkTv5('tv5-exp20-w14-7', 14, 'thanh k...', 'Binh khí cổ xuất hiện trong truyện cổ tích.', '⚔️', 'iếm', ['iếm', 'iến', 'iết', 'iếu']),
  mkTv5('tv5-exp20-w14-8', 14, 'hiểu b...', 'Nắm rõ nhiều điều hay từ sách vở và cuộc sống.', '💡', 'iết', ['iết', 'iến', 'iếu', 'iếp']),
  mkTv5('tv5-exp20-w14-9', 14, 'lá ch... cói', 'Tấm dệt bằng sợi cói trải phẳng trên giường ngủ.', '🛏️', 'iếu', ['iếu', 'iến', 'iêng', 'iết']),
  mkTv5('tv5-exp20-w14-10', 14, 'mến ...', 'Tình cảm gắn bó, quý trọng dành cho gia đình và thầy cô.', '❤️', 'yêu', ['yêu', 'iêu', 'iên', 'iêm']),

  // Tuần 15
  mkTv5('tv5-exp20-w15-1', 15, 'c... len', 'Bó sợi len quấn tròn dùng để đan áo ấm.', '🧶', 'uộn', ['uộn', 'uốc', 'uối', 'uồng']),
  mkTv5('tv5-exp20-w15-2', 15, 'l... rau xanh', 'Dải đất vun thẳng hàng ngoài vườn để trồng rau.', '🥬', 'uống', ['uống', 'uôn', 'uộc', 'uốt']),
  mkTv5('tv5-exp20-w15-3', 15, 'nh... màu vải', 'Làm thay đổi màu sắc tấm vải bằng nước màu.', '🎨', 'uộm', ['uộm', 'uộn', 'uột', 'uội']),
  mkTv5('tv5-exp20-w15-4', 15, 't... lúa chín', 'Tách những hạt thóc vàng rơi ra khỏi bông lúa.', '🌾', 'uốt', ['uốt', 'uốc', 'uốn', 'uối']),
  mkTv5('tv5-exp20-w15-5', 15, 'viên th...', 'Viên bác sĩ kê đơn giúp cơ thể mau khỏe lại.', '💊', 'uốc', ['uốc', 'uốt', 'uốn', 'uống']),
  mkTv5('tv5-exp20-w15-6', 15, 'dòng s... mát', 'Dòng nước trong vắt chảy róc rách từ trên núi xuống.', '🏞️', 'uối', ['uối', 'ưới', 'uốt', 'uốn']),
  mkTv5('tv5-exp20-w15-7', 15, 'nậm r...', 'Bình gốm cổ đựng nước nếp lên men trong truyện xưa.', '🏺', 'ượu', ['ượu', 'ười', 'uội', 'uộc']),
  mkTv5('tv5-exp20-w15-8', 15, 'cá t... ngon', 'Loại cá mới đánh bắt còn nguyên vị ngọt lành.', '🐟', 'ươi', ['ươi', 'uôi', 'ươu', 'uôt']),
  mkTv5('tv5-exp20-w15-9', 15, 'đôi g... gỗ', 'Đôi dép truyền thống đẽo từ gỗ phát ra tiếng lộc cộc.', '👡', 'uốc', ['uốc', 'uốt', 'uống', 'ươu']),
  mkTv5('tv5-exp20-w15-10', 15, 'nỗi b...', 'Tâm trạng ỉu xìu khi không được vui.', '😢', 'uồn', ['uồn', 'uồm', 'uồng', 'uồi']),

  // Tuần 16
  mkTv5('tv5-exp20-w16-1', 16, 'con l...', 'Loài vật thân tròn dài, da trơn sống ở đầm lầy.', '🐍', 'ươn', ['ươn', 'ương', 'ươt', 'ươc']),
  mkTv5('tv5-exp20-w16-2', 16, 'con đ... làng', 'Lối đi rộng rãi dẫn bé từ nhà đến trường.', '🛣️', 'ường', ['ường', 'ườn', 'ược', 'ượm']),
  mkTv5('tv5-exp20-w16-3', 16, 'thanh g...', 'Vũ khí cổ lưỡi dài trong truyền thuyết hồ Hoàn Kiếm.', '🗡️', 'ươm', ['ươm', 'ương', 'ươn', 'ươc']),
  mkTv5('tv5-exp20-w16-4', 16, 'l... ván sóng', 'Môn thể thao di chuyển nhanh trên mặt sóng biển.', '🏄', 'ướt', ['ướt', 'ước', 'ướn', 'ướp']),
  mkTv5('tv5-exp20-w16-5', 16, 'chiếc l... chải tóc', 'Đồ dùng có nhiều răng đều giúp chải tóc suôn mượt.', '🪮', 'ược', ['ược', 'ượt', 'ường', 'ượp']),
  mkTv5('tv5-exp20-w16-6', 16, 'h... sen thơm', 'Mùi thơm dịu nhẹ tỏa ra từ đầm sen buổi sớm.', '🪷', 'ương', ['ương', 'ươn', 'ươt', 'ươc']),
  mkTv5('tv5-exp20-w16-7', 16, 'chiếc l... phát thanh', 'Thiết bị phóng to âm thanh để mọi người cùng nghe rõ.', '📢', 'oa', ['oa', 'oe', 'ươn', 'ương']),
  mkTv5('tv5-exp20-w16-8', 16, 'h... sĩ nhí', 'Người yêu thích cầm cọ vẽ những bức tranh đẹp.', '🎨', 'ọa', ['ọa', 'òe', 'ược', 'ượm']),
  mkTv5('tv5-exp20-w16-9', 16, 'cành hoa h...', 'Loài hoa chùm nhỏ màu vàng nhạt tỏa hương dịu.', '🌼', 'òe', ['òe', 'òa', 'ườn', 'ường']),
  mkTv5('tv5-exp20-w16-10', 16, 's... núi xanh', 'Phần đất nghiêng thoải chạy dọc hai bên ngọn núi.', '⛰️', 'ườn', ['ườn', 'ường', 'ượt', 'ược']),

  // Tuần 17
  mkTv5('tv5-exp20-w17-1', 17, 'bên ng... sân', 'Không gian rộng mở nằm phía bên kia cánh cửa lớp học.', '🌳', 'oài', ['oài', 'oàn', 'oạt', 'uần']),
  mkTv5('tv5-exp20-w17-2', 17, 'đ... tàu hỏa', 'Nhiều toa nối dài chạy trên đường sắt.', '🚂', 'oàn', ['oàn', 'oài', 'oăn', 'uần']),
  mkTv5('tv5-exp20-w17-3', 17, 'nhanh th... thoắt', 'Động tác làm việc vô cùng lẹ làng, khéo léo.', '⚡', 'oăn', ['oăn', 'oan', 'oat', 'oăt']),
  mkTv5('tv5-exp20-w17-4', 17, 'lối th... hiểm', 'Đường đi an toàn giúp ra ngoài khi có sự cố.', '🏃', 'oát', ['oát', 'oắt', 'oán', 'uất']),
  mkTv5('tv5-exp20-w17-5', 17, 'nhanh th...', 'Di chuyển nhẹ nhàng, vụt qua trong tích tắc.', '🐇', 'oắt', ['oắt', 'oát', 'oăn', 'uất']),
  mkTv5('tv5-exp20-w17-6', 17, 'một t... lễ', 'Khoảng thời gian gồm bảy ngày từ Thứ Hai đến Chủ Nhật.', '📅', 'uần', ['uần', 'oàn', 'uyền', 'uật']),
  mkTv5('tv5-exp20-w17-7', 17, 'l... giao thông', 'Quy định chung giúp mọi người đi đường an toàn.', '⚖️', 'uật', ['uật', 'oạt', 'uần', 'uyết']),
  mkTv5('tv5-exp20-w17-8', 17, 'tấm h... chương', 'Phần thưởng đẹp đeo trên ngực người chiến thắng.', '🏅', 'uy', ['uy', 'uê', 'uyên', 'uân']),
  mkTv5('tv5-exp20-w17-9', 17, 'câu ch... hay', 'Nội dung thú vị cô giáo kể trong giờ học.', '📖', 'uyện', ['uyện', 'uyết', 'uần', 'oàn']),
  mkTv5('tv5-exp20-w17-10', 17, 'd... đội ngũ', 'Bước đều thẳng hàng trang nghiêm trên sân trường.', '✅', 'uyệt', ['uyệt', 'uyện', 'uật', 'oạt']),
];

// ============================================================================
// TV-6: MỞ RỘNG LÊN 20 CÂU/TUẦN (Tuần 8 – Tuần 17)
// ============================================================================
export const TV6_EXP20_HK1: WeeklyRhymeChoiceQuestion[] = [
  // Tuần 8
  mkTv6('tv6-exp20-w8-1', 8, 'an', 'đàn', ['đàn', 'đèn', 'đồn', 'đần']),
  mkTv6('tv6-exp20-w8-2', 8, 'ăn', 'khăn', ['khăn', 'khân', 'khen', 'khôn']),
  mkTv6('tv6-exp20-w8-3', 8, 'ân', 'chân', ['chân', 'chăn', 'chén', 'chín']),
  mkTv6('tv6-exp20-w8-4', 8, 'on', 'con', ['con', 'côn', 'cơn', 'can']),
  mkTv6('tv6-exp20-w8-5', 8, 'ôn', 'bốn', ['bốn', 'bón', 'bún', 'bắn']),
  mkTv6('tv6-exp20-w8-6', 8, 'ơn', 'sơn', ['sơn', 'son', 'sân', 'sen']),
  mkTv6('tv6-exp20-w8-7', 8, 'en', 'đèn', ['đèn', 'đền', 'đàn', 'đồn']),
  mkTv6('tv6-exp20-w8-8', 8, 'ên', 'nến', ['nến', 'nén', 'nón', 'nấm']),
  mkTv6('tv6-exp20-w8-9', 8, 'ăm', 'tăm', ['tăm', 'tâm', 'tam', 'tín']),
  mkTv6('tv6-exp20-w8-10', 8, 'un', 'phun', ['phun', 'phân', 'phèn', 'phở']),

  // Tuần 9
  mkTv6('tv6-exp20-w9-1', 9, 'om', 'xóm', ['xóm', 'xôm', 'xem', 'xơi']),
  mkTv6('tv6-exp20-w9-2', 9, 'ơm', 'thơm', ['thơm', 'thêm', 'thăm', 'thôi']),
  mkTv6('tv6-exp20-w9-3', 9, 'im', 'tim', ['tim', 'tem', 'tôm', 'tăm']),
  mkTv6('tv6-exp20-w9-4', 9, 'um', 'chùm', ['chùm', 'chìm', 'chơm', 'chôm']),
  mkTv6('tv6-exp20-w9-5', 9, 'ai', 'tai', ['tai', 'tay', 'tây', 'toi']),
  mkTv6('tv6-exp20-w9-6', 9, 'ay', 'máy', ['máy', 'mái', 'mây', 'mới']),
  mkTv6('tv6-exp20-w9-7', 9, 'ây', 'cây', ['cây', 'cay', 'cai', 'coi']),
  mkTv6('tv6-exp20-w9-8', 9, 'oi', 'còi', ['còi', 'cồi', 'cời', 'cài']),
  mkTv6('tv6-exp20-w9-9', 9, 'ôi', 'chổi', ['chổi', 'chơi', 'chải', 'chảy']),
  mkTv6('tv6-exp20-w9-10', 9, 'ơi', 'bơi', ['bơi', 'bôi', 'bói', 'bay']),

  // Tuần 10
  mkTv6('tv6-exp20-w10-1', 10, 'ui', 'túi', ['túi', 'táo', 'tâu', 'tờ']),
  mkTv6('tv6-exp20-w10-2', 10, 'ưi', 'ngửi', ['ngửi', 'ngùi', 'ngồi', 'ngợi']),
  mkTv6('tv6-exp20-w10-3', 10, 'ao', 'báo', ['báo', 'béo', 'báu', 'bầu']),
  mkTv6('tv6-exp20-w10-4', 10, 'eo', 'kéo', ['kéo', 'kêu', 'cáo', 'cầu']),
  mkTv6('tv6-exp20-w10-5', 10, 'au', 'cau', ['cau', 'câu', 'cao', 'cừu']),
  mkTv6('tv6-exp20-w10-6', 10, 'âu', 'cầu', ['cầu', 'cau', 'cào', 'cừu']),
  mkTv6('tv6-exp20-w10-7', 10, 'êu', 'lều', ['lều', 'lèo', 'lầu', 'lưu']),
  mkTv6('tv6-exp20-w10-8', 10, 'iu', 'dìu', ['dìu', 'dều', 'dầu', 'dùi']),
  mkTv6('tv6-exp20-w10-9', 10, 'ưu', 'lựu', ['lựu', 'lìu', 'lều', 'lầu']),
  mkTv6('tv6-exp20-w10-10', 10, 'ao', 'chào', ['chào', 'chèo', 'chầu', 'chùi']),

  // Tuần 11
  mkTv6('tv6-exp20-w11-1', 11, 'ac', 'hạc', ['hạc', 'học', 'hạt', 'hộc']),
  mkTv6('tv6-exp20-w11-2', 11, 'ăc', 'bắc', ['bắc', 'bác', 'bậc', 'bắt']),
  mkTv6('tv6-exp20-w11-3', 11, 'âc', 'bậc', ['bậc', 'bắc', 'bác', 'bật']),
  mkTv6('tv6-exp20-w11-4', 11, 'oc', 'cóc', ['cóc', 'cốc', 'cúc', 'cát']),
  mkTv6('tv6-exp20-w11-5', 11, 'ôc', 'gốc', ['gốc', 'góc', 'gấc', 'gót']),
  mkTv6('tv6-exp20-w11-6', 11, 'uc', 'chúc', ['chúc', 'chức', 'chóc', 'chốt']),
  mkTv6('tv6-exp20-w11-7', 11, 'ưc', 'sức', ['sức', 'súc', 'sóc', 'sắt']),
  mkTv6('tv6-exp20-w11-8', 11, 'at', 'hát', ['hát', 'hắt', 'hất', 'hót']),
  mkTv6('tv6-exp20-w11-9', 11, 'ât', 'đất', ['đất', 'đắt', 'đạt', 'đốt']),
  mkTv6('tv6-exp20-w11-10', 11, 'ôt', 'bột', ['bột', 'bọt', 'bợt', 'bật']),

  // Tuần 12
  mkTv6('tv6-exp20-w12-1', 12, 'et', 'mét', ['mét', 'mết', 'mít', 'mứt']),
  mkTv6('tv6-exp20-w12-2', 12, 'êt', 'kết', ['kết', 'két', 'cút', 'cất']),
  mkTv6('tv6-exp20-w12-3', 12, 'it', 'mít', ['mít', 'mét', 'mứt', 'mút']),
  mkTv6('tv6-exp20-w12-4', 12, 'ut', 'cút', ['cút', 'cắt', 'kết', 'cáp']),
  mkTv6('tv6-exp20-w12-5', 12, 'ưt', 'nứt', ['nứt', 'nút', 'nết', 'nắp']),
  mkTv6('tv6-exp20-w12-6', 12, 'ap', 'tháp', ['tháp', 'thắp', 'thấp', 'thóp']),
  mkTv6('tv6-exp20-w12-7', 12, 'ăp', 'bắp', ['bắp', 'bấp', 'bóp', 'bát']),
  mkTv6('tv6-exp20-w12-8', 12, 'âp', 'gấp', ['gấp', 'gặp', 'góp', 'gộp']),
  mkTv6('tv6-exp20-w12-9', 12, 'op', 'họp', ['họp', 'hộp', 'hợp', 'hấp']),
  mkTv6('tv6-exp20-w12-10', 12, 'ơp', 'lợp', ['lợp', 'lộp', 'lắp', 'lập']),

  // Tuần 13
  mkTv6('tv6-exp20-w13-1', 13, 'ep', 'kẹp', ['kẹp', 'kịp', 'cặp', 'cúp']),
  mkTv6('tv6-exp20-w13-2', 13, 'êp', 'nếp', ['nếp', 'nép', 'nịp', 'nắp']),
  mkTv6('tv6-exp20-w13-3', 13, 'ip', 'nhịp', ['nhịp', 'nhép', 'nhấp', 'nhích']),
  mkTv6('tv6-exp20-w13-4', 13, 'up', 'cúp', ['cúp', 'cặp', 'cấp', 'cách']),
  mkTv6('tv6-exp20-w13-5', 13, 'ang', 'vàng', ['vàng', 'vầng', 'vành', 'vách']),
  mkTv6('tv6-exp20-w13-6', 13, 'ăng', 'nắng', ['nắng', 'nâng', 'nánh', 'nách']),
  mkTv6('tv6-exp20-w13-7', 13, 'âng', 'tầng', ['tầng', 'tăng', 'tàng', 'tình']),
  mkTv6('tv6-exp20-w13-8', 13, 'ênh', 'kênh', ['kênh', 'kính', 'cành', 'cách']),
  mkTv6('tv6-exp20-w13-9', 13, 'inh', 'bình', ['bình', 'bệnh', 'bánh', 'bạch']),
  mkTv6('tv6-exp20-w13-10', 13, 'ach', 'gạch', ['gạch', 'gánh', 'găng', 'gặp']),

  // Tuần 14
  mkTv6('tv6-exp20-w14-1', 14, 'ong', 'vòng', ['vòng', 'vồng', 'vùng', 'vừng']),
  mkTv6('tv6-exp20-w14-2', 14, 'ông', 'bông', ['bông', 'bóng', 'bưng', 'bùng']),
  mkTv6('tv6-exp20-w14-3', 14, 'ưng', 'rừng', ['rừng', 'rồng', 'ròng', 'rùng']),
  mkTv6('tv6-exp20-w14-4', 14, 'ung', 'sung', ['sung', 'sưng', 'sông', 'song']),
  mkTv6('tv6-exp20-w14-5', 14, 'iên', 'tiền', ['tiền', 'tiếng', 'tiêm', 'tiết']),
  mkTv6('tv6-exp20-w14-6', 14, 'iêng', 'chiêng', ['chiêng', 'chiến', 'chiêm', 'chiếu']),
  mkTv6('tv6-exp20-w14-7', 14, 'iêm', 'kiếm', ['kiếm', 'kiến', 'kiết', 'kiêu']),
  mkTv6('tv6-exp20-w14-8', 14, 'iêt', 'biết', ['biết', 'biển', 'biếu', 'biếng']),
  mkTv6('tv6-exp20-w14-9', 14, 'iêu', 'chiếu', ['chiếu', 'chiến', 'chiêng', 'chiêm']),
  mkTv6('tv6-exp20-w14-10', 14, 'iêp', 'tiếp', ['tiếp', 'tiết', 'tiếu', 'tiếng']),

  // Tuần 15
  mkTv6('tv6-exp20-w15-1', 15, 'uôn', 'cuộn', ['cuộn', 'cuốc', 'cuối', 'cuồng']),
  mkTv6('tv6-exp20-w15-2', 15, 'uông', 'luống', ['luống', 'luôn', 'luộc', 'luốt']),
  mkTv6('tv6-exp20-w15-3', 15, 'uôm', 'nhuộm', ['nhuộm', 'nhuốt', 'nhuôi', 'nhuồn']),
  mkTv6('tv6-exp20-w15-4', 15, 'uôt', 'tuốt', ['tuốt', 'tuộc', 'tuổi', 'tuôn']),
  mkTv6('tv6-exp20-w15-5', 15, 'uôc', 'thuốc', ['thuốc', 'thuốt', 'thuôn', 'thuồng']),
  mkTv6('tv6-exp20-w15-6', 15, 'uôi', 'suối', ['suối', 'suốt', 'suôn', 'sưởi']),
  mkTv6('tv6-exp20-w15-7', 15, 'ươu', 'rượu', ['rượu', 'rười', 'ruộng', 'ruột']),
  mkTv6('tv6-exp20-w15-8', 15, 'ươi', 'tươi', ['tươi', 'tuổi', 'tuốt', 'tươu']),
  mkTv6('tv6-exp20-w15-9', 15, 'uôc', 'guốc', ['guốc', 'gươu', 'guồng', 'gửi']),
  mkTv6('tv6-exp20-w15-10', 15, 'uôn', 'buồn', ['buồn', 'buồm', 'buộc', 'buổi']),

  // Tuần 16
  mkTv6('tv6-exp20-w16-1', 16, 'ươn', 'lươn', ['lươn', 'lương', 'lướt', 'lược']),
  mkTv6('tv6-exp20-w16-2', 16, 'ương', 'đường', ['đường', 'đượm', 'được', 'đượn']),
  mkTv6('tv6-exp20-w16-3', 16, 'ươm', 'gươm', ['gươm', 'gương', 'gược', 'gươn']),
  mkTv6('tv6-exp20-w16-4', 16, 'ươt', 'lướt', ['lướt', 'lược', 'lươn', 'lương']),
  mkTv6('tv6-exp20-w16-5', 16, 'ươc', 'lược', ['lược', 'lướt', 'lươn', 'lương']),
  mkTv6('tv6-exp20-w16-6', 16, 'ương', 'hương', ['hương', 'hươu', 'họa', 'hòe']),
  mkTv6('tv6-exp20-w16-7', 16, 'oa', 'loa', ['loa', 'loe', 'lươn', 'lược']),
  mkTv6('tv6-exp20-w16-8', 16, 'oa', 'họa', ['họa', 'hòe', 'hươu', 'hương']),
  mkTv6('tv6-exp20-w16-9', 16, 'oe', 'hòe', ['hòe', 'hoa', 'hươu', 'hương']),
  mkTv6('tv6-exp20-w16-10', 16, 'ươn', 'sườn', ['sườn', 'sương', 'sướt', 'sưởi']),

  // Tuần 17
  mkTv6('tv6-exp20-w17-1', 17, 'oai', 'ngoài', ['ngoài', 'ngoan', 'nguyên', 'nguệ']),
  mkTv6('tv6-exp20-w17-2', 17, 'oan', 'đoàn', ['đoàn', 'đoài', 'đoạt', 'đoăn']),
  mkTv6('tv6-exp20-w17-3', 17, 'oăn', 'thoăn', ['thoăn', 'thoát', 'thoải', 'thuận']),
  mkTv6('tv6-exp20-w17-4', 17, 'oat', 'thoát', ['thoát', 'thoăn', 'thoắt', 'thuật']),
  mkTv6('tv6-exp20-w17-5', 17, 'oăt', 'thoắt', ['thoắt', 'thoát', 'thoăn', 'thuật']),
  mkTv6('tv6-exp20-w17-6', 17, 'uân', 'tuần', ['tuần', 'toàn', 'tuyền', 'tuất']),
  mkTv6('tv6-exp20-w17-7', 17, 'uât', 'khuất', ['khuất', 'khoát', 'khuân', 'khuyết']),
  mkTv6('tv6-exp20-w17-8', 17, 'uê', 'quê', ['quê', 'quy', 'quên', 'quạt']),
  mkTv6('tv6-exp20-w17-9', 17, 'uy', 'huy', ['huy', 'huệ', 'huyên', 'huyết']),
  mkTv6('tv6-exp20-w17-10', 17, 'uyên', 'chuyện', ['chuyện', 'chuyết', 'chuẩn', 'chuyển']),
];

// ============================================================================
// TV-7: MỞ RỘNG LÊN 20 CÂU/TUẦN (Tuần 8 – Tuần 17)
// ============================================================================
export const TV7_EXP20_HK1: WeeklyToneQuestion[] = [
  // Tuần 8
  mkTv7('tv7-exp20-w8-1', 8, 'đan', 'nhạc cụ có dây gảy', 'đàn (dấu huyền)', ['đàn (dấu huyền)', 'đán (dấu sắc)', 'đản (dấu hỏi)', 'đạn (dấu nặng)']),
  mkTv7('tv7-exp20-w8-2', 8, 'đen', 'vật chiếu sáng trong nhà', 'đèn (dấu huyền)', ['đèn (dấu huyền)', 'đén (dấu sắc)', 'đẻn (dấu hỏi)', 'đẹn (dấu nặng)']),
  mkTv7('tv7-exp20-w8-3', 8, 'nên', 'cây sáp thắp sáng trên bánh sinh nhật', 'nến (dấu sắc)', ['nến (dấu sắc)', 'nền (dấu huyền)', 'nển (dấu hỏi)', 'nện (dấu nặng)']),
  mkTv7('tv7-exp20-w8-4', 8, 'cân', 'vật dùng để đo nặng nhẹ', 'cần (dấu huyền)', ['cần (dấu huyền)', 'cấn (dấu sắc)', 'cẩn (dấu hỏi)', 'cận (dấu nặng)']),
  mkTv7('tv7-exp20-w8-5', 8, 'gân', 'khoảng cách rất sát bên nhau', 'gần (dấu huyền)', ['gần (dấu huyền)', 'gấn (dấu sắc)', 'gẩn (dấu hỏi)', 'gận (dấu nặng)']),
  mkTv7('tv7-exp20-w8-6', 8, 'kin', 'đóng chặt cửa không để hở', 'kín (dấu sắc)', ['kín (dấu sắc)', 'kìn (dấu huyền)', 'kỉn (dấu hỏi)', 'kịn (dấu nặng)']),
  mkTv7('tv7-exp20-w8-7', 8, 'câm', 'hành động giữ lấy trong tay', 'cầm (dấu huyền)', ['cầm (dấu huyền)', 'cấm (dấu sắc)', 'cẩm (dấu hỏi)', 'cậm (dấu nặng)']),
  mkTv7('tv7-exp20-w8-8', 8, 'găn', 'dính chặt hai mảnh lại với nhau', 'gắn (dấu sắc)', ['gắn (dấu sắc)', 'gằn (dấu huyền)', 'gẳn (dấu hỏi)', 'gặn (dấu nặng)']),
  mkTv7('tv7-exp20-w8-9', 8, 'lơn', 'to cao, trưởng thành', 'lớn (dấu sắc)', ['lớn (dấu sắc)', 'lờn (dấu huyền)', 'lởn (dấu hỏi)', 'lợn (dấu nặng)']),
  mkTv7('tv7-exp20-w8-10', 8, 'măn', 'vị của hạt muối biển', 'mặn (dấu nặng)', ['mặn (dấu nặng)', 'mắn (dấu sắc)', 'mằn (dấu huyền)', 'mẳn (dấu hỏi)']),

  // Tuần 9
  mkTv7('tv7-exp20-w9-1', 9, 'chum', 'nhiều quả mọc sát thành bó', 'chùm (dấu huyền)', ['chùm (dấu huyền)', 'chúm (dấu sắc)', 'chủm (dấu hỏi)', 'chụm (dấu nặng)']),
  mkTv7('tv7-exp20-w9-2', 9, 'coi', 'vật thổi ra tiếng kêu vang', 'còi (dấu huyền)', ['còi (dấu huyền)', 'cói (dấu sắc)', 'cỏi (dấu hỏi)', 'cọi (dấu nặng)']),
  mkTv7('tv7-exp20-w9-3', 9, 'may', 'chiếc máy bay lượn trên bầu trời', 'máy (dấu sắc)', ['máy (dấu sắc)', 'mày (dấu huyền)', 'mảy (dấu hỏi)', 'mạy (dấu nặng)']),
  mkTv7('tv7-exp20-w9-4', 9, 'sơm', 'thời điểm lúc bình minh vừa lên', 'sớm (dấu sắc)', ['sớm (dấu sắc)', 'sờm (dấu huyền)', 'sởm (dấu hỏi)', 'sợm (dấu nặng)']),
  mkTv7('tv7-exp20-w9-5', 9, 'tim', 'màu của quả cà tím, hoa bằng lăng', 'tím (dấu sắc)', ['tím (dấu sắc)', 'tìm (dấu huyền)', 'tỉm (dấu hỏi)', 'tịm (dấu nặng)']),
  mkTv7('tv7-exp20-w9-6', 9, 'tai', 'năng khiếu giỏi giang của con người', 'tài (dấu huyền)', ['tài (dấu huyền)', 'tái (dấu sắc)', 'tải (dấu hỏi)', 'tại (dấu nặng)']),
  mkTv7('tv7-exp20-w9-7', 9, 'goi', 'cất tiếng gọi tên bạn', 'gọi (dấu nặng)', ['gọi (dấu nặng)', 'gói (dấu sắc)', 'gòi (dấu huyền)', 'gỏi (dấu hỏi)']),
  mkTv7('tv7-exp20-w9-8', 9, 'đôi', 'ngọn đất nhô cao xanh mướt cây', 'đồi (dấu huyền)', ['đồi (dấu huyền)', 'đối (dấu sắc)', 'đổi (dấu hỏi)', 'đội (dấu nặng)']),
  mkTv7('tv7-exp20-w9-9', 9, 'rơi', 'từ trên cao thả xuống đất', 'rời (dấu huyền)', ['rời (dấu huyền)', 'rới (dấu sắc)', 'rởi (dấu hỏi)', 'rợi (dấu nặng)']),
  mkTv7('tv7-exp20-w9-10', 9, 'kem', 'đi sát bên để hướng dẫn em học', 'kèm (dấu huyền)', ['kèm (dấu huyền)', 'kém (dấu sắc)', 'kẻm (dấu hỏi)', 'kẹm (dấu nặng)']),

  // Tuần 10
  mkTv7('tv7-exp20-w10-1', 10, 'tui', 'đồ dùng đựng sách vở, vật dụng', 'túi (dấu sắc)', ['túi (dấu sắc)', 'tùi (dấu huyền)', 'tủi (dấu hỏi)', 'tụi (dấu nặng)']),
  mkTv7('tv7-exp20-w10-2', 10, 'ngưi', 'dùng mũi cảm nhận mùi thơm', 'ngửi (dấu hỏi)', ['ngửi (dấu hỏi)', 'ngừi (dấu huyền)', 'ngứi (dấu sắc)', 'ngựi (dấu nặng)']),
  mkTv7('tv7-exp20-w10-3', 10, 'bao', 'tờ giấy in tin tức hằng ngày', 'báo (dấu sắc)', ['báo (dấu sắc)', 'bào (dấu huyền)', 'bảo (dấu hỏi)', 'bạo (dấu nặng)']),
  mkTv7('tv7-exp20-w10-4', 10, 'câu', 'công trình bắc ngang qua dòng sông', 'cầu (dấu huyền)', ['cầu (dấu huyền)', 'cấu (dấu sắc)', 'cẩu (dấu hỏi)', 'cậu (dấu nặng)']),
  mkTv7('tv7-exp20-w10-5', 10, 'lêu', 'ngôi nhà vải khi đi cắm trại', 'lều (dấu huyền)', ['lều (dấu huyền)', 'lếu (dấu sắc)', 'lểu (dấu hỏi)', 'lệu (dấu nặng)']),
  mkTv7('tv7-exp20-w10-6', 10, 'diu', 'đỡ tay dắt người khác đi cùng', 'dìu (dấu huyền)', ['dìu (dấu huyền)', 'díu (dấu sắc)', 'dỉu (dấu hỏi)', 'dịu (dấu nặng)']),
  mkTv7('tv7-exp20-w10-7', 10, 'lưu', 'loại quả có nhiều hạt đỏ mọng nước', 'lựu (dấu nặng)', ['lựu (dấu nặng)', 'lứu (dấu sắc)', 'lừu (dấu huyền)', 'lửu (dấu hỏi)']),
  mkTv7('tv7-exp20-w10-8', 10, 'chao', 'lời nói lễ phép khi gặp ông bà, thầy cô', 'chào (dấu huyền)', ['chào (dấu huyền)', 'cháo (dấu sắc)', 'chảo (dấu hỏi)', 'chạo (dấu nặng)']),
  mkTv7('tv7-exp20-w10-9', 10, 'sau', 'con số đứng sau số năm', 'sáu (dấu sắc)', ['sáu (dấu sắc)', 'sàu (dấu huyền)', 'sảu (dấu hỏi)', 'sạu (dấu nặng)']),
  mkTv7('tv7-exp20-w10-10', 10, 'bui', 'nhiều hạt nhỏ bay trong gió', 'bụi (dấu nặng)', ['bụi (dấu nặng)', 'búi (dấu sắc)', 'bùi (dấu huyền)', 'bủi (dấu hỏi)']),

  // Tuần 11
  mkTv7('tv7-exp20-w11-1', 11, 'hac', 'loài chim cổ dài, chân cao', 'hạc (dấu nặng)', ['hạc (dấu nặng)', 'hác (dấu sắc)', 'hặc (dấu nặng)', 'học (dấu nặng)']),
  mkTv7('tv7-exp20-w11-2', 11, 'băc', 'hướng chỉ phía trên trên la bàn', 'bắc (dấu sắc)', ['bắc (dấu sắc)', 'bặc (dấu nặng)', 'bác (dấu sắc)', 'bấc (dấu sắc)']),
  mkTv7('tv7-exp20-w11-3', 11, 'bâc', 'từng nấc bước lên cầu thang', 'bậc (dấu nặng)', ['bậc (dấu nặng)', 'bấc (dấu sắc)', 'bặc (dấu nặng)', 'bạc (dấu nặng)']),
  mkTv7('tv7-exp20-w11-4', 11, 'coc', 'con vật hay kêu khi trời sắp mưa', 'cóc (dấu sắc)', ['cóc (dấu sắc)', 'cọc (dấu nặng)', 'cốc (dấu sắc)', 'cộc (dấu nặng)']),
  mkTv7('tv7-exp20-w11-5', 11, 'gôc', 'phần sát mặt đất của thân cây', 'gốc (dấu sắc)', ['gốc (dấu sắc)', 'gộc (dấu nặng)', 'góc (dấu sắc)', 'gọc (dấu nặng)']),
  mkTv7('tv7-exp20-w11-6', 11, 'chuc', 'gửi lời tốt đẹp tới người thân', 'chúc (dấu sắc)', ['chúc (dấu sắc)', 'chục (dấu nặng)', 'chức (dấu sắc)', 'chực (dấu nặng)']),
  mkTv7('tv7-exp20-w11-7', 11, 'sưc', 'sức khỏe dẻo dai của cơ thể', 'sức (dấu sắc)', ['sức (dấu sắc)', 'sực (dấu nặng)', 'súc (dấu sắc)', 'sục (dấu nặng)']),
  mkTv7('tv7-exp20-w11-8', 11, 'hat', 'cất giọng ca theo giai điệu vui tươi', 'hát (dấu sắc)', ['hát (dấu sắc)', 'hạt (dấu nặng)', 'hắt (dấu sắc)', 'hót (dấu sắc)']),
  mkTv7('tv7-exp20-w11-9', 11, 'đât', 'nơi cây cối cắm rễ lớn lên', 'đất (dấu sắc)', ['đất (dấu sắc)', 'đật (dấu nặng)', 'đắt (dấu sắc)', 'đạt (dấu nặng)']),
  mkTv7('tv7-exp20-w11-10', 11, 'bôt', 'nguyên liệu trắng mịn dùng làm bánh', 'bột (dấu nặng)', ['bột (dấu nặng)', 'bốt (dấu sắc)', 'bọt (dấu nặng)', 'bót (dấu sắc)']),

  // Tuần 12
  mkTv7('tv7-exp20-w12-1', 12, 'met', 'đơn vị đo độ dài', 'mét (dấu sắc)', ['mét (dấu sắc)', 'mẹt (dấu nặng)', 'mết (dấu sắc)', 'mệt (dấu nặng)']),
  mkTv7('tv7-exp20-w12-2', 12, 'kêt', 'gắn bó thân thiết cùng bạn bè', 'kết (dấu sắc)', ['kết (dấu sắc)', 'kệt (dấu nặng)', 'két (dấu sắc)', 'kẹt (dấu nặng)']),
  mkTv7('tv7-exp20-w12-3', 12, 'mit', 'loại quả vỏ gai, múi vàng ngọt', 'mít (dấu sắc)', ['mít (dấu sắc)', 'mịt (dấu nặng)', 'mét (dấu sắc)', 'mứt (dấu sắc)']),
  mkTv7('tv7-exp20-w12-4', 12, 'cut', 'loài chim nhỏ đẻ trứng chấm nâu', 'cút (dấu sắc)', ['cút (dấu sắc)', 'cụt (dấu nặng)', 'cắt (dấu sắc)', 'cất (dấu sắc)']),
  mkTv7('tv7-exp20-w12-5', 12, 'nưt', 'đường rạn nhỏ trên mặt đất khô', 'nứt (dấu sắc)', ['nứt (dấu sắc)', 'nựt (dấu nặng)', 'nút (dấu sắc)', 'nụt (dấu nặng)']),
  mkTv7('tv7-exp20-w12-6', 12, 'thap', 'ngọn tháp vươn cao lên bầu trời', 'tháp (dấu sắc)', ['tháp (dấu sắc)', 'thạp (dấu nặng)', 'thắp (dấu sắc)', 'thấp (dấu sắc)']),
  mkTv7('tv7-exp20-w12-7', 12, 'băp', 'trái ngô vàng nhiều hạt đều nhau', 'bắp (dấu sắc)', ['bắp (dấu sắc)', 'bặp (dấu nặng)', 'bấp (dấu sắc)', 'bập (dấu nặng)']),
  mkTv7('tv7-exp20-w12-8', 12, 'gâp', 'xếp tờ giấy thành hình con hạc', 'gấp (dấu sắc)', ['gấp (dấu sắc)', 'gập (dấu nặng)', 'gắp (dấu sắc)', 'gặp (dấu nặng)']),
  mkTv7('tv7-exp20-w12-9', 12, 'hop', 'mọi người quây quần cùng trao đổi', 'họp (dấu nặng)', ['họp (dấu nặng)', 'hóp (dấu sắc)', 'hộp (dấu nặng)', 'hợp (dấu nặng)']),
  mkTv7('tv7-exp20-w12-10', 12, 'lơp', 'xếp ngói phủ lên mái nhà', 'lợp (dấu nặng)', ['lợp (dấu nặng)', 'lớp (dấu sắc)', 'lộp (dấu nặng)', 'lốp (dấu sắc)']),

  // Tuần 13
  mkTv7('tv7-exp20-w13-1', 13, 'kep', 'đồ dùng giữ gọn mái tóc', 'kẹp (dấu nặng)', ['kẹp (dấu nặng)', 'kép (dấu sắc)', 'kịp (dấu nặng)', 'kíp (dấu sắc)']),
  mkTv7('tv7-exp20-w13-2', 13, 'nêp', 'loại gạo dẻo dùng nấu xôi', 'nếp (dấu sắc)', ['nếp (dấu sắc)', 'nệp (dấu nặng)', 'nép (dấu sắc)', 'nẹp (dấu nặng)']),
  mkTv7('tv7-exp20-w13-3', 13, 'nhip', 'nhịp điệu đều đặn của bài hát', 'nhịp (dấu nặng)', ['nhịp (dấu nặng)', 'nhíp (dấu sắc)', 'nhẹp (dấu nặng)', 'nhép (dấu sắc)']),
  mkTv7('tv7-exp20-w13-4', 13, 'cup', 'phần thưởng trao cho đội thắng cuộc', 'cúp (dấu sắc)', ['cúp (dấu sắc)', 'cụp (dấu nặng)', 'cắp (dấu sắc)', 'cấp (dấu sắc)']),
  mkTv7('tv7-exp20-w13-5', 13, 'vang', 'màu tươi sáng của hoa mai', 'vàng (dấu huyền)', ['vàng (dấu huyền)', 'váng (dấu sắc)', 'vảng (dấu hỏi)', 'vạng (dấu nặng)']),
  mkTv7('tv7-exp20-w13-6', 13, 'tâng', 'mỗi tầng cao của tòa nhà', 'tầng (dấu huyền)', ['tầng (dấu huyền)', 'tấng (dấu sắc)', 'tẩng (dấu hỏi)', 'tậng (dấu nặng)']),
  mkTv7('tv7-exp20-w13-7', 13, 'binh', 'đồ vật bằng gốm dùng cắm hoa', 'bình (dấu huyền)', ['bình (dấu huyền)', 'bính (dấu sắc)', 'bỉnh (dấu hỏi)', 'bịnh (dấu nặng)']),
  mkTv7('tv7-exp20-w13-8', 13, 'gach', 'viên đất nung đỏ dùng xây tường', 'gạch (dấu nặng)', ['gạch (dấu nặng)', 'gách (dấu sắc)', 'gệch (dấu nặng)', 'gịch (dấu nặng)']),
  mkTv7('tv7-exp20-w13-9', 13, 'kinh', 'đồ dùng đeo mắt giúp nhìn rõ hơn', 'kính (dấu sắc)', ['kính (dấu sắc)', 'kình (dấu huyền)', 'kỉnh (dấu hỏi)', 'kịnh (dấu nặng)']),
  mkTv7('tv7-exp20-w13-10', 13, 'ganh', 'đặt đôi thúng lên vai mang đi', 'gánh (dấu sắc)', ['gánh (dấu sắc)', 'gành (dấu huyền)', 'gảnh (dấu hỏi)', 'gạnh (dấu nặng)']),

  // Tuần 14
  mkTv7('tv7-exp20-w14-1', 14, 'vong', 'hình tròn khép kín', 'vòng (dấu huyền)', ['vòng (dấu huyền)', 'vóng (dấu sắc)', 'vỏng (dấu hỏi)', 'vọng (dấu nặng)']),
  mkTv7('tv7-exp20-w14-2', 14, 'công', 'lối đi lớn trước sân trường', 'cổng (dấu hỏi)', ['cổng (dấu hỏi)', 'cồng (dấu huyền)', 'cống (dấu sắc)', 'cộng (dấu nặng)']),
  mkTv7('tv7-exp20-w14-3', 14, 'tiên', 'đồng xu dùng để mua bán', 'tiền (dấu huyền)', ['tiền (dấu huyền)', 'tiến (dấu sắc)', 'tiển (dấu hỏi)', 'tiện (dấu nặng)']),
  mkTv7('tv7-exp20-w14-4', 14, 'kiêm', 'thanh bảo kiếm trong truyện cổ', 'kiếm (dấu sắc)', ['kiếm (dấu sắc)', 'kiềm (dấu huyền)', 'kiểm (dấu hỏi)', 'kiệm (dấu nặng)']),
  mkTv7('tv7-exp20-w14-5', 14, 'biêt', 'hiểu rõ điều vừa học', 'biết (dấu sắc)', ['biết (dấu sắc)', 'biệt (dấu nặng)', 'bết (dấu sắc)', 'bệt (dấu nặng)']),
  mkTv7('tv7-exp20-w14-6', 14, 'chiêu', 'tấm cói dệt trải trên giường', 'chiếu (dấu sắc)', ['chiếu (dấu sắc)', 'chiều (dấu huyền)', 'chiểu (dấu hỏi)', 'chiệu (dấu nặng)']),
  mkTv7('tv7-exp20-w14-7', 14, 'chiêu', 'buổi sau buổi trưa lúc hoàng hôn', 'chiều (dấu huyền)', ['chiều (dấu huyền)', 'chiếu (dấu sắc)', 'chiểu (dấu hỏi)', 'chiệu (dấu nặng)']),
  mkTv7('tv7-exp20-w14-8', 14, 'ngưng', 'dừng lại không làm tiếp nữa', 'ngừng (dấu huyền)', ['ngừng (dấu huyền)', 'ngứng (dấu sắc)', 'ngửng (dấu hỏi)', 'ngựng (dấu nặng)']),
  mkTv7('tv7-exp20-w14-9', 14, 'miêng', 'phần nhỏ cắt ra từ chiếc bánh', 'miếng (dấu sắc)', ['miếng (dấu sắc)', 'miềng (dấu huyền)', 'miểng (dấu hỏi)', 'miệng (dấu nặng)']),
  mkTv7('tv7-exp20-w14-10', 14, 'hông', 'màu tươi thắm của hoa đào', 'hồng (dấu huyền)', ['hồng (dấu huyền)', 'hống (dấu sắc)', 'hổng (dấu hỏi)', 'hộng (dấu nặng)']),

  // Tuần 15
  mkTv7('tv7-exp20-w15-1', 15, 'cuôn', 'cuộn len tròn mềm mại', 'cuộn (dấu nặng)', ['cuộn (dấu nặng)', 'cuốn (dấu sắc)', 'cuồn (dấu huyền)', 'cuổn (dấu hỏi)']),
  mkTv7('tv7-exp20-w15-2', 15, 'luông', 'dải đất vun cao trồng rau', 'luống (dấu sắc)', ['luống (dấu sắc)', 'luồng (dấu huyền)', 'luổng (dấu hỏi)', 'luộng (dấu nặng)']),
  mkTv7('tv7-exp20-w15-3', 15, 'nhuôm', 'tạo màu sắc mới cho tấm vải', 'nhuộm (dấu nặng)', ['nhuộm (dấu nặng)', 'nhuốm (dấu sắc)', 'nhuồm (dấu huyền)', 'nhuổm (dấu hỏi)']),
  mkTv7('tv7-exp20-w15-4', 15, 'tuôt', 'tách hạt lúa chín khỏi bông', 'tuốt (dấu sắc)', ['tuốt (dấu sắc)', 'tuột (dấu nặng)', 'tốt (dấu sắc)', 'tột (dấu nặng)']),
  mkTv7('tv7-exp20-w15-5', 15, 'thuôc', 'viên uống giúp mau khỏi ốm', 'thuốc (dấu sắc)', ['thuốc (dấu sắc)', 'thuộc (dấu nặng)', 'thúc (dấu sắc)', 'thục (dấu nặng)']),
  mkTv7('tv7-exp20-w15-6', 15, 'rươu', 'nước lên men đựng trong nậm gốm', 'rượu (dấu nặng)', ['rượu (dấu nặng)', 'rướu (dấu sắc)', 'rườu (dấu huyền)', 'rưởu (dấu hỏi)']),
  mkTv7('tv7-exp20-w15-7', 15, 'tươi', 'đổ nước mát cho cây hoa nở đẹp', 'tưới (dấu sắc)', ['tưới (dấu sắc)', 'tười (dấu huyền)', 'tưởi (dấu hỏi)', 'tượi (dấu nặng)']),
  mkTv7('tv7-exp20-w15-8', 15, 'guôc', 'đôi guốc gỗ truyền thống', 'guốc (dấu sắc)', ['guốc (dấu sắc)', 'guộc (dấu nặng)', 'gốc (dấu sắc)', 'gộc (dấu nặng)']),
  mkTv7('tv7-exp20-w15-9', 15, 'buôn', 'tâm trạng không vui', 'buồn (dấu huyền)', ['buồn (dấu huyền)', 'buốn (dấu sắc)', 'buổn (dấu hỏi)', 'buộn (dấu nặng)']),
  mkTv7('tv7-exp20-w15-10', 15, 'ngươi', 'con người thân thiện quanh ta', 'người (dấu huyền)', ['người (dấu huyền)', 'ngưới (dấu sắc)', 'ngưởi (dấu hỏi)', 'ngượi (dấu nặng)']),

  // Tuần 16
  mkTv7('tv7-exp20-w16-1', 16, 'lươt', 'đi nhẹ nhàng và nhanh trên mặt sóng', 'lướt (dấu sắc)', ['lướt (dấu sắc)', 'lượt (dấu nặng)', 'lớt (dấu sắc)', 'lợt (dấu nặng)']),
  mkTv7('tv7-exp20-w16-2', 16, 'lươc', 'đồ dùng có răng đều để chải tóc', 'lược (dấu nặng)', ['lược (dấu nặng)', 'lước (dấu sắc)', 'lượt (dấu nặng)', 'lướt (dấu sắc)']),
  mkTv7('tv7-exp20-w16-3', 16, 'hương', 'phía chỉ đường đi tới đích', 'hướng (dấu sắc)', ['hướng (dấu sắc)', 'hường (dấu huyền)', 'hưởng (dấu hỏi)', 'hượng (dấu nặng)']),
  mkTv7('tv7-exp20-w16-4', 16, 'hoa', 'bộ môn vẽ tranh mỹ thuật', 'họa (dấu nặng)', ['họa (dấu nặng)', 'hóa (dấu sắc)', 'hòa (dấu huyền)', 'hỏa (dấu hỏi)']),
  mkTv7('tv7-exp20-w16-5', 16, 'hoe', 'loài hoa nhỏ màu vàng nhạt', 'hòe (dấu huyền)', ['hòe (dấu huyền)', 'hóe (dấu sắc)', 'hỏe (dấu hỏi)', 'họe (dấu nặng)']),
  mkTv7('tv7-exp20-w16-6', 16, 'sươn', 'phần đất nghiêng bên ngọn núi', 'sườn (dấu huyền)', ['sườn (dấu huyền)', 'sướn (dấu sắc)', 'sưởn (dấu hỏi)', 'sượn (dấu nặng)']),
  mkTv7('tv7-exp20-w16-7', 16, 'ngươc', 'đi theo chiều trái lại hướng gió', 'ngược (dấu nặng)', ['ngược (dấu nặng)', 'ngước (dấu sắc)', 'ngượt (dấu nặng)', 'ngướt (dấu sắc)']),
  mkTv7('tv7-exp20-w16-8', 16, 'ngươc', 'ngẩng mắt nhìn lên bầu trời cao', 'ngước (dấu sắc)', ['ngước (dấu sắc)', 'ngược (dấu nặng)', 'ngướt (dấu sắc)', 'ngượt (dấu nặng)']),
  mkTv7('tv7-exp20-w16-9', 16, 'thương', 'tặng quà khen ngợi bạn học giỏi', 'thưởng (dấu hỏi)', ['thưởng (dấu hỏi)', 'thường (dấu huyền)', 'thướng (dấu sắc)', 'thượng (dấu nặng)']),
  mkTv7('tv7-exp20-w16-10', 16, 'bươc', 'nhấc chân tiến về phía trước', 'bước (dấu sắc)', ['bước (dấu sắc)', 'bược (dấu nặng)', 'bướt (dấu sắc)', 'bượt (dấu nặng)']),

  // Tuần 17
  mkTv7('tv7-exp20-w17-1', 17, 'ngoai', 'phía bên ngoài lớp học', 'ngoài (dấu huyền)', ['ngoài (dấu huyền)', 'ngoái (dấu sắc)', 'ngoải (dấu hỏi)', 'ngoại (dấu nặng)']),
  mkTv7('tv7-exp20-w17-2', 17, 'đoan', 'đoàn tàu chạy trên đường ray', 'đoàn (dấu huyền)', ['đoàn (dấu huyền)', 'đoán (dấu sắc)', 'đoản (dấu hỏi)', 'đoạn (dấu nặng)']),
  mkTv7('tv7-exp20-w17-3', 17, 'thoat', 'vượt ra ngoài an toàn', 'thoát (dấu sắc)', ['thoát (dấu sắc)', 'thoạt (dấu nặng)', 'thoắt (dấu sắc)', 'thoặt (dấu nặng)']),
  mkTv7('tv7-exp20-w17-4', 17, 'thoăt', 'di chuyển cực nhanh trong nháy mắt', 'thoắt (dấu sắc)', ['thoắt (dấu sắc)', 'thoặt (dấu nặng)', 'thoát (dấu sắc)', 'thoạt (dấu nặng)']),
  mkTv7('tv7-exp20-w17-5', 17, 'tuân', 'bảy ngày tạo thành một tuần lễ', 'tuần (dấu huyền)', ['tuần (dấu huyền)', 'tuấn (dấu sắc)', 'tuẩn (dấu hỏi)', 'tuận (dấu nặng)']),
  mkTv7('tv7-exp20-w17-6', 17, 'duyêt', 'xem kĩ rồi đồng ý thông qua', 'duyệt (dấu nặng)', ['duyệt (dấu nặng)', 'duyết (dấu sắc)', 'duyên (dấu huyền)', 'duyện (dấu nặng)']),
  mkTv7('tv7-exp20-w17-7', 17, 'luyên', 'chăm chỉ tập luyện hằng ngày', 'luyện (dấu nặng)', ['luyện (dấu nặng)', 'luyến (dấu sắc)', 'luyền (dấu huyền)', 'luyển (dấu hỏi)']),
  mkTv7('tv7-exp20-w17-8', 17, 'hoat', 'bộ phim hoạt hình vui nhộn', 'hoạt (dấu nặng)', ['hoạt (dấu nặng)', 'hoát (dấu sắc)', 'hoặt (dấu nặng)', 'hoắt (dấu sắc)']),
  mkTv7('tv7-exp20-w17-9', 17, 'đoan', 'suy nghĩ để đoán ra câu đố', 'đoán (dấu sắc)', ['đoán (dấu sắc)', 'đoàn (dấu huyền)', 'đoản (dấu hỏi)', 'đoạn (dấu nặng)']),
  mkTv7('tv7-exp20-w17-10', 17, 'quên', 'không nhớ ra điều gì đó', 'quên (không dấu)', ['quên (không dấu)', 'quền (dấu huyền)', 'quến (dấu sắc)', 'quện (dấu nặng)']),
];

// ============================================================================
// TV-9: MỞ RỘNG LÊN 20 CÂU/TUẦN (Tuần 8 – Tuần 17; chỉ c/k, g/gh, ng/ngh)
// ============================================================================
export const TV9_EXP20_HK1: WeeklySpellingQuestion[] = [
  // Tuần 8
  mkTv9('tv9-exp20-w8-1', 8, 'cén tằm', 'kén tằm', ['kén tằm', 'cén tằm', 'kém tằm'], RULE_CK_K),
  mkTv9('tv9-exp20-w8-2', 8, 'kăn dặn', 'căn dặn', ['căn dặn', 'kăn dặn', 'cân dặn'], RULE_CK_C),
  mkTv9('tv9-exp20-w8-3', 8, 'gế gỗ', 'ghế gỗ', ['ghế gỗ', 'gế gỗ', 'ngế gỗ'], RULE_GGH_GH),
  mkTv9('tv9-exp20-w8-4', 8, 'ghần bàn', 'gần bàn', ['gần bàn', 'ghần bàn', 'ngần bàn'], RULE_GGH_G),
  mkTv9('tv9-exp20-w8-5', 8, 'ngìn xa', 'nghìn xa', ['nghìn xa', 'ngìn xa', 'ghìn xa'], RULE_NG_NGH),
  mkTv9('tv9-exp20-w8-6', 8, 'nghọn nến', 'ngọn nến', ['ngọn nến', 'nghọn nến', 'gọn nến'], RULE_NG_NG),
  mkTv9('tv9-exp20-w8-7', 8, 'kon cò', 'con cò', ['con cò', 'kon cò', 'con kò'], RULE_CK_C),
  mkTv9('tv9-exp20-w8-8', 8, 'cín lắm', 'kín lắm', ['kín lắm', 'cín lắm', 'kìn lắm'], RULE_CK_K),
  mkTv9('tv9-exp20-w8-9', 8, 'ghọn nhà', 'gọn nhà', ['gọn nhà', 'ghọn nhà', 'ngọn nhà'], RULE_GGH_G),
  mkTv9('tv9-exp20-w8-10', 8, 'nge đàn', 'nghe đàn', ['nghe đàn', 'nge đàn', 'ghe đàn'], RULE_NG_NGH),

  // Tuần 9
  mkTv9('tv9-exp20-w9-1', 9, 'cèm bạn', 'kèm bạn', ['kèm bạn', 'cèm bạn', 'kềm bạn'], RULE_CK_K),
  mkTv9('tv9-exp20-w9-2', 9, 'kơm tấm', 'cơm tấm', ['cơm tấm', 'kơm tấm', 'côm tấm'], RULE_CK_C),
  mkTv9('tv9-exp20-w9-3', 9, 'gém gọn', 'ghém gọn', ['ghém gọn', 'gém gọn', 'ghem gọn'], RULE_GGH_GH),
  mkTv9('tv9-exp20-w9-4', 9, 'ghom lá', 'gom lá', ['gom lá', 'ghom lá', 'ngom lá'], RULE_GGH_G),
  mkTv9('tv9-exp20-w9-5', 9, 'ngỉ ngơi', 'nghỉ ngơi', ['nghỉ ngơi', 'ngỉ ngơi', 'nghỉ nghơi'], RULE_NG_NGH),
  mkTv9('tv9-exp20-w9-6', 9, 'nghồi bàn', 'ngồi bàn', ['ngồi bàn', 'nghồi bàn', 'gồi bàn'], RULE_NG_NG),
  mkTv9('tv9-exp20-w9-7', 9, 'cái kòi', 'cái còi', ['cái còi', 'cái kòi', 'kái còi'], RULE_CK_C),
  mkTv9('tv9-exp20-w9-8', 9, 'cây cim', 'cây kim', ['cây kim', 'cây cim', 'kây kim'], RULE_CK_K),
  mkTv9('tv9-exp20-w9-9', 9, 'ghợi nhớ', 'gợi nhớ', ['gợi nhớ', 'ghợi nhớ', 'ngợi nhớ'], RULE_GGH_G),
  mkTv9('tv9-exp20-w9-10', 9, 'ngệ sĩ', 'nghệ sĩ', ['nghệ sĩ', 'ngệ sĩ', 'ghệ sĩ'], RULE_NG_NGH),

  // Tuần 10
  mkTv9('tv9-exp20-w10-1', 10, 'céo co', 'kéo co', ['kéo co', 'céo co', 'kéo ko'], RULE_CK_K),
  mkTv9('tv9-exp20-w10-2', 10, 'kây cau', 'cây cau', ['cây cau', 'kây cau', 'cây kau'], RULE_CK_C),
  mkTv9('tv9-exp20-w10-3', 10, 'gì tay', 'ghì tay', ['ghì tay', 'gì tay', 'nghì tay'], RULE_GGH_GH),
  mkTv9('tv9-exp20-w10-4', 10, 'ghấu nâu', 'gấu nâu', ['gấu nâu', 'ghấu nâu', 'ngấu nâu'], RULE_GGH_G),
  mkTv9('tv9-exp20-w10-5', 10, 'ngĩ ngợi', 'nghĩ ngợi', ['nghĩ ngợi', 'ngĩ ngợi', 'nghĩ nghợi'], RULE_NG_NGH),
  mkTv9('tv9-exp20-w10-6', 10, 'nghửi mùi thơm', 'ngửi mùi thơm', ['ngửi mùi thơm', 'nghửi mùi thơm', 'gửi mùi thơm'], RULE_NG_NG),
  mkTv9('tv9-exp20-w10-7', 10, 'kây cầu', 'cây cầu', ['cây cầu', 'kây cầu', 'cây kầu'], RULE_CK_C),
  mkTv9('tv9-exp20-w10-8', 10, 'cêu gọi', 'kêu gọi', ['kêu gọi', 'cêu gọi', 'kêu ghọi'], RULE_CK_K),
  mkTv9('tv9-exp20-w10-9', 10, 'ghửi quà', 'gửi quà', ['gửi quà', 'ghửi quà', 'ngửi quà'], RULE_GGH_G),
  mkTv9('tv9-exp20-w10-10', 10, 'kừu non', 'cừu non', ['cừu non', 'kừu non', 'cừu ngon'], RULE_CK_C),

  // Tuần 11
  mkTv9('tv9-exp20-w11-1', 11, 'kắt tóc', 'cắt tóc', ['cắt tóc', 'kắt tóc', 'cắt tók'], RULE_CK_C),
  mkTv9('tv9-exp20-w11-2', 11, 'cẻ vở', 'kẻ vở', ['kẻ vở', 'cẻ vở', 'kẻ vỡ'], RULE_CK_K),
  mkTv9('tv9-exp20-w11-3', 11, 'gế nhỏ', 'ghế nhỏ', ['ghế nhỏ', 'gế nhỏ', 'nghế nhỏ'], RULE_GGH_GH),
  mkTv9('tv9-exp20-w11-4', 11, 'ghóc sân', 'góc sân', ['góc sân', 'ghóc sân', 'ngóc sân'], RULE_GGH_G),
  mkTv9('tv9-exp20-w11-5', 11, 'ngỉ mát', 'nghỉ mát', ['nghỉ mát', 'ngỉ mát', 'ghỉ mát'], RULE_NG_NGH),
  mkTv9('tv9-exp20-w11-6', 11, 'nghọt ngào', 'ngọt ngào', ['ngọt ngào', 'nghọt ngào', 'ngọt nghào'], RULE_NG_NG),
  mkTv9('tv9-exp20-w11-7', 11, 'kục đất', 'cục đất', ['cục đất', 'kục đất', 'cụt đất'], RULE_CK_C),
  mkTv9('tv9-exp20-w11-8', 11, 'kốc sứ', 'cốc sứ', ['cốc sứ', 'kốc sứ', 'cóc sứ'], RULE_CK_C),
  mkTv9('tv9-exp20-w11-9', 11, 'ghấc đỏ', 'gấc đỏ', ['gấc đỏ', 'ghấc đỏ', 'ngấc đỏ'], RULE_GGH_G),
  mkTv9('tv9-exp20-w11-10', 11, 'nghắt cỏ', 'ngắt cỏ', ['ngắt cỏ', 'nghắt cỏ', 'ngắt kỏ'], RULE_NG_NG),

  // Tuần 12
  mkTv9('tv9-exp20-w12-1', 12, 'cết quả', 'kết quả', ['kết quả', 'cết quả', 'kết cuả'], RULE_CK_K),
  mkTv9('tv9-exp20-w12-2', 12, 'kặp táp', 'cặp táp', ['cặp táp', 'kặp táp', 'cấp táp'], RULE_CK_C),
  mkTv9('tv9-exp20-w12-3', 12, 'gế sắt', 'ghế sắt', ['ghế sắt', 'gế sắt', 'ngế sắt'], RULE_GGH_GH),
  mkTv9('tv9-exp20-w12-4', 12, 'ghặp mặt', 'gặp mặt', ['gặp mặt', 'ghặp mặt', 'ngặp mặt'], RULE_GGH_G),
  mkTv9('tv9-exp20-w12-5', 12, 'ngỉ tết', 'nghỉ tết', ['nghỉ tết', 'ngỉ tết', 'ghỉ tết'], RULE_NG_NGH),
  mkTv9('tv9-exp20-w12-6', 12, 'nghập mặt', 'ngập mặt', ['ngập mặt', 'nghập mặt', 'gập mặt'], RULE_NG_NG),
  mkTv9('tv9-exp20-w12-7', 12, 'chim kút', 'chim cút', ['chim cút', 'chim kút', 'chim cắt'], RULE_CK_C),
  mkTv9('tv9-exp20-w12-8', 12, 'cét sắt', 'két sắt', ['két sắt', 'cét sắt', 'kết sắt'], RULE_CK_K),
  mkTv9('tv9-exp20-w12-9', 12, 'ghóp mặt', 'góp mặt', ['góp mặt', 'ghóp mặt', 'ngóp mặt'], RULE_GGH_G),
  mkTv9('tv9-exp20-w12-10', 12, 'kột nhà', 'cột nhà', ['cột nhà', 'kột nhà', 'cọt nhà'], RULE_CK_C),

  // Tuần 13
  mkTv9('tv9-exp20-w13-1', 13, 'cẹp giấy', 'kẹp giấy', ['kẹp giấy', 'cẹp giấy', 'kệp giấy'], RULE_CK_K),
  mkTv9('tv9-exp20-w13-2', 13, 'kúp vàng', 'cúp vàng', ['cúp vàng', 'kúp vàng', 'cụp vàng'], RULE_CK_C),
  mkTv9('tv9-exp20-w13-3', 13, 'gép hình', 'ghép hình', ['ghép hình', 'gép hình', 'nghép hình'], RULE_GGH_GH),
  mkTv9('tv9-exp20-w13-4', 13, 'ghạch men', 'gạch men', ['gạch men', 'ghạch men', 'ngạch men'], RULE_GGH_G),
  mkTv9('tv9-exp20-w13-5', 13, 'ngề dạy', 'nghề dạy', ['nghề dạy', 'ngề dạy', 'ghề dạy'], RULE_NG_NGH),
  mkTv9('tv9-exp20-w13-6', 13, 'nghành học', 'ngành học', ['ngành học', 'nghành học', 'gành học'], RULE_NG_NG),
  mkTv9('tv9-exp20-w13-7', 13, 'cênh đào', 'kênh đào', ['kênh đào', 'cênh đào', 'kính đào'], RULE_CK_K),
  mkTv9('tv9-exp20-w13-8', 13, 'cính thầy', 'kính thầy', ['kính thầy', 'cính thầy', 'kênh thầy'], RULE_CK_K),
  mkTv9('tv9-exp20-w13-9', 13, 'ghắng sức', 'gắng sức', ['gắng sức', 'ghắng sức', 'ngắng sức'], RULE_GGH_G),
  mkTv9('tv9-exp20-w13-10', 13, 'kánh sen', 'cánh sen', ['cánh sen', 'kánh sen', 'cành sen'], RULE_CK_C),

  // Tuần 14
  mkTv9('tv9-exp20-w14-1', 14, 'ciến vàng', 'kiến vàng', ['kiến vàng', 'ciến vàng', 'kiếm vàng'], RULE_CK_K),
  mkTv9('tv9-exp20-w14-2', 14, 'kổng sắt', 'cổng sắt', ['cổng sắt', 'kổng sắt', 'còng sắt'], RULE_CK_C),
  mkTv9('tv9-exp20-w14-3', 14, 'gi chép', 'ghi chép', ['ghi chép', 'gi chép', 'nghi chép'], RULE_GGH_GH),
  mkTv9('tv9-exp20-w14-4', 14, 'ghồng mình', 'gồng mình', ['gồng mình', 'ghồng mình', 'ngồng mình'], RULE_GGH_G),
  mkTv9('tv9-exp20-w14-5', 14, 'ngiêng ngả', 'nghiêng ngả', ['nghiêng ngả', 'ngiêng ngả', 'ghiêng ngả'], RULE_NG_NGH),
  mkTv9('tv9-exp20-w14-6', 14, 'nghóng trông', 'ngóng trông', ['ngóng trông', 'nghóng trông', 'góng trông'], RULE_NG_NG),
  mkTv9('tv9-exp20-w14-7', 14, 'ciếm báu', 'kiếm báu', ['kiếm báu', 'ciếm báu', 'kiến báu'], RULE_CK_K),
  mkTv9('tv9-exp20-w14-8', 14, 'kông viên', 'công viên', ['công viên', 'kông viên', 'còng viên'], RULE_CK_C),
  mkTv9('tv9-exp20-w14-9', 14, 'ghió lộng', 'gió lộng', ['gió lộng', 'ghió lộng', 'gó lộng'], RULE_GGH_G),
  mkTv9('tv9-exp20-w14-10', 14, 'ngiêm túc', 'nghiêm túc', ['nghiêm túc', 'ngiêm túc', 'ghiêm túc'], RULE_NG_NGH),

  // Tuần 15
  mkTv9('tv9-exp20-w15-1', 15, 'kuộn chỉ', 'cuộn chỉ', ['cuộn chỉ', 'kuộn chỉ', 'cuốn chỉ'], RULE_CK_C),
  mkTv9('tv9-exp20-w15-2', 15, 'ciên nhẫn', 'kiên nhẫn', ['kiên nhẫn', 'ciên nhẫn', 'kiêm nhẫn'], RULE_CK_K),
  mkTv9('tv9-exp20-w15-3', 15, 'gế mây', 'ghế mây', ['ghế mây', 'gế mây', 'nghế mây'], RULE_GGH_GH),
  mkTv9('tv9-exp20-w15-4', 15, 'ghuốc mộc', 'guốc mộc', ['guốc mộc', 'ghuốc mộc', 'nguốc mộc'], RULE_GGH_G),
  mkTv9('tv9-exp20-w15-5', 15, 'ngiền ngẫm', 'nghiền ngẫm', ['nghiền ngẫm', 'ngiền ngẫm', 'ghiền ngẫm'], RULE_NG_NGH),
  mkTv9('tv9-exp20-w15-6', 15, 'nghười thân', 'người thân', ['người thân', 'nghười thân', 'gười thân'], RULE_NG_NG),
  mkTv9('tv9-exp20-w15-7', 15, 'kuối năm', 'cuối năm', ['cuối năm', 'kuối năm', 'cưới năm'], RULE_CK_C),
  mkTv9('tv9-exp20-w15-8', 15, 'kười tươi', 'cười tươi', ['cười tươi', 'kười tươi', 'cuối tươi'], RULE_CK_C),
  mkTv9('tv9-exp20-w15-9', 15, 'ghửi lời', 'gửi lời', ['gửi lời', 'ghửi lời', 'ngửi lời'], RULE_GGH_G),
  mkTv9('tv9-exp20-w15-10', 15, 'nghuồn suối', 'nguồn suối', ['nguồn suối', 'nghuồn suối', 'guồn suối'], RULE_NG_NG),

  // Tuần 16
  mkTv9('tv9-exp20-w16-1', 16, 'kước vận', 'cước vận', ['cước vận', 'kước vận', 'cược vận'], RULE_CK_C),
  mkTv9('tv9-exp20-w16-2', 16, 'cể lại', 'kể lại', ['kể lại', 'cể lại', 'kế lại'], RULE_CK_K),
  mkTv9('tv9-exp20-w16-3', 16, 'gé thăm', 'ghé thăm', ['ghé thăm', 'gé thăm', 'nghé thăm'], RULE_GGH_GH),
  mkTv9('tv9-exp20-w16-4', 16, 'ghươm báu', 'gươm báu', ['gươm báu', 'ghươm báu', 'ngươm báu'], RULE_GGH_G),
  mkTv9('tv9-exp20-w16-5', 16, 'ngề vườn', 'nghề vườn', ['nghề vườn', 'ngề vườn', 'ghề vườn'], RULE_NG_NGH),
  mkTv9('tv9-exp20-w16-6', 16, 'nghược chiều', 'ngược chiều', ['ngược chiều', 'nghược chiều', 'gược chiều'], RULE_NG_NG),
  mkTv9('tv9-exp20-w16-7', 16, 'kánh hoa', 'cánh hoa', ['cánh hoa', 'kánh hoa', 'cành hoa'], RULE_CK_C),
  mkTv9('tv9-exp20-w16-8', 16, 'ghương sáng', 'gương sáng', ['gương sáng', 'ghương sáng', 'ngương sáng'], RULE_GGH_G),
  mkTv9('tv9-exp20-w16-9', 16, 'nghước mắt', 'ngước mắt', ['ngước mắt', 'nghước mắt', 'gước mắt'], RULE_NG_NG),
  mkTv9('tv9-exp20-w16-10', 16, 'kười khỏe', 'cười khỏe', ['cười khỏe', 'kười khỏe', 'cười khòe'], RULE_CK_C),

  // Tuần 17
  mkTv9('tv9-exp20-w17-1', 17, 'cết nạp', 'kết nạp', ['kết nạp', 'cết nạp', 'két nạp'], RULE_CK_K),
  mkTv9('tv9-exp20-w17-2', 17, 'kả đoàn', 'cả đoàn', ['cả đoàn', 'kả đoàn', 'cả đoài'], RULE_CK_C),
  mkTv9('tv9-exp20-w17-3', 17, 'gi nhớ', 'ghi nhớ', ['ghi nhớ', 'gi nhớ', 'nghi nhớ'], RULE_GGH_GH),
  mkTv9('tv9-exp20-w17-4', 17, 'ghọn nhẹ', 'gọn nhẹ', ['gọn nhẹ', 'ghọn nhẹ', 'ngọn nhẹ'], RULE_GGH_G),
  mkTv9('tv9-exp20-w17-5', 17, 'ngỉ xuân', 'nghỉ xuân', ['nghỉ xuân', 'ngỉ xuân', 'ghỉ xuân'], RULE_NG_NGH),
  mkTv9('tv9-exp20-w17-6', 17, 'nghười bạn', 'người bạn', ['người bạn', 'nghười bạn', 'gười bạn'], RULE_NG_NG),
  mkTv9('tv9-exp20-w17-7', 17, 'nghoài sân', 'ngoài sân', ['ngoài sân', 'nghoài sân', 'goài sân'], RULE_NG_NG),
  mkTv9('tv9-exp20-w17-8', 17, 'ciến thiết', 'kiến thiết', ['kiến thiết', 'ciến thiết', 'kiếm thiết'], RULE_CK_K),
  mkTv9('tv9-exp20-w17-9', 17, 'ghặp gỡ', 'gặp gỡ', ['gặp gỡ', 'ghặp gỡ', 'gặp ghỡ'], RULE_GGH_G),
  mkTv9('tv9-exp20-w17-10', 17, 'kâu chuyện', 'câu chuyện', ['câu chuyện', 'kâu chuyện', 'câu chuyến'], RULE_CK_C),
];
