/**
 * Ngân hàng câu hỏi bổ sung chuẩn hóa 10 câu/tuần – MỨC 2: THÔNG HIỂU (Tuần 1 – Tuần 17)
 * Tiếng Việt lớp 1 – Học kì I (Kết nối tri thức với cuộc sống, theo tài liệu Toan TV khoi 1.pdf).
 *
 * Bảo toàn 100% câu hỏi hợp lệ hiện có trong `questionsVnHk1WeeklyTH.ts` và bổ sung đúng phần thiếu:
 * - tv-4 (Ghép Vần Thần Kỳ): Tuần 2–17 đủ tròn 10 câu/tuần (Tuần 1 khóa).
 * - tv-5 (Tìm Vần Phù Hợp): Tuần 6–17 đủ tròn 10 câu/tuần (Tuần 1–5 khóa; gợi ý không lộ đáp án).
 * - tv-6 (Chọn Tiếng Có Vần Đã Học): Tuần 6–17 đủ tròn 10 câu/tuần (Tuần 1–5 khóa; vần chữ thường).
 * - tv-7 (Thử Tài Dấu Thanh): Tuần 1 và Tuần 3–17 đủ tròn 10 câu/tuần (Tuần 2 giữ 6 câu thực tế do giới hạn 2 dấu thanh huyền/sắc trên 5 chữ a, b, c, e, ê).
 * - tv-9 (Bắt Lỗi Chính Tả): Tuần 4–17 đủ tròn 10 câu/tuần (Tuần 1–3 khóa; gợi ý chỉ nêu quy tắc c/k, g/gh, ng/ngh).
 */

import type {
  WeeklyGhepVanQuestion,
  WeeklyFindRhymeQuestion,
  WeeklyRhymeChoiceQuestion,
  WeeklyToneQuestion,
  WeeklySpellingQuestion,
} from './questionsVnHk1WeeklyTH';

const TONE_W2 = [
  { name: 'ngang', symbol: '' },
  { name: 'huyền', symbol: '`' },
  { name: 'sắc', symbol: '´' },
];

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

const TONE_NGA = [
  { name: 'ngang', symbol: '' },
  { name: 'sắc', symbol: '´' },
  { name: 'hỏi', symbol: '?' },
  { name: 'ngã', symbol: '~' },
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
  options: string[],
  hint: string
): WeeklyRhymeChoiceQuestion {
  return {
    id,
    week,
    targetRhyme,
    prompt: `Tiếng nào dưới đây có chứa vần “${targetRhyme}”?`,
    options,
    correctAnswer,
    hint,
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
    correctAnswer,
    options,
    prompt: `Thêm dấu thanh vào tiếng “${baseWord}” để được tiếng chỉ ${targetMeaning}.`,
    hint: `Con hãy thử ghép từng dấu thanh vào tiếng “${baseWord}” rồi đọc nhẩm xem tiếng nào đúng nhé!`,
  };
}

const RULE_CK = 'Viết c trước a, ă, â, o, ô, ơ, u, ư. Viết k trước e, ê, i.';
const RULE_GGH = 'Viết g trước a, ă, â, o, ô, ơ, u, ư. Viết gh trước e, ê, i.';
const RULE_NGNGH = 'Viết ng trước a, ă, â, o, ô, ơ, u, ư. Viết ngh trước e, ê, i.';

function mkTv9(
  id: string,
  week: number,
  correctWord: string,
  wrongWord: string,
  rule: string
): WeeklySpellingQuestion {
  return {
    id,
    week,
    wrongWord,
    correctWord,
    options: [correctWord, wrongWord],
    prompt: 'Từ nào dưới đây viết đúng chính tả?',
    hint: rule,
    ruleExplanation: rule,
  };
}

