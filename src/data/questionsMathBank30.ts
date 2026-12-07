/**
 * Ngân hàng chuẩn hóa ≥ 30 câu hỏi / trò chơi cho 19 trò chơi Toán lớp 1 (math-1 → math-19)
 * Kết hợp 100% câu hỏi gốc hiện có + các câu hỏi mới bám sát GDPT 2018 (Kết nối tri thức với cuộc sống).
 * Toàn bộ phép tính, phương án và đáp án đều được bảo đảm chính xác tuyệt đối về toán học.
 */

import {
  DEM_SO_QUESTIONS,
  DemSoQuestion,
  SO_SANH_QUESTIONS,
  SoSanhQuestion,
  PHEP_CONG_QUESTIONS,
  PhepCongQuestion,
} from './questions';
import {
  MISSING_NUMBER_QUESTIONS,
  MissingNumberQuestion,
  MATH_GROUP_MATCH_QUESTIONS,
  GroupMatchQuestion,
  SYMBOL_COMPARE_QUESTIONS,
  SymbolCompareQuestion,
  ORDER_NUMBERS_QUESTIONS,
  OrderNumbersQuestion,
  SUBTRACTION_QUESTIONS,
  SubtractionQuestion,
  MATH_EQUATION_CHOICE_QUESTIONS,
  EquationChoiceQuestion,
  GEOMETRY_QUESTIONS,
  GeometryQuestion,
  MATH_PICTURE_WORD_QUESTIONS,
  PictureWordMathQuestion,
  MATH_CHALLENGE_QUESTIONS,
  TENS_UNITS_QUESTIONS,
  TensUnitsQuestion,
  MATH_TRAIN_100_QUESTIONS,
  MATH_3D_SHAPES_QUESTIONS,
  MEASUREMENT_QUESTIONS,
  MeasurementQuestion,
  CLOCK_QUESTIONS,
  ClockQuestion,
  CALENDAR_QUESTIONS,
  CalendarQuestion,
  MATH_ROBOT_PATH_QUESTIONS,
} from './questionsAll';

// Helper tạo đúng 4 phương án số nguyên không âm, không trùng nhau, luôn chứa đáp án đúng
function makeIntOptions(correct: number, deltas: number[], minVal = 0, maxVal = 100): number[] {
  const set = new Set<number>([correct]);
  for (const d of deltas) {
    const v = correct + d;
    if (v >= minVal && v <= maxVal && v !== correct) set.add(v);
    if (set.size === 4) break;
  }
  let step = 1;
  while (set.size < 4) {
    if (correct + step <= maxVal) set.add(correct + step);
    if (set.size < 4 && correct - step >= minVal) set.add(correct - step);
    step++;
  }
  return Array.from(set).sort((a, b) => a - b);
}

// ==================== MATH-1: BÉ VUI ĐẾM SỐ (30 câu) ====================
const DEM_SO_EXTRA_SPECS: Array<{
  id: string;
  itemType: DemSoQuestion['itemType'];
  count: number;
  prompt: string;
  hint: string;
}> = [
  { id: 'ds-e1', itemType: 'flower', count: 0, prompt: 'Có bao nhiêu bông hoa hướng dương?', hint: 'Bé nhìn kỹ trong khung xem có bông hoa hướng dương nào không nhé!' },
  { id: 'ds-e2', itemType: 'star', count: 1, prompt: 'Có bao nhiêu ngôi sao?', hint: 'Bé quan sát trong hình xem có mấy ngôi sao nhé!' },
  { id: 'ds-e3', itemType: 'strawberry', count: 2, prompt: 'Có bao nhiêu quả dâu tây?', hint: 'Bé chạm vào từng quả dâu tây từ trái sang phải để đếm nhé!' },
  { id: 'ds-e4', itemType: 'flower', count: 3, prompt: 'Có bao nhiêu bông hoa hướng dương?', hint: 'Bé chạm và đếm lần lượt từng bông hoa hướng dương nhé!' },
  { id: 'ds-e5', itemType: 'apple', count: 4, prompt: 'Có bao nhiêu quả táo?', hint: 'Bé chạm vào từng quả táo trong hình để đếm lần lượt nhé!' },
  { id: 'ds-e6', itemType: 'bee', count: 4, prompt: 'Có bao nhiêu chú ong vàng?', hint: 'Bé chạm vào từng chú ong một để đếm không bị sót nhé!' },
  { id: 'ds-e7', itemType: 'carrot', count: 4, prompt: 'Có bao nhiêu củ cà rốt?', hint: 'Bé chạm vào từng củ cà rốt một để đếm nhé!' },
  { id: 'ds-e8', itemType: 'star', count: 5, prompt: 'Có bao nhiêu ngôi sao vàng?', hint: 'Bé chạm và đếm lần lượt từng ngôi sao trong hình nhé!' },
  { id: 'ds-e9', itemType: 'bee', count: 6, prompt: 'Có tất cả bao nhiêu chú ong vàng?', hint: 'Bé đếm hàng trên trước rồi đếm tiếp hàng dưới nhé!' },
  { id: 'ds-e10', itemType: 'strawberry', count: 6, prompt: 'Có tất cả bao nhiêu quả dâu tây?', hint: 'Bé chạm lần lượt từng quả dâu để đếm cho chính xác nhé!' },
  { id: 'ds-e11', itemType: 'apple', count: 7, prompt: 'Có bao nhiêu quả táo đỏ?', hint: 'Bé đếm lần lượt từng quả táo từ trái sang phải nhé!' },
  { id: 'ds-e12', itemType: 'flower', count: 7, prompt: 'Có tất cả bao nhiêu bông hoa hướng dương?', hint: 'Bé chạm vào từng bông hoa hướng dương để đếm lần lượt nhé!' },
  { id: 'ds-e13', itemType: 'bee', count: 8, prompt: 'Có bao nhiêu chú ong vàng?', hint: 'Bé chạm vào từng chú ong cẩn thận kẻo đếm lặp nhé!' },
  { id: 'ds-e14', itemType: 'carrot', count: 8, prompt: 'Có bao nhiêu củ cà rốt?', hint: 'Bé đếm từ trái sang phải từng củ cà rốt một nhé!' },
  { id: 'ds-e15', itemType: 'strawberry', count: 9, prompt: 'Có bao nhiêu quả dâu tây?', hint: 'Bé đếm lần lượt từng quả dâu tây từ hàng trên xuống hàng dưới nhé!' },
  { id: 'ds-e16', itemType: 'flower', count: 9, prompt: 'Có bao nhiêu bông hoa hướng dương?', hint: 'Bé chạm vào từng bông hoa để đếm không bị nhầm nhé!' },
  { id: 'ds-e17', itemType: 'star', count: 9, prompt: 'Có bao nhiêu ngôi sao?', hint: 'Bé đếm từng hàng ngôi sao từ trên xuống dưới nhé!' },
  { id: 'ds-e18', itemType: 'bee', count: 10, prompt: 'Có bao nhiêu chú ong vàng?', hint: 'Bé chạm và đếm lần lượt từng chú ong từ hàng trên xuống hàng dưới nhé!' },
  { id: 'ds-e19', itemType: 'carrot', count: 10, prompt: 'Có tất cả bao nhiêu củ cà rốt?', hint: 'Bé chạm vào từng củ cà rốt và đếm lần lượt từng hàng nhé!' },
  { id: 'ds-e20', itemType: 'star', count: 10, prompt: 'Có tất cả bao nhiêu ngôi sao?', hint: 'Bé đếm lần lượt các ngôi sao từ hàng trên xuống hàng dưới nhé!' },
];

export const MATH1_DEM_SO_BANK30: DemSoQuestion[] = [
  ...DEM_SO_QUESTIONS,
  ...DEM_SO_EXTRA_SPECS.map((s) => ({
    ...s,
    options: makeIntOptions(s.count, [-2, -1, 1, 2], 0, 10),
  })),
];

// ==================== MATH-2: TÌM SỐ CÒN THIẾU (30 câu) ====================
const MISSING_EXTRA_SPECS: Array<{ seq: number[]; miss: number; rule: string; prompt?: string }> = [
  // Dễ: Phạm vi 10 (đếm tiến & đếm lùi)
  { seq: [0, 1, 2, 3, 4], miss: 1, rule: 'Đếm tiến từ 0 đến 4' },
  { seq: [2, 3, 4, 5, 6], miss: 2, rule: 'Đếm tiến từ 2 đến 6' },
  { seq: [3, 4, 5, 6, 7], miss: 3, rule: 'Đếm tiến từ 3 đến 7' },
  { seq: [5, 6, 7, 8, 9], miss: 1, rule: 'Đếm tiến từ 5 đến 9' },
  { seq: [4, 5, 6, 7, 8], miss: 4, rule: 'Đếm tiến thêm 1 đơn vị từ số 4' },
  { seq: [5, 4, 3, 2, 1], miss: 2, rule: 'Đếm lùi từ 5 về 1' },
  { seq: [10, 9, 8, 7, 6], miss: 2, rule: 'Đếm lùi từ 10 về 6' },
  { seq: [9, 8, 7, 6, 5], miss: 3, rule: 'Đếm lùi từ 9 về 5' },
  // Trung bình: Phạm vi 20 & tròn chục
  { seq: [11, 12, 13, 14, 15], miss: 2, rule: 'Đếm tiến từ 11 đến 15' },
  { seq: [14, 15, 16, 17, 18], miss: 3, rule: 'Đếm tiến từ 14 đến 18' },
  { seq: [16, 17, 18, 19, 20], miss: 1, rule: 'Đếm tiến từ 16 đến 20' },
  { seq: [20, 19, 18, 17, 16], miss: 2, rule: 'Đếm lùi từ 20 về 16' },
  { seq: [20, 30, 40, 50, 60], miss: 2, rule: 'Dãy số tròn chục đến 60' },
  { seq: [40, 50, 60, 70, 80], miss: 3, rule: 'Dãy số tròn chục đến 80' },
  { seq: [60, 70, 80, 90, 100], miss: 2, rule: 'Dãy số tròn chục đến 100' },
  { seq: [50, 40, 30, 20, 10], miss: 2, rule: 'Đếm lùi theo chục từ 50 về 10' },
  { seq: [25, 26, 27, 28, 29], miss: 3, rule: 'Số liền tiếp trong phạm vi 30' },
  // Khó hơn: Phạm vi 100 & qua mốc tròn chục
  { seq: [37, 38, 39, 40, 41], miss: 3, rule: 'Đếm tăng dần từng 1 đơn vị qua mốc tròn chục' },
  { seq: [48, 49, 50, 51, 52], miss: 2, rule: 'Đếm tăng dần từng 1 đơn vị qua mốc tròn chục' },
  { seq: [58, 59, 60, 61, 62], miss: 1, rule: 'Đếm tăng dần từng 1 đơn vị qua mốc tròn chục' },
  { seq: [67, 68, 69, 70, 71], miss: 3, rule: 'Đếm tăng dần từng 1 đơn vị qua mốc tròn chục' },
  { seq: [78, 79, 80, 81, 82], miss: 2, rule: 'Đếm tăng dần từng 1 đơn vị qua mốc tròn chục' },
  { seq: [85, 86, 87, 88, 89], miss: 2, rule: 'Đếm tăng dần từng 1 đơn vị' },
  { seq: [88, 89, 90, 91, 92], miss: 2, rule: 'Đếm tăng dần từng 1 đơn vị qua mốc tròn chục' },
  { seq: [95, 94, 93, 92, 91], miss: 2, rule: 'Đếm lùi từ 95 về 91' },
];

export const MATH2_MISSING_NUMBER_BANK30: MissingNumberQuestion[] = [
  ...MISSING_NUMBER_QUESTIONS,
  ...MISSING_EXTRA_SPECS.map((s, idx) => {
    const ans = s.seq[s.miss];
    const seqWithNull: (number | null)[] = s.seq.map((n, i) => (i === s.miss ? null : n));
    const step = Math.abs(s.seq[1] - s.seq[0]);
    const deltas = step === 10 ? [-20, -10, 10, 20] : [-2, -1, 1, 2];
    return {
      id: `mn-e${idx + 1}`,
      sequence: seqWithNull,
      missingIndex: s.miss,
      correctAnswer: ans,
      options: makeIntOptions(ans, deltas, 0, 100),
      prompt: `Tìm số còn thiếu trong dãy số: ${seqWithNull.map((v) => (v === null ? '?' : v)).join(', ')}`,
      hint: `Quy luật của dãy số là: ${s.rule}. Bé đếm cẩn thận để tìm số ở ô dấu hỏi nhé!`,
      ruleDescription: s.rule,
    };
  }),
];

