/**
 * Ngân hàng câu hỏi theo từng tuần – Môn Toán lớp 1 – Học kì I (Tuần 1–18)
 * Mức độ 1 (Nhận biết) – Nhóm 1:
 *  - math-1: Bé vui đếm số (Tuần 1–18: 180 câu, 10 câu/tuần; Tuần 1 tuyệt đối chỉ PV 0–5!)
 *  - math-2: Tìm số còn thiếu (Tuần 1–18: 180 câu, 10 câu/tuần; Tuần 1 tuyệt đối chỉ PV 0–5!)
 *  - math-3: Ghép số với nhóm đồ vật (Tuần 1–18: 180 câu, 10 câu/tuần; Tuần 1 tuyệt đối chỉ PV 1–5!)
 *
 * Quy chuẩn nghiêm ngặt:
 *  - Bám sát phân phối chương trình Toán 1 KNTT (Toan_TV_khoi_1_73287ee5.pdf, trang 24–29).
 *  - Mọi câu hỏi đều mang trường `week` (1..18) và `semester: 'hk1'`.
 *  - Tuyệt đối KHÔNG lộ đáp án trong gợi ý (`hint`).
 *  - Mọi phương án trong Tuần 1 chỉ nằm trong 0..5; Tuần 2–18 nằm trong 0..10.
 */

import type { DemSoQuestion } from './questions';
import type { MissingNumberQuestion, GroupMatchQuestion } from './questionsAll';

export interface WeeklyDemSoQuestion extends DemSoQuestion {
  week: number;
  semester: 'hk1';
}

export interface WeeklyMissingNumberQuestion extends MissingNumberQuestion {
  week: number;
  semester: 'hk1';
}

export interface WeeklyGroupMatchQuestion extends GroupMatchQuestion {
  week: number;
  semester: 'hk1';
}

function makeBoundedOptions(correct: number, minVal: number, maxVal: number, seed: number): number[] {
  const set = new Set<number>([correct]);
  const offsets = seed % 2 === 0 ? [-1, 1, -2, 2, 3, -3] : [1, -1, 2, -2, -3, 3];
  for (const d of offsets) {
    const v = correct + d;
    if (v >= minVal && v <= maxVal && v !== correct) {
      set.add(v);
    }
    if (set.size === 4) break;
  }
  for (let v = minVal; v <= maxVal && set.size < 4; v++) {
    set.add(v);
  }
  return Array.from(set).sort((a, b) => a - b);
}

// ==================== MATH-1: BÉ VUI ĐẾM SỐ (Tuần 1–18, 180 câu không trùng) ====================
const DEM_SO_SCENES: Record<
  DemSoQuestion['itemType'],
  { prompts: string[]; zeroPrompt: string; hint: string; zeroHint: string }
