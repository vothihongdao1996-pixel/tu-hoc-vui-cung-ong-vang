/**
 * Curriculum Data - GDPT 2018 Lớp 1 (Bộ sách Kết nối tri thức với cuộc sống)
 * Chuẩn hóa theo Kế hoạch giáo dục khối 1 - Trường Tiểu học Trần Đại Nghĩa (năm học 2026–2027)
 * Full 52 interactive educational games specifications (25 Toán, 27 Tiếng Việt)
 * Học kì I: Tuần 1 – Tuần 18 | Học kì II: Tuần 19 – Tuần 35
 */

import { DifficultyLevel, GameDefinition, Semester, Subject } from '../types';

export const ALL_GAMES: GameDefinition[] = [
  // ====================== MÔN TOÁN (25 TRÒ) ======================
  // Nhóm 1 – Vườn số kỳ diệu
  {
    id: 'math-1',
    subject: 'math',
    number: 1,
    groupName: 'Nhóm 1 – Vườn số kỳ diệu',
    name: 'Bé vui đếm số',
    description: 'Đếm các đồ vật sinh động (chú ong, dâu tây, cà rốt, bông hoa) và chọn số lượng chính xác.',
    scene: 'Vườn số kỳ diệu',
    icon: '🔢',
    isAvailableInPhase1: true,
    defaultLevel: 1,
    curriculumTopic: 'Các số từ 0 đến 10',
    week: 2,
    semesters: ['hk1'],
    semesterWeeks: { hk1: 'Tuần 1–18' },
    semesterTopics: { hk1: 'Các số từ 0 đến 10' },
  },
  {
    id: 'math-2',
    subject: 'math',
    number: 2,
    groupName: 'Nhóm 1 – Vườn số kỳ diệu',
    name: 'Tìm số còn thiếu',
    description: 'Quan sát dãy số trên các toa tàu Ong Vàng và điền số còn thiếu vào chỗ trống.',
    scene: 'Chuyến tàu tri thức',
    icon: '🚂',
    isAvailableInPhase1: true,
    defaultLevel: 1,
    curriculumTopic: 'Thứ tự các số',
    week: 3,
    semesters: ['hk1', 'hk2'],
    semesterWeeks: { hk1: 'Tuần 1–18', hk2: 'Tuần 19–22' },
    semesterTopics: {
      hk1: 'Thứ tự các số từ 0 đến 10',
      hk2: 'Dãy số và bảng các số đến 100',
    },
  },
  {
    id: 'math-3',
    subject: 'math',
    number: 3,
    groupName: 'Nhóm 1 – Vườn số kỳ diệu',
    name: 'Ghép số với nhóm đồ vật',
    description: 'Kéo thả thẻ số nối liền với nhóm hình có số lượng tương ứng.',
    scene: 'Nông trại vui vẻ',
    icon: '🍎',
    isAvailableInPhase1: true,
    defaultLevel: 1,
    curriculumTopic: 'Số và lượng tương ứng (0–10)',
    week: 3,
    semesters: ['hk1'],
    semesterWeeks: { hk1: 'Tuần 1–18' },
    semesterTopics: { hk1: 'Số và lượng tương ứng trong phạm vi 10' },
  },

  // Nhóm 2 – Rừng so sánh
  {
    id: 'math-4',
    subject: 'math',
    number: 4,
    groupName: 'Nhóm 2 – Rừng so sánh',
    name: 'Ai nhiều hơn, ai ít hơn?',
    description: 'So sánh số lượng hai bên bập bênh quả ngọt và xác định nhóm nhiều hơn, ít hơn.',
    scene: 'Rừng so sánh',
    icon: '⚖️',
    isAvailableInPhase1: true,
    defaultLevel: 1,
    curriculumTopic: 'Nhiều hơn, ít hơn, bằng nhau',
    week: 3,
    semesters: ['hk1'],
    semesterWeeks: { hk1: 'Tuần 3–18' },
    semesterTopics: { hk1: 'Nhiều hơn, ít hơn, bằng nhau' },
  },
  {
    id: 'math-5',
    subject: 'math',
    number: 5,
    groupName: 'Nhóm 2 – Rừng so sánh',
    name: 'Điền dấu so sánh',
    description: 'Chọn và đặt đúng các dấu lớn hơn (>), bé hơn (<) hoặc bằng (=) vào ô trống.',
    scene: 'Đảo kho báu',
    icon: '🔣',
    isAvailableInPhase1: true,
    defaultLevel: 2,
    curriculumTopic: 'So sánh các số trong phạm vi 10 & 100',
    week: 4,
    semesters: ['hk1', 'hk2'],
    semesterWeeks: { hk1: 'Tuần 4–18', hk2: 'Tuần 21' },
    semesterTopics: {
      hk1: 'So sánh số trong phạm vi 10',
      hk2: 'So sánh số có hai chữ số đến 100',
    },
  },
  {
    id: 'math-6',
    subject: 'math',
    number: 6,
    groupName: 'Nhóm 2 – Rừng so sánh',
    name: 'Sắp xếp các số',
    description: 'Xếp các chú ong mang số theo thứ tự từ bé đến lớn hoặc từ lớn đến bé.',
    scene: 'Đường đua kiến thức',
    icon: '📊',
    isAvailableInPhase1: true,
    defaultLevel: 2,
    curriculumTopic: 'Thứ tự các số',
    week: 5,
    semesters: ['hk1', 'hk2'],
    semesterWeeks: { hk1: 'Tuần 4–18', hk2: 'Tuần 21–22' },
    semesterTopics: {
      hk1: 'Sắp xếp các số trong phạm vi 10',
      hk2: 'Sắp xếp các số có hai chữ số đến 100',
    },
  },

  // Nhóm 3 – Thành phố phép tính
  {
    id: 'math-7',
    subject: 'math',
    number: 7,
    groupName: 'Nhóm 3 – Thành phố phép tính',
    name: 'Thử tài cộng',
    description: 'Thực hiện phép cộng trực quan bằng hũ mật ong trong phạm vi 10 và không nhớ đến 100.',
    scene: 'Thành phố phép tính',
    icon: '➕',
    isAvailableInPhase1: true,
    defaultLevel: 1,
    curriculumTopic: 'Phép cộng trong phạm vi 10 & không nhớ đến 100',
    week: 10,
    semesters: ['hk1', 'hk2'],
    semesterWeeks: { hk1: 'Tuần 9–18', hk2: 'Tuần 25–26' },
    semesterTopics: {
      hk1: 'Phép cộng trong phạm vi 10',
      hk2: 'Phép cộng không nhớ trong phạm vi 100',
    },
  },
  {
    id: 'math-8',
    subject: 'math',
    number: 8,
    groupName: 'Nhóm 3 – Thành phố phép tính',
    name: 'Cao thủ trừ',
    description: 'Thực hiện phép tính trừ bằng số và hình ảnh minh họa bớt dần.',
    scene: 'Thành phố phép tính',
    icon: '➖',
    isAvailableInPhase1: true,
    defaultLevel: 1,
    curriculumTopic: 'Phép trừ trong phạm vi 10 & không nhớ đến 100',
    week: 12,
    semesters: ['hk1', 'hk2'],
    semesterWeeks: { hk1: 'Tuần 11–18', hk2: 'Tuần 26–28' },
    semesterTopics: {
      hk1: 'Phép trừ trong phạm vi 10',
      hk2: 'Phép trừ không nhớ trong phạm vi 100',
    },
  },
  {
    id: 'math-9',
    subject: 'math',
    number: 9,
    groupName: 'Nhóm 3 – Thành phố phép tính',
    name: 'Tìm phép tính đúng',
    description: 'Quan sát tranh tình huống (chim đậu trên cành, cá bơi) và chọn phép tính phù hợp.',
    scene: 'Khu rừng phép thuật',
    icon: '🎯',
    isAvailableInPhase1: true,
    defaultLevel: 2,
    curriculumTopic: 'Phép tính phù hợp với tranh',
    week: 13,
    semesters: ['hk1', 'hk2'],
    semesterWeeks: { hk1: 'Tuần 9–18', hk2: 'Tuần 25–29' },
    semesterTopics: {
      hk1: 'Phép tính phù hợp với tranh (phạm vi 10)',
      hk2: 'Phép tính không nhớ theo tình huống (phạm vi 100)',
    },
  },

  // Nhóm 4 – Đảo khám phá Toán học
  {
    id: 'math-10',
    subject: 'math',
    number: 10,
    groupName: 'Nhóm 4 – Đảo khám phá Toán học',
    name: 'Săn tìm hình học',
    description: 'Nhận biết hình vuông, hình tròn, hình tam giác, hình chữ nhật trong thế giới thực.',
    scene: 'Đảo kho báu',
    icon: '🔷',
    isAvailableInPhase1: true,
    defaultLevel: 1,
    curriculumTopic: 'Hình vuông, hình tròn, hình tam giác, hình chữ nhật',
    week: 7,
    semesters: ['hk1'],
    semesterWeeks: { hk1: 'Tuần 7–18' },
    semesterTopics: { hk1: 'Hình vuông, hình tròn, hình tam giác, hình chữ nhật' },
  },
  {
    id: 'math-11',
    subject: 'math',
    number: 11,
    groupName: 'Nhóm 4 – Đảo khám phá Toán học',
    name: 'Giải toán qua tranh',
    description: 'Đọc tranh tình huống toán học, chọn câu trả lời và đáp số phù hợp.',
    scene: 'Khu vườn đọc sách',
    icon: '🖼️',
    isAvailableInPhase1: true,
    defaultLevel: 2,
    curriculumTopic: 'Bài toán có lời văn qua tranh',
    week: 14,
    semesters: ['hk1', 'hk2'],
    semesterWeeks: { hk1: 'Tuần 9–18', hk2: 'Tuần 25–29' },
    semesterTopics: {
      hk1: 'Bài toán qua tranh trong phạm vi 10',
      hk2: 'Bài toán qua tranh không nhớ phạm vi 100',
    },
  },
  {
    id: 'math-12',
    subject: 'math',
    number: 12,
    groupName: 'Nhóm 4 – Đảo khám phá Toán học',
    name: 'Chinh phục thử thách Toán',
    description: 'Vòng thi ôn tập tổng hợp các nội dung đã học theo tiến độ học kì.',
    scene: 'Đường đua kiến thức',
    icon: '🏆',
    isAvailableInPhase1: true,
    defaultLevel: 3,
    curriculumTopic: 'Ôn tập tổng hợp theo học kì',
    week: 17,
    semesters: ['hk1', 'hk2'],
    semesterWeeks: { hk1: 'Tuần 1–18', hk2: 'Tuần 32–35' },
    semesterTopics: {
      hk1: 'Ôn tập tổng hợp cuối học kì I',
      hk2: 'Ôn tập tổng hợp cuối năm (phạm vi 100)',
    },
  },

  // Nhóm 5 – Thành phố số và hình
  {
    id: 'math-13',
    subject: 'math',
    number: 13,
    groupName: 'Nhóm 5 – Thành phố số và hình',
    name: 'Xây nhà số học',
    description: 'Phân tích và ghép số có 2 chữ số theo chục và đơn vị bằng các khối lập phương.',
    scene: 'Xưởng ghép hình',
    icon: '🧱',
    isAvailableInPhase1: true,
    defaultLevel: 2,
    curriculumTopic: 'Chục và đơn vị - Số có hai chữ số',
    week: 19,
    semesters: ['hk2'],
    semesterWeeks: { hk2: 'Tuần 19–20' },
    semesterTopics: { hk2: 'Số có hai chữ số – Chục và đơn vị' },
  },
  {
    id: 'math-14',
    subject: 'math',
    number: 14,
    groupName: 'Nhóm 5 – Thành phố số và hình',
    name: 'Chuyến tàu số đến 100',
    description: 'Đọc, viết, so sánh và sắp xếp các số đến 100 trên hành trình tàu hỏa.',
    scene: 'Chuyến tàu tri thức',
    icon: '💯',
    isAvailableInPhase1: true,
    defaultLevel: 2,
    curriculumTopic: 'Các số đến 100',
    week: 22,
    semesters: ['hk2'],
    semesterWeeks: { hk2: 'Tuần 19–22' },
    semesterTopics: { hk2: 'Bảng các số từ 1 đến 100' },
  },
  {
    id: 'math-15',
    subject: 'math',
    number: 15,
    groupName: 'Nhóm 5 – Thành phố số và hình',
    name: 'Bé làm kiến trúc sư',
    description: 'Nhận biết khối lập phương, khối hộp chữ nhật và ghép các hình khối.',
    scene: 'Thành phố phép tính',
    icon: '🏰',
    isAvailableInPhase1: true,
    defaultLevel: 2,
    curriculumTopic: 'Khối lập phương, khối hộp chữ nhật',
    week: 15,
    semesters: ['hk1'],
    semesterWeeks: { hk1: 'Tuần 15–18' },
    semesterTopics: { hk1: 'Bài 14: Khối lập phương, khối hộp chữ nhật' },
  },

  // Nhóm 6 – Nhà thám hiểm cuộc sống
  {
    id: 'math-16',
    subject: 'math',
    number: 16,
    groupName: 'Nhóm 6 – Nhà thám hiểm cuộc sống',
    name: 'Thước đo tài ba',
    description: 'Đo và đọc số đo độ dài vật dụng theo đơn vị xăng-ti-mét (cm).',
    scene: 'Trạm không gian',
    icon: '📏',
    isAvailableInPhase1: true,
    defaultLevel: 2,
    curriculumTopic: 'Đo độ dài - Đơn vị xăng-ti-mét',
    week: 23,
    semesters: ['hk2'],
    semesterWeeks: { hk2: 'Tuần 23–25' },
    semesterTopics: { hk2: 'Độ dài và đơn vị xăng-ti-mét (cm)' },
  },
  {
    id: 'math-17',
    subject: 'math',
    number: 17,
    groupName: 'Nhóm 6 – Nhà thám hiểm cuộc sống',
    name: 'Đồng hồ kỳ diệu',
    description: 'Quan sát kim ngắn và kim dài trên mặt đồng hồ để nhận biết giờ đúng.',
    scene: 'Ngôi nhà đồng hồ',
    icon: '⏰',
    isAvailableInPhase1: true,
    defaultLevel: 2,
    curriculumTopic: 'Thời gian - Xem đồng hồ giờ đúng',
    week: 30,
    semesters: ['hk2'],
    semesterWeeks: { hk2: 'Tuần 30–31' },
    semesterTopics: { hk2: 'Xem giờ đúng trên đồng hồ' },
  },
  {
    id: 'math-18',
    subject: 'math',
    number: 18,
    groupName: 'Nhóm 6 – Nhà thám hiểm cuộc sống',
    name: 'Lịch của bé',
    description: 'Nhận biết các ngày trong tuần (Thứ Hai đến Chủ Nhật) và xem tờ lịch ngày.',
    scene: 'Ngôi nhà đồng hồ',
    icon: '📅',
    isAvailableInPhase1: true,
    defaultLevel: 2,
    curriculumTopic: 'Ngày trong tuần - Đọc lịch',
    week: 31,
    semesters: ['hk2'],
    semesterWeeks: { hk2: 'Tuần 30–31' },
    semesterTopics: { hk2: 'Các ngày trong tuần và xem tờ lịch' },
  },
  {
    id: 'math-19',
    subject: 'math',
    number: 19,
    groupName: 'Nhóm 6 – Nhà thám hiểm cuộc sống',
    name: 'Robot tìm đường',
    description: 'Xác định vị trí trên - dưới, trái - phải, trước - sau, ở giữa để dẫn đường robot.',
    scene: 'Thế giới robot',
    icon: '🤖',
    isAvailableInPhase1: true,
    defaultLevel: 2,
    curriculumTopic: 'Vị trí, định hướng trong không gian',
    week: 16,
    semesters: ['hk1'],
    semesterWeeks: { hk1: 'Tuần 16–18' },
    semesterTopics: { hk1: 'Bài 15: Vị trí, định hướng trong không gian' },
  },
  {
    id: 'math-20',
    subject: 'math',
    number: 20,
    groupName: 'Nhóm 6 – Nhà thám hiểm cuộc sống',
    name: 'Siêu thị Ong Vàng',
    description: 'Vận dụng phép cộng, phép trừ trong tình huống mua sắm giả lập đồ dùng học tập tại siêu thị Ong Vàng.',
    scene: 'Siêu thị Ong Vàng',
    icon: '🛒',
    isAvailableInPhase1: true,
    defaultLevel: 3,
    curriculumTopic: 'Vận dụng cộng, trừ qua tình huống mua sắm giả lập',
    week: 18,
    semesters: ['hk1', 'hk2'],
    semesterWeeks: { hk1: 'Tuần 9–18', hk2: 'Tuần 28–34' },
    semesterTopics: {
      hk1: 'Mua sắm giả lập trong phạm vi 10 đồng',
      hk2: 'Mua sắm giả lập trong phạm vi 100 đồng (không nhớ)',
    },
  },
  {
    id: 'math-21',
    subject: 'math',
    number: 21,
    groupName: 'Nhóm 6 – Nhà thám hiểm cuộc sống',
    name: 'Một ngày của bé',
    description: 'Vận dụng xem đồng hồ giờ đúng gắn với lịch sinh hoạt thức dậy, đi học, ăn cơm, vui chơi và đi ngủ của bé.',
    scene: 'Ngôi nhà đồng hồ',
    icon: '🌞',
    isAvailableInPhase1: true,
    defaultLevel: 3,
    curriculumTopic: 'Vận dụng xem đồng hồ giờ đúng trong sinh hoạt hằng ngày',
    week: 30,
    semesters: ['hk2'],
    semesterWeeks: { hk2: 'Tuần 30–32' },
    semesterTopics: { hk2: 'Vận dụng xem đồng hồ giờ đúng' },
  },
  {
    id: 'math-22',
    subject: 'math',
    number: 22,
    groupName: 'Nhóm 6 – Nhà thám hiểm cuộc sống',
    name: 'Bé chia sẻ cùng bạn',
    description: 'Vận dụng phép cộng, phép trừ giải quyết các tình huống chia bánh, kẹo, bút chì và đồ chơi cùng bạn bè.',
    scene: 'Khu vườn sẻ chia',
    icon: '🤝',
    isAvailableInPhase1: true,
    defaultLevel: 3,
    curriculumTopic: 'Vận dụng phép cộng, phép trừ vào tình huống thực tế',
    week: 14,
    semesters: ['hk1', 'hk2'],
    semesterWeeks: { hk1: 'Tuần 9–18', hk2: 'Tuần 28–34' },
    semesterTopics: {
      hk1: 'Tình huống sẻ chia cộng, trừ trong phạm vi 10',
      hk2: 'Tình huống sẻ chia cộng, trừ không nhớ phạm vi 100',
    },
  },
  {
    id: 'math-23',
    subject: 'math',
    number: 23,
    groupName: 'Nhóm 6 – Nhà thám hiểm cuộc sống',
    name: 'Bé tập đo độ dài',
    description: 'Vận dụng đo độ dài đồ dùng học tập bằng thước kẻ theo đơn vị xăng-ti-mét và so sánh dài hơn, ngắn hơn.',
    scene: 'Xưởng đo lường',
    icon: '📐',
    isAvailableInPhase1: true,
    defaultLevel: 3,
    curriculumTopic: 'Vận dụng đo và so sánh độ dài theo xăng-ti-mét',
    week: 24,
    semesters: ['hk2'],
    semesterWeeks: { hk2: 'Tuần 23–25' },
    semesterTopics: { hk2: 'Vận dụng đo và so sánh độ dài (cm)' },
  },
  {
    id: 'math-24',
    subject: 'math',
    number: 24,
    groupName: 'Nhóm 6 – Nhà thám hiểm cuộc sống',
    name: 'Thám tử hình học',
    description: 'Vận dụng nhận biết hình phẳng (vuông, tròn, tam giác, chữ nhật) và hình khối qua đồ vật thật và hình ghép.',
    scene: 'Đảo kho báu hình học',
    icon: '🕵️',
    isAvailableInPhase1: true,
    defaultLevel: 3,
    curriculumTopic: 'Vận dụng nhận biết hình phẳng và hình khối trong thực tiễn',
    week: 16,
    semesters: ['hk1', 'hk2'],
    semesterWeeks: { hk1: 'Tuần 7–18', hk2: 'Tuần 34–35' },
    semesterTopics: {
      hk1: 'Hình phẳng và hình khối trong thực tiễn',
      hk2: 'Bài 40: Ôn tập tổng hợp hình học và lắp ghép hình',
    },
  },
  {
    id: 'math-25',
    subject: 'math',
    number: 25,
    groupName: 'Nhóm 6 – Nhà thám hiểm cuộc sống',
    name: 'Lịch tuần của bé',
    description: 'Vận dụng xem lịch tuần, xác định hôm qua, hôm nay, ngày mai và thời gian biểu học tập, vui chơi của bé.',
    scene: 'Ngôi nhà đồng hồ',
    icon: '🗓️',
    isAvailableInPhase1: true,
    defaultLevel: 3,
    curriculumTopic: 'Vận dụng xem lịch các ngày trong tuần vào đời sống',
    week: 31,
    semesters: ['hk2'],
    semesterWeeks: { hk2: 'Tuần 30–32' },
    semesterTopics: { hk2: 'Vận dụng xem lịch các ngày trong tuần' },
  },

  // ====================== MÔN TIẾNG VIỆT (20 TRÒ) ======================
  // Nhóm 1 – Vườn chữ cái
  {
    id: 'tv-1',
    subject: 'vietnamese',
    number: 1,
    groupName: 'Nhóm 1 – Vườn chữ cái',
    name: 'Tìm chữ cái bí mật',
    description: 'Nghe phát âm hoặc nhìn mẫu để hái đúng bông hoa mang chữ cái yêu cầu.',
    scene: 'Vườn hoa chữ cái',
    icon: '🌸',
    isAvailableInPhase1: true,
    defaultLevel: 1,
    curriculumTopic: 'Làm quen bảng chữ cái tiếng Việt',
    week: 1,
    semesters: ['hk1'],
    semesterWeeks: { hk1: 'Tuần 1–18' },
    semesterTopics: { hk1: 'Làm quen & nhận diện chữ cái theo tuần' },
  },
  {
    id: 'tv-2',
    subject: 'vietnamese',
    number: 2,
    groupName: 'Nhóm 1 – Vườn chữ cái',
    name: 'Nghe âm – chọn chữ',
    description: 'Lắng nghe giọng đọc mẫu của Ong Vàng và chọn con chữ hoặc tiếng, từ ngữ ghi âm chính xác.',
    scene: 'Vườn hoa chữ cái',
    icon: '🎧',
    isAvailableInPhase1: true,
    defaultLevel: 1,
    curriculumTopic: 'Âm, chữ cái và nhận biết tiếng từ qua nghe',
    week: 3,
    semesters: ['hk1', 'hk2'],
    semesterLevels: { hk1: 1, hk2: 1 },
    semesterWeeks: { hk1: 'Tuần 1–18', hk2: 'Tuần 19–35' },
    semesterTopics: {
      hk1: 'Nghe âm chọn chữ (Tuần 1–7) & nghe tiếng chứa vần (Tuần 8–18)',
      hk2: 'Nghe đọc và nhận biết tiếng, từ ngữ theo chủ điểm',
    },
  },
  {
    id: 'tv-3',
    subject: 'vietnamese',
    number: 3,
    groupName: 'Nhóm 1 – Vườn chữ cái',
    name: 'Ghép chữ với hình ảnh',
    description: 'Nối chữ cái, vần hoặc từ ngữ quen thuộc với hình ảnh đồ vật, con vật, cảnh vật tương ứng.',
    scene: 'Vườn hoa chữ cái',
    icon: '🖼️',
    isAvailableInPhase1: true,
    defaultLevel: 1,
    curriculumTopic: 'Chữ cái, vần và từ ngữ ứng dụng gắn với hình ảnh',
    week: 5,
    semesters: ['hk1', 'hk2'],
    semesterLevels: { hk1: 1, hk2: 1 },
    semesterWeeks: { hk1: 'Tuần 1–18', hk2: 'Tuần 19–35' },
    semesterTopics: {
      hk1: 'Âm đầu (Tuần 1–7) & nhận diện vần trong tiếng (Tuần 8–18)',
      hk2: 'Nhận biết từ ngữ quen thuộc gắn với hình ảnh chủ điểm',
    },
  },

  // Nhóm 2 – Khu rừng âm và vần (Trọng tâm học vần)
  {
    id: 'tv-4',
    subject: 'vietnamese',
    number: 4,
    groupName: 'Nhóm 2 – Khu rừng âm và vần',
    name: 'Bé vui ghép tiếng',
    description: 'Phân tích và tự tay lắp ghép âm đầu, vần và dấu thanh để tạo tiếng cụ thể gắn với hình ảnh minh họa như bộ đồ dùng học Tiếng Việt lớp 1.',
    scene: 'Khu rừng âm và vần',
    icon: '🌲',
    isAvailableInPhase1: true,
    defaultLevel: 2,
    curriculumTopic: 'Thông hiểu & lắp ghép cấu tạo tiếng cụ thể',
    week: 5,
    semesters: ['hk1'],
    semesterWeeks: { hk1: 'Tuần 2–18' },
    semesterTopics: { hk1: 'Lắp ghép âm đầu, vần và dấu thanh theo từng tuần' },
  },
  {
    id: 'tv-5',
    subject: 'vietnamese',
    number: 5,
    groupName: 'Nhóm 2 – Khu rừng âm và vần',
    name: 'Tìm vần phù hợp',
    description: 'Quan sát tranh hoặc nghe tiếng để chọn vần còn thiếu (ia/ua/ưa, an/at, am/ap, ong/ông...).',
    scene: 'Khu rừng âm và vần',
    icon: '🧩',
    isAvailableInPhase1: true,
    defaultLevel: 2,
    curriculumTopic: 'Học vần lớp 1',
    week: 6,
    semesters: ['hk1'],
    semesterWeeks: { hk1: 'Tuần 6–18' },
    semesterTopics: { hk1: 'Học vần lớp 1 (Bài 21–79 & Ôn tập HK I)' },
  },
  {
    id: 'tv-6',
    subject: 'vietnamese',
    number: 6,
    groupName: 'Nhóm 2 – Khu rừng âm và vần',
    name: 'Chọn tiếng có vần đã học',
    description: 'Tìm trong giỏ quả các quả mang tiếng chứa vần mục tiêu đang học.',
    scene: 'Nông trại vui vẻ',
    icon: '🧺',
    isAvailableInPhase1: true,
    defaultLevel: 2,
    curriculumTopic: 'Nhận diện vần trong từ',
    week: 6,
    semesters: ['hk1'],
    semesterWeeks: { hk1: 'Tuần 6–18' },
    semesterTopics: { hk1: 'Nhận diện vần đã học trong tiếng (Tuần 6–18)' },
  },
  {
    id: 'tv-7',
    subject: 'vietnamese',
    number: 7,
    groupName: 'Nhóm 2 – Khu rừng âm và vần',
    name: 'Dấu thanh kỳ diệu',
    description: 'Đặt dấu thanh (huyền, sắc, hỏi, ngã, nặng) phù hợp vào tiếng để tạo từ đúng nghĩa.',
    scene: 'Khu rừng âm và vần',
    icon: '🪄',
    isAvailableInPhase1: true,
    defaultLevel: 2,
    curriculumTopic: 'Dấu thanh trong tiếng Việt',
    week: 3,
    semesters: ['hk1', 'hk2'],
    semesterLevels: { hk1: 2, hk2: 1 },
    semesterWeeks: { hk1: 'Tuần 1–18', hk2: 'Tuần 19–35' },
    semesterTopics: {
      hk1: 'Làm quen & đặt dấu thanh tạo tiếng đúng nghĩa theo tuần',
      hk2: 'Nhận biết dấu thanh đúng trong từ ngữ chủ điểm',
    },
  },
  {
    id: 'tv-8',
    subject: 'vietnamese',
    number: 8,
    groupName: 'Nhóm 2 – Khu rừng âm và vần',
    name: 'Nhận diện tiếng ghép',
    description: 'Quan sát âm đầu, vần và kí hiệu dấu thanh cho sẵn để nhận diện và chọn đúng tiếng được tạo thành.',
    scene: 'Xưởng ghép hình',
    icon: '⚙️',
    isAvailableInPhase1: true,
    defaultLevel: 1,
    curriculumTopic: 'Nhận diện tiếng từ âm đầu, vần và dấu thanh',
    week: 2,
    semesters: ['hk1'],
    semesterLevels: { hk1: 1 },
    semesterWeeks: { hk1: 'Tuần 2–18' },
    semesterTopics: { hk1: 'Nhận diện tiếng ghép từ âm đầu, vần và dấu thanh' },
  },
  {
    id: 'tv-9',
    subject: 'vietnamese',
    number: 9,
    groupName: 'Nhóm 2 – Khu rừng âm và vần',
    name: 'Bắt lỗi chính tả',
    description: 'Tìm và sửa chữ viết sai quy tắc chính tả c/k, g/gh, ng/ngh và ch/tr, s/x, l/n, d/r/gi.',
    scene: 'Khu rừng phép thuật',
    icon: '🔍',
    isAvailableInPhase1: true,
    defaultLevel: 2,
    curriculumTopic: 'Quy tắc chính tả lớp 1',
    week: 4,
    semesters: ['hk1', 'hk2'],
    semesterWeeks: { hk1: 'Tuần 4–18', hk2: 'Tuần 19–35' },
    semesterTopics: {
      hk1: 'Quy tắc chính tả c/k (Tuần 4), g/gh, ng/ngh (Tuần 5–18)',
      hk2: 'Chính tả phân biệt ch/tr, s/x, l/n, d/r/gi',
    },
  },

  // Nhóm 3 – Khu vườn từ ngữ
  {
    id: 'tv-10',
    subject: 'vietnamese',
    number: 10,
    groupName: 'Nhóm 3 – Khu vườn từ ngữ',
    name: 'Ghép tiếng thành từ & Tìm từ theo tranh',
    description: 'Kéo ghép các mảnh tiếng rời rạc thành từ hoàn chỉnh chỉ đồ vật, con vật quen thuộc.',
    scene: 'Khu vườn từ ngữ',
    icon: '🪴',
    isAvailableInPhase1: true,
    defaultLevel: 2,
    curriculumTopic: 'Từ ngữ chỉ sự vật, hoạt động',
    week: 19,
    semesters: ['hk2'],
    semesterWeeks: { hk2: 'Tuần 19–35' },
    semesterTopics: { hk2: 'Ghép tiếng thành từ ngữ theo chủ điểm' },
  },
  {
    id: 'tv-11',
    subject: 'vietnamese',
    number: 11,
    groupName: 'Nhóm 3 – Khu vườn từ ngữ',
    name: 'Lật mảnh ghép đoán từ',
    description: 'Lật mở từng mảnh ghép bí ẩn để đoán từ ngữ ẩn dưới bức tranh.',
    scene: 'Khu vườn từ ngữ',
    icon: '🃏',
    isAvailableInPhase1: true,
    defaultLevel: 2,
    curriculumTopic: 'Mở rộng vốn từ',
    week: 21,
    semesters: ['hk2'],
    semesterWeeks: { hk2: 'Tuần 19–35' },
    semesterTopics: { hk2: 'Mở rộng vốn từ theo 8 chủ điểm' },
  },
  {
    id: 'tv-12',
    subject: 'vietnamese',
    number: 12,
    groupName: 'Nhóm 3 – Khu vườn từ ngữ',
    name: 'Tìm từ theo tranh',
    description: 'Quan sát các bức tranh sắc nét và chọn từ ngữ miêu tả chính xác nhất.',
    scene: 'Khu vườn từ ngữ',
    icon: '🎨',
    isAvailableInPhase1: true,
    defaultLevel: 2,
    curriculumTopic: 'Vốn từ chỉ màu sắc, hình dáng',
    week: 23,
    semesters: ['hk2'],
    semesterWeeks: { hk2: 'Tuần 19–35' },
    semesterTopics: { hk2: 'Vốn từ chỉ sự vật, màu sắc, hoạt động' },
  },
  {
    id: 'tv-13',
    subject: 'vietnamese',
    number: 13,
    groupName: 'Nhóm 3 – Khu vườn từ ngữ',
    name: 'Điền từ vào câu',
    description: 'Chọn từ ngữ thích hợp điền vào chỗ trống để tạo câu văn hoàn chỉnh, có nghĩa.',
    scene: 'Khu vườn từ ngữ',
    icon: '✏️',
    isAvailableInPhase1: true,
    defaultLevel: 2,
    curriculumTopic: 'Hoàn thiện câu ngắn',
    week: 25,
    semesters: ['hk2'],
    semesterWeeks: { hk2: 'Tuần 19–35' },
    semesterTopics: { hk2: 'Điền từ hoàn thiện câu ngắn' },
  },

  // Nhóm 4 – Con đường luyện đọc
  {
    id: 'tv-14',
    subject: 'vietnamese',
    number: 14,
    groupName: 'Nhóm 4 – Con đường luyện đọc',
    name: 'Xếp từ thành câu',
    description: 'Kéo thả các khối từ theo đúng trật tự ngữ pháp để tạo thành câu hoàn chỉnh.',
    scene: 'Con đường luyện đọc',
    icon: '🛤️',
    isAvailableInPhase1: true,
    defaultLevel: 2,
    curriculumTopic: 'Trật tự từ trong câu',
    week: 27,
    semesters: ['hk2'],
    semesterWeeks: { hk2: 'Tuần 19–35' },
    semesterTopics: { hk2: 'Xếp từ tạo câu văn đúng nghĩa' },
  },
  {
    id: 'tv-15',
    subject: 'vietnamese',
    number: 15,
    groupName: 'Nhóm 4 – Con đường luyện đọc',
    name: 'Luyện đọc câu ngắn',
    description: 'Luyện đọc các câu văn sinh động, nghe giọng đọc chuẩn của Ong Vàng.',
    scene: 'Khu vườn đọc sách',
    icon: '📖',
    isAvailableInPhase1: true,
    defaultLevel: 2,
    curriculumTopic: 'Kỹ năng đọc trơn câu ngắn',
    week: 28,
    semesters: ['hk2'],
    semesterWeeks: { hk2: 'Tuần 19–35' },
    semesterTopics: { hk2: 'Đọc trơn và hiểu nghĩa câu ngắn' },
  },
  {
    id: 'tv-16',
    subject: 'vietnamese',
    number: 16,
    groupName: 'Nhóm 4 – Con đường luyện đọc',
    name: 'Vượt thử thách Tiếng Việt',
    description: 'Vượt qua chướng ngại vật trên sông bằng các câu hỏi tổng hợp theo từng học kì.',
    scene: 'Đại dương kỳ diệu',
    icon: '🍯',
    isAvailableInPhase1: true,
    defaultLevel: 3,
    curriculumTopic: 'Ôn tập tổng hợp Tiếng Việt theo học kì',
    week: 18,
    semesters: ['hk1', 'hk2'],
    semesterNames: {
      hk1: 'Hành trình tìm mật tri thức',
      hk2: 'Vượt thử thách Tiếng Việt',
    },
    semesterDescriptions: {
      hk1: 'Đồng hành cùng Ong Vàng vượt qua các thử thách tổng hợp kiến thức âm, vần, dấu thanh và chính tả đã học trong Học kì I.',
      hk2: 'Vượt qua chướng ngại vật trên sông bằng các câu hỏi tổng hợp theo từng học kì.',
    },
    semesterWeeks: { hk1: 'Tuần 1–18', hk2: 'Tuần 19–35' },
    semesterTopics: {
      hk1: 'Vận dụng tổng hợp âm, vần, dấu thanh & chính tả theo từng tuần',
      hk2: 'Ôn tập tổng hợp từ ngữ, câu, đọc hiểu HK II',
    },
  },
  {
    id: 'tv-17',
    subject: 'vietnamese',
    number: 17,
    groupName: 'Nhóm 4 – Con đường luyện đọc',
    name: 'Thám tử đọc hiểu',
    description: 'Đọc đoạn văn ngắn 2–3 câu và trả lời các câu hỏi về chi tiết trong bài.',
    scene: 'Lâu đài số học',
    icon: '🕵️‍♂️',
    isAvailableInPhase1: true,
    defaultLevel: 3,
    curriculumTopic: 'Đọc hiểu văn bản đơn giản',
    week: 31,
    semesters: ['hk2'],
    semesterWeeks: { hk2: 'Tuần 19–35' },
    semesterTopics: { hk2: 'Đọc hiểu đoạn văn ngắn theo chủ điểm' },
  },
  {
    id: 'tv-18',
    subject: 'vietnamese',
    number: 18,
    groupName: 'Nhóm 4 – Con đường luyện đọc',
    name: 'Tai nghe tinh tường',
    description: 'Nghe đoạn truyện ngắn do Ong Vàng kể và bấm chọn câu trả lời đúng.',
    scene: 'Khu rừng phép thuật',
    icon: '👂',
    isAvailableInPhase1: true,
    defaultLevel: 3,
    curriculumTopic: 'Kỹ năng nghe hiểu câu chuyện',
    week: 33,
    semesters: ['hk2'],
    semesterWeeks: { hk2: 'Tuần 19–35' },
    semesterTopics: { hk2: 'Nghe hiểu câu chuyện ngắn' },
  },
  {
    id: 'tv-19',
    subject: 'vietnamese',
    number: 19,
    groupName: 'Nhóm 4 – Con đường luyện đọc',
    name: 'Sắp xếp tranh kể chuyện',
    description: 'Kéo thả 3–4 bức tranh theo thứ tự diễn biến của câu chuyện và kể lại.',
    scene: 'Đảo kho báu',
    icon: '🎬',
    isAvailableInPhase1: true,
    defaultLevel: 3,
    curriculumTopic: 'Nói và nghe: Kể chuyện theo tranh',
    week: 34,
    semesters: ['hk2'],
    semesterWeeks: { hk2: 'Tuần 19–35' },
    semesterTopics: { hk2: 'Sắp xếp diễn biến và kể chuyện theo tranh' },
  },
  {
    id: 'tv-20',
    subject: 'vietnamese',
    number: 20,
    groupName: 'Nhóm 4 – Con đường luyện đọc',
    name: 'Bưu thiếp yêu thương',
    description: 'Chọn các từ ngữ và lời chúc ý nghĩa hoàn thiện tấm bưu thiếp gửi tặng bố mẹ, thầy cô.',
    scene: 'Khu vườn đọc sách',
    icon: '💌',
    isAvailableInPhase1: true,
    defaultLevel: 3,
    curriculumTopic: 'Viết sáng tạo câu chúc đơn giản cuối năm',
    week: 35,
    semesters: ['hk2'],
    semesterWeeks: { hk2: 'Tuần 19–35' },
    semesterTopics: { hk2: 'Viết lời chúc ý nghĩa tặng người thân, thầy cô' },
  },

  // Nhóm 5 – Vận dụng Tiếng Việt Học kì I (7 trò chơi mới độc lập + tv-16 nâng cấp = 8 trò chơi Vận dụng HK I)
  {
    id: 'tv-21',
    subject: 'vietnamese',
    number: 21,
    groupName: 'Nhóm 5 – Vận dụng Tiếng Việt HK I',
    name: 'Bé tinh mắt chọn từ',
    description: 'Quan sát tranh minh họa trực quan và chọn tiếng hoặc từ ngữ phù hợp nhất.',
    scene: 'Vườn tranh Ong Vàng',
    icon: '👀',
    isAvailableInPhase1: true,
    defaultLevel: 3,
    curriculumTopic: 'Vận dụng đọc hiểu tiếng, từ qua hình ảnh',
    week: 2,
    semesters: ['hk1'],
    semesterWeeks: { hk1: 'Tuần 2–18' },
    semesterTopics: { hk1: 'Quan sát tranh và chọn từ phù hợp theo tuần' },
  },
  {
    id: 'tv-22',
    subject: 'vietnamese',
    number: 22,
    groupName: 'Nhóm 5 – Vận dụng Tiếng Việt HK I',
    name: 'Mảnh ghép câu thần kỳ',
    description: 'Chọn tiếng còn thiếu phù hợp nhất để hoàn thành câu ngắn có nghĩa.',
    scene: 'Khu vườn câu chữ',
    icon: '🧩',
    isAvailableInPhase1: true,
    defaultLevel: 3,
    curriculumTopic: 'Vận dụng chọn tiếng hoàn thành câu ngắn',
    week: 2,
    semesters: ['hk1'],
    semesterWeeks: { hk1: 'Tuần 2–18' },
    semesterTopics: { hk1: 'Chọn tiếng còn thiếu để hoàn thành câu theo tuần' },
  },
  {
    id: 'tv-23',
    subject: 'vietnamese',
    number: 23,
    groupName: 'Nhóm 5 – Vận dụng Tiếng Việt HK I',
    name: 'Ong Vàng viết đúng',
    description: 'Vận dụng quy tắc chính tả c/k, g/gh, ng/ngh để điền đúng âm đầu hoàn thành tiếng.',
    scene: 'Xưởng chính tả Ong Vàng',
    icon: '🐝',
    isAvailableInPhase1: true,
    defaultLevel: 3,
    curriculumTopic: 'Vận dụng chính tả c/k, g/gh, ng/ngh hoàn thành tiếng',
    week: 4,
    semesters: ['hk1'],
    semesterWeeks: { hk1: 'Tuần 4–18' },
    semesterTopics: { hk1: 'Vận dụng chính tả c/k, g/gh, ng/ngh theo tuần' },
  },
  {
    id: 'tv-24',
    subject: 'vietnamese',
    number: 24,
    groupName: 'Nhóm 5 – Vận dụng Tiếng Việt HK I',
    name: 'Đoàn tàu câu chữ',
    description: 'Sắp xếp các toa tàu mang từ ngữ rời rạc thành câu ngắn hoàn chỉnh, có nghĩa.',
    scene: 'Chuyến tàu câu chữ',
    icon: '🚂',
    isAvailableInPhase1: true,
    defaultLevel: 3,
    curriculumTopic: 'Vận dụng sắp xếp từ thành câu có nghĩa',
    week: 3,
    semesters: ['hk1'],
    semesterWeeks: { hk1: 'Tuần 3–18' },
    semesterTopics: { hk1: 'Sắp xếp các từ thành câu có nghĩa theo tuần' },
  },
  {
    id: 'tv-25',
    subject: 'vietnamese',
    number: 25,
    groupName: 'Nhóm 5 – Vận dụng Tiếng Việt HK I',
    name: 'Đôi tai siêu thính',
    description: 'Lắng nghe giọng đọc của Ong Vàng rồi chọn hình ảnh minh họa hoặc cách viết đúng.',
    scene: 'Khu rừng âm thanh',
    icon: '👂',
    isAvailableInPhase1: true,
    defaultLevel: 3,
    curriculumTopic: 'Vận dụng nghe – phân biệt tiếng, từ và hình ảnh',
    week: 1,
    semesters: ['hk1'],
    semesterWeeks: { hk1: 'Tuần 1–18' },
    semesterTopics: { hk1: 'Nghe và chọn hình ảnh hoặc cách viết phù hợp' },
  },
  {
    id: 'tv-26',
    subject: 'vietnamese',
    number: 26,
    groupName: 'Nhóm 5 – Vận dụng Tiếng Việt HK I',
    name: 'Tìm bạn cho tranh',
    description: 'Ghép cặp chính xác giữa các bức tranh trực quan với thẻ tiếng hoặc từ tương ứng.',
    scene: 'Góc ghép cặp vui nhộn',
    icon: '🤝',
    isAvailableInPhase1: true,
    defaultLevel: 3,
    curriculumTopic: 'Vận dụng ghép cặp hình ảnh với tiếng, từ',
    week: 1,
    semesters: ['hk1'],
    semesterWeeks: { hk1: 'Tuần 1–18' },
    semesterTopics: { hk1: 'Ghép cặp hình ảnh với tiếng hoặc từ theo tuần' },
  },
  {
    id: 'tv-27',
    subject: 'vietnamese',
    number: 27,
    groupName: 'Nhóm 5 – Vận dụng Tiếng Việt HK I',
    name: 'Bé đọc tranh, hiểu câu',
    description: 'Quan sát bức tranh tình huống sinh động và chọn câu mô tả đúng nội dung tranh.',
    scene: 'Thư viện tranh Ong Vàng',
    icon: '📖',
    isAvailableInPhase1: true,
    defaultLevel: 3,
    curriculumTopic: 'Vận dụng quan sát tranh và chọn câu mô tả đúng',
    week: 3,
    semesters: ['hk1'],
    semesterWeeks: { hk1: 'Tuần 3–18' },
    semesterTopics: { hk1: 'Quan sát tranh và chọn câu mô tả đúng theo tuần' },
  },
];

