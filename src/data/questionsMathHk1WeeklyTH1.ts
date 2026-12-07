/**
 * Ngân hàng câu hỏi theo từng tuần – Môn Toán lớp 1 – Học kì I (Tuần 1–18)
 * Mức độ 2 (Thông hiểu) – Nhóm 1:
 *  - math-5: Điền dấu so sánh (Tuần 4–18: 150 câu, 10 câu/tuần; PV 0–10)
 *  - math-6: Sắp xếp các số (Tuần 4–18: 150 câu, 10 câu/tuần; PV 0–10)
 *  - math-9: Tìm phép tính đúng (Tuần 9–18: 100 câu, 10 câu/tuần; Tuần 9–10 TUYỆT ĐỐI CHỈ PHÉP CỘNG!)
 *
 * Bảo đảm 100% chuẩn kiến thức KNTT, không lộ đáp án trong gợi ý, không có phép trừ ở Tuần 9–10.
 */

import type {
  SymbolCompareQuestion,
  OrderNumbersQuestion,
  EquationChoiceQuestion,
} from './questionsAll';

export interface WeeklySymbolCompareQuestion extends SymbolCompareQuestion {
  week: number;
  semester: 'hk1';
}

export interface WeeklyOrderNumbersQuestion extends OrderNumbersQuestion {
  week: number;
  semester: 'hk1';
}

export interface WeeklyEquationChoiceQuestion extends EquationChoiceQuestion {
  week: number;
  semester: 'hk1';
}

// ==================== MATH-5: ĐIỀN DẤU SO SÁNH (Tuần 4–18, 150 câu) ====================
const MATH5_WEEK_PAIRS: Record<number, Array<[number, number]>> = {
  // Tuần 4: Bài 4 – So sánh số PV 10
  4: [[2, 5], [6, 3], [4, 4], [0, 3], [7, 2], [5, 8], [9, 9], [10, 6], [1, 4], [8, 3]],
  5: [[3, 7], [8, 5], [6, 6], [4, 0], [9, 4], [2, 6], [7, 7], [10, 8], [3, 9], [5, 1]],
  6: [[1, 6], [7, 4], [5, 5], [0, 8], [10, 3], [4, 9], [8, 8], [6, 2], [2, 10], [9, 5]],
  7: [[4, 7], [9, 2], [3, 3], [5, 0], [8, 6], [1, 9], [10, 10], [7, 3], [3, 8], [6, 4]],
  8: [[2, 8], [10, 5], [7, 7], [0, 1], [9, 6], [3, 5], [4, 4], [8, 1], [6, 9], [5, 2]],
  9: [[5, 9], [8, 4], [2, 2], [6, 0], [10, 7], [4, 6], [9, 9], [7, 5], [1, 7], [9, 3]],
  10: [[3, 6], [7, 1], [8, 8], [0, 9], [9, 8], [2, 4], [5, 5], [10, 2], [6, 10], [8, 7]],
  11: [[4, 8], [9, 7], [1, 1], [7, 0], [6, 3], [5, 10], [6, 6], [10, 9], [2, 7], [8, 2]],
  12: [[1, 8], [6, 5], [9, 9], [0, 4], [10, 1], [3, 10], [3, 3], [7, 6], [4, 5], [9, 1]],
  13: [[2, 9], [8, 3], [4, 4], [10, 0], [7, 2], [5, 6], [10, 10], [9, 4], [1, 5], [6, 1]],
  14: [[3, 4], [9, 8], [7, 7], [0, 6], [10, 4], [2, 5], [2, 2], [8, 5], [7, 9], [5, 3]],
  15: [[4, 10], [7, 5], [6, 6], [8, 0], [9, 2], [1, 3], [8, 8], [10, 6], [5, 7], [6, 2]],
  16: [[2, 3], [10, 7], [5, 5], [0, 10], [8, 4], [3, 7], [9, 9], [9, 6], [4, 6], [7, 1]],
  17: [[1, 10], [8, 6], [10, 10], [9, 0], [7, 4], [6, 8], [4, 4], [10, 5], [3, 9], [9, 7]],
  18: [[5, 8], [10, 8], [0, 0], [6, 1], [9, 3], [4, 9], [7, 7], [8, 2], [7, 10], [10, 9]],
};

