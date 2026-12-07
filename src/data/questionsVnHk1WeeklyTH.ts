/**
 * Ngân hàng câu hỏi MỨC 2 – THÔNG HIỂU (Tuần 1 – Tuần 17) – Tiếng Việt lớp 1 Học kì I
 * Bám sát tuyệt đối tài liệu phân phối chương trình PDF (trang 1–11), bộ sách Kết nối tri thức với cuộc sống.
 *
 * Phân bổ theo tuần:
 * - Tuần 1 (Làm quen): 6 câu (tv-7 làm quen 5 dấu thanh — không ép ghép vần/chính tả ở tuần làm quen).
 * - Tuần 2: 14 câu (tv-4: 8, tv-7: 6 — chỉ dùng a, b, c, e, ê và dấu huyền, sắc).
 * - Tuần 3: 15 câu (tv-4: 8, tv-7: 7 — thêm o, ô, d, đ, ơ và đủ 6 thanh; tránh "cá cờ", "bờ đê").
 * - Tuần 4: 15 câu (tv-4: 5, tv-7: 5, tv-9: 5 — thêm i, k, h, l, u, ư, ch, kh & chính tả c/k).
 * - Tuần 5: 15 câu (tv-4: 5, tv-7: 5, tv-9: 5 — thêm m, n, g, gi, gh, nh, ng, ngh & chính tả g/gh, ng/ngh).
 * - Tuần 6: 15 câu (tv-4: 3, tv-5: 4, tv-6: 4, tv-7: 2, tv-9: 2 — bắt đầu 3 vần ia, ua, ưa).
 * - Tuần 7: 15 câu (tv-4: 3, tv-5: 3, tv-6: 3, tv-7: 2, tv-9: 4 — thêm ph, qu, v, x, y & Bài 29 chính tả).
 * - Tuần 8–17: 15 câu/tuần (tv-4: 3, tv-5: 4, tv-6: 4, tv-7: 2, tv-9: 2 — 5 dạng bài Thông hiểu/tuần).
 */

import type { GhepVanQuestion } from './questions';
import type { FindRhymeQuestion, SpellingQuestion } from './questionsAll';
import {
  TV4_STD_EXTRA_HK1,
  TV5_STD_EXTRA_HK1,
  TV6_STD_EXTRA_HK1,
  TV7_STD_EXTRA_HK1,
  TV9_STD_EXTRA_HK1,
} from './questionsVnHk1StdTH';
import {
  TV4_EXP20_HK1,
  TV5_EXP20_HK1,
  TV6_EXP20_HK1,
  TV7_EXP20_HK1,
  TV9_EXP20_HK1,
} from './questionsVnHk1Exp20TH';

export interface WeeklyGhepVanQuestion extends GhepVanQuestion {
  week: number;
}

export interface WeeklyFindRhymeQuestion extends FindRhymeQuestion {
  week: number;
}

export interface WeeklyRhymeChoiceQuestion {
  id: string;
  week: number;
  targetRhyme: string;
  prompt: string;
  options: string[];
  correctAnswer: string;
  hint: string;
}

export interface WeeklyToneQuestion {
  id: string;
  week: number;
  baseWord: string;
  targetMeaning: string;
  options: string[];
  correctAnswer: string;
  prompt: string;
  hint: string;
}

