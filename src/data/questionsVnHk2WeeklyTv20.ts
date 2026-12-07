/**
 * Ngân hàng câu hỏi chuẩn hóa theo từng tuần (Tuần 19–35) – Tiếng Việt lớp 1 Học kì II
 * Bộ sách: Kết nối tri thức với cuộc sống
 * Trò chơi: tv-20 (Bưu thiếp yêu thương – Mức độ Vận dụng) – 17 tuần × 10 = 170 câu.
 */

export interface WeeklyPostcardItem {
  id: string;
  receiver: string;
  prompt: string;
  options: string[];
  correctAnswer: string;
  hint: string;
  week: number;
  semester: 'hk2';
}

// Tuple: [week, receiver, prompt, correctAnswer, [distractor1, distractor2], hint]
const TV20_RAW: Array<[number, string, string, string, [string, string], string]> = [
  // TUẦN 19: Tôi và các bạn
  [19, 'Bạn mới lớp 1', 'Chọn lời chào làm quen thân thiện gửi bạn mới cùng lớp:', 'Chào bạn mới, chúng mình cùng học thật vui nhé!', ['Chiếc cặp sách đặt trên ghế gỗ.', 'Ngoài trời hôm nay có gió nhẹ.'], 'Chọn câu bày tỏ sự niềm nở chào đón người bạn mới.'],
  [19, 'Bạn Thỏ con', 'Chọn lời động viên giúp Thỏ con thêm tự tin về đôi tai dài:', 'Đôi tai thính của cậu rất tuyệt và đáng tự hào!', ['Củ cà rốt có màu cam đậm.', 'Khu rừng có rất nhiều cây xanh.'], 'Chọn câu khích lệ để bạn thấy ưu điểm của mình.'],
  [19, 'Chú phi công', 'Chọn lời chúc gửi các chú phi công lái máy bay:', 'Cháu chúc chú phi công có những chuyến bay an toàn!', ['Chiếc máy bay có hai cánh dài.', 'Trên bầu trời có đám mây trắng.'], 'Chọn câu thể hiện lời chúc tốt đẹp gửi tới chú phi công.'],
  [19, 'Bạn cùng bàn', 'Chọn lời nhắn gửi bạn cùng bàn đầu tuần mới:', 'Chúc bạn một tuần học lớp 1 thật nhiều niềm vui nhé!', ['Quyển vở ô ly có bìa màu xanh.', 'Cây bút chì dài mười xăng-ti-mét.'], 'Chọn lời chúc đầu tuần ấm áp gửi bạn.'],
  [19, 'Chị Gió mát', 'Chọn lời cảm ơn dễ thương gửi chị Gió làm quay chong chóng:', 'Cảm ơn chị gió đã thổi mát và chơi cùng chúng em!', ['Chiếc chong chóng có năm cánh giấy.', 'Sân trường rộng và nhiều nắng.'], 'Chọn câu thể hiện lòng cảm ơn vui tươi.'],
  [19, 'Tổ một thân yêu', 'Chọn lời cổ vũ gửi các bạn trong tổ một cùng thi đua:', 'Tổ mình cùng đoàn kết và học tập thật chăm chỉ nhé!', ['Bàn ghế trong lớp xếp bốn hàng.', 'Cửa sổ lớp học mở rất rộng.'], 'Chọn lời động viên tinh thần tập thể.'],
  [19, 'Bạn rụt rè ngày đầu', 'Chọn lời mời chân thành gửi bạn còn nhút nhát:', 'Lại đây chơi cùng chúng mình cho thật vui bạn nhé!', ['Chiếc bảng đen treo phía trên bục.', 'Hôm nay trời không có hạt mưa.'], 'Chọn câu mời gọi ấm áp giúp bạn hòa đồng.'],
  [19, 'Anh bộ đội không quân', 'Chọn lời chúc kính trọng gửi các chú bảo vệ bầu trời:', 'Cháu chúc các chú mạnh khỏe giữ bình yên bầu trời!', ['Máy bay bay cao qua tầng mây.', 'Sân bay có đường băng rất dài.'], 'Chọn câu chúc trang trọng, lễ phép.'],
  [19, 'Bạn cùng lớp', 'Chọn lời khen ngợi khi thấy bạn đọc bài to rõ:', 'Bạn đọc bài to và rõ ràng quá, mình rất ngưỡng mộ!', ['Trang sách có in nhiều tranh vẽ.', 'Hôm nay là sáng thứ Tư.'], 'Chọn câu khen chân thành dành cho bạn.'],
  [19, 'Cả lớp 1 thân thương', 'Chọn lời nhắn đầu học kì hai gửi tất cả các bạn:', 'Chúc lớp mình học kì hai luôn chăm ngoan, đoàn kết!', ['Phòng học có bốn chiếc quạt trần.', 'Tủ sách nằm ngay góc cuối lớp.'], 'Chọn lời chúc tập thể gắn kết đầu học kì.'],

  // TUẦN 20: Tôi và các bạn
  [20, 'Bạn Voi con', 'Chọn lời chúc mừng sinh nhật vui vẻ gửi bạn Voi con:', 'Chúc mừng sinh nhật voi con, chúc cậu luôn vui khỏe!', ['Chiếc bánh kem có bảy ngọn nến.', 'Vòng hoa kết từ nhiều cánh cúc.'], 'Chọn lời chúc ý nghĩa cho ngày sinh nhật của bạn.'],
  [20, 'Bạn Nhím tốt bụng', 'Chọn lời khen gửi bạn Nhím khi nhận giải thưởng tình bạn:', 'Chúc mừng cậu, cậu xứng đáng nhận giải thưởng tình bạn!', ['Đường chạy thi vòng quanh bãi cỏ.', 'Chiếc còi trọng tài màu bạc.'], 'Chọn câu chúc mừng thành tích đẹp của bạn.'],
  [20, 'Bạn đang bị ốm', 'Chọn lời thăm hỏi gửi bạn cùng tổ đang nghỉ ốm ở nhà:', 'Chúc bạn mau khỏe để sớm trở lại lớp cùng chúng mình!', ['Quyển vở ghi chép nằm trên bàn.', 'Hôm nay trời nhiều nắng vàng.'], 'Chọn câu động viên giúp bạn mau bình phục.'],
  [20, 'Bạn cho mượn bút màu', 'Chọn lời cảm ơn chân thành khi bạn chia sẻ bút màu:', 'Cảm ơn bạn đã cho mình dùng chung hộp bút màu nhé!', ['Hộp bút sáp có mười hai màu.', 'Bức tranh vẽ ngôi nhà mái đỏ.'], 'Chọn câu cảm ơn ấm áp tình bạn.'],
  [20, 'Bạn Gấu con', 'Chọn lời an ủi nhẹ nhàng khi Gấu con lỡ làm rơi bánh:', 'Không sao đâu Gấu ơi, có bạn bè ở bên là vui nhất!', ['Bánh sinh nhật làm từ bột mì.', 'Bãi cỏ ngoài vườn rất xanh tốt.'], 'Chọn câu nói bao dung giúp bạn đỡ buồn.'],
  [20, 'Nhóm tập hát', 'Chọn lời chúc cổ vũ nhóm bạn trước giờ biểu diễn:', 'Chúc đội mình hát thật hay và thật tự tin nhé!', ['Chiếc trống nhỏ đặt trên giá gỗ.', 'Sân khấu treo nhiều dải cờ màu.'], 'Chọn lời khích lệ tinh thần trước buổi diễn.'],
  [20, 'Bạn thân của em', 'Chọn lời nhắn trân trọng tình bạn đẹp gửi bạn thân:', 'Cảm ơn cậu luôn ở bên lắng nghe và giúp đỡ mình!', ['Chiếc ghế đá đặt dưới gốc cây.', 'Hôm nay là chiều thứ Bảy.'], 'Chọn câu bày tỏ sự trân quý dành cho bạn thân.'],
  [20, 'Bạn nhặt giúp hộp sữa', 'Chọn lời cảm ơn khi bạn tốt bụng giúp mình trên sân:', 'Cảm ơn bạn thật nhiều, bạn thật chu đáo và tốt bụng!', ['Hộp sữa tươi có vị dâu thơm.', 'Cổng trường sơn màu xanh lam.'], 'Chọn câu cảm ơn lịch sự, ấm áp.'],
  [20, 'Bạn Khỉ vui tính', 'Chọn lời khen tiết mục tung hứng của Khỉ con trong tiệc:', 'Tiết mục của cậu vui và khéo léo quá, cảm ơn cậu nhé!', ['Ba quả cam chín có màu vàng.', 'Bàn tiệc kê ở giữa bãi cỏ.'], 'Chọn lời khen tươi vui gửi tới bạn.'],
  [20, 'Tập thể bạn bè lớp 1', 'Chọn lời nhắn gửi góc "Lời khen cho bạn" cuối tuần:', 'Chúc các bạn luôn biết yêu thương và chia sẻ cùng nhau!', ['Tờ giấy màu cắt hình bông hoa.', 'Chiếc bảng tin treo bên cửa lớp.'], 'Chọn thông điệp đẹp gắn kết tình bạn.'],

  // TUẦN 21: Mái ấm gia đình + GDĐP Đà Nẵng
  [21, 'Mẹ kính yêu', 'Chọn lời cảm ơn gửi mẹ về nụ hôn ấm áp trên bàn tay:', 'Con yêu mẹ nhiều lắm, nụ hôn của mẹ làm con thật ấm!', ['Bàn tay có năm ngón thon nhỏ.', 'Chiếc cặp sách màu hồng phấn.'], 'Chọn câu bày tỏ tình yêu thương ngọt ngào gửi mẹ.'],
  [21, 'Anh trai thân yêu', 'Chọn lời cảm ơn gửi anh trai luôn nhường nhịn em nhỏ:', 'Em cảm ơn anh luôn yêu thương và chăm sóc em thật chu đáo!', ['Chiếc bánh bao còn đang nóng.', 'Con lật đật màu đỏ rất tròn.'], 'Chọn câu thể hiện lòng biết ơn với anh trai.'],
  [21, 'Em bé nhỏ ở nhà', 'Chọn lời nhắn dịu dàng của anh chị gửi em bé:', 'Anh luôn yêu thương và sẽ chơi thật vui cùng em nhé!', ['Bộ xếp hình gỗ nhiều màu sắc.', 'Tấm thảm trải giữa phòng khách.'], 'Chọn lời nhắn đầy yêu thương dành cho em nhỏ.'],
  [21, 'Bố yêu quý', 'Chọn lời cảm ơn bố sau chuyến cả nhà đi chơi núi Bà Nà:', 'Con cảm ơn bố đã đưa cả nhà đi chơi núi thật vui ạ!', ['Tuyến cáp treo dài qua sườn núi.', 'Đỉnh núi Bà Nà ở Đà Nẵng.'], 'Chọn câu cảm ơn lễ phép gửi bố.'],
  [21, 'Gia đình thân thương', 'Chọn lời chúc gửi cả nhà sau chuyến thăm Ngũ Hành Sơn:', 'Con chúc gia đình mình mãi mạnh khỏe và nhiều chuyến đi vui!', ['Ngũ Hành Sơn có năm ngọn núi.', 'Bậc đá cổ kính dẫn lên hang.'], 'Chọn lời chúc ấm áp dành cho cả gia đình.'],
  [21, 'Bố mẹ kính yêu', 'Chọn lời chúc ngủ ngon ngọt ngào gửi bố mẹ buổi tối:', 'Con chúc bố mẹ ngủ thật ngon và có giấc mơ đẹp ạ!', ['Chiếc đèn ngủ ánh sáng dịu nhẹ.', 'Đồng hồ treo tường chỉ chín giờ.'], 'Chọn câu chúc buổi tối lễ phép, tình cảm.'],
  [21, 'Chị gái đảm đang', 'Chọn lời khen gửi chị gái hay phụ mẹ gấp quần áo:', 'Chị thật khéo tay và đảm đang, em quý chị nhiều lắm!', ['Chiếc tủ quần áo bằng gỗ nâu.', 'Rổ quần áo mới phơi ngoài sân.'], 'Chọn lời khen ấm áp dành cho chị gái.'],
  [21, 'Ông nội kính mến', 'Chọn lời cảm ơn khi ông đưa đi ngắm cảnh Đà Nẵng:', 'Cháu cảm ơn ông đã kể cho cháu bao chuyện hay về quê mình!', ['Sơn Trà có rừng cây xanh tốt.', 'Tiếng chuông chùa ngân rất xa.'], 'Chọn câu cảm ơn lễ phép với ông nội.'],
  [21, 'Bố mẹ yêu thương', 'Chọn lời hứa ngoan gửi bố mẹ nhân tuần Mái ấm gia đình:', 'Con hứa luôn vâng lời và yêu thương mọi người trong nhà!', ['Ngọn núi cao có nhiều mây trắng.', 'Giày thể thao đặt gọn ngoài kệ.'], 'Chọn lời hứa chân thành của con ngoan.'],
  [21, 'Bạn nhỏ thăm Đà Nẵng', 'Chọn lời chào đón bạn bè đến thăm núi đẹp quê em:', 'Chào mừng bạn đến thăm Bà Nà và Sơn Trà xanh mát nhé!', ['Núi Thần Tài có dòng suối khoáng.', 'Bầu trời sáng Chủ Nhật rất trong.'], 'Chọn lời mời thân thiện giới thiệu quê hương.'],

  // TUẦN 22: Mái ấm gia đình
  [22, 'Bà ngoại kính yêu', 'Chọn lời chúc gửi bà khi bé ngồi quạt mát cho bà ngủ:', 'Cháu chúc bà ngủ thật ngon giấc và luôn khỏe mạnh ạ!', ['Chiếc quạt nan đan bằng tre mỏng.', 'Ngoài vườn có cây na xanh lá.'], 'Chọn câu chúc hiếu thảo gửi bà ngoại.'],
  [22, 'Mẹ hiền của con', 'Chọn lời cảm ơn mẹ sau bữa cơm gia đình thơm ngon:', 'Con cảm ơn mẹ đã nấu bữa cơm ngon cho cả nhà ạ!', ['Nồi canh rau ngót còn bốc khói.', 'Đĩa táo đỏ đặt giữa mặt bàn.'], 'Chọn lời cảm ơn chân thành gửi mẹ.'],
  [22, 'Ông bà nội ngoại', 'Chọn lời mời lễ phép đầu bữa cơm gia đình:', 'Cháu mời ông bà và bố mẹ cùng ăn cơm thật ngon miệng ạ!', ['Đôi đũa tre xếp gọn cạnh bát.', 'Gian bếp mới lau rất sạch bóng.'], 'Chọn câu mời cơm ngoan ngoãn, lễ phép.'],
  [22, 'Ngôi nhà thân yêu', 'Chọn câu nhắn bày tỏ tình yêu với ngôi nhà của em:', 'Em yêu ngôi nhà ấm áp có tiếng cười của người thân!', ['Hàng xoan trước ngõ nở hoa tím.', 'Mái nhà lợp ngói đỏ rất đẹp.'], 'Chọn câu bộc lộ tình cảm gắn bó với ngôi nhà.'],
  [22, 'Bố yêu thương', 'Chọn lời cảm ơn bố trong giờ đọc sách tối gia đình:', 'Con cảm ơn bố đã đọc cho con nghe câu chuyện thật hay ạ!', ['Quyển truyện cổ tích có bìa vàng.', 'Phòng khách bật đèn sáng tỏ.'], 'Chọn lời cảm ơn ấm áp gửi bố.'],
  [22, 'Bà nội hiền hậu', 'Chọn lời nhắn khi bé bóp vai trò chuyện cùng bà buổi tối:', 'Cháu yêu bà lắm, cháu sẽ luôn chăm ngoan để bà vui ạ!', ['Ấm trà nóng đặt ngoài hiên mát.', 'Hương hoa bưởi bay vào trong sân.'], 'Chọn lời tâm tình hiếu thảo với bà nội.'],
  [22, 'Anh chị em trong nhà', 'Chọn lời nhắn kêu gọi cùng chia sẻ việc nhà:', 'Chúng mình cùng thu dọn bát đũa giúp bố mẹ đỡ vất vả nhé!', ['Bồn rửa bát nằm sát cửa sổ.', 'Mâm cơm tối có ba món ngon.'], 'Chọn câu khích lệ tinh thần giúp đỡ cha mẹ.'],
  [22, 'Cả gia đình yêu quý', 'Chọn lời chúc cuối tuần gửi tất cả thành viên trong nhà:', 'Con chúc cả nhà mình cuối tuần thật vui và bình an ạ!', ['Ban công trồng nhiều hoa mười giờ.', 'Ngoài ngõ có đàn chim sẻ hót.'], 'Chọn câu chúc đầm ấm dành cho cả nhà.'],
  [22, 'Mẹ yêu quý', 'Chọn lời nhắn khi bé tự dọn góc học tập ngăn nắp:', 'Mẹ ơi con đã xếp sách vở gọn gàng để mẹ yên tâm rồi ạ!', ['Ống đựng bút có màu xanh lá.', 'Mặt bàn học lau sạch không bụi.'], 'Chọn lời báo tin vui ngoan ngoãn gửi mẹ.'],
  [22, 'Ông nội kính yêu', 'Chọn lời chúc sức khỏe gửi ông nội mỗi sáng:', 'Cháu kính chúc ông luôn dồi dào sức khỏe và sống lâu ạ!', ['Cây bưởi sau vườn sai trĩu quả.', 'Bờ rào có nhiều chồi xanh non.'], 'Chọn câu chúc kính trọng dành cho ông.'],

  // TUẦN 23: Mái trường mến yêu
  [23, 'Cô giáo chủ nhiệm', 'Chọn lời cảm ơn gửi cô giáo đã cầm tay dạy em viết chữ:', 'Em cảm ơn cô đã tận tình dạy em từng nét chữ đầu tiên ạ!', ['Quyển vở tập viết có dòng ô ly.', 'Viên phấn trắng nằm trên khay bảng.'], 'Chọn câu bày tỏ lòng biết ơn cô giáo.'],
  [23, 'Bác bảo vệ trường em', 'Chọn lời chào chúc buổi sáng lễ phép gửi bác bảo vệ:', 'Cháu chào bác, cháu chúc bác một ngày làm việc thật vui ạ!', ['Cổng trường sơn màu xanh tươi.', 'Lá cờ đỏ bay trên cột cờ cao.'], 'Chọn câu chào chúc lịch sự gửi bác bảo vệ.'],
  [23, 'Bạn nhỏ vùng cao', 'Chọn lời chúc gửi các bạn nhỏ đi học qua đồi cọ xanh:', 'Chúc các bạn luôn mạnh khỏe và học thật giỏi dưới mái trường!', ['Rừng cọ xòe tán tròn che nắng.', 'Dòng suối bên đồi chảy trong veo.'], 'Chọn lời chúc ấm áp tình bạn khắp mọi miền.'],
  [23, 'Cô giáo kính mến', 'Chọn lời nhắn kèm lọ "Hoa yêu thương" lớp gấp tặng cô:', 'Chúng em kính tặng cô lọ hoa yêu thương, chúc cô luôn vui!', ['Giấy thủ công có đủ bảy màu.', 'Chiếc lọ thủy tinh đặt trên bàn.'], 'Chọn lời chúc ngọt ngào khi tặng quà cô giáo.'],
  [23, 'Bạn mới tự tin đi học', 'Chọn lời khen gửi bạn An đã mạnh dạn tự bước vào lớp:', 'Chúc mừng An nhé, cậu đã thật dũng cảm và tự tin rồi!', ['Con đường đến trường nhiều bóng cây.', 'Hôm nay là sáng thứ Hai đầu tuần.'], 'Chọn lời động viên đáng yêu dành cho bạn.'],
  [23, 'Thầy cô trường Tiểu học', 'Chọn lời nhắn bày tỏ tình yêu mái trường thân thương:', 'Em rất yêu mái trường và kính chúc thầy cô luôn mạnh khỏe!', ['Bồn hoa hồng nở trước hành lang.', 'Phòng học lớp 1A ở tầng một.'], 'Chọn câu chúc trang trọng gửi thầy cô.'],
  [23, 'Bạn Minh trung thực', 'Chọn lời cảm ơn khi bạn Minh nhặt được bút chì trả lại:', 'Cảm ơn Minh thật nhiều, cậu thật trung thực và tốt bụng!', ['Chiếc bút chì gỗ có đầu tẩy hồng.', 'Hành lang lớp học rất sạch đẹp.'], 'Chọn câu cảm ơn chân thành với bạn.'],
  [23, 'Mẹ hiền đưa con tới lớp', 'Chọn lời nhắn gửi mẹ khi bé đã quen với trường lớp:', 'Mẹ yên tâm đi làm nhé, ở lớp con học rất vui và ngoan ạ!', ['Tiếng đọc bài vang khắp hành lang.', 'Giờ học bắt đầu lúc bảy giờ rưỡi.'], 'Chọn lời nói ấm áp khiến mẹ an tâm.'],
  [23, 'Các bạn trực nhật tưới hoa', 'Chọn lời khen gửi nhóm bạn chăm sóc bồn hoa trước lớp:', 'Cảm ơn các bạn đã chăm tưới để vườn hoa trường thật đẹp!', ['Bình tưới nhựa có màu xanh dương.', 'Sáng thứ Tư trời nắng rất dịu.'], 'Chọn câu khích lệ việc làm tốt của các bạn.'],
  [23, 'Cô giáo dạy hát', 'Chọn lời nhắn dễ thương gửi cô giáo dạy bài hát hay:', 'Em cảm ơn cô đã dạy chúng em những bài hát thật vui tươi ạ!', ['Chiếc đàn phím đặt cạnh bàn cô.', 'Cả lớp ngồi ngay ngắn trên ghế.'], 'Chọn lời cảm ơn lễ phép gửi cô giáo.'],

  // TUẦN 24: Mái trường mến yêu
  [24, 'Bác trống trường', 'Chọn lời nhắn đáng yêu gửi bác trống trường thân thuộc:', 'Cảm ơn bác trống ngày ngày gọi chúng em tới giờ học vui!', ['Thân trống làm bằng gỗ sơn đỏ.', 'Bác trống đặt trên chiếc giá gỗ.'], 'Chọn câu bày tỏ tình cảm gần gũi với bác trống.'],
  [24, 'Bạn cây bàng sân trường', 'Chọn lời cảm ơn dễ thương gửi cây bàng che mát lớp học:', 'Cảm ơn cây bàng đã tỏa bóng mát và nghe chúng em đọc bài!', ['Lá bàng mùa thu chuyển màu đỏ.', 'Gốc cây bàng ở sát cửa sổ.'], 'Chọn lời nhắn yêu thiên nhiên sân trường.'],
  [24, 'Bạn lớp 1B thi kéo co', 'Chọn lời nhắn thân thiện gửi lớp bạn sau trận kéo co:', 'Chơi kéo co cùng lớp cậu thật vui, chúng mình luôn đoàn kết nhé!', ['Sợi dây thừng dài đặt giữa sân.', 'Giờ ra chơi kéo dài mười lăm phút.'], 'Chọn câu thể hiện tinh thần giao lưu vui vẻ.'],
  [24, 'Bạn Quân biết nhận lỗi', 'Chọn lời nhắn hòa giải khi bạn Quân xin lỗi vì lỡ va chạm:', 'Không sao đâu Quân nhé, chúng mình lại chơi thật vui cùng nhau!', ['Sân gạch vừa được quét sạch lá.', 'Quả cầu lông có màu trắng tinh.'], 'Chọn câu nói vị tha giữ gìn tình bạn.'],
  [24, 'Nhóm trực nhật quét sân', 'Chọn lời cảm ơn nhóm bạn quét lá bàng rụng sạch sẽ:', 'Cảm ơn các bạn đã giữ sân trường mình luôn tinh tươm nhé!', ['Chiếc chổi tre đặt gọn cuối sân.', 'Thùng rác phân loại màu xanh lá.'], 'Chọn câu khen ngợi tinh thần lao động đẹp.'],
  [24, 'Cô thủ thư thư viện xanh', 'Chọn lời cảm ơn gửi cô phụ trách góc đọc dưới tán bàng:', 'Em cảm ơn cô đã chuẩn bị nhiều truyện hay ở thư viện xanh ạ!', ['Ghế đá kê ngay dưới tán cây mát.', 'Kệ sách gỗ có ba ngăn gọn gàng.'], 'Chọn lời cảm ơn lễ phép gửi cô giáo.'],
  [24, 'Các bạn chơi nhảy dây', 'Chọn lời nhắc nhở vui vẻ bảo đảm giờ ra chơi an toàn:', 'Chúng mình cùng chơi vui vẻ và không xô đẩy nhau nhé!', ['Sợi dây nhảy có tay cầm bằng gỗ.', 'Tiếng trống báo hết giờ sắp vang.'], 'Chọn lời nhắc nhở thân thiện, tích cực.'],
  [24, 'Cô tổng phụ trách', 'Chọn lời hứa ngoan gửi cô sau giờ sinh hoạt dưới cờ:', 'Chúng em hứa luôn giữ sân trường sạch đẹp và chơi an toàn ạ!', ['Hành lang các lớp rất thoáng mát.', 'Búp lá bàng non nở vào mùa xuân.'], 'Chọn lời hứa lễ phép của học sinh ngoan.'],
  [24, 'Bạn cùng tổ chơi ô ăn quan', 'Chọn lời khen khi hai bạn nhặt sạch sỏi rơi trên lối đi:', 'Các cậu thật cẩn thận, giữ lối đi an toàn cho cả trường!', ['Vài viên sỏi tròn xếp trong ô vẽ.', 'Cả lớp sắp xếp hàng vào phòng học.'], 'Chọn câu khen ngợi ý thức giữ an toàn.'],
  [24, 'Mái trường thân yêu', 'Chọn lời nhắn ấm áp về những giờ ra chơi đáng nhớ:', 'Em yêu những giờ ra chơi rộn rã tiếng cười dưới bóng bàng!', ['Cành bàng vươn ra gần cửa sổ.', 'Đồng hồ sân trường chỉ chín giờ.'], 'Chọn câu bộc lộ niềm vui gắn bó với trường.'],

  // TUẦN 25: Điều em cần biết
  [25, 'Bạn nhỏ lớp 1', 'Chọn lời nhắc thân thiện về thói quen rửa tay trước khi ăn:', 'Nhớ rửa tay sạch bằng xà phòng trước khi ăn để luôn khỏe nhé!', ['Bồn rửa tay đặt ở cuối hành lang.', 'Chiếc khăn bông treo ngay ngắn trên giá.'], 'Chọn câu nhắc nhở hữu ích cho sức khỏe.'],
  [25, 'Bác hàng xóm', 'Chọn lời chào lễ phép gửi bác hàng xóm buổi sáng:', 'Cháu chào bác ạ, cháu chúc bác một buổi sáng thật vui vẻ!', ['Cánh cửa thang máy mở ra nhẹ nhàng.', 'Bác xách một túi rau màu xanh.'], 'Chọn câu chào lịch sự kèm lời chúc đẹp.'],
  [25, 'Mẹ đi chợ vắng nhà', 'Chọn lời nhắn yên tâm gửi mẹ khi bé ở nhà một mình:', 'Mẹ yên tâm nhé, con khóa cửa cẩn thận và không mở cho người lạ ạ!', ['Tờ giấy số điện thoại dán cạnh tủ.', 'Bức tranh tô màu đặt trên bàn khách.'], 'Chọn lời nhắn chứng tỏ bé nhớ kỹ quy tắc an toàn.'],
  [25, 'Bác sĩ y tế trường học', 'Chọn lời cảm ơn gửi bác sĩ đã hướng dẫn rửa tay sạch khuẩn:', 'Cháu cảm ơn bác sĩ đã dạy chúng cháu cách giữ tay sạch ạ!', ['Xà phòng rửa tay có hương chanh dịu.', 'Phòng y tế nằm cạnh sân trường.'], 'Chọn câu cảm ơn lễ phép gửi bác sĩ.'],
  [25, 'Cô thủ thư kính mến', 'Chọn lời nhắn lịch sự gửi cô khi mượn sách ở thư viện:', 'Em chào cô ạ, em cảm ơn cô đã cho em mượn quyển truyện hay!', ['Trong phòng thư viện có nhiều giá sách.', 'Bàn đọc sách kê thành bốn dãy.'], 'Chọn câu chào và cảm ơn ngoan ngoãn.'],
  [25, 'Bạn Dũng sạch sẽ', 'Chọn lời khen gửi bạn Dũng tự giác rửa tay sau khi chơi bóng:', 'Dũng thật gương mẫu, luôn nhớ rửa tay sạch trước khi ăn!', ['Quả bóng da để gọn trong góc sân.', 'Vòi nước mát chảy ra rất đều.'], 'Chọn câu khen thói quen vệ sinh tốt.'],
  [25, 'Bé Thảo thông minh', 'Chọn lời khen gửi bé Thảo biết từ chối mở cửa cho người lạ:', 'Thảo thật bình tĩnh và giỏi lắm, con đã tự bảo vệ mình rất tốt!', ['Chuông cửa lắp ngay cạnh cổng chính.', 'Điện thoại đặt trên bàn phòng khách.'], 'Chọn câu khen ngợi kỹ năng xử lý an toàn.'],
  [25, 'Ông bà yêu quý', 'Chọn lời chào ngoan gửi ông bà mỗi chiều đi học về:', 'Cháu đi học về rồi ạ, cháu chúc ông bà buổi chiều thật vui!', ['Chiếc cặp sách cất lên giá gỗ.', 'Đôi giày thể thao xếp ngay ngắn.'], 'Chọn lời chào lễ phép giàu tình cảm.'],
  [25, 'Em nhỏ ở nhà', 'Chọn lời nhắc an toàn gửi em nhỏ không nghịch đồ nguy hiểm:', 'Em nhớ tránh xa ổ điện và bếp lửa để luôn bình an nhé!', ['Quyển truyện tranh đặt trên giá thấp.', 'Chiếc thìa nhựa có màu vàng tươi.'], 'Chọn câu căn dặn yêu thương, bảo vệ em.'],
  [25, 'Các bạn lớp 1A', 'Chọn lời nhắn về ý nghĩa đẹp của lời chào mỗi ngày:', 'Hãy trao nhau lời chào tươi cười để ngày nào cũng ngập niềm vui!', ['Cây xanh trước cổng tỏa bóng mát.', 'Hôm nay trời có nắng nhẹ buổi sớm.'], 'Chọn thông điệp đẹp về văn hóa chào hỏi.'],

  // TUẦN 26: Điều em cần biết
  [26, 'Cô nhân viên siêu thị', 'Chọn lời cảm ơn gửi cô thu ngân đã giúp tìm bố mẹ khi bị lạc:', 'Cháu cảm ơn cô đã giúp cháu gọi điện đón bố mẹ thật nhanh ạ!', ['Quầy thu ngân nằm gần lối ra vào.', 'Siêu thị bày bán rất nhiều hoa quả.'], 'Chọn lời cảm ơn chân thành, lễ phép.'],
  [26, 'Chú công an giao thông', 'Chọn lời chúc gửi chú công an giữ trật tự đường phố:', 'Cháu chúc chú luôn mạnh khỏe để giữ đường phố thật bình an!', ['Bộ trang phục của chú có màu vàng.', 'Cột đèn giao thông đặt ở ngã tư.'], 'Chọn lời chúc kính trọng gửi chú công an.'],
  [26, 'Bác bảo vệ công viên', 'Chọn lời cảm ơn khi bác phát loa giúp hai anh em tìm thấy nhau:', 'Cháu cảm ơn bác bảo vệ đã tận tình giúp đỡ hai anh em cháu ạ!', ['Công viên có nhiều hàng ghế đá.', 'Đường dạo bộ rợp bóng cây xanh.'], 'Chọn câu cảm ơn ấm áp gửi bác bảo vệ.'],
  [26, 'Bạn nhỏ tham gia giao thông', 'Chọn lời nhắc nhở an toàn khi đi qua ngã tư có đèn tín hiệu:', 'Nhớ dừng lại khi đèn đỏ và chỉ đi khi đèn xanh bạn nhé!', ['Vạch kẻ trắng sơn ngang mặt đường.', 'Đèn tín hiệu có ba màu rõ ràng.'], 'Chọn lời nhắc đúng luật giao thông.'],
  [26, 'Bác tài xế xe buýt', 'Chọn lời cảm ơn gửi bác tài xế lái xe cẩn thận đúng luật:', 'Cháu cảm ơn bác đã lái xe thật cẩn thận và an toàn ạ!', ['Chiếc xe buýt sơn màu xanh nước biển.', 'Bến dừng xe nằm cạnh vỉa hè rộng.'], 'Chọn câu cảm ơn lịch sự gửi bác tài xế.'],
  [26, 'Bạn Khoa cảnh giác', 'Chọn lời khen gửi Khoa biết từ chối quà của người lạ:', 'Khoa thật dũng cảm và thông minh khi không đi theo người lạ!', ['Gói kẹo có lớp vỏ nhiều màu.', 'Cổng trường mở vào giờ tan học.'], 'Chọn lời khen ngợi kỹ năng tự bảo vệ.'],
  [26, 'Bạn nhỏ ngồi xe máy', 'Chọn lời nhắc an toàn gửi bạn khi ngồi sau xe bố mẹ:', 'Bạn nhớ đội mũ bảo hiểm cài quai chắc chắn mỗi khi đi xe nhé!', ['Chiếc mũ bảo hiểm có hình chú ong.', 'Con đường buổi sáng đông xe cộ.'], 'Chọn lời nhắc hữu ích bảo vệ an toàn.'],
  [26, 'Bố mẹ yêu thương', 'Chọn lời nhắn khi bé đã thuộc lòng số điện thoại gia đình:', 'Con đã thuộc số điện thoại của bố mẹ để dùng khi cần thiết ạ!', ['Chiếc thẻ nhỏ cất trong ngăn cặp.', 'Hôm nay là tối thứ Năm ấm áp.'], 'Chọn lời báo tin vui ngoan ngoãn gửi bố mẹ.'],
  [26, 'Em nhỏ đi lễ hội', 'Chọn lời dặn dễ thương gửi em khi đến nơi đông người:', 'Em luôn nắm chặt tay bố mẹ, lỡ bị lạc thì đứng yên chờ nhé!', ['Đèn lồng hình cá chép rất rực rỡ.', 'Sân lễ hội treo nhiều đèn màu sáng.'], 'Chọn lời căn dặn ân cần, đúng kỹ năng.'],
  [26, 'Các bạn lớp 1B', 'Chọn thông điệp đẹp kết thúc bài học an toàn giao thông:', 'Chấp hành đèn giao thông là bảo vệ bình an cho tất cả chúng ta!', ['Chiếc bảng đỏ giơ lên trong trò chơi.', 'Đường phố có vỉa hè cho người đi bộ.'], 'Chọn thông điệp có ý nghĩa giáo dục rõ ràng.'],

  // TUẦN 27: Bài học từ cuộc sống
  [27, 'Chị Chim bồ câu', 'Chọn lời cảm ơn của Kiến nhỏ gửi chị Bồ câu đã thả lá cứu mình:', 'Cảm ơn chị bồ câu tốt bụng đã cứu em thoát khỏi dòng nước xiết!', ['Chiếc lá khô nổi trên mặt suối.', 'Bờ suối có nhiều bụi cỏ xanh mướt.'], 'Chọn câu bày tỏ lòng biết ơn sâu sắc.'],
  [27, 'Bạn Kiến nhỏ dũng cảm', 'Chọn lời cảm ơn của Bồ câu gửi Kiến nhỏ đã cứu mình thoát nạn:', 'Cảm ơn kiến nhỏ nhanh trí đã dũng cảm cứu chị thoát nguy hiểm!', ['Bác thợ săn đi qua bìa rừng.', 'Cành cây cao có nhiều lá xanh.'], 'Chọn lời cảm ơn ấm áp tình bạn.'],
  [27, 'Bác Rễ cây cần mẫn', 'Chọn lời cảm ơn của Cành và Lá gửi bác Rễ cây dưới lòng đất:', 'Cảm ơn bác rễ đã âm thầm hút nước và giữ cả cây đứng vững!', ['Cây cam có rất nhiều quả chín.', 'Lớp đất dưới gốc cây ẩm mát.'], 'Chọn câu ghi nhận công lao thầm lặng của rễ cây.'],
  [27, 'Cô lao công trường em', 'Chọn lời tri ân gửi cô lao công làm việc thầm lặng mỗi sớm:', 'Cháu cảm ơn cô đã giữ cho trường học luôn sạch đẹp mỗi ngày ạ!', ['Sân trường sáng sớm thật yên bình.', 'Chiếc chổi dài dựng ở góc kho.'], 'Chọn lời cảm ơn chân thành gửi cô lao công.'],
  [27, 'Bạn Cừu non bình tĩnh', 'Chọn lời khen gửi Cừu non biết trả lời rành mạch trước sói dữ:', 'Cừu non thật bình tĩnh và thông minh, đáng khen quá!', ['Dòng suối chảy từ đầu nguồn xuống.', 'Bãi cỏ ven suối rất xanh tươi.'], 'Chọn lời khen phẩm chất đáng quý của cừu non.'],
  [27, 'Bạn An tốt bụng', 'Chọn lời cảm ơn khi bạn An nhặt giúp thước kẻ dưới gầm tủ:', 'Cảm ơn An nhiều lắm, cậu thật khéo léo và luôn giúp bạn!', ['Chiếc thước kẻ bằng nhựa trong suốt.', 'Gầm tủ đặt ở góc cuối phòng học.'], 'Chọn câu cảm ơn vui vẻ gửi bạn.'],
  [27, 'Hai bạn cứu chim non', 'Chọn lời khen gửi hai bạn nhỏ đặt chim non rơi trở lại tổ:', 'Các bạn có tấm lòng thật nhân hậu và yêu quý loài vật!', ['Chiếc tổ chim kết bằng cỏ khô.', 'Chim mẹ bay về trên cành thấp.'], 'Chọn lời khen tấm lòng nhân ái.'],
  [27, 'Bác nông dân chăm chỉ', 'Chọn lời chúc gửi bác nông dân chăm sóc vườn cây ăn quả:', 'Cháu chúc bác mạnh khỏe và có mùa quả chín thật bội thu ạ!', ['Bình tưới nước đầy ắp nước mát.', 'Khu vườn có hai hàng cây cam.'], 'Chọn lời chúc tốt đẹp gửi bác nông dân.'],
  [27, 'Bạn Nam kể chuyện hay', 'Chọn lời khen gửi Nam sau tiết kể chuyện đầy cảm xúc:', 'Cậu kể chuyện sinh động và truyền cảm quá, chúc mừng cậu!', ['Sách Tiếng Việt mở trang truyện hay.', 'Cả lớp ngồi lắng nghe rất chăm chú.'], 'Chọn lời khen chân thành cho phần trình bày của bạn.'],
  [27, 'Các bạn học sinh lớp 1', 'Chọn thông điệp đẹp rút ra từ truyện Kiến và chim bồ câu:', 'Hãy luôn giúp đỡ nhau bằng cả tấm lòng và ghi nhớ công ơn bạn nhé!', ['Dòng suối chảy qua cánh rừng xanh.', 'Tán cây rợp mát cả khoảng sân.'], 'Chọn thông điệp nhân văn của bài học.'],

  // TUẦN 28: Bài học từ cuộc sống
  [28, 'Bạn Tùng trung thực', 'Chọn lời khen gửi bé Tùng dũng cảm nhận lỗi khi làm vỡ chậu hoa:', 'Cô khen Tùng thật dũng cảm và trung thực khi dám nhận lỗi!', ['Chậu hoa nhỏ đặt bên hành lang.', 'Bông hoa mười giờ có màu hồng.'], 'Chọn lời khen ngợi đức tính thật thà.'],
  [28, 'Cô thủ thư kính mến', 'Chọn lời xin lỗi trung thực của Hải khi lỡ làm rách trang truyện:', 'Em xin lỗi cô vì lỡ làm rách trang sách, em xin dán lại cẩn thận ạ!', ['Quyển truyện tranh có bìa màu xanh.', 'Thư viện trường mở cửa mỗi sáng.'], 'Chọn lời nhận lỗi ngoan ngoãn, có trách nhiệm.'],
  [28, 'Chú bé chăn cừu', 'Chọn lời khuyên chân thành giúp chú bé sửa lỗi nói dối:', 'Hãy luôn nói thật để giữ trọn niềm tin yêu của mọi người nhé!', ['Đàn cừu gặm cỏ trên sườn đồi.', 'Các bác nông dân làm đồng sớm.'], 'Chọn lời khuyên sâu sắc, tích cực.'],
  [28, 'Bạn Lan thân mến', 'Chọn lời xin lỗi của Mai khi lỡ làm rơi mất cục tẩy mượn:', 'Mình xin lỗi Lan vì lỡ làm mất tẩy, mình gửi tặng bạn tẩy mới nhé!', ['Cục tẩy mới có hình ngôi sao.', 'Hộp bút đặt gọn trên mặt bàn.'], 'Chọn lời xin lỗi chân thành, biết nhận trách nhiệm.'],
  [28, 'Mẹ yêu quý', 'Chọn lời hứa thật thà của bé Ly khi mải chơi quên làm bài:', 'Con xin lỗi mẹ, con sẽ ngồi vào bàn hoàn thành hết bài ngay ạ!', ['Đèn bàn học chiếu ánh sáng dịu.', 'Đồng hồ trên tường chỉ tám giờ.'], 'Chọn lời nhận lỗi và hứa sửa sai ngay.'],
  [28, 'Bạn Kiên hòa nhã', 'Chọn lời cảm ơn của Nam khi Kiên nhặt hộp bút giúp không trêu chọc:', 'Cảm ơn Kiên thật tốt bụng, nụ cười của cậu làm mình vui quá!', ['Hộp bút bằng vải có khóa kéo.', 'Sàn lớp học mới quét rất sạch.'], 'Chọn câu cảm ơn ấm áp tình bạn.'],
  [28, 'Ngọn núi thung lũng', 'Chọn lời gọi yêu thương gửi vách núi để nhận lại tiếng vọng đẹp:', 'Tôi yêu quý bạn lắm, chúc thung lũng mãi xanh tươi!', ['Thung lũng nằm giữa hai dãy núi.', 'Con đường mòn uốn lượn bên suối.'], 'Chọn câu nói dịu dàng, tích cực.'],
  [28, 'Cây ước mơ lớp 1', 'Chọn lời hứa ý nghĩa treo lên cây ước mơ cuối tuần 28:', 'Em hứa luôn sống trung thực và nói lời dịu dàng với mọi người!', ['Cành cây ước mơ làm bằng giấy màu.', 'Những chiếc thẻ nhỏ buộc dây ruy băng.'], 'Chọn lời hứa đẹp gắn với bài học Tuần 28.'],
  [28, 'Bạn bè lớp 1C', 'Chọn lời nhắn khuyến khích dùng lời lịch sự hằng ngày:', 'Chúng mình hãy luôn nói cảm ơn và xin lỗi thật chân thành nhé!', ['Lớp học có nhiều tranh vẽ đẹp.', 'Hôm nay trời có nắng vàng rực rỡ.'], 'Chọn thông điệp giao tiếp lịch sự.'],
  [28, 'Mẹ kính yêu', 'Chọn lời cảm ơn gửi mẹ đã dạy bài học Tiếng vọng của núi:', 'Con cảm ơn mẹ đã dạy con biết trao đi yêu thương để nhận niềm vui ạ!', ['Buổi chiều thung lũng rất mát mẻ.', 'Ngọn núi cao in bóng trên nền trời.'], 'Chọn câu cảm ơn ấm áp gửi mẹ.'],

  // TUẦN 29: Thiên nhiên kì thú
  [29, 'Đàn chim Hải âu', 'Chọn lời chúc dễ thương gửi loài chim của biển cả:', 'Chúc đàn hải âu mãi sải cánh khỏe mạnh trên đại dương xanh!', ['Cánh chim hải âu dài và trắng muốt.', 'Mặt biển rộng có nhiều con sóng nhỏ.'], 'Chọn lời chúc yêu thương thiên nhiên.'],
  [29, 'Các bác ngư dân', 'Chọn lời chúc gửi các bác thủy thủ chuẩn bị ra khơi:', 'Cháu chúc các bác ra khơi trời yên biển lặng và thật nhiều cá!', ['Con tàu đánh cá sơn màu xanh đỏ.', 'Bến cảng tấp nập lúc bình minh.'], 'Chọn lời chúc tốt lành gửi người đi biển.'],
  [29, 'Chú Hổ rừng xanh', 'Chọn lời nhắn thể hiện tình yêu bảo vệ chúa tể rừng xanh:', 'Chúng em sẽ bảo vệ rừng xanh để nhà của hổ mãi bình yên!', ['Bộ lông hổ có những vằn màu đen.', 'Dòng suối trong rừng nước rất mát.'], 'Chọn thông điệp bảo vệ động vật hoang dã.'],
  [29, 'Chiếc Cầu vồng bảy sắc', 'Chọn lời khen ngợi vẻ đẹp kỳ diệu của cầu vồng sau mưa:', 'Cầu vồng bảy sắc rực rỡ quá, cảm ơn thiên nhiên thật kỳ diệu!', ['Cơn mưa rào vừa rơi ngoài sân.', 'Bầu trời phía đông hửng nắng vàng.'], 'Chọn câu cảm thán khen vẻ đẹp thiên nhiên.'],
  [29, 'Các chú kiểm lâm', 'Chọn lời cảm ơn gửi các chú ngày đêm bảo vệ khu bảo tồn:', 'Cháu cảm ơn các chú đã vất vả giữ gìn rừng xanh và muôn thú ạ!', ['Khu rừng đại ngàn có nhiều cây cổ thụ.', 'Con đường tuần tra đi qua sườn đồi.'], 'Chọn lời cảm ơn lễ phép gửi người bảo vệ rừng.'],
  [29, 'Bạn Lan thích vẽ', 'Chọn lời khen khi Lan vẽ bức tranh cầu vồng đủ bảy màu:', 'Bức tranh cầu vồng của Lan rực rỡ và đúng bảy sắc quá!', ['Hộp sáp màu để ngay ngắn trên bàn.', 'Tờ giấy vẽ hình chữ nhật trắng tinh.'], 'Chọn lời khen chân thành gửi bạn.'],
  [29, 'Cô giáo chủ nhiệm', 'Chọn lời cảm ơn cô đã giải thích bí mật về bảy sắc cầu vồng:', 'Em cảm ơn cô đã giúp chúng em hiểu thêm điều kỳ thú về thiên nhiên ạ!', ['Hành lang lớp học nhìn ra sân trường.', 'Trời sau cơn mưa thật mát mẻ.'], 'Chọn câu cảm ơn lễ phép gửi cô giáo.'],
  [29, 'Bố yêu thương', 'Chọn lời cảm ơn bố sau buổi xem phim tài liệu thiên nhiên:', 'Con cảm ơn bố đã cùng con khám phá thế giới rừng biển kỳ thú ạ!', ['Phòng khách tối thứ Bảy thật ấm áp.', 'Màn hình chiếu cảnh đại dương bao la.'], 'Chọn câu cảm ơn ấm áp gửi bố.'],
  [29, 'Các bạn yêu thiên nhiên', 'Chọn lời kêu gọi cùng chung tay bảo vệ biển và rừng:', 'Chúng mình hãy giữ biển xanh rừng sạch để chim thú luôn vui nhé!', ['Cơn gió biển thổi mát rượi buổi chiều.', 'Đám mây trắng trôi trên bầu trời cao.'], 'Chọn lời kêu gọi bảo vệ môi trường.'],
  [29, 'Chú Hổ con khu bảo tồn', 'Chọn lời chúc dễ thương gửi chú hổ con đang lớn lên an toàn:', 'Chúc hổ con mau lớn khỏe và sống hạnh phúc giữa rừng xanh nhé!', ['Lớp đệm dưới chân hổ rất êm nhẹ.', 'Bụi cỏ cao đung đưa theo gió.'], 'Chọn lời chúc đáng yêu gửi loài vật quý.'],

  // TUẦN 30: Thiên nhiên kì thú
  [30, 'Cây Liễu dẻo dai', 'Chọn lời khen ngợi gửi cây liễu vượt qua cơn bão lớn:', 'Cây liễu thật dẻo dai và kiên cường, đáng khâm phục quá!', ['Bờ hồ nước phẳng lặng màu xanh biếc.', 'Cơn bão lớn đã đi qua đêm trước.'], 'Chọn lời khen phẩm chất dẻo dai của cây liễu.'],
  [30, 'Chim Họa mi', 'Chọn lời khen gửi họa mi sau tiết mục hót trong hội thi:', 'Giọng hót của họa mi trong trẻo và hay tuyệt vời quá!', ['Cành thông cao đung đưa theo gió.', 'Sân khấu rừng xanh trang trí hoa lá.'], 'Chọn câu khen ngợi giọng hót của bạn.'],
  [30, 'Chú Công múa đẹp', 'Chọn lời chúc mừng gửi chú công xòe đuôi rực rỡ:', 'Chúc mừng chú công, điệu múa của bạn thật lộng lẫy và duyên dáng!', ['Ánh nắng chiếu xuống bãi cỏ xanh.', 'Khán giả ngồi quanh gốc cây cổ thụ.'], 'Chọn câu khen ngợi tiết mục múa đẹp.'],
  [30, 'Bác sĩ Chim gõ kiến', 'Chọn lời cảm ơn gửi chú gõ kiến bắt sâu bảo vệ cây rừng:', 'Cảm ơn chú gõ kiến chăm chỉ giúp khu rừng luôn xanh khỏe nhé!', ['Chiếc mỏ của gõ kiến rất cứng chắc.', 'Thân cây gỗ cao vút lên trời xanh.'], 'Chọn lời cảm ơn công việc có ích của gõ kiến.'],
  [30, 'Bác Voi khỏe mạnh', 'Chọn lời cảm ơn gửi bác voi đã nhấc cành cây đổ mở lối đi:', 'Cảm ơn bác voi tốt bụng đã giúp hội thi diễn ra thuận lợi ạ!', ['Cành cây lớn đổ ngang con đường.', 'Bác voi có chiếc vòi rất khỏe mạnh.'], 'Chọn lời cảm ơn lễ phép gửi bác voi.'],
  [30, 'Cây Cổ thụ bên hồ', 'Chọn lời động viên ấm áp khi cây cổ thụ biết nhận lỗi với liễu:', 'Thật quý khi bác cổ thụ biết tôn trọng và khen ngợi sự dẻo dai của bạn!', ['Hàng liễu soi bóng xuống mặt hồ.', 'Sáng hôm sau trời quang mây tạnh.'], 'Chọn câu khen tinh thần biết lắng nghe, sửa sai.'],
  [30, 'Chú Sóc nâu nhanh nhẹn', 'Chọn lời khen gửi sóc nâu sau màn chuyền cành biểu diễn:', 'Sóc nâu chuyền cành thoăn thoắt và tài tình quá, chúc mừng cậu!', ['Hạt dẻ chín nằm đầy trong giỏ nhỏ.', 'Rừng thông có nhiều tán cây cao lớn.'], 'Chọn câu khen ngợi tài năng của sóc nâu.'],
  [30, 'Bác Gấu giám khảo', 'Chọn lời cảm ơn gửi bác gấu đã tổ chức hội thi công bằng:', 'Cảm ơn bác gấu thông thái đã mang tới ngày hội thật vui và ý nghĩa ạ!', ['Các loài thú nắm tay múa vòng tròn.', 'Giải thưởng trang trí bằng hoa rừng.'], 'Chọn lời cảm ơn lễ phép gửi bác gấu.'],
  [30, 'Bạn Bình vẽ đẹp lớp 1C', 'Chọn lời khen tôn trọng điểm mạnh riêng của bạn cùng lớp:', 'Bức tranh của Bình đẹp quá, cậu thật có năng khiếu hội họa!', ['Bộ bút màu đặt trên góc bàn học.', 'Lớp 1C có rất nhiều bạn tài năng.'], 'Chọn câu khen chân thành tôn trọng bạn.'],
  [30, 'Tập thể muông thú rừng xanh', 'Chọn lời chúc kết thúc ngày hội tài năng rừng xanh:', 'Chúc muông thú rừng xanh mãi đoàn kết và tôn trọng tài năng của nhau!', ['Nắng xuân dịu nhẹ chiếu qua tán lá.', 'Con đường mòn dẫn ra bờ hồ mát.'], 'Chọn lời chúc đoàn kết, ý nghĩa.'],

  // TUẦN 31: Thế giới trong mắt em
  [31, 'Tia Nắng ban mai', 'Chọn lời chào buổi sáng vui tươi gửi tia nắng sớm:', 'Chào tia nắng vàng tinh nghịch, cảm ơn bạn đã gọi mình thức dậy!', ['Rèm cửa sổ có màu xanh nhạt.', 'Đồng hồ báo thức chỉ sáu giờ sáng.'], 'Chọn câu chào buổi sáng đầy năng lượng.'],
  [31, 'Mẹ hiền kiên nhẫn', 'Chọn lời cảm ơn mẹ đã giải đáp trăm câu hỏi thú vị của bé:', 'Con cảm ơn mẹ đã luôn kiên nhẫn giải thích mọi điều hay cho con ạ!', ['Quả bóng tròn và chiếc đèn pin nhỏ.', 'Buổi tối bầu trời có nhiều ngôi sao.'], 'Chọn câu cảm ơn ấm áp gửi mẹ.'],
  [31, 'Bố yêu quý', 'Chọn lời cảm ơn khi bố tặng quyển sách Mười vạn câu hỏi vì sao:', 'Con cảm ơn bố đã tặng quyển sách thú vị, con sẽ đọc thật chăm ạ!', ['Quyển sách mới có nhiều tranh màu.', 'Kệ sách kê ngay cạnh bàn học.'], 'Chọn lời cảm ơn lễ phép gửi bố.'],
  [31, 'Ông nội kính yêu', 'Chọn lời chúc sáng Chủ Nhật khi cùng ông tưới hoa ban công:', 'Cháu chúc ông buổi sáng thật vui khỏe bên vườn hoa đẹp ạ!', ['Hoa mười giờ sắp nở trên ban công.', 'Bình nước mát đặt cạnh chậu hoa.'], 'Chọn lời chúc buổi sáng ấm áp gửi ông.'],
  [31, 'Bạn Minh giàu trí tưởng tượng', 'Chọn lời khen bức tranh đám mây hình chú voi của Minh:', 'Bức tranh đám mây của cậu sáng tạo và đáng yêu quá!', ['Tờ giấy trắng trải phẳng trên bàn.', 'Bầu trời sáng nay trong xanh lắm.'], 'Chọn câu khen ngợi sự sáng tạo của bạn.'],
  [31, 'Đàn chim sẻ mái ngói', 'Chọn lời chào dễ thương gửi đàn chim hót đón bình minh:', 'Chào đàn chim sẻ, tiếng hót của các bạn làm ngày mới thật vui!', ['Mái ngói đỏ phản chiếu ánh nắng sớm.', 'Ngoài phố xe cộ bắt đầu đi lại.'], 'Chọn lời chào hồn nhiên đón ngày mới.'],
  [31, 'Bạn nhỏ nửa bên kia Trái Đất', 'Chọn lời chúc thân thiện gửi các bạn nhỏ phương xa khi nắng sang:', 'Chúc các bạn phương xa một ngày mới tràn ngập ánh nắng và niềm vui!', ['Trái Đất quay tròn quanh mặt trời.', 'Bầu trời tối có ánh trăng dịu nhẹ.'], 'Chọn lời chúc dễ thương giàu trí tưởng tượng.'],
  [31, 'Bạn Vy lớp 1', 'Chọn lời khen ước mơ trồng hoa trong giấc mơ của bạn Vy:', 'Giấc mơ hóa cô tiên trồng hoa của cậu thật đẹp và trong sáng!', ['Giờ Tiếng Việt hôm nay rất sôi nổi.', 'Cả lớp ngồi nghe rất chăm chú.'], 'Chọn câu khen giấc mơ đẹp của bạn.'],
  [31, 'Hạt sương sớm trên lá', 'Chọn lời nhắn ngợi khen vẻ đẹp tinh khiết của hạt sương:', 'Hạt sương long lanh như ngọc làm khu vườn buổi sáng đẹp quá!', ['Ngọn cỏ xanh ướt nhẹ hơi sương.', 'Mặt trời đang nhô lên sau hàng cây.'], 'Chọn câu cảm thán yêu vẻ đẹp sớm mai.'],
  [31, 'Bà ngoại thân yêu', 'Chọn lời chúc buổi sáng khi bé ra vườn nhặt lá giúp bà:', 'Cháu chào bà buổi sáng, cháu chúc bà luôn khỏe mạnh và vui vẻ ạ!', ['Khu vườn buổi sáng không khí trong lành.', 'Nụ hoa hồng đang từ từ hé cánh.'], 'Chọn lời chào chúc lễ phép gửi bà.'],

  // TUẦN 32: Thế giới trong mắt em
  [32, 'Bà ngoại thân thương', 'Chọn lời nhắn gửi bà ngoại sau buổi trưa nghe bà hát ru:', 'Cháu yêu lời ru ngọt ngào của bà lắm, cháu chúc bà luôn mạnh khỏe ạ!', ['Chiếc võng tre buộc dưới hiên mát.', 'Ngoài vườn tiếng ve kêu râm ran.'], 'Chọn lời bày tỏ tình cảm ấm áp với bà.'],
  [32, 'Ông ngoại kính mến', 'Chọn lời cảm ơn ông đưa bé ra bờ đê ngắm đàn cò trắng:', 'Cháu cảm ơn ông đã đưa cháu ngắm cảnh quê hương thật bình yên ạ!', ['Cánh đồng lúa xanh trải dài tít tắp.', 'Lũy tre xanh đứng ngay đầu làng.'], 'Chọn câu cảm ơn lễ phép gửi ông ngoại.'],
  [32, 'Cây Phượng sân trường', 'Chọn lời nhắn gửi cây phượng nở đỏ rực đón mùa hè:', 'Cảm ơn cây phượng đã tỏa bóng mát và lưu giữ kỷ niệm lớp 1!', ['Thân cây phượng to hai bạn ôm xuể.', 'Những cánh hoa đỏ rơi trên sân gạch.'], 'Chọn câu bày tỏ tình cảm lưu luyến tuổi học trò.'],
  [32, 'Mẹ đảm đang', 'Chọn lời cảm ơn mẹ khi mẹ pha nước chanh và cắt dưa hấu mát:', 'Con cảm ơn mẹ đã chuẩn bị nước mát và dưa hấu thật ngon ạ!', ['Quả dưa hấu vỏ xanh ruột đỏ mọng.', 'Ngoài trời nắng trưa vàng rực rỡ.'], 'Chọn lời cảm ơn ngọt ngào gửi mẹ.'],
  [32, 'Bạn Mai và bạn Cúc', 'Chọn lời khen cánh bướm hoa phượng hai bạn ép trong sổ:', 'Cánh bướm hoa phượng của hai cậu khéo tay và đáng yêu quá!', ['Quyển sổ tay nhỏ có bìa màu vàng.', 'Tháng Năm hoa phượng nở rất nhiều.'], 'Chọn câu khen sự khéo léo của bạn.'],
  [32, 'Bạn Tuấn vẽ tranh quê hương', 'Chọn lời khen bức tranh đàn cò và lũy tre của bạn Tuấn:', 'Bức tranh quê hương của Tuấn thật đẹp và giàu tình cảm!', ['Hộp sáp màu xếp gọn góc bàn.', 'Cánh cò trắng vẽ nổi bật giữa nền xanh.'], 'Chọn câu khen ngợi bức tranh của bạn.'],
  [32, 'Đàn Cò trắng quê hương', 'Chọn lời nhắn yêu thiên nhiên gửi đàn cò bay trên đồng lúa:', 'Chúc đàn cò trắng mãi bình yên bay lượn trên cánh đồng quê em!', ['Hoàng hôn buông nhẹ xuống chân trời.', 'Làn gió chiều thổi mát rượi bờ đê.'], 'Chọn lời nhắn giàu tình yêu quê hương.'],
  [32, 'Bạn cùng lớp dịp tháng Năm', 'Chọn lời cổ vũ bạn cùng ôn tập thật tốt khi hoa phượng nở:', 'Chúng mình cùng cố gắng ôn bài thật chăm để đón mùa hè vui nhé!', ['Tiếng ve sầu ngân trên vòm lá cao.', 'Lớp học mở cửa đón gió mát lành.'], 'Chọn lời động viên học tập cuối năm.'],
  [32, 'Em nhỏ ngày nắng hè', 'Chọn lời nhắc nhở giữ sức khỏe gửi em vào buổi trưa hè:', 'Em nhớ đội mũ khi ra nắng và ngủ trưa đầy đủ để luôn khỏe nhé!', ['Chiếc mũ rộng vành treo trên móc.', 'Bình nước lọc đặt gọn trên bàn ăn.'], 'Chọn lời quan tâm chăm sóc sức khỏe cho em.'],
  [32, 'Quê hương yêu dấu', 'Chọn câu nhắn bày tỏ tình yêu cánh đồng lúa và lũy tre làng:', 'Em yêu cánh đồng xanh, cánh cò trắng và buổi trưa hè quê hương!', ['Giàn mướp xanh che mát khoảng hiên.', 'Chú mèo mướp đang nằm ngủ lim dim.'], 'Chọn câu bày tỏ tình cảm sâu đậm với quê hương.'],

  // TUẦN 33: Đất nước con người
  [33, 'Các chú Lính cứu hỏa', 'Chọn lời tri ân kính trọng gửi các chú lính cứu hỏa dũng cảm:', 'Cháu kính chúc các chú lính cứu hỏa luôn mạnh khỏe và bình an ạ!', ['Xe chữa cháy sơn màu đỏ nổi bật.', 'Vòi phun nước đặt gọn trên thân xe.'], 'Chọn lời chúc trang trọng, biết ơn gửi các chú.'],
  [33, 'Chú Minh đội phòng cháy', 'Chọn lời cảm ơn chú đã đến trường dạy kỹ năng thoát hiểm:', 'Chúng cháu cảm ơn chú đã dạy bài học phòng cháy thật bổ ích ạ!', ['Số điện thoại báo cháy là 114.', 'Chiếc khăn ẩm dùng che mũi miệng.'], 'Chọn lời cảm ơn lễ phép sau buổi học ngoại khóa.'],
  [33, 'Bạn Quân mơ làm cứu hỏa', 'Chọn lời chúc cổ vũ ước mơ đẹp của bạn Quân:', 'Chúc ước mơ làm lính cứu hỏa dũng cảm của cậu thành hiện thực nhé!', ['Giờ sinh hoạt lớp hôm nay rất vui.', 'Mỗi bạn đều có một ước mơ riêng.'], 'Chọn lời chúc khích lệ ước mơ của bạn.'],
  [33, 'Bạn Hà mơ làm bác sĩ', 'Chọn lời động viên ước mơ chăm sóc sức khỏe của bạn Hà:', 'Chúc Hà học thật giỏi để sau này trở thành bác sĩ tài đức nhé!', ['Chiếc áo choàng trắng của bác sĩ.', 'Phòng khám sạch sẽ và sáng sủa.'], 'Chọn câu chúc ý nghĩa cho ước mơ của Hà.'],
  [33, 'Bạn Đức mơ làm đầu bếp', 'Chọn lời nhắn dễ thương ủng hộ ước mơ đầu bếp của Đức:', 'Chúc Đức sau này nấu thật nhiều món ăn ngon cho gia đình nhé!', ['Gian bếp gọn gàng nhiều nồi chảo.', 'Món canh mẹ nấu luôn rất thơm.'], 'Chọn lời động viên vui tươi gửi bạn.'],
  [33, 'Bạn Khoa mơ làm kiến trúc sư', 'Chọn lời chúc gửi bạn Khoa muốn thiết kế trường đẹp vùng cao:', 'Ước mơ xây trường đẹp cho em nhỏ của cậu thật tuyệt, cố lên nhé!', ['Bức vẽ cây cầu có nét kẻ rất thẳng.', 'Khoa rất chăm học môn Toán và Vẽ.'], 'Chọn lời khen và khích lệ ước mơ nhân ái.'],
  [33, 'Bạn Thảo mơ làm bác sĩ thú y', 'Chọn lời khen gửi tấm lòng yêu động vật của bạn Thảo:', 'Thảo thật nhân hậu, chúc cậu sau này trở thành bác sĩ thú y giỏi!', ['Quyển sách ảnh có hình chó mèo xinh.', 'Bố mẹ rất ủng hộ ước mơ của Thảo.'], 'Chọn câu khen và chúc mừng ước mơ của bạn.'],
  [33, 'Bạn Chi mơ làm cô giáo', 'Chọn lời cổ vũ bạn Chi đang chăm chỉ rèn chữ mỗi ngày:', 'Chúc Chi giữ vững nét chữ đẹp và sớm thực hiện ước mơ làm cô giáo!', ['Trang vở ô ly viết thẳng hàng ngay ngắn.', 'Bút mực đặt gọn trong hộp bút.'], 'Chọn lời cổ vũ ấm áp gửi bạn.'],
  [33, 'Bố yêu thương', 'Chọn lời khen ấm áp khi thấy bố chủ động nhường đường xe cứu hỏa:', 'Bố thật gương mẫu khi luôn nhường đường cho xe cứu hỏa làm nhiệm vụ!', ['Xe cứu hỏa bật đèn nhấp nháy đỏ.', 'Đường phố buổi sáng đông người qua lại.'], 'Chọn câu bày tỏ sự tự hào về việc làm văn minh của bố.'],
  [33, 'Mọi người lao động', 'Chọn lời tri ân gửi tất cả các cô chú làm nghề có ích:', 'Chúng cháu biết ơn và tôn trọng tất cả các cô chú lao động ạ!', ['Thành phố có nhiều công trình mới.', 'Mỗi buổi sáng mọi người đều đi làm.'], 'Chọn lời tri ân giàu tính nhân văn.'],

  // TUẦN 34: Đất nước con người + GDĐP Đà Nẵng
  [34, 'Bà con vùng cao Sa Pa', 'Chọn lời cảm ơn gửi đồng bào tạo nên ruộng bậc thang tuyệt đẹp:', 'Cháu kính chúc bà con Sa Pa luôn mạnh khỏe và vụ mùa bội thu ạ!', ['Ruộng bậc thang uốn lượn quanh sườn núi.', 'Mùa thu lúa chín nhuộm màu vàng óng.'], 'Chọn lời chúc trân trọng gửi bà con vùng cao.'],
  [34, 'Du khách đến biển Mỹ Khê', 'Chọn lời chào đón thân thiện gửi du khách đến Đà Nẵng:', 'Chào mừng quý khách đến thăm bãi biển Mỹ Khê xanh sạch đẹp của Đà Nẵng!', ['Biển Mỹ Khê thuộc phường An Hải.', 'Bờ cát trắng mịn trải dọc mặt biển.'], 'Chọn lời chào hiếu khách, tự hào quê hương.'],
  [34, 'Cô hướng dẫn viên di tích', 'Chọn lời cảm ơn gửi cô hướng dẫn tại Thành Điện Hải:', 'Chúng em cảm ơn cô đã kể chuyện lịch sử Thành Điện Hải thật xúc động ạ!', ['Thành Điện Hải ở phường Hải Châu.', 'Tường thành cổ có hào nước bao quanh.'], 'Chọn lời cảm ơn lễ phép sau chuyến tham quan.'],
  [34, 'Các anh hùng liệt sĩ', 'Chọn dòng chữ trang nghiêm bày tỏ lòng biết ơn nhân ngày tưởng niệm:', 'Chúng cháu đời đời ghi nhớ công ơn của các anh hùng đã bảo vệ Tổ quốc!', ['Bó hoa cúc vàng đặt trang trọng trên đài.', 'Bầu trời sáng hôm ấy rất trong xanh.'], 'Chọn câu văn trang trọng thể hiện đạo lý nhớ ơn.'],
  [34, 'Bạn Tùng giữ biển sạch', 'Chọn lời khen gửi bé Tùng biết thu gom rác trên bãi biển Mỹ Khê:', 'Tùng thật văn minh, cảm ơn cậu đã giúp bãi biển quê mình luôn sạch!', ['Thùng rác đặt ngay gần lối lên bờ.', 'Sóng biển vỗ nhẹ vào bãi cát trắng.'], 'Chọn câu khen ý thức bảo vệ môi trường biển.'],
  [34, 'Các bác ngư dân biển Đà Nẵng', 'Chọn lời chúc gửi những con thuyền cá cập bờ lúc bình minh:', 'Cháu chúc các bác ngư dân luôn bình an và đầy ắp cá tươi mỗi chuyến đi!', ['Mặt trời đỏ rực nhô lên từ chân trời.', 'Từng chiếc thuyền gỗ neo đậu trên sóng.'], 'Chọn lời chúc ấm áp gửi người lao động biển.'],
  [34, 'Bà nội kính yêu', 'Chọn lời hứa của bé sau khi nghe câu tục ngữ Uống nước nhớ nguồn:', 'Cháu hứa luôn hiếu thảo và biết ơn công lao của ông bà, bố mẹ ạ!', ['Buổi tối ngoài sân gió thổi rất mát.', 'Bà ngồi trên ghế mây trò chuyện cùng cháu.'], 'Chọn lời hứa lễ phép thể hiện lòng biết ơn.'],
  [34, 'Thành phố Đà Nẵng thân yêu', 'Chọn lời nhắn bày tỏ niềm tự hào về quê hương Đà Nẵng:', 'Em tự hào về biển Mỹ Khê, Thành Điện Hải và sẽ học giỏi xây dựng quê hương!', ['Thành phố có nhiều cây cầu đẹp.', 'Học sinh lớp 1 chăm chú ghi chép bài.'], 'Chọn câu văn bộc lộ tình yêu quê hương rõ nét.'],
  [34, 'Bạn bè khắp ba miền', 'Chọn lời nhắn tự hào về non sông Việt Nam tươi đẹp:', 'Đất nước Việt Nam ta thật đẹp giàu, chúng mình hãy cùng gìn giữ nhé!', ['Tập ảnh phong cảnh có nhiều bức hình.', 'Từ núi cao đến biển xanh đều rực rỡ.'], 'Chọn thông điệp yêu Tổ quốc thân thương.'],
  [34, 'Mọi du khách yêu biển', 'Chọn lời nhắc văn minh cùng bảo vệ du lịch biển Việt Nam:', 'Hãy bỏ rác đúng nơi quy định để bãi biển Việt Nam mãi xanh trong nhé!', ['Bờ biển nước ta trải dài Bắc Nam.', 'Làn nước biển mùa hè mát và trong veo.'], 'Chọn lời nhắn nâng cao ý thức giữ gìn cảnh đẹp.'],

  // TUẦN 35: Ôn tập cuối năm học
  [35, 'Cô giáo chủ nhiệm lớp 1', 'Chọn lời tri ân ấm áp gửi cô giáo vào ngày tổng kết năm học:', 'Em cảm ơn cô đã tận tình dạy dỗ và yêu thương chúng em suốt lớp 1 ạ!', ['Sân trường rợp sắc hoa phượng đỏ.', 'Tấm bưu thiếp có đủ chữ ký cả lớp.'], 'Chọn câu bày tỏ lòng biết ơn sâu sắc với cô.'],
  [35, 'Bạn thân ngày chia tay lớp 1', 'Chọn lời chúc kỳ nghỉ hè vui vẻ gửi bạn thân cùng lớp:', 'Chúc bạn kỳ nghỉ hè thật vui khỏe, an toàn và đọc nhiều sách hay nhé!', ['Bức ảnh chụp chung đặt trên góc bàn.', 'Tiếng trống tổng kết vừa vang lên.'], 'Chọn lời chúc chia tay mùa hè ấm áp.'],
  [35, 'Bố mẹ kính yêu', 'Chọn lời cảm ơn bố mẹ đã luôn đồng hành suốt năm học lớp 1:', 'Con cảm ơn bố mẹ luôn động viên giúp con hoàn thành tốt năm lớp 1 ạ!', ['Giấy khen học sinh xuất sắc trang trọng.', 'Quyển vở tập viết sạch đẹp từng trang.'], 'Chọn câu cảm ơn chân thành gửi bố mẹ.'],
  [35, 'Các em nhỏ vùng khó khăn', 'Chọn lời nhắn yêu thương kèm bộ sách lớp 1 gửi tặng các em:', 'Chúc các em học thật vui và gặt hái nhiều bông hoa điểm mười nhé!', ['Những quyển sách giáo khoa bọc bìa mới.', 'Thùng sách đóng gói rất vuông vắn.'], 'Chọn lời chúc ấm áp tinh thần sẻ chia.'],
  [35, 'Bạn Minh Vở sạch chữ đẹp', 'Chọn lời chúc mừng khi vở của bạn Minh được trưng bày cuối năm:', 'Chúc mừng Minh nhé, chữ của cậu thật tròn trịa và đáng ngưỡng mộ!', ['Góc trưng bày đặt ngay phía cuối lớp.', 'Trang vở viết thẳng hàng ngay ngắn.'], 'Chọn câu chúc mừng chân thành cho thành tích của bạn.'],
  [35, 'Bạn Lan đọc diễn cảm', 'Chọn lời khen sau khi Lan đọc bài thơ Quạt cho bà ngủ thật hay:', 'Lan đọc thơ ngọt ngào và truyền cảm quá, chúng mình rất thích!', ['Tiết ôn tập cuối năm diễn ra vui vẻ.', 'Cả lớp lắng nghe chăm chú từng câu.'], 'Chọn câu khen ngợi phần thể hiện của bạn.'],
  [35, 'Tập thể lớp 1B chăm ngoan', 'Chọn lời khen gửi cả lớp đã dọn phòng học sạch bóng ngày chia tay:', 'Các bạn thật tự giác, phòng học sạch tinh tươm đón khóa em nhỏ rồi!', ['Chiếc bảng xanh lau sạch không vết phấn.', 'Bàn ghế xếp thành bốn dãy thẳng hàng.'], 'Chọn lời khen tinh thần trách nhiệm của cả lớp.'],
  [35, 'Ông bà ở quê', 'Chọn lời nhắn háo hức gửi ông bà trước kỳ nghỉ hè về thăm:', 'Cháu sắp được nghỉ hè về thăm ông bà rồi, cháu nhớ ông bà nhiều lắm ạ!', ['Ba quyển truyện tranh xếp sẵn trong cặp.', 'Kỳ nghỉ hè năm nay rất được mong chờ.'], 'Chọn lời nhắn ngọt ngào gửi ông bà.'],
  [35, 'Thầy cô trường Tiểu học', 'Chọn lời chúc mùa hè bình an gửi tất cả thầy cô giáo:', 'Chúng em kính chúc thầy cô kỳ nghỉ hè thật nhiều sức khỏe và niềm vui ạ!', ['Hành lang trường học mùa hè rất yên ả.', 'Cây bàng góc sân tỏa tán lá xanh.'], 'Chọn câu chúc kính trọng gửi thầy cô.'],
  [35, 'Chính bản thân em', 'Chọn lời nhắn khích lệ bản thân sẵn sàng bước lên lớp 2:', 'Cố lên nhé, hãy giữ vững thói quen chăm ngoan để đón lớp 2 rực rỡ!', ['Sách Tiếng Việt tập hai đã học xong.', 'Năm học lớp 1 để lại bao kỷ niệm đẹp.'], 'Chọn câu tự khích lệ đầy tự tin cho năm học mới.'],
];

export const TV20_WEEKLY_HK2: WeeklyPostcardItem[] = TV20_RAW.map(
  ([week, receiver, prompt, correctAnswer, distractors, hint], idx) => {
    const opts = [correctAnswer, distractors[0], distractors[1]];
    const rot = idx % 3;
    const rotated = [...opts.slice(rot), ...opts.slice(0, rot)];
    return {
      id: `pc-hk2-w${week}-${(idx % 10) + 1}`,
      receiver,
      prompt,
      options: rotated,
      correctAnswer,
      hint,
      week,
      semester: 'hk2',
    };
  }
);