// ============================================================================
// TV-4 BỔ SUNG: GHÉP VẦN THẦN KỲ (Tuần 2–17: đủ tròn 10 câu/tuần)
// ============================================================================
export const TV4_STD_EXTRA_HK1: WeeklyGhepVanQuestion[] = [
  // Tuần 2 (+2 -> 10 câu)
  mkTv4('tv4-w2-9', 2, 'c', 'a', 'ngang', 'ca', 'chiếc ca uống nước', '🥤', ['c', 'b'], ['a', 'e', 'ê'], TONE_W2),
  mkTv4('tv4-w2-10', 2, 'b', 'e', 'ngang', 'be', 'tiếng con dê kêu be be', '🐐', ['b', 'c'], ['e', 'ê', 'a'], TONE_W2),

  // Tuần 3 (+2 -> 10 câu)
  mkTv4('tv4-w3-9', 3, 'd', 'ê', 'sắc', 'dế', 'chú dế mèn gáy đêm', '🦗', ['d', 'đ', 'b', 'c'], ['ê', 'e', 'o', 'ô'], TONE_BASIC),
  mkTv4('tv4-w3-10', 3, 'b', 'ơ', 'ngang', 'bơ', 'quả bơ xanh béo ngậy', '🥑', ['b', 'c', 'd', 'đ'], ['ơ', 'o', 'ô', 'a'], TONE_BASIC),

  // Tuần 4 (+5 -> 10 câu)
  mkTv4('tv4-w4-6', 4, 'k', 'e', 'hỏi', 'kẻ', 'vẽ đường thẳng bằng thước', '📏', ['k', 'c', 'h', 'l'], ['e', 'ê', 'i', 'a'], TONE_BASIC),
  mkTv4('tv4-w4-7', 4, 'l', 'ê', 'ngang', 'lê', 'quả lê ngọt mát', '🍐', ['l', 'h', 'k', 'd'], ['ê', 'e', 'i', 'u'], TONE_BASIC),
  mkTv4('tv4-w4-8', 4, 'h', 'ô', 'huyền', 'hồ', 'mặt hồ nước trong xanh', '🌊', ['h', 'l', 'ch', 'kh'], ['ô', 'o', 'ơ', 'u'], TONE_BASIC),
  mkTv4('tv4-w4-9', 4, 'c', 'u', 'hỏi', 'củ', 'củ khoai, củ cải', '🥕', ['c', 'k', 'h', 'l'], ['u', 'ư', 'o', 'ô'], TONE_BASIC),
  mkTv4('tv4-w4-10', 4, 'ch', 'i', 'nặng', 'chị', 'người chị gái yêu quý', '👧', ['ch', 'kh', 'c', 'h'], ['i', 'ê', 'u', 'ư'], TONE_NANG),

  // Tuần 5 (+5 -> 10 câu)
  mkTv4('tv4-w5-6', 5, 'm', 'u', 'ngã', 'mũ', 'chiếc mũ đội che nắng', '🧢', ['m', 'n', 'b', 'g'], ['u', 'ư', 'o', 'ô'], TONE_NGA),
  mkTv4('tv4-w5-7', 5, 'nh', 'a', 'huyền', 'nhà', 'ngôi nhà ấm áp của bé', '🏠', ['nh', 'ng', 'm', 'n'], ['a', 'o', 'ô', 'e'], TONE_BASIC),
  mkTv4('tv4-w5-8', 5, 'g', 'ô', 'ngã', 'gỗ', 'khúc gỗ đóng bàn ghế', '🪵', ['g', 'gh', 'ng', 'd'], ['ô', 'o', 'ơ', 'u'], TONE_NGA),
  mkTv4('tv4-w5-9', 5, 'ngh', 'ê', 'nặng', 'nghệ', 'củ nghệ vàng tươi', '🫚', ['ngh', 'ng', 'gh', 'nh'], ['ê', 'e', 'i', 'ơ'], TONE_NANG),
  mkTv4('tv4-w5-10', 5, 'gi', 'o', 'hỏi', 'giỏ', 'chiếc giỏ đựng hoa quả', '🧺', ['gi', 'g', 'd', 'đ'], ['o', 'ô', 'ơ', 'a'], TONE_BASIC),

  // Tuần 6 (+7 -> 10 câu)
  mkTv4('tv4-w6-4', 6, 'm', 'ưa', 'ngang', 'mưa', 'những hạt mưa rơi từ trời', '🌧️', ['m', 'n', 'r', 'd'], ['ưa', 'ua', 'ia', 'ư'], TONE_BASIC),
  mkTv4('tv4-w6-5', 6, 'c', 'ua', 'ngang', 'cua', 'con cua có hai chiếc càng', '🦀', ['c', 'k', 'r', 't'], ['ua', 'ưa', 'ia', 'u'], TONE_BASIC),
  mkTv4('tv4-w6-6', 6, 'l', 'ua', 'sắc', 'lúa', 'cây lúa chín vàng trên đồng', '🌾', ['l', 'r', 'm', 'd'], ['ua', 'ưa', 'ia', 'u'], TONE_BASIC),
  mkTv4('tv4-w6-7', 6, 'th', 'ia', 'huyền', 'thìa', 'chiếc thìa xúc cơm', '🥄', ['th', 'tr', 't', 'ch'], ['ia', 'ua', 'ưa', 'i'], TONE_BASIC),
  mkTv4('tv4-w6-8', 6, 's', 'ưa', 'ngã', 'sữa', 'ly sữa thơm bổ dưỡng', '🥛', ['s', 'r', 't', 'm'], ['ưa', 'ua', 'ia', 'ư'], TONE_NGA),
  mkTv4('tv4-w6-9', 6, 'th', 'o', 'hỏi', 'thỏ', 'chú thỏ trắng tai dài', '🐰', ['th', 'tr', 't', 's'], ['o', 'ô', 'ơ', 'a'], TONE_BASIC),
  mkTv4('tv4-w6-10', 6, 'ng', 'ưa', 'nặng', 'ngựa', 'chú ngựa chạy phi nước đại', '🐎', ['ng', 'ngh', 'nh', 'g'], ['ưa', 'ua', 'ia', 'ư'], TONE_NANG),

  // Tuần 7 (+7 -> 10 câu)
  mkTv4('tv4-w7-4', 7, 'x', 'e', 'ngang', 'xe', 'chiếc xe lăn bánh trên đường', '🚗', ['x', 's', 'v', 'ph'], ['e', 'ê', 'a', 'o'], TONE_BASIC),
  mkTv4('tv4-w7-5', 7, 'qu', 'a', 'huyền', 'quà', 'hộp quà sinh nhật xinh xắn', '🎁', ['qu', 'ph', 'v', 'x'], ['a', 'e', 'ê', 'o'], TONE_BASIC),
  mkTv4('tv4-w7-6', 7, 'ph', 'ô', 'sắc', 'phố', 'con phố đông vui nhộn nhịp', '🏙️', ['ph', 'th', 'v', 'qu'], ['ô', 'o', 'ơ', 'u'], TONE_BASIC),
  mkTv4('tv4-w7-7', 7, 'qu', 'ê', 'ngang', 'quê', 'quê hương thân yêu của bé', '🏡', ['qu', 'k', 'ph', 'v'], ['ê', 'e', 'a', 'o'], TONE_BASIC),
  mkTv4('tv4-w7-8', 7, 'x', 'ô', 'ngang', 'xô', 'chiếc xô đựng nước sạch', '🪣', ['x', 's', 'v', 't'], ['ô', 'o', 'ơ', 'u'], TONE_BASIC),
  mkTv4('tv4-w7-9', 7, 'v', 'o', 'hỏi', 'vỏ', 'vỏ sò biển sáng lấp lánh', '🐚', ['v', 'ph', 'x', 'r'], ['o', 'ô', 'ơ', 'a'], TONE_BASIC),
  mkTv4('tv4-w7-10', 7, 'c', 'ưa', 'hỏi', 'cửa', 'cánh cửa lớp học rộng mở', '🚪', ['c', 'k', 't', 'v'], ['ưa', 'ua', 'ia', 'ư'], TONE_BASIC),

  // Tuần 8 (+7 -> 10 câu)
  mkTv4('tv4-w8-4', 8, 'r', 'ăn', 'sắc', 'rắn', 'chú rắn trườn trong bụi cỏ', '🐍', ['r', 's', 'x', 'tr'], ['ăn', 'an', 'ân', 'on'], TONE_BASIC),
  mkTv4('tv4-w8-5', 8, 'nh', 'ên', 'nặng', 'nhện', 'chú nhện giăng tơ khéo léo', '🕷️', ['nh', 'ng', 'n', 'm'], ['ên', 'en', 'in', 'ân'], TONE_NANG),
  mkTv4('tv4-w8-6', 8, 's', 'ân', 'ngang', 'sân', 'sân trường rộng để bé vui chơi', '🏟️', ['s', 'x', 't', 'th'], ['ân', 'an', 'ăn', 'ơn'], TONE_BASIC),
  mkTv4('tv4-w8-7', 8, 'n', 'on', 'sắc', 'nón', 'chiếc nón lá che nắng mưa', '👒', ['n', 'l', 'm', 'nh'], ['on', 'ôn', 'ơn', 'an'], TONE_BASIC),
  mkTv4('tv4-w8-8', 8, 'b', 'un', 'sắc', 'bún', 'bát bún ngon mẹ nấu', '🍜', ['b', 'p', 'd', 'đ'], ['un', 'in', 'ôn', 'ân'], TONE_BASIC),
  mkTv4('tv4-w8-9', 8, 'n', 'âm', 'sắc', 'nấm', 'cây nấm tròn mọc sau mưa', '🍄', ['n', 'm', 'l', 'nh'], ['âm', 'am', 'ăm', 'ân'], TONE_BASIC),
  mkTv4('tv4-w8-10', 8, 'ch', 'in', 'sắc', 'chín', 'trái cây chín ngọt thơm', '🍑', ['ch', 'tr', 'th', 'kh'], ['in', 'en', 'ên', 'un'], TONE_BASIC),

  // Tuần 9 (+7 -> 10 câu)
  mkTv4('tv4-w9-4', 9, 'k', 'em', 'ngang', 'kem', 'que kem mát lạnh mùa hè', '🍦', ['k', 'c', 'kh', 'h'], ['em', 'êm', 'im', 'om'], TONE_BASIC),
  mkTv4('tv4-w9-5', 9, 'c', 'ơm', 'ngang', 'cơm', 'bát cơm trắng dẻo thơm', '🍚', ['c', 'k', 't', 'ch'], ['ơm', 'om', 'ôm', 'em'], TONE_BASIC),
  mkTv4('tv4-w9-6', 9, 'v', 'oi', 'ngang', 'voi', 'chú voi to có chiếc vòi dài', '🐘', ['v', 'r', 'd', 'b'], ['oi', 'ôi', 'ơi', 'ai'], TONE_BASIC),
  mkTv4('tv4-w9-7', 9, 'n', 'ôi', 'huyền', 'nồi', 'chiếc nồi nấu canh trên bếp', '🍲', ['n', 'l', 'm', 'nh'], ['ôi', 'oi', 'ơi', 'ôm'], TONE_BASIC),
  mkTv4('tv4-w9-8', 9, 'm', 'ai', 'ngang', 'mai', 'hoa mai nở vàng ngày xuân', '🌼', ['m', 'n', 'b', 'l'], ['ai', 'ay', 'ây', 'oi'], TONE_BASIC),
  mkTv4('tv4-w9-9', 9, 'đ', 'êm', 'ngang', 'đêm', 'màn đêm lung linh ánh sao', '🌙', ['đ', 'd', 't', 'b'], ['êm', 'em', 'im', 'ôm'], TONE_BASIC),
  mkTv4('tv4-w9-10', 9, 'tr', 'ơi', 'huyền', 'trời', 'bầu trời xanh có mây trắng', '🌤️', ['tr', 'ch', 'th', 'r'], ['ơi', 'ôi', 'oi', 'ơm'], TONE_BASIC),

  // Tuần 10 (+7 -> 10 câu)
  mkTv4('tv4-w10-4', 10, 'n', 'ui', 'sắc', 'núi', 'ngọn núi cao chạm mây trắng', '⛰️', ['n', 'l', 'm', 'nh'], ['ui', 'ưi', 'ao', 'âu'], TONE_BASIC),
  mkTv4('tv4-w10-5', 10, 's', 'ao', 'ngang', 'sao', 'ngôi sao lấp lánh trên trời', '⭐', ['s', 'x', 'ch', 'tr'], ['ao', 'eo', 'au', 'âu'], TONE_BASIC),
  mkTv4('tv4-w10-6', 10, 'tr', 'âu', 'ngang', 'trâu', 'con trâu chăm chỉ cày ruộng', '🐃', ['tr', 'ch', 'th', 'r'], ['âu', 'au', 'ao', 'êu'], TONE_BASIC),
  mkTv4('tv4-w10-7', 10, 'c', 'ưu', 'huyền', 'cừu', 'chú cừu có bộ lông trắng xốp', '🐑', ['c', 'k', 'g', 't'], ['ưu', 'iu', 'ưi', 'ui'], TONE_BASIC),
  mkTv4('tv4-w10-8', 10, 'r', 'au', 'ngang', 'rau', 'bó rau xanh tươi ngon', '🥬', ['r', 'd', 's', 'l'], ['au', 'ao', 'âu', 'iu'], TONE_BASIC),
  mkTv4('tv4-w10-9', 10, 'th', 'êu', 'ngang', 'thêu', 'bà khéo tay thêu bông hoa', '🧵', ['th', 'tr', 't', 'ch'], ['êu', 'eo', 'âu', 'iu'], TONE_BASIC),
  mkTv4('tv4-w10-10', 10, 'g', 'ưi', 'hỏi', 'gửi', 'gửi lá thư thăm ông bà', '✉️', ['g', 'gh', 'ng', 'c'], ['ưi', 'ui', 'ưu', 'iu'], TONE_BASIC),

  // Tuần 11 (+7 -> 10 câu)
  mkTv4('tv4-w11-4', 11, 'b', 'ac', 'sắc', 'bác', 'bác sĩ khám bệnh cho bé', '🧑‍⚕️', ['b', 'p', 'd', 'đ'], ['ac', 'ăc', 'âc', 'at'], TONE_BASIC),
  mkTv4('tv4-w11-5', 11, 'c', 'ôc', 'sắc', 'cốc', 'chiếc cốc thủy tinh trong suốt', '🥤', ['c', 'k', 'g', 't'], ['ôc', 'oc', 'uc', 'ưc'], TONE_BASIC),
  mkTv4('tv4-w11-6', 11, 'c', 'uc', 'sắc', 'cúc', 'bông hoa cúc vàng rực rỡ', '🌼', ['c', 'k', 't', 'ch'], ['uc', 'ưc', 'ôc', 'oc'], TONE_BASIC),
  mkTv4('tv4-w11-7', 11, 'm', 'ưc', 'nặng', 'mực', 'lọ mực tím viết chữ đẹp', '🦑', ['m', 'n', 'b', 'l'], ['ưc', 'uc', 'ăc', 'âc'], TONE_NANG),
  mkTv4('tv4-w11-8', 11, 'm', 'ăt', 'sắc', 'mắt', 'đôi mắt sáng long lanh', '👀', ['m', 'n', 'b', 'c'], ['ăt', 'at', 'ât', 'ăc'], TONE_BASIC),
  mkTv4('tv4-w11-9', 11, '', 'ơt', 'sắc', 'ớt', 'quả ớt đỏ có vị cay', '🌶️', ['c', 't', 'm'], ['ơt', 'ot', 'ôt', 'at'], TONE_BASIC),
  mkTv4('tv4-w11-10', 11, 'ng', 'ot', 'nặng', 'ngọt', 'quả chín có vị ngọt thơm', '🍯', ['ng', 'ngh', 'nh', 'g'], ['ot', 'ôt', 'ơt', 'oc'], TONE_NANG),

  // Tuần 12 (+7 -> 10 câu)
  mkTv4('tv4-w12-4', 12, 't', 'êt', 'sắc', 'tết', 'ngày tết sum vầy đầm ấm', '🧧', ['t', 'tr', 'th', 'đ'], ['êt', 'et', 'it', 'ôt'], TONE_BASIC),
  mkTv4('tv4-w12-5', 12, 'h', 'ôp', 'nặng', 'hộp', 'hộp bút gọn gàng trên bàn', '📦', ['h', 'k', 'kh', 'l'], ['ôp', 'op', 'ơp', 'ap'], TONE_NANG),
  mkTv4('tv4-w12-6', 12, 'v', 'et', 'nặng', 'vẹt', 'chú vẹt xanh biết bắt chước nói', '🦜', ['v', 'r', 'd', 'b'], ['et', 'êt', 'it', 'ut'], TONE_NANG),
  mkTv4('tv4-w12-7', 12, 'm', 'ưt', 'sắc', 'mứt', 'đĩa mứt ngọt ngày tết', '🍬', ['m', 'n', 'b', 'l'], ['ưt', 'ut', 'it', 'ơt'], TONE_BASIC),
  mkTv4('tv4-w12-8', 12, 'đ', 'ap', 'nặng', 'đạp', 'bé tập đi xe đạp ngoài sân', '🚲', ['đ', 'd', 't', 'b'], ['ap', 'ăp', 'âp', 'op'], TONE_NANG),
  mkTv4('tv4-w12-9', 12, 't', 'âp', 'nặng', 'tập', 'quyển vở tập viết sạch đẹp', '📓', ['t', 'tr', 'th', 'đ'], ['âp', 'ăp', 'ap', 'ơp'], TONE_NANG),
  mkTv4('tv4-w12-10', 12, 'l', 'ơp', 'sắc', 'lớp', 'lớp học thân yêu của em', '🏫', ['l', 'n', 't', 'h'], ['ơp', 'ôp', 'op', 'âp'], TONE_BASIC),

  // Tuần 13 (+7 -> 10 câu)
  mkTv4('tv4-w13-4', 13, 'd', 'ep', 'sắc', 'dép', 'đôi dép gọn gàng trước cửa', '🩴', ['d', 'đ', 'b', 'gi'], ['ep', 'êp', 'ip', 'up'], TONE_BASIC),
  mkTv4('tv4-w13-5', 13, 'b', 'êp', 'sắc', 'bếp', 'gian bếp ấm cúng của mẹ', '🍳', ['b', 'p', 'd', 'đ'], ['êp', 'ep', 'ip', 'up'], TONE_BASIC),
  mkTv4('tv4-w13-6', 13, 'b', 'up', 'sắc', 'búp', 'búp hoa hồng hé nở buổi sớm', '🌷', ['b', 'p', 'c', 't'], ['up', 'ep', 'êp', 'ip'], TONE_BASIC),
  mkTv4('tv4-w13-7', 13, '', 'êch', 'sắc', 'ếch', 'chú ếch xanh ngồi trên lá sen', '🐸', ['ch', 's', 'b'], ['êch', 'ach', 'ich', 'ênh'], TONE_BASIC),
  mkTv4('tv4-w13-8', 13, 'b', 'ang', 'hỏi', 'bảng', 'chiếc bảng đen trong lớp học', '📋', ['b', 'p', 'd', 'đ'], ['ang', 'ăng', 'âng', 'anh'], TONE_BASIC),
  mkTv4('tv4-w13-9', 13, 'l', 'ich', 'nặng', 'lịch', 'tờ lịch treo tường xem ngày', '📅', ['l', 'n', 't', 'h'], ['ich', 'ach', 'êch', 'inh'], TONE_NANG),
  mkTv4('tv4-w13-10', 13, 'n', 'ăng', 'sắc', 'nắng', 'ánh nắng vàng chiếu sáng sân trường', '☀️', ['n', 'l', 'm', 'nh'], ['ăng', 'ang', 'âng', 'anh'], TONE_BASIC),

  // Tuần 14 (+7 -> 10 câu)
  mkTv4('tv4-w14-4', 14, '', 'ong', 'ngang', 'ong', 'chú ong vàng chăm chỉ tìm mật', '🐝', ['s', 'b', 'c'], ['ong', 'ông', 'ung', 'ưng'], TONE_BASIC),
  mkTv4('tv4-w14-5', 14, 's', 'ông', 'ngang', 'sông', 'dòng sông xanh uốn lượn quanh làng', '🌊', ['s', 'x', 'r', 'tr'], ['ông', 'ong', 'ung', 'ưng'], TONE_BASIC),
  mkTv4('tv4-w14-6', 14, 'th', 'ung', 'huyền', 'thùng', 'chiếc thùng đựng nước sạch', '🪣', ['th', 'tr', 't', 'ch'], ['ung', 'ưng', 'ông', 'ong'], TONE_BASIC),
  mkTv4('tv4-w14-7', 14, 'tr', 'ưng', 'sắc', 'trứng', 'quả trứng gà tròn xoe', '🥚', ['tr', 'ch', 'th', 't'], ['ưng', 'ung', 'ông', 'ong'], TONE_BASIC),
  mkTv4('tv4-w14-8', 14, 'k', 'iên', 'sắc', 'kiến', 'chú kiến nhỏ tha mồi về tổ', '🐜', ['k', 'c', 'kh', 'h'], ['iên', 'iêm', 'iêng', 'iêt'], TONE_BASIC),
  mkTv4('tv4-w14-9', 14, 't', 'iêng', 'sắc', 'tiếng', 'tiếng trống trường vang rộn rã', '🔊', ['t', 'tr', 'th', 'đ'], ['iêng', 'iên', 'iêm', 'iêc'], TONE_BASIC),
  mkTv4('tv4-w14-10', 14, 'v', 'iêt', 'sắc', 'viết', 'bé nắn nót viết từng nét chữ', '✍️', ['v', 'b', 'ph', 'r'], ['iêt', 'iên', 'iêp', 'iêu'], TONE_BASIC),

  // Tuần 15 (+7 -> 10 câu)
  mkTv4('tv4-w15-4', 15, 'b', 'uôm', 'huyền', 'buồm', 'cánh buồm căng gió ngoài khơi', '⛵', ['b', 'p', 'd', 'đ'], ['uôm', 'uôi', 'uôn', 'uôt'], TONE_BASIC),
  mkTv4('tv4-w15-5', 15, 'ch', 'uông', 'ngang', 'chuông', 'chiếc chuông reo leng keng', '🔔', ['ch', 'tr', 'th', 'kh'], ['uông', 'uôn', 'uôt', 'uôc'], TONE_BASIC),
  mkTv4('tv4-w15-6', 15, 'h', 'ươu', 'ngang', 'hươu', 'chú hươu sao có bộ lông đốm', '🦌', ['h', 'k', 'kh', 'l'], ['ươu', 'ươi', 'uôi', 'uôn'], TONE_BASIC),
  mkTv4('tv4-w15-7', 15, 'c', 'uôc', 'sắc', 'cuốc', 'chiếc cuốc làm vườn của ông', '⛏️', ['c', 'k', 'g', 't'], ['uôc', 'uôt', 'uôm', 'uôn'], TONE_BASIC),
  mkTv4('tv4-w15-8', 15, 'm', 'uôi', 'sắc', 'muối', 'hạt muối trắng mặn mà từ biển', '🧂', ['m', 'n', 'b', 'l'], ['uôi', 'ươi', 'uôm', 'uôn'], TONE_BASIC),
  mkTv4('tv4-w15-9', 15, 'r', 'uông', 'nặng', 'ruộng', 'cánh đồng ruộng lúa xanh mướt', '🌾', ['r', 'd', 's', 'tr'], ['uông', 'uôn', 'uôt', 'uôc'], TONE_NANG),
  mkTv4('tv4-w15-10', 15, 'c', 'ươi', 'huyền', 'cười', 'nụ cười rạng rỡ trên môi bé', '😊', ['c', 'k', 'g', 'ng'], ['ươi', 'uôi', 'ươu', 'uôn'], TONE_BASIC),

  // Tuần 16 (+7 -> 10 câu)
  mkTv4('tv4-w16-4', 16, 'tr', 'ương', 'huyền', 'trường', 'ngôi trường tiểu học thân yêu', '🏫', ['tr', 'ch', 'th', 't'], ['ương', 'ươn', 'ươc', 'ươm'], TONE_BASIC),
  mkTv4('tv4-w16-5', 16, 'v', 'ươn', 'huyền', 'vườn', 'khu vườn ngập tràn hoa trái', '🌻', ['v', 'r', 'd', 'b'], ['ươn', 'ương', 'ươc', 'ươt'], TONE_BASIC),
  mkTv4('tv4-w16-6', 16, 'n', 'ươc', 'sắc', 'nước', 'ly nước lọc mát lành', '💧', ['n', 'l', 'm', 'nh'], ['ươc', 'ươt', 'ươn', 'ương'], TONE_BASIC),
  mkTv4('tv4-w16-7', 16, 'tr', 'ươt', 'nặng', 'trượt', 'trò chơi cầu trượt ở công viên', '🏂', ['tr', 'ch', 'th', 't'], ['ươt', 'ươc', 'ươn', 'ươp'], TONE_NANG),
  mkTv4('tv4-w16-8', 16, 'm', 'ươp', 'sắc', 'mướp', 'giàn mướp xanh có quả dài', '🥒', ['m', 'n', 'b', 'l'], ['ươp', 'ươm', 'ươt', 'ươc'], TONE_BASIC),
  mkTv4('tv4-w16-9', 16, 'g', 'ương', 'ngang', 'gương', 'chiếc gương soi sáng bóng', '🪞', ['g', 'gh', 'ng', 'c'], ['ương', 'ươn', 'ươm', 'ươc'], TONE_BASIC),
  mkTv4('tv4-w16-10', 16, 'l', 'oa', 'ngang', 'loa', 'chiếc loa phát nhạc vui tai', '📢', ['l', 'n', 'h', 't'], ['oa', 'oe', 'ươn', 'ươt'], TONE_BASIC),

  // Tuần 17 (+7 -> 10 câu)
  mkTv4('tv4-w17-4', 17, 't', 'oan', 'sắc', 'toán', 'môn toán giúp bé thông minh', '🔢', ['t', 'tr', 'th', 'đ'], ['oan', 'oăn', 'oat', 'oai'], TONE_BASIC),
  mkTv4('tv4-w17-5', 17, 'x', 'uân', 'ngang', 'xuân', 'mùa xuân trăm hoa đua nở', '🌸', ['x', 's', 'ch', 'tr'], ['uân', 'uât', 'oan', 'uyên'], TONE_BASIC),
  mkTv4('tv4-w17-6', 17, 't', 'uyêt', 'sắc', 'tuyết', 'bông tuyết trắng rơi mùa đông', '❄️', ['t', 'tr', 'th', 'đ'], ['uyêt', 'uyên', 'uât', 'uy'], TONE_BASIC),
  mkTv4('tv4-w17-7', 17, 'ng', 'oan', 'ngang', 'ngoan', 'bé ngoan lễ phép với ông bà', '🌟', ['ng', 'ngh', 'nh', 'g'], ['oan', 'oăn', 'oai', 'uân'], TONE_BASIC),
  mkTv4('tv4-w17-8', 17, 'x', 'oăn', 'ngang', 'xoăn', 'mái tóc xoăn bồng bềnh', '🌀', ['x', 's', 'ch', 't'], ['oăn', 'oan', 'oăt', 'uân'], TONE_BASIC),
  mkTv4('tv4-w17-9', 17, 'h', 'oat', 'nặng', 'hoạt', 'phim hoạt hình vui nhộn cho thiếu nhi', '🎬', ['h', 'kh', 't', 'l'], ['oat', 'oăt', 'oan', 'uât'], TONE_NANG),
  mkTv4('tv4-w17-10', 17, 'h', 'uy', 'ngang', 'huy', 'tấm huy chương sáng lấp lánh', '🏅', ['h', 'th', 't', 'ch'], ['uy', 'uê', 'oai', 'uân'], TONE_BASIC),
];

