/**
 * Ngân hàng câu hỏi MỨC 1 – NHẬN BIẾT (Tuần 1 – Tuần 18) – Tiếng Việt lớp 1 Học kì I
 * Bám sát tuyệt đối tài liệu phân phối chương trình PDF (trang 1–11), bộ sách Kết nối tri thức với cuộc sống.
 *
 * Phân bổ:
 * - Tuần 1 (Làm quen): 15 câu (tv-1: 5, tv-2: 5, tv-3: 5) — làm quen chữ cái & âm thanh qua nghe – nhìn tranh.
 * - Tuần 2–7 (Âm, chữ cái, dấu thanh & 3 vần ia, ua, ưa): 15 câu/tuần (tv-1: 4, tv-2: 4, tv-3: 3, tv-8: 4).
 * - Tuần 8–17 (Học vần Bài 31–79): 15 câu/tuần (tv-2: 5, tv-3: 5, tv-8: 5) — 3 dạng bài Nhận biết mỗi tuần.
 * - Tuần 18: Kết hợp cùng kho ôn tập tổng hợp gốc cuối HK I.
 */

import type { ChuCaiQuestion } from './questions';
import type { AudioLetterQuestion, MatchLetterImageQuestion } from './questionsAll';
import {
  TV1_STD_EXTRA_HK1,
  TV2_STD_EXTRA_HK1,
  TV3_STD_EXTRA_HK1,
  TV8_STD_EXTRA_HK1,
} from './questionsVnHk1StdNB';
import {
  TV1_EXP20_HK1,
  TV2_EXP20_HK1,
  TV8_EXP20_HK1,
} from './questionsVnHk1Exp20NB';

export interface WeeklyChuCaiQuestion extends ChuCaiQuestion {
  week: number;
}

export interface WeeklyAudioLetterQuestion extends AudioLetterQuestion {
  week: number;
  isWordOrRhymeMode?: boolean;
}

export interface WeeklyMatchLetterQuestion extends MatchLetterImageQuestion {
  week: number;
  matchMode?: 'initial' | 'rhyme';
}

export interface WeeklySpellingMachineQuestion {
  id: string;
  week: number;
  firstSound: string;
  rhyme: string;
  tone: string;
  result: string;
  options: string[];
  prompt: string;
  hint: string;
  imageEmoji?: string;
}

// Helper tạo câu tv-1 gọn, chuẩn hóa
function mkTv1(
  id: string,
  week: number,
  targetLetter: string,
  audioPronunciation: string,
  options: string[],
  hint: string
): WeeklyChuCaiQuestion {
  return {
    id,
    week,
    targetLetter,
    targetLetterUpper: targetLetter.toLocaleUpperCase('vi-VN'),
    audioPronunciation,
    options,
    prompt: 'Bé hãy nghe và chọn bông hoa mang chữ cái vừa nghe nhé!',
    hint,
  };
}

// Helper tạo câu tv-2 (Âm/chữ Tuần 1-7 & Tiếng chứa vần mới Tuần 8-17)
function mkTv2(
  id: string,
  week: number,
  soundToSpeak: string,
  correctLetter: string,
  options: string[],
  hint: string,
  isWordOrRhymeMode = false
): WeeklyAudioLetterQuestion {
  return {
    id,
    week,
    soundToSpeak,
    correctLetter,
    options,
    prompt: isWordOrRhymeMode
      ? 'Bé hãy bấm loa nghe Ong Vàng đọc rồi chọn đúng tiếng vừa nghe nhé!'
      : 'Bé hãy bấm loa nghe Ong Vàng đọc âm rồi chọn đúng con chữ nhé!',
    hint,
    isWordOrRhymeMode,
  };
}

// Helper tạo câu tv-3 (Nhận diện âm đầu Tuần 1-7 & Nhận diện vần Tuần 8-17)
function mkTv3Initial(
  id: string,
  week: number,
  imageEmoji: string,
  itemName: string,
  correctLetter: string,
  options: string[]
): WeeklyMatchLetterQuestion {
  const lower = itemName.toLocaleLowerCase('vi-VN');
  return {
    id,
    week,
    imageEmoji,
    itemName,
    correctLetter,
    options,
    matchMode: 'initial',
    prompt: `Tiếng “${lower}” bắt đầu bằng âm nào?`,
    hint: `Con hãy đọc chậm tiếng “${lower}” và lắng nghe âm đầu tiên nhé!`,
  };
}

function mkTv3Rhyme(
  id: string,
  week: number,
  imageEmoji: string,
  itemName: string,
  correctRhyme: string,
  options: string[]
): WeeklyMatchLetterQuestion {
  const lower = itemName.toLocaleLowerCase('vi-VN');
  return {
    id,
    week,
    imageEmoji,
    itemName,
    correctLetter: correctRhyme,
    options,
    matchMode: 'rhyme',
    prompt: `Quan sát tranh và chọn vần có trong tiếng “${lower}” nhé!`,
    hint: `Con hãy đọc chậm tiếng “${lower}” và tách phần vần đứng sau âm đầu nhé!`,
  };
}

// Helper tạo câu tv-8 (Nhận diện tiếng ghép từ âm đầu + vần + dấu thanh)
function mkTv8(
  id: string,
  week: number,
  firstSound: string,
  rhyme: string,
  tone: string,
  result: string,
  options: string[],
  imageEmoji: string
): WeeklySpellingMachineQuestion {
  const toneGuide =
    tone === 'không dấu' || tone === 'ngang'
      ? 'không thêm dấu thanh'
      : `rồi thêm dấu ${tone}`;
  return {
    id,
    week,
    firstSound,
    rhyme,
    tone,
    result,
    options,
    imageEmoji,
    prompt: 'Bé hãy ghép các âm và dấu thanh để tạo thành tiếng đúng nhé!',
    hint: firstSound
      ? `Con hãy ghép âm đầu “${firstSound}” với vần “${rhyme}”, ${toneGuide} để tìm tiếng đúng nhé!`
      : `Con hãy giữ nguyên vần “${rhyme}”, ${toneGuide} để tìm tiếng đúng nhé!`,
  };
}