export interface WeeklySpellingQuestion extends SpellingQuestion {
  week: number;
}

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
// TV-4: BÉ VUI GHÉP TIẾNG (Tuần 2–17: 62 câu)
// ============================================================================
export const TV4_WEEKLY_HK1: WeeklyGhepVanQuestion[] = [
  // Tuần 2 (a, b, c, e, ê; ngang, huyền, sắc – 8 câu)
  mkTv4('tv4-w2-1', 2, 'b', 'a', 'huyền', 'bà', 'người sinh ra bố hoặc mẹ của em', '👵', ['b', 'c'], ['a', 'e', 'ê'], TONE_W2),
  mkTv4('tv4-w2-2', 2, 'b', 'e', 'sắc', 'bé', 'em nhỏ đáng yêu', '👶', ['b', 'c'], ['e', 'ê', 'a'], TONE_W2),
  mkTv4('tv4-w2-3', 2, 'c', 'a', 'sắc', 'cá', 'con vật bơi dưới nước', '🐟', ['c', 'b'], ['a', 'e', 'ê'], TONE_W2),
  mkTv4('tv4-w2-4', 2, 'c', 'a', 'huyền', 'cà', 'quả màu tím nấu ăn', '🍆', ['c', 'b'], ['a', 'e', 'ê'], TONE_W2),
  mkTv4('tv4-w2-5', 2, 'b', 'ê', 'ngang', 'bê', 'chú bò con dễ thương', '🐄', ['b', 'c'], ['ê', 'e', 'a'], TONE_W2),
  mkTv4('tv4-w2-6', 2, 'b', 'ê', 'sắc', 'bế', 'ôm em nhỏ trên tay', '🤱', ['b', 'c'], ['ê', 'e', 'a'], TONE_W2),
  mkTv4('tv4-w2-7', 2, 'b', 'e', 'huyền', 'bè', 'chiếc bè trôi trên nước', '🪵', ['b', 'c'], ['e', 'ê', 'a'], TONE_W2),
  mkTv4('tv4-w2-8', 2, 'b', 'a', 'ngang', 'ba', 'số 3 hoặc người cha', '👨', ['b', 'c'], ['a', 'e', 'ê'], TONE_W2),

  // Tuần 3 (o, ô, d, đ, ơ; đủ 6 thanh – 8 câu)
  mkTv4('tv4-w3-1', 3, 'b', 'o', 'huyền', 'bò', 'con vật cho sữa', '🐄', ['b', 'c', 'd', 'đ'], ['o', 'ô', 'ơ', 'a'], TONE_BASIC),
  mkTv4('tv4-w3-2', 3, 'c', 'o', 'hỏi', 'cỏ', 'cỏ xanh trên đồng', '🌿', ['c', 'b', 'd', 'đ'], ['o', 'ô', 'ơ', 'a'], TONE_BASIC),
  mkTv4('tv4-w3-3', 3, 'b', 'ô', 'sắc', 'bố', 'người cha của em', '👨', ['b', 'c', 'd', 'đ'], ['ô', 'o', 'ơ', 'ê'], TONE_BASIC),
  mkTv4('tv4-w3-4', 3, 'c', 'ô', 'ngang', 'cô', 'cô giáo lớp 1', '👩‍🏫', ['c', 'b', 'd', 'đ'], ['ô', 'o', 'ơ', 'a'], TONE_BASIC),
  mkTv4('tv4-w3-5', 3, 'd', 'ê', 'ngang', 'dê', 'con vật có sừng ăn lá', '🐐', ['d', 'đ', 'b', 'c'], ['ê', 'e', 'ô', 'o'], TONE_BASIC),
  mkTv4('tv4-w3-6', 3, 'đ', 'o', 'hỏi', 'đỏ', 'màu đỏ rực rỡ', '🔴', ['đ', 'd', 'b', 'c'], ['o', 'ô', 'ơ', 'a'], TONE_BASIC),
  mkTv4('tv4-w3-7', 3, 'đ', 'ô', 'ngã', 'đỗ', 'hạt đỗ nấu xôi', '🫘', ['đ', 'd', 'b', 'c'], ['ô', 'o', 'ơ', 'ê'], TONE_NGA),
  mkTv4('tv4-w3-8', 3, 'c', 'o', 'nặng', 'cọ', 'cây cọ lá xòe', '🌴', ['c', 'b', 'd', 'đ'], ['o', 'ô', 'ơ', 'a'], TONE_NANG),

  // Tuần 4 (i, k, h, l, u, ư, ch, kh – 5 câu)
  mkTv4('tv4-w4-1', 4, 'l', 'a', 'sắc', 'lá', 'chiếc lá xanh', '🍃', ['l', 'h', 'k', 'c'], ['a', 'i', 'u', 'ư'], TONE_BASIC),
  mkTv4('tv4-w4-2', 4, 'h', 'ô', 'hỏi', 'hổ', 'chúa sơn lâm có vằn', '🐯', ['h', 'l', 'ch', 'kh'], ['ô', 'o', 'u', 'ư'], TONE_BASIC),
  mkTv4('tv4-w4-3', 4, 'ch', 'o', 'sắc', 'chó', 'chú chó giữ nhà', '🐶', ['ch', 'kh', 'c', 'h'], ['o', 'ô', 'a', 'u'], TONE_BASIC),
  mkTv4('tv4-w4-4', 4, 'kh', 'i', 'hỏi', 'khỉ', 'chú khỉ leo cây', '🐵', ['kh', 'ch', 'k', 'h'], ['i', 'e', 'ê', 'u'], TONE_BASIC),
  mkTv4('tv4-w4-5', 4, 'kh', 'ê', 'sắc', 'khế', 'quả khế năm múi', '⭐', ['kh', 'ch', 'k', 'l'], ['ê', 'e', 'i', 'ư'], TONE_BASIC),

  // Tuần 5 (m, n, g, gi, gh, nh, ng, ngh – 5 câu)
  mkTv4('tv4-w5-1', 5, 'g', 'a', 'huyền', 'gà', 'chú gà gáy sáng', '🐓', ['g', 'gh', 'c', 'm'], ['a', 'o', 'ô', 'e'], TONE_BASIC),
  mkTv4('tv4-w5-2', 5, 'gh', 'ê', 'sắc', 'ghế', 'chiếc ghế ngồi học', '🪑', ['gh', 'g', 'kh', 'ch'], ['ê', 'e', 'i', 'ô'], TONE_BASIC),
  mkTv4('tv4-w5-3', 5, 'nh', 'o', 'ngang', 'nho', 'chùm nho tím ngọt', '🍇', ['nh', 'ng', 'n', 'm'], ['o', 'ô', 'a', 'ơ'], TONE_BASIC),
  mkTv4('tv4-w5-4', 5, 'ng', 'ô', 'ngang', 'ngô', 'bắp ngô vàng ươm', '🌽', ['ng', 'ngh', 'nh', 'g'], ['ô', 'o', 'ơ', 'u'], TONE_BASIC),
  mkTv4('tv4-w5-5', 5, 'n', 'ơ', 'ngang', 'nơ', 'chiếc nơ xinh cài tóc', '🎀', ['n', 'm', 'l', 'nh'], ['ơ', 'o', 'ô', 'a'], TONE_BASIC),

  // Tuần 6 (r, s, t, tr, th, ia, ua, ưa – 3 câu)
  mkTv4('tv4-w6-1', 6, 'm', 'ia', 'sắc', 'mía', 'cây mía ngọt lành', '🎋', ['m', 'n', 't', 'r'], ['ia', 'ua', 'ưa', 'a'], TONE_BASIC),
  mkTv4('tv4-w6-2', 6, 'r', 'ua', 'huyền', 'rùa', 'chú rùa mang mai cứng', '🐢', ['r', 's', 't', 'tr'], ['ua', 'ưa', 'ia', 'u'], TONE_BASIC),
  mkTv4('tv4-w6-3', 6, 'd', 'ưa', 'ngang', 'dưa', 'quả dưa mát ngọt', '🍉', ['d', 'đ', 'r', 's'], ['ưa', 'ua', 'ia', 'ư'], TONE_BASIC),

  // Tuần 7 (ph, qu, v, x, y – 3 câu)
  mkTv4('tv4-w7-1', 7, 'ph', 'ơ', 'hỏi', 'phở', 'bát phở thơm ngon', '🍜', ['ph', 'qu', 'v', 'x'], ['ơ', 'o', 'ô', 'a'], TONE_BASIC),
  mkTv4('tv4-w7-2', 7, 'qu', 'a', 'hỏi', 'quả', 'quả chín trên cành', '🍎', ['qu', 'ph', 'c', 'g'], ['a', 'o', 'e', 'ê'], TONE_BASIC),
  mkTv4('tv4-w7-3', 7, 'v', 'ơ', 'hỏi', 'vở', 'quyển vở viết chữ', '📘', ['v', 'x', 'ph', 'b'], ['ơ', 'o', 'ô', 'u'], TONE_BASIC),

  // Tuần 8 (an, ăn, ân, on, ôn, ơn, en, ên, in, un, am, ăm, âm – 3 câu)
  mkTv4('tv4-w8-1', 8, 'b', 'an', 'huyền', 'bàn', 'chiếc bàn học gọn gàng', '🪑', ['b', 'c', 'm', 'n'], ['an', 'ăn', 'ân', 'on'], TONE_BASIC),
  mkTv4('tv4-w8-2', 8, 's', 'en', 'ngang', 'sen', 'bông sen hồng dưới đầm', '🪷', ['s', 'x', 't', 'l'], ['en', 'ên', 'in', 'un'], TONE_BASIC),
  mkTv4('tv4-w8-3', 8, 'c', 'am', 'ngang', 'cam', 'quả cam mọng nước', '🍊', ['c', 'k', 'm', 'n'], ['am', 'ăm', 'âm', 'an'], TONE_BASIC),

  // Tuần 9 (om, ôm, ơm, em, êm, im, um, ai, ay, ây, oi, ôi, ơi – 3 câu)
  mkTv4('tv4-w9-1', 9, 't', 'ôm', 'ngang', 'tôm', 'chú tôm bơi nhanh', '🦐', ['t', 'tr', 'c', 'b'], ['ôm', 'om', 'ơm', 'im'], TONE_BASIC),
  mkTv4('tv4-w9-2', 9, 'ch', 'im', 'ngang', 'chim', 'chú chim hót vui', '🐦', ['ch', 'tr', 'c', 'th'], ['im', 'em', 'êm', 'um'], TONE_BASIC),
  mkTv4('tv4-w9-3', 9, 'm', 'ây', 'ngang', 'mây', 'đám mây trắng bồng bềnh', '☁️', ['m', 'n', 'b', 'c'], ['ây', 'ay', 'ai', 'ôi'], TONE_BASIC),

  // Tuần 10 (ui, ưi, ao, eo, au, âu, êu, iu, ưu – 3 câu)
  mkTv4('tv4-w10-1', 10, 't', 'ao', 'sắc', 'táo', 'quả táo đỏ giòn ngọt', '🍎', ['t', 'c', 'b', 'm'], ['ao', 'eo', 'au', 'âu'], TONE_BASIC),
  mkTv4('tv4-w10-2', 10, 'm', 'eo', 'huyền', 'mèo', 'chú mèo kêu meo meo', '🐱', ['m', 'n', 'b', 'c'], ['eo', 'ao', 'êu', 'iu'], TONE_BASIC),
  mkTv4('tv4-w10-3', 10, 'g', 'âu', 'sắc', 'gấu', 'chú gấu nâu thích mật', '🐻', ['g', 'gh', 'c', 't'], ['âu', 'au', 'ao', 'ưu'], TONE_BASIC),

  // Tuần 11 (ac, ăc, âc, oc, ôc, uc, ưc, at, ăt, ât, ot, ôt, ơt – 3 câu)
  mkTv4('tv4-w11-1', 11, 's', 'oc', 'sắc', 'sóc', 'chú sóc nâu nhanh nhẹn', '🐿️', ['s', 'x', 'c', 't'], ['oc', 'ôc', 'uc', 'ưc'], TONE_NANG),
  mkTv4('tv4-w11-2', 11, 'b', 'at', 'sắc', 'bát', 'cái bát ăn cơm', '🥣', ['b', 'c', 'm', 't'], ['at', 'ăt', 'ât', 'ac'], TONE_NANG),
  mkTv4('tv4-w11-3', 11, 'r', 'ôt', 'sắc', 'rốt', 'củ cà rốt màu cam', '🥕', ['r', 's', 't', 'c'], ['ôt', 'ot', 'ơt', 'ôc'], TONE_NANG),

  // Tuần 12 (et, êt, it, ut, ưt, ap, ăp, âp, op, ôp, ơp – 3 câu)
  mkTv4('tv4-w12-1', 12, 'v', 'it', 'nặng', 'vịt', 'chú vịt bơi dưới ao', '🦆', ['v', 'b', 'm', 't'], ['it', 'et', 'êt', 'ut'], TONE_NANG),
  mkTv4('tv4-w12-2', 12, 'b', 'ut', 'sắc', 'bút', 'chiếc bút viết bài', '✏️', ['b', 'c', 'm', 't'], ['ut', 'ưt', 'it', 'ôt'], TONE_NANG),
  mkTv4('tv4-w12-3', 12, 'c', 'ăp', 'nặng', 'cặp', 'chiếc cặp đi học', '🎒', ['c', 'k', 'b', 't'], ['ăp', 'ap', 'âp', 'op'], TONE_NANG),

  // Tuần 13 (ep, êp, ip, up, anh, ênh, inh, ach, êch, ich, ang, ăng, âng – 3 câu)
  mkTv4('tv4-w13-1', 13, 'b', 'anh', 'sắc', 'bánh', 'chiếc bánh thơm ngon', '🎂', ['b', 'c', 'm', 't'], ['anh', 'ênh', 'inh', 'ang'], TONE_BASIC),
  mkTv4('tv4-w13-2', 13, 's', 'ach', 'sắc', 'sách', 'quyển sách lớp 1', '📖', ['s', 'x', 'c', 't'], ['ach', 'êch', 'ich', 'anh'], TONE_NANG),
  mkTv4('tv4-w13-3', 13, 'tr', 'ăng', 'ngang', 'trăng', 'vầng trăng sáng đêm rằm', '🌙', ['tr', 'ch', 't', 'th'], ['ăng', 'ang', 'âng', 'anh'], TONE_BASIC),

  // Tuần 14 (ong, ông, ung, ưng, iêc, iên, iêp, iêng, iêm, iêt, iêu, yêu – 3 câu)
  mkTv4('tv4-w14-1', 14, 'b', 'ong', 'sắc', 'bóng', 'quả bóng tròn', '⚽', ['b', 'c', 's', 'm'], ['ong', 'ông', 'ung', 'ưng'], TONE_BASIC),
  mkTv4('tv4-w14-2', 14, 'b', 'iên', 'hỏi', 'biển', 'biển xanh sóng vỗ', '🌊', ['b', 'c', 'm', 't'], ['iên', 'iêng', 'iêm', 'iêt'], TONE_BASIC),
  mkTv4('tv4-w14-3', 14, 'd', 'iêu', 'huyền', 'diều', 'cánh diều bay cao', '🪁', ['d', 'đ', 'r', 't'], ['iêu', 'iên', 'iêm', 'iêt'], TONE_BASIC),

  // Tuần 15 (uôi, uôm, uôc, uôt, uôn, uông, ươi, ươu – 3 câu)
  mkTv4('tv4-w15-1', 15, 'ch', 'uôi', 'sắc', 'chuối', 'nải chuối chín vàng', '🍌', ['ch', 'tr', 'c', 'th'], ['uôi', 'ươi', 'uôn', 'uôt'], TONE_BASIC),
  mkTv4('tv4-w15-2', 15, 'ch', 'uôt', 'nặng', 'chuột', 'chú chuột nhỏ tinh nghịch', '🐭', ['ch', 'tr', 'c', 'th'], ['uôt', 'uôc', 'uôi', 'uôn'], TONE_NANG),
  mkTv4('tv4-w15-3', 15, 'b', 'ươi', 'hỏi', 'bưởi', 'quả bưởi tròn xanh', '🍊', ['b', 'c', 'm', 't'], ['ươi', 'ươu', 'uôi', 'uôn'], TONE_BASIC),

  // Tuần 16 (ươc, ươt, ươm, ươp, ươn, ương, oa, oe – 3 câu)
  mkTv4('tv4-w16-1', 16, 'th', 'ươc', 'sắc', 'thước', 'chiếc thước kẻ thẳng', '📏', ['th', 't', 'tr', 'ch'], ['ươc', 'ươt', 'ươn', 'ương'], TONE_NANG),
  mkTv4('tv4-w16-2', 16, 'b', 'ươm', 'sắc', 'bướm', 'chú bướm xinh bay lượn', '🦋', ['b', 'c', 'm', 'v'], ['ươm', 'ươp', 'ươn', 'ương'], TONE_BASIC),
  mkTv4('tv4-w16-3', 16, 'h', 'oa', 'ngang', 'hoa', 'bông hoa tươi thắm', '🌸', ['h', 'l', 'c', 'k'], ['oa', 'oe', 'ua', 'ia'], TONE_BASIC),

  // Tuần 17 (oan, oăn, oat, oăt, oai, uê, uy, uân, uât, uyên, uyêt – 3 câu)
  mkTv4('tv4-w17-1', 17, 'x', 'oai', 'huyền', 'xoài', 'quả xoài chín vàng ngọt', '🥭', ['x', 's', 't', 'c'], ['oai', 'oan', 'oat', 'oa'], TONE_BASIC),
  mkTv4('tv4-w17-2', 17, 'h', 'uê', 'nặng', 'huệ', 'bông huệ trắng thơm', '🌺', ['h', 'kh', 'c', 'l'], ['uê', 'uy', 'uân', 'oe'], TONE_NANG),
  mkTv4('tv4-w17-3', 17, 'th', 'uyên', 'huyền', 'thuyền', 'con thuyền trôi trên sông', '🛶', ['th', 't', 'tr', 'ch'], ['uyên', 'uyêt', 'uân', 'uê'], TONE_BASIC),
  ...TV4_STD_EXTRA_HK1,
  ...TV4_EXP20_HK1,
];

