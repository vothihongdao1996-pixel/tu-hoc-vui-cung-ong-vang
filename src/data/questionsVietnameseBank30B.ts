/**
 * Ngân hàng chuẩn hóa ≥ 30 câu hỏi / trò chơi cho 10 trò chơi Tiếng Việt lớp 1 (tv-11 → tv-20)
 * Bám sát Chương trình GDPT 2018 – Bộ sách Kết nối tri thức với cuộc sống.
 * Giữ nguyên 100% câu hỏi gốc hiện có và mở rộng lên 30 câu/trò chơi.
 */

import {
  TV_PUZZLE_WORD_QUESTIONS,
  TV_PICTURE_WORD_QUESTIONS,
  FILL_SENTENCE_QUESTIONS,
  FillWordSentenceQuestion,
  ARRANGE_SENTENCE_QUESTIONS,
  ArrangeSentenceQuestion,
  TV_READING_SENTENCE_QUESTIONS,
  TV_CHALLENGE_QUESTIONS,
  READING_QUESTIONS,
  ReadingComprehensionQuestion,
  TV_LISTENING_STORY_QUESTIONS,
  TV_STORY_ORDER_QUESTIONS,
  TV_POSTCARD_QUESTIONS,
} from './questionsAll';

// ==================== TV-11: LẬT MẢNH GHÉP ĐOÁN TỪ (30 câu) ====================
const TV11_EXTRA: Array<[string, string, string, string[]]> = [
  ['🐝', 'Loài côn trùng chăm chỉ bay đi hút mật hoa', 'con ong', ['con ong', 'con kiến', 'con bướm', 'con chuồn chuồn']],
  ['☀️', 'Tỏa nắng ấm áp vào mỗi buổi sáng', 'mặt trời', ['mặt trời', 'mặt trăng', 'ngôi sao', 'đám mây']],
  ['🌙', 'Tỏa ánh sáng dịu dàng trên bầu trời đêm', 'mặt trăng', ['mặt trăng', 'mặt trời', 'cầu vồng', 'cơn mưa']],
  ['✏️', 'Đồ dùng học tập giúp bé tập viết và vẽ tranh', 'bút chì', ['bút chì', 'cục tẩy', 'thước kẻ', 'quyển vở']],
  ['📏', 'Đồ dùng giúp bé kẻ những đường thẳng tắp', 'thước kẻ', ['thước kẻ', 'bút sáp', 'cặp sách', 'hộp bút']],
  ['⏰', 'Đồ vật có kim ngắn kim dài báo giờ đúng', 'đồng hồ', ['đồng hồ', 'tờ lịch', 'bóng đèn', 'chiếc quạt']],
  ['🍎', 'Loại quả vỏ đỏ, ruột giòn ngọt thanh', 'quả táo', ['quả táo', 'quả cam', 'quả lê', 'quả chuối']],
  ['🍉', 'Quả to vỏ xanh, ruột đỏ mát lành mùa hè', 'dưa hấu', ['dưa hấu', 'dâu tây', 'quả xoài', 'quả ổi']],
  ['🥕', 'Loại củ màu cam mà bạn thỏ rất thích ăn', 'cà rốt', ['cà rốt', 'khoai tây', 'củ cải', 'quả bí']],
  ['🐰', 'Con vật lông trắng muốt, đôi tai dài vểnh lên', 'con thỏ', ['con thỏ', 'con mèo', 'con chó', 'con sóc']],
  ['🐢', 'Con vật mang chiếc mai cứng trên lưng, đi rất chậm', 'con rùa', ['con rùa', 'con cá', 'con ếch', 'con vịt']],
  ['🐘', 'Con vật to lớn có chiếc vòi dài và đôi tai rộng', 'con voi', ['con voi', 'con hổ', 'con ngựa', 'con bò']],
  ['🐱', 'Con vật đáng yêu thích rình bắt chuột', 'con mèo', ['con mèo', 'con vịt', 'con gà', 'con lợn']],
  ['🐶', 'Người bạn trung thành trông giữ ngôi nhà', 'con chó', ['con chó', 'con thỏ', 'con dê', 'con cừu']],
  ['🪷', 'Loài hoa màu hồng mọc giữa đầm nước tỏa hương thơm', 'hoa sen', ['hoa sen', 'hoa đào', 'hoa mai', 'hoa cúc']],
  ['🌸', 'Loài hoa hồng phớt nở rộ báo hiệu mùa xuân miền Bắc', 'hoa đào', ['hoa đào', 'hoa phượng', 'hoa sen', 'hoa hướng dương']],
  ['🚲', 'Phương tiện có hai bánh, bé đạp chân để di chuyển', 'xe đạp', ['xe đạp', 'ô tô', 'tàu hỏa', 'máy bay']],
  ['🚂', 'Phương tiện dài gồm nhiều toa chạy trên đường ray', 'tàu hỏa', ['tàu hỏa', 'xe buýt', 'thuyền buồm', 'xe máy']],
  ['✈️', 'Phương tiện có đôi cánh bay cao trên bầu trời', 'máy bay', ['máy bay', 'tàu thủy', 'xe đạp', 'ô tô']],
  ['🏠', 'Nơi ấm áp gia đình em cùng nhau sinh sống', 'ngôi nhà', ['ngôi nhà', 'công viên', 'siêu thị', 'bến xe']],
  ['🏫', 'Nơi có thầy cô, bạn bè và lớp học thân yêu', 'ngôi trường', ['ngôi trường', 'bệnh viện', 'nhà ga', 'bưu điện']],
  ['📘', 'Đồ dùng có nhiều trang kẻ ô ly để bé viết bài', 'quyển vở', ['quyển vở', 'bảng con', 'viên phấn', 'cục tẩy']],
  ['☂️', 'Đồ vật bé mở ra để che mưa hoặc che nắng', 'cái ô', ['cái ô', 'chiếc mũ', 'đôi giày', 'áo mưa']],
  ['🎈', 'Đồ chơi tròn rực rỡ sắc màu bay bổng lên cao', 'bóng bay', ['bóng bay', 'quả cầu', 'con diều', 'chong chóng']],
  ['🦋', 'Loài vật nhỏ có đôi cánh sặc sỡ bay lượn quanh vườn hoa', 'con bướm', ['con bướm', 'con ong', 'con kiến', 'con dế']],
  ['🐥', 'Con vật nhỏ lông vàng ươm kêu chiếp chiếp', 'gà con', ['gà con', 'vịt con', 'chim sẻ', 'mèo con']],
  ['🍓', 'Quả nhỏ màu đỏ tươi, vị chua ngọt thơm ngon', 'dâu tây', ['dâu tây', 'quả nho', 'quả lê', 'quả đào']],
  ['🌳', 'Loài cây xanh tỏa bóng mát cho sân trường em', 'cây xanh', ['cây xanh', 'ngọn núi', 'dòng sông', 'cánh đồng']],
];

export const TV11_PUZZLE_WORD_BANK30 = [
  ...TV_PUZZLE_WORD_QUESTIONS,
  ...TV11_EXTRA.map(([emoji, clue, ans, opts], idx) => {
    const rot = idx % opts.length;
    const rotated = [...opts.slice(rot), ...opts.slice(0, rot)];
    return {
      id: `pw-e${idx + 1}`,
      imageEmoji: emoji,
      clue,
      correctAnswer: ans,
      options: rotated,
      prompt: 'Mảnh ghép hé lộ hình ảnh quen thuộc. Bé hãy đoán xem đây là gì nhé:',
      hint: `Gợi ý: ${clue} -> chính là "${ans}"!`,
    };
  }),
];

// ==================== TV-12: TÌM TỪ THEO TRANH (30 câu) ====================
const TV12_EXTRA: Array<[string, string, string[], string]> = [
  ['🐝', 'Con ong vàng', ['Con ong vàng', 'Con bướm trắng', 'Con chuồn chuồn', 'Con kiến đỏ'], 'Chú ong chăm chỉ làm mật!'],
  ['🍎', 'Quả táo đỏ', ['Quả táo đỏ', 'Quả cam vàng', 'Quả lê xanh', 'Quả chuối chín'], 'Quả táo màu đỏ tươi!'],
  ['🍌', 'Quả chuối chín', ['Quả chuối chín', 'Quả dưa hấu', 'Quả dâu tây', 'Quả xoài'], 'Quả chuối dài cong màu vàng!'],
  ['🍉', 'Quả dưa hấu', ['Quả dưa hấu', 'Quả cam', 'Quả bưởi', 'Quả ổi'], 'Miếng dưa hấu ruột đỏ hạt đen!'],
  ['🍓', 'Quả dâu tây', ['Quả dâu tây', 'Quả nho tím', 'Quả táo đỏ', 'Quả đào'], 'Quả dâu tây đỏ mọng!'],
  ['🍊', 'Quả cam', ['Quả cam', 'Quả lê', 'Quả táo', 'Quả chuối'], 'Quả cam tròn màu da cam!'],
  ['🥕', 'Củ cà rốt', ['Củ cà rốt', 'Củ khoai tây', 'Quả cà chua', 'Bắp ngô'], 'Củ cà rốt màu cam!'],
  ['🐱', 'Con mèo', ['Con mèo', 'Con chó', 'Con thỏ', 'Con chuột'], 'Chú mèo có ria mép xinh!'],
  ['🐶', 'Con chó', ['Con chó', 'Con mèo', 'Con lợn', 'Con gấu'], 'Chú cún con đáng yêu!'],
  ['🐰', 'Con thỏ', ['Con thỏ', 'Con sóc', 'Con chuột', 'Con dê'], 'Chú thỏ có đôi tai dài!'],
  ['🦆', 'Con vịt', ['Con vịt', 'Con gà', 'Con chim', 'Con ngỗng'], 'Chú vịt bơi giỏi dưới ao!'],
  ['🐸', 'Con ếch', ['Con ếch', 'Con rùa', 'Con cá', 'Con cua'], 'Chú ếch xanh hay kêu ộp ộp!'],
  ['🐢', 'Con rùa', ['Con rùa', 'Con ếch', 'Con ốc', 'Con tôm'], 'Chú rùa mang chiếc mai xanh!'],
  ['🐘', 'Con voi', ['Con voi', 'Con hổ', 'Con sư tử', 'Con ngựa'], 'Chú voi có chiếc vòi dài!'],
  ['🐟', 'Con cá', ['Con cá', 'Con tôm', 'Con cua', 'Con ốc'], 'Chú cá bơi tung tăng dưới nước!'],
  ['🦋', 'Con bướm', ['Con bướm', 'Con ong', 'Con chim', 'Con bọ rùa'], 'Chú bướm có đôi cánh rực rỡ!'],
  ['🌸', 'Hoa đào', ['Hoa đào', 'Hoa sen', 'Hoa cúc', 'Hoa hồng'], 'Bông hoa đào năm cánh hồng thắm!'],
  ['🪷', 'Hoa sen', ['Hoa sen', 'Hoa mai', 'Hoa hồng', 'Hoa hướng dương'], 'Bông hoa sen hồng nở trên hồ!'],
  ['☀️', 'Mặt trời', ['Mặt trời', 'Mặt trăng', 'Ngôi sao', 'Đám mây'], 'Ông mặt trời tỏa ánh nắng vàng!'],
  ['🌙', 'Mặt trăng', ['Mặt trăng', 'Mặt trời', 'Cầu vồng', 'Cơn mưa'], 'Vầng trăng khuyết vàng êm dịu!'],
  ['🌈', 'Cầu vồng', ['Cầu vồng', 'Đám mây', 'Ngôi sao', 'Tia nắng'], 'Cầu vồng bảy sắc lung linh!'],
  ['🚗', 'Xe ô tô', ['Xe ô tô', 'Xe đạp', 'Tàu hỏa', 'Máy bay'], 'Chiếc xe ô tô bốn bánh!'],
  ['🚂', 'Tàu hỏa', ['Tàu hỏa', 'Ô tô', 'Xe máy', 'Thuyền buồm'], 'Đoàn tàu hỏa chạy xình xịch!'],
  ['✈️', 'Máy bay', ['Máy bay', 'Tàu thủy', 'Xe buýt', 'Xe đạp'], 'Chiếc máy bay lượn trên bầu trời!'],
  ['🎒', 'Cặp sách', ['Cặp sách', 'Hộp bút', 'Quyển vở', 'Bảng con'], 'Chiếc cặp sách bé đeo tới lớp!'],
  ['✏️', 'Bút chì', ['Bút chì', 'Thước kẻ', 'Cục tẩy', 'Quyển sách'], 'Chiếc bút chì dùng để tập viết!'],
  ['⏰', 'Đồng hồ', ['Đồng hồ', 'Tờ lịch', 'Cái quạt', 'Bóng đèn'], 'Chiếc đồng hồ báo giờ học!'],
  ['🏠', 'Ngôi nhà', ['Ngôi nhà', 'Cây xanh', 'Ngọn núi', 'Dòng sông'], 'Ngôi nhà mái đỏ ấm cúng!'],
];

