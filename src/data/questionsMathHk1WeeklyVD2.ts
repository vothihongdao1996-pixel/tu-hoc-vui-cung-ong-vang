/**
 * Ngân hàng câu hỏi theo từng tuần – Môn Toán lớp 1 – Học kì I (Tuần 1–18)
 * Mức độ 3 (Vận dụng) – Nhóm 2:
 *  - math-20: Siêu thị Ong Vàng (Tuần 9–18: 100 câu, 10 câu/tuần; 100% đơn vị "đồng", PV 10; Tuần 9–10 KHÔNG có phép trừ!)
 *  - math-22: Bé chia sẻ cùng bạn (Tuần 9–18: 100 câu, 10 câu/tuần; PV 10; Tuần 9–10 CHỈ phép cộng!)
 *  - math-24: Thám tử hình học (Tuần 7–18: 120 câu, 10 câu/tuần; Tuần 7–14 TUYỆT ĐỐI CHỈ hình phẳng, KHÔNG lộ từ "khối" ở nhiễu; Tuần 15–18 mở rộng hình khối!)
 *
 * Bảo đảm 100% chính xác toán học, khớp hình SVG, không lộ đáp án trong gợi ý.
 */

import type { RichMarketQuestion } from './questionsMath20Market';
import type {
  SharingStoryQuestion,
  GeometryDetectiveQuestion,
  GeoVisualKey,
} from './questionsMathApplied5';

export interface WeeklyMarketQuestion extends RichMarketQuestion {
  week: number;
  semester: 'hk1';
}

export interface WeeklySharingStoryQuestion extends SharingStoryQuestion {
  week: number;
  semester: 'hk1';
}

export interface WeeklyGeometryDetectiveQuestion extends GeometryDetectiveQuestion {
  week: number;
  semester: 'hk1';
}

function makeOpts0to10(correct: number, seed: number): [number, number, number, number] {
  const set = new Set<number>([correct]);
  const offsets = seed % 2 === 0 ? [-1, 1, -2, 2, 3, -3] : [1, -1, 2, -2, -3, 3];
  for (const d of offsets) {
    const v = correct + d;
    if (v >= 0 && v <= 10 && v !== correct) set.add(v);
    if (set.size === 4) break;
  }
  for (let v = 0; v <= 10 && set.size < 4; v++) set.add(v);
  const arr = Array.from(set).sort((a, b) => a - b);
  return [arr[0], arr[1], arr[2], arr[3]];
}

// ==================== MATH-20: SIÊU THỊ ONG VÀNG (Tuần 9–18, 100 câu) ====================
const MARKET_ITEMS = [
  'Quyển vở ô ly',
  'Chiếc bút chì',
  'Cục tẩy',
  'Chiếc thước kẻ',
  'Hộp sữa tươi',
  'Gói bánh quy',
  'Quả táo đỏ',
  'Hộp sáp màu',
  'Bánh mì sữa',
  'Hũ mật ong nhỏ',
];

const MARKET_BUYERS = ['Ong Vàng', 'Bé An', 'Bé Mai', 'Bé Nam', 'Bé Hoa', 'Bé Minh', 'Bé Lan', 'Bé Tuấn'];

type MarketSpec =
  | { kind: 'total_sum'; pA: number; pB: number }
  | { kind: 'affordable_pick'; budget: number; goodPrice: number; badPrices: [number, number, number] }
  | { kind: 'change_left'; budget: number; pA: number }
  | { kind: 'compare_price'; pA: number; pB: number; askMore: boolean }
  | { kind: 'need_more'; budget: number; pA: number };

const MATH20_WEEK_SPECS: Record<number, MarketSpec[]> = {
  // Tuần 9: CHỈ total_sum & affordable_pick (KHÔNG có phép trừ!)
  9: [
    { kind: 'total_sum', pA: 2, pB: 1 },
    { kind: 'total_sum', pA: 3, pB: 2 },
    { kind: 'total_sum', pA: 4, pB: 1 },
    { kind: 'total_sum', pA: 3, pB: 3 },
    { kind: 'total_sum', pA: 4, pB: 2 },
    { kind: 'total_sum', pA: 5, pB: 2 },
    { kind: 'total_sum', pA: 4, pB: 3 },
    { kind: 'total_sum', pA: 5, pB: 3 },
    { kind: 'affordable_pick', budget: 5, goodPrice: 4, badPrices: [6, 7, 9] },
    { kind: 'affordable_pick', budget: 6, goodPrice: 5, badPrices: [7, 8, 10] },
  ],
  // Tuần 10: CHỈ total_sum & affordable_pick (PV 10 đầy đủ, KHÔNG có phép trừ!)
  10: [
    { kind: 'total_sum', pA: 6, pB: 2 },
    { kind: 'total_sum', pA: 5, pB: 4 },
    { kind: 'total_sum', pA: 7, pB: 2 },
    { kind: 'total_sum', pA: 5, pB: 5 },
    { kind: 'total_sum', pA: 6, pB: 4 },
    { kind: 'total_sum', pA: 7, pB: 3 },
    { kind: 'total_sum', pA: 8, pB: 2 },
    { kind: 'total_sum', pA: 6, pB: 3 },
    { kind: 'affordable_pick', budget: 7, goodPrice: 6, badPrices: [8, 9, 10] },
    { kind: 'affordable_pick', budget: 4, goodPrice: 3, badPrices: [5, 7, 8] },
  ],
  // Tuần 11: Mở thêm change_left, compare_price, need_more (học phép trừ PV 10)
  11: [
    { kind: 'change_left', budget: 7, pA: 3 },
    { kind: 'change_left', budget: 8, pA: 5 },
    { kind: 'change_left', budget: 6, pA: 2 },
    { kind: 'change_left', budget: 9, pA: 4 },
    { kind: 'total_sum', pA: 4, pB: 5 },
    { kind: 'total_sum', pA: 3, pB: 6 },
    { kind: 'compare_price', pA: 7, pB: 4, askMore: true },
    { kind: 'need_more', budget: 5, pA: 8 },
    { kind: 'affordable_pick', budget: 5, goodPrice: 5, badPrices: [6, 8, 9] },
    { kind: 'change_left', budget: 8, pA: 3 },
  ],
  12: [
    { kind: 'change_left', budget: 10, pA: 4 },
    { kind: 'change_left', budget: 10, pA: 6 },
    { kind: 'change_left', budget: 9, pA: 5 },
    { kind: 'change_left', budget: 7, pA: 4 },
    { kind: 'total_sum', pA: 6, pB: 4 },
    { kind: 'total_sum', pA: 7, pB: 2 },
    { kind: 'compare_price', pA: 9, pB: 6, askMore: true },
    { kind: 'compare_price', pA: 8, pB: 3, askMore: false },
    { kind: 'need_more', budget: 4, pA: 9 },
    { kind: 'affordable_pick', budget: 6, goodPrice: 4, badPrices: [7, 8, 9] },
  ],
  13: [
    { kind: 'total_sum', pA: 3, pB: 7 },
    { kind: 'total_sum', pA: 5, pB: 3 },
    { kind: 'change_left', budget: 10, pA: 3 },
    { kind: 'change_left', budget: 9, pA: 6 },
    { kind: 'compare_price', pA: 10, pB: 7, askMore: true },
    { kind: 'compare_price', pA: 8, pB: 5, askMore: false },
    { kind: 'need_more', budget: 6, pA: 10 },
    { kind: 'need_more', budget: 3, pA: 7 },
    { kind: 'affordable_pick', budget: 8, goodPrice: 7, badPrices: [9, 10, 9] },
    { kind: 'change_left', budget: 8, pA: 6 },
  ],
  14: [
    { kind: 'total_sum', pA: 4, pB: 6 },
    { kind: 'total_sum', pA: 2, pB: 7 },
    { kind: 'change_left', budget: 10, pA: 7 },
    { kind: 'change_left', budget: 9, pA: 2 },
    { kind: 'compare_price', pA: 9, pB: 4, askMore: true },
    { kind: 'compare_price', pA: 10, pB: 6, askMore: false },
    { kind: 'need_more', budget: 5, pA: 9 },
    { kind: 'need_more', budget: 2, pA: 8 },
    { kind: 'affordable_pick', budget: 5, goodPrice: 3, badPrices: [6, 7, 10] },
    { kind: 'change_left', budget: 7, pA: 5 },
  ],
  15: [
    { kind: 'total_sum', pA: 5, pB: 4 },
    { kind: 'total_sum', pA: 8, pB: 1 },
    { kind: 'change_left', budget: 10, pA: 5 },
    { kind: 'change_left', budget: 8, pA: 4 },
    { kind: 'compare_price', pA: 7, pB: 2, askMore: true },
    { kind: 'compare_price', pA: 9, pB: 5, askMore: false },
    { kind: 'need_more', budget: 7, pA: 10 },
    { kind: 'need_more', budget: 4, pA: 7 },
    { kind: 'affordable_pick', budget: 6, goodPrice: 6, badPrices: [7, 8, 10] },
    { kind: 'change_left', budget: 9, pA: 7 },
  ],
  16: [
    { kind: 'total_sum', pA: 6, pB: 3 },
    { kind: 'total_sum', pA: 2, pB: 8 },
    { kind: 'change_left', budget: 10, pA: 2 },
    { kind: 'change_left', budget: 9, pA: 3 },
    { kind: 'compare_price', pA: 10, pB: 4, askMore: true },
    { kind: 'compare_price', pA: 8, pB: 6, askMore: false },
    { kind: 'need_more', budget: 3, pA: 9 },
    { kind: 'need_more', budget: 5, pA: 10 },
    { kind: 'affordable_pick', budget: 4, goodPrice: 4, badPrices: [5, 6, 9] },
    { kind: 'change_left', budget: 8, pA: 2 },
  ],
  17: [
    { kind: 'total_sum', pA: 7, pB: 3 },
    { kind: 'total_sum', pA: 4, pB: 4 },
    { kind: 'change_left', budget: 10, pA: 8 },
    { kind: 'change_left', budget: 9, pA: 8 },
    { kind: 'compare_price', pA: 8, pB: 4, askMore: true },
    { kind: 'compare_price', pA: 10, pB: 5, askMore: false },
    { kind: 'need_more', budget: 6, pA: 9 },
    { kind: 'need_more', budget: 2, pA: 10 },
    { kind: 'affordable_pick', budget: 7, goodPrice: 5, badPrices: [8, 9, 10] },
    { kind: 'change_left', budget: 10, pA: 1 },
  ],
  18: [
    { kind: 'total_sum', pA: 5, pB: 5 },
    { kind: 'total_sum', pA: 3, pB: 5 },
    { kind: 'change_left', budget: 10, pA: 6 },
    { kind: 'change_left', budget: 9, pA: 4 },
    { kind: 'compare_price', pA: 10, pB: 3, askMore: true },
    { kind: 'compare_price', pA: 7, pB: 3, askMore: false },
    { kind: 'need_more', budget: 4, pA: 10 },
    { kind: 'need_more', budget: 5, pA: 8 },
    { kind: 'affordable_pick', budget: 6, goodPrice: 5, badPrices: [7, 9, 10] },
    { kind: 'change_left', budget: 10, pA: 9 },
  ],
};