// ==================== MATH-3: GHÉP SỐ VỚI NHÓM ĐỒ VẬT (30 câu) ====================
const GROUP_MATCH_SPECS: Array<{ emoji: string; label: string; count: number }> = [
  { emoji: '🐝', label: 'chú ong vàng', count: 1 },
  { emoji: '🍎', label: 'quả táo đỏ', count: 2 },
  { emoji: '🍓', label: 'quả dâu tây', count: 3 },
  { emoji: '🌻', label: 'bông hoa hướng dương', count: 4 },
  { emoji: '🎈', label: 'quả bóng bay', count: 5 },
  { emoji: '🍪', label: 'chiếc bánh quy', count: 6 },
  { emoji: '🥕', label: 'củ cà rốt', count: 7 },
  { emoji: '⭐', label: 'ngôi sao vàng', count: 8 },
  { emoji: '🦋', label: 'chú bướm xinh', count: 9 },
  { emoji: '🐠', label: 'chú cá vàng', count: 10 },
  { emoji: '🐥', label: 'chú gà con', count: 3 },
  { emoji: '🐞', label: 'chú bọ rùa', count: 4 },
  { emoji: '🍌', label: 'quả chuối chín', count: 5 },
  { emoji: '🍉', label: 'miếng dưa hấu', count: 6 },
  { emoji: '🍇', label: 'chùm nho tím', count: 7 },
  { emoji: '🚗', label: 'chiếc ô tô đồ chơi', count: 8 },
  { emoji: '🎁', label: 'hộp quà nhỏ', count: 9 },
  { emoji: '🧸', label: 'chú gấu bông', count: 2 },
  { emoji: '✏️', label: 'chiếc bút chì', count: 6 },
  { emoji: '📘', label: 'quyển vở ô ly', count: 5 },
  { emoji: '🌸', label: 'bông hoa đào', count: 8 },
  { emoji: '🍊', label: 'quả cam ngọt', count: 9 },
  { emoji: '🍐', label: 'quả lê vàng', count: 7 },
  { emoji: '🐸', label: 'chú ếch xanh', count: 4 },
  { emoji: '🐢', label: 'chú rùa con', count: 3 },
  { emoji: '🦆', label: 'chú vịt vàng', count: 10 },
  { emoji: '🧁', label: 'chiếc bánh kem nhỏ', count: 10 },
];

export const MATH3_GROUP_MATCH_BANK30: GroupMatchQuestion[] = [
  ...MATH_GROUP_MATCH_QUESTIONS,
  ...GROUP_MATCH_SPECS.map((s, idx) => {
    const partnerA = GROUP_MATCH_SPECS[(idx + 7) % GROUP_MATCH_SPECS.length];
    const partnerB = GROUP_MATCH_SPECS[(idx + 14) % GROUP_MATCH_SPECS.length];
    const usedCounts = new Set<number>([s.count]);
    const pickDistinctCount = (base: number, step: number): number => {
      let c = ((base - 1) % 10) + 1;
      for (let t = 0; t < 10; t++) {
        if (!usedCounts.has(c)) {
          usedCounts.add(c);
          return c;
        }
        c = ((c - 1 + step) % 10) + 1;
      }
      return c;
    };
    const countA = pickDistinctCount(partnerA.count, 3);
    const countB = pickDistinctCount(partnerB.count, 2);
    const groups = [
      { emoji: s.emoji, label: s.label, count: s.count },
      { emoji: partnerA.emoji, label: partnerA.label, count: countA },
      { emoji: partnerB.emoji, label: partnerB.label, count: countB },
    ];
    return {
      id: `gm-e${idx + 1}`,
      itemsEmoji: s.emoji,
      count: s.count,
      label: s.label,
      options: [s.count, countA, countB],
      prompt: 'Bé hãy đếm mỗi nhóm rồi ghép đúng 3 thẻ số vào ô trống nhé!',
      hint: 'Bé đếm lần lượt từng nhóm đồ vật rồi kéo hoặc chạm thẻ số vào ô trống bên cạnh nhé!',
      groups,
    };
  }),
];

// ==================== MATH-4: AI NHIỀU HƠN, AI ÍT HƠN? (30 câu) ====================
const SO_SANH_PAIRS: Array<[number, number, string, string, string, string]> = [
  [2, 1, 'quả táo đỏ', 'quả cam', '🍎', '🍊'],
  [1, 3, 'chú ong vàng', 'bông hoa', '🐝', '🌻'],
  [3, 3, 'củ cà rốt', 'quả dâu tây', '🥕', '🍓'],
  [4, 2, 'chú gà con', 'chú vịt vàng', '🐥', '🦆'],
  [2, 5, 'quả bóng bay', 'ngôi sao', '🎈', '⭐'],
  [4, 4, 'chiếc bánh quy', 'viên kẹo', '🍪', '🍬'],
  [6, 3, 'chú cá vàng', 'chú ếch xanh', '🐠', '🐸'],
  [3, 5, 'quyển vở', 'chiếc bút chì', '📘', '✏️'],
  [5, 5, 'bông hoa đào', 'chú bướm xinh', '🌸', '🦋'],
  [7, 4, 'quả chuối', 'quả lê', '🍌', '🍐'],
  [4, 7, 'hộp quà', 'gấu bông', '🎁', '🧸'],
  [6, 6, 'quả cam', 'quả táo', '🍊', '🍎'],
  [8, 5, 'chú ong mật', 'hũ mật ong', '🐝', '🍯'],
  [5, 8, 'chiếc ô tô', 'xe đạp', '🚗', '🚲'],
  [9, 6, 'quả dâu tây', 'miếng dưa hấu', '🍓', '🍉'],
  [6, 9, 'ngôi sao', 'trái tim', '⭐', '💖'],
  [8, 8, 'bông hoa cúc', 'bông hoa hồng', '🌼', '🌹'],
  [9, 7, 'củ cà rốt', 'quả dưa chuột', '🥕', '🥒'],
  [7, 10, 'chú vịt con', 'chú chim nhỏ', '🦆', '🐦'],
  [10, 8, 'viên kẹo ngọt', 'chiếc bánh kem', '🍬', '🧁'],
  [9, 9, 'chú cá xanh', 'chú rùa nhỏ', '🐟', '🐢'],
  [10, 6, 'quả táo đỏ', 'quả chuối vàng', '🍎', '🍌'],
  [8, 9, 'chiếc bút sáp', 'quyển sách', '🖍️', '📖'],
  [10, 10, 'ngôi sao vàng', 'bông hoa xinh', '⭐', '🌸'],
  [7, 5, 'chú bọ rùa', 'chú kiến chăm', '🐞', '🐜'],
];

export const MATH4_SO_SANH_BANK30: SoSanhQuestion[] = [
  ...SO_SANH_QUESTIONS,
  ...SO_SANH_PAIRS.map(([l, r, lItem, rItem, lEmoji, rEmoji], idx) => {
    const sym: '>' | '<' | '=' = l > r ? '>' : l < r ? '<' : '=';
    return {
      id: `ss-e${idx + 1}`,
      leftCount: l,
      rightCount: r,
      leftItem: lItem,
      rightItem: rItem,
      leftEmoji: lEmoji,
      rightEmoji: rEmoji,
      correctSymbol: sym,
      questionType: 'symbol' as const,
      prompt: `So sánh số lượng ${l} ${lItem} và ${r} ${rItem}:`,
      hint: 'Bé đếm số lượng hai bên rồi so sánh bên trái với bên phải xem nhiều hơn, ít hơn hay bằng nhau nhé!',
    };
  }),
];

// ==================== MATH-5: ĐIỀN DẤU SO SÁNH (30 câu) ====================
const SYMBOL_COMPARE_PAIRS: Array<[number, number]> = [
  // Dễ (phạm vi 10)
  [4, 7], [9, 5], [6, 6], [8, 3], [2, 9], [10, 7], [5, 5], [3, 8],
  // Trung bình (phạm vi 50)
  [12, 19], [24, 18], [30, 30], [15, 25], [41, 39], [27, 27], [36, 42], [50, 40], [19, 14],
  // Khó hơn (phạm vi 100 & cùng hàng chục)
  [54, 58], [67, 63], [75, 75], [89, 98], [72, 27], [84, 81], [90, 89], [100, 95],
];

export const MATH5_SYMBOL_COMPARE_BANK30: SymbolCompareQuestion[] = [
  ...SYMBOL_COMPARE_QUESTIONS,
  ...SYMBOL_COMPARE_PAIRS.map(([a, b], idx) => {
    const sym: '>' | '<' | '=' = a > b ? '>' : a < b ? '<' : '=';
    return {
      id: `sc-e${idx + 1}`,
      numA: a,
      numB: b,
      correctSymbol: sym,
      prompt: `Điền dấu thích hợp vào chỗ chấm: ${a} ... ${b}`,
      hint:
        a >= 10 && b >= 10 && Math.floor(a / 10) === Math.floor(b / 10)
          ? 'Hai số có chữ số hàng chục giống nhau, bé hãy so sánh chữ số hàng đơn vị nhé!'
          : a >= 10 && b >= 10
          ? 'Bé so sánh chữ số hàng chục của hai số trước nhé!'
          : `Bé so sánh hai số ${a} và ${b} xem số bên trái lớn hơn, bé hơn hay bằng số bên phải nhé!`,
    };
  }),
];

// ==================== MATH-6: SẮP XẾP CÁC SỐ (30 câu) ====================
const ORDER_SPECS: Array<{ nums: number[]; dir: 'asc' | 'desc' }> = [
  // Dễ: Phạm vi 10
  { nums: [6, 2, 9, 4], dir: 'asc' },
  { nums: [7, 1, 5, 3], dir: 'asc' },
  { nums: [4, 8, 2, 10], dir: 'asc' },
  { nums: [3, 9, 6, 1], dir: 'desc' },
  { nums: [5, 2, 8, 7], dir: 'desc' },
  { nums: [10, 4, 7, 2], dir: 'desc' },
  { nums: [0, 6, 3, 9], dir: 'asc' },
  { nums: [9, 5, 0, 3], dir: 'desc' },
  // Trung bình: Phạm vi 20 & tròn chục
  { nums: [15, 11, 18, 13], dir: 'asc' },
  { nums: [19, 12, 16, 14], dir: 'desc' },
  { nums: [20, 10, 17, 13], dir: 'asc' },
  { nums: [14, 20, 11, 18], dir: 'desc' },
  { nums: [40, 10, 60, 30], dir: 'asc' },
  { nums: [30, 80, 50, 20], dir: 'desc' },
  { nums: [90, 40, 100, 60], dir: 'asc' },
  { nums: [25, 14, 38, 19], dir: 'asc' },
  { nums: [42, 18, 55, 31], dir: 'desc' },
  // Khó hơn: Phạm vi 100 & cùng hàng chục
  { nums: [34, 39, 31, 36], dir: 'asc' },
  { nums: [57, 52, 59, 54], dir: 'desc' },
  { nums: [63, 29, 74, 48], dir: 'asc' },
  { nums: [78, 91, 65, 84], dir: 'desc' },
  { nums: [45, 54, 39, 61], dir: 'asc' },
  { nums: [72, 27, 81, 18], dir: 'desc' },
  { nums: [93, 98, 91, 95], dir: 'asc' },
  { nums: [100, 88, 96, 79], dir: 'desc' },
  { nums: [66, 61, 69, 64], dir: 'asc' },
];

export const MATH6_ORDER_NUMBERS_BANK30: OrderNumbersQuestion[] = [
  ...ORDER_NUMBERS_QUESTIONS,
  ...ORDER_SPECS.map((s, idx) => {
    const sorted = [...s.nums].sort((a, b) => (s.dir === 'asc' ? a - b : b - a));
    const label = s.dir === 'asc' ? 'từ bé đến lớn' : 'từ lớn đến bé';
    return {
      id: `on-e${idx + 1}`,
      numbers: s.nums,
      orderType: s.dir,
      correctOrder: sorted,
      prompt: `Sắp xếp các số sau theo thứ tự ${label}: ${s.nums.join(', ')}`,
      hint: `Bé tìm số ${s.dir === 'asc' ? 'bé nhất' : 'lớn nhất'} đặt trước, rồi so sánh lần lượt các số còn lại nhé!`,
    };
  }),
];