export const MATH5_WEEKLY_HK1: WeeklySymbolCompareQuestion[] = Object.entries(
  MATH5_WEEK_PAIRS
).flatMap(([weekStr, pairs]) => {
  const week = Number(weekStr);
  return pairs.map(([numA, numB], idx) => {
    const correctSymbol: '>' | '<' | '=' = numA > numB ? '>' : numA < numB ? '<' : '=';
    return {
      id: `m5-hk1-w${week}-${idx + 1}`,
      week,
      semester: 'hk1' as const,
      numA,
      numB,
      correctSymbol,
      prompt: `Bé hãy so sánh hai số và chọn dấu thích hợp: ${numA} ... ${numB}`,
      hint: 'Bé hãy đếm thứ tự từ 0 đến 10: số đứng sau lớn hơn số đứng trước; nếu hai số giống nhau thì chọn dấu bằng nhé!',
    };
  });
});

// ==================== MATH-6: SẮP XẾP CÁC SỐ (Tuần 4–18, 150 câu) ====================
interface OrderSpec {
  nums: [number, number, number, number];
  orderType: 'asc' | 'desc';
}

const MATH6_WEEK_SPECS: Record<number, OrderSpec[]> = {
  4: [
    { nums: [5, 2, 8, 1], orderType: 'asc' },
    { nums: [4, 9, 3, 6], orderType: 'desc' },
    { nums: [7, 0, 4, 2], orderType: 'asc' },
    { nums: [1, 8, 5, 10], orderType: 'desc' },
    { nums: [6, 3, 9, 2], orderType: 'asc' },
    { nums: [2, 7, 4, 9], orderType: 'desc' },
    { nums: [10, 5, 8, 3], orderType: 'asc' },
    { nums: [0, 6, 3, 8], orderType: 'desc' },
    { nums: [9, 1, 7, 4], orderType: 'asc' },
    { nums: [5, 10, 2, 7], orderType: 'desc' },
  ],
  5: [
    { nums: [8, 3, 6, 0], orderType: 'asc' },
    { nums: [2, 5, 9, 4], orderType: 'desc' },
    { nums: [9, 4, 7, 1], orderType: 'asc' },
    { nums: [3, 10, 6, 1], orderType: 'desc' },
    { nums: [7, 2, 10, 5], orderType: 'asc' },
    { nums: [4, 8, 0, 6], orderType: 'desc' },
    { nums: [6, 1, 8, 3], orderType: 'asc' },
    { nums: [1, 7, 9, 3], orderType: 'desc' },
    { nums: [10, 2, 6, 4], orderType: 'asc' },
    { nums: [5, 8, 10, 2], orderType: 'desc' },
  ],
  6: [
    { nums: [4, 0, 9, 3], orderType: 'asc' },
    { nums: [6, 2, 10, 7], orderType: 'desc' },
    { nums: [8, 5, 1, 7], orderType: 'asc' },
    { nums: [0, 4, 8, 2], orderType: 'desc' },
    { nums: [10, 6, 9, 2], orderType: 'asc' },
    { nums: [3, 9, 5, 7], orderType: 'desc' },
    { nums: [5, 2, 7, 0], orderType: 'asc' },
    { nums: [1, 6, 10, 4], orderType: 'desc' },
    { nums: [9, 3, 6, 1], orderType: 'asc' },
    { nums: [2, 8, 5, 9], orderType: 'desc' },
  ],
  7: [
    { nums: [7, 1, 5, 3], orderType: 'asc' },
    { nums: [4, 10, 2, 8], orderType: 'desc' },
    { nums: [6, 2, 9, 4], orderType: 'asc' },
    { nums: [0, 7, 3, 9], orderType: 'desc' },
    { nums: [10, 4, 8, 1], orderType: 'asc' },
    { nums: [5, 9, 1, 6], orderType: 'desc' },
    { nums: [8, 0, 6, 2], orderType: 'asc' },
    { nums: [3, 8, 10, 5], orderType: 'desc' },
    { nums: [9, 5, 7, 2], orderType: 'asc' },
    { nums: [2, 6, 4, 9], orderType: 'desc' },
  ],
  8: [
    { nums: [9, 2, 5, 0], orderType: 'asc' },
    { nums: [3, 7, 10, 1], orderType: 'desc' },
    { nums: [7, 4, 10, 3], orderType: 'asc' },
    { nums: [1, 5, 8, 2], orderType: 'desc' },
    { nums: [8, 1, 6, 4], orderType: 'asc' },
    { nums: [4, 9, 6, 10], orderType: 'desc' },
    { nums: [5, 0, 8, 3], orderType: 'asc' },
    { nums: [2, 7, 0, 5], orderType: 'desc' },
    { nums: [10, 3, 7, 6], orderType: 'asc' },
    { nums: [6, 10, 4, 8], orderType: 'desc' },
  ],
  9: [
    { nums: [6, 0, 4, 2], orderType: 'asc' },
    { nums: [5, 8, 3, 9], orderType: 'desc' },
    { nums: [9, 3, 8, 1], orderType: 'asc' },
    { nums: [2, 10, 4, 7], orderType: 'desc' },
    { nums: [7, 2, 9, 5], orderType: 'asc' },
    { nums: [0, 6, 9, 3], orderType: 'desc' },
    { nums: [10, 1, 5, 8], orderType: 'asc' },
    { nums: [4, 7, 2, 10], orderType: 'desc' },
    { nums: [8, 4, 10, 2], orderType: 'asc' },
    { nums: [1, 9, 5, 6], orderType: 'desc' },
  ],
  10: [
    { nums: [5, 1, 9, 4], orderType: 'asc' },
    { nums: [3, 8, 6, 10], orderType: 'desc' },
    { nums: [8, 2, 7, 0], orderType: 'asc' },
    { nums: [1, 6, 9, 4], orderType: 'desc' },
    { nums: [10, 5, 6, 2], orderType: 'asc' },
    { nums: [0, 5, 10, 3], orderType: 'desc' },
    { nums: [7, 3, 9, 1], orderType: 'asc' },
    { nums: [2, 9, 7, 4], orderType: 'desc' },
    { nums: [6, 0, 10, 5], orderType: 'asc' },
    { nums: [4, 8, 2, 9], orderType: 'desc' },
  ],
  11: [
    { nums: [9, 6, 2, 4], orderType: 'asc' },
    { nums: [2, 6, 10, 5], orderType: 'desc' },
    { nums: [7, 0, 8, 3], orderType: 'asc' },
    { nums: [4, 9, 1, 7], orderType: 'desc' },
    { nums: [10, 7, 3, 5], orderType: 'asc' },
    { nums: [0, 8, 5, 10], orderType: 'desc' },
    { nums: [6, 1, 9, 2], orderType: 'asc' },
    { nums: [3, 7, 9, 2], orderType: 'desc' },
    { nums: [8, 5, 10, 1], orderType: 'asc' },
    { nums: [1, 5, 8, 4], orderType: 'desc' },
  ],
  12: [
    { nums: [8, 4, 1, 6], orderType: 'asc' },
    { nums: [5, 10, 3, 8], orderType: 'desc' },
    { nums: [10, 2, 5, 9], orderType: 'asc' },
    { nums: [1, 7, 4, 10], orderType: 'desc' },
    { nums: [7, 3, 6, 0], orderType: 'asc' },
    { nums: [2, 8, 6, 9], orderType: 'desc' },
    { nums: [9, 1, 4, 7], orderType: 'asc' },
    { nums: [0, 4, 9, 6], orderType: 'desc' },
    { nums: [6, 2, 8, 5], orderType: 'asc' },
    { nums: [3, 10, 7, 5], orderType: 'desc' },
  ],
  13: [
    { nums: [7, 5, 1, 9], orderType: 'asc' },
    { nums: [4, 8, 10, 2], orderType: 'desc' },
    { nums: [9, 0, 6, 3], orderType: 'asc' },
    { nums: [2, 7, 9, 5], orderType: 'desc' },
    { nums: [10, 4, 2, 7], orderType: 'asc' },
    { nums: [1, 9, 3, 6], orderType: 'desc' },
    { nums: [8, 2, 5, 10], orderType: 'asc' },
    { nums: [0, 5, 8, 3], orderType: 'desc' },
    { nums: [6, 3, 10, 4], orderType: 'asc' },
    { nums: [5, 9, 7, 1], orderType: 'desc' },
  ],
  14: [
    { nums: [10, 3, 1, 6], orderType: 'asc' },
    { nums: [2, 6, 9, 0], orderType: 'desc' },
    { nums: [8, 0, 7, 4], orderType: 'asc' },
    { nums: [3, 10, 5, 8], orderType: 'desc' },
    { nums: [9, 5, 2, 8], orderType: 'asc' },
    { nums: [1, 4, 10, 7], orderType: 'desc' },
    { nums: [6, 4, 9, 1], orderType: 'asc' },
    { nums: [0, 7, 4, 10], orderType: 'desc' },
    { nums: [7, 2, 10, 6], orderType: 'asc' },
    { nums: [4, 9, 8, 3], orderType: 'desc' },
  ],
  15: [
    { nums: [9, 4, 0, 7], orderType: 'asc' },
    { nums: [1, 8, 6, 10], orderType: 'desc' },
    { nums: [6, 3, 8, 2], orderType: 'asc' },
    { nums: [5, 9, 2, 7], orderType: 'desc' },
    { nums: [10, 1, 9, 4], orderType: 'asc' },
    { nums: [0, 6, 8, 4], orderType: 'desc' },
    { nums: [7, 2, 5, 10], orderType: 'asc' },
    { nums: [3, 9, 4, 6], orderType: 'desc' },
    { nums: [8, 3, 10, 5], orderType: 'asc' },
    { nums: [2, 10, 8, 5], orderType: 'desc' },
  ],
  16: [
    { nums: [8, 1, 9, 5], orderType: 'asc' },
    { nums: [4, 10, 6, 1], orderType: 'desc' },
    { nums: [10, 6, 2, 8], orderType: 'asc' },
    { nums: [0, 9, 3, 5], orderType: 'desc' },
    { nums: [7, 4, 0, 9], orderType: 'asc' },
    { nums: [2, 5, 10, 7], orderType: 'desc' },
    { nums: [9, 2, 6, 3], orderType: 'asc' },
    { nums: [1, 7, 10, 4], orderType: 'desc' },
    { nums: [5, 0, 8, 6], orderType: 'asc' },
    { nums: [3, 8, 9, 2], orderType: 'desc' },
  ],
  17: [
    { nums: [10, 5, 0, 7], orderType: 'asc' },
    { nums: [1, 6, 10, 8], orderType: 'desc' },
    { nums: [9, 3, 7, 2], orderType: 'asc' },
    { nums: [0, 8, 4, 9], orderType: 'desc' },
    { nums: [8, 2, 10, 4], orderType: 'asc' },
    { nums: [3, 7, 10, 6], orderType: 'desc' },
    { nums: [6, 1, 8, 5], orderType: 'asc' },
    { nums: [2, 9, 5, 10], orderType: 'desc' },
    { nums: [7, 0, 9, 3], orderType: 'asc' },
    { nums: [4, 10, 7, 1], orderType: 'desc' },
  ],
  18: [
    { nums: [9, 1, 10, 4], orderType: 'asc' },
    { nums: [2, 8, 10, 0], orderType: 'desc' },
    { nums: [7, 3, 10, 1], orderType: 'asc' },
    { nums: [0, 5, 9, 7], orderType: 'desc' },
    { nums: [8, 0, 5, 9], orderType: 'asc' },
    { nums: [3, 10, 6, 8], orderType: 'desc' },
    { nums: [10, 4, 7, 2], orderType: 'asc' },
    { nums: [1, 9, 4, 8], orderType: 'desc' },
    { nums: [6, 2, 9, 0], orderType: 'asc' },
    { nums: [5, 10, 8, 3], orderType: 'desc' },
  ],
};

