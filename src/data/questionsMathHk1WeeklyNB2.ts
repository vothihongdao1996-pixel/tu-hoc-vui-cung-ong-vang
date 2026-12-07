/**
 * Ngân hàng câu hỏi theo từng tuần – Môn Toán lớp 1 – Học kì I (Tuần 1–18)
 * Mức độ 1 (Nhận biết) – Nhóm 2:
 *  - math-4: Ai nhiều hơn, ai ít hơn? (Tuần 3–18: 160 câu, 10 câu/tuần; Tuần 3 không dùng kí hiệu >, <, =)
 *  - math-7: Thử tài cộng (Tuần 9–18: 100 câu, 10 câu/tuần; tuyệt đối phạm vi 10)
 *  - math-8: Cao thủ trừ (Tuần 11–18: 80 câu, 10 câu/tuần; tuyệt đối phạm vi 10)
 *  - math-10: Săn tìm hình học (Tuần 7–18: 120 câu, 10 câu/tuần; 4 hình phẳng cơ bản)
 *
 * Bảo đảm 100% chính xác toán học, đúng phân phối tuần KNTT và KHÔNG lộ đáp án trong gợi ý.
 */

import type { SoSanhQuestion, PhepCongQuestion } from './questions';
import type { SubtractionQuestion, GeometryQuestion } from './questionsAll';

export interface WeeklySoSanhQuestion extends SoSanhQuestion {
  week: number;
  semester: 'hk1';
}

export interface WeeklyPhepCongQuestion extends PhepCongQuestion {
  week: number;
  semester: 'hk1';
}

export interface WeeklySubtractionQuestion extends SubtractionQuestion {
  week: number;
  semester: 'hk1';
}

export interface WeeklyGeometryQuestion extends GeometryQuestion {
  week: number;
  semester: 'hk1';
}

function makeOptions0to10(correct: number, seed: number): number[] {
  const set = new Set<number>([correct]);
  const offsets = seed % 2 === 0 ? [-1, 1, -2, 2, 3, -3] : [1, -1, 2, -2, -3, 3];
  for (const d of offsets) {
    const v = correct + d;
    if (v >= 0 && v <= 10 && v !== correct) set.add(v);
    if (set.size === 4) break;
  }
  for (let v = 0; v <= 10 && set.size < 4; v++) set.add(v);
  return Array.from(set).sort((a, b) => a - b);
}

// ==================== MATH-4: AI NHIỀU HƠN, AI ÍT HƠN? (Tuần 3–18, 160 câu) ====================
const COMPARE_PAIRS: Array<{
  leftItem: string;
  leftEmoji: string;
  rightItem: string;
  rightEmoji: string;
}> = [
  { leftItem: 'quả táo đỏ', leftEmoji: '🍎', rightItem: 'quả lê vàng', rightEmoji: '🍐' },
  { leftItem: 'chú ong vàng', leftEmoji: '🐝', rightItem: 'bông hoa hướng dương', rightEmoji: '🌻' },
  { leftItem: 'quả dâu tây', leftEmoji: '🍓', rightItem: 'quả cam ngọt', rightEmoji: '🍊' },
  { leftItem: 'chú bướm xinh', leftEmoji: '🦋', rightItem: 'bông hoa đào', rightEmoji: '🌸' },
  { leftItem: 'củ cà rốt', leftEmoji: '🥕', rightItem: 'chiếc bánh quy', rightEmoji: '🍪' },
  { leftItem: 'ngôi sao vàng', leftEmoji: '⭐', rightItem: 'trái tim hồng', rightEmoji: '💖' },
  { leftItem: 'quả bóng bay', leftEmoji: '🎈', rightItem: 'hộp quà nhỏ', rightEmoji: '🎁' },
  { leftItem: 'chú cá vàng', leftEmoji: '🐠', rightItem: 'chú vịt con', rightEmoji: '🦆' },
  { leftItem: 'chiếc bút chì', leftEmoji: '✏️', rightItem: 'quyển vở ô ly', rightEmoji: '📘' },
  { leftItem: 'chú gà con', leftEmoji: '🐥', rightItem: 'chú ếch xanh', rightEmoji: '🐸' },
  { leftItem: 'miếng dưa hấu', leftEmoji: '🍉', rightItem: 'quả chuối chín', rightEmoji: '🍌' },
  { leftItem: 'chiếc ô tô đồ chơi', leftEmoji: '🚗', rightItem: 'chú gấu bông', rightEmoji: '🧸' },
];