// ============================================================================
// TV-5 BỔ SUNG: TÌM VẦN PHÙ HỢP (Tuần 6–17: đủ tròn 10 câu/tuần; gợi ý không lộ đáp án)
// ============================================================================
export const TV5_STD_EXTRA_HK1: WeeklyFindRhymeQuestion[] = [
  // Tuần 6 (+6 -> 10 câu: chỉ dùng 3 vần mới ia, ua, ưa với âm đầu <= Tuần 6)
  mkTv5('tv5-w6-5', 6, 'con c...', 'Loài vật sống dưới nước có hai chiếc càng to và tám chân bò ngang.', '🦀', 'ua', ['ua', 'ưa', 'ia', 'u']),
  mkTv5('tv5-w6-6', 6, 'cây l...', 'Loài cây trồng ngoài đồng cho hạt gạo trắng để nấu cơm.', '🌾', 'úa', ['úa', 'ứa', 'ía', 'ú']),
  mkTv5('tv5-w6-7', 6, 'quả d...', 'Loại quả tròn vỏ xanh, ruột đỏ mọng nước ngọt mát.', '🍉', 'ưa', ['ưa', 'ua', 'ia', 'ư']),
  mkTv5('tv5-w6-8', 6, 'cánh c...', 'Lối mở ra vào của ngôi nhà hoặc lớp học.', '🚪', 'ửa', ['ửa', 'ủa', 'ỉa', 'ử']),
  mkTv5('tv5-w6-9', 6, 'cái đ...', 'Đồ dùng hình tròn bằng sứ dùng để bày thức ăn trên mâm.', '🍽️', 'ĩa', ['ĩa', 'ũa', 'ữa', 'ĩ']),
  mkTv5('tv5-w6-10', 6, 'con ng...', 'Loài vật bốn chân chạy rất nhanh, có bờm dài ở cổ.', '🐎', 'ựa', ['ựa', 'ụa', 'ịa', 'ự']),

  // Tuần 7 (+7 -> 10 câu củng cố vần ia, ua, ưa kết hợp âm đầu Tuần 7 & các âm đã học)
  mkTv5('tv5-w7-4', 7, 'đôi đ...', 'Đồ dùng dài bằng tre hoặc gỗ để gắp thức ăn.', '🥢', 'ũa', ['ũa', 'ữa', 'ĩa', 'ũ']),
  mkTv5('tv5-w7-5', 7, 'cái c...', 'Dụng cụ có lưỡi răng sắc dùng để cắt gỗ.', '🪚', 'ưa', ['ưa', 'ua', 'ia', 'ư']),
  mkTv5('tv5-w7-6', 7, 'quả d...', 'Loại quả mọc trên cây cao, bên trong có nước ngọt mát.', '🥥', 'ừa', ['ừa', 'ùa', 'ìa', 'ừ']),
  mkTv5('tv5-w7-7', 7, 'đám l...', 'Ngọn ánh sáng nóng rực dùng để nấu chín thức ăn.', '🔥', 'ửa', ['ửa', 'ủa', 'ỉa', 'ử']),
  mkTv5('tv5-w7-8', 7, 'bờ b...', 'Trang cứng bảo vệ bên ngoài của quyển vở, quyển sách.', '📘', 'ìa', ['ìa', 'ùa', 'ừa', 'ì']),
  mkTv5('tv5-w7-9', 7, 'bé m...', 'Động tác uốn tay mềm mại theo nhịp nhạc vui tươi.', '💃', 'úa', ['úa', 'ứa', 'ía', 'ú']),
  mkTv5('tv5-w7-10', 7, 'quả ch...', 'Vị gắt giống quả khế hoặc quả chanh khi ăn.', '🍋', 'ua', ['ua', 'ưa', 'ia', 'u']),

  // Tuần 8 (+6 -> 10 câu: phủ đủ an, ăn, ân, on, ôn, ơn, en, ên, in, un, am, ăm, âm)
  mkTv5('tv5-w8-5', 8, 'con r...', 'Loài vật thân dài không chân, trườn nhanh trong bụi cỏ.', '🐍', 'ắn', ['ắn', 'án', 'ấn', 'ón']),
  mkTv5('tv5-w8-6', 8, 'con nh...', 'Loài vật nhỏ tám chân, biết giăng tơ mịn trên cành cây.', '🕷️', 'ện', ['ện', 'ẹn', 'ịn', 'ận']),
  mkTv5('tv5-w8-7', 8, 'chiếc n...', 'Đồ đội đầu hình chóp làm bằng lá để che nắng mưa.', '👒', 'ón', ['ón', 'ôn', 'ơn', 'án']),
  mkTv5('tv5-w8-8', 8, 'bát b...', 'Món ăn có sợi trắng mềm ăn kèm nước dùng thơm ngon.', '🍜', 'ún', ['ún', 'ín', 'ôn', 'ân']),
  mkTv5('tv5-w8-9', 8, 'khoảng s...', 'Khoảng đất rộng bằng phẳng trước nhà để các em vui chơi.', '🏟️', 'ân', ['ân', 'an', 'ăn', 'ơn']),
  mkTv5('tv5-w8-10', 8, 'que t...', 'Que tre nhỏ xíu dùng sau bữa ăn.', '🪥', 'ăm', ['ăm', 'am', 'âm', 'ăn']),

  // Tuần 9 (+6 -> 10 câu: phủ đủ om, ôm, ơm, em, êm, im, um, ai, ay, ây, oi, ôi, ơi)
  mkTv5('tv5-w9-5', 9, 'que k...', 'Món ăn mát lạnh, ngọt ngào rất thích hợp vào mùa hè.', '🍦', 'em', ['em', 'êm', 'im', 'om']),
  mkTv5('tv5-w9-6', 9, 'bát c...', 'Thức ăn quen thuộc hằng ngày nấu từ hạt gạo trắng.', '🍚', 'ơm', ['ơm', 'om', 'ôm', 'em']),
  mkTv5('tv5-w9-7', 9, 'hoa m...', 'Loài hoa năm cánh vàng rực nở vào dịp đầu năm mới.', '🌼', 'ai', ['ai', 'ay', 'ây', 'oi']),
  mkTv5('tv5-w9-8', 9, 'chiếc n...', 'Đồ dùng trong bếp đặt lên lửa để nấu canh hoặc cơm.', '🍲', 'ồi', ['ồi', 'òi', 'ời', 'ồm']),
  mkTv5('tv5-w9-9', 9, 'màn đ...', 'Khoảng thời gian trời tối, có trăng và sao tỏa sáng.', '🌙', 'êm', ['êm', 'em', 'im', 'ôm']),
  mkTv5('tv5-w9-10', 9, 'bầu tr...', 'Khoảng không gian cao xanh thẳm phía trên đầu chúng ta.', '🌤️', 'ời', ['ời', 'ồi', 'òi', 'ơm']),

  // Tuần 10 (+6 -> 10 câu: phủ đủ ui, ưi, ao, eo, au, âu, êu, iu, ưu)
  mkTv5('tv5-w10-5', 10, 'ngôi s...', 'Đốm sáng nhỏ lấp lánh trên bầu trời khi trời tối.', '⭐', 'ao', ['ao', 'eo', 'au', 'âu']),
  mkTv5('tv5-w10-6', 10, 'con tr...', 'Loài vật khỏe mạnh có cặp sừng cong giúp bác nông dân cày ruộng.', '🐃', 'âu', ['âu', 'au', 'ao', 'êu']),
  mkTv5('tv5-w10-7', 10, 'con c...', 'Loài vật có bộ lông dày trắng xốp, hay ăn cỏ trên đồi.', '🐑', 'ừu', ['ừu', 'ìu', 'ửi', 'ùi']),
  mkTv5('tv5-w10-8', 10, 'bó r...', 'Loại lá xanh tươi mẹ mua về luộc hoặc nấu canh.', '🥬', 'au', ['au', 'ao', 'âu', 'iu']),
  mkTv5('tv5-w10-9', 10, 'bé th...', 'Hoạt động dùng kim chỉ tạo hình bông hoa xinh trên vải.', '🧵', 'êu', ['êu', 'eo', 'âu', 'iu']),
  mkTv5('tv5-w10-10', 10, 'lá thư g...', 'Động tác chuyển lá thư đến tay ông bà ở xa.', '✉️', 'ửi', ['ửi', 'ủi', 'ưu', 'iu']),

  // Tuần 11 (+6 -> 10 câu: phủ đủ ac, ăc, âc, oc, ôc, uc, ưc, at, ăt, ât, ot, ôt, ơt)
  mkTv5('tv5-w11-5', 11, 'hoa c...', 'Loài hoa nhiều cánh nhỏ màu vàng nở rộ vào mùa thu.', '🌼', 'úc', ['úc', 'ức', 'ốc', 'óc']),
  mkTv5('tv5-w11-6', 11, 'cái c...', 'Đồ dùng bằng thủy tinh hoặc sứ để rót nước uống.', '🥤', 'ốc', ['ốc', 'óc', 'úc', 'ức']),
  mkTv5('tv5-w11-7', 11, 'đôi m...', 'Bộ phận trên khuôn mặt giúp em nhìn thấy mọi vật xung quanh.', '👀', 'ắt', ['ắt', 'át', 'ất', 'ắc']),
  mkTv5('tv5-w11-8', 11, 'lọ m...', 'Chất lỏng màu tím đựng trong lọ dùng để bơm vào bút viết.', '🦑', 'ực', ['ực', 'ục', 'ặc', 'ắc']),
  mkTv5('tv5-w11-9', 11, 'người b...', 'Cách gọi thân mật anh trai của bố hoặc mẹ.', '🧑‍⚕️', 'ác', ['ác', 'ắc', 'ấc', 'át']),
  mkTv5('tv5-w11-10', 11, 'vị ng...', 'Hương vị dễ chịu như đường, mật ong hay quả chín.', '🍯', 'ọt', ['ọt', 'ột', 'ợt', 'ọc']),

  // Tuần 12 (+6 -> 10 câu: phủ đủ et, êt, it, ut, ưt, ap, ăp, âp, op, ôp, ơp)
  mkTv5('tv5-w12-5', 12, 'ngày t...', 'Dịp lễ lớn đầu năm, gia đình sum họp vui vẻ.', '🧧', 'ết', ['ết', 'ét', 'ít', 'ốt']),
  mkTv5('tv5-w12-6', 12, 'cái h...', 'Đồ dùng hình vuông hoặc chữ nhật có nắp dùng để cất đồ vật.', '📦', 'ộp', ['ộp', 'ọp', 'ợp', 'ập']),
  mkTv5('tv5-w12-7', 12, 'con v...', 'Loài chim có bộ lông sặc sỡ biết bắt chước tiếng người nói.', '🦜', 'ẹt', ['ẹt', 'ệt', 'ịt', 'ụt']),
  mkTv5('tv5-w12-8', 12, 'đĩa m...', 'Món ăn ngọt thơm làm từ trái cây rim đường vào dịp đầu năm.', '🍬', 'ứt', ['ứt', 'út', 'ít', 'ất']),
  mkTv5('tv5-w12-9', 12, 'quyển t...', 'Quyển vở học sinh dùng để ghi chép bài hằng ngày.', '📓', 'ập', ['ập', 'ặp', 'ạp', 'ợp']),
  mkTv5('tv5-w12-10', 12, 'phòng l...', 'Căn phòng ở trường nơi thầy cô giảng bài cho học sinh.', '🏫', 'ớp', ['ớp', 'ốp', 'óp', 'ấp']),

  // Tuần 13 (+6 -> 10 câu: phủ đủ ep, êp, ip, up, anh, ênh, inh, ach, êch, ich, ang, ăng, âng)
  mkTv5('tv5-w13-5', 13, 'chiếc b...', 'Món ngon làm từ bột nướng thơm lừng trong ngày sinh nhật.', '🎂', 'ánh', ['ánh', 'ênh', 'ính', 'ách']),
  mkTv5('tv5-w13-6', 13, 'gian b...', 'Nơi đặt nồi niêu để mẹ nấu những bữa cơm ngon.', '🍳', 'ếp', ['ếp', 'ép', 'íp', 'úp']),
  mkTv5('tv5-w13-7', 13, 'đóa b...', 'Nụ hoa còn chúm chím sắp hé mở đón nắng mai.', '🌷', 'úp', ['úp', 'ếp', 'ép', 'íp']),
  mkTv5('tv5-w13-8', 13, 'tấm b...', 'Tấm gỗ lớn màu xanh hoặc đen treo đầu lớp để cô viết phấn.', '📋', 'ảng', ['ảng', 'ẳng', 'ẩng', 'ảnh']),
  mkTv5('tv5-w13-9', 13, 'tờ l...', 'Tờ giấy in ngày, tháng, năm treo trên tường nhà.', '📅', 'ịch', ['ịch', 'ạch', 'ệch', 'ịnh']),
  mkTv5('tv5-w13-10', 13, 'tia n...', 'Ánh sáng rực rỡ và ấm áp chiếu từ ông mặt trời.', '☀️', 'ắng', ['ắng', 'áng', 'ấng', 'ánh']),

  // Tuần 14 (+6 -> 10 câu: phủ đủ ong, ông, ung, ưng, iêc, iên, iêp, iêng, iêm, iêt, iêu, yêu)
  mkTv5('tv5-w14-5', 14, 'bãi b...', 'Vùng nước mặn mênh mông có sóng vỗ rì rào và bờ cát trắng.', '🏖️', 'iển', ['iển', 'iểm', 'iểng', 'iểu']),
  mkTv5('tv5-w14-6', 14, 'quả tr...', 'Hình bầu dục vỏ mịn do gà mái đẻ trong ổ rơm.', '🥚', 'ứng', ['ứng', 'úng', 'ống', 'óng']),
  mkTv5('tv5-w14-7', 14, 'chiếc th...', 'Vật dụng hình trụ lớn dùng để đựng nước sinh hoạt.', '🪣', 'ùng', ['ùng', 'ừng', 'ồng', 'òng']),
  mkTv5('tv5-w14-8', 14, 'âm t...', 'Âm thanh phát ra khi người nói chuyện hoặc trống trường vang lên.', '🔊', 'iếng', ['iếng', 'iến', 'iếm', 'iếc']),
  mkTv5('tv5-w14-9', 14, 'tập v...', 'Hoạt động cầm bút nắn nót từng con chữ trên trang vở.', '✍️', 'iết', ['iết', 'iến', 'iếp', 'iêu']),
  mkTv5('tv5-w14-10', 14, 'tấm th...', 'Tấm giấy nhỏ trang trí đẹp dùng để gửi lời chúc mừng.', '💌', 'iệp', ['iệp', 'iệt', 'iện', 'iệm']),

  // Tuần 15 (+6 -> 10 câu: phủ đủ uôi, uôm, uôc, uôt, uôn, uông, ươi, ươu)
  mkTv5('tv5-w15-5', 15, 'chiếc ch...', 'Vật bằng đồng kêu leng keng mỗi khi lắc nhẹ.', '🔔', 'uông', ['uông', 'uôn', 'uôt', 'uôc']),
  mkTv5('tv5-w15-6', 15, 'con h...', 'Loài thú rừng hiền lành có sừng nhánh và bộ lông đốm sao.', '🦌', 'ươu', ['ươu', 'ươi', 'uôi', 'uôn']),
  mkTv5('tv5-w15-7', 15, 'cái c...', 'Dụng cụ làm đất quen thuộc của bác nông dân ngoài đồng.', '⛏️', 'uốc', ['uốc', 'uốt', 'uốn', 'uối']),
  mkTv5('tv5-w15-8', 15, 'hạt m...', 'Gia vị màu trắng kết tinh từ nước biển, có vị mặn.', '🧂', 'uối', ['uối', 'ưới', 'uốn', 'uống']),
  mkTv5('tv5-w15-9', 15, 'thửa r...', 'Mảnh đất trồng lúa rộng phẳng ở vùng quê.', '🌾', 'uộng', ['uộng', 'uộn', 'uột', 'uộc']),
  mkTv5('tv5-w15-10', 15, 'nụ c...', 'Nét mặt tươi vui rạng rỡ khi bé thấy hạnh phúc.', '😊', 'ười', ['ười', 'uồi', 'ươu', 'uồng']),

  // Tuần 16 (+6 -> 10 câu: phủ đủ ươc, ươt, ươm, ươp, ươn, ương, oa, oe)
  mkTv5('tv5-w16-5', 16, 'khu v...', 'Mảnh đất cạnh nhà trồng nhiều cây xanh và hoa trái.', '🌻', 'ườn', ['ườn', 'ường', 'ước', 'ướt']),
  mkTv5('tv5-w16-6', 16, 'ly n...', 'Chất lỏng trong mát cần thiết để uống mỗi ngày.', '💧', 'ước', ['ước', 'ướt', 'ươn', 'ương']),
  mkTv5('tv5-w16-7', 16, 'cầu tr...', 'Trò chơi ngoài sân mà bé leo bậc thang rồi lướt xuống.', '🏂', 'ượt', ['ượt', 'ược', 'ượn', 'ượp']),
  mkTv5('tv5-w16-8', 16, 'quả m...', 'Loại quả dây leo vỏ xanh, nấu canh rất ngọt và thơm.', '🥒', 'ướp', ['ướp', 'ướm', 'ướt', 'ước']),
  mkTv5('tv5-w16-9', 16, 'soi g...', 'Tấm kính sáng bóng giúp em nhìn thấy khuôn mặt của mình.', '🪞', 'ương', ['ương', 'ươn', 'ươm', 'ươc']),
  mkTv5('tv5-w16-10', 16, 'bé kh...', 'Trạng thái cơ thể tràn đầy sức lực, không bị ốm mệt.', '💪', 'ỏe', ['ỏe', 'ỏa', 'ưởn', 'ượt']),

  // Tuần 17 (+6 -> 10 câu: phủ đủ oan, oăn, oat, oăt, oai, uê, uy, uân, uât, uyên, uyêt)
  mkTv5('tv5-w17-5', 17, 'học t...', 'Môn học về các con số và phép tính cộng trừ.', '🔢', 'oán', ['oán', 'oắn', 'oát', 'oái']),
  mkTv5('tv5-w17-6', 17, 'bông t...', 'Những hạt băng trắng mịn như bông rơi vào mùa đông giá lạnh.', '❄️', 'uyết', ['uyết', 'uyền', 'uất', 'úy']),
  mkTv5('tv5-w17-7', 17, 'bé ng...', 'Từ khen bạn nhỏ lễ phép, nghe lời ông bà bố mẹ.', '🌟', 'oan', ['oan', 'oăn', 'oai', 'uân']),
  mkTv5('tv5-w17-8', 17, 'tóc x...', 'Kiểu tóc uốn lượn thành từng lọn tròn bồng bềnh.', '🌀', 'oăn', ['oăn', 'oan', 'oăt', 'uân']),
  mkTv5('tv5-w17-9', 17, 'phim h... hình', 'Thể loại phim vẽ nhân vật ngộ nghĩnh rất được các em nhỏ yêu thích.', '🎬', 'oạt', ['oạt', 'oặt', 'oạn', 'uật']),
  mkTv5('tv5-w17-10', 17, 'tàu th...', 'Phương tiện lớn di chuyển trên mặt sông, mặt biển.', '⚓', 'ủy', ['ủy', 'uể', 'oải', 'uẩn']),
];