export const MATH6_WEEKLY_HK1: WeeklyOrderNumbersQuestion[] = Object.entries(
  MATH6_WEEK_SPECS
).flatMap(([weekStr, specs]) => {
  const week = Number(weekStr);
  return specs.map((s, idx) => {
    const correctOrder =
      s.orderType === 'asc'
        ? [...s.nums].sort((a, b) => a - b)
        : [...s.nums].sort((a, b) => b - a);
    const labelDir = s.orderType === 'asc' ? 'từ bé đến lớn' : 'từ lớn đến bé';
    return {
      id: `m6-hk1-w${week}-${idx + 1}`,
      week,
      semester: 'hk1' as const,
      numbers: [...s.nums],
      orderType: s.orderType,
      correctOrder,
      prompt: `Bé hãy sắp xếp các số sau theo thứ tự ${labelDir}: ${s.nums.join(', ')}`,
      hint:
        s.orderType === 'asc'
          ? 'Bé tìm số nhỏ nhất chọn trước, rồi lần lượt đến các số lớn hơn cho đến số lớn nhất nhé!'
          : 'Bé tìm số lớn nhất chọn trước, rồi lần lượt đến các số nhỏ hơn cho đến số bé nhất nhé!',
    };
  });
});

// ==================== MATH-9: TÌM PHÉP TÍNH ĐÚNG (Tuần 9–18, 100 câu) ====================
// TUYỆT ĐỐI: Tuần 9 và Tuần 10 CHỈ dùng phép cộng (+) trong cả đáp án đúng lẫn 3 phương án nhiễu!
interface EqStorySpec {
  op: '+' | '-';
  a: number;
  b: number;
  icon: string;
  story: string;
}