// ==================== MATH-7: THỬ TÀI CỘNG (30 câu) ====================
const PHEP_CONG_EXTRA: Array<[number, number, string, string]> = [
  // Dễ: Tổng <= 10 (hiển thị đầy đủ đồ vật trực quan)
  [1, 2, '🍯', 'Ong Vàng có 1 hũ mật, tìm thêm 2 hũ nữa. Hỏi có tất cả mấy hũ mật?'],
  [2, 2, '🍎', 'Tính kết quả phép cộng: 2 + 2 = ?'],
  [3, 1, '🍓', 'Trên đĩa có 3 quả dâu tây, mẹ đặt thêm 1 quả. Hỏi có tất cả mấy quả?'],
  [4, 1, '🌸', 'Tính kết quả phép cộng: 4 + 1 = ?'],
  [2, 4, '⭐', 'Bé có 2 ngôi sao, được thưởng thêm 4 ngôi sao nữa. Hỏi bé có mấy ngôi sao?'],
  [3, 3, '🍪', 'Tính kết quả phép cộng: 3 + 3 = ?'],
  [5, 2, '🎈', 'Tính kết quả phép cộng: 5 + 2 = ?'],
  [1, 6, '🐝', 'Tính kết quả phép cộng: 1 + 6 = ?'],
  [4, 4, '🍊', 'Tính kết quả phép cộng: 4 + 4 = ?'],
  [5, 3, '🧁', 'Tính kết quả phép cộng: 5 + 3 = ?'],
  [6, 3, '🍎', 'Tính kết quả phép cộng: 6 + 3 = ?'],
  [2, 7, '⭐', 'Tính kết quả phép cộng: 2 + 7 = ?'],
  [5, 4, '🌻', 'Tính kết quả phép cộng: 5 + 4 = ?'],
  [7, 3, '🍯', 'Tính kết quả phép cộng: 7 + 3 = ?'],
  [6, 4, '🍓', 'Tính kết quả phép cộng: 6 + 4 = ?'],
  [5, 5, '🎈', 'Hai bàn tay có 5 ngón trái và 5 ngón phải. Tất cả có bao nhiêu ngón tay?'],
  // Trung bình: Cộng không nhớ phạm vi 20 & tròn chục
  [10, 4, '⭐', 'Thực hiện phép cộng: 10 + 4 = ?'],
  [12, 5, '🍎', 'Thực hiện phép cộng: 12 + 5 = ?'],
  [13, 6, '🍯', 'Thực hiện phép cộng: 13 + 6 = ?'],
  [20, 30, '🐝', 'Cộng hai số tròn chục: 20 + 30 = ?'],
  // Khó hơn: Cộng không nhớ phạm vi 100
  [24, 13, '🔢', 'Thực hiện phép cộng không nhớ: 24 + 13 = ?'],
  [35, 22, '✨', 'Thực hiện phép cộng không nhớ: 35 + 22 = ?'],
  [41, 36, '🏆', 'Thực hiện phép cộng không nhớ: 41 + 36 = ?'],
  [52, 45, '🎯', 'Thực hiện phép cộng không nhớ: 52 + 45 = ?'],
];

export const MATH7_PHEP_CONG_BANK30: PhepCongQuestion[] = [
  ...PHEP_CONG_QUESTIONS,
  ...PHEP_CONG_EXTRA.map(([a, b, emoji, prompt], idx) => {
    const res = a + b;
    const deltas = a >= 20 && a % 10 === 0 && b % 10 === 0 ? [-20, -10, 10, 20] : [-2, -1, 1, 2];
    return {
      id: `pc-e${idx + 1}`,
      numA: a,
      numB: b,
      result: res,
      options: makeIntOptions(res, deltas, 0, 100),
      prompt,
      hint:
        res <= 10
          ? `Bé đếm thêm từ ${a} lên ${b} đơn vị nữa để tìm kết quả nhé!`
          : `Con cộng hàng đơn vị (${a % 10} + ${b % 10}) rồi cộng hàng chục (${Math.floor(a / 10)} + ${Math.floor(b / 10)}) nhé!`,
      visualEmoji: emoji,
    };
  }),
];

// ==================== MATH-8: CAO THỦ TRỪ (30 câu) ====================
const SUB_EXTRA: Array<[number, number, string, string]> = [
  // Dễ: Phạm vi 10
  [5, 2, '🍎', 'Trên bàn có 5 quả táo, bé ăn 2 quả. Hỏi còn lại mấy quả táo?'],
  [6, 1, '🍓', 'Thực hiện phép trừ: 6 - 1 = ?'],
  [6, 4, '🎈', 'Có 6 quả bóng bay, 4 quả bay lên cao. Hỏi còn lại mấy quả bóng?'],
  [8, 3, '🍪', 'Thực hiện phép trừ: 8 - 3 = ?'],
  [8, 5, '🐝', 'Trên cành có 8 chú ong, 5 chú bay đi tìm hoa. Hỏi còn lại mấy chú ong?'],
  [9, 2, '⭐', 'Thực hiện phép trừ: 9 - 2 = ?'],
  [9, 6, '🌸', 'Thực hiện phép trừ: 9 - 6 = ?'],
  [10, 3, '🍯', 'Thực hiện phép trừ: 10 - 3 = ?'],
  [10, 7, '🥕', 'Bạn thỏ có 10 củ cà rốt, ăn hết 7 củ. Hỏi còn lại mấy củ cà rốt?'],
  [7, 5, '🍊', 'Thực hiện phép trừ: 7 - 5 = ?'],
  // Trung bình: Phạm vi 20 không nhớ & tròn chục
  [15, 3, '🔢', 'Thực hiện phép trừ: 15 - 3 = ?'],
  [17, 4, '✨', 'Thực hiện phép trừ: 17 - 4 = ?'],
  [18, 6, '🍓', 'Thực hiện phép trừ: 18 - 6 = ?'],
  [19, 7, '🍎', 'Thực hiện phép trừ: 19 - 7 = ?'],
  [16, 10, '🎈', 'Thực hiện phép trừ: 16 - 10 = ?'],
  [40, 20, '🐝', 'Trừ hai số tròn chục: 40 - 20 = ?'],
  [70, 30, '⭐', 'Trừ hai số tròn chục: 70 - 30 = ?'],
  [90, 50, '🏆', 'Trừ hai số tròn chục: 90 - 50 = ?'],
  // Khó hơn: Trừ không nhớ phạm vi 100
  [37, 14, '🔢', 'Thực hiện phép trừ không nhớ: 37 - 14 = ?'],
  [56, 23, '✨', 'Thực hiện phép trừ không nhớ: 56 - 23 = ?'],
  [68, 35, '🎯', 'Thực hiện phép trừ không nhớ: 68 - 35 = ?'],
  [79, 42, '🔢', 'Thực hiện phép trừ không nhớ: 79 - 42 = ?'],
  [85, 51, '✨', 'Thực hiện phép trừ không nhớ: 85 - 51 = ?'],
  [94, 62, '🏆', 'Thực hiện phép trừ không nhớ: 94 - 62 = ?'],
  [88, 26, '🔢', 'Thực hiện phép trừ không nhớ: 88 - 26 = ?'],
  [97, 54, '🎯', 'Thực hiện phép trừ không nhớ: 97 - 54 = ?'],
];

export const MATH8_SUBTRACTION_BANK30: SubtractionQuestion[] = [
  ...SUBTRACTION_QUESTIONS,
  ...SUB_EXTRA.map(([a, b, emoji, prompt], idx) => {
    const res = a - b;
    const deltas = a >= 30 && a % 10 === 0 && b % 10 === 0 ? [-20, -10, 10, 20] : [-2, -1, 1, 2];
    return {
      id: `sub-e${idx + 1}`,
      numA: a,
      numB: b,
      result: res,
      options: makeIntOptions(res, deltas, 0, 100),
      prompt,
      hint:
        a <= 10
          ? `Lấy ${a} bớt đi ${b}, bé đếm lùi ${b} bước nhé!`
          : 'Con đặt tính nhẩm: trừ chữ số hàng đơn vị với hàng đơn vị, rồi trừ chữ số hàng chục với hàng chục nhé!',
      visualEmoji: emoji,
    };
  }),
];

// ==================== MATH-9: TÌM PHÉP TÍNH ĐÚNG (30 câu) ====================
const EQUATION_EXTRA_SPECS: Array<{
  icon: string;
  story: string;
  op: '+' | '-';
  a: number;
  b: number;
}> = [
  { icon: '🐦', story: 'Trên cành cây có 4 chú chim, có thêm 3 chú chim bay tới đậu cùng.', op: '+', a: 4, b: 3 },
  { icon: '🐠', story: 'Trong bể có 8 chú cá vàng, vớt ra 3 chú sang bể khác.', op: '-', a: 8, b: 3 },
  { icon: '🍎', story: 'Mẹ mua 5 quả táo đỏ và 4 quả táo xanh để lên đĩa.', op: '+', a: 5, b: 4 },
  { icon: '🎈', story: 'Bé cầm 9 quả bóng bay, bị tuột tay bay mất 2 quả.', op: '-', a: 9, b: 2 },
  { icon: '🐝', story: 'Trong vườn hoa có 6 chú ong vàng, có thêm 4 chú ong nữa bay đến.', op: '+', a: 6, b: 4 },
  { icon: '🍓', story: 'Trên đĩa có 10 quả dâu tây, hai chị em ăn hết 4 quả.', op: '-', a: 10, b: 4 },
  { icon: '🦆', story: 'Dưới ao có 3 chú vịt trắng và 5 chú vịt vàng đang bơi.', op: '+', a: 3, b: 5 },
  { icon: '🍪', story: 'Hộp bánh có 7 chiếc bánh quy, bé mời bạn 3 chiếc.', op: '-', a: 7, b: 3 },
  { icon: '🌻', story: 'Bé trồng 2 bông hoa ở chậu nhỏ và 6 bông hoa ở chậu lớn.', op: '+', a: 2, b: 6 },
  { icon: '🥕', story: 'Thỏ mẹ hái 9 củ cà rốt, cho thỏ con 5 củ.', op: '-', a: 9, b: 5 },
  // Trung bình: Phạm vi 20
  { icon: '✏️', story: 'Bạn Nam có 12 cây bút chì, mẹ mua thêm cho Nam 5 cây nữa.', op: '+', a: 12, b: 5 },
  { icon: '📘', story: 'Trên giá sách có 18 quyển truyện, các bạn mượn đi 6 quyển.', op: '-', a: 18, b: 6 },
  { icon: '⭐', story: 'Tuần trước bé được 11 ngôi sao, tuần này bé được thêm 7 ngôi sao.', op: '+', a: 11, b: 7 },
  { icon: '🍬', story: 'Trong lọ có 19 viên kẹo, bé chia cho bạn 8 viên.', op: '-', a: 19, b: 8 },
  { icon: '🐥', story: 'Trong sân có 14 chú gà con, có thêm 5 chú gà chạy ra.', op: '+', a: 14, b: 5 },
  { icon: '🍊', story: 'Rổ cam có 17 quả, cả nhà vắt nước hết 5 quả.', op: '-', a: 17, b: 5 },
  { icon: '🚗', story: 'Bãi đỗ xe có 13 ô tô, có thêm 6 ô tô chạy vào bãi.', op: '+', a: 13, b: 6 },
  { icon: '🌸', story: 'Lọ hoa cắm 16 bông hoa, có 4 bông đã héo nên mẹ bỏ ra.', op: '-', a: 16, b: 4 },
  // Khó hơn: Không nhớ phạm vi 100
  { icon: '🐝', story: 'Đàn ong thứ nhất có 20 bạn, đàn ong thứ hai có 30 bạn cùng bay đi tìm mật.', op: '+', a: 20, b: 30 },
  { icon: '🍎', story: 'Bác nông dân hái được 45 quả táo, bán đi 12 quả táo.', op: '-', a: 45, b: 12 },
  { icon: '📘', story: 'Thư viện lớp có 24 quyển sách, cô giáo tặng thêm 15 quyển nữa.', op: '+', a: 24, b: 15 },
  { icon: '🎈', story: 'Cửa hàng có 58 quả bóng bay, buổi sáng đã bán 23 quả.', op: '-', a: 58, b: 23 },
  { icon: '🌻', story: 'Vườn hoa có 32 cây hoa hồng và 26 cây hoa cúc.', op: '+', a: 32, b: 26 },
  { icon: '🍪', story: 'Tiệm bánh làm 67 chiếc bánh, đã giao cho khách 34 chiếc.', op: '-', a: 67, b: 34 },
  { icon: '⭐', story: 'Tổ 1 được 41 ngôi sao, Tổ 2 được 35 ngôi sao.', op: '+', a: 41, b: 35 },
  { icon: '🐟', story: 'Ao cá có 78 con cá chép, bác kéo lưới bắt lên 25 con.', op: '-', a: 78, b: 25 },
  { icon: '🌳', story: 'Trường em trồng 50 cây xanh, năm nay trồng thêm 20 cây nữa.', op: '+', a: 50, b: 20 },
  { icon: '🎁', story: 'Lớp 1A chuẩn bị 86 phần quà, đã trao tặng 42 phần quà.', op: '-', a: 86, b: 42 },
];