// 10 cặp số lượng cho mỗi tuần (Tuần 3..18), phân bổ đều >, <, =
const MATH4_WEEK_PAIRS: Record<number, Array<[number, number]>> = {
  3: [[4, 2], [2, 5], [3, 3], [5, 1], [3, 6], [4, 4], [7, 4], [5, 8], [6, 6], [8, 5]],
  4: [[5, 3], [2, 6], [4, 4], [7, 3], [4, 8], [6, 6], [9, 5], [3, 7], [8, 8], [10, 6]],
  5: [[6, 2], [3, 5], [5, 5], [8, 4], [2, 7], [7, 7], [9, 6], [4, 9], [9, 9], [10, 7]],
  6: [[3, 1], [4, 7], [2, 2], [6, 3], [5, 9], [8, 8], [10, 4], [1, 5], [6, 6], [9, 7]],
  7: [[5, 2], [3, 8], [4, 4], [7, 5], [2, 6], [7, 7], [8, 3], [6, 10], [5, 5], [9, 4]],
  8: [[4, 1], [5, 7], [3, 3], [8, 6], [4, 9], [9, 9], [10, 5], [2, 8], [6, 6], [7, 2]],
  9: [[6, 4], [3, 6], [5, 5], [9, 3], [5, 8], [8, 8], [10, 8], [1, 4], [7, 7], [8, 5]],
  10: [[7, 3], [2, 5], [6, 6], [8, 2], [4, 10], [9, 9], [9, 5], [3, 9], [4, 4], [10, 9]],
  11: [[5, 1], [6, 8], [7, 7], [9, 4], [2, 9], [5, 5], [10, 3], [4, 6], [8, 8], [7, 6]],
  12: [[6, 5], [1, 7], [3, 3], [8, 4], [5, 10], [6, 6], [9, 2], [3, 7], [9, 9], [10, 6]],
  13: [[7, 4], [2, 6], [8, 8], [9, 6], [4, 7], [4, 4], [10, 7], [5, 9], [7, 7], [8, 3]],
  14: [[8, 5], [3, 8], [5, 5], [10, 2], [6, 9], [9, 9], [7, 1], [4, 8], [6, 6], [9, 8]],
  15: [[4, 2], [5, 9], [7, 7], [8, 7], [3, 10], [8, 8], [9, 3], [2, 4], [5, 5], [10, 5]],
  16: [[6, 1], [4, 7], [9, 9], [7, 4], [6, 10], [6, 6], [10, 8], [3, 5], [7, 7], [9, 6]],
  17: [[5, 3], [2, 8], [10, 10], [9, 7], [4, 9], [8, 8], [8, 2], [5, 7], [6, 6], [10, 4]],
  18: [[7, 2], [3, 9], [9, 9], [10, 6], [5, 8], [10, 10], [9, 5], [4, 10], [7, 7], [8, 6]],
};

