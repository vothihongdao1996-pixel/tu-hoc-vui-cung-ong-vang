/**
 * Ngân hàng câu hỏi theo tuần Toán lớp 1 – Học kì II (Tuần 19 đến Tuần 35)
 * Nhóm 2 (Phép cộng/trừ không nhớ PV 100, Tìm phép tính đúng, Giải toán qua tranh, Thử thách Toán):
 * - math-7:  Thử tài cộng         (Tuần 25–35: 11 tuần × 8 câu = 88 câu duy nhất; khóa Tuần 19–24)
 * - math-8:  Cao thủ trừ          (Tuần 27–35:  9 tuần × 8 câu = 72 câu duy nhất; khóa Tuần 19–26)
 * - math-9:  Tìm phép tính đúng   (Tuần 25–35: 11 tuần × 6 câu = 66 câu duy nhất; khóa Tuần 19–24)
 * - math-11: Giải toán qua tranh  (Tuần 25–35: 11 tuần × 6 câu = 66 câu duy nhất; khóa Tuần 19–24)
 * - math-12: Chinh phục thử thách (Tuần 19–35: 17 tuần × 6 câu = 102 câu duy nhất)
 *
 * Quy chuẩn nghiêm ngặt theo KNTT Tập 2:
 * - 100% phép cộng, trừ KHÔNG NHỚ trong phạm vi 100 (cộng: hàng đơn vị tổng <= 9; trừ: hàng đơn vị số bị trừ >= số trừ).
 * - Tuần 25: CHỈ cộng 2 chữ số + 1 chữ số (Bài 29), KHÔNG trừ, KHÔNG cộng 2cs + 2cs.
 * - Tuần 26: CHỈ cộng PV 100 (Bài 30), KHÔNG trừ.
 * - Tuần 27: Trừ 2 chữ số - 1 chữ số (Bài 31), KHÔNG trừ 2cs - 2cs.
 * - Tuần 28–35: Cộng và trừ đầy đủ PV 100 không nhớ (Bài 32 trở đi).
 * - math-12: Bám sát tuyệt đối kiến thức từng tuần (T19: 11–70; T20–22: đến 100; T23: độ dài không cm; T24: cm; T25–26: cộng; T27–29: trừ; T30–32: giờ & lịch; T33–35: tổng ôn).
 */

import type { PhepCongQuestion } from './questions';
import type {
  SubtractionQuestion,
  EquationChoiceQuestion,
  PictureWordMathQuestion,
} from './questionsAll';

export interface WeeklyHk2MathChallengeQuestion {
  id: string;
  week: number;
  semester: 'hk2';
  prompt: string;
  correctAnswer: number;
  options: number[];
  hint: string;
}