export const MATH9_EQUATION_CHOICE_BANK30: EquationChoiceQuestion[] = [
  ...MATH_EQUATION_CHOICE_QUESTIONS,
  ...EQUATION_EXTRA_SPECS.map((s, idx) => {
    const res = s.op === '+' ? s.a + s.b : s.a - s.b;
    const correctEq = `${s.a} ${s.op} ${s.b} = ${res}`;
    const wrongOp = s.op === '+' ? '-' : '+';
    const altRes = wrongOp === '+' ? s.a + s.b : Math.max(0, s.a - s.b);
    const distractors = [
      `${s.a} ${wrongOp} ${s.b} = ${altRes}`,
      `${s.a} ${s.op} ${s.b} = ${res + 1}`,
      `${s.a} ${s.op} ${s.b} = ${Math.max(0, res - 1)}`,
    ];
    const opts = Array.from(new Set([correctEq, ...distractors]));
    // Rotate deterministically so correct answer isn't always first
    const rot = idx % opts.length;
    const rotated = [...opts.slice(rot), ...opts.slice(0, rot)];
    return {
      id: `ec-e${idx + 1}`,
      story: s.story,
      icon: s.icon,
      correctEquation: correctEq,
      options: rotated,
      prompt: 'Đọc tình huống và chọn phép tính đúng:',
      hint:
        s.op === '+'
          ? 'Tình huống gộp thêm vào thì bé chọn phép cộng (+) và kiểm tra kỹ kết quả nhé!'
          : 'Tình huống bớt đi hoặc cho đi thì bé chọn phép trừ (-) và kiểm tra kỹ kết quả nhé!',
    };
  }),
];

// ==================== MATH-10: SĂN TÌM HÌNH HỌC (30 câu) ====================
const FLAT_OBJECTS_BY_SHAPE: Record<
  GeometryQuestion['targetShape'],
  Array<{ label: string; emoji: string }>
> = {
  'hình tròn': [
    { label: 'Chiếc đồng hồ treo tường', emoji: '⏰' },
    { label: 'Chiếc bánh xe đạp', emoji: '🛞' },
    { label: 'Chiếc đĩa sứ', emoji: '🍽️' },
    { label: 'Chiếc đĩa CD', emoji: '💿' },
    { label: 'Đồng xu', emoji: '🪙' },
    { label: 'Chiếc bánh quy', emoji: '🍪' },
    { label: 'Chiếc cúc áo', emoji: '🔘' },
    { label: 'Vòng hoa', emoji: '⭕' },
  ],
  'hình vuông': [
    { label: 'Viên gạch lát hoa', emoji: '🟨' },
    { label: 'Mặt chiếc bánh chưng', emoji: '🟩' },
    { label: 'Chiếc khăn tay', emoji: '🟦' },
    { label: 'Bàn cờ vua', emoji: '♟️' },
    { label: 'Khung ảnh để bàn', emoji: '🖼️' },
    { label: 'Tấm thảm vuông', emoji: '🟪' },
    { label: 'Tờ giấy thủ công', emoji: '🟧' },
    { label: 'Ô cửa sổ', emoji: '🪟' },
  ],
  'hình tam giác': [
    { label: 'Lá cờ lệnh', emoji: '🚩' },
    { label: 'Biển báo giao thông', emoji: '⚠️' },
    { label: 'Chiếc khăn quàng đỏ', emoji: '🔻' },
    { label: 'Thước ê-ke', emoji: '📐' },
    { label: 'Miếng bánh pizza', emoji: '🍕' },
    { label: 'Miếng bánh san-uých', emoji: '🥪' },
    { label: 'Cánh buồm', emoji: '⛵' },
    { label: 'Chiếc móc treo áo', emoji: '🔺' },
  ],
  'hình chữ nhật': [
    { label: 'Bảng lớp học', emoji: '📋' },
    { label: 'Bìa quyển vở', emoji: '📘' },
    { label: 'Bức tranh phong cảnh', emoji: '🖼️' },
    { label: 'Chiếc phong bì thư', emoji: '✉️' },
    { label: 'Cánh cửa ra vào', emoji: '🚪' },
    { label: 'Chiếc thước kẻ thẳng', emoji: '📏' },
    { label: 'Tờ tiền giấy', emoji: '💵' },
    { label: 'Màn hình ti vi', emoji: '📺' },
  ],
};

const ALL_FLAT_SHAPES: GeometryQuestion['targetShape'][] = [
  'hình tròn',
  'hình vuông',
  'hình tam giác',
  'hình chữ nhật',
];

export const MATH10_GEOMETRY_BANK30: GeometryQuestion[] = [
  ...GEOMETRY_QUESTIONS,
  ...Array.from({ length: 27 }).map((_, idx) => {
    const targetShape = ALL_FLAT_SHAPES[idx % 4];
    const targetList = FLAT_OBJECTS_BY_SHAPE[targetShape];
    const targetObj = targetList[(Math.floor(idx / 4) + 1) % targetList.length];
    const others = ALL_FLAT_SHAPES.filter((s) => s !== targetShape).map((shape, oi) => {
      const list = FLAT_OBJECTS_BY_SHAPE[shape];
      const pick = list[(idx + oi) % list.length];
      return { label: pick.label, shape, emoji: pick.emoji };
    });
    const rawOpts = [{ label: targetObj.label, shape: targetShape, emoji: targetObj.emoji }, ...others];
    const rot = idx % 4;
    const rotated = [...rawOpts.slice(rot), ...rawOpts.slice(0, rot)];
    const correctIndex = rotated.findIndex((o) => o.shape === targetShape);
    const hints: Record<GeometryQuestion['targetShape'], string> = {
      'hình tròn': 'Hình tròn có đường viền cong tròn khép kín, không có góc nhọn!',
      'hình vuông': 'Hình vuông có 4 cạnh dài bằng nhau và 4 góc vuông!',
      'hình tam giác': 'Hình tam giác có đúng 3 cạnh thẳng và 3 góc!',
      'hình chữ nhật': 'Hình chữ nhật có 2 cạnh dài bằng nhau và 2 cạnh ngắn bằng nhau!',
    };
    return {
      id: `geo-e${idx + 1}`,
      targetShape,
      options: rotated,
      correctIndex,
      prompt: `Đồ vật nào dưới đây có dạng ${targetShape.toUpperCase()}?`,
      hint: hints[targetShape],
    };
  }),
];

// ==================== MATH-11: GIẢI TOÁN QUA TRANH (30 câu) ====================
const PWM_EXTRA: Array<{ emoji: string; story: string; question: string; a: number; b: number; op: '+' | '-' }> = [
  { emoji: '🐝', story: 'Trên luống hoa có 4 chú ong vàng, có thêm 3 chú ong bay tới.', question: 'Hỏi có tất cả bao nhiêu chú ong vàng?', a: 4, b: 3, op: '+' },
  { emoji: '🍓', story: 'Trong đĩa có 9 quả dâu tây, bé ăn hết 4 quả.', question: 'Hỏi trên đĩa còn lại bao nhiêu quả dâu tây?', a: 9, b: 4, op: '-' },
  { emoji: '🐥', story: 'Trong sân có 5 chú gà con đang ăn thóc, chạy thêm 4 chú nữa.', question: 'Hỏi trong sân có tất cả bao nhiêu chú gà con?', a: 5, b: 4, op: '+' },
  { emoji: '🎈', story: 'Nam có 10 quả bóng bay, Nam tặng bạn 3 quả.', question: 'Hỏi Nam còn lại bao nhiêu quả bóng bay?', a: 10, b: 3, op: '-' },
  { emoji: '🌸', story: 'Lọ hoa có 6 bông hoa hồng và 4 bông hoa cúc.', question: 'Hỏi trong lọ có tất cả bao nhiêu bông hoa?', a: 6, b: 4, op: '+' },
  { emoji: '🍪', story: 'Hộp có 8 chiếc bánh quy, bé mời em 2 chiếc.', question: 'Hỏi trong hộp còn lại bao nhiêu chiếc bánh quy?', a: 8, b: 2, op: '-' },
  { emoji: '🥕', story: 'Thỏ trắng nhổ được 7 củ cà rốt, thỏ nâu nhổ được 3 củ.', question: 'Hỏi hai bạn nhổ được tất cả bao nhiêu củ cà rốt?', a: 7, b: 3, op: '+' },
  { emoji: '🐦', story: 'Trên dây điện có 9 chú chim sẻ, 5 chú bay đi mất.', question: 'Hỏi trên dây điện còn lại bao nhiêu chú chim?', a: 9, b: 5, op: '-' },
  { emoji: '✏️', story: 'Lan có 12 cây bút màu, mẹ mua thêm 6 cây nữa.', question: 'Hỏi Lan có tất cả bao nhiêu cây bút màu?', a: 12, b: 6, op: '+' },
  { emoji: '📘', story: 'Trên bàn có 17 quyển vở, cô phát cho các bạn 5 quyển.', question: 'Hỏi trên bàn còn lại bao nhiêu quyển vở?', a: 17, b: 5, op: '-' },
  { emoji: '🍊', story: 'Trong rổ có 11 quả cam, bà hái thêm 7 quả bỏ vào rổ.', question: 'Hỏi trong rổ có tất cả bao nhiêu quả cam?', a: 11, b: 7, op: '+' },
  { emoji: '🍬', story: 'Hũ kẹo có 19 viên, bé chia cho bạn 6 viên.', question: 'Hỏi trong hũ còn lại bao nhiêu viên kẹo?', a: 19, b: 6, op: '-' },
  { emoji: '🐠', story: 'Bể cá có 13 chú cá đỏ và 6 chú cá vàng.', question: 'Hỏi trong bể có tất cả bao nhiêu chú cá?', a: 13, b: 6, op: '+' },
  { emoji: '⭐', story: 'Minh sưu tầm được 18 ngôi sao, Minh tặng em 7 ngôi sao.', question: 'Hỏi Minh còn lại bao nhiêu ngôi sao?', a: 18, b: 7, op: '-' },
  { emoji: '🌻', story: 'Vườn trường có 20 cây hoa cúc và 10 cây hoa hướng dương.', question: 'Hỏi vườn trường có tất cả bao nhiêu cây hoa?', a: 20, b: 10, op: '+' },
  { emoji: '🍎', story: 'Cửa hàng có 40 quả táo, đã bán đi 10 quả.', question: 'Hỏi cửa hàng còn lại bao nhiêu quả táo?', a: 40, b: 10, op: '-' },
  { emoji: '🦆', story: 'Đàn vịt có 22 con dưới ao và 15 con trên bờ.', question: 'Hỏi đàn vịt có tất cả bao nhiêu con?', a: 22, b: 15, op: '+' },
  { emoji: '🚗', story: 'Bãi xe có 38 chiếc ô tô, có 14 chiếc rời bãi.', question: 'Hỏi trong bãi còn lại bao nhiêu chiếc ô tô?', a: 38, b: 14, op: '-' },
  { emoji: '🎁', story: 'Lớp 1A gói 24 hộp quà, lớp 1B gói 23 hộp quà.', question: 'Hỏi cả hai lớp gói được bao nhiêu hộp quà?', a: 24, b: 23, op: '+' },
  { emoji: '🌳', story: 'Công viên có 56 cây xanh, gió làm gãy 12 cây nhỏ.', question: 'Hỏi công viên còn lại bao nhiêu cây xanh?', a: 56, b: 12, op: '-' },
  { emoji: '🧁', story: 'Tiệm bánh nướng 31 bánh dâu và 27 bánh sô-cô-la.', question: 'Hỏi tiệm bánh nướng tất cả bao nhiêu chiếc bánh?', a: 31, b: 27, op: '+' },
  { emoji: '📖', story: 'Giá sách có 49 quyển truyện, học sinh mượn 25 quyển.', question: 'Hỏi trên giá còn lại bao nhiêu quyển truyện?', a: 49, b: 25, op: '-' },
  { emoji: '🐝', story: 'Tổ ong thứ nhất có 34 chú ong, tổ thứ hai có 35 chú ong.', question: 'Hỏi cả hai tổ có tất cả bao nhiêu chú ong?', a: 34, b: 35, op: '+' },
  { emoji: '🍐', story: 'Bác nông dân hái 68 quả lê, bán hết 33 quả.', question: 'Hỏi bác còn lại bao nhiêu quả lê?', a: 68, b: 33, op: '-' },
  { emoji: '🎈', story: 'Ngày hội có 42 bóng đỏ và 36 bóng vàng.', question: 'Hỏi có tất cả bao nhiêu quả bóng bay?', a: 42, b: 36, op: '+' },
  { emoji: '🪑', story: 'Hội trường có 79 chiếc ghế, chuyển bớt 24 chiếc sang phòng khác.', question: 'Hỏi hội trường còn lại bao nhiêu chiếc ghế?', a: 79, b: 24, op: '-' },
  { emoji: '🌻', story: 'Đội trồng cây trồng được 53 cây phượng và 34 cây bàng.', question: 'Hỏi đội trồng được tất cả bao nhiêu cây?', a: 53, b: 34, op: '+' },
  { emoji: '🍬', story: 'Cô giáo có 87 chiếc kẹo, cô phát cho lớp 45 chiếc.', question: 'Hỏi cô giáo còn lại bao nhiêu chiếc kẹo?', a: 87, b: 45, op: '-' },
];

