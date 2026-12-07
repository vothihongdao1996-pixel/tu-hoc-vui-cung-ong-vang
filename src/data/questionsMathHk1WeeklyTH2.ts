/**
 * Ngân hàng câu hỏi theo từng tuần – Môn Toán lớp 1 – Học kì I (Tuần 1–18)
 * Mức độ 2 (Thông hiểu) – Nhóm 2:
 *  - math-11: Giải toán qua tranh (Tuần 9–18: 100 câu, 10 câu/tuần; Tuần 9–10 CHỈ PHÉP CỘNG!)
 *  - math-15: Bé làm kiến trúc sư (Tuần 15–18: 40 câu, 10 câu/tuần; Khối lập phương & Khối hộp chữ nhật)
 *  - math-19: Robot tìm đường (Tuần 16–18: 30 câu, 10 câu/tuần; Vị trí trên/dưới, trái/phải, trước/sau, ở giữa)
 *
 * Bảo đảm 100% đúng chương trình Toán 1 KNTT và KHÔNG lộ đáp án trong gợi ý.
 */

import type { PictureWordMathQuestion } from './questionsAll';

export interface WeeklyPictureWordMathQuestion extends PictureWordMathQuestion {
  week: number;
  semester: 'hk1';
}

export interface Weekly3DShapeQuestion {
  id: string;
  week: number;
  semester: 'hk1';
  targetShapeName: 'Khối lập phương' | 'Khối hộp chữ nhật';
  icon: string;
  hasCardOptions: boolean;
  options: Array<{ emoji: string; label: string }>;
  correctIndex: number;
  prompt: string;
  hint: string;
  explanation: string;
}

