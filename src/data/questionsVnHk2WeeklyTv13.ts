/**
 * Ngân hàng câu hỏi chuẩn hóa theo từng tuần (Tuần 19–35) – Tiếng Việt lớp 1 Học kì II
 * Bộ sách: Kết nối tri thức với cuộc sống
 * Trò chơi: tv-13 (Điền từ vào câu – Mức độ Thông hiểu) – 17 tuần × 10 = 170 câu.
 */

import type { FillWordSentenceQuestion } from './questionsAll';

export interface WeeklyFillSentenceItem extends FillWordSentenceQuestion {
  week: number;
  semester: 'hk2';
}

function rotateOptions(opts: string[], idx: number): string[] {
  const rot = idx % opts.length;
  return [...opts.slice(rot), ...opts.slice(0, rot)];
}

const TV13_RAW: Array<[number, string, string, [string, string, string, string], string]> = [
  // TUẦN 19: Tôi và các bạn (Tôi là học sinh lớp 1, Đôi tai xấu xí, Bạn của gió)
  [19, 'Tôi rất vui khi trở thành học sinh ... một.', 'lớp', ['lớp', 'bàn', 'sân', 'mây'], 'Chọn từ chỉ tập thể học sinh cùng học một phòng.'],
  [19, 'Thỏ con có đôi tai dài rất ... yêu.', 'đáng', ['đáng', 'chua', 'nặng', 'khô'], 'Chọn từ ghép với "yêu" để khen ngợi thỏ con.'],
  [19, 'Nhờ có đôi tai ..., thỏ đã nghe thấy tiếng gọi giúp đỡ.', 'thính', ['thính', 'tròn', 'ngọt', 'đỏ'], 'Chọn từ chỉ khả năng nghe rất rõ.'],
  [19, 'Chị ... thổi mát rượi khắp cánh đồng xanh.', 'gió', ['gió', 'bút', 'bàn', 'sách'], 'Chọn từ chỉ hiện tượng tự nhiên có thể thổi mát.'],
  [19, 'Chiếc máy bay dân sự chở hành ... đi khắp mọi miền.', 'khách', ['khách', 'cây', 'mây', 'cỏ'], 'Chọn từ ghép với "hành" chỉ người đi trên chuyến bay.'],
  [19, 'Chiếc chong chóng quay tít khi có làn gió ... qua.', 'thổi', ['thổi', 'ngủ', 'ăn', 'đọc'], 'Chọn từ chỉ hoạt động của gió làm chong chóng quay.'],
  [19, 'Hôm nay em mặc đồng phục gọn gàng đến ... học.', 'trường', ['trường', 'vườn', 'chợ', 'biển'], 'Chọn nơi học sinh lớp 1 đến học hằng ngày.'],
  [19, 'Các bạn nhỏ cười nói ... vẻ trong ngày đầu tuần.', 'vui', ['vui', 'buồn', 'lạnh', 'tối'], 'Chọn từ ghép với "vẻ" chỉ tâm trạng hào hứng.'],
  [19, 'Trên bầu trời cao, chiếc máy ... lượn giữa làn mây trắng.', 'bay', ['bay', 'bơi', 'chạy', 'bò'], 'Chọn từ ghép với "máy" chỉ phương tiện trên không.'],
  [19, 'Bạn bè trong lớp luôn ... kết và giúp đỡ nhau.', 'đoàn', ['đoàn', 'rời', 'quên', 'ngủ'], 'Chọn từ ghép với "kết" chỉ sự gắn bó giữa các bạn.'],

  // TUẦN 20: Tôi và các bạn (Giải thưởng tình bạn, Sinh nhật của voi con, Ôn tập)
  [20, 'Hôm nay là ngày sinh ... vui vẻ của bạn voi con.', 'nhật', ['nhật', 'học', 'lễ', 'hội'], 'Chọn từ ghép với "sinh" chỉ ngày kỷ niệm ra đời.'],
  [20, 'Các bạn mang hoa và bánh đến ... mừng voi con.', 'chúc', ['chúc', 'trốn', 'quên', 'ngủ'], 'Chọn từ ghép với "mừng" khi chia vui cùng bạn.'],
  [20, 'Tình bạn đẹp xứng đáng nhận được phần ... quý giá.', 'thưởng', ['thưởng', 'mưa', 'gió', 'đất'], 'Chọn từ ghép với "phần" chỉ món quà khen ngợi.'],
  [20, 'Khi bạn bị vấp ngã, em chạy lại ... bạn đứng dậy.', 'đỡ', ['đỡ', 'đẩy', 'trêu', 'bỏ'], 'Chọn từ chỉ hành động giúp người bị ngã đứng lên.'],
  [20, 'Các bạn cùng nhau hát vang bài ... mừng sinh nhật.', 'ca', ['ca', 'vở', 'bàn', 'cửa'], 'Chọn từ ghép với "bài" chỉ bản nhạc để hát.'],
  [20, 'Voi con cảm động nói lời ... ơn các bạn thân thiết.', 'cảm', ['cảm', 'xin', 'trách', 'quên'], 'Chọn từ ghép với "ơn" để bày tỏ lòng biết ơn trước tấm lòng của bạn.'],
  [20, 'Chúng em chia ... đồ chơi cùng nhau trong giờ chơi.', 'sẻ', ['sẻ', 'cất', 'giấu', 'vứt'], 'Chọn từ ghép với "chia" chỉ việc cùng dùng chung.'],
  [20, 'Voi con thổi tắt ngọn ... lung linh trên chiếc bánh.', 'nến', ['nến', 'lá', 'đá', 'mây'], 'Chọn vật được thắp sáng trên bánh sinh nhật.'],
  [20, 'Tình bạn thêm gắn bó khi chúng ta biết quan ... nhau.', 'tâm', ['tâm', 'mắt', 'tay', 'chân'], 'Chọn từ ghép với "quan" chỉ sự chăm lo, để ý đến bạn.'],
  [20, 'Bạn thân là người luôn ở bên ... viên ta lúc khó khăn.', 'động', ['động', 'tránh', 'ngủ', 'tắt'], 'Chọn từ ghép với "viên" chỉ lời khích lệ bạn cố gắng.'],

  // TUẦN 21: Mái ấm gia đình (Nụ hôn trên bàn tay, Làm anh, Cả nhà đi chơi núi + GDĐP Đà Nẵng)
  [21, 'Mẹ đặt một nụ ... ấm áp vào lòng bàn tay của bé.', 'hôn', ['hôn', 'hoa', 'cười', 'nhìn'], 'Chọn từ ghép với "nụ" chỉ cử chỉ âu yếm của mẹ.'],
  [21, 'Làm ... thật khó nhưng mà thật vui khi yêu thương em bé.', 'anh', ['anh', 'bạn', 'cô', 'bác'], 'Chọn từ chỉ người con trai lớn hơn em trong nhà.'],
  [21, 'Cuối tuần, cả nhà em rủ nhau đi ... núi hít thở không khí.', 'chơi', ['chơi', 'ngủ', 'viết', 'học'], 'Chọn từ phù hợp chỉ chuyến dã ngoại của cả gia đình.'],
  [21, 'Khi em bé khóc, người anh biết dỗ ... em thật nhẹ nhàng.', 'dành', ['dành', 'mắng', 'trêu', 'chạy'], 'Chọn từ ghép với "dỗ" chỉ cách an ủi em nhỏ.'],
  [21, 'Bà Nà là ngọn ... nổi tiếng và mát mẻ của Đà Nẵng.', 'núi', ['núi', 'ao', 'sông', 'ruộng'], 'Chọn từ chỉ địa hình nhô cao có khí hậu mát mẻ.'],
  [21, 'Có bánh ngon, anh luôn ... phần to hơn cho em nhỏ.', 'nhường', ['nhường', 'giữ', 'giấu', 'cất'], 'Chọn từ chỉ hành động tốt bụng dành phần hơn cho em.'],
  [21, 'Trên đỉnh núi Sơn Trà, gió biển thổi lên thật ... lành.', 'mát', ['mát', 'nóng', 'cay', 'mặn'], 'Chọn từ chỉ cảm giác dễ chịu của không khí trên núi.'],
  [21, 'Gia đình là mái ... ngập tràn tiếng cười và tình thương.', 'ấm', ['ấm', 'lạnh', 'khô', 'cứng'], 'Chọn từ ghép với "mái" chỉ nơi sum vầy đầy yêu thương của gia đình.'],
  [21, 'Khi đi leo núi cùng bố mẹ, bé mang theo chai ... lọc.', 'nước', ['nước', 'cát', 'đá', 'phấn'], 'Chọn thứ cần mang theo để uống khi khát.'],
  [21, 'Ngũ Hành Sơn có những hang ... kỳ thú và bậc đá cổ kính.', 'động', ['động', 'cửa', 'nhà', 'sân'], 'Chọn từ ghép với "hang" chỉ khoảng rỗng trong lòng núi đá.'],

  // TUẦN 22: Mái ấm gia đình (Quạt cho bà ngủ, Bữa cơm gia đình, Ngôi nhà, Ôn tập)
  [22, 'Bé ngồi bên giường phe phẩy chiếc ... cho bà ngủ ngon.', 'quạt', ['quạt', 'bút', 'cặp', 'thước'], 'Chọn đồ vật cầm tay tạo gió mát.'],
  [22, 'Cả nhà quây quần bên mâm ... tối thật ấm cúng.', 'cơm', ['cơm', 'hoa', 'cỏ', 'đá'], 'Chọn từ chỉ món ăn chính hằng ngày của gia đình Việt.'],
  [22, 'Ngôi ... thân yêu của em có hàng xoan trước ngõ.', 'nhà', ['nhà', 'bàn', 'ghế', 'cầu'], 'Chọn từ chỉ nơi gia đình sinh sống.'],
  [22, 'Bàn tay nhỏ nhắn của bé giúp mẹ ... rau trước bữa ăn.', 'nhặt', ['nhặt', 'vẽ', 'hát', 'bơi'], 'Chọn từ chỉ việc làm sạch rau trước khi nấu.'],
  [22, 'Chú chích chòe ngoài vườn cũng im ắng để ... ngủ say.', 'bà', ['bà', 'cây', 'hoa', 'lá'], 'Chọn người thân lớn tuổi đang nằm nghỉ trong bài thơ.'],
  [22, 'Trước khi ăn, bé lễ phép ... ông bà và bố mẹ.', 'mời', ['mời', 'gọi', 'hỏi', 'trêu'], 'Chọn từ chỉ lời lễ phép đầu bữa cơm.'],
  [22, 'Em yêu tiếng chim ... lảnh lót trên mái rạ ngôi nhà.', 'hót', ['hót', 'sủa', 'gáy', 'rống'], 'Chọn từ chỉ âm thanh của loài chim.'],
  [22, 'Ăn cơm xong, bé giúp mẹ thu dọn ... đũa thật gọn.', 'bát', ['bát', 'vở', 'sách', 'giày'], 'Chọn đồ dùng ăn cơm thường đi cặp với đũa.'],
  [22, 'Mùi thơm từ nồi canh mẹ ... lan tỏa khắp gian bếp.', 'nấu', ['nấu', 'vẽ', 'gấp', 'đọc'], 'Chọn hoạt động chế biến món ăn trong bếp.'],
  [22, 'Cả gia đình luôn yêu thương và chăm ... lẫn nhau.', 'sóc', ['sóc', 'tránh', 'quên', 'bỏ'], 'Chọn từ ghép với "chăm" chỉ sự nâng niu, lo lắng cho nhau.'],

  // TUẦN 23: Mái trường mến yêu (Tôi đi học, Đi học, Hoa yêu thương)
  [23, 'Hương rừng thơm đồi vắng, nước ... trong thầm thì.', 'suối', ['suối', 'đèn', 'bàn', 'vở'], 'Chọn dòng nước nhỏ chảy róc rách ở miền núi.'],
  [23, 'Hôm qua em tới ..., mẹ dắt tay từng bước.', 'trường', ['trường', 'chợ', 'rừng', 'biển'], 'Chọn nơi học tập thân quen của học sinh.'],
  [23, 'Những bông ... yêu thương nở rộ quanh lớp học nhỏ.', 'hoa', ['hoa', 'đá', 'cát', 'mây'], 'Chọn từ chỉ phần rực rỡ, thơm ngát của cây.'],
  [23, 'Cọ xòe ô che ... giúp em râm mát đường đi học.', 'nắng', ['nắng', 'đêm', 'sao', 'trăng'], 'Chọn hiện tượng thời tiết gay gắt cần tán lá che mát.'],
  [23, 'Trường của em be bé nằm lặng giữa ... cây xanh.', 'rừng', ['rừng', 'biển', 'phố', 'sông'], 'Chọn nơi có rất nhiều cây cối bao quanh ngôi trường miền núi.'],
  [23, 'Cô giáo em tre trẻ, dạy em ... rất hay.', 'hát', ['hát', 'ngủ', 'bay', 'bơi'], 'Chọn hoạt động nghệ thuật cô giáo dạy trong bài thơ.'],
  [23, 'Con đường đến trường ngập tràn tiếng ... nói của học sinh.', 'cười', ['cười', 'khóc', 'ngủ', 'ho'], 'Chọn từ đi cùng "nói" diễn tả niềm vui.'],
  [23, 'Em nâng niu giữ gìn từng trang ... mới thật sạch đẹp.', 'sách', ['sách', 'đá', 'gạch', 'cát'], 'Chọn đồ dùng học tập có nhiều trang chữ để đọc.'],
  [23, 'Cô giáo luôn dịu dàng ... bảo chúng em từng nét chữ.', 'chỉ', ['chỉ', 'quên', 'ngủ', 'trốn'], 'Chọn từ ghép với "bảo" nghĩa là hướng dẫn tận tình.'],
  [23, 'Mỗi sáng đến lớp, em đều khoanh tay ... cô giáo.', 'chào', ['chào', 'hỏi', 'chạy', 'nhảy'], 'Chọn hành động lễ phép khi gặp thầy cô.'],

  // TUẦN 24: Mái trường mến yêu (Cây bàng và lớp học, Bác trống trường, Giờ ra chơi, Ôn tập)
  [24, 'Cây ... đứng bên cửa sổ xòe tán lá rộng che mát lớp học.', 'bàng', ['bàng', 'lúa', 'rau', 'ớt'], 'Chọn loài cây bóng mát quen thuộc ở sân trường.'],
  [24, 'Bác ... trường kêu tùng tùng báo hiệu giờ vào lớp.', 'trống', ['trống', 'bàn', 'ghế', 'bảng'], 'Chọn đồ vật đặt ở sân trường phát ra tiếng "tùng tùng".'],
  [24, 'Đến giờ ra ..., sân trường rộn ràng như ngày hội.', 'chơi', ['chơi', 'ngủ', 'ăn', 'tắm'], 'Chọn từ ghép với "ra" chỉ khoảng thời gian giải lao giữa các tiết.'],
  [24, 'Dưới tán cây xanh, các bạn nữ cùng nhau ... dây.', 'nhảy', ['nhảy', 'bơi', 'bay', 'lặn'], 'Chọn hoạt động thể thao quen thuộc với sợi dây.'],
  [24, 'Mùa hè, tán lá cây bàng chuyển màu xanh ... mát mắt.', 'biếc', ['biếc', 'trắng', 'đen', 'hồng'], 'Chọn từ chỉ sắc xanh đậm tươi tắn của tán lá.'],
  [24, 'Các bạn nam thi nhau đá ... rất khéo léo ngoài sân.', 'cầu', ['cầu', 'vở', 'bút', 'phấn'], 'Chọn vật nhỏ có lông vũ dùng để tâng bằng chân.'],
  [24, 'Mùa hè nghỉ học, bác trống trường nằm ... yên lặng.', 'nghỉ', ['nghỉ', 'học', 'bay', 'bơi'], 'Chọn từ chỉ trạng thái thư giãn, không phải làm việc trong mùa hè.'],
  [24, 'Nghe tiếng trống vào lớp, chúng em nhanh chân ... hàng.', 'xếp', ['xếp', 'vẽ', 'cắt', 'đọc'], 'Chọn hoạt động đứng thẳng nối tiếp nhau trước khi vào phòng.'],
  [24, 'Giờ ra chơi giúp chúng em thêm khỏe ... và gắn bó.', 'mạnh', ['mạnh', 'mệt', 'buồn', 'chậm'], 'Chọn từ ghép với "khỏe" chỉ sức khỏe tốt.'],
  [24, 'Chúng em không bẻ ... cây và luôn giữ sân trường sạch đẹp.', 'cành', ['cành', 'mây', 'gió', 'nắng'], 'Chọn bộ phận của cây cần được bảo vệ, không bẻ gãy.'],

  // TUẦN 25: Điều em cần biết (Rửa tay trước khi ăn, Lời chào, Khi mẹ vắng nhà)
  [25, 'Trước khi ăn cơm, bé cần ... tay sạch sẽ bằng xà phòng.', 'rửa', ['rửa', 'vẽ', 'gấp', 'bọc'], 'Chọn hành động làm sạch bàn tay với nước và xà phòng.'],
  [25, 'Đi đến đâu, lời ... cũng mở ra niềm vui và sự thân thiện.', 'chào', ['chào', 'trách', 'quên', 'ngủ'], 'Chọn từ chỉ câu nói lễ phép khi gặp mọi người.'],
  [25, 'Khi mẹ ... nhà, bé ở trong phòng khóa cửa cẩn thận.', 'vắng', ['vắng', 'ngủ', 'ăn', 'học'], 'Chọn từ chỉ lúc mẹ đi ra ngoài chưa về.'],
  [25, 'Ở nhà một mình, bé tuyệt đối không mở ... cho người lạ.', 'cửa', ['cửa', 'sách', 'vở', 'cặp'], 'Chọn lối ra vào ngôi nhà cần giữ kín khi gặp người lạ.'],
  [25, 'Rửa tay đúng cách giúp đánh bay vi ... gây bệnh.', 'khuẩn', ['khuẩn', 'hoa', 'mây', 'gió'], 'Chọn từ ghép với "vi" chỉ sinh vật siêu nhỏ có hại cho sức khỏe.'],
  [25, 'Bé nhớ chà kỹ cả lòng bàn tay và các ... tay.', 'ngón', ['ngón', 'mái', 'cánh', 'rễ'], 'Chọn bộ phận thon dài trên bàn tay.'],
  [25, 'Gặp thầy cô ở hành lang, em lễ ... cúi đầu chào hỏi.', 'phép', ['phép', 'nóng', 'lạnh', 'chậm'], 'Chọn từ ghép với "lễ" chỉ thái độ ngoan ngoãn, kính trọng.'],
  [25, 'Khi ở nhà một mình, bé không nghịch ổ ... để giữ an toàn.', 'điện', ['điện', 'gối', 'chăn', 'khăn'], 'Chọn nguồn năng lượng nguy hiểm không được chạm tay vào.'],
  [25, 'Sau khi xoa xà phòng, bé tráng tay thật ... dưới vòi nước.', 'sạch', ['sạch', 'bẩn', 'khô', 'tối'], 'Chọn trạng thái bàn tay không còn bọt và bụi bẩn.'],
  [25, 'Lời chào ngọt ngào giống như bông ... thơm ngát.', 'hoa', ['hoa', 'đá', 'cát', 'đất'], 'Chọn hình ảnh thiên nhiên tươi đẹp được ví với lời chào.'],

  // TUẦN 26: Điều em cần biết (Nếu không may bị lạc, Đèn giao thông, Ôn tập)
  [26, 'Nếu không may bị ..., bé hãy bình tĩnh đứng yên một chỗ.', 'lạc', ['lạc', 'ngủ', 'bay', 'bơi'], 'Chọn từ chỉ việc đi tách khỏi bố mẹ ở nơi đông người.'],
  [26, 'Thấy đèn giao thông bật màu ..., mọi người phải dừng lại.', 'đỏ', ['đỏ', 'xanh', 'trắng', 'tím'], 'Chọn màu đèn tín hiệu ra hiệu dừng xe.'],
  [26, 'Khi đèn chuyển sang màu ..., xe cộ được phép đi tiếp.', 'xanh', ['xanh', 'đỏ', 'đen', 'nâu'], 'Chọn màu đèn tín hiệu cho phép di chuyển.'],
  [26, 'Bé cần học thuộc số điện ... của bố mẹ phòng khi cần thiết.', 'thoại', ['thoại', 'nhà', 'cầu', 'xe'], 'Chọn từ ghép với "điện" để liên lạc với người thân.'],
  [26, 'Nếu bị lạc, bé có thể nhờ chú công ... hoặc bác bảo vệ giúp đỡ.', 'an', ['an', 'cá', 'chim', 'hoa'], 'Chọn từ ghép với "công" chỉ người mặc sắc phục giữ gìn trật tự.'],
  [26, 'Đèn tín hiệu màu ... báo hiệu mọi người cần đi chậm lại.', 'vàng', ['vàng', 'tím', 'hồng', 'nâu'], 'Chọn màu đèn ở giữa trên cột đèn giao thông.'],
  [26, 'Khi đi qua đường, bé nắm chặt tay người lớn và đi đúng ... kẻ.', 'vạch', ['vạch', 'cây', 'mây', 'lá'], 'Chọn những đường sơn trắng dành cho người đi bộ.'],
  [26, 'Bé tuyệt đối không đi ... người lạ khi họ cho bánh kẹo.', 'theo', ['theo', 'học', 'đọc', 'vẽ'], 'Chọn từ chỉ hành động bước đi cùng ai đó.'],
  [26, 'Khi ngồi trên xe máy, bé luôn đội ... bảo hiểm cài quai chắc chắn.', 'mũ', ['mũ', 'giày', 'khăn', 'vở'], 'Chọn đồ vật bảo vệ đầu khi tham gia giao thông.'],
  [26, 'Tuân thủ luật giao thông giúp mọi người đi lại thật an ... .', 'toàn', ['toàn', 'chậm', 'buồn', 'tối'], 'Chọn từ ghép với "an" nghĩa là không gặp nguy hiểm.'],

  // TUẦN 27: Bài học từ cuộc sống (Kiến và chim bồ câu, Câu chuyện của rễ, Câu hỏi của sói)
  [27, 'Chim bồ câu thả chiếc ... xuống dòng nước cứu chú kiến nhỏ.', 'lá', ['lá', 'đá', 'ghế', 'bút'], 'Chọn vật nhẹ nổi trên mặt nước mà chim thả xuống.'],
  [27, 'Nhờ có bộ ... cắm sâu xuống đất, cây mới hút được nước nuôi thân.', 'rễ', ['rễ', 'cánh', 'vỏ', 'hoa'], 'Chọn bộ phận nằm dưới mặt đất của cây xanh.'],
  [27, 'Chú kiến nhỏ đã dũng cảm cắn vào chân bác thợ ... để cứu bạn.', 'săn', ['săn', 'mộc', 'may', 'rèn'], 'Chọn từ ghép với "thợ" chỉ người cầm súng bắn chim trong truyện.'],
  [27, 'Rễ cây âm thầm làm việc dưới lòng ... mà không khoe khoang.', 'đất', ['đất', 'mây', 'trời', 'gió'], 'Chọn nơi bộ rễ bám chặt và sinh trưởng.'],
  [27, 'Con sói gian ác luôn tìm cớ bắt ... những loài vật hiền lành.', 'nạt', ['nạt', 'tay', 'chim', 'cá'], 'Chọn từ ghép với "bắt" nghĩa là ức hiếp kẻ yếu hơn.'],
  [27, 'Chim bồ câu và chú kiến biết yêu thương, giúp ... nhau khi hoạn nạn.', 'đỡ', ['đỡ', 'tránh', 'quên', 'bỏ'], 'Chọn từ ghép với "giúp" chỉ việc cứu bạn lúc khó khăn.'],
  [27, 'Mỗi bộ phận của cái cây đều có ích và gắn ... với nhau.', 'bó', ['bó', 'rời', 'tách', 'xa'], 'Chọn từ ghép với "gắn" chỉ sự liên kết khăng khít.'],
  [27, 'Kiến nhỏ leo lên chiếc lá như ngồi trên một con ... xinh xắn.', 'thuyền', ['thuyền', 'xe', 'bàn', 'tủ'], 'Chọn phương tiện nổi trên nước được ví với chiếc lá.'],
  [27, 'Khi nhận được ơn cứu giúp, ta cần biết ghi ... và đền đáp.', 'nhớ', ['nhớ', 'quên', 'tắt', 'bỏ'], 'Chọn từ ghép với "ghi" chỉ lòng biết ơn lâu bền.'],
  [27, 'Nhờ bình tĩnh và thông minh, chú cừu nhỏ đã ... ra mưu của sói.', 'nhận', ['nhận', 'ngủ', 'bay', 'bơi'], 'Chọn từ ghép với "ra" nghĩa là phát hiện, hiểu rõ.'],

  // TUẦN 28: Bài học từ cuộc sống (Chú bé chăn cừu, Tiếng vọng của núi, Ôn tập)
  [28, 'Chú bé chăn ... đã nói dối nhiều lần khiến dân làng mất lòng tin.', 'cừu', ['cừu', 'cá', 'ong', 'chim'], 'Chọn loài vật có bộ lông trắng dày được chăn thả trên đồi.'],
  [28, 'Khi sói đến thật, chú bé kêu cứu nhưng không ai ... lời nữa.', 'tin', ['tin', 'ăn', 'vẽ', 'đọc'], 'Chọn từ chỉ việc công nhận lời nói của người khác là đúng sự thật.'],
  [28, 'Tiếng ... của ngọn núi nhắc lại đúng những lời ta vừa nói.', 'vọng', ['vọng', 'mưa', 'gió', 'nắng'], 'Chọn từ chỉ âm thanh dội ngược trở lại từ vách núi.'],
  [28, 'Bé gửi đi lời nói dịu ... thì sẽ nhận lại lời đáp yêu thương.', 'dàng', ['dàng', 'cay', 'mặn', 'đắng'], 'Chọn từ ghép với "dịu" chỉ giọng nói nhẹ nhàng, êm ái.'],
  [28, 'Tính trung ... là đức tính quý báu mà học sinh nào cũng cần có.', 'thực', ['thực', 'chậm', 'nóng', 'lạnh'], 'Chọn từ ghép với "trung" nghĩa là luôn nói thật, không nói dối.'],
  [28, 'Nói ... là thói quen xấu khiến bạn bè và mọi người buồn lòng.', 'dối', ['dối', 'hay', 'to', 'nhỏ'], 'Chọn từ ghép với "nói" chỉ việc kể sai sự thật.'],
  [28, 'Khi biết mình mắc lỗi, bé hãy dũng cảm ... lỗi và sửa sai.', 'nhận', ['nhận', 'giấu', 'trốn', 'quên'], 'Chọn từ ghép với "lỗi" chỉ sự thật thà trước khuyết điểm.'],
  [28, 'Cậu bé hét lớn vào vách ... và nghe thấy tiếng dội lại rất rõ.', 'núi', ['núi', 'vở', 'bàn', 'cặp'], 'Chọn địa hình cao lớn tạo ra hiện tượng âm thanh dội lại.'],
  [28, 'Nếu ta đối xử tử tế với mọi người, ta sẽ nhận lại tình ... thương.', 'yêu', ['yêu', 'giận', 'sợ', 'buồn'], 'Chọn từ ghép với "thương" chỉ tình cảm tốt đẹp.'],
  [28, 'Các câu chuyện dân gian luôn gửi gắm nhiều bài ... sâu sắc.', 'học', ['học', 'hát', 'vẽ', 'bơi'], 'Chọn từ ghép với "bài" chỉ điều hay rút ra cho cuộc sống.'],

  // TUẦN 29: Thiên nhiên kì thú (Loài chim của biển cả, Bảy sắc cầu vồng, Chúa tể rừng xanh)
  [29, 'Hải âu là loài ... sải cánh bay lượn trên mặt biển bao la.', 'chim', ['chim', 'cá', 'tôm', 'cua'], 'Chọn từ chỉ nhóm động vật có cánh biết bay.'],
  [29, 'Sau cơn mưa rào, chiếc cầu ... bảy sắc hiện ra rực rỡ.', 'vồng', ['vồng', 'đá', 'gỗ', 'tre'], 'Chọn từ ghép với "cầu" chỉ dải màu cong trên bầu trời.'],
  [29, 'Con hổ khỏe mạnh được gọi là chúa ... của rừng xanh.', 'tể', ['tể', 'nhỏ', 'bạn', 'cô'], 'Chọn từ ghép với "chúa" chỉ vị trí đứng đầu khu rừng.'],
  [29, 'Chim hải âu giúp các bác ngư dân báo ... thời tiết trên biển.', 'trước', ['trước', 'sau', 'ngủ', 'chậm'], 'Chọn từ ghép với "báo" chỉ việc cho biết sớm điều sắp xảy ra.'],
  [29, 'Cầu vồng có đủ ... sắc màu nối liền nhau rất lung linh.', 'bảy', ['bảy', 'hai', 'ba', 'một'], 'Chọn số lượng màu sắc nổi tiếng của cầu vồng.'],
  [29, 'Bộ lông của hổ có những vằn đen ... bật trên nền vàng cam.', 'nổi', ['nổi', 'chìm', 'tắt', 'ngủ'], 'Chọn từ ghép với "bật" nghĩa là rất dễ nhìn thấy.'],
  [29, 'Đôi cánh dài và khỏe giúp hải âu ... vững giữa sóng gió đại dương.', 'bay', ['bay', 'bò', 'trèo', 'đào'], 'Chọn hoạt động di chuyển trên bầu trời của loài chim.'],
  [29, 'Khi trời vừa tạnh mưa và có ánh ..., cầu vồng thường xuất hiện.', 'nắng', ['nắng', 'đêm', 'mù', 'bão'], 'Chọn ánh sáng mặt trời cần thiết để tạo ra dải màu trên trời.'],
  [29, 'Hổ là loài thú hoang ... quý hiếm cần được bảo vệ trong tự nhiên.', 'dã', ['dã', 'nhà', 'nuôi', 'nhỏ'], 'Chọn từ ghép với "hoang" chỉ động vật sống ngoài rừng tự nhiên.'],
  [29, 'Thiên nhiên quanh ta thật phong ... và ẩn chứa bao điều kì diệu.', 'phú', ['phú', 'nghèo', 'ít', 'khô'], 'Chọn từ ghép với "phong" nghĩa là rất đa dạng, nhiều vẻ đẹp.'],

  // TUẦN 30: Thiên nhiên kì thú (Cuộc thi tài năng rừng xanh, Cây liễu dẻo dai, Ôn tập)
  [30, 'Khu rừng mở cuộc ... tài năng để các loài vật cùng trổ tài.', 'thi', ['thi', 'ngủ', 'ăn', 'tắm'], 'Chọn từ ghép với "cuộc" chỉ sân chơi tranh tài.'],
  [30, 'Cây ... có những cành mềm mại rủ xuống mặt hồ rất duyên dáng.', 'liễu', ['liễu', 'đá', 'gạch', 'sắt'], 'Chọn loài cây thân mềm nổi tiếng với sự dẻo dai.'],
  [30, 'Nhờ thân cành ... dai, cây liễu đứng vững qua cơn bão lớn.', 'dẻo', ['dẻo', 'giòn', 'khô', 'cứng'], 'Chọn từ ghép với "dai" chỉ sự mềm mại mà không gãy.'],
  [30, 'Chú công xòe chiếc ... rực rỡ sắc màu tham gia biểu diễn.', 'đuôi', ['đuôi', 'rễ', 'mái', 'bàn'], 'Chọn bộ phận tuyệt đẹp phía sau mình con công.'],
  [30, 'Gió bão thổi mạnh làm cây cao cứng gãy nhưng cây liễu vẫn ... mình.', 'uốn', ['uốn', 'vỡ', 'gãy', 'rụng'], 'Chọn từ chỉ động tác cong mềm theo chiều gió.'],
  [30, 'Chú chim họa mi mang đến cuộc thi giọng ... trong vắt.', 'hót', ['hót', 'sủa', 'kêu', 'rống'], 'Chọn tài năng âm thanh tuyệt vời của loài chim.'],
  [30, 'Mỗi loài vật trong rừng đều có một tài ... riêng đáng quý.', 'năng', ['năng', 'màu', 'cánh', 'lá'], 'Chọn từ ghép với "tài" chỉ sở trường đặc biệt của mỗi loài.'],
  [30, 'Khi cơn giông đi qua, cành liễu lại vươn lên đón ánh ... mới.', 'nắng', ['nắng', 'tối', 'mù', 'đêm'], 'Chọn ánh sáng ấm áp tỏa xuống sau cơn bão.'],
  [30, 'Các loài động vật hoang dã sống hòa hợp trong cánh ... xanh.', 'rừng', ['rừng', 'nhà', 'phố', 'lớp'], 'Chọn môi trường thiên nhiên rộng lớn nhiều cây cổ thụ.'],
  [30, 'Chúng em yêu quý và biết giữ gìn bảo ... thiên nhiên tươi đẹp.', 'vệ', ['vệ', 'phá', 'hái', 'bẻ'], 'Chọn từ ghép với "bảo" chỉ hành động chăm sóc, gìn giữ.'],

  // TUẦN 31: Thế giới trong mắt em (Tia nắng đi đâu, Trong giấc mơ buổi sáng, Ngày mới bắt đầu, Hỏi mẹ)
  [31, 'Sáng sớm, những ... nắng vàng nhảy nhót qua khung cửa sổ.', 'tia', ['tia', 'viên', 'tờ', 'quyển'], 'Chọn từ chỉ luồng ánh sáng mảnh chiếu từ mặt trời.'],
  [31, 'Trong giấc ... buổi sáng, bé thấy mình bay lên cùng đám mây hồng.', 'mơ', ['mơ', 'ăn', 'học', 'viết'], 'Chọn từ ghép với "giấc" chỉ hình ảnh hiện ra khi ngủ.'],
  [31, 'Khi mặt trời ló rạng, một ... mới tươi đẹp lại bắt đầu.', 'ngày', ['ngày', 'đêm', 'tối', 'mưa'], 'Chọn khoảng thời gian từ sáng đến chiều.'],
  [31, 'Bé hay tò mò ... mẹ biết bao điều thú vị về thế giới quanh mình.', 'hỏi', ['hỏi', 'trốn', 'quên', 'ngủ'], 'Chọn hành động đặt câu thắc mắc để tìm hiểu.'],
  [31, 'Tia nắng ấm áp gọi những nụ hoa trong vườn ... nở rực rỡ.', 'hé', ['hé', 'tắt', 'ngủ', 'đóng'], 'Chọn từ ghép với "nở" chỉ bông hoa bắt đầu mở cánh.'],
  [31, 'Buổi sáng tinh ..., không khí trong lành và mát dịu vô cùng.', 'mơ', ['mơ', 'tối', 'nóng', 'khô'], 'Chọn từ ghép với "tinh" chỉ thời điểm sáng rất sớm.'],
  [31, 'Trên lá cỏ xanh vẫn còn đọng lại những hạt ... sớm long lanh.', 'sương', ['sương', 'cát', 'đá', 'gạo'], 'Chọn những giọt nước nhỏ li ti đọng trên lá mỗi sáng sớm.'],
  [31, 'Ông mặt ... thức dậy tỏa ánh sáng ấm áp khắp muôn nơi.', 'trời', ['trời', 'đất', 'biển', 'sông'], 'Chọn thiên thể chiếu sáng ban ngày.'],
  [31, 'Mẹ dịu dàng giải ... mọi thắc mắc ngộ nghĩnh của bé.', 'đáp', ['đáp', 'quên', 'giấu', 'tắt'], 'Chọn từ ghép với "giải" nghĩa là trả lời rõ ràng.'],
  [31, 'Thế giới qua ánh mắt trẻ thơ thật bao la và nhiều ... sắc.', 'màu', ['màu', 'số', 'chữ', 'bàn'], 'Chọn từ ghép với "sắc" chỉ vẻ tươi tắn đa dạng.'],

  // TUẦN 32: Thế giới trong mắt em (Những cánh cò, Buổi trưa hè, Hoa phượng, Ôn tập)
  [32, 'Đàn ... trắng dang rộng đôi cánh bay lượn trên cánh đồng quê.', 'cò', ['cò', 'cá', 'mèo', 'chó'], 'Chọn loài chim chân cao lông trắng quen thuộc ở đồng quê.'],
  [32, 'Vào buổi ... hè, tiếng ve sầu ngân vang khắp vòm cây.', 'trưa', ['trưa', 'đêm', 'khuya', 'tối'], 'Chọn buổi giữa ngày trời nắng rực rỡ.'],
  [32, 'Hoa ... nở đỏ rực cả góc sân trường báo hiệu mùa hè đến.', 'phượng', ['phượng', 'đào', 'mai', 'cúc'], 'Chọn loài hoa đỏ thắm gắn liền với tuổi học trò mùa hạ.'],
  [32, 'Cánh đồng lúa chín vàng trải dài dưới bầu trời ... trong.', 'xanh', ['xanh', 'đen', 'nâu', 'xám'], 'Chọn màu sắc tươi sáng của bầu trời ngày nắng.'],
  [32, 'Gió trưa hè thổi nhè ... qua lũy tre xanh đầu làng.', 'nhẹ', ['nhẹ', 'nặng', 'cứng', 'cay'], 'Chọn từ ghép với "nhè" chỉ làn gió dịu êm.'],
  [32, 'Những chùm hoa phượng rực rỡ như đốm ... đỏ giữa tán lá xanh.', 'lửa', ['lửa', 'mây', 'nước', 'băng'], 'Chọn hình ảnh màu đỏ sáng thường dùng để ví với sắc hoa phượng.'],
  [32, 'Đàn cò bay về tổ khi ánh nắng chiều dần ... xuống chân trời.', 'tắt', ['tắt', 'mọc', 'nở', 'hát'], 'Chọn từ chỉ ánh nắng cuối ngày không còn chiếu nữa.'],
  [32, 'Tiếng ... kêu râm ran trên cành phượng gọi kỳ nghỉ hè tới.', 've', ['ve', 'gà', 'vịt', 'ếch'], 'Chọn loài côn trùng kêu râm ran suốt mùa hạ.'],
  [32, 'Buổi trưa hè, mọi vật đều yên ắng ... ngơi dưới bóng râm.', 'nghỉ', ['nghỉ', 'chạy', 'nhảy', 'hò'], 'Chọn từ ghép với "ngơi" chỉ sự thư giãn giữa trưa.'],
  [32, 'Ngắm hoa phượng đỏ, chúng em nhớ biết bao kỷ ... dưới mái trường.', 'niệm', ['niệm', 'bút', 'vở', 'ghế'], 'Chọn từ ghép với "kỷ" chỉ những điều đẹp đẽ đáng nhớ.'],

  // TUẦN 33: Đất nước con người (Cậu bé thông minh, Lính cứu hỏa, Lớn lên bạn làm gì?)
  [33, 'Cậu bé thông ... đã nhanh trí giải được câu đố hóc búa của nhà vua.', 'minh', ['minh', 'chậm', 'buồn', 'nhỏ'], 'Chọn từ ghép với "thông" khen ngợi trí tuệ sắc sảo.'],
  [33, 'Các chú lính ... hỏa dũng cảm lao vào dập tắt đám cháy.', 'cứu', ['cứu', 'vẽ', 'hát', 'đọc'], 'Chọn từ ghép với "hỏa" chỉ người làm nhiệm vụ chữa cháy.'],
  [33, 'Khi phát hiện cháy, ta gọi ngay số điện thoại khẩn ... 114.', 'cấp', ['cấp', 'nhỏ', 'xa', 'chậm'], 'Chọn từ ghép với "khẩn" chỉ tình huống cần hỗ trợ ngay lập tức.'],
  [33, 'Lớn lên, bạn nhỏ ước ... trở thành bác sĩ chữa bệnh cho mọi người.', 'mơ', ['mơ', 'ăn', 'ngủ', 'đi'], 'Chọn từ ghép với "ước" chỉ mong muốn đẹp cho tương lai.'],
  [33, 'Chiếc xe chữa cháy bật còi ... đường nhanh chóng tới hiện trường.', 'mở', ['mở', 'đóng', 'tắt', 'cất'], 'Chọn từ ghép với "đường" chỉ việc báo hiệu cho xe khác nhường lối.'],
  [33, 'Cậu bé trong truyện rất lễ ... và tự tin khi trả lời câu hỏi.', 'phép', ['phép', 'nóng', 'lạnh', 'vội'], 'Chọn từ chỉ thái độ kính trọng, lịch sự.'],
  [33, 'Mỗi nghề nghiệp có ích đều xứng đáng được mọi người ... trọng.', 'tôn', ['tôn', 'quên', 'bỏ', 'tránh'], 'Chọn từ ghép với "trọng" nghĩa là kính mến, quý trọng.'],
  [33, 'Chú lính cứu hỏa mặc bộ quần áo bảo hộ chống ... rất chắc chắn.', 'cháy', ['cháy', 'mưa', 'gió', 'nắng'], 'Chọn từ chỉ hiểm họa do lửa gây ra.'],
  [33, 'Bạn Lan thích vẽ tranh và mong muốn lớn lên làm họa ... .', 'sĩ', ['sĩ', 'cô', 'bác', 'anh'], 'Chọn từ ghép với "họa" chỉ người chuyên sáng tác tranh.'],
  [33, 'Học tập chăm chỉ hôm nay giúp bé thực hiện ... mơ mai sau.', 'ước', ['ước', 'cơm', 'nước', 'gió'], 'Chọn từ ghép với "mơ" chỉ khát vọng đẹp của mỗi bạn nhỏ.'],

  // TUẦN 34: Đất nước con người (Ruộng bậc thang ở Sa Pa, Nhớ ơn, Du lịch biển Việt Nam + GDĐP Đà Nẵng)
  [34, 'Ruộng bậc ... ở Sa Pa uốn lượn mềm mại quanh sườn núi cao.', 'thang', ['thang', 'ghế', 'bàn', 'cầu'], 'Chọn từ ghép với "bậc" chỉ hình dáng ruộng xếp tầng từng lớp.'],
  [34, 'Uống nước nhớ ..., chúng em luôn biết ơn các thế hệ đi trước.', 'nguồn', ['nguồn', 'biển', 'mây', 'gió'], 'Chọn từ hoàn thiện câu tục ngữ quen thuộc về lòng biết ơn.'],
  [34, 'Bờ biển Việt Nam dài và có rất nhiều bãi ... trắng mịn.', 'cát', ['cát', 'gạch', 'sắt', 'gỗ'], 'Chọn chất hạt mịn trải dài dọc bờ biển.'],
  [34, 'Bãi biển Mỹ Khê xinh đẹp thuộc phường An ... , thành phố Đà Nẵng.', 'Hải', ['Hải', 'Sơn', 'Lâm', 'Bình'], 'Chọn tên phường địa phương ở Đà Nẵng gắn với bãi biển Mỹ Khê.'],
  [34, 'Thành Điện Hải là di tích lịch ... nổi tiếng ở phường Hải Châu, Đà Nẵng.', 'sử', ['sử', 'toán', 'nhạc', 'họa'], 'Chọn từ ghép với "lịch" chỉ dấu ấn hào hùng của cha ông.'],
  [34, 'Mùa lúa chín, những thửa ruộng ở Sa Pa nhuộm một màu ... óng.', 'vàng', ['vàng', 'tím', 'đen', 'trắng'], 'Chọn màu sắc rực rỡ của cánh đồng lúa chín.'],
  [34, 'Du khách rất thích ngắm bình ... rực rỡ trên bãi biển Mỹ Khê.', 'minh', ['minh', 'tối', 'đêm', 'khuya'], 'Chọn từ ghép với "bình" chỉ khoảnh khắc mặt trời mới mọc.'],
  [34, 'Chúng em tự hào về đất ... Việt Nam tươi đẹp và giàu truyền thống.', 'nước', ['nước', 'cây', 'lá', 'đá'], 'Chọn từ ghép với "đất" chỉ Tổ quốc thân yêu của chúng ta.'],
  [34, 'Khi đi du lịch biển, mọi người nhớ bỏ rác đúng ... quy định.', 'nơi', ['nơi', 'tay', 'giờ', 'lúc'], 'Chọn từ ghép với "đúng" chỉ vị trí đặt thùng rác bảo vệ môi trường.'],
  [34, 'Đứng trên sườn đồi Sa Pa, ta thấy từng lớp ruộng xếp ... nhau thật đẹp.', 'tầng', ['tầng', 'hàng', 'góc', 'mái'], 'Chọn từ chỉ các lớp cao thấp nối tiếp như bậc cầu thang.'],

  // TUẦN 35: Ôn tập cuối năm học (Tổng hợp Tuần 19–34)
  [35, 'Suốt năm học lớp 1, em đã biết đọc trôi ... và viết chữ ngay ngắn.', 'chảy', ['chảy', 'chậm', 'tắt', 'ngủ'], 'Chọn từ ghép với "trôi" khen kỹ năng đọc liền mạch, rõ ràng.'],
  [35, 'Em yêu mái trường, yêu thầy cô và các ... thân thiết trong lớp.', 'bạn', ['bạn', 'đá', 'cát', 'mây'], 'Chọn người cùng học tập, vui chơi mỗi ngày ở trường.'],
  [35, 'Học kì hai đã đưa em đi qua tám chủ ... thật sinh động và bổ ích.', 'điểm', ['điểm', 'bàn', 'ghế', 'cửa'], 'Chọn từ ghép với "chủ" chỉ từng nhóm bài học lớn trong sách.'],
  [35, 'Mỗi câu chuyện hay đều dạy em biết sống trung thực và nhân ... .', 'hậu', ['hậu', 'nóng', 'lạnh', 'vội'], 'Chọn từ ghép với "nhân" chỉ tấm lòng hiền lành, giàu tình thương.'],
  [35, 'Khi đọc xong một đoạn văn, em nhớ trả lời câu hỏi đầy ... ý.', 'đủ', ['đủ', 'thiếu', 'mất', 'quên'], 'Chọn từ ghép với "đầy" nghĩa là trọn vẹn, rõ ràng.'],
  [35, 'Cuối năm học, cô giáo khen ngợi sự cố ... của cả lớp 1.', 'gắng', ['gắng', 'ngủ', 'chơi', 'trốn'], 'Chọn từ ghép với "cố" chỉ sự nỗ lực bền bỉ trong học tập.'],
  [35, 'Em giữ gìn sách giáo khoa cẩn ... để tặng lại các em khóa sau.', 'thận', ['thận', 'vội', 'nhanh', 'chậm'], 'Chọn từ ghép với "cẩn" chỉ sự chu đáo, nâng niu đồ vật.'],
  [35, 'Thiên nhiên và quê hương Việt Nam trong mắt em vô cùng tươi ... .', 'đẹp', ['đẹp', 'buồn', 'tối', 'lạnh'], 'Chọn từ ghép với "tươi" ca ngợi vẻ rạng rỡ của đất nước.'],
  [35, 'Nghỉ hè đến, em vừa vui chơi an toàn vừa ôn ... kiến thức đã học.', 'tập', ['tập', 'quên', 'bỏ', 'tắt'], 'Chọn từ ghép với "ôn" chỉ việc rèn luyện lại bài cũ.'],
  [35, 'Tạm biệt lớp 1 thân thương, em sẵn sàng bước ... lớp 2 đầy tự tin.', 'lên', ['lên', 'xuống', 'lui', 'lại'], 'Chọn từ chỉ sự tiến bước sang năm học cao hơn.'],
];

export const TV13_WEEKLY_HK2: WeeklyFillSentenceItem[] = TV13_RAW.map(
  ([week, incompleteSentence, correctWord, opts, hint], idx) => ({
    id: `fws-hk2-w${week}-${(idx % 10) + 1}`,
    incompleteSentence,
    correctWord,
    options: rotateOptions(opts, idx),
    prompt: 'Bé hãy chọn từ thích hợp nhất điền vào chỗ chấm nhé:',
    hint,
    week,
    semester: 'hk2',
  })
);