// ============================================================================
// TV-1: TÌM CHỮ CÁI BÍ MẬT (Tuần 1–7: 29 câu chuẩn theo tiến độ từng tuần)
// ============================================================================
export const TV1_WEEKLY_HK1: WeeklyChuCaiQuestion[] = [
  // Tuần 1 (Làm quen bảng chữ cái – 5 câu)
  mkTv1('tv1-w1-1', 1, 'a', 'a', ['a', 'b', 'c', 'o'], 'Chữ này có nét cong tròn và nét móc bên phải.'),
  mkTv1('tv1-w1-2', 1, 'b', 'bờ', ['b', 'a', 'c', 'e'], 'Chữ này có nét cao bên trái và nét cong ở phía dưới bên phải.'),
  mkTv1('tv1-w1-3', 1, 'c', 'cờ', ['c', 'o', 'e', 'a'], 'Chữ này giống một vầng trăng khuyết mở sang bên phải.'),
  mkTv1('tv1-w1-4', 1, 'o', 'o', ['o', 'a', 'c', 'e'], 'Chữ này tròn xoe như quả trứng gà.'),
  mkTv1('tv1-w1-5', 1, 'e', 'e', ['e', 'o', 'a', 'c'], 'Chữ này có vòng tròn nhỏ và nét cong mềm mại.'),

  // Tuần 2 (a, b, c, e, ê – 4 câu)
  mkTv1('tv1-w2-1', 2, 'a', 'a', ['a', 'b', 'c', 'e'], 'Chữ này có nét cong tròn khép kín và nét móc ngược.'),
  mkTv1('tv1-w2-2', 2, 'b', 'bờ', ['a', 'b', 'c', 'ê'], 'Chữ này có nét thẳng cao bên trái và bụng tròn bên phải.'),
  mkTv1('tv1-w2-3', 2, 'c', 'cờ', ['b', 'c', 'e', 'ê'], 'Chữ này cong mở sang phải như vầng trăng khuyết.'),
  mkTv1('tv1-w2-4', 2, 'ê', 'ê', ['e', 'ê', 'a', 'c'], 'Chữ này giống chữ e nhưng có thêm chiếc mũ nhỏ trên đầu.'),

  // Tuần 3 (o, ô, d, đ, ơ – 4 câu)
  mkTv1('tv1-w3-1', 3, 'o', 'o', ['o', 'ô', 'ơ', 'c'], 'Chữ này tròn đều như quả trứng gà, không có mũ hay râu.'),
  mkTv1('tv1-w3-2', 3, 'ô', 'ô', ['o', 'ô', 'ơ', 'ê'], 'Chữ này tròn như chữ o và đội thêm chiếc mũ nhọn trên đầu.'),
  mkTv1('tv1-w3-3', 3, 'ơ', 'ơ', ['o', 'ô', 'ơ', 'a'], 'Chữ này tròn như chữ o và có thêm một chiếc râu nhỏ bên phải.'),
  mkTv1('tv1-w3-4', 3, 'đ', 'đờ', ['d', 'đ', 'b', 'o'], 'Chữ này giống chữ d nhưng có thêm nét gạch ngang ở phía trên.'),

  // Tuần 4 (i, k, h, l, u, ư – 4 câu)
  mkTv1('tv1-w4-1', 4, 'k', 'ca', ['k', 'h', 'l', 'c'], 'Chữ này có nét cao và nét thắt nhỏ ở giữa.'),
  mkTv1('tv1-w4-2', 4, 'h', 'hờ', ['h', 'k', 'l', 'b'], 'Chữ này có nét cao bên trái và nét móc hai đầu bên phải.'),
  mkTv1('tv1-w4-3', 4, 'l', 'lờ', ['l', 'i', 'h', 'k'], 'Chữ này gồm một nét cao thẳng đứng.'),
  mkTv1('tv1-w4-4', 4, 'ư', 'ư', ['u', 'ư', 'ơ', 'i'], 'Chữ này giống chữ u và có thêm chiếc râu nhỏ bên phải.'),

  // Tuần 5 (m, n, g – 4 câu)
  mkTv1('tv1-w5-1', 5, 'm', 'mờ', ['m', 'n', 'u', 'h'], 'Chữ này có ba nét móc liền nhau.'),
  mkTv1('tv1-w5-2', 5, 'n', 'nờ', ['n', 'm', 'u', 'h'], 'Chữ này có hai nét móc xuôi, ít hơn chữ m một nét.'),
  mkTv1('tv1-w5-3', 5, 'g', 'gờ', ['g', 'd', 'đ', 'c'], 'Chữ này có nét tròn ở trên và nét khuyết kéo xuống dưới.'),
  mkTv1('tv1-w5-4', 5, 'i', 'i', ['i', 'l', 'n', 'm'], 'Chữ này ngắn gọn và có một dấu chấm tròn nhỏ phía trên.'),

  // Tuần 6 (r, s, t – 4 câu)
  mkTv1('tv1-w6-1', 6, 'r', 'rờ', ['r', 'n', 's', 't'], 'Chữ này có nét thắt nhỏ xinh ở phía trên.'),
  mkTv1('tv1-w6-2', 6, 's', 'sờ', ['s', 'r', 'c', 't'], 'Chữ này uốn cong mềm mại hai chiều.'),
  mkTv1('tv1-w6-3', 6, 't', 'tờ', ['t', 'l', 'i', 'r'], 'Chữ này có nét thẳng đứng và nét gạch ngang ngắn ở trên.'),
  mkTv1('tv1-w6-4', 6, 'u', 'u', ['u', 'ư', 'n', 'r'], 'Chữ này có nét móc ngược và không có râu bên phải.'),

  // Tuần 7 (p, q, v, x, y – 4 câu)
  mkTv1('tv1-w7-1', 7, 'p', 'pờ', ['p', 'q', 'b', 'd'], 'Chữ này có nét thẳng kéo xuống dưới bên trái và nét cong bên phải.'),
  mkTv1('tv1-w7-2', 7, 'v', 'vờ', ['v', 'u', 'y', 'r'], 'Chữ này gồm hai nét xiên chụm nhọn ở phía dưới.'),
  mkTv1('tv1-w7-3', 7, 'x', 'xờ', ['x', 's', 'v', 'k'], 'Chữ này gồm hai nét chéo cắt nhau ở giữa.'),
  mkTv1('tv1-w7-4', 7, 'y', 'i dài', ['y', 'i', 'v', 'g'], 'Chữ này có nét kéo dài xuống phía dưới.'),
  ...TV1_STD_EXTRA_HK1,
  ...TV1_EXP20_HK1,
];