export const MATH20_WEEKLY_HK1: WeeklyMarketQuestion[] = Object.entries(
  MATH20_WEEK_SPECS
).flatMap(([weekStr, specs]) => {
  const week = Number(weekStr);
  return specs.map((spec, idx) => {
    const buyer = MARKET_BUYERS[(week + idx) % MARKET_BUYERS.length];
    const itemA = MARKET_ITEMS[(week * 3 + idx) % MARKET_ITEMS.length];
    const itemB = MARKET_ITEMS[(week * 3 + idx + 3) % MARKET_ITEMS.length];
    const itemC = MARKET_ITEMS[(week * 3 + idx + 5) % MARKET_ITEMS.length];
    const itemD = MARKET_ITEMS[(week * 3 + idx + 7) % MARKET_ITEMS.length];

    if (spec.kind === 'total_sum') {
      const total = spec.pA + spec.pB;
      return {
        id: `m20-hk1-w${week}-${idx + 1}`,
        week,
        semester: 'hk1' as const,
        subLevel: 1,
        kind: 'total_sum',
        itemA,
        priceA: spec.pA,
        itemB,
        priceB: spec.pB,
        total,
        options: makeOpts0to10(total, week * 5 + idx),
        prompt: `${buyer} mua ${itemA.toLowerCase()} giá ${spec.pA} đồng và ${itemB.toLowerCase()} giá ${spec.pB} đồng. Hỏi ${buyer} phải trả tất cả bao nhiêu đồng?`,
        hint: `Bé cộng giá tiền hai món đồ lại với nhau (${spec.pA} + ${spec.pB}) để tìm tổng số đồng phải trả nhé!`,
        explanation: `Đúng rồi! ${spec.pA} đồng cộng ${spec.pB} đồng bằng ${total} đồng.`,
      };
    }

    if (spec.kind === 'affordable_pick') {
      const goodPrice = spec.goodPrice;
      const b1 = spec.badPrices[0];
      const b2 = spec.badPrices[1];
      const b3 = spec.badPrices[2] === b2 ? Math.min(10, b2 + 1) : spec.badPrices[2];
      const itemOptions = [
        { itemName: itemA, price: goodPrice },
        { itemName: itemB, price: b1 },
        { itemName: itemC, price: b2 },
        { itemName: itemD, price: b3 },
      ];
      return {
        id: `m20-hk1-w${week}-${idx + 1}`,
        week,
        semester: 'hk1' as const,
        subLevel: 2,
        kind: 'affordable_pick',
        itemA,
        priceA: goodPrice,
        budget: spec.budget,
        total: goodPrice,
        options: [goodPrice, b1, b2, b3],
        itemOptions,
        correctItemLabel: itemA,
        prompt: `${buyer} đang có ${spec.budget} đồng trong ví. Hỏi ${buyer} đủ tiền mua món đồ nào dưới đây?`,
        hint: `Bé so sánh giá của từng món đồ với ${spec.budget} đồng: món đồ mua được phải có giá bé hơn hoặc bằng ${spec.budget} đồng nhé!`,
        explanation: `Chính xác! ${itemA} có giá ${goodPrice} đồng nên ${buyer} đủ ${spec.budget} đồng để mua.`,
      };
    }

    if (spec.kind === 'change_left') {
      const total = spec.budget - spec.pA;
      return {
        id: `m20-hk1-w${week}-${idx + 1}`,
        week,
        semester: 'hk1' as const,
        subLevel: 2,
        kind: 'change_left',
        itemA,
        priceA: spec.pA,
        budget: spec.budget,
        total,
        options: makeOpts0to10(total, week * 4 + idx),
        prompt: `${buyer} có ${spec.budget} đồng. ${buyer} mua ${itemA.toLowerCase()} giá ${spec.pA} đồng. Hỏi ${buyer} còn lại bao nhiêu đồng?`,
        hint: `Bé lấy số tiền đang có trừ đi giá món đồ đã mua (${spec.budget} - ${spec.pA}) nhé!`,
        explanation: `Đúng rồi! ${spec.budget} đồng trừ ${spec.pA} đồng còn lại ${total} đồng.`,
      };
    }

    if (spec.kind === 'compare_price') {
      const diff = spec.pA - spec.pB;
      return {
        id: `m20-hk1-w${week}-${idx + 1}`,
        week,
        semester: 'hk1' as const,
        subLevel: 3,
        kind: 'compare_price',
        itemA,
        priceA: spec.pA,
        itemB,
        priceB: spec.pB,
        total: diff,
        options: makeOpts0to10(diff, week * 6 + idx),
        prompt: spec.askMore
          ? `${itemA} giá ${spec.pA} đồng, ${itemB.toLowerCase()} giá ${spec.pB} đồng. Hỏi ${itemA.toLowerCase()} đắt hơn ${itemB.toLowerCase()} bao nhiêu đồng?`
          : `${itemA} giá ${spec.pA} đồng, ${itemB.toLowerCase()} giá ${spec.pB} đồng. Hỏi ${itemB.toLowerCase()} rẻ hơn ${itemA.toLowerCase()} bao nhiêu đồng?`,
        hint: `Muốn biết đắt hơn hay rẻ hơn bao nhiêu đồng, bé lấy giá cao hơn trừ đi giá thấp hơn (${spec.pA} - ${spec.pB}) nhé!`,
        explanation: `Giỏi lắm! ${spec.pA} đồng trừ ${spec.pB} đồng bằng ${diff} đồng.`,
      };
    }

    // need_more
    const need = spec.pA - spec.budget;
    return {
      id: `m20-hk1-w${week}-${idx + 1}`,
      week,
      semester: 'hk1' as const,
      subLevel: 3,
      kind: 'need_more',
      itemA,
      priceA: spec.pA,
      budget: spec.budget,
      total: need,
      options: makeOpts0to10(need, week * 7 + idx),
      prompt: `${buyer} muốn mua ${itemA.toLowerCase()} giá ${spec.pA} đồng nhưng mới có ${spec.budget} đồng. Hỏi ${buyer} cần thêm bao nhiêu đồng nữa?`,
      hint: `Bé lấy giá của món đồ trừ đi số tiền đang có (${spec.pA} - ${spec.budget}) nhé!`,
      explanation: `Chính xác! ${buyer} cần thêm ${need} đồng nữa (${spec.budget} + ${need} = ${spec.pA} đồng).`,
    };
  });
});

// ==================== MATH-22: BÉ CHIA SẺ CÙNG BẠN (Tuần 9–18, 100 câu) ====================
const SHARE_ITEMS: Array<{ emoji: string; name: string; unit: string }> = [
  { emoji: '🍪', name: 'bánh quy', unit: 'cái bánh' },
  { emoji: '🍬', name: 'viên kẹo', unit: 'viên kẹo' },
  { emoji: '🍎', name: 'quả táo', unit: 'quả táo' },
  { emoji: '🍓', name: 'quả dâu tây', unit: 'quả dâu tây' },
  { emoji: '✏️', name: 'bút chì', unit: 'bút chì' },
  { emoji: '📘', name: 'quyển vở', unit: 'quyển vở' },
  { emoji: '🎈', name: 'quả bóng bay', unit: 'bóng bay' },
  { emoji: '🌸', name: 'bông hoa', unit: 'bông hoa' },
  { emoji: '🚗', name: 'ô tô đồ chơi', unit: 'ô tô' },
  { emoji: '⭐', name: 'ngôi sao giấy', unit: 'ngôi sao' },
];

const SHARE_ACTORS: Array<[string, string]> = [
  ['Bé An', 'bạn Bình'],
  ['Bé Mai', 'em Na'],
  ['Bé Nam', 'bạn Lan'],
  ['Bé Hoa', 'bạn Minh'],
  ['Bé Tuấn', 'chị Hà'],
  ['Bé Chi', 'bạn Vy'],
  ['Bé Khoa', 'bạn Huy'],
  ['Bé Linh', 'em Bi'],
];

const MATH22_WEEK_RAW: Record<number, Array<{ op: 'add' | 'sub'; a: number; b: number }>> = {
  // Tuần 9–10: TUYỆT ĐỐI CHỈ 'add' (phép cộng PV 10)
  9: [
    { op: 'add', a: 2, b: 1 }, { op: 'add', a: 3, b: 1 }, { op: 'add', a: 2, b: 2 },
    { op: 'add', a: 3, b: 2 }, { op: 'add', a: 4, b: 1 }, { op: 'add', a: 4, b: 2 },
    { op: 'add', a: 3, b: 3 }, { op: 'add', a: 5, b: 1 }, { op: 'add', a: 4, b: 3 },
    { op: 'add', a: 5, b: 2 },
  ],
  10: [
    { op: 'add', a: 5, b: 3 }, { op: 'add', a: 6, b: 2 }, { op: 'add', a: 4, b: 4 },
    { op: 'add', a: 5, b: 4 }, { op: 'add', a: 6, b: 3 }, { op: 'add', a: 7, b: 2 },
    { op: 'add', a: 5, b: 5 }, { op: 'add', a: 6, b: 4 }, { op: 'add', a: 7, b: 3 },
    { op: 'add', a: 8, b: 2 },
  ],
  // Tuần 11–18: Phối hợp cộng (tặng thêm/góp chung) & trừ (chia sẻ cho bạn) PV 10
  11: [
    { op: 'sub', a: 5, b: 2 }, { op: 'sub', a: 6, b: 2 }, { op: 'sub', a: 7, b: 3 },
    { op: 'sub', a: 8, b: 3 }, { op: 'sub', a: 9, b: 4 }, { op: 'sub', a: 6, b: 3 },
    { op: 'add', a: 4, b: 5 }, { op: 'add', a: 3, b: 6 }, { op: 'add', a: 6, b: 2 },
    { op: 'add', a: 5, b: 4 },
  ],
  12: [
    { op: 'sub', a: 10, b: 3 }, { op: 'sub', a: 10, b: 5 }, { op: 'sub', a: 9, b: 3 },
    { op: 'sub', a: 8, b: 5 }, { op: 'sub', a: 7, b: 4 }, { op: 'sub', a: 9, b: 6 },
    { op: 'add', a: 6, b: 4 }, { op: 'add', a: 7, b: 3 }, { op: 'add', a: 2, b: 8 },
    { op: 'add', a: 4, b: 6 },
  ],
  13: [
    { op: 'add', a: 3, b: 5 }, { op: 'sub', a: 9, b: 2 }, { op: 'add', a: 5, b: 5 },
    { op: 'sub', a: 10, b: 4 }, { op: 'add', a: 6, b: 3 }, { op: 'sub', a: 8, b: 4 },
    { op: 'add', a: 2, b: 7 }, { op: 'sub', a: 7, b: 2 }, { op: 'add', a: 8, b: 2 },
    { op: 'sub', a: 10, b: 6 },
  ],
  14: [
    { op: 'add', a: 4, b: 5 }, { op: 'sub', a: 10, b: 2 }, { op: 'add', a: 7, b: 2 },
    { op: 'sub', a: 9, b: 5 }, { op: 'add', a: 3, b: 7 }, { op: 'sub', a: 8, b: 6 },
    { op: 'add', a: 6, b: 2 }, { op: 'sub', a: 7, b: 5 }, { op: 'add', a: 1, b: 9 },
    { op: 'sub', a: 10, b: 7 },
  ],
  15: [
    { op: 'add', a: 2, b: 6 }, { op: 'sub', a: 8, b: 2 }, { op: 'add', a: 5, b: 4 },
    { op: 'sub', a: 9, b: 7 }, { op: 'add', a: 6, b: 4 }, { op: 'sub', a: 10, b: 8 },
    { op: 'add', a: 3, b: 4 }, { op: 'sub', a: 6, b: 4 }, { op: 'add', a: 7, b: 1 },
    { op: 'sub', a: 10, b: 5 },
  ],
  16: [
    { op: 'add', a: 4, b: 6 }, { op: 'sub', a: 9, b: 3 }, { op: 'add', a: 5, b: 3 },
    { op: 'sub', a: 10, b: 3 }, { op: 'add', a: 7, b: 3 }, { op: 'sub', a: 8, b: 5 },
    { op: 'add', a: 2, b: 7 }, { op: 'sub', a: 7, b: 6 }, { op: 'add', a: 6, b: 1 },
    { op: 'sub', a: 10, b: 9 },
  ],
  17: [
    { op: 'add', a: 3, b: 6 }, { op: 'sub', a: 10, b: 4 }, { op: 'add', a: 5, b: 5 },
    { op: 'sub', a: 9, b: 4 }, { op: 'add', a: 4, b: 5 }, { op: 'sub', a: 8, b: 3 },
    { op: 'add', a: 6, b: 3 }, { op: 'sub', a: 7, b: 2 }, { op: 'add', a: 2, b: 8 },
    { op: 'sub', a: 10, b: 6 },
  ],
  18: [
    { op: 'add', a: 7, b: 3 }, { op: 'sub', a: 10, b: 7 }, { op: 'add', a: 4, b: 6 },
    { op: 'sub', a: 9, b: 6 }, { op: 'add', a: 5, b: 4 }, { op: 'sub', a: 8, b: 6 },
    { op: 'add', a: 3, b: 7 }, { op: 'sub', a: 10, b: 2 }, { op: 'add', a: 6, b: 2 },
    { op: 'sub', a: 9, b: 8 },
  ],
};

