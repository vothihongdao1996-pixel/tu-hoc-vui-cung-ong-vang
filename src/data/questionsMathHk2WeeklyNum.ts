/**
 * Ngân hàng câu hỏi theo tuần Toán lớp 1 – Học kì II (Tuần 19 đến Tuần 35)
 * Nhóm 1 (Số có hai chữ số, So sánh, Sắp xếp, Chục & Đơn vị, Bảng số 1–100):
 * - math-2:  Tìm số còn thiếu (Tuần 19–35: 17 tuần × 6 câu = 102 câu duy nhất)
 * - math-5:  Điền dấu so sánh (Tuần 20–35: 16 tuần × 6 câu = 96 câu duy nhất; khóa Tuần 19)
 * - math-6:  Sắp xếp các số   (Tuần 21–35: 15 tuần × 6 câu = 90 câu duy nhất; khóa Tuần 19–20)
 * - math-13: Xây nhà số học   (Tuần 19–35: 16 tuần × 5 câu + Tuần 35 × 10 câu = 90 câu phủ đủ 10..99)
 * - math-14: Chuyến tàu 100   (Tuần 19–35: 17 tuần × 6 câu = 102 câu duy nhất)
 *
 * Bám sát bộ sách Kết nối tri thức với cuộc sống – Toán 1 Tập 2 (GDPT 2018).
 * Tuần 19 chỉ dùng số trong phạm vi 11–70; từ Tuần 20 mở rộng đến 100.
 */

import type {
  MissingNumberQuestion,
  SymbolCompareQuestion,
  OrderNumbersQuestion,
  TensUnitsQuestion,
} from './questionsAll';

export interface Train100Question {
  id: string;
  prompt: string;
  correctAnswer: number;
  options: number[];
  hint: string;
}