// ============================================================================
// TV-2: NGHE ÂM – CHỌN CHỮ / NGHE TIẾNG – CHỌN ĐÚNG (Tuần 1–17: 79 câu)
// ============================================================================
export const TV2_WEEKLY_HK1: WeeklyAudioLetterQuestion[] = [
  // Tuần 1 (Làm quen – 5 câu)
  mkTv2('tv2-w1-1', 1, 'a', 'a', ['a', 'o', 'e', 'c'], 'Lắng nghe âm mở rộng miệng quen thuộc nhé!'),
  mkTv2('tv2-w1-2', 1, 'bờ', 'b', ['b', 'c', 'a', 'o'], 'Lắng nghe âm bật môi nhẹ nhàng nhé!'),
  mkTv2('tv2-w1-3', 1, 'cờ', 'c', ['c', 'b', 'o', 'e'], 'Con chữ giống vầng trăng khuyết mở sang phải.'),
  mkTv2('tv2-w1-4', 1, 'o', 'o', ['o', 'a', 'c', 'e'], 'Con chữ tròn đều như quả trứng gà.'),
  mkTv2('tv2-w1-5', 1, 'ô', 'ô', ['ô', 'o', 'a', 'e'], 'Con chữ tròn có đội thêm chiếc mũ nhỏ.'),

  // Tuần 2 (a, b, c, e, ê – 4 câu)
  mkTv2('tv2-w2-1', 2, 'a', 'a', ['a', 'e', 'ê', 'c'], 'Nghe kỹ âm đọc để chọn đúng con chữ nhé!'),
  mkTv2('tv2-w2-2', 2, 'bờ', 'b', ['b', 'c', 'a', 'e'], 'Âm đầu xuất hiện trong tiếng bà, bé, bê.'),
  mkTv2('tv2-w2-3', 2, 'cờ', 'c', ['c', 'b', 'e', 'ê'], 'Âm đầu xuất hiện trong tiếng cá, cà.'),
  mkTv2('tv2-w2-4', 2, 'e', 'e', ['e', 'ê', 'a', 'c'], 'Con chữ không đội mũ trên đầu.'),

  // Tuần 3 (o, ô, d, đ, ơ – 4 câu)
  mkTv2('tv2-w3-1', 3, 'dờ', 'd', ['d', 'đ', 'b', 'o'], 'Con chữ không có nét gạch ngang ở trên.'),
  mkTv2('tv2-w3-2', 3, 'đờ', 'đ', ['đ', 'd', 'b', 'ô'], 'Con chữ có thêm nét gạch ngang ở phía trên.'),
  mkTv2('tv2-w3-3', 3, 'ô', 'ô', ['ô', 'o', 'ơ', 'ê'], 'Con chữ tròn có đội mũ nhọn trên đầu.'),
  mkTv2('tv2-w3-4', 3, 'ơ', 'ơ', ['ơ', 'o', 'ô', 'a'], 'Con chữ tròn có thêm chiếc râu nhỏ bên phải.'),

  // Tuần 4 (i, k, h, l, u, ư, ch, kh – 4 câu)
  mkTv2('tv2-w4-1', 4, 'chờ', 'ch', ['ch', 'kh', 'c', 'h'], 'Âm ghép gồm hai chữ cái, xuất hiện trong tiếng chó, chả.'),
  mkTv2('tv2-w4-2', 4, 'khờ', 'kh', ['kh', 'ch', 'k', 'h'], 'Âm ghép xuất hiện trong tiếng khỉ, khế.'),
  mkTv2('tv2-w4-3', 4, 'i', 'i', ['i', 'u', 'ư', 'l'], 'Con chữ có một chấm tròn nhỏ trên đầu.'),
  mkTv2('tv2-w4-4', 4, 'u', 'u', ['u', 'ư', 'o', 'ô'], 'Con chữ không có chiếc râu bên phải.'),

  // Tuần 5 (m, n, g, gi, gh, nh, ng, ngh – 4 câu)
  mkTv2('tv2-w5-1', 5, 'giờ', 'gi', ['gi', 'g', 'gh', 'd'], 'Âm ghép có trong tiếng giỏ, gió.'),
  mkTv2('tv2-w5-2', 5, 'nhờ', 'nh', ['nh', 'ng', 'n', 'm'], 'Âm ghép có trong tiếng nho, nhà.'),
  mkTv2('tv2-w5-3', 5, 'ngờ', 'ng', ['ng', 'nh', 'g', 'n'], 'Âm ghép có trong tiếng ngô, ngủ.'),
  mkTv2('tv2-w5-4', 5, 'ghờ', 'gh', ['gh', 'g', 'kh', 'ch'], 'Âm ghép thường đứng trước e, ê, i (như ghế, ghẹ).'),

  // Tuần 6 (r, s, t, tr, th, ia, ua, ưa – 4 câu)
  mkTv2('tv2-w6-1', 6, 'trờ', 'tr', ['tr', 'ch', 't', 'th'], 'Âm ghép có trong tiếng tre, trà.'),
  mkTv2('tv2-w6-2', 6, 'thờ', 'th', ['th', 't', 'tr', 'ch'], 'Âm ghép có trong tiếng thỏ, thư.'),
  mkTv2('tv2-w6-3', 6, 'mía', 'mía', ['mía', 'múa', 'mưa', 'mùa'], 'Lắng nghe vần cuối của tiếng vừa đọc nhé!', true),
  mkTv2('tv2-w6-4', 6, 'rùa', 'rùa', ['rùa', 'rìa', 'rửa', 'rủ'], 'Lắng nghe thật kỹ vần và dấu thanh của tiếng nhé!', true),

  // Tuần 7 (ph, qu, v, x, y – 4 câu)
  mkTv2('tv2-w7-1', 7, 'phờ', 'ph', ['ph', 'qu', 'v', 'p'], 'Âm ghép có trong tiếng phở, phố.'),
  mkTv2('tv2-w7-2', 7, 'quờ', 'qu', ['qu', 'ph', 'g', 'c'], 'Âm ghép có trong tiếng quà, quê.'),
  mkTv2('tv2-w7-3', 7, 'vờ', 'v', ['v', 'x', 'r', 's'], 'Âm đầu có trong tiếng vở, ve.'),
  mkTv2('tv2-w7-4', 7, 'xờ', 'x', ['x', 's', 'v', 'c'], 'Âm đầu có trong tiếng xe, xô.'),

  // Tuần 8 (an, ăn, ân, on, ôn, ơn, en, ên, in, un, am, ăm, âm – 5 câu)
  mkTv2('tv2-w8-1', 8, 'bàn', 'bàn', ['bàn', 'bần', 'bồn', 'bền'], 'Lắng nghe vần đứng sau âm đầu b nhé!', true),
  mkTv2('tv2-w8-2', 8, 'rắn', 'rắn', ['rắn', 'rấn', 'rén', 'rốn'], 'Chú ý phân biệt vần ăn với ân và ôn nhé!', true),
  mkTv2('tv2-w8-3', 8, 'sen', 'sen', ['sen', 'sên', 'sin', 'sun'], 'Lắng nghe nguyên âm giữa của tiếng nhé!', true),
  mkTv2('tv2-w8-4', 8, 'cam', 'cam', ['cam', 'căm', 'câm', 'còn'], 'Lắng nghe âm cuối khép môi của tiếng nhé!', true),
  mkTv2('tv2-w8-5', 8, 'nhện', 'nhện', ['nhện', 'nhẹn', 'nhịn', 'nhộn'], 'Chú ý nghe kỹ vần ên và dấu nặng nhé!', true),

  // Tuần 9 (om, ôm, ơm, em, êm, im, um, ai, ay, ây, oi, ôi, ơi – 5 câu)
  mkTv2('tv2-w9-1', 9, 'tôm', 'tôm', ['tôm', 'tom', 'tơm', 'tím'], 'Nghe kỹ nguyên âm ô trong tiếng vừa đọc nhé!', true),
  mkTv2('tv2-w9-2', 9, 'chim', 'chim', ['chim', 'chem', 'chêm', 'chùm'], 'Lắng nghe vần có âm i đứng trước m nhé!', true),
  mkTv2('tv2-w9-3', 9, 'mây', 'mây', ['mây', 'may', 'mai', 'môi'], 'Chú ý phân biệt vần ây, ay và ai nhé!', true),
  mkTv2('tv2-w9-4', 9, 'voi', 'voi', ['voi', 'vôi', 'vơi', 'vai'], 'Chú ý phân biệt vần oi, ôi và ơi nhé!', true),
  mkTv2('tv2-w9-5', 9, 'kem', 'kem', ['kem', 'kèm', 'kim', 'kêm'], 'Lắng nghe vần và thanh điệu của tiếng nhé!', true),

  // Tuần 10 (ui, ưi, ao, eo, au, âu, êu, iu, ưu – 5 câu)
  mkTv2('tv2-w10-1', 10, 'núi', 'núi', ['núi', 'nửi', 'nói', 'nôi'], 'Lắng nghe vần ui có trong tiếng nhé!', true),
  mkTv2('tv2-w10-2', 10, 'táo', 'táo', ['táo', 'téo', 'táu', 'tấu'], 'Nghe kỹ vần kết thúc bằng âm o nhé!', true),
  mkTv2('tv2-w10-3', 10, 'mèo', 'mèo', ['mèo', 'mào', 'màu', 'mêu'], 'Nghe kỹ vần eo có trong tiếng nhé!', true),
  mkTv2('tv2-w10-4', 10, 'gấu', 'gấu', ['gấu', 'gáu', 'gáo', 'gửi'], 'Chú ý phân biệt vần âu và au nhé!', true),
  mkTv2('tv2-w10-5', 10, 'cừu', 'cừu', ['cừu', 'cứu', 'cầu', 'củi'], 'Nghe kỹ vần ưu và dấu huyền nhé!', true),

  // Tuần 11 (ac, ăc, âc, oc, ôc, uc, ưc, at, ăt, ât, ot, ôt, ơt – 5 câu)
  mkTv2('tv2-w11-1', 11, 'bác', 'bác', ['bác', 'bắc', 'bấc', 'bát'], 'Nghe kỹ vần kết thúc bằng c hay t nhé!', true),
  mkTv2('tv2-w11-2', 11, 'sóc', 'sóc', ['sóc', 'sốc', 'súc', 'sức'], 'Phân biệt vần oc, ôc, uc và ưc nhé!', true),
  mkTv2('tv2-w11-3', 11, 'bát', 'bát', ['bát', 'bắt', 'bất', 'bác'], 'Nghe kỹ âm cuối t và nguyên âm a nhé!', true),
  mkTv2('tv2-w11-4', 11, 'rốt', 'rốt', ['rốt', 'rót', 'rớt', 'rắt'], 'Phân biệt vần ôt, ot, ơt và ăt nhé!', true),
  mkTv2('tv2-w11-5', 11, 'cúc', 'cúc', ['cúc', 'cóc', 'cốc', 'cất'], 'Nghe kỹ vần uc có trong tiếng vừa đọc nhé!', true),

  // Tuần 12 (et, êt, it, ut, ưt, ap, ăp, âp, op, ôp, ơp – 5 câu)
  mkTv2('tv2-w12-1', 12, 'tết', 'tết', ['tết', 'tét', 'tít', 'tút'], 'Phân biệt vần êt, et và it nhé!', true),
  mkTv2('tv2-w12-2', 12, 'vịt', 'vịt', ['vịt', 'vẹt', 'vệt', 'vụt'], 'Nghe kỹ vần it và dấu nặng nhé!', true),
  mkTv2('tv2-w12-3', 12, 'bút', 'bút', ['bút', 'bứt', 'bít', 'bét'], 'Phân biệt vần ut và ưt nhé!', true),
  mkTv2('tv2-w12-4', 12, 'cặp', 'cặp', ['cặp', 'cạp', 'cập', 'cọp'], 'Nghe kỹ vần ăp kết thúc bằng âm p nhé!', true),
  mkTv2('tv2-w12-5', 12, 'hộp', 'hộp', ['hộp', 'họp', 'hợp', 'hấp'], 'Phân biệt vần ôp, op và ơp nhé!', true),

  // Tuần 13 (ep, êp, ip, up, anh, ênh, inh, ach, êch, ich, ang, ăng, âng – 5 câu)
  mkTv2('tv2-w13-1', 13, 'dép', 'dép', ['dép', 'dếp', 'dịp', 'dúp'], 'Phân biệt vần ep, êp, ip và up nhé!', true),
  mkTv2('tv2-w13-2', 13, 'bánh', 'bánh', ['bánh', 'bênh', 'bình', 'bảng'], 'Nghe kỹ vần anh trong tiếng nhé!', true),
  mkTv2('tv2-w13-3', 13, 'sách', 'sách', ['sách', 'sạch', 'xích', 'ếch'], 'Nghe kỹ vần ach và dấu sắc nhé!', true),
  mkTv2('tv2-w13-4', 13, 'ếch', 'ếch', ['ếch', 'ách', 'ích', 'ánh'], 'Phân biệt vần êch, ach và ich nhé!', true),
  mkTv2('tv2-w13-5', 13, 'trăng', 'trăng', ['trăng', 'trang', 'trâng', 'tranh'], 'Phân biệt vần ăng, ang và âng nhé!', true),

  // Tuần 14 (ong, ông, ung, ưng, iêc, iên, iêp, iêng, iêm, iêt, iêu, yêu – 5 câu)
  mkTv2('tv2-w14-1', 14, 'ong', 'ong', ['ong', 'ông', 'ung', 'ưng'], 'Phân biệt vần ong, ông, ung và ưng nhé!', true),
  mkTv2('tv2-w14-2', 14, 'sông', 'sông', ['sông', 'song', 'sung', 'sưng'], 'Nghe kỹ vần ông trong tiếng vừa đọc nhé!', true),
  mkTv2('tv2-w14-3', 14, 'biển', 'biển', ['biển', 'biếc', 'biết', 'biểu'], 'Nghe kỹ vần iên và dấu hỏi nhé!', true),
  mkTv2('tv2-w14-4', 14, 'diều', 'diều', ['diều', 'diềm', 'diễn', 'diệt'], 'Nghe kỹ vần iêu trong tiếng nhé!', true),
  mkTv2('tv2-w14-5', 14, 'tiếng', 'tiếng', ['tiếng', 'tiến', 'tiết', 'tiếp'], 'Nghe kỹ vần iêng kết thúc bằng ng nhé!', true),

  // Tuần 15 (uôi, uôm, uôc, uôt, uôn, uông, ươi, ươu – 5 câu)
  mkTv2('tv2-w15-1', 15, 'chuối', 'chuối', ['chuối', 'chuỗi', 'chuột', 'chuông'], 'Nghe kỹ vần uôi trong tiếng nhé!', true),
  mkTv2('tv2-w15-2', 15, 'buồm', 'buồm', ['buồm', 'buồn', 'buộc', 'buông'], 'Nghe kỹ vần uôm kết thúc bằng m nhé!', true),
  mkTv2('tv2-w15-3', 15, 'chuột', 'chuột', ['chuột', 'chuộc', 'chuối', 'chuông'], 'Nghe kỹ vần uôt kết thúc bằng t nhé!', true),
  mkTv2('tv2-w15-4', 15, 'bưởi', 'bưởi', ['bưởi', 'bướu', 'buổi', 'buồn'], 'Nghe kỹ vần ươi và dấu hỏi nhé!', true),
  mkTv2('tv2-w15-5', 15, 'hươu', 'hươu', ['hươu', 'hưới', 'huôn', 'cuốn'], 'Nghe kỹ vần ươu trong tiếng nhé!', true),

  // Tuần 16 (ươc, ươt, ươm, ươp, ươn, ương, oa, oe – 5 câu)
  mkTv2('tv2-w16-1', 16, 'thước', 'thước', ['thước', 'thướt', 'thương', 'thướm'], 'Nghe kỹ vần ươc kết thúc bằng c nhé!', true),
  mkTv2('tv2-w16-2', 16, 'bướm', 'bướm', ['bướm', 'bướp', 'bươn', 'bước'], 'Nghe kỹ vần ươm trong tiếng nhé!', true),
  mkTv2('tv2-w16-3', 16, 'trường', 'trường', ['trường', 'trườn', 'trước', 'trượt'], 'Nghe kỹ vần ương và dấu huyền nhé!', true),
  mkTv2('tv2-w16-4', 16, 'hoa', 'hoa', ['hoa', 'hoe', 'hòa', 'họa'], 'Nghe kỹ vần oa và thanh ngang nhé!', true),
  mkTv2('tv2-w16-5', 16, 'xoe', 'xoe', ['xoe', 'xoa', 'xòe', 'xóa'], 'Nghe kỹ vần oe không dấu nhé!', true),

  // Tuần 17 (oan, oăn, oat, oăt, oai, uê, uy, uân, uât, uyên, uyêt – 5 câu)
  mkTv2('tv2-w17-1', 17, 'toán', 'toán', ['toán', 'toát', 'toài', 'toăn'], 'Nghe kỹ vần oan trong tiếng nhé!', true),
  mkTv2('tv2-w17-2', 17, 'xoài', 'xoài', ['xoài', 'xoàn', 'xoắn', 'xoát'], 'Nghe kỹ vần oai và dấu huyền nhé!', true),
  mkTv2('tv2-w17-3', 17, 'huệ', 'huệ', ['huệ', 'huy', 'huân', 'huất'], 'Nghe kỹ vần uê và dấu nặng nhé!', true),
  mkTv2('tv2-w17-4', 17, 'xuân', 'xuân', ['xuân', 'xuất', 'xuyên', 'xoan'], 'Nghe kỹ vần uân trong tiếng nhé!', true),
  mkTv2('tv2-w17-5', 17, 'thuyền', 'thuyền', ['thuyền', 'thuyết', 'thuận', 'thuế'], 'Nghe kỹ vần uyên và dấu huyền nhé!', true),
  ...TV2_STD_EXTRA_HK1,
  ...TV2_EXP20_HK1,
];

