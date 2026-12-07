/**
 * Ngân hàng câu hỏi theo tuần Toán lớp 1 – Học kì II (Tuần 19 đến Tuần 35)
 * Nhóm 3 (Đo độ dài cm, Đồng hồ, Lịch tuần, Siêu thị, Chia sẻ, Hình học ôn tập Bài 40):
 * - math-16: Thước đo tài ba   (Tuần 24–35: 12 tuần × 6 câu = 72 câu duy nhất; khóa Tuần 19–23)
 * - math-17: Đồng hồ kỳ diệu   (Tuần 30–35:  6 tuần × 6 câu = 36 câu duy nhất; khóa Tuần 19–29)
 * - math-18: Lịch của bé       (Tuần 30–35:  6 tuần × 6 câu = 36 câu duy nhất; khóa Tuần 19–29)
 * - math-20: Siêu thị Ong Vàng (Tuần 25–35: 11 tuần × 6 câu = 66 câu duy nhất; khóa Tuần 19–24)
 * - math-21: Một ngày của bé   (Tuần 30–35:  6 tuần × 6 câu = 36 câu duy nhất; khóa Tuần 19–29)
 * - math-22: Bé chia sẻ cùng bạn (Tuần 25–35: 11 tuần × 6 câu = 66 câu duy nhất; khóa Tuần 19–24)
 * - math-23: Bé tập đo độ dài  (Tuần 24–35: 12 tuần × 6 câu = 72 câu duy nhất; khóa Tuần 19–23)
 * - math-24: Thám tử hình học  (Tuần 34–35:  2 tuần × 10 câu = 20 câu duy nhất; khóa Tuần 19–33)
 * - math-25: Lịch tuần của bé  (Tuần 31–35:  5 tuần × 6 câu = 30 câu duy nhất; khóa Tuần 19–30)
 *
 * Bám sát bộ sách Kết nối tri thức với cuộc sống – Toán 1 Tập 2 (GDPT 2018).
 */

import type {
  MeasurementQuestion,
  ClockQuestion,
  CalendarQuestion,
} from './questionsAll';
import type { RichMarketQuestion } from './questionsMath20Market';
import type {
  DailyClockQuestion,
  SharingStoryQuestion,
  AppliedMeasureQuestion,
  GeometryDetectiveQuestion,
  WeeklyCalendarQuestion,
  RulerObjectKind,
  GeoVisualKey,
  WeekdayName,
  WeeklyScheduleActivity,
} from './questionsMathApplied5';

function makeIntOpts4(correct: number, deltas: number[], minVal = 1, maxVal = 100): [number, number, number, number] {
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
  const sorted = Array.from(set).sort((a, b) => a - b);
  return [sorted[0], sorted[1], sorted[2], sorted[3]];
}

// ============================================================================
// 1. MATH-16: THƯỚC ĐO TÀI BA (Tuần 24–35, khóa Tuần 19–23; 6 câu/tuần = 72 câu)
// ============================================================================
const MATH16_ITEMS: Array<{ emoji: string; name: string; lengths: [number, number, number, number, number, number] }> = [
  { emoji: '✏️', name: 'Chiếc bút chì xanh', lengths: [6, 7, 8, 9, 10, 11] },
  { emoji: '🖍️', name: 'Cây bút sáp đỏ', lengths: [5, 6, 7, 8, 9, 10] },
  { emoji: '🧽', name: 'Cục tẩy trắng', lengths: [2, 3, 4, 5, 6, 7] },
  { emoji: '📎', name: 'Chiếc kẹp giấy bạc', lengths: [2, 3, 4, 5, 6, 8] },
  { emoji: '🪥', name: 'Chiếc bàn chải nhỏ', lengths: [9, 10, 11, 12, 13, 14] },
  { emoji: '🥄', name: 'Chiếc thìa ăn cơm', lengths: [8, 9, 10, 11, 12, 13] },
  { emoji: '🖌️', name: 'Chiếc cọ vẽ tranh', lengths: [7, 8, 9, 10, 12, 14] },
  { emoji: '🌿', name: 'Chiếc lá xanh tươi', lengths: [4, 5, 6, 7, 8, 9] },
  { emoji: '🎀', name: 'Đoạn dây ruy-băng hồng', lengths: [5, 7, 9, 11, 13, 15] },
  { emoji: '🔑', name: 'Chiếc chìa khóa vàng', lengths: [3, 4, 5, 6, 7, 8] },
  { emoji: '🍫', name: 'Thanh kẹo sô-cô-la', lengths: [6, 8, 10, 11, 12, 14] },
  { emoji: '🪮', name: 'Chiếc lược chải tóc', lengths: [7, 9, 10, 11, 13, 15] },
];

// Phân bổ 12 tuần (Tuần 24..35): mỗi tuần 6 đồ vật khác nhau và không trùng (name, lengthCm)
export const MATH16_WEEKLY_HK2: (MeasurementQuestion & { week: number; semester: 'hk2' })[] = (() => {
  const out: (MeasurementQuestion & { week: number; semester: 'hk2' })[] = [];
  for (let wIdx = 0; wIdx < 12; wIdx++) {
    const week = 24 + wIdx;
    const isSecondHalf = wIdx >= 6;
    const lenSlot = wIdx % 6;
    const startItem = isSecondHalf ? 6 : 0;
    for (let j = 0; j < 6; j++) {
      const item = MATH16_ITEMS[(startItem + j) % 12];
      const lengthCm = item.lengths[(lenSlot + j) % 6];
      const opts = makeIntOpts4(lengthCm, [-2, -1, 1, 2], 1, 16);
      out.push({
        id: `m16-hk2-w${week}-${j + 1}`,
        week,
        semester: 'hk2',
        itemEmoji: item.emoji,
        itemName: item.name,
        lengthCm,
        options: opts,
        prompt: `Quan sát thước kẻ ở tuần ${week}: ${item.name} dài bao nhiêu xăng-ti-mét (cm)?`,
        hint: 'Đầu bên trái đồ vật đặt sát vạch số 0, bé đọc đúng vạch số ở đầu bên phải nhé!',
      });
    }
  }
  return out;
})();

// ============================================================================
// 2. MATH-17: ĐỒNG HỒ KỲ DIỆU (Tuần 30–35, khóa Tuần 19–29; 6 câu/tuần = 36 câu)
// ============================================================================
interface ClockSpec {
  hour: number;
  prompt: string;
}

const MATH17_HK2_SPECS_BY_WEEK: Record<number, ClockSpec[]> = {
  30: [
    { hour: 6, prompt: 'Buổi sáng bé thức dậy đánh răng. Nhìn mặt đồng hồ, lúc đó là mấy giờ?' },
    { hour: 7, prompt: 'Bé đến trường chào cô giáo buổi sáng. Đồng hồ đang chỉ mấy giờ?' },
    { hour: 8, prompt: 'Lớp 1 bắt đầu giờ học Toán. Quan sát kim ngắn và kim dài, lúc này là mấy giờ?' },
    { hour: 9, prompt: 'Tiếng trống ra chơi vang lên buổi sáng. Đồng hồ chỉ mấy giờ?' },
    { hour: 11, prompt: 'Các bạn rửa tay chuẩn bị ăn cơm trưa. Đồng hồ chỉ mấy giờ?' },
    { hour: 12, prompt: 'Cả hai kim ngắn và kim dài cùng chỉ thẳng số 12. Đồng hồ đang chỉ mấy giờ?' },
  ],
  31: [
    { hour: 1, prompt: 'Buổi chiều bé thức dậy sau giấc ngủ trưa. Nhìn đồng hồ, đó là mấy giờ?' },
    { hour: 2, prompt: 'Bé bắt đầu tiết học Mỹ thuật buổi chiều. Đồng hồ chỉ mấy giờ?' },
    { hour: 3, prompt: 'Lớp 1 tập hát trong tiết Âm nhạc chiều. Đồng hồ đang chỉ mấy giờ?' },
    { hour: 4, prompt: 'Bố đón bé tan học về nhà buổi chiều. Đồng hồ chỉ mấy giờ?' },
    { hour: 5, prompt: 'Bé tưới hoa giúp bà ngoài sân buổi chiều. Đồng hồ đang chỉ mấy giờ?' },
    { hour: 10, prompt: 'Bé học tiết Tiếng Việt buổi sáng. Nhìn đồng hồ cho biết mấy giờ?' },
  ],
  32: [
    { hour: 6, prompt: 'Cả nhà quây quần ăn cơm tối vui vẻ. Đồng hồ treo tường chỉ mấy giờ?' },
    { hour: 7, prompt: 'Buổi tối bé ngồi vào bàn ôn bài Toán. Đồng hồ chỉ mấy giờ?' },
    { hour: 8, prompt: 'Bé đọc truyện cổ tích cùng mẹ buổi tối. Đồng hồ đang chỉ mấy giờ?' },
    { hour: 9, prompt: 'Bé lên giường đi ngủ đúng giờ buổi tối. Nhìn đồng hồ, lúc đó là mấy giờ?' },
    { hour: 10, prompt: 'Chủ nhật bé đi thăm ông bà buổi sáng. Đồng hồ trên tường chỉ mấy giờ?' },
    { hour: 11, prompt: 'Mẹ nấu xong bữa cơm trưa thơm ngon. Đồng hồ chỉ mấy giờ?' },
  ],
  33: [
    { hour: 1, prompt: 'Chú Ong Vàng bắt đầu đi lấy mật buổi chiều. Đồng hồ chỉ mấy giờ?' },
    { hour: 2, prompt: 'Bé tập vẽ chú mèo con buổi chiều. Đồng hồ đang chỉ mấy giờ?' },
    { hour: 3, prompt: 'Các bạn đọc sách ở thư viện trường buổi chiều. Đồng hồ chỉ mấy giờ?' },
    { hour: 4, prompt: 'Bé chơi đá bóng cùng bạn ở sân cỏ. Đồng hồ đang chỉ mấy giờ?' },
    { hour: 7, prompt: 'Sáng Thứ Bảy bé đi công viên tập thể dục. Đồng hồ chỉ mấy giờ?' },
    { hour: 12, prompt: 'Giờ nghỉ trưa đã đến, mặt trời lên cao. Đồng hồ đang chỉ mấy giờ?' },
  ],
  34: [
    { hour: 5, prompt: 'Chiều muộn bé giúp mẹ nhặt rau nấu cơm. Đồng hồ chỉ mấy giờ?' },
    { hour: 6, prompt: 'Sáng sớm mặt trời mọc rực rỡ, gà trống gáy vang. Đồng hồ chỉ mấy giờ?' },
    { hour: 8, prompt: 'Sáng Chủ nhật cả nhà cùng đi siêu thị. Đồng hồ đang chỉ mấy giờ?' },
    { hour: 9, prompt: 'Bé tham gia trò chơi đố vui hình học ở lớp. Đồng hồ chỉ mấy giờ?' },
    { hour: 10, prompt: 'Các bạn xếp hàng ra sân tập thể dục đồng diễn. Đồng hồ chỉ mấy giờ?' },
    { hour: 2, prompt: 'Chiều Thứ Bảy bé đi học bơi cùng anh trai. Đồng hồ đang chỉ mấy giờ?' },
  ],
  35: [
    { hour: 7, prompt: 'Sáng lễ tổng kết năm học, bé mặc đồng phục thật đẹp đến trường. Đồng hồ chỉ mấy giờ?' },
    { hour: 8, prompt: 'Lễ khai mạc ngày hội tổng kết năm học bắt đầu. Đồng hồ đang chỉ mấy giờ?' },
    { hour: 9, prompt: 'Cô giáo trao phần thưởng cho các bạn chăm ngoan. Đồng hồ chỉ mấy giờ?' },
    { hour: 11, prompt: 'Kết thúc buổi lễ, bố mẹ đón bé về nhà ăn liên hoan. Đồng hồ chỉ mấy giờ?' },
    { hour: 4, prompt: 'Chiều bé thả diều cùng bạn trên bãi cỏ rộng. Đồng hồ đang chỉ mấy giờ?' },
    { hour: 8, prompt: 'Tối bé khoe phiếu bé ngoan với ông bà. Nhìn đồng hồ lúc này là mấy giờ?' },
  ],
};

function makeClockHourOptions(hour: number): string[] {
  const hrs = makeIntOpts4(hour, [-1, 1, 2, -2], 1, 12);
  return hrs.map((h) => `${h} giờ đúng`);
}

export const MATH17_WEEKLY_HK2: (ClockQuestion & { week: number; semester: 'hk2' })[] =
  Object.entries(MATH17_HK2_SPECS_BY_WEEK).flatMap(([wStr, specs]) => {
    const week = Number(wStr);
    return specs.map((item, idx) => ({
      id: `m17-hk2-w${week}-${idx + 1}`,
      week,
      semester: 'hk2' as const,
      hour: item.hour,
      correctAnswer: `${item.hour} giờ đúng`,
      options: makeClockHourOptions(item.hour),
      prompt: item.prompt,
      hint: 'Kim dài chỉ số 12 là giờ đúng, kim ngắn chỉ số nào thì đồng hồ chỉ bấy nhiêu giờ nhé!',
    }));
  });

// ============================================================================
// 3. MATH-18: LỊCH CỦA BÉ (Tuần 30–35, khóa Tuần 19–29; 6 câu/tuần = 36 câu)
// ============================================================================
interface CalSpec {
  prompt: string;
  correctAnswer: string;
  options: [string, string, string, string];
  hint: string;
}

