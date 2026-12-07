/**
 * Phân phối chương trình chính thức Tiếng Việt lớp 1 – Học kì II (Tuần 19 – Tuần 35)
 * Bộ sách: Kết nối tri thức với cuộc sống
 * Nguồn chính thức: Tài liệu "Toan TV khoi 1.pdf" (trang 11–24) do giáo viên cung cấp.
 *
 * Nguyên tắc:
 * 1. Ghi nhận chính xác tên chủ điểm, tên bài học, nội dung tích hợp và điều chỉnh địa phương của từng tuần 19–35.
 * 2. Tuyệt đối KHÔNG tự suy đoán kiến thức/bài học chưa có trong tài liệu PDF.
 * 3. Các điểm thiếu chi tiết trong tài liệu PDF (như Tuần 35 để trống tên chủ điểm và ghi chung Bài 1, Bài 2, Bài 3)
 *    được ghi rõ trong `PDF_HK2_SYLLABUS_NOTES` để báo cáo giáo viên xác nhận.
 */

export interface VnHk2WeekSyllabus {
  week: number;
  theme: string;
  stage: 'chu_diem' | 'on_tap_cuoi_nam';
  title: string;
  lessons: string[];
  focusSummary: string;
  keyTopics: string[];
  spellingFocus: string[];
  integratedSkills: string[];
  localAdjustments: string[];
}

export interface PdfHk2SyllabusNote {
  id: string;
  page: number;
  week: number;
  observedText: string;
  note: string;
}

/**
 * Các điểm cần giáo viên xác nhận từ tài liệu PDF Học kì II (trang 11–24).
 * Hệ thống KHÔNG tự suy đoán bài học không có trong tài liệu.
 */
export const PDF_HK2_SYLLABUS_NOTES: PdfHk2SyllabusNote[] = [
  {
    id: 'pdf-hk2-note-w35',
    page: 23,
    week: 35,
    observedText: 'Tuần 35: Cột Chủ đề để trống; tên bài ghi "Bài 1 (Tiết 1+2)", "Bài 2 (Tiết 3+4)", "Bài 3 (Tiết 5+6)", Luyện tập (4 tiết), Đánh giá cuối năm học (2 tiết).',
    note: 'Do tài liệu không nêu tên bài đọc riêng cho Tuần 35, toàn bộ câu hỏi Tuần 35 được xây dựng theo hướng ôn tập tổng hợp kiến thức đã học từ Tuần 19 đến Tuần 34 (8 chủ điểm) để chuẩn bị đánh giá cuối năm học.',
  },
  {
    id: 'pdf-hk2-note-w21-gddp',
    page: 14,
    week: 21,
    observedText: 'Bài 3: Cả nhà đi chơi núi — GDĐP CĐ5: Đà Nẵng có núi Bà Nà, núi Ngũ Hành Sơn, núi Sơn Trà, núi Thần Tài, núi Ngọc Linh, núi Chúa (Ấn Sơn), núi Bằng Am, đỉnh Quế.',
    note: 'Đã tích hợp đúng các địa danh núi địa phương sau sáp nhập theo ghi chú của giáo viên trong tài liệu.',
  },
  {
    id: 'pdf-hk2-note-w34-gddp',
    page: 23,
    week: 34,
    observedText: 'Bài 6: Du lịch biển Việt Nam — GDĐP CĐ7: Bãi biển Mỹ Khê thuộc phường An Hải (thay phường Phước Mỹ); Ôn tập: Thành Điện Hải thuộc phường Hải Châu, TP Đà Nẵng.',
    note: 'Đã cập nhật đúng tên đơn vị hành chính phường An Hải và di tích Thành Điện Hải theo tài liệu giáo viên cung cấp.',
  },
];

/**
 * Bảng phân phối chương trình chính thức Tiếng Việt lớp 1 – Học kì II (Tuần 19 – Tuần 35)
 */