function buildEquationOptions(op: '+' | '-', a: number, b: number, allowSub: boolean): {
  correctEquation: string;
  options: string[];
} {
  const res = op === '+' ? a + b : a - b;
  const correctEquation = `${a} ${op} ${b} = ${res}`;
  const set = new Set<string>([correctEquation]);

  const candidates: string[] = [];
  if (!allowSub) {
    // Tuần 9–10: TẤT CẢ phương án nhiễu đều là phép cộng (+), không xuất hiện dấu trừ (-)
    const wrongSum1 = res < 10 ? res + 1 : res - 1;
    const wrongSum2 = res > 1 ? res - 1 : res + 2;
    const altB = b < 5 && a + b + 1 <= 10 ? b + 1 : Math.max(0, b - 1);
    const altA = a < 5 && a + 1 + b <= 10 ? a + 1 : Math.max(1, a - 1);
    candidates.push(
      `${a} + ${b} = ${wrongSum1}`,
      `${a} + ${altB} = ${a + altB}`,
      `${altA} + ${b} = ${altA + b}`,
      `${a} + ${b} = ${wrongSum2}`,
      `${a} + ${b} = ${res === 10 ? 8 : res + 2}`,
      `${Math.max(1, a - 1)} + ${Math.max(1, b - 1)} = ${Math.max(1, a - 1) + Math.max(1, b - 1)}`
    );
  } else if (op === '+') {
    const big = Math.max(a, b);
    const small = Math.min(a, b);
    const wrongSum = res < 10 ? res + 1 : res - 1;
    candidates.push(
      `${big} - ${small} = ${big - small}`,
      `${a} + ${b} = ${wrongSum}`,
      `${res} - ${b} = ${Math.max(0, a - 1)}`,
      `${a} + ${Math.max(0, b - 1)} = ${a + Math.max(0, b - 1)}`
    );
  } else {
    const wrongDiff = res > 0 ? res - 1 : res + 1;
    const addRes = a + b <= 10 ? a + b : Math.min(10, a + 1);
    candidates.push(
      a + b <= 10 ? `${a} + ${b} = ${a + b}` : `${a} - ${Math.max(1, b - 1)} = ${a - Math.max(1, b - 1)}`,
      `${a} - ${b} = ${wrongDiff}`,
      `${a} - ${b} = ${res < 9 ? res + 1 : res - 2}`,
      `${a} - ${Math.min(a, b + 1)} = ${Math.max(0, a - Math.min(a, b + 1))}`,
      `${b} + ${res} = ${addRes === res ? Math.min(10, b + res + 1) : addRes}`
    );
  }

  for (const c of candidates) {
    if (c !== correctEquation && !set.has(c)) {
      set.add(c);
    }
    if (set.size === 4) break;
  }

  // Fallback bảo đảm luôn đủ 4 phương án khác nhau
  for (let k = 0; k <= 10 && set.size < 4; k++) {
    const eq = `${a} ${allowSub ? op : '+'} ${b} = ${k}`;
    if (eq !== correctEquation) set.add(eq);
  }

  return {
    correctEquation,
    options: Array.from(set),
  };
}