> = {
  bee: {
    prompts: [
      'Có bao nhiêu chú ong vàng?',
      'Đếm xem có bao nhiêu chú ong vàng?',
      'Trong hình có mấy chú ong vàng?',
      'Có tất cả bao nhiêu chú ong vàng?',
    ],
    zeroPrompt: 'Trên chiếc lá sen có bao nhiêu chú ong vàng?',
    hint: 'Chạm vào từng chú ong vàng từ trái sang phải để đánh dấu khi đếm nhé!',
    zeroHint: 'Quan sát kỹ chiếc lá sen xem có chú ong vàng nào không nhé!',
  },
  apple: {
    prompts: [
      'Có bao nhiêu quả táo?',
      'Đếm xem có bao nhiêu quả táo đỏ?',
      'Trong hình có mấy quả táo?',
      'Có tất cả bao nhiêu quả táo?',
    ],
    zeroPrompt: 'Trong hình có bao nhiêu quả táo?',
    hint: 'Chạm vào từng quả táo từ trái sang phải để đánh dấu khi đếm nhé!',
    zeroHint: 'Quan sát kỹ khung hình xem có quả táo nào không nhé!',
  },
  strawberry: {
    prompts: [
      'Có bao nhiêu quả dâu tây?',
      'Đếm xem có bao nhiêu quả dâu tây?',
      'Trong hình có mấy quả dâu tây?',
      'Có tất cả bao nhiêu quả dâu tây?',
    ],
    zeroPrompt: 'Trong hình có bao nhiêu quả dâu tây?',
    hint: 'Chạm vào từng quả dâu tây từ trái sang phải để không đếm sót nhé!',
    zeroHint: 'Quan sát kỹ khung hình xem có quả dâu tây nào không nhé!',
  },
  carrot: {
    prompts: [
      'Có bao nhiêu củ cà rốt?',
      'Đếm xem có bao nhiêu củ cà rốt?',
      'Trong hình có mấy củ cà rốt?',
      'Có tất cả bao nhiêu củ cà rốt?',
    ],
    zeroPrompt: 'Trong hình có bao nhiêu củ cà rốt?',
    hint: 'Chạm vào từng củ cà rốt từ trái sang phải rồi đếm thật cẩn thận nhé!',
    zeroHint: 'Quan sát kỹ khung hình xem có củ cà rốt nào không nhé!',
  },
  flower: {
    prompts: [
      'Có bao nhiêu bông hoa?',
      'Đếm xem có bao nhiêu bông hoa hướng dương?',
      'Trong hình có mấy bông hoa?',
      'Có tất cả bao nhiêu bông hoa?',
    ],
    zeroPrompt: 'Trong hình có bao nhiêu bông hoa hướng dương?',
    hint: 'Chạm vào từng bông hoa từ trái sang phải để đánh dấu khi đếm nhé!',
    zeroHint: 'Quan sát kỹ khung hình xem có bông hoa nào không nhé!',
  },
  star: {
    prompts: [
      'Có bao nhiêu ngôi sao?',
      'Đếm xem có bao nhiêu ngôi sao?',
      'Trong hình có mấy ngôi sao?',
      'Có tất cả bao nhiêu ngôi sao?',
    ],
    zeroPrompt: 'Trong hình có bao nhiêu ngôi sao?',
    hint: 'Chạm vào từng ngôi sao từ trái sang phải để không đếm lặp nhé!',
    zeroHint: 'Quan sát kỹ khung hình xem có ngôi sao nào không nhé!',
  },
  banana: {
    prompts: [
      'Có bao nhiêu quả chuối vàng?',
      'Đếm xem có bao nhiêu quả chuối?',
      'Trong hình có mấy quả chuối?',
      'Có tất cả bao nhiêu quả chuối?',
    ],
    zeroPrompt: 'Trong hình có bao nhiêu quả chuối?',
    hint: 'Chạm vào từng quả chuối từ trái sang phải để đếm thật chính xác nhé!',
    zeroHint: 'Quan sát kỹ khung hình xem có quả chuối nào không nhé!',
  },
  orange: {
    prompts: [
      'Có bao nhiêu quả cam chín?',
      'Đếm xem có bao nhiêu quả cam?',
      'Trong hình có mấy quả cam?',
      'Có tất cả bao nhiêu quả cam?',
    ],
    zeroPrompt: 'Trong hình có bao nhiêu quả cam?',
    hint: 'Chạm vào từng quả cam từ trái sang phải để không bỏ sót nhé!',
    zeroHint: 'Quan sát kỹ khung hình xem có quả cam nào không nhé!',
  },
  watermelon: {
    prompts: [
      'Có bao nhiêu miếng dưa hấu?',
      'Đếm xem có bao nhiêu miếng dưa hấu đỏ?',
      'Trong hình có mấy miếng dưa hấu?',
      'Có tất cả bao nhiêu miếng dưa hấu?',
    ],
    zeroPrompt: 'Trong hình có bao nhiêu miếng dưa hấu?',
    hint: 'Chạm vào từng miếng dưa hấu từ trái sang phải để đánh dấu khi đếm nhé!',
    zeroHint: 'Quan sát kỹ khung hình xem có miếng dưa hấu nào không nhé!',
  },
  grape: {
    prompts: [
      'Có bao nhiêu chùm nho tím?',
      'Đếm xem có bao nhiêu chùm nho?',
      'Trong hình có mấy chùm nho?',
      'Có tất cả bao nhiêu chùm nho?',
    ],
    zeroPrompt: 'Trong hình có bao nhiêu chùm nho?',
    hint: 'Chạm vào từng chùm nho từ trái sang phải rồi đọc kết quả nhé!',
    zeroHint: 'Quan sát kỹ khung hình xem có chùm nho nào không nhé!',
  },
  butterfly: {
    prompts: [
      'Có bao nhiêu chú bướm xinh?',
      'Đếm xem có bao nhiêu chú bướm?',
      'Trong hình có mấy chú bướm?',
      'Có tất cả bao nhiêu chú bướm?',
    ],
    zeroPrompt: 'Trong hình có bao nhiêu chú bướm?',
    hint: 'Chạm vào từng chú bướm từ trái sang phải để đánh dấu khi đếm nhé!',
    zeroHint: 'Quan sát kỹ khung hình xem có chú bướm nào không nhé!',
  },
  fish: {
    prompts: [
      'Có bao nhiêu chú cá vàng?',
      'Đếm xem có bao nhiêu chú cá?',
      'Trong hình có mấy chú cá?',
      'Có tất cả bao nhiêu chú cá?',
    ],
    zeroPrompt: 'Trong hình có bao nhiêu chú cá?',
    hint: 'Chạm vào từng chú cá từ trái sang phải để không đếm sót nhé!',
    zeroHint: 'Quan sát kỹ khung hình xem có chú cá nào không nhé!',
  },
  duck: {
    prompts: [
      'Có bao nhiêu chú vịt con?',
      'Đếm xem có bao nhiêu chú vịt?',
      'Trong hình có mấy chú vịt?',
      'Có tất cả bao nhiêu chú vịt?',
    ],
    zeroPrompt: 'Trong hình có bao nhiêu chú vịt?',
    hint: 'Chạm vào từng chú vịt từ trái sang phải để đánh dấu khi đếm nhé!',
    zeroHint: 'Quan sát kỹ khung hình xem có chú vịt nào không nhé!',
  },
  chick: {
    prompts: [
      'Có bao nhiêu chú gà con?',
      'Đếm xem có bao nhiêu chú gà con?',
      'Trong hình có mấy chú gà con?',
      'Có tất cả bao nhiêu chú gà con?',
    ],
    zeroPrompt: 'Trong hình có bao nhiêu chú gà con?',
    hint: 'Chạm vào từng chú gà con từ trái sang phải rồi đếm thật cẩn thận nhé!',
    zeroHint: 'Quan sát kỹ khung hình xem có chú gà con nào không nhé!',
  },
  rabbit: {
    prompts: [
      'Có bao nhiêu chú thỏ trắng?',
      'Đếm xem có bao nhiêu chú thỏ?',
      'Trong hình có mấy chú thỏ?',
      'Có tất cả bao nhiêu chú thỏ?',
    ],
    zeroPrompt: 'Trong hình có bao nhiêu chú thỏ?',
    hint: 'Chạm vào từng chú thỏ từ trái sang phải để đánh dấu khi đếm nhé!',
    zeroHint: 'Quan sát kỹ khung hình xem có chú thỏ nào không nhé!',
  },
  balloon: {
    prompts: [
      'Có bao nhiêu quả bóng bay?',
      'Đếm xem có bao nhiêu quả bóng bay?',
      'Trong hình có mấy quả bóng bay?',
      'Có tất cả bao nhiêu quả bóng bay?',
    ],
    zeroPrompt: 'Trong hình có bao nhiêu quả bóng bay?',
    hint: 'Chạm vào từng quả bóng bay từ trái sang phải để không đếm lặp nhé!',
    zeroHint: 'Quan sát kỹ khung hình xem có quả bóng bay nào không nhé!',
  },
  pencil: {
    prompts: [
      'Có bao nhiêu chiếc bút chì?',
      'Đếm xem có bao nhiêu chiếc bút chì?',
      'Trong hình có mấy chiếc bút chì?',
      'Có tất cả bao nhiêu chiếc bút chì?',
    ],
    zeroPrompt: 'Trong hình có bao nhiêu chiếc bút chì?',
    hint: 'Chạm vào từng chiếc bút chì từ trái sang phải để đếm thật đúng nhé!',
    zeroHint: 'Quan sát kỹ khung hình xem có chiếc bút chì nào không nhé!',
  },
  book: {
    prompts: [
      'Có bao nhiêu quyển sách?',
      'Đếm xem có bao nhiêu quyển sách?',
      'Trong hình có mấy quyển sách?',
      'Có tất cả bao nhiêu quyển sách?',
    ],
    zeroPrompt: 'Trong hình có bao nhiêu quyển sách?',
    hint: 'Chạm vào từng quyển sách từ trái sang phải để đánh dấu khi đếm nhé!',
    zeroHint: 'Quan sát kỹ khung hình xem có quyển sách nào không nhé!',
  },
  leaf: {
    prompts: [
      'Có bao nhiêu chiếc lá xanh?',
      'Đếm xem có bao nhiêu chiếc lá?',
      'Trong hình có mấy chiếc lá?',
      'Có tất cả bao nhiêu chiếc lá?',
    ],
    zeroPrompt: 'Trong hình có bao nhiêu chiếc lá?',
    hint: 'Chạm vào từng chiếc lá từ trái sang phải rồi đếm thật cẩn thận nhé!',
    zeroHint: 'Quan sát kỹ khung hình xem có chiếc lá nào không nhé!',
  },
  cupcake: {
    prompts: [
      'Có bao nhiêu chiếc bánh ngọt?',
      'Đếm xem có bao nhiêu chiếc bánh?',
      'Trong hình có mấy chiếc bánh ngọt?',
      'Có tất cả bao nhiêu chiếc bánh ngọt?',
    ],
    zeroPrompt: 'Trong hình có bao nhiêu chiếc bánh ngọt?',
    hint: 'Chạm vào từng chiếc bánh ngọt từ trái sang phải để không đếm sót nhé!',
    zeroHint: 'Quan sát kỹ khung hình xem có chiếc bánh ngọt nào không nhé!',
  },
};