// ============================================================================
// TV-5: TÌM VẦN PHÙ HỢP (Tuần 6–17: 47 câu — gợi ý không lộ đáp án)
// ============================================================================
export const TV5_WEEKLY_HK1: WeeklyFindRhymeQuestion[] = [
  // Tuần 6 (ia, ua, ưa – 4 câu)
  mkTv5('tv5-w6-1', 6, 'lá m...', 'Loại cây thân đốt có nước rất ngọt.', '🎋', 'ía', ['ía', 'úa', 'ứa', 'á']),
  mkTv5('tv5-w6-2', 6, 'chú r...', 'Con vật có mai cứng, bước đi chậm rãi.', '🐢', 'ùa', ['ùa', 'ừa', 'ìa', 'ù']),
  mkTv5('tv5-w6-3', 6, 'mùa m...', 'Hiện tượng nước rơi từ đám mây xuống đất.', '🌧️', 'ưa', ['ưa', 'ua', 'ia', 'ơ']),
  mkTv5('tv5-w6-4', 6, 'th...', 'Đồ dùng nhỏ bé cầm tay để xúc cơm, xúc cháo.', '🥄', 'ìa', ['ìa', 'ùa', 'ừa', 'à']),

  // Tuần 7 (ôn tập ia, ua, ưa với âm mới ph, qu, v, x – 3 câu)
  mkTv5('tv5-w7-1', 7, 'c...', 'Con vật có tám cẳng, hai càng kẹp và bò ngang.', '🦀', 'ua', ['ua', 'ưa', 'ia', 'a']),
  mkTv5('tv5-w7-2', 7, 'quả d...', 'Loại quả vỏ xanh, ruột đỏ ăn rất mát.', '🍉', 'ưa', ['ưa', 'ua', 'ia', 'ơ']),
  mkTv5('tv5-w7-3', 7, 'ly s...', 'Thức uống màu trắng thơm ngon giúp bé cao lớn.', '🥛', 'ữa', ['ữa', 'ủa', 'ỉa', 'ũ']),

  // Tuần 8 (an, ăn, ân, on, ôn, ơn, en, ên, in, un, am, ăm, âm – 4 câu)
  mkTv5('tv5-w8-1', 8, 'b...', 'Đồ vật bằng gỗ dùng để đặt sách vở khi ngồi học.', '🪑', 'àn', ['àn', 'ằn', 'ần', 'òn']),
  mkTv5('tv5-w8-2', 8, 'lá s...', 'Loài cây mọc dưới đầm, nở bông hồng thơm ngát.', '🪷', 'en', ['en', 'ên', 'in', 'un']),
  mkTv5('tv5-w8-3', 8, 'quả c...', 'Loại quả tròn vỏ màu vàng rực, nhiều múi mọng nước, giàu vitamin C.', '🍊', 'am', ['am', 'ăm', 'âm', 'an']),
  mkTv5('tv5-w8-4', 8, 'n...', 'Mọc trên đất ẩm, có chiếc mũ tròn xoe như cái ô nhỏ.', '🍄', 'ấm', ['ấm', 'ắm', 'ám', 'ấn']),

  // Tuần 9 (om, ôm, ơm, em, êm, im, um, ai, ay, ây, oi, ôi, ơi – 4 câu)
  mkTv5('tv5-w9-1', 9, 'con t...', 'Con vật sống dưới nước, có râu dài và vỏ cong.', '🦐', 'ôm', ['ôm', 'om', 'ơm', 'âm']),
  mkTv5('tv5-w9-2', 9, 'con ch...', 'Loài vật có đôi cánh, bay lượn và hót líu lo.', '🐦', 'im', ['im', 'em', 'êm', 'um']),
  mkTv5('tv5-w9-3', 9, 'đám m...', 'Những cụm trắng xốp trôi bồng bềnh trên bầu trời.', '☁️', 'ây', ['ây', 'ay', 'ai', 'ôi']),
  mkTv5('tv5-w9-4', 9, 'con v...', 'Con vật to lớn có chiếc vòi dài và đôi tai to.', '🐘', 'oi', ['oi', 'ôi', 'ơi', 'ai']),

  // Tuần 10 (ui, ưi, ao, eo, au, âu, êu, iu, ưu – 4 câu)
  mkTv5('tv5-w10-1', 10, 'ngọn n...', 'Nơi đất đá nhô lên rất cao trên mặt đất.', '⛰️', 'úi', ['úi', 'ửi', 'ói', 'ối']),
  mkTv5('tv5-w10-2', 10, 'quả t...', 'Loại quả vỏ đỏ tươi, ăn giòn và ngọt.', '🍎', 'áo', ['áo', 'éo', 'áu', 'ấu']),
  mkTv5('tv5-w10-3', 10, 'con m...', 'Con vật nhỏ kêu meo meo và thích bắt chuột.', '🐱', 'èo', ['èo', 'ào', 'àu', 'ều']),
  mkTv5('tv5-w10-4', 10, 'con g...', 'Con vật có bộ lông dày màu nâu và thích mật ong.', '🐻', 'ấu', ['ấu', 'áu', 'áo', 'ứu']),

  // Tuần 11 (ac, ăc, âc, oc, ôc, uc, ưc, at, ăt, ât, ot, ôt, ơt – 4 câu)
  mkTv5('tv5-w11-1', 11, 'con s...', 'Con vật nhỏ có chiếc đuôi xù, thích leo cây ăn hạt.', '🐿️', 'óc', ['óc', 'ốc', 'úc', 'ức']),
  mkTv5('tv5-w11-2', 11, 'cái b...', 'Đồ dùng tròn sâu lòng dùng để đựng cơm ăn hằng ngày.', '🥣', 'át', ['át', 'ắt', 'ất', 'ác']),
  mkTv5('tv5-w11-3', 11, 'cà r...', 'Loại củ màu cam giòn ngọt mà chú thỏ rất thích.', '🥕', 'ốt', ['ốt', 'ót', 'ớt', 'ốc']),
  mkTv5('tv5-w11-4', 11, 'quả ...', 'Loại quả nhỏ màu đỏ có vị rất cay.', '🌶️', 'ớt', ['ớt', 'ót', 'ốt', 'ất']),

  // Tuần 12 (et, êt, it, ut, ưt, ap, ăp, âp, op, ôp, ơp – 4 câu)
  mkTv5('tv5-w12-1', 12, 'con v...', 'Con vật có mỏ dẹt, kêu cạp cạp và bơi dưới ao.', '🦆', 'ịt', ['ịt', 'ẹt', 'ệt', 'ụt']),
  mkTv5('tv5-w12-2', 12, 'b...', 'Đồ dùng học tập bé cầm tay để tập viết và vẽ.', '✏️', 'út', ['út', 'ứt', 'ít', 'ốt']),
  mkTv5('tv5-w12-3', 12, 'xe đ...', 'Phương tiện có hai bánh tròn và bàn đẩy bằng chân.', '🚲', 'ạp', ['ạp', 'ặp', 'ập', 'ạt']),
  mkTv5('tv5-w12-4', 12, 'cái c...', 'Đồ dùng học sinh đeo sau lưng để đựng đồ học tập.', '🎒', 'ặp', ['ặp', 'ạp', 'ập', 'ặt']),

  // Tuần 13 (ep, êp, ip, up, anh, ênh, inh, ach, êch, ich, ang, ăng, âng – 4 câu)
  mkTv5('tv5-w13-1', 13, 'đôi d...', 'Đồ vật bé đi vào chân hằng ngày.', '🩴', 'ép', ['ép', 'ếp', 'íp', 'úp']),
  mkTv5('tv5-w13-2', 13, 'con ...', 'Con vật da xanh, nhảy giỏi và hay kêu sau cơn mưa.', '🐸', 'ếch', ['ếch', 'ách', 'ích', 'ết']),
  mkTv5('tv5-w13-3', 13, 'tủ s...', 'Đồ dùng có nhiều trang in chữ và tranh để bé tập đọc.', '📖', 'ách', ['ách', 'ếch', 'ích', 'ánh']),
  mkTv5('tv5-w13-4', 13, 'ánh tr...', 'Vầng sáng tròn dịu nhẹ tỏa xuống vào ban đêm.', '🌙', 'ăng', ['ăng', 'ang', 'âng', 'anh']),

  // Tuần 14 (ong, ông, ung, ưng, iêc, iên, iêp, iêng, iêm, iêt, iêu, yêu – 4 câu)
  mkTv5('tv5-w14-1', 14, 'quả b...', 'Đồ chơi hình tròn, lăn trên sân cỏ để các bạn đá.', '⚽', 'óng', ['óng', 'ống', 'úng', 'ứng']),
  mkTv5('tv5-w14-2', 14, 'con k...', 'Loài côn trùng nhỏ xíu, sống thành đàn chăm chỉ.', '🐜', 'iến', ['iến', 'iết', 'iếm', 'iếng']),
  mkTv5('tv5-w14-3', 14, 'cánh d...', 'Đồ chơi bay cao trên bầu trời nhờ sức gió.', '🪁', 'iều', ['iều', 'iền', 'iềm', 'iệt']),
  mkTv5('tv5-w14-4', 14, 'dòng s...', 'Dòng nước rộng lớn chảy dài qua làng quê.', '🌊', 'ông', ['ông', 'ong', 'ung', 'ưng']),

  // Tuần 15 (uôi, uôm, uôc, uôt, uôn, uông, ươi, ươu – 4 câu)
  mkTv5('tv5-w15-1', 15, 'quả ch...', 'Loại quả mọc thành nải, chín có vỏ màu vàng ngọt thơm.', '🍌', 'uối', ['uối', 'ưới', 'uốn', 'uốt']),
  mkTv5('tv5-w15-2', 15, 'cánh b...', 'Tấm vải lớn căng trên tàu để đón gió ra khơi.', '⛵', 'uồm', ['uồm', 'uồn', 'uộc', 'uông']),
  mkTv5('tv5-w15-3', 15, 'con ch...', 'Con vật nhỏ chạy rất nhanh và hay sợ mèo.', '🐭', 'uột', ['uột', 'uộc', 'uối', 'uôn']),
  mkTv5('tv5-w15-4', 15, 'quả b...', 'Loại quả tròn to, nhiều múi mọng nước thơm mát.', '🍊', 'ưởi', ['ưởi', 'ướu', 'uổi', 'uồn']),

  // Tuần 16 (ươc, ươt, ươm, ươp, ươn, ương, oa, oe – 4 câu)
  mkTv5('tv5-w16-1', 16, 'cái th...', 'Đồ dùng học tập thẳng dài có vạch chia để kẻ đường thẳng.', '📏', 'ước', ['ước', 'ướt', 'ươn', 'ương']),
  mkTv5('tv5-w16-2', 16, 'con b...', 'Loài côn trùng có đôi cánh sặc sỡ bay bên khóm hoa.', '🦋', 'ướm', ['ướm', 'ướp', 'ươn', 'ước']),
  mkTv5('tv5-w16-3', 16, 'mái tr...', 'Nơi các bạn nhỏ đến học tập và vui chơi mỗi ngày.', '🏫', 'ường', ['ường', 'ườn', 'ước', 'ướt']),
  mkTv5('tv5-w16-4', 16, 'bông h...', 'Phần rực rỡ nhiều màu sắc tỏa hương thơm trên cây.', '🌸', 'oa', ['oa', 'oe', 'ua', 'ia']),

  // Tuần 17 (oan, oăn, oat, oăt, oai, uê, uy, uân, uât, uyên, uyêt – 4 câu)
  mkTv5('tv5-w17-1', 17, 'quả x...', 'Loại quả vỏ vàng ươm, thịt mềm và vị ngọt thơm.', '🥭', 'oài', ['oài', 'oàn', 'oát', 'oa']),
  mkTv5('tv5-w17-2', 17, 'hoa h...', 'Loài hoa cánh trắng muốt tỏa hương thơm dịu.', '🌺', 'uệ', ['uệ', 'uy', 'uân', 'oe']),
  mkTv5('tv5-w17-3', 17, 'con th...', 'Phương tiện lướt trên mặt nước đưa người qua sông.', '🛶', 'uyền', ['uyền', 'uyết', 'uân', 'uê']),
  mkTv5('tv5-w17-4', 17, 'mùa x...', 'Mùa đầu năm ấm áp, trăm hoa đua nở.', '🌸', 'uân', ['uân', 'uất', 'oan', 'uyên']),
  ...TV5_STD_EXTRA_HK1,
  ...TV5_EXP20_HK1,
];

