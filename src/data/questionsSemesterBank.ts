/**
 * Ngân hàng câu hỏi bổ sung phân tách chuẩn theo Học kì I (Tuần 1-18) và Học kì II (Tuần 19-35)
 * Chuẩn Chương trình GDPT 2018 – Bộ sách Kết nối tri thức với cuộc sống (Toán & Tiếng Việt Lớp 1)
 * Trường Tiểu học Trần Đại Nghĩa – Năm học 2026-2027
 *
 * Bảo đảm:
 * - Mọi trò chơi dùng chung 2 học kì đều có tối thiểu 20 câu hỏi riêng biệt cho HK I và 20 câu riêng biệt cho HK II.
 * - Tuyệt đối không lẫn kiến thức HK II vào HK I; không có phép cộng/trừ có nhớ (lớp 2).
 * - Trò chơi math-20 (Siêu thị Ong Vàng) dùng 100% đơn vị "đồng" đầy đủ trong tình huống mua bán giả lập.
 * - Tiếng Việt HK II có đủ 3 trò chơi Mức 1 (tv-2, tv-3, tv-7) gắn 8 chủ điểm HK II, mỗi trò 20 câu riêng.
 */

import type { PhepCongQuestion } from './questions';
import type {
  MissingNumberQuestion,
  SymbolCompareQuestion,
  OrderNumbersQuestion,
  SubtractionQuestion,
  EquationChoiceQuestion,
  PictureWordMathQuestion,
  AudioLetterQuestion,
  MatchLetterImageQuestion,
  SpellingQuestion,
} from './questionsAll';
import type { RichMarketQuestion } from './questionsMath20Market';
import type {
  SharingStoryQuestion,
  GeometryDetectiveQuestion,
} from './questionsMathApplied5';

export interface SimpleChallengeQuestion {
  id: string;
  prompt: string;
  correctAnswer: number | string;
  options: (number | string)[];
  hint: string;
}

export interface SimpleToneQuestion {
  id: string;
  baseWord: string;
  targetMeaning: string;
  options: string[];
  correctAnswer: string;
  prompt: string;
  hint: string;
}

// =========================================================================
// 1. MATH-2: TÌM SỐ CÒN THIẾU – BỔ SUNG 12 CÂU HK I (PV 0–10) -> TỔNG 22 HK I / 20 HK II
// =========================================================================
export const MATH2_HK1_EXTRA: MissingNumberQuestion[] = [
  {
    id: 'mn-hk1-1',
    sequence: [0, 1, null, 3, 4],
    missingIndex: 2,
    correctAnswer: 2,
    options: [1, 2, 3, 5],
    prompt: 'Tìm số còn thiếu trong dãy số: 0, 1, ?, 3, 4',
    hint: 'Các số tăng dần từng 1 đơn vị. Đếm tiếp sau số 1 nhé!',
    ruleDescription: 'Đếm tiến từ 0 đến 4 (Phạm vi 10)',
  },
  {
    id: 'mn-hk1-2',
    sequence: [2, 3, 4, null, 6],
    missingIndex: 3,
    correctAnswer: 5,
    options: [3, 4, 5, 7],
    prompt: 'Số nào đứng giữa số 4 và số 6: 2, 3, 4, ?, 6',
    hint: 'Đếm tiếp 1 đơn vị sau số 4 nhé!',
    ruleDescription: 'Thứ tự các số từ 2 đến 6',
  },
  {
    id: 'mn-hk1-3',
    sequence: [null, 4, 5, 6, 7],
    missingIndex: 0,
    correctAnswer: 3,
    options: [1, 2, 3, 8],
    prompt: 'Số nào đứng liền trước số 4: ?, 4, 5, 6, 7',
    hint: 'Đếm lùi 1 đơn vị từ số 4 nhé!',
    ruleDescription: 'Số liền trước trong phạm vi 10',
  },
  {
    id: 'mn-hk1-4',
    sequence: [5, 6, null, 8, 9],
    missingIndex: 2,
    correctAnswer: 7,
    options: [5, 6, 7, 10],
    prompt: 'Điền số còn thiếu vào dãy số: 5, 6, ?, 8, 9',
    hint: 'Đếm tiếp từng 1 đơn vị sau số 6 nhé!',
    ruleDescription: 'Đếm tiến từ 5 đến 9',
  },
  {
    id: 'mn-hk1-5',
    sequence: [4, 3, null, 1, 0],
    missingIndex: 2,
    correctAnswer: 2,
    options: [1, 2, 3, 5],
    prompt: 'Tìm số còn thiếu trong dãy đếm lùi: 4, 3, ?, 1, 0',
    hint: 'Các số giảm dần từng 1 đơn vị. Đếm lùi sau số 3 nhé!',
    ruleDescription: 'Đếm lùi từ 4 về 0',
  },
  {
    id: 'mn-hk1-6',
    sequence: [10, 9, 8, null, 6],
    missingIndex: 3,
    correctAnswer: 7,
    options: [5, 6, 7, 9],
    prompt: 'Tìm số còn thiếu trong dãy đếm lùi: 10, 9, 8, ?, 6',
    hint: 'Đếm lùi 1 đơn vị từ số 8 nhé!',
    ruleDescription: 'Đếm lùi từ 10 đến 6',
  },
  {
    id: 'mn-hk1-7',
    sequence: [8, 7, null, 5, 4],
    missingIndex: 2,
    correctAnswer: 6,
    options: [4, 5, 6, 9],
    prompt: 'Tìm số còn thiếu trong dãy đếm lùi: 8, 7, ?, 5, 4',
    hint: 'Đếm lùi từng 1 đơn vị từ số 7 nhé!',
    ruleDescription: 'Đếm lùi từ 8 đến 4',
  },
  {
    id: 'mn-hk1-8',
    sequence: [0, 2, 4, null, 8],
    missingIndex: 3,
    correctAnswer: 6,
    options: [5, 6, 7, 9],
    prompt: 'Tìm số còn thiếu trong dãy đếm thêm 2: 0, 2, 4, ?, 8',
    hint: 'Mỗi số đứng sau tăng thêm 2 đơn vị so với số đứng trước nhé!',
    ruleDescription: 'Đếm thêm 2 trong phạm vi 10',
  },
  {
    id: 'mn-hk1-9',
    sequence: [1, 3, 5, null, 9],
    missingIndex: 3,
    correctAnswer: 7,
    options: [6, 7, 8, 10],
    prompt: 'Tìm số còn thiếu trong dãy đếm thêm 2: 1, 3, 5, ?, 9',
    hint: 'Mỗi số đứng sau tăng thêm 2 đơn vị. Con lấy số 5 cộng thêm 2 nhé!',
    ruleDescription: 'Đếm thêm 2 trong phạm vi 10',
  },
  {
    id: 'mn-hk1-10',
    sequence: [10, 8, 6, null, 2],
    missingIndex: 3,
    correctAnswer: 4,
    options: [3, 4, 5, 7],
    prompt: 'Tìm số còn thiếu trong dãy đếm bớt 2: 10, 8, 6, ?, 2',
    hint: 'Mỗi số đứng sau giảm đi 2 đơn vị. Con lấy số 6 bớt đi 2 nhé!',
    ruleDescription: 'Đếm bớt 2 trong phạm vi 10',
  },
  {
    id: 'mn-hk1-11',
    sequence: [3, 4, 5, 6, null],
    missingIndex: 4,
    correctAnswer: 7,
    options: [5, 6, 7, 8],
    prompt: 'Số nào đứng cuối dãy số: 3, 4, 5, 6, ?',
    hint: 'Tìm số liền sau của số 6 nhé!',
    ruleDescription: 'Đếm tiến trong phạm vi 10',
  },
  {
    id: 'mn-hk1-12',
    sequence: [9, 8, 7, null, 5],
    missingIndex: 3,
    correctAnswer: 6,
    options: [4, 5, 6, 7],
    prompt: 'Điền số còn thiếu vào dãy đếm lùi: 9, 8, 7, ?, 5',
    hint: 'Các số giảm dần từng 1 đơn vị. Lấy số 7 bớt đi 1 nhé!',
    ruleDescription: 'Đếm lùi từ 9 đến 5',
  },
];

// =========================================================================
// 2. MATH-5: ĐIỀN DẤU SO SÁNH – BỔ SUNG 12 CÂU HK I (PV 0–10) -> TỔNG 20 HK I / 22 HK II
// =========================================================================
export const MATH5_HK1_EXTRA: SymbolCompareQuestion[] = [
  { id: 'sc-hk1-1', numA: 0, numB: 5, correctSymbol: '<', prompt: 'So sánh hai số: 0 ... 5', hint: 'Quan sát thứ tự từ 0 đến 10: số đứng trước thì bé hơn số đứng sau nhé!' },
  { id: 'sc-hk1-2', numA: 6, numB: 2, correctSymbol: '>', prompt: 'So sánh hai số: 6 ... 2', hint: 'So sánh vị trí của 6 và 2 trên dãy số từ 0 đến 10 nhé!' },
  { id: 'sc-hk1-3', numA: 4, numB: 4, correctSymbol: '=', prompt: 'So sánh hai số: 4 ... 4', hint: 'Hai số ở hai bên có giống nhau không nhỉ?' },
  { id: 'sc-hk1-4', numA: 9, numB: 10, correctSymbol: '<', prompt: 'So sánh hai số: 9 ... 10', hint: 'Trong dãy số từ 0 đến 10, số nào đứng trước, số nào đứng sau nhỉ?' },
  { id: 'sc-hk1-5', numA: 10, numB: 7, correctSymbol: '>', prompt: 'So sánh hai số: 10 ... 7', hint: 'Trong dãy số từ 0 đến 10, số đứng sau thì lớn hơn số đứng trước nhé!' },
  { id: 'sc-hk1-6', numA: 3, numB: 8, correctSymbol: '<', prompt: 'So sánh hai số: 3 ... 8', hint: 'Con đếm từ 0 đến 10 xem số nào xuất hiện trước nhé!' },
  { id: 'sc-hk1-7', numA: 7, numB: 1, correctSymbol: '>', prompt: 'So sánh hai số: 7 ... 1', hint: 'Con so sánh xem số 7 hay số 1 có giá trị lớn hơn nhé!' },
  { id: 'sc-hk1-8', numA: 8, numB: 8, correctSymbol: '=', prompt: 'So sánh hai số: 8 ... 8', hint: 'Quan sát kỹ hai số ở hai bên dấu chấm nhé!' },
  { id: 'sc-hk1-9', numA: 2, numB: 9, correctSymbol: '<', prompt: 'So sánh hai số: 2 ... 9', hint: 'Trong dãy số, số 2 đứng trước hay đứng sau số 9 nhỉ?' },
  { id: 'sc-hk1-10', numA: 5, numB: 0, correctSymbol: '>', prompt: 'So sánh hai số: 5 ... 0', hint: 'Số 0 là số bé nhất trong các số từ 0 đến 10 đấy!' },
  { id: 'sc-hk1-11', numA: 10, numB: 10, correctSymbol: '=', prompt: 'So sánh hai số: 10 ... 10', hint: 'Hai số ở hai bên có bằng nhau không nhỉ?' },
  { id: 'sc-hk1-12', numA: 6, numB: 9, correctSymbol: '<', prompt: 'So sánh hai số: 6 ... 9', hint: 'Con nhẩm dãy số từ 6 đến 9 để so sánh hai số nhé!' },
];