const ADD_STORY_TEMPLATES: Array<(a: number, b: number) => { icon: string; story: string }> = [
  (a, b) => ({ icon: '🐝', story: `Trong vườn hoa có ${a} chú ong vàng, lát sau có thêm ${b} chú ong nữa bay tới.` }),
  (a, b) => ({ icon: '🍎', story: `Trên đĩa có ${a} quả táo đỏ, mẹ đặt thêm ${b} quả táo nữa lên đĩa.` }),
  (a, b) => ({ icon: '🐦', story: `Trên cành có ${a} chú chim, có thêm ${b} chú chim khác bay đến đậu cùng.` }),
  (a, b) => ({ icon: '🎈', story: `Bé cầm ${a} quả bóng bay đỏ và ${b} quả bóng bay xanh.` }),
  (a, b) => ({ icon: '📘', story: `Trên bàn có ${a} quyển vở ô ly, bạn Mai để thêm ${b} quyển vở nữa.` }),
  (a, b) => ({ icon: '🐠', story: `Bể cá có ${a} chú cá vàng, bố thả thêm ${b} chú cá mới vào bể.` }),
  (a, b) => ({ icon: '🌻', story: `Bồn hoa có ${a} bông hoa nở sáng nay và ${b} bông hoa nở buổi chiều.` }),
  (a, b) => ({ icon: '🍪', story: `Đĩa trái có ${a} chiếc bánh quy, đĩa phải có ${b} chiếc bánh quy.` }),
  (a, b) => ({ icon: '🚗', story: `Bạn Nam có ${a} chiếc ô tô đồ chơi, ông tặng thêm cho Nam ${b} chiếc nữa.` }),
  (a, b) => ({ icon: '⭐', story: `Tổ Một được ${a} ngôi sao thi đua và được cô thưởng thêm ${b} ngôi sao nữa.` }),
];