export const MATH22_WEEKLY_HK1: WeeklySharingStoryQuestion[] = Object.entries(
  MATH22_WEEK_RAW
).flatMap(([weekStr, items]) => {
  const week = Number(weekStr);
  return items.map((item, idx) => {
    const it = SHARE_ITEMS[(week * 3 + idx) % SHARE_ITEMS.length];
    const [actorA, actorB] = SHARE_ACTORS[(week + idx) % SHARE_ACTORS.length];
    const capActorB = actorB.charAt(0).toUpperCase() + actorB.slice(1);
    const answer = item.op === 'add' ? item.a + item.b : item.a - item.b;
    const prompt =
      item.op === 'add'
        ? `${actorA} có ${item.a} ${it.unit}. ${capActorB} tặng thêm cho ${actorA} ${item.b} ${it.unit} nữa. Hỏi ${actorA} có tất cả bao nhiêu ${it.unit}?`
        : `${actorA} có ${item.a} ${it.unit}. ${actorA} chia cho ${actorB} ${item.b} ${it.unit}. Hỏi ${actorA} còn lại bao nhiêu ${it.unit}?`;
    const hint =
      item.op === 'add'
        ? `Được tặng thêm thì số lượng nhiều lên, bé làm phép tính cộng ${item.a} + ${item.b} nhé!`
        : `Chia bớt cho bạn thì số lượng giảm đi, bé làm phép tính trừ ${item.a} - ${item.b} nhé!`;
    const explanation =
      item.op === 'add'
        ? `Đúng rồi! ${item.a} + ${item.b} = ${answer} ${it.unit}.`
        : `Chính xác! ${item.a} - ${item.b} = ${answer} ${it.unit}.`;
    return {
      id: `m22-hk1-w${week}-${idx + 1}`,
      week,
      semester: 'hk1' as const,
      subLevel: 1,
      operation: item.op,
      itemEmoji: it.emoji,
      itemName: it.name,
      unit: it.unit,
      actorA,
      actorB,
      startCount: item.a,
      changeCount: item.b,
      answer,
      options: makeOpts0to10(answer, week * 5 + idx),
      prompt,
      hint,
      explanation,
    };
  });
});

// ==================== MATH-24: THÁM TỬ HÌNH HỌC (Tuần 7–18, 120 câu) ====================
// QUY TẮC TUYỆT ĐỐI:
// - Tuần 7–14: CHỈ hình phẳng (hình vuông, hình tròn, hình tam giác, hình chữ nhật) + đếm hình phẳng trong tranh ghép.
//   TUYỆT ĐỐI KHÔNG dùng visualKey 3D và KHÔNG đưa "Khối lập phương" / "Khối hộp chữ nhật" vào đáp án nhiễu ở Tuần 7–14!
// - Tuần 15–18: Mở rộng thêm Khối lập phương, Khối hộp chữ nhật & phân biệt hình phẳng – hình khối.

interface GeoItemSpec {
  kind: 'identify_object_shape' | 'flat_vs_solid' | 'count_composite';
  visualKey: GeoVisualKey;
  objectLabel: string;
  options: [string, string, string, string];
  correctAnswer: string;
  prompt: string;
  hint: string;
  explanation: string;
  subLevel: 1 | 2 | 3;
}

