/**
 * Ngân hàng câu hỏi chuẩn hóa theo từng tuần (Tuần 19–35) – Tiếng Việt lớp 1 Học kì II
 * Bộ sách: Kết nối tri thức với cuộc sống
 * Trò chơi: tv-14 (Xếp từ thành câu – Mức độ Thông hiểu) – 17 tuần × 10 = 170 câu.
 */

import type { ArrangeSentenceQuestion } from './questionsAll';

export interface WeeklyArrangeSentenceItem extends ArrangeSentenceQuestion {
  week: number;
  semester: 'hk2';
}

const TV14_RAW: Array<[number, string[], string, string]> = [
  // TUẦN 19: Tôi và các bạn
  [19, ['là', 'Tôi', 'sinh', 'học', 'lớp', 'một'], 'Tôi là học sinh lớp một', 'Bắt đầu bằng từ viết hoa chỉ bản thân rồi ghép tiếp câu giới thiệu.'],
  [19, ['tai', 'Đôi', 'của', 'thỏ', 'rất', 'thính'], 'Đôi tai của thỏ rất thính', 'Đưa cụm từ viết hoa chỉ bộ phận của thỏ lên đầu câu.'],
  [19, ['mát', 'Gió', 'thổi', 'rượi', 'ngoài', 'sân'], 'Gió thổi mát rượi ngoài sân', 'Từ viết hoa chỉ hiện tượng tự nhiên đứng đầu câu.'],
  [19, ['bay', 'Máy', 'lượn', 'giữa', 'mây', 'trắng'], 'Máy bay lượn giữa mây trắng', 'Ghép tên phương tiện bay lên đầu câu rồi thêm hoạt động.'],
  [19, ['bạn', 'Các', 'rất', 'yêu', 'quý', 'nhau'], 'Các bạn rất yêu quý nhau', 'Từ viết hoa mở đầu cụm chỉ tập thể bạn nhỏ.'],
  [19, ['đeo', 'Em', 'cặp', 'sách', 'đến', 'trường'], 'Em đeo cặp sách đến trường', 'Người thực hiện hành động đứng đầu câu, tiếp theo là hoạt động đeo cặp.'],
  [19, ['quay', 'Chong', 'chóng', 'tít', 'trong', 'gió'], 'Chong chóng quay tít trong gió', 'Đặt tên đồ chơi đứng đầu câu rồi nối với hoạt động quay.'],
  [19, ['con', 'Thỏ', 'chạy', 'nhanh', 'vào', 'rừng'], 'Thỏ con chạy nhanh vào rừng', 'Ghép tên con vật đứng đầu câu trước khi nêu hoạt động chạy.'],
  [19, ['trời', 'Bầu', 'hôm', 'nay', 'trong', 'xanh'], 'Bầu trời hôm nay trong xanh', 'Cụm từ viết hoa chỉ khoảng không trên cao đứng đầu câu.'],
  [19, ['học', 'Lớp', 'em', 'vui', 'như', 'hội'], 'Lớp em học vui như hội', 'Đưa từ viết hoa chỉ tập thể lớp lên đầu câu.'],

  // TUẦN 20: Tôi và các bạn
  [20, ['mừng', 'Chúc', 'sinh', 'nhật', 'voi', 'con'], 'Chúc mừng sinh nhật voi con', 'Lời chúc bắt đầu bằng tiếng viết hoa rồi đến tên người nhận.'],
  [20, ['bạn', 'Tình', 'của', 'chúng', 'em', 'đẹp'], 'Tình bạn của chúng em đẹp', 'Cụm từ chỉ sự gắn bó giữa các bạn đứng đầu câu.'],
  [20, ['tặng', 'Các', 'bạn', 'hoa', 'cho', 'voi'], 'Các bạn tặng hoa cho voi', 'Đưa người tặng quà lên đầu câu, rồi tới hoạt động tặng hoa.'],
  [20, ['thưởng', 'Giải', 'tình', 'bạn', 'thật', 'ý', 'nghĩa'], 'Giải thưởng tình bạn thật ý nghĩa', 'Bắt đầu bằng tên danh hiệu đẹp dành cho tình bạn.'],
  [20, ['nến', 'Voi', 'con', 'thổi', 'trên', 'bánh'], 'Voi con thổi nến trên bánh', 'Tên nhân vật chính đứng đầu câu, sau đó là hoạt động thổi nến.'],
  [20, ['bạn', 'Em', 'luôn', 'giúp', 'đỡ', 'bè'], 'Em luôn giúp đỡ bạn bè', 'Từ viết hoa chỉ bản thân đứng đầu, tiếp theo là hành động tốt.'],
  [20, ['vui', 'Sinh', 'nhật', 'hôm', 'nay', 'quá'], 'Sinh nhật hôm nay vui quá', 'Đặt tên ngày lễ kỷ niệm lên đầu câu cảm thán.'],
  [20, ['chia', 'Bạn', 'Lan', 'bánh', 'cho', 'em'], 'Bạn Lan chia bánh cho em', 'Cụm tên bạn nhỏ đứng đầu câu rồi tới hoạt động chia bánh.'],
  [20, ['cười', 'Cả', 'nhóm', 'vui', 'vẻ', 'hát'], 'Cả nhóm vui vẻ hát cười', 'Đưa cụm chỉ tập thể lên đầu, rồi tới trạng thái và hoạt động.'],
  [20, ['quý', 'Chúng', 'em', 'rất', 'tình', 'bạn'], 'Chúng em rất quý tình bạn', 'Bắt đầu bằng từ viết hoa chỉ các bạn học sinh.'],

  // TUẦN 21: Mái ấm gia đình + GDĐP Đà Nẵng
  [21, ['hôn', 'Mẹ', 'lên', 'bàn', 'tay', 'bé'], 'Mẹ hôn lên bàn tay bé', 'Người thân yêu thương đứng đầu câu rồi đến cử chỉ dịu dàng.'],
  [21, ['em', 'Anh', 'rất', 'thương', 'bé', 'nhỏ'], 'Anh rất thương em bé nhỏ', 'Từ viết hoa chỉ người anh đứng đầu câu.'],
  [21, ['nhà', 'Cả', 'đi', 'chơi', 'núi', 'vui'], 'Cả nhà đi chơi núi vui', 'Cụm chỉ cả gia đình đứng đầu, tiếp theo là chuyến đi chơi.'],
  [21, ['mát', 'Núi', 'Bà', 'Nà', 'rất', 'mẻ'], 'Núi Bà Nà rất mát mẻ', 'Tên ngọn núi nổi tiếng ở Đà Nẵng đứng đầu câu.'],
  [21, ['cho', 'Anh', 'nhường', 'bánh', 'em', 'gái'], 'Anh nhường bánh cho em gái', 'Người anh đứng đầu, tiếp theo là hành động nhường nhịn.'],
  [21, ['xanh', 'Sơn', 'Trà', 'có', 'rừng', 'cây'], 'Sơn Trà có rừng cây xanh', 'Đặt tên địa danh thiên nhiên đứng đầu câu.'],
  [21, ['nắm', 'Bố', 'tay', 'bé', 'leo', 'núi'], 'Bố nắm tay bé leo núi', 'Từ viết hoa chỉ người cha đứng đầu câu.'],
  [21, ['ấm', 'Gia', 'đình', 'em', 'rất', 'êm'], 'Gia đình em rất êm ấm', 'Cụm từ chỉ tổ ấm đứng đầu câu.'],
  [21, ['đẹp', 'Ngũ', 'Hành', 'Sơn', 'thật', 'quá'], 'Ngũ Hành Sơn thật đẹp quá', 'Ghép đủ ba tiếng tên danh thắng đứng đầu câu.'],
  [21, ['dành', 'Anh', 'dỗ', 'khi', 'em', 'khóc'], 'Anh dỗ dành khi em khóc', 'Người anh đứng đầu, tiếp theo là việc làm yêu thương em.'],

  // TUẦN 22: Mái ấm gia đình
  [22, ['quạt', 'Bé', 'cho', 'bà', 'ngủ', 'ngon'], 'Bé quạt cho bà ngủ ngon', 'Từ viết hoa chỉ bạn nhỏ đứng đầu rồi tới việc làm chăm sóc bà.'],
  [22, ['cơm', 'Bữa', 'gia', 'đình', 'ấm', 'cúng'], 'Bữa cơm gia đình ấm cúng', 'Đưa cụm danh từ chỉ bữa ăn của cả nhà lên đầu câu.'],
  [22, ['nhà', 'Em', 'rất', 'yêu', 'ngôi', 'mình'], 'Em rất yêu ngôi nhà mình', 'Từ viết hoa chỉ bản thân đứng đầu rồi bày tỏ tình cảm.'],
  [22, ['nấu', 'Mẹ', 'canh', 'ngọt', 'trong', 'bếp'], 'Mẹ nấu canh ngọt trong bếp', 'Người nấu ăn đứng đầu câu, sau đó là món ăn và nơi nấu.'],
  [22, ['cơm', 'Bé', 'mời', 'ông', 'bà', 'ăn'], 'Bé mời ông bà ăn cơm', 'Bạn nhỏ đứng đầu câu rồi tới lời mời lễ phép.'],
  [22, ['ngõ', 'Hàng', 'xoan', 'nở', 'hoa', 'trước'], 'Hàng xoan nở hoa trước ngõ', 'Tên loài cây trước nhà đứng đầu câu.'],
  [22, ['bát', 'Em', 'giúp', 'mẹ', 'xếp', 'đũa'], 'Em giúp mẹ xếp bát đũa', 'Đặt từ viết hoa chỉ bản thân lên đầu rồi nêu việc phụ giúp mẹ.'],
  [22, ['bà', 'Bàn', 'tay', 'bé', 'quạt', 'mát'], 'Bàn tay bé quạt mát bà', 'Cụm từ viết hoa chỉ đôi tay nhỏ nhắn đứng đầu câu.'],
  [22, ['nhà', 'Mái', 'lợp', 'ngói', 'đỏ', 'tươi'], 'Mái nhà lợp ngói đỏ tươi', 'Bộ phận phía trên ngôi nhà đứng đầu câu.'],
  [22, ['quần', 'Cả', 'nhà', 'quây', 'bên', 'mâm'], 'Cả nhà quây quần bên mâm', 'Cụm chỉ mọi người trong gia đình đứng đầu câu.'],

  // TUẦN 23: Mái trường mến yêu
  [23, ['tới', 'Hôm', 'qua', 'em', 'trường', 'học'], 'Hôm qua em tới trường học', 'Cụm từ chỉ thời gian viết hoa đứng đầu câu.'],
  [23, ['che', 'Cọ', 'xòe', 'ô', 'nắng', 'mát'], 'Cọ xòe ô che nắng mát', 'Tên loài cây đứng đầu câu rồi đến hình ảnh tán lá.'],
  [23, ['rừng', 'Hương', 'thơm', 'khắp', 'đồi', 'vắng'], 'Hương rừng thơm khắp đồi vắng', 'Cụm từ viết hoa chỉ mùi thơm của núi rừng đứng đầu.'],
  [23, ['dắt', 'Mẹ', 'tay', 'em', 'đến', 'lớp'], 'Mẹ dắt tay em đến lớp', 'Người mẹ đứng đầu câu rồi tới hành động đưa con đi học.'],
  [23, ['giáo', 'Cô', 'dạy', 'em', 'hát', 'hay'], 'Cô giáo dạy em hát hay', 'Từ chỉ cô giáo đứng đầu, sau đó là hoạt động giảng dạy.'],
  [23, ['suối', 'Nước', 'chảy', 'trong', 'thầm', 'thì'], 'Nước suối chảy trong thầm thì', 'Cụm chỉ dòng nước miền núi đứng đầu câu.'],
  [23, ['hoa', 'Vườn', 'trường', 'nở', 'thắm', 'tươi'], 'Vườn hoa trường nở thắm tươi', 'Đặt cụm chỉ khu vườn trong trường lên đầu câu.'],
  [23, ['rất', 'Em', 'yêu', 'mái', 'trường', 'này'], 'Em rất yêu mái trường này', 'Bắt đầu bằng từ viết hoa chỉ học sinh.'],
  [23, ['râm', 'Đường', 'đi', 'học', 'rất', 'mát'], 'Đường đi học rất râm mát', 'Cụm từ chỉ con đường đến lớp đứng đầu câu.'],
  [23, ['trường', 'Ngôi', 'nằm', 'giữa', 'rừng', 'xanh'], 'Ngôi trường nằm giữa rừng xanh', 'Đưa cụm chỉ ngôi trường lên đầu rồi mô tả vị trí.'],

  // TUẦN 24: Mái trường mến yêu
  [24, ['bàng', 'Cây', 'tỏa', 'bóng', 'mát', 'rượi'], 'Cây bàng tỏa bóng mát rượi', 'Tên loài cây sân trường đứng đầu câu.'],
  [24, ['trường', 'Bác', 'trống', 'kêu', 'vang', 'lừng'], 'Bác trống trường kêu vang lừng', 'Nhân vật thân thuộc ở sân trường đứng đầu câu.'],
  [24, ['chơi', 'Giờ', 'ra', 'sân', 'trường', 'vui'], 'Giờ ra chơi sân trường vui', 'Cụm từ chỉ thời gian giải lao đứng đầu câu.'],
  [24, ['nhảy', 'Các', 'bạn', 'dây', 'ngoài', 'sân'], 'Các bạn nhảy dây ngoài sân', 'Đưa chủ thể học sinh lên đầu rồi tới trò chơi.'],
  [24, ['cầu', 'Bạn', 'Nam', 'đá', 'rất', 'khéo'], 'Bạn Nam đá cầu rất khéo', 'Cụm tên bạn học sinh đứng đầu câu.'],
  [24, ['nghe', 'Lá', 'bàng', 'em', 'đọc', 'bài'], 'Lá bàng nghe em đọc bài', 'Hình ảnh thiên nhiên gần lớp học đứng đầu câu.'],
  [24, ['hàng', 'Chúng', 'em', 'xếp', 'vào', 'lớp'], 'Chúng em xếp hàng vào lớp', 'Từ viết hoa chỉ tập thể học sinh đứng đầu câu.'],
  [24, ['nghỉ', 'Mùa', 'hè', 'bác', 'trống', 'ngơi'], 'Mùa hè bác trống nghỉ ngơi', 'Cụm chỉ thời gian trong năm đứng đầu câu.'],
  [24, ['xanh', 'Tán', 'bàng', 'che', 'cửa', 'sổ'], 'Tán bàng xanh che cửa sổ', 'Cụm chỉ vòm lá cây bàng đứng đầu câu.'],
  [24, ['rộn', 'Sân', 'trường', 'rã', 'tiếng', 'cười'], 'Sân trường rộn rã tiếng cười', 'Nơi vui chơi của học sinh đứng đầu câu.'],

  // TUẦN 25: Điều em cần biết
  [25, ['tay', 'Bé', 'rửa', 'trước', 'khi', 'ăn'], 'Bé rửa tay trước khi ăn', 'Bạn nhỏ đứng đầu câu rồi tới thói quen vệ sinh tốt.'],
  [25, ['chào', 'Lời', 'lễ', 'phép', 'thật', 'hay'], 'Lời chào lễ phép thật hay', 'Cụm từ viết hoa chỉ lời nói lịch sự đứng đầu câu.'],
  [25, ['nhà', 'Khi', 'mẹ', 'vắng', 'bé', 'ngoan'], 'Khi mẹ vắng nhà bé ngoan', 'Bắt đầu bằng từ chỉ thời điểm rồi ghép tiếp nội dung.'],
  [25, ['phòng', 'Bé', 'rửa', 'tay', 'bằng', 'xà'], 'Bé rửa tay bằng xà phòng', 'Từ viết hoa chỉ bạn nhỏ đứng đầu câu.'],
  [25, ['lạ', 'Em', 'không', 'mở', 'cửa', 'người'], 'Em không mở cửa người lạ', 'Học sinh đứng đầu rồi đến quy tắc an toàn ở nhà.'],
  [25, ['bác', 'Bé', 'ngoan', 'chào', 'hàng', 'xóm'], 'Bé ngoan chào bác hàng xóm', 'Cụm chỉ bạn nhỏ đứng đầu rồi tới hành động chào lễ phép.'],
  [25, ['nước', 'Bé', 'rửa', 'tay', 'dưới', 'sạch'], 'Bé rửa tay dưới nước sạch', 'Đặt bạn nhỏ ở đầu, tiếp theo là hành động rửa tay sạch sẽ.'],
  [25, ['cô', 'Em', 'khoanh', 'tay', 'chào', 'giáo'], 'Em khoanh tay chào cô giáo', 'Bắt đầu bằng từ chỉ bản thân rồi tới cử chỉ lễ phép.'],
  [25, ['cửa', 'Bé', 'khóa', 'cẩn', 'thận', 'nhà'], 'Bé khóa cửa nhà cẩn thận', 'Từ chỉ bạn nhỏ đứng đầu rồi nêu việc giữ an toàn nhà cửa.'],
  [25, ['điện', 'Em', 'không', 'nghịch', 'ổ', 'cắm'], 'Em không nghịch ổ cắm điện', 'Nêu quy tắc an toàn bắt đầu bằng từ viết hoa chỉ bản thân.'],

  // TUẦN 26: Điều em cần biết
  [26, ['đỏ', 'Đèn', 'bật', 'xe', 'dừng', 'lại'], 'Đèn đỏ bật xe dừng lại', 'Cụm chỉ tín hiệu màu đỏ đứng đầu câu.'],
  [26, ['xanh', 'Đèn', 'sáng', 'xe', 'đi', 'tiếp'], 'Đèn xanh sáng xe đi tiếp', 'Cụm chỉ tín hiệu màu xanh đứng đầu câu.'],
  [26, ['lạc', 'Khi', 'bị', 'bé', 'bình', 'tĩnh'], 'Khi bị lạc bé bình tĩnh', 'Bắt đầu bằng tình huống rồi nêu cách xử lý đúng.'],
  [26, ['tay', 'Bé', 'nắm', 'mẹ', 'qua', 'đường'], 'Bé nắm tay mẹ qua đường', 'Bạn nhỏ đứng đầu câu rồi tới hành động an toàn khi sang đường.'],
  [26, ['mũ', 'Em', 'đội', 'bảo', 'hiểm', 'đúng'], 'Em đội mũ bảo hiểm đúng', 'Từ viết hoa chỉ bản thân đứng đầu, rồi tới việc bảo vệ đầu.'],
  [26, ['số', 'Bé', 'nhớ', 'điện', 'thoại', 'mẹ'], 'Bé nhớ số điện thoại mẹ', 'Bạn nhỏ đứng đầu câu rồi tới điều cần ghi nhớ phòng khi bị lạc.'],
  [26, ['vàng', 'Đèn', 'báo', 'xe', 'đi', 'chậm'], 'Đèn vàng báo xe đi chậm', 'Cụm chỉ màu đèn ở giữa đứng đầu câu.'],
  [26, ['đi', 'Em', 'trên', 'vỉa', 'hè', 'rộng'], 'Em đi trên vỉa hè rộng', 'Nêu hành động đi bộ an toàn bắt đầu bằng từ viết hoa.'],
  [26, ['an', 'Chú', 'công', 'giúp', 'bé', 'lạc'], 'Chú công an giúp bé lạc', 'Người giúp đỡ khi gặp sự cố đứng đầu câu.'],
  [26, ['lạ', 'Bé', 'không', 'theo', 'người', 'đâu'], 'Bé không theo người lạ đâu', 'Đặt bạn nhỏ lên đầu câu rồi tới lời nhắc an toàn.'],

  // TUẦN 27: Bài học từ cuộc sống
  [27, ['thả', 'Bồ', 'câu', 'lá', 'cứu', 'kiến'], 'Bồ câu thả lá cứu kiến', 'Tên chú chim tốt bụng đứng đầu câu.'],
  [27, ['hút', 'Rễ', 'cây', 'nước', 'nuôi', 'thân'], 'Rễ cây hút nước nuôi thân', 'Bộ phận dưới mặt đất của cây đứng đầu câu.'],
  [27, ['nhỏ', 'Kiến', 'nhanh', 'trí', 'cứu', 'bạn'], 'Kiến nhỏ nhanh trí cứu bạn', 'Tên nhân vật bé nhỏ dũng cảm đứng đầu câu.'],
  [27, ['lòng', 'Rễ', 'bám', 'chặt', 'dưới', 'đất'], 'Rễ bám chặt dưới lòng đất', 'Từ viết hoa chỉ bộ phận của cây đứng đầu câu.'],
  [27, ['lá', 'Chiếc', 'trôi', 'như', 'con', 'thuyền'], 'Chiếc lá trôi như con thuyền', 'Cụm chỉ vật chim thả xuống đứng đầu câu.'],
  [27, ['biết', 'Kiến', 'và', 'chim', 'yêu', 'nhau'], 'Kiến và chim biết yêu nhau', 'Hai người bạn trong truyện đứng đầu câu.'],
  [27, ['cây', 'Cành', 'lá', 'nhờ', 'rễ', 'tươi'], 'Cành lá tươi nhờ rễ cây', 'Đưa bộ phận phía trên cây lên đầu câu.'],
  [27, ['giữ', 'Rễ', 'cho', 'cây', 'đứng', 'vững'], 'Rễ giữ cho cây đứng vững', 'Bộ phận hút nước đứng đầu rồi nêu công dụng giữ cây.'],
  [27, ['sói', 'Con', 'hay', 'bắt', 'nạt', 'cừu'], 'Con sói hay bắt nạt cừu', 'Nhân vật phản diện trong truyện đứng đầu câu.'],
  [27, ['ơn', 'Chúng', 'em', 'biết', 'nhớ', 'bạn'], 'Chúng em biết nhớ ơn bạn', 'Bắt đầu bằng từ viết hoa chỉ các bạn nhỏ.'],

  // TUẦN 28: Bài học từ cuộc sống
  [28, ['chăn', 'Chú', 'bé', 'cừu', 'hối', 'hận'], 'Chú bé chăn cừu hối hận', 'Cụm chỉ nhân vật chính trong truyện đứng đầu câu.'],
  [28, ['vọng', 'Tiếng', 'từ', 'vách', 'núi', 'dội'], 'Tiếng vọng dội từ vách núi', 'Cụm từ viết hoa chỉ âm thanh dội lại đứng đầu câu.'],
  [28, ['nói', 'Em', 'luôn', 'thật', 'không', 'dối'], 'Em luôn nói thật không dối', 'Đưa từ chỉ bản thân lên đầu rồi nêu đức tính trung thực.'],
  [28, ['dàng', 'Lời', 'nói', 'dịu', 'làm', 'vui'], 'Lời nói dịu dàng làm vui', 'Cụm chỉ lời nói êm ái đứng đầu câu.'],
  [28, ['sói', 'Dân', 'làng', 'chạy', 'đuổi', 'dữ'], 'Dân làng chạy đuổi sói dữ', 'Cụm chỉ những người giúp đỡ trong truyện đứng đầu câu.'],
  [28, ['gặm', 'Đàn', 'cừu', 'cỏ', 'trên', 'đồi'], 'Đàn cừu gặm cỏ trên đồi', 'Cụm chỉ bầy vật nuôi đứng đầu câu.'],
  [28, ['lỗi', 'Bé', 'ngoan', 'biết', 'nhận', 'sai'], 'Bé ngoan biết nhận lỗi sai', 'Bắt đầu bằng cụm từ khen bạn nhỏ.'],
  [28, ['núi', 'Ngọn', 'vọng', 'lại', 'tiếng', 'cười'], 'Ngọn núi vọng lại tiếng cười', 'Cụm chỉ ngọn núi đứng đầu rồi tới hiện tượng vang âm.'],
  [28, ['thực', 'Tính', 'trung', 'thật', 'đáng', 'quý'], 'Tính trung thực thật đáng quý', 'Đặt tên đức tính tốt đẹp lên đầu câu.'],
  [28, ['hay', 'Bài', 'học', 'cuộc', 'sống', 'thật'], 'Bài học cuộc sống thật hay', 'Cụm từ chỉ điều rút ra từ câu chuyện đứng đầu câu.'],

  // TUẦN 29: Thiên nhiên kì thú
  [29, ['bay', 'Hải', 'âu', 'trên', 'biển', 'rộng'], 'Hải âu bay trên biển rộng', 'Tên loài chim biển đứng đầu câu.'],
  [29, ['vồng', 'Cầu', 'hiện', 'ra', 'sau', 'mưa'], 'Cầu vồng hiện ra sau mưa', 'Tên hiện tượng bảy sắc trên trời đứng đầu câu.'],
  [29, ['là', 'Hổ', 'chúa', 'tể', 'rừng', 'xanh'], 'Hổ là chúa tể rừng xanh', 'Tên loài thú lớn đứng đầu câu.'],
  [29, ['bảy', 'Cầu', 'vồng', 'có', 'sắc', 'màu'], 'Cầu vồng có bảy sắc màu', 'Đưa tên hiện tượng thiên nhiên lên đầu câu.'],
  [29, ['sải', 'Chim', 'hải', 'âu', 'cánh', 'dài'], 'Chim hải âu sải cánh dài', 'Cụm chỉ loài chim biển đứng đầu rồi tới động tác bay.'],
  [29, ['vằn', 'Bộ', 'lông', 'hổ', 'có', 'đen'], 'Bộ lông hổ có vằn đen', 'Cụm từ viết hoa chỉ lớp lông của hổ đứng đầu câu.'],
  [29, ['biển', 'Hải', 'âu', 'báo', 'bão', 'xa'], 'Hải âu báo bão biển xa', 'Tên loài chim đứng đầu, tiếp theo là vai trò báo thời tiết.'],
  [29, ['rực', 'Ánh', 'nắng', 'rỡ', 'sau', 'mưa'], 'Ánh nắng rực rỡ sau mưa', 'Cụm chỉ ánh sáng mặt trời đứng đầu câu.'],
  [29, ['bước', 'Chú', 'hổ', 'đi', 'thật', 'nhẹ'], 'Chú hổ bước đi thật nhẹ', 'Tên con vật đứng đầu rồi mô tả dáng đi.'],
  [29, ['kì', 'Thiên', 'nhiên', 'thật', 'thú', 'lắm'], 'Thiên nhiên thật kì thú lắm', 'Cụm từ chỉ thế giới tự nhiên đứng đầu câu.'],

  // TUẦN 30: Thiên nhiên kì thú
  [30, ['rừng', 'Khu', 'mở', 'hội', 'thi', 'tài'], 'Khu rừng mở hội thi tài', 'Nơi diễn ra cuộc thi đứng đầu câu.'],
  [30, ['dẻo', 'Cây', 'liễu', 'rất', 'mềm', 'dai'], 'Cây liễu rất mềm dẻo dai', 'Tên loài cây ven hồ đứng đầu câu.'],
  [30, ['xòe', 'Chim', 'công', 'đuôi', 'rực', 'rỡ'], 'Chim công xòe đuôi rực rỡ', 'Tên loài chim có bộ lông đẹp đứng đầu câu.'],
  [30, ['thổi', 'Cơn', 'gió', 'mạnh', 'qua', 'rừng'], 'Cơn gió mạnh thổi qua rừng', 'Hiện tượng thời tiết viết hoa đứng đầu câu.'],
  [30, ['hót', 'Họa', 'mi', 'vang', 'khắp', 'cành'], 'Họa mi hót vang khắp cành', 'Tên loài chim hát hay đứng đầu câu.'],
  [30, ['uốn', 'Cành', 'liễu', 'mềm', 'theo', 'gió'], 'Cành liễu uốn mềm theo gió', 'Bộ phận của cây liễu đứng đầu câu.'],
  [30, ['tài', 'Mỗi', 'bạn', 'có', 'năng', 'riêng'], 'Mỗi bạn có tài năng riêng', 'Từ viết hoa mở đầu câu nhận xét ý nghĩa.'],
  [30, ['đứng', 'Cây', 'liễu', 'vững', 'sau', 'bão'], 'Cây liễu đứng vững sau bão', 'Loài cây dẻo dai đứng đầu rồi nêu kết quả sau cơn bão.'],
  [30, ['vỗ', 'Muông', 'thú', 'tay', 'khen', 'ngợi'], 'Muông thú vỗ tay khen ngợi', 'Cụm chỉ các loài vật trong rừng đứng đầu câu.'],
  [30, ['yêu', 'Em', 'quý', 'cây', 'cối', 'xanh'], 'Em yêu quý cây cối xanh', 'Từ viết hoa chỉ bạn nhỏ đứng đầu câu.'],

  // TUẦN 31: Thế giới trong mắt em
  [31, ['vàng', 'Tia', 'nắng', 'nhảy', 'nhót', 'sớm'], 'Tia nắng vàng nhảy nhót sớm', 'Cụm chỉ luồng sáng ban mai đứng đầu câu.'],
  [31, ['mới', 'Một', 'ngày', 'đẹp', 'bắt', 'đầu'], 'Một ngày mới đẹp bắt đầu', 'Cụm chỉ buổi sáng khởi đầu đứng đầu câu.'],
  [31, ['hỏi', 'Bé', 'mẹ', 'nhiều', 'điều', 'lạ'], 'Bé hỏi mẹ nhiều điều lạ', 'Bạn nhỏ đứng đầu câu rồi tới việc đặt câu hỏi cho mẹ.'],
  [31, ['mơ', 'Trong', 'giấc', 'bé', 'thấy', 'mây'], 'Trong giấc mơ bé thấy mây', 'Cụm từ viết hoa chỉ khung cảnh lúc ngủ đứng đầu câu.'],
  [31, ['sương', 'Hạt', 'long', 'lanh', 'trên', 'lá'], 'Hạt sương long lanh trên lá', 'Cụm chỉ giọt nước sáng sớm đứng đầu câu.'],
  [31, ['trời', 'Mặt', 'mọc', 'đỏ', 'rực', 'sớm'], 'Mặt trời mọc đỏ rực sớm', 'Thiên thể chiếu sáng ban ngày đứng đầu câu.'],
  [31, ['mỉm', 'Mẹ', 'cười', 'giải', 'đáp', 'bé'], 'Mẹ mỉm cười giải đáp bé', 'Người mẹ hiền hậu đứng đầu câu.'],
  [31, ['nở', 'Nụ', 'hoa', 'hé', 'đón', 'nắng'], 'Nụ hoa hé nở đón nắng', 'Hình ảnh bông hoa buổi sớm đứng đầu câu.'],
  [31, ['sáng', 'Buổi', 'không', 'khí', 'trong', 'lành'], 'Buổi sáng không khí trong lành', 'Cụm chỉ thời gian đầu ngày đứng đầu câu.'],
  [31, ['rộng', 'Thế', 'giới', 'quanh', 'em', 'lớn'], 'Thế giới quanh em rộng lớn', 'Cụm từ chỉ không gian bao la đứng đầu câu.'],

  // TUẦN 32: Thế giới trong mắt em
  [32, ['bay', 'Đàn', 'cò', 'trắng', 'trên', 'đồng'], 'Đàn cò trắng bay trên đồng', 'Cụm chỉ loài chim lông trắng đứng đầu câu.'],
  [32, ['đỏ', 'Hoa', 'phượng', 'nở', 'rực', 'sân'], 'Hoa phượng nở đỏ rực sân', 'Tên loài hoa mùa hè đứng đầu câu.'],
  [32, ['kêu', 'Tiếng', 've', 'râm', 'ran', 'trưa'], 'Tiếng ve kêu râm ran trưa', 'Cụm từ chỉ âm thanh quen thuộc mùa hạ đứng đầu câu.'],
  [32, ['hè', 'Buổi', 'trưa', 'gió', 'thổi', 'nhẹ'], 'Buổi trưa hè gió thổi nhẹ', 'Cụm chỉ thời điểm giữa ngày mùa hạ đứng đầu câu.'],
  [32, ['lúa', 'Cánh', 'đồng', 'chín', 'vàng', 'ươm'], 'Cánh đồng lúa chín vàng ươm', 'Khung cảnh đồng quê đứng đầu câu.'],
  [32, ['cò', 'Cánh', 'chao', 'liệng', 'giữa', 'trời'], 'Cánh cò chao liệng giữa trời', 'Cụm từ viết hoa chỉ đôi cánh chim đứng đầu câu.'],
  [32, ['hè', 'Mùa', 'đến', 'sân', 'trường', 'đỏ'], 'Mùa hè đến sân trường đỏ', 'Cụm chỉ mùa trong năm đứng đầu câu.'],
  [32, ['rợp', 'Bóng', 'tre', 'mát', 'buổi', 'trưa'], 'Bóng tre rợp mát buổi trưa', 'Cụm chỉ khoảng râm dưới lũy tre đứng đầu câu.'],
  [32, ['phượng', 'Chùm', 'hoa', 'rực', 'như', 'lửa'], 'Chùm hoa phượng rực như lửa', 'Cụm chỉ chùm hoa đỏ đứng đầu câu.'],
  [32, ['quê', 'Em', 'yêu', 'cánh', 'đồng', 'hương'], 'Em yêu cánh đồng quê hương', 'Từ viết hoa chỉ bản thân đứng đầu câu.'],

  // TUẦN 33: Đất nước con người
  [33, ['minh', 'Cậu', 'bé', 'ấy', 'thông', 'rất'], 'Cậu bé ấy rất thông minh', 'Bắt đầu bằng cụm từ chỉ nhân vật chính trong truyện cổ.'],
  [33, ['cứu', 'Chú', 'lính', 'hỏa', 'dũng', 'cảm'], 'Chú lính cứu hỏa dũng cảm', 'Cụm chỉ người làm nghề chữa cháy đứng đầu câu.'],
  [33, ['bác', 'Em', 'ước', 'làm', 'sĩ', 'giỏi'], 'Em ước làm bác sĩ giỏi', 'Bắt đầu bằng từ chỉ bản thân rồi nêu ước mơ nghề nghiệp.'],
  [33, ['cháy', 'Xe', 'chữa', 'chạy', 'rất', 'nhanh'], 'Xe chữa cháy chạy rất nhanh', 'Tên phương tiện cứu hỏa đứng đầu câu.'],
  [33, ['câu', 'Cậu', 'bé', 'giải', 'đố', 'hay'], 'Cậu bé giải câu đố hay', 'Nhân vật thông minh đứng đầu rồi tới hành động giải đố.'],
  [33, ['làm', 'Lớn', 'lên', 'bạn', 'nghề', 'gì'], 'Lớn lên bạn làm nghề gì', 'Cụm từ chỉ tương lai viết hoa đứng đầu câu hỏi.'],
  [33, ['dập', 'Chú', 'lính', 'tắt', 'đám', 'cháy'], 'Chú lính dập tắt đám cháy', 'Người làm nhiệm vụ cứu hỏa đứng đầu câu.'],
  [33, ['tranh', 'Bạn', 'Lan', 'thích', 'vẽ', 'đẹp'], 'Bạn Lan thích vẽ tranh đẹp', 'Cụm tên bạn nhỏ đứng đầu câu.'],
  [33, ['quý', 'Em', 'mọi', 'nghề', 'có', 'ích'], 'Em quý mọi nghề có ích', 'Bắt đầu bằng từ chỉ bản thân rồi nêu thái độ trân trọng nghề nghiệp.'],
  [33, ['đẹp', 'Ước', 'mơ', 'của', 'bé', 'thật'], 'Ước mơ của bé thật đẹp', 'Cụm từ viết hoa chỉ mong muốn tương lai đứng đầu câu.'],

  // TUẦN 34: Đất nước con người + GDĐP Đà Nẵng
  [34, ['thang', 'Ruộng', 'bậc', 'Sa', 'Pa', 'đẹp'], 'Ruộng bậc thang Sa Pa đẹp', 'Cụm tên cảnh đẹp miền núi phía Bắc đứng đầu câu.'],
  [34, ['nhớ', 'Uống', 'nước', 'nguồn', 'ông', 'cha'], 'Uống nước nhớ nguồn ông cha', 'Bắt đầu bằng lời răn dạy quen thuộc về lòng biết ơn.'],
  [34, ['Mỹ', 'Biển', 'Khê', 'có', 'cát', 'trắng'], 'Biển Mỹ Khê có cát trắng', 'Tên bãi biển nổi tiếng của Đà Nẵng đứng đầu câu.'],
  [34, ['Hải', 'Thành', 'Điện', 'ở', 'Đà', 'Nẵng'], 'Thành Điện Hải ở Đà Nẵng', 'Tên di tích lịch sử địa phương đứng đầu câu.'],
  [34, ['Việt', 'Biển', 'Nam', 'rất', 'trong', 'xanh'], 'Biển Việt Nam rất trong xanh', 'Cụm chỉ vùng biển đất nước đứng đầu câu.'],
  [34, ['vàng', 'Lúa', 'Sa', 'Pa', 'chín', 'óng'], 'Lúa Sa Pa chín vàng óng', 'Tên cây trồng nổi tiếng ở vùng núi cao đứng đầu câu.'],
  [34, ['yêu', 'Em', 'quý', 'đất', 'nước', 'mình'], 'Em yêu quý đất nước mình', 'Từ viết hoa chỉ bạn nhỏ đứng đầu câu.'],
  [34, ['sạch', 'Du', 'khách', 'giữ', 'biển', 'đẹp'], 'Du khách giữ biển sạch đẹp', 'Cụm chỉ người đi tham quan đứng đầu câu.'],
  [34, ['ơn', 'Chúng', 'em', 'nhớ', 'cha', 'ông'], 'Chúng em nhớ ơn cha ông', 'Cụm chỉ các bạn học sinh đứng đầu câu.'],
  [34, ['đẹp', 'Đất', 'nước', 'Việt', 'Nam', 'tươi'], 'Đất nước Việt Nam tươi đẹp', 'Cụm từ chỉ Tổ quốc thân yêu đứng đầu câu.'],

  // TUẦN 35: Ôn tập cuối năm học
  [35, ['đọc', 'Em', 'đã', 'biết', 'trôi', 'chảy'], 'Em đã biết đọc trôi chảy', 'Từ chỉ bản thân đứng đầu rồi nêu kết quả học tập lớp 1.'],
  [35, ['cảm', 'Chúng', 'em', 'ơn', 'cô', 'giáo'], 'Chúng em cảm ơn cô giáo', 'Cụm chỉ học sinh đứng đầu rồi tới lời tri ân cô giáo.'],
  [35, ['học', 'Năm', 'lớp', 'một', 'thật', 'vui'], 'Năm học lớp một thật vui', 'Cụm chỉ quãng thời gian đã qua đứng đầu câu.'],
  [35, ['khen', 'Cô', 'giáo', 'cả', 'lớp', 'ngoan'], 'Cô giáo khen cả lớp ngoan', 'Cô giáo đứng đầu rồi tới lời động viên cuối năm.'],
  [35, ['viết', 'Bạn', 'Hà', 'chữ', 'rất', 'đẹp'], 'Bạn Hà viết chữ rất đẹp', 'Tên bạn nhỏ đứng đầu rồi nêu thành tích rèn chữ.'],
  [35, ['giữ', 'Em', 'sách', 'vở', 'thật', 'sạch'], 'Em giữ sách vở thật sạch', 'Từ chỉ bản thân đứng đầu rồi tới thói quen tốt.'],
  [35, ['hè', 'Kỳ', 'nghỉ', 'vui', 'sắp', 'tới'], 'Kỳ nghỉ hè vui sắp tới', 'Cụm chỉ thời gian nghỉ sau năm học đứng đầu câu.'],
  [35, ['biệt', 'Tạm', 'mái', 'trường', 'lớp', 'một'], 'Tạm biệt mái trường lớp một', 'Lời chào viết hoa đứng đầu câu.'],
  [35, ['lên', 'Em', 'sẵn', 'sàng', 'lớp', 'hai'], 'Em sẵn sàng lên lớp hai', 'Từ viết hoa chỉ bạn nhỏ đứng đầu câu.'],
  [35, ['chăm', 'Học', 'sinh', 'luôn', 'ngoan', 'giỏi'], 'Học sinh luôn chăm ngoan giỏi', 'Cụm từ viết hoa chỉ các bạn nhỏ đứng đầu câu.'],
];

export const TV14_WEEKLY_HK2: WeeklyArrangeSentenceItem[] = TV14_RAW.map(
  ([week, scrambledWords, correctSentence, hint], idx) => ({
    id: `as-hk2-w${week}-${(idx % 10) + 1}`,
    scrambledWords,
    correctSentence,
    prompt: 'Bé hãy xếp các thẻ từ dưới đây thành một câu hoàn chỉnh có nghĩa nhé:',
    hint,
    week,
    semester: 'hk2',
  })
);