// ============================================================================
// TV-6: CHỌN TIẾNG CÓ VẦN ĐÃ HỌC (Tuần 6–17: 47 câu — 100% đáp án hợp lệ tuần)
// ============================================================================
export const TV6_WEEKLY_HK1: WeeklyRhymeChoiceQuestion[] = [
  // Tuần 6 (ia, ua, ưa – 4 câu)
  mkTv6('tv6-w6-1', 6, 'ia', 'mía', ['mía', 'rùa', 'mưa', 'lá'], 'Con hãy tìm tiếng có âm i đứng trước âm a nhé!'),
  mkTv6('tv6-w6-2', 6, 'ua', 'rùa', ['rùa', 'mía', 'dưa', 'cá'], 'Con hãy tìm tiếng có âm u đứng trước âm a nhé!'),
  mkTv6('tv6-w6-3', 6, 'ưa', 'mưa', ['mưa', 'cua', 'thìa', 'nho'], 'Con hãy tìm tiếng có âm ư đứng trước âm a nhé!'),
  mkTv6('tv6-w6-4', 6, 'ia', 'thìa', ['thìa', 'cua', 'dừa', 'thỏ'], 'Con hãy quan sát kỹ vần đứng sau âm đầu nhé!'),

  // Tuần 7 (ôn ia, ua, ưa với âm mới ph, qu, v, x – 3 câu)
  mkTv6('tv6-w7-1', 7, 'ua', 'cua', ['cua', 'quả', 'phở', 'xe'], 'Tìm tiếng chứa vần ua trong các tiếng sau nhé!'),
  mkTv6('tv6-w7-2', 7, 'ưa', 'sữa', ['sữa', 'vở', 'mía', 'rùa'], 'Tìm tiếng chứa vần ưa trong các tiếng sau nhé!'),
  mkTv6('tv6-w7-3', 7, 'ia', 'đĩa', ['đĩa', 'quê', 'dưa', 'lụa'], 'Tìm tiếng chứa vần ia trong các tiếng sau nhé!'),

  // Tuần 8 (an, ăn, ân, on, ôn, ơn, en, ên, in, un, am, ăm, âm – 4 câu)
  mkTv6('tv6-w8-1', 8, 'an', 'bàn', ['bàn', 'sen', 'cam', 'rắn'], 'Tìm tiếng có âm a đứng trước âm n nhé!'),
  mkTv6('tv6-w8-2', 8, 'en', 'sen', ['sen', 'nhện', 'nấm', 'bàn'], 'Tìm tiếng có âm e đứng trước âm n nhé!'),
  mkTv6('tv6-w8-3', 8, 'am', 'cam', ['cam', 'nấm', 'bàn', 'cún'], 'Tìm tiếng có âm a đứng trước âm m nhé!'),
  mkTv6('tv6-w8-4', 8, 'ân', 'sân', ['sân', 'rắn', 'bòn', 'kèn'], 'Tìm tiếng có âm â đứng trước âm n nhé!'),

  // Tuần 9 (om, ôm, ơm, em, êm, im, um, ai, ay, ây, oi, ôi, ơi – 4 câu)
  mkTv6('tv6-w9-1', 9, 'ôm', 'tôm', ['tôm', 'cơm', 'chim', 'voi'], 'Tìm tiếng có âm ô đứng trước âm m nhé!'),
  mkTv6('tv6-w9-2', 9, 'im', 'chim', ['chim', 'kem', 'nồi', 'mây'], 'Tìm tiếng có âm i đứng trước âm m nhé!'),
  mkTv6('tv6-w9-3', 9, 'ai', 'mai', ['mai', 'mây', 'voi', 'tôm'], 'Tìm tiếng có âm a đứng trước âm i nhé!'),
  mkTv6('tv6-w9-4', 9, 'ôi', 'nồi', ['nồi', 'voi', 'trời', 'kem'], 'Tìm tiếng có âm ô đứng trước âm i nhé!'),

  // Tuần 10 (ui, ưi, ao, eo, au, âu, êu, iu, ưu – 4 câu)
  mkTv6('tv6-w10-1', 10, 'ao', 'táo', ['táo', 'mèo', 'gấu', 'núi'], 'Tìm tiếng có âm a đứng trước âm o nhé!'),
  mkTv6('tv6-w10-2', 10, 'eo', 'mèo', ['mèo', 'sao', 'trâu', 'cừu'], 'Tìm tiếng có âm e đứng trước âm o nhé!'),
  mkTv6('tv6-w10-3', 10, 'âu', 'trâu', ['trâu', 'rau', 'táo', 'núi'], 'Tìm tiếng có âm â đứng trước âm u nhé!'),
  mkTv6('tv6-w10-4', 10, 'ui', 'núi', ['núi', 'gửi', 'voi', 'mèo'], 'Tìm tiếng có âm u đứng trước âm i nhé!'),

  // Tuần 11 (ac, ăc, âc, oc, ôc, uc, ưc, at, ăt, ât, ot, ôt, ơt – 4 câu)
  mkTv6('tv6-w11-1', 11, 'oc', 'sóc', ['sóc', 'cúc', 'bát', 'rốt'], 'Tìm tiếng có âm o đứng trước âm c nhé!'),
  mkTv6('tv6-w11-2', 11, 'at', 'bát', ['bát', 'mắt', 'bác', 'sóc'], 'Tìm tiếng có âm a đứng trước âm t nhé!'),
  mkTv6('tv6-w11-3', 11, 'ôt', 'rốt', ['rốt', 'ớt', 'cốc', 'bát'], 'Tìm tiếng có âm ô đứng trước âm t nhé!'),
  mkTv6('tv6-w11-4', 11, 'uc', 'cúc', ['cúc', 'sóc', 'mực', 'cắt'], 'Tìm tiếng có âm u đứng trước âm c nhé!'),

  // Tuần 12 (et, êt, it, ut, ưt, ap, ăp, âp, op, ôp, ơp – 4 câu)
  mkTv6('tv6-w12-1', 12, 'it', 'vịt', ['vịt', 'vẹt', 'tết', 'bút'], 'Tìm tiếng có âm i đứng trước âm t nhé!'),
  mkTv6('tv6-w12-2', 12, 'ut', 'bút', ['bút', 'vịt', 'cặp', 'hộp'], 'Tìm tiếng có âm u đứng trước âm t nhé!'),
  mkTv6('tv6-w12-3', 12, 'ap', 'đạp', ['đạp', 'cặp', 'hộp', 'bút'], 'Tìm tiếng có âm a đứng trước âm p nhé!'),
  mkTv6('tv6-w12-4', 12, 'ôp', 'hộp', ['hộp', 'cọp', 'lớp', 'tết'], 'Tìm tiếng có âm ô đứng trước âm p nhé!'),

  // Tuần 13 (ep, êp, ip, up, anh, ênh, inh, ach, êch, ich, ang, ăng, âng – 4 câu)
  mkTv6('tv6-w13-1', 13, 'anh', 'bánh', ['bánh', 'sách', 'bảng', 'dép'], 'Tìm tiếng có vần anh nhé!'),
  mkTv6('tv6-w13-2', 13, 'ach', 'sách', ['sách', 'ếch', 'lịch', 'bánh'], 'Tìm tiếng có vần ach nhé!'),
  mkTv6('tv6-w13-3', 13, 'ăng', 'trăng', ['trăng', 'bảng', 'tầng', 'bánh'], 'Tìm tiếng có vần ăng nhé!'),
  mkTv6('tv6-w13-4', 13, 'êch', 'ếch', ['ếch', 'sách', 'kịch', 'dép'], 'Tìm tiếng có vần êch nhé!'),

  // Tuần 14 (ong, ông, ung, ưng, iêc, iên, iêp, iêng, iêm, iêt, iêu, yêu – 4 câu)
  mkTv6('tv6-w14-1', 14, 'ong', 'bóng', ['bóng', 'sông', 'trứng', 'biển'], 'Tìm tiếng có vần ong nhé!'),
  mkTv6('tv6-w14-2', 14, 'ông', 'sông', ['sông', 'ong', 'súng', 'kiến'], 'Tìm tiếng có vần ông nhé!'),
  mkTv6('tv6-w14-3', 14, 'iên', 'biển', ['biển', 'diều', 'chiêng', 'ong'], 'Tìm tiếng có vần iên nhé!'),
  mkTv6('tv6-w14-4', 14, 'iêu', 'diều', ['diều', 'kiến', 'tiết', 'trứng'], 'Tìm tiếng có vần iêu nhé!'),

  // Tuần 15 (uôi, uôm, uôc, uôt, uôn, uông, ươi, ươu – 4 câu)
  mkTv6('tv6-w15-1', 15, 'uôi', 'chuối', ['chuối', 'bưởi', 'chuột', 'buồm'], 'Tìm tiếng có vần uôi nhé!'),
  mkTv6('tv6-w15-2', 15, 'uôt', 'chuột', ['chuột', 'chuông', 'cuốc', 'hươu'], 'Tìm tiếng có vần uôt nhé!'),
  mkTv6('tv6-w15-3', 15, 'ươi', 'bưởi', ['bưởi', 'chuối', 'hươu', 'buồm'], 'Tìm tiếng có vần ươi nhé!'),
  mkTv6('tv6-w15-4', 15, 'uông', 'chuông', ['chuông', 'buồm', 'chuột', 'bưởi'], 'Tìm tiếng có vần uông nhé!'),

  // Tuần 16 (ươc, ươt, ươm, ươp, ươn, ương, oa, oe – 4 câu)
  mkTv6('tv6-w16-1', 16, 'ươc', 'thước', ['thước', 'bướm', 'vườn', 'hoa'], 'Tìm tiếng có vần ươc nhé!'),
  mkTv6('tv6-w16-2', 16, 'ương', 'trường', ['trường', 'vườn', 'bướm', 'xoe'], 'Tìm tiếng có vần ương nhé!'),
  mkTv6('tv6-w16-3', 16, 'oa', 'hoa', ['hoa', 'xoe', 'mưa', 'thước'], 'Tìm tiếng có vần oa nhé!'),
  mkTv6('tv6-w16-4', 16, 'ươm', 'bướm', ['bướm', 'mướp', 'trường', 'hoa'], 'Tìm tiếng có vần ươm nhé!'),

  // Tuần 17 (oan, oăn, oat, oăt, oai, uê, uy, uân, uât, uyên, uyêt – 4 câu)
  mkTv6('tv6-w17-1', 17, 'oai', 'xoài', ['xoài', 'toán', 'huệ', 'xuân'], 'Tìm tiếng có vần oai nhé!'),
  mkTv6('tv6-w17-2', 17, 'uyên', 'thuyền', ['thuyền', 'tuyết', 'xuân', 'xoài'], 'Tìm tiếng có vần uyên nhé!'),
  mkTv6('tv6-w17-3', 17, 'uân', 'xuân', ['xuân', 'huệ', 'toán', 'thuyền'], 'Tìm tiếng có vần uân nhé!'),
  mkTv6('tv6-w17-4', 17, 'uê', 'huệ', ['huệ', 'xoài', 'tuyết', 'toán'], 'Tìm tiếng có vần uê nhé!'),
  ...TV6_STD_EXTRA_HK1,
  ...TV6_EXP20_HK1,
];