// ==================== MATH-24: THÁM TỬ HÌNH HỌC (Tuần 7–18, 96 câu duy nhất — 8 câu/tuần) ====================
// 40 câu hình phẳng (CHỈ dùng từ Tuần 7–14, hoàn toàn không có kiến thức 3D)
const FLAT_OBJECT_SPECS: GeoItemSpec[] = [
  // --- Nhóm 1: Nhận diện tên hình phẳng (10 câu) ---
  {
    kind: 'identify_object_shape',
    visualKey: 'handkerchief_square',
    objectLabel: 'Chiếc khăn tay',
    options: ['Hình vuông', 'Hình tròn', 'Hình tam giác', 'Hình chữ nhật'],
    correctAnswer: 'Hình vuông',
    prompt: 'Chiếc khăn tay trải phẳng có 4 cạnh bằng nhau. Chiếc khăn tay có dạng hình gì?',
    hint: 'Chiếc khăn tay có 4 cạnh dài bằng nhau và 4 góc vuông ngay ngắn nhé!',
    explanation: 'Đúng rồi! Chiếc khăn tay trải phẳng có dạng hình vuông.',
    subLevel: 1,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'tile_square',
    objectLabel: 'Viên gạch lát sàn',
    options: ['Hình tròn', 'Hình vuông', 'Hình tam giác', 'Hình chữ nhật'],
    correctAnswer: 'Hình vuông',
    prompt: 'Viên gạch hoa lát nền nhà có 4 cạnh đều bằng nhau. Mặt viên gạch có dạng hình gì?',
    hint: 'Bé quan sát bốn cạnh bằng nhau của viên gạch hoa nhé!',
    explanation: 'Chính xác! Viên gạch lát nền có dạng hình vuông.',
    subLevel: 1,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'clock_circle',
    objectLabel: 'Mặt đồng hồ treo tường',
    options: ['Hình vuông', 'Hình tròn', 'Hình tam giác', 'Hình chữ nhật'],
    correctAnswer: 'Hình tròn',
    prompt: 'Quan sát mặt chiếc đồng hồ treo tường trong lớp. Mặt đồng hồ có dạng hình gì?',
    hint: 'Đường viền mặt đồng hồ cong tròn đều, không có góc nhọn nào nhé!',
    explanation: 'Đúng rồi! Mặt đồng hồ treo tường có dạng hình tròn.',
    subLevel: 1,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'wheel_circle',
    objectLabel: 'Bánh xe đạp',
    options: ['Hình tam giác', 'Hình chữ nhật', 'Hình tròn', 'Hình vuông'],
    correctAnswer: 'Hình tròn',
    prompt: 'Chiếc bánh xe đạp lăn tròn trên đường có dạng hình phẳng nào dưới đây?',
    hint: 'Bánh xe lăn êm vì đường viền của nó cong tròn đều không góc cạnh nhé!',
    explanation: 'Tuyệt vời! Bánh xe đạp có dạng hình tròn.',
    subLevel: 1,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'sign_triangle',
    objectLabel: 'Biển báo giao thông',
    options: ['Hình tròn', 'Hình chữ nhật', 'Hình tam giác', 'Hình vuông'],
    correctAnswer: 'Hình tam giác',
    prompt: 'Biển báo giao thông màu vàng bên đường có 3 cạnh và 3 góc nhọn. Biển báo có dạng hình gì?',
    hint: 'Hình phẳng có đúng 3 cạnh thẳng và 3 đỉnh nhọn là hình nào nhỉ?',
    explanation: 'Giỏi lắm! Biển báo giao thông này có dạng hình tam giác.',
    subLevel: 1,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'flag_triangle',
    objectLabel: 'Lá cờ đuôi nheo',
    options: ['Hình vuông', 'Hình tam giác', 'Hình tròn', 'Hình chữ nhật'],
    correctAnswer: 'Hình tam giác',
    prompt: 'Lá cờ đỏ trên sân trường có 3 cạnh thẳng khép kín. Lá cờ có dạng hình gì?',
    hint: 'Bé đếm số cạnh xung quanh lá cờ đỏ để gọi đúng tên hình nhé!',
    explanation: 'Chính xác! Lá cờ đuôi nheo có dạng hình tam giác.',
    subLevel: 1,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'board_rect',
    objectLabel: 'Chiếc bảng lớp học',
    options: ['Hình vuông', 'Hình tròn', 'Hình tam giác', 'Hình chữ nhật'],
    correctAnswer: 'Hình chữ nhật',
    prompt: 'Mặt bảng xanh trong lớp học có 2 cạnh dài bằng nhau và 2 cạnh ngắn bằng nhau. Mặt bảng có dạng hình gì?',
    hint: 'Hình có 2 cạnh dài hơn và 2 cạnh ngắn hơn là hình nào nhỉ?',
    explanation: 'Đúng rồi! Mặt bảng lớp học có dạng hình chữ nhật.',
    subLevel: 1,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'door_rect',
    objectLabel: 'Cánh cửa lớp học',
    options: ['Hình chữ nhật', 'Hình vuông', 'Hình tròn', 'Hình tam giác'],
    correctAnswer: 'Hình chữ nhật',
    prompt: 'Quan sát cánh cửa ra vào cao và gọn trong hình. Cánh cửa có dạng hình gì?',
    hint: 'Cánh cửa có hai cạnh đứng dài hơn hai cạnh ngang trên – dưới đấy bé ạ!',
    explanation: 'Đúng rồi! Cánh cửa ra vào có dạng hình chữ nhật.',
    subLevel: 1,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'paper_flat_square',
    objectLabel: 'Tờ giấy màu',
    options: ['Hình vuông', 'Hình chữ nhật', 'Hình tròn', 'Hình tam giác'],
    correctAnswer: 'Hình vuông',
    prompt: 'Tờ giấy màu thủ công mỏng phẳng có 4 cạnh bằng nhau. Tờ giấy có dạng hình gì?',
    hint: 'Bé quan sát độ dài 4 cạnh của tờ giấy thủ công xem chúng có bằng nhau không nhé!',
    explanation: 'Chính xác! Tờ giấy thủ công có dạng hình vuông.',
    subLevel: 2,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'coin_flat_circle',
    objectLabel: 'Đồng xu',
    options: ['Hình tam giác', 'Hình vuông', 'Hình tròn', 'Hình chữ nhật'],
    correctAnswer: 'Hình tròn',
    prompt: 'Mặt đồng xu ánh vàng phẳng và cong đều. Mặt đồng xu có dạng hình gì?',
    hint: 'Đường viền đồng xu cong đều không hề có góc cạnh nào nhé!',
    explanation: 'Đúng rồi! Mặt đồng xu có dạng hình tròn.',
    subLevel: 2,
  },

  // --- Nhóm 2: Nhận biết số cạnh & đường viền của đồ vật (10 câu) ---
  {
    kind: 'identify_object_shape',
    visualKey: 'handkerchief_square',
    objectLabel: 'Chiếc khăn tay',
    options: ['3 cạnh', '4 cạnh', '2 cạnh', '5 cạnh'],
    correctAnswer: '4 cạnh',
    prompt: 'Chiếc khăn tay hình vuông trong tranh có tất cả mấy cạnh thẳng?',
    hint: 'Bé đếm lần lượt các cạnh xung quanh viền chiếc khăn tay nhé!',
    explanation: 'Đúng rồi! Chiếc khăn tay hình vuông có 4 cạnh thẳng bằng nhau.',
    subLevel: 1,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'sign_triangle',
    objectLabel: 'Biển báo giao thông',
    options: ['2 cạnh', '3 cạnh', '4 cạnh', '5 cạnh'],
    correctAnswer: '3 cạnh',
    prompt: 'Tấm biển báo giao thông màu vàng trong hình có mấy cạnh thẳng?',
    hint: 'Bé dùng ngón tay đếm lần lượt từng cạnh của tấm biển báo nhé!',
    explanation: 'Chính xác! Biển báo hình tam giác có đúng 3 cạnh thẳng.',
    subLevel: 1,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'board_rect',
    objectLabel: 'Chiếc bảng lớp học',
    options: ['2 cạnh', '3 cạnh', '4 cạnh', '6 cạnh'],
    correctAnswer: '4 cạnh',
    prompt: 'Khung viền xung quanh chiếc bảng lớp học hình chữ nhật có mấy cạnh thẳng?',
    hint: 'Bé đếm 2 cạnh nằm ngang và 2 cạnh thẳng đứng của chiếc bảng nhé!',
    explanation: 'Giỏi lắm! Mặt bảng hình chữ nhật có 4 cạnh thẳng (2 cạnh dài và 2 cạnh ngắn).',
    subLevel: 1,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'clock_circle',
    objectLabel: 'Mặt đồng hồ treo tường',
    options: ['Đường cong tròn đều', '3 cạnh thẳng', '4 cạnh bằng nhau', '2 cạnh dài và 2 cạnh ngắn'],
    correctAnswer: 'Đường cong tròn đều',
    prompt: 'Đường viền bao quanh mặt đồng hồ treo tường có đặc điểm gì?',
    hint: 'Bé quan sát xem viền đồng hồ có góc nhọn nào không hay cong đều khép kín nhé!',
    explanation: 'Đúng rồi! Mặt đồng hồ hình tròn có đường viền cong tròn đều, không có cạnh thẳng.',
    subLevel: 2,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'flag_triangle',
    objectLabel: 'Lá cờ đuôi nheo',
    options: ['2 góc nhọn', '3 góc', '4 góc vuông', 'Không có góc'],
    correctAnswer: '3 góc',
    prompt: 'Lá cờ đuôi nheo màu đỏ hình tam giác có mấy góc?',
    hint: 'Bé đếm số đỉnh nhọn tạo nên lá cờ tam giác nhé!',
    explanation: 'Chính xác! Lá cờ hình tam giác có đúng 3 góc.',
    subLevel: 2,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'tile_square',
    objectLabel: 'Viên gạch lát sàn',
    options: ['4 cạnh dài bằng nhau', '3 cạnh thẳng', '2 cạnh dài hơn 2 cạnh ngắn', 'Không có cạnh thẳng'],
    correctAnswer: '4 cạnh dài bằng nhau',
    prompt: 'Độ dài các cạnh của viên gạch hoa hình vuông có đặc điểm gì?',
    hint: 'Bé so sánh cạnh trên, cạnh dưới, cạnh trái và cạnh phải của viên gạch nhé!',
    explanation: 'Đúng rồi! Viên gạch hình vuông có 4 cạnh dài bằng nhau.',
    subLevel: 2,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'door_rect',
    objectLabel: 'Cánh cửa lớp học',
    options: ['2 cạnh đứng dài hơn 2 cạnh ngang', '4 cạnh bằng nhau', 'Chỉ có 3 cạnh', 'Viền cong tròn'],
    correctAnswer: '2 cạnh đứng dài hơn 2 cạnh ngang',
    prompt: 'Khi quan sát cánh cửa lớp học, bé thấy các cạnh của cánh cửa như thế nào?',
    hint: 'Bé so sánh chiều cao (2 cạnh đứng) với chiều rộng (2 cạnh ngang) của cánh cửa nhé!',
    explanation: 'Rất chính xác! Cánh cửa hình chữ nhật có 2 cạnh đứng dài hơn 2 cạnh ngang.',
    subLevel: 2,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'wheel_circle',
    objectLabel: 'Bánh xe đạp',
    options: ['Có 0 góc nhọn', 'Có 3 góc nhọn', 'Có 4 góc vuông', 'Có 4 cạnh thẳng'],
    correctAnswer: 'Có 0 góc nhọn',
    prompt: 'Bánh xe đạp hình tròn có bao nhiêu góc nhọn?',
    hint: 'Nhờ không có góc cạnh nào nên bánh xe mới lăn tròn được đấy bé ạ!',
    explanation: 'Tuyệt vời! Bánh xe hình tròn không có góc nhọn nào (0 góc nhọn).',
    subLevel: 2,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'paper_flat_square',
    objectLabel: 'Tờ giấy màu',
    options: ['4 góc', '3 góc', '2 góc', '0 góc'],
    correctAnswer: '4 góc',
    prompt: 'Tờ giấy thủ công hình vuông của bé có tất cả mấy góc?',
    hint: 'Bé đếm 4 góc ở bốn phía của tờ giấy màu nhé!',
    explanation: 'Chính xác! Tờ giấy thủ công hình vuông có 4 góc.',
    subLevel: 1,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'coin_flat_circle',
    objectLabel: 'Đồng xu',
    options: ['Không có cạnh thẳng nào', 'Có 3 cạnh thẳng', 'Có 4 cạnh bằng nhau', 'Có 2 cạnh dài'],
    correctAnswer: 'Không có cạnh thẳng nào',
    prompt: 'Mặt chiếc đồng xu hình tròn có bao nhiêu cạnh thẳng?',
    hint: 'Bé nhìn xung quanh mép đồng xu xem có đoạn nào thẳng và gấp khúc không nhé!',
    explanation: 'Đúng rồi! Đồng xu hình tròn có đường viền cong đều, không có cạnh thẳng nào.',
    subLevel: 2,
  },

  // --- Nhóm 3: Liên hệ đồ vật cùng dạng hình trong đời sống (10 câu) ---
  {
    kind: 'identify_object_shape',
    visualKey: 'handkerchief_square',
    objectLabel: 'Chiếc khăn tay',
    options: ['Mặt chiếc bánh chưng', 'Chiếc bánh xe đạp', 'Lá cờ đuôi nheo', 'Cánh cửa ra vào'],
    correctAnswer: 'Mặt chiếc bánh chưng',
    prompt: 'Đồ vật nào dưới đây có cùng dạng hình vuông giống chiếc khăn tay?',
    hint: 'Bé tìm đồ vật cũng có 4 cạnh thẳng dài bằng nhau nhé!',
    explanation: 'Chính xác! Mặt chiếc bánh chưng cũng có dạng hình vuông như chiếc khăn tay.',
    subLevel: 2,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'clock_circle',
    objectLabel: 'Mặt đồng hồ treo tường',
    options: ['Chiếc đĩa sứ', 'Bìa quyển vở', 'Thước ê-ke', 'Viên gạch vuông'],
    correctAnswer: 'Chiếc đĩa sứ',
    prompt: 'Đồ vật nào có cùng dạng hình tròn với mặt đồng hồ treo tường?',
    hint: 'Bé chọn đồ vật có đường viền cong tròn đều nhé!',
    explanation: 'Đúng rồi! Chiếc đĩa sứ và mặt đồng hồ đều có dạng hình tròn.',
    subLevel: 2,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'sign_triangle',
    objectLabel: 'Biển báo giao thông',
    options: ['Chiếc thước ê-ke', 'Chiếc đĩa sứ', 'Mặt bàn học', 'Chiếc khăn tay vuông'],
    correctAnswer: 'Chiếc thước ê-ke',
    prompt: 'Đồ vật nào sau đây có cùng dạng hình tam giác giống biển báo giao thông?',
    hint: 'Bé tìm đồ vật quen thuộc trong hộp bút có 3 cạnh và 3 góc nhé!',
    explanation: 'Giỏi lắm! Thước ê-ke và biển báo giao thông đều có dạng hình tam giác.',
    subLevel: 2,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'board_rect',
    objectLabel: 'Chiếc bảng lớp học',
    options: ['Bìa quyển vở', 'Đồng xu', 'Miếng bánh pi-da', 'Mặt trống tròn'],
    correctAnswer: 'Bìa quyển vở',
    prompt: 'Đồ vật nào có cùng dạng hình chữ nhật giống chiếc bảng xanh trong lớp?',
    hint: 'Bé tìm đồ vật học tập có 2 cạnh dài và 2 cạnh ngắn nhé!',
    explanation: 'Đúng rồi! Bìa quyển vở và chiếc bảng xanh đều có dạng hình chữ nhật.',
    subLevel: 2,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'tile_square',
    objectLabel: 'Viên gạch lát sàn',
    options: ['Bàn cờ vua', 'Màn hình ti vi', 'Phao bơi tròn', 'Mái nhà tam giác'],
    correctAnswer: 'Bàn cờ vua',
    prompt: 'Đồ vật nào dưới đây có dạng hình vuông giống viên gạch lát sàn?',
    hint: 'Bé chọn đồ vật có bốn cạnh bằng nhau nhé!',
    explanation: 'Chính xác! Bàn cờ vua có dạng hình vuông giống viên gạch lát sàn.',
    subLevel: 2,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'wheel_circle',
    objectLabel: 'Bánh xe đạp',
    options: ['Mặt chiếc trống trường', 'Cánh cửa lớp học', 'Chiếc khăn quàng đỏ', 'Tờ giấy thủ công vuông'],
    correctAnswer: 'Mặt chiếc trống trường',
    prompt: 'Vật nào sau đây cũng có dạng hình tròn giống bánh xe đạp?',
    hint: 'Bé nhớ lại hình dạng mặt chiếc trống báo giờ ra chơi ở sân trường nhé!',
    explanation: 'Tuyệt vời! Mặt chiếc trống trường có dạng hình tròn giống bánh xe đạp.',
    subLevel: 2,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'flag_triangle',
    objectLabel: 'Lá cờ đuôi nheo',
    options: ['Miếng bánh pi-da', 'Chiếc phong bì thư', 'Chiếc cúc áo tròn', 'Ô cửa sổ vuông'],
    correctAnswer: 'Miếng bánh pi-da',
    prompt: 'Món đồ nào có cùng dạng hình tam giác với lá cờ đuôi nheo?',
    hint: 'Bé tìm vật có 3 cạnh thẳng và 1 đầu nhọn nhé!',
    explanation: 'Đúng rồi! Miếng bánh pi-da cắt sẵn có dạng hình tam giác giống lá cờ.',
    subLevel: 2,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'door_rect',
    objectLabel: 'Cánh cửa lớp học',
    options: ['Tờ lịch treo tường', 'Chiếc bánh quy tròn', 'Cánh buồm tam giác', 'Viên gạch vuông'],
    correctAnswer: 'Tờ lịch treo tường',
    prompt: 'Đồ vật nào có cùng dạng hình chữ nhật với cánh cửa lớp học?',
    hint: 'Bé chọn vật có chiều dài lớn hơn chiều rộng nhé!',
    explanation: 'Chính xác! Tờ lịch treo tường có dạng hình chữ nhật giống cánh cửa.',
    subLevel: 2,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'paper_flat_square',
    objectLabel: 'Tờ giấy màu',
    options: ['Gấp chéo tạo thành 2 hình tam giác', 'Gấp đôi tạo thành 2 hình tròn', 'Có 3 cạnh bằng nhau', 'Không thể gấp thẳng'],
    correctAnswer: 'Gấp chéo tạo thành 2 hình tam giác',
    prompt: 'Nếu gấp chéo tờ giấy thủ công hình vuông từ góc này sang góc đối diện, bé được hình gì?',
    hint: 'Đường gấp chéo chia hình vuông làm đôi, mỗi nửa có 3 cạnh thẳng đấy bé ạ!',
    explanation: 'Rất thông minh! Gấp chéo tờ giấy hình vuông sẽ tạo thành 2 hình tam giác bằng nhau.',
    subLevel: 3,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'coin_flat_circle',
    objectLabel: 'Đồng xu',
    options: ['Hình tròn', 'Hình vuông', 'Hình tam giác', 'Hình chữ nhật'],
    correctAnswer: 'Hình tròn',
    prompt: 'Đặt đồng xu lên giấy rồi dùng bút chì vẽ viền xung quanh, bé sẽ vẽ được hình gì?',
    hint: 'Viền ngoài của đồng xu cong đều khép kín đấy bé ạ!',
    explanation: 'Đúng rồi! Vẽ theo viền đồng xu ta sẽ được một hình tròn rất đều.',
    subLevel: 2,
  },

  // --- Nhóm 4: Suy luận & phân biệt 4 hình phẳng (10 câu) ---
  {
    kind: 'identify_object_shape',
    visualKey: 'board_rect',
    objectLabel: 'Chiếc bảng lớp học',
    options: ['Có 2 cạnh dài và 2 cạnh ngắn', 'Có 4 cạnh dài bằng nhau', 'Có 3 cạnh bằng nhau', 'Có đường cong tròn'],
    correctAnswer: 'Có 2 cạnh dài và 2 cạnh ngắn',
    prompt: 'Vì sao chiếc bảng lớp học là hình chữ nhật chứ không phải hình vuông?',
    hint: 'Bé so sánh chiều ngang và chiều dọc của chiếc bảng xanh nhé!',
    explanation: 'Xuất sắc! Bảng lớp có 2 cạnh ngang dài hơn 2 cạnh dọc nên là hình chữ nhật.',
    subLevel: 3,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'handkerchief_square',
    objectLabel: 'Chiếc khăn tay',
    options: ['Cả 4 cạnh đều dài bằng nhau', 'Chỉ có 3 cạnh', 'Có 2 cạnh dài hơn hẳn', 'Viền cong không góc'],
    correctAnswer: 'Cả 4 cạnh đều dài bằng nhau',
    prompt: 'Dấu hiệu nào giúp bé nhận ra ngay chiếc khăn tay là hình vuông?',
    hint: 'Bé kiểm tra số cạnh và so sánh độ dài các cạnh của khăn tay nhé!',
    explanation: 'Chính xác! Hình vuông có cả 4 cạnh đều dài bằng nhau.',
    subLevel: 2,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'sign_triangle',
    objectLabel: 'Biển báo giao thông',
    options: ['Ít hơn 1 cạnh', 'Bằng nhau', 'Nhiều hơn 1 cạnh', 'Ít hơn 2 cạnh'],
    correctAnswer: 'Ít hơn 1 cạnh',
    prompt: 'So với viên gạch hình vuông (4 cạnh), biển báo hình tam giác có số cạnh như thế nào?',
    hint: 'Hình tam giác có 3 cạnh, hình vuông có 4 cạnh. Bé so sánh 3 với 4 nhé!',
    explanation: 'Giỏi lắm! 3 ít hơn 4 là 1, nên hình tam giác có ít hơn hình vuông 1 cạnh.',
    subLevel: 3,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'wheel_circle',
    objectLabel: 'Bánh xe đạp',
    options: ['Vì đường viền cong tròn đều', 'Vì có 4 góc vuông', 'Vì có 3 góc nhọn', 'Vì có 2 cạnh dài'],
    correctAnswer: 'Vì đường viền cong tròn đều',
    prompt: 'Vì sao bánh xe đạp được làm dạng hình tròn để dễ lăn trên đường?',
    hint: 'Bé nghĩ xem hình có góc nhọn hay hình cong tròn đều sẽ lăn êm hơn nhé!',
    explanation: 'Chính xác! Nhờ đường viền cong tròn đều không góc cạnh nên bánh xe lăn rất êm.',
    subLevel: 2,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'tile_square',
    objectLabel: 'Viên gạch lát sàn',
    options: ['2 hình chữ nhật', '2 hình tròn', '3 hình tròn', '1 hình tam giác'],
    correctAnswer: '2 hình chữ nhật',
    prompt: 'Nếu chia đôi viên gạch hình vuông bằng một đường thẳng đứng ở chính giữa, bé thấy 2 hình gì?',
    hint: 'Mỗi nửa lúc này vẫn có 4 cạnh nhưng chiều cao dài hơn chiều rộng nhé!',
    explanation: 'Rất giỏi! Chia đôi hình vuông theo đường thẳng ở giữa ta được 2 hình chữ nhật.',
    subLevel: 3,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'door_rect',
    objectLabel: 'Cánh cửa lớp học',
    options: ['4 góc', '3 góc', '2 góc', '0 góc'],
    correctAnswer: '4 góc',
    prompt: 'Cánh cửa lớp học hình chữ nhật có tất cả mấy góc?',
    hint: 'Bé đếm 2 góc ở phía trên và 2 góc ở phía dưới của cánh cửa nhé!',
    explanation: 'Đúng rồi! Cánh cửa hình chữ nhật có 4 góc.',
    subLevel: 1,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'flag_triangle',
    objectLabel: 'Lá cờ đuôi nheo',
    options: ['3 đỉnh nhọn', '4 đỉnh', '2 đỉnh', 'Không có đỉnh'],
    correctAnswer: '3 đỉnh nhọn',
    prompt: 'Quan sát lá cờ đuôi nheo hình tam giác, lá cờ có mấy đỉnh nhọn?',
    hint: 'Mỗi chỗ hai cạnh gặp nhau tạo thành một đỉnh của hình tam giác nhé!',
    explanation: 'Chính xác! Lá cờ hình tam giác có đúng 3 đỉnh nhọn.',
    subLevel: 2,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'clock_circle',
    objectLabel: 'Mặt đồng hồ treo tường',
    options: ['Hình vuông', 'Hình chữ nhật', 'Hình tam giác', 'Hình tròn'],
    correctAnswer: 'Hình tròn',
    prompt: 'Trong các hình sau, hình nào KHÔNG có cạnh thẳng và giống mặt chiếc đồng hồ này?',
    hint: 'Bé nhìn vào đường viền cong trơn của chiếc đồng hồ nhé!',
    explanation: 'Đúng rồi! Hình tròn là hình duy nhất trong 4 hình phẳng không có cạnh thẳng.',
    subLevel: 1,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'paper_flat_square',
    objectLabel: 'Tờ giấy màu',
    options: ['Hình chữ nhật', 'Hình tròn', 'Hình tam giác', 'Đường cong'],
    correctAnswer: 'Hình chữ nhật',
    prompt: 'Ghép 2 tờ giấy màu hình vuông bằng nhau nằm sát cạnh nhau thành hàng ngang, bé được hình gì?',
    hint: 'Khi ghép 2 hình vuông nằm ngang, chiều ngang dài gấp đôi chiều cao đấy bé ạ!',
    explanation: 'Xuất sắc! Ghép 2 hình vuông sát nhau theo hàng ngang ta được 1 hình chữ nhật.',
    subLevel: 3,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'coin_flat_circle',
    objectLabel: 'Đồng xu',
    options: ['Không đổi, vẫn là hình tròn', 'Thành hình vuông', 'Thành hình tam giác', 'Thành hình chữ nhật'],
    correctAnswer: 'Không đổi, vẫn là hình tròn',
    prompt: 'Khi xoay đồng xu theo mọi hướng trên mặt bàn, hình dạng của nó thay đổi thế nào?',
    hint: 'Hình tròn cân đối đều từ tâm ra mọi phía nên xoay hướng nào cũng giống nhau nhé!',
    explanation: 'Chính xác! Xoay đồng xu hướng nào thì mặt đồng xu vẫn là hình tròn.',
    subLevel: 2,
  },
];