export const MATH11_PICTURE_WORD_BANK30: PictureWordMathQuestion[] = [
  ...MATH_PICTURE_WORD_QUESTIONS,
  ...PWM_EXTRA.map((s, idx) => {
    const ans = s.op === '+' ? s.a + s.b : s.a - s.b;
    const deltas = s.a % 10 === 0 && s.b % 10 === 0 ? [-20, -10, 10, 20] : [-2, -1, 1, 2];
    return {
      id: `pwm-e${idx + 1}`,
      imageEmoji: s.emoji,
      story: s.story,
      question: s.question,
      correctAnswer: ans,
      options: makeIntOptions(ans, deltas, 0, 100),
      prompt: 'Bé hãy đọc kỹ bài toán tranh và chọn đáp số đúng nhé:',
      hint:
        s.op === '+'
          ? `Muốn tìm có tất cả bao nhiêu, bé làm phép cộng: ${s.a} + ${s.b} nhé!`
          : `Muốn tìm còn lại bao nhiêu, bé làm phép trừ: ${s.a} - ${s.b} nhé!`,
    };
  }),
];

// ==================== MATH-12: CHINH PHỤC THỬ THÁCH TOÁN (30 câu) ====================
const CHALLENGE_EXTRA: Array<{ prompt: string; ans: number; hint: string; deltas?: number[] }> = [
  // Dễ
  { prompt: 'Số lớn nhất có 1 chữ số là số nào?', ans: 9, hint: 'Bé đếm các số có 1 chữ số từ 0 đến hết hàng đơn vị xem số nào lớn nhất nhé!' },
  { prompt: 'Số bé nhất có 2 chữ số là số nào?', ans: 10, hint: 'Số đứng ngay sau số 9 là số đầu tiên có 2 chữ số nhé!' },
  { prompt: 'Số liền sau của số 9 là số nào?', ans: 10, hint: 'Muốn tìm số liền sau, bé lấy 9 đếm thêm 1 bước nhé!' },
  { prompt: 'Số liền trước của số 10 là số nào?', ans: 9, hint: 'Muốn tìm số liền trước, bé lấy 10 bớt đi 1 đơn vị nhé!' },
  { prompt: 'Kết quả của phép tính 5 + 4 - 2 là bao nhiêu?', ans: 7, hint: 'Bé tính lần lượt từ trái sang phải: tính 5 + 4 trước, rồi trừ tiếp 2 nhé!' },
  { prompt: 'Số nào đứng ở giữa số 14 và số 16?', ans: 15, hint: 'Bé đếm tiếp 1 bước sau số 14 nhé!' },
  { prompt: 'Số gồm 3 chục và 7 đơn vị là số nào?', ans: 37, hint: 'Bé viết chữ số hàng chục đứng trước rồi đến chữ số hàng đơn vị đứng sau nhé!' },
  { prompt: 'Số nào cộng với 4 thì bằng 10?', ans: 6, hint: 'Bé thử đếm thêm từ 4 đến 10 xem cần thêm mấy đơn vị nhé!' },
  { prompt: 'Kết quả của phép tính 10 - 3 + 2 là bao nhiêu?', ans: 9, hint: 'Bé tính từ trái sang phải: tính 10 - 3 trước, rồi cộng thêm 2 nhé!' },
  // Trung bình
  { prompt: 'Số liền trước của số 40 là số nào?', ans: 39, hint: 'Bé đếm lùi 1 bước trước số 40 nhé!' },
  { prompt: 'Số liền sau của số 59 là số nào?', ans: 60, hint: 'Bé đếm tiếp thêm 1 bước sau số 59 nhé!' },
  { prompt: 'Số tròn chục đứng liền sau số 60 là số nào?', ans: 70, hint: 'Sau 6 chục là mấy chục? Bé đếm theo các số tròn chục nhé!', deltas: [-20, -10, 10, 20] },
  { prompt: 'Kết quả của phép tính 20 + 30 + 10 là bao nhiêu?', ans: 60, hint: 'Bé nhẩm cộng số chục: 2 chục + 3 chục + 1 chục nhé!', deltas: [-20, -10, 10, 20] },
  { prompt: 'Số lớn nhất trong các số: 48, 84, 57, 75 là số nào?', ans: 84, hint: 'Bé so sánh chữ số hàng chục của các số xem số nào có hàng chục lớn nhất nhé!', deltas: [-36, -27, -9, 4] },
  { prompt: 'Số bé nhất trong các số: 62, 26, 39, 51 là số nào?', ans: 26, hint: 'Bé so sánh chữ số hàng chục của các số xem số nào có hàng chục bé nhất nhé!', deltas: [13, 25, 36, 4] },
  { prompt: 'Tìm số thích hợp điền vào ô trống: 12 + [ ? ] = 19', ans: 7, hint: 'Bé đếm thêm từ 12 đến 19 hoặc tính 19 - 12 nhé!' },
  { prompt: 'Tìm số thích hợp điền vào ô trống: 18 - [ ? ] = 12', ans: 6, hint: 'Bé lấy 18 trừ đi 12 để tìm số cần điền nhé!' },
  { prompt: 'Một tuần lễ có mấy ngày đi học (từ Thứ Hai đến Thứ Sáu)?', ans: 5, hint: 'Bé xòe ngón tay đếm từ Thứ Hai đến Thứ Sáu nhé!' },
  { prompt: 'Kết quả của phép tính 34 + 15 - 10 là bao nhiêu?', ans: 39, hint: 'Bé tính 34 + 15 trước, sau đó trừ tiếp 10 nhé!' },
  // Khó hơn (Vận dụng)
  { prompt: 'Số lớn nhất có 2 chữ số là số nào?', ans: 99, hint: 'Số lớn nhất có 2 chữ số có cả hàng chục và hàng đơn vị là chữ số lớn nhất nhé!' },
  { prompt: 'Số lớn nhất có 2 chữ số giống nhau là số nào?', ans: 99, hint: 'Bé chọn chữ số lớn nhất có 1 chữ số rồi viết lặp lại hai lần nhé!' },
  { prompt: 'Số bé nhất có 2 chữ số giống nhau là số nào?', ans: 11, hint: 'Chữ số hàng chục khác 0 bé nhất là 1, bé viết hai chữ số giống nhau nhé!' },
  { prompt: 'An có 15 viên bi, Bình có 12 viên bi. Hỏi An nhiều hơn Bình mấy viên bi?', ans: 3, hint: 'Muốn biết An nhiều hơn Bình mấy viên, bé lấy số bi của An trừ số bi của Bình nhé!' },
  { prompt: 'Mai 7 tuổi, anh trai hơn Mai 3 tuổi. Hỏi anh trai bao nhiêu tuổi?', ans: 10, hint: 'Anh trai hơn Mai 3 tuổi nên bé lấy tuổi Mai cộng thêm 3 nhé!' },
  { prompt: 'Sợi dây dài 18 xăng-ti-mét, cắt đi 6 xăng-ti-mét rồi cắt tiếp 2 xăng-ti-mét. Dây còn dài mấy xăng-ti-mét?', ans: 10, hint: 'Bé lấy 18 trừ 6 trước, rồi trừ tiếp 2 nhé!' },
  { prompt: 'Số liền trước của số lớn nhất có 2 chữ số là số nào?', ans: 98, hint: 'Bé tìm số lớn nhất có 2 chữ số trước, rồi bớt đi 1 đơn vị nhé!' },
  { prompt: 'Từ số 10 đến số 19 có tất cả bao nhiêu số?', ans: 10, hint: 'Bé đếm từng số từ 10, 11, 12... đến 19 xem có mấy số nhé!' },
  { prompt: 'Hộp có 26 chiếc bánh, thêm 13 chiếc nữa rồi ăn mất 4 chiếc. Hỏi còn lại bao nhiêu chiếc bánh?', ans: 35, hint: 'Bé tính 26 + 13 trước, rồi trừ đi 4 nhé!' },
];

export const MATH12_CHALLENGE_BANK30 = [
  ...MATH_CHALLENGE_QUESTIONS,
  ...CHALLENGE_EXTRA.map((s, idx) => ({
    id: `mc-e${idx + 1}`,
    prompt: s.prompt,
    correctAnswer: s.ans,
    options: makeIntOptions(s.ans, s.deltas || [-2, -1, 1, 2], 0, 100),
    hint: s.hint,
  })),
];

// ==================== MATH-13: XÂY NHÀ SỐ HỌC (CHỤC VÀ ĐƠN VỊ - 30 câu) ====================
const TENS_UNITS_PAIRS: Array<[number, number]> = [
  [1, 2], [1, 5], [1, 8], [2, 0], [2, 3], [2, 6], [2, 9], [3, 1], [3, 4],
  [3, 7], [4, 0], [4, 2], [4, 8], [5, 0], [5, 3], [5, 6], [5, 9], [6, 4],
  [6, 7], [7, 0], [7, 2], [7, 5], [7, 8], [8, 1], [8, 4], [9, 0], [9, 6],
];

export const MATH13_TENS_UNITS_BANK30: TensUnitsQuestion[] = [
  ...TENS_UNITS_QUESTIONS,
  ...TENS_UNITS_PAIRS.map(([t, u], idx) => {
    const num = t * 10 + u;
    const swapped = u * 10 + t;
    const cand = new Set<number>([num]);
    if (swapped !== num && swapped >= 10 && swapped <= 99) cand.add(swapped);
    for (const d of [10, -10, 1, -1, 2]) {
      const v = num + d;
      if (v >= 10 && v <= 99) cand.add(v);
      if (cand.size === 4) break;
    }
    return {
      id: `tu-e${idx + 1}`,
      tens: t,
      units: u,
      number: num,
      options: Array.from(cand).slice(0, 4).sort((a, b) => a - b),
      prompt: `Số gồm ${t} chục và ${u} đơn vị viết là số nào?`,
      hint: `Bé viết chữ số ${t} đứng trước (hàng chục) và chữ số ${u} đứng sau (hàng đơn vị) nhé!`,
    };
  }),
];