const DEM_SO_TYPES: DemSoQuestion['itemType'][] = [
  'bee',
  'apple',
  'strawberry',
  'carrot',
  'flower',
  'star',
  'banana',
  'orange',
  'watermelon',
  'grape',
  'butterfly',
  'fish',
  'duck',
  'chick',
  'rabbit',
  'balloon',
  'pencil',
  'book',
  'leaf',
  'cupcake',
];

// Phân bố số lượng đếm riêng cho từng tuần (10 câu/tuần; mỗi số xuất hiện tối đa 18 lần <= 20 loại đồ vật -> 180/180 câu duy nhất!)
const MATH1_WEEK_COUNTS: Record<number, number[]> = {
  // Tuần 1: TUYỆT ĐỐI CHỈ 0..5 (Bài 1: Các số 0, 1, 2, 3, 4, 5)
  1: [0, 1, 2, 3, 4, 5, 1, 2, 3, 4],
  // Tuần 2: Học 6, 7, 8, 9, 10 (nhấn mạnh 6..10)
  2: [6, 7, 8, 9, 10, 6, 7, 8, 9, 10],
  // Tuần 3: Củng cố 0..10
  3: [0, 3, 5, 6, 7, 8, 9, 10, 4, 8],
  // Tuần 4: Đếm chính xác 0..10 phục vụ so sánh số
  4: [1, 2, 4, 5, 6, 7, 8, 9, 10, 7],
  // Tuần 5: Đếm 1..10 phục vụ tách gộp
  5: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
  // Tuần 6: Luyện tập chung PV 10
  6: [0, 2, 3, 5, 6, 7, 8, 9, 10, 4],
  // Tuần 7: Ôn đếm 0..10 kết hợp chủ đề hình học
  7: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
  // Tuần 8: Đếm nhóm đồ vật 0..10
  8: [0, 1, 3, 4, 5, 6, 7, 8, 9, 10],
  // Tuần 9: Đếm 1..10 hỗ trợ phép cộng
  9: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
  // Tuần 10: Đếm 0..10 (kể cả số 0)
  10: [0, 1, 2, 4, 5, 6, 7, 8, 9, 10],
  // Tuần 11: Đếm nhanh 1..10 hỗ trợ phép trừ
  11: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
  // Tuần 12: Đếm 0..10
  12: [0, 2, 3, 4, 5, 6, 7, 8, 9, 10],
  // Tuần 13: Đếm thành thạo 1..10
  13: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
  // Tuần 14: Luyện tập chung đếm PV 10
  14: [0, 1, 3, 4, 5, 6, 7, 8, 9, 10],
  // Tuần 15: Đếm 1..10
  15: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
  // Tuần 16: Đếm 0..10
  16: [0, 1, 2, 3, 5, 6, 7, 8, 9, 10],
  // Tuần 17: Ôn tập các số trong phạm vi 10
  17: [0, 1, 2, 3, 4, 6, 7, 8, 9, 10],
  // Tuần 18: Ôn tập tổng hợp cuối HK I
  18: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
};