// =========================================================================
// 3. MATH-6: SẮP XẾP CÁC SỐ – BỔ SUNG 11 CÂU HK I (PV 0–10) -> TỔNG 20 HK I / 21 HK II
// =========================================================================
export const MATH6_HK1_EXTRA: OrderNumbersQuestion[] = [
  { id: 'on-hk1-1', numbers: [5, 2, 8, 0], orderType: 'asc', correctOrder: [0, 2, 5, 8], prompt: 'Sắp xếp các số sau từ bé đến lớn: 5, 2, 8, 0', hint: 'Tìm số bé nhất để xếp đầu tiên, rồi chọn lần lượt các số lớn dần nhé!' },
  { id: 'on-hk1-2', numbers: [9, 3, 7, 1], orderType: 'asc', correctOrder: [1, 3, 7, 9], prompt: 'Sắp xếp các số từ bé đến lớn: 9, 3, 7, 1', hint: 'Tìm số nhỏ nhất trong 4 số trước rồi xếp tăng dần nhé!' },
  { id: 'on-hk1-3', numbers: [10, 4, 6, 2], orderType: 'asc', correctOrder: [2, 4, 6, 10], prompt: 'Sắp xếp các số từ bé đến lớn: 10, 4, 6, 2', hint: 'Xếp từ số bé nhất đến số lớn nhất nhé!' },
  { id: 'on-hk1-4', numbers: [3, 9, 0, 6], orderType: 'desc', correctOrder: [9, 6, 3, 0], prompt: 'Sắp xếp các số sau từ lớn đến bé: 3, 9, 0, 6', hint: 'Tìm số lớn nhất để xếp đầu tiên, rồi chọn lần lượt các số nhỏ dần nhé!' },
  { id: 'on-hk1-5', numbers: [2, 10, 5, 7], orderType: 'desc', correctOrder: [10, 7, 5, 2], prompt: 'Sắp xếp các số từ lớn đến bé: 2, 10, 5, 7', hint: 'Tìm số lớn nhất trước, rồi xếp giảm dần đến số bé nhất nhé!' },
  { id: 'on-hk1-6', numbers: [8, 4, 1, 6], orderType: 'desc', correctOrder: [8, 6, 4, 1], prompt: 'Sắp xếp các số từ lớn đến bé: 8, 4, 1, 6', hint: 'Chọn số lớn nhất xếp trước, sau đó chọn dần các số bé hơn nhé!' },
  { id: 'on-hk1-7', numbers: [7, 3, 10, 0], orderType: 'asc', correctOrder: [0, 3, 7, 10], prompt: 'Sắp xếp các số từ bé đến lớn: 7, 3, 10, 0', hint: 'Chọn số bé nhất xếp đầu tiên rồi tăng dần nhé!' },
  { id: 'on-hk1-8', numbers: [4, 9, 2, 5], orderType: 'asc', correctOrder: [2, 4, 5, 9], prompt: 'Sắp xếp các số từ bé đến lớn: 4, 9, 2, 5', hint: 'So sánh 4 số và xếp lần lượt từ nhỏ đến lớn nhé!' },
  { id: 'on-hk1-9', numbers: [6, 1, 9, 8], orderType: 'desc', correctOrder: [9, 8, 6, 1], prompt: 'Sắp xếp các số từ lớn đến bé: 6, 1, 9, 8', hint: 'So sánh 4 số và xếp lần lượt từ lớn nhất đến bé nhất nhé!' },
  { id: 'on-hk1-10', numbers: [5, 10, 3, 8], orderType: 'asc', correctOrder: [3, 5, 8, 10], prompt: 'Sắp xếp các số từ bé đến lớn: 5, 10, 3, 8', hint: 'Tìm số bé nhất xếp đầu tiên rồi xếp tăng dần nhé!' },
  { id: 'on-hk1-11', numbers: [0, 7, 4, 10], orderType: 'desc', correctOrder: [10, 7, 4, 0], prompt: 'Sắp xếp các số từ lớn đến bé: 0, 7, 4, 10', hint: 'Tìm số lớn nhất xếp đầu tiên rồi xếp giảm dần nhé!' },
];

// =========================================================================
// 4. MATH-7: THỬ TÀI CỘNG – BỔ SUNG 10 CÂU HK II (PV 100 KHÔNG NHỚ) -> TỔNG 20 HK I / 20 HK II
// =========================================================================
export const MATH7_HK2_EXTRA: PhepCongQuestion[] = [
  { id: 'pc-hk2-1', numA: 10, numB: 5, result: 15, options: [13, 14, 15, 16], prompt: 'Tính nhẩm: 10 + 5 = ?', hint: 'Ghép 1 chục và 5 đơn vị lại với nhau nhé!', visualEmoji: '🌟' },
  { id: 'pc-hk2-2', numA: 12, numB: 6, result: 18, options: [16, 17, 18, 19], prompt: 'Tính kết quả: 12 + 6 = ?', hint: 'Cộng hàng đơn vị (2 + 6) rồi giữ nguyên 1 chục nhé!', visualEmoji: '🍎' },
  { id: 'pc-hk2-3', numA: 30, numB: 40, result: 70, options: [60, 70, 80, 50], prompt: 'Tính nhẩm các số tròn chục: 30 + 40 = ?', hint: 'Cộng số chục với nhau: 3 chục cộng 4 chục được mấy chục nhỉ?', visualEmoji: '🚂' },
  { id: 'pc-hk2-4', numA: 50, numB: 20, result: 70, options: [60, 70, 80, 90], prompt: 'Cửa hàng có 50 quyển vở, nhập thêm 20 quyển vở nữa. Hỏi có tất cả bao nhiêu quyển vở?', hint: 'Nhập thêm là phép cộng: nhẩm 5 chục cộng 2 chục nhé!', visualEmoji: '📘' },
  { id: 'pc-hk2-5', numA: 24, numB: 15, result: 39, options: [37, 38, 39, 49], prompt: 'Thực hiện phép cộng không nhớ: 24 + 15 = ?', hint: 'Cộng hàng đơn vị (4 + 5), rồi cộng hàng chục (2 + 1) nhé!', visualEmoji: '🌼' },
  { id: 'pc-hk2-6', numA: 41, numB: 27, result: 68, options: [58, 67, 68, 78], prompt: 'Thực hiện phép cộng không nhớ: 41 + 27 = ?', hint: 'Cộng hàng đơn vị (1 + 7), rồi cộng hàng chục (4 + 2) nhé!', visualEmoji: '🎈' },
  { id: 'pc-hk2-7', numA: 63, numB: 25, result: 88, options: [78, 86, 88, 98], prompt: 'Tính kết quả: 63 + 25 = ?', hint: 'Cộng hàng đơn vị (3 + 5), rồi cộng hàng chục (6 + 2) nhé!', visualEmoji: '🍯' },
  { id: 'pc-hk2-8', numA: 35, numB: 40, result: 75, options: [65, 70, 75, 85], prompt: 'Vườn hoa có 35 bông hoa đỏ và 40 bông hoa vàng. Hỏi có tất cả bao nhiêu bông hoa?', hint: 'Cộng hàng đơn vị (5 + 0), rồi cộng hàng chục (3 + 4) nhé!', visualEmoji: '🌻' },
  { id: 'pc-hk2-9', numA: 52, numB: 36, result: 88, options: [78, 86, 88, 89], prompt: 'Tính: 52 + 36 = ?', hint: 'Cộng hàng đơn vị (2 + 6), rồi cộng hàng chục (5 + 3) nhé!', visualEmoji: '🐝' },
  { id: 'pc-hk2-10', numA: 71, numB: 28, result: 99, options: [89, 97, 98, 99], prompt: 'Tính phép cộng không nhớ: 71 + 28 = ?', hint: 'Cộng hàng đơn vị (1 + 8), rồi cộng hàng chục (7 + 2) nhé!', visualEmoji: '🏆' },
];

// =========================================================================
// 5. MATH-8: CAO THỦ TRỪ – BỔ SUNG 8 CÂU HK I + 2 CÂU HK II -> TỔNG 20 HK I / 20 HK II
// =========================================================================
export const MATH8_HK1_EXTRA: SubtractionQuestion[] = [
  { id: 'sub-hk1-1', numA: 5, numB: 2, result: 3, options: [2, 3, 4, 5], prompt: 'Trên cành có 5 bông hoa, bé hái 2 bông. Còn lại mấy bông hoa?', hint: 'Hái bớt là phép trừ: lấy 5 trừ 2 nhé!', visualEmoji: '🌸' },
  { id: 'sub-hk1-2', numA: 6, numB: 4, result: 2, options: [1, 2, 3, 4], prompt: 'Tính kết quả phép trừ: 6 - 4 = ?', hint: 'Con đếm lùi 4 bước từ số 6 nhé!', visualEmoji: '🍓' },
  { id: 'sub-hk1-3', numA: 8, numB: 5, result: 3, options: [2, 3, 4, 5], prompt: 'Có 8 chiếc kẹo, bé ăn hết 5 chiếc. Còn lại bao nhiêu chiếc kẹo?', hint: 'Ăn hết là bớt đi: lấy 8 trừ 5 nhé!', visualEmoji: '🍬' },
  { id: 'sub-hk1-4', numA: 9, numB: 6, result: 3, options: [2, 3, 4, 5], prompt: 'Tính: 9 - 6 = ?', hint: 'Bớt đi 6 đơn vị từ số 9 xem còn lại mấy nhé!', visualEmoji: '🍎' },
  { id: 'sub-hk1-5', numA: 10, numB: 7, result: 3, options: [2, 3, 4, 5], prompt: 'Tổ ong có 10 chú ong, 7 chú bay đi tìm mật. Hỏi còn lại mấy chú ong ở tổ?', hint: 'Bay đi là bớt đi: lấy 10 trừ 7 nhé!', visualEmoji: '🐝' },
  { id: 'sub-hk1-6', numA: 7, numB: 7, result: 0, options: [0, 1, 2, 7], prompt: 'Trên đĩa có 7 quả cam, cả nhà ăn hết 7 quả. Trên đĩa còn lại mấy quả cam?', hint: 'Lấy một số trừ đi chính số đó thì còn lại mấy nhỉ?', visualEmoji: '🍊' },
  { id: 'sub-hk1-7', numA: 9, numB: 2, result: 7, options: [5, 6, 7, 8], prompt: 'Tính nhẩm: 9 - 2 = ?', hint: 'Con đếm lùi 2 bước từ số 9 nhé!', visualEmoji: '⭐' },
  { id: 'sub-hk1-8', numA: 10, numB: 5, result: 5, options: [3, 4, 5, 6], prompt: 'Có 10 quả bóng, bé cho bạn 5 quả. Bé còn lại bao nhiêu quả bóng?', hint: 'Cho bạn là bớt đi: lấy 10 trừ 5 nhé!', visualEmoji: '🎈' },
];

export const MATH8_HK2_EXTRA: SubtractionQuestion[] = [
  { id: 'sub-hk2-1', numA: 78, numB: 25, result: 53, options: [43, 52, 53, 63], prompt: 'Thực hiện phép trừ không nhớ: 78 - 25 = ?', hint: 'Trừ hàng đơn vị (8 - 5), rồi trừ hàng chục (7 - 2) nhé!', visualEmoji: '🔢' },
  { id: 'sub-hk2-2', numA: 96, numB: 42, result: 54, options: [44, 52, 54, 64], prompt: 'Tính kết quả phép trừ không nhớ: 96 - 42 = ?', hint: 'Trừ hàng đơn vị (6 - 2), rồi trừ hàng chục (9 - 4) nhé!', visualEmoji: '✨' },
];

// =========================================================================
// 6. MATH-9: TÌM PHÉP TÍNH ĐÚNG – BỔ SUNG 10 CÂU HK I (PV 0–10) -> TỔNG 20 HK I / 20 HK II
// =========================================================================
export const MATH9_HK1_EXTRA: EquationChoiceQuestion[] = [
  { id: 'ec-hk1-1', story: 'Trên cành có 4 chú chim, bay tới thêm 3 chú chim nữa.', icon: '🐦', correctEquation: '4 + 3 = 7', options: ['4 + 3 = 7', '4 - 3 = 1', '4 + 2 = 6', '7 - 4 = 3'], prompt: 'Chọn phép tính đúng tìm tổng số chú chim:', hint: 'Bay tới thêm thì số chim nhiều lên, chọn phép cộng phù hợp nhé!' },
  { id: 'ec-hk1-2', story: 'Bé có 9 viên bi, bé cho bạn 4 viên bi.', icon: '🔮', correctEquation: '9 - 4 = 5', options: ['9 - 4 = 5', '9 + 4 = 13', '9 - 5 = 4', '4 + 5 = 9'], prompt: 'Chọn phép tính đúng tìm số viên bi còn lại:', hint: 'Cho bạn là bớt đi, chọn phép trừ phù hợp nhé!' },
  { id: 'ec-hk1-3', story: 'Trong lọ có 5 bông hoa đỏ và 5 bông hoa vàng.', icon: '🌷', correctEquation: '5 + 5 = 10', options: ['5 + 5 = 10', '5 - 5 = 0', '5 + 4 = 9', '10 - 5 = 5'], prompt: 'Chọn phép tính đúng tìm tất cả số bông hoa:', hint: 'Gộp hai nhóm hoa lại với nhau bằng phép cộng nhé!' },
  { id: 'ec-hk1-4', story: 'Trên bàn có 8 cái bánh, bé ăn hết 3 cái bánh.', icon: '🍪', correctEquation: '8 - 3 = 5', options: ['8 - 3 = 5', '8 + 3 = 11', '8 - 5 = 3', '3 + 5 = 8'], prompt: 'Phép tính nào tìm số bánh còn lại trên bàn?', hint: 'Ăn hết là bớt đi, chọn phép trừ đúng với số bánh ban đầu nhé!' },
  { id: 'ec-hk1-5', story: 'Mẹ mua 6 quả táo xanh và 2 quả táo đỏ.', icon: '🍎', correctEquation: '6 + 2 = 8', options: ['6 + 2 = 8', '6 - 2 = 4', '6 + 3 = 9', '8 - 2 = 6'], prompt: 'Chọn phép tính đúng tìm tổng số quả táo:', hint: 'Gộp số táo xanh và táo đỏ bằng phép cộng nhé!' },
  { id: 'ec-hk1-6', story: 'Bể cá có 10 con cá, mẹ vớt ra 6 con cá.', icon: '🐠', correctEquation: '10 - 6 = 4', options: ['10 - 6 = 4', '10 - 4 = 6', '6 + 4 = 10', '10 - 5 = 5'], prompt: 'Phép tính nào tìm số cá còn lại trong bể?', hint: 'Vớt ra là bớt đi, chọn phép trừ từ 10 con cá ban đầu nhé!' },
  { id: 'ec-hk1-7', story: 'Lan có 3 quyển vở, mẹ thưởng thêm cho Lan 6 quyển vở nữa.', icon: '📘', correctEquation: '3 + 6 = 9', options: ['3 + 6 = 9', '6 - 3 = 3', '3 + 5 = 8', '9 - 6 = 3'], prompt: 'Chọn phép tính đúng tìm số vở của Lan:', hint: 'Được thưởng thêm thì số vở tăng lên, chọn phép cộng nhé!' },
  { id: 'ec-hk1-8', story: 'Trên sân có 7 con gà, 2 con chạy vào chuồng.', icon: '🐥', correctEquation: '7 - 2 = 5', options: ['7 - 2 = 5', '7 + 2 = 9', '7 - 5 = 2', '5 + 2 = 7'], prompt: 'Phép tính nào tìm số con gà còn lại trên sân?', hint: 'Chạy đi là bớt đi, chọn phép trừ từ số gà ban đầu nhé!' },
  { id: 'ec-hk1-9', story: 'Ong Vàng hái được 2 hũ mật buổi sáng và 7 hũ mật buổi chiều.', icon: '🍯', correctEquation: '2 + 7 = 9', options: ['2 + 7 = 9', '7 - 2 = 5', '2 + 6 = 8', '9 - 7 = 2'], prompt: 'Phép tính nào tìm tất cả số hũ mật Ong Vàng hái được?', hint: 'Gộp cả buổi sáng và buổi chiều bằng phép cộng nhé!' },
  { id: 'ec-hk1-10', story: 'Trong hộp có 6 bút màu, bé cho em mượn 6 bút màu.', icon: '🖍️', correctEquation: '6 - 6 = 0', options: ['6 - 6 = 0', '6 + 0 = 6', '6 - 1 = 5', '6 - 3 = 3'], prompt: 'Phép tính nào tìm số bút màu còn lại trong hộp?', hint: 'Cho mượn hết thì làm phép trừ số bút ban đầu cho số bút đã mượn nhé!' },
];