export function isGameInSemester(game: GameDefinition, semester: Semester): boolean {
  return Array.isArray(game.semesters) && game.semesters.includes(semester);
}

export function getGameLevelForSemester(
  game: GameDefinition,
  semester?: Semester | null
): DifficultyLevel {
  if (semester && game.semesterLevels && game.semesterLevels[semester]) {
    return game.semesterLevels[semester]!;
  }
  return game.defaultLevel;
}

export function getGameNameForSemester(
  game: GameDefinition,
  semester?: Semester | null
): string {
  if (semester && game.semesterNames && game.semesterNames[semester]) {
    return game.semesterNames[semester]!;
  }
  return game.name;
}

export function getGameDescriptionForSemester(
  game: GameDefinition,
  semester?: Semester | null
): string {
  if (semester && game.semesterDescriptions && game.semesterDescriptions[semester]) {
    return game.semesterDescriptions[semester]!;
  }
  return game.description;
}

export function getGameTopicForSemester(
  game: GameDefinition,
  semester?: Semester | null
): string {
  if (semester && game.semesterTopics && game.semesterTopics[semester]) {
    return game.semesterTopics[semester]!;
  }
  return game.curriculumTopic;
}

export function getGameWeekLabelForSemester(
  game: GameDefinition,
  semester?: Semester | null
): string {
  if (semester && game.semesterWeeks && game.semesterWeeks[semester]) {
    return game.semesterWeeks[semester]!;
  }
  return `Tuần ${game.week}`;
}