function buildUniqueMath1WeeklyHk1(): WeeklyDemSoQuestion[] {
  const usedPairs = new Set<string>();
  const result: WeeklyDemSoQuestion[] = [];

  for (let week = 1; week <= 18; week++) {
    const counts = MATH1_WEEK_COUNTS[week] || [];
    const maxOpt = week === 1 ? 5 : 10;

    counts.forEach((count, idx) => {
      const startOffset = (week * 5 + idx * 3) % DEM_SO_TYPES.length;
      let pickedType = DEM_SO_TYPES[startOffset];
      for (let step = 0; step < DEM_SO_TYPES.length; step++) {
        const candidate = DEM_SO_TYPES[(startOffset + step) % DEM_SO_TYPES.length];
        const key = `${count}|${candidate}`;
        if (!usedPairs.has(key)) {
          pickedType = candidate;
          usedPairs.add(key);
          break;
        }
      }

      const scene = DEM_SO_SCENES[pickedType];
      const prompt =
        count === 0
          ? scene.zeroPrompt
          : scene.prompts[(week + idx) % scene.prompts.length];
      const hint = count === 0 ? scene.zeroHint : scene.hint;

      result.push({
        id: `m1-hk1-w${week}-${idx + 1}`,
        week,
        semester: 'hk1' as const,
        itemType: pickedType,
        count,
        options: makeBoundedOptions(count, 0, maxOpt, week + idx),
        prompt,
        hint,
      });
    });
  }

  return result;
}