function makeUniqueIntOptions(
  correct: number,
  deltas: number[],
  minVal = 0,
  maxVal = 100
): number[] {
  const set = new Set<number>([correct]);
  for (const d of deltas) {
    const v = correct + d;
    if (v >= minVal && v <= maxVal && !set.has(v)) set.add(v);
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

// ============================================================================
// 1. MATH-7: THỬ TÀI CỘNG PV 100 KHÔNG NHỚ (Tuần 25–35, khóa Tuần 19–24; 8 câu/tuần = 88 câu)
// ============================================================================
// Tuần 25: CHỈ cộng 2 chữ số + 1 chữ số không nhớ (Bài 29)
// Tuần 26–35: kết hợp 2cs+1cs, tròn chục+tròn chục, 2cs+2cs không nhớ (Bài 29–30)
const MATH7_HK2_PAIRS_BY_WEEK: Record<number, Array<[number, number]>> = {
  25: [[12, 5], [21, 6], [34, 4], [43, 5], [52, 7], [61, 8], [73, 6], [84, 5]],
  26: [[20, 40], [30, 50], [14, 23], [22, 35], [31, 46], [42, 27], [51, 34], [63, 25]],
  27: [[15, 4], [26, 3], [21, 17], [32, 24], [43, 35], [54, 23], [62, 36], [71, 28]],
  28: [[23, 5], [35, 4], [16, 42], [24, 53], [33, 46], [41, 57], [52, 45], [64, 34]],
  29: [[32, 6], [44, 5], [13, 65], [25, 44], [34, 52], [45, 34], [53, 46], [72, 26]],
  30: [[41, 7], [53, 6], [12, 76], [23, 64], [36, 51], [44, 45], [61, 38], [74, 25]],
  31: [[51, 8], [62, 7], [11, 84], [26, 52], [35, 62], [47, 42], [55, 43], [81, 17]],
  32: [[64, 5], [75, 4], [18, 61], [27, 62], [38, 51], [46, 53], [56, 42], [82, 16]],
  33: [[72, 7], [83, 6], [17, 72], [28, 61], [37, 62], [48, 51], [65, 34], [76, 23]],
  34: [[81, 8], [91, 7], [19, 70], [29, 60], [34, 65], [43, 56], [57, 41], [66, 33]],
  35: [[92, 6], [94, 5], [40, 60], [35, 64], [42, 57], [51, 48], [62, 37], [73, 26]],
};

const MATH7_EMOJIS = ['🐝', '🍎', '🌻', '⭐', '🎈', '📘', '🍓', '🦋'];

export const MATH7_WEEKLY_HK2: (PhepCongQuestion & { week: number; semester: 'hk2' })[] =
  Object.entries(MATH7_HK2_PAIRS_BY_WEEK).flatMap(([wStr, pairs]) => {
    const week = Number(wStr);
    return pairs.map(([numA, numB], idx) => {
      const result = numA + numB;
      const isTens = numA % 10 === 0 && numB % 10 === 0;
      const isOneDigit = numB < 10;
      const hint = isTens
        ? `Cộng hai số tròn chục: ${numA / 10} chục cộng ${numB / 10} chục bằng bao nhiêu chục nhé!`
        : isOneDigit
        ? `Cộng hàng đơn vị (${numA % 10} + ${numB}) rồi giữ nguyên ${Math.floor(numA / 10)} chục nhé!`
        : `Cộng hàng đơn vị (${numA % 10} + ${numB % 10}), rồi cộng hàng chục (${Math.floor(numA / 10)} + ${Math.floor(numB / 10)}) nhé!`;
      return {
        id: `m7-hk2-w${week}-${idx + 1}`,
        week,
        semester: 'hk2' as const,
        numA,
        numB,
        result,
        options: makeUniqueIntOptions(result, [-10, -1, 1, 10, -2, 2], 10, 100),
        prompt: `Tính kết quả phép cộng không nhớ: ${numA} + ${numB} = ?`,
        hint,
        visualEmoji: MATH7_EMOJIS[(week + idx) % MATH7_EMOJIS.length],
      };
    });
  });

// ============================================================================
// 2. MATH-8: CAO THỦ TRỪ PV 100 KHÔNG NHỚ (Tuần 27–35, khóa Tuần 19–26; 8 câu/tuần = 72 câu)
// ============================================================================
// Tuần 27: CHỈ trừ 2 chữ số - 1 chữ số không nhớ (Bài 31)
// Tuần 28–35: kết hợp 2cs-1cs, tròn chục-tròn chục, 2cs-2cs không nhớ (Bài 31–32)
const MATH8_HK2_PAIRS_BY_WEEK: Record<number, Array<[number, number]>> = {
  27: [[18, 5], [27, 4], [39, 6], [46, 3], [58, 7], [65, 4], [79, 8], [87, 5]],
  28: [[50, 20], [70, 30], [36, 14], [48, 25], [57, 32], [69, 43], [78, 26], [85, 51]],
  29: [[29, 7], [47, 5], [38, 16], [49, 24], [64, 31], [76, 42], [89, 53], [96, 62]],
  30: [[37, 6], [59, 8], [45, 23], [56, 34], [68, 25], [75, 41], [86, 54], [98, 46]],
  31: [[48, 6], [67, 5], [54, 21], [66, 33], [77, 45], [84, 32], [95, 52], [97, 64]],
  32: [[56, 4], [78, 7], [63, 21], [74, 32], [83, 41], [88, 56], [94, 43], [99, 57]],
  33: [[69, 7], [86, 4], [73, 42], [82, 51], [89, 64], [93, 52], [96, 73], [98, 65]],
  34: [[79, 6], [95, 4], [80, 30], [76, 53], [87, 44], [92, 61], [97, 75], [99, 68]],
  35: [[89, 8], [97, 6], [90, 40], [88, 63], [94, 71], [96, 84], [98, 76], [99, 85]],
};

const MATH8_EMOJIS = ['🔢', '🎯', '🚀', '🌟', '🧩', '🎈', '🍀', '🐝'];

export const MATH8_WEEKLY_HK2: (SubtractionQuestion & { week: number; semester: 'hk2' })[] =
  Object.entries(MATH8_HK2_PAIRS_BY_WEEK).flatMap(([wStr, pairs]) => {
    const week = Number(wStr);
    return pairs.map(([numA, numB], idx) => {
      const result = numA - numB;
      const isTens = numA % 10 === 0 && numB % 10 === 0;
      const isOneDigit = numB < 10;
      const hint = isTens
        ? `Trừ hai số tròn chục: ${numA / 10} chục trừ ${numB / 10} chục còn mấy chục nhé!`
        : isOneDigit
        ? `Trừ hàng đơn vị (${numA % 10} - ${numB}) rồi giữ nguyên ${Math.floor(numA / 10)} chục nhé!`
        : `Trừ hàng đơn vị (${numA % 10} - ${numB % 10}), rồi trừ hàng chục (${Math.floor(numA / 10)} - ${Math.floor(numB / 10)}) nhé!`;
      return {
        id: `m8-hk2-w${week}-${idx + 1}`,
        week,
        semester: 'hk2' as const,
        numA,
        numB,
        result,
        options: makeUniqueIntOptions(result, [-10, -1, 1, 10, -2, 2], 1, 99),
        prompt: `Thực hiện phép trừ không nhớ: ${numA} - ${numB} = ?`,
        hint,
        visualEmoji: MATH8_EMOJIS[(week + idx) % MATH8_EMOJIS.length],
      };
    });
  });

// ============================================================================
// 3. MATH-9: TÌM PHÉP TÍNH ĐÚNG PV 100 (Tuần 25–35, khóa Tuần 19–24; 6 câu/tuần = 66 câu)
// ============================================================================
interface EqStorySpec {
  icon: string;
  a: number;
  b: number;
  op: '+' | '-';
  story: string;
  prompt: string;
  hint: string;
}

const MATH9_HK2_SPECS_BY_WEEK: Record<number, EqStorySpec[]> = {
  // Tuần 25: CHỈ cộng 2cs + 1cs không nhớ (Bài 29)
  25: [
    { icon: '🐤', a: 14, b: 5, op: '+', story: 'Trong sân có 14 chú gà con, lát sau có thêm 5 chú gà con chạy ra.', prompt: 'Chọn phép tính đúng để tìm tổng số gà con:', hint: 'Có thêm nghĩa là làm phép tính cộng (+).' },
    { icon: '🍎', a: 23, b: 4, op: '+', story: 'Trên bàn có 23 quả táo đỏ, mẹ đặt thêm 4 quả táo nữa.', prompt: 'Chọn phép tính đúng để tìm tổng số quả táo:', hint: 'Đặt thêm là phép tính cộng (+).' },
    { icon: '📘', a: 32, b: 6, op: '+', story: 'Tủ sách lớp 1A có 32 quyển truyện, cô xếp thêm 6 quyển truyện mới.', prompt: 'Chọn phép tính đúng để tìm tất cả số quyển truyện:', hint: 'Xếp thêm là phép tính cộng (+).' },
    { icon: '🎈', a: 41, b: 7, op: '+', story: 'Sân trường treo 41 quả bóng bay, các anh chị treo thêm 7 quả nữa.', prompt: 'Chọn phép tính đúng để tìm tổng số bóng bay:', hint: 'Treo thêm nên bé chọn phép cộng (+).' },
    { icon: '🌸', a: 53, b: 5, op: '+', story: 'Vườn hoa nở 53 bông cúc, sáng nay nở thêm 5 bông nữa.', prompt: 'Chọn phép tính đúng để tìm tổng số bông cúc:', hint: 'Nở thêm là phép cộng (+).' },
    { icon: '✏️', a: 62, b: 7, op: '+', story: 'Cửa hàng có 62 chiếc bút chì, nhập thêm 7 chiếc bút chì nữa.', prompt: 'Chọn phép tính đúng để tìm tất cả số bút chì:', hint: 'Nhập thêm là phép tính cộng (+).' },
  ],
  // Tuần 26: CHỈ cộng PV 100 không nhớ (Bài 30: 2cs + 2cs và tròn chục)
  26: [
    { icon: '🐝', a: 20, b: 30, op: '+', story: 'Tổ ong thứ nhất có 20 chú ong, tổ thứ hai có 30 chú ong.', prompt: 'Chọn phép tính đúng tìm tổng số ong cả hai tổ:', hint: 'Tìm cả hai tổ thì làm phép cộng (+).' },
    { icon: '🍓', a: 24, b: 13, op: '+', story: 'Giỏ thứ nhất đựng 24 quả dâu tây, giỏ thứ hai đựng 13 quả dâu tây.', prompt: 'Chọn phép tính đúng tìm tất cả số quả dâu tây:', hint: 'Gộp cả hai giỏ là phép cộng (+).' },
    { icon: '🦆', a: 32, b: 25, op: '+', story: 'Dưới ao có 32 con vịt trắng và 25 con vịt vàng.', prompt: 'Chọn phép tính đúng tìm tổng số con vịt:', hint: 'Tìm tổng số vịt là phép cộng (+).' },
    { icon: '🚗', a: 41, b: 26, op: '+', story: 'Bãi đỗ xe có 41 ô tô con và 26 ô tô tải.', prompt: 'Chọn phép tính đúng tìm tổng số ô tô:', hint: 'Gộp hai loại xe là phép cộng (+).' },
    { icon: '🌻', a: 52, b: 34, op: '+', story: 'Lớp 1B trồng 52 cây hoa hồng và 34 cây hoa hướng dương.', prompt: 'Chọn phép tính đúng tìm tổng số cây hoa:', hint: 'Cả hai loại hoa là phép cộng (+).' },
    { icon: '🍬', a: 63, b: 25, op: '+', story: 'Hộp xanh có 63 viên kẹo, hộp đỏ có 25 viên kẹo.', prompt: 'Chọn phép tính đúng tìm tổng số viên kẹo:', hint: 'Gộp hai hộp kẹo là phép cộng (+).' },
  ],
  // Tuần 27: Cộng PV 100 + Trừ 2cs - 1cs không nhớ (Bài 31)
  27: [
    { icon: '🐦', a: 28, b: 5, op: '-', story: 'Trên cành cây có 28 chú chim, có 5 chú chim bay đi.', prompt: 'Chọn phép tính đúng tìm số chim còn lại:', hint: 'Bay đi nghĩa là bớt đi, chọn phép trừ (-).' },
    { icon: '🍪', a: 37, b: 4, op: '-', story: 'Đĩa bánh có 37 chiếc bánh quy, các bạn ăn hết 4 chiếc.', prompt: 'Chọn phép tính đúng tìm số bánh còn lại:', hint: 'Ăn hết là bớt đi, chọn phép trừ (-).' },
    { icon: '🖍️', a: 49, b: 6, op: '-', story: 'Hộp bút màu có 49 cây, Lan cho em mượn 6 cây.', prompt: 'Chọn phép tính đúng tìm số bút màu còn lại:', hint: 'Cho mượn là bớt đi, chọn phép trừ (-).' },
    { icon: '🍊', a: 34, b: 23, op: '+', story: 'Mẹ hái 34 quả cam buổi sáng và 23 quả cam buổi chiều.', prompt: 'Chọn phép tính đúng tìm tổng số quả cam:', hint: 'Tính cả sáng và chiều là phép cộng (+).' },
    { icon: '🐠', a: 58, b: 7, op: '-', story: 'Bể cá có 58 con cá vàng, chú bán đi 7 con cá vàng.', prompt: 'Chọn phép tính đúng tìm số cá còn lại trong bể:', hint: 'Bán đi là bớt đi, chọn phép trừ (-).' },
    { icon: '🎒', a: 42, b: 35, op: '+', story: 'Kệ trên có 42 chiếc cặp sách, kệ dưới có 35 chiếc cặp sách.', prompt: 'Chọn phép tính đúng tìm tất cả số cặp sách:', hint: 'Tính cả hai kệ là phép cộng (+).' },
  ],
  // Tuần 28–35: Đầy đủ cộng và trừ 2cs không nhớ (Bài 32 trở đi)
  28: [
    { icon: '📚', a: 56, b: 24, op: '-', story: 'Thư viện có 56 quyển sách tranh, học sinh đã mượn 24 quyển.', prompt: 'Chọn phép tính đúng tìm số sách còn lại:', hint: 'Đã mượn là bớt đi, chọn phép trừ (-).' },
    { icon: '🍌', a: 47, b: 22, op: '-', story: 'Bác nông dân có 47 quả chuối, bác bán 22 quả chuối.', prompt: 'Chọn phép tính đúng tìm số chuối còn lại:', hint: 'Bán đi là bớt đi, chọn phép trừ (-).' },
    { icon: '⭐', a: 33, b: 45, op: '+', story: 'Tuần trước Minh được 33 ngôi sao, tuần này được thêm 45 ngôi sao.', prompt: 'Chọn phép tính đúng tìm tổng số ngôi sao:', hint: 'Được thêm là phép cộng (+).' },
    { icon: '🦋', a: 68, b: 35, op: '-', story: 'Vườn hoa có 68 chú bướm, sau đó 35 chú bướm bay sang vườn khác.', prompt: 'Chọn phép tính đúng tìm số bướm còn lại:', hint: 'Bay đi là phép trừ (-).' },
    { icon: '🥕', a: 52, b: 36, op: '+', story: 'Thỏ Trắng nhổ được 52 củ cà rốt, Thỏ Nâu nhổ được 36 củ cà rốt.', prompt: 'Chọn phép tính đúng tìm tổng số củ cà rốt:', hint: 'Tính cả hai bạn là phép cộng (+).' },
    { icon: '🎈', a: 79, b: 43, op: '-', story: 'Cửa hàng có 79 quả bóng bay, đã bán 43 quả bóng bay.', prompt: 'Chọn phép tính đúng tìm số bóng bay còn lại:', hint: 'Đã bán là phép trừ (-).' },
  ],
  29: [
    { icon: '🍐', a: 64, b: 23, op: '-', story: 'Thùng lê có 64 quả, cô chia cho các tổ 23 quả.', prompt: 'Chọn phép tính đúng tìm số quả lê còn lại:', hint: 'Chia bớt đi là phép trừ (-).' },
    { icon: '🧁', a: 44, b: 35, op: '+', story: 'Tiệm bánh nướng 44 chiếc bánh dâu và 35 chiếc bánh sô-cô-la.', prompt: 'Chọn phép tính đúng tìm tổng số chiếc bánh:', hint: 'Cả hai loại bánh là phép cộng (+).' },
    { icon: '🐟', a: 75, b: 31, op: '-', story: 'Bác ngư dân đánh bắt 75 con cá, bác bán 31 con ở chợ.', prompt: 'Chọn phép tính đúng tìm số cá còn lại:', hint: 'Bán bớt đi là phép trừ (-).' },
    { icon: '🌼', a: 51, b: 47, op: '+', story: 'Cô cắm 51 bông hoa mai và 47 bông hoa đào.', prompt: 'Chọn phép tính đúng tìm tổng số bông hoa:', hint: 'Gộp hai loại hoa là phép cộng (+).' },
    { icon: '✏️', a: 86, b: 42, op: '-', story: 'Kho trường có 86 chiếc bút mực, đã phát cho lớp 1A 42 chiếc.', prompt: 'Chọn phép tính đúng tìm số bút mực còn lại:', hint: 'Phát đi là phép trừ (-).' },
    { icon: '🪁', a: 36, b: 52, op: '+', story: 'Trên bãi cỏ có 36 cánh diều xanh và 52 cánh diều đỏ.', prompt: 'Chọn phép tính đúng tìm tổng số cánh diều:', hint: 'Gộp tất cả diều là phép cộng (+).' },
  ],
  30: [
    { icon: '🍉', a: 48, b: 15, op: '-', story: 'Quầy trái cây có 48 quả dưa hấu, buổi sáng bán 15 quả.', prompt: 'Chọn phép tính đúng tìm số dưa hấu còn lại:', hint: 'Bán đi là phép trừ (-).' },
    { icon: '🐥', a: 45, b: 34, op: '+', story: 'Trang trại có 45 gà mái và 34 gà trống.', prompt: 'Chọn phép tính đúng tìm tổng số con gà:', hint: 'Tính cả gà mái và gà trống là phép cộng (+).' },
    { icon: '📦', a: 89, b: 54, op: '-', story: 'Xe chở 89 thùng sữa, đã giao cho trường học 54 thùng.', prompt: 'Chọn phép tính đúng tìm số thùng sữa còn trên xe:', hint: 'Giao bớt đi là phép trừ (-).' },
    { icon: '🌺', a: 62, b: 27, op: '+', story: 'Vườn nhà bà có 62 chậu lan và 27 chậu hồng.', prompt: 'Chọn phép tính đúng tìm tổng số chậu hoa:', hint: 'Gộp hai loại chậu hoa là phép cộng (+).' },
    { icon: '🧸', a: 77, b: 35, op: '-', story: 'Cửa hàng đồ chơi có 77 gấu bông, đã bán 35 gấu bông.', prompt: 'Chọn phép tính đúng tìm số gấu bông còn lại:', hint: 'Bán đi là phép trừ (-).' },
    { icon: '🍇', a: 54, b: 44, op: '+', story: 'Chú hái 54 chùm nho xanh và 44 chùm nho tím.', prompt: 'Chọn phép tính đúng tìm tổng số chùm nho:', hint: 'Gộp hai loại nho là phép cộng (+).' },
  ],
  31: [
    { icon: '🚲', a: 66, b: 25, op: '-', story: 'Nhà xe có 66 chiếc xe đạp, buổi trưa 25 bạn lấy xe đi về.', prompt: 'Chọn phép tính đúng tìm số xe đạp còn lại:', hint: 'Lấy đi là bớt đi, chọn phép trừ (-).' },
    { icon: '📒', a: 37, b: 51, op: '+', story: 'Học kì I bé dùng 37 quyển vở, học kì II nhà có thêm 51 quyển vở.', prompt: 'Chọn phép tính đúng tìm tổng số quyển vở:', hint: 'Gộp tất cả là phép cộng (+).' },
    { icon: '🍑', a: 85, b: 43, op: '-', story: 'Rổ đào có 85 quả, bà biếu hàng xóm 43 quả.', prompt: 'Chọn phép tính đúng tìm số quả đào còn lại:', hint: 'Biếu đi là bớt đi, chọn phép trừ (-).' },
    { icon: '🎵', a: 43, b: 46, op: '+', story: 'Đội văn nghệ khối 1 có 43 bạn nam và 46 bạn nữ.', prompt: 'Chọn phép tính đúng tìm tổng số bạn trong đội:', hint: 'Cả bạn nam và bạn nữ là phép cộng (+).' },
    { icon: '🌿', a: 94, b: 52, op: '-', story: 'Vườn ươm có 94 cây xanh, đã trồng ra công viên 52 cây.', prompt: 'Chọn phép tính đúng tìm số cây còn trong vườn ươm:', hint: 'Đem đi trồng là bớt đi, chọn phép trừ (-).' },
    { icon: '🎨', a: 52, b: 37, op: '+', story: 'Phòng vẽ trưng bày 52 bức tranh sáp màu và 37 bức tranh màu nước.', prompt: 'Chọn phép tính đúng tìm tổng số bức tranh:', hint: 'Cả hai loại tranh là phép cộng (+).' },
  ],
  32: [
    { icon: '🍎', a: 78, b: 45, op: '-', story: 'Bác có 78 quả táo, bác đóng hộp mang bán 45 quả.', prompt: 'Chọn phép tính đúng tìm số quả táo còn lại:', hint: 'Mang bán là phép trừ (-).' },
    { icon: '🐝', a: 46, b: 53, op: '+', story: 'Cánh đồng hoa có 46 chú ong thợ và 53 chú ong non.', prompt: 'Chọn phép tính đúng tìm tổng số chú ong:', hint: 'Gộp tất cả ong là phép cộng (+).' },
    { icon: '🎲', a: 95, b: 61, op: '-', story: 'Hộp xếp hình có 95 khối gỗ, bé lấy 61 khối để xây tháp.', prompt: 'Chọn phép tính đúng tìm số khối gỗ còn trong hộp:', hint: 'Lấy ra khỏi hộp là phép trừ (-).' },
    { icon: '🐟', a: 38, b: 41, op: '+', story: 'Hồ nước thả 38 cá chép đỏ và 41 cá chép vàng.', prompt: 'Chọn phép tính đúng tìm tổng số cá chép:', hint: 'Tính cả hai loại cá là phép cộng (+).' },
    { icon: '🍓', a: 84, b: 53, op: '-', story: 'Vườn dâu thu được 84 hộp dâu, đã giao siêu thị 53 hộp.', prompt: 'Chọn phép tính đúng tìm số hộp dâu còn lại:', hint: 'Đã giao đi là phép trừ (-).' },
    { icon: '📘', a: 61, b: 36, op: '+', story: 'Giá sách bên trái có 61 quyển, giá sách bên phải có 36 quyển.', prompt: 'Chọn phép tính đúng tìm tổng số quyển sách:', hint: 'Cả hai giá sách là phép cộng (+).' },
  ],
  33: [
    { icon: '🌻', a: 87, b: 46, op: '-', story: 'Cửa hàng hoa có 87 bông hướng dương, đã bán 46 bông.', prompt: 'Chọn phép tính đúng tìm số hoa còn lại:', hint: 'Đã bán là phép trừ (-).' },
    { icon: '🚗', a: 53, b: 45, op: '+', story: 'Tầng một để 53 xe ô tô, tầng hai để 45 xe ô tô.', prompt: 'Chọn phép tính đúng tìm tổng số xe ô tô:', hint: 'Gộp cả hai tầng là phép cộng (+).' },
    { icon: '🍊', a: 96, b: 54, op: '-', story: 'Vườn cam hái được 96 quả, cô đóng túi 54 quả.', prompt: 'Chọn phép tính đúng tìm số cam chưa đóng túi:', hint: 'Lấy tổng trừ số đã đóng túi (-).' },
    { icon: '🎈', a: 44, b: 54, op: '+', story: 'Lớp 1C thổi 44 quả bóng vàng và 54 quả bóng xanh.', prompt: 'Chọn phép tính đúng tìm tổng số bóng bay:', hint: 'Tính cả hai màu bóng là phép cộng (+).' },
    { icon: '🐤', a: 76, b: 34, op: '-', story: 'Đàn vịt có 76 con trên bờ, có 34 con xuống ao bơi.', prompt: 'Chọn phép tính đúng tìm số vịt còn trên bờ:', hint: 'Xuống ao bơi là rời khỏi bờ, chọn phép trừ (-).' },
    { icon: '🍪', a: 64, b: 35, op: '+', story: 'Hộp lớn có 64 chiếc bánh, hộp nhỏ có 35 chiếc bánh.', prompt: 'Chọn phép tính đúng tìm tổng số chiếc bánh:', hint: 'Cả hai hộp là phép cộng (+).' },
  ],
  34: [
    { icon: '✏️', a: 97, b: 62, op: '-', story: 'Hiệu sách có 97 chiếc thước kẻ, đã bán 62 chiếc.', prompt: 'Chọn phép tính đúng tìm số thước kẻ còn lại:', hint: 'Đã bán là phép trừ (-).' },
    { icon: '🌸', a: 35, b: 64, op: '+', story: 'Công viên trồng 35 cây phượng và 64 cây bằng lăng.', prompt: 'Chọn phép tính đúng tìm tổng số cây:', hint: 'Tính cả hai loại cây là phép cộng (+).' },
    { icon: '🍌', a: 88, b: 55, op: '-', story: 'Rổ chuối có 88 quả, đã chia cho các lớp bán trú 55 quả.', prompt: 'Chọn phép tính đúng tìm số chuối còn lại:', hint: 'Chia bớt đi là phép trừ (-).' },
    { icon: '⭐', a: 42, b: 56, op: '+', story: 'Tổ 1 góp 42 quyển vở, tổ 2 góp 56 quyển vở tặng bạn vùng cao.', prompt: 'Chọn phép tính đúng tìm tổng số quyển vở hai tổ góp:', hint: 'Tính cả hai tổ là phép cộng (+).' },
    { icon: '🦋', a: 93, b: 71, op: '-', story: 'Khu sinh thái có 93 chú chim, có 71 chú bay lên trời.', prompt: 'Chọn phép tính đúng tìm số chim còn đậu trên cành:', hint: 'Bay đi là phép trừ (-).' },
    { icon: '🧁', a: 56, b: 43, op: '+', story: 'Sáng tiệm làm 56 chiếc bánh mì, chiều làm thêm 43 chiếc.', prompt: 'Chọn phép tính đúng tìm tổng số bánh mì làm được:', hint: 'Làm thêm là phép cộng (+).' },
  ],
  35: [
    { icon: '📚', a: 99, b: 65, op: '-', story: 'Tủ sách khối 1 có 99 quyển truyện, các bạn đang mượn 65 quyển.', prompt: 'Chọn phép tính đúng tìm số truyện còn trên tủ:', hint: 'Đang mượn là bớt đi, chọn phép trừ (-).' },
    { icon: '🎉', a: 48, b: 51, op: '+', story: 'Lễ tổng kết có 48 bạn lớp 1A và 51 bạn lớp 1B tham dự.', prompt: 'Chọn phép tính đúng tìm tổng số bạn tham dự:', hint: 'Cả hai lớp là phép cộng (+).' },
    { icon: '🍉', a: 98, b: 74, op: '-', story: 'Xe hàng chở 98 quả dưa hấu, đã giao 74 quả.', prompt: 'Chọn phép tính đúng tìm số dưa hấu còn lại:', hint: 'Giao bớt đi là phép trừ (-).' },
    { icon: '🌟', a: 55, b: 44, op: '+', story: 'Học kì I An đạt 55 sao, học kì II An đạt thêm 44 sao.', prompt: 'Chọn phép tính đúng tìm tổng số sao cả năm của An:', hint: 'Cả hai học kì là phép cộng (+).' },
    { icon: '🎒', a: 86, b: 54, op: '-', story: 'Cửa hàng có 86 ba lô học sinh, đã bán 54 chiếc.', prompt: 'Chọn phép tính đúng tìm số ba lô còn lại:', hint: 'Đã bán là phép trừ (-).' },
    { icon: '🌺', a: 60, b: 40, op: '+', story: 'Sân trường đặt 60 chậu hoa cúc và 40 chậu hoa đồng tiền.', prompt: 'Chọn phép tính đúng tìm tổng số chậu hoa:', hint: 'Gộp hai loại chậu hoa là phép cộng (+).' },
  ],
};

function buildEquationOptions(a: number, b: number, op: '+' | '-'): { correct: string; options: string[] } {
  const res = op === '+' ? a + b : a - b;
  const correct = `${a} ${op} ${b} = ${res}`;
  const set = new Set<string>([correct]);
  const otherOp = op === '+' ? '-' : '+';
  const otherRes = otherOp === '+' ? a + b : a - b;
  if (otherRes >= 0 && otherRes <= 100) {
    set.add(`${a} ${otherOp} ${b} = ${otherRes}`);
  }
  const wrong1 = res + (res + 10 <= 100 ? 10 : -10);
  set.add(`${a} ${op} ${b} = ${wrong1}`);
  const wrong2 = res + (res >= 2 ? -1 : 1);
  set.add(`${a} ${op} ${b} = ${wrong2}`);
  let extra = 2;
  while (set.size < 4) {
    const candidate = `${a} ${op} ${b} = ${Math.max(0, Math.min(100, res + extra))}`;
    set.add(candidate);
    extra++;
  }
  return { correct, options: Array.from(set).slice(0, 4) };
}

export const MATH9_WEEKLY_HK2: (EquationChoiceQuestion & { week: number; semester: 'hk2' })[] =
  Object.entries(MATH9_HK2_SPECS_BY_WEEK).flatMap(([wStr, specs]) => {
    const week = Number(wStr);
    return specs.map((item, idx) => {
      const { correct, options } = buildEquationOptions(item.a, item.b, item.op);
      return {
        id: `m9-hk2-w${week}-${idx + 1}`,
        week,
        semester: 'hk2' as const,
        story: item.story,
        icon: item.icon,
        correctEquation: correct,
        options,
        prompt: item.prompt,
        hint: item.hint,
      };
    });
  });

// ============================================================================
// 4. MATH-11: GIẢI TOÁN QUA TRANH PV 100 (Tuần 25–35, khóa Tuần 19–24; 6 câu/tuần = 66 câu)
// ============================================================================
interface PictureWordSpec {
  emoji: string;
  a: number;
  b: number;
  op: '+' | '-';
  story: string;
  question: string;
  hint: string;
}

const MATH11_HK2_SPECS_BY_WEEK: Record<number, PictureWordSpec[]> = {
  // Tuần 25: CHỈ cộng 2cs + 1cs không nhớ (Bài 29)
  25: [
    { emoji: '🐝', a: 13, b: 6, op: '+', story: 'Trong vườn có 13 chú ong đang hút mật, lát sau có thêm 6 chú ong bay đến.', question: 'Hỏi trong vườn có tất cả bao nhiêu chú ong?', hint: 'Bé lấy 13 cộng thêm 6 nhé!' },
    { emoji: '🐟', a: 22, b: 5, op: '+', story: 'Bể cá có 22 chú cá bảy màu, bố thả thêm 5 chú cá nữa.', question: 'Hỏi trong bể có tất cả bao nhiêu chú cá?', hint: 'Cộng 22 với 5 bằng cách cộng hàng đơn vị trước nhé!' },
    { emoji: '🌻', a: 31, b: 7, op: '+', story: 'Luống hoa nở 31 bông hướng dương, hôm nay nở thêm 7 bông nữa.', question: 'Hỏi luống hoa có tất cả bao nhiêu bông hướng dương?', hint: 'Lấy 31 cộng thêm 7 nhé!' },
    { emoji: '📘', a: 45, b: 4, op: '+', story: 'Trên bàn có 45 quyển vở, cô đặt thêm 4 quyển vở nữa.', question: 'Hỏi trên bàn có tất cả bao nhiêu quyển vở?', hint: 'Cộng hàng đơn vị 5 + 4 rồi giữ nguyên 4 chục.' },
    { emoji: '🍓', a: 54, b: 5, op: '+', story: 'Giỏ có 54 quả dâu tây, Mai hái thêm 5 quả bỏ vào giỏ.', question: 'Hỏi trong giỏ có tất cả bao nhiêu quả dâu tây?', hint: 'Lấy 54 cộng thêm 5 nhé!' },
    { emoji: '🎈', a: 72, b: 6, op: '+', story: 'Bạn Nam có 72 viên bi, anh tặng thêm cho Nam 6 viên bi nữa.', question: 'Hỏi Nam có tất cả bao nhiêu viên bi?', hint: 'Lấy 72 cộng thêm 6 nhé!' },
  ],
  // Tuần 26: CHỈ cộng PV 100 không nhớ (Bài 30)
  26: [
    { emoji: '🦆', a: 23, b: 14, op: '+', story: 'Đàn vịt dưới ao có 23 con, trên bờ có 14 con.', question: 'Hỏi đàn vịt có tất cả bao nhiêu con?', hint: 'Lấy 23 cộng với 14 (cộng đơn vị rồi cộng chục).' },
    { emoji: '🍎', a: 31, b: 26, op: '+', story: 'Rổ đỏ có 31 quả táo, rổ xanh có 26 quả táo.', question: 'Hỏi cả hai rổ có tất cả bao nhiêu quả táo?', hint: 'Lấy 31 cộng với 26 nhé!' },
    { emoji: '🚗', a: 42, b: 35, op: '+', story: 'Hàng trên xếp 42 xe mô hình, hàng dưới xếp 35 xe mô hình.', question: 'Hỏi có tất cả bao nhiêu xe mô hình?', hint: 'Lấy 42 cộng với 35 nhé!' },
    { emoji: '🌸', a: 50, b: 30, op: '+', story: 'Lớp 1A gấp được 50 bông hoa giấy, lớp 1B gấp được 30 bông hoa giấy.', question: 'Hỏi cả hai lớp gấp được bao nhiêu bông hoa giấy?', hint: '5 chục cộng 3 chục bằng mấy chục nhé!' },
    { emoji: '✏️', a: 54, b: 25, op: '+', story: 'Cửa hàng bán sáng được 54 chiếc bút, chiều bán được 25 chiếc bút.', question: 'Hỏi cả ngày cửa hàng bán được bao nhiêu chiếc bút?', hint: 'Lấy 54 cộng với 25 nhé!' },
    { emoji: '🍪', a: 62, b: 34, op: '+', story: 'Hộp thứ nhất có 62 chiếc bánh, hộp thứ hai có 34 chiếc bánh.', question: 'Hỏi cả hai hộp có tất cả bao nhiêu chiếc bánh?', hint: 'Lấy 62 cộng với 34 nhé!' },
  ],
  // Tuần 27: Cộng PV 100 + Trừ 2cs - 1cs không nhớ (Bài 31)
  27: [
    { emoji: '🐦', a: 27, b: 5, op: '-', story: 'Trên dây điện có 27 chú chim sẻ, có 5 chú bay đi tìm mồi.', question: 'Hỏi còn lại bao nhiêu chú chim sẻ?', hint: 'Lấy 27 trừ đi 5 nhé!' },
    { emoji: '🍬', a: 39, b: 6, op: '-', story: 'Lọ kẹo có 39 viên, bé chia cho các em 6 viên.', question: 'Hỏi trong lọ còn lại bao nhiêu viên kẹo?', hint: 'Trừ hàng đơn vị 9 - 6 rồi giữ nguyên 3 chục.' },
    { emoji: '🍌', a: 48, b: 7, op: '-', story: 'Quầy hàng có 48 quả chuối chín, cô đã bán 7 quả.', question: 'Hỏi quầy hàng còn lại bao nhiêu quả chuối?', hint: 'Lấy 48 trừ đi 7 nhé!' },
    { emoji: '🦋', a: 35, b: 24, op: '+', story: 'Buổi sáng vườn có 35 chú bướm, buổi trưa có thêm 24 chú bướm bay đến.', question: 'Hỏi trong vườn có tất cả bao nhiêu chú bướm?', hint: 'Lấy 35 cộng với 24 nhé!' },
    { emoji: '🖍️', a: 66, b: 4, op: '-', story: 'Hộp bút sáp có 66 chiếc, lớp đã phát cho các bạn 4 chiếc.', question: 'Hỏi trong hộp còn lại bao nhiêu chiếc bút sáp?', hint: 'Lấy 66 trừ đi 4 nhé!' },
    { emoji: '⭐', a: 53, b: 34, op: '+', story: 'Bạn Hoa cắt được 53 ngôi sao, bạn Lan cắt được 34 ngôi sao.', question: 'Hỏi cả hai bạn cắt được tất cả bao nhiêu ngôi sao?', hint: 'Lấy 53 cộng với 34 nhé!' },
  ],
  // Tuần 28–35: Đầy đủ cộng và trừ PV 100 không nhớ (Bài 32+)
  28: [
    { emoji: '🍊', a: 48, b: 23, op: '-', story: 'Sọt cam có 48 quả, mẹ lấy ra 23 quả để ép nước.', question: 'Hỏi trong sọt còn lại bao nhiêu quả cam?', hint: 'Lấy 48 trừ 23 (trừ đơn vị rồi trừ chục).' },
    { emoji: '📚', a: 57, b: 34, op: '-', story: 'Giá sách có 57 quyển truyện, các bạn đã mượn 34 quyển.', question: 'Hỏi trên giá còn lại bao nhiêu quyển truyện?', hint: 'Lấy 57 trừ đi 34 nhé!' },
    { emoji: '🥕', a: 43, b: 26, op: '+', story: 'Luống thứ nhất thu hoạch 43 củ cà rốt, luống thứ hai thu hoạch 26 củ.', question: 'Hỏi cả hai luống thu hoạch được bao nhiêu củ cà rốt?', hint: 'Lấy 43 cộng với 26 nhé!' },
    { emoji: '🎈', a: 69, b: 25, op: '-', story: 'Bác có 69 quả bóng bay, bác đã bán 25 quả.', question: 'Hỏi bác còn lại bao nhiêu quả bóng bay?', hint: 'Lấy 69 trừ đi 25 nhé!' },
    { emoji: '🐥', a: 52, b: 45, op: '+', story: 'Chuồng A có 52 gà con, chuồng B có 45 gà con.', question: 'Hỏi cả hai chuồng có tất cả bao nhiêu gà con?', hint: 'Lấy 52 cộng với 45 nhé!' },
    { emoji: '🧁', a: 78, b: 42, op: '-', story: 'Tiệm bánh làm 78 chiếc bánh ngọt, sáng đã bán 42 chiếc.', question: 'Hỏi tiệm còn lại bao nhiêu chiếc bánh ngọt?', hint: 'Lấy 78 trừ đi 42 nhé!' },
  ],
  29: [
    { emoji: '🍉', a: 65, b: 32, op: '-', story: 'Ruộng dưa thu hoạch 65 quả, đã chở về nhà 32 quả.', question: 'Hỏi ngoài ruộng còn lại bao nhiêu quả dưa?', hint: 'Lấy 65 trừ đi 32 nhé!' },
    { emoji: '🌼', a: 44, b: 33, op: '+', story: 'Lớp 1C trồng 44 cây hoa cúc và 33 cây hoa mười giờ.', question: 'Hỏi lớp 1C trồng tất cả bao nhiêu cây hoa?', hint: 'Lấy 44 cộng với 33 nhé!' },
    { emoji: '🐠', a: 79, b: 46, op: '-', story: 'Hồ nuôi 79 chú cá cảnh, chú vớt sang hồ mới 46 chú.', question: 'Hỏi hồ cũ còn lại bao nhiêu chú cá cảnh?', hint: 'Lấy 79 trừ đi 46 nhé!' },
    { emoji: '🪁', a: 51, b: 38, op: '+', story: 'Cửa hàng có 51 cánh diều giấy và 38 cánh diều vải.', question: 'Hỏi cửa hàng có tất cả bao nhiêu cánh diều?', hint: 'Lấy 51 cộng với 38 nhé!' },
    { emoji: '📒', a: 86, b: 53, op: '-', story: 'Thùng vở có 86 quyển, trường đã thưởng học sinh giỏi 53 quyển.', question: 'Hỏi trong thùng còn lại bao nhiêu quyển vở?', hint: 'Lấy 86 trừ đi 53 nhé!' },
    { emoji: '🍇', a: 63, b: 26, op: '+', story: 'Sáng cô hái 63 chùm nho, chiều cô hái thêm 26 chùm nho.', question: 'Hỏi cả ngày cô hái được bao nhiêu chùm nho?', hint: 'Lấy 63 cộng với 26 nhé!' },
  ],
  30: [
    { emoji: '🍐', a: 58, b: 24, op: '-', story: 'Thùng có 58 quả lê, đã bán hết 24 quả.', question: 'Hỏi trong thùng còn lại bao nhiêu quả lê?', hint: 'Lấy 58 trừ đi 24 nhé!' },
    { emoji: '🧸', a: 36, b: 52, op: '+', story: 'Kệ trên có 36 chú gấu bông, kệ dưới có 52 chú gấu bông.', question: 'Hỏi có tất cả bao nhiêu chú gấu bông?', hint: 'Lấy 36 cộng với 52 nhé!' },
    { emoji: '🚲', a: 74, b: 31, op: '-', story: 'Bãi xe có 74 xe đạp, có 31 xe đã rời bãi.', question: 'Hỏi trong bãi còn lại bao nhiêu xe đạp?', hint: 'Lấy 74 trừ đi 31 nhé!' },
    { emoji: '🌺', a: 47, b: 42, op: '+', story: 'Chị cắm 47 bông hoa hồng đỏ và 42 bông hoa hồng trắng.', question: 'Hỏi chị cắm tất cả bao nhiêu bông hoa hồng?', hint: 'Lấy 47 cộng với 42 nhé!' },
    { emoji: '📦', a: 87, b: 45, op: '-', story: 'Kho có 87 hộp sữa, đã chuyển ra siêu thị 45 hộp.', question: 'Hỏi trong kho còn lại bao nhiêu hộp sữa?', hint: 'Lấy 87 trừ đi 45 nhé!' },
    { emoji: '🍓', a: 62, b: 37, op: '+', story: 'Bác có 62 khay dâu chín và 37 khay dâu mới hái.', question: 'Hỏi bác có tất cả bao nhiêu khay dâu?', hint: 'Lấy 62 cộng với 37 nhé!' },
  ],
  31: [
    { emoji: '🍎', a: 67, b: 35, op: '-', story: 'Giỏ có 67 quả táo, cả nhà đã ăn 35 quả trong tuần.', question: 'Hỏi còn lại bao nhiêu quả táo?', hint: 'Lấy 67 trừ đi 35 nhé!' },
    { emoji: '🎨', a: 45, b: 53, op: '+', story: 'Khối 1 vẽ 45 bức tranh phong cảnh và 53 bức tranh con vật.', question: 'Hỏi khối 1 vẽ tất cả bao nhiêu bức tranh?', hint: 'Lấy 45 cộng với 53 nhé!' },
    { emoji: '🌿', a: 88, b: 52, op: '-', story: 'Vườn ươm có 88 cây giống, đã đem trồng 52 cây.', question: 'Hỏi còn lại bao nhiêu cây giống?', hint: 'Lấy 88 trừ đi 52 nhé!' },
    { emoji: '✏️', a: 54, b: 44, op: '+', story: 'Hộp lớn có 54 chiếc bút màu, hộp vừa có 44 chiếc bút màu.', question: 'Hỏi cả hai hộp có bao nhiêu chiếc bút màu?', hint: 'Lấy 54 cộng với 44 nhé!' },
    { emoji: '🐦', a: 95, b: 62, op: '-', story: 'Đàn chim có 95 con, có 62 con bay đi kiếm ăn.', question: 'Hỏi còn lại bao nhiêu con chim ở tổ?', hint: 'Lấy 95 trừ đi 62 nhé!' },
    { emoji: '🍪', a: 34, b: 65, op: '+', story: 'Buổi sáng tiệm bán 34 hộp bánh, buổi chiều bán 65 hộp bánh.', question: 'Hỏi cả ngày tiệm bán được bao nhiêu hộp bánh?', hint: 'Lấy 34 cộng với 65 nhé!' },
  ],
  32: [
    { emoji: '🎲', a: 76, b: 43, op: '-', story: 'Bé có 76 miếng ghép gỗ, bé dùng 43 miếng để ghép ngôi nhà.', question: 'Hỏi bé còn dư bao nhiêu miếng ghép gỗ?', hint: 'Lấy 76 trừ đi 43 nhé!' },
    { emoji: '🌻', a: 42, b: 57, op: '+', story: 'Vườn trước có 42 bông hoa, vườn sau có 57 bông hoa.', question: 'Hỏi cả hai vườn có tất cả bao nhiêu bông hoa?', hint: 'Lấy 42 cộng với 57 nhé!' },
    { emoji: '🍑', a: 89, b: 56, op: '-', story: 'Bác có 89 quả đào, bác bán hết 56 quả ở phiên chợ sáng.', question: 'Hỏi bác còn lại bao nhiêu quả đào?', hint: 'Lấy 89 trừ đi 56 nhé!' },
    { emoji: '📘', a: 61, b: 38, op: '+', story: 'Thư viện có 61 truyện cổ tích và 38 truyện tranh khoa học.', question: 'Hỏi thư viện có tất cả bao nhiêu quyển truyện?', hint: 'Lấy 61 cộng với 38 nhé!' },
    { emoji: '🐟', a: 94, b: 61, op: '-', story: 'Bể lớn có 94 chú cá vàng, người ta vớt ra 61 chú.', question: 'Hỏi trong bể còn lại bao nhiêu chú cá vàng?', hint: 'Lấy 94 trừ đi 61 nhé!' },
    { emoji: '🎈', a: 50, b: 48, op: '+', story: 'Cô chuẩn bị 50 quả bóng đỏ và 48 quả bóng vàng.', question: 'Hỏi cô chuẩn bị tất cả bao nhiêu quả bóng?', hint: 'Lấy 50 cộng với 48 nhé!' },
  ],
  33: [
    { emoji: '🍊', a: 85, b: 42, op: '-', story: 'Cây cam có 85 quả chín, bố hái xuống 42 quả.', question: 'Hỏi trên cây còn lại bao nhiêu quả cam?', hint: 'Lấy 85 trừ đi 42 nhé!' },
    { emoji: '🐝', a: 56, b: 42, op: '+', story: 'Đàn ong thứ nhất có 56 con, đàn ong thứ hai có 42 con.', question: 'Hỏi cả hai đàn ong có bao nhiêu con?', hint: 'Lấy 56 cộng với 42 nhé!' },
    { emoji: '🎒', a: 97, b: 54, op: '-', story: 'Kho có 97 chiếc ba lô, đã giao cho các cửa hàng 54 chiếc.', question: 'Hỏi trong kho còn lại bao nhiêu chiếc ba lô?', hint: 'Lấy 97 trừ đi 54 nhé!' },
    { emoji: '⭐', a: 43, b: 56, op: '+', story: 'Tổ 1 đạt 43 điểm tốt, tổ 2 đạt 56 điểm tốt.', question: 'Hỏi cả hai tổ đạt tất cả bao nhiêu điểm tốt?', hint: 'Lấy 43 cộng với 56 nhé!' },
    { emoji: '🦆', a: 78, b: 35, op: '-', story: 'Đàn vịt có 78 con, có 35 con đã vào chuồng ngủ.', question: 'Hỏi ngoài sân còn bao nhiêu con vịt?', hint: 'Lấy 78 trừ đi 35 nhé!' },
    { emoji: '🧁', a: 63, b: 36, op: '+', story: 'Lớp 1A chuẩn bị 63 chiếc bánh, lớp 1B chuẩn bị 36 chiếc bánh.', question: 'Hỏi hai lớp chuẩn bị tất cả bao nhiêu chiếc bánh?', hint: 'Lấy 63 cộng với 36 nhé!' },
  ],
  34: [
    { emoji: '📚', a: 96, b: 63, op: '-', story: 'Lớp 1 góp được 96 quyển sách, đã đóng thùng gửi đi 63 quyển.', question: 'Hỏi còn lại bao nhiêu quyển sách chưa đóng thùng?', hint: 'Lấy 96 trừ đi 63 nhé!' },
    { emoji: '🌸', a: 37, b: 62, op: '+', story: 'Công viên có 37 cây đào và 62 cây mai.', question: 'Hỏi công viên có tất cả bao nhiêu cây hoa?', hint: 'Lấy 37 cộng với 62 nhé!' },
    { emoji: '🍌', a: 87, b: 54, op: '-', story: 'Cửa hàng nhập 87 nải chuối, đã bán 54 nải.', question: 'Hỏi cửa hàng còn lại bao nhiêu nải chuối?', hint: 'Lấy 87 trừ đi 54 nhé!' },
    { emoji: '🚗', a: 46, b: 52, op: '+', story: 'Bãi A có 46 chiếc ô tô, bãi B có 52 chiếc ô tô.', question: 'Hỏi cả hai bãi có tất cả bao nhiêu chiếc ô tô?', hint: 'Lấy 46 cộng với 52 nhé!' },
    { emoji: '🦋', a: 98, b: 73, op: '-', story: 'Nhà kính có 98 chú bướm, mở cửa có 73 chú bay ra vườn.', question: 'Hỏi trong nhà kính còn lại bao nhiêu chú bướm?', hint: 'Lấy 98 trừ đi 73 nhé!' },
    { emoji: '✏️', a: 52, b: 47, op: '+', story: 'Cô có 52 chiếc bút chì gỗ và 47 chiếc bút chì màu.', question: 'Hỏi cô có tất cả bao nhiêu chiếc bút chì?', hint: 'Lấy 52 cộng với 47 nhé!' },
  ],
  35: [
    { emoji: '🎉', a: 99, b: 75, op: '-', story: 'Hội trường xếp 99 chiếc ghế, các bạn học sinh đã ngồi 75 chiếc.', question: 'Hỏi còn bao nhiêu chiếc ghế trống?', hint: 'Lấy 99 trừ đi 75 nhé!' },
    { emoji: '🌟', a: 49, b: 50, op: '+', story: 'Kì thi vui có 49 bạn lớp 1A và 50 bạn lớp 1B tham gia.', question: 'Hỏi có tất cả bao nhiêu bạn tham gia?', hint: 'Lấy 49 cộng với 50 nhé!' },
    { emoji: '🍉', a: 95, b: 64, op: '-', story: 'Siêu thị có 95 quả dưa hấu, cuối tuần đã bán 64 quả.', question: 'Hỏi siêu thị còn lại bao nhiêu quả dưa hấu?', hint: 'Lấy 95 trừ đi 64 nhé!' },
    { emoji: '🌺', a: 30, b: 70, op: '+', story: 'Sân trường trang trí 30 chậu cúc vàng và 70 chậu cúc trắng.', question: 'Hỏi sân trường có tất cả bao nhiêu chậu hoa cúc?', hint: '3 chục cộng 7 chục bằng 10 chục (100)!' },
    { emoji: '🍪', a: 89, b: 67, op: '-', story: 'Cô chuẩn bị 89 phần quà liên hoan, đã trao 67 phần quà.', question: 'Hỏi cô còn lại bao nhiêu phần quà?', hint: 'Lấy 89 trừ đi 67 nhé!' },
    { emoji: '📘', a: 54, b: 45, op: '+', story: 'Tủ sách có 54 quyển Toán vui và 45 quyển Tiếng Việt vui.', question: 'Hỏi tủ sách có tất cả bao nhiêu quyển sách?', hint: 'Lấy 54 cộng với 45 nhé!' },
  ],
};

export const MATH11_WEEKLY_HK2: (PictureWordMathQuestion & { week: number; semester: 'hk2' })[] =
  Object.entries(MATH11_HK2_SPECS_BY_WEEK).flatMap(([wStr, specs]) => {
    const week = Number(wStr);
    return specs.map((item, idx) => {
      const correctAnswer = item.op === '+' ? item.a + item.b : item.a - item.b;
      return {
        id: `m11-hk2-w${week}-${idx + 1}`,
        week,
        semester: 'hk2' as const,
        imageEmoji: item.emoji,
        story: item.story,
        question: item.question,
        correctAnswer,
        options: makeUniqueIntOptions(correctAnswer, [-10, -1, 1, 10, -2, 2], 1, 100),
        prompt: 'Bé hãy đọc bài toán tranh và chọn đáp số đúng:',
        hint: item.hint,
      };
    });
  });

// ============================================================================
// 5. MATH-12: CHINH PHỤC THỬ THÁCH TOÁN HK2 (Tuần 19–35: 17 tuần × 6 câu = 102 câu)
// ============================================================================
interface ChallengeSpec {
  prompt: string;
  ans: number;
  hint: string;
  min?: number;
  max?: number;
}

const MATH12_HK2_SPECS_BY_WEEK: Record<number, ChallengeSpec[]> = {
  // Tuần 19: Số có hai chữ số 11..70 (Bài 21 T1–3)
  19: [
    { prompt: 'Số gồm 2 chục và 7 đơn vị là số nào?', ans: 27, hint: 'Viết 2 ở hàng chục, 7 ở hàng đơn vị.' },
    { prompt: 'Số 45 có chữ số hàng chục là mấy?', ans: 4, hint: 'Số 45 gồm 4 chục và 5 đơn vị.', min: 0, max: 9 },
    { prompt: 'Số 63 có chữ số hàng đơn vị là mấy?', ans: 3, hint: 'Chữ số đứng sau là hàng đơn vị.', min: 0, max: 9 },
    { prompt: 'Một bó có 10 que tính. Có 5 bó que tính và 2 que lẻ thì có tất cả bao nhiêu que tính?', ans: 52, hint: '5 chục và 2 đơn vị ghép thành số mấy?' },
    { prompt: 'Số liền sau của số 39 là số nào?', ans: 40, hint: 'Đếm thêm 1 sau số 39 nhé!' },
    { prompt: 'Có 6 khay bánh, mỗi khay 10 chiếc. Có tất cả bao nhiêu chiếc bánh?', ans: 60, hint: '6 chục chiếc bánh là bao nhiêu?' },
  ],
  // Tuần 20: Số đến 100 & So sánh 2 số có 2 chữ số (Bài 21 T4–5, Bài 22 T1)
  20: [
    { prompt: 'Số gồm 8 chục và 9 đơn vị là số nào?', ans: 89, hint: '8 ở hàng chục, 9 ở hàng đơn vị.' },
    { prompt: 'Trong hai số 74 và 47, số lớn hơn là số nào?', ans: 74, hint: 'So sánh hàng chục: 7 chục lớn hơn 4 chục.' },
    { prompt: 'Trong hai số 82 và 89, số bé hơn là số nào?', ans: 82, hint: 'Cùng 8 chục nên so sánh hàng đơn vị: 2 bé hơn 9.' },
    { prompt: 'Số gồm 10 chục viết là số nào?', ans: 100, hint: 'Mười chục bằng một trăm.' },
    { prompt: 'Trong các số 65, 91, 78, số lớn nhất là số nào?', ans: 91, hint: 'Tìm số có chữ số hàng chục lớn nhất.' },
    { prompt: 'Trong các số 83, 72, 95, số bé nhất là số nào?', ans: 72, hint: 'Tìm số có chữ số hàng chục bé nhất.' },
  ],
  // Tuần 21: So sánh, sắp xếp & Bảng số 1–100 (Bài 22 T2–3, Bài 23 T1)
  21: [
    { prompt: 'Số lớn nhất trong dãy số 46, 81, 64, 79 là số nào?', ans: 81, hint: 'So sánh chữ số hàng chục: 4, 8, 6, 7.' },
    { prompt: 'Số bé nhất trong dãy số 58, 39, 72, 41 là số nào?', ans: 39, hint: 'So sánh chữ số hàng chục: 5, 3, 7, 4.' },
    { prompt: 'Số tròn chục lớn nhất có hai chữ số là số nào?', ans: 90, hint: 'Đếm các số tròn chục đến trước 100: 10, 20, ..., 90.' },
    { prompt: 'Số liền trước của số 70 trong bảng số 1–100 là số nào?', ans: 69, hint: 'Đếm lùi 1 từ 70.' },
    { prompt: 'Số nào vừa lớn hơn 54 vừa bé hơn 56?', ans: 55, hint: 'Số đứng ngay giữa 54 và 56 là số mấy?' },
    { prompt: 'Số có hai chữ số giống nhau lớn hơn 70 và bé hơn 80 là số nào?', ans: 77, hint: 'Hàng chục là 7 và hàng đơn vị giống hàng chục.' },
  ],
  // Tuần 22: Bảng số 1–100 & Luyện tập chung (Bài 23 T2, Bài 24)
  22: [
    { prompt: 'Từ 10 đến 100 có bao nhiêu số tròn chục (kể cả 10 và 100)?', ans: 10, hint: 'Đếm: 10, 20, 30, 40, 50, 60, 70, 80, 90, 100.', min: 5, max: 15 },
    { prompt: 'Số liền sau của số 89 là số nào?', ans: 90, hint: '89 thêm 1 đơn vị là số tròn chục nào?' },
    { prompt: 'Số lớn nhất có hai chữ số khác nhau trong nhóm 66, 85, 88, 79 là số nào?', ans: 85, hint: 'Chọn số có hai chữ số khác nhau và có giá trị lớn nhất.' },
    { prompt: 'Chữ số 5 trong số 59 đứng ở hàng chục, có giá trị là bao nhiêu đơn vị?', ans: 50, hint: '5 chục bằng 50 đơn vị.' },
    { prompt: 'Trong bảng số 1–100, số đứng ngay giữa 98 và 100 là số nào?', ans: 99, hint: 'Số lớn nhất có hai chữ số là 99.' },
    { prompt: 'Số bé nhất có hai chữ số giống nhau là số nào?', ans: 11, hint: 'Hai chữ số giống nhau bắt đầu từ 1 chục và 1 đơn vị.' },
  ],
  // Tuần 23: Dài hơn, ngắn hơn & Đơn vị đo tự chọn (Bài 25, Bài 26 T1 — CHƯA học cm!)
  23: [
    { prompt: 'Bàn học của Lan dài 6 gang tay, bàn học của Minh dài 8 gang tay. Hỏi bàn của Minh dài hơn bàn của Lan mấy gang tay?', ans: 2, hint: 'Lấy 8 trừ 6 nhé!', min: 1, max: 10 },
    { prompt: 'Sợi dây đỏ dài 5 sải tay, sợi dây xanh dài 4 sải tay. Tổng độ dài hai sợi dây là mấy sải tay?', ans: 9, hint: 'Cộng 5 và 4 sải tay.', min: 1, max: 15 },
    { prompt: 'Bục giảng dài 9 bước chân, bồn hoa dài 6 bước chân. Bục giảng dài hơn bồn hoa mấy bước chân?', ans: 3, hint: 'Lấy 9 trừ 6 bước chân.', min: 1, max: 10 },
    { prompt: 'Quyển sách dài 3 cái kẹp giấy, hộp bút dài 5 cái kẹp giấy. Cả hai đồ vật đặt nối tiếp dài mấy cái kẹp giấy?', ans: 8, hint: 'Cộng 3 và 5 cái kẹp giấy.', min: 1, max: 15 },
    { prompt: 'Chiếc khăn dài 7 gang tay, ngắn hơn chiếc bàn 3 gang tay. Chiếc bàn dài mấy gang tay?', ans: 10, hint: 'Chiếc bàn dài hơn chiếc khăn nên lấy 7 cộng 3.', min: 1, max: 15 },
    { prompt: 'Số tròn chục đứng giữa 40 và 60 là số nào?', ans: 50, hint: 'Giữa 4 chục và 6 chục là mấy chục?' },
  ],
  // Tuần 24: Xăng-ti-mét (cm) & Thực hành đo độ dài (Bài 26 T2, Bài 27 — chưa cộng trừ 2cs!)
  24: [
    { prompt: 'Chiếc bút chì đặt từ vạch 0 đến vạch 9 trên thước kẻ. Chiếc bút chì dài mấy xăng-ti-mét (cm)?', ans: 9, hint: 'Đọc đúng số tại đầu kia của bút chì.', min: 1, max: 15 },
    { prompt: 'Đoạn thẳng AB dài 4 cm, đoạn thẳng BC dài 5 cm. Đoạn thẳng AC dài mấy cm?', ans: 9, hint: 'Lấy 4 cm cộng 5 cm.', min: 1, max: 15 },
    { prompt: 'Băng giấy xanh dài 10 cm, bé cắt bớt đi 3 cm. Băng giấy còn lại dài mấy cm?', ans: 7, hint: 'Lấy 10 cm trừ 3 cm.', min: 1, max: 15 },
    { prompt: 'Cây bút sáp dài 8 cm, cục tẩy dài 3 cm. Cây bút sáp dài hơn cục tẩy mấy cm?', ans: 5, hint: 'Lấy 8 cm trừ 3 cm.', min: 1, max: 15 },
    { prompt: 'Que tính thứ nhất dài 6 cm, que tính thứ hai dài 4 cm. Hai que tính đặt nối tiếp dài mấy cm?', ans: 10, hint: 'Lấy 6 cm cộng 4 cm.', min: 1, max: 15 },
    { prompt: 'Chiếc kẹp giấy đặt từ vạch 2 đến vạch 7 trên thước kẻ. Chiếc kẹp giấy dài mấy cm?', ans: 5, hint: 'Đếm số khoảng 1 cm từ vạch 2 đến vạch 7 (7 - 2).', min: 1, max: 15 },
  ],
  // Tuần 25: Cộng 2cs + 1cs không nhớ (Bài 29) + Ôn cm (Bài 28)
  25: [
    { prompt: 'Kết quả của phép tính 24 + 5 là bao nhiêu?', ans: 29, hint: 'Cộng 4 + 5 rồi giữ nguyên 2 chục.' },
    { prompt: 'Băng giấy dài 12 cm nối thêm đoạn 6 cm. Cả băng giấy mới dài mấy cm?', ans: 18, hint: 'Lấy 12 + 6 nhé!' },
    { prompt: 'Mẹ hái 31 quả cam, bà hái thêm 7 quả cam nữa. Cả hai người hái bao nhiêu quả cam?', ans: 38, hint: 'Tính 31 + 7 nhé!' },
    { prompt: 'Số nào cộng với 3 thì bằng 49?', ans: 46, hint: 'Hàng đơn vị 9 bớt 3 còn 6, giữ nguyên 4 chục.' },
    { prompt: 'Lớp 1A có 32 bạn, hôm nay có thêm 5 bạn sang giao lưu. Có tất cả bao nhiêu bạn?', ans: 37, hint: 'Tính 32 + 5 nhé!' },
    { prompt: 'Đoạn dây dài 43 cm nối thêm 6 cm nữa thì dài bao nhiêu cm?', ans: 49, hint: 'Tính 43 + 6 nhé!' },
  ],
  // Tuần 26: Cộng 2cs + 2cs không nhớ (Bài 30)
  26: [
    { prompt: 'Tính nhanh: 25 + 34 = ?', ans: 59, hint: 'Đơn vị 5 + 4 = 9; chục 2 + 3 = 5.' },
    { prompt: 'Một sợi dây có hai đoạn dài 23 cm và 45 cm. Cả sợi dây dài bao nhiêu cm?', ans: 68, hint: 'Lấy 23 + 45 nhé!' },
    { prompt: 'Lớp 1A góp 32 quyển truyện, lớp 1B góp 46 quyển truyện. Cả hai lớp góp bao nhiêu quyển?', ans: 78, hint: 'Lấy 32 + 46 nhé!' },
    { prompt: 'Tính tổng của số tròn chục 40 và số 38:', ans: 78, hint: '4 chục cộng 3 chục là 7 chục, thêm 8 đơn vị.' },
    { prompt: 'Vườn nhà bà có 41 cây cam và 52 cây bưởi. Vườn có tất cả bao nhiêu cây?', ans: 93, hint: 'Lấy 41 + 52 nhé!' },
    { prompt: 'Số nào lớn hơn 54 đúng 25 đơn vị?', ans: 79, hint: 'Lấy 54 cộng 25 nhé!' },
  ],
  // Tuần 27: Trừ 2cs - 1cs không nhớ (Bài 31) + Cộng PV 100
  27: [
    { prompt: 'Tính nhanh: 48 - 5 = ?', ans: 43, hint: 'Đơn vị 8 - 5 = 3, giữ nguyên 4 chục.' },
    { prompt: 'Sợi ruy-băng dài 39 cm, cô cắt bớt 7 cm. Sợi ruy-băng còn lại dài mấy cm?', ans: 32, hint: 'Lấy 39 trừ 7 nhé!' },
    { prompt: 'Bác có 67 quả trứng, bác bán đi 6 quả. Bác còn lại bao nhiêu quả trứng?', ans: 61, hint: 'Lấy 67 trừ 6 nhé!' },
    { prompt: 'Hộp bi có 58 viên, Nam tặng bạn 4 viên. Nam còn lại bao nhiêu viên bi?', ans: 54, hint: 'Lấy 58 trừ 4 nhé!' },
    { prompt: 'Kết quả của phép tính 34 + 45 là bao nhiêu?', ans: 79, hint: 'Cộng đơn vị 4 + 5, cộng chục 3 + 4.' },
    { prompt: 'Số nào bé hơn 89 đúng 8 đơn vị?', ans: 81, hint: 'Lấy 89 trừ đi 8 nhé!' },
  ],
  // Tuần 28: Trừ 2cs - 2cs không nhớ (Bài 32)
  28: [
    { prompt: 'Tính nhanh: 68 - 25 = ?', ans: 43, hint: 'Đơn vị 8 - 5 = 3; chục 6 - 2 = 4.' },
    { prompt: 'Tấm vải dài 75 cm, cô cắt dùng 32 cm. Tấm vải còn lại dài bao nhiêu cm?', ans: 43, hint: 'Lấy 75 trừ 32 nhé!' },
    { prompt: 'Vườn có 86 bông hoa, đã hái 44 bông. Trong vườn còn lại bao nhiêu bông hoa?', ans: 42, hint: 'Lấy 86 trừ 44 nhé!' },
    { prompt: 'Hiệu của 97 và 53 là bao nhiêu?', ans: 44, hint: 'Hiệu là kết quả phép trừ: 97 - 53.' },
    { prompt: 'Lớp 1 có 59 học sinh, trong đó có 27 bạn nữ. Hỏi có bao nhiêu bạn nam?', ans: 32, hint: 'Lấy 59 trừ 27 nhé!' },
    { prompt: 'Bác có 90 quả cam, bác bán 50 quả. Bác còn lại bao nhiêu quả cam?', ans: 40, hint: '9 chục trừ 5 chục còn 4 chục.' },
  ],
  // Tuần 29: Luyện tập chung cộng, trừ PV 100 (Bài 33)
  29: [
    { prompt: 'Tính giá trị biểu thức: 32 + 15 - 6 = ?', ans: 41, hint: 'Tính từ trái sang phải: 32 + 15 = 47, rồi lấy 47 - 6.' },
    { prompt: 'Tính giá trị biểu thức: 68 - 24 + 12 = ?', ans: 56, hint: 'Tính 68 - 24 = 44, rồi lấy 44 + 12.' },
    { prompt: 'An có 45 nhãn vở, Bình có 32 nhãn vở. An có nhiều hơn Bình bao nhiêu nhãn vở?', ans: 13, hint: 'Lấy 45 trừ 32 nhé!' },
    { prompt: 'Đoạn dây thứ nhất dài 34 cm, đoạn thứ hai dài 42 cm. Cả hai đoạn dài bao nhiêu cm?', ans: 76, hint: 'Lấy 34 cộng 42 nhé!' },
    { prompt: 'Một thùng có 84 hộp sữa, sáng bán 31 hộp, chiều bán 22 hộp. Thùng còn lại bao nhiêu hộp sữa?', ans: 31, hint: 'Tính 84 - 31 = 53, rồi lấy 53 - 22.' },
    { prompt: 'Điền số thích hợp vào dấu ? biết: ? + 23 = 68', ans: 45, hint: 'Lấy 68 trừ 23 nhé!' },
  ],
  // Tuần 30: Thêm Xem giờ đúng (Bài 34) & Các ngày trong tuần (Bài 35 T1)
  30: [
    { prompt: 'Một tuần lễ có bao nhiêu ngày?', ans: 7, hint: 'Đếm từ Thứ Hai đến Chủ Nhật.', min: 3, max: 10 },
    { prompt: 'Đồng hồ có kim dài chỉ số 12, kim ngắn chỉ số 8. Đồng hồ chỉ mấy giờ?', ans: 8, hint: 'Kim ngắn chỉ số 8 là 8 giờ đúng.', min: 1, max: 12 },
    { prompt: 'Bé đi học lúc 7 giờ sáng và tan học lúc 11 giờ trưa. Bé ở trường mấy giờ?', ans: 4, hint: 'Đếm từ 7 giờ đến 11 giờ (11 - 7).', min: 1, max: 10 },
    { prompt: 'Trong một tuần có 5 ngày bé đi học ở trường. Hỏi có mấy ngày nghỉ cuối tuần?', ans: 2, hint: 'Thứ Bảy và Chủ Nhật là 2 ngày nghỉ (7 - 5).', min: 1, max: 7 },
    { prompt: 'Kết quả phép tính 53 + 44 là bao nhiêu?', ans: 97, hint: 'Cộng đơn vị 3 + 4, cộng chục 5 + 4.' },
    { prompt: 'Kết quả phép tính 88 - 35 là bao nhiêu?', ans: 53, hint: 'Trừ đơn vị 8 - 5, trừ chục 8 - 3.' },
  ],
  // Tuần 31: Các ngày trong tuần & Thực hành xem lịch và giờ (Bài 35 T2, Bài 36)
  31: [
    { prompt: 'Bé học vẽ bắt đầu lúc 2 giờ chiều và học trong 2 giờ. Bé học xong lúc mấy giờ chiều?', ans: 4, hint: 'Lấy 2 giờ cộng thêm 2 giờ.', min: 1, max: 12 },
    { prompt: 'Hai tuần lễ liên tiếp có tất cả bao nhiêu ngày?', ans: 14, hint: 'Một tuần có 7 ngày, hai tuần là 7 + 7.', min: 7, max: 21 },
    { prompt: 'Đồng hồ chỉ 9 giờ. Hỏi 2 giờ nữa đồng hồ sẽ chỉ mấy giờ?', ans: 11, hint: 'Lấy 9 cộng thêm 2.', min: 1, max: 12 },
    { prompt: 'Mẹ nấu cơm lúc 5 giờ chiều và ăn cơm lúc 6 giờ chiều. Mẹ nấu cơm trong mấy giờ?', ans: 1, hint: '6 giờ trừ 5 giờ bằng mấy giờ?', min: 1, max: 6 },
    { prompt: 'Từ Thứ Hai đến Thứ Sáu có tất cả bao nhiêu ngày?', ans: 5, hint: 'Đếm: Thứ Hai, Thứ Ba, Thứ Tư, Thứ Năm, Thứ Sáu.', min: 2, max: 7 },
    { prompt: 'Tính giá trị: 76 - 34 + 25 = ?', ans: 67, hint: 'Tính 76 - 34 = 42, rồi 42 + 25.' },
  ],
  // Tuần 32: Luyện tập chung giờ, lịch & Ôn tập (Bài 37, 38)
  32: [
    { prompt: 'Bé bắt đầu đọc sách lúc 8 giờ tối, đọc trong 1 giờ thì đi ngủ. Bé đi ngủ lúc mấy giờ tối?', ans: 9, hint: '8 giờ thêm 1 giờ là mấy giờ?', min: 1, max: 12 },
    { prompt: 'Cả nhà đi dã ngoại từ 7 giờ sáng đến 10 giờ sáng. Chuyến đi kéo dài mấy giờ?', ans: 3, hint: 'Lấy 10 trừ 7 nhé!', min: 1, max: 10 },
    { prompt: 'Một sợi dây dài 68 cm, cắt đi 26 cm rồi nối thêm 14 cm. Sợi dây dài mấy cm?', ans: 56, hint: '68 - 26 = 42, rồi 42 + 14.' },
    { prompt: 'Trên mặt đồng hồ có tất cả bao nhiêu số từ 1 đến 12?', ans: 12, hint: 'Các số trên mặt đồng hồ đánh số từ 1 đến 12.', min: 6, max: 15 },
    { prompt: 'Tính nhanh: 44 + 55 - 32 = ?', ans: 67, hint: '44 + 55 = 99, rồi 99 - 32.' },
    { prompt: 'Điền số vào dấu ? biết: 87 - ? = 42', ans: 45, hint: 'Lấy 87 trừ 42 nhé!' },
  ],
  // Tuần 33: Ôn tập số và phép tính PV 100 (Bài 39)
  33: [
    { prompt: 'Tổng của số lớn nhất có 1 chữ số (9) và số tròn chục 60 là bao nhiêu?', ans: 69, hint: 'Lấy 60 cộng 9 nhé!' },
    { prompt: 'Hiệu của số lớn nhất có 2 chữ số (99) và số bé nhất có 2 chữ số (10) là bao nhiêu?', ans: 89, hint: 'Lấy 99 trừ 10 nhé!' },
    { prompt: 'Tính nhanh: 35 + 24 + 40 = ?', ans: 99, hint: 'Tính 35 + 24 = 59, rồi 59 + 40.' },
    { prompt: 'Tính nhanh: 98 - 45 - 21 = ?', ans: 32, hint: 'Tính 98 - 45 = 53, rồi 53 - 21.' },
    { prompt: 'Một số cộng với 34 thì được 79. Số đó là số nào?', ans: 45, hint: 'Lấy 79 trừ 34 nhé!' },
    { prompt: 'Số nào trừ đi 25 thì còn 53?', ans: 78, hint: 'Lấy 53 cộng 25 nhé!' },
  ],
  // Tuần 34: Ôn tập hình học và đo lường (Bài 40)
  34: [
    { prompt: 'Một hình vuông có 4 cạnh, mỗi cạnh dài 2 cm. Tổng độ dài 4 cạnh của hình vuông là mấy cm?', ans: 8, hint: 'Cộng 2 + 2 + 2 + 2 nhé!', min: 4, max: 16 },
    { prompt: 'Một hình tam giác có 3 cạnh dài lần lượt là 3 cm, 4 cm và 3 cm. Tổng độ dài 3 cạnh là mấy cm?', ans: 10, hint: 'Cộng 3 + 4 + 3 nhé!', min: 5, max: 18 },
    { prompt: 'Một khối lập phương có tất cả bao nhiêu mặt vuông bằng nhau?', ans: 6, hint: 'Mặt trên, mặt dưới và 4 mặt xung quanh.', min: 3, max: 10 },
    { prompt: 'Cây bút dài 14 cm, chiếc thước dài 19 cm. Chiếc thước dài hơn cây bút mấy cm?', ans: 5, hint: 'Trừ hàng đơn vị 9 - 4 = 5, chục 1 - 1 = 0 nhé!', min: 1, max: 12 },
    { prompt: 'Bé đi học từ 7 giờ sáng, học 3 giờ thì về nhà. Bé về nhà lúc mấy giờ?', ans: 10, hint: '7 giờ cộng thêm 3 giờ.', min: 1, max: 12 },
    { prompt: 'Ghép 2 hình tam giác rời nhau thì có tất cả bao nhiêu cạnh?', ans: 6, hint: 'Mỗi hình tam giác có 3 cạnh: 3 + 3.', min: 3, max: 10 },
  ],
  // Tuần 35: Ôn tập chung & Ôn tập cuối năm (Bài 41, 42)
  35: [
    { prompt: 'Tổng của 46 và 53 là bao nhiêu?', ans: 99, hint: 'Đơn vị 6 + 3 = 9; chục 4 + 5 = 9.' },
    { prompt: 'Hiệu của 98 và 63 là bao nhiêu?', ans: 35, hint: 'Đơn vị 8 - 3 = 5; chục 9 - 6 = 3.' },
    { prompt: 'Đoạn đường từ nhà tới sân bóng dài 45 m, đoạn từ sân bóng tới trường dài 52 m. Cả quãng đường dài mấy mét?', ans: 97, hint: 'Lấy 45 cộng 52 nhé!' },
    { prompt: 'Thùng táo có 96 quả, bán buổi sáng 34 quả, bán buổi chiều 21 quả. Còn lại bao nhiêu quả táo?', ans: 41, hint: '96 - 34 = 62, rồi 62 - 21.' },
    { prompt: 'Bé ăn cơm trưa lúc 11 giờ, ngủ trưa 2 giờ sau đó thức dậy. Bé dậy lúc mấy giờ chiều?', ans: 1, hint: 'Sau 11 giờ là 12 giờ, thêm 1 giờ nữa là 1 giờ chiều.', min: 1, max: 12 },
    { prompt: 'Số tròn chục lớn nhất cộng với 10 bằng bao nhiêu?', ans: 100, hint: 'Số tròn chục lớn nhất có 2 chữ số là 90; 90 + 10 = ?' },
  ],
};

export const MATH12_WEEKLY_HK2: WeeklyHk2MathChallengeQuestion[] =
  Object.entries(MATH12_HK2_SPECS_BY_WEEK).flatMap(([wStr, specs]) => {
    const week = Number(wStr);
    return specs.map((item, idx) => ({
      id: `m12-hk2-w${week}-${idx + 1}`,
      week,
      semester: 'hk2' as const,
      prompt: item.prompt,
      correctAnswer: item.ans,
      options: makeUniqueIntOptions(
        item.ans,
        item.ans >= 20 ? [-10, -1, 1, 10, -2, 2] : [-2, -1, 1, 2, 3],
        item.min ?? 0,
        item.max ?? 100
      ),
      hint: item.hint,
    }));
  });