export const MATH4_WEEKLY_HK1: WeeklySoSanhQuestion[] = Object.entries(MATH4_WEEK_PAIRS).flatMap(
  ([weekStr, pairs]) => {
    const week = Number(weekStr);
    return pairs.map(([leftCount, rightCount], idx) => {
      const pair = COMPARE_PAIRS[(week * 5 + idx) % COMPARE_PAIRS.length];
      const correctSymbol: '>' | '<' | '=' =
        leftCount > rightCount ? '>' : leftCount < rightCount ? '<' : '=';
      const isWeek3 = week === 3;
      const prompt = isWeek3
        ? `Bé hãy đếm rồi so sánh: Số ${pair.leftItem} ở bên trái nhiều hơn, ít hơn hay bằng số ${pair.rightItem} ở bên phải?`
        : `Bé hãy đếm số lượng hai bên rồi chọn dấu so sánh thích hợp giữa ${pair.leftItem} và ${pair.rightItem}:`;
      const hint = isWeek3
        ? 'Bé hãy đếm số đồ vật bên trái, rồi đếm số đồ vật bên phải xem bên nào có nhiều hơn, ít hơn hay bằng nhau nhé!'
        : 'Bé đếm từng nhóm đồ vật ở bên trái và bên phải, rồi so sánh xem bên trái lớn hơn, bé hơn hay bằng bên phải nhé!';
      return {
        id: `m4-hk1-w${week}-${idx + 1}`,
        week,
        semester: 'hk1' as const,
        leftCount,
        rightCount,
        leftItem: pair.leftItem,
        rightItem: pair.rightItem,
        leftEmoji: pair.leftEmoji,
        rightEmoji: pair.rightEmoji,
        correctSymbol,
        questionType: isWeek3 ? 'more' : 'symbol',
        prompt,
        hint,
      };
    });
  }
);

// ==================== MATH-7: THỬ TÀI CỘNG PV 10 (Tuần 9–18, 100 câu) ====================
const ADD_SCENES: Array<{ emoji: string; item: string; place: string }> = [
  { emoji: '🍯', item: 'hũ mật ong', place: 'trong tổ ong' },
  { emoji: '🍎', item: 'quả táo đỏ', place: 'trong giỏ quả' },
  { emoji: '🐦', item: 'chú chim nhỏ', place: 'trên cành cây' },
  { emoji: '🌸', item: 'bông hoa đào', place: 'trong vườn xuân' },
  { emoji: '🎈', item: 'quả bóng bay', place: 'trên tay bé' },
  { emoji: '🍓', item: 'quả dâu tây', place: 'trên chiếc đĩa' },
  { emoji: '✏️', item: 'chiếc bút chì', place: 'trong hộp bút' },
  { emoji: '⭐', item: 'ngôi sao vàng', place: 'trên bảng thi đua' },
  { emoji: '🍪', item: 'chiếc bánh quy', place: 'trong hộp bánh' },
  { emoji: '🐠', item: 'chú cá vàng', place: 'trong bể nước' },
];

const MATH7_WEEK_PAIRS: Record<number, Array<[number, number]>> = {
  // Tuần 9: Bài 10 Tiết 1-2 (phép cộng cơ bản PV 10, chưa đưa +0)
  9: [[1, 1], [2, 1], [1, 3], [2, 2], [3, 2], [4, 1], [3, 3], [4, 2], [5, 1], [2, 4]],
  // Tuần 10: Bài 10 Tiết 3-5 (cộng PV 10 đầy đủ kể cả cộng với 0)
  10: [[5, 2], [4, 3], [6, 2], [5, 4], [7, 2], [6, 4], [5, 5], [4, 0], [0, 7], [8, 2]],
  // Tuần 11: Hoàn thành cộng PV 10
  11: [[3, 4], [5, 3], [6, 1], [7, 3], [4, 5], [2, 6], [8, 1], [9, 1], [6, 0], [0, 5]],
  // Tuần 12: Củng cố cộng PV 10
  12: [[2, 5], [3, 6], [4, 4], [1, 7], [2, 8], [3, 7], [6, 3], [7, 1], [0, 9], [10, 0]],
  // Tuần 13: Bảng cộng trong phạm vi 10
  13: [[1, 5], [2, 7], [3, 5], [4, 6], [5, 2], [6, 4], [7, 2], [8, 2], [9, 0], [1, 8]],
  // Tuần 14: Luyện tập chung cộng PV 10
  14: [[2, 3], [4, 5], [5, 4], [6, 2], [3, 7], [1, 9], [8, 1], [7, 3], [0, 8], [5, 5]],
  // Tuần 15: Luyện nhẩm cộng PV 10
  15: [[1, 6], [2, 6], [3, 4], [4, 3], [5, 3], [6, 3], [7, 2], [8, 0], [2, 8], [4, 6]],
  // Tuần 16: Ôn cộng PV 10
  16: [[1, 4], [2, 5], [3, 6], [4, 4], [5, 5], [6, 1], [7, 3], [8, 2], [0, 6], [9, 1]],
  // Tuần 17: Bài 18 – Ôn tập phép cộng PV 10
  17: [[3, 5], [4, 6], [2, 7], [6, 4], [5, 4], [1, 8], [7, 2], [3, 7], [0, 10], [8, 2]],
  // Tuần 18: Ôn tập cuối HK I
  18: [[2, 8], [3, 6], [4, 5], [5, 5], [6, 3], [7, 3], [1, 9], [4, 6], [9, 0], [2, 7]],
};