export const MATH1_WEEKLY_HK1: WeeklyDemSoQuestion[] = buildUniqueMath1WeeklyHk1();

// ==================== MATH-2: TÌM SỐ CÒN THIẾU (Tuần 1–18, 180 câu không trùng) ====================
interface SeqSpec {
  seq: number[];
  miss: number;
  dir: 'asc' | 'desc';
}

function seqSpecKey(s: SeqSpec): string {
  const masked = s.seq.map((v, i) => (i === s.miss ? '?' : String(v))).join(',');
  return `${masked}|${s.miss}|${s.seq[s.miss]}`;
}

function buildUniqueMath2WeeklyHk1(): WeeklyMissingNumberQuestion[] {
  const usedKeys = new Set<string>();

  const claim = (list: SeqSpec[], count: number): SeqSpec[] => {
    const picked: SeqSpec[] = [];
    for (const s of list) {
      if (picked.length >= count) break;
      const k = seqSpecKey(s);
      if (!usedKeys.has(k)) {
        usedKeys.add(k);
        picked.push(s);
      }
    }
    return picked;
  };

  // Tạo toàn bộ kho dãy 4–5 toa chuẩn lớp 1 PV 0..10
  const allStep1Asc5: SeqSpec[] = [];
  for (let start = 0; start <= 6; start++) {
    const seq = [start, start + 1, start + 2, start + 3, start + 4];
    for (const miss of [2, 3, 1, 4, 0]) {
      allStep1Asc5.push({ seq, miss, dir: 'asc' });
    }
  }
  const allStep1Desc5: SeqSpec[] = [];
  for (let start = 10; start >= 4; start--) {
    const seq = [start, start - 1, start - 2, start - 3, start - 4];
    for (const miss of [2, 1, 3, 4, 0]) {
      allStep1Desc5.push({ seq, miss, dir: 'desc' });
    }
  }
  const allStep1Asc4: SeqSpec[] = [];
  for (let start = 0; start <= 7; start++) {
    const seq = [start, start + 1, start + 2, start + 3];
    for (const miss of [2, 1, 3, 0]) {
      allStep1Asc4.push({ seq, miss, dir: 'asc' });
    }
  }
  const allStep1Desc4: SeqSpec[] = [];
  for (let start = 10; start >= 3; start--) {
    const seq = [start, start - 1, start - 2, start - 3];
    for (const miss of [1, 2, 3, 0]) {
      allStep1Desc4.push({ seq, miss, dir: 'desc' });
    }
  }

  // Kho dãy cách 2 đơn vị (chỉ dùng từ Tuần 9 trở đi để bám tiến độ KNTT!)
  const step2Asc5Bases = [
    [0, 2, 4, 6, 8],
    [2, 4, 6, 8, 10],
    [1, 3, 5, 7, 9],
  ];
  const step2Desc5Bases = [
    [10, 8, 6, 4, 2],
    [8, 6, 4, 2, 0],
    [9, 7, 5, 3, 1],
  ];
  const step2Asc4Bases = [
    [0, 2, 4, 6],
    [2, 4, 6, 8],
    [4, 6, 8, 10],
    [1, 3, 5, 7],
    [3, 5, 7, 9],
  ];
  const step2Desc4Bases = [
    [10, 8, 6, 4],
    [8, 6, 4, 2],
    [6, 4, 2, 0],
    [9, 7, 5, 3],
    [7, 5, 3, 1],
  ];

  const allStep2Asc: SeqSpec[] = [
    ...step2Asc5Bases.flatMap((seq) => [2, 3, 1, 4, 0].map((miss) => ({ seq, miss, dir: 'asc' as const }))),
    ...step2Asc4Bases.flatMap((seq) => [2, 1, 3, 0].map((miss) => ({ seq, miss, dir: 'asc' as const }))),
  ];
  const allStep2Desc: SeqSpec[] = [
    ...step2Desc5Bases.flatMap((seq) => [2, 1, 3, 4, 0].map((miss) => ({ seq, miss, dir: 'desc' as const }))),
    ...step2Desc4Bases.flatMap((seq) => [1, 2, 3, 0].map((miss) => ({ seq, miss, dir: 'desc' as const }))),
  ];

  const weekMap: Record<number, SeqSpec[]> = {};

  // Tuần 1: TUYỆT ĐỐI CHỈ SỐ 0..5 (10 câu duy nhất)
  weekMap[1] = claim(
    [
      { seq: [0, 1, 2, 3, 4], miss: 1, dir: 'asc' },
      { seq: [0, 1, 2, 3, 4], miss: 2, dir: 'asc' },
      { seq: [0, 1, 2, 3, 4], miss: 3, dir: 'asc' },
      { seq: [0, 1, 2, 3, 4], miss: 4, dir: 'asc' },
      { seq: [1, 2, 3, 4, 5], miss: 0, dir: 'asc' },
      { seq: [1, 2, 3, 4, 5], miss: 1, dir: 'asc' },
      { seq: [1, 2, 3, 4, 5], miss: 2, dir: 'asc' },
      { seq: [1, 2, 3, 4, 5], miss: 3, dir: 'asc' },
      { seq: [1, 2, 3, 4, 5], miss: 4, dir: 'asc' },
      { seq: [5, 4, 3, 2, 1], miss: 2, dir: 'desc' },
    ],
    10
  );

  // Tuần 2: Học thêm 6..10 (nhấn mạnh dãy tăng chứa 6..10)
  const w2AscPriority = [
    ...allStep1Asc5.filter((s) => s.seq[s.seq.length - 1] >= 6),
    ...allStep1Asc4.filter((s) => s.seq[s.seq.length - 1] >= 6),
  ];
  weekMap[2] = claim(w2AscPriority, 10);

  // Tuần 3–8: Đếm tiến & đếm lùi từng 1 đơn vị trong PV 0..10 (10 câu/tuần, cân bằng tiến–lùi)
  for (let week = 3; week <= 8; week++) {
    const ascPool = week % 2 === 1 ? [...allStep1Asc5, ...allStep1Asc4] : [...allStep1Asc4, ...allStep1Asc5];
    const descPool = week % 2 === 1 ? [...allStep1Desc5, ...allStep1Desc4] : [...allStep1Desc4, ...allStep1Desc5];
    const picked = [...claim(ascPool, 5), ...claim(descPool, 5)];
    if (picked.length < 10) {
      picked.push(...claim([...ascPool, ...descPool], 10 - picked.length));
    }
    weekMap[week] = picked;
  }

  // Tuần 9–18: Phối hợp dãy cách 1 đơn vị + dãy cách 2 đơn vị (tiến & lùi) trong PV 0..10 (10 câu/tuần)
  const remainingStep1 = [...allStep1Asc5, ...allStep1Desc5, ...allStep1Asc4, ...allStep1Desc4];
  for (let week = 9; week <= 18; week++) {
    const picked: SeqSpec[] = [];
    // Mỗi tuần 3–4 câu cách 2 (tăng & giảm) + 6–7 câu cách 1 còn lại, bảo đảm không trùng xuyên suốt Tuần 1–18
    picked.push(...claim(allStep2Asc, 3));
    picked.push(...claim(allStep2Desc, 3));
    picked.push(...claim(remainingStep1, 10 - picked.length));
    if (picked.length < 10) {
      picked.push(...claim([...allStep2Asc, ...allStep2Desc, ...remainingStep1], 10 - picked.length));
    }
    weekMap[week] = picked;
  }

  const result: WeeklyMissingNumberQuestion[] = [];
  for (let week = 1; week <= 18; week++) {
    const specs = weekMap[week] || [];
    const maxOpt = week === 1 ? 5 : 10;
    specs.forEach((s, idx) => {
      const ans = s.seq[s.miss];
      const step = Math.abs(s.seq[1] - s.seq[0]);
      const seqWithNull: (number | null)[] = s.seq.map((v, i) => (i === s.miss ? null : v));
      const seqDisplay = seqWithNull.map((v) => (v === null ? '?' : String(v))).join(', ');
      const ruleDescription =
        step === 1
          ? s.dir === 'asc'
            ? `Đếm tiến từng 1 đơn vị từ ${s.seq[0]} đến ${s.seq[s.seq.length - 1]}`
            : `Đếm lùi từng 1 đơn vị từ ${s.seq[0]} về ${s.seq[s.seq.length - 1]}`
          : s.dir === 'asc'
          ? `Đếm tiến cách ${step} đơn vị`
          : `Đếm lùi cách ${step} đơn vị`;

      const hint =
        step === 1
          ? s.dir === 'asc'
            ? 'Các số trong dãy đang tăng dần từng 1 đơn vị. Bé hãy đếm tiếp để tìm số ở dấu hỏi nhé!'
            : 'Các số trong dãy đang giảm dần từng 1 đơn vị. Bé hãy đếm lùi để tìm số ở dấu hỏi nhé!'
          : s.dir === 'asc'
          ? `Mỗi số đứng sau tăng thêm ${step} đơn vị so với số đứng trước. Bé hãy nhẩm tìm số còn thiếu nhé!`
          : `Mỗi số đứng sau giảm đi ${step} đơn vị so với số đứng trước. Bé hãy nhẩm tìm số còn thiếu nhé!`;

      result.push({
        id: `m2-hk1-w${week}-${idx + 1}`,
        week,
        semester: 'hk1' as const,
        sequence: seqWithNull,
        missingIndex: s.miss,
        correctAnswer: ans,
        options: makeBoundedOptions(ans, 0, maxOpt, week * 5 + idx),
        prompt: `Tìm số còn thiếu trong dãy số: ${seqDisplay}`,
        hint,
        ruleDescription,
      });
    });
  }
  return result;
}