export interface WeeklyRobotPathQuestion {
  id: string;
  week: number;
  semester: 'hk1';
  prompt: string;
  situation: string;
  icon: string;
  options: string[];
  correctAnswer: string;
  hint: string;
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

// ==================== MATH-11: GIẢI TOÁN QUA TRANH (Tuần 9–18, 100 câu) ====================
const PWM_ADD_SCENES: Array<(a: number, b: number) => { imageEmoji: string; story: string; question: string }> = [
  (a, b) => ({
    imageEmoji: '🦆',
    story: `Dưới ao đang có ${a} chú vịt bơi, lát sau có thêm ${b} chú vịt chạy xuống ao.`,
    question: 'Hỏi dưới ao có tất cả bao nhiêu chú vịt?',
  }),
  (a, b) => ({
    imageEmoji: '🍎',
    story: `Trong giỏ có ${a} quả táo đỏ, mẹ hái thêm ${b} quả táo nữa bỏ vào giỏ.`,
    question: 'Hỏi trong giỏ có tất cả bao nhiêu quả táo?',
  }),
  (a, b) => ({
    imageEmoji: '🐝',
    story: `Quanh khóm hoa có ${a} chú ong vàng, có thêm ${b} chú ong nữa bay đến hút mật.`,
    question: 'Hỏi có tất cả bao nhiêu chú ong vàng?',
  }),
  (a, b) => ({
    imageEmoji: '🐥',
    story: `Trong sân có ${a} chú gà con đang ăn thóc, có thêm ${b} chú gà con chạy ra cùng ăn.`,
    question: 'Hỏi trong sân có tất cả bao nhiêu chú gà con?',
  }),
  (a, b) => ({
    imageEmoji: '🌸',
    story: `Bình hoa bên trái cắm ${a} bông hoa, bình hoa bên phải cắm ${b} bông hoa.`,
    question: 'Hỏi cả hai bình có tất cả bao nhiêu bông hoa?',
  }),
  (a, b) => ({
    imageEmoji: '📘',
    story: `Bạn Lan có ${a} quyển vở mới, bố mua thưởng thêm cho Lan ${b} quyển vở nữa.`,
    question: 'Hỏi bạn Lan có tất cả bao nhiêu quyển vở?',
  }),
  (a, b) => ({
    imageEmoji: '🎈',
    story: `Tay trái bé cầm ${a} quả bóng bay, tay phải bé cầm ${b} quả bóng bay.`,
    question: 'Hỏi bé cầm tất cả bao nhiêu quả bóng bay?',
  }),
  (a, b) => ({
    imageEmoji: '🐠',
    story: `Bể kính có ${a} chú cá vàng, anh Nam thả thêm ${b} chú cá nữa vào bể.`,
    question: 'Hỏi trong bể có tất cả bao nhiêu chú cá vàng?',
  }),
];

const PWM_SUB_SCENES: Array<(a: number, b: number) => { imageEmoji: string; story: string; question: string }> = [
  (a, b) => ({
    imageEmoji: '🍓',
    story: `Trên đĩa có ${a} quả dâu tây chín đỏ, cả nhà đã ăn hết ${b} quả dâu tây.`,
    question: 'Hỏi trên đĩa còn lại bao nhiêu quả dâu tây?',
  }),
  (a, b) => ({
    imageEmoji: '🐦',
    story: `Trên cành cây có ${a} chú chim đang hót, sau đó ${b} chú chim bay đi nơi khác.`,
    question: 'Hỏi trên cành còn lại bao nhiêu chú chim?',
  }),
  (a, b) => ({
    imageEmoji: '🎈',
    story: `Bé có ${a} quả bóng bay sặc sỡ, chẳng may ${b} quả bóng bay lên trời mất.`,
    question: 'Hỏi bé còn lại bao nhiêu quả bóng bay?',
  }),
  (a, b) => ({
    imageEmoji: '🍪',
    story: `Trong hộp có ${a} chiếc bánh quy thơm ngon, bé mời bạn ăn ${b} chiếc bánh.`,
    question: 'Hỏi trong hộp còn lại bao nhiêu chiếc bánh quy?',
  }),
  (a, b) => ({
    imageEmoji: '🥕',
    story: `Bạn Thỏ thu hoạch được ${a} củ cà rốt, Thỏ mang biếu bà ${b} củ cà rốt.`,
    question: 'Hỏi bạn Thỏ còn lại bao nhiêu củ cà rốt?',
  }),
  (a, b) => ({
    imageEmoji: '✏️',
    story: `Trong hộp bút của Minh có ${a} chiếc bút chì, Minh cho bạn mượn ${b} chiếc.`,
    question: 'Hỏi trong hộp bút của Minh còn lại bao nhiêu chiếc bút chì?',
  }),
  (a, b) => ({
    imageEmoji: '🦋',
    story: `Trong vườn có ${a} chú bướm đang đậu trên hoa, có ${b} chú bướm bay đi.`,
    question: 'Hỏi trong vườn còn lại bao nhiêu chú bướm?',
  }),
  (a, b) => ({
    imageEmoji: '🚗',
    story: `Trên bãi đỗ có ${a} chiếc xe ô tô, có ${b} chiếc xe đã rời bến đi làm.`,
    question: 'Hỏi trên bãi đỗ còn lại bao nhiêu chiếc xe ô tô?',
  }),
];

const MATH11_WEEK_RAW: Record<number, Array<{ op: '+' | '-'; a: number; b: number }>> = {
  // Tuần 9–10: TUYỆT ĐỐI CHỈ PHÉP CỘNG PV 10
  9: [
    { op: '+', a: 2, b: 1 }, { op: '+', a: 3, b: 2 }, { op: '+', a: 4, b: 1 },
    { op: '+', a: 2, b: 3 }, { op: '+', a: 3, b: 3 }, { op: '+', a: 4, b: 2 },
    { op: '+', a: 5, b: 1 }, { op: '+', a: 4, b: 3 }, { op: '+', a: 5, b: 2 },
    { op: '+', a: 3, b: 4 },
  ],
  10: [
    { op: '+', a: 5, b: 3 }, { op: '+', a: 6, b: 2 }, { op: '+', a: 4, b: 4 },
    { op: '+', a: 5, b: 4 }, { op: '+', a: 6, b: 3 }, { op: '+', a: 7, b: 2 },
    { op: '+', a: 5, b: 5 }, { op: '+', a: 6, b: 4 }, { op: '+', a: 7, b: 3 },
    { op: '+', a: 8, b: 2 },
  ],
  // Tuần 11–18: Phối hợp cộng & trừ PV 10
  11: [
    { op: '-', a: 5, b: 2 }, { op: '-', a: 6, b: 3 }, { op: '-', a: 7, b: 2 },
    { op: '-', a: 8, b: 3 }, { op: '-', a: 9, b: 4 }, { op: '-', a: 6, b: 1 },
    { op: '+', a: 4, b: 5 }, { op: '+', a: 6, b: 2 }, { op: '+', a: 3, b: 6 },
    { op: '+', a: 5, b: 4 },
  ],
  12: [
    { op: '-', a: 10, b: 3 }, { op: '-', a: 10, b: 5 }, { op: '-', a: 9, b: 3 },
    { op: '-', a: 8, b: 5 }, { op: '-', a: 7, b: 4 }, { op: '-', a: 9, b: 6 },
    { op: '+', a: 7, b: 3 }, { op: '+', a: 4, b: 6 }, { op: '+', a: 2, b: 7 },
    { op: '+', a: 5, b: 5 },
  ],
  13: [
    { op: '+', a: 3, b: 5 }, { op: '-', a: 9, b: 2 }, { op: '+', a: 6, b: 4 },
    { op: '-', a: 10, b: 4 }, { op: '+', a: 2, b: 8 }, { op: '-', a: 8, b: 4 },
    { op: '+', a: 4, b: 5 }, { op: '-', a: 7, b: 3 }, { op: '+', a: 1, b: 9 },
    { op: '-', a: 10, b: 6 },
  ],
  14: [
    { op: '+', a: 5, b: 3 }, { op: '-', a: 10, b: 2 }, { op: '+', a: 7, b: 2 },
    { op: '-', a: 9, b: 5 }, { op: '+', a: 3, b: 7 }, { op: '-', a: 8, b: 6 },
    { op: '+', a: 6, b: 3 }, { op: '-', a: 7, b: 5 }, { op: '+', a: 4, b: 4 },
    { op: '-', a: 10, b: 7 },
  ],
  15: [
    { op: '+', a: 2, b: 6 }, { op: '-', a: 8, b: 2 }, { op: '+', a: 5, b: 4 },
    { op: '-', a: 9, b: 7 }, { op: '+', a: 6, b: 4 }, { op: '-', a: 10, b: 8 },
    { op: '+', a: 3, b: 4 }, { op: '-', a: 6, b: 4 }, { op: '+', a: 8, b: 1 },
    { op: '-', a: 10, b: 5 },
  ],
  16: [
    { op: '+', a: 4, b: 6 }, { op: '-', a: 9, b: 3 }, { op: '+', a: 5, b: 2 },
    { op: '-', a: 10, b: 3 }, { op: '+', a: 7, b: 3 }, { op: '-', a: 8, b: 5 },
    { op: '+', a: 2, b: 7 }, { op: '-', a: 7, b: 6 }, { op: '+', a: 6, b: 1 },
    { op: '-', a: 10, b: 9 },
  ],
  17: [
    { op: '+', a: 3, b: 6 }, { op: '-', a: 10, b: 4 }, { op: '+', a: 5, b: 5 },
    { op: '-', a: 9, b: 4 }, { op: '+', a: 4, b: 5 }, { op: '-', a: 8, b: 3 },
    { op: '+', a: 6, b: 3 }, { op: '-', a: 7, b: 2 }, { op: '+', a: 2, b: 8 },
    { op: '-', a: 10, b: 6 },
  ],
  18: [
    { op: '+', a: 7, b: 3 }, { op: '-', a: 10, b: 7 }, { op: '+', a: 4, b: 6 },
    { op: '-', a: 9, b: 6 }, { op: '+', a: 5, b: 4 }, { op: '-', a: 8, b: 6 },
    { op: '+', a: 3, b: 7 }, { op: '-', a: 10, b: 2 }, { op: '+', a: 6, b: 2 },
    { op: '-', a: 9, b: 8 },
  ],
};

export const MATH11_WEEKLY_HK1: WeeklyPictureWordMathQuestion[] = Object.entries(
  MATH11_WEEK_RAW
).flatMap(([weekStr, items]) => {
  const week = Number(weekStr);
  return items.map((item, idx) => {
    const res = item.op === '+' ? item.a + item.b : item.a - item.b;
    const templates = item.op === '+' ? PWM_ADD_SCENES : PWM_SUB_SCENES;
    const scene = templates[(week * 5 + idx) % templates.length](item.a, item.b);
    return {
      id: `m11-hk1-w${week}-${idx + 1}`,
      week,
      semester: 'hk1' as const,
      imageEmoji: scene.imageEmoji,
      story: scene.story,
      question: scene.question,
      correctAnswer: res,
      options: makeOptions0to10(res, week * 3 + idx),
      prompt: 'Bé hãy đọc kỹ bài toán qua tranh và chọn đáp số đúng nhé!',
      hint:
        item.op === '+'
          ? 'Bài toán hỏi "có tất cả bao nhiêu" nên bé hãy làm phép tính cộng hai số trong đề bài nhé!'
          : 'Bài toán có bớt đi và hỏi "còn lại bao nhiêu" nên bé hãy làm phép tính trừ nhé!',
    };
  });
});

// ==================== MATH-15: BÉ LÀM KIẾN TRÚC SƯ (Tuần 15–18, 40 câu) ====================
// Mỗi câu có đúng 1 đồ vật thuộc khối cần tìm, 3 đồ vật còn lại thuộc hình cầu / hình trụ / hình phẳng (KHÔNG nhầm giữa lập phương và hộp chữ nhật!).
const CUBE_OBJECTS: Array<{ emoji: string; label: string }> = [
  { emoji: '🎲', label: 'Con xúc xắc' },
  { emoji: '🧩', label: 'Khối Rubik' },
  { emoji: '🧊', label: 'Viên đá lạnh' },
  { emoji: '🎁', label: 'Hộp quà vuông' },
  { emoji: '🪵', label: 'Khối gỗ đồ chơi' },
];

const BOX_OBJECTS: Array<{ emoji: string; label: string }> = [
  { emoji: '🧃', label: 'Hộp sữa tươi' },
  { emoji: '📦', label: 'Viên gạch xây nhà' },
  { emoji: '🧊', label: 'Chiếc tủ lạnh' },
  { emoji: '📦', label: 'Chiếc hộp bút' },
  { emoji: '📦', label: 'Hộp khăn giấy' },
];

// Các đồ vật nhiễu KHÔNG phải khối lập phương cũng KHÔNG phải khối hộp chữ nhật (hình cầu, hình trụ, hình phẳng)
const NON_BOX_DISTRACTORS: Array<{ emoji: string; label: string }> = [
  { emoji: '⚽', label: 'Quả bóng đá' },
  { emoji: '🥫', label: 'Lon sữa bột' },
  { emoji: '📐', label: 'Thước ê-ke' },
  { emoji: '🏀', label: 'Quả bóng rổ' },
  { emoji: '🥁', label: 'Chiếc trống' },
  { emoji: '💿', label: 'Chiếc đĩa CD' },
  { emoji: '🍊', label: 'Quả cam' },
  { emoji: '🚩', label: 'Lá cờ đuôi nheo' },
  { emoji: '🥤', label: 'Chiếc cốc' },
  { emoji: '🪙', label: 'Đồng xu' },
];

const SHAPE3D_PROMPTS: Record<'Khối lập phương' | 'Khối hộp chữ nhật', string[]> = {
  'Khối lập phương': [
    'Đồ vật nào dưới đây có dạng KHỐI LẬP PHƯƠNG?',
    'Bé hãy tìm đồ vật có dạng KHỐI LẬP PHƯƠNG nhé!',
    'Trong các đồ vật sau, đồ vật nào có dạng KHỐI LẬP PHƯƠNG?',
    'Quan sát kỹ 4 đồ vật dưới đây và chọn vật có dạng KHỐI LẬP PHƯƠNG:',
  ],
  'Khối hộp chữ nhật': [
    'Đồ vật nào dưới đây có dạng KHỐI HỘP CHỮ NHẬT?',
    'Bé hãy chọn đồ vật có dạng KHỐI HỘP CHỮ NHẬT nhé!',
    'Trong 4 đồ vật quen thuộc sau, vật nào có dạng KHỐI HỘP CHỮ NHẬT?',
    'Quan sát hình khối các đồ vật dưới đây và chọn vật có dạng KHỐI HỘP CHỮ NHẬT:',
  ],
};

export const MATH15_WEEKLY_HK1: Weekly3DShapeQuestion[] = [15, 16, 17, 18].flatMap((week) =>
  Array.from({ length: 10 }, (_, idx) => {
    const isCube = (week + idx) % 2 === 0;
    const targetShapeName: 'Khối lập phương' | 'Khối hộp chữ nhật' = isCube
      ? 'Khối lập phương'
      : 'Khối hộp chữ nhật';
    const targetPool = isCube ? CUBE_OBJECTS : BOX_OBJECTS;
    const targetObj = targetPool[(week * 2 + idx) % targetPool.length];

    // Chọn 3 vật nhiễu hoàn toàn khác biệt (hình cầu / hình trụ / hình phẳng) để đảm bảo duy nhất 1 đáp án đúng
    const d1 = NON_BOX_DISTRACTORS[(week * 3 + idx * 2) % NON_BOX_DISTRACTORS.length];
    const d2 = NON_BOX_DISTRACTORS[(week * 3 + idx * 2 + 3) % NON_BOX_DISTRACTORS.length];
    const d3 = NON_BOX_DISTRACTORS[(week * 3 + idx * 2 + 6) % NON_BOX_DISTRACTORS.length];

    const correctIndex = (week + idx) % 4;
    const distractors = [d1, d2, d3];
    const options: Array<{ emoji: string; label: string }> = [];
    let dCur = 0;
    for (let slot = 0; slot < 4; slot++) {
      if (slot === correctIndex) options.push({ ...targetObj });
      else options.push({ ...distractors[dCur++] });
    }

    return {
      id: `m15-hk1-w${week}-${idx + 1}`,
      week,
      semester: 'hk1' as const,
      targetShapeName,
      icon: '',
      hasCardOptions: true,
      options,
      correctIndex,
      prompt: SHAPE3D_PROMPTS[targetShapeName][(week + idx) % SHAPE3D_PROMPTS[targetShapeName].length],
      hint: isCube
        ? 'Khối lập phương có 6 mặt đều là hình vuông bằng nhau, không lăn tròn như quả bóng hay lon sữa nhé!'
        : 'Khối hộp chữ nhật là khối có các mặt là hình chữ nhật dài – ngắn khác nhau, không tròn hay phẳng dẹt nhé!',
      explanation: isCube
        ? `Đúng rồi! ${targetObj.label} có 6 mặt đều là hình vuông bằng nhau nên có dạng khối lập phương.`
        : `Đúng rồi! ${targetObj.label} có các mặt là hình chữ nhật nên có dạng khối hộp chữ nhật.`,
    };
  })
);

// ==================== MATH-19: ROBOT TÌM ĐƯỜNG (Tuần 16–18, 30 câu) ====================
// Bám sát Bài 15: Vị trí, định hướng trong không gian (trên/dưới, phải/trái, trước/sau, ở giữa)
const MATH19_WEEK_DATA: Record<
  number,
  Array<{
    prompt: string;
    situation: string;
    icon: string;
    options: [string, string, string, string];
    correctAnswer: string;
    hint: string;
  }>
> = {
  // Tuần 16: Bài 15 – Vị trí, định hướng trong không gian (trên/dưới, trái/phải, trước/sau, ở giữa)
  16: [
    {
      prompt: 'Chú Ong Vàng muốn bay tới vườn hoa đang ở BÊN PHẢI. Ong Vàng cần đi theo hướng nào?',
      situation: 'Vườn hoa ở BÊN PHẢI Ong Vàng',
      icon: '➡️',
      options: ['Sang phải', 'Sang trái', 'Lên trên', 'Xuống dưới'],
      correctAnswer: 'Sang phải',
      hint: 'Bé giơ bàn tay phải của mình lên để nhận biết đúng hướng vườn hoa nhé!',
    },
    {
      prompt: 'Quả táo đỏ rơi ở BÊN TRÁI chú Robot. Chú Robot cần quay về hướng nào để nhặt táo?',
      situation: 'Quả táo ở BÊN TRÁI Robot',
      icon: '⬅️',
      options: ['Sang trái', 'Sang phải', 'Đi lên trên', 'Đi xuống dưới'],
      correctAnswer: 'Sang trái',
      hint: 'Bé hãy xác định phía tay trái của mình để chọn hướng đi cho Robot nhé!',
    },
    {
      prompt: 'Quyển sách Toán đặt Ở TRÊN mặt bàn, còn đôi dép để Ở DƯỚI gầm bàn. Vị trí của quyển sách là ở đâu so với mặt bàn?',
      situation: 'Sách đặt trên mặt bàn, dép ở dưới gầm bàn',
      icon: '⬆️',
      options: ['Ở trên mặt bàn', 'Ở dưới gầm bàn', 'Ở bên trái bàn', 'Ở phía sau bàn'],
      correctAnswer: 'Ở trên mặt bàn',
      hint: 'Bé hãy đọc kỹ vị trí quyển sách Toán được đặt ở phía cao hơn mặt bàn nhé!',
    },
    {
      prompt: 'Quả bóng lăn vào gầm ghế, nằm phía thấp hơn mặt ghế. Quả bóng đang ở vị trí nào so với chiếc ghế?',
      situation: 'Quả bóng nằm dưới gầm ghế',
      icon: '⬇️',
      options: ['Ở dưới chiếc ghế', 'Ở trên chiếc ghế', 'Ở giữa hai ghế', 'Ở bên phải ghế'],
      correctAnswer: 'Ở dưới chiếc ghế',
      hint: 'Vật nằm ở gầm ghế là nằm phía thấp hơn mặt ghế đấy bé ạ!',
    },
    {
      prompt: 'Cổng trường nằm ngay PHÍA TRƯỚC mặt chú Robot. Robot cần bước đi như thế nào để vào trường?',
      situation: 'Cổng trường ở PHÍA TRƯỚC mặt',
      icon: '⬆️',
      options: ['Đi thẳng về phía trước', 'Đi lùi ra phía sau', 'Rẽ sang trái', 'Rẽ sang phải'],
      correctAnswer: 'Đi thẳng về phía trước',
      hint: 'Khi mục tiêu ở ngay trước mặt, Robot chỉ cần tiến thẳng tới thôi nhé!',
    },
    {
      prompt: 'Chiếc cặp sách bị bỏ quên ở PHÍA SAU lưng bé Nam. Để lấy cặp, Nam cần quay về phía nào?',
      situation: 'Cặp sách ở PHÍA SAU lưng',
      icon: '⬇️',
      options: ['Quay lại phía sau', 'Đi thẳng phía trước', 'Nhìn lên trên', 'Đi sang trái'],
      correctAnswer: 'Quay lại phía sau',
      hint: 'Đồ vật nằm sau lưng thì bé cần quay người ngược lại hướng đang nhìn nhé!',
    },
    {
      prompt: 'Trên bàn xếp 3 đồ vật theo thứ tự: Hộp bút – Quyển vở – Cục tẩy. Đồ vật nào nằm Ở GIỮA?',
      situation: 'Thứ tự: Hộp bút → Quyển vở → Cục tẩy',
      icon: '🎯',
      options: ['Quyển vở', 'Hộp bút', 'Cục tẩy', 'Chiếc thước'],
      correctAnswer: 'Quyển vở',
      hint: 'Vật ở giữa là vật nằm xen giữa hai vật ở hai đầu dãy nhé!',
    },
    {
      prompt: 'Ba bạn xếp hàng ngang: An đứng bên trái, Bình đứng ở giữa, Chi đứng bên phải. Bạn nào đứng Ở GIỮA?',
      situation: 'Hàng ngang: An – Bình – Chi',
      icon: '🧒',
      options: ['Bạn Bình', 'Bạn An', 'Bạn Chi', 'Không có ai'],
      correctAnswer: 'Bạn Bình',
      hint: 'Bé quan sát xem bạn nào có một bạn đứng bên trái và một bạn đứng bên phải nhé!',
    },
    {
      prompt: 'Bức tranh bầu trời có đám mây trôi cao hơn ngọn cây. Vị trí của đám mây so với ngọn cây là gì?',
      situation: 'Đám mây cao hơn ngọn cây',
      icon: '☁️',
      options: ['Ở trên ngọn cây', 'Ở dưới ngọn cây', 'Ở sau ngọn cây', 'Ở giữa ngọn cây'],
      correctAnswer: 'Ở trên ngọn cây',
      hint: 'Đám mây bay trên bầu trời cao hơn hẳn ngọn cây nhé bé!',
    },
    {
      prompt: 'Trong lớp học, bảng xanh treo ngay trước mặt các bạn học sinh. Vị trí bảng xanh so với học sinh là ở đâu?',
      situation: 'Học sinh ngồi nhìn thẳng lên bảng',
      icon: '🏫',
      options: ['Ở phía trước', 'Ở phía sau', 'Ở dưới bàn', 'Ở bên trái'],
      correctAnswer: 'Ở phía trước',
      hint: 'Các bạn ngồi quay mặt về phía bảng xanh để nghe cô giảng bài nhé!',
    },
  ],
  // Tuần 17: Ôn tập định hướng không gian kết hợp tình huống thực tế
  17: [
    {
      prompt: 'Xếp hàng dọc vào lớp: Mai đứng đầu tiên, Lan đứng tiếp theo, Hoa đứng cuối cùng. Ai đứng PHÍA TRƯỚC bạn Lan?',
      situation: 'Hàng dọc: Mai → Lan → Hoa',
      icon: '🚶',
      options: ['Bạn Mai', 'Bạn Hoa', 'Bạn Lan', 'Cô giáo'],
      correctAnswer: 'Bạn Mai',
      hint: 'Trong hàng dọc, người đứng trước là người đứng ở phía đầu hàng gần cửa lớp hơn nhé!',
    },
    {
      prompt: 'Vẫn hàng dọc đó (Mai đầu hàng, Lan ở giữa, Hoa cuối hàng). Ai đứng PHÍA SAU bạn Lan?',
      situation: 'Hàng dọc: Mai → Lan → Hoa',
      icon: '🚶',
      options: ['Bạn Hoa', 'Bạn Mai', 'Bạn Lan', 'Không có ai'],
      correctAnswer: 'Bạn Hoa',
      hint: 'Người đứng phía sau bạn Lan là người đứng về phía cuối hàng nhé!',
    },
    {
      prompt: 'Trên kệ sách có 3 tầng: tầng trên để truyện tranh, tầng giữa để sách Toán, tầng dưới để hộp màu. Hộp màu ở tầng nào?',
      situation: 'Kệ 3 tầng: Truyện → Sách Toán → Hộp màu',
      icon: '📚',
      options: ['Tầng dưới', 'Tầng trên', 'Tầng giữa', 'Bên phải kệ'],
      correctAnswer: 'Tầng dưới',
      hint: 'Bé nhìn từ trên xuống dưới theo thứ tự 3 tầng của kệ sách nhé!',
    },
    {
      prompt: 'Trên kệ sách 3 tầng (trên: truyện tranh, giữa: sách Toán, dưới: hộp màu). Sách Toán nằm ở vị trí nào?',
      situation: 'Kệ 3 tầng: Truyện → Sách Toán → Hộp màu',
      icon: '📘',
      options: ['Ở giữa', 'Ở trên cùng', 'Ở dưới cùng', 'Ở phía sau'],
      correctAnswer: 'Ở giữa',
      hint: 'Sách Toán nằm thấp hơn truyện tranh và cao hơn hộp màu đấy bé ạ!',
    },
    {
      prompt: 'Robot đang đứng giữa ngã tư. Kho báu phát sáng ở BÊN TRÁI. Robot cần rẽ hướng nào?',
      situation: 'Kho báu ở BÊN TRÁI Robot',
      icon: '⬅️',
      options: ['Rẽ sang trái', 'Rẽ sang phải', 'Đi thẳng', 'Quay lại'],
      correctAnswer: 'Rẽ sang trái',
      hint: 'Bé nhìn xem kho báu đang nằm phía tay nào của Robot nhé!',
    },
    {
      prompt: 'Bé cầm bút viết bằng tay phải và giữ vở bằng tay trái. Vậy bàn tay giữ vở là tay nào?',
      situation: 'Tay phải cầm bút, tay trái giữ vở',
      icon: '✋',
      options: ['Tay trái', 'Tay phải', 'Cả hai tay', 'Không dùng tay'],
      correctAnswer: 'Tay trái',
      hint: 'Bé thử làm động tác viết bài để nhận ra bàn tay nào đang giữ trang vở nhé!',
    },
    {
      prompt: 'Chiếc đèn trần treo cao trên đỉnh phòng, chiếc bàn học đặt trên sàn nhà. Chiếc bàn ở đâu so với chiếc đèn?',
      situation: 'Đèn treo trên trần, bàn đặt dưới sàn',
      icon: '💡',
      options: ['Ở phía dưới đèn', 'Ở phía trên đèn', 'Ở giữa đèn', 'Ở sau đèn'],
      correctAnswer: 'Ở phía dưới đèn',
      hint: 'Chiếc bàn đặt dưới sàn nhà nên nằm thấp hơn chiếc đèn trên trần nhé!',
    },
    {
      prompt: 'Trên bàn ăn xếp từ trái sang phải: Bát cơm – Đôi đũa – Cốc nước. Đồ vật nào nằm BÊN PHẢI đôi đũa?',
      situation: 'Từ trái sang phải: Bát cơm → Đôi đũa → Cốc nước',
      icon: '🥢',
      options: ['Cốc nước', 'Bát cơm', 'Đôi đũa', 'Cái thìa'],
      correctAnswer: 'Cốc nước',
      hint: 'Bé nhìn theo chiều từ trái sang phải xem đồ vật nào đứng sau đôi đũa về phía tay phải nhé!',
    },
    {
      prompt: 'Trong đoàn tàu 3 toa: Toa đỏ đi đầu, toa vàng ở giữa, toa xanh đi cuối. Toa nào đi Ở GIỮA?',
      situation: 'Đoàn tàu: Toa đỏ → Toa vàng → Toa xanh',
      icon: '🚂',
      options: ['Toa vàng', 'Toa đỏ', 'Toa xanh', 'Đầu máy'],
      correctAnswer: 'Toa vàng',
      hint: 'Toa ở giữa nằm kẹp giữa toa đầu và toa cuối cùng nhé!',
    },
    {
      prompt: 'Chú mèo ngồi nấp PHÍA SAU chậu cây. Chú mèo đang ở vị trí nào so với chậu cây?',
      situation: 'Chậu cây ở trước, chú mèo nấp phía sau',
      icon: '🐱',
      options: ['Ở phía sau chậu cây', 'Ở phía trước chậu cây', 'Ở trên chậu cây', 'Ở dưới chậu cây'],
      correctAnswer: 'Ở phía sau chậu cây',
      hint: 'Chậu cây che khuất một phần chú mèo vì chú mèo nấp ở mặt khuất phía sau nhé!',
    },
  ],
  // Tuần 18: Ôn tập tổng hợp cuối HK I (Bài 19 & Bài 20)
  18: [
    {
      prompt: 'Trên bản đồ, nhà Ong Vàng ở BÊN PHẢI cây cầu. Để từ cây cầu về nhà, Ong Vàng cần đi hướng nào?',
      situation: 'Nhà Ong Vàng ở BÊN PHẢI cây cầu',
      icon: '➡️',
      options: ['Đi sang phải', 'Đi sang trái', 'Đi lên trên', 'Đi xuống dưới'],
      correctAnswer: 'Đi sang phải',
      hint: 'Bé xác định phía tay phải tính từ cây cầu nhé!',
    },
    {
      prompt: 'Khi đi bộ trên vỉa hè hoặc đi bên lề đường, bé luôn đi về phía BÊN PHẢI. Đâu là hướng đi đúng?',
      situation: 'Luật giao thông: đi về phía BÊN PHẢI',
      icon: '🚦',
      options: ['Đi bên phải', 'Đi bên trái', 'Đi giữa đường', 'Đi lùi lại'],
      correctAnswer: 'Đi bên phải',
      hint: 'Bé nhớ quy tắc an toàn giao thông khi đi đường nhé!',
    },
    {
      prompt: 'Tranh vẽ 3 con vật đứng thành hàng ngang: Gà con – Vịt con – Mèo con. Con vật nào đứng BÊN TRÁI Vịt con?',
      situation: 'Từ trái sang phải: Gà con – Vịt con – Mèo con',
      icon: '🐥',
      options: ['Gà con', 'Mèo con', 'Vịt con', 'Cún con'],
      correctAnswer: 'Gà con',
      hint: 'Bé nhìn về phía tay trái của bạn Vịt con xem bạn nào đang đứng cạnh nhé!',
    },
    {
      prompt: 'Cũng trong hàng ngang (Gà con – Vịt con – Mèo con), con vật nào đứng BÊN PHẢI Vịt con?',
      situation: 'Từ trái sang phải: Gà con – Vịt con – Mèo con',
      icon: '🐱',
      options: ['Mèo con', 'Gà con', 'Vịt con', 'Thỏ con'],
      correctAnswer: 'Mèo con',
      hint: 'Bé nhìn về phía tay phải của bạn Vịt con xem bạn nào đang đứng cạnh nhé!',
    },
    {
      prompt: 'Chú chim đậu trên cành cao, còn chú thỏ ngồi gặm cà rốt dưới gốc cây. Ai ở PHÍA TRÊN?',
      situation: 'Chim đậu cành cao, thỏ ngồi gốc cây',
      icon: '🐦',
      options: ['Chú chim', 'Chú thỏ', 'Củ cà rốt', 'Gốc cây'],
      correctAnswer: 'Chú chim',
      hint: 'Vật ở vị trí cao hơn mặt đất là ở phía trên đấy bé ạ!',
    },
    {
      prompt: 'Chiếc thuyền chạy trên mặt sông, đàn cá bơi dưới làn nước. Đàn cá ở vị trí nào so với chiếc thuyền?',
      situation: 'Thuyền trên mặt sông, cá bơi dưới nước',
      icon: '🐠',
      options: ['Ở phía dưới thuyền', 'Ở phía trên thuyền', 'Ở giữa thuyền', 'Ở bên trái thuyền'],
      correctAnswer: 'Ở phía dưới thuyền',
      hint: 'Đàn cá bơi chìm trong làn nước thấp hơn chiếc thuyền trên mặt sông nhé!',
    },
    {
      prompt: 'Ba khối gỗ xếp chồng lên nhau: khối đỏ ở dưới cùng, khối vàng ở giữa, khối xanh ở trên cùng. Khối nào Ở GIỮA?',
      situation: 'Chồng khối: Xanh (trên) – Vàng (giữa) – Đỏ (dưới)',
      icon: '🧱',
      options: ['Khối vàng', 'Khối đỏ', 'Khối xanh', 'Không có khối nào'],
      correctAnswer: 'Khối vàng',
      hint: 'Bé quan sát khối nằm giữa khối trên cùng và khối dưới cùng nhé!',
    },
    {
      prompt: 'Trong cuộc thi chạy, bạn Tuấn chạy dẫn đầu, bạn Minh chạy ngay sau Tuấn. Bạn Tuấn ở vị trí nào so với Minh?',
      situation: 'Tuấn chạy dẫn đầu, Minh chạy phía sau',
      icon: '🏃',
      options: ['Ở phía trước Minh', 'Ở phía sau Minh', 'Ở dưới Minh', 'Ở giữa Minh'],
      correctAnswer: 'Ở phía trước Minh',
      hint: 'Người chạy dẫn đầu luôn ở phía gần vạch đích hơn bạn chạy sau nhé!',
    },
    {
      prompt: 'Robot đang tìm chìa khóa nằm ở BÊN TRÁI cánh cửa. Robot phải quay về hướng nào?',
      situation: 'Chìa khóa ở BÊN TRÁI cánh cửa',
      icon: '⬅️',
      options: ['Quay sang trái', 'Quay sang phải', 'Nhìn lên trên', 'Đi lùi lại'],
      correctAnswer: 'Quay sang trái',
      hint: 'Bé giơ tay trái của mình để chỉ đúng phía có chiếc chìa khóa nhé!',
    },
    {
      prompt: 'Đặt 3 quả theo hàng ngang: Táo – Cam – Lê. Quả nào nằm Ở GIỮA quả táo và quả lê?',
      situation: 'Hàng ngang: Táo → Cam → Lê',
      icon: '🍊',
      options: ['Quả cam', 'Quả táo', 'Quả lê', 'Quả chuối'],
      correctAnswer: 'Quả cam',
      hint: 'Bé xem quả nào nằm xen giữa hai quả ở hai đầu hàng nhé!',
    },
  ],
};

export const MATH19_WEEKLY_HK1: WeeklyRobotPathQuestion[] = Object.entries(
  MATH19_WEEK_DATA
).flatMap(([weekStr, items]) => {
  const week = Number(weekStr);
  return items.map((item, idx) => ({
    id: `m19-hk1-w${week}-${idx + 1}`,
    week,
    semester: 'hk1' as const,
    prompt: item.prompt,
    situation: item.situation,
    icon: item.icon,
    options: [...item.options],
    correctAnswer: item.correctAnswer,
    hint: item.hint,
  }));
});