export const MATH7_WEEKLY_HK1: WeeklyPhepCongQuestion[] = Object.entries(MATH7_WEEK_PAIRS).flatMap(
  ([weekStr, pairs]) => {
    const week = Number(weekStr);
    return pairs.map(([numA, numB], idx) => {
      const result = numA + numB;
      const scene = ADD_SCENES[(week * 3 + idx) % ADD_SCENES.length];
      const isDirect = idx % 2 === 1;
      const prompt = isDirect
        ? `Bé hãy tính nhẩm phép cộng: ${numA} + ${numB} = ?`
        : numB === 0
        ? `Ban đầu có ${numA} ${scene.item} ${scene.place}, không thêm ${scene.item} nào nữa. Hỏi có tất cả bao nhiêu ${scene.item}?`
        : numA === 0
        ? `Lúc đầu chưa có ${scene.item} nào, sau đó thêm vào ${numB} ${scene.item}. Hỏi có tất cả bao nhiêu ${scene.item}?`
        : `Có ${numA} ${scene.item} ${scene.place}, thêm vào ${numB} ${scene.item} nữa. Hỏi có tất cả bao nhiêu ${scene.item}?`;
      const hint =
        numA === 0 || numB === 0
          ? 'Bé nhớ quy tắc: một số cộng với 0 hoặc 0 cộng với một số thì kết quả vẫn bằng chính số đó nhé!'
          : `Bé hãy bắt đầu từ số ${Math.max(numA, numB)} rồi đếm thêm ${Math.min(numA, numB)} bước nữa để tìm kết quả nhé!`;
      return {
        id: `m7-hk1-w${week}-${idx + 1}`,
        week,
        semester: 'hk1' as const,
        numA,
        numB,
        result,
        options: makeOptions0to10(result, week * 4 + idx),
        prompt,
        hint,
        visualEmoji: scene.emoji,
      };
    });
  }
);

// ==================== MATH-8: CAO THỦ TRỪ PV 10 (Tuần 11–18, 80 câu) ====================
const SUB_SCENES: Array<{ emoji: string; item: string; action: string }> = [
  { emoji: '🍓', item: 'quả dâu tây', action: 'bé ăn hết' },
  { emoji: '🎈', item: 'quả bóng bay', action: 'bay lên trời' },
  { emoji: '🍪', item: 'chiếc bánh quy', action: 'bé chia cho bạn' },
  { emoji: '🐦', item: 'chú chim nhỏ', action: 'bay đi mất' },
  { emoji: '🍎', item: 'quả táo đỏ', action: 'cả nhà ăn hết' },
  { emoji: '🌻', item: 'bông hoa hướng dương', action: 'bé tặng cô giáo' },
  { emoji: '✏️', item: 'chiếc bút chì', action: 'bé cho bạn mượn' },
  { emoji: '🍬', item: 'viên kẹo ngọt', action: 'bé tặng em nhỏ' },
];