function makeUniqueIntOptions(
  correct: number,
  deltas: number[],
  minVal = 1,
  maxVal = 100
): number[] {
  const set = new Set<number>([correct]);
  for (const d of deltas) {
    const v = correct + d;
    if (v >= minVal && v <= maxVal && !set.has(v)) {
      set.add(v);
    }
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
// 1. MATH-2: TÌM SỐ CÒN THIẾU (Tuần 19–35, 6 câu/tuần = 102 câu duy nhất)
// ============================================================================
type SeqPattern = {
  nums: [number, number, number, number, number];
  missingIndex: number;
  rule: string;
  hint: string;
};

// Tuần 19: chỉ phạm vi 11..70 (Bài 21 Tiết 1–3)
// Tuần 20–35: phạm vi 11..100 (tăng 1, giảm 1, tròn chục, nhảy 2, nhảy 5)
const MATH2_HK2_PATTERNS_BY_WEEK: Record<number, SeqPattern[]> = {
  19: [
    { nums: [11, 12, 13, 14, 15], missingIndex: 2, rule: 'Đếm thêm 1 từ 11 đến 15', hint: 'Mỗi số đứng sau lớn hơn số đứng trước 1 đơn vị. Sau 12 là số nào?' },
    { nums: [16, 17, 18, 19, 20], missingIndex: 3, rule: 'Đếm thêm 1 từ 16 đến 20', hint: 'Bé đếm tiếp: 16, 17, 18 rồi đến số nào trước 20?' },
    { nums: [24, 25, 26, 27, 28], missingIndex: 1, rule: 'Đếm thêm 1 từ 24 đến 28', hint: 'Số liền sau của 24 và liền trước của 26 là số mấy?' },
    { nums: [33, 34, 35, 36, 37], missingIndex: 4, rule: 'Đếm thêm 1 từ 33 đến 37', hint: 'Sau số 36 thêm 1 đơn vị là số mấy nhé?' },
    { nums: [41, 42, 43, 44, 45], missingIndex: 2, rule: 'Đếm thêm 1 từ 41 đến 45', hint: 'Bé đếm đều thêm 1: 41, 42 rồi đến số mấy?' },
    { nums: [62, 63, 64, 65, 66], missingIndex: 3, rule: 'Đếm thêm 1 từ 62 đến 66', hint: 'Số liền sau của 64 là số nào nhé?' },
  ],
  20: [
    { nums: [71, 72, 73, 74, 75], missingIndex: 2, rule: 'Đếm thêm 1 từ 71 đến 75', hint: 'Bé đếm tiếp sau 72 là số nào nhé!' },
    { nums: [77, 78, 79, 80, 81], missingIndex: 3, rule: 'Đếm qua số tròn chục 80', hint: 'Sau số 79 thêm 1 đơn vị là số tròn chục mấy?' },
    { nums: [84, 85, 86, 87, 88], missingIndex: 1, rule: 'Đếm thêm 1 từ 84 đến 88', hint: 'Số đứng giữa 84 và 86 là số mấy?' },
    { nums: [91, 92, 93, 94, 95], missingIndex: 2, rule: 'Đếm thêm 1 từ 91 đến 95', hint: 'Bé đếm 91, 92 rồi đến số nào trước 94?' },
    { nums: [96, 97, 98, 99, 100], missingIndex: 4, rule: 'Đếm đến 100', hint: 'Số liền sau của 99 là số gồm 10 chục đó bé!' },
    { nums: [60, 70, 80, 90, 100], missingIndex: 2, rule: 'Dãy số tròn chục đến 100', hint: 'Mỗi bước tăng thêm 1 chục: 60, 70 rồi đến mấy chục?' },
  ],
  21: [
    { nums: [19, 20, 21, 22, 23], missingIndex: 1, rule: 'Đếm qua số tròn chục 20', hint: 'Sau 19 thêm 1 đơn vị là số tròn chục nào?' },
    { nums: [28, 29, 30, 31, 32], missingIndex: 2, rule: 'Đếm qua số tròn chục 30', hint: 'Số liền sau của 29 và liền trước của 31 là số mấy?' },
    { nums: [38, 39, 40, 41, 42], missingIndex: 2, rule: 'Đếm qua số tròn chục 40', hint: 'Sau 39 là số tròn chục mấy nhé?' },
    { nums: [55, 54, 53, 52, 51], missingIndex: 2, rule: 'Đếm lùi 1 từ 55 về 51', hint: 'Dãy số giảm dần 1 đơn vị: 55, 54 rồi đến số mấy?' },
    { nums: [68, 67, 66, 65, 64], missingIndex: 3, rule: 'Đếm lùi 1 từ 68 về 64', hint: 'Bớt đi 1 đơn vị từ 66 là số mấy?' },
    { nums: [20, 30, 40, 50, 60], missingIndex: 3, rule: 'Dãy số tròn chục tăng 10', hint: 'Thêm 1 chục sau 40 là số mấy nhé?' },
  ],
  22: [
    { nums: [47, 48, 49, 50, 51], missingIndex: 3, rule: 'Đếm qua số tròn chục 50', hint: 'Số liền sau của 49 là số tròn chục nào?' },
    { nums: [58, 59, 60, 61, 62], missingIndex: 2, rule: 'Đếm qua số tròn chục 60', hint: 'Sau 59 thêm 1 đơn vị là số nào?' },
    { nums: [68, 69, 70, 71, 72], missingIndex: 2, rule: 'Đếm qua số tròn chục 70', hint: 'Số đứng giữa 69 và 71 là số mấy?' },
    { nums: [82, 81, 80, 79, 78], missingIndex: 2, rule: 'Đếm lùi 1 qua 80', hint: 'Đếm lùi 1 đơn vị từ 81 xuống là số mấy?' },
    { nums: [94, 93, 92, 91, 90], missingIndex: 3, rule: 'Đếm lùi 1 về 90', hint: 'Bớt đi 1 đơn vị từ 92 là số mấy?' },
    { nums: [50, 60, 70, 80, 90], missingIndex: 1, rule: 'Dãy số tròn chục tăng 10', hint: 'Giữa 50 và 70 là số tròn chục nào?' },
  ],
  23: [
    { nums: [14, 15, 16, 17, 18], missingIndex: 3, rule: 'Đếm thêm 1 từ 14 đến 18', hint: 'Sau 16 thêm 1 đơn vị là số mấy?' },
    { nums: [31, 32, 33, 34, 35], missingIndex: 1, rule: 'Đếm thêm 1 từ 31 đến 35', hint: 'Giữa 31 và 33 là số nào?' },
    { nums: [43, 44, 45, 46, 47], missingIndex: 2, rule: 'Đếm thêm 1 từ 43 đến 47', hint: 'Bé đếm tiếp: 43, 44 rồi đến số mấy?' },
    { nums: [74, 73, 72, 71, 70], missingIndex: 2, rule: 'Đếm lùi 1 từ 74 về 70', hint: 'Đếm lùi 1 bước từ 73 là số nào?' },
    { nums: [22, 24, 26, 28, 30], missingIndex: 2, rule: 'Đếm thêm 2 từ 22 đến 30', hint: 'Mỗi bước tăng thêm 2 đơn vị: 24 cộng 2 bằng mấy?' },
    { nums: [40, 50, 60, 70, 80], missingIndex: 2, rule: 'Dãy số tròn chục tăng 10', hint: 'Thêm 1 chục sau 50 là số mấy?' },
  ],
  24: [
    { nums: [21, 22, 23, 24, 25], missingIndex: 3, rule: 'Đếm thêm 1 từ 21 đến 25', hint: 'Sau 23 thêm 1 đơn vị là số nào?' },
    { nums: [52, 53, 54, 55, 56], missingIndex: 1, rule: 'Đếm thêm 1 từ 52 đến 56', hint: 'Số liền sau 52 và liền trước 54 là số mấy?' },
    { nums: [63, 64, 65, 66, 67], missingIndex: 2, rule: 'Đếm thêm 1 từ 63 đến 67', hint: 'Giữa 64 và 66 là số mấy?' },
    { nums: [87, 86, 85, 84, 83], missingIndex: 2, rule: 'Đếm lùi 1 từ 87 về 83', hint: 'Đếm lùi 1 từ 86 xuống là số mấy?' },
    { nums: [32, 34, 36, 38, 40], missingIndex: 3, rule: 'Đếm thêm 2 từ 32 đến 40', hint: 'Mỗi bước tăng 2: 36 thêm 2 là mấy?' },
    { nums: [70, 60, 50, 40, 30], missingIndex: 2, rule: 'Đếm lùi 1 chục từ 70 về 30', hint: 'Mỗi bước bớt 1 chục: 60 bớt 1 chục còn mấy?' },
  ],
  25: [
    { nums: [25, 26, 27, 28, 29], missingIndex: 2, rule: 'Đếm thêm 1 từ 25 đến 29', hint: 'Số đứng giữa 26 và 28 là số mấy?' },
    { nums: [44, 45, 46, 47, 48], missingIndex: 3, rule: 'Đếm thêm 1 từ 44 đến 48', hint: 'Sau 46 là số mấy nhé?' },
    { nums: [66, 67, 68, 69, 70], missingIndex: 1, rule: 'Đếm thêm 1 từ 66 đến 70', hint: 'Số liền sau 66 là số mấy?' },
    { nums: [35, 34, 33, 32, 31], missingIndex: 2, rule: 'Đếm lùi 1 từ 35 về 31', hint: 'Đếm lùi 1 đơn vị từ 34 là số mấy?' },
    { nums: [15, 20, 25, 30, 35], missingIndex: 2, rule: 'Đếm thêm 5 từ 15 đến 35', hint: 'Mỗi bước tăng thêm 5: 20 cộng 5 bằng mấy?' },
    { nums: [90, 80, 70, 60, 50], missingIndex: 2, rule: 'Đếm lùi 1 chục từ 90 về 50', hint: '80 bớt đi 1 chục còn mấy chục?' },
  ],
  26: [
    { nums: [36, 37, 38, 39, 40], missingIndex: 2, rule: 'Đếm thêm 1 từ 36 đến 40', hint: 'Giữa 37 và 39 là số mấy?' },
    { nums: [56, 57, 58, 59, 60], missingIndex: 3, rule: 'Đếm thêm 1 từ 56 đến 60', hint: 'Số liền trước của 60 là số mấy?' },
    { nums: [75, 76, 77, 78, 79], missingIndex: 1, rule: 'Đếm thêm 1 từ 75 đến 79', hint: 'Sau 75 thêm 1 đơn vị là số mấy?' },
    { nums: [49, 48, 47, 46, 45], missingIndex: 2, rule: 'Đếm lùi 1 từ 49 về 45', hint: 'Đếm lùi 1 bước từ 48 là số nào?' },
    { nums: [42, 44, 46, 48, 50], missingIndex: 2, rule: 'Đếm thêm 2 từ 42 đến 50', hint: 'Mỗi bước tăng thêm 2: 44 thêm 2 bằng mấy?' },
    { nums: [25, 30, 35, 40, 45], missingIndex: 3, rule: 'Đếm thêm 5 từ 25 đến 45', hint: '35 thêm 5 đơn vị là số tròn chục nào?' },
  ],
  27: [
    { nums: [13, 14, 15, 16, 17], missingIndex: 2, rule: 'Đếm thêm 1 từ 13 đến 17', hint: 'Sau 14 thêm 1 đơn vị là số mấy?' },
    { nums: [51, 52, 53, 54, 55], missingIndex: 3, rule: 'Đếm thêm 1 từ 51 đến 55', hint: 'Giữa 53 và 55 là số nào?' },
    { nums: [81, 82, 83, 84, 85], missingIndex: 2, rule: 'Đếm thêm 1 từ 81 đến 85', hint: 'Bé đếm tiếp 81, 82 rồi đến số mấy?' },
    { nums: [63, 62, 61, 60, 59], missingIndex: 3, rule: 'Đếm lùi 1 qua 60', hint: 'Đếm lùi 1 từ 61 là số tròn chục nào?' },
    { nums: [52, 54, 56, 58, 60], missingIndex: 1, rule: 'Đếm thêm 2 từ 52 đến 60', hint: '52 thêm 2 đơn vị là số mấy?' },
    { nums: [100, 90, 80, 70, 60], missingIndex: 2, rule: 'Đếm lùi 1 chục từ 100', hint: '90 bớt 1 chục còn mấy?' },
  ],
  28: [
    { nums: [27, 28, 29, 30, 31], missingIndex: 1, rule: 'Đếm thêm 1 từ 27 đến 31', hint: 'Số liền sau 27 là số mấy?' },
    { nums: [61, 62, 63, 64, 65], missingIndex: 3, rule: 'Đếm thêm 1 từ 61 đến 65', hint: 'Sau 63 thêm 1 là số nào?' },
    { nums: [86, 87, 88, 89, 90], missingIndex: 2, rule: 'Đếm thêm 1 từ 86 đến 90', hint: 'Giữa 87 và 89 là số nào?' },
    { nums: [42, 41, 40, 39, 38], missingIndex: 2, rule: 'Đếm lùi 1 qua 40', hint: '41 bớt 1 đơn vị là số tròn chục mấy?' },
    { nums: [62, 64, 66, 68, 70], missingIndex: 2, rule: 'Đếm thêm 2 từ 62 đến 70', hint: '64 thêm 2 đơn vị là số mấy?' },
    { nums: [45, 50, 55, 60, 65], missingIndex: 2, rule: 'Đếm thêm 5 từ 45 đến 65', hint: '50 thêm 5 đơn vị là số nào?' },
  ],
  29: [
    { nums: [34, 35, 36, 37, 38], missingIndex: 2, rule: 'Đếm thêm 1 từ 34 đến 38', hint: 'Giữa 35 và 37 là số mấy?' },
    { nums: [72, 73, 74, 75, 76], missingIndex: 3, rule: 'Đếm thêm 1 từ 72 đến 76', hint: 'Sau 74 thêm 1 là số mấy?' },
    { nums: [88, 89, 90, 91, 92], missingIndex: 2, rule: 'Đếm qua số tròn chục 90', hint: 'Số liền sau của 89 là số tròn chục nào?' },
    { nums: [53, 52, 51, 50, 49], missingIndex: 3, rule: 'Đếm lùi 1 qua 50', hint: 'Đếm lùi 1 từ 51 là số tròn chục mấy?' },
    { nums: [72, 74, 76, 78, 80], missingIndex: 3, rule: 'Đếm thêm 2 từ 72 đến 80', hint: '76 cộng thêm 2 bằng mấy?' },
    { nums: [55, 60, 65, 70, 75], missingIndex: 1, rule: 'Đếm thêm 5 từ 55 đến 75', hint: '55 thêm 5 đơn vị thành số tròn chục nào?' },
  ],
  30: [
    { nums: [17, 18, 19, 20, 21], missingIndex: 2, rule: 'Đếm thêm 1 từ 17 đến 21', hint: 'Số liền trước của 20 là số nào?' },
    { nums: [45, 46, 47, 48, 49], missingIndex: 1, rule: 'Đếm thêm 1 từ 45 đến 49', hint: 'Giữa 45 và 47 là số mấy?' },
    { nums: [78, 79, 80, 81, 82], missingIndex: 2, rule: 'Đếm qua số tròn chục 80', hint: 'Sau 79 là số tròn chục nào?' },
    { nums: [71, 70, 69, 68, 67], missingIndex: 2, rule: 'Đếm lùi 1 qua 70', hint: 'Số liền trước của 70 là số mấy?' },
    { nums: [82, 84, 86, 88, 90], missingIndex: 2, rule: 'Đếm thêm 2 từ 82 đến 90', hint: '84 thêm 2 đơn vị bằng mấy?' },
    { nums: [65, 70, 75, 80, 85], missingIndex: 2, rule: 'Đếm thêm 5 từ 65 đến 85', hint: '70 cộng thêm 5 bằng mấy?' },
  ],
  31: [
    { nums: [22, 23, 24, 25, 26], missingIndex: 2, rule: 'Đếm thêm 1 từ 22 đến 26', hint: 'Giữa 23 và 25 là số mấy?' },
    { nums: [54, 55, 56, 57, 58], missingIndex: 3, rule: 'Đếm thêm 1 từ 54 đến 58', hint: 'Sau 56 thêm 1 đơn vị là số mấy?' },
    { nums: [92, 93, 94, 95, 96], missingIndex: 1, rule: 'Đếm thêm 1 từ 92 đến 96', hint: 'Sau 92 là số mấy nhé?' },
    { nums: [31, 30, 29, 28, 27], missingIndex: 2, rule: 'Đếm lùi 1 qua 30', hint: '30 bớt 1 đơn vị còn mấy?' },
    { nums: [21, 23, 25, 27, 29], missingIndex: 2, rule: 'Đếm thêm 2 dãy số lẻ', hint: 'Mỗi bước tăng 2: 23 thêm 2 bằng mấy?' },
    { nums: [75, 80, 85, 90, 95], missingIndex: 2, rule: 'Đếm thêm 5 từ 75 đến 95', hint: '80 cộng thêm 5 bằng mấy?' },
  ],
  32: [
    { nums: [29, 30, 31, 32, 33], missingIndex: 2, rule: 'Đếm thêm 1 qua 30', hint: 'Sau 30 thêm 1 đơn vị là số mấy?' },
    { nums: [64, 65, 66, 67, 68], missingIndex: 1, rule: 'Đếm thêm 1 từ 64 đến 68', hint: 'Số đứng giữa 64 và 66 là số nào?' },
    { nums: [83, 84, 85, 86, 87], missingIndex: 3, rule: 'Đếm thêm 1 từ 83 đến 87', hint: 'Sau 85 thêm 1 là số mấy?' },
    { nums: [91, 90, 89, 88, 87], missingIndex: 2, rule: 'Đếm lùi 1 qua 90', hint: '90 bớt đi 1 đơn vị là số mấy?' },
    { nums: [31, 33, 35, 37, 39], missingIndex: 2, rule: 'Đếm thêm 2 từ 31 đến 39', hint: '33 cộng thêm 2 bằng mấy?' },
    { nums: [80, 85, 90, 95, 100], missingIndex: 3, rule: 'Đếm thêm 5 đến 100', hint: '90 thêm 5 đơn vị là số mấy?' },
  ],
  33: [
    { nums: [39, 40, 41, 42, 43], missingIndex: 2, rule: 'Đếm thêm 1 qua 40', hint: 'Sau số tròn chục 40 là số mấy?' },
    { nums: [73, 74, 75, 76, 77], missingIndex: 2, rule: 'Đếm thêm 1 từ 73 đến 77', hint: 'Giữa 74 và 76 là số nào?' },
    { nums: [94, 95, 96, 97, 98], missingIndex: 3, rule: 'Đếm thêm 1 từ 94 đến 98', hint: 'Sau 96 thêm 1 đơn vị là số mấy?' },
    { nums: [62, 61, 60, 59, 58], missingIndex: 3, rule: 'Đếm lùi 1 qua 60', hint: '60 bớt 1 đơn vị còn mấy?' },
    { nums: [41, 43, 45, 47, 49], missingIndex: 1, rule: 'Đếm thêm 2 từ 41 đến 49', hint: '41 cộng thêm 2 bằng mấy?' },
    { nums: [80, 70, 60, 50, 40], missingIndex: 2, rule: 'Đếm lùi 1 chục từ 80 về 40', hint: '70 bớt 1 chục còn mấy?' },
  ],
  34: [
    { nums: [49, 50, 51, 52, 53], missingIndex: 2, rule: 'Đếm thêm 1 qua 50', hint: 'Sau số 50 thêm 1 là số mấy?' },
    { nums: [76, 77, 78, 79, 80], missingIndex: 3, rule: 'Đếm thêm 1 đến 80', hint: 'Số liền trước của 80 là số nào?' },
    { nums: [95, 96, 97, 98, 99], missingIndex: 2, rule: 'Đếm thêm 1 đến 99', hint: 'Giữa 96 và 98 là số nào?' },
    { nums: [100, 99, 98, 97, 96], missingIndex: 1, rule: 'Đếm lùi 1 từ 100', hint: 'Số liền trước của 100 là số nào?' },
    { nums: [51, 53, 55, 57, 59], missingIndex: 3, rule: 'Đếm thêm 2 từ 51 đến 59', hint: '55 thêm 2 đơn vị bằng mấy?' },
    { nums: [95, 90, 85, 80, 75], missingIndex: 2, rule: 'Đếm lùi 5 từ 95 về 75', hint: '90 bớt 5 đơn vị còn mấy?' },
  ],
  35: [
    { nums: [69, 70, 71, 72, 73], missingIndex: 1, rule: 'Đếm qua số tròn chục 70', hint: 'Sau 69 thêm 1 là số tròn chục mấy?' },
    { nums: [87, 88, 89, 90, 91], missingIndex: 3, rule: 'Đếm qua số tròn chục 90', hint: 'Giữa 89 và 91 là số mấy?' },
    { nums: [96, 97, 98, 99, 100], missingIndex: 3, rule: 'Đếm thêm 1 đến 100', hint: 'Số lớn nhất có hai chữ số đứng ngay trước 100 là số nào?' },
    { nums: [50, 49, 48, 47, 46], missingIndex: 2, rule: 'Đếm lùi 1 từ 50 về 46', hint: '49 bớt 1 đơn vị còn mấy?' },
    { nums: [90, 92, 94, 96, 98], missingIndex: 2, rule: 'Đếm thêm 2 đến 98', hint: '92 thêm 2 đơn vị là số mấy?' },
    { nums: [60, 55, 50, 45, 40], missingIndex: 2, rule: 'Đếm lùi 5 từ 60 về 40', hint: '55 bớt đi 5 đơn vị còn mấy?' },
  ],
};

export const MATH2_WEEKLY_HK2: (MissingNumberQuestion & { week: number; semester: 'hk2' })[] =
  Object.entries(MATH2_HK2_PATTERNS_BY_WEEK).flatMap(([wStr, list]) => {
    const week = Number(wStr);
    return list.map((item, idx) => {
      const correctAnswer = item.nums[item.missingIndex];
      const sequence: (number | null)[] = item.nums.map((n, i) => (i === item.missingIndex ? null : n));
      const displaySeq = sequence.map((x) => (x === null ? '?' : String(x))).join(', ');
      return {
        id: `m2-hk2-w${week}-${idx + 1}`,
        week,
        semester: 'hk2' as const,
        sequence,
        missingIndex: item.missingIndex,
        correctAnswer,
        options: makeUniqueIntOptions(correctAnswer, [-2, -1, 1, 2, 10, -10], 10, 100),
        prompt: `Tìm số còn thiếu trong dãy số: ${displaySeq}`,
        hint: item.hint,
        ruleDescription: item.rule,
      };
    });
  });

// ============================================================================
// 2. MATH-5: ĐIỀN DẤU SO SÁNH (Tuần 20–35, khóa Tuần 19; 6 câu/tuần = 96 câu)
// ============================================================================
// Mỗi tuần gồm 2 câu '>', 2 câu '<', 2 câu '=' với các cặp số không trùng lặp
const MATH5_HK2_PAIRS_BY_WEEK: Record<number, Array<[number, number]>> = {
  20: [[24, 19], [38, 32], [15, 21], [43, 47], [25, 25], [60, 60]],
  21: [[54, 45], [67, 61], [29, 34], [52, 58], [33, 33], [70, 70]],
  22: [[73, 37], [86, 82], [41, 49], [64, 72], [48, 48], [80, 80]],
  23: [[46, 39], [79, 71], [18, 26], [63, 68], [55, 55], [90, 90]],
  24: [[58, 49], [84, 78], [27, 36], [71, 75], [42, 42], [66, 66]],
  25: [[62, 26], [91, 87], [34, 43], [74, 81], [57, 57], [100, 100]],
  26: [[75, 57], [89, 83], [19, 31], [56, 65], [64, 64], [85, 85]],
  27: [[81, 18], [93, 88], [23, 32], [67, 76], [72, 72], [95, 95]],
  28: [[69, 64], [95, 59], [36, 63], [78, 84], [49, 49], [88, 88]],
  29: [[77, 72], [96, 69], [44, 53], [82, 91], [61, 61], [94, 94]],
  30: [[83, 38], [97, 92], [28, 41], [68, 86], [53, 53], [79, 79]],
  31: [[65, 56], [98, 89], [37, 52], [79, 87], [46, 46], [92, 92]],
  32: [[74, 47], [94, 91], [26, 38], [83, 92], [58, 58], [87, 87]],
  33: [[85, 58], [99, 94], [47, 61], [86, 95], [69, 69], [96, 96]],
  34: [[92, 29], [100, 98], [54, 71], [89, 97], [77, 77], [98, 98]],
  35: [[96, 89], [100, 95], [62, 81], [94, 100], [84, 84], [99, 99]],
};

export const MATH5_WEEKLY_HK2: (SymbolCompareQuestion & { week: number; semester: 'hk2' })[] =
  Object.entries(MATH5_HK2_PAIRS_BY_WEEK).flatMap(([wStr, pairs]) => {
    const week = Number(wStr);
    return pairs.map(([numA, numB], idx) => {
      const correctSymbol: '>' | '<' | '=' = numA > numB ? '>' : numA < numB ? '<' : '=';
      const tensA = Math.floor(numA / 10);
      const tensB = Math.floor(numB / 10);
      const hint =
        correctSymbol === '='
          ? `Hai số đều là ${numA}, hoàn toàn bằng nhau nên bé chọn dấu = nhé!`
          : tensA !== tensB
          ? `So sánh hàng chục trước: ${tensA} chục và ${tensB} chục, số có hàng chục lớn hơn thì lớn hơn!`
          : `Cùng có ${tensA} chục nên bé so sánh hàng đơn vị: ${numA % 10} và ${numB % 10} nhé!`;
      return {
        id: `m5-hk2-w${week}-${idx + 1}`,
        week,
        semester: 'hk2' as const,
        numA,
        numB,
        correctSymbol,
        prompt: `Điền dấu thích hợp (>, <, =) vào chỗ chấm: ${numA} ... ${numB}`,
        hint,
      };
    });
  });

// ============================================================================
// 3. MATH-6: SẮP XẾP CÁC SỐ (Tuần 21–35, khóa Tuần 19–20; 6 câu/tuần = 90 câu)
// ============================================================================
const MATH6_HK2_SETS_BY_WEEK: Record<number, Array<{ nums: [number, number, number, number]; order: 'asc' | 'desc' }>> = {
  21: [
    { nums: [34, 12, 48, 25], order: 'asc' },
    { nums: [51, 23, 64, 38], order: 'asc' },
    { nums: [42, 17, 56, 29], order: 'asc' },
    { nums: [28, 63, 19, 45], order: 'desc' },
    { nums: [31, 58, 24, 49], order: 'desc' },
    { nums: [16, 47, 35, 62], order: 'desc' },
  ],
  22: [
    { nums: [63, 21, 78, 45], order: 'asc' },
    { nums: [55, 14, 82, 39], order: 'asc' },
    { nums: [72, 33, 91, 58], order: 'asc' },
    { nums: [41, 86, 27, 69], order: 'desc' },
    { nums: [34, 79, 52, 95], order: 'desc' },
    { nums: [22, 68, 46, 84], order: 'desc' },
  ],
  23: [
    { nums: [45, 41, 49, 43], order: 'asc' },
    { nums: [76, 32, 88, 54], order: 'asc' },
    { nums: [61, 18, 74, 37], order: 'asc' },
    { nums: [53, 59, 51, 57], order: 'desc' },
    { nums: [29, 73, 44, 89], order: 'desc' },
    { nums: [38, 81, 15, 66], order: 'desc' },
  ],
  24: [
    { nums: [50, 20, 80, 40], order: 'asc' },
    { nums: [67, 24, 83, 48], order: 'asc' },
    { nums: [35, 31, 39, 33], order: 'asc' },
    { nums: [30, 90, 60, 70], order: 'desc' },
    { nums: [42, 87, 19, 64], order: 'desc' },
    { nums: [62, 68, 64, 66], order: 'desc' },
  ],
  25: [
    { nums: [52, 25, 74, 47], order: 'asc' },
    { nums: [81, 18, 63, 36], order: 'asc' },
    { nums: [71, 79, 73, 76], order: 'asc' },
    { nums: [34, 43, 29, 51], order: 'desc' },
    { nums: [46, 64, 28, 82], order: 'desc' },
    { nums: [84, 89, 81, 86], order: 'desc' },
  ],
  26: [
    { nums: [68, 22, 93, 49], order: 'asc' },
    { nums: [77, 34, 85, 51], order: 'asc' },
    { nums: [26, 21, 29, 24], order: 'asc' },
    { nums: [37, 83, 59, 96], order: 'desc' },
    { nums: [48, 75, 23, 91], order: 'desc' },
    { nums: [74, 78, 71, 75], order: 'desc' },
  ],
  27: [
    { nums: [59, 13, 87, 42], order: 'asc' },
    { nums: [94, 38, 65, 21], order: 'asc' },
    { nums: [44, 48, 42, 46], order: 'asc' },
    { nums: [25, 78, 41, 92], order: 'desc' },
    { nums: [33, 67, 89, 54], order: 'desc' },
    { nums: [93, 98, 91, 95], order: 'desc' },
  ],
  28: [
    { nums: [73, 28, 95, 56], order: 'asc' },
    { nums: [64, 19, 88, 43], order: 'asc' },
    { nums: [57, 52, 59, 55], order: 'asc' },
    { nums: [36, 84, 17, 61], order: 'desc' },
    { nums: [49, 97, 62, 75], order: 'desc' },
    { nums: [39, 32, 37, 34], order: 'desc' },
  ],
  29: [
    { nums: [82, 37, 94, 53], order: 'asc' },
    { nums: [69, 26, 91, 47], order: 'asc' },
    { nums: [65, 61, 69, 63], order: 'asc' },
    { nums: [28, 74, 52, 98], order: 'desc' },
    { nums: [43, 86, 31, 68], order: 'desc' },
    { nums: [88, 82, 85, 80], order: 'desc' },
  ],
  30: [
    { nums: [40, 10, 70, 90], order: 'asc' },
    { nums: [79, 35, 92, 58], order: 'asc' },
    { nums: [38, 83, 47, 74], order: 'asc' },
    { nums: [20, 100, 50, 80], order: 'desc' },
    { nums: [45, 89, 27, 63], order: 'desc' },
    { nums: [29, 92, 36, 63], order: 'desc' },
  ],
  31: [
    { nums: [56, 15, 84, 39], order: 'asc' },
    { nums: [87, 42, 96, 61], order: 'asc' },
    { nums: [19, 13, 17, 15], order: 'asc' },
    { nums: [32, 77, 48, 93], order: 'desc' },
    { nums: [54, 88, 26, 71], order: 'desc' },
    { nums: [49, 44, 47, 41], order: 'desc' },
  ],
  32: [
    { nums: [66, 27, 92, 44], order: 'asc' },
    { nums: [75, 31, 89, 53], order: 'asc' },
    { nums: [58, 53, 56, 51], order: 'asc' },
    { nums: [24, 69, 43, 85], order: 'desc' },
    { nums: [38, 94, 57, 72], order: 'desc' },
    { nums: [79, 72, 76, 74], order: 'desc' },
  ],
  33: [
    { nums: [71, 29, 97, 46], order: 'asc' },
    { nums: [83, 41, 95, 62], order: 'asc' },
    { nums: [87, 81, 89, 84], order: 'asc' },
    { nums: [35, 82, 58, 99], order: 'desc' },
    { nums: [47, 91, 64, 78], order: 'desc' },
    { nums: [96, 92, 99, 94], order: 'desc' },
  ],
  34: [
    { nums: [64, 23, 98, 51], order: 'asc' },
    { nums: [86, 39, 100, 72], order: 'asc' },
    { nums: [27, 72, 39, 93], order: 'asc' },
    { nums: [41, 87, 65, 100], order: 'desc' },
    { nums: [53, 96, 28, 79], order: 'desc' },
    { nums: [48, 84, 57, 75], order: 'desc' },
  ],
  35: [
    { nums: [78, 34, 100, 59], order: 'asc' },
    { nums: [69, 25, 94, 48], order: 'asc' },
    { nums: [93, 88, 99, 95], order: 'asc' },
    { nums: [46, 98, 73, 100], order: 'desc' },
    { nums: [37, 85, 61, 97], order: 'desc' },
    { nums: [67, 76, 89, 98], order: 'desc' },
  ],
};

export const MATH6_WEEKLY_HK2: (OrderNumbersQuestion & { week: number; semester: 'hk2' })[] =
  Object.entries(MATH6_HK2_SETS_BY_WEEK).flatMap(([wStr, sets]) => {
    const week = Number(wStr);
    return sets.map((item, idx) => {
      const correctOrder = [...item.nums].sort((a, b) => (item.order === 'asc' ? a - b : b - a));
      const orderText = item.order === 'asc' ? 'từ bé đến lớn' : 'từ lớn đến bé';
      return {
        id: `m6-hk2-w${week}-${idx + 1}`,
        week,
        semester: 'hk2' as const,
        numbers: [...item.nums],
        orderType: item.order,
        correctOrder,
        prompt: `Sắp xếp các số sau theo thứ tự ${orderText}: ${item.nums.join(', ')}`,
        hint:
          item.order === 'asc'
            ? 'Bé so sánh hàng chục trước để tìm số bé nhất đặt đầu tiên, rồi tăng dần đến số lớn nhất nhé!'
            : 'Bé so sánh hàng chục trước để tìm số lớn nhất đặt đầu tiên, rồi giảm dần đến số bé nhất nhé!',
      };
    });
  });

// ============================================================================
// 4. MATH-13: XÂY NHÀ SỐ HỌC – CHỤC & ĐƠN VỊ (Tuần 19–35, phủ đủ toàn bộ 90 số 10..99)
// ============================================================================
// Tuần 19 chỉ dùng số trong phạm vi 11..70; Tuần 20–34 mỗi tuần 5 số duy nhất; Tuần 35 có 10 số duy nhất -> tổng 90 số 10..99 không trùng lặp!
const MATH13_HK2_NUMBERS_BY_WEEK: Record<number, number[]> = {
  19: [12, 24, 35, 47, 63],
  20: [71, 78, 84, 92, 99],
  21: [11, 26, 43, 68, 85],
  22: [14, 32, 56, 74, 91],
  23: [15, 29, 48, 62, 87],
  24: [17, 36, 52, 75, 93],
  25: [18, 23, 41, 69, 82],
  26: [13, 38, 54, 79, 96],
  27: [16, 27, 45, 64, 88],
  28: [19, 34, 58, 72, 95],
  29: [21, 39, 51, 76, 94],
  30: [22, 37, 59, 73, 86],
  31: [25, 44, 61, 83, 97],
  32: [28, 46, 67, 81, 98],
  33: [31, 49, 65, 77, 89],
  34: [33, 42, 53, 55, 57],
  35: [10, 20, 30, 40, 50, 60, 66, 70, 80, 90],
};

function makeTensUnitsOptions(num: number): number[] {
  const tens = Math.floor(num / 10);
  const units = num % 10;
  const swapped = units > 0 && units !== tens ? units * 10 + tens : num + 10 <= 99 ? num + 10 : num - 10;
  const set = new Set<number>([num]);
  const candidates = [
    swapped,
    tens * 10,
    num + 1 <= 99 ? num + 1 : num - 1,
    num - 1 >= 10 ? num - 1 : num + 2,
    num + 10 <= 99 ? num + 10 : num - 10,
  ];
  for (const c of candidates) {
    if (c >= 10 && c <= 99 && !set.has(c)) set.add(c);
    if (set.size === 4) break;
  }
  return Array.from(set).sort((a, b) => a - b);
}

export const MATH13_WEEKLY_HK2: (TensUnitsQuestion & { week: number; semester: 'hk2' })[] =
  Object.entries(MATH13_HK2_NUMBERS_BY_WEEK).flatMap(([wStr, nums]) => {
    const week = Number(wStr);
    return nums.map((num, idx) => {
      const tens = Math.floor(num / 10);
      const units = num % 10;
      const prompt =
        idx % 2 === 0
          ? `Số gồm ${tens} chục và ${units} đơn vị được viết là số nào?`
          : `Ngôi nhà số học có ${tens} thanh chục và ${units} khối đơn vị. Đó là số mấy?`;
      return {
        id: `m13-hk2-w${week}-${idx + 1}`,
        week,
        semester: 'hk2' as const,
        tens,
        units,
        number: num,
        options: makeTensUnitsOptions(num),
        prompt,
        hint: `Viết chữ số hàng chục (${tens}) đứng trước và chữ số hàng đơn vị (${units}) đứng sau nhé!`,
      };
    });
  });

// ============================================================================
// 5. MATH-14: CHUYẾN TÀU SỐ ĐẾN 100 (Tuần 19–35, 6 câu/tuần = 102 câu duy nhất)
// ============================================================================
interface Train100Spec {
  prompt: string;
  correctAnswer: number;
  deltas: number[];
  hint: string;
}

const MATH14_HK2_SPECS_BY_WEEK: Record<number, Train100Spec[]> = {
  19: [
    { prompt: 'Số liền sau của số 14 là số nào?', correctAnswer: 15, deltas: [-1, 1, 2], hint: 'Thêm 1 đơn vị vào 14 là số mấy?' },
    { prompt: 'Số liền trước của số 20 là số nào?', correctAnswer: 19, deltas: [-2, -1, 2], hint: 'Đếm lùi 1 bước từ 20 là số mấy?' },
    { prompt: 'Số "ba mươi tư" viết bằng chữ số là số nào?', correctAnswer: 34, deltas: [9, -4, 1], hint: '3 chục và 4 đơn vị viết là 34.' },
    { prompt: 'Số gồm 4 chục và 8 đơn vị là số nào?', correctAnswer: 48, deltas: [-8, 2, 10], hint: 'Chữ số 4 ở hàng chục, chữ số 8 ở hàng đơn vị.' },
    { prompt: 'Số đứng ngay giữa số 56 và số 58 là số nào?', correctAnswer: 57, deltas: [-2, 2, 10], hint: 'Bé đếm: 56, ..., 58 nhé!' },
    { prompt: 'Số tròn chục gồm 6 chục và 0 đơn vị là số nào?', correctAnswer: 60, deltas: [-10, 6, 10], hint: '6 chục viết là 60.' },
  ],
  20: [
    { prompt: 'Số liền sau của số 74 là số nào?', correctAnswer: 75, deltas: [-1, 1, 10], hint: 'Thêm 1 đơn vị vào 74 là 75.' },
    { prompt: 'Số liền trước của số 80 là số nào?', correctAnswer: 79, deltas: [-2, 2, -9], hint: 'Đếm lùi 1 từ 80 là 79.' },
    { prompt: 'Số "tám mươi lăm" viết bằng chữ số là số nào?', correctAnswer: 85, deltas: [-27, -5, 5], hint: '8 chục và 5 đơn vị viết là 85.' },
    { prompt: 'Số liền sau của số 99 là số nào?', correctAnswer: 100, deltas: [-10, -2, -1], hint: '99 thêm 1 đơn vị thành 10 chục (100).' },
    { prompt: 'Số đứng giữa số 88 và số 90 là số nào?', correctAnswer: 89, deltas: [-2, 2, -10], hint: 'Bé đếm tiếp: 88, ..., 90.' },
    { prompt: 'Số gồm 9 chục và 3 đơn vị là số nào?', correctAnswer: 93, deltas: [-54, -3, 3], hint: 'Chữ số 9 đứng trước, chữ số 3 đứng sau.' },
  ],
  21: [
    { prompt: 'Trong bảng số từ 1 đến 100, số đứng ngay sau 29 là số nào?', correctAnswer: 30, deltas: [-2, 1, 10], hint: 'Sau 29 là số tròn chục 30.' },
    { prompt: 'Trong bảng số từ 1 đến 100, số đứng ngay trước 41 là số nào?', correctAnswer: 40, deltas: [-2, 2, 10], hint: 'Lùi 1 bước từ 41 là 40.' },
    { prompt: 'Số liền trước của số 50 là số nào?', correctAnswer: 49, deltas: [-2, 2, 10], hint: 'Bớt 1 đơn vị từ 50 được 49.' },
    { prompt: 'Số nào lớn hơn 65 đúng 1 đơn vị?', correctAnswer: 66, deltas: [-2, -1, 10], hint: 'Lấy 65 đếm thêm 1 đơn vị nhé!' },
    { prompt: 'Số nào bé hơn 72 đúng 1 đơn vị?', correctAnswer: 71, deltas: [-2, 2, 10], hint: 'Lấy 72 đếm lùi 1 đơn vị nhé!' },
    { prompt: 'Số lớn nhất có hai chữ số là số nào?', correctAnswer: 99, deltas: [-9, -1, 1], hint: 'Số đứng ngay trước 100 là số lớn nhất có 2 chữ số.' },
  ],
  22: [
    { prompt: 'Số bé nhất có hai chữ số là số nào?', correctAnswer: 10, deltas: [1, 2, 10], hint: 'Sau số 9 là số bé nhất có hai chữ số.' },
    { prompt: 'Chữ số hàng chục của số 67 là chữ số mấy?', correctAnswer: 6, deltas: [1, 2, -1], hint: 'Số 67 gồm 6 chục và 7 đơn vị.' },
    { prompt: 'Chữ số hàng đơn vị của số 84 là chữ số mấy?', correctAnswer: 4, deltas: [4, -1, 2], hint: 'Số 84 gồm 8 chục và 4 đơn vị.' },
    { prompt: 'Số liền sau của số 69 là số nào?', correctAnswer: 70, deltas: [-2, 1, -10], hint: '69 thêm 1 đơn vị thành 70.' },
    { prompt: 'Số tròn chục đứng ngay sau số 70 là số nào?', correctAnswer: 80, deltas: [-10, 10, -5], hint: '7 chục thêm 1 chục là 8 chục.' },
    { prompt: 'Số đứng ngay giữa 97 và 99 là số nào?', correctAnswer: 98, deltas: [-2, 2, -10], hint: 'Đếm tiếp 97, ..., 99 nhé!' },
  ],
  23: [
    { prompt: 'Số liền trước của số 30 là số nào?', correctAnswer: 29, deltas: [-2, 2, 10], hint: 'Đếm lùi 1 từ 30 là 29.' },
    { prompt: 'Số liền sau của số 49 là số nào?', correctAnswer: 50, deltas: [-2, 1, 10], hint: '49 thêm 1 đơn vị là 50.' },
    { prompt: 'Số "bảy mươi mốt" viết bằng chữ số là số nào?', correctAnswer: 71, deltas: [-54, 1, 10], hint: '7 chục và 1 đơn vị viết là 71.' },
    { prompt: 'Số tròn chục đứng ngay trước số 60 là số nào?', correctAnswer: 50, deltas: [-10, 20, 9], hint: '6 chục bớt 1 chục là 5 chục.' },
    { prompt: 'Chữ số hàng chục của số 92 là chữ số mấy?', correctAnswer: 9, deltas: [-7, -1, -2], hint: 'Số 92 gồm 9 chục và 2 đơn vị.' },
    { prompt: 'Số đứng giữa số 45 và số 47 là số nào?', correctAnswer: 46, deltas: [-2, 2, 10], hint: 'Đếm tiếp: 45, ..., 47.' },
  ],
  24: [
    { prompt: 'Số liền trước của số 70 là số nào?', correctAnswer: 69, deltas: [-2, 2, 10], hint: '70 bớt 1 đơn vị còn 69.' },
    { prompt: 'Số liền sau của số 79 là số nào?', correctAnswer: 80, deltas: [-2, 1, 10], hint: '79 thêm 1 đơn vị là 80.' },
    { prompt: 'Số "năm mươi lăm" viết là số nào?', correctAnswer: 55, deltas: [-5, 5, 10], hint: '5 chục và 5 đơn vị viết là 55.' },
    { prompt: 'Số tròn chục đứng ngay giữa 30 và 50 là số nào?', correctAnswer: 40, deltas: [-20, 20, 5], hint: 'Giữa 3 chục và 5 chục là 4 chục.' },
    { prompt: 'Chữ số hàng đơn vị của số 53 là chữ số mấy?', correctAnswer: 3, deltas: [2, -1, 1], hint: 'Số 53 gồm 5 chục và 3 đơn vị.' },
    { prompt: 'Số gồm 8 chục và 0 đơn vị là số nào?', correctAnswer: 80, deltas: [-10, 8, 10], hint: '8 chục viết là 80.' },
  ],
  25: [
    { prompt: 'Số liền trước của số 90 là số nào?', correctAnswer: 89, deltas: [-2, 2, -10], hint: '90 bớt 1 đơn vị là 89.' },
    { prompt: 'Số liền sau của số 89 là số nào?', correctAnswer: 90, deltas: [-2, 1, 10], hint: '89 thêm 1 đơn vị là 90.' },
    { prompt: 'Số "sáu mươi tư" viết là số nào?', correctAnswer: 64, deltas: [-18, -4, 4], hint: '6 chục và 4 đơn vị viết là 64.' },
    { prompt: 'Số tròn chục đứng ngay trước số 100 là số nào?', correctAnswer: 90, deltas: [-10, 9, -20], hint: '10 chục bớt 1 chục là 9 chục.' },
    { prompt: 'Số nào lớn hơn 39 đúng 1 đơn vị?', correctAnswer: 40, deltas: [-2, 1, 10], hint: '39 thêm 1 đơn vị là 40.' },
    { prompt: 'Số nào bé hơn 61 đúng 1 đơn vị?', correctAnswer: 60, deltas: [-1, 2, 10], hint: '61 bớt 1 đơn vị còn 60.' },
  ],
  26: [
    { prompt: 'Số liền sau của số 59 là số nào?', correctAnswer: 60, deltas: [-2, 1, 10], hint: '59 thêm 1 đơn vị là 60.' },
    { prompt: 'Số liền trước của số 40 là số nào?', correctAnswer: 39, deltas: [-2, 2, 10], hint: '40 bớt 1 đơn vị là 39.' },
    { prompt: 'Số "chín mươi mốt" viết là số nào?', correctAnswer: 91, deltas: [-72, -1, 8], hint: '9 chục và 1 đơn vị viết là 91.' },
    { prompt: 'Số tròn chục đứng giữa 60 và 80 là số nào?', correctAnswer: 70, deltas: [-20, 20, 5], hint: 'Giữa 6 chục và 8 chục là 7 chục.' },
    { prompt: 'Chữ số hàng chục của số 74 là chữ số mấy?', correctAnswer: 7, deltas: [-3, 1, -1], hint: 'Số 74 gồm 7 chục và 4 đơn vị.' },
    { prompt: 'Số đứng giữa 28 và 30 là số nào?', correctAnswer: 29, deltas: [-2, 2, 10], hint: 'Đếm tiếp 28, ..., 30.' },
  ],
  27: [
    { prompt: 'Số liền trước của số 100 là số nào?', correctAnswer: 99, deltas: [-9, -1, -2], hint: '100 bớt đi 1 đơn vị là 99.' },
    { prompt: 'Số liền sau của số 19 là số nào?', correctAnswer: 20, deltas: [-2, 1, 10], hint: '19 thêm 1 đơn vị là 20.' },
    { prompt: 'Số "bốn mươi lăm" viết là số nào?', correctAnswer: 45, deltas: [9, -5, 5], hint: '4 chục và 5 đơn vị viết là 45.' },
    { prompt: 'Số tròn chục lớn nhất nhỏ hơn 80 là số nào?', correctAnswer: 70, deltas: [-10, 10, 9], hint: 'Đứng ngay trước 8 chục là 7 chục.' },
    { prompt: 'Chữ số hàng đơn vị của số 76 là chữ số mấy?', correctAnswer: 6, deltas: [1, -1, 2], hint: 'Số 76 gồm 7 chục và 6 đơn vị.' },
    { prompt: 'Số nào lớn hơn 84 đúng 1 đơn vị?', correctAnswer: 85, deltas: [-2, 1, 10], hint: '84 thêm 1 là 85.' },
  ],
  28: [
    { prompt: 'Số liền trước của số 25 là số nào?', correctAnswer: 24, deltas: [-1, 2, 10], hint: '25 bớt 1 đơn vị còn 24.' },
    { prompt: 'Số liền sau của số 37 là số nào?', correctAnswer: 38, deltas: [-2, 1, 10], hint: '37 thêm 1 đơn vị là 38.' },
    { prompt: 'Số "hai mươi mốt" viết là số nào?', correctAnswer: 21, deltas: [-9, 1, 10], hint: '2 chục và 1 đơn vị viết là 21.' },
    { prompt: 'Số đứng ngay giữa số 70 và số 72 là số nào?', correctAnswer: 71, deltas: [-2, 2, 10], hint: 'Đếm tiếp 70, ..., 72.' },
    { prompt: 'Số tròn chục gồm 5 chục là số nào?', correctAnswer: 50, deltas: [-10, 5, 10], hint: '5 chục viết là 50.' },
    { prompt: 'Số gồm 6 chục và 6 đơn vị là số nào?', correctAnswer: 66, deltas: [-6, 4, 10], hint: 'Hai chữ số đều là 6.' },
  ],
  29: [
    { prompt: 'Số liền trước của số 85 là số nào?', correctAnswer: 84, deltas: [-1, 2, 10], hint: '85 bớt 1 là 84.' },
    { prompt: 'Số liền sau của số 63 là số nào?', correctAnswer: 64, deltas: [-2, 1, 10], hint: '63 thêm 1 là 64.' },
    { prompt: 'Số "tám mươi tám" viết là số nào?', correctAnswer: 88, deltas: [-8, 2, 10], hint: '8 chục và 8 đơn vị viết là 88.' },
    { prompt: 'Số tròn chục đứng ngay sau số 40 là số nào?', correctAnswer: 50, deltas: [-10, 10, 5], hint: '4 chục thêm 1 chục là 5 chục.' },
    { prompt: 'Chữ số hàng chục của số 49 là chữ số mấy?', correctAnswer: 4, deltas: [5, 1, -1], hint: 'Số 49 gồm 4 chục và 9 đơn vị.' },
    { prompt: 'Số nào bé hơn 55 đúng 1 đơn vị?', correctAnswer: 54, deltas: [-1, 2, 10], hint: '55 bớt 1 đơn vị còn 54.' },
  ],
  30: [
    { prompt: 'Số liền trước của số 51 là số nào?', correctAnswer: 50, deltas: [-1, 2, 10], hint: '51 bớt 1 là 50.' },
    { prompt: 'Số liền sau của số 90 là số nào?', correctAnswer: 91, deltas: [-2, 1, -10], hint: '90 thêm 1 là 91.' },
    { prompt: 'Số "ba mươi chín" viết là số nào?', correctAnswer: 39, deltas: [54, -9, 1], hint: '3 chục và 9 đơn vị viết là 39.' },
    { prompt: 'Số tròn chục bé nhất có hai chữ số là số nào?', correctAnswer: 10, deltas: [10, 20, 1], hint: '1 chục là số tròn chục bé nhất có hai chữ số.' },
    { prompt: 'Chữ số hàng đơn vị của số 97 là chữ số mấy?', correctAnswer: 7, deltas: [2, -1, 1], hint: 'Số 97 gồm 9 chục và 7 đơn vị.' },
    { prompt: 'Số đứng giữa số 61 và số 63 là số nào?', correctAnswer: 62, deltas: [-2, 2, 10], hint: 'Đếm tiếp 61, ..., 63.' },
  ],
  31: [
    { prompt: 'Số liền trước của số 76 là số nào?', correctAnswer: 75, deltas: [-1, 2, 10], hint: '76 bớt 1 là 75.' },
    { prompt: 'Số liền sau của số 44 là số nào?', correctAnswer: 45, deltas: [-2, 1, 10], hint: '44 thêm 1 là 45.' },
    { prompt: 'Số "sáu mươi bảy" viết là số nào?', correctAnswer: 67, deltas: [9, -7, 3], hint: '6 chục và 7 đơn vị viết là 67.' },
    { prompt: 'Số tròn chục đứng giữa 10 và 30 là số nào?', correctAnswer: 20, deltas: [10, 20, 5], hint: 'Giữa 1 chục và 3 chục là 2 chục.' },
    { prompt: 'Số gồm 7 chục và 7 đơn vị là số nào?', correctAnswer: 77, deltas: [-7, 3, 10], hint: '7 chục và 7 đơn vị viết là 77.' },
    { prompt: 'Số nào lớn hơn 94 đúng 1 đơn vị?', correctAnswer: 95, deltas: [-2, 1, -10], hint: '94 thêm 1 là 95.' },
  ],
  32: [
    { prompt: 'Số liền trước của số 64 là số nào?', correctAnswer: 63, deltas: [-1, 2, 10], hint: '64 bớt 1 là 63.' },
    { prompt: 'Số liền sau của số 82 là số nào?', correctAnswer: 83, deltas: [-2, 1, 10], hint: '82 thêm 1 là 83.' },
    { prompt: 'Số "năm mươi tư" viết là số nào?', correctAnswer: 54, deltas: [-9, -4, 6], hint: '5 chục và 4 đơn vị viết là 54.' },
    { prompt: 'Số tròn chục đứng ngay trước số 90 là số nào?', correctAnswer: 80, deltas: [-10, 10, 9], hint: '9 chục bớt 1 chục là 8 chục.' },
    { prompt: 'Chữ số hàng chục của số 38 là chữ số mấy?', correctAnswer: 3, deltas: [5, 1, -1], hint: 'Số 38 gồm 3 chục và 8 đơn vị.' },
    { prompt: 'Số đứng giữa 39 và 41 là số nào?', correctAnswer: 40, deltas: [-2, 2, 10], hint: 'Đếm tiếp 39, ..., 41.' },
  ],
  33: [
    { prompt: 'Số liền trước của số 92 là số nào?', correctAnswer: 91, deltas: [-1, 2, -10], hint: '92 bớt 1 là 91.' },
    { prompt: 'Số liền sau của số 77 là số nào?', correctAnswer: 78, deltas: [-2, 1, 10], hint: '77 thêm 1 là 78.' },
    { prompt: 'Số "bảy mươi chín" viết là số nào?', correctAnswer: 79, deltas: [18, -9, 1], hint: '7 chục và 9 đơn vị viết là 79.' },
    { prompt: 'Số gồm 10 chục viết là số nào?', correctAnswer: 100, deltas: [-10, -1, -90], hint: '10 chục bằng 100.' },
    { prompt: 'Chữ số hàng đơn vị của số 68 là chữ số mấy?', correctAnswer: 8, deltas: [-2, 1, -1], hint: 'Số 68 gồm 6 chục và 8 đơn vị.' },
    { prompt: 'Số nào bé hơn 81 đúng 1 đơn vị?', correctAnswer: 80, deltas: [-1, 2, 10], hint: '81 bớt 1 đơn vị là 80.' },
  ],
  34: [
    { prompt: 'Số liền trước của số 46 là số nào?', correctAnswer: 45, deltas: [-1, 2, 10], hint: '46 bớt 1 là 45.' },
    { prompt: 'Số liền sau của số 55 là số nào?', correctAnswer: 56, deltas: [-2, 1, 10], hint: '55 thêm 1 là 56.' },
    { prompt: 'Số "chín mươi sáu" viết là số nào?', correctAnswer: 96, deltas: [-27, -6, 3], hint: '9 chục và 6 đơn vị viết là 96.' },
    { prompt: 'Số tròn chục đứng giữa 70 và 90 là số nào?', correctAnswer: 80, deltas: [-20, 20, 5], hint: 'Giữa 7 chục và 9 chục là 8 chục.' },
    { prompt: 'Số gồm 4 chục và 4 đơn vị là số nào?', correctAnswer: 44, deltas: [-4, 6, 10], hint: '4 chục và 4 đơn vị viết là 44.' },
    { prompt: 'Số đứng giữa số 89 và số 91 là số nào?', correctAnswer: 90, deltas: [-2, 2, -10], hint: 'Đếm tiếp 89, ..., 91.' },
  ],
  35: [
    { prompt: 'Số liền trước của số 98 là số nào?', correctAnswer: 97, deltas: [-1, 2, -10], hint: '98 bớt 1 là 97.' },
    { prompt: 'Số liền sau của số 95 là số nào?', correctAnswer: 96, deltas: [-2, 1, -10], hint: '95 thêm 1 là 96.' },
    { prompt: 'Số "tám mươi tư" viết là số nào?', correctAnswer: 84, deltas: [-36, -4, 6], hint: '8 chục và 4 đơn vị viết là 84.' },
    { prompt: 'Số tròn chục đứng giữa 20 và 40 là số nào?', correctAnswer: 30, deltas: [-10, 20, 5], hint: 'Giữa 2 chục và 4 chục là 3 chục.' },
    { prompt: 'Số gồm 9 chục và 9 đơn vị là số nào?', correctAnswer: 99, deltas: [-9, -1, 1], hint: '9 chục và 9 đơn vị là số lớn nhất có hai chữ số.' },
    { prompt: 'Số nào lớn hơn 79 đúng 1 đơn vị?', correctAnswer: 80, deltas: [-2, 1, 10], hint: '79 thêm 1 đơn vị là 80.' },
  ],
};

export const MATH14_WEEKLY_HK2: (Train100Question & { week: number; semester: 'hk2' })[] =
  Object.entries(MATH14_HK2_SPECS_BY_WEEK).flatMap(([wStr, specs]) => {
    const week = Number(wStr);
    return specs.map((item, idx) => ({
      id: `m14-hk2-w${week}-${idx + 1}`,
      week,
      semester: 'hk2' as const,
      prompt: item.prompt,
      correctAnswer: item.correctAnswer,
      options: makeUniqueIntOptions(
        item.correctAnswer,
        item.deltas,
        item.correctAnswer < 10 ? 0 : 10,
        100
      ),
      hint: item.hint,
    }));
  });