// ==================== MATH-14: CHUYẾN TÀU SỐ ĐẾN 100 (30 câu) ====================
const TRAIN100_SPECS: Array<{ prompt: string; ans: number; hint: string; deltas?: number[] }> = [
  { prompt: 'Số liền sau của số 19 là số nào?', ans: 20, hint: 'Muốn tìm số liền sau, bé đếm tiếp 1 bước sau số 19 nhé!' },
  { prompt: 'Số liền trước của số 20 là số nào?', ans: 19, hint: 'Muốn tìm số liền trước, bé đếm lùi 1 bước trước số 20 nhé!' },
  { prompt: 'Số liền sau của số 29 là số nào?', ans: 30, hint: 'Bé lấy 29 cộng thêm 1 đơn vị nhé!' },
  { prompt: 'Số liền trước của số 30 là số nào?', ans: 29, hint: 'Bé lấy 30 bớt đi 1 đơn vị nhé!' },
  { prompt: 'Số đứng ngay giữa số 34 và số 36 là số nào?', ans: 35, hint: 'Bé đếm tiếp 1 bước sau số 34 nhé!' },
  { prompt: 'Số liền sau của số 44 là số nào?', ans: 45, hint: 'Bé lấy 44 cộng thêm 1 đơn vị nhé!' },
  { prompt: 'Số liền trước của số 50 là số nào?', ans: 49, hint: 'Bé đếm lùi 1 bước trước số 50 nhé!' },
  { prompt: 'Số liền sau của số 49 là số nào?', ans: 50, hint: 'Bé đếm tiếp 1 bước sau số 49 nhé!' },
  { prompt: 'Số đứng giữa số 57 và số 59 là số nào?', ans: 58, hint: 'Bé đếm tiếp 1 bước sau số 57 nhé!' },
  { prompt: 'Số liền sau của số 65 là số nào?', ans: 66, hint: 'Bé lấy 65 cộng thêm 1 đơn vị nhé!' },
  { prompt: 'Số liền trước của số 70 là số nào?', ans: 69, hint: 'Bé đếm lùi 1 bước trước số 70 nhé!' },
  { prompt: 'Số liền sau của số 69 là số nào?', ans: 70, hint: 'Bé đếm tiếp 1 bước sau số 69 nhé!' },
  { prompt: 'Số liền trước của số 75 là số nào?', ans: 74, hint: 'Bé lấy 75 bớt đi 1 đơn vị nhé!' },
  { prompt: 'Số liền sau của số 79 là số nào?', ans: 80, hint: 'Bé đếm tiếp 1 bước sau số 79 nhé!' },
  { prompt: 'Số liền trước của số 80 là số nào?', ans: 79, hint: 'Bé đếm lùi 1 bước trước số 80 nhé!' },
  { prompt: 'Số đứng giữa số 82 và số 84 là số nào?', ans: 83, hint: 'Bé đếm tiếp 1 bước sau số 82 nhé!' },
  { prompt: 'Số liền sau của số 89 là số nào?', ans: 90, hint: 'Bé đếm tiếp 1 bước sau số 89 nhé!' },
  { prompt: 'Số liền trước của số 90 là số nào?', ans: 89, hint: 'Bé đếm lùi 1 bước trước số 90 nhé!' },
  { prompt: 'Số liền trước của số 100 là số nào?', ans: 99, hint: 'Bé lấy 100 bớt đi 1 đơn vị nhé!' },
  { prompt: 'Số tròn chục đứng liền trước số 80 là số nào?', ans: 70, hint: 'Bé đếm lùi 1 chục trước 8 chục nhé!', deltas: [-20, -10, 10, 20] },
  { prompt: 'Số tròn chục đứng liền sau số 80 là số nào?', ans: 90, hint: 'Bé đếm thêm 1 chục sau 8 chục nhé!', deltas: [-20, -10, 10, 20] },
  { prompt: 'Số "bảy mươi tư" được viết là số nào?', ans: 74, hint: 'Bé ghép chữ số 7 ở hàng chục và chữ số 4 ở hàng đơn vị nhé!', deltas: [-27, -10, 10, 20] },
  { prompt: 'Số "năm mươi lăm" được viết là số nào?', ans: 55, hint: 'Bé ghép chữ số 5 ở hàng chục và chữ số 5 ở hàng đơn vị nhé!', deltas: [-10, -5, 5, 10] },
  { prompt: 'Số "tám mươi mốt" được viết là số nào?', ans: 81, hint: 'Bé ghép chữ số 8 ở hàng chục và chữ số 1 ở hàng đơn vị nhé!', deltas: [-63, -10, 10, 8] },
  { prompt: 'Số "chín mươi sáu" được viết là số nào?', ans: 96, hint: 'Bé ghép chữ số 9 ở hàng chục và chữ số 6 ở hàng đơn vị nhé!', deltas: [-27, -10, -6, 3] },
  { prompt: 'Số nào lớn hơn 68 và bé hơn 70?', ans: 69, hint: 'Bé tìm số đứng ngay giữa 68 và 70 nhé!' },
  { prompt: 'Số nào lớn hơn 90 và bé hơn 92?', ans: 91, hint: 'Bé tìm số đứng ngay giữa 90 và 92 nhé!' },
  { prompt: 'Số tròn chục có 3 chữ số duy nhất bé học ở lớp 1 là số nào?', ans: 100, hint: 'Mười chục tạo thành số mấy bé nhỉ?', deltas: [-20, -10, -1, -30] },
];

export const MATH14_TRAIN_100_BANK30 = [
  ...MATH_TRAIN_100_QUESTIONS,
  ...TRAIN100_SPECS.map((s, idx) => ({
    id: `t100-e${idx + 1}`,
    prompt: s.prompt,
    correctAnswer: s.ans,
    options: makeIntOptions(s.ans, s.deltas || [-2, -1, 1, 2], 10, 100),
    hint: s.hint,
  })),
];

// ==================== MATH-15: BÉ LÀM KIẾN TRÚC SƯ (3D SHAPES - 30 câu) ====================
const CUBE_ITEMS = [
  { emoji: '🎲', label: 'Con xúc xắc' },
  { emoji: '🧊', label: 'Viên đá lạnh' },
  { emoji: '🧩', label: 'Khối Rubik' },
  { emoji: '🎁', label: 'Hộp quà vuông' },
  { emoji: '🪵', label: 'Thùng gỗ lập phương' },
  { emoji: '🪵', label: 'Khối gỗ đồ chơi' },
  { emoji: '🎲', label: 'Quân súc sắc' },
];
const BOX_ITEMS = [
  { emoji: '🧊', label: 'Chiếc tủ lạnh' },
  { emoji: '🎁', label: 'Hộp quà chữ nhật' },
  { emoji: '📦', label: 'Viên gạch xây nhà' },
  { emoji: '🧃', label: 'Hộp sữa tươi' },
  { emoji: '📘', label: 'Cuốn sách giáo khoa dày' },
  { emoji: '📦', label: 'Hộp đựng giày' },
  { emoji: '📦', label: 'Chiếc hộp bút' },
];
const NON_BOX_DISTRACTORS = [
  { emoji: '⚽', label: 'Quả bóng đá' },
  { emoji: '🥫', label: 'Lon sữa bột' },
  { emoji: '📐', label: 'Thước ê-ke' },
  { emoji: '🍉', label: 'Quả dưa hấu' },
  { emoji: '⚠️', label: 'Biển báo giao thông' },
  { emoji: '🍽️', label: 'Chiếc đĩa sứ' },
  { emoji: '🍦', label: 'Ốc quế' },
  { emoji: '🎾', label: 'Quả bóng tennis' },
  { emoji: '🥁', label: 'Chiếc trống' },
];

export const MATH15_3D_SHAPES_BANK30 = [
  ...MATH_3D_SHAPES_QUESTIONS,
  ...Array.from({ length: 28 }).map((_, idx) => {
    const isCube = idx % 2 === 0;
    const targetShapeName = isCube ? 'Khối lập phương' : 'Khối hộp chữ nhật';
    const targetItem = isCube
      ? CUBE_ITEMS[Math.floor(idx / 2) % CUBE_ITEMS.length]
      : BOX_ITEMS[Math.floor(idx / 2) % BOX_ITEMS.length];
    const d1 = NON_BOX_DISTRACTORS[idx % NON_BOX_DISTRACTORS.length];
    const d2 = NON_BOX_DISTRACTORS[(idx + 3) % NON_BOX_DISTRACTORS.length];
    const d3 = NON_BOX_DISTRACTORS[(idx + 6) % NON_BOX_DISTRACTORS.length];
    const raw = [targetItem, d1, d2, d3];
    const rot = idx % 4;
    const rotated = [...raw.slice(rot), ...raw.slice(0, rot)];
    const correctIndex = rotated.findIndex((o) => o.label === targetItem.label);
    return {
      id: `shape-e${idx + 1}`,
      targetShapeName,
      icon: targetItem.emoji,
      hasCardOptions: true,
      options: rotated,
      correctIndex,
      prompt: `Đồ vật nào dưới đây có dạng ${targetShapeName.toUpperCase()}?`,
      hint: isCube
        ? 'Khối lập phương có 6 mặt đều là hình vuông bằng nhau!'
        : 'Khối hộp chữ nhật có các mặt là hình chữ nhật, dài hơn và cao hơn!',
      explanation: isCube
        ? `Đúng rồi! ${targetItem.label} có 6 mặt đều là hình vuông bằng nhau nên có dạng khối lập phương.`
        : `Đúng rồi! ${targetItem.label} có các mặt là hình chữ nhật nên có dạng khối hộp chữ nhật.`,
    };
  }),
];

// ==================== MATH-16: THƯỚC ĐO TÀI BA (30 câu) ====================
const MEASURE_ITEMS: Array<{ emoji: string; name: string; cm: number }> = [
  { emoji: '📎', name: 'Chiếc ghim giấy', cm: 2 },
  { emoji: '🔑', name: 'Chiếc chìa khóa nhỏ', cm: 3 },
  { emoji: '🧽', name: 'Cục tẩy trắng', cm: 3 },
  { emoji: '🖍️', name: 'Bút sáp màu xanh', cm: 4 },
  { emoji: '🍬', name: 'Chiếc kẹo dài', cm: 4 },
  { emoji: '✏️', name: 'Bút chì ngắn', cm: 5 },
  { emoji: '🖌️', name: 'Cọ vẽ nhỏ', cm: 5 },
  { emoji: '🥕', name: 'Củ cà rốt nhỏ', cm: 5 },
  { emoji: '🖍️', name: 'Bút màu cam', cm: 6 },
  { emoji: '✂️', name: 'Chiếc kéo thủ công', cm: 6 },
  { emoji: '🍌', name: 'Quả chuối nhỏ', cm: 6 },
  { emoji: '✏️', name: 'Bút chì vàng', cm: 7 },
  { emoji: '🪥', name: 'Bàn chải đánh răng nhỏ', cm: 7 },
  { emoji: '🥄', name: 'Chiếc thìa nhỏ', cm: 7 },
  { emoji: '🖊️', name: 'Chiếc bút bi xanh', cm: 8 },
  { emoji: '🖌️', name: 'Cây cọ vẽ dài', cm: 8 },
  { emoji: '🖍️', name: 'Bút sáp màu tím', cm: 8 },
  { emoji: '✏️', name: 'Chiếc bút chì mới tinh', cm: 9 },
  { emoji: '📏', name: 'Thanh gỗ nhỏ', cm: 9 },
  { emoji: '🎀', name: 'Dải ruy-băng đỏ', cm: 9 },
  { emoji: '🥢', name: 'Chiếc đũa tập ăn', cm: 10 },
  { emoji: '✏️', name: 'Chiếc bút chì dài nhất hộp', cm: 10 },
  { emoji: '🧵', name: 'Đoạn dây chỉ xanh', cm: 10 },
  { emoji: '📌', name: 'Chiếc đinh ghim', cm: 2 },
  { emoji: '🍃', name: 'Chiếc lá xanh', cm: 5 },
  { emoji: '🪶', name: 'Chiếc lông vũ nhỏ', cm: 7 },
  { emoji: '🌿', name: 'Nhánh cây nhỏ', cm: 9 },
];

export const MATH16_MEASUREMENT_BANK30: MeasurementQuestion[] = [
  ...MEASUREMENT_QUESTIONS,
  ...MEASURE_ITEMS.map((m, idx) => ({
    id: `me-e${idx + 1}`,
    itemEmoji: m.emoji,
    itemName: m.name,
    lengthCm: m.cm,
    options: makeIntOptions(m.cm, [-2, -1, 1, 2], 1, 10),
    prompt: `Nhìn thước kẻ và cho biết "${m.name}" dài bao nhiêu xăng-ti-mét?`,
    hint: 'Một đầu đồ vật đặt ở vạch số 0, bé nhìn xem đầu kia dừng đúng ở vạch số mấy trên thước nhé!',
  })),
];