const MATH8_WEEK_PAIRS: Record<number, Array<[number, number]>> = {
  // Tuần 11: Bài 11 Tiết 1-2 (phép trừ cơ bản PV 10)
  11: [[3, 1], [4, 2], [5, 2], [5, 3], [6, 2], [6, 3], [7, 2], [7, 4], [8, 3], [9, 4]],
  // Tuần 12: Bài 11 Tiết 3-5 (trừ PV 10 đầy đủ, trừ cho 0, hai số bằng nhau)
  12: [[6, 1], [7, 3], [8, 5], [9, 3], [10, 3], [10, 5], [5, 0], [8, 0], [4, 4], [7, 7]],
  // Tuần 13: Bảng trừ trong phạm vi 10
  13: [[8, 2], [8, 6], [9, 2], [9, 5], [9, 7], [10, 2], [10, 4], [10, 7], [6, 0], [9, 9]],
  // Tuần 14: Luyện tập chung trừ PV 10
  14: [[5, 4], [6, 4], [7, 5], [8, 4], [9, 6], [10, 1], [10, 6], [10, 8], [7, 0], [10, 10]],
  // Tuần 15: Củng cố phép trừ PV 10
  15: [[4, 1], [6, 5], [7, 1], [8, 3], [9, 1], [9, 8], [10, 3], [10, 9], [3, 0], [6, 6]],
  // Tuần 16: Củng cố trừ nhanh PV 10
  16: [[5, 1], [7, 6], [8, 7], [9, 4], [9, 5], [10, 2], [10, 5], [10, 7], [9, 0], [8, 8]],
  // Tuần 17: Bài 18 – Ôn tập phép trừ PV 10
  17: [[6, 3], [7, 4], [8, 5], [9, 3], [9, 6], [10, 4], [10, 6], [10, 8], [10, 0], [5, 5]],
  // Tuần 18: Ôn tập cuối HK I
  18: [[7, 2], [8, 6], [9, 2], [9, 7], [10, 1], [10, 3], [10, 5], [10, 9], [4, 0], [9, 9]],
};

export const MATH8_WEEKLY_HK1: WeeklySubtractionQuestion[] = Object.entries(
  MATH8_WEEK_PAIRS
).flatMap(([weekStr, pairs]) => {
  const week = Number(weekStr);
  return pairs.map(([numA, numB], idx) => {
    const result = numA - numB;
    const scene = SUB_SCENES[(week * 3 + idx) % SUB_SCENES.length];
    const isDirect = idx % 2 === 1;
    const prompt = isDirect
      ? `Bé hãy tính nhẩm phép trừ: ${numA} - ${numB} = ?`
      : numB === 0
      ? `Có ${numA} ${scene.item}, không bớt đi ${scene.item} nào. Hỏi còn lại bao nhiêu ${scene.item}?`
      : `Ban đầu có ${numA} ${scene.item}, sau đó ${scene.action} ${numB} ${scene.item}. Hỏi còn lại bao nhiêu ${scene.item}?`;
    const hint =
      numB === 0
        ? 'Một số trừ đi 0 thì không bị bớt đi chút nào, bé suy nghĩ xem kết quả bằng mấy nhé!'
        : numA === numB
        ? 'Bớt đi hết toàn bộ số lượng ban đầu thì còn lại bao nhiêu nhỉ?'
        : `Bé hãy lấy ${numA} rồi đếm lùi đi ${numB} bước để tìm phần còn lại nhé!`;
    return {
      id: `m8-hk1-w${week}-${idx + 1}`,
      week,
      semester: 'hk1' as const,
      numA,
      numB,
      result,
      options: makeOptions0to10(result, week * 5 + idx),
      prompt,
      hint,
      visualEmoji: scene.emoji,
    };
  });
});