// ============================================================================
// TV-3: GHÉP CHỮ / VẦN VỚI HÌNH ẢNH (Tuần 1–17: 73 câu)
// ============================================================================
export const TV3_WEEKLY_HK1: WeeklyMatchLetterQuestion[] = [
  // Tuần 1 (Làm quen nhận diện chữ cái đầu qua tranh quen thuộc – 5 câu)
  mkTv3Initial('tv3-w1-1', 1, '🐟', 'cá', 'c', ['c', 'b', 'a', 'o']),
  mkTv3Initial('tv3-w1-2', 1, '🐄', 'bò', 'b', ['b', 'c', 'a', 'o']),
  mkTv3Initial('tv3-w1-3', 1, '🐝', 'ong', 'o', ['o', 'a', 'e', 'c']),
  mkTv3Initial('tv3-w1-4', 1, '☂️', 'ô', 'ô', ['ô', 'o', 'a', 'e']),
  mkTv3Initial('tv3-w1-5', 1, '👶', 'bé', 'b', ['b', 'c', 'e', 'a']),

  // Tuần 2 (a, b, c, e, ê – 3 câu)
  mkTv3Initial('tv3-w2-1', 2, '🐟', 'cá', 'c', ['c', 'b', 'a', 'e']),
  mkTv3Initial('tv3-w2-2', 2, '👵', 'bà', 'b', ['b', 'c', 'a', 'ê']),
  mkTv3Initial('tv3-w2-3', 2, '🍆', 'cà', 'c', ['c', 'b', 'e', 'ê']),

  // Tuần 3 (o, ô, d, đ, ơ – 3 câu)
  mkTv3Initial('tv3-w3-1', 3, '🐐', 'dê', 'd', ['d', 'đ', 'b', 'c']),
  mkTv3Initial('tv3-w3-2', 3, '🔴', 'đỏ', 'đ', ['đ', 'd', 'b', 'c']),
  mkTv3Initial('tv3-w3-3', 3, '🐄', 'bò', 'b', ['b', 'd', 'đ', 'c']),

  // Tuần 4 (i, k, h, l, u, ư, ch, kh – 3 câu)
  mkTv3Initial('tv3-w4-1', 4, '🍃', 'lá', 'l', ['l', 'h', 'k', 'c']),
  mkTv3Initial('tv3-w4-2', 4, '🐶', 'chó', 'ch', ['ch', 'kh', 'c', 'h']),
  mkTv3Initial('tv3-w4-3', 4, '🐵', 'khỉ', 'kh', ['kh', 'ch', 'k', 'h']),

  // Tuần 5 (m, n, g, gi, gh, nh, ng, ngh – 3 câu)
  mkTv3Initial('tv3-w5-1', 5, '🐓', 'gà', 'g', ['g', 'gh', 'c', 'ng']),
  mkTv3Initial('tv3-w5-2', 5, '🍇', 'nho', 'nh', ['nh', 'ng', 'n', 'm']),
  mkTv3Initial('tv3-w5-3', 5, '🌽', 'ngô', 'ng', ['ng', 'nh', 'ngh', 'g']),

  // Tuần 6 (r, s, t, tr, th, ia, ua, ưa – 3 câu)
  mkTv3Initial('tv3-w6-1', 6, '🐢', 'rùa', 'r', ['r', 's', 't', 'tr']),
  mkTv3Initial('tv3-w6-2', 6, '🐰', 'thỏ', 'th', ['th', 't', 'tr', 'ch']),
  mkTv3Initial('tv3-w6-3', 6, '🎋', 'tre', 'tr', ['tr', 't', 'th', 'r']),

  // Tuần 7 (ph, qu, v, x, y – 3 câu)
  mkTv3Initial('tv3-w7-1', 7, '🍜', 'phở', 'ph', ['ph', 'qu', 'v', 'x']),
  mkTv3Initial('tv3-w7-2', 7, '📘', 'vở', 'v', ['v', 'x', 'ph', 'b']),
  mkTv3Initial('tv3-w7-3', 7, '🚗', 'xe', 'x', ['x', 's', 'v', 'ph']),

  // Tuần 8 (an, ăn, ân, on, ôn, ơn, en, ên, in, un, am, ăm, âm – 5 câu nhận diện vần)
  mkTv3Rhyme('tv3-w8-1', 8, '🪑', 'bàn', 'an', ['an', 'ăn', 'ân', 'on']),
  mkTv3Rhyme('tv3-w8-2', 8, '🐍', 'rắn', 'ăn', ['ăn', 'an', 'ân', 'am']),
  mkTv3Rhyme('tv3-w8-3', 8, '🪷', 'sen', 'en', ['en', 'ên', 'in', 'un']),
  mkTv3Rhyme('tv3-w8-4', 8, '🍊', 'cam', 'am', ['am', 'ăm', 'âm', 'an']),
  mkTv3Rhyme('tv3-w8-5', 8, '🍄', 'nấm', 'âm', ['âm', 'ăm', 'am', 'ân']),

  // Tuần 9 (om, ôm, ơm, em, êm, im, um, ai, ay, ây, oi, ôi, ơi – 5 câu)
  mkTv3Rhyme('tv3-w9-1', 9, '🦐', 'tôm', 'ôm', ['ôm', 'om', 'ơm', 'âm']),
  mkTv3Rhyme('tv3-w9-2', 9, '🐦', 'chim', 'im', ['im', 'em', 'êm', 'um']),
  mkTv3Rhyme('tv3-w9-3', 9, '☁️', 'mây', 'ây', ['ây', 'ay', 'ai', 'ôi']),
  mkTv3Rhyme('tv3-w9-4', 9, '🐘', 'voi', 'oi', ['oi', 'ôi', 'ơi', 'ai']),
  mkTv3Rhyme('tv3-w9-5', 9, '🍚', 'cơm', 'ơm', ['ơm', 'om', 'ôm', 'em']),

  // Tuần 10 (ui, ưi, ao, eo, au, âu, êu, iu, ưu – 5 câu)
  mkTv3Rhyme('tv3-w10-1', 10, '⛰️', 'núi', 'ui', ['ui', 'ưi', 'oi', 'ôi']),
  mkTv3Rhyme('tv3-w10-2', 10, '🍎', 'táo', 'ao', ['ao', 'eo', 'au', 'âu']),
  mkTv3Rhyme('tv3-w10-3', 10, '🐱', 'mèo', 'eo', ['eo', 'ao', 'êu', 'iu']),
  mkTv3Rhyme('tv3-w10-4', 10, '🐻', 'gấu', 'âu', ['âu', 'au', 'ao', 'ưu']),
  mkTv3Rhyme('tv3-w10-5', 10, '🐑', 'cừu', 'ưu', ['ưu', 'iu', 'âu', 'êu']),

  // Tuần 11 (ac, ăc, âc, oc, ôc, uc, ưc, at, ăt, ât, ot, ôt, ơt – 5 câu)
  mkTv3Rhyme('tv3-w11-1', 11, '🐿️', 'sóc', 'oc', ['oc', 'ôc', 'uc', 'ưc']),
  mkTv3Rhyme('tv3-w11-2', 11, '🥣', 'bát', 'at', ['at', 'ăt', 'ât', 'ac']),
  mkTv3Rhyme('tv3-w11-3', 11, '👁️', 'mắt', 'ăt', ['ăt', 'at', 'ât', 'ăc']),
  mkTv3Rhyme('tv3-w11-4', 11, '🌶️', 'ớt', 'ơt', ['ơt', 'ot', 'ôt', 'ât']),
  mkTv3Rhyme('tv3-w11-5', 11, '🌼', 'cúc', 'uc', ['uc', 'ưc', 'oc', 'ôc']),

  // Tuần 12 (et, êt, it, ut, ưt, ap, ăp, âp, op, ôp, ơp – 5 câu)
  mkTv3Rhyme('tv3-w12-1', 12, '🦆', 'vịt', 'it', ['it', 'et', 'êt', 'ut']),
  mkTv3Rhyme('tv3-w12-2', 12, '✏️', 'bút', 'ut', ['ut', 'ưt', 'it', 'ôt']),
  mkTv3Rhyme('tv3-w12-3', 12, '🎒', 'cặp', 'ăp', ['ăp', 'ap', 'âp', 'ăt']),
  mkTv3Rhyme('tv3-w12-4', 12, '📦', 'hộp', 'ôp', ['ôp', 'op', 'ơp', 'ôt']),
  mkTv3Rhyme('tv3-w12-5', 12, '🦜', 'vẹt', 'et', ['et', 'êt', 'it', 'at']),

  // Tuần 13 (ep, êp, ip, up, anh, ênh, inh, ach, êch, ich, ang, ăng, âng – 5 câu)
  mkTv3Rhyme('tv3-w13-1', 13, '🩴', 'dép', 'ep', ['ep', 'êp', 'ip', 'up']),
  mkTv3Rhyme('tv3-w13-2', 13, '🎂', 'bánh', 'anh', ['anh', 'ênh', 'inh', 'ang']),
  mkTv3Rhyme('tv3-w13-3', 13, '🐸', 'ếch', 'êch', ['êch', 'ach', 'ich', 'êt']),
  mkTv3Rhyme('tv3-w13-4', 13, '📖', 'sách', 'ach', ['ach', 'êch', 'ich', 'anh']),
  mkTv3Rhyme('tv3-w13-5', 13, '🌙', 'trăng', 'ăng', ['ăng', 'ang', 'âng', 'anh']),

  // Tuần 14 (ong, ông, ung, ưng, iêc, iên, iêp, iêng, iêm, iêt, iêu, yêu – 5 câu)
  mkTv3Rhyme('tv3-w14-1', 14, '🐝', 'ong', 'ong', ['ong', 'ông', 'ung', 'ưng']),
  mkTv3Rhyme('tv3-w14-2', 14, '🌊', 'biển', 'iên', ['iên', 'iêng', 'iêm', 'iêt']),
  mkTv3Rhyme('tv3-w14-3', 14, '🪁', 'diều', 'iêu', ['iêu', 'yêu', 'iên', 'iêm']),
  mkTv3Rhyme('tv3-w14-4', 14, '🐜', 'kiến', 'iên', ['iên', 'iêc', 'iêp', 'iêt']),
  mkTv3Rhyme('tv3-w14-5', 14, '🥚', 'trứng', 'ưng', ['ưng', 'ung', 'ong', 'ông']),

  // Tuần 15 (uôi, uôm, uôc, uôt, uôn, uông, ươi, ươu – 5 câu)
  mkTv3Rhyme('tv3-w15-1', 15, '🍌', 'chuối', 'uôi', ['uôi', 'ươi', 'uôn', 'uôt']),
  mkTv3Rhyme('tv3-w15-2', 15, '⛵', 'buồm', 'uôm', ['uôm', 'uôn', 'uôc', 'uông']),
  mkTv3Rhyme('tv3-w15-3', 15, '🐭', 'chuột', 'uôt', ['uôt', 'uôc', 'uôi', 'uôn']),
  mkTv3Rhyme('tv3-w15-4', 15, '🔔', 'chuông', 'uông', ['uông', 'uôn', 'uôm', 'uôi']),
  mkTv3Rhyme('tv3-w15-5', 15, '🦌', 'hươu', 'ươu', ['ươu', 'ươi', 'uôi', 'uôm']),

  // Tuần 16 (ươc, ươt, ươm, ươp, ươn, ương, oa, oe – 5 câu)
  mkTv3Rhyme('tv3-w16-1', 16, '📏', 'thước', 'ươc', ['ươc', 'ươt', 'ươn', 'ương']),
  mkTv3Rhyme('tv3-w16-2', 16, '🦋', 'bướm', 'ươm', ['ươm', 'ươp', 'ươn', 'ươc']),
  mkTv3Rhyme('tv3-w16-3', 16, '🏫', 'trường', 'ương', ['ương', 'ươn', 'ươc', 'ươt']),
  mkTv3Rhyme('tv3-w16-4', 16, '🌸', 'hoa', 'oa', ['oa', 'oe', 'ua', 'ia']),
  mkTv3Rhyme('tv3-w16-5', 16, '🌻', 'vườn', 'ươn', ['ươn', 'ương', 'ươm', 'ươt']),

  // Tuần 17 (oan, oăn, oat, oăt, oai, uê, uy, uân, uât, uyên, uyêt – 5 câu)
  mkTv3Rhyme('tv3-w17-1', 17, '🥭', 'xoài', 'oai', ['oai', 'oan', 'oat', 'oa']),
  mkTv3Rhyme('tv3-w17-2', 17, '🌺', 'huệ', 'uê', ['uê', 'uy', 'uân', 'oe']),
  mkTv3Rhyme('tv3-w17-3', 17, '🛶', 'thuyền', 'uyên', ['uyên', 'uyêt', 'uân', 'uê']),
  mkTv3Rhyme('tv3-w17-4', 17, '❄️', 'tuyết', 'uyêt', ['uyêt', 'uyên', 'uât', 'uy']),
  mkTv3Rhyme('tv3-w17-5', 17, '🌸', 'xuân', 'uân', ['uân', 'uât', 'oan', 'uyên']),
  ...TV3_STD_EXTRA_HK1,
];