// ============================================================================
// TV-6 BỔ SUNG: CHỌN TIẾNG CÓ VẦN ĐÃ HỌC (Tuần 6–17: đủ tròn 10 câu/tuần; vần chữ thường)
// ============================================================================
export const TV6_STD_EXTRA_HK1: WeeklyRhymeChoiceQuestion[] = [
  // Tuần 6 (+6 -> 10 câu: vần ia, ua, ưa; phương án nhiễu <= Tuần 6)
  mkTv6('tv6-w6-5', 6, 'ua', 'cua', ['cua', 'mía', 'dưa', 'thỏ'], 'Quan sát thật kỹ phần vần đứng sau âm đầu nhé!'),
  mkTv6('tv6-w6-6', 6, 'ua', 'lúa', ['lúa', 'bìa', 'mưa', 'nho'], 'Tìm tiếng chứa đúng vần ua nhé!'),
  mkTv6('tv6-w6-7', 6, 'ưa', 'dưa', ['dưa', 'cua', 'thìa', 'ngô'], 'Tìm tiếng chứa đúng vần ưa nhé!'),
  mkTv6('tv6-w6-8', 6, 'ưa', 'cửa', ['cửa', 'lúa', 'đĩa', 'ghế'], 'Tìm tiếng chứa đúng vần ưa nhé!'),
  mkTv6('tv6-w6-9', 6, 'ia', 'đĩa', ['đĩa', 'cửa', 'rùa', 'tre'], 'Tìm tiếng chứa đúng vần ia nhé!'),
  mkTv6('tv6-w6-10', 6, 'ia', 'bìa', ['bìa', 'ngựa', 'múa', 'rổ'], 'Tìm tiếng chứa đúng vần ia nhé!'),

  // Tuần 7 (+7 -> 10 câu củng cố vần ia, ua, ưa gắn âm Tuần 7 & các âm đã học)
  mkTv6('tv6-w7-4', 7, 'ua', 'đũa', ['đũa', 'phở', 'dừa', 'tía'], 'Tìm tiếng có chứa vần ua nhé!'),
  mkTv6('tv6-w7-5', 7, 'ua', 'múa', ['múa', 'quả', 'vừa', 'phía'], 'Tìm tiếng có chứa vần ua nhé!'),
  mkTv6('tv6-w7-6', 7, 'ưa', 'vừa', ['vừa', 'vở', 'xua', 'vỉa'], 'Tìm tiếng có chứa vần ưa nhé!'),
  mkTv6('tv6-w7-7', 7, 'ưa', 'cưa', ['cưa', 'chua', 'xe', 'bìa'], 'Tìm tiếng có chứa vần ưa nhé!'),
  mkTv6('tv6-w7-8', 7, 'ưa', 'lửa', ['lửa', 'quà', 'đũa', 'thìa'], 'Tìm tiếng có chứa vần ưa nhé!'),
  mkTv6('tv6-w7-9', 7, 'ia', 'phía', ['phía', 'phở', 'xưa', 'lúa'], 'Tìm tiếng có chứa vần ia nhé!'),
  mkTv6('tv6-w7-10', 7, 'ia', 'tía', ['tía', 'quê', 'ngựa', 'cua'], 'Tìm tiếng có chứa vần ia nhé!'),

  // Tuần 8 (+6 -> 10 câu)
  mkTv6('tv6-w8-5', 8, 'ăn', 'rắn', ['rắn', 'bàn', 'sân', 'nón'], 'Tìm tiếng có chứa vần ăn nhé!'),
  mkTv6('tv6-w8-6', 8, 'ên', 'nhện', ['nhện', 'sen', 'chín', 'bún'], 'Tìm tiếng có chứa vần ên nhé!'),
  mkTv6('tv6-w8-7', 8, 'on', 'nón', ['nón', 'bốn', 'sơn', 'bàn'], 'Tìm tiếng có chứa vần on nhé!'),
  mkTv6('tv6-w8-8', 8, 'in', 'chín', ['chín', 'bún', 'sen', 'nấm'], 'Tìm tiếng có chứa vần in nhé!'),
  mkTv6('tv6-w8-9', 8, 'un', 'bún', ['bún', 'chín', 'sân', 'cam'], 'Tìm tiếng có chứa vần un nhé!'),
  mkTv6('tv6-w8-10', 8, 'âm', 'nấm', ['nấm', 'cam', 'tăm', 'sân'], 'Tìm tiếng có chứa vần âm nhé!'),

  // Tuần 9 (+6 -> 10 câu)
  mkTv6('tv6-w9-5', 9, 'em', 'kem', ['kem', 'đêm', 'chim', 'cơm'], 'Tìm tiếng có chứa vần em nhé!'),
  mkTv6('tv6-w9-6', 9, 'êm', 'đêm', ['đêm', 'kem', 'tôm', 'mây'], 'Tìm tiếng có chứa vần êm nhé!'),
  mkTv6('tv6-w9-7', 9, 'ơm', 'cơm', ['cơm', 'tôm', 'voi', 'nồi'], 'Tìm tiếng có chứa vần ơm nhé!'),
  mkTv6('tv6-w9-8', 9, 'ây', 'mây', ['mây', 'mai', 'tay', 'voi'], 'Tìm tiếng có chứa vần ây nhé!'),
  mkTv6('tv6-w9-9', 9, 'oi', 'voi', ['voi', 'nồi', 'trời', 'tôm'], 'Tìm tiếng có chứa vần oi nhé!'),
  mkTv6('tv6-w9-10', 9, 'ơi', 'trời', ['trời', 'nồi', 'voi', 'chim'], 'Tìm tiếng có chứa vần ơi nhé!'),

  // Tuần 10 (+6 -> 10 câu)
  mkTv6('tv6-w10-5', 10, 'ưi', 'gửi', ['gửi', 'núi', 'cừu', 'táo'], 'Tìm tiếng có chứa vần ưi nhé!'),
  mkTv6('tv6-w10-6', 10, 'au', 'rau', ['rau', 'sao', 'trâu', 'mèo'], 'Tìm tiếng có chứa vần au nhé!'),
  mkTv6('tv6-w10-7', 10, 'êu', 'thêu', ['thêu', 'mèo', 'gấu', 'táo'], 'Tìm tiếng có chứa vần êu nhé!'),
  mkTv6('tv6-w10-8', 10, 'ưu', 'cừu', ['cừu', 'núi', 'gửi', 'rau'], 'Tìm tiếng có chứa vần ưu nhé!'),
  mkTv6('tv6-w10-9', 10, 'ao', 'sao', ['sao', 'rau', 'gấu', 'cừu'], 'Tìm tiếng có chứa vần ao nhé!'),
  mkTv6('tv6-w10-10', 10, 'âu', 'gấu', ['gấu', 'táo', 'mèo', 'thêu'], 'Tìm tiếng có chứa vần âu nhé!'),

  // Tuần 11 (+6 -> 10 câu)
  mkTv6('tv6-w11-5', 11, 'ac', 'bác', ['bác', 'sóc', 'cốc', 'bát'], 'Tìm tiếng có chứa vần ac nhé!'),
  mkTv6('tv6-w11-6', 11, 'ôc', 'cốc', ['cốc', 'sóc', 'cúc', 'mực'], 'Tìm tiếng có chứa vần ôc nhé!'),
  mkTv6('tv6-w11-7', 11, 'ưc', 'mực', ['mực', 'cúc', 'cốc', 'mắt'], 'Tìm tiếng có chứa vần ưc nhé!'),
  mkTv6('tv6-w11-8', 11, 'ăt', 'mắt', ['mắt', 'bát', 'rốt', 'ớt'], 'Tìm tiếng có chứa vần ăt nhé!'),
  mkTv6('tv6-w11-9', 11, 'ot', 'ngọt', ['ngọt', 'rốt', 'ớt', 'sóc'], 'Tìm tiếng có chứa vần ot nhé!'),
  mkTv6('tv6-w11-10', 11, 'ơt', 'ớt', ['ớt', 'ngọt', 'rốt', 'bát'], 'Tìm tiếng có chứa vần ơt nhé!'),

  // Tuần 12 (+6 -> 10 câu)
  mkTv6('tv6-w12-5', 12, 'et', 'vẹt', ['vẹt', 'tết', 'vịt', 'bút'], 'Tìm tiếng có chứa vần et nhé!'),
  mkTv6('tv6-w12-6', 12, 'êt', 'tết', ['tết', 'vẹt', 'mứt', 'hộp'], 'Tìm tiếng có chứa vần êt nhé!'),
  mkTv6('tv6-w12-7', 12, 'ưt', 'mứt', ['mứt', 'bút', 'vịt', 'cặp'], 'Tìm tiếng có chứa vần ưt nhé!'),
  mkTv6('tv6-w12-8', 12, 'ăp', 'cặp', ['cặp', 'đạp', 'tập', 'hộp'], 'Tìm tiếng có chứa vần ăp nhé!'),
  mkTv6('tv6-w12-9', 12, 'âp', 'tập', ['tập', 'cặp', 'đạp', 'lớp'], 'Tìm tiếng có chứa vần âp nhé!'),
  mkTv6('tv6-w12-10', 12, 'ơp', 'lớp', ['lớp', 'hộp', 'tập', 'tết'], 'Tìm tiếng có chứa vần ơp nhé!'),

  // Tuần 13 (+6 -> 10 câu)
  mkTv6('tv6-w13-5', 13, 'ep', 'dép', ['dép', 'bếp', 'búp', 'sách'], 'Tìm tiếng có chứa vần ep nhé!'),
  mkTv6('tv6-w13-6', 13, 'êp', 'bếp', ['bếp', 'dép', 'búp', 'ếch'], 'Tìm tiếng có chứa vần êp nhé!'),
  mkTv6('tv6-w13-7', 13, 'up', 'búp', ['búp', 'bếp', 'dép', 'bánh'], 'Tìm tiếng có chứa vần up nhé!'),
  mkTv6('tv6-w13-8', 13, 'inh', 'xinh', ['xinh', 'bánh', 'lịch', 'bảng'], 'Tìm tiếng có chứa vần inh nhé!'),
  mkTv6('tv6-w13-9', 13, 'ich', 'lịch', ['lịch', 'sách', 'ếch', 'xinh'], 'Tìm tiếng có chứa vần ich nhé!'),
  mkTv6('tv6-w13-10', 13, 'ang', 'bảng', ['bảng', 'trăng', 'bánh', 'nắng'], 'Tìm tiếng có chứa vần ang nhé!'),

  // Tuần 14 (+6 -> 10 câu)
  mkTv6('tv6-w14-5', 14, 'ung', 'thùng', ['thùng', 'sông', 'bóng', 'trứng'], 'Tìm tiếng có chứa vần ung nhé!'),
  mkTv6('tv6-w14-6', 14, 'ưng', 'trứng', ['trứng', 'thùng', 'sông', 'ong'], 'Tìm tiếng có chứa vần ưng nhé!'),
  mkTv6('tv6-w14-7', 14, 'iêng', 'tiếng', ['tiếng', 'biển', 'diều', 'kiến'], 'Tìm tiếng có chứa vần iêng nhé!'),
  mkTv6('tv6-w14-8', 14, 'iêt', 'viết', ['viết', 'biển', 'thiệp', 'diều'], 'Tìm tiếng có chứa vần iêt nhé!'),
  mkTv6('tv6-w14-9', 14, 'iêp', 'thiệp', ['thiệp', 'viết', 'tiếng', 'kiến'], 'Tìm tiếng có chứa vần iêp nhé!'),
  mkTv6('tv6-w14-10', 14, 'yêu', 'yêu', ['yêu', 'biển', 'trứng', 'thùng'], 'Tìm tiếng có chứa vần yêu nhé!'),

  // Tuần 15 (+6 -> 10 câu)
  mkTv6('tv6-w15-5', 15, 'uôm', 'buồm', ['buồm', 'chuối', 'chuột', 'cuốc'], 'Tìm tiếng có chứa vần uôm nhé!'),
  mkTv6('tv6-w15-6', 15, 'uôc', 'cuốc', ['cuốc', 'chuột', 'buồm', 'bưởi'], 'Tìm tiếng có chứa vần uôc nhé!'),
  mkTv6('tv6-w15-7', 15, 'ươu', 'hươu', ['hươu', 'bưởi', 'chuối', 'chuông'], 'Tìm tiếng có chứa vần ươu nhé!'),
  mkTv6('tv6-w15-8', 15, 'uôn', 'muốn', ['muốn', 'chuông', 'muối', 'cuốc'], 'Tìm tiếng có chứa vần uôn nhé!'),
  mkTv6('tv6-w15-9', 15, 'uông', 'ruộng', ['ruộng', 'chuột', 'muối', 'cười'], 'Tìm tiếng có chứa vần uông nhé!'),
  mkTv6('tv6-w15-10', 15, 'ươi', 'cười', ['cười', 'muối', 'hươu', 'buồm'], 'Tìm tiếng có chứa vần ươi nhé!'),

  // Tuần 16 (+6 -> 10 câu)
  mkTv6('tv6-w16-5', 16, 'ươt', 'trượt', ['trượt', 'thước', 'bướm', 'vườn'], 'Tìm tiếng có chứa vần ươt nhé!'),
  mkTv6('tv6-w16-6', 16, 'ươp', 'mướp', ['mướp', 'bướm', 'trường', 'nước'], 'Tìm tiếng có chứa vần ươp nhé!'),
  mkTv6('tv6-w16-7', 16, 'ươn', 'vườn', ['vườn', 'trường', 'thước', 'hoa'], 'Tìm tiếng có chứa vần ươn nhé!'),
  mkTv6('tv6-w16-8', 16, 'oe', 'khỏe', ['khỏe', 'hoa', 'gương', 'nước'], 'Tìm tiếng có chứa vần oe nhé!'),
  mkTv6('tv6-w16-9', 16, 'ươc', 'nước', ['nước', 'trượt', 'mướp', 'khỏe'], 'Tìm tiếng có chứa vần ươc nhé!'),
  mkTv6('tv6-w16-10', 16, 'ương', 'gương', ['gương', 'vườn', 'bướm', 'hoa'], 'Tìm tiếng có chứa vần ương nhé!'),

  // Tuần 17 (+6 -> 10 câu)
  mkTv6('tv6-w17-5', 17, 'oan', 'toán', ['toán', 'xoài', 'xuân', 'huệ'], 'Tìm tiếng có chứa vần oan nhé!'),
  mkTv6('tv6-w17-6', 17, 'oăn', 'xoăn', ['xoăn', 'toán', 'quạt', 'xoài'], 'Tìm tiếng có chứa vần oăn nhé!'),
  mkTv6('tv6-w17-7', 17, 'oat', 'hoạt', ['hoạt', 'toán', 'tuyết', 'thủy'], 'Tìm tiếng có chứa vần oat nhé!'),
  mkTv6('tv6-w17-8', 17, 'uy', 'thủy', ['thủy', 'huệ', 'thuyền', 'xoài'], 'Tìm tiếng có chứa vần uy nhé!'),
  mkTv6('tv6-w17-9', 17, 'uyêt', 'tuyết', ['tuyết', 'thuyền', 'xuân', 'ngoan'], 'Tìm tiếng có chứa vần uyêt nhé!'),
  mkTv6('tv6-w17-10', 17, 'uât', 'luật', ['luật', 'xuân', 'quạt', 'huệ'], 'Tìm tiếng có chứa vần uât nhé!'),
];