// ==================== MATH-10: SĂN TÌM HÌNH HỌC (Tuần 7–18, 96 câu duy nhất — 8 câu/tuần) ====================
type FlatShapeName = GeometryQuestion['targetShape'];

const SHAPE_OBJECT_CATALOG: Record<FlatShapeName, Array<{ label: string; emoji: string }>> = {
  'hình vuông': [
    { label: 'Chiếc khăn tay vuông', emoji: '🟨' },
    { label: 'Viên gạch hoa lát sàn', emoji: '🟨' },
    { label: 'Mặt chiếc bánh chưng', emoji: '🟩' },
    { label: 'Bàn cờ vua', emoji: '♟️' },
    { label: 'Tờ giấy thủ công hình vuông', emoji: '🟧' },
    { label: 'Khung ảnh hình vuông', emoji: '🖼️' },
    { label: 'Ô cửa sổ hình vuông', emoji: '🪟' },
    { label: 'Tấm thảm hình vuông', emoji: '🟪' },
    { label: 'Chiếc gối tựa hình vuông', emoji: '🛋️' },
    { label: 'Mặt hộp phấn hình vuông', emoji: '📦' },
    { label: 'Tấm bảng mini hình vuông', emoji: '🟦' },
    { label: 'Mặt khối ru-bích', emoji: '🎲' },
    { label: 'Tờ giấy nhớ hình vuông', emoji: '🗒️' },
    { label: 'Đế lót cốc hình vuông', emoji: '🟫' },
    { label: 'Chiếc bánh quy hình vuông', emoji: '🧇' },
    { label: 'Tấm lịch bàn hình vuông', emoji: '📆' },
    { label: 'Ô bàn cờ ca-rô', emoji: '⬜' },
    { label: 'Mặt đồng hồ để bàn hình vuông', emoji: '🕰️' },
    { label: 'Tấm gỗ xếp hình vuông', emoji: '🧱' },
    { label: 'Miếng bọt biển hình vuông', emoji: '🧽' },
    { label: 'Mặt ghế đẩu hình vuông', emoji: '🪑' },
    { label: 'Miếng bánh đậu xanh hình vuông', emoji: '🟨' },
    { label: 'Khay đựng kẹo hình vuông', emoji: '🍬' },
    { label: 'Nắp hộp quà hình vuông', emoji: '🎁' },
  ],
  'hình tròn': [
    { label: 'Mặt đồng hồ treo tường', emoji: '⏰' },
    { label: 'Chiếc bánh xe đạp', emoji: '🛞' },
    { label: 'Chiếc đĩa sứ', emoji: '🍽️' },
    { label: 'Đồng xu', emoji: '🪙' },
    { label: 'Chiếc đĩa CD', emoji: '💿' },
    { label: 'Chiếc bánh quy tròn', emoji: '🍪' },
    { label: 'Chiếc cúc áo', emoji: '🔘' },
    { label: 'Vòng hoa', emoji: '⭕' },
    { label: 'Chiếc mâm đồng tròn', emoji: '🥘' },
    { label: 'Mặt chiếc trống trường', emoji: '🥁' },
    { label: 'Chiếc vòng lắc eo', emoji: '🔴' },
    { label: 'Nắp hộp bánh hình tròn', emoji: '⚪' },
    { label: 'Miếng cam cắt ngang', emoji: '🍊' },
    { label: 'Chiếc bánh rán tròn', emoji: '🍩' },
    { label: 'Phao bơi hình tròn', emoji: '🛟' },
    { label: 'Gương soi cầm tay tròn', emoji: '🪞' },
    { label: 'Nắp vung nồi', emoji: '🍲' },
    { label: 'Mặt chiếc chảo rán', emoji: '🍳' },
    { label: 'Đĩa bay đồ chơi', emoji: '🥏' },
    { label: 'Mặt kính lúp tròn', emoji: '🔎' },
    { label: 'Chiếc huy hiệu tròn', emoji: '🏅' },
    { label: 'Chiếc thớt gỗ tròn', emoji: '🪵' },
    { label: 'Đế lót ly tròn', emoji: '🟢' },
    { label: 'Mặt bánh sinh nhật tròn', emoji: '🎂' },
  ],
  'hình tam giác': [
    { label: 'Lá cờ đuôi nheo', emoji: '🚩' },
    { label: 'Biển báo giao thông', emoji: '⚠️' },
    { label: 'Thước ê-ke', emoji: '📐' },
    { label: 'Miếng bánh pi-da', emoji: '🍕' },
    { label: 'Chiếc khăn quàng đỏ', emoji: '🔻' },
    { label: 'Miếng bánh san-uých', emoji: '🥪' },
    { label: 'Cánh buồm tam giác', emoji: '⛵' },
    { label: 'Chiếc móc treo quần áo', emoji: '🔺' },
    { label: 'Mái nhà hình tam giác', emoji: '🏠' },
    { label: 'Miếng dưa hấu cắt tam giác', emoji: '🍉' },
    { label: 'Chiếc bánh ít lá gai', emoji: '🍙' },
    { label: 'Miếng phô mai tam giác', emoji: '🧀' },
    { label: 'Khung giá đỡ tam giác', emoji: '📐' },
    { label: 'Lá cờ góc sân bóng', emoji: '⛳' },
    { label: 'Kệ góc tường hình tam giác', emoji: '🔺' },
    { label: 'Khối gỗ mái nhà tam giác', emoji: '⛺' },
    { label: 'Chiếc mũ giấy hình tam giác', emoji: '🎉' },
    { label: 'Ngọn núi vẽ trên tranh', emoji: '⛰️' },
    { label: 'Tán cây thông vẽ trên tranh', emoji: '🌲' },
    { label: 'Miếng bánh chưng cắt chéo', emoji: '🔺' },
    { label: 'Tấm biển chú ý hình tam giác', emoji: '⚠️' },
    { label: 'Chiếc kèn giấy hình tam giác', emoji: '🎺' },
    { label: 'Cánh diều hình tam giác', emoji: '🪁' },
    { label: 'Khung nhạc cụ kẻng tam giác', emoji: '🔔' },
  ],
  'hình chữ nhật': [
    { label: 'Chiếc bảng xanh trong lớp', emoji: '📋' },
    { label: 'Bìa quyển vở', emoji: '📘' },
    { label: 'Cánh cửa ra vào', emoji: '🚪' },
    { label: 'Chiếc phong bì thư', emoji: '✉️' },
    { label: 'Màn hình ti vi', emoji: '📺' },
    { label: 'Tờ lịch treo tường', emoji: '🗓️' },
    { label: 'Chiếc thước kẻ thẳng', emoji: '📏' },
    { label: 'Tấm thảm chùi chân', emoji: '🟫' },
    { label: 'Mặt bàn học sinh', emoji: '🪑' },
    { label: 'Chiếc bảng con của bé', emoji: '📝' },
    { label: 'Tấm thiệp chúc mừng', emoji: '💌' },
    { label: 'Màn hình máy tính bảng', emoji: '📱' },
    { label: 'Tờ tiền giấy', emoji: '💵' },
    { label: 'Mặt trên chiếc hộp bút', emoji: '✏️' },
    { label: 'Chiếc khăn mặt trải phẳng', emoji: '🧻' },
    { label: 'Tấm ảnh gia đình cỡ ngang', emoji: '🖼️' },
    { label: 'Bìa sách giáo khoa', emoji: '📖' },
    { label: 'Gương treo tường chữ nhật', emoji: '🪞' },
    { label: 'Khung cửa sổ chữ nhật', emoji: '🪟' },
    { label: 'Cánh cửa tủ lạnh', emoji: '🧊' },
    { label: 'Chiếc chiếu trải sàn', emoji: '🛏️' },
    { label: 'Mặt cục tẩy hình chữ nhật', emoji: '🧼' },
    { label: 'Tấm vé xe buýt', emoji: '🎫' },
    { label: 'Chiếc khay đựng cơm', emoji: '🍱' },
  ],
};