export function getSemesterLabel(semester: Semester): string {
  return semester === 'hk1' ? 'Học kì I' : 'Học kì II';
}

export function getSemesterWeeksText(semester: Semester): string {
  return semester === 'hk1' ? 'Tuần 1 – Tuần 18' : 'Tuần 19 – Tuần 35';
}

export function getLevelLabel(level: DifficultyLevel): string {
  switch (level) {
    case 1:
      return 'Mức 1: Nhận biết';
    case 2:
      return 'Mức 2: Thông hiểu';
    case 3:
      return 'Mức 3: Vận dụng';
  }
}

export function inferPrimarySemesterForGame(gameOrId: string | GameDefinition): Semester {
  const game = typeof gameOrId === 'string' ? ALL_GAMES.find((g) => g.id === gameOrId) : gameOrId;
  if (!game) return 'hk1';
  if (game.semesters.length === 1) return game.semesters[0];
  return game.week <= 18 ? 'hk1' : 'hk2';
}

/**
 * Thứ tự hiển thị trò chơi theo đúng tiến độ phân phối chương trình
 * Trường Tiểu học Trần Đại Nghĩa (GDPT 2018 – Kết nối tri thức với cuộc sống)
 * CHỈ dùng để sắp xếp và đánh số thứ tự hiển thị liên tục (#1..#N) theo từng môn và học kì.
 * KHÔNG thay đổi mã định danh gốc (id: math-xx, tv-xx) và trường number gốc.
 */