// ==================== MATH-17: ĐỒNG HỒ KỲ DIỆU (30 câu) ====================
const CLOCK_SCENARIOS: Array<{ hour: number; prompt: string }> = [
  { hour: 1, prompt: 'Kim ngắn chỉ số 1, kim dài chỉ số 12. Đồng hồ đang chỉ mấy giờ?' },
  { hour: 2, prompt: 'Buổi chiều, kim ngắn chỉ số 2, kim dài chỉ số 12. Lúc đó là mấy giờ?' },
  { hour: 4, prompt: 'Bé tan học về nhà khi kim ngắn chỉ số 4, kim dài chỉ số 12. Là mấy giờ?' },
  { hour: 5, prompt: 'Buổi chiều, kim ngắn chỉ số 5, kim dài chỉ số 12. Đồng hồ chỉ mấy giờ?' },
  { hour: 6, prompt: 'Buổi sáng, kim ngắn chỉ số 6, kim dài chỉ số 12. Bé thức dậy lúc mấy giờ?' },
  { hour: 7, prompt: 'Kim ngắn chỉ số 7, kim dài chỉ số 12. Bé đến trường lúc mấy giờ?' },
  { hour: 9, prompt: 'Tiếng trống ra chơi vang lên khi kim ngắn chỉ số 9, kim dài chỉ số 12. Là mấy giờ?' },
  { hour: 11, prompt: 'Bé ăn cơm trưa khi kim ngắn chỉ số 11, kim dài chỉ số 12. Đồng hồ chỉ mấy giờ?' },
  { hour: 12, prompt: 'Cả kim ngắn và kim dài cùng chỉ thẳng số 12. Lúc đó là mấy giờ?' },
  { hour: 1, prompt: 'Buổi chiều, kim ngắn chỉ số 1, kim dài chỉ số 12. Đồng hồ chỉ mấy giờ?' },
  { hour: 2, prompt: 'Giờ học buổi chiều bắt đầu khi kim ngắn chỉ số 2, kim dài chỉ số 12. Là mấy giờ?' },
  { hour: 3, prompt: 'Bé tập vẽ tranh khi kim ngắn chỉ số 3, kim dài chỉ số 12. Đồng hồ chỉ mấy giờ?' },
  { hour: 4, prompt: 'Bé đi đá bóng cùng bạn khi kim ngắn chỉ số 4, kim dài chỉ số 12. Là mấy giờ?' },
  { hour: 5, prompt: 'Bé giúp mẹ tưới cây khi kim ngắn chỉ số 5, kim dài chỉ số 12. Là mấy giờ?' },
  { hour: 6, prompt: 'Cả gia đình quây quần ăn cơm tối khi kim ngắn chỉ số 6, kim dài chỉ số 12. Là mấy giờ?' },
  { hour: 7, prompt: 'Buổi tối, bé ngồi vào bàn học bài khi kim ngắn chỉ số 7, kim dài chỉ số 12. Là mấy giờ?' },
  { hour: 8, prompt: 'Bé đọc truyện cùng bố mẹ khi kim ngắn chỉ số 8, kim dài chỉ số 12. Là mấy giờ?' },
  { hour: 9, prompt: 'Bé lên giường đi ngủ khi kim ngắn chỉ số 9, kim dài chỉ số 12. Đồng hồ chỉ mấy giờ?' },
  { hour: 10, prompt: 'Đồng hồ treo tường có kim dài chỉ số 12 và kim ngắn chỉ số 10. Là mấy giờ?' },
  { hour: 11, prompt: 'Sắp đến trưa, kim ngắn chỉ số 11 và kim dài chỉ số 12. Đồng hồ chỉ mấy giờ?' },
  { hour: 12, prompt: 'Kim dài và kim ngắn chập vào nhau ở vị trí số 12. Đồng hồ chỉ mấy giờ?' },
  { hour: 6, prompt: 'Mặt trời vừa mọc, kim ngắn chỉ số 6, kim dài chỉ số 12. Là mấy giờ?' },
  { hour: 7, prompt: 'Bé ăn sáng xong chuẩn bị đi học, kim ngắn chỉ số 7, kim dài chỉ số 12. Là mấy giờ?' },
  { hour: 8, prompt: 'Cô giáo giảng bài Toán khi kim ngắn chỉ số 8, kim dài chỉ số 12. Là mấy giờ?' },
  { hour: 3, prompt: 'Giờ đọc sách thư viện bắt đầu khi kim ngắn chỉ số 3, kim dài chỉ số 12. Là mấy giờ?' },
  { hour: 5, prompt: 'Mặt trời dần lặn khi kim ngắn chỉ số 5, kim dài chỉ số 12. Là mấy giờ?' },
  { hour: 9, prompt: 'Cả nhà chúc nhau ngủ ngon khi kim ngắn chỉ số 9, kim dài chỉ số 12. Là mấy giờ?' },
];

export const MATH17_CLOCK_BANK30: ClockQuestion[] = [
  ...CLOCK_QUESTIONS,
  ...CLOCK_SCENARIOS.map((c, idx) => {
    const nums = makeIntOptions(c.hour, [-2, -1, 1, 2], 1, 12);
    const options = nums.map((h) => `${h} giờ đúng`);
    return {
      id: `clk-e${idx + 1}`,
      hour: c.hour,
      options,
      correctAnswer: `${c.hour} giờ đúng`,
      prompt: c.prompt,
      hint: 'Kim dài chỉ số 12 là giờ đúng, bé nhìn xem kim ngắn đang chỉ vào số mấy trên mặt đồng hồ nhé!',
    };
  }),
];

// ==================== MATH-18: LỊCH CỦA BÉ (30 câu) ====================
const DAYS = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ Nhật'];

function dayOptions(correct: string, seed: number): string[] {
  const pool = DAYS.filter((d) => d !== correct);
  const picked = [
    correct,
    pool[seed % pool.length],
    pool[(seed + 2) % pool.length],
    pool[(seed + 4) % pool.length],
  ];
  const rot = seed % 4;
  return [...picked.slice(rot), ...picked.slice(0, rot)];
}

const CALENDAR_EXTRA: CalendarQuestion[] = [
  // Hôm nay -> Ngày mai (6 câu)
  ...[1, 2, 3, 4, 5, 6].map((i, idx) => {
    const today = DAYS[i];
    const tomorrow = DAYS[(i + 1) % 7];
    return {
      id: `cal-e${idx + 1}`,
      prompt: `Nếu hôm nay là ${today}, thì ngày mai là thứ mấy?`,
      hint: `Bé đọc nối tiếp các ngày trong tuần để tìm ngày đứng liền sau ${today} nhé!`,
      options: dayOptions(tomorrow, idx + 1),
      correctAnswer: tomorrow,
    };
  }),
  // Hôm nay -> Hôm qua (7 câu)
  ...DAYS.map((today, i) => {
    const yesterday = DAYS[(i + 6) % 7];
    return {
      id: `cal-e${i + 7}`,
      prompt: `Nếu hôm nay là ${today}, thì hôm qua là thứ mấy?`,
      hint: `Hôm qua là ngày đứng liền trước ${today} nhé!`,
      options: dayOptions(yesterday, i + 7),
      correctAnswer: yesterday,
    };
  }),
  // Ngày giữa 2 ngày (6 câu)
  ...[0, 1, 2, 3, 4, 5].map((i, idx) => {
    const d1 = DAYS[i];
    const mid = DAYS[(i + 1) % 7];
    const d2 = DAYS[(i + 2) % 7];
    return {
      id: `cal-e${idx + 14}`,
      prompt: `Ngày nào đứng ở giữa ${d1} và ${d2}?`,
      hint: `Bé đọc thứ tự các ngày trong tuần từ ${d1} đến ${d2} xem ngày nào nằm giữa nhé!`,
      options: dayOptions(mid, idx + 14),
      correctAnswer: mid,
    };
  }),
  // Kiến thức lịch & sinh hoạt (8 câu)
  {
    id: 'cal-e20',
    prompt: 'Ngày đầu tiên đi học trong tuần (có tiết Chào cờ) là thứ mấy?',
    hint: 'Bé nhớ lại ngày đầu tiên của mỗi tuần học mới nhé!',
    options: ['Thứ Hai', 'Thứ Ba', 'Thứ Bảy', 'Chủ Nhật'],
    correctAnswer: 'Thứ Hai',
  },
  {
    id: 'cal-e21',
    prompt: 'Ngày đi học cuối cùng trong tuần (trước hai ngày nghỉ cuối tuần) là thứ mấy?',
    hint: 'Sau ngày này bé được nghỉ Thứ Bảy và Chủ Nhật!',
    options: ['Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Hai'],
    correctAnswer: 'Thứ Sáu',
  },
  {
    id: 'cal-e22',
    prompt: 'Trong một tuần, học sinh lớp 1 thường đi học mấy ngày (từ Thứ Hai đến Thứ Sáu)?',
    hint: 'Bé xòe ngón tay đếm từ Thứ Hai đến Thứ Sáu nhé!',
    options: ['4 ngày', '5 ngày', '6 ngày', '7 ngày'],
    correctAnswer: '5 ngày',
  },
  {
    id: 'cal-e23',
    prompt: 'Mỗi tuần bé thường được nghỉ cuối tuần mấy ngày (Thứ Bảy và Chủ Nhật)?',
    hint: 'Bé đếm xem Thứ Bảy và Chủ Nhật là mấy ngày nghỉ nhé!',
    options: ['1 ngày', '2 ngày', '3 ngày', '4 ngày'],
    correctAnswer: '2 ngày',
  },
  {
    id: 'cal-e24',
    prompt: 'Hôm nay là Thứ Hai. Hỏi 2 ngày nữa là thứ mấy?',
    hint: 'Bé đếm tiến thêm 2 ngày sau Thứ Hai nhé!',
    options: dayOptions('Thứ Tư', 24),
    correctAnswer: 'Thứ Tư',
  },
  {
    id: 'cal-e25',
    prompt: 'Hôm nay là Thứ Tư. Hỏi 2 ngày nữa là thứ mấy?',
    hint: 'Bé đếm tiến thêm 2 ngày sau Thứ Tư nhé!',
    options: dayOptions('Thứ Sáu', 25),
    correctAnswer: 'Thứ Sáu',
  },
  {
    id: 'cal-e26',
    prompt: 'Hôm nay là Thứ Năm. Hỏi 2 ngày nữa là thứ mấy?',
    hint: 'Bé đếm tiến thêm 2 ngày sau Thứ Năm nhé!',
    options: dayOptions('Thứ Bảy', 26),
    correctAnswer: 'Thứ Bảy',
  },
  {
    id: 'cal-e27',
    prompt: 'Ngày mai là Chủ Nhật. Hỏi hôm nay là thứ mấy?',
    hint: 'Bé tìm ngày đứng liền trước Chủ Nhật nhé!',
    options: dayOptions('Thứ Bảy', 27),
    correctAnswer: 'Thứ Bảy',
  },
];

export const MATH18_CALENDAR_BANK30: CalendarQuestion[] = [
  ...CALENDAR_QUESTIONS,
  ...CALENDAR_EXTRA,
];

