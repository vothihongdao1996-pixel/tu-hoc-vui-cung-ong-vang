/**
 * Phân phối chương trình môn Toán lớp 1 – Học kì II (Tuần 19 đến Tuần 35)
 * Bộ sách: Kết nối tri thức với cuộc sống (Tập 2 – GDPT 2018)
 */

export interface MathHk2WeekSyllabus {
  week: number;
  title: string;
  focusLabel: string;
  focusSummary: string;
  lessons: string[];
  knowledgeSummary: string;
}

const RAW_MATH_HK2_WEEKLY_SYLLABUS: Omit<MathHk2WeekSyllabus, 'focusSummary'>[] = [
  {
    week: 19,
    title: 'Tuần 19',
    focusLabel: 'Số có hai chữ số (11 đến 70)',
    lessons: [
      'Bài 21: Số có hai chữ số (Tiết 1: Các số 11–20)',
      'Bài 21: Số có hai chữ số (Tiết 2: Các số 21–40)',
      'Bài 21: Số có hai chữ số (Tiết 3: Các số 41–70)',
    ],
    knowledgeSummary: 'Đếm, đọc, viết và nhận biết cấu tạo chục, đơn vị của các số có hai chữ số từ 11 đến 70.',
  },
  {
    week: 20,
    title: 'Tuần 20',
    focusLabel: 'Các số đến 100 · So sánh số có 2 chữ số',
    lessons: [
      'Bài 21: Số có hai chữ số (Tiết 4: Các số 71–99, số 100; Tiết 5: Luyện tập)',
      'Bài 22: So sánh số có hai chữ số (Tiết 1)',
    ],
    knowledgeSummary: 'Hoàn thành đọc, viết, cấu tạo các số đến 100 và bắt đầu so sánh hai số có hai chữ số bằng dấu >, <, =.',
  },
  {
    week: 21,
    title: 'Tuần 21',
    focusLabel: 'So sánh, sắp xếp số · Bảng số 1 đến 100',
    lessons: [
      'Bài 22: So sánh số có hai chữ số (Tiết 2, 3: Sắp xếp thứ tự số)',
      'Bài 23: Bảng các số từ 1 đến 100 (Tiết 1)',
    ],
    knowledgeSummary: 'So sánh, sắp xếp các số từ bé đến lớn, từ lớn đến bé và tìm số liền trước, liền sau trong bảng 1 đến 100.',
  },
  {
    week: 22,
    title: 'Tuần 22',
    focusLabel: 'Bảng số 1–100 · Luyện tập chung',
    lessons: [
      'Bài 23: Bảng các số từ 1 đến 100 (Tiết 2)',
      'Bài 24: Luyện tập chung (Tiết 1, 2)',
    ],
    knowledgeSummary: 'Củng cố cấu tạo chục – đơn vị, dãy số, bảng các số từ 1 đến 100, so sánh và sắp xếp số trong phạm vi 100.',
  },
  {
    week: 23,
    title: 'Tuần 23',
    focusLabel: 'Dài hơn, ngắn hơn · Đơn vị đo độ dài',
    lessons: [
      'Bài 25: Dài hơn, ngắn hơn (Tiết 1, 2)',
      'Bài 26: Đơn vị đo độ dài (Tiết 1: Gang tay, sải tay, bước chân)',
    ],
    knowledgeSummary: 'So sánh độ dài trực tiếp (dài hơn, ngắn hơn) và làm quen đo độ dài bằng đơn vị tự chọn, củng cố số đến 100.',
  },
  {
    week: 24,
    title: 'Tuần 24',
    focusLabel: 'Xăng-ti-mét (cm) · Thực hành đo độ dài',
    lessons: [
      'Bài 26: Đơn vị đo độ dài (Tiết 2: Xăng-ti-mét – cm)',
      'Bài 27: Thực hành ước lượng và đo độ dài (Tiết 1, 2)',
    ],
    knowledgeSummary: 'Nhận biết đơn vị xăng-ti-mét (cm), thực hành đặt thước đúng vạch 0 và đọc độ dài đồ vật theo cm.',
  },
  {
    week: 25,
    title: 'Tuần 25',
    focusLabel: 'Cộng số có 2 chữ số với số có 1 chữ số',
    lessons: [
      'Bài 28: Luyện tập chung (1 tiết: Đo độ dài cm)',
      'Bài 29: Phép cộng số có hai chữ số với số có một chữ số (Tiết 1, 2)',
    ],
    knowledgeSummary: 'Ôn đo độ dài cm và học phép cộng không nhớ giữa số có hai chữ số với số có một chữ số trong phạm vi 100.',
  },
  {
    week: 26,
    title: 'Tuần 26',
    focusLabel: 'Cộng số có 2 chữ số với số có 2 chữ số',
    lessons: [
      'Bài 29: Phép cộng số có hai chữ số với số có một chữ số (Tiết 3)',
      'Bài 30: Phép cộng số có hai chữ số với số có hai chữ số (Tiết 1, 2)',
    ],
    knowledgeSummary: 'Thực hiện thành thạo phép cộng không nhớ trong phạm vi 100 (cộng tròn chục và cộng hai số có 2 chữ số) và giải toán có lời văn.',
  },
  {
    week: 27,
    title: 'Tuần 27',
    focusLabel: 'Trừ số có 2 chữ số cho số có 1 chữ số',
    lessons: [
      'Bài 30: Phép cộng số có hai chữ số với số có hai chữ số (Tiết 3)',
      'Bài 31: Phép trừ số có hai chữ số cho số có một chữ số (Tiết 1, 2)',
    ],
    knowledgeSummary: 'Củng cố phép cộng PV 100 và học phép trừ không nhớ số có hai chữ số cho số có một chữ số.',
  },
  {
    week: 28,
    title: 'Tuần 28',
    focusLabel: 'Trừ số có 2 chữ số cho số có 2 chữ số',
    lessons: [
      'Bài 31: Phép trừ số có hai chữ số cho số có một chữ số (Tiết 3)',
      'Bài 32: Phép trừ số có hai chữ số cho số có hai chữ số (Tiết 1, 2)',
    ],
    knowledgeSummary: 'Thực hiện phép trừ không nhớ số có hai chữ số cho số có hai chữ số trong phạm vi 100 và giải bài toán thực tế.',
  },
  {
    week: 29,
    title: 'Tuần 29',
    focusLabel: 'Luyện tập chung phép cộng, trừ PV 100',
    lessons: [
      'Bài 32: Phép trừ số có hai chữ số cho số có hai chữ số (Tiết 3)',
      'Bài 33: Luyện tập chung (Tiết 1, 2)',
    ],
    knowledgeSummary: 'Vận dụng thành thạo phép cộng, phép trừ không nhớ trong phạm vi 100 vào bài toán tranh, mua sắm, chia sẻ và đo độ dài.',
  },
  {
    week: 30,
    title: 'Tuần 30',
    focusLabel: 'Xem giờ đúng · Các ngày trong tuần',
    lessons: [
      'Bài 34: Xem giờ đúng trên đồng hồ (Tiết 1, 2)',
      'Bài 35: Các ngày trong tuần (Tiết 1)',
    ],
    knowledgeSummary: 'Nhận biết kim ngắn, kim dài, đọc giờ đúng trên đồng hồ gắn sinh hoạt hằng ngày và làm quen 7 ngày trong tuần.',
  },
  {
    week: 31,
    title: 'Tuần 31',
    focusLabel: 'Các ngày trong tuần · Xem lịch và giờ',
    lessons: [
      'Bài 35: Các ngày trong tuần (Tiết 2: Hôm qua, hôm nay, ngày mai)',
      'Bài 36: Thực hành xem lịch và giờ (Tiết 1, 2)',
    ],
    knowledgeSummary: 'Đọc lịch tuần, xác định hôm qua – hôm nay – ngày mai và phối hợp xem giờ đúng trong lịch sinh hoạt tuần của bé.',
  },
  {
    week: 32,
    title: 'Tuần 32',
    focusLabel: 'Luyện tập giờ, lịch · Ôn tập PV 10',
    lessons: [
      'Bài 37: Luyện tập chung (1 tiết: Giờ đúng và lịch tuần)',
      'Bài 38: Ôn tập các số và phép tính trong phạm vi 10 (Tiết 1, 2)',
    ],
    knowledgeSummary: 'Củng cố xem giờ đúng, lịch tuần và ôn tập vững chắc nền tảng số, phép tính đã học.',
  },
  {
    week: 33,
    title: 'Tuần 33',
    focusLabel: 'Ôn tập số và phép tính trong phạm vi 100',
    lessons: [
      'Bài 39: Ôn tập các số và phép tính trong phạm vi 100 (Tiết 1, 2, 3)',
    ],
    knowledgeSummary: 'Tổng ôn cấu tạo chục – đơn vị, so sánh, sắp xếp và cộng trừ không nhớ trong phạm vi 100.',
  },
  {
    week: 34,
    title: 'Tuần 34',
    focusLabel: 'Ôn tập hình học và đo lường (Bài 40)',
    lessons: [
      'Bài 40: Ôn tập hình học và đo lường (Tiết 1, 2)',
      'Bài 41: Ôn tập chung (Tiết 1)',
    ],
    knowledgeSummary: 'Ôn tập nhận diện hình phẳng, khối lập phương, khối hộp chữ nhật, đo độ dài cm, xem giờ đúng và lịch tuần.',
  },
  {
    week: 35,
    title: 'Tuần 35',
    focusLabel: 'Ôn tập chung · Ôn tập cuối năm học',
    lessons: [
      'Bài 41: Ôn tập chung (Tiết 2)',
      'Bài 42: Ôn tập cuối năm – Kiểm tra định kì cuối học kì II (Tiết 1, 2)',
    ],
    knowledgeSummary: 'Tổng ôn toàn diện kiến thức Toán lớp 1 Học kì II: số đến 100, cộng trừ không nhớ, đo cm, đồng hồ, lịch tuần và hình học.',
  },
];

export const MATH_HK2_WEEKLY_SYLLABUS: MathHk2WeekSyllabus[] = RAW_MATH_HK2_WEEKLY_SYLLABUS.map((item) => ({
  ...item,
  focusSummary: `${item.focusLabel} — ${item.knowledgeSummary}`,
}));

export const MATH_HK2_WEEKLY_SYLLABUS_MAP: Record<number, MathHk2WeekSyllabus> = Object.fromEntries(
  MATH_HK2_WEEKLY_SYLLABUS.map((item) => [item.week, item])
);

export function getMathHk2WeekSyllabus(week: number): MathHk2WeekSyllabus | undefined {
  return MATH_HK2_WEEKLY_SYLLABUS_MAP[week];
}