// ============================================================================
// TV-7 BỔ SUNG: THỬ TÀI DẤU THANH
// - Tuần 1: +4 -> 10 câu (làm quen 5 dấu thanh trên từ gần gũi)
// - Tuần 2: giữ nguyên 6 câu thực tế (do Tuần 2 mới học đúng 2 dấu huyền, sắc trên 5 chữ a, b, c, e, ê)
// - Tuần 3–17: bổ sung đủ tròn 10 câu/tuần!
// ============================================================================
export const TV7_STD_EXTRA_HK1: WeeklyToneQuestion[] = [
  // Tuần 1 (+4 -> 10 câu làm quen dấu thanh)
  mkTv7('tv7-w1-7', 1, 'ga', 'con vật gáy ò ó o mỗi sáng', 'gà (dấu huyền)', ['gà (dấu huyền)', 'gá (dấu sắc)', 'gả (dấu hỏi)', 'gạ (dấu nặng)']),
  mkTv7('tv7-w1-8', 1, 'la', 'chiếc lá xanh trên cành cây', 'lá (dấu sắc)', ['lá (dấu sắc)', 'là (dấu huyền)', 'lả (dấu hỏi)', 'lạ (dấu nặng)']),
  mkTv7('tv7-w1-9', 1, 'tho', 'chú thỏ trắng có đôi tai dài', 'thỏ (dấu hỏi)', ['thỏ (dấu hỏi)', 'thò (dấu huyền)', 'thó (dấu sắc)', 'thọ (dấu nặng)']),
  mkTv7('tv7-w1-10', 1, 'go', 'khúc gỗ dùng để đóng bàn ghế', 'gỗ (dấu ngã)', ['gỗ (dấu ngã)', 'gổ (dấu hỏi)', 'gồ (dấu huyền)', 'gộ (dấu nặng)']),

  // Tuần 3 (+3 -> 10 câu)
  mkTv7('tv7-w3-8', 3, 'đo', 'chiếc thuyền nhỏ chở khách qua sông', 'đò (dấu huyền)', ['đò (dấu huyền)', 'đó (dấu sắc)', 'đỏ (dấu hỏi)', 'đọ (dấu nặng)']),
  mkTv7('tv7-w3-9', 3, 'co', 'chiếc cổ cao của chú hươu', 'cổ (dấu hỏi)', ['cổ (dấu hỏi)', 'cố (dấu sắc)', 'cồ (dấu huyền)', 'cộ (dấu nặng)']),
  mkTv7('tv7-w3-10', 3, 'bo', 'động tác gói gọn một bó rau', 'bó (dấu sắc)', ['bó (dấu sắc)', 'bò (dấu huyền)', 'bỏ (dấu hỏi)', 'bọ (dấu nặng)']),

  // Tuần 4 (+5 -> 10 câu)
  mkTv7('tv7-w4-6', 4, 'ke', 'động tác dùng thước vẽ đường thẳng', 'kẻ (dấu hỏi)', ['kẻ (dấu hỏi)', 'ké (dấu sắc)', 'kè (dấu huyền)', 'kẹ (dấu nặng)']),
  mkTv7('tv7-w4-7', 4, 'hô', 'mặt hồ nước trong xanh mát rượi', 'hồ (dấu huyền)', ['hồ (dấu huyền)', 'hổ (dấu hỏi)', 'hố (dấu sắc)', 'hộ (dấu nặng)']),
  mkTv7('tv7-w4-8', 4, 'cu', 'phần rễ phình to ăn được như củ cải', 'củ (dấu hỏi)', ['củ (dấu hỏi)', 'cú (dấu sắc)', 'cũ (dấu ngã)', 'cụ (dấu nặng)']),
  mkTv7('tv7-w4-9', 4, 'chi', 'người chị gái hiền dịu của bé', 'chị (dấu nặng)', ['chị (dấu nặng)', 'chỉ (dấu hỏi)', 'chí (dấu sắc)', 'chì (dấu huyền)']),
  mkTv7('tv7-w4-10', 4, 'kê', 'chiếc kệ đặt sách gọn gàng', 'kệ (dấu nặng)', ['kệ (dấu nặng)', 'kể (dấu hỏi)', 'kế (dấu sắc)', 'kề (dấu huyền)']),

  // Tuần 5 (+5 -> 10 câu)
  mkTv7('tv7-w5-6', 5, 'mu', 'chiếc mũ đội đầu che nắng mưa', 'mũ (dấu ngã)', ['mũ (dấu ngã)', 'mủ (dấu hỏi)', 'mù (dấu huyền)', 'mụ (dấu nặng)']),
  mkTv7('tv7-w5-7', 5, 'nghê', 'củ nghệ có ruột màu vàng tươi', 'nghệ (dấu nặng)', ['nghệ (dấu nặng)', 'nghề (dấu huyền)', 'nghể (dấu hỏi)', 'nghế (dấu sắc)']),
  mkTv7('tv7-w5-8', 5, 'gio', 'chiếc giỏ đựng đầy hoa quả tươi', 'giỏ (dấu hỏi)', ['giỏ (dấu hỏi)', 'gió (dấu sắc)', 'giò (dấu huyền)', 'giọ (dấu nặng)']),
  mkTv7('tv7-w5-9', 5, 'ngu', 'bé đi ngủ sớm giữ gìn sức khỏe', 'ngủ (dấu hỏi)', ['ngủ (dấu hỏi)', 'ngú (dấu sắc)', 'ngù (dấu huyền)', 'ngụ (dấu nặng)']),
  mkTv7('tv7-w5-10', 5, 'ghe', 'con ghẹ biển có vỏ cứng ngon ngọt', 'ghẹ (dấu nặng)', ['ghẹ (dấu nặng)', 'ghé (dấu sắc)', 'ghè (dấu huyền)', 'ghẻ (dấu hỏi)']),

  // Tuần 6 (+8 -> 10 câu)
  mkTv7('tv7-w6-3', 6, 'mia', 'cây mía thân đốt có vị rất ngọt', 'mía (dấu sắc)', ['mía (dấu sắc)', 'mìa (dấu huyền)', 'mỉa (dấu hỏi)', 'mịa (dấu nặng)']),
  mkTv7('tv7-w6-4', 6, 'lua', 'cây lúa chín vàng trên cánh đồng', 'lúa (dấu sắc)', ['lúa (dấu sắc)', 'lùa (dấu huyền)', 'lủa (dấu hỏi)', 'lụa (dấu nặng)']),
  mkTv7('tv7-w6-5', 6, 'thia', 'chiếc thìa nhỏ dùng để xúc cơm', 'thìa (dấu huyền)', ['thìa (dấu huyền)', 'thía (dấu sắc)', 'thỉa (dấu hỏi)', 'thịa (dấu nặng)']),
  mkTv7('tv7-w6-6', 6, 'sưa', 'ly sữa thơm ngon giàu dinh dưỡng', 'sữa (dấu ngã)', ['sữa (dấu ngã)', 'sửa (dấu hỏi)', 'sứa (dấu sắc)', 'sựa (dấu nặng)']),
  mkTv7('tv7-w6-7', 6, 'cưa', 'cánh cửa lớp mở đón ánh nắng', 'cửa (dấu hỏi)', ['cửa (dấu hỏi)', 'cứa (dấu sắc)', 'cừa (dấu huyền)', 'cựa (dấu nặng)']),
  mkTv7('tv7-w6-8', 6, 'ngưa', 'chú ngựa chạy rất nhanh trên thảo nguyên', 'ngựa (dấu nặng)', ['ngựa (dấu nặng)', 'ngửa (dấu hỏi)', 'ngứa (dấu sắc)', 'ngừa (dấu huyền)']),
  mkTv7('tv7-w6-9', 6, 'se', 'chú chim sẻ nhỏ hót líu lo', 'sẻ (dấu hỏi)', ['sẻ (dấu hỏi)', 'sé (dấu sắc)', 'sè (dấu huyền)', 'sẽ (dấu ngã)']),
  mkTv7('tv7-w6-10', 6, 'rô', 'chiếc rổ đựng rau củ gọn gàng', 'rổ (dấu hỏi)', ['rổ (dấu hỏi)', 'rồ (dấu huyền)', 'rố (dấu sắc)', 'rộ (dấu nặng)']),

  // Tuần 7 (+8 -> 10 câu)
  mkTv7('tv7-w7-3', 7, 'phơ', 'bát phở bò thơm ngon buổi sáng', 'phở (dấu hỏi)', ['phở (dấu hỏi)', 'phờ (dấu huyền)', 'phớ (dấu sắc)', 'phợ (dấu nặng)']),
  mkTv7('tv7-w7-4', 7, 'qua', 'trái cây chín mọng hái trên cành', 'quả (dấu hỏi)', ['quả (dấu hỏi)', 'quà (dấu huyền)', 'quá (dấu sắc)', 'quạ (dấu nặng)']),
  mkTv7('tv7-w7-5', 7, 'phô', 'con phố rộng có nhiều cửa hàng', 'phố (dấu sắc)', ['phố (dấu sắc)', 'phổ (dấu hỏi)', 'phồ (dấu huyền)', 'phộ (dấu nặng)']),
  mkTv7('tv7-w7-6', 7, 'vo', 'chiếc vỏ sò đẹp trên bãi biển', 'vỏ (dấu hỏi)', ['vỏ (dấu hỏi)', 'vò (dấu huyền)', 'vó (dấu sắc)', 'võ (dấu ngã)']),
  mkTv7('tv7-w7-7', 7, 'vưa', 'chiếc áo mặc vừa vặn xinh xắn', 'vừa (dấu huyền)', ['vừa (dấu huyền)', 'vứa (dấu sắc)', 'vửa (dấu hỏi)', 'vựa (dấu nặng)']),
  mkTv7('tv7-w7-8', 7, 'đua', 'đôi đũa tre đặt ngay ngắn trên bàn', 'đũa (dấu ngã)', ['đũa (dấu ngã)', 'đủa (dấu hỏi)', 'đùa (dấu huyền)', 'đụa (dấu nặng)']),
  mkTv7('tv7-w7-9', 7, 'dưa', 'quả dừa xanh có nước ngọt mát', 'dừa (dấu huyền)', ['dừa (dấu huyền)', 'dứa (dấu sắc)', 'dửa (dấu hỏi)', 'dựa (dấu nặng)']),
  mkTv7('tv7-w7-10', 7, 'lưa', 'ngọn lửa ấm sáng trong gian bếp', 'lửa (dấu hỏi)', ['lửa (dấu hỏi)', 'lứa (dấu sắc)', 'lừa (dấu huyền)', 'lựa (dấu nặng)']),

  // Tuần 8 (+8 -> 10 câu)
  mkTv7('tv7-w8-3', 8, 'răn', 'con rắn trườn qua bãi cỏ xanh', 'rắn (dấu sắc)', ['rắn (dấu sắc)', 'rằn (dấu huyền)', 'rặn (dấu nặng)', 'rẵn (dấu ngã)']),
  mkTv7('tv7-w8-4', 8, 'nhên', 'chú nhện chăm chỉ giăng tơ', 'nhện (dấu nặng)', ['nhện (dấu nặng)', 'nhền (dấu huyền)', 'nhến (dấu sắc)', 'nhển (dấu hỏi)']),
  mkTv7('tv7-w8-5', 8, 'non', 'chiếc nón lá che nắng trưa hè', 'nón (dấu sắc)', ['nón (dấu sắc)', 'nòn (dấu huyền)', 'nỏn (dấu hỏi)', 'nọn (dấu nặng)']),
  mkTv7('tv7-w8-6', 8, 'bun', 'bát bún ngon nóng hổi buổi sáng', 'bún (dấu sắc)', ['bún (dấu sắc)', 'bùn (dấu huyền)', 'bủn (dấu hỏi)', 'bụn (dấu nặng)']),
  mkTv7('tv7-w8-7', 8, 'chin', 'trái cây đã chín đỏ trên cành', 'chín (dấu sắc)', ['chín (dấu sắc)', 'chìn (dấu huyền)', 'chỉn (dấu hỏi)', 'chịn (dấu nặng)']),
  mkTv7('tv7-w8-8', 8, 'bôn', 'số đứng liền sau số ba', 'bốn (dấu sắc)', ['bốn (dấu sắc)', 'bồn (dấu huyền)', 'bổn (dấu hỏi)', 'bộn (dấu nặng)']),
  mkTv7('tv7-w8-9', 8, 'ken', 'chiếc kèn thổi vang điệu nhạc vui', 'kèn (dấu huyền)', ['kèn (dấu huyền)', 'kén (dấu sắc)', 'kẻn (dấu hỏi)', 'kẹn (dấu nặng)']),
  mkTv7('tv7-w8-10', 8, 'tăm', 'bé tắm mát sạch sẽ mỗi chiều', 'tắm (dấu sắc)', ['tắm (dấu sắc)', 'tằm (dấu huyền)', 'tẳm (dấu hỏi)', 'tặm (dấu nặng)']),

  // Tuần 9 (+8 -> 10 câu)
  mkTv7('tv7-w9-3', 9, 'chim', 'trạng thái vật nặng rơi chìm xuống đáy nước', 'chìm (dấu huyền)', ['chìm (dấu huyền)', 'chím (dấu sắc)', 'chỉm (dấu hỏi)', 'chịm (dấu nặng)']),
  mkTv7('tv7-w9-4', 9, 'ngôi', 'động tác ngồi ngay ngắn học bài', 'ngồi (dấu huyền)', ['ngồi (dấu huyền)', 'ngối (dấu sắc)', 'ngổi (dấu hỏi)', 'ngội (dấu nặng)']),
  mkTv7('tv7-w9-5', 9, 'đêm', 'động tác đếm số lượng từ một đến mười', 'đếm (dấu sắc)', ['đếm (dấu sắc)', 'đềm (dấu huyền)', 'đểm (dấu hỏi)', 'đệm (dấu nặng)']),
  mkTv7('tv7-w9-6', 9, 'cây', 'động tác cấy lúa ngoài cánh đồng', 'cấy (dấu sắc)', ['cấy (dấu sắc)', 'cầy (dấu huyền)', 'cẩy (dấu hỏi)', 'cậy (dấu nặng)']),
  mkTv7('tv7-w9-7', 9, 'mơi', 'chiếc áo mới tinh mẹ vừa mua', 'mới (dấu sắc)', ['mới (dấu sắc)', 'mời (dấu huyền)', 'mởi (dấu hỏi)', 'mợi (dấu nặng)']),
  mkTv7('tv7-w9-8', 9, 'gôi', 'chiếc gối êm bé đặt đầu khi ngủ', 'gối (dấu sắc)', ['gối (dấu sắc)', 'gồi (dấu huyền)', 'gổi (dấu hỏi)', 'gội (dấu nặng)']),
  mkTv7('tv7-w9-9', 9, 'xom', 'xóm làng yên bình xanh bóng tre', 'xóm (dấu sắc)', ['xóm (dấu sắc)', 'xòm (dấu huyền)', 'xỏm (dấu hỏi)', 'xọm (dấu nặng)']),
  mkTv7('tv7-w9-10', 9, 'chôi', 'chiếc chổi quét sân sạch sẽ', 'chổi (dấu hỏi)', ['chổi (dấu hỏi)', 'chối (dấu sắc)', 'chồi (dấu huyền)', 'chội (dấu nặng)']),

  // Tuần 10 (+8 -> 10 câu)
  mkTv7('tv7-w10-3', 10, 'nui', 'ngọn núi cao xanh ngắt phía xa', 'núi (dấu sắc)', ['núi (dấu sắc)', 'nùi (dấu huyền)', 'nủi (dấu hỏi)', 'nụi (dấu nặng)']),
  mkTv7('tv7-w10-4', 10, 'gâu', 'chú gấu nâu thích ăn mật ong', 'gấu (dấu sắc)', ['gấu (dấu sắc)', 'gầu (dấu huyền)', 'gẩu (dấu hỏi)', 'gậu (dấu nặng)']),
  mkTv7('tv7-w10-5', 10, 'cưu', 'chú cừu trắng gặm cỏ trên đồi', 'cừu (dấu huyền)', ['cừu (dấu huyền)', 'cứu (dấu sắc)', 'cửu (dấu hỏi)', 'cựu (dấu nặng)']),
  mkTv7('tv7-w10-6', 10, 'gưi', 'động tác gửi thư thăm ông bà', 'gửi (dấu hỏi)', ['gửi (dấu hỏi)', 'gứi (dấu sắc)', 'gừi (dấu huyền)', 'gựi (dấu nặng)']),
  mkTv7('tv7-w10-7', 10, 'keo', 'chiếc kéo nhỏ cắt giấy thủ công', 'kéo (dấu sắc)', ['kéo (dấu sắc)', 'kèo (dấu huyền)', 'kẻo (dấu hỏi)', 'kẹo (dấu nặng)']),
  mkTv7('tv7-w10-8', 10, 'bâu', 'quả bầu xanh dài nấu canh ngọt', 'bầu (dấu huyền)', ['bầu (dấu huyền)', 'bấu (dấu sắc)', 'bẩu (dấu hỏi)', 'bậu (dấu nặng)']),
  mkTv7('tv7-w10-9', 10, 'gao', 'hạt gạo trắng nấu nên cơm dẻo', 'gạo (dấu nặng)', ['gạo (dấu nặng)', 'gáo (dấu sắc)', 'gào (dấu huyền)', 'gảo (dấu hỏi)']),
  mkTv7('tv7-w10-10', 10, 'treo', 'động tác trèo lên cành cây cao', 'trèo (dấu huyền)', ['trèo (dấu huyền)', 'tréo (dấu sắc)', 'trẻo (dấu hỏi)', 'trẹo (dấu nặng)']),

  // Tuần 11 (+8 -> 10 câu)
  mkTv7('tv7-w11-3', 11, 'bac', 'người bác hiền hậu đến thăm nhà', 'bác (dấu sắc)', ['bác (dấu sắc)', 'bạc (dấu nặng)']),
  mkTv7('tv7-w11-4', 11, 'côc', 'chiếc cốc đựng nước lọc trong veo', 'cốc (dấu sắc)', ['cốc (dấu sắc)', 'cộc (dấu nặng)']),
  mkTv7('tv7-w11-5', 11, 'cuc', 'bông hoa cúc vàng nở mùa thu', 'cúc (dấu sắc)', ['cúc (dấu sắc)', 'cục (dấu nặng)']),
  mkTv7('tv7-w11-6', 11, 'mưc', 'lọ mực tím viết chữ đẹp', 'mực (dấu nặng)', ['mực (dấu nặng)', 'mức (dấu sắc)']),
  mkTv7('tv7-w11-7', 11, 'măt', 'đôi mắt sáng nhìn mọi vật rõ ràng', 'mắt (dấu sắc)', ['mắt (dấu sắc)', 'mặt (dấu nặng)']),
  mkTv7('tv7-w11-8', 11, 'rôt', 'củ cà rốt màu cam bổ mắt', 'rốt (dấu sắc)', ['rốt (dấu sắc)', 'rột (dấu nặng)']),
  mkTv7('tv7-w11-9', 11, 'ơt', 'quả ớt chín đỏ có vị cay', 'ớt (dấu sắc)', ['ớt (dấu sắc)', 'ợt (dấu nặng)']),
  mkTv7('tv7-w11-10', 11, 'ngot', 'quả na chín có vị ngọt dịu', 'ngọt (dấu nặng)', ['ngọt (dấu nặng)', 'ngót (dấu sắc)']),

  // Tuần 12 (+8 -> 10 câu)
  mkTv7('tv7-w12-3', 12, 'têt', 'dịp tết vui sum vầy bên gia đình', 'tết (dấu sắc)', ['tết (dấu sắc)', 'tệt (dấu nặng)']),
  mkTv7('tv7-w12-4', 12, 'căp', 'chiếc cặp sách bé đeo đi học', 'cặp (dấu nặng)', ['cặp (dấu nặng)', 'cắp (dấu sắc)']),
  mkTv7('tv7-w12-5', 12, 'hôp', 'chiếc hộp đựng bút màu gọn gàng', 'hộp (dấu nặng)', ['hộp (dấu nặng)', 'hốp (dấu sắc)']),
  mkTv7('tv7-w12-6', 12, 'vet', 'chú vẹt xanh biết hót líu lo', 'vẹt (dấu nặng)', ['vẹt (dấu nặng)', 'vét (dấu sắc)']),
  mkTv7('tv7-w12-7', 12, 'mưt', 'đĩa mứt dừa ngọt thơm ngày tết', 'mứt (dấu sắc)', ['mứt (dấu sắc)', 'mựt (dấu nặng)']),
  mkTv7('tv7-w12-8', 12, 'đap', 'bé đạp xe dạo quanh công viên', 'đạp (dấu nặng)', ['đạp (dấu nặng)', 'đáp (dấu sắc)']),
  mkTv7('tv7-w12-9', 12, 'tâp', 'bé chăm chỉ tập viết mỗi tối', 'tập (dấu nặng)', ['tập (dấu nặng)', 'tấp (dấu sắc)']),
  mkTv7('tv7-w12-10', 12, 'lơp', 'phòng lớp học sạch đẹp thoáng mát', 'lớp (dấu sắc)', ['lớp (dấu sắc)', 'lợp (dấu nặng)']),

  // Tuần 13 (+8 -> 10 câu)
  mkTv7('tv7-w13-3', 13, 'dep', 'đôi dép xếp ngay ngắn trước thềm', 'dép (dấu sắc)', ['dép (dấu sắc)', 'dẹp (dấu nặng)']),
  mkTv7('tv7-w13-4', 13, 'sach', 'quyển sách Tiếng Việt mới tinh', 'sách (dấu sắc)', ['sách (dấu sắc)', 'sạch (dấu nặng)']),
  mkTv7('tv7-w13-5', 13, 'êch', 'chú ếch xanh kêu ộp oạp bên ao', 'ếch (dấu sắc)', ['ếch (dấu sắc)', 'ệch (dấu nặng)']),
  mkTv7('tv7-w13-6', 13, 'bêp', 'gian bếp ấm áp lửa hồng', 'bếp (dấu sắc)', ['bếp (dấu sắc)', 'bệp (dấu nặng)']),
  mkTv7('tv7-w13-7', 13, 'bup', 'búp hoa hồng hé nở buổi sớm', 'búp (dấu sắc)', ['búp (dấu sắc)', 'bụp (dấu nặng)']),
  mkTv7('tv7-w13-8', 13, 'lich', 'tờ lịch treo tường báo ngày mới', 'lịch (dấu nặng)', ['lịch (dấu nặng)', 'lích (dấu sắc)']),
  mkTv7('tv7-w13-9', 13, 'năng', 'ánh nắng vàng rực rỡ buổi trưa', 'nắng (dấu sắc)', ['nắng (dấu sắc)', 'nằng (dấu huyền)', 'nẳng (dấu hỏi)', 'nặng (dấu nặng)']),
  mkTv7('tv7-w13-10', 13, 'canh', 'cành cây xanh rung rinh trong gió', 'cành (dấu huyền)', ['cành (dấu huyền)', 'cánh (dấu sắc)', 'cảnh (dấu hỏi)', 'cạnh (dấu nặng)']),

  // Tuần 14 (+8 -> 10 câu)
  mkTv7('tv7-w14-3', 14, 'diêu', 'cánh diều giấy bay cao trên bầu trời', 'diều (dấu huyền)', ['diều (dấu huyền)', 'diếu (dấu sắc)', 'diểu (dấu hỏi)', 'diệu (dấu nặng)']),
  mkTv7('tv7-w14-4', 14, 'trưng', 'quả trứng gà tròn xoe bổ dưỡng', 'trứng (dấu sắc)', ['trứng (dấu sắc)', 'trừng (dấu huyền)', 'trửng (dấu hỏi)', 'trựng (dấu nặng)']),
  mkTv7('tv7-w14-5', 14, 'thung', 'chiếc thùng lớn đựng nước sạch', 'thùng (dấu huyền)', ['thùng (dấu huyền)', 'thúng (dấu sắc)', 'thủng (dấu hỏi)', 'thụng (dấu nặng)']),
  mkTv7('tv7-w14-6', 14, 'kiên', 'chú kiến nhỏ chăm chỉ tha mồi', 'kiến (dấu sắc)', ['kiến (dấu sắc)', 'kiền (dấu huyền)', 'kiển (dấu hỏi)', 'kiện (dấu nặng)']),
  mkTv7('tv7-w14-7', 14, 'tiêng', 'tiếng trống trường vang lên giòn giã', 'tiếng (dấu sắc)', ['tiếng (dấu sắc)', 'tiềng (dấu huyền)', 'tiểng (dấu hỏi)', 'tiệng (dấu nặng)']),
  mkTv7('tv7-w14-8', 14, 'viêt', 'bé nắn nót viết chữ ngay hàng', 'viết (dấu sắc)', ['viết (dấu sắc)', 'việt (dấu nặng)']),
  mkTv7('tv7-w14-9', 14, 'thiêp', 'tấm thiệp xinh tặng cô giáo', 'thiệp (dấu nặng)', ['thiệp (dấu nặng)', 'thiếp (dấu sắc)']),
  mkTv7('tv7-w14-10', 14, 'rưng', 'khu rừng xanh có nhiều cây cổ thụ', 'rừng (dấu huyền)', ['rừng (dấu huyền)', 'rứng (dấu sắc)', 'rửng (dấu hỏi)', 'rựng (dấu nặng)']),

  // Tuần 15 (+8 -> 10 câu)
  mkTv7('tv7-w15-3', 15, 'buôm', 'cánh buồm trắng căng gió ngoài biển', 'buồm (dấu huyền)', ['buồm (dấu huyền)', 'buốm (dấu sắc)', 'buổm (dấu hỏi)', 'buộm (dấu nặng)']),
  mkTv7('tv7-w15-4', 15, 'chuôt', 'chú chuột nhắt có bộ ria dài', 'chuột (dấu nặng)', ['chuột (dấu nặng)', 'chuốt (dấu sắc)']),
  mkTv7('tv7-w15-5', 15, 'cuôc', 'chiếc cuốc làm vườn của bác nông dân', 'cuốc (dấu sắc)', ['cuốc (dấu sắc)', 'cuộc (dấu nặng)']),
  mkTv7('tv7-w15-6', 15, 'muôi', 'hạt muối trắng có vị mặn', 'muối (dấu sắc)', ['muối (dấu sắc)', 'muồi (dấu huyền)', 'muổi (dấu hỏi)', 'muội (dấu nặng)']),
  mkTv7('tv7-w15-7', 15, 'ruông', 'thửa ruộng lúa chín vàng ươm', 'ruộng (dấu nặng)', ['ruộng (dấu nặng)', 'ruồng (dấu huyền)', 'ruống (dấu sắc)', 'ruổng (dấu hỏi)']),
  mkTv7('tv7-w15-8', 15, 'cươi', 'nụ cười tươi tắn của bạn nhỏ', 'cười (dấu huyền)', ['cười (dấu huyền)', 'cưới (dấu sắc)', 'cưởi (dấu hỏi)', 'cưỡi (dấu ngã)']),
  mkTv7('tv7-w15-9', 15, 'suôi', 'dòng suối trong chảy róc rách qua rừng', 'suối (dấu sắc)', ['suối (dấu sắc)', 'suồi (dấu huyền)', 'suổi (dấu hỏi)', 'suội (dấu nặng)']),
  mkTv7('tv7-w15-10', 15, 'nguôn', 'ngọn nguồn của con sông dài', 'nguồn (dấu huyền)', ['nguồn (dấu huyền)', 'nguốn (dấu sắc)', 'nguổn (dấu hỏi)', 'nguộn (dấu nặng)']),

  // Tuần 16 (+8 -> 10 câu)
  mkTv7('tv7-w16-3', 16, 'thươc', 'chiếc thước kẻ giúp vẽ đường thẳng', 'thước (dấu sắc)', ['thước (dấu sắc)', 'thược (dấu nặng)']),
  mkTv7('tv7-w16-4', 16, 'bươm', 'chú bướm xinh bay lượn bên vườn hoa', 'bướm (dấu sắc)', ['bướm (dấu sắc)', 'bườm (dấu huyền)', 'bưởm (dấu hỏi)', 'bượm (dấu nặng)']),
  mkTv7('tv7-w16-5', 16, 'nươc', 'ly nước mát giúp bé giải khát', 'nước (dấu sắc)', ['nước (dấu sắc)', 'nược (dấu nặng)']),
  mkTv7('tv7-w16-6', 16, 'trươt', 'bé vui chơi cầu trượt ngoài sân', 'trượt (dấu nặng)', ['trượt (dấu nặng)', 'trướt (dấu sắc)']),
  mkTv7('tv7-w16-7', 16, 'mươp', 'quả mướp xanh non nấu canh ngọt', 'mướp (dấu sắc)', ['mướp (dấu sắc)', 'mượp (dấu nặng)']),
  mkTv7('tv7-w16-8', 16, 'khoe', 'cơ thể khỏe mạnh nhờ chăm tập thể dục', 'khỏe (dấu hỏi)', ['khỏe (dấu hỏi)', 'khóe (dấu sắc)', 'khòe (dấu huyền)', 'khọe (dấu nặng)']),
  mkTv7('tv7-w16-9', 16, 'đương', 'con đường rộng sạch sẽ đến trường', 'đường (dấu huyền)', ['đường (dấu huyền)', 'đướng (dấu sắc)', 'đưởng (dấu hỏi)', 'đượng (dấu nặng)']),
  mkTv7('tv7-w16-10', 16, 'lươn', 'cánh chim bay lượn trên bầu trời', 'lượn (dấu nặng)', ['lượn (dấu nặng)', 'lườn (dấu huyền)', 'lướn (dấu sắc)', 'lưởn (dấu hỏi)']),

  // Tuần 17 (+8 -> 10 câu)
  mkTv7('tv7-w17-3', 17, 'toan', 'môn toán học về các con số', 'toán (dấu sắc)', ['toán (dấu sắc)', 'toàn (dấu huyền)', 'toản (dấu hỏi)', 'toạn (dấu nặng)']),
  mkTv7('tv7-w17-4', 17, 'huê', 'bông hoa huệ trắng tỏa hương thơm', 'huệ (dấu nặng)', ['huệ (dấu nặng)', 'huế (dấu sắc)', 'huề (dấu huyền)', 'huể (dấu hỏi)']),
  mkTv7('tv7-w17-5', 17, 'tuyêt', 'bông tuyết trắng mịn rơi mùa đông', 'tuyết (dấu sắc)', ['tuyết (dấu sắc)', 'tuyệt (dấu nặng)']),
  mkTv7('tv7-w17-6', 17, 'quat', 'chiếc quạt thổi gió mát mùa hè', 'quạt (dấu nặng)', ['quạt (dấu nặng)', 'quát (dấu sắc)']),
  mkTv7('tv7-w17-7', 17, 'thuy', 'chiếc tàu thủy chạy trên mặt biển', 'thủy (dấu hỏi)', ['thủy (dấu hỏi)', 'thúy (dấu sắc)', 'thùy (dấu huyền)', 'thụy (dấu nặng)']),
  mkTv7('tv7-w17-8', 17, 'luât', 'quy định chung cần tuân thủ khi đi đường', 'luật (dấu nặng)', ['luật (dấu nặng)', 'luất (dấu sắc)']),
  mkTv7('tv7-w17-9', 17, 'chuyên', 'câu chuyện cổ tích hay bà kể', 'chuyện (dấu nặng)', ['chuyện (dấu nặng)', 'chuyến (dấu sắc)', 'chuyền (dấu huyền)', 'chuyển (dấu hỏi)']),
  mkTv7('tv7-w17-10', 17, 'ngoai', 'ông bà ngoại yêu thương cháu nhỏ', 'ngoại (dấu nặng)', ['ngoại (dấu nặng)', 'ngoái (dấu sắc)', 'ngoài (dấu huyền)', 'ngoải (dấu hỏi)']),
];