// =========================================================================
// 7. MATH-11: GIẢI TOÁN QUA TRANH – BỔ SUNG 12 CÂU HK I (PV 0–10) -> TỔNG 20 HK I / 22 HK II
// =========================================================================
export const MATH11_HK1_EXTRA: PictureWordMathQuestion[] = [
  { id: 'pwm-hk1-1', imageEmoji: '🐱', story: 'Trong sân có 3 chú mèo trắng và 4 chú mèo vàng.', question: 'Hỏi trong sân có tất cả bao nhiêu chú mèo?', correctAnswer: 7, options: [5, 6, 7, 8], prompt: 'Đọc bài toán và chọn đáp số đúng:', hint: 'Gộp hai nhóm mèo lại bằng phép cộng 3 + 4 nhé!' },
  { id: 'pwm-hk1-2', imageEmoji: '🍓', story: 'Trên đĩa có 9 quả dâu tây, bé ăn hết 4 quả.', question: 'Hỏi trên đĩa còn lại bao nhiêu quả dâu tây?', correctAnswer: 5, options: [4, 5, 6, 7], prompt: 'Đọc bài toán và chọn đáp số đúng:', hint: 'Ăn hết là bớt đi, con tính phép trừ 9 - 4 nhé!' },
  { id: 'pwm-hk1-3', imageEmoji: '🐝', story: 'Có 5 chú ong đang hút mật, lát sau có thêm 5 chú ong nữa bay tới.', question: 'Hỏi có tất cả bao nhiêu chú ong?', correctAnswer: 10, options: [8, 9, 10, 7], prompt: 'Đọc bài toán và chọn đáp số đúng:', hint: 'Bay tới thêm là phép cộng, con tính 5 + 5 nhé!' },
  { id: 'pwm-hk1-4', imageEmoji: '🎈', story: 'Bé cầm 8 quả bóng bay, gió thổi bay mất 2 quả.', question: 'Hỏi bé còn lại bao nhiêu quả bóng bay?', correctAnswer: 6, options: [4, 5, 6, 7], prompt: 'Đọc bài toán và chọn đáp số đúng:', hint: 'Bay mất là bớt đi, con tính phép trừ 8 - 2 nhé!' },
  { id: 'pwm-hk1-5', imageEmoji: '🌻', story: 'Vườn nhà bà có 6 bông hoa hướng dương nở buổi sáng và 3 bông nở buổi chiều.', question: 'Hỏi có tất cả bao nhiêu bông hoa đã nở?', correctAnswer: 9, options: [7, 8, 9, 10], prompt: 'Đọc bài toán và chọn đáp số đúng:', hint: 'Tìm tất cả số hoa bằng phép cộng 6 + 3 nhé!' },
  { id: 'pwm-hk1-6', imageEmoji: '🦆', story: 'Dưới ao có 10 chú vịt, 3 chú vịt lên bờ kiếm ăn.', question: 'Hỏi dưới ao còn lại bao nhiêu chú vịt?', correctAnswer: 7, options: [5, 6, 7, 8], prompt: 'Đọc bài toán và chọn đáp số đúng:', hint: 'Lên bờ là bớt đi, con tính phép trừ 10 - 3 nhé!' },
  { id: 'pwm-hk1-7', imageEmoji: '✏️', story: 'Hộp bút của Nam có 4 bút chì xanh và 2 bút chì đỏ.', question: 'Hỏi hộp bút của Nam có tất cả bao nhiêu chiếc bút chì?', correctAnswer: 6, options: [4, 5, 6, 7], prompt: 'Đọc bài toán và chọn đáp số đúng:', hint: 'Gộp hai loại bút chì bằng phép cộng 4 + 2 nhé!' },
  { id: 'pwm-hk1-8', imageEmoji: '🍊', story: 'Trong rổ có 7 quả cam, mẹ lấy 5 quả vắt nước cho cả nhà.', question: 'Hỏi trong rổ còn lại bao nhiêu quả cam?', correctAnswer: 2, options: [1, 2, 3, 4], prompt: 'Đọc bài toán và chọn đáp số đúng:', hint: 'Lấy ra là bớt đi, con tính phép trừ 7 - 5 nhé!' },
  { id: 'pwm-hk1-9', imageEmoji: '🚗', story: 'Bãi đỗ xe có 5 chiếc ô tô con và 3 chiếc xe buýt.', question: 'Hỏi bãi đỗ xe có tất cả bao nhiêu chiếc xe?', correctAnswer: 8, options: [6, 7, 8, 9], prompt: 'Đọc bài toán và chọn đáp số đúng:', hint: 'Gộp hai loại xe bằng phép cộng 5 + 3 nhé!' },
  { id: 'pwm-hk1-10', imageEmoji: '🦋', story: 'Trên khóm hoa có 6 chú bướm, 1 chú bay sang khóm hoa khác.', question: 'Hỏi trên khóm hoa còn lại bao nhiêu chú bướm?', correctAnswer: 5, options: [4, 5, 6, 7], prompt: 'Đọc bài toán và chọn đáp số đúng:', hint: 'Bay đi là bớt đi, con tính phép trừ 6 - 1 nhé!' },
  { id: 'pwm-hk1-11', imageEmoji: '🍎', story: 'Lan có 2 quả táo, Mai có 7 quả táo.', question: 'Hỏi hai bạn có tất cả bao nhiêu quả táo?', correctAnswer: 9, options: [7, 8, 9, 10], prompt: 'Đọc bài toán và chọn đáp số đúng:', hint: 'Gộp số táo của hai bạn bằng phép cộng 2 + 7 nhé!' },
  { id: 'pwm-hk1-12', imageEmoji: '🍪', story: 'Trong hộp có 10 chiếc bánh quy, hai anh em ăn hết 6 chiếc.', question: 'Hỏi trong hộp còn lại bao nhiêu chiếc bánh quy?', correctAnswer: 4, options: [3, 4, 5, 6], prompt: 'Đọc bài toán và chọn đáp số đúng:', hint: 'Ăn hết là bớt đi, con tính phép trừ 10 - 6 nhé!' },
];

// =========================================================================
// 8. MATH-12: CHINH PHỤC THỬ THÁCH TOÁN – BỔ SUNG 12 CÂU HK I (ÔN TẬP HK I PV 0–10 & HÌNH HỌC) -> TỔNG 20 HK I / 22 HK II
// =========================================================================
export const MATH12_HK1_EXTRA: SimpleChallengeQuestion[] = [
  { id: 'mc-hk1-1', prompt: 'Tính nhanh: 3 + 4 + 2 = ?', correctAnswer: 9, options: [7, 8, 9, 10], hint: 'Tính từ trái sang phải: cộng 3 + 4 trước, rồi cộng tiếp với 2 nhé!' },
  { id: 'mc-hk1-2', prompt: 'Tính nhanh: 10 - 4 - 2 = ?', correctAnswer: 4, options: [3, 4, 5, 6], hint: 'Tính từ trái sang phải: lấy 10 - 4 trước, rồi trừ tiếp 2 nhé!' },
  { id: 'mc-hk1-3', prompt: 'Số nào điền vào dấu ? để được phép tính đúng: ? + 4 = 9', correctAnswer: 5, options: [3, 4, 5, 6], hint: 'Mấy cộng thêm 4 thì bằng 9? Con thử lấy 9 trừ 4 nhé!' },
  { id: 'mc-hk1-4', prompt: 'Số nào điền vào dấu ? để được phép tính đúng: 10 - ? = 3', correctAnswer: 7, options: [5, 6, 7, 8], hint: '10 bớt đi mấy thì còn 3? Con lấy 10 trừ 3 nhé!' },
  { id: 'mc-hk1-5', prompt: 'Tính kết quả: 8 - 5 + 4 = ?', correctAnswer: 7, options: [5, 6, 7, 8], hint: 'Tính từ trái sang phải: lấy 8 - 5 trước, rồi cộng thêm 4 nhé!' },
  { id: 'mc-hk1-6', prompt: 'Trong các số 4, 9, 2, 7, số LỚN NHẤT là số nào?', correctAnswer: 9, options: [2, 4, 7, 9], hint: 'So sánh cả 4 số trên dãy số từ 0 đến 10 để tìm số đứng sau cùng nhé!' },
  { id: 'mc-hk1-7', prompt: 'Trong các số 6, 1, 8, 5, số BÉ NHẤT là số nào?', correctAnswer: 1, options: [1, 5, 6, 8], hint: 'So sánh cả 4 số trên dãy số từ 0 đến 10 để tìm số đứng đầu tiên nhé!' },
  { id: 'mc-hk1-8', prompt: 'Số liền sau của số 8 là số nào?', correctAnswer: 9, options: [7, 8, 9, 10], hint: 'Số liền sau là số đếm thêm 1 đơn vị sau số 8 nhé!' },
  { id: 'mc-hk1-9', prompt: 'Số liền trước của số 7 là số nào?', correctAnswer: 6, options: [5, 6, 8, 9], hint: 'Số liền trước là số đếm lùi 1 đơn vị trước số 7 nhé!' },
  { id: 'mc-hk1-10', prompt: 'Hình tam giác có bao nhiêu cạnh?', correctAnswer: 3, options: [2, 3, 4, 5], hint: 'Con nhớ lại hình chiếc lá cờ hoặc biển báo hình tam giác và đếm số cạnh nhé!' },
  { id: 'mc-hk1-11', prompt: 'Khối lập phương có bao nhiêu mặt hình vuông bằng nhau?', correctAnswer: 6, options: [4, 5, 6, 8], hint: 'Con hình dung viên xúc xắc có mặt trên, mặt dưới và 4 mặt xung quanh nhé!' },
  { id: 'mc-hk1-12', prompt: 'Tính nhanh: 2 + 6 - 3 = ?', correctAnswer: 5, options: [4, 5, 6, 7], hint: 'Tính từ trái sang phải: cộng 2 + 6 trước, rồi trừ đi 3 nhé!' },
];