// ============================================================================
// TV-8: NHẬN DIỆN TIẾNG GHÉP (Tuần 2–17: 74 câu chuẩn theo từng tuần)
// ============================================================================
export const TV8_WEEKLY_HK1: WeeklySpellingMachineQuestion[] = [
  // Tuần 2 (a, b, c, e, ê; ngang, huyền, sắc – 4 câu)
  mkTv8('tv8-w2-1', 2, 'b', 'a', 'huyền', 'bà', ['bà', 'ba', 'bá', 'bè'], '👵'),
  mkTv8('tv8-w2-2', 2, 'b', 'e', 'sắc', 'bé', ['bé', 'be', 'bè', 'bế'], '👶'),
  mkTv8('tv8-w2-3', 2, 'c', 'a', 'sắc', 'cá', ['cá', 'ca', 'cà', 'bá'], '🐟'),
  mkTv8('tv8-w2-4', 2, 'b', 'ê', 'sắc', 'bế', ['bế', 'bê', 'bề', 'bé'], '🤱'),

  // Tuần 3 (o, ô, d, đ, ơ; đủ 6 thanh – 4 câu)
  mkTv8('tv8-w3-1', 3, 'b', 'o', 'huyền', 'bò', ['bò', 'bó', 'bỏ', 'bọ'], '🐄'),
  mkTv8('tv8-w3-2', 3, 'c', 'o', 'hỏi', 'cỏ', ['cỏ', 'cò', 'có', 'cọ'], '🌿'),
  mkTv8('tv8-w3-3', 3, 'd', 'ê', 'không dấu', 'dê', ['dê', 'dế', 'dễ', 'đê'], '🐐'),
  mkTv8('tv8-w3-4', 3, 'đ', 'o', 'hỏi', 'đỏ', ['đỏ', 'đò', 'đó', 'đọ'], '🔴'),

  // Tuần 4 (i, k, h, l, u, ư, ch, kh – 4 câu)
  mkTv8('tv8-w4-1', 4, 'l', 'a', 'sắc', 'lá', ['lá', 'là', 'lả', 'lạ'], '🍃'),
  mkTv8('tv8-w4-2', 4, 'h', 'ô', 'hỏi', 'hổ', ['hổ', 'hồ', 'hố', 'hộ'], '🐯'),
  mkTv8('tv8-w4-3', 4, 'ch', 'o', 'sắc', 'chó', ['chó', 'chò', 'chỏ', 'chợ'], '🐶'),
  mkTv8('tv8-w4-4', 4, 'kh', 'ê', 'sắc', 'khế', ['khế', 'khề', 'khể', 'khẽ'], '⭐'),

  // Tuần 5 (m, n, g, gi, gh, nh, ng, ngh – 4 câu)
  mkTv8('tv8-w5-1', 5, 'g', 'a', 'huyền', 'gà', ['gà', 'gá', 'gả', 'gạ'], '🐓'),
  mkTv8('tv8-w5-2', 5, 'gh', 'ê', 'sắc', 'ghế', ['ghế', 'ghề', 'ghể', 'ghẹ'], '🪑'),
  mkTv8('tv8-w5-3', 5, 'nh', 'o', 'không dấu', 'nho', ['nho', 'nhỏ', 'nhớ', 'nhờ'], '🍇'),
  mkTv8('tv8-w5-4', 5, 'ng', 'ô', 'không dấu', 'ngô', ['ngô', 'ngỏ', 'ngộ', 'ngờ'], '🌽'),

  // Tuần 6 (r, s, t, tr, th, ia, ua, ưa – 4 câu)
  mkTv8('tv8-w6-1', 6, 'm', 'ia', 'sắc', 'mía', ['mía', 'mìa', 'mỉa', 'múa'], '🎋'),
  mkTv8('tv8-w6-2', 6, 'r', 'ua', 'huyền', 'rùa', ['rùa', 'rúa', 'rủa', 'rửa'], '🐢'),
  mkTv8('tv8-w6-3', 6, 'm', 'ưa', 'không dấu', 'mưa', ['mưa', 'mùa', 'múa', 'mửa'], '🌧️'),
  mkTv8('tv8-w6-4', 6, 'd', 'ưa', 'không dấu', 'dưa', ['dưa', 'dừa', 'dứa', 'dựa'], '🍉'),

  // Tuần 7 (ph, qu, v, x, y – 4 câu)
  mkTv8('tv8-w7-1', 7, 'ph', 'ơ', 'hỏi', 'phở', ['phở', 'phờ', 'phớ', 'phố'], '🍜'),
  mkTv8('tv8-w7-2', 7, 'qu', 'a', 'hỏi', 'quả', ['quả', 'quà', 'quá', 'quạ'], '🍎'),
  mkTv8('tv8-w7-3', 7, 'v', 'ơ', 'hỏi', 'vở', ['vở', 'vờ', 'vớ', 'vỡ'], '📘'),
  mkTv8('tv8-w7-4', 7, 'x', 'e', 'không dấu', 'xe', ['xe', 'xé', 'xẻ', 'xè'], '🚗'),

  // Tuần 8 (an, ăn, ân, on, ôn, ơn, en, ên, in, un, am, ăm, âm – 5 câu)
  mkTv8('tv8-w8-1', 8, 'b', 'an', 'huyền', 'bàn', ['bàn', 'bán', 'bản', 'bạn'], '🪑'),
  mkTv8('tv8-w8-2', 8, 'r', 'ăn', 'sắc', 'rắn', ['rắn', 'rằn', 'rặn', 'rấn'], '🐍'),
  mkTv8('tv8-w8-3', 8, 's', 'en', 'không dấu', 'sen', ['sen', 'sên', 'sẻn', 'sơn'], '🪷'),
  mkTv8('tv8-w8-4', 8, 'c', 'am', 'không dấu', 'cam', ['cam', 'cảm', 'cấm', 'căm'], '🍊'),
  mkTv8('tv8-w8-5', 8, 'nh', 'ên', 'nặng', 'nhện', ['nhện', 'nhền', 'nhến', 'nhẹn'], '🕷️'),

  // Tuần 9 (om, ôm, ơm, em, êm, im, um, ai, ay, ây, oi, ôi, ơi – 5 câu)
  mkTv8('tv8-w9-1', 9, 't', 'ôm', 'không dấu', 'tôm', ['tôm', 'tỏm', 'tốm', 'tơm'], '🦐'),
  mkTv8('tv8-w9-2', 9, 'ch', 'im', 'không dấu', 'chim', ['chim', 'chìm', 'chím', 'chùm'], '🐦'),
  mkTv8('tv8-w9-3', 9, 'm', 'ai', 'không dấu', 'mai', ['mai', 'mài', 'mái', 'mãi'], '🌼'),
  mkTv8('tv8-w9-4', 9, 'm', 'ây', 'không dấu', 'mây', ['mây', 'mấy', 'mẩy', 'may'], '☁️'),
  mkTv8('tv8-w9-5', 9, 'n', 'ôi', 'huyền', 'nồi', ['nồi', 'nổi', 'nối', 'nội'], '🍲'),

  // Tuần 10 (ui, ưi, ao, eo, au, âu, êu, iu, ưu – 5 câu)
  mkTv8('tv8-w10-1', 10, 'n', 'ui', 'sắc', 'núi', ['núi', 'nùi', 'nủi', 'nụi'], '⛰️'),
  mkTv8('tv8-w10-2', 10, 's', 'ao', 'không dấu', 'sao', ['sao', 'sào', 'sáo', 'sảo'], '⭐'),
  mkTv8('tv8-w10-3', 10, 'm', 'eo', 'huyền', 'mèo', ['mèo', 'méo', 'mẻo', 'mẹo'], '🐱'),
  mkTv8('tv8-w10-4', 10, 'tr', 'âu', 'không dấu', 'trâu', ['trâu', 'trầu', 'trấu', 'trau'], '🐃'),
  mkTv8('tv8-w10-5', 10, 'c', 'ưu', 'huyền', 'cừu', ['cừu', 'cứu', 'cửu', 'cựu'], '🐑'),

  // Tuần 11 (ac, ăc, âc, oc, ôc, uc, ưc, at, ăt, ât, ot, ôt, ơt – 5 câu)
  mkTv8('tv8-w11-1', 11, 'b', 'ac', 'sắc', 'bác', ['bác', 'bạc', 'bắc', 'bấc'], '👴'),
  mkTv8('tv8-w11-2', 11, 's', 'oc', 'sắc', 'sóc', ['sóc', 'sọc', 'sốc', 'súc'], '🐿️'),
  mkTv8('tv8-w11-3', 11, 'b', 'at', 'sắc', 'bát', ['bát', 'bạt', 'bắt', 'bất'], '🥣'),
  mkTv8('tv8-w11-4', 11, 'c', 'ăt', 'sắc', 'cắt', ['cắt', 'cặt', 'cát', 'cất'], '✂️'),
  mkTv8('tv8-w11-5', 11, 'r', 'ôt', 'sắc', 'rốt', ['rốt', 'rột', 'rót', 'rớt'], '🥕'),

  // Tuần 12 (et, êt, it, ut, ưt, ap, ăp, âp, op, ôp, ơp – 5 câu)
  mkTv8('tv8-w12-1', 12, 't', 'êt', 'sắc', 'tết', ['tết', 'tệt', 'tét', 'tít'], '🧧'),
  mkTv8('tv8-w12-2', 12, 'v', 'it', 'nặng', 'vịt', ['vịt', 'vít', 'vẹt', 'vệt'], '🦆'),
  mkTv8('tv8-w12-3', 12, 'b', 'ut', 'sắc', 'bút', ['bút', 'bụt', 'bứt', 'bít'], '✏️'),
  mkTv8('tv8-w12-4', 12, 'c', 'ăp', 'nặng', 'cặp', ['cặp', 'cắp', 'cạp', 'cập'], '🎒'),
  mkTv8('tv8-w12-5', 12, 'h', 'ôp', 'nặng', 'hộp', ['hộp', 'hốp', 'họp', 'hợp'], '📦'),

  // Tuần 13 (ep, êp, ip, up, anh, ênh, inh, ach, êch, ich, ang, ăng, âng – 5 câu)
  mkTv8('tv8-w13-1', 13, 'd', 'ep', 'sắc', 'dép', ['dép', 'dẹp', 'dếp', 'dịp'], '🩴'),
  mkTv8('tv8-w13-2', 13, 'b', 'anh', 'sắc', 'bánh', ['bánh', 'bành', 'bảnh', 'bạnh'], '🎂'),
  mkTv8('tv8-w13-3', 13, 's', 'ach', 'sắc', 'sách', ['sách', 'sạch', 'sênh', 'sảnh'], '📖'),
  mkTv8('tv8-w13-4', 13, 'b', 'ang', 'hỏi', 'bảng', ['bảng', 'bàng', 'báng', 'bặng'], '📋'),
  mkTv8('tv8-w13-5', 13, 'n', 'ăng', 'sắc', 'nắng', ['nắng', 'nằng', 'nặng', 'nâng'], '☀️'),

  // Tuần 14 (ong, ông, ung, ưng, iêc, iên, iêp, iêng, iêm, iêt, iêu, yêu – 5 câu)
  mkTv8('tv8-w14-1', 14, 'b', 'ong', 'sắc', 'bóng', ['bóng', 'bòng', 'bỏng', 'bống'], '⚽'),
  mkTv8('tv8-w14-2', 14, 's', 'ông', 'không dấu', 'sông', ['sông', 'sống', 'sồng', 'song'], '🌊'),
  mkTv8('tv8-w14-3', 14, 'b', 'iên', 'hỏi', 'biển', ['biển', 'biền', 'biến', 'biện'], '🏖️'),
  mkTv8('tv8-w14-4', 14, 'd', 'iêu', 'huyền', 'diều', ['diều', 'diếu', 'diểu', 'diệu'], '🪁'),
  mkTv8('tv8-w14-5', 14, 'tr', 'ưng', 'sắc', 'trứng', ['trứng', 'trừng', 'trững', 'trùng'], '🥚'),

  // Tuần 15 (uôi, uôm, uôc, uôt, uôn, uông, ươi, ươu – 5 câu)
  mkTv8('tv8-w15-1', 15, 'ch', 'uôi', 'sắc', 'chuối', ['chuối', 'chuồi', 'chuổi', 'chuỗi'], '🍌'),
  mkTv8('tv8-w15-2', 15, 'b', 'uôm', 'huyền', 'buồm', ['buồm', 'buốm', 'buồn', 'buộc'], '⛵'),
  mkTv8('tv8-w15-3', 15, 'ch', 'uôt', 'nặng', 'chuột', ['chuột', 'chuốt', 'chuộc', 'chuối'], '🐭'),
  mkTv8('tv8-w15-4', 15, 'ch', 'uông', 'không dấu', 'chuông', ['chuông', 'chuồng', 'chuộng', 'chuồn'], '🔔'),
  mkTv8('tv8-w15-5', 15, 'b', 'ươi', 'hỏi', 'bưởi', ['bưởi', 'bười', 'bưới', 'bượi'], '🍊'),

  // Tuần 16 (ươc, ươt, ươm, ươp, ươn, ương, oa, oe – 5 câu)
  mkTv8('tv8-w16-1', 16, 'th', 'ươc', 'sắc', 'thước', ['thước', 'thược', 'thướt', 'thương'], '📏'),
  mkTv8('tv8-w16-2', 16, 'b', 'ươm', 'sắc', 'bướm', ['bướm', 'bườm', 'bượm', 'bướp'], '🦋'),
  mkTv8('tv8-w16-3', 16, 'v', 'ươn', 'huyền', 'vườn', ['vườn', 'vươn', 'vượn', 'vương'], '🌻'),
  mkTv8('tv8-w16-4', 16, 'tr', 'ương', 'huyền', 'trường', ['trường', 'trưởng', 'trướng', 'trườn'], '🏫'),
  mkTv8('tv8-w16-5', 16, 'h', 'oa', 'không dấu', 'hoa', ['hoa', 'hòa', 'hóa', 'họa'], '🌸'),

  // Tuần 17 (oan, oăn, oat, oăt, oai, uê, uy, uân, uât, uyên, uyêt – 5 câu)
  mkTv8('tv8-w17-1', 17, 't', 'oan', 'sắc', 'toán', ['toán', 'toàn', 'toản', 'toạn'], '🔢'),
  mkTv8('tv8-w17-2', 17, 'x', 'oai', 'huyền', 'xoài', ['xoài', 'xoái', 'xoải', 'xoại'], '🥭'),
  mkTv8('tv8-w17-3', 17, 'h', 'uê', 'nặng', 'huệ', ['huệ', 'huế', 'huề', 'huể'], '🌺'),
  mkTv8('tv8-w17-4', 17, 'x', 'uân', 'không dấu', 'xuân', ['xuân', 'xuất', 'xuẩn', 'xoan'], '🌸'),
  mkTv8('tv8-w17-5', 17, 'th', 'uyên', 'huyền', 'thuyền', ['thuyền', 'thuyến', 'thuyển', 'thuyết'], '🛶'),
  ...TV8_STD_EXTRA_HK1,
  ...TV8_EXP20_HK1,
];