export const TV12_PICTURE_WORD_BANK30 = [
  ...TV_PICTURE_WORD_QUESTIONS,
  ...TV12_EXTRA.map(([emoji, ans, opts, hint], idx) => {
    const rot = idx % opts.length;
    const rotated = [...opts.slice(rot), ...opts.slice(0, rot)];
    return {
      id: `piw-e${idx + 1}`,
      imageEmoji: emoji,
      options: rotated,
      correctAnswer: ans,
      prompt: 'Bé hãy quan sát hình vẽ và chọn từ ngữ phù hợp nhất nhé:',
      hint,
    };
  }),
];

// ==================== TV-13: ĐIỀN TỪ VÀO CÂU (30 câu) ====================
const FILL_SENTENCE_EXTRA: Array<[string, string, string[], string]> = [
  ['Chú ong vàng chăm chỉ đi tìm ... ngọt.', 'mật', ['mật', 'đá', 'cát', 'giấy'], 'Ong bay đến hoa để tìm mật ngọt!'],
  ['Mỗi sáng, em thức dậy đánh ... và rửa mặt sạch sẽ.', 'răng', ['răng', 'trống', 'đàn', 'cầu'], 'Buổi sáng bé cần đánh răng rửa mặt!'],
  ['Trên cành cây, đàn chim hót ... chào buổi sớm.', 'líu lo', ['líu lo', 'ầm ầm', 'ì ầm', 'xào xạc'], 'Tiếng chim hót trong trẻo gọi là líu lo!'],
  ['Bác nông dân đang cày ... trên cánh đồng lúa.', 'ruộng', ['ruộng', 'bàn', 'sách', 'nhà'], 'Bác nông dân cày ruộng trồng lúa!'],
  ['Mùa xuân về, hoa đào và hoa mai đua nhau ... rộ.', 'nở', ['nở', 'bay', 'chạy', 'bơi'], 'Các loài hoa nở rộ đón mùa xuân!'],
  ['Đàn cá vàng ... lội tung tăng trong bể nước trong veo.', 'bơi', ['bơi', 'bay', 'trèo', 'nhảy'], 'Cá sống dưới nước nên bơi lội tung tăng!'],
  ['Chú mèo con có bộ ... màu tam thể rất mềm mượt.', 'lông', ['lông', 'vảy', 'mai', 'vỏ'], 'Mèo có bộ lông mềm mượt!'],
  ['Cô giáo giảng bài với giọng nói dịu dàng và ... áp.', 'ấm', ['ấm', 'lạnh', 'chua', 'đắng'], 'Giọng nói dịu dàng và ấm áp!'],
  ['Em xếp sách vở thật ... gàng vào trong cặp trước khi đi học.', 'gọn', ['gọn', 'rối', 'bẩn', 'méo'], 'Xếp đồ dùng thật gọn gàng, ngăn nắp!'],
  ['Bầu trời hôm nay trong xanh, có những đám ... trắng bồng bềnh.', 'mây', ['mây', 'cỏ', 'lá', 'đất'], 'Những đám mây trắng trôi trên bầu trời!'],
  ['Sau cơn mưa rào, chiếc ... bảy sắc hiện lên thật đẹp.', 'cầu vồng', ['cầu vồng', 'đồng hồ', 'bàn học', 'xe đạp'], 'Cầu vồng rực rỡ thường xuất hiện sau cơn mưa!'],
  ['Khi gặp người lớn, em luôn khoanh tay ... hỏi lễ phép.', 'chào', ['chào', 'chạy', 'ngủ', 'trốn'], 'Bé ngoan biết khoanh tay chào hỏi lễ phép!'],
  ['Mùa hè đến, hoa phượng nở ... rực cả góc sân trường.', 'đỏ', ['đỏ', 'đen', 'nâu', 'tím'], 'Hoa phượng mùa hè có màu đỏ rực!'],
  ['Bố mẹ rất ... lòng khi thấy em chăm chỉ tự học mỗi ngày.', 'vui', ['vui', 'buồn', 'giận', 'sợ'], 'Bố mẹ vui lòng khi con ngoan và chăm học!'],
  ['Em dùng ... kẻ để vẽ một đường thẳng thật ngay ngắn.', 'thước', ['thước', 'bánh', 'kẹo', 'mũ'], 'Thước kẻ giúp kẻ đường thẳng!'],
  ['Đêm Rằm tháng Tám, vầng ... sáng tròn vành vạnh trên bầu trời.', 'trăng', ['trăng', 'nắng', 'gió', 'mưa'], 'Vầng trăng tròn sáng đêm Trung thu!'],
  ['Em tưới ... cho luống rau xanh trong vườn giúp bà.', 'nước', ['nước', 'cát', 'đá', 'phấn'], 'Cây rau cần được tưới nước hằng ngày!'],
  ['Cả lớp giữ trật tự và chăm chú ... cô giáo giảng bài.', 'nghe', ['nghe', 'ăn', 'ngủ', 'đá'], 'Trong giờ học cần chăm chú nghe cô giảng!'],
  ['Chú thỏ trắng rất thích ăn những củ ... giòn ngọt.', 'cà rốt', ['cà rốt', 'bút chì', 'viên phấn', 'tờ giấy'], 'Món ăn yêu thích của thỏ là cà rốt!'],
  ['Vào giờ ra chơi, chúng em cùng nhau nhảy ... trên sân trường.', 'dây', ['dây', 'sách', 'vở', 'bàn'], 'Trò chơi dân gian quen thuộc là nhảy dây!'],
  ['Quả dưa hấu có vỏ màu xanh và ruột màu ... rất ngọt.', 'đỏ', ['đỏ', 'đen', 'tím', 'nâu'], 'Dưa hấu chín vỏ xanh, ruột đỏ!'],
  ['Em biết giữ gìn vệ sinh, không vứt ... bừa bãi ra sân trường.', 'rác', ['rác', 'hoa', 'quà', 'sao'], 'Bảo vệ môi trường là bỏ rác đúng nơi quy định!'],
  ['Buổi tối, em ngồi vào bàn học bài dưới ánh ... sáng tỏ.', 'đèn', ['đèn', 'mây', 'cây', 'nước'], 'Học bài dưới ánh đèn đủ sáng để bảo vệ mắt!'],
  ['Con gà trống cất tiếng ... vang báo hiệu bình minh.', 'gáy', ['gáy', 'sủa', 'kêu meo', 'hót'], 'Gà trống gáy ò ó o mỗi sáng!'],
  ['Khi được bạn giúp đỡ, em luôn nói lời ... ơn thật chân thành.', 'cảm', ['cảm', 'xin', 'mắng', 'trách'], 'Nói lời cảm ơn khi nhận sự giúp đỡ!'],
  ['Trước khi ăn cơm, bé nhớ ... tay thật sạch bằng xà phòng.', 'rửa', ['rửa', 'vẽ', 'cất', 'chơi'], 'Rửa tay sạch sẽ trước khi ăn giúp phòng bệnh!'],
  ['Chú rùa nhỏ tuy đi ... nhưng rất kiên trì và không bỏ cuộc.', 'chậm', ['chậm', 'bay', 'cao', 'tròn'], 'Rùa đi chậm nhưng rất kiên trì!'],
];

export const TV13_FILL_SENTENCE_BANK30: FillWordSentenceQuestion[] = [
  ...FILL_SENTENCE_QUESTIONS,
  ...FILL_SENTENCE_EXTRA.map(([sent, ans, opts, hint], idx) => {
    const rot = idx % opts.length;
    const rotated = [...opts.slice(rot), ...opts.slice(0, rot)];
    return {
      id: `fws-e${idx + 1}`,
      incompleteSentence: sent,
      correctWord: ans,
      options: rotated,
      prompt: 'Bé hãy chọn từ thích hợp nhất điền vào chỗ chấm nhé:',
      hint,
    };
  }),
];

// ==================== TV-14: XẾP TỪ THÀNH CÂU (30 câu) ====================
const ARRANGE_EXTRA: Array<[string[], string]> = [
  [['vàng', 'Ong', 'chăm', 'chỉ'], 'Ong vàng chăm chỉ'],
  [['đi', 'Em', 'học', 'vui'], 'Em đi học vui'],
  [['hoa', 'nở', 'Mùa', 'xuân'], 'Mùa xuân hoa nở'],
  [['sáng', 'Nắng', 'rực', 'rỡ'], 'Nắng sáng rực rỡ'],
  [['mèo', 'Chú', 'rất', 'ngoan'], 'Chú mèo rất ngoan'],
  [['bài', 'Cô', 'giảng', 'hay'], 'Cô giảng bài hay'],
  [['cây', 'Bé', 'tưới', 'xanh'], 'Bé tưới cây xanh'],
  [['chim', 'Đàn', 'líu', 'lo'], 'Đàn chim líu lo'],
  [['ăn', 'Thỏ', 'cà', 'rốt'], 'Thỏ ăn cà rốt'],
  [['cá', 'Đàn', 'bơi', 'lội'], 'Đàn cá bơi lội'],
  [['yêu', 'Em', 'bố', 'mẹ'], 'Em yêu bố mẹ'],
  [['giúp', 'Bé', 'nhà', 'bà'], 'Bé giúp bà nhà'], // tránh sai nghĩa -> sửa bên dưới
];
// Dùng danh sách 27 câu tự nhiên, chuẩn ngữ pháp Tiếng Việt lớp 1
const ARRANGE_CLEAN_27: Array<[string[], string]> = [
  [['vàng', 'Ong', 'chăm', 'chỉ'], 'Ong vàng chăm chỉ'],
  [['thích', 'Bé', 'đọc', 'sách'], 'Bé thích đọc sách'],
  [['hoa', 'Vườn', 'thơm', 'ngát'], 'Vườn hoa thơm ngát'],
  [['mọc', 'Mặt', 'trời', 'sớm'], 'Mặt trời mọc sớm'],
  [['bơi', 'Đàn', 'cá', 'lội'], 'Đàn cá bơi lội'],
  [['chim', 'Đàn', 'hót', 'vang'], 'Đàn chim hót vang'],
  [['rất', 'Chú', 'mèo', 'ngoan'], 'Chú mèo rất ngoan'],
  [['giảng', 'Cô', 'bài', 'hay'], 'Cô giảng bài hay'],
  [['tưới', 'Bé', 'hoa', 'hồng'], 'Bé tưới hoa hồng'],
  [['rất', 'Em', 'yêu', 'trường'], 'Em rất yêu trường'],
  [['đẹp', 'Cầu', 'vồng', 'quá'], 'Cầu vồng đẹp quá'],
  [['học', 'Lớp', 'em', 'ngoan'], 'Lớp em học ngoan'],
  [['ngọt', 'Quả', 'cam', 'lắm'], 'Quả cam ngọt lắm'],
  [['trắng', 'Đám', 'mây', 'bay'], 'Đám mây trắng bay'],
  [['rất', 'Bạn', 'Nam', 'giỏi'], 'Bạn Nam rất giỏi'],
  [['viết', 'Lan', 'chữ', 'đẹp'], 'Lan viết chữ đẹp'],
  [['gáy', 'Gà', 'trống', 'sớm'], 'Gà trống gáy sớm'],
  [['xanh', 'Sân', 'trường', 'mát'], 'Sân trường xanh mát'],
  [['bà', 'Bé', 'thăm', 'ngoại'], 'Bé thăm bà ngoại'],
  [['nhà', 'Em', 'quét', 'sạch'], 'Em quét nhà sạch'],
  [['nở', 'Hoa', 'đào', 'thắm'], 'Hoa đào nở thắm'],
  [['đọc', 'Bé', 'thơ', 'hay'], 'Bé đọc thơ hay'],
  [['ăn', 'Thỏ', 'cà', 'rốt'], 'Thỏ ăn cà rốt'],
  [['vẽ', 'Em', 'tranh', 'đẹp'], 'Em vẽ tranh đẹp'],
  [['rất', 'Trăng', 'rằm', 'tròn'], 'Trăng rằm rất tròn'],
  [['mát', 'Gió', 'thu', 'lành'], 'Gió thu mát lành'],
  [['học', 'Bé', 'Toán', 'giỏi'], 'Bé học Toán giỏi'],
];
void ARRANGE_EXTRA;