// ============================================================================
// TV-7: DẤU THANH KỲ DIỆU (Tuần 1–17: 53 câu — chuẩn mẫu câu hỏi & tuần học)
// ============================================================================
export const TV7_WEEKLY_HK1: WeeklyToneQuestion[] = [
  // Tuần 1 (Làm quen 5 dấu thanh – 6 câu)
  mkTv7('tv7-w1-1', 1, 'ba', 'người sinh ra bố hoặc mẹ của em', 'bà (dấu huyền)', ['bà (dấu huyền)', 'bá (dấu sắc)', 'bả (dấu hỏi)', 'bạ (dấu nặng)']),
  mkTv7('tv7-w1-2', 1, 'ca', 'con vật sống dưới nước, có vây và đuôi', 'cá (dấu sắc)', ['cá (dấu sắc)', 'cà (dấu huyền)', 'cả (dấu hỏi)', 'cạ (dấu nặng)']),
  mkTv7('tv7-w1-3', 1, 'bo', 'con vật cho sữa, thích ăn cỏ', 'bò (dấu huyền)', ['bò (dấu huyền)', 'bó (dấu sắc)', 'bỏ (dấu hỏi)', 'bọ (dấu nặng)']),
  mkTv7('tv7-w1-4', 1, 'co', 'cây nhỏ màu xanh mọc trên mặt đất', 'cỏ (dấu hỏi)', ['cỏ (dấu hỏi)', 'có (dấu sắc)', 'cò (dấu huyền)', 'cọ (dấu nặng)']),
  mkTv7('tv7-w1-5', 1, 'me', 'người sinh ra và chăm sóc em hằng ngày', 'mẹ (dấu nặng)', ['mẹ (dấu nặng)', 'mè (dấu huyền)', 'mé (dấu sắc)', 'mẻ (dấu hỏi)']),
  mkTv7('tv7-w1-6', 1, 'mu', 'đồ vật đội trên đầu che nắng mưa', 'mũ (dấu ngã)', ['mũ (dấu ngã)', 'mù (dấu huyền)', 'mú (dấu sắc)', 'mủ (dấu hỏi)']),

  // Tuần 2 (CHỈ dùng a, b, c, e, ê và dấu huyền, dấu sắc – 6 câu)
  mkTv7('tv7-w2-1', 2, 'ba', 'người sinh ra bố hoặc mẹ của em', 'bà (dấu huyền)', ['bà (dấu huyền)', 'bá (dấu sắc)']),
  mkTv7('tv7-w2-2', 2, 'ca', 'con vật bơi dưới nước, có vây và đuôi', 'cá (dấu sắc)', ['cá (dấu sắc)', 'cà (dấu huyền)']),
  mkTv7('tv7-w2-3', 2, 'ca', 'loại quả màu tím dùng nấu canh', 'cà (dấu huyền)', ['cà (dấu huyền)', 'cá (dấu sắc)']),
  mkTv7('tv7-w2-4', 2, 'be', 'em nhỏ đáng yêu trong gia đình', 'bé (dấu sắc)', ['bé (dấu sắc)', 'bè (dấu huyền)']),
  mkTv7('tv7-w2-5', 2, 'be', 'tấm gỗ kết lại nổi trên mặt nước', 'bè (dấu huyền)', ['bè (dấu huyền)', 'bé (dấu sắc)']),
  mkTv7('tv7-w2-6', 2, 'bê', 'hành động ôm em nhỏ trên tay', 'bế (dấu sắc)', ['bế (dấu sắc)', 'bề (dấu huyền)']),

  // Tuần 3 (thêm o, ô, d, đ, ơ và dấu hỏi, nặng, ngã – 7 câu)
  mkTv7('tv7-w3-1', 3, 'bo', 'con vật cho sữa, thích ăn cỏ', 'bò (dấu huyền)', ['bò (dấu huyền)', 'bó (dấu sắc)', 'bỏ (dấu hỏi)', 'bọ (dấu nặng)']),
  mkTv7('tv7-w3-2', 3, 'co', 'cây nhỏ màu xanh mọc trên sân cỏ', 'cỏ (dấu hỏi)', ['cỏ (dấu hỏi)', 'cò (dấu huyền)', 'có (dấu sắc)', 'cọ (dấu nặng)']),
  mkTv7('tv7-w3-3', 3, 'bô', 'người cha yêu quý của em', 'bố (dấu sắc)', ['bố (dấu sắc)', 'bồ (dấu huyền)', 'bổ (dấu hỏi)', 'bộ (dấu nặng)']),
  mkTv7('tv7-w3-4', 3, 'đo', 'màu sắc rực rỡ của lá cờ sao vàng', 'đỏ (dấu hỏi)', ['đỏ (dấu hỏi)', 'đò (dấu huyền)', 'đó (dấu sắc)', 'đọ (dấu nặng)']),
  mkTv7('tv7-w3-5', 3, 'đô', 'loại hạt nhỏ dùng nấu chè hoặc xôi', 'đỗ (dấu ngã)', ['đỗ (dấu ngã)', 'đổ (dấu hỏi)', 'đồ (dấu huyền)', 'độ (dấu nặng)']),
  mkTv7('tv7-w3-6', 3, 'dê', 'con côn trùng nhỏ biết kêu râm ran', 'dế (dấu sắc)', ['dế (dấu sắc)', 'dề (dấu huyền)', 'dể (dấu hỏi)', 'dễ (dấu ngã)']),
  mkTv7('tv7-w3-7', 3, 'co', 'loài chim lông trắng, chân cao hay đứng trên ruộng', 'cò (dấu huyền)', ['cò (dấu huyền)', 'cỏ (dấu hỏi)', 'có (dấu sắc)', 'cọ (dấu nặng)']),

  // Tuần 4 (i, k, h, l, u, ư, ch, kh – 5 câu)
  mkTv7('tv7-w4-1', 4, 'la', 'phần màu xanh mọc trên cành cây', 'lá (dấu sắc)', ['lá (dấu sắc)', 'là (dấu huyền)', 'lả (dấu hỏi)', 'lạ (dấu nặng)']),
  mkTv7('tv7-w4-2', 4, 'hô', 'con vật to lớn có vằn đen sống trong rừng', 'hổ (dấu hỏi)', ['hổ (dấu hỏi)', 'hồ (dấu huyền)', 'hố (dấu sắc)', 'hộ (dấu nặng)']),
  mkTv7('tv7-w4-3', 4, 'cho', 'con vật trung thành trông giữ nhà', 'chó (dấu sắc)', ['chó (dấu sắc)', 'chò (dấu huyền)', 'chỏ (dấu hỏi)', 'chọ (dấu nặng)']),
  mkTv7('tv7-w4-4', 4, 'khi', 'con vật leo trèo giỏi, rất thích ăn trái cây', 'khỉ (dấu hỏi)', ['khỉ (dấu hỏi)', 'khí (dấu sắc)', 'khì (dấu huyền)', 'khị (dấu nặng)']),
  mkTv7('tv7-w4-5', 4, 'khê', 'loại quả có năm múi giống hình ngôi sao', 'khế (dấu sắc)', ['khế (dấu sắc)', 'khề (dấu huyền)', 'khể (dấu hỏi)', 'khẽ (dấu ngã)']),

  // Tuần 5 (m, n, g, gi, gh, nh, ng, ngh – 5 câu)
  mkTv7('tv7-w5-1', 5, 'ga', 'con vật gáy ò ó o mỗi buổi sáng', 'gà (dấu huyền)', ['gà (dấu huyền)', 'gá (dấu sắc)', 'gả (dấu hỏi)', 'gạ (dấu nặng)']),
  mkTv7('tv7-w5-2', 5, 'ghê', 'đồ vật có bốn chân để ngồi học bài', 'ghế (dấu sắc)', ['ghế (dấu sắc)', 'ghề (dấu huyền)', 'ghể (dấu hỏi)', 'ghệ (dấu nặng)']),
  mkTv7('tv7-w5-3', 5, 'nha', 'nơi gia đình em cùng sinh sống ấm áp', 'nhà (dấu huyền)', ['nhà (dấu huyền)', 'nhá (dấu sắc)', 'nhả (dấu hỏi)', 'nhã (dấu ngã)']),
  mkTv7('tv7-w5-4', 5, 'gô', 'vật liệu cứng lấy từ thân cây để đóng bàn ghế', 'gỗ (dấu ngã)', ['gỗ (dấu ngã)', 'gổ (dấu hỏi)', 'gồ (dấu huyền)', 'gộ (dấu nặng)']),
  mkTv7('tv7-w5-5', 5, 'nghe', 'con vật nhỏ đi theo trâu mẹ ngoài đồng', 'nghé (dấu sắc)', ['nghé (dấu sắc)', 'nghè (dấu huyền)', 'nghẻ (dấu hỏi)', 'nghẽ (dấu ngã)']),

  // Tuần 6 (r, s, t, tr, th, ia, ua, ưa – 2 câu)
  mkTv7('tv7-w6-1', 6, 'rua', 'con vật có chiếc mai cứng, đi chậm rãi', 'rùa (dấu huyền)', ['rùa (dấu huyền)', 'rúa (dấu sắc)', 'rủa (dấu hỏi)', 'rụa (dấu nặng)']),
  mkTv7('tv7-w6-2', 6, 'tho', 'con vật lông trắng, có đôi tai dài rất nhanh nhẹn', 'thỏ (dấu hỏi)', ['thỏ (dấu hỏi)', 'thò (dấu huyền)', 'thó (dấu sắc)', 'thọ (dấu nặng)']),

  // Tuần 7 (ph, qu, v, x, y – 2 câu)
  mkTv7('tv7-w7-1', 7, 'vơ', 'quyển giấy ô ly bé dùng tập viết hằng ngày', 'vở (dấu hỏi)', ['vở (dấu hỏi)', 'vờ (dấu huyền)', 'vớ (dấu sắc)', 'vỡ (dấu ngã)']),
  mkTv7('tv7-w7-2', 7, 'qua', 'món đồ đẹp tặng nhau vào dịp vui', 'quà (dấu huyền)', ['quà (dấu huyền)', 'quá (dấu sắc)', 'quả (dấu hỏi)', 'quạ (dấu nặng)']),

  // Tuần 8–17 (2 câu/tuần gắn đúng vần mới của tuần)
  mkTv7('tv7-w8-1', 8, 'ban', 'đồ vật đặt sách vở khi em ngồi học', 'bàn (dấu huyền)', ['bàn (dấu huyền)', 'bán (dấu sắc)', 'bản (dấu hỏi)', 'bạn (dấu nặng)']),
  mkTv7('tv7-w8-2', 8, 'nâm', 'cây nhỏ mọc trên đất ẩm, có mũ tròn xoe', 'nấm (dấu sắc)', ['nấm (dấu sắc)', 'nầm (dấu huyền)', 'nẩm (dấu hỏi)', 'nậm (dấu nặng)']),

  mkTv7('tv7-w9-1', 9, 'nôi', 'đồ dùng trong bếp dùng để nấu cơm, nấu canh', 'nồi (dấu huyền)', ['nồi (dấu huyền)', 'nối (dấu sắc)', 'nổi (dấu hỏi)', 'nội (dấu nặng)']),
  mkTv7('tv7-w9-2', 9, 'trơi', 'khoảng không gian xanh cao trên đầu chúng ta', 'trời (dấu huyền)', ['trời (dấu huyền)', 'trới (dấu sắc)', 'trởi (dấu hỏi)', 'trợi (dấu nặng)']),

  mkTv7('tv7-w10-1', 10, 'meo', 'con vật kêu meo meo, thích bắt chuột', 'mèo (dấu huyền)', ['mèo (dấu huyền)', 'méo (dấu sắc)', 'mẻo (dấu hỏi)', 'mẹo (dấu nặng)']),
  mkTv7('tv7-w10-2', 10, 'tao', 'loại quả tròn màu đỏ, ăn giòn và ngọt', 'táo (dấu sắc)', ['táo (dấu sắc)', 'tào (dấu huyền)', 'tảo (dấu hỏi)', 'tạo (dấu nặng)']),

  mkTv7('tv7-w11-1', 11, 'bat', 'đồ dùng tròn đựng cơm trong bữa ăn', 'bát (dấu sắc)', ['bát (dấu sắc)', 'bạt (dấu nặng)']),
  mkTv7('tv7-w11-2', 11, 'soc', 'con vật đuôi xù leo cây rất nhanh', 'sóc (dấu sắc)', ['sóc (dấu sắc)', 'sọc (dấu nặng)']),

  mkTv7('tv7-w12-1', 12, 'vit', 'con vật kêu cạp cạp, bơi lội dưới ao', 'vịt (dấu nặng)', ['vịt (dấu nặng)', 'vít (dấu sắc)']),
  mkTv7('tv7-w12-2', 12, 'but', 'đồ dùng học tập bé cầm để viết bài', 'bút (dấu sắc)', ['bút (dấu sắc)', 'bụt (dấu nặng)']),

  mkTv7('tv7-w13-1', 13, 'banh', 'món ăn thơm ngon trong ngày sinh nhật', 'bánh (dấu sắc)', ['bánh (dấu sắc)', 'bành (dấu huyền)', 'bảnh (dấu hỏi)', 'bạnh (dấu nặng)']),
  mkTv7('tv7-w13-2', 13, 'bang', 'tấm bảng trên lớp để cô giáo viết bài', 'bảng (dấu hỏi)', ['bảng (dấu hỏi)', 'bàng (dấu huyền)', 'báng (dấu sắc)', 'bạng (dấu nặng)']),

  mkTv7('tv7-w14-1', 14, 'bong', 'đồ chơi hình tròn lăn trên sân cỏ', 'bóng (dấu sắc)', ['bóng (dấu sắc)', 'bòng (dấu huyền)', 'bỏng (dấu hỏi)', 'bọng (dấu nặng)']),
  mkTv7('tv7-w14-2', 14, 'biên', 'vùng nước mặn mênh mông có sóng vỗ rì rào', 'biển (dấu hỏi)', ['biển (dấu hỏi)', 'biền (dấu huyền)', 'biến (dấu sắc)', 'biện (dấu nặng)']),

  mkTv7('tv7-w15-1', 15, 'chuôi', 'loại quả mọc thành nải, chín có vỏ màu vàng', 'chuối (dấu sắc)', ['chuối (dấu sắc)', 'chuồi (dấu huyền)', 'chuổi (dấu hỏi)', 'chuỗi (dấu ngã)']),
  mkTv7('tv7-w15-2', 15, 'bươi', 'loại quả tròn to nhiều múi ngọt mát', 'bưởi (dấu hỏi)', ['bưởi (dấu hỏi)', 'bười (dấu huyền)', 'bưới (dấu sắc)', 'bượi (dấu nặng)']),

  mkTv7('tv7-w16-1', 16, 'vươn', 'khu đất trồng nhiều cây xanh và hoa lá quanh nhà', 'vườn (dấu huyền)', ['vườn (dấu huyền)', 'vướn (dấu sắc)', 'vưởn (dấu hỏi)', 'vượn (dấu nặng)']),
  mkTv7('tv7-w16-2', 16, 'trương', 'ngôi nhà thứ hai nơi em đến học tập mỗi ngày', 'trường (dấu huyền)', ['trường (dấu huyền)', 'trướng (dấu sắc)', 'trưởng (dấu hỏi)', 'trượng (dấu nặng)']),

  mkTv7('tv7-w17-1', 17, 'xoai', 'loại quả chín vàng ươm có vị ngọt thơm', 'xoài (dấu huyền)', ['xoài (dấu huyền)', 'xoái (dấu sắc)', 'xoải (dấu hỏi)', 'xoại (dấu nặng)']),
  mkTv7('tv7-w17-2', 17, 'thuyên', 'phương tiện nổi lướt trên mặt sông', 'thuyền (dấu huyền)', ['thuyền (dấu huyền)', 'thuyến (dấu sắc)', 'thuyển (dấu hỏi)', 'thuyện (dấu nặng)']),
  ...TV7_STD_EXTRA_HK1,
  ...TV7_EXP20_HK1,
];