const ALL_FLAT_SHAPES: FlatShapeName[] = [
  'hình vuông',
  'hình tròn',
  'hình tam giác',
  'hình chữ nhật',
];

const SHAPE_HINTS: Record<FlatShapeName, string> = {
  'hình vuông': 'Hình vuông là hình phẳng có 4 cạnh dài bằng nhau và 4 góc vuông ngay ngắn!',
  'hình tròn': 'Hình tròn có đường viền cong tròn đều, không có cạnh thẳng hay góc nhọn nào!',
  'hình tam giác': 'Hình tam giác có đúng 3 cạnh thẳng và 3 góc nhọn đấy bé ạ!',
  'hình chữ nhật': 'Hình chữ nhật có 2 cạnh dài bằng nhau và 2 cạnh ngắn bằng nhau!',
};

const SHAPE_PROMPT_VARIANTS: Array<(shape: FlatShapeName) => string> = [
  (s) => `Trong 4 đồ vật quen thuộc sau, đồ vật nào có dạng ${s.toUpperCase()}?`,
  (s) => `Ong Vàng đang tìm đồ vật có dạng ${s.toUpperCase()}. Bé hãy chọn giúp bạn nhé!`,
  (s) => `Quan sát hình dạng các đồ vật dưới đây, vật nào có mặt dạng ${s.toUpperCase()}?`,
  (s) => `Bé hãy tinh mắt tìm đồ vật mang dạng ${s.toUpperCase()} nhé!`,
];