export const TV14_ARRANGE_SENTENCE_BANK30: ArrangeSentenceQuestion[] = [
  ...ARRANGE_SENTENCE_QUESTIONS,
  ...ARRANGE_CLEAN_27.map(([scrambled, correct], idx) => ({
    id: `as-e${idx + 1}`,
    scrambledWords: scrambled,
    correctSentence: correct,
    prompt: 'Bé hãy xếp các thẻ từ dưới đây thành một câu hoàn chỉnh có nghĩa nhé:',
    hint: `Câu bắt đầu bằng tiếng viết hoa "${correct.split(' ')[0]}"!`,
  })),
];

// ==================== TV-15: LUYỆN ĐỌC CÂU NGẮN (30 câu) ====================
const TV15_EXTRA: Array<[string, string, string[], string, string]> = [
  ['Chú ong vàng chăm chỉ đi tìm mật hoa.', 'Chú ong vàng', ['Chú ong vàng', 'Chú mèo con', 'Con cá vàng', 'Con thỏ trắng'], 'Câu văn nói về con vật chăm chỉ nào?', 'Đọc kỹ đầu câu: "Chú ong vàng"!'],
  ['Em rất yêu mái trường tiểu học thân thương.', 'mái trường', ['mái trường', 'công viên', 'nhà ga', 'bãi biển'], 'Bạn nhỏ rất yêu nơi nào?', 'Câu nói em rất yêu "mái trường"!'],
  ['Buổi sáng, gà trống gáy vang đánh thức mọi người.', 'gà trống', ['gà trống', 'vịt vàng', 'mèo mướp', 'cún con'], 'Con vật nào gáy vang vào buổi sáng?', 'Con "gà trống" gáy vang mỗi sáng!'],
  ['Vườn nhà bà trồng rất nhiều hoa cúc vàng.', 'hoa cúc vàng', ['hoa cúc vàng', 'hoa phượng đỏ', 'hoa sen hồng', 'hoa đào thắm'], 'Vườn nhà bà trồng loài hoa gì?', 'Vườn nhà bà trồng nhiều "hoa cúc vàng"!'],
  ['Lan xếp sách vở ngay ngắn trước khi đi ngủ.', 'xếp sách vở', ['xếp sách vở', 'xem ti vi', 'đá bóng', 'tưới cây'], 'Bạn Lan làm gì trước khi đi ngủ?', 'Lan "xếp sách vở" ngay ngắn!'],
  ['Mùa hè đến, hoa phượng nở đỏ rực sân trường.', 'Mùa hè', ['Mùa hè', 'Mùa xuân', 'Mùa thu', 'Mùa đông'], 'Hoa phượng nở đỏ rực vào mùa nào?', 'Hoa phượng nở vào "Mùa hè"!'],
  ['Mùa thu có ánh trăng rằm tròn và sáng tỏ.', 'Mùa thu', ['Mùa thu', 'Mùa xuân', 'Mùa hè', 'Mùa đông'], 'Câu văn nhắc đến mùa nào trong năm?', 'Câu bắt đầu bằng "Mùa thu"!'],
  ['Mùa đông gió thổi lạnh nên bé mặc áo ấm.', 'áo ấm', ['áo ấm', 'áo mưa', 'mũ cối', 'kính râm'], 'Trời lạnh mùa đông bé mặc gì?', 'Bé mặc "áo ấm" giữ gìn sức khỏe!'],
  ['Bạn Nam tưới nước cho luống rau xanh tốt.', 'luống rau', ['luống rau', 'bàn học', 'cặp sách', 'mái nhà'], 'Bạn Nam tưới nước cho cái gì?', 'Nam tưới nước cho "luống rau"!'],
  ['Sau cơn mưa, cầu vồng bảy sắc hiện lên trên bầu trời.', 'cầu vồng', ['cầu vồng', 'mặt trăng', 'ngôi sao', 'đám mây'], 'Điều kỳ diệu nào hiện lên sau cơn mưa?', 'Sau cơn mưa có "cầu vồng" bảy sắc!'],
  ['Cô giáo khen bé viết chữ rất sạch và đẹp.', 'viết chữ', ['viết chữ', 'nhảy dây', 'đá cầu', 'bơi lội'], 'Cô giáo khen bé làm tốt việc gì?', 'Cô khen bé "viết chữ" sạch đẹp!'],
  ['Chú thỏ trắng nhảy tung tăng trên bãi cỏ xanh.', 'bãi cỏ xanh', ['bãi cỏ xanh', 'dòng sông', 'mặt biển', 'mái nhà'], 'Chú thỏ trắng nhảy tung tăng ở đâu?', 'Thỏ nhảy trên "bãi cỏ xanh"!'],
  ['Đàn cá chép bơi lội nhẹ nhàng trong ao sen.', 'ao sen', ['ao sen', 'rừng cây', 'sa mạc', 'ngọn núi'], 'Đàn cá chép đang bơi lội ở đâu?', 'Đàn cá bơi trong "ao sen"!'],
  ['Bà ngoại kể cho bé nghe câu chuyện cổ tích hay.', 'Bà ngoại', ['Bà ngoại', 'Chú công an', 'Bác tài xế', 'Cô bán hàng'], 'Ai kể chuyện cổ tích cho bé nghe?', '"Bà ngoại" kể chuyện cho bé nghe!'],
  ['Sáng thứ Hai, toàn trường làm lễ chào cờ trang nghiêm.', 'Thứ Hai', ['Thứ Hai', 'Thứ Tư', 'Thứ Sáu', 'Chủ Nhật'], 'Toàn trường làm lễ chào cờ vào thứ mấy?', 'Lễ chào cờ diễn ra sáng "Thứ Hai"!'],
  ['Bé rửa tay sạch sẽ bằng xà phòng trước khi ăn cơm.', 'trước khi ăn cơm', ['trước khi ăn cơm', 'khi đang ngủ', 'khi đang viết', 'khi đi học về muộn'], 'Bé rửa tay sạch vào lúc nào?', 'Bé rửa tay "trước khi ăn cơm"!'],
  ['Mẹ mua cho bé một hộp bút sáp đủ màu rực rỡ.', 'hộp bút sáp', ['hộp bút sáp', 'chiếc xe đạp', 'đôi giày mới', 'quả bóng đá'], 'Mẹ mua tặng bé món đồ dùng gì?', 'Mẹ mua cho bé "hộp bút sáp"!'],
  ['Trên bầu trời đêm có muôn ngàn ngôi sao lấp lánh.', 'ngôi sao', ['ngôi sao', 'cánh diều', 'đàn ong', 'chiếc lá'], 'Bầu trời đêm có gì lấp lánh?', 'Có muôn ngàn "ngôi sao" lấp lánh!'],
  ['Cây bàng giữa sân trường tỏa bóng mát rượi.', 'Cây bàng', ['Cây bàng', 'Cây lúa', 'Cây rau', 'Cây ớt'], 'Loài cây nào tỏa bóng mát giữa sân trường?', 'Đầu câu nhắc tới "Cây bàng"!'],
  ['Em khoanh tay lễ phép chào ông bà khi đi học về.', 'chào ông bà', ['chào ông bà', 'chạy đi chơi', 'bỏ cặp xuống đất', 'ngủ ngay lập tức'], 'Khi đi học về bé làm gì?', 'Bé lễ phép "chào ông bà"!'],
  ['Chú cún con vẫy đuôi mừng rỡ khi thấy chủ về.', 'vẫy đuôi', ['vẫy đuôi', 'trèo cây', 'bay lên trời', 'đào hang'], 'Chú cún mừng rỡ bằng hành động nào?', 'Chú cún "vẫy đuôi" mừng rỡ!'],
  ['Quả cam chín vàng chứa nhiều nước ngọt và bổ dưỡng.', 'Quả cam', ['Quả cam', 'Quả ớt', 'Củ gừng', 'Hạt tiêu'], 'Câu văn miêu tả loại quả nào?', 'Câu nói về "Quả cam" chín vàng!'],
  ['Chúng em cùng nhau nhặt lá rụng giữ sân trường sạch đẹp.', 'sân trường', ['sân trường', 'bãi biển', 'nhà bếp', 'rừng sâu'], 'Các bạn nhỏ cùng giữ sạch nơi nào?', 'Các bạn giữ gìn "sân trường" sạch đẹp!'],
  ['Đoàn tàu hỏa chạy xình xịch vượt qua cây cầu lớn.', 'Đoàn tàu hỏa', ['Đoàn tàu hỏa', 'Chiếc xe đạp', 'Con thuyền nhỏ', 'Chiếc máy bay'], 'Phương tiện nào chạy xình xịch qua cầu?', '"Đoàn tàu hỏa" chạy qua cây cầu!'],
  ['Bé Minh rất thích giúp mẹ nhặt rau nấu cơm tối.', 'nhặt rau', ['nhặt rau', 'lái ô tô', 'xây nhà cao tầng', 'sửa máy bay'], 'Bé Minh giúp mẹ làm việc nhà nào?', 'Minh giúp mẹ "nhặt rau"!'],
  ['Hạt mưa mùa hạ rơi tí tách trên mái ngói đỏ.', 'tí tách', ['tí tách', 'ào ào', 'gâu gâu', 'meo meo'], 'Tiếng hạt mưa rơi được tả bằng từ nào?', 'Hạt mưa rơi nghe "tí tách"!'],
  ['Bé dùng khăn giấy che miệng khi ho hoặc hắt hơi.', 'che miệng', ['che miệng', 'nhắm mắt', 'giơ chân', 'vỗ tay'], 'Bé làm gì để giữ lịch sự khi ho hoặc hắt hơi?', 'Bé dùng khăn giấy "che miệng"!'],
  ['Cả gia đình em đi dạo công viên vào sáng Chủ Nhật.', 'Chủ Nhật', ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Năm'], 'Cả nhà đi dạo công viên vào ngày nào?', 'Vào sáng "Chủ Nhật"!'],
];

export const TV15_READING_SENTENCE_BANK30 = [
  ...TV_READING_SENTENCE_QUESTIONS,
  ...TV15_EXTRA.map(([sent, ans, opts, prompt, hint], idx) => {
    const rot = idx % opts.length;
    const rotated = [...opts.slice(rot), ...opts.slice(0, rot)];
    return {
      id: `rs-e${idx + 1}`,
      sentence: sent,
      options: rotated,
      correctAnswer: ans,
      prompt,
      hint,
    };
  }),
];

// ==================== TV-16: VƯỢT THỬ THÁCH TIẾNG VIỆT (30 câu) ====================
const TV16_EXTRA: Array<[string, string, string[], string]> = [
  ['Bảng chữ cái tiếng Việt có bao nhiêu chữ cái?', '29 chữ cái', ['26 chữ cái', '28 chữ cái', '29 chữ cái', '30 chữ cái'], 'Bảng chữ cái tiếng Việt gồm đủ 29 chữ cái từ A đến Y!'],
  ['Tiếng Việt có tất cả mấy thanh điệu (tính cả thanh ngang)?', '6 thanh', ['4 thanh', '5 thanh', '6 thanh', '7 thanh'], 'Gồm 6 thanh: ngang, huyền, sắc, hỏi, ngã, nặng!'],
  ['Chữ cái nào đứng cuối cùng trong bảng chữ cái tiếng Việt?', 'Y', ['V', 'X', 'Y', 'T'], 'Bảng chữ cái tiếng Việt kết thúc bằng chữ Y!'],
  ['Từ nào dưới đây chỉ đồ dùng học tập?', 'thước kẻ', ['thước kẻ', 'con mèo', 'quả cam', 'hoa sen'], 'Thước kẻ là đồ dùng học tập của học sinh!'],
  ['Từ nào dưới đây chỉ loài vật sống dưới nước?', 'cá chép', ['cá chép', 'chim sẻ', 'gà trống', 'thỏ trắng'], 'Cá chép sống và bơi lội dưới nước!'],
  ['Từ nào trái nghĩa với từ "cao"?', 'thấp', ['thấp', 'dài', 'rộng', 'lớn'], 'Trái nghĩa với cao là thấp!'],
  ['Từ nào trái nghĩa với từ "nóng"?', 'lạnh', ['lạnh', 'ấm', 'đỏ', 'sáng'], 'Trái nghĩa với nóng là lạnh!'],
  ['Từ nào trái nghĩa với từ "nhanh"?', 'chậm', ['chậm', 'xa', 'gần', 'vui'], 'Trái nghĩa với nhanh là chậm!'],
  ['Từ nào trái nghĩa với từ "sạch"?', 'bẩn', ['bẩn', 'đẹp', 'mới', 'thơm'], 'Trái nghĩa với sạch là bẩn!'],
  ['Từ nào trái nghĩa với từ "ngày"?', 'đêm', ['đêm', 'sáng', 'trưa', 'chiều'], 'Trái nghĩa với ban ngày là ban đêm!'],
  ['Trước các chữ e, ê, i ta viết chữ nào?', 'k', ['k', 'c', 'q', 'b'], 'Quy tắc chính tả: k đi với e, ê, i (kẹo, kể, kiến)!'],
  ['Trước các chữ e, ê, i ta viết g hay gh?', 'gh', ['gh', 'g', 'c', 'ng'], 'Quy tắc chính tả: gh đi với e, ê, i (ghế, ghi)!'],
  ['Trước các chữ e, ê, i ta viết ng hay ngh?', 'ngh', ['ngh', 'ng', 'g', 'nh'], 'Quy tắc chính tả: ngh đi với e, ê, i (nghe, nghệ, nghỉ)!'],
  ['Tiếng "mẹ" mang thanh gì?', 'thanh nặng', ['thanh nặng', 'thanh sắc', 'thanh hỏi', 'thanh huyền'], 'Dấu chấm dưới chữ e là thanh nặng!'],
  ['Tiếng "cá" mang thanh gì?', 'thanh sắc', ['thanh sắc', 'thanh huyền', 'thanh hỏi', 'thanh ngã'], 'Dấu xiên lên trên chữ a là thanh sắc!'],
  ['Tiếng "bà" mang thanh gì?', 'thanh huyền', ['thanh huyền', 'thanh sắc', 'thanh hỏi', 'thanh nặng'], 'Dấu xiên xuống trên chữ a là thanh huyền!'],
  ['Tiếng "thỏ" mang thanh gì?', 'thanh hỏi', ['thanh hỏi', 'thanh ngã', 'thanh sắc', 'thanh nặng'], 'Dấu móc cong trên chữ o là thanh hỏi!'],
  ['Tiếng "sữa" mang thanh gì?', 'thanh ngã', ['thanh ngã', 'thanh hỏi', 'thanh sắc', 'thanh huyền'], 'Dấu lượn sóng trên chữ ư là thanh ngã!'],
  ['Cuối câu kể bình thường ta đặt dấu câu nào?', 'dấu chấm (.)', ['dấu chấm (.)', 'dấu chấm hỏi (?)', 'dấu phẩy (,)', 'dấu gạch ngang (-)'], 'Kết thúc câu kể luôn đặt dấu chấm (.)!'],
  ['Cuối câu hỏi ta đặt dấu câu nào?', 'dấu chấm hỏi (?)', ['dấu chấm hỏi (?)', 'dấu chấm (.)', 'dấu phẩy (,)', 'dấu hai chấm (:)'], 'Kết thúc câu hỏi phải đặt dấu chấm hỏi (?)!'],
  ['Chữ cái đầu tiên ở đầu mỗi câu văn phải viết như thế nào?', 'Viết hoa', ['Viết hoa', 'Viết nghiêng', 'Viết số', 'Gạch chân'], 'Đầu câu văn luôn luôn viết hoa!'],
  ['Tên riêng của người (ví dụ: Minh, Lan) phải viết như thế nào?', 'Viết hoa chữ cái đầu', ['Viết hoa chữ cái đầu', 'Viết thường toàn bộ', 'Không viết dấu', 'Viết ngược'], 'Tên riêng của người luôn viết hoa chữ cái đầu!'],
  ['Tiếng "hoa" gồm âm đầu nào và vần nào?', 'Âm h + vần oa', ['Âm h + vần oa', 'Âm ho + vần a', 'Âm h + vần ao', 'Âm a + vần ho'], 'h - oa - hoa!'],
  ['Trong các từ sau, từ nào chỉ hoạt động của học sinh?', 'đọc sách', ['đọc sách', 'quyển vở', 'bàn học', 'bút chì'], '"Đọc sách" là từ chỉ hoạt động!'],
  ['Trong các từ sau, từ nào chỉ thời tiết?', 'nắng ấm', ['nắng ấm', 'cặp sách', 'quả táo', 'con gà'], '"Nắng ấm" là từ chỉ thời tiết!'],
  ['Trong các từ sau, từ nào viết ĐÚNG chính tả?', 'nghe nhạc', ['nghe nhạc', 'nge nhạc', 'cái gế', 'con ciến'], 'Trước e viết ngh -> "nghe nhạc" là đúng!'],
  ['Loài hoa nào là biểu tượng quen thuộc của mùa hè học trò?', 'hoa phượng', ['hoa phượng', 'hoa đào', 'hoa mai', 'hoa cúc họa mi'], 'Hoa phượng đỏ nở rực mỗi dịp hè về!'],
  ['Từ nào dùng để nói lời lịch sự khi bé lỡ làm rơi đồ của bạn?', 'Xin lỗi bạn nhé!', ['Xin lỗi bạn nhé!', 'Không có gì đâu!', 'Chúc mừng bạn!', 'Tạm biệt nhé!'], 'Khi làm sai hoặc gây phiền, bé nói lời xin lỗi chân thành!'],
];

export const TV16_CHALLENGE_BANK30 = [
  ...TV_CHALLENGE_QUESTIONS,
  ...TV16_EXTRA.map(([prompt, ans, opts, hint], idx) => {
    const rot = idx % opts.length;
    const rotated = [...opts.slice(rot), ...opts.slice(0, rot)];
    return {
      id: `tvc-e${idx + 1}`,
      prompt,
      correctAnswer: ans,
      options: rotated,
      hint,
    };
  }),
];

// ==================== TV-17: THÁM TỬ ĐỌC HIỂU (30 câu) ====================
const READING_EXTRA: Array<[string, string, string, string[], string]> = [
  ['Sáng sớm, Lan thức dậy đánh răng, rửa mặt rồi ăn sáng cùng mẹ. Sau đó, Lan đeo chiếc cặp màu hồng tung tăng đến trường.', 'Chiếc cặp sách của bạn Lan có màu gì?', 'Màu hồng', ['Màu hồng', 'Màu xanh', 'Màu vàng', 'Màu đen'], 'Đọc câu thứ hai: Lan đeo chiếc cặp màu hồng!'],
  ['Nhà Minh có một khu vườn nhỏ phía sau. Ông nội trồng rất nhiều cây cam, cây bưởi và một giàn mướp xanh mát.', 'Ai là người trồng cây trong khu vườn nhà Minh?', 'Ông nội', ['Ông nội', 'Bạn Minh', 'Cô giáo', 'Bác hàng xóm'], 'Câu thứ hai cho biết "Ông nội" trồng nhiều cây!'],
  ['Chú mèo Mướp nhà em có bộ lông vằn vện rất đẹp. Ban ngày Mướp thích nằm sưởi nắng ngoài hiên, ban đêm Mướp rình bắt chuột rất giỏi.', 'Ban ngày chú mèo Mướp thích làm gì?', 'Nằm sưởi nắng ngoài hiên', ['Nằm sưởi nắng ngoài hiên', 'Đi bơi dưới ao', 'Đi học cùng bé', 'Ăn cà rốt'], 'Ban ngày Mướp thích nằm sưởi nắng ngoài hiên!'],
  ['Chiều Chủ Nhật, bố dẫn Hùng ra công viên thả diều. Cánh diều hình chú bướm bay cao vút trên nền trời xanh biếc.', 'Cánh diều của bạn Hùng có hình gì?', 'Hình chú bướm', ['Hình chú bướm', 'Hình con cá', 'Hình ngôi sao', 'Hình máy bay'], 'Cánh diều hình "chú bướm"!'],
  ['Mùa xuân đến, cây cối đâm chồi nảy lộc. Khắp sân nhà bà ngoại, hoa mai nở vàng rực báo hiệu Tết đã về.', 'Hoa mai ở sân nhà bà ngoại có màu gì?', 'Màu vàng rực', ['Màu vàng rực', 'Màu tím biếc', 'Màu trắng xóa', 'Màu xanh lam'], 'Hoa mai nở "vàng rực"!'],
  ['Trong lớp 1A, bạn Hà viết chữ rất nắn nót và giữ vở sạch đẹp. Cuối tuần, cô giáo khen thưởng Hà một bông hoa điểm mười.', 'Cô giáo đã thưởng cho bạn Hà món quà gì?', 'Một bông hoa điểm mười', ['Một bông hoa điểm mười', 'Một chiếc xe đạp', 'Một quả bóng đá', 'Một hộp bánh quy'], 'Cô giáo thưởng Hà "một bông hoa điểm mười"!'],
  ['Chú Ong Vàng bay từ vườn hoa cúc sang vườn hoa hồng. Ong chăm chỉ hút từng giọt mật ngọt mang về tổ xây mật thơm ngon.', 'Chú Ong Vàng hút mật ngọt để mang về đâu?', 'Mang về tổ', ['Mang về tổ', 'Ra bờ sông', 'Lên ngọn núi', 'Vào lớp học'], 'Ong hút mật ngọt "mang về tổ"!'],
  ['Chú thỏ trắng sống bên bìa rừng xanh. Một hôm, thỏ tìm thấy ba củ cà rốt to và chia ngay cho bạn sóc nâu cùng ăn.', 'Thỏ trắng đã chia sẻ cà rốt với người bạn nào?', 'Bạn sóc nâu', ['Bạn sóc nâu', 'Bạn gấu đen', 'Bạn voi con', 'Bạn cá vàng'], 'Thỏ chia cà rốt cho "bạn sóc nâu"!'],
  ['Trên bàn học của Mai có một chiếc đèn bàn màu xanh, một ống đựng bút và mấy quyển vở ô ly xếp rất gọn gàng.', 'Chiếc đèn bàn của Mai có màu gì?', 'Màu xanh', ['Màu xanh', 'Màu đỏ', 'Màu cam', 'Màu nâu'], 'Đọc kỹ câu đầu: chiếc đèn bàn "màu xanh"!'],
  ['Bé Na rất thích vẽ tranh. Bức tranh mới nhất của Na vẽ ngôi nhà mái ngói đỏ, bên cạnh có cây dừa cao và ông mặt trời mỉm cười.', 'Ngôi nhà trong tranh bé Na vẽ có mái ngói màu gì?', 'Màu đỏ', ['Màu đỏ', 'Màu xanh', 'Màu vàng', 'Màu trắng'], 'Ngôi nhà có "mái ngói đỏ"!'],
  ['Mỗi buổi chiều, ông nội thường đọc báo ngoài sân. Bé Bo hay chạy lại lấy kính giúp ông nên ông rất thương Bo.', 'Bé Bo hay làm việc gì giúp ông nội?', 'Lấy kính giúp ông', ['Lấy kính giúp ông', 'Nấu cơm tối', 'Lái xe máy', 'Sửa đồng hồ'], 'Bé Bo hay "lấy kính giúp ông"!'],
  ['Dưới đầm nước trong xanh, những bông hoa sen hồng tỏa hương thơm dịu nhẹ. Trên lá sen tròn còn đọng lại những hạt sương sớm long lanh.', 'Trên lá sen tròn có đọng lại gì?', 'Những hạt sương sớm', ['Những hạt sương sớm', 'Những bông tuyết', 'Những viên sỏi', 'Những chiếc lá khô'], 'Trên lá sen đọng lại "những hạt sương sớm"!'],
  ['Mùa hè, gia đình bé An đi tắm biển. An rất vui khi được cùng bố xây lâu đài cát thật to ngay trên bãi biển.', 'Bé An cùng bố làm gì trên bãi biển?', 'Xây lâu đài cát', ['Xây lâu đài cát', 'Trồng cây lúa', 'Hái hoa đào', 'Đi trượt tuyết'], 'An cùng bố "xây lâu đài cát"!'],
  ['Giờ ra chơi, sân trường rộn rã tiếng cười nói. Các bạn nữ chơi nhảy dây, còn các bạn nam chơi đá cầu dưới bóng cây bàng.', 'Các bạn nữ chơi trò chơi gì vào giờ ra chơi?', 'Nhảy dây', ['Nhảy dây', 'Đá cầu', 'Bơi lội', 'Cờ vua'], 'Các bạn nữ chơi "nhảy dây"!'],
  ['Một cơn mưa rào bất chợt rơi xuống làm cây cối xanh tươi hẳn lên. Mưa tạnh, trên bầu trời hiện ra chiếc cầu vồng rực rỡ.', 'Cơn mưa rào làm cho cây cối trở nên như thế nào?', 'Xanh tươi hẳn lên', ['Xanh tươi hẳn lên', 'Héo úa hết', 'Rụng hết lá', 'Ngủ yên'], 'Cơn mưa làm cây cối "xanh tươi hẳn lên"!'],
  ['Gà mẹ dẫn đàn gà con ra vườn tìm giun. Các chú gà con lông vàng ươm cứ chạy lon ton theo sát bên cánh mẹ.', 'Lông của các chú gà con có màu gì?', 'Vàng ươm', ['Vàng ươm', 'Đen tuyền', 'Xanh biếc', 'Tím nhạt'], 'Đàn gà con lông "vàng ươm"!'],
  ['Tối thứ Bảy, cả nhà quây quần bên mâm cơm ấm cúng. Mẹ nấu món canh chua cá lóc mà hai chị em bé Vy đều rất thích.', 'Mẹ nấu món canh gì vào tối thứ Bảy?', 'Canh chua cá lóc', ['Canh chua cá lóc', 'Canh bí đỏ', 'Phở bò', 'Bánh chưng'], 'Mẹ nấu món "canh chua cá lóc"!'],
  ['Bạn Dũng nhặt được một chiếc bút chì rơi ở hành lang lớp học. Dũng liền đem nộp lại cho cô giáo để trả cho bạn bị mất.', 'Khi nhặt được bút chì rơi, bạn Dũng đã làm gì?', 'Đem nộp cho cô giáo', ['Đem nộp cho cô giáo', 'Giấu vào cặp mình', 'Vứt vào thùng rác', 'Bẻ làm đôi'], 'Dũng thật thà đem nộp lại cho cô giáo!'],
  ['Bác đưa thư đi chiếc xe đạp màu xanh, mang theo túi thư đầy ắp. Bác luôn nở nụ cười hiền hậu mỗi khi trao thư cho mọi người.', 'Chiếc xe đạp của bác đưa thư có màu gì?', 'Màu xanh', ['Màu xanh', 'Màu đỏ', 'Màu vàng', 'Màu trắng'], 'Bác đưa thư đi chiếc xe đạp "màu xanh"!'],
  ['Chú rùa con và chú thỏ xám thi chạy lên đỉnh đồi. Nhờ kiên trì bước đi không nghỉ, cuối cùng rùa con đã về đích trước.', 'Nhờ đức tính nào mà rùa con về đích trước?', 'Kiên trì không nghỉ', ['Kiên trì không nghỉ', 'Chạy nhanh như gió', 'Biết bay trên trời', 'Nhờ xe chở'], 'Rùa con "kiên trì bước đi không nghỉ"!'],
  ['Ở thư viện trường em có rất nhiều truyện tranh thiếu nhi hay. Mỗi thứ Tư, lớp em lại vào thư viện chọn sách đọc rất say sưa.', 'Lớp của bạn nhỏ vào thư viện vào thứ mấy?', 'Thứ Tư', ['Thứ Tư', 'Thứ Hai', 'Thứ Sáu', 'Chủ Nhật'], 'Mỗi "thứ Tư" lớp vào thư viện!'],
  ['Bà nội gói bánh chưng xanh rất khéo. Mỗi chiếc bánh vuông vức, thơm mùi lá dong, gạo nếp và đậu xanh.', 'Bánh chưng bà nội gói có dạng hình gì?', 'Vuông vức', ['Vuông vức', 'Tròn xoe', 'Tam giác', 'Hình ngôi sao'], 'Chiếc bánh chưng "vuông vức"!'],
  ['Hôm nay là sinh nhật bảy tuổi của bé Tùng. Bố tặng Tùng một bộ xếp hình gỗ, còn mẹ làm chiếc bánh kem dâu thật ngon.', 'Bố đã tặng bé Tùng món quà sinh nhật gì?', 'Bộ xếp hình gỗ', ['Bộ xếp hình gỗ', 'Chiếc xe đạp', 'Đôi giày thể thao', 'Con gấu bông'], 'Bố tặng Tùng "một bộ xếp hình gỗ"!'],
  ['Chú chim sâu nhỏ bé ngày ngày bắt sâu bảo vệ vườn cây. Nhờ có chim sâu, các cây ăn quả luôn xanh tốt và sai trĩu quả.', 'Chú chim sâu làm việc gì có ích cho vườn cây?', 'Bắt sâu bảo vệ cây', ['Bắt sâu bảo vệ cây', 'Tưới nước cho cây', 'Cắt tỉa cành cây', 'Hái quả chín'], 'Chim sâu "bắt sâu bảo vệ vườn cây"!'],
  ['Bé Chi rất yêu hoa. Sáng nào Chi cũng ra ban công ngắm những nụ hoa hồng hé nở và tỉa bớt lá vàng.', 'Bé Chi ra ban công ngắm hoa vào buổi nào?', 'Buổi sáng', ['Buổi sáng', 'Buổi trưa', 'Buổi tối', 'Nửa đêm'], '"Sáng nào" Chi cũng ra ban công ngắm hoa!'],
  ['Lớp 1B tổ chức ngày hội trồng cây xanh. Nhóm của Khoa trồng một cây phượng nhỏ ở góc sân và hứa sẽ chăm sóc hằng ngày.', 'Nhóm của bạn Khoa đã trồng cây gì?', 'Cây phượng nhỏ', ['Cây phượng nhỏ', 'Cây chuối tiêu', 'Cây xoài chín', 'Cây tre xanh'], 'Nhóm Khoa trồng "một cây phượng nhỏ"!'],
  ['Mỗi khi đi qua ngã tư có đèn tín hiệu, bố luôn dừng xe lại khi thấy đèn đỏ và chỉ đi tiếp khi đèn chuyển sang màu xanh.', 'Khi đèn giao thông bật màu đỏ, bố làm gì?', 'Dừng xe lại', ['Dừng xe lại', 'Chạy thật nhanh', 'Bấm còi liên tục', 'Quay xe lại'], 'Thấy đèn đỏ thì phải "dừng xe lại"!'],
  ['Trước giờ vào lớp, các bạn trực nhật lau bảng sạch bóng và kê bàn ghế ngay ngắn. Cô giáo bước vào lớp mỉm cười rất hài lòng.', 'Các bạn trực nhật làm gì trước giờ vào lớp?', 'Lau bảng và kê bàn ghế', ['Lau bảng và kê bàn ghế', 'Ăn bánh kẹo', 'Chơi trốn tìm', 'Vẽ lên tường'], 'Các bạn "lau bảng sạch bóng và kê bàn ghế ngay ngắn"!'],
];

export const TV17_READING_BANK30: ReadingComprehensionQuestion[] = [
  ...READING_QUESTIONS,
  ...READING_EXTRA.map(([passage, question, ans, opts, hint], idx) => {
    const rot = idx % opts.length;
    const rotated = [...opts.slice(rot), ...opts.slice(0, rot)];
    return {
      id: `rc-m-e${idx + 1}`,
      passageText: passage,
      questionText: question,
      options: rotated,
      correctAnswer: ans,
      prompt: 'Bé hãy đọc kỹ đoạn văn ngắn và chọn câu trả lời đúng nhất nhé:',
      hint,
    };
  }),
];

// ==================== TV-18: TAI NGHE TINH TƯỜNG (30 câu) ====================
const TV18_EXTRA: Array<[string, string, string, string[], string]> = [
  ['Bạn Mai có một chú mèo nhỏ lông trắng muốt tên là Bông. Mỗi chiều đi học về, Mai đều cho Bông uống sữa ấm.', 'Chú mèo nhỏ của bạn Mai tên là gì?', 'Bông', ['Bông', 'Mướp', 'Vàng', 'Mun'], 'Nghe kỹ câu đầu: chú mèo tên là "Bông"!'],
  ['Hôm nay trời nắng đẹp, đàn vịt con nối đuôi nhau ra ao bơi lội. Chú vịt út bơi rất nhanh và kêu cạp cạp thật vui.', 'Đàn vịt con nối đuôi nhau đi đâu?', 'Ra ao bơi lội', ['Ra ao bơi lội', 'Lên rừng hái nấm', 'Vào lớp học bài', 'Ra sân đá bóng'], 'Đàn vịt "ra ao bơi lội"!'],
  ['Mẹ đi chợ về mua một nải chuối chín vàng và bốn quả táo đỏ. Bé Bi chạy ra đón mẹ và giúp mẹ cất hoa quả vào rổ.', 'Mẹ đi chợ mua những loại quả gì?', 'Chuối và táo đỏ', ['Chuối và táo đỏ', 'Cam và dưa hấu', 'Lê và dâu tây', 'Xoài và ổi'], 'Mẹ mua "chuối chín vàng và táo đỏ"!'],
  ['Trong rừng xanh, bạn gấu con bị đau răng vì ăn quá nhiều bánh kẹo mà quên đánh răng. Bác sĩ voi khuyên gấu phải đánh răng mỗi ngày.', 'Vì sao bạn gấu con bị đau răng?', 'Ăn nhiều bánh kẹo và quên đánh răng', ['Ăn nhiều bánh kẹo và quên đánh răng', 'Uống nhiều nước lọc', 'Ăn nhiều rau xanh', 'Chạy nhảy quá nhanh'], 'Gấu ăn nhiều bánh kẹo mà quên đánh răng!'],
  ['Trên bầu trời đêm Trung thu, ánh trăng tròn sáng vằng vặc. Các bạn nhỏ rước đèn ông sao đi quanh xóm hát vang bài ca vui nhộn.', 'Các bạn nhỏ cầm đồ chơi gì đi rước đèn?', 'Đèn ông sao', ['Đèn ông sao', 'Quả bóng bay', 'Cánh diều giấy', 'Chong chóng tre'], 'Các bạn rước "đèn ông sao"!'],
  ['Chú sóc nâu chăm chỉ nhặt hạt dẻ suốt mùa thu để cất vào hốc cây. Nhờ vậy, mùa đông lạnh giá sóc không bao giờ bị đói.', 'Sóc nâu cất hạt dẻ vào đâu?', 'Vào hốc cây', ['Vào hốc cây', 'Dưới lòng sông', 'Trên mái nhà', 'Trong cặp sách'], 'Sóc cất hạt dẻ "vào hốc cây"!'],
  ['Giờ Mỹ thuật hôm nay, cô giáo hướng dẫn cả lớp vẽ ngôi trường thân yêu. Bạn Minh tô mái trường màu đỏ tươi và sân trường xanh mát.', 'Bạn Minh tô mái trường màu gì?', 'Màu đỏ tươi', ['Màu đỏ tươi', 'Màu tím', 'Màu đen', 'Màu xám'], 'Minh tô mái trường "màu đỏ tươi"!'],
  ['Sáng Chủ Nhật, bố dạy bé Nam tập đi xe đạp ngoài công viên. Ban đầu Nam hơi run, nhưng sau vài vòng Nam đã đạp xe thật vững vàng.', 'Ai là người dạy bạn Nam tập đi xe đạp?', 'Bố của Nam', ['Bố của Nam', 'Ông nội', 'Anh trai', 'Cô giáo'], '"Bố" dạy bé Nam tập đi xe đạp!'],
  ['Chú kiến nhỏ thấy một hạt cơm rơi trên sân nên gọi cả đàn cùng khiêng về tổ. Đoàn kết giúp đàn kiến làm việc thật nhanh chóng.', 'Đàn kiến cùng nhau khiêng thứ gì về tổ?', 'Một hạt cơm', ['Một hạt cơm', 'Một viên sỏi', 'Một chiếc lá khô', 'Một cây bút'], 'Đàn kiến khiêng "một hạt cơm"!'],
  ['Bà ngoại trồng một giàn hoa thiên lý xanh mướt trước cổng nhà. Mỗi tối gió thổi qua, hương hoa thơm ngát bay khắp sân.', 'Bà ngoại trồng giàn hoa gì trước cổng?', 'Hoa thiên lý', ['Hoa thiên lý', 'Hoa hướng dương', 'Hoa sen', 'Hoa đào'], 'Bà trồng giàn "hoa thiên lý"!'],
  ['Bé Vy rất thích nghe ông kể chuyện cổ tích. Tối nay ông kể câu chuyện Cây khế có chú chim phượng hoàng đến ăn khế trả vàng.', 'Ông kể cho bé Vy nghe câu chuyện gì?', 'Chuyện Cây khế', ['Chuyện Cây khế', 'Chuyện Tấm Cám', 'Chuyện Thánh Gióng', 'Chuyện Cô bé quàng khăn đỏ'], 'Ông kể câu chuyện "Cây khế"!'],
  ['Sáng nay trời đổ mưa rào, mẹ chuẩn bị sẵn cho bé chiếc áo mưa màu vàng thật xinh. Bé mặc áo mưa cẩn thận rồi theo bố tới trường.', 'Chiếc áo mưa của bé có màu gì?', 'Màu vàng', ['Màu vàng', 'Màu đỏ', 'Màu xanh lá', 'Màu nâu'], 'Chiếc áo mưa "màu vàng"!'],
  ['Chú gà con thấy bạn vịt rơi chiếc mũ xuống nước nên vội kêu gọi bác ngỗng cổ dài giúp đỡ. Bác ngỗng vớt chiếc mũ trả lại ngay cho vịt.', 'Ai đã vớt chiếc mũ dưới nước trả cho vịt?', 'Bác ngỗng', ['Bác ngỗng', 'Chú mèo', 'Bạn thỏ', 'Bạn sóc'], '"Bác ngỗng" cổ dài đã vớt chiếc mũ!'],
  ['Trên bàn học của bé Hoa có một chiếc đồng hồ báo thức hình chú gấu. Đúng sáu giờ sáng, đồng hồ reo reng reng gọi Hoa thức dậy.', 'Đồng hồ báo thức gọi bạn Hoa thức dậy lúc mấy giờ?', 'Sáu giờ sáng', ['Sáu giờ sáng', 'Tám giờ sáng', 'Mười giờ sáng', 'Chín giờ tối'], 'Đồng hồ reo đúng "sáu giờ sáng"!'],
  ['Chuyến tham quan vườn bách thú thật thú vị. Bé thích nhất là được ngắm chú hươu cao cổ đang vươn cổ ăn lá non trên cành cao.', 'Bé thích ngắm con vật nào nhất ở vườn bách thú?', 'Hươu cao cổ', ['Hươu cao cổ', 'Cá sấu', 'Chim cánh cụt', 'Gấu trúc'], 'Bé thích nhất "chú hươu cao cổ"!'],
  ['Trong khu vườn nhỏ, bác giun đất âm thầm đào đất cho tơi xốp để rễ cây dễ hút nước. Nhờ bác giun, vườn rau luôn xanh tốt.', 'Bác giun đất giúp ích gì cho khu vườn?', 'Làm đất tơi xốp', ['Làm đất tơi xốp', 'Tưới nước mưa', 'Bắt sâu trên lá', 'Che nắng cho hoa'], 'Bác giun làm cho "đất tơi xốp"!'],
  ['Khi xếp hàng mua bánh ở căng-tin trường, bạn Tuấn luôn đứng ngay ngắn chờ đến lượt mình, không bao giờ chen lấn xô đẩy.', 'Bạn Tuấn làm gì khi xếp hàng mua bánh?', 'Đứng ngay ngắn chờ đến lượt', ['Đứng ngay ngắn chờ đến lượt', 'Chen lên đứng đầu', 'Chạy quanh sân', 'Nói chuyện thật to'], 'Tuấn "đứng ngay ngắn chờ đến lượt"!'],
  ['Chú chim sơn ca có giọng hót trong trẻo nhất khu rừng. Mỗi sớm mai, sơn ca đậu trên ngọn thông cao cất tiếng hát chào mặt trời.', 'Chim sơn ca đậu ở đâu để hót chào mặt trời?', 'Trên ngọn thông cao', ['Trên ngọn thông cao', 'Dưới bờ suối', 'Trong hang đá', 'Trên mái nhà'], 'Sơn ca đậu "trên ngọn thông cao"!'],
  ['Mẹ dạy bé cách gấp quần áo sau khi phơi khô. Chỉ một lát sau, bé đã gấp được chồng áo thật vuông vắn đặt vào tủ.', 'Mẹ dạy bé làm công việc nhà nào?', 'Gấp quần áo', ['Gấp quần áo', 'Rửa bát đĩa', 'Lau cửa kính', 'Giặt chăn'], 'Mẹ dạy bé "gấp quần áo"!'],
  ['Lớp 1C phát động phong trào nuôi heo đất giúp bạn nghèo. Mỗi tuần, bé Linh bỏ vào heo đất tiền tiết kiệm từ việc làm việc tốt.', 'Lớp 1C phát động phong trào gì?', 'Nuôi heo đất giúp bạn', ['Nuôi heo đất giúp bạn', 'Thi chạy tiếp sức', 'Học nấu ăn', 'Vẽ tranh biển'], 'Phong trào "nuôi heo đất giúp bạn"!'],
  ['Chú cá heo thông minh sống ngoài đại dương bao la. Cá heo thường nhảy vọt lên khỏi mặt nước như đang biểu diễn xiếc.', 'Chú cá heo sống ở đâu?', 'Ngoài đại dương', ['Ngoài đại dương', 'Trong chậu hoa', 'Trên ngọn cây', 'Trong hang núi'], 'Cá heo sống "ngoài đại dương"!'],
  ['Bé Quân rất cẩn thận khi băng qua đường. Quân luôn nắm chặt tay mẹ và đi đúng vào phần vạch kẻ trắng dành cho người đi bộ.', 'Khi qua đường, bé Quân đi vào phần nào?', 'Vạch kẻ trắng cho người đi bộ', ['Vạch kẻ trắng cho người đi bộ', 'Giữa ngã tư đông xe', 'Chạy nhanh một mình', 'Đi sát bánh xe tải'], 'Quân đi đúng "vạch kẻ trắng"!'],
  ['Cô thợ làm bánh nướng một khay bánh quy hình ngôi sao thơm phức. Mùi bơ sữa ngọt ngào lan tỏa khắp căn bếp ấm áp.', 'Những chiếc bánh quy cô thợ làm có hình gì?', 'Hình ngôi sao', ['Hình ngôi sao', 'Hình tam giác', 'Hình chiếc lá', 'Hình ô tô'], 'Bánh quy có "hình ngôi sao"!'],
  ['Trên bãi cỏ xanh, chú bê con đang nhảy nhót vui đùa quanh mẹ. Thỉnh thoảng bê con lại cúi xuống gặm vài ngọn cỏ non mềm.', 'Chú bê con đang vui đùa ở đâu?', 'Trên bãi cỏ xanh', ['Trên bãi cỏ xanh', 'Dưới đáy hồ', 'Trong lớp học', 'Trên đường phố'], 'Bê con vui đùa "trên bãi cỏ xanh"!'],
  ['Vào ngày lễ Tết, bé mặc bộ áo dài truyền thống đi chúc Tết ông bà. Ông bà rất vui và chúc bé chăm ngoan, học giỏi.', 'Bé mặc trang phục gì đi chúc Tết ông bà?', 'Bộ áo dài truyền thống', ['Bộ áo dài truyền thống', 'Áo mưa đi học', 'Đồ bơi đi biển', 'Quần áo ngủ'], 'Bé mặc "bộ áo dài truyền thống"!'],
  ['Chú bồ câu trắng bay qua cánh đồng lúa chín vàng ươm. Hương lúa mới thơm dịu khiến bồ câu bay lượn mãi không muốn rời.', 'Cánh đồng lúa dưới cánh bồ câu có màu gì?', 'Chín vàng ươm', ['Chín vàng ươm', 'Đỏ rực', 'Tím ngắt', 'Trắng xóa'], 'Cánh đồng lúa "chín vàng ươm"!'],
  ['Tối nào trước khi đi ngủ, bố cũng nhắc bé xếp gọn đồ chơi vào thùng. Nhờ thế căn phòng của bé lúc nào cũng ngăn nắp.', 'Bé xếp gọn đồ chơi vào đâu trước khi đi ngủ?', 'Vào thùng đồ chơi', ['Vào thùng đồ chơi', 'Ra ngoài sân', 'Lên trên giường', 'Dưới bàn ăn'], 'Bé cất gọn đồ chơi "vào thùng"!'],
  ['Mùa thu đến, những chiếc lá bàng chuyển dần sang màu đỏ cam. Gió nhẹ thổi làm lá bay lả tả xuống mặt sân trường.', 'Vào mùa thu, lá bàng chuyển sang màu gì?', 'Màu đỏ cam', ['Màu đỏ cam', 'Màu xanh đậm', 'Màu trắng', 'Màu đen'], 'Lá bàng chuyển sang "màu đỏ cam"!'],
  ['Khi bạn bị ngã trên sân trường, bé Khang chạy lại đỡ bạn đứng dậy và phủi sạch bụi trên áo bạn. Cô giáo khen Khang biết yêu thương bạn bè.', 'Bé Khang đã làm gì khi thấy bạn bị ngã?', 'Chạy lại đỡ bạn dậy', ['Chạy lại đỡ bạn dậy', 'Cười trêu bạn', 'Bỏ chạy đi chỗ khác', 'Đứng nhìn không giúp'], 'Khang tốt bụng "chạy lại đỡ bạn dậy"!'],
];

export const TV18_LISTENING_STORY_BANK30 = [
  ...TV_LISTENING_STORY_QUESTIONS,
  ...TV18_EXTRA.map(([audio, question, ans, opts, hint], idx) => {
    const rot = idx % opts.length;
    const rotated = [...opts.slice(rot), ...opts.slice(0, rot)];
    return {
      id: `ls-e${idx + 1}`,
      audioText: audio,
      question,
      options: rotated,
      correctAnswer: ans,
      prompt: 'Bé hãy bấm loa nghe kỹ mẩu chuyện của Ong Vàng rồi chọn đáp án đúng nhé:',
      hint,
    };
  }),
];

// ==================== TV-19: SẮP XẾP TRANH KỂ CHUYỆN (30 câu) ====================
const TV19_EXTRA: Array<{
  title: string;
  steps: [string, string, string];
  prompt: string;
  ansIdx: 0 | 1 | 2;
  hint: string;
}> = [
  { title: 'Buổi sáng đi học của bé', steps: ['Thức dậy gấp chăn màn 🛏️', 'Đánh răng, rửa mặt, ăn sáng 🪥', 'Đeo cặp tung tăng đến trường 🎒'], prompt: 'Việc nào bé làm ĐẦU TIÊN khi thức dậy?', ansIdx: 0, hint: 'Bước 1 là thức dậy gấp chăn màn gọn gàng!' },
  { title: 'Buổi sáng đi học của bé', steps: ['Thức dậy gấp chăn màn 🛏️', 'Đánh răng, rửa mặt, ăn sáng 🪥', 'Đeo cặp tung tăng đến trường 🎒'], prompt: 'Sau khi ăn sáng xong, bước CUỐI CÙNG là gì?', ansIdx: 2, hint: 'Bước 3 là đeo cặp tung tăng đến trường!' },
  { title: 'Rửa tay đúng cách', steps: ['Làm ướt tay với nước sạch 💧', 'Xoa xà phòng rửa kỹ các ngón 🧼', 'Rửa sạch lại bằng nước và lau khô 🧻'], prompt: 'Bước ĐẦU TIÊN khi rửa tay là gì?', ansIdx: 0, hint: 'Trước hết cần làm ướt tay với nước sạch!' },
  { title: 'Rửa tay đúng cách', steps: ['Làm ướt tay với nước sạch 💧', 'Xoa xà phòng rửa kỹ các ngón 🧼', 'Rửa sạch lại bằng nước và lau khô 🧻'], prompt: 'Bước CUỐI CÙNG sau khi xoa xà phòng là gì?', ansIdx: 2, hint: 'Bước cuối là rửa sạch xà phòng và lau khô tay!' },
  { title: 'Pha nước cam thơm ngon', steps: ['Rửa sạch quả cam và bổ đôi 🍊', 'Vắt lấy nước cam vào cốc 🥤', 'Thêm chút đường, khuấy đều và thưởng thức ✨'], prompt: 'Muốn pha nước cam, việc làm ĐẦU TIÊN là gì?', ansIdx: 0, hint: 'Đầu tiên phải rửa sạch quả cam và bổ đôi!' },
  { title: 'Pha nước cam thơm ngon', steps: ['Rửa sạch quả cam và bổ đôi 🍊', 'Vắt lấy nước cam vào cốc 🥤', 'Thêm chút đường, khuấy đều và thưởng thức ✨'], prompt: 'Bước ở GIỮA khi pha nước cam là bước nào?', ansIdx: 1, hint: 'Sau khi bổ đôi cam là vắt lấy nước cam vào cốc!' },
  { title: 'Chú gà con ra đời', steps: ['Gà mẹ ấp trứng trong ổ ấm 🥚', 'Trứng khẽ nứt vỏ lách tách 🐣', 'Chú gà con lông vàng bước ra 🐥'], prompt: 'Bước ĐẦU TIÊN trước khi gà con nở là gì?', ansIdx: 0, hint: 'Gà mẹ cần ấp trứng trong ổ ấm trước!' },
  { title: 'Chú gà con ra đời', steps: ['Gà mẹ ấp trứng trong ổ ấm 🥚', 'Trứng khẽ nứt vỏ lách tách 🐣', 'Chú gà con lông vàng bước ra 🐥'], prompt: 'Kết quả ở bước CUỐI CÙNG là gì?', ansIdx: 2, hint: 'Bước 3: chú gà con lông vàng đáng yêu bước ra!' },
  { title: 'Hành trình của chú bướm', steps: ['Chú sâu nhỏ ăn lá xanh 🐛', 'Sâu kết kén ngủ yên trên cành 🌿', 'Kén mở ra chú bướm xinh đẹp 🦋'], prompt: 'Giai đoạn ĐẦU TIÊN trong câu chuyện là gì?', ansIdx: 0, hint: 'Ban đầu là chú sâu nhỏ ăn lá xanh!' },
  { title: 'Hành trình của chú bướm', steps: ['Chú sâu nhỏ ăn lá xanh 🐛', 'Sâu kết kén ngủ yên trên cành 🌿', 'Kén mở ra chú bướm xinh đẹp 🦋'], prompt: 'Bước CUỐI CÙNG điều kỳ diệu gì xảy ra?', ansIdx: 2, hint: 'Kén mở ra chú bướm xinh đẹp bay lượn!' },
  { title: 'Cơn mưa mùa hạ', steps: ['Mây đen kéo đến đầy bầu trời ☁️', 'Mưa rào rơi xuống tưới mát cây xanh 🌧️', 'Mưa tạnh, cầu vồng bảy sắc hiện ra 🌈'], prompt: 'Dấu hiệu ĐẦU TIÊN báo trời sắp mưa là gì?', ansIdx: 0, hint: 'Mây đen kéo đến đầy bầu trời!' },
  { title: 'Cơn mưa mùa hạ', steps: ['Mây đen kéo đến đầy bầu trời ☁️', 'Mưa rào rơi xuống tưới mát cây xanh 🌧️', 'Mưa tạnh, cầu vồng bảy sắc hiện ra 🌈'], prompt: 'Sau khi mưa tạnh, bước CUỐI CÙNG có gì xuất hiện?', ansIdx: 2, hint: 'Cầu vồng bảy sắc hiện ra sau cơn mưa!' },
  { title: 'Bé vẽ một bức tranh', steps: ['Chuẩn bị giấy trắng và bút chì 📄', 'Vẽ nét ngôi nhà và cây xanh ✏️', 'Tô màu rực rỡ hoàn thiện tranh 🎨'], prompt: 'Bước ĐẦU TIÊN để vẽ tranh là gì?', ansIdx: 0, hint: 'Cần chuẩn bị giấy trắng và bút chì trước!' },
  { title: 'Bé vẽ một bức tranh', steps: ['Chuẩn bị giấy trắng và bút chì 📄', 'Vẽ nét ngôi nhà và cây xanh ✏️', 'Tô màu rực rỡ hoàn thiện tranh 🎨'], prompt: 'Bước CUỐI CÙNG để bức tranh thêm đẹp là gì?', ansIdx: 2, hint: 'Sau khi vẽ nét xong thì tô màu rực rỡ!' },
  { title: 'Thỏ và Rùa thi chạy', steps: ['Thỏ và Rùa đứng ở vạch xuất phát 🏁', 'Thỏ chủ quan ngủ quên, Rùa kiên trì đi tiếp 🐢', 'Rùa về đích trước trong tiếng vỗ tay 🏆'], prompt: 'Bước ĐẦU TIÊN của cuộc thi chạy là gì?', ansIdx: 0, hint: 'Cả hai cùng đứng ở vạch xuất phát!' },
  { title: 'Thỏ và Rùa thi chạy', steps: ['Thỏ và Rùa đứng ở vạch xuất phát 🏁', 'Thỏ chủ quan ngủ quên, Rùa kiên trì đi tiếp 🐢', 'Rùa về đích trước trong tiếng vỗ tay 🏆'], prompt: 'Kết thúc ở bước CUỐI CÙNG ai là người chiến thắng?', ansIdx: 2, hint: 'Rùa về đích trước nhờ sự kiên trì!' },
  { title: 'Ong Vàng làm mật', steps: ['Ong bay tới vườn hoa nở rộ 🌸', 'Ong chăm chỉ hút mật ngọt 🐝', 'Ong mang mật về tổ chia sẻ cùng đàn 🍯'], prompt: 'Việc ĐẦU TIÊN Ong Vàng làm khi ra khỏi tổ là gì?', ansIdx: 0, hint: 'Ong bay tới vườn hoa nở rộ!' },
  { title: 'Ong Vàng làm mật', steps: ['Ong bay tới vườn hoa nở rộ 🌸', 'Ong chăm chỉ hút mật ngọt 🐝', 'Ong mang mật về tổ chia sẻ cùng đàn 🍯'], prompt: 'Bước CUỐI CÙNG Ong Vàng làm gì với mật ngọt?', ansIdx: 2, hint: 'Ong mang mật về tổ chia sẻ cùng đàn!' },
  { title: 'Bé tự học buổi tối', steps: ['Ngồi vào bàn bật đèn đủ sáng 💡', 'Mở vở ôn bài Toán và Tiếng Việt 📘', 'Xếp gọn sách vở vào cặp trước khi ngủ 🎒'], prompt: 'Bước ĐẦU TIÊN khi bắt đầu học bài tối là gì?', ansIdx: 0, hint: 'Ngồi vào bàn ngay ngắn và bật đèn đủ sáng!' },
  { title: 'Bé tự học buổi tối', steps: ['Ngồi vào bàn bật đèn đủ sáng 💡', 'Mở vở ôn bài Toán và Tiếng Việt 📘', 'Xếp gọn sách vở vào cặp trước khi ngủ 🎒'], prompt: 'Sau khi học xong, bước CUỐI CÙNG bé nên làm gì?', ansIdx: 2, hint: 'Xếp gọn sách vở vào cặp để sáng mai đi học!' },
  { title: 'Bác nông dân trồng lúa', steps: ['Cày đất và gieo mạ xanh 🚜', 'Chăm sóc tưới nước cho lúa lớn 🌾', 'Thu hoạch những bông lúa chín vàng ☀️'], prompt: 'Bước ĐẦU TIÊN để có hạt gạo trắng thơm là gì?', ansIdx: 0, hint: 'Bác nông dân cày đất và gieo mạ xanh!' },
  { title: 'Bác nông dân trồng lúa', steps: ['Cày đất và gieo mạ xanh 🚜', 'Chăm sóc tưới nước cho lúa lớn 🌾', 'Thu hoạch những bông lúa chín vàng ☀️'], prompt: 'Bước CUỐI CÙNG khi lúa đã chín vàng là gì?', ansIdx: 2, hint: 'Thu hoạch những bông lúa chín vàng!' },
  { title: 'Làm chiếc thuyền giấy', steps: ['Chọn một tờ giấy hình chữ nhật 📄', 'Gấp các nếp cẩn thận theo hướng dẫn 👐', 'Thả thuyền giấy xinh xắn xuống chậu nước ⛵'], prompt: 'Bước ĐẦU TIÊN khi gấp thuyền giấy là gì?', ansIdx: 0, hint: 'Trước hết cần chọn một tờ giấy hình chữ nhật!' },
  { title: 'Chuẩn bị bữa cơm gia đình', steps: ['Rửa sạch rau và vo gạo nấu cơm 🥬', 'Bày mâm cơm gọn gàng lên bàn 🍽️', 'Mời ông bà, bố mẹ cùng ăn cơm vui vẻ 🍚'], prompt: 'Bước CUỐI CÙNG trước khi ăn cơm bé làm gì?', ansIdx: 2, hint: 'Bé lễ phép mời ông bà, bố mẹ cùng ăn cơm!' },
  { title: 'Bé băng qua đường an toàn', steps: ['Đứng trên vỉa hè quan sát đèn tín hiệu 🚦', 'Đợi đèn xanh cho người đi bộ bật sáng 🟢', 'Nắm tay người lớn đi qua vạch kẻ trắng 🚶'], prompt: 'Bước ĐẦU TIÊN trước khi qua đường là gì?', ansIdx: 0, hint: 'Đứng trên vỉa hè quan sát kỹ đèn tín hiệu!' },
  { title: 'Bé chăm sóc chậu hoa', steps: ['Đặt chậu hoa ở nơi có ánh nắng nhẹ ☀️', 'Tưới lượng nước vừa đủ cho đất ẩm 💧', 'Ngắm những bông hoa nở rực rỡ mỗi sáng 🌻'], prompt: 'Bước ở GIỮA để cây hoa lớn khỏe là gì?', ansIdx: 1, hint: 'Tưới lượng nước vừa đủ cho đất ẩm!' },
  { title: 'Cả lớp dọn vệ sinh', steps: ['Nhặt giấy vụn bỏ vào thùng rác 🗑️', 'Quét sạch sàn lớp và lau bảng 🧹', 'Kê bàn ghế ngay ngắn đón giờ học mới 🏫'], prompt: 'Bước ĐẦU TIÊN khi dọn vệ sinh lớp là gì?', ansIdx: 0, hint: 'Nhặt giấy vụn bỏ vào thùng rác trước!' },
  { title: 'Giữ gìn sách vở sạch đẹp', steps: ['Bọc bìa và dán nhãn vở cẩn thận 📘', 'Mở trang sách nhẹ nhàng khi đọc 📖', 'Cất sách ngay ngắn lên giá sau khi học 📚'], prompt: 'Bước CUỐI CÙNG sau khi đọc sách xong là gì?', ansIdx: 2, hint: 'Cất sách ngay ngắn lên giá!' },
  { title: 'Hạt đỗ nảy mầm (phần 2)', steps: ['Gieo hạt đỗ xuống đất ẩm 🌱', 'Tưới nước, mầm xanh nhú lên 🌿', 'Cây đỗ ra hoa và kết trái 🌸'], prompt: 'Bước CUỐI CÙNG trong hành trình của hạt đỗ là gì?', ansIdx: 2, hint: 'Cây đỗ lớn lên ra hoa và kết trái!' },
];

export const TV19_STORY_ORDER_BANK30 = [
  ...TV_STORY_ORDER_QUESTIONS,
  ...TV19_EXTRA.map((s, idx) => {
    const cleanOpts = s.steps.map((st) => st.replace(/\s*[\u{1F300}-\u{1FAFF}☀️💧✨🏆💡🗑️🧹📖📚🌱🌿🌸📄👐⛵🥬🍽️🍚🚦🟢🚶🌻🏫🚜🌾🏁🐛🦋☁️🌧️🌈🥚🐣🐥🍊🥤🛏️🪥🎒]+$/gu, '').trim());
    const ans = cleanOpts[s.ansIdx];
    const rot = idx % 3;
    const rotated = [...cleanOpts.slice(rot), ...cleanOpts.slice(0, rot)];
    return {
      id: `so-e${idx + 1}`,
      title: `Câu chuyện: ${s.title}`,
      steps: [
        { num: '1', desc: s.steps[0] },
        { num: '2', desc: s.steps[1] },
        { num: '3', desc: s.steps[2] },
      ],
      prompt: s.prompt,
      options: rotated,
      correctAnswer: ans,
      hint: s.hint,
    };
  }),
];

// ==================== TV-20: BƯU THIẾP YÊU THƯƠNG (30 câu) ====================
const TV20_EXTRA: Array<[string, string, string, [string, string], string]> = [
  ['Mẹ yêu quý', 'Bé hãy chọn lời chúc ấm áp gửi tặng Mẹ nhân ngày 8/3 nhé:', 'Con chúc mẹ luôn xinh đẹp, mạnh khỏe và vui vẻ!', ['Hôm nay trời có gió nhẹ.', 'Chiếc bàn học có màu nâu.'], 'Chọn lời chúc thể hiện tình yêu thương dành cho mẹ!'],
  ['Bố yêu thương', 'Bé chọn lời nhắn yêu thương gửi Bố nhân ngày sinh nhật:', 'Con chúc mừng sinh nhật bố, chúc bố luôn mạnh khỏe!', ['Con mèo đang nằm ngủ.', 'Quả bóng tròn màu xanh.'], 'Chọn câu chúc mừng sinh nhật dành cho bố!'],
  ['Ông bà nội ngoại', 'Bé chọn câu chúc Tết lễ phép gửi đến Ông Bà:', 'Cháu kính chúc ông bà sống lâu trăm tuổi và mạnh khỏe!', ['Cây bàng có nhiều lá xanh.', 'Quyển vở có bìa màu xanh.'], 'Câu chúc Tết ông bà cần trang trọng, lễ phép!'],
  ['Bạn thân cùng lớp', 'Bé chọn lời chúc gửi bạn thân nhân dịp sinh nhật:', 'Chúc bạn sinh nhật vui vẻ, chăm ngoan và học giỏi nhé!', ['Bầu trời hôm nay rất cao.', 'Chiếc bút chì dài tám xăng-ti-mét.'], 'Chọn lời chúc sinh nhật thân thiện gửi bạn!'],
  ['Thầy giáo kính mến', 'Bé chọn câu chúc gửi Thầy giáo ngày Nhà giáo Việt Nam 20/11:', 'Em kính chúc thầy luôn mạnh khỏe và công tác tốt!', ['Ngoài sân có hai cây phượng.', 'Hộp sữa đặt trên mặt bàn.'], 'Chọn câu chúc kính trọng gửi thầy giáo!'],
  ['Bà ngoại hiền hậu', 'Bé chọn lời chúc gửi Bà nhân ngày Phụ nữ Việt Nam 20/10:', 'Cháu chúc bà luôn mạnh khỏe, vui vẻ bên con cháu!', ['Chiếc đồng hồ chỉ bảy giờ.', 'Con cá đang bơi dưới ao.'], 'Chọn lời chúc sức khỏe ấm áp gửi bà ngoại!'],
  ['Em nhỏ ở nhà', 'Bé chọn lời chúc gửi em nhân ngày Quốc tế Thiếu nhi 1/6:', 'Chúc em luôn vui khỏe, hay ăn chóng lớn nhé!', ['Cái thước kẻ màu vàng.', 'Đàn chim đang bay trên trời.'], 'Chọn lời chúc đáng yêu gửi em nhỏ!'],
  ['Bạn đang bị ốm', 'Bé chọn lời thăm hỏi gửi bạn cùng lớp đang bị ốm:', 'Chúc bạn mau khỏe để sớm đi học lại cùng chúng mình nhé!', ['Cơn mưa rơi rất to.', 'Chiếc cặp sách màu đỏ.'], 'Chọn lời động viên giúp bạn mau khỏi bệnh!'],
  ['Cô giáo chủ nhiệm', 'Bé chọn lời cảm ơn gửi Cô giáo cuối năm học lớp 1:', 'Em cảm ơn cô đã tận tình dạy dỗ chúng em suốt năm học qua!', ['Hôm nay là thứ Năm.', 'Bức tường sơn màu vàng nhạt.'], 'Chọn câu bày tỏ lòng biết ơn cô giáo!'],
  ['Mẹ yêu quý', 'Bé chọn lời nhắn cảm ơn Mẹ nhân ngày của Mẹ:', 'Con yêu mẹ nhiều lắm, con sẽ luôn chăm ngoan vâng lời mẹ!', ['Quyển truyện tranh ở trên giá.', 'Đôi giày để gọn dưới kệ.'], 'Chọn câu thể hiện tình cảm yêu thương mẹ!'],
  ['Ông nội kính yêu', 'Bé chọn lời chúc sinh nhật lễ phép gửi Ông nội:', 'Cháu kính chúc ông sinh nhật vui vẻ và thật nhiều sức khỏe!', ['Ngọn núi cao phía xa.', 'Con đường trước nhà rất rộng.'], 'Chọn câu chúc sinh nhật lễ phép dành cho ông!'],
  ['Bố yêu quý', 'Bé chọn lời cảm ơn gửi Bố nhân ngày của Cha:', 'Con cảm ơn bố luôn yêu thương và chở che cho gia đình mình!', ['Cái cốc đựng nước lọc.', 'Bông hoa cúc màu vàng.'], 'Chọn câu bày tỏ lòng biết ơn dành cho bố!'],
  ['Chị gái thân yêu', 'Bé chọn lời chúc gửi Chị gái trước ngày thi:', 'Em chúc chị làm bài thật tốt và đạt điểm thật cao nhé!', ['Cây cam có nhiều quả xanh.', 'Mặt trời mọc đằng đông.'], 'Chọn lời chúc cổ vũ chị gái làm bài tốt!'],
  ['Anh trai yêu quý', 'Bé chọn lời chúc mừng sinh nhật gửi Anh trai:', 'Em chúc anh tuổi mới thật vui vẻ và học tập xuất sắc!', ['Cái ghế đặt cạnh bàn.', 'Con rùa bò rất chậm.'], 'Chọn câu chúc mừng sinh nhật anh trai!'],
  ['Cô thủ thư trường em', 'Bé chọn lời cảm ơn gửi Cô thủ thư đã cho mượn sách hay:', 'Em cảm ơn cô đã giới thiệu cho em nhiều quyển sách thật hay!', ['Mặt trăng tròn đêm rằm.', 'Quả dưa hấu vỏ màu xanh.'], 'Chọn lời cảm ơn lịch sự gửi cô thủ thư!'],
  ['Bác bảo vệ trường em', 'Bé chọn lời chúc gửi Bác bảo vệ nhân dịp năm mới:', 'Cháu kính chúc bác năm mới bình an và luôn mạnh khỏe ạ!', ['Cổng trường sơn màu xanh.', 'Sân trường có nhiều ghế đá.'], 'Chọn lời chúc năm mới lễ phép gửi bác bảo vệ!'],
  ['Bạn cùng bàn', 'Bé chọn lời cảm ơn khi bạn cho mượn cục tẩy:', 'Cảm ơn bạn nhiều nhé, bạn thật tốt bụng!', ['Cục tẩy có màu trắng.', 'Hôm nay trời nắng ấm.'], 'Chọn câu cảm ơn chân thành gửi bạn!'],
  ['Bạn mới chuyển lớp', 'Bé chọn lời chào thân thiện gửi bạn mới vào lớp 1:', 'Chào mừng bạn đến với lớp chúng mình, cùng học thật vui nhé!', ['Cửa lớp mở rộng đón gió.', 'Trên bàn có quyển sách Toán.'], 'Chọn lời chào thân thiện làm quen bạn mới!'],
  ['Cả gia đình yêu thương', 'Bé chọn lời chúc năm mới ấm áp gửi cả nhà:', 'Con chúc gia đình mình năm mới luôn mạnh khỏe và hạnh phúc!', ['Bánh chưng gói bằng lá dong.', 'Mùa xuân có hoa đào nở.'], 'Chọn lời chúc năm mới hạnh phúc cho gia đình!'],
  ['Bạn đạt giải vẽ tranh', 'Bé chọn lời chúc mừng khi bạn đạt giải nhất vẽ tranh:', 'Chúc mừng bạn đã đạt giải nhất, bức tranh của bạn đẹp quá!', ['Hộp sáp màu có mười hai cây.', 'Tờ giấy vẽ hình chữ nhật.'], 'Chọn lời chúc mừng chân thành cho thành tích của bạn!'],
  ['Cô lao công trường em', 'Bé chọn lời cảm ơn gửi Cô lao công giữ trường sạch đẹp:', 'Cháu cảm ơn cô đã giữ sân trường luôn sạch đẹp ạ!', ['Thùng rác đặt ở góc sân.', 'Cây phượng có tán lá rộng.'], 'Chọn lời cảm ơn ấm áp gửi cô lao công!'],
  ['Ông bà ở quê', 'Bé chọn lời nhắn gửi Ông bà khi lâu ngày chưa về thăm:', 'Cháu nhớ ông bà nhiều lắm, cháu chúc ông bà luôn khỏe mạnh ạ!', ['Quê em có cánh đồng lúa.', 'Con tàu chạy trên đường ray.'], 'Chọn lời hỏi thăm thể hiện nỗi nhớ ông bà!'],
  ['Mẹ yêu quý', 'Bé chọn lời xin lỗi chân thành khi lỡ làm vỡ cốc:', 'Con xin lỗi mẹ, lần sau con sẽ cầm đồ thật cẩn thận ạ!', ['Chiếc cốc làm bằng thủy tinh.', 'Nước trong bình rất mát.'], 'Chọn câu xin lỗi ngoan ngoãn và biết nhận lỗi!'],
  ['Bạn cùng tổ', 'Bé chọn lời động viên khi bạn làm bài còn lúng túng:', 'Cố lên bạn nhé, chúng mình cùng ôn bài là sẽ làm được ngay!', ['Bài tập có mười câu hỏi.', 'Quyển vở mới rất thơm.'], 'Chọn lời khích lệ giúp bạn tự tin hơn!'],
  ['Thầy cô trường em', 'Bé chọn lời chúc mừng năm học mới gửi Thầy Cô:', 'Em kính chúc thầy cô một năm học mới thật nhiều niềm vui!', ['Tiếng trống trường vang lên.', 'Lá cờ đỏ bay trong gió.'], 'Chọn câu chúc năm học mới trang trọng!'],
  ['Chú bộ đội biên cương', 'Bé chọn lời chúc gửi Chú bộ đội nhân ngày 22/12:', 'Cháu kính chúc các chú bộ đội luôn mạnh khỏe để bảo vệ Tổ quốc!', ['Bầu trời có nhiều mây trắng.', 'Ngọn núi rất cao và xa.'], 'Chọn lời chúc biết ơn gửi các chú bộ đội!'],
  ['Bác sĩ chăm sóc bé', 'Bé chọn lời cảm ơn gửi Bác sĩ sau khi khám bệnh:', 'Cháu cảm ơn bác sĩ đã khám bệnh giúp cháu mau khỏe ạ!', ['Áo bác sĩ có màu trắng.', 'Phòng khám rất sạch sẽ.'], 'Chọn lời cảm ơn lễ phép gửi bác sĩ!'],
  ['Bạn thân ngày chia tay hè', 'Bé chọn lời chúc nghỉ hè vui vẻ gửi bạn:', 'Chúc bạn kỳ nghỉ hè thật vui vẻ, bổ ích và an toàn nhé!', ['Mùa hè có tiếng ve kêu.', 'Quả xoài chín màu vàng.'], 'Chọn lời chúc kỳ nghỉ hè vui vẻ cho bạn!'],
  ['Bà nội kính yêu', 'Bé chọn lời chúc gửi Bà nội nhân ngày sinh nhật:', 'Cháu kính chúc bà sinh nhật thật vui và luôn khỏe mạnh ạ!', ['Chiếc bánh kem có nến đỏ.', 'Bình hoa đặt giữa bàn.'], 'Chọn lời chúc sinh nhật ấm áp dành cho bà nội!'],
];

export const TV20_POSTCARD_BANK30 = [
  ...TV_POSTCARD_QUESTIONS,
  ...TV20_EXTRA.map(([receiver, prompt, ans, distractors, hint], idx) => {
    const opts = [ans, distractors[0], distractors[1]];
    const rot = idx % 3;
    const rotated = [...opts.slice(rot), ...opts.slice(0, rot)];
    return {
      id: `pc-e${idx + 1}`,
      receiver,
      prompt,
      options: rotated,
      correctAnswer: ans,
      hint,
    };
  }),
];