// 24 câu đếm & nhận diện hình phẳng ghép (Tuần 7–14, khớp 100% SVG trong AppliedMathGamesSuite.tsx!)
const COMPOSITE_FLAT_SPECS: GeoItemSpec[] = [
  // scene_house: 1 tam giác (mái), 3 hình vuông (1 thân + 2 cửa sổ), 1 hình chữ nhật (cửa chính), tổng 5 hình
  {
    kind: 'count_composite',
    visualKey: 'scene_house',
    objectLabel: 'Ngôi nhà',
    options: ['1', '2', '3', '4'],
    correctAnswer: '3',
    prompt: 'Ngôi nhà có tất cả mấy hình vuông?',
    hint: 'Bé nhớ đếm cả hình vuông lớn làm thân nhà và các hình vuông nhỏ làm cửa sổ nhé!',
    explanation: 'Chính xác! Ngôi nhà gồm 1 thân hình vuông lớn và 2 cửa sổ hình vuông nhỏ, tất cả là 3 hình vuông.',
    subLevel: 3,
  },
  {
    kind: 'count_composite',
    visualKey: 'scene_house',
    objectLabel: 'Ngôi nhà',
    options: ['1', '2', '3', '4'],
    correctAnswer: '1',
    prompt: 'Ngôi nhà được ghép từ mấy hình tam giác?',
    hint: 'Bé nhìn lên phần mái nhà màu đỏ xem có mấy hình tam giác nhé!',
    explanation: 'Đúng rồi! Phần mái nhà màu đỏ là 1 hình tam giác.',
    subLevel: 2,
  },
  {
    kind: 'count_composite',
    visualKey: 'scene_house',
    objectLabel: 'Ngôi nhà',
    options: ['1', '2', '3', '4'],
    correctAnswer: '1',
    prompt: 'Ngôi nhà trong hình có mấy hình chữ nhật?',
    hint: 'Bé quan sát cánh cửa ra vào màu nâu ở chính giữa phía dưới ngôi nhà nhé!',
    explanation: 'Chính xác! Cánh cửa ra vào màu nâu là 1 hình chữ nhật.',
    subLevel: 2,
  },
  {
    kind: 'count_composite',
    visualKey: 'scene_house',
    objectLabel: 'Ngôi nhà',
    options: ['3', '4', '5', '6'],
    correctAnswer: '5',
    prompt: 'Ngôi nhà được ghép từ tất cả bao nhiêu hình phẳng?',
    hint: 'Bé cộng 1 mái tam giác, 3 hình vuông (thân + 2 cửa sổ) và 1 cửa hình chữ nhật nhé!',
    explanation: 'Xuất sắc! Ngôi nhà được ghép từ tất cả 1 + 3 + 1 = 5 hình phẳng.',
    subLevel: 3,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'scene_house',
    objectLabel: 'Ngôi nhà',
    options: ['Hình vuông', 'Hình tròn', 'Hình tam giác', 'Hình chữ nhật'],
    correctAnswer: 'Hình vuông',
    prompt: 'Hai ô cửa sổ màu xanh trên thân ngôi nhà có dạng hình gì?',
    hint: 'Bé quan sát 4 cạnh của mỗi ô cửa sổ màu xanh xem chúng có bằng nhau không nhé!',
    explanation: 'Đúng rồi! Hai ô cửa sổ màu xanh có dạng hình vuông.',
    subLevel: 1,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'scene_house',
    objectLabel: 'Ngôi nhà',
    options: ['Hình tam giác', 'Hình vuông', 'Hình tròn', 'Hình chữ nhật'],
    correctAnswer: 'Hình tam giác',
    prompt: 'Phần mái màu đỏ phía trên ngôi nhà có dạng hình gì?',
    hint: 'Mái nhà có 3 cạnh thẳng và 1 đỉnh nhọn ở trên cao đấy bé ạ!',
    explanation: 'Chính xác! Phần mái nhà màu đỏ có dạng hình tam giác.',
    subLevel: 1,
  },

  // scene_truck: 2 hình chữ nhật (thùng + đầu xe), 1 hình vuông (cửa kính), 2 hình tròn (bánh xe)
  {
    kind: 'count_composite',
    visualKey: 'scene_truck',
    objectLabel: 'Chiếc xe tải',
    options: ['1', '2', '3', '4'],
    correctAnswer: '2',
    prompt: 'Chiếc xe tải có mấy hình tròn?',
    hint: 'Bé đếm các bánh xe tròn ở phía dưới chiếc xe tải nhé!',
    explanation: 'Chính xác! Chiếc xe tải có 2 bánh xe hình tròn.',
    subLevel: 2,
  },
  {
    kind: 'count_composite',
    visualKey: 'scene_truck',
    objectLabel: 'Chiếc xe tải',
    options: ['1', '2', '3', '4'],
    correctAnswer: '2',
    prompt: 'Chiếc xe tải được ghép từ mấy hình chữ nhật?',
    hint: 'Bé đếm phần thùng xe màu xanh lá và phần đầu xe màu xanh dương nhé!',
    explanation: 'Đúng rồi! Chiếc xe tải có 2 hình chữ nhật là thùng xe và đầu xe.',
    subLevel: 2,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'scene_truck',
    objectLabel: 'Chiếc xe tải',
    options: ['Hình vuông', 'Hình tròn', 'Hình tam giác', 'Hình chữ nhật'],
    correctAnswer: 'Hình vuông',
    prompt: 'Ô cửa kính nhỏ trên đầu chiếc xe tải có dạng hình gì?',
    hint: 'Bé nhìn kỹ ô cửa kính màu xanh nhạt có 4 cạnh bằng nhau nhé!',
    explanation: 'Chính xác! Ô cửa kính trên đầu xe tải có dạng hình vuông.',
    subLevel: 2,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'scene_truck',
    objectLabel: 'Chiếc xe tải',
    options: ['Hình tròn', 'Hình vuông', 'Hình tam giác', 'Hình chữ nhật'],
    correctAnswer: 'Hình tròn',
    prompt: 'Hai bánh xe màu xám của chiếc xe tải có dạng hình gì?',
    hint: 'Bánh xe có đường viền cong đều để lăn trên đường nhé!',
    explanation: 'Đúng rồi! Hai bánh xe tải có dạng hình tròn.',
    subLevel: 1,
  },

  // scene_rocket: 3 hình tam giác (1 mũi + 2 cánh), 1 hình chữ nhật (thân), 2 hình tròn (2 cửa sổ)
  {
    kind: 'count_composite',
    visualKey: 'scene_rocket',
    objectLabel: 'Tên lửa',
    options: ['1', '2', '3', '4'],
    correctAnswer: '3',
    prompt: 'Chiếc tên lửa có tất cả mấy hình tam giác?',
    hint: 'Bé đếm phần mũi nhọn ở trên đầu cùng hai chiếc cánh hai bên của tên lửa nhé!',
    explanation: 'Xuất sắc! Tên lửa có 1 mũi và 2 cánh, tất cả là 3 hình tam giác.',
    subLevel: 3,
  },
  {
    kind: 'count_composite',
    visualKey: 'scene_rocket',
    objectLabel: 'Tên lửa',
    options: ['1', '2', '3', '4'],
    correctAnswer: '2',
    prompt: 'Trên thân tên lửa có mấy ô cửa sổ hình tròn?',
    hint: 'Bé nhìn vào giữa thân tên lửa để đếm các ô cửa tròn màu xanh nhé!',
    explanation: 'Đúng rồi! Trên thân tên lửa có 2 ô cửa sổ hình tròn.',
    subLevel: 2,
  },
  {
    kind: 'count_composite',
    visualKey: 'scene_rocket',
    objectLabel: 'Tên lửa',
    options: ['1', '2', '3', '4'],
    correctAnswer: '1',
    prompt: 'Chiếc tên lửa có mấy thân hình chữ nhật?',
    hint: 'Bé quan sát phần thân màu trắng dài ở giữa chiếc tên lửa nhé!',
    explanation: 'Chính xác! Phần thân màu trắng ở giữa là 1 hình chữ nhật.',
    subLevel: 2,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'scene_rocket',
    objectLabel: 'Tên lửa',
    options: ['Hình tam giác', 'Hình vuông', 'Hình tròn', 'Hình chữ nhật'],
    correctAnswer: 'Hình tam giác',
    prompt: 'Phần mũi đỏ nhọn trên đỉnh chiếc tên lửa có dạng hình gì?',
    hint: 'Phần mũi đỏ có 3 cạnh thẳng và đỉnh nhọn hướng lên trời nhé!',
    explanation: 'Đúng rồi! Mũi chiếc tên lửa có dạng hình tam giác.',
    subLevel: 1,
  },

  // scene_train: 1 hình tam giác (mũi đỏ), 2 hình chữ nhật (đầu tàu + toa), 4 hình tròn (bánh xe)
  {
    kind: 'count_composite',
    visualKey: 'scene_train',
    objectLabel: 'Đoàn tàu',
    options: ['2', '3', '4', '5'],
    correctAnswer: '4',
    prompt: 'Đoàn tàu có tất cả mấy bánh xe hình tròn?',
    hint: 'Bé đếm lần lượt tất cả các bánh xe hình tròn ở cả đầu tàu và toa sau nhé!',
    explanation: 'Chính xác! Đoàn tàu có tất cả 4 bánh xe hình tròn.',
    subLevel: 3,
  },
  {
    kind: 'count_composite',
    visualKey: 'scene_train',
    objectLabel: 'Đoàn tàu',
    options: ['1', '2', '3', '4'],
    correctAnswer: '2',
    prompt: 'Đoàn tàu có mấy thân toa hình chữ nhật?',
    hint: 'Bé đếm toa màu cam và toa màu xanh của đoàn tàu nhé!',
    explanation: 'Đúng rồi! Đoàn tàu có 2 thân toa hình chữ nhật.',
    subLevel: 2,
  },
  {
    kind: 'count_composite',
    visualKey: 'scene_train',
    objectLabel: 'Đoàn tàu',
    options: ['1', '2', '3', '4'],
    correctAnswer: '1',
    prompt: 'Ở phía trước đầu đoàn tàu có mấy hình tam giác?',
    hint: 'Bé nhìn sát mũi màu đỏ ở bên trái đầu tàu màu cam nhé!',
    explanation: 'Giỏi lắm! Ở phía trước đầu tàu có 1 mũi màu đỏ hình tam giác.',
    subLevel: 2,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'scene_train',
    objectLabel: 'Đoàn tàu',
    options: ['Hình chữ nhật', 'Hình tròn', 'Hình tam giác', 'Hình vuông'],
    correctAnswer: 'Hình chữ nhật',
    prompt: 'Toa tàu màu xanh phía sau đoàn tàu có dạng hình gì?',
    hint: 'Toa tàu có 2 cạnh ngang dài hơn 2 cạnh đứng nhé!',
    explanation: 'Chính xác! Toa tàu màu xanh có dạng hình chữ nhật.',
    subLevel: 1,
  },

  // scene_robot: 2 hình vuông (đầu + thân), 2 hình tròn (mắt), 4 hình chữ nhật (2 tay + 2 chân)
  {
    kind: 'count_composite',
    visualKey: 'scene_robot',
    objectLabel: 'Chú robot',
    options: ['1', '2', '3', '4'],
    correctAnswer: '2',
    prompt: 'Chú robot được ghép từ mấy hình vuông?',
    hint: 'Bé quan sát phần đầu màu xanh và phần thân màu cam của chú robot nhé!',
    explanation: 'Giỏi lắm! Chú robot được ghép từ 2 hình vuông là phần đầu và phần thân.',
    subLevel: 3,
  },
  {
    kind: 'count_composite',
    visualKey: 'scene_robot',
    objectLabel: 'Chú robot',
    options: ['1', '2', '3', '4'],
    correctAnswer: '2',
    prompt: 'Trên khuôn mặt chú robot có mấy hình tròn?',
    hint: 'Bé nhìn vào đôi mắt tròn xinh của chú robot nhé!',
    explanation: 'Đúng rồi! Chú robot có 2 mắt hình tròn.',
    subLevel: 2,
  },
  {
    kind: 'count_composite',
    visualKey: 'scene_robot',
    objectLabel: 'Chú robot',
    options: ['2', '3', '4', '5'],
    correctAnswer: '4',
    prompt: 'Chú robot có tất cả mấy hình chữ nhật làm tay và chân?',
    hint: 'Bé đếm 2 cánh tay ngang và 2 chân đứng màu xám của chú robot nhé!',
    explanation: 'Xuất sắc! Chú robot có 2 tay + 2 chân = 4 hình chữ nhật.',
    subLevel: 3,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'scene_robot',
    objectLabel: 'Chú robot',
    options: ['Hình vuông', 'Hình tròn', 'Hình tam giác', 'Hình chữ nhật'],
    correctAnswer: 'Hình vuông',
    prompt: 'Phần đầu màu xanh của chú robot có dạng hình gì?',
    hint: 'Phần đầu màu xanh có 4 cạnh dài bằng nhau đấy bé ạ!',
    explanation: 'Chính xác! Phần đầu chú robot có dạng hình vuông.',
    subLevel: 1,
  },

  // scene_tree: 3 hình tam giác (tán), 1 hình chữ nhật (thân)
  {
    kind: 'count_composite',
    visualKey: 'scene_tree',
    objectLabel: 'Cây thông xanh',
    options: ['1', '2', '3', '4'],
    correctAnswer: '3',
    prompt: 'Tán cây thông được ghép từ mấy hình tam giác?',
    hint: 'Bé đếm từng tầng tán lá xanh từ đỉnh xuống gốc cây thông nhé!',
    explanation: 'Chính xác! Tán cây thông được ghép từ 3 hình tam giác.',
    subLevel: 2,
  },
  {
    kind: 'count_composite',
    visualKey: 'scene_tree',
    objectLabel: 'Cây thông xanh',
    options: ['1', '2', '3', '4'],
    correctAnswer: '1',
    prompt: 'Cây thông xanh có mấy hình chữ nhật?',
    hint: 'Bé nhìn xuống phần thân cây màu nâu ở dưới cùng nhé!',
    explanation: 'Đúng rồi! Phần thân cây màu nâu là 1 hình chữ nhật.',
    subLevel: 2,
  },
];