export const MATH2_WEEKLY_HK1: WeeklyMissingNumberQuestion[] = buildUniqueMath2WeeklyHk1();

// ==================== MATH-3: GHÉP SỐ VỚI NHÓM ĐỒ VẬT (Tuần 1–18, 180 câu) ====================
const GROUP_ITEMS: Array<{ emoji: string; label: string }> = [
  { emoji: '🐝', label: 'chú ong vàng' },
  { emoji: '🍎', label: 'quả táo đỏ' },
  { emoji: '🍓', label: 'quả dâu tây' },
  { emoji: '🌻', label: 'bông hoa hướng dương' },
  { emoji: '🎈', label: 'quả bóng bay' },
  { emoji: '🍪', label: 'chiếc bánh quy' },
  { emoji: '🥕', label: 'củ cà rốt' },
  { emoji: '⭐', label: 'ngôi sao vàng' },
  { emoji: '🦋', label: 'chú bướm xinh' },
  { emoji: '🐠', label: 'chú cá vàng' },
  { emoji: '🐥', label: 'chú gà con' },
  { emoji: '🐞', label: 'chú bọ rùa' },
  { emoji: '🍌', label: 'quả chuối chín' },
  { emoji: '🍉', label: 'miếng dưa hấu' },
  { emoji: '🍇', label: 'chùm nho tím' },
  { emoji: '🚗', label: 'chiếc ô tô đồ chơi' },
  { emoji: '🎁', label: 'hộp quà nhỏ' },
  { emoji: '🧸', label: 'chú gấu bông' },
  { emoji: '✏️', label: 'chiếc bút chì' },
  { emoji: '📘', label: 'quyển vở ô ly' },
  { emoji: '🌸', label: 'bông hoa đào' },
  { emoji: '🍊', label: 'quả cam ngọt' },
  { emoji: '🍐', label: 'quả lê vàng' },
  { emoji: '🐸', label: 'chú ếch xanh' },
  { emoji: '🐢', label: 'chú rùa con' },
  { emoji: '🦆', label: 'chú vịt vàng' },
  { emoji: '🐶', label: 'chú cún con' },
  { emoji: '🐱', label: 'chú mèo con' },
  { emoji: '🧁', label: 'chiếc bánh kem' },
  { emoji: '🎀', label: 'chiếc nơ hồng' },
];