// ============================================================================
// TV-9: BẮT LỖI CHÍNH TẢ (Tuần 4–17: 36 câu — c/k, g/gh, ng/ngh 100% đúng tuần)
// ============================================================================
export const TV9_WEEKLY_HK1: WeeklySpellingQuestion[] = [
  // Tuần 4 (Chính tả c/k — chỉ dùng âm Tuần 2–4 – 5 câu)
  mkTv9('tv9-w4-1', 4, 'kẻ', 'cẻ', RULE_CK),
  mkTv9('tv9-w4-2', 4, 'kệ', 'cệ', RULE_CK),
  mkTv9('tv9-w4-3', 4, 'kì', 'cì', RULE_CK),
  mkTv9('tv9-w4-4', 4, 'cá', 'ká', RULE_CK),
  mkTv9('tv9-w4-5', 4, 'củ', 'kủ', RULE_CK),

  // Tuần 5 (Chính tả g/gh, ng/ngh — chỉ dùng âm Tuần 2–5 – 5 câu)
  mkTv9('tv9-w5-1', 5, 'ghế', 'gế', RULE_GGH),
  mkTv9('tv9-w5-2', 5, 'gà', 'ghà', RULE_GGH),
  mkTv9('tv9-w5-3', 5, 'ghẹ', 'gẹ', RULE_GGH),
  mkTv9('tv9-w5-4', 5, 'nghệ', 'ngệ', RULE_NGNGH),
  mkTv9('tv9-w5-5', 5, 'ngô', 'nghô', RULE_NGNGH),

  // Tuần 6 (Ôn c/k, g/gh kết hợp âm/vần Tuần 6 – 2 câu)
  mkTv9('tv9-w6-1', 6, 'kìa', 'cìa', RULE_CK),
  mkTv9('tv9-w6-2', 6, 'gỗ', 'ghỗ', RULE_GGH),

  // Tuần 7 (Bài 29 Luyện tập chính tả c/k, g/gh, ng/ngh — chỉ dùng âm/vần ≤ Tuần 7 – 4 câu)
  mkTv9('tv9-w7-1', 7, 'củ nghệ', 'củ ngệ', RULE_NGNGH),
  mkTv9('tv9-w7-2', 7, 'kẻ vở', 'cẻ vở', RULE_CK),
  mkTv9('tv9-w7-3', 7, 'ghế gỗ', 'gế gỗ', RULE_GGH),
  mkTv9('tv9-w7-4', 7, 'ngựa ô', 'nghựa ô', RULE_NGNGH),

  // Tuần 8–17 (2 câu/tuần kết hợp chính tả c/k, g/gh, ng/ngh với vần mới của tuần)
  mkTv9('tv9-w8-1', 8, 'quả cam', 'quả kam', RULE_CK),
  mkTv9('tv9-w8-2', 8, 'kèn lá', 'cèn lá', RULE_CK),

  mkTv9('tv9-w9-1', 9, 'que kem', 'que cem', RULE_CK),
  mkTv9('tv9-w9-2', 9, 'nồi cơm', 'nồi kơm', RULE_CK),

  mkTv9('tv9-w10-1', 10, 'cái kéo', 'cái céo', RULE_CK),
  mkTv9('tv9-w10-2', 10, 'con gấu', 'con ghấu', RULE_GGH),

  mkTv9('tv9-w11-1', 11, 'nụ cúc', 'nụ kúc', RULE_CK),
  mkTv9('tv9-w11-2', 11, 'cái cốc', 'cái kốc', RULE_CK),

  mkTv9('tv9-w12-1', 12, 'cái cặp', 'cái kặp', RULE_CK),
  mkTv9('tv9-w12-2', 12, 'kết bạn', 'cết bạn', RULE_CK),

  mkTv9('tv9-w13-1', 13, 'cành cây', 'kành cây', RULE_CK),
  mkTv9('tv9-w13-2', 13, 'kênh nhỏ', 'cênh nhỏ', RULE_CK),

  mkTv9('tv9-w14-1', 14, 'con kiến', 'con ciến', RULE_CK),
  mkTv9('tv9-w14-2', 14, 'nghiêng đầu', 'ngiêng đầu', RULE_NGNGH),

  mkTv9('tv9-w15-1', 15, 'cái cuốc', 'cái kuốc', RULE_CK),
  mkTv9('tv9-w15-2', 15, 'ngọn nguồn', 'nghọn nguồn', RULE_NGNGH),

  mkTv9('tv9-w16-1', 16, 'cái gương', 'cái ghương', RULE_GGH),
  mkTv9('tv9-w16-2', 16, 'cỏ hoa', 'kỏ hoa', RULE_CK),

  mkTv9('tv9-w17-1', 17, 'người ngoan', 'nghười ngoan', RULE_NGNGH),
  mkTv9('tv9-w17-2', 17, 'kể chuyện', 'cể chuyện', RULE_CK),
  ...TV9_STD_EXTRA_HK1,
  ...TV9_EXP20_HK1,
];