const SUB_STORY_TEMPLATES: Array<(a: number, b: number) => { icon: string; story: string }> = [
  (a, b) => ({ icon: '🍓', story: `Trên đĩa có ${a} quả dâu tây, bé ăn hết ${b} quả dâu tây.` }),
  (a, b) => ({ icon: '🎈', story: `Bé cầm ${a} quả bóng bay, có ${b} quả bóng bay vút lên trời.` }),
  (a, b) => ({ icon: '🐦', story: `Trên cành cây có ${a} chú chim, sau đó ${b} chú chim bay đi kiếm ăn.` }),
  (a, b) => ({ icon: '🍪', story: `Trong hộp có ${a} chiếc bánh quy, bé chia cho bạn ${b} chiếc bánh.` }),
  (a, b) => ({ icon: '✏️', story: `Bạn Hoa có ${a} chiếc bút chì, Hoa cho bạn mượn ${b} chiếc bút chì.` }),
  (a, b) => ({ icon: '🦆', story: `Dưới ao có ${a} chú vịt đang bơi, có ${b} chú vịt lên bờ nghỉ ngơi.` }),
  (a, b) => ({ icon: '🍬', story: `Bé có ${a} viên kẹo ngọt, bé biếu em nhỏ ${b} viên kẹo.` }),
  (a, b) => ({ icon: '🌻', story: `Trong lọ có ${a} bông hoa, cô giáo lấy bớt ${b} bông hoa cắm sang lọ khác.` }),
  (a, b) => ({ icon: '🍎', story: `Giỏ quả có ${a} quả táo chín, cả nhà đã ăn hết ${b} quả táo.` }),
  (a, b) => ({ icon: '🦋', story: `Trong vườn có ${a} chú bướm đang đậu trên hoa, ${b} chú bướm vỗ cánh bay đi.` }),
];