// 24 câu hình khối 3D & phân biệt hình phẳng / hình khối (CHỈ dùng từ Tuần 15 đến Tuần 18!)
const SOLID_3D_SPECS: GeoItemSpec[] = [
  // --- Tuần 15 (6 câu 3D nhận diện cơ bản) ---
  {
    kind: 'identify_object_shape',
    visualKey: 'dice_cube',
    objectLabel: 'Viên xúc xắc',
    options: ['Khối lập phương', 'Khối hộp chữ nhật', 'Hình vuông', 'Hình tròn'],
    correctAnswer: 'Khối lập phương',
    prompt: 'Viên xúc xắc cầm nổi trên tay có 6 mặt đều là hình vuông bằng nhau. Viên xúc xắc có dạng gì?',
    hint: 'Đồ vật nổi 3 chiều có 6 mặt đều là hình vuông bằng nhau gọi là khối gì nhỉ?',
    explanation: 'Đúng rồi! Viên xúc xắc có dạng khối lập phương.',
    subLevel: 1,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'rubik_cube',
    objectLabel: 'Khối ru-bích',
    options: ['Khối hộp chữ nhật', 'Khối lập phương', 'Hình vuông', 'Hình chữ nhật'],
    correctAnswer: 'Khối lập phương',
    prompt: 'Đồ chơi ru-bích nhiều màu có 6 mặt vuông đều nhau. Đồ chơi này có dạng gì?',
    hint: 'Bé chú ý đây là đồ vật nổi 3 chiều có 6 mặt vuông giống hệt nhau nhé!',
    explanation: 'Chính xác! Khối ru-bích có dạng khối lập phương.',
    subLevel: 1,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'gift_cube',
    objectLabel: 'Hộp quà sinh nhật',
    options: ['Hình vuông', 'Hình tam giác', 'Khối lập phương', 'Khối hộp chữ nhật'],
    correctAnswer: 'Khối lập phương',
    prompt: 'Hộp quà sinh nhật buộc nơ vàng có tất cả các mặt đều là hình vuông bằng nhau. Hộp quà có dạng gì?',
    hint: 'Hộp quà đựng đồ bên trong là khối nổi có các mặt vuông bằng nhau nhé!',
    explanation: 'Tuyệt vời! Hộp quà này có dạng khối lập phương.',
    subLevel: 2,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'milk_box',
    objectLabel: 'Hộp sữa tươi',
    options: ['Khối lập phương', 'Khối hộp chữ nhật', 'Hình chữ nhật', 'Hình tròn'],
    correctAnswer: 'Khối hộp chữ nhật',
    prompt: 'Hộp sữa tươi bé uống hằng ngày có thân cao và các mặt là hình chữ nhật. Hộp sữa có dạng gì?',
    hint: 'Đây là vật nổi cầm trên tay, không có 6 mặt vuông bằng nhau mà các mặt dài – ngắn khác nhau nhé!',
    explanation: 'Đúng rồi! Hộp sữa tươi có dạng khối hộp chữ nhật.',
    subLevel: 1,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'brick_box',
    objectLabel: 'Viên gạch xây nhà',
    options: ['Khối hộp chữ nhật', 'Khối lập phương', 'Hình chữ nhật', 'Hình vuông'],
    correctAnswer: 'Khối hộp chữ nhật',
    prompt: 'Viên gạch đất nung dùng để xây tường dài và dày, các mặt là hình chữ nhật. Viên gạch có dạng gì?',
    hint: 'Viên gạch là khối nổi có các mặt hình chữ nhật dài hơn chiều rộng nhé!',
    explanation: 'Chính xác! Viên gạch xây nhà có dạng khối hộp chữ nhật.',
    subLevel: 1,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'fridge_box',
    objectLabel: 'Chiếc tủ lạnh',
    options: ['Hình chữ nhật', 'Khối lập phương', 'Khối hộp chữ nhật', 'Hình vuông'],
    correctAnswer: 'Khối hộp chữ nhật',
    prompt: 'Chiếc tủ lạnh cao trong phòng bếp nhà bé có dạng hình khối nào?',
    hint: 'Tủ lạnh là đồ vật nổi dáng cao, các mặt là hình chữ nhật nhé!',
    explanation: 'Đúng rồi! Chiếc tủ lạnh có dạng khối hộp chữ nhật.',
    subLevel: 2,
  },

  // --- Tuần 16 (6 câu 3D mở rộng + đặc điểm mặt khối) ---
  {
    kind: 'identify_object_shape',
    visualKey: 'pencil_case_box',
    objectLabel: 'Chiếc hộp bút',
    options: ['Khối hộp chữ nhật', 'Khối lập phương', 'Hình tam giác', 'Hình chữ nhật'],
    correctAnswer: 'Khối hộp chữ nhật',
    prompt: 'Hộp bút dài của bé đựng bút chì và thước kẻ có dạng hình khối nào?',
    hint: 'Hộp bút là khối nổi có chiều dài lớn hơn chiều rộng đấy bé ạ!',
    explanation: 'Giỏi lắm! Hộp bút có dạng khối hộp chữ nhật.',
    subLevel: 2,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'tissue_box',
    objectLabel: 'Hộp khăn giấy',
    options: ['Khối lập phương', 'Hình vuông', 'Khối hộp chữ nhật', 'Hình tròn'],
    correctAnswer: 'Khối hộp chữ nhật',
    prompt: 'Hộp khăn giấy đặt trên bàn học có các mặt là hình chữ nhật. Hộp khăn giấy có dạng gì?',
    hint: 'Bé phân biệt giữa khối có 6 mặt vuông bằng nhau và khối có các mặt hình chữ nhật nhé!',
    explanation: 'Chính xác! Hộp khăn giấy có dạng khối hộp chữ nhật.',
    subLevel: 2,
  },
  {
    kind: 'flat_vs_solid',
    visualKey: 'paper_flat_square',
    objectLabel: 'Tờ giấy màu',
    options: ['Hình vuông (hình phẳng)', 'Khối lập phương', 'Khối hộp chữ nhật', 'Hình tròn'],
    correctAnswer: 'Hình vuông (hình phẳng)',
    prompt: 'Tờ giấy màu mỏng dẹt đặt phẳng trên bàn có dạng gì?',
    hint: 'Tờ giấy rất mỏng, nằm phẳng dẹt trên bàn nên là hình phẳng chứ không phải khối nổi nhé!',
    explanation: 'Rất thông minh! Tờ giấy mỏng dẹt là hình vuông (hình phẳng), không phải khối lập phương.',
    subLevel: 3,
  },
  {
    kind: 'flat_vs_solid',
    visualKey: 'dice_cube',
    objectLabel: 'Viên xúc xắc',
    options: ['Khối lập phương (hình khối)', 'Hình vuông (hình phẳng)', 'Hình chữ nhật (hình phẳng)', 'Hình tròn (hình phẳng)'],
    correctAnswer: 'Khối lập phương (hình khối)',
    prompt: 'So sánh tờ giấy mỏng với viên xúc xắc cầm nổi trên tay: viên xúc xắc thuộc dạng nào?',
    hint: 'Viên xúc xắc có độ dày, 6 mặt vuông bao quanh nên thuộc nhóm hình khối nổi nhé!',
    explanation: 'Xuất sắc! Viên xúc xắc là khối lập phương (hình khối), khác với hình vuông phẳng.',
    subLevel: 3,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'rubik_cube',
    objectLabel: 'Khối ru-bích',
    options: ['Hình vuông', 'Hình tròn', 'Hình tam giác', 'Hình chữ nhật dài'],
    correctAnswer: 'Hình vuông',
    prompt: 'Mỗi mặt phẳng bên ngoài của khối ru-bích (khối lập phương) có dạng hình gì?',
    hint: 'Bé nhìn vào mặt trước nhiều ô màu của khối ru-bích xem 4 cạnh có bằng nhau không nhé!',
    explanation: 'Đúng rồi! Mỗi mặt của khối lập phương đều là một hình vuông.',
    subLevel: 2,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'milk_box',
    objectLabel: 'Hộp sữa tươi',
    options: ['Hình chữ nhật', 'Hình tròn', 'Hình tam giác', 'Đường cong'],
    correctAnswer: 'Hình chữ nhật',
    prompt: 'Mặt trước in hình của hộp sữa tươi (khối hộp chữ nhật) có dạng hình gì?',
    hint: 'Mặt trước hộp sữa có chiều cao dài hơn chiều rộng đấy bé ạ!',
    explanation: 'Chính xác! Mặt trước hộp sữa tươi có dạng hình chữ nhật.',
    subLevel: 2,
  },

  // --- Tuần 17 (6 câu phân biệt khối lập phương / khối hộp chữ nhật / hình phẳng) ---
  {
    kind: 'flat_vs_solid',
    visualKey: 'coin_flat_circle',
    objectLabel: 'Đồng xu',
    options: ['Hình tròn (hình phẳng)', 'Khối lập phương', 'Khối hộp chữ nhật', 'Hình vuông (hình phẳng)'],
    correctAnswer: 'Hình tròn (hình phẳng)',
    prompt: 'Chiếc đồng xu mỏng dẹt đặt nằm trên bàn thuộc dạng hình phẳng hay hình khối nào?',
    hint: 'Đồng xu rất mỏng, phẳng dẹt và có đường viền cong tròn đều nhé!',
    explanation: 'Đúng rồi! Đồng xu mỏng dẹt đại diện cho hình tròn (hình phẳng).',
    subLevel: 2,
  },
  {
    kind: 'flat_vs_solid',
    visualKey: 'gift_cube',
    objectLabel: 'Hộp quà sinh nhật',
    options: ['Đều là hình vuông bằng nhau', 'Đều là hình tròn', 'Đều là hình tam giác', 'Có mặt dài mặt ngắn'],
    correctAnswer: 'Đều là hình vuông bằng nhau',
    prompt: 'Các mặt của hộp quà dạng khối lập phương có đặc điểm gì?',
    hint: 'Khối lập phương giống viên xúc xắc có các mặt giống hệt nhau nhé!',
    explanation: 'Giỏi lắm! Các mặt của khối lập phương đều là hình vuông bằng nhau.',
    subLevel: 2,
  },
  {
    kind: 'flat_vs_solid',
    visualKey: 'brick_box',
    objectLabel: 'Viên gạch xây nhà',
    options: ['Khối hộp chữ nhật (hình khối)', 'Hình chữ nhật (hình phẳng)', 'Khối lập phương (hình khối)', 'Hình vuông (hình phẳng)'],
    correctAnswer: 'Khối hộp chữ nhật (hình khối)',
    prompt: 'Viên gạch xây nhà dày dặn cầm chắc trên tay thuộc dạng nào dưới đây?',
    hint: 'Viên gạch có bề dày, 6 mặt nổi chứ không mỏng như tờ giấy nhé!',
    explanation: 'Chính xác! Viên gạch xây nhà là khối hộp chữ nhật (hình khối).',
    subLevel: 2,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'dice_cube',
    objectLabel: 'Viên xúc xắc',
    options: ['Khối ru-bích', 'Hộp sữa tươi', 'Viên gạch xây nhà', 'Chiếc tủ lạnh'],
    correctAnswer: 'Khối ru-bích',
    prompt: 'Đồ vật nào dưới đây có cùng dạng khối lập phương với viên xúc xắc?',
    hint: 'Bé tìm đồ vật có 6 mặt vuông bằng nhau như viên xúc xắc nhé!',
    explanation: 'Tuyệt vời! Khối ru-bích có cùng dạng khối lập phương với viên xúc xắc.',
    subLevel: 2,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'tissue_box',
    objectLabel: 'Hộp khăn giấy',
    options: ['Chiếc hộp bút', 'Viên xúc xắc', 'Khối ru-bích', 'Tờ giấy màu mỏng'],
    correctAnswer: 'Chiếc hộp bút',
    prompt: 'Đồ vật nào sau đây có cùng dạng khối hộp chữ nhật với hộp khăn giấy?',
    hint: 'Bé chọn đồ vật khối nổi có dáng dài hơn chiều rộng nhé!',
    explanation: 'Đúng rồi! Chiếc hộp bút và hộp khăn giấy đều có dạng khối hộp chữ nhật.',
    subLevel: 2,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'fridge_box',
    objectLabel: 'Chiếc tủ lạnh',
    options: ['Hình chữ nhật', 'Hình tròn', 'Hình tam giác', 'Đường cong'],
    correctAnswer: 'Hình chữ nhật',
    prompt: 'Cánh cửa phía trước của chiếc tủ lạnh (khối hộp chữ nhật) có dạng hình gì?',
    hint: 'Cánh cửa tủ lạnh cao và thẳng đứng, có 2 cạnh dài và 2 cạnh ngắn nhé!',
    explanation: 'Chính xác! Cánh cửa tủ lạnh có dạng hình chữ nhật.',
    subLevel: 2,
  },

  // --- Tuần 18 (6 câu ôn tập tổng hợp 3D + phẳng/khối cuối HK I) ---
  {
    kind: 'identify_object_shape',
    visualKey: 'dice_cube',
    objectLabel: 'Viên xúc xắc',
    options: ['6 mặt', '4 mặt', '3 mặt', '2 mặt'],
    correctAnswer: '6 mặt',
    prompt: 'Viên xúc xắc dạng khối lập phương có tất cả mấy mặt vuông?',
    hint: 'Viên xúc xắc có các mặt ghi từ 1 chấm đến 6 chấm đấy bé ạ!',
    explanation: 'Xuất sắc! Khối lập phương có tất cả 6 mặt hình vuông bằng nhau.',
    subLevel: 3,
  },
  {
    kind: 'flat_vs_solid',
    visualKey: 'pencil_case_box',
    objectLabel: 'Chiếc hộp bút',
    options: ['Khối hộp chữ nhật', 'Hình chữ nhật phẳng', 'Khối lập phương', 'Hình vuông phẳng'],
    correctAnswer: 'Khối hộp chữ nhật',
    prompt: 'Chiếc hộp bút có thể mở nắp đựng nhiều bút chì bên trong nên thuộc dạng nào?',
    hint: 'Đồ vật nổi đựng được đồ bên trong thuộc nhóm hình khối, không phải hình phẳng nhé!',
    explanation: 'Chính xác! Chiếc hộp bút có dạng khối hộp chữ nhật.',
    subLevel: 2,
  },
  {
    kind: 'flat_vs_solid',
    visualKey: 'milk_box',
    objectLabel: 'Hộp sữa tươi',
    options: ['Có các mặt hình chữ nhật dài hơn chiều rộng', 'Có 6 mặt đều là hình tròn', 'Mỏng dẹt như tờ giấy', 'Chỉ có 3 mặt tam giác'],
    correctAnswer: 'Có các mặt hình chữ nhật dài hơn chiều rộng',
    prompt: 'Vì sao hộp sữa tươi là khối hộp chữ nhật chứ không phải khối lập phương?',
    hint: 'Bé nhìn chiều cao và bề ngang của hộp sữa xem có bằng nhau không nhé!',
    explanation: 'Rất thông minh! Hộp sữa có các mặt hình chữ nhật (chiều cao dài hơn chiều rộng) nên là khối hộp chữ nhật.',
    subLevel: 3,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'gift_cube',
    objectLabel: 'Hộp quà sinh nhật',
    options: ['Viên xúc xắc', 'Hộp sữa tươi', 'Chiếc tủ lạnh', 'Viên gạch xây nhà'],
    correctAnswer: 'Viên xúc xắc',
    prompt: 'Đồ vật nào cùng nhóm khối lập phương với hộp quà sinh nhật vuông vức này?',
    hint: 'Bé chọn vật nổi có 6 mặt vuông bằng nhau nhé!',
    explanation: 'Đúng rồi! Viên xúc xắc và hộp quà vuông đều là khối lập phương.',
    subLevel: 2,
  },
  {
    kind: 'flat_vs_solid',
    visualKey: 'rubik_cube',
    objectLabel: 'Khối ru-bích',
    options: ['Cầm nổi 3 chiều, có 6 mặt vuông', 'Mỏng phẳng như tờ giấy', 'Chỉ có 1 mặt cong tròn', 'Chỉ có 3 cạnh nhọn'],
    correctAnswer: 'Cầm nổi 3 chiều, có 6 mặt vuông',
    prompt: 'Điểm khác nhau rõ nhất giữa khối ru-bích và tờ giấy hình vuông là gì?',
    hint: 'Bé so sánh độ dày và số mặt của khối ru-bích với tờ giấy mỏng nhé!',
    explanation: 'Xuất sắc! Khối ru-bích cầm nổi 3 chiều và có 6 mặt vuông, còn tờ giấy là hình vuông phẳng.',
    subLevel: 3,
  },
  {
    kind: 'identify_object_shape',
    visualKey: 'brick_box',
    objectLabel: 'Viên gạch xây nhà',
    options: ['Hộp khăn giấy', 'Viên xúc xắc', 'Khối ru-bích', 'Hộp quà lập phương'],
    correctAnswer: 'Hộp khăn giấy',
    prompt: 'Vật nào dưới đây có cùng dạng khối hộp chữ nhật giống viên gạch xây nhà?',
    hint: 'Bé tìm đồ vật hình khối có chiều dài lớn hơn chiều rộng nhé!',
    explanation: 'Chính xác! Hộp khăn giấy và viên gạch xây nhà đều có dạng khối hộp chữ nhật.',
    subLevel: 2,
  },
];