export const SEMESTER_CURRICULUM_ORDER: Record<Subject, Record<Semester, string[]>> = {
  math: {
    // Học kì I: Tuần 1 – Tuần 18 (17 trò chơi: #1 → #17)
    hk1: [
      'math-1',  // #1  Tuần 1–3: Bài 1–2 Các số từ 0 đến 10
      'math-2',  // #2  Tuần 1–3: Bài 1–2 Thứ tự các số từ 0 đến 10
      'math-3',  // #3  Tuần 1–3: Bài 1–2 Số và lượng tương ứng (0–10)
      'math-4',  // #4  Tuần 3:   Bài 3 Nhiều hơn, ít hơn, bằng nhau
      'math-5',  // #5  Tuần 4–5: Bài 4 So sánh số trong phạm vi 10
      'math-6',  // #6  Tuần 4–7: Bài 4–6 Sắp xếp các số trong phạm vi 10
      'math-10', // #7  Tuần 7–8: Bài 7–8 Hình vuông, hình tròn, hình tam giác, hình chữ nhật
      'math-7',  // #8  Tuần 9–14: Bài 10 Phép cộng trong phạm vi 10
      'math-8',  // #9  Tuần 11–14: Bài 11 Phép trừ trong phạm vi 10
      'math-9',  // #10 Tuần 9–15: Bài 10–13 Phép tính phù hợp với tranh (phạm vi 10)
      'math-11', // #11 Tuần 10–15: Bài 10–13 Bài toán qua tranh trong phạm vi 10
      'math-22', // #12 Tuần 14–18: Vận dụng sẻ chia cộng, trừ trong phạm vi 10
      'math-20', // #13 Tuần 14–18: Vận dụng mua sắm giả lập trong phạm vi 10 đồng
      'math-15', // #14 Tuần 15:  Bài 14 Khối lập phương, khối hộp chữ nhật
      'math-19', // #15 Tuần 16:  Bài 15 Vị trí, định hướng trong không gian
      'math-24', // #16 Tuần 15–18: Vận dụng hình phẳng và hình khối trong thực tiễn
      'math-12', // #17 Tuần 17–18: Bài 17–20 Ôn tập tổng hợp cuối học kì I
    ],
    // Học kì II: Tuần 19 – Tuần 35 (19 trò chơi: #1 → #19)
    hk2: [
      'math-13', // #1  Tuần 19–20: Bài 21 Số có hai chữ số – Chục và đơn vị
      'math-2',  // #2  Tuần 19–22: Bài 21, 23 Dãy số và bảng các số đến 100
      'math-5',  // #3  Tuần 21:    Bài 22 So sánh số có hai chữ số đến 100
      'math-6',  // #4  Tuần 21–22: Bài 22, 24 Sắp xếp số có hai chữ số đến 100
      'math-14', // #5  Tuần 19–22: Bài 23–24 Bảng các số từ 1 đến 100
      'math-16', // #6  Tuần 23–25: Bài 26 Độ dài và đơn vị xăng-ti-mét (cm)
      'math-23', // #7  Tuần 23–25: Bài 27–28 Vận dụng đo và so sánh độ dài (cm)
      'math-7',  // #8  Tuần 25–26: Bài 29–31 Phép cộng không nhớ trong phạm vi 100
      'math-8',  // #9  Tuần 26–28: Bài 31–32 Phép trừ không nhớ trong phạm vi 100
      'math-9',  // #10 Tuần 25–29: Bài 29–33 Phép tính không nhớ theo tình huống
      'math-11', // #11 Tuần 25–29: Bài 29–33 Bài toán qua tranh phạm vi 100
      'math-22', // #12 Tuần 28–34: Vận dụng sẻ chia cộng, trừ không nhớ phạm vi 100
      'math-20', // #13 Tuần 28–34: Vận dụng mua sắm giả lập phạm vi 100 đồng
      'math-17', // #14 Tuần 30–31: Bài 34 Xem giờ đúng trên đồng hồ
      'math-21', // #15 Tuần 30–32: Vận dụng xem đồng hồ giờ đúng trong sinh hoạt
      'math-18', // #16 Tuần 30–31: Bài 35 Các ngày trong tuần và xem tờ lịch
      'math-25', // #17 Tuần 30–32: Bài 36–37 Vận dụng xem lịch tuần
      'math-24', // #18 Tuần 34–35: Bài 40 Ôn tập tổng hợp hình học và lắp ghép hình
      'math-12', // #19 Tuần 32–35: Bài 38–41 Ôn tập tổng hợp cuối năm
    ],
  },
  vietnamese: {
    // Học kì I: Tuần 1 – Tuần 18 (17 trò chơi: 4 Mức 1 + 5 Mức 2 + 8 Mức 3 Vận dụng)
    hk1: [
      'tv-1',  // #1  Mức 1: Làm quen bảng chữ cái tiếng Việt
      'tv-2',  // #2  Mức 1: Âm và chữ cái ghi âm
      'tv-3',  // #3  Mức 1: Chữ cái và từ ngữ ứng dụng
      'tv-8',  // #4  Mức 1: Nhận diện tiếng ghép từ âm đầu, vần và thanh
      'tv-7',  // #5  Mức 2: Đặt dấu thanh tạo tiếng có nghĩa
      'tv-4',  // #6  Mức 2: Bé vui ghép tiếng (phân tích & lắp ghép tiếng cụ thể)
      'tv-9',  // #7  Mức 2: Bài 29 Quy tắc chính tả c/k, g/gh, ng/ngh
      'tv-5',  // #8  Mức 2: Tìm vần phù hợp
      'tv-6',  // #9  Mức 2: Chọn tiếng có vần đã học
      'tv-23', // #10 Mức 3: Ong Vàng viết đúng (Vận dụng chính tả hoàn thành tiếng)
      'tv-21', // #11 Mức 3: Bé tinh mắt chọn từ
      'tv-25', // #12 Mức 3: Đôi tai siêu thính
      'tv-26', // #13 Mức 3: Tìm bạn cho tranh
      'tv-22', // #14 Mức 3: Mảnh ghép câu thần kỳ
      'tv-24', // #15 Mức 3: Đoàn tàu câu chữ
      'tv-27', // #16 Mức 3: Bé đọc tranh, hiểu câu
      'tv-16', // #17 Mức 3: Hành trình tìm mật tri thức (Tổng hợp HK I)
    ],
    // Học kì II: Tuần 19 – Tuần 35 (15 trò chơi: #1 → #15)
    hk2: [
      'tv-2',  // #1  Tuần 19–34: Nghe đọc và nhận biết tiếng, từ ngữ theo chủ điểm
      'tv-3',  // #2  Tuần 19–34: Nhận biết từ ngữ quen thuộc gắn với hình ảnh
      'tv-7',  // #3  Tuần 19–34: Nhận biết dấu thanh đúng trong từ ngữ chủ điểm
      'tv-9',  // #4  Tuần 19–34: Chính tả phân biệt ch/tr, s/x, l/n, d/r/gi
      'tv-10', // #5  Tuần 19–34: Ghép tiếng thành từ ngữ theo chủ điểm
      'tv-11', // #6  Tuần 19–34: Mở rộng vốn từ theo 8 chủ điểm
      'tv-12', // #7  Tuần 19–34: Vốn từ chỉ sự vật, màu sắc, hoạt động
      'tv-13', // #8  Tuần 19–34: Điền từ hoàn thiện câu ngắn
      'tv-14', // #9  Tuần 19–34: Xếp từ tạo câu văn đúng nghĩa
      'tv-15', // #10 Tuần 19–34: Đọc trơn và hiểu nghĩa câu ngắn
      'tv-17', // #11 Tuần 19–35: Đọc hiểu đoạn văn ngắn theo chủ điểm
      'tv-18', // #12 Tuần 19–35: Nghe hiểu câu chuyện ngắn
      'tv-19', // #13 Tuần 19–35: Sắp xếp diễn biến và kể chuyện theo tranh
      'tv-20', // #14 Tuần 19–35: Viết lời chúc ý nghĩa tặng người thân, thầy cô
      'tv-16', // #15 Tuần 29–35: Ôn tập tổng hợp từ ngữ, câu, đọc hiểu HK II
    ],
  },
};