// ==================== MATH-19: ROBOT TÌM ĐƯỜNG (30 câu) ====================
const ROBOT_EXTRA_SPECS: Array<{
  prompt: string;
  situation: string;
  icon: string;
  correct: string;
  options: string[];
  hint: string;
}> = [
  { prompt: 'Quả táo đỏ nằm ở BÊN TRÁI chú robot. Robot cần rẽ hướng nào?', situation: 'Quả táo ở BÊN TRÁI robot', icon: '⬅️', correct: 'Sang trái', options: ['Sang trái', 'Sang phải', 'Đi thẳng lên', 'Lùi lại'], hint: 'Bé giơ tay trái của mình lên để xác định hướng rẽ nhé!' },
  { prompt: 'Hũ mật ong ở PHÍA SAU lưng chú robot. Robot cần đi hướng nào?', situation: 'Hũ mật ong ở PHÍA SAU', icon: '⬇️', correct: 'Đi lùi phía sau', options: ['Tiến về phía trước', 'Đi lùi phía sau', 'Sang trái', 'Sang phải'], hint: 'Hũ mật ong ở phía sau lưng robot nên robot cần quay lại hướng đó nhé!' },
  { prompt: 'Ngôi sao vàng ở PHÍA TRÊN đầu robot. Robot cần nhìn hướng nào?', situation: 'Ngôi sao ở PHÍA TRÊN', icon: '⬆️', correct: 'Nhìn lên trên', options: ['Nhìn lên trên', 'Nhìn xuống dưới', 'Sang trái', 'Sang phải'], hint: 'Ngôi sao ở trên cao nên bé chọn hướng ngẩng đầu lên nhé!' },
  { prompt: 'Viên bi lăn ở PHÍA DƯỚI chân robot. Robot cần nhìn hướng nào?', situation: 'Viên bi ở PHÍA DƯỚI', icon: '⬇️', correct: 'Nhìn xuống dưới', options: ['Nhìn lên trên', 'Nhìn xuống dưới', 'Sang trái', 'Sang phải'], hint: 'Viên bi nằm sát mặt đất nên bé chọn hướng cúi nhìn nhé!' },
  { prompt: 'Chiếc cầu vồng ở BÊN PHẢI robot. Robot đi hướng nào?', situation: 'Cầu vồng ở BÊN PHẢI', icon: '➡️', correct: 'Rẽ sang phải', options: ['Rẽ sang trái', 'Rẽ sang phải', 'Đi xuống dưới', 'Lùi phía sau'], hint: 'Bé giơ tay cầm bút lên để xác định phía đó nhé!' },
  { prompt: 'Quyển sách đặt TRÊN mặt bàn. Hỏi mặt bàn ở đâu so với quyển sách?', situation: 'Sách ở TRÊN bàn', icon: '📘', correct: 'Ở phía dưới quyển sách', options: ['Ở phía trên quyển sách', 'Ở phía dưới quyển sách', 'Ở bên trái quyển sách', 'Ở bên phải quyển sách'], hint: 'Quyển sách đặt trên mặt bàn, vậy mặt bàn nằm ở vị trí ngược lại với "trên" nhé!' },
  { prompt: 'Chú mèo nằm DƯỚI gầm ghế. Hỏi chiếc ghế ở đâu so với chú mèo?', situation: 'Mèo nằm DƯỚI ghế', icon: '🐱', correct: 'Ở phía trên chú mèo', options: ['Ở phía trên chú mèo', 'Ở phía dưới chú mèo', 'Ở bên trái chú mèo', 'Ở phía sau chú mèo'], hint: 'Chú mèo nằm dưới gầm ghế, vậy chiếc ghế ở vị trí ngược lại với "dưới" nhé!' },
  { prompt: 'Ba bạn xếp hàng dọc: An đứng TRƯỚC Bình, Bình đứng TRƯỚC Chi. Ai đứng ĐẦU hàng?', situation: 'Thứ tự: An -> Bình -> Chi', icon: '🧒', correct: 'Bạn An', options: ['Bạn An', 'Bạn Bình', 'Bạn Chi', 'Cả ba bạn'], hint: 'Bé đọc sơ đồ thứ tự từ trái sang phải để tìm người đứng đầu tiên nhé!' },
  { prompt: 'Ba bạn xếp hàng dọc: An đứng TRƯỚC Bình, Bình đứng TRƯỚC Chi. Ai đứng Ở GIỮA?', situation: 'Thứ tự: An -> Bình -> Chi', icon: '👧', correct: 'Bạn Bình', options: ['Bạn An', 'Bạn Bình', 'Bạn Chi', 'Không có ai'], hint: 'Bé nhìn sơ đồ xem bạn nào đứng giữa hai bạn còn lại nhé!' },
  { prompt: 'Ba bạn xếp hàng dọc: An đứng TRƯỚC Bình, Bình đứng TRƯỚC Chi. Ai đứng CUỐI hàng?', situation: 'Thứ tự: An -> Bình -> Chi', icon: '🧑', correct: 'Bạn Chi', options: ['Bạn An', 'Bạn Bình', 'Bạn Chi', 'Bạn An và Bình'], hint: 'Bé nhìn sơ đồ xem bạn nào đứng sau cùng nhé!' },
  { prompt: 'Học sinh thường cầm bút viết bằng tay nào?', situation: 'Tư thế viết bài lớp 1', icon: '✏️', correct: 'Tay phải', options: ['Tay phải', 'Tay trái', 'Cả hai tay cùng lúc', 'Bằng chân'], hint: 'Bé nhớ lại khi tập viết trên lớp, tay nào giữ vở và tay nào cầm bút nhé!' },
  { prompt: 'Trên bàn học: hộp bút ở BÊN TRÁI, lọ hoa ở BÊN PHẢI, quyển vở ở GIỮA. Vật nào nằm giữa?', situation: 'Hộp bút | Quyển vở | Lọ hoa', icon: '📘', correct: 'Quyển vở', options: ['Hộp bút', 'Quyển vở', 'Lọ hoa', 'Cái ghế'], hint: 'Bé nhìn thứ tự 3 đồ vật trên bàn để xem vật nào nằm kẹp ở giữa nhé!' },
  { prompt: 'Trên bầu trời có mây trắng, dưới mặt đất có cỏ xanh. Đám mây ở đâu so với thảm cỏ?', situation: 'Mây trên trời, cỏ dưới đất', icon: '☁️', correct: 'Ở phía trên', options: ['Ở phía trên', 'Ở phía dưới', 'Ở bên trái', 'Ở bên phải'], hint: 'Đám mây bay cao trên bầu trời, còn thảm cỏ ở dưới mặt đất nhé!' },
  { prompt: 'Chú Ong Vàng bay về PHÍA TRƯỚC để tới trường học. Chọn hướng đi phù hợp:', situation: 'Trường học ở PHÍA TRƯỚC', icon: '🏫', correct: 'Đi thẳng phía trước', options: ['Đi thẳng phía trước', 'Rẽ sang trái', 'Rẽ sang phải', 'Quay lùi lại'], hint: 'Trường học nằm ngay trước mặt Ong Vàng nhé!' },
  { prompt: 'Vườn dâu tây ở BÊN TRÁI ngã tư. Robot cần rẽ hướng nào để vào vườn dâu?', situation: 'Vườn dâu ở BÊN TRÁI ngã tư', icon: '🍓', correct: 'Rẽ trái', options: ['Rẽ trái', 'Rẽ phải', 'Đi thẳng', 'Dừng lại'], hint: 'Bé xác định hướng tay trái của mình để chọn đáp án nhé!' },
  { prompt: 'Khu vui chơi ở BÊN PHẢI công viên. Robot đi hướng nào để tới khu vui chơi?', situation: 'Khu vui chơi ở BÊN PHẢI', icon: '🎡', correct: 'Rẽ phải', options: ['Rẽ trái', 'Rẽ phải', 'Đi lùi', 'Nhảy lên'], hint: 'Bé xác định hướng tay phải của mình để chọn đáp án nhé!' },
  { prompt: 'Chiếc đồng hồ treo TRÊN bức tường, chiếc bàn đặt DƯỚI nền nhà. Đồng hồ ở vị trí nào?', situation: 'Đồng hồ treo cao trên tường', icon: '⏰', correct: 'Ở phía trên chiếc bàn', options: ['Ở phía trên chiếc bàn', 'Ở phía dưới chiếc bàn', 'Ở trong ngăn kéo', 'Ở dưới sàn nhà'], hint: 'Đồng hồ treo cao trên tường, còn chiếc bàn đặt thấp dưới nền nhà nhé!' },
  { prompt: 'Ba quả xếp ngang: Táo ở BÊN TRÁI, Cam ở GIỮA, Lê ở BÊN PHẢI. Quả nào ở bên phải quả Cam?', situation: '🍎 Táo — 🍊 Cam — 🍐 Lê', icon: '🍐', correct: 'Quả Lê', options: ['Quả Táo', 'Quả Cam', 'Quả Lê', 'Không có quả nào'], hint: 'Bé đặt ngón tay vào quả Cam rồi nhìn sang bên tay phải nhé!' },
  { prompt: 'Ba quả xếp ngang: Táo ở BÊN TRÁI, Cam ở GIỮA, Lê ở BÊN PHẢI. Quả nào ở bên trái quả Cam?', situation: '🍎 Táo — 🍊 Cam — 🍐 Lê', icon: '🍎', correct: 'Quả Táo', options: ['Quả Táo', 'Quả Cam', 'Quả Lê', 'Quả Chuối'], hint: 'Bé đặt ngón tay vào quả Cam rồi nhìn sang bên tay trái nhé!' },
  { prompt: 'Tủ sách có 3 ngăn: ngăn trên đựng truyện, ngăn giữa đựng vở, ngăn dưới đựng đồ chơi. Vở ở ngăn nào?', situation: 'Ngăn trên: Truyện | Giữa: Vở | Dưới: Đồ chơi', icon: '📚', correct: 'Ngăn ở giữa', options: ['Ngăn trên cùng', 'Ngăn ở giữa', 'Ngăn dưới cùng', 'Ngoài tủ sách'], hint: 'Bé đọc kỹ xem truyện, vở và đồ chơi được xếp ở ngăn nào nhé!' },
  { prompt: 'Tủ sách có 3 ngăn: ngăn trên đựng truyện, ngăn giữa đựng vở, ngăn dưới đựng đồ chơi. Đồ chơi ở ngăn nào?', situation: 'Ngăn trên: Truyện | Giữa: Vở | Dưới: Đồ chơi', icon: '🧸', correct: 'Ngăn dưới cùng', options: ['Ngăn trên cùng', 'Ngăn ở giữa', 'Ngăn dưới cùng', 'Trên nóc tủ'], hint: 'Bé đọc kỹ xem đồ chơi được xếp ở ngăn thứ mấy của tủ sách nhé!' },
  { prompt: 'Ở Việt Nam, các phương tiện giao thông luôn đi về bên nào của đường?', situation: 'An toàn giao thông lớp 1', icon: '🚦', correct: 'Bên phải', options: ['Bên phải', 'Bên trái', 'Giữa lòng đường', 'Đi lùi'], hint: 'Bé nhớ quy tắc an toàn giao thông khi đi đường ở Việt Nam nhé!' },
  { prompt: 'Con chim đậu TRÊN ngọn cây, chú thỏ ngồi DƯỚI gốc cây. Chú thỏ ở vị trí nào so với con chim?', situation: 'Chim trên ngọn cây, thỏ dưới gốc', icon: '🐰', correct: 'Ở phía dưới con chim', options: ['Ở phía trên con chim', 'Ở phía dưới con chim', 'Ở ngang tầm chim', 'Trên cành cây'], hint: 'Con chim đậu trên cao, còn chú thỏ ngồi dưới mặt đất nhé!' },
  { prompt: 'Robot đi thẳng 2 bước rồi rẽ BÊN TRÁI để lấy chìa khóa. Hướng rẽ cuối cùng là hướng nào?', situation: 'Đi thẳng -> Rẽ TRÁI lấy chìa khóa', icon: '🔑', correct: 'Rẽ trái', options: ['Rẽ trái', 'Rẽ phải', 'Đi lùi', 'Đứng yên'], hint: 'Bé đọc lại bước cuối cùng trước khi robot lấy chìa khóa nhé!' },
  { prompt: 'Chiếc đèn chùm treo TRÊN trần nhà, tấm thảm trải DƯỚI sàn nhà. Tấm thảm ở vị trí nào?', situation: 'Đèn trên trần, thảm dưới sàn', icon: '🏠', correct: 'Ở phía dưới', options: ['Ở phía trên', 'Ở phía dưới', 'Ở ngoài sân', 'Trên mái nhà'], hint: 'Đèn treo ở trần nhà, còn tấm thảm trải dưới nền nhà nhé!' },
  { prompt: 'Bức tranh treo Ở GIỮA hai cửa sổ. Hỏi bức tranh nằm ở vị trí nào?', situation: '🪟 Cửa sổ | 🖼️ Tranh | 🪟 Cửa sổ', icon: '🖼️', correct: 'Ở giữa hai cửa sổ', options: ['Ở giữa hai cửa sổ', 'Ở dưới gầm bàn', 'Ở ngoài vườn', 'Ở trên nóc nhà'], hint: 'Bé quan sát hình minh họa xem bức tranh nằm ở vị trí nào so với hai ô cửa sổ nhé!' },
  { prompt: 'Khi đứng đối diện bảng lớp, cô giáo ở PHÍA TRƯỚC bé. Còn dãy bàn cuối lớp ở đâu so với bé?', situation: 'Bảng lớp phía trước', icon: '🏫', correct: 'Ở phía sau', options: ['Ở phía trước', 'Ở phía sau', 'Ở trên trần nhà', 'Ở dưới sàn'], hint: 'Bảng lớp ở trước mặt bé, vậy cuối lớp nằm ở phía ngược lại nhé!' },
  { prompt: 'Đầu tàu hỏa chạy PHÍA TRƯỚC, các toa nối theo PHÍA SAU. Toa cuối cùng nằm ở đâu?', situation: '🚂 Đầu tàu -> Toa 1 -> Toa 2 -> Toa cuối', icon: '🚂', correct: 'Ở phía sau cùng', options: ['Ở phía trước đầu tàu', 'Ở phía sau cùng', 'Ở phía trên đầu tàu', 'Ở bên cạnh đường ray'], hint: 'Bé nhìn sơ đồ xem toa cuối nằm ở đầu hay ở cuối nhé!' },
];

export const MATH19_ROBOT_PATH_BANK30 = [
  ...MATH_ROBOT_PATH_QUESTIONS,
  ...ROBOT_EXTRA_SPECS.map((s, idx) => ({
    id: `rp-e${idx + 1}`,
    prompt: s.prompt,
    situation: s.situation,
    icon: s.icon,
    options: s.options,
    correctAnswer: s.correct,
    hint: s.hint,
  })),
];