// ============================================================================
// TV-9 BỔ SUNG: BẮT LỖI CHÍNH TẢ (Tuần 4–17: đủ tròn 10 câu/tuần; gợi ý CHỈ nêu quy tắc)
// ============================================================================
export const TV9_STD_EXTRA_HK1: WeeklySpellingQuestion[] = [
  // Tuần 4 (+5 -> 10 câu: c/k với âm <= Tuần 4)
  mkTv9('tv9-w4-6', 4, 'kể', 'cể', RULE_CK),
  mkTv9('tv9-w4-7', 4, 'kí', 'cí', RULE_CK),
  mkTv9('tv9-w4-8', 4, 'kê', 'cê', RULE_CK),
  mkTv9('tv9-w4-9', 4, 'cò', 'kò', RULE_CK),
  mkTv9('tv9-w4-10', 4, 'cô', 'kô', RULE_CK),

  // Tuần 5 (+5 -> 10 câu: g/gh, ng/ngh với âm <= Tuần 5)
  mkTv9('tv9-w5-6', 5, 'ghi', 'gi', RULE_GGH),
  mkTv9('tv9-w5-7', 5, 'gỗ', 'ghỗ', RULE_GGH),
  mkTv9('tv9-w5-8', 5, 'nghe', 'nge', RULE_NGNGH),
  mkTv9('tv9-w5-9', 5, 'nghé', 'ngé', RULE_NGNGH),
  mkTv9('tv9-w5-10', 5, 'ngủ', 'nghủ', RULE_NGNGH),

  // Tuần 6 (+8 -> 10 câu: c/k, g/gh, ng/ngh với âm/vần <= Tuần 6)
  mkTv9('tv9-w6-3', 6, 'cua bể', 'kua bể', RULE_CK),
  mkTv9('tv9-w6-4', 6, 'cưa gỗ', 'kưa gỗ', RULE_CK),
  mkTv9('tv9-w6-5', 6, 'cửa sổ', 'kửa sổ', RULE_CK),
  mkTv9('tv9-w6-6', 6, 'ngựa ô', 'nghựa ô', RULE_NGNGH),
  mkTv9('tv9-w6-7', 6, 'ghế đá', 'gế đá', RULE_GGH),
  mkTv9('tv9-w6-8', 6, 'nghe kể', 'nge kể', RULE_NGNGH),
  mkTv9('tv9-w6-9', 6, 'kẻ ô', 'cẻ ô', RULE_CK),
  mkTv9('tv9-w6-10', 6, 'gà tơ', 'ghà tơ', RULE_GGH),

  // Tuần 7 (+6 -> 10 câu: Bài 29 Luyện tập chính tả tổng hợp c/k, g/gh, ng/ngh)
  mkTv9('tv9-w7-5', 7, 'cô bé', 'kô bé', RULE_CK),
  mkTv9('tv9-w7-6', 7, 'ghi nhớ', 'gi nhớ', RULE_GGH),
  mkTv9('tv9-w7-7', 7, 'ngõ nhỏ', 'nghõ nhỏ', RULE_NGNGH),
  mkTv9('tv9-w7-8', 7, 'chú nghé', 'chú ngé', RULE_NGNGH),
  mkTv9('tv9-w7-9', 7, 'kì cọ', 'cì cọ', RULE_CK),
  mkTv9('tv9-w7-10', 7, 'ghẹ đỏ', 'gẹ đỏ', RULE_GGH),

  // Tuần 8 (+8 -> 10 câu: gắn vần Tuần 8 an, ăn, ân, on, ôn, ơn, en, ên, in, un, am, ăm, âm)
  mkTv9('tv9-w8-3', 8, 'cân đo', 'kân đo', RULE_CK),
  mkTv9('tv9-w8-4', 8, 'gần nhà', 'ghần nhà', RULE_GGH),
  mkTv9('tv9-w8-5', 8, 'ngọn đèn', 'nghọn đèn', RULE_NGNGH),
  mkTv9('tv9-w8-6', 8, 'kín cửa', 'cín cửa', RULE_CK),
  mkTv9('tv9-w8-7', 8, 'cà rốn', 'kà rốn', RULE_CK),
  mkTv9('tv9-w8-8', 8, 'gắn bó', 'ghắn bó', RULE_GGH),
  mkTv9('tv9-w8-9', 8, 'nghìn năm', 'ngìn năm', RULE_NGNGH),
  mkTv9('tv9-w8-10', 8, 'cầm đàn', 'kầm đàn', RULE_CK),

  // Tuần 9 (+8 -> 10 câu: gắn vần Tuần 9)
  mkTv9('tv9-w9-3', 9, 'cái kim', 'cái cim', RULE_CK),
  mkTv9('tv9-w9-4', 9, 'gối êm', 'ghối êm', RULE_GGH),
  mkTv9('tv9-w9-5', 9, 'ngồi chơi', 'nghồi chơi', RULE_NGNGH),
  mkTv9('tv9-w9-6', 9, 'gọi tên', 'ghọi tên', RULE_GGH),
  mkTv9('tv9-w9-7', 9, 'con cái', 'con kái', RULE_CK),
  mkTv9('tv9-w9-8', 9, 'kèm em', 'cèm em', RULE_CK),
  mkTv9('tv9-w9-9', 9, 'ngợi ca', 'nghợi ca', RULE_NGNGH),
  mkTv9('tv9-w9-10', 9, 'cây mai', 'kây mai', RULE_CK),

  // Tuần 10 (+8 -> 10 câu: gắn vần Tuần 10)
  mkTv9('tv9-w10-3', 10, 'gửi thư', 'ghửi thư', RULE_GGH),
  mkTv9('tv9-w10-4', 10, 'con cừu', 'con kừu', RULE_CK),
  mkTv9('tv9-w10-5', 10, 'kêu to', 'cêu to', RULE_CK),
  mkTv9('tv9-w10-6', 10, 'gạo mới', 'ghạo mới', RULE_GGH),
  mkTv9('tv9-w10-7', 10, 'ngửi mùi', 'nghửi mùi', RULE_NGNGH),
  mkTv9('tv9-w10-8', 10, 'cái cầu', 'cái kầu', RULE_CK),
  mkTv9('tv9-w10-9', 10, 'gội đầu', 'ghội đầu', RULE_GGH),
  mkTv9('tv9-w10-10', 10, 'ngôi sao', 'nghôi sao', RULE_NGNGH),

  // Tuần 11 (+8 -> 10 câu: gắn vần Tuần 11)
  mkTv9('tv9-w11-3', 11, 'cắt giấy', 'kắt giấy', RULE_CK),
  mkTv9('tv9-w11-4', 11, 'gốc cây', 'ghốc cây', RULE_GGH),
  mkTv9('tv9-w11-5', 11, 'ngọt lịm', 'nghọt lịm', RULE_NGNGH),
  mkTv9('tv9-w11-6', 11, 'bãi cát', 'bãi kát', RULE_CK),
  mkTv9('tv9-w11-7', 11, 'gặt lúa', 'ghặt lúa', RULE_GGH),
  mkTv9('tv9-w11-8', 11, 'ngắt lá', 'nghắt lá', RULE_NGNGH),
  mkTv9('tv9-w11-9', 11, 'con cóc', 'con kóc', RULE_CK),
  mkTv9('tv9-w11-10', 11, 'gác nhỏ', 'ghác nhỏ', RULE_GGH),

  // Tuần 12 (+8 -> 10 câu: gắn vần Tuần 12)
  mkTv9('tv9-w12-3', 12, 'gặp bạn', 'ghặp bạn', RULE_GGH),
  mkTv9('tv9-w12-4', 12, 'cất bút', 'kất bút', RULE_CK),
  mkTv9('tv9-w12-5', 12, 'ngập lụt', 'nghập lụt', RULE_NGNGH),
  mkTv9('tv9-w12-6', 12, 'kết hợp', 'cết hợp', RULE_CK),
  mkTv9('tv9-w12-7', 12, 'góp sức', 'ghóp sức', RULE_GGH),
  mkTv9('tv9-w12-8', 12, 'kết nạp', 'cết nạp', RULE_CK),
  mkTv9('tv9-w12-9', 12, 'cột cờ', 'kột cờ', RULE_CK),
  mkTv9('tv9-w12-10', 12, 'gấp giấy', 'ghấp giấy', RULE_GGH),

  // Tuần 13 (+8 -> 10 câu: gắn vần Tuần 13)
  mkTv9('tv9-w13-3', 13, 'ghép vần', 'gép vần', RULE_GGH),
  mkTv9('tv9-w13-4', 13, 'gạch đỏ', 'ghạch đỏ', RULE_GGH),
  mkTv9('tv9-w13-5', 13, 'ngành cây', 'nghành cây', RULE_NGNGH),
  mkTv9('tv9-w13-6', 13, 'kính mến', 'cính mến', RULE_CK),
  mkTv9('tv9-w13-7', 13, 'cánh chim', 'kánh chim', RULE_CK),
  mkTv9('tv9-w13-8', 13, 'gánh hàng', 'ghánh hàng', RULE_GGH),
  mkTv9('tv9-w13-9', 13, 'kẹp tóc', 'cẹp tóc', RULE_CK),
  mkTv9('tv9-w13-10', 13, 'ngẩng cao', 'nghẩng cao', RULE_NGNGH),

  // Tuần 14 (+8 -> 10 câu: gắn vần Tuần 14)
  mkTv9('tv9-w14-3', 14, 'kiếm tìm', 'ciếm tìm', RULE_CK),
  mkTv9('tv9-w14-4', 14, 'cổng làng', 'kổng làng', RULE_CK),
  mkTv9('tv9-w14-5', 14, 'gồng gánh', 'ghồng gánh', RULE_GGH),
  mkTv9('tv9-w14-6', 14, 'ngừng lại', 'nghừng lại', RULE_NGNGH),
  mkTv9('tv9-w14-7', 14, 'cung tên', 'kung tên', RULE_CK),
  mkTv9('tv9-w14-8', 14, 'kiên trì', 'ciên trì', RULE_CK),
  mkTv9('tv9-w14-9', 14, 'nghiệm thu', 'ngiệm thu', RULE_NGNGH),
  mkTv9('tv9-w14-10', 14, 'gọi ong', 'ghọi ong', RULE_GGH),

  // Tuần 15 (+8 -> 10 câu: gắn vần Tuần 15)
  mkTv9('tv9-w15-3', 15, 'nụ cười', 'nụ kười', RULE_CK),
  mkTv9('tv9-w15-4', 15, 'con người', 'con nghười', RULE_NGNGH),
  mkTv9('tv9-w15-5', 15, 'cuộn dây', 'kuộn dây', RULE_CK),
  mkTv9('tv9-w15-6', 15, 'guốc gỗ', 'ghuốc gỗ', RULE_GGH),
  mkTv9('tv9-w15-7', 15, 'người lớn', 'nghười lớn', RULE_NGNGH),
  mkTv9('tv9-w15-8', 15, 'cưỡi ngựa', 'kưỡi ngựa', RULE_CK),
  mkTv9('tv9-w15-9', 15, 'cuối ngày', 'kuối ngày', RULE_CK),
  mkTv9('tv9-w15-10', 15, 'gần gũi', 'ghần gũi', RULE_GGH),

  // Tuần 16 (+8 -> 10 câu: gắn vần Tuần 16)
  mkTv9('tv9-w16-3', 16, 'cước phí', 'kước phí', RULE_CK),
  mkTv9('tv9-w16-4', 16, 'ngược gió', 'nghược gió', RULE_NGNGH),
  mkTv9('tv9-w16-5', 16, 'cười tươi', 'kười tươi', RULE_CK),
  mkTv9('tv9-w16-6', 16, 'gượng dậy', 'ghượng dậy', RULE_GGH),
  mkTv9('tv9-w16-7', 16, 'ngước nhìn', 'nghước nhìn', RULE_NGNGH),
  mkTv9('tv9-w16-8', 16, 'cườm đẹp', 'kườm đẹp', RULE_CK),
  mkTv9('tv9-w16-9', 16, 'gương mẫu', 'ghương mẫu', RULE_GGH),
  mkTv9('tv9-w16-10', 16, 'cơm nước', 'kơm nước', RULE_CK),

  // Tuần 17 (+8 -> 10 câu: gắn vần Tuần 17)
  mkTv9('tv9-w17-3', 17, 'bé ngoan', 'bé nghoan', RULE_NGNGH),
  mkTv9('tv9-w17-4', 17, 'ông ngoại', 'ông nghoại', RULE_NGNGH),
  mkTv9('tv9-w17-5', 17, 'kết đoàn', 'cết đoàn', RULE_CK),
  mkTv9('tv9-w17-6', 17, 'ghi chép', 'gi chép', RULE_GGH),
  mkTv9('tv9-w17-7', 17, 'nghe chuyện', 'nge chuyện', RULE_NGNGH),
  mkTv9('tv9-w17-8', 17, 'cả tuần', 'kả tuần', RULE_CK),
  mkTv9('tv9-w17-9', 17, 'gọn gàng', 'ghọn gàng', RULE_GGH),
  mkTv9('tv9-w17-10', 17, 'kiến thức', 'ciến thức', RULE_CK),
];