/**
 * Trả về danh sách trò chơi của một môn trong một học kì,
 * đã sắp xếp theo đúng trình tự phân phối chương trình (học trước -> học sau).
 */
export function getGamesForSubjectAndSemester(
  subject: Subject,
  semester: Semester
): GameDefinition[] {
  const games = ALL_GAMES.filter((g) => g.subject === subject && isGameInSemester(g, semester));
  const orderList = SEMESTER_CURRICULUM_ORDER[subject]?.[semester] || [];
  const orderMap = new Map<string, number>();
  orderList.forEach((id, idx) => orderMap.set(id, idx));

  return [...games].sort((a, b) => {
    const idxA = orderMap.has(a.id) ? orderMap.get(a.id)! : 9999;
    const idxB = orderMap.has(b.id) ? orderMap.get(b.id)! : 9999;
    if (idxA !== idxB) return idxA - idxB;
    if (a.week !== b.week) return a.week - b.week;
    return a.number - b.number;
  });
}

/**
 * Lấy số thứ tự hiển thị liên tục (1..N) của trò chơi trong một học kì của môn học.
 * Giữ nguyên số thứ tự đã xác lập trong học kì kể cả khi lọc theo nhóm hoặc mức độ.
 */
export function getGameDisplayNumberForSemester(
  game: GameDefinition,
  semester?: Semester | null
): number {
  if (!semester) return game.number;
  const ordered = getGamesForSubjectAndSemester(game.subject, semester);
  const idx = ordered.findIndex((g) => g.id === game.id);
  return idx >= 0 ? idx + 1 : game.number;
}