// =========================================================================
// 9. MATH-20: SIÊU THỊ ONG VÀNG – BỔ SUNG 6 CÂU HK I (MUA BÁN GIẢ LẬP PV 10, 100% "ĐỒNG") -> TỔNG 20 HK I / 22 HK II
// =========================================================================
export const MATH20_HK1_EXTRA: RichMarketQuestion[] = [
  {
    id: 'mkt-hk1-1',
    subLevel: 1,
    kind: 'total_sum',
    itemA: 'Cây bút sáp màu',
    priceA: 4,
    itemB: 'Nhãn vở xinh',
    priceB: 5,
    total: 9,
    options: [7, 8, 9, 10],
    prompt: 'Ong Vàng mua cây bút sáp màu giá 4 đồng và nhãn vở xinh giá 5 đồng. Hỏi Ong Vàng phải trả tất cả bao nhiêu đồng?',
    hint: 'Bé cộng giá hai món đồ lại với nhau: 4 + 5 nhé!',
    explanation: 'Đúng rồi! 4 đồng cộng 5 đồng bằng 9 đồng.',
  },
  {
    id: 'mkt-hk1-2',
    subLevel: 1,
    kind: 'total_sum',
    itemA: 'Quả cam tươi',
    priceA: 6,
    itemB: 'Chiếc bánh nhỏ',
    priceB: 4,
    total: 10,
    options: [8, 9, 10, 7],
    prompt: 'Bé mua quả cam tươi giá 6 đồng và chiếc bánh nhỏ giá 4 đồng. Hỏi bé phải trả tất cả bao nhiêu đồng?',
    hint: 'Bé cộng giá hai món đồ lại với nhau: 6 + 4 nhé!',
    explanation: 'Chính xác! 6 đồng cộng 4 đồng bằng 10 đồng.',
  },
  {
    id: 'mkt-hk1-3',
    subLevel: 2,
    kind: 'change_left',
    itemA: 'Hộp sữa tươi',
    priceA: 6,
    budget: 9,
    total: 3,
    options: [2, 3, 4, 5],
    prompt: 'Ong Vàng có 9 đồng. Ong Vàng mua hộp sữa tươi giá 6 đồng. Hỏi Ong Vàng còn lại bao nhiêu đồng?',
    hint: 'Bé lấy số tiền đang có trừ đi giá hộp sữa: 9 - 6 nhé!',
    explanation: 'Giỏi lắm! 9 đồng trừ 6 đồng còn lại 3 đồng.',
  },
  {
    id: 'mkt-hk1-4',
    subLevel: 2,
    kind: 'compare_price',
    itemA: 'Quyển truyện tranh',
    priceA: 10,
    itemB: 'Chiếc kẹp tóc',
    priceB: 4,
    total: 6,
    options: [4, 5, 6, 7],
    prompt: 'Quyển truyện tranh giá 10 đồng, chiếc kẹp tóc giá 4 đồng. Hỏi quyển truyện tranh đắt hơn chiếc kẹp tóc bao nhiêu đồng?',
    hint: 'Bé lấy giá món đắt hơn trừ đi giá món rẻ hơn: 10 - 4 nhé!',
    explanation: 'Đúng rồi! Quyển truyện tranh đắt hơn chiếc kẹp tóc 6 đồng.',
  },
  {
    id: 'mkt-hk1-5',
    subLevel: 3,
    kind: 'need_more',
    itemA: 'Gấu bông nhỏ',
    priceA: 10,
    budget: 7,
    total: 3,
    options: [2, 3, 4, 5],
    prompt: 'Bé có 7 đồng và muốn mua chú gấu bông nhỏ giá 10 đồng. Hỏi bé cần thêm bao nhiêu đồng nữa?',
    hint: 'Bé lấy giá gấu bông trừ đi số tiền đang có: 10 - 7 nhé!',
    explanation: 'Chính xác! 7 đồng thêm 3 đồng nữa là đủ 10 đồng.',
  },
  {
    id: 'mkt-hk1-6',
    subLevel: 3,
    kind: 'affordable_pick',
    itemA: 'Cục tẩy hình ong',
    priceA: 5,
    budget: 6,
    total: 5,
    options: [5, 8, 9, 10],
    itemOptions: [
      { itemName: 'Cục tẩy hình ong', price: 5 },
      { itemName: 'Hộp bút nhựa', price: 8 },
      { itemName: 'Bình nước', price: 9 },
      { itemName: 'Cặp sách nhỏ', price: 10 },
    ],
    correctItemLabel: 'Cục tẩy hình ong',
    prompt: 'Ong Vàng đang có 6 đồng. Với số đồng này, Ong Vàng đủ mua món đồ nào dưới đây?',
    hint: 'Bé chọn món đồ có giá bé hơn hoặc bằng 6 đồng nhé!',
    explanation: 'Tuyệt vời! Cục tẩy hình ong giá 5 đồng (5 < 6) nên Ong Vàng mua được.',
  },
];

// =========================================================================
// 10. MATH-22: BÉ CHIA SẺ CÙNG BẠN – BỔ SUNG 10 CÂU HK I (PV 0–10) -> TỔNG 20 HK I / 20 HK II
// =========================================================================
export const MATH22_HK1_EXTRA: SharingStoryQuestion[] = [
  { id: 'm22-hk1-1', subLevel: 1, operation: 'add', itemEmoji: '🍊', itemName: 'quả cam', unit: 'quả cam', actorA: 'Bé Lan', actorB: 'bạn Minh', startCount: 3, changeCount: 4, answer: 7, options: [5, 6, 7, 8], prompt: 'Bé Lan có 3 quả cam, bạn Minh tặng thêm cho Lan 4 quả cam. Hỏi bé Lan có tất cả bao nhiêu quả cam?', hint: 'Được tặng thêm là phép cộng: bé tính 3 + 4 nhé!', explanation: 'Đúng rồi! 3 + 4 = 7 quả cam.' },
  { id: 'm22-hk1-2', subLevel: 1, operation: 'sub', itemEmoji: '🍐', itemName: 'quả lê', unit: 'quả lê', actorA: 'Bé Nam', actorB: 'em Bi', startCount: 9, changeCount: 5, answer: 4, options: [3, 4, 5, 6], prompt: 'Bé Nam có 9 quả lê. Nam chia cho em Bi 5 quả lê. Hỏi bé Nam còn lại mấy quả lê?', hint: 'Chia cho em là bớt đi: bé tính phép trừ 9 - 5 nhé!', explanation: 'Chính xác! 9 - 5 = 4 quả lê.' },
  { id: 'm22-hk1-3', subLevel: 1, operation: 'add', itemEmoji: '🌸', itemName: 'bông hoa', unit: 'bông hoa', actorA: 'Bé Hoa', actorB: 'bạn Mai', startCount: 5, changeCount: 3, answer: 8, options: [6, 7, 8, 9], prompt: 'Bé Hoa gấp được 5 bông hoa giấy, bạn Mai góp thêm 3 bông nữa. Hỏi hai bạn có tất cả bao nhiêu bông hoa?', hint: 'Gộp lại là phép cộng: bé tính 5 + 3 nhé!', explanation: 'Giỏi lắm! 5 + 3 = 8 bông hoa.' },
  { id: 'm22-hk1-4', subLevel: 1, operation: 'sub', itemEmoji: '🖍️', itemName: 'bút sáp', unit: 'bút sáp', actorA: 'Bé An', actorB: 'bạn Bình', startCount: 10, changeCount: 6, answer: 4, options: [3, 4, 5, 6], prompt: 'Bé An có 10 chiếc bút sáp. An cho bạn Bình mượn 6 chiếc. Hỏi bé An còn lại bao nhiêu chiếc bút sáp?', hint: 'Cho bạn mượn là bớt đi: bé tính phép trừ 10 - 6 nhé!', explanation: 'Đúng rồi! 10 - 6 = 4 bút sáp.' },
  { id: 'm22-hk1-5', subLevel: 1, operation: 'add', itemEmoji: '⭐', itemName: 'ngôi sao', unit: 'ngôi sao', actorA: 'Bé Vy', actorB: 'bạn Chi', startCount: 2, changeCount: 7, answer: 9, options: [7, 8, 9, 10], prompt: 'Bé Vy có 2 ngôi sao giấy, bạn Chi tặng thêm 7 ngôi sao nữa. Hỏi bé Vy có tất cả bao nhiêu ngôi sao?', hint: 'Được tặng thêm là phép cộng: bé tính 2 + 7 nhé!', explanation: 'Chính xác! 2 + 7 = 9 ngôi sao.' },
  { id: 'm22-hk1-6', subLevel: 1, operation: 'sub', itemEmoji: '🧁', itemName: 'bánh ngọt', unit: 'cái bánh', actorA: 'Bé Bảo', actorB: 'bạn Khoa', startCount: 6, changeCount: 2, answer: 4, options: [2, 3, 4, 5], prompt: 'Bé Bảo có 6 cái bánh ngọt. Bảo mời bạn Khoa 2 cái bánh. Hỏi bé Bảo còn lại bao nhiêu cái bánh?', hint: 'Mời bạn là bớt đi: bé tính phép trừ 6 - 2 nhé!', explanation: 'Rất tốt! 6 - 2 = 4 cái bánh.' },
  { id: 'm22-hk1-7', subLevel: 1, operation: 'add', itemEmoji: '📚', itemName: 'quyển truyện', unit: 'quyển truyện', actorA: 'Bé Hà', actorB: 'bạn Tuấn', startCount: 7, changeCount: 3, answer: 10, options: [8, 9, 10, 7], prompt: 'Bé Hà có 7 quyển truyện tranh, bạn Tuấn góp thêm 3 quyển vào tủ sách chung. Hỏi tủ sách có tất cả bao nhiêu quyển truyện?', hint: 'Góp thêm là phép cộng: bé tính 7 + 3 nhé!', explanation: 'Xuất sắc! 7 + 3 = 10 quyển truyện.' },
  { id: 'm22-hk1-8', subLevel: 1, operation: 'sub', itemEmoji: '🍇', itemName: 'chùm nho', unit: 'chùm nho', actorA: 'Bé Linh', actorB: 'em Na', startCount: 8, changeCount: 4, answer: 4, options: [3, 4, 5, 6], prompt: 'Bé Linh có 8 chùm nho nhỏ. Linh biếu bà 4 chùm nho. Hỏi bé Linh còn lại mấy chùm nho?', hint: 'Biếu bà là bớt đi: bé tính phép trừ 8 - 4 nhé!', explanation: 'Đúng rồi! 8 - 4 = 4 chùm nho.' },
  { id: 'm22-hk1-9', subLevel: 1, operation: 'add', itemEmoji: '🧸', itemName: 'gấu bông', unit: 'gấu bông', actorA: 'Bé My', actorB: 'bạn Thư', startCount: 4, changeCount: 4, answer: 8, options: [6, 7, 8, 9], prompt: 'Bé My có 4 chú gấu bông, bạn Thư mang thêm 4 chú gấu bông sang chơi cùng. Hỏi có tất cả bao nhiêu chú gấu bông?', hint: 'Mang thêm sang là phép cộng: bé tính 4 + 4 nhé!', explanation: 'Chính xác! 4 + 4 = 8 gấu bông.' },
  { id: 'm22-hk1-10', subLevel: 1, operation: 'sub', itemEmoji: '🍌', itemName: 'quả chuối', unit: 'quả chuối', actorA: 'Bé Huy', actorB: 'bạn Khang', startCount: 10, changeCount: 3, answer: 7, options: [6, 7, 8, 9], prompt: 'Bé Huy có 10 quả chuối chín. Huy chia cho bạn Khang 3 quả. Hỏi bé Huy còn lại bao nhiêu quả chuối?', hint: 'Chia cho bạn là bớt đi: bé tính phép trừ 10 - 3 nhé!', explanation: 'Giỏi lắm! 10 - 3 = 7 quả chuối.' },
];