const MATH9_WEEK_RAW: Record<number, Array<{ op: '+' | '-'; a: number; b: number }>> = {
  // Tuần 9: CHỈ PHÉP CỘNG PV 10
  9: [
    { op: '+', a: 2, b: 1 }, { op: '+', a: 3, b: 1 }, { op: '+', a: 2, b: 2 },
    { op: '+', a: 3, b: 2 }, { op: '+', a: 4, b: 1 }, { op: '+', a: 4, b: 2 },
    { op: '+', a: 3, b: 3 }, { op: '+', a: 5, b: 2 }, { op: '+', a: 4, b: 3 },
    { op: '+', a: 5, b: 3 },
  ],
  // Tuần 10: CHỈ PHÉP CỘNG PV 10 (kể cả cộng 0 và tổng 10)
  10: [
    { op: '+', a: 6, b: 2 }, { op: '+', a: 5, b: 4 }, { op: '+', a: 7, b: 2 },
    { op: '+', a: 6, b: 4 }, { op: '+', a: 5, b: 5 }, { op: '+', a: 8, b: 2 },
    { op: '+', a: 7, b: 3 }, { op: '+', a: 4, b: 6 }, { op: '+', a: 6, b: 0 },
    { op: '+', a: 3, b: 7 },
  ],
  // Tuần 11: Bắt đầu học phép trừ PV 10 (6 trừ + 4 cộng)
  11: [
    { op: '-', a: 5, b: 2 }, { op: '-', a: 6, b: 2 }, { op: '-', a: 7, b: 3 },
    { op: '-', a: 8, b: 3 }, { op: '-', a: 9, b: 4 }, { op: '-', a: 4, b: 1 },
    { op: '+', a: 4, b: 5 }, { op: '+', a: 6, b: 3 }, { op: '+', a: 2, b: 7 },
    { op: '+', a: 5, b: 5 },
  ],
  // Tuần 12: Củng cố phép trừ PV 10 (6 trừ + 4 cộng)
  12: [
    { op: '-', a: 10, b: 3 }, { op: '-', a: 10, b: 4 }, { op: '-', a: 9, b: 5 },
    { op: '-', a: 8, b: 5 }, { op: '-', a: 7, b: 4 }, { op: '-', a: 6, b: 0 },
    { op: '+', a: 3, b: 6 }, { op: '+', a: 7, b: 2 }, { op: '+', a: 8, b: 1 },
    { op: '+', a: 4, b: 4 },
  ],
  // Tuần 13: Bảng cộng, bảng trừ PV 10 (5 cộng + 5 trừ)
  13: [
    { op: '+', a: 2, b: 8 }, { op: '-', a: 10, b: 2 }, { op: '+', a: 4, b: 5 },
    { op: '-', a: 9, b: 3 }, { op: '+', a: 6, b: 3 }, { op: '-', a: 8, b: 4 },
    { op: '+', a: 3, b: 5 }, { op: '-', a: 7, b: 2 }, { op: '+', a: 7, b: 3 },
    { op: '-', a: 10, b: 6 },
  ],
  // Tuần 14: Luyện tập chung bảng cộng trừ PV 10
  14: [
    { op: '+', a: 5, b: 3 }, { op: '-', a: 9, b: 6 }, { op: '+', a: 6, b: 4 },
    { op: '-', a: 10, b: 5 }, { op: '+', a: 1, b: 8 }, { op: '-', a: 8, b: 2 },
    { op: '+', a: 3, b: 4 }, { op: '-', a: 7, b: 5 }, { op: '+', a: 2, b: 6 },
    { op: '-', a: 10, b: 7 },
  ],
  15: [
    { op: '+', a: 4, b: 6 }, { op: '-', a: 10, b: 4 }, { op: '+', a: 5, b: 2 },
    { op: '-', a: 8, b: 6 }, { op: '+', a: 7, b: 1 }, { op: '-', a: 9, b: 2 },
    { op: '+', a: 3, b: 6 }, { op: '-', a: 6, b: 3 }, { op: '+', a: 8, b: 2 },
    { op: '-', a: 10, b: 8 },
  ],
  16: [
    { op: '+', a: 2, b: 5 }, { op: '-', a: 9, b: 7 }, { op: '+', a: 6, b: 2 },
    { op: '-', a: 10, b: 1 }, { op: '+', a: 3, b: 7 }, { op: '-', a: 8, b: 3 },
    { op: '+', a: 5, b: 4 }, { op: '-', a: 7, b: 6 }, { op: '+', a: 4, b: 3 },
    { op: '-', a: 9, b: 4 },
  ],
  17: [
    { op: '+', a: 6, b: 4 }, { op: '-', a: 10, b: 3 }, { op: '+', a: 5, b: 5 },
    { op: '-', a: 9, b: 5 }, { op: '+', a: 7, b: 2 }, { op: '-', a: 8, b: 5 },
    { op: '+', a: 4, b: 5 }, { op: '-', a: 7, b: 3 }, { op: '+', a: 1, b: 9 },
    { op: '-', a: 10, b: 9 },
  ],
  18: [
    { op: '+', a: 3, b: 6 }, { op: '-', a: 10, b: 6 }, { op: '+', a: 4, b: 6 },
    { op: '-', a: 9, b: 3 }, { op: '+', a: 7, b: 3 }, { op: '-', a: 8, b: 4 },
    { op: '+', a: 2, b: 8 }, { op: '-', a: 10, b: 5 }, { op: '+', a: 5, b: 3 },
    { op: '-', a: 9, b: 8 },
  ],
};