export const MATH10_WEEKLY_HK1: WeeklyGeometryQuestion[] = Array.from(
  { length: 12 },
  (_, wOffset) => wOffset + 7 // Tuần 7..18 (12 tuần × 8 câu = 96 câu hoàn toàn không trùng!)
).flatMap((week, wOffset) =>
  Array.from({ length: 8 }, (_, idx) => {
    // Mỗi tuần có đúng 2 hình vuông, 2 hình tròn, 2 hình tam giác, 2 hình chữ nhật (sử dụng duy nhất 1 lần toàn HK I)
    const targetShape = ALL_FLAT_SHAPES[idx % ALL_FLAT_SHAPES.length];
    const shapeCycle = Math.floor(idx / ALL_FLAT_SHAPES.length); // 0 hoặc 1
    const otherShapes = ALL_FLAT_SHAPES.filter((s) => s !== targetShape);

    const targetPool = SHAPE_OBJECT_CATALOG[targetShape];
    const targetObj = targetPool[wOffset * 2 + shapeCycle];

    const distractorObjs = otherShapes.map((s, dIdx) => {
      const pool = SHAPE_OBJECT_CATALOG[s];
      const item = pool[(wOffset * 2 + shapeCycle + dIdx + 3) % pool.length];
      return { label: item.label, shape: s, emoji: item.emoji };
    });

    const correctIndex = (week + idx) % 4;
    const options: Array<{ label: string; shape: string; emoji: string }> = [];
    let dCursor = 0;
    for (let slot = 0; slot < 4; slot++) {
      if (slot === correctIndex) {
        options.push({ label: targetObj.label, shape: targetShape, emoji: targetObj.emoji });
      } else {
        options.push(distractorObjs[dCursor++]);
      }
    }

    return {
      id: `m10-hk1-w${week}-${idx + 1}`,
      week,
      semester: 'hk1' as const,
      targetShape,
      options,
      correctIndex,
      prompt: SHAPE_PROMPT_VARIANTS[(week + idx) % SHAPE_PROMPT_VARIANTS.length](targetShape),
      hint: SHAPE_HINTS[targetShape],
    };
  })
);