export const VN_HK2_WEEKLY_SYLLABUS: VnHk2WeekSyllabus[] = [
  {
    week: 19,
    theme: 'Tôi và các bạn',
    stage: 'chu_diem',
    title: 'Tuần 19: Tôi và các bạn (Bài 1 – Bài 3)',
    lessons: [
      'Bài 1: Tôi là học sinh lớp 1 (Tiết 1–4)',
      'Bài 2: Đôi tai xấu xí (Tiết 1–4)',
      'Bài 3: Bạn của gió (Tiết 1–2)',
      'Luyện tập (2 tiết)',
    ],
    focusSummary: 'Chủ điểm Tôi và các bạn: Tôi là học sinh lớp 1, Đôi tai xấu xí, Bạn của gió',
    keyTopics: ['học sinh lớp 1', 'đôi tai thỏ', 'bạn của gió', 'tôn trọng sự khác biệt', 'yêu quý loài vật'],
    spellingFocus: ['c/k', 'g/gh', 'l/n', 'ch/tr'],
    integratedSkills: [
      'Quyền được học tập, tôn trọng đặc điểm và giá trị riêng của bản thân',
      'Yêu quý các loài vật có ích, không săn bắt động vật',
    ],
    localAdjustments: ['Bài 3: giới thiệu hình ảnh máy bay dân sự, máy bay quân sự gắn trò chơi Bạn của gió.'],
  },
  {
    week: 20,
    theme: 'Tôi và các bạn',
    stage: 'chu_diem',
    title: 'Tuần 20: Tôi và các bạn (Bài 4 – Bài 5 & Ôn tập)',
    lessons: [
      'Bài 4: Giải thưởng tình bạn (Tiết 1–4)',
      'Bài 5: Sinh nhật của voi con (Tiết 1–4)',
      'Ôn tập (2 tiết)',
      'Luyện tập (2 tiết)',
    ],
    focusSummary: 'Chủ điểm Tôi và các bạn: Giải thưởng tình bạn, Sinh nhật của voi con, Ôn tập chủ điểm',
    keyTopics: ['tình bạn', 'hợp tác', 'động viên bạn', 'sinh nhật voi con', 'chia sẻ niềm vui'],
    spellingFocus: ['s/x', 'ch/tr', 'd/r/gi', 'ng/ngh'],
    integratedSkills: [
      'Hợp tác, động viên bạn, giúp đỡ bạn hòa nhập',
      'Biết chúc mừng, chia sẻ niềm vui, không tranh giành làm bạn buồn',
    ],
    localAdjustments: [],
  },
  {
    week: 21,
    theme: 'Mái ấm gia đình',
    stage: 'chu_diem',
    title: 'Tuần 21: Mái ấm gia đình (Bài 1 – Bài 3)',
    lessons: [
      'Bài 1: Nụ hôn trên bàn tay (Tiết 1–4)',
      'Bài 2: Làm anh (2 tiết)',
      'Bài 3: Cả nhà đi chơi núi (Tiết 1–4)',
      'Luyện tập (2 tiết)',
    ],
    focusSummary: 'Chủ điểm Mái ấm gia đình: Nụ hôn trên bàn tay, Làm anh, Cả nhà đi chơi núi',
    keyTopics: ['tình cảm gia đình', 'ông bà cha mẹ', 'nhường nhịn em nhỏ', 'đi chơi núi cùng cả nhà'],
    spellingFocus: ['l/n', 'ch/tr', 's/x', 'd/r/gi'],
    integratedSkills: [
      'Thể hiện tình cảm yêu thương với ông bà, cha mẹ',
      'Nhường nhịn, giúp đỡ em nhỏ',
      'Đi cùng người lớn, không xả rác, không bẻ cành hái hoa khi đi chơi núi',
    ],
    localAdjustments: [
      'GDĐP Đà Nẵng: nhận biết núi Bà Nà, Ngũ Hành Sơn, Sơn Trà, Thần Tài, Ngọc Linh, núi Chúa (Ấn Sơn), Bằng Am, đỉnh Quế.',
    ],
  },
  {
    week: 22,
    theme: 'Mái ấm gia đình',
    stage: 'chu_diem',
    title: 'Tuần 22: Mái ấm gia đình (Bài 4 – Bài 6 & Ôn tập)',
    lessons: [
      'Bài 4: Quạt cho bà ngủ (Tiết 1–2)',
      'Bài 5: Bữa cơm gia đình (Tiết 1–4)',
      'Bài 6: Ngôi nhà (Tiết 1–2)',
      'Ôn tập (2 tiết)',
      'Luyện tập (2 tiết)',
    ],
    focusSummary: 'Chủ điểm Mái ấm gia đình: Quạt cho bà ngủ, Bữa cơm gia đình, Ngôi nhà, Ôn tập chủ điểm',
    keyTopics: ['hiếu thảo với bà', 'bữa cơm sum vầy', 'ngôi nhà thân yêu', 'giữ nhà cửa gọn gàng'],
    spellingFocus: ['ch/tr', 's/x', 'l/n', 'd/r/gi'],
    integratedSkills: [
      'Chăm sóc ông bà, phụ giúp việc nhà vừa sức',
      'Giữ nhà cửa gọn gàng và thực hiện quy tắc an toàn gia đình',
    ],
    localAdjustments: [],
  },
  {
    week: 23,
    theme: 'Mái trường mến yêu',
    stage: 'chu_diem',
    title: 'Tuần 23: Mái trường mến yêu (Bài 1 – Bài 3)',
    lessons: [
      'Bài 1: Tôi đi học (Tiết 1–4)',
      'Bài 2: Đi học (Tiết 1–2)',
      'Bài 3: Hoa yêu thương (Tiết 1–4)',
      'Luyện tập (2 tiết)',
    ],
    focusSummary: 'Chủ điểm Mái trường mến yêu: Tôi đi học, Đi học, Hoa yêu thương',
    keyTopics: ['con đường đến trường', 'cô giáo thầy giáo', 'lớp học', 'hoa yêu thương', 'chăm sóc cây xanh trường lớp'],
    spellingFocus: ['ch/tr', 's/x', 'l/n', 'd/r/gi'],
    integratedSkills: [
      'Yêu quý ngôi trường, con đường đến trường, chăm sóc cây xanh và vệ sinh trường lớp',
      'Tự hào truyền thống học tập của quê hương',
    ],
    localAdjustments: [],
  },
  {
    week: 24,
    theme: 'Mái trường mến yêu',
    stage: 'chu_diem',
    title: 'Tuần 24: Mái trường mến yêu (Bài 4 – Bài 6 & Ôn tập)',
    lessons: [
      'Bài 4: Cây bàng và lớp học (2 tiết)',
      'Bài 5: Bác trống trường (Tiết 1–4)',
      'Bài 6: Giờ ra chơi (2 tiết)',
      'Ôn tập (2 tiết)',
      'Luyện tập (2 tiết)',
    ],
    focusSummary: 'Chủ điểm Mái trường mến yêu: Cây bàng và lớp học, Bác trống trường, Giờ ra chơi, Ôn tập',
    keyTopics: ['cây bàng sân trường', 'bác trống trường', 'giờ ra chơi an toàn', 'chơi đoàn kết'],
    spellingFocus: ['ch/tr', 's/x', 'l/n', 'd/r/gi'],
    integratedSkills: [
      'Yêu quý cây xanh sân trường, không bẻ cành hái lá',
      'Chơi đoàn kết giờ ra chơi, không chạy đùa quá mức hay xô đẩy',
    ],
    localAdjustments: [],
  },
  {
    week: 25,
    theme: 'Điều em cần biết',
    stage: 'chu_diem',
    title: 'Tuần 25: Điều em cần biết (Bài 1 – Bài 3)',
    lessons: [
      'Bài 1: Rửa tay trước khi ăn (Tiết 1–4)',
      'Bài 2: Lời chào (2 tiết)',
      'Bài 3: Khi mẹ vắng nhà (Tiết 1–4)',
      'Luyện tập (2 tiết)',
    ],
    focusSummary: 'Chủ điểm Điều em cần biết: Rửa tay trước khi ăn, Lời chào, Khi mẹ vắng nhà',
    keyTopics: ['rửa tay sạch khuẩn', 'lời chào lễ phép', 'an toàn khi ở nhà', 'không mở cửa cho người lạ'],
    spellingFocus: ['ch/tr', 's/x', 'l/n', 'd/r/gi'],
    integratedSkills: [
      'Rửa tay bằng xà phòng trước khi ăn và sau khi đi vệ sinh',
      'Chọn lời chào lễ phép phù hợp từng tình huống',
      'Không mở cửa cho người lạ, không cung cấp thông tin cá nhân cho người lạ',
    ],
    localAdjustments: [],
  },
  {
    week: 26,
    theme: 'Điều em cần biết',
    stage: 'chu_diem',
    title: 'Tuần 26: Điều em cần biết (Bài 4 – Bài 5 & Ôn tập)',
    lessons: [
      'Bài 4: Nếu không may bị lạc (Tiết 1–4)',
      'Bài 5: Đèn giao thông (Tiết 1–4)',
      'Ôn tập (2 tiết)',
      'Luyện tập (2 tiết)',
    ],
    focusSummary: 'Chủ điểm Điều em cần biết: Nếu không may bị lạc, Đèn giao thông, Ôn tập chủ điểm',
    keyTopics: ['bình tĩnh khi bị lạc', 'tìm công an bảo vệ', 'đèn đỏ vàng xanh', 'an toàn giao thông'],
    spellingFocus: ['ch/tr', 's/x', 'l/n', 'd/r/gi'],
    integratedSkills: [
      'Bình tĩnh tìm người lớn đáng tin cậy (công an, bảo vệ) và nhờ gọi bố mẹ khi bị lạc',
      'Tuân thủ tín hiệu đèn giao thông: đèn đỏ dừng lại, đèn vàng đi chậm, đèn xanh được đi',
    ],
    localAdjustments: [],
  },
  {
    week: 27,
    theme: 'Bài học từ cuộc sống',
    stage: 'chu_diem',
    title: 'Tuần 27: Bài học từ cuộc sống (Bài 1 – Bài 3)',
    lessons: [
      'Bài 1: Kiến và chim bồ câu (Tiết 1–4)',
      'Bài 2: Câu chuyện của rễ (2 tiết)',
      'Bài 3: Câu hỏi của sói (Tiết 1–4)',
      'Luyện tập (2 tiết)',
    ],
    focusSummary: 'Chủ điểm Bài học từ cuộc sống: Kiến và chim bồ câu, Câu chuyện của rễ, Câu hỏi của sói',
    keyTopics: ['giúp đỡ lẫn nhau', 'kiến và bồ câu', 'rễ cây nuôi cây', 'tự tin ứng xử thông minh'],
    spellingFocus: ['ch/tr', 's/x', 'l/n', 'd/r/gi'],
    integratedSkills: [
      'Yêu quý loài vật, biết giúp đỡ và biết ơn người đã cứu giúp mình',
      'Hiểu vai trò của rễ cây và biết chăm sóc, bảo vệ cây',
      'Tự tin, bình tĩnh ứng xử khôn ngoan trước tình huống khó',
    ],
    localAdjustments: [],
  },
  {
    week: 28,
    theme: 'Bài học từ cuộc sống',
    stage: 'chu_diem',
    title: 'Tuần 28: Bài học từ cuộc sống (Bài 4 – Bài 5 & Ôn tập)',
    lessons: [
      'Bài 4: Chú bé chăn cừu (Tiết 1–4)',
      'Bài 5: Tiếng vọng của núi (Tiết 1–4)',
      'Ôn tập (2 tiết)',
      'Luyện tập (2 tiết)',
    ],
    focusSummary: 'Chủ điểm Bài học từ cuộc sống: Chú bé chăn cừu, Tiếng vọng của núi, Ôn tập chủ điểm',
    keyTopics: ['không nói dối', 'trung thực', 'tiếng vọng của núi', 'nói lời hay ý đẹp'],
    spellingFocus: ['ch/tr', 's/x', 'l/n', 'd/r/gi'],
    integratedSkills: [
      'Trung thực, không nói dối để luôn nhận được sự tin yêu của mọi người',
      'Nói lời nhẹ nhàng, thân thiện thì sẽ nhận lại lời đáp tốt đẹp',
    ],
    localAdjustments: [],
  },
  {
    week: 29,
    theme: 'Thiên nhiên kì thú',
    stage: 'chu_diem',
    title: 'Tuần 29: Thiên nhiên kì thú (Bài 1 – Bài 3)',
    lessons: [
      'Bài 1: Loài chim của biển cả (Tiết 1–4)',
      'Bài 2: Bảy sắc cầu vồng (Tiết 1–2)',
      'Bài 3: Chúa tể rừng xanh (Tiết 1–4)',
      'Luyện tập (2 tiết)',
    ],
    focusSummary: 'Chủ điểm Thiên nhiên kì thú: Loài chim của biển cả, Bảy sắc cầu vồng, Chúa tể rừng xanh',
    keyTopics: ['chim hải âu', 'bảy sắc cầu vồng', 'hổ chúa tể rừng xanh', 'bảo vệ động vật quý hiếm'],
    spellingFocus: ['ch/tr', 's/x', 'l/n', 'd/r/gi'],
    integratedSkills: [
      'Yêu quý và bảo vệ loài chim biển, động vật quý hiếm',
      'Cảm nhận vẻ đẹp kì diệu của thiên nhiên',
    ],
    localAdjustments: [],
  },
  {
    week: 30,
    theme: 'Thiên nhiên kì thú',
    stage: 'chu_diem',
    title: 'Tuần 30: Thiên nhiên kì thú (Bài 4 – Bài 5 & Ôn tập)',
    lessons: [
      'Bài 4: Cuộc thi tài năng rừng xanh (Tiết 1–4)',
      'Bài 5: Cây liễu dẻo dai (Tiết 1–4)',
      'Ôn tập (2 tiết)',
      'Luyện tập (2 tiết)',
    ],
    focusSummary: 'Chủ điểm Thiên nhiên kì thú: Cuộc thi tài năng rừng xanh, Cây liễu dẻo dai, Ôn tập chủ điểm',
    keyTopics: ['tài năng các loài vật', 'cây liễu mềm mại dẻo dai', 'tôn trọng khả năng riêng', 'bảo vệ cây xanh'],
    spellingFocus: ['ch/tr', 's/x', 'l/n', 'd/r/gi'],
    integratedSkills: [
      'Mỗi bạn đều có khả năng riêng đáng trân trọng',
      'Yêu quý, giữ gìn cây liễu và các loài cây xanh có ích',
    ],
    localAdjustments: [],
  },
  {
    week: 31,
    theme: 'Thế giới trong mắt em',
    stage: 'chu_diem',
    title: 'Tuần 31: Thế giới trong mắt em (Bài 1 – Bài 4)',
    lessons: [
      'Bài 1: Tia nắng đi đâu (2 tiết)',
      'Bài 2: Trong giấc mơ buổi sáng (2 tiết)',
      'Bài 3: Ngày mới bắt đầu (Tiết 1–4)',
      'Bài 4: Hỏi mẹ (2 tiết)',
      'Luyện tập (2 tiết)',
    ],
    focusSummary: 'Chủ điểm Thế giới trong mắt em: Tia nắng đi đâu, Trong giấc mơ buổi sáng, Ngày mới bắt đầu, Hỏi mẹ',
    keyTopics: ['tia nắng ban mai', 'giấc mơ buổi sáng', 'ngày mới bắt đầu', 'dậy sớm đi học', 'hỏi mẹ về thế giới'],
    spellingFocus: ['ch/tr', 's/x', 'l/n', 'd/r/gi'],
    integratedSkills: [
      'Hình thành thói quen dậy sớm, chuẩn bị đi học đúng giờ, bắt đầu ngày mới tích cực',
      'Ham học hỏi, quan sát thế giới xung quanh',
    ],
    localAdjustments: [],
  },
  {
    week: 32,
    theme: 'Thế giới trong mắt em',
    stage: 'chu_diem',
    title: 'Tuần 32: Thế giới trong mắt em (Bài 5 – Bài 7 & Ôn tập)',
    lessons: [
      'Bài 5: Những cánh cò (Tiết 1–4)',
      'Bài 6: Buổi trưa hè (2 tiết)',
      'Bài 7: Hoa phượng (2 tiết)',
      'Ôn tập (2 tiết)',
      'Luyện tập (2 tiết)',
    ],
    focusSummary: 'Chủ điểm Thế giới trong mắt em: Những cánh cò, Buổi trưa hè, Hoa phượng, Ôn tập chủ điểm',
    keyTopics: ['những cánh cò trắng', 'buổi trưa hè yên bình', 'hoa phượng đỏ mùa hè', 'bảo vệ ao hồ cây hoa'],
    spellingFocus: ['ch/tr', 's/x', 'l/n', 'd/r/gi'],
    integratedSkills: [
      'Giữ yên tĩnh, không xả rác, bảo vệ môi trường sống của chim cò ở ao hồ đầm',
      'Cảm nhận vẻ đẹp buổi trưa hè và bảo vệ cây xanh, hoa phượng',
    ],
    localAdjustments: [],
  },
  {
    week: 33,
    theme: 'Đất nước con người',
    stage: 'chu_diem',
    title: 'Tuần 33: Đất nước con người (Bài 1 – Bài 3)',
    lessons: [
      'Bài 1: Cậu bé thông minh (Tiết 1–4)',
      'Bài 2: Lính cứu hỏa (Tiết 1–4)',
      'Bài 3: Lớn lên bạn làm gì? (2 tiết)',
      'Luyện tập (2 tiết)',
    ],
    focusSummary: 'Chủ điểm Đất nước con người: Cậu bé thông minh, Lính cứu hỏa, Lớn lên bạn làm gì?',
    keyTopics: ['cậu bé thông minh', 'chú lính cứu hỏa', 'số 114 phòng cháy', 'ước mơ nghề nghiệp có ích'],
    spellingFocus: ['ch/tr', 's/x', 'l/n', 'd/r/gi'],
    integratedSkills: [
      'Ghi nhớ số điện thoại báo cháy 114, không nghịch lửa, bình tĩnh báo người lớn khi có cháy',
      'Tôn trọng ước mơ của bạn và quý trọng mọi nghề nghiệp có ích',
    ],
    localAdjustments: [],
  },
  {
    week: 34,
    theme: 'Đất nước con người',
    stage: 'chu_diem',
    title: 'Tuần 34: Đất nước con người (Bài 4 – Bài 6 & Ôn tập)',
    lessons: [
      'Bài 4: Ruộng bậc thang ở Sa Pa (2 tiết)',
      'Bài 5: Nhớ ơn (2 tiết)',
      'Bài 6: Du lịch biển Việt Nam (Tiết 1–4)',
      'Ôn tập (2 tiết)',
      'Luyện tập (2 tiết)',
    ],
    focusSummary: 'Chủ điểm Đất nước con người: Ruộng bậc thang ở Sa Pa, Nhớ ơn, Du lịch biển Việt Nam, Ôn tập',
    keyTopics: ['ruộng bậc thang Sa Pa', 'nhớ ơn người có công', 'du lịch biển Việt Nam', 'bãi biển Mỹ Khê phường An Hải', 'Thành Điện Hải'],
    spellingFocus: ['ch/tr', 's/x', 'l/n', 'd/r/gi'],
    integratedSkills: [
      'Yêu quê hương, trân trọng cảnh đẹp đất nước và lòng biết ơn',
      'Bảo vệ ruộng bậc thang và môi trường biển sạch đẹp',
    ],
    localAdjustments: [
      'GDĐP CĐ7: Bãi biển Mỹ Khê thuộc phường An Hải (trước là Phước Mỹ), nước trong xanh, cát trắng.',
      'GDĐP CĐ2: Di tích lịch sử Thành Điện Hải thuộc phường Hải Châu, TP Đà Nẵng.',
    ],
  },
  {
    week: 35,
    theme: 'Ôn tập cuối năm',
    stage: 'on_tap_cuoi_nam',
    title: 'Tuần 35: Ôn tập tổng hợp và Đánh giá cuối năm học',
    lessons: [
      'Bài 1 (Tiết 1+2)',
      'Bài 2 (Tiết 3+4)',
      'Bài 3 (Tiết 5+6)',
      'Luyện tập (4 tiết)',
      'Đánh giá cuối năm học: Đọc thành tiếng, Đọc hiểu, Viết, Nói và nghe (2 tiết)',
    ],
    focusSummary: 'Ôn tập tổng hợp 8 chủ điểm Học kì II (Tuần 19–34): từ ngữ, chính tả, câu văn, đọc hiểu, nghe kể chuyện và lời chúc',
    keyTopics: ['tổng hợp 8 chủ điểm HK II', 'chính tả', 'từ ngữ và câu', 'đọc hiểu đoạn văn', 'nghe hiểu và kể chuyện'],
    spellingFocus: ['c/k', 'g/gh', 'ng/ngh', 'ch/tr', 's/x', 'l/n', 'd/r/gi'],
    integratedSkills: [
      'Củng cố toàn diện kĩ năng Đọc, Viết, Nói và Nghe cuối năm lớp 1',
    ],
    localAdjustments: [
      'Theo tài liệu PDF, Tuần 35 không tách tên chủ điểm riêng nên toàn bộ câu hỏi tập trung ôn tập kiến thức đã học từ Tuần 19 đến Tuần 34.',
    ],
  },
];

const HK2_SYLLABUS_BY_WEEK = new Map<number, VnHk2WeekSyllabus>(
  VN_HK2_WEEKLY_SYLLABUS.map((item) => [item.week, item])
);

export function getVnHk2WeekSyllabus(week: number): VnHk2WeekSyllabus | undefined {
  return HK2_SYLLABUS_BY_WEEK.get(week);
}