const MATH18_HK2_SPECS_BY_WEEK: Record<number, CalSpec[]> = {
  30: [
    { prompt: 'Ngày đầu tiên đi học trong tuần là thứ mấy?', correctAnswer: 'Thứ Hai', options: ['Thứ Hai', 'Thứ Ba', 'Thứ Sáu', 'Chủ Nhật'], hint: 'Mỗi tuần mới bé đi học bắt đầu từ Thứ Hai.' },
    { prompt: 'Ngày đứng liền sau Thứ Hai là thứ mấy?', correctAnswer: 'Thứ Ba', options: ['Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Chủ Nhật'], hint: 'Đọc nối tiếp: Thứ Hai rồi đến Thứ Ba.' },
    { prompt: 'Ngày đứng liền sau Thứ Tư là thứ mấy?', correctAnswer: 'Thứ Năm', options: ['Thứ Ba', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'], hint: 'Sau Thứ Tư là Thứ Năm nhé!' },
    { prompt: 'Ngày cuối cùng của một tuần lễ là ngày nào?', correctAnswer: 'Chủ Nhật', options: ['Thứ Sáu', 'Thứ Bảy', 'Chủ Nhật', 'Thứ Hai'], hint: 'Đếm từ Thứ Hai đến hết tuần là Chủ Nhật.' },
    { prompt: 'Một tuần lễ có tất cả bao nhiêu ngày?', correctAnswer: '7 ngày', options: ['5 ngày', '6 ngày', '7 ngày', '8 ngày'], hint: 'Từ Thứ Hai đến Chủ Nhật gồm 7 ngày.' },
    { prompt: 'Hai ngày nghỉ cuối tuần của học sinh lớp 1 là hai ngày nào?', correctAnswer: 'Thứ Bảy và Chủ Nhật', options: ['Thứ Hai và Thứ Ba', 'Thứ Năm và Thứ Sáu', 'Thứ Bảy và Chủ Nhật', 'Chủ Nhật và Thứ Hai'], hint: 'Cuối tuần bé được nghỉ học Thứ Bảy và Chủ Nhật.' },
  ],
  31: [
    { prompt: 'Hôm nay là Thứ Ba. Hỏi ngày mai là thứ mấy?', correctAnswer: 'Thứ Tư', options: ['Thứ Hai', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu'], hint: 'Ngày mai là ngày đứng liền sau hôm nay.' },
    { prompt: 'Hôm nay là Thứ Năm. Hỏi hôm qua là thứ mấy?', correctAnswer: 'Thứ Tư', options: ['Thứ Ba', 'Thứ Tư', 'Thứ Sáu', 'Thứ Bảy'], hint: 'Hôm qua là ngày đứng liền trước hôm nay.' },
    { prompt: 'Hôm nay là Thứ Sáu. Hỏi ngày mai là thứ mấy?', correctAnswer: 'Thứ Bảy', options: ['Thứ Năm', 'Thứ Bảy', 'Chủ Nhật', 'Thứ Hai'], hint: 'Sau Thứ Sáu là Thứ Bảy.' },
    { prompt: 'Hôm nay là Chủ Nhật. Hỏi hôm qua là thứ mấy?', correctAnswer: 'Thứ Bảy', options: ['Thứ Sáu', 'Thứ Bảy', 'Thứ Hai', 'Thứ Ba'], hint: 'Trước Chủ Nhật là Thứ Bảy.' },
    { prompt: 'Hôm nay là Thứ Hai. Hỏi hôm qua là ngày nào?', correctAnswer: 'Chủ Nhật', options: ['Thứ Bảy', 'Chủ Nhật', 'Thứ Ba', 'Thứ Tư'], hint: 'Trước Thứ Hai là Chủ Nhật của tuần trước.' },
    { prompt: 'Hôm nay là Thứ Tư. Hỏi ngày mai là thứ mấy?', correctAnswer: 'Thứ Năm', options: ['Thứ Ba', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'], hint: 'Liền sau Thứ Tư là Thứ Năm.' },
  ],
  32: [
    { prompt: 'Ngày đứng giữa Thứ Hai và Thứ Tư là thứ mấy?', correctAnswer: 'Thứ Ba', options: ['Thứ Ba', 'Thứ Năm', 'Thứ Sáu', 'Chủ Nhật'], hint: 'Đọc nối tiếp: Thứ Hai, ..., Thứ Tư.' },
    { prompt: 'Ngày đứng giữa Thứ Năm và Thứ Bảy là thứ mấy?', correctAnswer: 'Thứ Sáu', options: ['Thứ Tư', 'Thứ Sáu', 'Chủ Nhật', 'Thứ Ba'], hint: 'Đọc nối tiếp: Thứ Năm, ..., Thứ Bảy.' },
    { prompt: 'Ngày đứng liền trước Thứ Bảy là thứ mấy?', correctAnswer: 'Thứ Sáu', options: ['Thứ Năm', 'Thứ Sáu', 'Chủ Nhật', 'Thứ Tư'], hint: 'Trước Thứ Bảy là Thứ Sáu.' },
    { prompt: 'Hôm qua là Thứ Ba thì hôm nay là thứ mấy?', correctAnswer: 'Thứ Tư', options: ['Thứ Hai', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu'], hint: 'Hôm nay đứng ngay sau hôm qua (Thứ Ba).' },
    { prompt: 'Ngày mai là Thứ Sáu thì hôm nay là thứ mấy?', correctAnswer: 'Thứ Năm', options: ['Thứ Tư', 'Thứ Năm', 'Thứ Bảy', 'Thứ Ba'], hint: 'Hôm nay đứng ngay trước ngày mai (Thứ Sáu).' },
    { prompt: 'Mỗi tuần học sinh đi học ở trường mấy ngày (từ Thứ Hai đến Thứ Sáu)?', correctAnswer: '5 ngày', options: ['4 ngày', '5 ngày', '6 ngày', '7 ngày'], hint: 'Đếm từ Thứ Hai đến Thứ Sáu là 5 ngày.' },
  ],
  33: [
    { prompt: 'Hôm nay là Thứ Hai, hai ngày nữa là thứ mấy?', correctAnswer: 'Thứ Tư', options: ['Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu'], hint: 'Đếm thêm 2 ngày sau Thứ Hai: Thứ Ba -> Thứ Tư.' },
    { prompt: 'Hôm nay là Thứ Tư, hai ngày nữa là thứ mấy?', correctAnswer: 'Thứ Sáu', options: ['Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ Nhật'], hint: 'Đếm thêm 2 ngày sau Thứ Tư: Thứ Năm -> Thứ Sáu.' },
    { prompt: 'Hôm nay là Thứ Sáu, hai ngày nữa là ngày nào?', correctAnswer: 'Chủ Nhật', options: ['Thứ Bảy', 'Chủ Nhật', 'Thứ Hai', 'Thứ Năm'], hint: 'Sau Thứ Sáu 1 ngày là Thứ Bảy, thêm 1 ngày nữa là Chủ Nhật.' },
    { prompt: 'Hôm qua là Thứ Sáu thì ngày mai là ngày nào?', correctAnswer: 'Chủ Nhật', options: ['Thứ Bảy', 'Chủ Nhật', 'Thứ Hai', 'Thứ Năm'], hint: 'Hôm qua là Thứ Sáu -> hôm nay Thứ Bảy -> ngày mai Chủ Nhật.' },
    { prompt: 'Tờ lịch ghi hôm nay là Thứ Ba ngày 12. Hỏi ngày mai là thứ mấy, ngày mấy?', correctAnswer: 'Thứ Tư ngày 13', options: ['Thứ Tư ngày 13', 'Thứ Tư ngày 11', 'Thứ Hai ngày 13', 'Thứ Năm ngày 14'], hint: 'Ngày mai tăng thêm 1 thứ và 1 ngày.' },
    { prompt: 'Tờ lịch ghi hôm nay là Thứ Năm ngày 20. Hỏi hôm qua là thứ mấy, ngày mấy?', correctAnswer: 'Thứ Tư ngày 19', options: ['Thứ Tư ngày 19', 'Thứ Sáu ngày 21', 'Thứ Ba ngày 19', 'Thứ Tư ngày 21'], hint: 'Hôm qua lùi 1 thứ và bớt 1 ngày.' },
  ],
  34: [
    { prompt: 'Tờ lịch ghi hôm nay là Thứ Hai ngày 15. Hỏi ngày mai là ngày mấy?', correctAnswer: 'Thứ Ba ngày 16', options: ['Thứ Ba ngày 16', 'Thứ Ba ngày 14', 'Thứ Tư ngày 16', 'Chủ Nhật ngày 14'], hint: 'Sau Thứ Hai là Thứ Ba, sau ngày 15 là ngày 16.' },
    { prompt: 'Tờ lịch ghi hôm nay là Thứ Sáu ngày 24. Hỏi ngày mai là ngày mấy?', correctAnswer: 'Thứ Bảy ngày 25', options: ['Thứ Bảy ngày 25', 'Thứ Năm ngày 23', 'Chủ Nhật ngày 25', 'Thứ Bảy ngày 23'], hint: 'Sau Thứ Sáu là Thứ Bảy, sau ngày 24 là ngày 25.' },
    { prompt: 'Hôm nay là Thứ Năm, hai ngày trước là thứ mấy?', correctAnswer: 'Thứ Ba', options: ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Sáu'], hint: 'Lùi 2 ngày từ Thứ Năm: Thứ Tư -> Thứ Ba.' },
    { prompt: 'Ngày mai là Chủ Nhật thì hôm qua là thứ mấy?', correctAnswer: 'Thứ Sáu', options: ['Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Thứ Hai'], hint: 'Ngày mai Chủ Nhật -> hôm nay Thứ Bảy -> hôm qua Thứ Sáu.' },
    { prompt: 'Ngày đứng giữa Thứ Ba và Thứ Năm là thứ mấy?', correctAnswer: 'Thứ Tư', options: ['Thứ Hai', 'Thứ Tư', 'Thứ Sáu', 'Thứ Bảy'], hint: 'Thứ Ba -> Thứ Tư -> Thứ Năm.' },
    { prompt: 'Hôm nay là Thứ Bảy ngày 10. Hỏi Chủ Nhật là ngày mấy?', correctAnswer: 'Ngày 11', options: ['Ngày 9', 'Ngày 11', 'Ngày 12', 'Ngày 13'], hint: 'Chủ Nhật đứng ngay sau Thứ Bảy nên là ngày 11.' },
  ],
  35: [
    { prompt: 'Tờ lịch ghi Thứ Hai ngày 25. Hỏi Thứ Tư cùng tuần đó là ngày mấy?', correctAnswer: 'Ngày 27', options: ['Ngày 26', 'Ngày 27', 'Ngày 28', 'Ngày 24'], hint: 'Thứ Hai (25) -> Thứ Ba (26) -> Thứ Tư (27).' },
    { prompt: 'Hôm nay là Thứ Tư ngày 18. Hỏi Thứ Sáu cùng tuần là ngày mấy?', correctAnswer: 'Ngày 20', options: ['Ngày 19', 'Ngày 20', 'Ngày 21', 'Ngày 17'], hint: 'Thứ Tư (18) -> Thứ Năm (19) -> Thứ Sáu (20).' },
    { prompt: 'Hôm qua là Chủ Nhật. Hỏi ngày mai là thứ mấy?', correctAnswer: 'Thứ Ba', options: ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Bảy'], hint: 'Hôm qua Chủ Nhật -> hôm nay Thứ Hai -> ngày mai Thứ Ba.' },
    { prompt: 'Lớp 1 đi tham quan vào ngày liền trước Chủ Nhật. Đó là thứ mấy?', correctAnswer: 'Thứ Bảy', options: ['Thứ Sáu', 'Thứ Bảy', 'Thứ Hai', 'Thứ Năm'], hint: 'Ngay trước Chủ Nhật là Thứ Bảy.' },
    { prompt: 'Cả nhà đi du lịch 2 ngày Thứ Bảy và Chủ Nhật, hôm sau bé đi học lại. Bé đi học lại vào thứ mấy?', correctAnswer: 'Thứ Hai', options: ['Thứ Hai', 'Thứ Ba', 'Thứ Sáu', 'Thứ Bảy'], hint: 'Ngay sau Chủ Nhật là Thứ Hai đầu tuần mới.' },
    { prompt: 'Tờ lịch ghi hôm nay là Thứ Năm ngày 28. Hỏi hôm qua là thứ mấy, ngày mấy?', correctAnswer: 'Thứ Tư ngày 27', options: ['Thứ Tư ngày 27', 'Thứ Sáu ngày 29', 'Thứ Ba ngày 27', 'Thứ Tư ngày 29'], hint: 'Lùi 1 thứ từ Thứ Năm là Thứ Tư, lùi 1 ngày từ 28 là 27.' },
  ],
};

export const MATH18_WEEKLY_HK2: (CalendarQuestion & { week: number; semester: 'hk2' })[] =
  Object.entries(MATH18_HK2_SPECS_BY_WEEK).flatMap(([wStr, specs]) => {
    const week = Number(wStr);
    return specs.map((item, idx) => ({
      id: `m18-hk2-w${week}-${idx + 1}`,
      week,
      semester: 'hk2' as const,
      prompt: item.prompt,
      hint: item.hint,
      options: [...item.options],
      correctAnswer: item.correctAnswer,
    }));
  });

// ============================================================================
// 4. MATH-20: SIÊU THỊ ONG VÀNG PV 100 (Tuần 25–35, khóa Tuần 19–24; 6 câu/tuần = 66 câu)
// ============================================================================
// 100% đơn vị "đồng", 100% phép tính không nhớ PV 100
// Tuần 25: CHỈ cộng 2cs+1cs & affordable_pick (KHÔNG trừ)
// Tuần 26: CHỈ cộng PV 100 & affordable_pick (KHÔNG trừ)
// Tuần 27: Thêm trừ 2cs-1cs (change_left / compare_price)
// Tuần 28–35: Đầy đủ 5 dạng PV 100 không nhớ
function mkTotalSum(id: string, week: number, subLevel: 1 | 2 | 3, itemA: string, priceA: number, itemB: string, priceB: number): RichMarketQuestion & { week: number; semester: 'hk2' } {
  const total = priceA + priceB;
  return {
    id,
    week,
    semester: 'hk2',
    subLevel,
    kind: 'total_sum',
    itemA,
    priceA,
    itemB,
    priceB,
    total,
    options: makeIntOpts4(total, [-10, -1, 1, 10, -2, 2], 10, 100),
    prompt: `Ong Vàng mua ${itemA} giá ${priceA} đồng và ${itemB} giá ${priceB} đồng. Hỏi tổng số tiền phải trả là bao nhiêu đồng?`,
    hint: `Bé cộng ${priceA} đồng với ${priceB} đồng (cộng hàng đơn vị rồi cộng hàng chục) nhé!`,
    explanation: `Đúng rồi! ${priceA} đồng + ${priceB} đồng = ${total} đồng.`,
  };
}

function mkChangeLeft(id: string, week: number, subLevel: 1 | 2 | 3, itemA: string, priceA: number, budget: number): RichMarketQuestion & { week: number; semester: 'hk2' } {
  const total = budget - priceA;
  return {
    id,
    week,
    semester: 'hk2',
    subLevel,
    kind: 'change_left',
    itemA,
    priceA,
    budget,
    total,
    options: makeIntOpts4(total, [-10, -1, 1, 10, -2, 2], 1, 99),
    prompt: `Bé có ${budget} đồng, bé mua ${itemA} hết ${priceA} đồng. Hỏi bé còn lại bao nhiêu đồng?`,
    hint: `Lấy số tiền bé có (${budget} đồng) trừ đi giá món đồ (${priceA} đồng) nhé!`,
    explanation: `Chính xác! ${budget} đồng - ${priceA} đồng = ${total} đồng.`,
  };
}

function mkComparePrice(id: string, week: number, subLevel: 1 | 2 | 3, itemA: string, priceA: number, itemB: string, priceB: number): RichMarketQuestion & { week: number; semester: 'hk2' } {
  const total = priceA - priceB;
  return {
    id,
    week,
    semester: 'hk2',
    subLevel,
    kind: 'compare_price',
    itemA,
    priceA,
    itemB,
    priceB,
    total,
    options: makeIntOpts4(total, [-10, -1, 1, 10, -2, 2], 1, 90),
    prompt: `${itemA} giá ${priceA} đồng, ${itemB} giá ${priceB} đồng. Hỏi ${itemA} đắt hơn ${itemB} bao nhiêu đồng?`,
    hint: `Lấy giá món đắt hơn (${priceA} đồng) trừ giá món rẻ hơn (${priceB} đồng) nhé!`,
    explanation: `Đúng rồi! ${priceA} đồng - ${priceB} đồng = ${total} đồng.`,
  };
}

function mkAffordablePick(id: string, week: number, subLevel: 1 | 2 | 3, budget: number, correctName: string, correctPrice: number, others: Array<[string, number]>): RichMarketQuestion & { week: number; semester: 'hk2' } {
  const itemOptions = [
    { itemName: correctName, price: correctPrice },
    ...others.map(([itemName, price]) => ({ itemName, price })),
  ];
  return {
    id,
    week,
    semester: 'hk2',
    subLevel,
    kind: 'affordable_pick',
    itemA: correctName,
    priceA: correctPrice,
    budget,
    total: correctPrice,
    options: itemOptions.map((o) => o.price),
    itemOptions,
    correctItemLabel: correctName,
    prompt: `Bé đang có ${budget} đồng. Trong các món đồ dưới đây, bé đủ tiền mua món nào?`,
    hint: `Chọn món đồ có giá tiền bé hơn hoặc bằng ${budget} đồng nhé!`,
    explanation: `Đúng rồi! ${correctName} giá ${correctPrice} đồng không vượt quá ${budget} đồng nên bé đủ tiền mua.`,
  };
}

function mkNeedMore(id: string, week: number, subLevel: 1 | 2 | 3, itemA: string, priceA: number, budget: number): RichMarketQuestion & { week: number; semester: 'hk2' } {
  const total = priceA - budget;
  return {
    id,
    week,
    semester: 'hk2',
    subLevel,
    kind: 'need_more',
    itemA,
    priceA,
    budget,
    total,
    options: makeIntOpts4(total, [-10, -1, 1, 10, -2, 2], 1, 90),
    prompt: `Bé muốn mua ${itemA} giá ${priceA} đồng nhưng mới có ${budget} đồng. Hỏi bé cần thêm bao nhiêu đồng nữa?`,
    hint: `Lấy giá món đồ (${priceA} đồng) trừ số tiền đang có (${budget} đồng) nhé!`,
    explanation: `Chính xác! ${priceA} đồng - ${budget} đồng = ${total} đồng.`,
  };
}

export const MATH20_WEEKLY_HK2: (RichMarketQuestion & { week: number; semester: 'hk2' })[] = [
  // Tuần 25: CHỈ cộng 2cs+1cs & affordable_pick (Bài 29)
  mkTotalSum('m20-hk2-w25-1', 25, 1, 'quyển vở ô li', 12, 'cục tẩy nhỏ', 5),
  mkTotalSum('m20-hk2-w25-2', 25, 1, 'hộp sữa tươi', 21, 'chiếc bánh quy', 6),
  mkTotalSum('m20-hk2-w25-3', 25, 1, 'hộp bút chì', 33, 'chiếc kẹp giấy', 4),
  mkTotalSum('m20-hk2-w25-4', 25, 2, 'quyển truyện tranh', 42, 'chiếc nhãn vở', 7),
  mkTotalSum('m20-hk2-w25-5', 25, 2, 'chiếc thước gỗ', 51, 'viên phấn trắng', 8),
  mkAffordablePick('m20-hk2-w25-6', 25, 1, 25, 'Hộp sáp màu nhỏ', 22, [['Ba lô học sinh', 55], ['Bộ xếp hình lớn', 48], ['Bình nước inox', 39]]),

  // Tuần 26: CHỈ cộng 2cs+2cs & affordable_pick (Bài 30)
  mkTotalSum('m20-hk2-w26-1', 26, 2, 'bộ bút sáp', 24, 'quyển vở vẽ', 13),
  mkTotalSum('m20-hk2-w26-2', 26, 2, 'quả bóng nhựa', 32, 'dây nhảy thể dục', 25),
  mkTotalSum('m20-hk2-w26-3', 26, 2, 'hộp bánh quy', 40, 'lốc sữa chua', 30),
  mkTotalSum('m20-hk2-w26-4', 26, 2, 'gấu bông nhỏ', 51, 'quyển tô màu', 26),
  mkTotalSum('m20-hk2-w26-5', 26, 3, 'hộp màu nước', 43, 'tập giấy vẽ', 35),
  mkAffordablePick('m20-hk2-w26-6', 26, 2, 40, 'Quyển truyện cổ tích', 36, [['Xe đạp đồ chơi', 68], ['Cặp sách chống gù', 85], ['Bộ cờ vua gỗ', 54]]),

  // Tuần 27: Cộng PV 100 + Trừ 2cs-1cs (Bài 31)
  mkChangeLeft('m20-hk2-w27-1', 27, 2, 'cục tẩy hình gấu', 5, 28),
  mkChangeLeft('m20-hk2-w27-2', 27, 2, 'chiếc bút chì màu', 6, 39),
  mkComparePrice('m20-hk2-w27-3', 27, 2, 'quyển vở đẹp', 47, 'chiếc kẹp tóc', 4),
  mkTotalSum('m20-hk2-w27-4', 27, 2, 'túi táo đỏ', 34, 'nải chuối vàng', 25),
  mkChangeLeft('m20-hk2-w27-5', 27, 2, 'gói kẹo dẻo', 7, 58),
  mkAffordablePick('m20-hk2-w27-6', 27, 2, 50, 'Bình nước hình ong', 45, [['Đồng hồ báo thức', 72], ['Đèn bàn học', 88], ['Bộ đồ chơi xếp gạch', 64]]),

  // Tuần 28: Đầy đủ cộng & trừ 2cs không nhớ (Bài 32)
  mkChangeLeft('m20-hk2-w28-1', 28, 2, 'quyển sách ảnh', 23, 56),
  mkComparePrice('m20-hk2-w28-2', 28, 2, 'hộp màu lớn', 68, 'quyển sổ tay', 24),
  mkTotalSum('m20-hk2-w28-3', 28, 2, 'giỏ dâu tây', 42, 'hộp sữa hạt', 36),
  mkNeedMore('m20-hk2-w28-4', 28, 3, 'bộ xếp hình gỗ', 79, 45),
  mkChangeLeft('m20-hk2-w28-5', 28, 2, 'chiếc mũ lưỡi trai', 32, 75),
  mkAffordablePick('m20-hk2-w28-6', 28, 2, 60, 'Bộ đất nặn 12 màu', 55, [['Ba lô hoạt hình', 86], ['Xe trượt scooter', 95], ['Bộ vẽ chuyên nghiệp', 78]]),

  // Tuần 29: Luyện tập chung cộng trừ PV 100 (Bài 33)
  mkTotalSum('m20-hk2-w29-1', 29, 2, 'quả dưa hấu', 35, 'túi cam sành', 43),
  mkChangeLeft('m20-hk2-w29-2', 29, 2, 'hộp bút vải', 34, 68),
  mkComparePrice('m20-hk2-w29-3', 29, 3, 'đôi giày vải', 86, 'chiếc khăn quàng', 32),
  mkNeedMore('m20-hk2-w29-4', 29, 3, 'bộ lắp ráp rô-bốt', 88, 52),
  mkChangeLeft('m20-hk2-w29-5', 29, 2, 'chùm nho ngọt', 41, 79),
  mkAffordablePick('m20-hk2-w29-6', 29, 2, 35, 'Hộp bút chì 10 cây', 32, [['Bóng đá cỡ nhỏ', 58], ['Cặp sách mới', 79], ['Đàn đồ chơi', 65]]),

  // Tuần 30
  mkTotalSum('m20-hk2-w30-1', 30, 2, 'chiếc ô che nắng', 44, 'đôi dép bông', 35),
  mkChangeLeft('m20-hk2-w30-2', 30, 2, 'túi lê tươi', 25, 67),
  mkComparePrice('m20-hk2-w30-3', 30, 3, 'đồng hồ để bàn', 76, 'bảng con viết phấn', 34),
  mkNeedMore('m20-hk2-w30-4', 30, 3, 'chiếc cặp học sinh', 95, 62),
  mkTotalSum('m20-hk2-w30-5', 30, 2, 'hộp bánh gấu', 23, 'lốc sữa tươi', 54),
  mkAffordablePick('m20-hk2-w30-6', 30, 2, 48, 'Quyển từ điển tranh', 44, [['Đèn học chống cận', 89], ['Gấu bông cỡ lớn', 75], ['Hộp dụng cụ học tập', 62]]),

  // Tuần 31
  mkChangeLeft('m20-hk2-w31-1', 31, 2, 'bộ cọ vẽ', 31, 84),
  mkTotalSum('m20-hk2-w31-2', 31, 2, 'túi đào chín', 46, 'hộp sữa chua uống', 42),
  mkComparePrice('m20-hk2-w31-3', 31, 3, 'bộ cờ cá ngựa', 69, 'bộ thẻ học chữ', 25),
  mkNeedMore('m20-hk2-w31-4', 31, 3, 'chiếc diều cánh bướm', 67, 34),
  mkChangeLeft('m20-hk2-w31-5', 31, 2, 'quyển nhật ký xinh', 43, 89),
  mkAffordablePick('m20-hk2-w31-6', 31, 2, 70, 'Bộ xếp hình thành phố', 65, [['Xe đạp trẻ em mini', 98], ['Bàn học gấp gọn', 92], ['Bộ nhạc cụ gỗ', 84]]),

  // Tuần 32
  mkTotalSum('m20-hk2-w32-1', 32, 2, 'chậu hoa cúc nhỏ', 37, 'bình tưới cây', 52),
  mkChangeLeft('m20-hk2-w32-2', 32, 2, 'hộp bánh quy bơ', 45, 88),
  mkComparePrice('m20-hk2-w32-3', 32, 3, 'bộ tranh ghép gỗ', 85, 'bộ thước đo', 31),
  mkNeedMore('m20-hk2-w32-4', 32, 3, 'chiếc đàn phím nhỏ', 96, 54),
  mkTotalSum('m20-hk2-w32-5', 32, 3, 'túi táo xanh', 53, 'túi quýt ngọt', 45),
  mkAffordablePick('m20-hk2-w32-6', 32, 2, 55, 'Hộp màu sáp 24 cây', 52, [['Ba lô chống nước', 88], ['Bộ đồ chơi bác sĩ', 74], ['Đèn ngủ hình sao', 69]]),

  // Tuần 33
  mkChangeLeft('m20-hk2-w33-1', 33, 2, 'bộ bảng chữ cái nam châm', 42, 95),
  mkTotalSum('m20-hk2-w33-2', 33, 2, 'quyển sách Toán vui', 44, 'quyển Tiếng Việt vui', 54),
  mkComparePrice('m20-hk2-w33-3', 33, 3, 'ba lô đi dã ngoại', 94, 'mũ chống nắng', 41),
  mkNeedMore('m20-hk2-w33-4', 33, 3, 'bộ kính lúp khám phá', 78, 43),
  mkChangeLeft('m20-hk2-w33-5', 33, 2, 'giỏ trái cây tươi', 53, 97),
  mkAffordablePick('m20-hk2-w33-6', 33, 2, 80, 'Bộ sách khám phá thiên nhiên', 76, [['Xe mô hình điều khiển', 99], ['Bộ lắp ghép cầu trượt', 95], ['Bàn vẽ thông minh', 89]]),

  // Tuần 34
  mkTotalSum('m20-hk2-w34-1', 34, 2, 'bộ hình khối học toán', 46, 'bộ thước kẻ ê-ke', 33),
  mkChangeLeft('m20-hk2-w34-2', 34, 2, 'đồng hồ đeo tay trẻ em', 54, 98),
  mkComparePrice('m20-hk2-w34-3', 34, 3, 'hộp quà sinh nhật', 89, 'tấm thiệp chúc mừng', 23),
  mkNeedMore('m20-hk2-w34-4', 34, 3, 'bộ xếp hình lâu đài', 97, 65),
  mkTotalSum('m20-hk2-w34-5', 34, 3, 'túi bóng bay màu', 27, 'cuộn dây trang trí', 62),
  mkAffordablePick('m20-hk2-w34-6', 34, 2, 65, 'Bộ đồ chơi lắp ghép hình học', 60, [['Đèn học thông minh', 96], ['Cặp sách du lịch', 88], ['Bộ trống gõ nhịp', 79]]),

  // Tuần 35
  mkTotalSum('m20-hk2-w35-1', 35, 3, 'bó hoa tặng cô', 54, 'tấm thiệp cảm ơn', 45),
  mkChangeLeft('m20-hk2-w35-2', 35, 2, 'bộ truyện hè vui nhộn', 63, 99),
  mkComparePrice('m20-hk2-w35-3', 35, 3, 'chiếc phao bơi hình vịt', 98, 'chiếc kính bơi', 45),
  mkNeedMore('m20-hk2-w35-4', 35, 3, 'chiếc vali nhỏ du lịch', 99, 74),
  mkTotalSum('m20-hk2-w35-5', 35, 3, 'hộp bánh liên hoan', 60, 'thùng nước cam', 40),
  mkAffordablePick('m20-hk2-w35-6', 35, 2, 90, 'Bộ quà thưởng học sinh giỏi', 85, [['Bộ lắp ráp cỡ đại', 99], ['Xe trượt thể thao', 96], ['Bàn học gỗ nhỏ', 98]]),
];

// ============================================================================
// 5. MATH-21: MỘT NGÀY CỦA BÉ (Tuần 30–35, khóa Tuần 19–29; 6 câu/tuần = 36 câu)
// ============================================================================
interface DailySpec {
  subLevel: 1 | 2 | 3;
  kind: 'read_activity_clock' | 'pick_matching_clock' | 'elapsed_schedule';
  icon: string;
  label: string;
  tod: 'sáng' | 'trưa' | 'chiều' | 'tối';
  displayHour: number;
  answerHour: number;
  prompt: string;
  hint: string;
  explanation: string;
}

const MATH21_HK2_SPECS_BY_WEEK: Record<number, DailySpec[]> = {
  30: [
    { subLevel: 1, kind: 'read_activity_clock', icon: '🌅', label: 'Tập thể dục sáng', tod: 'sáng', displayHour: 6, answerHour: 6, prompt: 'Sáng sớm bé dậy tập thể dục cùng ông. Nhìn đồng hồ, lúc đó là mấy giờ?', hint: 'Kim dài chỉ số 12, đọc số ở đầu kim ngắn nhé!', explanation: 'Đúng rồi! Đồng hồ chỉ 6 giờ sáng.' },
    { subLevel: 1, kind: 'read_activity_clock', icon: '🎒', label: 'Đeo cặp đi học', tod: 'sáng', displayHour: 7, answerHour: 7, prompt: 'Bé chào bố mẹ rồi đến trường học. Đồng hồ chỉ mấy giờ sáng?', hint: 'Quan sát kim ngắn đang chỉ thẳng vào số nào nhé!', explanation: 'Chính xác! Bé đi học lúc 7 giờ sáng.' },
    { subLevel: 1, kind: 'read_activity_clock', icon: '📐', label: 'Học tiết Toán sáng', tod: 'sáng', displayHour: 8, answerHour: 8, prompt: 'Lớp 1 bắt đầu giờ học xem đồng hồ. Lúc này là mấy giờ sáng?', hint: 'Kim dài chỉ 12, kim ngắn chỉ số nào?', explanation: 'Đúng rồi! Tiết Toán bắt đầu lúc 8 giờ sáng.' },
    { subLevel: 1, kind: 'read_activity_clock', icon: '🍱', label: 'Ăn cơm trưa bán trú', tod: 'trưa', displayHour: 11, answerHour: 11, prompt: 'Các bạn lớp 1 ngồi ngay ngắn ăn cơm trưa. Đồng hồ chỉ mấy giờ?', hint: 'Kim ngắn chỉ số 11, kim dài chỉ số 12.', explanation: 'Giỏi lắm! Bé ăn cơm trưa lúc 11 giờ.' },
    { subLevel: 2, kind: 'pick_matching_clock', icon: '😴', label: 'Nghỉ trưa ở trường', tod: 'trưa', displayHour: 12, answerHour: 12, prompt: 'Bé bắt đầu ngủ trưa lúc 12 giờ. Bé hãy chọn đồng hồ chỉ đúng 12 giờ nhé!', hint: '12 giờ đúng thì cả kim ngắn và kim dài cùng chỉ số 12!', explanation: 'Chính xác! Đồng hồ chỉ 12 giờ đúng.' },
    { subLevel: 2, kind: 'pick_matching_clock', icon: '🏠', label: 'Tan học buổi chiều', tod: 'chiều', displayHour: 4, answerHour: 4, prompt: 'Mẹ đón bé tan học lúc 4 giờ chiều. Bé chọn đồng hồ chỉ đúng 4 giờ nhé!', hint: 'Tìm mặt đồng hồ có kim ngắn chỉ số 4 và kim dài chỉ số 12.', explanation: 'Đúng rồi! Mẹ đón bé lúc 4 giờ chiều.' },
  ],
  31: [
    { subLevel: 1, kind: 'read_activity_clock', icon: '🥛', label: 'Uống sữa buổi sáng', tod: 'sáng', displayHour: 9, answerHour: 9, prompt: 'Giờ ra chơi buổi sáng, bé uống hộp sữa thơm ngon. Đồng hồ chỉ mấy giờ?', hint: 'Kim ngắn chỉ số 9 và kim dài chỉ số 12.', explanation: 'Đúng rồi! Bé uống sữa lúc 9 giờ sáng.' },
    { subLevel: 1, kind: 'read_activity_clock', icon: '🎨', label: 'Học vẽ tranh chiều', tod: 'chiều', displayHour: 2, answerHour: 2, prompt: 'Buổi chiều bé tô màu ngôi nhà mơ ước. Nhìn đồng hồ cho biết mấy giờ?', hint: 'Đọc số ở đầu kim ngắn màu đỏ nhé!', explanation: 'Chính xác! Bé học vẽ lúc 2 giờ chiều.' },
    { subLevel: 2, kind: 'pick_matching_clock', icon: '⚽', label: 'Chơi bóng ở sân', tod: 'chiều', displayHour: 5, answerHour: 5, prompt: 'Bé đá bóng cùng các bạn lúc 5 giờ chiều. Chọn chiếc đồng hồ chỉ 5 giờ nhé!', hint: 'Kim ngắn chỉ số 5, kim dài chỉ số 12.', explanation: 'Đúng rồi! Bé chơi bóng lúc 5 giờ chiều.' },
    { subLevel: 2, kind: 'pick_matching_clock', icon: '🍲', label: 'Ăn cơm tối cả nhà', tod: 'tối', displayHour: 6, answerHour: 6, prompt: 'Gia đình bé ăn cơm tối lúc 6 giờ. Hãy chọn đồng hồ chỉ đúng 6 giờ!', hint: '6 giờ đúng có kim ngắn chỉ thẳng xuống số 6, kim dài chỉ lên số 12.', explanation: 'Giỏi lắm! Cả nhà ăn cơm tối lúc 6 giờ.' },
    { subLevel: 3, kind: 'elapsed_schedule', icon: '📖', label: 'Đọc sách buổi tối', tod: 'tối', displayHour: 7, answerHour: 8, prompt: 'Đồng hồ đang chỉ 7 giờ tối, bé bắt đầu học bài. Sau 1 giờ nữa bé đọc truyện tranh. Hỏi bé đọc truyện lúc mấy giờ?', hint: 'Lấy 7 giờ cộng thêm 1 giờ nhé!', explanation: 'Đúng rồi! 7 giờ + 1 giờ = 8 giờ tối.' },
    { subLevel: 3, kind: 'elapsed_schedule', icon: '🌙', label: 'Đi ngủ đúng giờ', tod: 'tối', displayHour: 8, answerHour: 9, prompt: 'Đồng hồ chỉ 8 giờ tối, bé đánh răng và nghe mẹ kể chuyện. Sau 1 giờ nữa bé đi ngủ lúc mấy giờ?', hint: 'Lấy 8 giờ cộng thêm 1 giờ nhé!', explanation: 'Chính xác! Bé đi ngủ lúc 9 giờ tối.' },
  ],
  32: [
    { subLevel: 1, kind: 'read_activity_clock', icon: '🎵', label: 'Học hát buổi sáng', tod: 'sáng', displayHour: 10, answerHour: 10, prompt: 'Lớp 1 tập hát bài Em yêu trường em. Đồng hồ trên bảng chỉ mấy giờ?', hint: 'Kim ngắn chỉ số 10, kim dài chỉ số 12.', explanation: 'Đúng rồi! Tiết Âm nhạc lúc 10 giờ sáng.' },
    { subLevel: 1, kind: 'read_activity_clock', icon: '🌱', label: 'Tưới cây vườn trường', tod: 'chiều', displayHour: 3, answerHour: 3, prompt: 'Buổi chiều bé cùng bạn tưới hoa ngoài sân trường. Đồng hồ chỉ mấy giờ?', hint: 'Kim ngắn chỉ thẳng sang số 3 nhé!', explanation: 'Chính xác! Bé tưới cây lúc 3 giờ chiều.' },
    { subLevel: 2, kind: 'pick_matching_clock', icon: '📚', label: 'Ôn bài buổi tối', tod: 'tối', displayHour: 7, answerHour: 7, prompt: 'Bé ngồi vào bàn ôn luyện Toán lúc 7 giờ tối. Chọn đồng hồ chỉ 7 giờ nhé!', hint: 'Kim ngắn chỉ số 7, kim dài chỉ số 12.', explanation: 'Đúng rồi! Đồng hồ chỉ đúng 7 giờ.' },
    { subLevel: 2, kind: 'pick_matching_clock', icon: '🛏️', label: 'Thức dậy sau giấc trưa', tod: 'chiều', displayHour: 1, answerHour: 1, prompt: 'Bé thức dậy sau giấc ngủ trưa lúc 1 giờ chiều. Chọn đồng hồ chỉ đúng 1 giờ!', hint: 'Kim ngắn chỉ số 1, kim dài chỉ số 12.', explanation: 'Chính xác! Đồng hồ chỉ 1 giờ chiều.' },
    { subLevel: 3, kind: 'elapsed_schedule', icon: '🚴', label: 'Đạp xe công viên', tod: 'sáng', displayHour: 7, answerHour: 9, prompt: 'Chủ nhật bé đi công viên lúc 7 giờ sáng và đạp xe trong 2 giờ. Bé về nhà lúc mấy giờ?', hint: 'Lấy 7 giờ cộng thêm 2 giờ nhé!', explanation: 'Đúng rồi! 7 giờ + 2 giờ = 9 giờ sáng.' },
    { subLevel: 3, kind: 'elapsed_schedule', icon: '🍰', label: 'Làm bánh cùng mẹ', tod: 'chiều', displayHour: 3, answerHour: 5, prompt: 'Bé phụ mẹ làm bánh từ 3 giờ chiều, mất 2 giờ thì xong. Bánh nướng xong lúc mấy giờ?', hint: 'Lấy 3 giờ cộng thêm 2 giờ nhé!', explanation: 'Chính xác! 3 giờ + 2 giờ = 5 giờ chiều.' },
  ],
  33: [
    { subLevel: 1, kind: 'read_activity_clock', icon: '🥐', label: 'Ăn sáng trước khi đi học', tod: 'sáng', displayHour: 6, answerHour: 6, prompt: 'Mẹ chuẩn bị bữa sáng nóng hổi cho bé. Nhìn đồng hồ, bé ăn sáng lúc mấy giờ?', hint: 'Kim ngắn chỉ số 6, kim dài chỉ số 12.', explanation: 'Đúng rồi! Bé ăn sáng lúc 6 giờ.' },
    { subLevel: 1, kind: 'read_activity_clock', icon: '🏊', label: 'Tập bơi cuối tuần', tod: 'chiều', displayHour: 4, answerHour: 4, prompt: 'Chiều Thứ Bảy bố đưa bé đi tập bơi. Đồng hồ hồ bơi chỉ mấy giờ?', hint: 'Kim ngắn chỉ vào số 4 nhé!', explanation: 'Chính xác! Bé tập bơi lúc 4 giờ chiều.' },
    { subLevel: 2, kind: 'pick_matching_clock', icon: '🛍️', label: 'Đi siêu thị cùng mẹ', tod: 'sáng', displayHour: 9, answerHour: 9, prompt: 'Mẹ và bé đi siêu thị lúc 9 giờ sáng Chủ Nhật. Chọn đồng hồ chỉ 9 giờ nhé!', hint: 'Kim ngắn chỉ thẳng sang bên trái vào số 9.', explanation: 'Đúng rồi! Đồng hồ chỉ đúng 9 giờ.' },
    { subLevel: 2, kind: 'pick_matching_clock', icon: '🎬', label: 'Xem phim hoạt hình', tod: 'tối', displayHour: 8, answerHour: 8, prompt: 'Bé xem hoạt hình Ong Vàng lúc 8 giờ tối. Chọn mặt đồng hồ chỉ 8 giờ nhé!', hint: 'Kim ngắn chỉ số 8, kim dài chỉ số 12.', explanation: 'Giỏi lắm! Đồng hồ chỉ đúng 8 giờ.' },
    { subLevel: 3, kind: 'elapsed_schedule', icon: '🏫', label: 'Học xong buổi sáng', tod: 'sáng', displayHour: 8, answerHour: 11, prompt: 'Bé bắt đầu học lúc 8 giờ sáng, sau 3 giờ thì nghỉ ăn trưa. Bé ăn trưa lúc mấy giờ?', hint: 'Lấy 8 giờ cộng thêm 3 giờ nhé!', explanation: 'Đúng rồi! 8 giờ + 3 giờ = 11 giờ.' },
    { subLevel: 3, kind: 'elapsed_schedule', icon: '🎻', label: 'Tập đàn buổi chiều', tod: 'chiều', displayHour: 4, answerHour: 5, prompt: 'Bé tập đàn lúc 4 giờ chiều trong đúng 1 giờ. Hỏi bé tập xong lúc mấy giờ?', hint: 'Lấy 4 giờ cộng thêm 1 giờ nhé!', explanation: 'Chính xác! 4 giờ + 1 giờ = 5 giờ chiều.' },
  ],
  34: [
    { subLevel: 1, kind: 'read_activity_clock', icon: '🌻', label: 'Thăm vườn thực vật', tod: 'sáng', displayHour: 8, answerHour: 8, prompt: 'Lớp 1 đi tham quan vườn hoa buổi sáng. Đồng hồ chỉ mấy giờ?', hint: 'Đọc số mà kim ngắn đang chỉ tới nhé!', explanation: 'Đúng rồi! Xe xuất phát lúc 8 giờ sáng.' },
    { subLevel: 1, kind: 'read_activity_clock', icon: '🪁', label: 'Thả diều ngoài bãi cỏ', tod: 'chiều', displayHour: 5, answerHour: 5, prompt: 'Gió thổi mát rượi, bé thả diều cùng bạn. Đồng hồ chỉ mấy giờ chiều?', hint: 'Kim ngắn chỉ số 5, kim dài chỉ số 12.', explanation: 'Chính xác! Bé thả diều lúc 5 giờ chiều.' },
    { subLevel: 2, kind: 'pick_matching_clock', icon: '🧺', label: 'Dọn gọn góc học tập', tod: 'chiều', displayHour: 3, answerHour: 3, prompt: 'Bé sắp xếp lại sách vở lúc 3 giờ chiều. Hãy chọn đồng hồ chỉ đúng 3 giờ!', hint: 'Kim ngắn chỉ số 3, kim dài chỉ số 12.', explanation: 'Đúng rồi! Đồng hồ chỉ 3 giờ chiều.' },
    { subLevel: 2, kind: 'pick_matching_clock', icon: '🍽️', label: 'Chuẩn bị bữa trưa', tod: 'trưa', displayHour: 11, answerHour: 11, prompt: 'Bé giúp bà dọn bát đũa ăn trưa lúc 11 giờ. Chọn đồng hồ chỉ 11 giờ nhé!', hint: 'Kim ngắn chỉ số 11, kim dài chỉ số 12.', explanation: 'Giỏi lắm! Đồng hồ chỉ đúng 11 giờ.' },
    { subLevel: 3, kind: 'elapsed_schedule', icon: '🚂', label: 'Đi tàu về quê', tod: 'sáng', displayHour: 9, answerHour: 12, prompt: 'Tàu rời ga lúc 9 giờ sáng và chạy trong 3 giờ thì tới quê ông bà. Tàu tới lúc mấy giờ trưa?', hint: 'Lấy 9 giờ cộng thêm 3 giờ nhé!', explanation: 'Đúng rồi! 9 giờ + 3 giờ = 12 giờ trưa.' },
    { subLevel: 3, kind: 'elapsed_schedule', icon: '🌟', label: 'Ngắm sao trên ban công', tod: 'tối', displayHour: 7, answerHour: 9, prompt: 'Lúc 7 giờ tối bé ăn xong, 2 giờ sau cả nhà lên sân thượng ngắm sao. Lúc đó là mấy giờ tối?', hint: 'Lấy 7 giờ cộng thêm 2 giờ nhé!', explanation: 'Chính xác! 7 giờ + 2 giờ = 9 giờ tối.' },
  ],
  35: [
    { subLevel: 1, kind: 'read_activity_clock', icon: '🎉', label: 'Dự lễ tổng kết năm học', tod: 'sáng', displayHour: 7, answerHour: 7, prompt: 'Bé đến trường thật sớm dự lễ bế giảng. Đồng hồ cổng trường chỉ mấy giờ?', hint: 'Kim ngắn chỉ số 7, kim dài chỉ số 12.', explanation: 'Đúng rồi! Bé có mặt lúc 7 giờ sáng.' },
    { subLevel: 1, kind: 'read_activity_clock', icon: '🏆', label: 'Nhận giấy khen cuối năm', tod: 'sáng', displayHour: 10, answerHour: 10, prompt: 'Cô giáo trao phần thưởng cho bé. Đồng hồ hội trường chỉ mấy giờ?', hint: 'Kim ngắn chỉ số 10, kim dài chỉ số 12.', explanation: 'Chính xác! Bé nhận giấy khen lúc 10 giờ sáng.' },
    { subLevel: 2, kind: 'pick_matching_clock', icon: '🍦', label: 'Liên hoan kem cùng bạn', tod: 'chiều', displayHour: 2, answerHour: 2, prompt: 'Cả nhóm hẹn ăn kem mừng nghỉ hè lúc 2 giờ chiều. Chọn đồng hồ chỉ 2 giờ nhé!', hint: 'Kim ngắn chỉ số 2, kim dài chỉ số 12.', explanation: 'Đúng rồi! Đồng hồ chỉ đúng 2 giờ.' },
    { subLevel: 2, kind: 'pick_matching_clock', icon: '🏡', label: 'Gọi điện khoe ông bà', tod: 'tối', displayHour: 6, answerHour: 6, prompt: 'Bé gọi điện khoe giấy khen với ông bà lúc 6 giờ tối. Chọn đồng hồ chỉ 6 giờ!', hint: 'Kim ngắn chỉ số 6, kim dài chỉ số 12.', explanation: 'Giỏi lắm! Đồng hồ chỉ 6 giờ tối.' },
    { subLevel: 3, kind: 'elapsed_schedule', icon: '🎈', label: 'Ngày hội vui hè', tod: 'sáng', displayHour: 8, answerHour: 10, prompt: 'Ngày hội trò chơi bắt đầu lúc 8 giờ sáng và kéo dài 2 giờ. Ngày hội kết thúc lúc mấy giờ?', hint: 'Lấy 8 giờ cộng thêm 2 giờ nhé!', explanation: 'Đúng rồi! 8 giờ + 2 giờ = 10 giờ sáng.' },
    { subLevel: 3, kind: 'elapsed_schedule', icon: '📚', label: 'Soạn sách nghỉ hè', tod: 'chiều', displayHour: 1, answerHour: 3, prompt: 'Từ 1 giờ chiều bé sắp xếp sách vở và đọc truyện trong 2 giờ. Bé đọc xong lúc mấy giờ chiều?', hint: 'Lấy 1 giờ cộng thêm 2 giờ nhé!', explanation: 'Chính xác! 1 giờ + 2 giờ = 3 giờ chiều.' },
  ],
};

export const MATH21_WEEKLY_HK2: (DailyClockQuestion & { week: number; semester: 'hk2' })[] =
  Object.entries(MATH21_HK2_SPECS_BY_WEEK).flatMap(([wStr, specs]) => {
    const week = Number(wStr);
    return specs.map((item, idx) => ({
      id: `m21-hk2-w${week}-${idx + 1}`,
      week,
      semester: 'hk2' as const,
      subLevel: item.subLevel,
      kind: item.kind,
      activityIcon: item.icon,
      activityLabel: item.label,
      timeOfDay: item.tod,
      displayHour: item.displayHour,
      answerHour: item.answerHour,
      optionHours: makeIntOpts4(item.answerHour, [-1, 1, 2, -2], 1, 12),
      prompt: item.prompt,
      hint: item.hint,
      explanation: item.explanation,
    }));
  });

// ============================================================================
// 6. MATH-22: BÉ CHIA SẺ CÙNG BẠN PV 100 (Tuần 25–35, khóa Tuần 19–24; 6 câu/tuần = 66 câu)
// ============================================================================
interface SharingSpec {
  op: 'add' | 'subtract';
  emoji: string;
  item: string;
  actorA: string;
  actorB: string;
  start: number;
  change: number;
}

const MATH22_HK2_SPECS_BY_WEEK: Record<number, SharingSpec[]> = {
  // Tuần 25: CHỈ cộng 2cs+1cs (Bài 29)
  25: [
    { op: 'add', emoji: '🍬', item: 'viên kẹo', actorA: 'Bé An', actorB: 'bạn Minh', start: 13, change: 5 },
    { op: 'add', emoji: '⭐', item: 'ngôi sao giấy', actorA: 'Bé Lan', actorB: 'chị Hoa', start: 21, change: 6 },
    { op: 'add', emoji: '🖍️', item: 'chiếc bút màu', actorA: 'Bé Nam', actorB: 'bạn Hùng', start: 32, change: 7 },
    { op: 'add', emoji: '🍓', item: 'quả dâu tây', actorA: 'Bé Chi', actorB: 'bà ngoại', start: 44, change: 5 },
    { op: 'add', emoji: '🎈', item: 'quả bóng bay', actorA: 'Bé Khôi', actorB: 'bạn Bảo', start: 51, change: 8 },
    { op: 'add', emoji: '📘', item: 'quyển truyện tranh', actorA: 'Bé Vy', actorB: 'cô giáo', start: 63, change: 4 },
  ],
  // Tuần 26: CHỈ cộng 2cs+2cs & tròn chục (Bài 30)
  26: [
    { op: 'add', emoji: '🍪', item: 'chiếc bánh quy', actorA: 'Bé Mai', actorB: 'bạn Hà', start: 22, change: 15 },
    { op: 'add', emoji: '🍎', item: 'quả táo đỏ', actorA: 'Bé Dũng', actorB: 'ông nội', start: 30, change: 20 },
    { op: 'add', emoji: '🌻', item: 'bông hoa giấy', actorA: 'Bé Ngọc', actorB: 'bạn Linh', start: 34, change: 25 },
    { op: 'add', emoji: '✏️', item: 'chiếc bút chì', actorA: 'Bé Quân', actorB: 'bạn Tuấn', start: 41, change: 36 },
    { op: 'add', emoji: '🎁', item: 'nhãn vở xinh', actorA: 'Bé Thảo', actorB: 'chị Hằng', start: 52, change: 24 },
    { op: 'add', emoji: '🍊', item: 'quả cam ngọt', actorA: 'Bé Phúc', actorB: 'bác Hai', start: 63, change: 26 },
  ],
  // Tuần 27: Cộng PV 100 + Trừ 2cs-1cs (Bài 31)
  27: [
    { op: 'subtract', emoji: '🍬', item: 'viên kẹo dâu', actorA: 'Bé Huy', actorB: 'em Bi', start: 28, change: 5 },
    { op: 'subtract', emoji: '🖍️', item: 'cây bút sáp', actorA: 'Bé My', actorB: 'bạn Nga', start: 37, change: 4 },
    { op: 'subtract', emoji: '⭐', item: 'nhãn dán sao', actorA: 'Bé Sơn', actorB: 'bạn Đức', start: 49, change: 6 },
    { op: 'add', emoji: '🍌', item: 'quả chuối chín', actorA: 'Bé Trang', actorB: 'bà nội', start: 35, change: 23 },
    { op: 'subtract', emoji: '🧁', item: 'chiếc bánh nhỏ', actorA: 'Bé Khoa', actorB: 'bạn Phát', start: 56, change: 5 },
    { op: 'add', emoji: '📒', item: 'quyển vở mới', actorA: 'Bé Yến', actorB: 'anh Long', start: 44, change: 35 },
  ],
  // Tuần 28–35: Đầy đủ cộng & trừ 2cs không nhớ (Bài 32+)
  28: [
    { op: 'subtract', emoji: '🎈', item: 'viên bi xanh', actorA: 'Bé Lâm', actorB: 'bạn Tùng', start: 58, change: 24 },
    { op: 'add', emoji: '🌸', item: 'cánh hoa ép', actorA: 'Bé Quỳnh', actorB: 'bạn Vân', start: 43, change: 35 },
    { op: 'subtract', emoji: '🍪', item: 'chiếc bánh gấu', actorA: 'Bé Đạt', actorB: 'các em nhỏ', start: 67, change: 32 },
    { op: 'add', emoji: '📘', item: 'tấm thẻ học chữ', actorA: 'Bé Hân', actorB: 'bạn Khanh', start: 52, change: 46 },
    { op: 'subtract', emoji: '🍎', item: 'quả táo ngọt', actorA: 'Bé Tài', actorB: 'bạn Phong', start: 79, change: 45 },
    { op: 'subtract', emoji: '✏️', item: 'chiếc bút bi', actorA: 'Bé Nhi', actorB: 'bạn Châu', start: 64, change: 21 },
  ],
  29: [
    { op: 'subtract', emoji: '🍓', item: 'quả dâu chín', actorA: 'Bé Tiên', actorB: 'bạn Diệp', start: 68, change: 35 },
    { op: 'add', emoji: '⭐', item: 'ngôi sao vàng', actorA: 'Bé Kiên', actorB: 'bạn Vũ', start: 46, change: 42 },
    { op: 'subtract', emoji: '🎁', item: 'nhãn vở đẹp', actorA: 'Bé Xuân', actorB: 'bạn Thu', start: 75, change: 31 },
    { op: 'add', emoji: '🍬', item: 'viên kẹo bạc hà', actorA: 'Bé Quang', actorB: 'bạn Thành', start: 54, change: 35 },
    { op: 'subtract', emoji: '🖍️', item: 'tờ giấy màu', actorA: 'Bé Uyên', actorB: 'bạn Hiền', start: 86, change: 42 },
    { op: 'add', emoji: '🍊', item: 'quả quýt ngọt', actorA: 'Bé Bình', actorB: 'chú Ba', start: 33, change: 56 },
  ],
  30: [
    { op: 'subtract', emoji: '🧁', item: 'chiếc bánh su kem', actorA: 'Bé Oanh', actorB: 'bạn Phương', start: 77, change: 34 },
    { op: 'add', emoji: '🌻', item: 'bông hoa cúc', actorA: 'Bé Vinh', actorB: 'bạn Nhân', start: 45, change: 53 },
    { op: 'subtract', emoji: '📘', item: 'quyển truyện vui', actorA: 'Bé Giang', actorB: 'thư viện lớp', start: 89, change: 46 },
    { op: 'add', emoji: '🎈', item: 'quả bóng màu', actorA: 'Bé Hoàng', actorB: 'bạn Triết', start: 61, change: 37 },
    { op: 'subtract', emoji: '🍇', item: 'chùm nho nhỏ', actorA: 'Bé Diễm', actorB: 'bạn Nhung', start: 69, change: 25 },
    { op: 'add', emoji: '✏️', item: 'chiếc thước kẻ', actorA: 'Bé Khải', actorB: 'bạn Lộc', start: 38, change: 51 },
  ],
  31: [
    { op: 'subtract', emoji: '🍎', item: 'quả táo xanh', actorA: 'Bé Trâm', actorB: 'bạn Quyên', start: 84, change: 52 },
    { op: 'add', emoji: '⭐', item: 'tấm sticker ong', actorA: 'Bé Thịnh', actorB: 'bạn Hiếu', start: 52, change: 47 },
    { op: 'subtract', emoji: '🍪', item: 'chiếc bánh xốp', actorA: 'Bé Anh', actorB: 'bạn Nguyên', start: 76, change: 43 },
    { op: 'add', emoji: '🌸', item: 'bông hoa đào giấy', actorA: 'Bé Minh', actorB: 'bạn Dương', start: 44, change: 55 },
    { op: 'subtract', emoji: '🍬', item: 'viên kẹo trái cây', actorA: 'Bé Tú', actorB: 'các bạn tổ 1', start: 95, change: 62 },
    { op: 'add', emoji: '📒', item: 'quyển vở trắng', actorA: 'Bé Thanh', actorB: 'bạn Cường', start: 36, change: 63 },
  ],
  32: [
    { op: 'subtract', emoji: '🖍️', item: 'tờ giấy thủ công', actorA: 'Bé Châu', actorB: 'bạn Ngân', start: 88, change: 45 },
    { op: 'add', emoji: '🍓', item: 'quả dâu mọng', actorA: 'Bé Hào', actorB: 'bạn Khang', start: 47, change: 52 },
    { op: 'subtract', emoji: '🎈', item: 'viên bi màu', actorA: 'Bé Tín', actorB: 'bạn Quân', start: 94, change: 51 },
    { op: 'add', emoji: '🎁', item: 'chiếc kẹp sách', actorA: 'Bé Loan', actorB: 'bạn Thảo', start: 62, change: 36 },
    { op: 'subtract', emoji: '🍊', item: 'quả cam vàng', actorA: 'Bé Sơn', actorB: 'bà hàng xóm', start: 79, change: 36 },
    { op: 'add', emoji: '📘', item: 'quyển sách ảnh', actorA: 'Bé Phượng', actorB: 'bạn Mai', start: 50, change: 48 },
  ],
  33: [
    { op: 'subtract', emoji: '🧁', item: 'chiếc bánh cốm', actorA: 'Bé Hùng', actorB: 'bạn Kiệt', start: 96, change: 54 },
    { op: 'add', emoji: '⭐', item: 'phiếu bé ngoan', actorA: 'Bé Duyên', actorB: 'bạn Hòa', start: 53, change: 45 },
    { op: 'subtract', emoji: '✏️', item: 'chiếc bút chì gỗ', actorA: 'Bé Nghĩa', actorB: 'bạn Trung', start: 87, change: 43 },
    { op: 'add', emoji: '🍌', item: 'quả chuối tiêu', actorA: 'Bé Huyền', actorB: 'bạn Thủy', start: 42, change: 56 },
    { op: 'subtract', emoji: '🌻', item: 'hạt giống hoa', actorA: 'Bé Đức', actorB: 'bạn Toàn', start: 98, change: 65 },
    { op: 'add', emoji: '🍪', item: 'chiếc bánh quy dừa', actorA: 'Bé Nga', actorB: 'bạn Hoa', start: 64, change: 35 },
  ],
  34: [
    { op: 'subtract', emoji: '🍬', item: 'viên kẹo sữa', actorA: 'Bé Long', actorB: 'bạn Duy', start: 97, change: 63 },
    { op: 'add', emoji: '🌸', item: 'hình dán bông hoa', actorA: 'Bé Trinh', actorB: 'bạn Ngọc', start: 35, change: 64 },
    { op: 'subtract', emoji: '📘', item: 'quyển vở vẽ', actorA: 'Bé Phát', actorB: 'bạn Tiến', start: 89, change: 57 },
    { op: 'add', emoji: '🍎', item: 'quả táo giòn', actorA: 'Bé Bích', actorB: 'bạn Hà', start: 48, change: 51 },
    { op: 'subtract', emoji: '🎈', item: 'quả bóng bay', actorA: 'Bé Hưng', actorB: 'các bạn lớp 1A', start: 95, change: 72 },
    { op: 'add', emoji: '🖍️', item: 'cây bút dạ màu', actorA: 'Bé Liên', actorB: 'bạn Cúc', start: 56, change: 43 },
  ],
  35: [
    { op: 'subtract', emoji: '🎁', item: 'phần quà nhỏ', actorA: 'Bé Nam', actorB: 'các bạn lớp 1B', start: 99, change: 66 },
    { op: 'add', emoji: '⭐', item: 'ngôi sao thưởng', actorA: 'Bé Lan', actorB: 'bạn Chi', start: 55, change: 44 },
    { op: 'subtract', emoji: '🍪', item: 'chiếc bánh liên hoan', actorA: 'Bé Minh', actorB: 'các bạn trong tổ', start: 98, change: 74 },
    { op: 'add', emoji: '📘', item: 'quyển truyện hè', actorA: 'Bé Vy', actorB: 'bạn An', start: 60, change: 40 },
    { op: 'subtract', emoji: '🍓', item: 'quả dâu tây đỏ', actorA: 'Bé Bảo', actorB: 'bạn Khôi', start: 86, change: 53 },
    { op: 'add', emoji: '🌻', item: 'bông hoa chúc mừng', actorA: 'Bé Thảo', actorB: 'bạn Quỳnh', start: 49, change: 50 },
  ],
};

export const MATH22_WEEKLY_HK2: (SharingStoryQuestion & { week: number; semester: 'hk2' })[] =
  Object.entries(MATH22_HK2_SPECS_BY_WEEK).flatMap(([wStr, specs]) => {
    const week = Number(wStr);
    return specs.map((item, idx) => {
      const answer = item.op === 'add' ? item.start + item.change : item.start - item.change;
      const isAdd = item.op === 'add';
      const prompt = isAdd
        ? `${item.actorA} có ${item.start} ${item.item}. ${item.actorB} tặng thêm cho ${item.actorA} ${item.change} ${item.item}. Hỏi ${item.actorA} có tất cả bao nhiêu ${item.item}?`
        : `${item.actorA} có ${item.start} ${item.item}. ${item.actorA} chia sẻ tặng ${item.actorB} ${item.change} ${item.item}. Hỏi ${item.actorA} còn lại bao nhiêu ${item.item}?`;
      const hint = isAdd
        ? `Được tặng thêm là phép cộng: bé tính ${item.start} + ${item.change} nhé!`
        : `Chia sẻ tặng bạn là phép trừ: bé tính ${item.start} - ${item.change} nhé!`;
      const explanation = isAdd
        ? `Đúng rồi! ${item.start} + ${item.change} = ${answer} ${item.item}.`
        : `Chính xác! ${item.start} - ${item.change} = ${answer} ${item.item}.`;
      return {
        id: `m22-hk2-w${week}-${idx + 1}`,
        week,
        semester: 'hk2' as const,
        subLevel: (item.change < 10 ? 1 : week >= 32 ? 3 : 2) as 1 | 2 | 3,
        operation: isAdd ? ('add' as const) : ('sub' as const),
        itemEmoji: item.emoji,
        itemName: item.item,
        unit: item.item,
        actorA: item.actorA,
        actorB: item.actorB,
        startCount: item.start,
        changeCount: item.change,
        answer,
        options: makeIntOpts4(answer, [-10, -1, 1, 10, -2, 2], 1, 100),
        prompt,
        hint,
        explanation,
      };
    });
  });

// ============================================================================
// 7. MATH-23: BÉ TẬP ĐO ĐỘ DÀI (Tuần 24–35, khóa Tuần 19–23; 6 câu/tuần = 72 câu)
// ============================================================================
const RULER_OBJ_POOL: Array<{ kind: RulerObjectKind; name: string; color: string }> = [
  { kind: 'pencil', name: 'Bút chì vàng', color: '#f59e0b' },
  { kind: 'crayon', name: 'Bút sáp đỏ', color: '#ef4444' },
  { kind: 'eraser', name: 'Cục tẩy hồng', color: '#ec4899' },
  { kind: 'ribbon', name: 'Dây ruy-băng tím', color: '#a855f7' },
  { kind: 'stick', name: 'Que tính xanh', color: '#22c55e' },
  { kind: 'paperclip', name: 'Kẹp giấy xanh dương', color: '#3b82f6' },
  { kind: 'comb', name: 'Chiếc lược cam', color: '#f97316' },
  { kind: 'paintbrush', name: 'Cọ vẽ xanh ngọc', color: '#14b8a6' },
  { kind: 'leaf', name: 'Chiếc lá xanh', color: '#16a34a' },
  { kind: 'spoon', name: 'Chiếc thìa bạc', color: '#64748b' },
];

export const MATH23_WEEKLY_HK2: (AppliedMeasureQuestion & { week: number; semester: 'hk2' })[] = (() => {
  const out: (AppliedMeasureQuestion & { week: number; semester: 'hk2' })[] = [];
  for (let wIdx = 0; wIdx < 12; wIdx++) {
    const week = 24 + wIdx;
    // 6 câu/tuần:
    // Câu 1, 2: measure_single (đặt sát vạch 0, đọc cm)
    // Câu 3: measure_offset (đặt từ vạch start > 0)
    // Câu 4, 5: compare_diff (so sánh dài hơn bao nhiêu cm — 100% trừ không nhớ!)
    // Câu 6: combined_total (tổng độ dài 2 đồ vật đặt nối tiếp — 100% cộng không nhớ!)
    const o1 = RULER_OBJ_POOL[(wIdx * 2) % 10];
    const o2 = RULER_OBJ_POOL[(wIdx * 2 + 1) % 10];
    const o3 = RULER_OBJ_POOL[(wIdx * 2 + 2) % 10];
    const o4 = RULER_OBJ_POOL[(wIdx * 2 + 3) % 10];
    const o5 = RULER_OBJ_POOL[(wIdx * 2 + 4) % 10];
    const o6 = RULER_OBJ_POOL[(wIdx * 2 + 5) % 10];

    const len1 = 3 + (wIdx % 8); // 3..10 cm
    const len2 = 4 + ((wIdx + 3) % 8); // 4..11 cm
    const start3 = 1 + (wIdx % 4); // 1..4 cm
    const len3 = 3 + ((wIdx + 2) % 6); // 3..8 cm
    const end3 = start3 + len3; // <= 12

    // compare_diff: đảm bảo a - b <= 10 và không nhớ
    const long4 = 8 + (wIdx % 5); // 8..12 cm (if >=10, short4 has units <= long4%10 or <=9)
    const short4 = long4 >= 10 ? (wIdx % 2 === 0 ? 10 : Math.min(long4 - 2, long4 % 10 === 0 ? 10 : long4 - (long4 % 10))) : 3 + (wIdx % 4);
    const safeLong4 = Math.max(short4 + 2, long4);
    // Keep both <= 10 in weeks 24-25 so no 2-digit subtraction before Week 27
    const a4 = week <= 26 ? 7 + (wIdx % 4) : 11 + (wIdx % 4); // w24..26: 7..10; w27..35: 11..14
    const b4 = week <= 26 ? 2 + (wIdx % 4) : 1 + (wIdx % (a4 - 10)); // ensure no-borrow: (a4%10) >= b4
    const safeB4 = week <= 26 ? Math.min(b4, a4 - 2) : Math.max(1, Math.min(a4 % 10, 1 + (wIdx % 3)));
    const diff4 = a4 - safeB4;

    const a5 = week <= 26 ? 8 + (wIdx % 3) : 12 + (wIdx % 3); // 8..10 or 12..14
    const safeB5 = week <= 26 ? 3 + (wIdx % 3) : Math.max(1, Math.min(a5 % 10, 2 + (wIdx % 2)));
    const diff5 = a5 - safeB5;

    // combined_total: w24: tổng <= 10; w25+: tổng <= 15 (không nhớ)
    const c6a = week === 24 ? 4 : 5 + (wIdx % 4);
    const c6b = week === 24 ? 5 : 3 + ((wIdx + 1) % 4);
    const total6 = c6a + c6b; // <= 14

    out.push(
      {
        id: `m23-hk2-w${week}-1`,
        week,
        semester: 'hk2',
        subLevel: 1,
        mode: 'measure_single',
        rulerMaxCm: 14,
        objects: [{ kind: o1.kind, name: o1.name, color: o1.color, startCm: 0, endCm: len1 }],
        answerCm: len1,
        optionsCm: makeIntOpts4(len1, [-2, -1, 1, 2], 1, 15),
        prompt: `Tuần ${week}: ${o1.name} đặt từ vạch 0 trên thước kẻ. Hỏi ${o1.name.toLowerCase()} dài bao nhiêu xăng-ti-mét?`,
        hint: 'Một đầu đặt ở vạch 0, bé đọc số tại đầu bên phải của đồ vật nhé!',
        explanation: `Đúng rồi! ${o1.name} dài đúng ${len1} xăng-ti-mét.`,
      },
      {
        id: `m23-hk2-w${week}-2`,
        week,
        semester: 'hk2',
        subLevel: 1,
        mode: 'measure_single',
        rulerMaxCm: 14,
        objects: [{ kind: o2.kind, name: o2.name, color: o2.color, startCm: 0, endCm: len2 }],
        answerCm: len2,
        optionsCm: makeIntOpts4(len2, [-2, -1, 1, 2], 1, 15),
        prompt: `Tuần ${week}: Quan sát thước kẻ và cho biết ${o2.name.toLowerCase()} dài bao nhiêu xăng-ti-mét?`,
        hint: 'Bé nhìn thẳng xuống vạch số ở đầu bên phải đồ vật nhé!',
        explanation: `Chính xác! ${o2.name} dài ${len2} xăng-ti-mét.`,
      },
      {
        id: `m23-hk2-w${week}-3`,
        week,
        semester: 'hk2',
        subLevel: 2,
        mode: 'measure_offset',
        rulerMaxCm: 14,
        objects: [{ kind: o3.kind, name: o3.name, color: o3.color, startCm: start3, endCm: end3 }],
        answerCm: len3,
        optionsCm: makeIntOpts4(len3, [-2, -1, 1, 2], 1, 14),
        prompt: `Tuần ${week}: ${o3.name} đặt từ vạch ${start3} cm đến vạch ${end3} cm. Hỏi ${o3.name.toLowerCase()} dài bao nhiêu xăng-ti-mét?`,
        hint: `Bé đếm số khoảng 1 cm từ vạch ${start3} đến vạch ${end3} (${end3} - ${start3}) nhé!`,
        explanation: `Đúng rồi! ${end3} - ${start3} = ${len3} xăng-ti-mét.`,
      },
      {
        id: `m23-hk2-w${week}-4`,
        week,
        semester: 'hk2',
        subLevel: 2,
        mode: 'compare_diff',
        rulerMaxCm: 15,
        objects: [
          { kind: o4.kind, name: o4.name, color: o4.color, startCm: 0, endCm: a4 },
          { kind: o5.kind, name: o5.name, color: o5.color, startCm: 0, endCm: safeB4 },
        ],
        answerCm: diff4,
        optionsCm: makeIntOpts4(diff4, [-2, -1, 1, 2], 1, 14),
        prompt: `Tuần ${week}: ${o4.name} dài ${a4} cm, ${o5.name.toLowerCase()} dài ${safeB4} cm. Hỏi ${o4.name.toLowerCase()} dài hơn ${o5.name.toLowerCase()} bao nhiêu xăng-ti-mét?`,
        hint: `Lấy độ dài ${o4.name.toLowerCase()} (${a4} cm) trừ đi độ dài ${o5.name.toLowerCase()} (${safeB4} cm) nhé!`,
        explanation: `Chính xác! ${a4} cm - ${safeB4} cm = ${diff4} xăng-ti-mét.`,
      },
      {
        id: `m23-hk2-w${week}-5`,
        week,
        semester: 'hk2',
        subLevel: 3,
        mode: 'compare_diff',
        rulerMaxCm: 15,
        objects: [
          { kind: o5.kind, name: o5.name, color: o5.color, startCm: 0, endCm: a5 },
          { kind: o6.kind, name: o6.name, color: o6.color, startCm: 0, endCm: safeB5 },
        ],
        answerCm: diff5,
        optionsCm: makeIntOpts4(diff5, [-2, -1, 1, 2], 1, 14),
        prompt: `Tuần ${week}: ${o5.name} dài ${a5} cm, ${o6.name.toLowerCase()} dài ${safeB5} cm. Hỏi ${o6.name.toLowerCase()} ngắn hơn ${o5.name.toLowerCase()} bao nhiêu xăng-ti-mét?`,
        hint: `Bé tính hiệu độ dài hai đồ vật: ${a5} - ${safeB5} nhé!`,
        explanation: `Đúng rồi! ${a5} cm - ${safeB5} cm = ${diff5} xăng-ti-mét.`,
      },
      {
        id: `m23-hk2-w${week}-6`,
        week,
        semester: 'hk2',
        subLevel: 3,
        mode: 'combined_total',
        rulerMaxCm: 15,
        objects: [
          { kind: o1.kind, name: o1.name, color: o1.color, startCm: 0, endCm: c6a },
          { kind: o6.kind, name: o6.name, color: o6.color, startCm: c6a, endCm: total6 },
        ],
        answerCm: total6,
        optionsCm: makeIntOpts4(total6, [-2, -1, 1, 2], 2, 16),
        prompt: `Tuần ${week}: Đặt nối tiếp ${o1.name.toLowerCase()} dài ${c6a} cm và ${o6.name.toLowerCase()} dài ${c6b} cm. Hỏi cả hai đồ vật dài tất cả bao nhiêu xăng-ti-mét?`,
        hint: `Bé cộng độ dài hai đồ vật lại: ${c6a} + ${c6b} nhé!`,
        explanation: `Chính xác! ${c6a} cm + ${c6b} cm = ${total6} xăng-ti-mét.`,
      }
    );
    void safeLong4;
  }
  return out;
})();

// ============================================================================
// 8. MATH-24: THÁM TỬ HÌNH HỌC – ÔN TẬP BÀI 40 (Tuần 34–35, khóa Tuần 19–33; 10 câu/tuần = 20 câu)
// ============================================================================
interface GeoHk2Spec {
  subLevel: 1 | 2 | 3;
  kind: 'identify_object_shape' | 'flat_vs_solid' | 'count_composite';
  visualKey: GeoVisualKey;
  objectLabel: string;
  options: [string, string, string, string];
  correctAnswer: string;
  prompt: string;
  hint: string;
  explanation: string;
}

const MATH24_HK2_SPECS_BY_WEEK: Record<number, GeoHk2Spec[]> = {
  // Tuần 34: Bài 40 – Ôn tập hình học (10 câu duy nhất gồm hình phẳng, khối 3D và đếm hình ghép)
  34: [
    { subLevel: 1, kind: 'identify_object_shape', visualKey: 'handkerchief_square', objectLabel: 'Khăn tay lớp học', options: ['Hình vuông', 'Hình tròn', 'Hình tam giác', 'Hình chữ nhật'], correctAnswer: 'Hình vuông', prompt: 'Ôn tập Bài 40: Chiếc khăn tay phẳng có 4 cạnh dài bằng nhau mang dạng hình gì?', hint: 'Hình có 4 cạnh bằng nhau và 4 góc vuông là hình vuông.', explanation: 'Đúng rồi! Chiếc khăn tay có dạng hình vuông.' },
    { subLevel: 1, kind: 'identify_object_shape', visualKey: 'clock_circle', objectLabel: 'Mặt đồng hồ lớp 1', options: ['Hình vuông', 'Hình tròn', 'Hình tam giác', 'Hình chữ nhật'], correctAnswer: 'Hình tròn', prompt: 'Ôn tập Bài 40: Mặt chiếc đồng hồ treo tường không có góc nhọn mang dạng hình gì?', hint: 'Đường viền cong khép kín đều quanh tâm là hình tròn.', explanation: 'Chính xác! Mặt đồng hồ có dạng hình tròn.' },
    { subLevel: 1, kind: 'identify_object_shape', visualKey: 'sign_triangle', objectLabel: 'Biển báo giao thông', options: ['Hình vuông', 'Hình tròn', 'Hình tam giác', 'Hình chữ nhật'], correctAnswer: 'Hình tam giác', prompt: 'Ôn tập Bài 40: Biển báo có đúng 3 cạnh thẳng và 3 góc nhọn là hình gì?', hint: 'Hình có 3 cạnh là hình tam giác nhé!', explanation: 'Đúng rồi! Biển báo có dạng hình tam giác.' },
    { subLevel: 1, kind: 'identify_object_shape', visualKey: 'board_rect', objectLabel: 'Bảng đen lớp học', options: ['Hình vuông', 'Hình tròn', 'Hình tam giác', 'Hình chữ nhật'], correctAnswer: 'Hình chữ nhật', prompt: 'Ôn tập Bài 40: Tấm bảng đen có 2 cạnh dài bằng nhau và 2 cạnh ngắn bằng nhau là hình gì?', hint: 'Hình có 4 góc vuông, 2 cạnh dài và 2 cạnh ngắn là hình chữ nhật.', explanation: 'Chính xác! Bảng đen lớp học có dạng hình chữ nhật.' },
    { subLevel: 2, kind: 'identify_object_shape', visualKey: 'dice_cube', objectLabel: 'Viên xúc xắc', options: ['Khối lập phương', 'Khối hộp chữ nhật', 'Hình vuông', 'Hình tròn'], correctAnswer: 'Khối lập phương', prompt: 'Ôn tập Bài 40: Viên xúc xắc có 6 mặt đều là hình vuông bằng nhau thuộc khối gì?', hint: 'Khối có 6 mặt vuông bằng nhau là khối lập phương.', explanation: 'Đúng rồi! Viên xúc xắc có dạng khối lập phương.' },
    { subLevel: 2, kind: 'identify_object_shape', visualKey: 'milk_box', objectLabel: 'Hộp sữa tươi', options: ['Khối lập phương', 'Khối hộp chữ nhật', 'Hình chữ nhật', 'Hình tam giác'], correctAnswer: 'Khối hộp chữ nhật', prompt: 'Ôn tập Bài 40: Hộp sữa tươi thân cao có các mặt hình chữ nhật thuộc khối gì?', hint: 'Khối đứng có các mặt hình chữ nhật là khối hộp chữ nhật.', explanation: 'Chính xác! Hộp sữa tươi có dạng khối hộp chữ nhật.' },
    { subLevel: 2, kind: 'flat_vs_solid', visualKey: 'rubik_cube', objectLabel: 'Khối rubik', options: ['Hình phẳng', 'Khối lập phương', 'Hình tam giác', 'Hình tròn'], correctAnswer: 'Khối lập phương', prompt: 'Ôn tập Bài 40: Khối rubik cầm được trong tay, có 6 mặt vuông bằng nhau là hình gì?', hint: 'Rubik có độ dày 3 chiều và 6 mặt vuông bằng nhau.', explanation: 'Đúng rồi! Rubik là khối lập phương.' },
    { subLevel: 3, kind: 'count_composite', visualKey: 'scene_house', objectLabel: 'Ngôi nhà hình học', options: ['1 hình tam giác', '2 hình tam giác', '3 hình tam giác', '4 hình tam giác'], correctAnswer: '1 hình tam giác', prompt: 'Ôn tập Bài 40: Quan sát bức tranh ngôi nhà, có mấy hình tam giác làm mái nhà?', hint: 'Bé đếm phần mái nhọn ở trên cùng của ngôi nhà nhé!', explanation: 'Chính xác! Tranh ngôi nhà có đúng 1 hình tam giác.' },
    { subLevel: 3, kind: 'count_composite', visualKey: 'scene_train', objectLabel: 'Đoàn tàu hình học', options: ['2 hình tròn', '3 hình tròn', '4 hình tròn', '5 hình tròn'], correctAnswer: '4 hình tròn', prompt: 'Ôn tập Bài 40: Quan sát đoàn tàu hình học, có tất cả bao nhiêu bánh xe hình tròn?', hint: 'Bé đếm lần lượt từng bánh xe tròn dưới gầm tàu nhé!', explanation: 'Đúng rồi! Đoàn tàu có tất cả 4 hình tròn.' },
    { subLevel: 3, kind: 'count_composite', visualKey: 'scene_tree', objectLabel: 'Cây thông hình học', options: ['2 hình tam giác', '3 hình tam giác', '4 hình tam giác', '5 hình tam giác'], correctAnswer: '3 hình tam giác', prompt: 'Ôn tập Bài 40: Quan sát bức tranh cây thông, tán cây được ghép từ mấy hình tam giác?', hint: 'Đếm số tầng tán cây màu xanh từ trên xuống dưới nhé!', explanation: 'Chính xác! Cây thông có 3 hình tam giác.' },
  ],
  // Tuần 35: Ôn tập cuối năm (10 câu duy nhất khác hoàn toàn Tuần 34)
  35: [
    { subLevel: 1, kind: 'identify_object_shape', visualKey: 'wheel_circle', objectLabel: 'Bánh xe đạp', options: ['Hình vuông', 'Hình tròn', 'Hình tam giác', 'Hình chữ nhật'], correctAnswer: 'Hình tròn', prompt: 'Ôn tập cuối năm: Chiếc bánh xe đạp lăn tròn trên đường có dạng hình gì?', hint: 'Bánh xe có vành tròn đều để lăn êm ái.', explanation: 'Đúng rồi! Bánh xe đạp có dạng hình tròn.' },
    { subLevel: 1, kind: 'identify_object_shape', visualKey: 'flag_triangle', objectLabel: 'Lá cờ đuôi nheo', options: ['Hình vuông', 'Hình tròn', 'Hình tam giác', 'Hình chữ nhật'], correctAnswer: 'Hình tam giác', prompt: 'Ôn tập cuối năm: Lá cờ trang trí lễ bế giảng có 3 cạnh nhọn mang dạng hình gì?', hint: 'Đếm số cạnh của lá cờ: 1, 2, 3 cạnh.', explanation: 'Chính xác! Lá cờ có dạng hình tam giác.' },
    { subLevel: 1, kind: 'identify_object_shape', visualKey: 'door_rect', objectLabel: 'Cánh cửa lớp học', options: ['Hình vuông', 'Hình tròn', 'Hình tam giác', 'Hình chữ nhật'], correctAnswer: 'Hình chữ nhật', prompt: 'Ôn tập cuối năm: Cánh cửa ra vào lớp học cao và thẳng có dạng hình gì?', hint: 'Cánh cửa có 2 cạnh đứng dài hơn 2 cạnh ngang.', explanation: 'Đúng rồi! Cánh cửa có dạng hình chữ nhật.' },
    { subLevel: 2, kind: 'identify_object_shape', visualKey: 'gift_cube', objectLabel: 'Hộp quà vuông vức', options: ['Khối lập phương', 'Khối hộp chữ nhật', 'Hình vuông', 'Hình tam giác'], correctAnswer: 'Khối lập phương', prompt: 'Ôn tập cuối năm: Hộp quà tổng kết có 6 mặt đều là hình vuông bằng nhau là khối gì?', hint: '6 mặt vuông bằng nhau là đặc trưng của khối lập phương.', explanation: 'Chính xác! Hộp quà có dạng khối lập phương.' },
    { subLevel: 2, kind: 'identify_object_shape', visualKey: 'pencil_case_box', objectLabel: 'Hộp bút chữ nhật', options: ['Khối lập phương', 'Khối hộp chữ nhật', 'Hình chữ nhật', 'Hình tròn'], correctAnswer: 'Khối hộp chữ nhật', prompt: 'Ôn tập cuối năm: Chiếc hộp đựng bút dáng dài có 6 mặt hình chữ nhật là khối gì?', hint: 'Vật có 3 chiều dài, rộng, cao với các mặt chữ nhật là khối hộp chữ nhật.', explanation: 'Đúng rồi! Hộp bút có dạng khối hộp chữ nhật.' },
    { subLevel: 2, kind: 'flat_vs_solid', visualKey: 'brick_box', objectLabel: 'Viên gạch xây tường', options: ['Hình phẳng', 'Khối hộp chữ nhật', 'Khối lập phương', 'Hình tròn'], correctAnswer: 'Khối hộp chữ nhật', prompt: 'Ôn tập cuối năm: Viên gạch xây tường dày dặn, dáng dài có các mặt hình chữ nhật là gì?', hint: 'Viên gạch là vật khối chữ nhật, không phải hình phẳng mỏng.', explanation: 'Chính xác! Viên gạch có dạng khối hộp chữ nhật.' },
    { subLevel: 2, kind: 'flat_vs_solid', visualKey: 'paper_flat_square', objectLabel: 'Tờ giấy gấp thủ công', options: ['Hình vuông (hình phẳng)', 'Khối lập phương', 'Khối hộp chữ nhật', 'Hình tròn'], correctAnswer: 'Hình vuông (hình phẳng)', prompt: 'Ôn tập cuối năm: Tờ giấy thủ công mỏng dẹt, có 4 cạnh bằng nhau là hình gì?', hint: 'Tờ giấy mỏng phẳng 4 cạnh bằng nhau là hình vuông.', explanation: 'Đúng rồi! Tờ giấy thủ công là hình vuông (hình phẳng).' },
    { subLevel: 3, kind: 'count_composite', visualKey: 'scene_rocket', objectLabel: 'Tên lửa vũ trụ', options: ['2 hình tam giác', '3 hình tam giác', '4 hình tam giác', '5 hình tam giác'], correctAnswer: '3 hình tam giác', prompt: 'Ôn tập cuối năm: Quan sát tên lửa hình học, có tất cả mấy hình tam giác (mũi và hai cánh)?', hint: 'Đếm 1 mũi tên lửa ở trên và 2 cánh ở hai bên nhé!', explanation: 'Chính xác! Tên lửa có tất cả 3 hình tam giác.' },
    { subLevel: 3, kind: 'count_composite', visualKey: 'scene_robot', objectLabel: 'Chú rô-bốt thông minh', options: ['2 hình vuông', '3 hình vuông', '4 hình vuông', '5 hình vuông'], correctAnswer: '2 hình vuông', prompt: 'Ôn tập cuối năm: Quan sát chú rô-bốt hình học, có mấy hình vuông (phần đầu và phần thân)?', hint: 'Đếm hình vuông lớn ở thân và hình vuông nhỏ ở đầu rô-bốt nhé!', explanation: 'Đúng rồi! Rô-bốt có 2 hình vuông.' },
    { subLevel: 3, kind: 'count_composite', visualKey: 'scene_truck', objectLabel: 'Xe tải chở hàng', options: ['1 hình tròn', '2 hình tròn', '3 hình tròn', '4 hình tròn'], correctAnswer: '2 hình tròn', prompt: 'Ôn tập cuối năm: Quan sát chiếc xe tải hình học, có mấy bánh xe hình tròn?', hint: 'Bé đếm số bánh xe hình tròn dưới thân xe tải nhé!', explanation: 'Chính xác! Xe tải có 2 hình tròn.' },
  ],
};

export const MATH24_WEEKLY_HK2: (GeometryDetectiveQuestion & { week: number; semester: 'hk2' })[] =
  Object.entries(MATH24_HK2_SPECS_BY_WEEK).flatMap(([wStr, specs]) => {
    const week = Number(wStr);
    return specs.map((item, idx) => ({
      id: `m24-hk2-w${week}-${idx + 1}`,
      week,
      semester: 'hk2' as const,
      ...item,
    }));
  });

// ============================================================================
// 9. MATH-25: LỊCH TUẦN CỦA BÉ (Tuần 31–35, khóa Tuần 19–30; 6 câu/tuần = 30 câu)
// ============================================================================
const WEEK_SCHEDULES: Record<number, WeeklyScheduleActivity[]> = {
  31: [
    { day: 'Thứ Hai', icon: '🚩', label: 'Chào cờ' },
    { day: 'Thứ Ba', icon: '🏃', label: 'Thể dục' },
    { day: 'Thứ Tư', icon: '🎨', label: 'Mỹ thuật' },
    { day: 'Thứ Năm', icon: '🎵', label: 'Âm nhạc' },
    { day: 'Thứ Sáu', icon: '📚', label: 'Thư viện' },
    { day: 'Thứ Bảy', icon: '⚽', label: 'Chơi bóng' },
    { day: 'Chủ Nhật', icon: '🏡', label: 'Thăm ông bà' },
  ],
  32: [
    { day: 'Thứ Hai', icon: '🌱', label: 'Tưới hoa' },
    { day: 'Thứ Ba', icon: '📖', label: 'Đọc truyện' },
    { day: 'Thứ Tư', icon: '🏊', label: 'Học bơi' },
    { day: 'Thứ Năm', icon: '🧩', label: 'Xếp hình' },
    { day: 'Thứ Sáu', icon: '🧹', label: 'Trực nhật' },
    { day: 'Thứ Bảy', icon: '🚲', label: 'Đạp xe' },
    { day: 'Chủ Nhật', icon: '🛍️', label: 'Đi siêu thị' },
  ],
  33: [
    { day: 'Thứ Hai', icon: '🔢', label: 'Đố vui Toán' },
    { day: 'Thứ Ba', icon: '✍️', label: 'Luyện chữ' },
    { day: 'Thứ Tư', icon: '🎤', label: 'Kể chuyện' },
    { day: 'Thứ Năm', icon: '✂️', label: 'Thủ công' },
    { day: 'Thứ Sáu', icon: '🌻', label: 'Chăm vườn' },
    { day: 'Thứ Bảy', icon: '🪁', label: 'Thả diều' },
    { day: 'Chủ Nhật', icon: '🍰', label: 'Làm bánh' },
  ],
  34: [
    { day: 'Thứ Hai', icon: '📐', label: 'Đo độ dài' },
    { day: 'Thứ Ba', icon: '🔷', label: 'Ghép hình' },
    { day: 'Thứ Tư', icon: '⏰', label: 'Xem giờ' },
    { day: 'Thứ Năm', icon: '🎭', label: 'Đóng kịch' },
    { day: 'Thứ Sáu', icon: '🏆', label: 'Thi đua tổ' },
    { day: 'Thứ Bảy', icon: '🌳', label: 'Đi công viên' },
    { day: 'Chủ Nhật', icon: '🎬', label: 'Xem hoạt hình' },
  ],
  35: [
    { day: 'Thứ Hai', icon: '📝', label: 'Ôn tập Toán' },
    { day: 'Thứ Ba', icon: '📘', label: 'Ôn Tiếng Việt' },
    { day: 'Thứ Tư', icon: '🎶', label: 'Tập văn nghệ' },
    { day: 'Thứ Năm', icon: '🎁', label: 'Chuẩn bị quà' },
    { day: 'Thứ Sáu', icon: '🎉', label: 'Lễ tổng kết' },
    { day: 'Thứ Bảy', icon: '🍦', label: 'Ăn kem hè' },
    { day: 'Chủ Nhật', icon: '🏖️', label: 'Đi du lịch' },
  ],
};

interface WeekCalQSpec {
  subLevel: 1 | 2 | 3;
  todayDay: WeekdayName;
  prompt: string;
  correctAnswer: string;
  options: [string, string, string, string];
  hint: string;
  explanation: string;
}

const MATH25_HK2_SPECS_BY_WEEK: Record<number, WeekCalQSpec[]> = {
  31: [
    { subLevel: 1, todayDay: 'Thứ Hai', prompt: 'Tuần 31: Hôm nay là Thứ Hai, bé đi Chào cờ. Hỏi ngày mai bé có hoạt động gì?', correctAnswer: 'Thể dục', options: ['Thể dục', 'Mỹ thuật', 'Âm nhạc', 'Thư viện'], hint: 'Xem ô liền sau Thứ Hai là Thứ Ba có hoạt động nào nhé!', explanation: 'Đúng rồi! Thứ Ba bé có tiết Thể dục.' },
    { subLevel: 1, todayDay: 'Thứ Tư', prompt: 'Tuần 31: Hôm nay là Thứ Tư, bé học Mỹ thuật. Hỏi hôm qua là thứ mấy?', correctAnswer: 'Thứ Ba', options: ['Thứ Hai', 'Thứ Ba', 'Thứ Năm', 'Thứ Sáu'], hint: 'Ô đứng liền trước Thứ Tư là Thứ Ba.', explanation: 'Chính xác! Hôm qua là Thứ Ba.' },
    { subLevel: 2, todayDay: 'Thứ Năm', prompt: 'Tuần 31: Nhìn bảng lịch, bé đi đọc sách ở Thư viện vào thứ mấy?', correctAnswer: 'Thứ Sáu', options: ['Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'], hint: 'Tìm biểu tượng quyển sách (Thư viện) trên bảng lịch tuần nhé!', explanation: 'Đúng rồi! Bé đi Thư viện vào Thứ Sáu.' },
    { subLevel: 2, todayDay: 'Thứ Sáu', prompt: 'Tuần 31: Hôm nay là Thứ Sáu. Hỏi ngày mai cuối tuần bé có hoạt động gì?', correctAnswer: 'Chơi bóng', options: ['Chơi bóng', 'Thăm ông bà', 'Thể dục', 'Âm nhạc'], hint: 'Ngày mai là Thứ Bảy, bé xem ô Thứ Bảy nhé!', explanation: 'Chính xác! Thứ Bảy bé đi Chơi bóng.' },
    { subLevel: 3, todayDay: 'Thứ Bảy', prompt: 'Tuần 31: Hôm nay là Thứ Bảy. Hỏi hôm qua bé đã làm gì và ngày mai bé sẽ đi đâu?', correctAnswer: 'Thăm ông bà vào ngày mai', options: ['Thăm ông bà vào ngày mai', 'Chào cờ vào ngày mai', 'Mỹ thuật vào ngày mai', 'Âm nhạc vào ngày mai'], hint: 'Ngày mai của Thứ Bảy là Chủ Nhật nhé!', explanation: 'Đúng rồi! Chủ Nhật ngày mai bé đi Thăm ông bà.' },
    { subLevel: 3, todayDay: 'Thứ Ba', prompt: 'Tuần 31: Hôm nay là Thứ Ba. Hai ngày nữa là thứ mấy và bé có tiết gì?', correctAnswer: 'Thứ Năm – Âm nhạc', options: ['Thứ Tư – Mỹ thuật', 'Thứ Năm – Âm nhạc', 'Thứ Sáu – Thư viện', 'Thứ Hai – Chào cờ'], hint: 'Đếm thêm 2 ngày sau Thứ Ba: Thứ Tư -> Thứ Năm.', explanation: 'Chính xác! Hai ngày nữa là Thứ Năm có tiết Âm nhạc.' },
  ],
  32: [
    { subLevel: 1, todayDay: 'Thứ Hai', prompt: 'Tuần 32: Hôm nay là Thứ Hai bé Tưới hoa. Hỏi ngày mai là thứ mấy?', correctAnswer: 'Thứ Ba', options: ['Thứ Ba', 'Thứ Tư', 'Chủ Nhật', 'Thứ Sáu'], hint: 'Ngay sau Thứ Hai là Thứ Ba.', explanation: 'Đúng rồi! Ngày mai là Thứ Ba.' },
    { subLevel: 1, todayDay: 'Thứ Tư', prompt: 'Tuần 32: Nhìn lịch tuần, bé đi Học bơi vào thứ mấy?', correctAnswer: 'Thứ Tư', options: ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm'], hint: 'Tìm biểu tượng bơi lội trên lịch tuần nhé!', explanation: 'Chính xác! Bé Học bơi vào Thứ Tư.' },
    { subLevel: 2, todayDay: 'Thứ Năm', prompt: 'Tuần 32: Hôm nay là Thứ Năm bé Xếp hình. Hỏi hôm qua bé đã tham gia hoạt động gì?', correctAnswer: 'Học bơi', options: ['Học bơi', 'Đọc truyện', 'Trực nhật', 'Đạp xe'], hint: 'Hôm qua của Thứ Năm là Thứ Tư nhé!', explanation: 'Đúng rồi! Thứ Tư hôm qua bé đã Học bơi.' },
    { subLevel: 2, todayDay: 'Thứ Sáu', prompt: 'Tuần 32: Hôm nay là Thứ Sáu bé Trực nhật. Hỏi ngày mai bé làm gì?', correctAnswer: 'Đạp xe', options: ['Đạp xe', 'Đi siêu thị', 'Xếp hình', 'Tưới hoa'], hint: 'Ngày mai của Thứ Sáu là Thứ Bảy.', explanation: 'Chính xác! Thứ Bảy bé đi Đạp xe.' },
    { subLevel: 3, todayDay: 'Chủ Nhật', prompt: 'Tuần 32: Hôm nay là Chủ Nhật bé Đi siêu thị. Hỏi hôm qua là thứ mấy?', correctAnswer: 'Thứ Bảy', options: ['Thứ Sáu', 'Thứ Bảy', 'Thứ Hai', 'Thứ Năm'], hint: 'Liền trước Chủ Nhật là Thứ Bảy.', explanation: 'Đúng rồi! Hôm qua là Thứ Bảy.' },
    { subLevel: 3, todayDay: 'Thứ Ba', prompt: 'Tuần 32: Hôm nay là Thứ Ba. Hai ngày nữa bé sẽ tham gia hoạt động nào?', correctAnswer: 'Xếp hình', options: ['Học bơi', 'Xếp hình', 'Trực nhật', 'Tưới hoa'], hint: 'Thứ Ba + 2 ngày = Thứ Năm, xem ô Thứ Năm nhé!', explanation: 'Chính xác! Thứ Năm bé chơi Xếp hình.' },
  ],
  33: [
    { subLevel: 1, todayDay: 'Thứ Hai', prompt: 'Tuần 33: Hôm nay là Thứ Hai bé chơi Đố vui Toán. Ngày mai bé có hoạt động gì?', correctAnswer: 'Luyện chữ', options: ['Luyện chữ', 'Kể chuyện', 'Thủ công', 'Chăm vườn'], hint: 'Xem ô Thứ Ba ngay sau Thứ Hai nhé!', explanation: 'Đúng rồi! Thứ Ba bé Luyện chữ.' },
    { subLevel: 1, todayDay: 'Thứ Tư', prompt: 'Tuần 33: Bé làm Thủ công vào thứ mấy trong tuần?', correctAnswer: 'Thứ Năm', options: ['Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu'], hint: 'Tìm biểu tượng chiếc kéo (Thủ công) trên lịch nhé!', explanation: 'Chính xác! Bé học Thủ công vào Thứ Năm.' },
    { subLevel: 2, todayDay: 'Thứ Sáu', prompt: 'Tuần 33: Hôm nay là Thứ Sáu bé Chăm vườn. Hỏi hôm qua là thứ mấy?', correctAnswer: 'Thứ Năm', options: ['Thứ Tư', 'Thứ Năm', 'Thứ Bảy', 'Thứ Ba'], hint: 'Ô đứng liền trước Thứ Sáu là Thứ Năm.', explanation: 'Đúng rồi! Hôm qua là Thứ Năm.' },
    { subLevel: 2, todayDay: 'Thứ Bảy', prompt: 'Tuần 33: Hôm nay là Thứ Bảy bé đi Thả diều. Hỏi ngày mai Chủ Nhật bé làm gì?', correctAnswer: 'Làm bánh', options: ['Làm bánh', 'Chăm vườn', 'Kể chuyện', 'Đố vui Toán'], hint: 'Xem ô Chủ Nhật bên cạnh Thứ Bảy nhé!', explanation: 'Chính xác! Chủ Nhật bé cùng mẹ Làm bánh.' },
    { subLevel: 3, todayDay: 'Thứ Tư', prompt: 'Tuần 33: Hôm nay là Thứ Tư. Hai ngày nữa là thứ mấy và bé làm gì?', correctAnswer: 'Thứ Sáu – Chăm vườn', options: ['Thứ Năm – Thủ công', 'Thứ Sáu – Chăm vườn', 'Thứ Bảy – Thả diều', 'Thứ Ba – Luyện chữ'], hint: 'Thứ Tư -> Thứ Năm -> Thứ Sáu.', explanation: 'Đúng rồi! Thứ Sáu bé Chăm vườn.' },
    { subLevel: 3, todayDay: 'Thứ Năm', prompt: 'Tuần 33: Hôm nay là Thứ Năm. Hỏi hai ngày trước bé đã có hoạt động gì?', correctAnswer: 'Luyện chữ', options: ['Đố vui Toán', 'Luyện chữ', 'Kể chuyện', 'Thả diều'], hint: 'Lùi 2 ngày từ Thứ Năm: Thứ Tư -> Thứ Ba.', explanation: 'Chính xác! Thứ Ba bé đã Luyện chữ.' },
  ],
  34: [
    { subLevel: 1, todayDay: 'Thứ Hai', prompt: 'Tuần 34: Hôm nay là Thứ Hai bé thực hành Đo độ dài. Ngày mai bé làm gì?', correctAnswer: 'Ghép hình', options: ['Ghép hình', 'Xem giờ', 'Đóng kịch', 'Thi đua tổ'], hint: 'Xem ô Thứ Ba liền sau Thứ Hai nhé!', explanation: 'Đúng rồi! Thứ Ba bé học Ghép hình.' },
    { subLevel: 1, todayDay: 'Thứ Tư', prompt: 'Tuần 34: Nhìn bảng lịch, bé thực hành Xem giờ vào thứ mấy?', correctAnswer: 'Thứ Tư', options: ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm'], hint: 'Tìm biểu tượng đồng hồ (Xem giờ) trên lịch nhé!', explanation: 'Chính xác! Bé thực hành Xem giờ vào Thứ Tư.' },
    { subLevel: 2, todayDay: 'Thứ Năm', prompt: 'Tuần 34: Hôm nay là Thứ Năm bé Đóng kịch. Ngày mai bé có hoạt động gì?', correctAnswer: 'Thi đua tổ', options: ['Thi đua tổ', 'Đi công viên', 'Xem giờ', 'Ghép hình'], hint: 'Ngày mai của Thứ Năm là Thứ Sáu.', explanation: 'Đúng rồi! Thứ Sáu lớp có Thi đua tổ.' },
    { subLevel: 2, todayDay: 'Chủ Nhật', prompt: 'Tuần 34: Hôm nay là Chủ Nhật bé Xem hoạt hình. Hỏi hôm qua bé đã đi đâu?', correctAnswer: 'Đi công viên', options: ['Đi công viên', 'Thi đua tổ', 'Đóng kịch', 'Đo độ dài'], hint: 'Hôm qua của Chủ Nhật là Thứ Bảy.', explanation: 'Chính xác! Thứ Bảy bé đã Đi công viên.' },
    { subLevel: 3, todayDay: 'Thứ Ba', prompt: 'Tuần 34: Hôm nay là Thứ Ba. Hai ngày nữa là thứ mấy và bé tham gia gì?', correctAnswer: 'Thứ Năm – Đóng kịch', options: ['Thứ Tư – Xem giờ', 'Thứ Năm – Đóng kịch', 'Thứ Sáu – Thi đua tổ', 'Thứ Hai – Đo độ dài'], hint: 'Thứ Ba + 2 ngày là Thứ Năm nhé!', explanation: 'Đúng rồi! Thứ Năm bé Đóng kịch.' },
    { subLevel: 3, todayDay: 'Thứ Sáu', prompt: 'Tuần 34: Hôm nay là Thứ Sáu. Hỏi hai ngày nữa là ngày nào?', correctAnswer: 'Chủ Nhật', options: ['Thứ Bảy', 'Chủ Nhật', 'Thứ Hai', 'Thứ Năm'], hint: 'Thứ Sáu -> Thứ Bảy -> Chủ Nhật.', explanation: 'Chính xác! Hai ngày nữa là Chủ Nhật.' },
  ],
  35: [
    { subLevel: 1, todayDay: 'Thứ Hai', prompt: 'Tuần 35: Hôm nay là Thứ Hai bé Ôn tập Toán. Ngày mai bé ôn môn gì?', correctAnswer: 'Ôn Tiếng Việt', options: ['Ôn Tiếng Việt', 'Tập văn nghệ', 'Chuẩn bị quà', 'Lễ tổng kết'], hint: 'Xem ô Thứ Ba ngay sau Thứ Hai nhé!', explanation: 'Đúng rồi! Thứ Ba bé Ôn Tiếng Việt.' },
    { subLevel: 1, todayDay: 'Thứ Năm', prompt: 'Tuần 35: Nhìn lịch tuần cuối năm, Lễ tổng kết diễn ra vào thứ mấy?', correctAnswer: 'Thứ Sáu', options: ['Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'], hint: 'Tìm biểu tượng chúc mừng (Lễ tổng kết) nhé!', explanation: 'Chính xác! Lễ tổng kết vào Thứ Sáu.' },
    { subLevel: 2, todayDay: 'Thứ Tư', prompt: 'Tuần 35: Hôm nay là Thứ Tư bé Tập văn nghệ. Hỏi ngày mai bé làm gì?', correctAnswer: 'Chuẩn bị quà', options: ['Chuẩn bị quà', 'Lễ tổng kết', 'Ôn Tiếng Việt', 'Ăn kem hè'], hint: 'Xem ô Thứ Năm liền sau Thứ Tư nhé!', explanation: 'Đúng rồi! Thứ Năm lớp Chuẩn bị quà.' },
    { subLevel: 2, todayDay: 'Thứ Sáu', prompt: 'Tuần 35: Hôm nay là Thứ Sáu dự Lễ tổng kết. Hỏi ngày mai Thứ Bảy bé làm gì?', correctAnswer: 'Ăn kem hè', options: ['Ăn kem hè', 'Đi du lịch', 'Tập văn nghệ', 'Ôn tập Toán'], hint: 'Xem ô Thứ Bảy liền sau Thứ Sáu nhé!', explanation: 'Chính xác! Thứ Bảy bé đi Ăn kem hè.' },
    { subLevel: 3, todayDay: 'Thứ Sáu', prompt: 'Tuần 35: Hôm nay là Thứ Sáu. Hai ngày nữa cả nhà đi du lịch vào ngày nào?', correctAnswer: 'Chủ Nhật', options: ['Thứ Bảy', 'Chủ Nhật', 'Thứ Hai', 'Thứ Năm'], hint: 'Sau Thứ Sáu 2 ngày là Chủ Nhật.', explanation: 'Đúng rồi! Cả nhà đi du lịch vào Chủ Nhật.' },
    { subLevel: 3, todayDay: 'Thứ Năm', prompt: 'Tuần 35: Hôm nay là Thứ Năm. Hỏi hai ngày trước bé đã ôn tập môn nào?', correctAnswer: 'Ôn Tiếng Việt', options: ['Ôn tập Toán', 'Ôn Tiếng Việt', 'Tập văn nghệ', 'Lễ tổng kết'], hint: 'Lùi 2 ngày từ Thứ Năm là Thứ Ba.', explanation: 'Chính xác! Thứ Ba bé đã Ôn Tiếng Việt.' },
  ],
};

export const MATH25_WEEKLY_HK2: (WeeklyCalendarQuestion & { week: number; semester: 'hk2' })[] =
  Object.entries(MATH25_HK2_SPECS_BY_WEEK).flatMap(([wStr, specs]) => {
    const week = Number(wStr);
    const schedule = WEEK_SCHEDULES[week];
    return specs.map((item, idx) => ({
      id: `m25-hk2-w${week}-${idx + 1}`,
      week,
      semester: 'hk2' as const,
      subLevel: item.subLevel,
      todayDay: item.todayDay,
      schedule,
      options: [...item.options],
      correctAnswer: item.correctAnswer,
      prompt: item.prompt,
      hint: item.hint,
      explanation: item.explanation,
    }));
  });