// =========================================================================
// 11. MATH-24: THÁM TỬ HÌNH HỌC – BỔ SUNG 20 CÂU HK II (BÀI 40: ÔN TẬP HÌNH HỌC CUỐI NĂM)
// =========================================================================
export const MATH24_HK2_EXTRA: GeometryDetectiveQuestion[] = [
  { id: 'm24-hk2-1', subLevel: 1, kind: 'identify_object_shape', visualKey: 'tile_square', objectLabel: 'Viên gạch lát sàn', options: ['Hình vuông', 'Hình tròn', 'Hình tam giác', 'Hình chữ nhật'], correctAnswer: 'Hình vuông', prompt: 'Viên gạch lát sàn phẳng có 4 cạnh bằng nhau. Mặt viên gạch có dạng hình gì?', hint: 'Quan sát 4 cạnh dài bằng nhau và 4 góc ngay ngắn của viên gạch nhé!', explanation: 'Đúng rồi! Viên gạch lát sàn có dạng hình vuông.' },
  { id: 'm24-hk2-2', subLevel: 1, kind: 'identify_object_shape', visualKey: 'door_rect', objectLabel: 'Cánh cửa lớp học', options: ['Hình vuông', 'Hình tròn', 'Hình tam giác', 'Hình chữ nhật'], correctAnswer: 'Hình chữ nhật', prompt: 'Cánh cửa lớp học cao hơn chiều rộng, có 2 cạnh dài và 2 cạnh ngắn. Cánh cửa có dạng hình gì?', hint: 'Hình phẳng có 2 cạnh dài bằng nhau và 2 cạnh ngắn bằng nhau là hình nào nhỉ?', explanation: 'Chính xác! Cánh cửa lớp có dạng hình chữ nhật.' },
  { id: 'm24-hk2-3', subLevel: 1, kind: 'identify_object_shape', visualKey: 'wheel_circle', objectLabel: 'Bánh xe đạp', options: ['Hình tròn', 'Hình vuông', 'Hình tam giác', 'Hình chữ nhật'], correctAnswer: 'Hình tròn', prompt: 'Bánh xe đạp lăn tròn đều trên sân trường có dạng hình gì?', hint: 'Đường viền bánh xe cong đều và không có góc nhọn nào nhé!', explanation: 'Giỏi lắm! Bánh xe đạp có dạng hình tròn.' },
  { id: 'm24-hk2-4', subLevel: 1, kind: 'identify_object_shape', visualKey: 'sign_triangle', objectLabel: 'Biển báo sang đường', options: ['Hình vuông', 'Hình tam giác', 'Hình tròn', 'Hình chữ nhật'], correctAnswer: 'Hình tam giác', prompt: 'Biển báo có đúng 3 cạnh thẳng và 3 góc nhọn. Biển báo có dạng hình gì?', hint: 'Đếm số cạnh và số góc của biển báo để gọi đúng tên hình nhé!', explanation: 'Đúng rồi! Biển báo đó có dạng hình tam giác.' },
  { id: 'm24-hk2-5', subLevel: 1, kind: 'identify_object_shape', visualKey: 'gift_cube', objectLabel: 'Hộp quà sinh nhật', options: ['Khối lập phương', 'Khối hộp chữ nhật', 'Hình vuông', 'Hình tròn'], correctAnswer: 'Khối lập phương', prompt: 'Hộp quà có 6 mặt đều là hình vuông bằng nhau. Hộp quà có dạng khối gì?', hint: 'Vật nổi 3 chiều có 6 mặt vuông giống hệt nhau là khối nào nhỉ?', explanation: 'Chính xác! Hộp quà đó có dạng khối lập phương.' },
  { id: 'm24-hk2-6', subLevel: 1, kind: 'identify_object_shape', visualKey: 'pencil_case_box', objectLabel: 'Hộp đựng bút', options: ['Khối lập phương', 'Khối hộp chữ nhật', 'Hình chữ nhật', 'Hình tam giác'], correctAnswer: 'Khối hộp chữ nhật', prompt: 'Chiếc hộp bút dài đựng bút chì và thước kẻ có dạng khối gì?', hint: 'Hộp bút là vật nổi 3 chiều có chiều dài lớn hơn chiều rộng nhé!', explanation: 'Đúng rồi! Chiếc hộp bút có dạng khối hộp chữ nhật.' },
  { id: 'm24-hk2-7', subLevel: 1, kind: 'identify_object_shape', visualKey: 'tissue_box', objectLabel: 'Hộp khăn giấy', options: ['Khối hộp chữ nhật', 'Khối lập phương', 'Hình vuông', 'Hình tròn'], correctAnswer: 'Khối hộp chữ nhật', prompt: 'Hộp khăn giấy đặt trên bàn học có các mặt là hình chữ nhật. Hộp khăn giấy có dạng gì?', hint: 'Vật nổi 3 chiều có các mặt dài – ngắn khác nhau gọi là khối gì nhỉ?', explanation: 'Chính xác! Hộp khăn giấy có dạng khối hộp chữ nhật.' },
  { id: 'm24-hk2-8', subLevel: 2, kind: 'flat_vs_solid', visualKey: 'paper_flat_square', objectLabel: 'Tờ giấy thủ công', options: ['Hình phẳng (Hình vuông)', 'Khối lập phương', 'Khối hộp chữ nhật', 'Hình tròn'], correctAnswer: 'Hình phẳng (Hình vuông)', prompt: 'Tờ giấy màu thủ công mỏng có 4 cạnh bằng nhau là hình phẳng hay hình khối?', hint: 'Tờ giấy rất mỏng, nằm phẳng dẹt trên mặt bàn nên không phải khối nổi nhé!', explanation: 'Rất tốt! Tờ giấy thủ công mỏng là hình phẳng (hình vuông).' },
  { id: 'm24-hk2-9', subLevel: 2, kind: 'flat_vs_solid', visualKey: 'coin_flat_circle', objectLabel: 'Mặt chiếc huy hiệu', options: ['Hình phẳng (Hình tròn)', 'Khối lập phương', 'Khối hộp chữ nhật', 'Hình vuông'], correctAnswer: 'Hình phẳng (Hình tròn)', prompt: 'Mặt trên của chiếc huy hiệu có dạng gì?', hint: 'Quan sát bề mặt phẳng và đường viền cong đều của chiếc huy hiệu nhé!', explanation: 'Đúng rồi! Mặt huy hiệu có dạng hình phẳng (hình tròn).' },
  { id: 'm24-hk2-10', subLevel: 2, kind: 'flat_vs_solid', visualKey: 'fridge_box', objectLabel: 'Chiếc tủ lạnh', options: ['Khối hộp chữ nhật', 'Khối lập phương', 'Hình chữ nhật phẳng', 'Hình tam giác'], correctAnswer: 'Khối hộp chữ nhật', prompt: 'Chiếc tủ lạnh trong bếp có dạng hình khối nào?', hint: 'Tủ lạnh là đồ vật nổi dáng cao, không có 6 mặt vuông bằng nhau nhé!', explanation: 'Chính xác! Chiếc tủ lạnh có dạng khối hộp chữ nhật.' },
  { id: 'm24-hk2-11', subLevel: 2, kind: 'flat_vs_solid', visualKey: 'rubik_cube', objectLabel: 'So sánh hai đồ vật', options: ['Khối ru-bích là khối lập phương, tờ giấy là hình vuông', 'Cả hai đều là hình vuông phẳng', 'Cả hai đều là khối lập phương', 'Khối ru-bích là hình tròn'], correctAnswer: 'Khối ru-bích là khối lập phương, tờ giấy là hình vuông', prompt: 'Điểm khác nhau giữa khối ru-bích và tờ giấy màu là gì?', hint: 'Phân biệt vật nổi 3 chiều cầm trên tay và tờ giấy mỏng trải phẳng trên bàn nhé!', explanation: 'Rất giỏi! Khối ru-bích là khối lập phương, còn tờ giấy là hình vuông.' },
  { id: 'm24-hk2-12', subLevel: 2, kind: 'flat_vs_solid', visualKey: 'dice_cube', objectLabel: 'Mặt của viên xúc xắc', options: ['Hình vuông', 'Hình tròn', 'Hình tam giác', 'Hình chữ nhật'], correctAnswer: 'Hình vuông', prompt: 'Mỗi mặt phẳng in chấm tròn trên viên xúc xắc có dạng hình gì?', hint: 'Quan sát 4 cạnh của một mặt trên viên xúc xắc xem chúng có bằng nhau không nhé!', explanation: 'Chính xác! Mỗi mặt của khối lập phương là một hình vuông.' },
  { id: 'm24-hk2-13', subLevel: 3, kind: 'count_composite', visualKey: 'scene_house', objectLabel: 'Ngôi nhà', options: ['1', '2', '3', '4'], correctAnswer: '1', prompt: 'Ngôi nhà có mấy hình chữ nhật làm cánh cửa?', hint: 'Bé nhìn vào cánh cửa đứng ở chính giữa ngôi nhà nhé!', explanation: 'Đúng rồi! Cánh cửa ra vào là 1 hình chữ nhật.' },
  { id: 'm24-hk2-14', subLevel: 3, kind: 'count_composite', visualKey: 'scene_house', objectLabel: 'Ngôi nhà', options: ['3', '4', '5', '6'], correctAnswer: '5', prompt: 'Đếm tất cả các hình ghép nên ngôi nhà (mái nhà, thân nhà, 2 cửa sổ và cánh cửa). Có mấy hình tất cả?', hint: 'Cộng số lượng các hình lại với nhau: 1 + 3 + 1 nhé!', explanation: 'Xuất sắc! 1 hình tam giác + 3 hình vuông + 1 hình chữ nhật = 5 hình.' },
  { id: 'm24-hk2-15', subLevel: 3, kind: 'count_composite', visualKey: 'scene_truck', objectLabel: 'Chiếc xe tải', options: ['3', '4', '5', '6'], correctAnswer: '4', prompt: 'Gộp 2 hình chữ nhật (thùng và đầu xe) với 2 hình tròn (bánh xe) trên xe tải được mấy hình?', hint: 'Bé cộng số hình chữ nhật và số hình tròn lại: 2 + 2 nhé!', explanation: 'Giỏi lắm! 2 hình chữ nhật + 2 hình tròn = 4 hình.' },
  { id: 'm24-hk2-16', subLevel: 3, kind: 'count_composite', visualKey: 'scene_rocket', objectLabel: 'Tên lửa', options: ['1', '2', '3', '4'], correctAnswer: '1', prompt: 'Phần thân ở giữa của tên lửa có mấy hình chữ nhật?', hint: 'Quan sát phần thân đứng thẳng màu trắng ở chính giữa tên lửa nhé!', explanation: 'Chính xác! Thân tên lửa gồm 1 hình chữ nhật lớn.' },
  { id: 'm24-hk2-17', subLevel: 3, kind: 'count_composite', visualKey: 'scene_train', objectLabel: 'Đoàn tàu', options: ['Nhiều hơn', 'Ít hơn', 'Bằng nhau', 'Không so sánh được'], correctAnswer: 'Nhiều hơn', prompt: 'Số bánh xe hình tròn (4 hình) so với số hình tam giác ở mũi tàu (1 hình) thì thế nào?', hint: 'So sánh số 4 với số 1 để chọn từ phù hợp nhé!', explanation: 'Đúng rồi! 4 hình tròn nhiều hơn 1 hình tam giác.' },
  { id: 'm24-hk2-18', subLevel: 3, kind: 'count_composite', visualKey: 'scene_robot', objectLabel: 'Chú robot', options: ['1', '2', '3', '4'], correctAnswer: '2', prompt: 'Chú robot có mấy hình tròn làm mắt?', hint: 'Đếm số hình tròn trên khuôn mặt của chú robot nhé!', explanation: 'Chính xác! Chú robot có 2 hình tròn làm đôi mắt.' },
  { id: 'm24-hk2-19', subLevel: 3, kind: 'count_composite', visualKey: 'scene_tree', objectLabel: 'Cây thông xanh', options: ['3', '4', '5', '6'], correctAnswer: '4', prompt: 'Cả cây thông xanh được ghép từ tất cả mấy hình?', hint: 'Bé cộng số hình tam giác ở tán cây và số hình chữ nhật ở thân cây lại nhé!', explanation: 'Tuyệt vời! 3 hình tam giác + 1 hình chữ nhật = 4 hình.' },
  { id: 'm24-hk2-20', subLevel: 3, kind: 'flat_vs_solid', visualKey: 'brick_box', objectLabel: 'Ghép khối hình', options: ['Khối hộp chữ nhật', 'Hình tròn', 'Hình tam giác', 'Hình vuông phẳng'], correctAnswer: 'Khối hộp chữ nhật', prompt: 'Xếp 2 khối lập phương bằng nhau đặt sát cạnh nhau tạo thành khối mới có dạng gì?', hint: 'Khối mới vẫn là vật nổi 3 chiều nhưng chiều dài gấp đôi chiều rộng nhé!', explanation: 'Xuất sắc! Ghép 2 khối lập phương bằng nhau tạo thành khối hộp chữ nhật.' },
];