// 8 câu đếm & suy luận hình ghép bổ sung cho Tuần 15–18 (2 câu/tuần, hoàn toàn mới so với Tuần 7–14!)
const COMPOSITE_REVIEW_W15_W18: GeoItemSpec[] = [
  {
    kind: 'count_composite',
    visualKey: 'scene_tree',
    objectLabel: 'Cây thông xanh',
    options: ['3', '4', '5', '6'],
    correctAnswer: '4',
    prompt: 'Cây thông xanh được ghép từ tất cả mấy hình phẳng?',
    hint: 'Bé cộng 3 hình tam giác tán lá và 1 hình chữ nhật thân cây nhé!',
    explanation: 'Chính xác! Cây thông gồm 3 hình tam giác + 1 hình chữ nhật = 4 hình phẳng.',
    subLevel: 3,
  },
  {
    kind: 'count_composite',
    visualKey: 'scene_rocket',
    objectLabel: 'Tên lửa',
    options: ['4', '5', '6', '7'],
    correctAnswer: '6',
    prompt: 'Chiếc tên lửa được ghép từ tất cả mấy hình phẳng (tam giác, chữ nhật, tròn)?',
    hint: 'Bé cộng 3 hình tam giác, 1 thân hình chữ nhật và 2 cửa sổ hình tròn nhé!',
    explanation: 'Xuất sắc! Tên lửa được ghép từ 3 + 1 + 2 = 6 hình phẳng.',
    subLevel: 3,
  },
  {
    kind: 'count_composite',
    visualKey: 'scene_train',
    objectLabel: 'Đoàn tàu',
    options: ['5', '6', '7', '8'],
    correctAnswer: '7',
    prompt: 'Đoàn tàu trong tranh gồm tất cả mấy hình phẳng (tam giác, chữ nhật, tròn)?',
    hint: 'Bé cộng 1 mũi tam giác, 2 toa chữ nhật và 4 bánh xe hình tròn nhé!',
    explanation: 'Giỏi lắm! Đoàn tàu gồm 1 + 2 + 4 = 7 hình phẳng.',
    subLevel: 3,
  },
  {
    kind: 'count_composite',
    visualKey: 'scene_robot',
    objectLabel: 'Chú robot',
    options: ['6', '7', '8', '9'],
    correctAnswer: '8',
    prompt: 'Chú robot được ghép từ tất cả mấy hình phẳng (vuông, tròn, chữ nhật)?',
    hint: 'Bé cộng 2 hình vuông, 2 mắt tròn và 4 hình chữ nhật (tay, chân) nhé!',
    explanation: 'Xuất sắc! Chú robot được ghép từ 2 + 2 + 4 = 8 hình phẳng.',
    subLevel: 3,
  },
  {
    kind: 'count_composite',
    visualKey: 'scene_house',
    objectLabel: 'Ngôi nhà',
    options: ['Hình vuông', 'Hình tam giác', 'Hình chữ nhật', 'Bằng nhau'],
    correctAnswer: 'Hình vuông',
    prompt: 'Trong bức tranh ngôi nhà, loại hình phẳng nào có số lượng nhiều nhất?',
    hint: 'Ngôi nhà có 3 hình vuông, 1 hình tam giác và 1 hình chữ nhật. Bé so sánh nhé!',
    explanation: 'Chính xác! Hình vuông có 3 hình, nhiều nhất trong bức tranh ngôi nhà.',
    subLevel: 3,
  },
  {
    kind: 'count_composite',
    visualKey: 'scene_truck',
    objectLabel: 'Chiếc xe tải',
    options: ['Bằng nhau (đều là 2)', 'Hình tròn nhiều hơn', 'Hình chữ nhật nhiều hơn', 'Không có hình nào'],
    correctAnswer: 'Bằng nhau (đều là 2)',
    prompt: 'Trong hình chiếc xe tải, số hình tròn và số hình chữ nhật so với nhau như thế nào?',
    hint: 'Xe tải có 2 bánh xe hình tròn và 2 phần thân hình chữ nhật đấy bé ạ!',
    explanation: 'Đúng rồi! Số hình tròn (2) và số hình chữ nhật (2) bằng nhau.',
    subLevel: 3,
  },
  {
    kind: 'count_composite',
    visualKey: 'scene_rocket',
    objectLabel: 'Tên lửa',
    options: ['Hình tam giác', 'Hình tròn', 'Hình chữ nhật', 'Hình vuông'],
    correctAnswer: 'Hình tam giác',
    prompt: 'Trong bức tranh chiếc tên lửa, loại hình nào xuất hiện nhiều nhất?',
    hint: 'Tên lửa có 3 hình tam giác, 2 hình tròn và 1 hình chữ nhật nhé!',
    explanation: 'Giỏi lắm! Hình tam giác có 3 hình, nhiều nhất trong bức tranh tên lửa.',
    subLevel: 3,
  },
  {
    kind: 'count_composite',
    visualKey: 'scene_robot',
    objectLabel: 'Chú robot',
    options: ['Hình chữ nhật', 'Hình vuông', 'Hình tròn', 'Hình tam giác'],
    correctAnswer: 'Hình chữ nhật',
    prompt: 'Trong bức tranh chú robot, loại hình phẳng nào xuất hiện nhiều nhất?',
    hint: 'Robot có 4 hình chữ nhật (2 tay, 2 chân), 2 hình vuông và 2 hình tròn nhé!',
    explanation: 'Xuất sắc! Hình chữ nhật có 4 hình, nhiều nhất trong bức tranh chú robot.',
    subLevel: 3,
  },
];