export const MATH9_WEEKLY_HK1: WeeklyEquationChoiceQuestion[] = Object.entries(
  MATH9_WEEK_RAW
).flatMap(([weekStr, items]) => {
  const week = Number(weekStr);
  const allowSub = week >= 11;
  return items.map((item, idx) => {
    const templateList = item.op === '+' ? ADD_STORY_TEMPLATES : SUB_STORY_TEMPLATES;
    const { icon, story } = templateList[(week * 3 + idx) % templateList.length](item.a, item.b);
    const { correctEquation, options } = buildEquationOptions(item.op, item.a, item.b, allowSub);
    const prompt =
      item.op === '+'
        ? 'Bé hãy chọn phép tính đúng để tìm tổng số lượng có tất cả:'
        : 'Bé hãy chọn phép tính đúng để tìm số lượng còn lại:';
    const hint =
      item.op === '+'
        ? 'Có thêm hoặc gộp lại hai nhóm là dùng phép tính cộng (+). Bé kiểm tra thật kỹ kết quả phép cộng nhé!'
        : 'Ăn hết, bay đi hoặc cho bớt đi là dùng phép tính trừ (-). Bé kiểm tra thật kỹ số ban đầu trừ số bớt đi nhé!';
    return {
      id: `m9-hk1-w${week}-${idx + 1}`,
      week,
      semester: 'hk1' as const,
      story,
      icon,
      correctEquation,
      options,
      prompt,
      hint,
    };
  });
});