// =========================================================================
// 12. TV-2: NGHE ÂM / TIẾNG – CHỌN CHỮ – BỔ SUNG 20 CÂU HK II (MỨC 1 NHẬN BIẾT THEO 8 CHỦ ĐIỂM HK II)
// =========================================================================
export const TV2_HK2_EXTRA: AudioLetterQuestion[] = [
  { id: 'al-hk2-1', soundToSpeak: 'gia đình', correctLetter: 'gia đình', options: ['gia đình', 'ra đình', 'giá đình', 'gia đinh'], prompt: 'Bé hãy nghe và chọn đúng từ ngữ vừa nghe nhé!', hint: 'Từ "gia đình" gồm tiếng "gia" (g-i-a) và tiếng "đình" (đ-inh huyền đình)!' },
  { id: 'al-hk2-2', soundToSpeak: 'mái ấm', correctLetter: 'mái ấm', options: ['mái ấm', 'máy ấm', 'mái ầm', 'mai ấm'], prompt: 'Bé hãy nghe và chọn đúng từ ngữ vừa nghe nhé!', hint: '"mái" có vần ai dấu sắc, "ấm" có vần âm dấu sắc!' },
  { id: 'al-hk2-3', soundToSpeak: 'mái trường', correctLetter: 'mái trường', options: ['mái trường', 'mái chường', 'máy trường', 'mái trương'], prompt: 'Bé hãy nghe và chọn đúng từ ngữ vừa nghe nhé!', hint: '"trường" viết bằng âm đầu tr, vần ương, thanh huyền!' },
  { id: 'al-hk2-4', soundToSpeak: 'thầy cô', correctLetter: 'thầy cô', options: ['thầy cô', 'thây cô', 'thẩy cô', 'tầy cô'], prompt: 'Bé hãy nghe và chọn đúng từ ngữ vừa nghe nhé!', hint: '"thầy" có vần ây dấu huyền!' },
  { id: 'al-hk2-5', soundToSpeak: 'bạn bè', correctLetter: 'bạn bè', options: ['bạn bè', 'bàn bè', 'bạn bé', 'bản bè'], prompt: 'Bé hãy nghe và chọn đúng từ ngữ vừa nghe nhé!', hint: '"bạn" thanh nặng, "bè" thanh huyền!' },
  { id: 'al-hk2-6', soundToSpeak: 'mùa xuân', correctLetter: 'mùa xuân', options: ['mùa xuân', 'mùa suân', 'mua xuân', 'múa xuân'], prompt: 'Bé hãy nghe và chọn đúng từ ngữ vừa nghe nhé!', hint: '"xuân" viết bằng âm đầu x và vần uân!' },
  { id: 'al-hk2-7', soundToSpeak: 'thiên nhiên', correctLetter: 'thiên nhiên', options: ['thiên nhiên', 'tiên nhiên', 'thiên niên', 'thiền nhiên'], prompt: 'Bé hãy nghe và chọn đúng từ ngữ vừa nghe nhé!', hint: 'Cả hai tiếng đều có vần iên: thiên - nhiên!' },
  { id: 'al-hk2-8', soundToSpeak: 'mặt trời', correctLetter: 'mặt trời', options: ['mặt trời', 'mặt chời', 'mặc trời', 'mắt trời'], prompt: 'Bé hãy nghe và chọn đúng từ ngữ vừa nghe nhé!', hint: '"mặt" vần ăt, "trời" viết bằng âm đầu tr!' },
  { id: 'al-hk2-9', soundToSpeak: 'cầu vồng', correctLetter: 'cầu vồng', options: ['cầu vồng', 'câu vồng', 'cầu vòng', 'cẩu vồng'], prompt: 'Bé hãy nghe và chọn đúng từ ngữ vừa nghe nhé!', hint: '"cầu" vần âu dấu huyền, "vồng" vần ông dấu huyền!' },
  { id: 'al-hk2-10', soundToSpeak: 'sân trường', correctLetter: 'sân trường', options: ['sân trường', 'xân trường', 'sân chường', 'sân trương'], prompt: 'Bé hãy nghe và chọn đúng từ ngữ vừa nghe nhé!', hint: '"sân" viết bằng s, "trường" viết bằng tr!' },
  { id: 'al-hk2-11', soundToSpeak: 'trống trường', correctLetter: 'trống trường', options: ['trống trường', 'chống trường', 'trống chường', 'trồng trường'], prompt: 'Bé hãy nghe và chọn đúng từ ngữ vừa nghe nhé!', hint: 'Cả hai tiếng đều bắt đầu bằng tr!' },
  { id: 'al-hk2-12', soundToSpeak: 'dòng sông', correctLetter: 'dòng sông', options: ['dòng sông', 'giòng sông', 'dòng xông', 'ròng sông'], prompt: 'Bé hãy nghe và chọn đúng từ ngữ vừa nghe nhé!', hint: '"dòng" viết bằng d, "sông" viết bằng s!' },
  { id: 'al-hk2-13', soundToSpeak: 'biển xanh', correctLetter: 'biển xanh', options: ['biển xanh', 'biển sanh', 'biến xanh', 'biện xanh'], prompt: 'Bé hãy nghe và chọn đúng từ ngữ vừa nghe nhé!', hint: '"biển" thanh hỏi, "xanh" viết bằng x!' },
  { id: 'al-hk2-14', soundToSpeak: 'quê hương', correctLetter: 'quê hương', options: ['quê hương', 'cuê hương', 'quế hương', 'quê hường'], prompt: 'Bé hãy nghe và chọn đúng từ ngữ vừa nghe nhé!', hint: '"quê" viết bằng qu, "hương" vần ương!' },
  { id: 'al-hk2-15', soundToSpeak: 'đất nước', correctLetter: 'đất nước', options: ['đất nước', 'đấc nước', 'đất nướt', 'đắt nước'], prompt: 'Bé hãy nghe và chọn đúng từ ngữ vừa nghe nhé!', hint: '"đất" vần ât, "nước" vần ươc!' },
  { id: 'al-hk2-16', soundToSpeak: 'chăm chỉ', correctLetter: 'chăm chỉ', options: ['chăm chỉ', 'trăm chỉ', 'chăm chị', 'châm chỉ'], prompt: 'Bé hãy nghe và chọn đúng từ ngữ vừa nghe nhé!', hint: 'Cả hai tiếng đều viết bằng âm đầu ch!' },
  { id: 'al-hk2-17', soundToSpeak: 'lễ phép', correctLetter: 'lễ phép', options: ['lễ phép', 'nễ phép', 'lẽ phép', 'lễ phét'], prompt: 'Bé hãy nghe và chọn đúng từ ngữ vừa nghe nhé!', hint: '"lễ" viết bằng l, thanh ngã; "phép" vần ep!' },
  { id: 'al-hk2-18', soundToSpeak: 'ước mơ', correctLetter: 'ước mơ', options: ['ước mơ', 'ướt mơ', 'ước mờ', 'ươc mơ'], prompt: 'Bé hãy nghe và chọn đúng từ ngữ vừa nghe nhé!', hint: '"ước" có vần ươc dấu sắc!' },
  { id: 'al-hk2-19', soundToSpeak: 'học sinh', correctLetter: 'học sinh', options: ['học sinh', 'học xinh', 'họt sinh', 'học sính'], prompt: 'Bé hãy nghe và chọn đúng từ ngữ vừa nghe nhé!', hint: '"học" vần oc thanh nặng, "sinh" viết bằng s!' },
  { id: 'al-hk2-20', soundToSpeak: 'hòa bình', correctLetter: 'hòa bình', options: ['hòa bình', 'hóa bình', 'hòa bính', 'hoa bình'], prompt: 'Bé hãy nghe và chọn đúng từ ngữ vừa nghe nhé!', hint: 'Cả hai tiếng đều mang thanh huyền: hòa - bình!' },
];

// =========================================================================
// 13. TV-3: GHÉP CHỮ VỚI HÌNH ẢNH – BỔ SUNG 20 CÂU HK II (MỨC 1 NHẬN BIẾT TỪ NGỮ 8 CHỦ ĐIỂM HK II)
// =========================================================================
export const TV3_HK2_EXTRA: MatchLetterImageQuestion[] = [
  { id: 'ml-hk2-1', imageEmoji: '🏫', itemName: 'ngôi trường', correctLetter: 'ngôi trường', options: ['ngôi trường', 'công viên', 'nhà ga', 'bến cảng'], prompt: 'Quan sát hình ảnh và chọn từ ngữ phù hợp (Chủ điểm Mái trường mến yêu):', hint: 'Nơi bé đến học mỗi ngày cùng thầy cô và bạn bè là ngôi trường!' },
  { id: 'ml-hk2-2', imageEmoji: '🎒', itemName: 'cặp sách', correctLetter: 'cặp sách', options: ['cặp sách', 'hộp sữa', 'đôi giày', 'cái mũ'], prompt: 'Hình ảnh dưới đây là đồ dùng nào của học sinh lớp 1?', hint: 'Đồ vật bé đeo đi học đựng sách vở là cặp sách!' },
  { id: 'ml-hk2-3', imageEmoji: '🌈', itemName: 'cầu vồng', correctLetter: 'cầu vồng', options: ['cầu vồng', 'đám mây', 'ngôi sao', 'mặt trăng'], prompt: 'Chọn từ chỉ hiện tượng thiên nhiên rực rỡ trong hình:', hint: 'Dải màu bảy sắc xuất hiện sau cơn mưa là cầu vồng!' },
  { id: 'ml-hk2-4', imageEmoji: '☀️', itemName: 'mặt trời', correctLetter: 'mặt trời', options: ['mặt trời', 'mặt trăng', 'hạt mưa', 'cơn gió'], prompt: 'Quan sát tranh và chọn đúng từ ngữ tương ứng:', hint: 'Chiếu ánh nắng ấm áp vào ban ngày là mặt trời!' },
  { id: 'ml-hk2-5', imageEmoji: '🌻', itemName: 'hoa hướng dương', correctLetter: 'hoa hướng dương', options: ['hoa hướng dương', 'hoa sen', 'hoa đào', 'hoa cúc'], prompt: 'Chọn tên loài hoa màu vàng trong bức tranh:', hint: 'Loài hoa luôn quay về phía mặt trời là hoa hướng dương!' },
  { id: 'ml-hk2-6', imageEmoji: '🦋', itemName: 'con bướm', correctLetter: 'con bướm', options: ['con bướm', 'con ong', 'con kiến', 'con chuồn chuồn'], prompt: 'Quan sát tranh và chọn đúng tên con vật:', hint: 'Con vật có đôi cánh nhiều màu sắc bay lượn trong vườn là con bướm!' },
  { id: 'ml-hk2-7', imageEmoji: '🐝', itemName: 'con ong', correctLetter: 'con ong', options: ['con ong', 'con kiến', 'con bướm', 'con chim'], prompt: 'Chọn đúng tên con vật chăm chỉ tìm mật trong hình:', hint: 'Con vật làm mật ngọt có sọc vàng đen là con ong!' },
  { id: 'ml-hk2-8', imageEmoji: '🚲', itemName: 'xe đạp', correctLetter: 'xe đạp', options: ['xe đạp', 'tàu hỏa', 'máy bay', 'thuyền buồm'], prompt: 'Hình ảnh vẽ phương tiện quen thuộc nào?', hint: 'Phương tiện hai bánh đi bằng sức đạp chân là xe đạp!' },
  { id: 'ml-hk2-9', imageEmoji: '🚂', itemName: 'tàu hỏa', correctLetter: 'tàu hỏa', options: ['tàu hỏa', 'ô tô', 'xe máy', 'xe đạp'], prompt: 'Chọn đúng tên phương tiện chạy trên đường ray trong hình:', hint: 'Đoàn tàu gồm nhiều toa nối dài là tàu hỏa!' },
  { id: 'ml-hk2-10', imageEmoji: '📖', itemName: 'quyển sách', correctLetter: 'quyển sách', options: ['quyển sách', 'cái bảng', 'cây thước', 'cục tẩy'], prompt: 'Đồ dùng học tập trong tranh có tên là gì?', hint: 'Bé mở ra đọc bài hằng ngày là quyển sách!' },
  { id: 'ml-hk2-11', imageEmoji: '✏️', itemName: 'bút chì', correctLetter: 'bút chì', options: ['bút chì', 'thước kẻ', 'cặp sách', 'hộp màu'], prompt: 'Chọn đúng tên đồ dùng học tập trong hình:', hint: 'Đồ dùng bé cầm để tập viết và vẽ là bút chì!' },
  { id: 'ml-hk2-12', imageEmoji: '🌳', itemName: 'cây xanh', correctLetter: 'cây xanh', options: ['cây xanh', 'bông hoa', 'hòn đá', 'dòng suối'], prompt: 'Quan sát tranh và chọn đúng từ ngữ thiên nhiên:', hint: 'Có thân gỗ và tán lá tỏa bóng mát là cây xanh!' },
  { id: 'ml-hk2-13', imageEmoji: '🌊', itemName: 'sóng biển', correctLetter: 'sóng biển', options: ['sóng biển', 'ngọn núi', 'cánh đồng', 'khu rừng'], prompt: 'Hình ảnh gợi nhắc đến cảnh vật nào của đất nước ta?', hint: 'Nước biển xanh dập dờn là sóng biển!' },
  { id: 'ml-hk2-14', imageEmoji: '⛰️', itemName: 'ngọn núi', correctLetter: 'ngọn núi', options: ['ngọn núi', 'bãi biển', 'dòng sông', 'cái ao'], prompt: 'Chọn đúng từ ngữ chỉ cảnh đẹp thiên nhiên trong hình:', hint: 'Nhô cao hùng vĩ trên mặt đất là ngọn núi!' },
  { id: 'ml-hk2-15', imageEmoji: '👨‍👩‍👧‍👦', itemName: 'gia đình', correctLetter: 'gia đình', options: ['gia đình', 'lớp học', 'thư viện', 'sân chơi'], prompt: 'Bức tranh ấm áp này nói về chủ điểm nào?', hint: 'Có bố mẹ và các con quây quần bên nhau là gia đình!' },
  { id: 'ml-hk2-16', imageEmoji: '🍎', itemName: 'quả táo', correctLetter: 'quả táo', options: ['quả táo', 'quả chuối', 'quả cam', 'quả lê'], prompt: 'Chọn đúng tên loại quả trong bức tranh:', hint: 'Loại quả tròn màu đỏ tươi là quả táo!' },
  { id: 'ml-hk2-17', imageEmoji: '🐢', itemName: 'con rùa', correctLetter: 'con rùa', options: ['con rùa', 'con thỏ', 'con cá', 'con vịt'], prompt: 'Quan sát tranh và chọn đúng tên con vật:', hint: 'Con vật có chiếc mai cứng trên lưng là con rùa!' },
  { id: 'ml-hk2-18', imageEmoji: '🐇', itemName: 'con thỏ', correctLetter: 'con thỏ', options: ['con thỏ', 'con mèo', 'con sóc', 'con gà'], prompt: 'Chọn đúng tên con vật có đôi tai dài trong hình:', hint: 'Con vật tai dài thích ăn cà rốt là con thỏ!' },
  { id: 'ml-hk2-19', imageEmoji: '🌙', itemName: 'mặt trăng', correctLetter: 'mặt trăng', options: ['mặt trăng', 'mặt trời', 'cầu vồng', 'đám mây'], prompt: 'Quan sát bầu trời đêm và chọn đúng từ ngữ:', hint: 'Tỏa ánh sáng dịu dàng vào ban đêm là mặt trăng!' },
  { id: 'ml-hk2-20', imageEmoji: '🇻🇳', itemName: 'lá cờ Tổ quốc', correctLetter: 'lá cờ Tổ quốc', options: ['lá cờ Tổ quốc', 'bông hoa sen', 'cây tre xanh', 'chiếc nón lá'], prompt: 'Chủ điểm Đất nước và con người – Hình ảnh thiêng liêng này là gì?', hint: 'Lá cờ đỏ sao vàng năm cánh là lá cờ Tổ quốc!' },
];

