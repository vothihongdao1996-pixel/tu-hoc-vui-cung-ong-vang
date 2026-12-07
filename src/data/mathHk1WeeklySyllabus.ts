/**
 * Phân phối chương trình môn Toán lớp 1 – Học kì I (Tuần 1 đến Tuần 18)
 * Bộ sách: Kết nối tri thức với cuộc sống (GDPT 2018)
 * Đối chiếu chính xác từ tài liệu chính thức: Toan_TV_khoi_1_73287ee5.pdf (trang 24–29)
 */

export interface MathHk1WeekSyllabus {
  week: number;
  title: string;
  focusLabel: string;
  focusSummary: string;
  lessons: string[];
  knowledgeSummary: string;
  stemNote?: string;
}

const RAW_MATH_HK1_WEEKLY_SYLLABUS: Omit<MathHk1WeekSyllabus, 'focusSummary'>[] = [
  {
    week: 1,
    title: 'Tuần 1',
    focusLabel: 'Các số 0, 1, 2, 3, 4, 5',
    lessons: [
      'Tiết học đầu tiên',
      'Bài 1: Các số 0, 1, 2, 3, 4, 5 (Tiết 1, 2)',
    ],
    knowledgeSummary: 'Đếm, đọc, viết và nhận biết số lượng đồ vật trong phạm vi từ 0 đến 5.',
  },
  {
    week: 2,
    title: 'Tuần 2',
    focusLabel: 'Các số 6, 7, 8, 9, 10',
    lessons: [
      'Bài 1: Các số 0, 1, 2, 3, 4, 5 (Tiết 3)',
      'Bài 2: Các số 6, 7, 8, 9, 10 (Tiết 1, 2)',
    ],
    knowledgeSummary: 'Đếm, đọc, viết và nhận biết số lượng đồ vật trong phạm vi từ 0 đến 10.',
  },
  {
    week: 3,
    title: 'Tuần 3',
    focusLabel: 'Nhiều hơn, ít hơn, bằng nhau',
    lessons: [
      'Bài 2: Các số 6, 7, 8, 9, 10 (Tiết 3)',
      'Bài 3: Nhiều hơn, ít hơn, bằng nhau (Tiết 1, 2)',
    ],
    knowledgeSummary: 'Củng cố các số đến 10 và so sánh số lượng hai nhóm đồ vật bằng từ nhiều hơn, ít hơn, bằng nhau.',
  },
  {
    week: 4,
    title: 'Tuần 4',
    focusLabel: 'So sánh số (>, <, =)',
    lessons: [
      'Bài 4: So sánh số (Tiết 1, 2, 3)',
    ],
    knowledgeSummary: 'Sử dụng các dấu >, <, = để so sánh hai số và sắp xếp các số trong phạm vi 10.',
  },
  {
    week: 5,
    title: 'Tuần 5',
    focusLabel: 'Mấy và mấy (tách – gộp số)',
    lessons: [
      'Bài 4: So sánh số (Tiết 4)',
      'Bài 5: Mấy và mấy (Tiết 1, 2)',
    ],
    knowledgeSummary: 'Củng cố so sánh số và thực hành tách – gộp cấu tạo các số trong phạm vi 10.',
  },
  {
    week: 6,
    title: 'Tuần 6',
    focusLabel: 'Mấy và mấy · Luyện tập chung',
    lessons: [
      'Bài 5: Mấy và mấy (Tiết 3)',
      'Bài 6: Luyện tập chung (Tiết 1, 2)',
    ],
    knowledgeSummary: 'Thành thạo tách – gộp số, đếm, so sánh và sắp xếp các số từ 0 đến 10.',
  },
  {
    week: 7,
    title: 'Tuần 7',
    focusLabel: 'Hình vuông, tròn, tam giác, chữ nhật',
    lessons: [
      'Bài 6: Luyện tập chung (Tiết 3, 4)',
      'Bài 7: Hình vuông, hình tròn, hình tam giác, hình chữ nhật (Tiết 1)',
    ],
    knowledgeSummary: 'Ôn tập các số đến 10 và bắt đầu nhận biết 4 hình phẳng cơ bản qua đồ vật quen thuộc.',
    stemNote: 'Bài học STEM (tùy chọn): Dụng cụ gấp quần áo (thay thế Bài 7 & Bài 8).',
  },
  {
    week: 8,
    title: 'Tuần 8',
    focusLabel: 'Thực hành lắp ghép, xếp hình',
    lessons: [
      'Bài 7: Hình vuông, hình tròn, hình tam giác, hình chữ nhật (Tiết 2)',
      'Bài 8: Thực hành lắp ghép, xếp hình (Tiết 1, 2)',
    ],
    knowledgeSummary: 'Nhận biết đặc điểm 4 hình phẳng và thực hành lắp ghép, xếp hình phẳng tạo hình mới.',
    stemNote: 'Bài học STEM (tùy chọn): Dụng cụ gấp quần áo.',
  },
  {
    week: 9,
    title: 'Tuần 9',
    focusLabel: 'Phép cộng trong phạm vi 10',
    lessons: [
      'Bài 9: Luyện tập chung (1 tiết)',
      'Bài 10: Phép cộng trong phạm vi 10 (Tiết 1, 2)',
    ],
    knowledgeSummary: 'Làm quen ý nghĩa phép cộng (thêm vào, gộp lại) và thực hiện phép cộng trong phạm vi 10.',
  },
  {
    week: 10,
    title: 'Tuần 10',
    focusLabel: 'Phép cộng trong phạm vi 10 (tiếp)',
    lessons: [
      'Bài 10: Phép cộng trong phạm vi 10 (Tiết 3, 4, 5)',
    ],
    knowledgeSummary: 'Luyện tính cộng trong phạm vi 10, phép cộng với số 0 và nêu phép cộng từ tranh vẽ.',
  },
  {
    week: 11,
    title: 'Tuần 11',
    focusLabel: 'Phép trừ trong phạm vi 10',
    lessons: [
      'Bài 10: Phép cộng trong phạm vi 10 (Tiết 6)',
      'Bài 11: Phép trừ trong phạm vi 10 (Tiết 1, 2)',
    ],
    knowledgeSummary: 'Hoàn thành phép cộng phạm vi 10 và bắt đầu học ý nghĩa, cách tính phép trừ trong phạm vi 10.',
  },
  {
    week: 12,
    title: 'Tuần 12',
    focusLabel: 'Phép trừ trong phạm vi 10 (tiếp)',
    lessons: [
      'Bài 11: Phép trừ trong phạm vi 10 (Tiết 3, 4, 5)',
    ],
    knowledgeSummary: 'Luyện tính trừ trong phạm vi 10, phép trừ với 0, hai số bằng nhau trừ nhau và giải bài toán tranh.',
  },
  {
    week: 13,
    title: 'Tuần 13',
    focusLabel: 'Bảng cộng, bảng trừ phạm vi 10',
    lessons: [
      'Bài 11: Phép trừ trong phạm vi 10 (Tiết 6)',
      'Bài 12: Bảng cộng, bảng trừ trong phạm vi 10 (Tiết 1, 2)',
    ],
    knowledgeSummary: 'Hệ thống hóa bảng cộng, bảng trừ trong phạm vi 10 và nhận biết mối liên hệ giữa cộng và trừ.',
  },
  {
    week: 14,
    title: 'Tuần 14',
    focusLabel: 'Bảng cộng, trừ · Luyện tập chung',
    lessons: [
      'Bài 12: Bảng cộng, bảng trừ trong phạm vi 10 (Tiết 3)',
      'Bài 13: Luyện tập chung (Tiết 1, 2)',
    ],
    knowledgeSummary: 'Tính nhẩm thành thạo phép cộng, phép trừ trong phạm vi 10 và vận dụng vào tình huống thực tế.',
  },
  {
    week: 15,
    title: 'Tuần 15',
    focusLabel: 'Khối lập phương, khối hộp chữ nhật',
    lessons: [
      'Bài 13: Luyện tập chung (Tiết 3)',
      'Bài 14: Khối lập phương, khối hộp chữ nhật (Tiết 1, 2)',
    ],
    knowledgeSummary: 'Nhận biết khối lập phương, khối hộp chữ nhật qua đồ vật quen thuộc và phân biệt với hình phẳng.',
  },
  {
    week: 16,
    title: 'Tuần 16',
    focusLabel: 'Vị trí, định hướng không gian',
    lessons: [
      'Bài 15: Vị trí, định hướng trong không gian (Tiết 1, 2)',
      'Bài 16: Luyện tập chung (1 tiết)',
    ],
    knowledgeSummary: 'Xác định vị trí trên – dưới, phải – trái, trước – sau, ở giữa trong không gian.',
    stemNote: 'Bài học STEM (tùy chọn): Khung kể chuyện ngày đêm.',
  },
  {
    week: 17,
    title: 'Tuần 17',
    focusLabel: 'Ôn tập số và phép cộng, trừ PV 10',
    lessons: [
      'Bài 17: Ôn tập các số trong phạm vi 10 (Tiết 1, 2 gộp 1 tiết)',
      'Bài 18: Ôn tập phép cộng, phép trừ trong phạm vi 10 (Tiết 1, 2)',
    ],
    knowledgeSummary: 'Ôn tập tổng hợp đếm, so sánh, sắp xếp số và cộng, trừ thành thạo trong phạm vi 10.',
  },
  {
    week: 18,
    title: 'Tuần 18',
    focusLabel: 'Ôn tập hình học · Ôn tập cuối HK I',
    lessons: [
      'Bài 19: Ôn tập hình học (1 tiết)',
      'Bài 20: Ôn tập chung (1 tiết)',
      'Kiểm tra định kì cuối học kì I (1 tiết)',
    ],
    knowledgeSummary: 'Tổng ôn toàn bộ kiến thức Toán học kì I: số đến 10, phép cộng trừ phạm vi 10, hình phẳng, hình khối và vị trí.',
  },
];

export const MATH_HK1_WEEKLY_SYLLABUS: MathHk1WeekSyllabus[] = RAW_MATH_HK1_WEEKLY_SYLLABUS.map((item) => ({
  ...item,
  focusSummary: `${item.focusLabel} — ${item.knowledgeSummary}`,
}));

export const MATH_HK1_WEEKLY_SYLLABUS_MAP: Record<number, MathHk1WeekSyllabus> = Object.fromEntries(
  MATH_HK1_WEEKLY_SYLLABUS.map((item) => [item.week, item])
);

export function getMathHk1WeekSyllabus(week: number): MathHk1WeekSyllabus | undefined {
  return MATH_HK1_WEEKLY_SYLLABUS_MAP[week];
}