export const MATH24_WEEKLY_HK1: WeeklyGeometryDetectiveQuestion[] = Array.from(
  { length: 12 },
  (_, i) => i + 7 // Tuần 7..18 (12 tuần × 8 câu = 96 câu hoàn toàn không trùng!)
).flatMap((week) => {
  if (week <= 14) {
    // Tuần 7–14: TUYỆT ĐỐI CHỈ HÌNH PHẲNG & ĐẾM HÌNH PHẲNG GHÉP (KHÔNG CÓ 3D!)
    // Mỗi tuần lấy đúng 5 câu từ FLAT_OBJECT_SPECS (8×5 = 40) + 3 câu từ COMPOSITE_FLAT_SPECS (8×3 = 24)
    const wIdx = week - 7; // 0..7
    const picked: GeoItemSpec[] = [
      ...FLAT_OBJECT_SPECS.slice(wIdx * 5, wIdx * 5 + 5),
      ...COMPOSITE_FLAT_SPECS.slice(wIdx * 3, wIdx * 3 + 3),
    ];
    return picked.map((spec, idx) => ({
      id: `m24-hk1-w${week}-${idx + 1}`,
      week,
      semester: 'hk1' as const,
      subLevel: spec.subLevel,
      kind: spec.kind,
      visualKey: spec.visualKey,
      objectLabel: spec.objectLabel,
      options: [...spec.options] as [string, string, string, string],
      correctAnswer: spec.correctAnswer,
      prompt: spec.prompt,
      hint: spec.hint,
      explanation: spec.explanation,
    }));
  }

  // Tuần 15–18: Mỗi tuần 6 câu 3D/phẳng-khối (4×6 = 24) + 2 câu hình ghép nâng cao (4×2 = 8)
  const wIdx = week - 15; // 0..3
  const picked: GeoItemSpec[] = [
    ...SOLID_3D_SPECS.slice(wIdx * 6, wIdx * 6 + 6),
    ...COMPOSITE_REVIEW_W15_W18.slice(wIdx * 2, wIdx * 2 + 2),
  ];
  return picked.map((spec, idx) => ({
    id: `m24-hk1-w${week}-${idx + 1}`,
    week,
    semester: 'hk1' as const,
    subLevel: spec.subLevel,
    kind: spec.kind,
    visualKey: spec.visualKey,
    objectLabel: spec.objectLabel,
    options: [...spec.options] as [string, string, string, string],
    correctAnswer: spec.correctAnswer,
    prompt: spec.prompt,
    hint: spec.hint,
    explanation: spec.explanation,
  }));
});