// Tuần 1: 10 bộ 3 số khác nhau HOÀN TOÀN trong phạm vi 1..5 (Bài 1: Các số 0, 1, 2, 3, 4, 5)
const MATH3_WEEK1_TRIPLES: [number, number, number][] = [
  [3, 1, 2],
  [4, 2, 1],
  [2, 5, 1],
  [3, 4, 1],
  [5, 1, 3],
  [1, 5, 4],
  [4, 2, 3],
  [2, 5, 3],
  [5, 4, 2],
  [4, 5, 3],
];

// Tuần 2: 10 bộ 3 số khác nhau HOÀN TOÀN trong phạm vi 6..10 (Bài 2: Các số 6, 7, 8, 9, 10)
const MATH3_WEEK2_TRIPLES: [number, number, number][] = [
  [8, 6, 7],
  [6, 9, 7],
  [10, 6, 7],
  [8, 9, 6],
  [6, 10, 8],
  [9, 6, 10],
  [9, 7, 8],
  [7, 10, 8],
  [10, 9, 7],
  [8, 10, 9],
];

// Tuần 3–18: Bộ 3 số khác nhau trong phạm vi 1..10 (đa dạng số nhỏ/vừa/lớn, không lặp giữa các câu cùng tuần)
const MATH3_WEEK3_TO_18_POOL: [number, number, number][] = [
  [3, 7, 2], [9, 4, 6], [5, 1, 8], [10, 3, 6], [2, 8, 4],
  [7, 5, 10], [4, 9, 1], [6, 2, 7], [8, 3, 9], [1, 6, 10],
  [5, 9, 3], [2, 10, 6], [8, 4, 1], [7, 2, 9], [3, 10, 5],
  [6, 1, 8], [9, 5, 2], [4, 7, 10], [1, 8, 3], [10, 4, 7],
  [3, 6, 9], [5, 2, 8], [7, 10, 1], [4, 6, 2], [9, 1, 5],
  [8, 10, 3], [2, 7, 4], [6, 9, 1], [5, 8, 10], [3, 4, 7],
  [10, 2, 5], [1, 9, 6], [4, 8, 2], [7, 3, 10], [6, 5, 9],
  [2, 9, 3], [8, 1, 7], [5, 10, 4], [3, 8, 6], [9, 2, 10],
  [1, 5, 7], [6, 4, 8], [10, 1, 9], [2, 6, 5], [7, 9, 3],
  [4, 10, 1], [8, 5, 2], [3, 9, 4], [6, 10, 2], [1, 7, 8],
  [5, 3, 10], [9, 6, 4], [2, 8, 7], [4, 1, 6], [10, 5, 8],
  [7, 4, 9], [3, 2, 10], [8, 6, 1], [5, 9, 7], [1, 4, 10],
  [6, 3, 8], [9, 7, 2], [4, 5, 10], [2, 1, 9], [8, 7, 3],
  [10, 6, 4], [1, 3, 8], [7, 5, 2], [9, 10, 5], [3, 6, 1],
  [4, 9, 8], [2, 5, 10], [6, 7, 3], [1, 10, 4], [8, 2, 9],
  [5, 7, 1], [10, 3, 8], [4, 6, 9], [2, 3, 7], [9, 8, 1],
];