// =========================================================================
// 14. TV-7: DẤU THANH KỲ DIỆU – BỔ SUNG 20 CÂU HK II (MỨC 1 NHẬN BIẾT DẤU THANH TRONG TỪ NGỮ 8 CHỦ ĐIỂM HK II)
// =========================================================================
export const TV7_HK2_EXTRA: SimpleToneQuestion[] = [
  { id: 'tone-hk2-1', baseWord: 'trương', targetMeaning: 'Nơi bé đến học mỗi ngày (mái ...)', options: ['trường (dấu huyền)', 'trưởng (dấu hỏi)', 'trướng (dấu sắc)', 'trượng (dấu nặng)'], correctAnswer: 'trường (dấu huyền)', prompt: 'Thêm dấu thanh vào tiếng “trương” để hoàn thành từ “mái ...”:', hint: 'Con hãy đọc nhẩm cụm từ “mái ...” rồi thử từng dấu thanh nhé!' },
  { id: 'tone-hk2-2', baseWord: 'ban', targetMeaning: 'Người cùng học, cùng chơi với bé', options: ['bạn (dấu nặng)', 'bàn (dấu huyền)', 'bán (dấu sắc)', 'bản (dấu hỏi)'], correctAnswer: 'bạn (dấu nặng)', prompt: 'Thêm dấu thanh vào tiếng “ban” để chỉ người cùng học với bé:', hint: 'Con hãy thử ghép từng dấu thanh vào tiếng “ban” rồi đọc nhẩm nhé!' },
  { id: 'tone-hk2-3', baseWord: 'năng', targetMeaning: 'Ánh sáng ấm áp của mặt trời (ánh ...)', options: ['nắng (dấu sắc)', 'nặng (dấu nặng)', 'nằng (dấu huyền)', 'nẳng (dấu hỏi)'], correctAnswer: 'nắng (dấu sắc)', prompt: 'Thêm dấu thanh vào tiếng “năng” để hoàn thành từ “ánh ...”:', hint: 'Con hãy đọc nhẩm cụm từ “ánh ...” rồi thử từng dấu thanh nhé!' },
  { id: 'tone-hk2-4', baseWord: 'biên', targetMeaning: 'Vùng nước mặn rộng lớn (bãi ...)', options: ['biển (dấu hỏi)', 'biến (dấu sắc)', 'biện (dấu nặng)', 'biền (dấu huyền)'], correctAnswer: 'biển (dấu hỏi)', prompt: 'Thêm dấu thanh vào tiếng “biên” để hoàn thành từ “bãi ...”:', hint: 'Con hãy đọc nhẩm cụm từ “bãi ...” rồi thử từng dấu thanh nhé!' },
  { id: 'tone-hk2-5', baseWord: 'nui', targetMeaning: 'Địa hình nhô cao hùng vĩ (ngọn ...)', options: ['núi (dấu sắc)', 'nùi (dấu huyền)', 'nủi (dấu hỏi)', 'nụi (dấu nặng)'], correctAnswer: 'núi (dấu sắc)', prompt: 'Thêm dấu thanh vào tiếng “nui” để hoàn thành từ “ngọn ...”:', hint: 'Con hãy đọc nhẩm cụm từ “ngọn ...” rồi thử từng dấu thanh nhé!' },
  { id: 'tone-hk2-6', baseWord: 'rưng', targetMeaning: 'Nơi có rất nhiều cây cối xanh tốt (khu ...)', options: ['rừng (dấu huyền)', 'rứng (dấu sắc)', 'rửng (dấu hỏi)', 'rựng (dấu nặng)'], correctAnswer: 'rừng (dấu huyền)', prompt: 'Thêm dấu thanh vào tiếng “rưng” để hoàn thành từ “khu ...”:', hint: 'Con hãy đọc nhẩm cụm từ “khu ...” rồi thử từng dấu thanh nhé!' },
  { id: 'tone-hk2-7', baseWord: 'đông', targetMeaning: 'Nơi trồng lúa mênh mông (cánh ...)', options: ['đồng (dấu huyền)', 'đống (dấu sắc)', 'đổng (dấu hỏi)', 'động (dấu nặng)'], correctAnswer: 'đồng (dấu huyền)', prompt: 'Thêm dấu thanh vào tiếng “đông” để hoàn thành từ “cánh ... lúa”:', hint: 'Con hãy đọc nhẩm cụm từ “cánh ... lúa” rồi thử từng dấu thanh nhé!' },
  { id: 'tone-hk2-8', baseWord: 'gio', targetMeaning: 'Không khí chuyển động thổi mát (cơn ...)', options: ['gió (dấu sắc)', 'giò (dấu huyền)', 'giỏ (dấu hỏi)', 'giọ (dấu nặng)'], correctAnswer: 'gió (dấu sắc)', prompt: 'Thêm dấu thanh vào tiếng “gio” để hoàn thành từ “cơn ... mát”:', hint: 'Con hãy đọc nhẩm cụm từ “cơn ... mát” rồi thử từng dấu thanh nhé!' },
  { id: 'tone-hk2-9', baseWord: 'thây', targetMeaning: 'Người dạy học cho bé ở trường (... giáo)', options: ['thầy (dấu huyền)', 'thấy (dấu sắc)', 'thẩy (dấu hỏi)', 'thậy (dấu nặng)'], correctAnswer: 'thầy (dấu huyền)', prompt: 'Thêm dấu thanh vào tiếng “thây” để hoàn thành từ “... giáo”:', hint: 'Con hãy đọc nhẩm cụm từ “... giáo” rồi thử từng dấu thanh nhé!' },
  { id: 'tone-hk2-10', baseWord: 'sach', targetMeaning: 'Đồ dùng để bé đọc học bài (quyển ...)', options: ['sách (dấu sắc)', 'sạch (dấu nặng)', 'sành (dấu huyền)', 'sảnh (dấu hỏi)'], correctAnswer: 'sách (dấu sắc)', prompt: 'Thêm dấu thanh vào tiếng “sach” để hoàn thành từ “quyển ...”:', hint: 'Con hãy đọc nhẩm cụm từ “quyển ...” rồi thử từng dấu thanh nhé!' },
  { id: 'tone-hk2-11', baseWord: 'vơ', targetMeaning: 'Đồ dùng để bé viết bài (quyển ...)', options: ['vở (dấu hỏi)', 'vợ (dấu nặng)', 'vờ (dấu huyền)', 'vỡ (dấu ngã)'], correctAnswer: 'vở (dấu hỏi)', prompt: 'Thêm dấu thanh vào tiếng “vơ” để chỉ quyển giấy bé viết bài:', hint: 'Con hãy thử ghép từng dấu thanh vào tiếng “vơ” rồi đọc nhẩm nhé!' },
  { id: 'tone-hk2-12', baseWord: 'bang', targetMeaning: 'Vật đặt trước lớp để cô viết phấn (tấm ...)', options: ['bảng (dấu hỏi)', 'bàng (dấu huyền)', 'báng (dấu sắc)', 'bạng (dấu nặng)'], correctAnswer: 'bảng (dấu hỏi)', prompt: 'Thêm dấu thanh vào tiếng “bang” để chỉ đồ vật cô giáo viết bài:', hint: 'Con hãy đọc nhẩm cụm từ “tấm ...” rồi thử từng dấu thanh nhé!' },
  { id: 'tone-hk2-13', baseWord: 'vươn', targetMeaning: 'Nơi trồng nhiều hoa và cây ăn quả (khu ...)', options: ['vườn (dấu huyền)', 'vướn (dấu sắc)', 'vượn (dấu nặng)', 'vưỡn (dấu ngã)'], correctAnswer: 'vườn (dấu huyền)', prompt: 'Thêm dấu thanh vào tiếng “vươn” để hoàn thành từ “khu ... hoa”:', hint: 'Con hãy đọc nhẩm cụm từ “khu ... hoa” rồi thử từng dấu thanh nhé!' },
  { id: 'tone-hk2-14', baseWord: 'câu', targetMeaning: 'Dải màu bảy sắc sau cơn mưa (... vồng)', options: ['cầu (dấu huyền)', 'cấu (dấu sắc)', 'cẩu (dấu hỏi)', 'cậu (dấu nặng)'], correctAnswer: 'cầu (dấu huyền)', prompt: 'Thêm dấu thanh vào tiếng “câu” để hoàn thành từ “... vồng”:', hint: 'Con hãy đọc nhẩm cụm từ “... vồng” rồi thử từng dấu thanh nhé!' },
  { id: 'tone-hk2-15', baseWord: 'trăng', targetMeaning: 'Màu của đám mây bồng bềnh (màu ...)', options: ['trắng (dấu sắc)', 'trằng (dấu huyền)', 'trẳng (dấu hỏi)', 'trặng (dấu nặng)'], correctAnswer: 'trắng (dấu sắc)', prompt: 'Thêm dấu thanh vào tiếng “trăng” để chỉ màu của đám mây:', hint: 'Con hãy đọc nhẩm cụm từ “mây ...” rồi thử từng dấu thanh nhé!' },
  { id: 'tone-hk2-16', baseWord: 'vang', targetMeaning: 'Màu của hoa hướng dương và nắng (màu ...)', options: ['vàng (dấu huyền)', 'váng (dấu sắc)', 'vảng (dấu hỏi)', 'vạng (dấu nặng)'], correctAnswer: 'vàng (dấu huyền)', prompt: 'Thêm dấu thanh vào tiếng “vang” để chỉ màu của hoa hướng dương:', hint: 'Con hãy đọc nhẩm cụm từ “màu ...” rồi thử từng dấu thanh nhé!' },
  { id: 'tone-hk2-17', baseWord: 'đo', targetMeaning: 'Màu của hoa phượng rực rỡ (màu ...)', options: ['đỏ (dấu hỏi)', 'đò (dấu huyền)', 'đó (dấu sắc)', 'đọ (dấu nặng)'], correctAnswer: 'đỏ (dấu hỏi)', prompt: 'Thêm dấu thanh vào tiếng “đo” để chỉ màu của bông hoa phượng:', hint: 'Con hãy đọc nhẩm cụm từ “hoa phượng ...” rồi thử từng dấu thanh nhé!' },
  { id: 'tone-hk2-18', baseWord: 'hoc', targetMeaning: 'Hoạt động tiếp thu kiến thức ở trường (... bài)', options: ['học (dấu nặng)', 'hóc (dấu sắc)', 'hò (dấu huyền)', 'hỏ (dấu hỏi)'], correctAnswer: 'học (dấu nặng)', prompt: 'Thêm dấu thanh vào tiếng “hoc” để hoàn thành từ “... bài”:', hint: 'Con hãy đọc nhẩm cụm từ “... bài” rồi thử từng dấu thanh nhé!' },
  { id: 'tone-hk2-19', baseWord: 'đep', targetMeaning: 'Tươi tắn, dễ nhìn (xinh ...)', options: ['đẹp (dấu nặng)', 'đép (dấu sắc)', 'đèn (dấu huyền)', 'đẻ (dấu hỏi)'], correctAnswer: 'đẹp (dấu nặng)', prompt: 'Thêm dấu thanh vào tiếng “đep” để hoàn thành từ “xinh ...”:', hint: 'Con hãy đọc nhẩm cụm từ “xinh ...” rồi thử từng dấu thanh nhé!' },
  { id: 'tone-hk2-20', baseWord: 'nha', targetMeaning: 'Nơi gia đình bé sinh sống ấm áp (ngôi ...)', options: ['nhà (dấu huyền)', 'nhá (dấu sắc)', 'nhả (dấu hỏi)', 'nhã (dấu ngã)'], correctAnswer: 'nhà (dấu huyền)', prompt: 'Thêm dấu thanh vào tiếng “nha” để hoàn thành từ “ngôi ...”:', hint: 'Con hãy đọc nhẩm cụm từ “ngôi ...” rồi thử từng dấu thanh nhé!' },
];