const GROUP_MATCH_PROMPTS = [
  'Bé hãy đếm mỗi nhóm rồi ghép đúng 3 thẻ số vào ô trống nhé!',
  'Ghép đúng thẻ số vào ô trống bên cạnh từng nhóm đồ vật nhé!',
  'Đếm số lượng từng nhóm rồi kéo hoặc chạm thẻ số ghép cho đúng nhé!',
  'Bé hãy ghép cả 3 thẻ số bên dưới vào đúng 3 nhóm đồ vật nhé!',
];

export const MATH3_WEEKLY_HK1: WeeklyGroupMatchQuestion[] = Array.from({ length: 18 }, (_, wIdx) => {
  const week = wIdx + 1;
  const triples: [number, number, number][] =
    week === 1
      ? MATH3_WEEK1_TRIPLES
      : week === 2
      ? MATH3_WEEK2_TRIPLES
      : Array.from({ length: 10 }, (_, qIdx) => {
          const poolIdx = ((week - 3) * 10 + qIdx) % MATH3_WEEK3_TO_18_POOL.length;
          return MATH3_WEEK3_TO_18_POOL[poolIdx];
        });

  return triples.map(([c0, c1, c2], idx) => {
    const baseItemIdx = (week * 5 + idx * 3) % GROUP_ITEMS.length;
    const item0 = GROUP_ITEMS[baseItemIdx];
    const item1 = GROUP_ITEMS[(baseItemIdx + 7) % GROUP_ITEMS.length];
    const item2 = GROUP_ITEMS[(baseItemIdx + 15) % GROUP_ITEMS.length];
    const groups = [
      { emoji: item0.emoji, label: item0.label, count: c0 },
      { emoji: item1.emoji, label: item1.label, count: c1 },
      { emoji: item2.emoji, label: item2.label, count: c2 },
    ];
    return {
      id: `m3-hk1-w${week}-${idx + 1}`,
      week,
      semester: 'hk1' as const,
      itemsEmoji: item0.emoji,
      count: c0,
      label: item0.label,
      options: [c0, c1, c2],
      prompt: GROUP_MATCH_PROMPTS[(week + idx) % GROUP_MATCH_PROMPTS.length],
      hint: `Bé đếm từng nhóm đồ vật (${item0.label}, ${item1.label}, ${item2.label}) rồi ghép đúng thẻ số vào ô trống bên cạnh nhé!`,
      groups,
    };
  });
}).flat();