// =========================================================================
// 15. TV-9: BẮT LỖI CHÍNH TẢ – BỔ SUNG 15 CÂU HK II (ch/tr, s/x, l/n, d/r/gi) -> TỔNG 25 HK I / 20 HK II
// =========================================================================
const TV9_HK2_RULE_SX = 'Phân biệt âm đầu s và x: âm s đọc uốn lưỡi, còn âm x đọc nhẹ thẳng lưỡi. Con hãy đọc chậm và nhớ cách viết đúng của từ.';
const TV9_HK2_RULE_SX_MEANING = 'Phân biệt âm đầu s và x: âm s đọc uốn lưỡi, còn âm x đọc nhẹ thẳng lưỡi. Con hãy chú ý nghĩa của từ để chọn đúng âm đầu s hay x.';
const TV9_HK2_RULE_CHTR = 'Phân biệt âm đầu ch và tr: phát âm tr cần uốn lưỡi, còn ch đọc thẳng lưỡi. Con hãy đọc chậm và nhớ cách viết đúng của từ.';
const TV9_HK2_RULE_CHTR_MEANING = 'Phân biệt âm đầu ch và tr: phát âm tr cần uốn lưỡi, còn ch đọc thẳng lưỡi. Con hãy chú ý nghĩa của từ để chọn đúng âm đầu ch hay tr.';
const TV9_HK2_RULE_LN = 'Phân biệt âm đầu l và n: phát âm l cần uốn đầu lưỡi chạm lợi trên, phát âm n nhẹ hơn qua mũi. Con hãy đọc chậm để chọn đúng âm đầu l hay n.';
const TV9_HK2_RULE_DRGI = 'Phân biệt âm đầu d, r và gi: âm r đọc uốn lưỡi rõ, còn âm d và gi đọc nhẹ hơn. Con hãy đọc chậm và nhớ cách viết đúng của từ.';

export const TV9_HK2_EXTRA: SpellingQuestion[] = [
  { id: 'sp-hk2-1', wrongWord: 'con chim sẽ', correctWord: 'con chim sẻ', options: ['con chim sẻ', 'con chim xẻ', 'con trim sẻ'], prompt: 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt s/x):', hint: TV9_HK2_RULE_SX, ruleExplanation: TV9_HK2_RULE_SX },
  { id: 'sp-hk2-2', wrongWord: 'cây sanh', correctWord: 'cây xanh', options: ['cây xanh', 'cây sanh'], prompt: 'Chọn từ viết ĐÚNG CHÍNH TẢ chỉ màu sắc của lá cây:', hint: TV9_HK2_RULE_SX, ruleExplanation: TV9_HK2_RULE_SX },
  { id: 'sp-hk2-3', wrongWord: 'xe sích lô', correctWord: 'xe xích lô', options: ['xe xích lô', 'xe sích lô'], prompt: 'Từ nào viết đúng chính tả (s/x)?', hint: TV9_HK2_RULE_SX, ruleExplanation: TV9_HK2_RULE_SX },
  { id: 'sp-hk2-4', wrongWord: 'ngôi xao', correctWord: 'ngôi sao', options: ['ngôi sao', 'ngôi xao'], prompt: 'Chọn từ viết ĐÚNG CHÍNH TẢ chỉ vật phát sáng trên bầu trời đêm:', hint: TV9_HK2_RULE_SX, ruleExplanation: TV9_HK2_RULE_SX },
  { id: 'sp-hk2-5', wrongWord: 'sôi đỗ', correctWord: 'xôi đỗ', options: ['xôi đỗ', 'sôi đỗ'], prompt: 'Chọn từ viết ĐÚNG CHÍNH TẢ chỉ món ăn nấu từ gạo nếp:', hint: TV9_HK2_RULE_SX_MEANING, ruleExplanation: TV9_HK2_RULE_SX_MEANING },
  { id: 'sp-hk2-6', wrongWord: 'quả chanh tươi (tr)', correctWord: 'quả chanh', options: ['quả chanh', 'quả tranh'], prompt: 'Chọn từ viết ĐÚNG CHÍNH TẢ chỉ loại quả có vị chua:', hint: TV9_HK2_RULE_CHTR_MEANING, ruleExplanation: TV9_HK2_RULE_CHTR_MEANING },
  { id: 'sp-hk2-7', wrongWord: 'bức chanh vẽ', correctWord: 'bức tranh vẽ', options: ['bức tranh vẽ', 'bức chanh vẽ'], prompt: 'Chọn từ viết ĐÚNG CHÍNH TẢ chỉ tác phẩm hội họa của bé:', hint: TV9_HK2_RULE_CHTR_MEANING, ruleExplanation: TV9_HK2_RULE_CHTR_MEANING },
  { id: 'sp-hk2-8', wrongWord: 'con chồn', correctWord: 'cây tre xanh', options: ['cây tre xanh', 'cây che xanh'], prompt: 'Chọn từ viết ĐÚNG CHÍNH TẢ chỉ loài cây quen thuộc ở làng quê Việt Nam:', hint: TV9_HK2_RULE_CHTR, ruleExplanation: TV9_HK2_RULE_CHTR },
  { id: 'sp-hk2-9', wrongWord: 'chim chích bông', correctWord: 'chú chim non', options: ['chú chim non', 'trú trim non'], prompt: 'Chọn từ viết ĐÚNG CHÍNH TẢ:', hint: TV9_HK2_RULE_CHTR, ruleExplanation: TV9_HK2_RULE_CHTR },
  { id: 'sp-hk2-10', wrongWord: 'nớp học', correctWord: 'lớp học', options: ['lớp học', 'nớp học'], prompt: 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt l/n):', hint: TV9_HK2_RULE_LN, ruleExplanation: TV9_HK2_RULE_LN },
  { id: 'sp-hk2-11', wrongWord: 'lắng ấm', correctWord: 'nắng ấm', options: ['nắng ấm', 'lắng ấm'], prompt: 'Chọn từ viết ĐÚNG CHÍNH TẢ chỉ ánh sáng mặt trời (l/n):', hint: TV9_HK2_RULE_LN, ruleExplanation: TV9_HK2_RULE_LN },
  { id: 'sp-hk2-12', wrongWord: 'cánh đồng núa', correctWord: 'cánh đồng lúa', options: ['cánh đồng lúa', 'cánh đồng núa'], prompt: 'Chọn từ viết ĐÚNG CHÍNH TẢ (l/n):', hint: TV9_HK2_RULE_LN, ruleExplanation: TV9_HK2_RULE_LN },
  { id: 'sp-hk2-13', wrongWord: 'mặt giời', correctWord: 'gia đình', options: ['gia đình', 'da đình', 'ra đình'], prompt: 'Chọn từ viết ĐÚNG CHÍNH TẢ (phân biệt d/r/gi):', hint: TV9_HK2_RULE_DRGI, ruleExplanation: TV9_HK2_RULE_DRGI },
  { id: 'sp-hk2-14', wrongWord: 'khu dừng xanh', correctWord: 'khu rừng xanh', options: ['khu rừng xanh', 'khu dừng xanh', 'khu giừng xanh'], prompt: 'Chọn từ viết ĐÚNG CHÍNH TẢ (d/r/gi):', hint: TV9_HK2_RULE_DRGI, ruleExplanation: TV9_HK2_RULE_DRGI },
  { id: 'sp-hk2-15', wrongWord: 'ròng suối', correctWord: 'dòng suối', options: ['dòng suối', 'ròng suối', 'giòng suối'], prompt: 'Chọn từ viết ĐÚNG CHÍNH TẢ (d/r/gi):', hint: TV9_HK2_RULE_DRGI, ruleExplanation: TV9_HK2_RULE_DRGI },
];

// =========================================================================
// 16. TV-16: VƯỢT THỬ THÁCH TIẾNG VIỆT – BỔ SUNG 6 CÂU HK I + 4 CÂU HK II -> TỔNG 20 HK I / 20 HK II
// =========================================================================
export const TV16_HK1_EXTRA: SimpleChallengeQuestion[] = [
  { id: 'tvc-hk1-1', prompt: 'Trong bảng chữ cái tiếng Việt, chữ cái nào đứng liền sau chữ "a"?', correctAnswer: 'ă', options: ['ă', 'â', 'b', 'c'], hint: 'Thứ tự đầu bảng chữ cái là: a, ă, â, b, c!' },
  { id: 'tvc-hk1-2', prompt: 'Tiếng "mèo" gồm âm đầu "m" và vần nào?', correctAnswer: 'eo', options: ['eo', 'ao', 'êu', 'âu'], hint: 'Đánh vần: m - eo - meo huyền mèo!' },
  { id: 'tvc-hk1-3', prompt: 'Tiếng "bông" có thanh gì?', correctAnswer: 'Thanh ngang (không dấu)', options: ['Thanh ngang (không dấu)', 'Thanh huyền', 'Thanh sắc', 'Thanh hỏi'], hint: 'Tiếng "bông" không có dấu thanh ở trên hay dưới!' },
  { id: 'tvc-hk1-4', prompt: 'Trong các tiếng sau, tiếng nào chứa vần "an"?', correctAnswer: 'bàn học', options: ['bàn học', 'con ong', 'quyển vở', 'bút chì'], hint: 'Tiếng "bàn" gồm b - an - huyền!' },
  { id: 'tvc-hk1-5', prompt: 'Trước các nguyên âm a, o, ô, u ta viết chữ "g" hay "gh"?', correctAnswer: 'g (gờ đơn)', options: ['g (gờ đơn)', 'gh (gờ kép)', 'k', 'ngh'], hint: 'g đơn đi với a, o, ô, u; gh kép chỉ đi với e, ê, i!' },
  { id: 'tvc-hk1-6', prompt: 'Tiếng "cá" ghép từ âm đầu "c", vần "a" và thanh nào?', correctAnswer: 'Thanh sắc', options: ['Thanh sắc', 'Thanh huyền', 'Thanh hỏi', 'Thanh nặng'], hint: 'c - a - ca sắc cá!' },
];

export const TV16_HK2_EXTRA: SimpleChallengeQuestion[] = [
  { id: 'tvc-hk2-1', prompt: 'Trong các từ sau, từ nào chỉ một mùa có thời tiết ấm áp, trăm hoa đua nở?', correctAnswer: 'Mùa xuân', options: ['Mùa xuân', 'Cái bàn', 'Quyển vở', 'Chiếc bút'], hint: 'Mùa đầu tiên trong năm có Tết và hoa nở rộ là mùa xuân!' },
  { id: 'tvc-hk2-2', prompt: 'Khi nhận được món quà từ ông bà, bé nên nói lời gì để thật lễ phép?', correctAnswer: 'Cháu cảm ơn ông bà ạ!', options: ['Cháu cảm ơn ông bà ạ!', 'Cháu không thích đâu!', 'Để đó cho cháu!', 'Không có gì ạ!'], hint: 'Khi nhận quà hay sự giúp đỡ, bé luôn nói lời cảm ơn lễ phép!' },
  { id: 'tvc-hk2-3', prompt: 'Từ nào dưới đây viết ĐÚNG chính tả?', correctAnswer: 'ngôi trường', options: ['ngôi trường', 'ngôi chường', 'ngôi trương', 'lôi trường'], hint: 'Ngôi trường viết bằng âm đầu tr và thanh huyền!' },
  { id: 'tvc-hk2-4', prompt: 'Đoạn văn ngắn kể về gia đình bé thường nhắc đến những ai?', correctAnswer: 'Ông bà, bố mẹ và anh chị em', options: ['Ông bà, bố mẹ và anh chị em', 'Các con cá dưới biển', 'Những chiếc ô tô ngoài đường', 'Các vì sao trên trời'], hint: 'Gia đình là những người thân yêu sống cùng mái ấm với bé!' },
];
