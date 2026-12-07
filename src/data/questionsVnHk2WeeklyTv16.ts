/**
 * Ngân hàng câu hỏi chuẩn hóa theo từng tuần (Tuần 19–35) – Tiếng Việt lớp 1 Học kì II
 * Bộ sách: Kết nối tri thức với cuộc sống
 * Trò chơi: tv-16 (Vượt thử thách Tiếng Việt – Mức độ Vận dụng) – 17 tuần × 10 = 170 câu.
 */

export interface WeeklyChallengeItem {
  id: string;
  prompt: string;
  correctAnswer: string;
  options: string[];
  hint: string;
  week: number;
  semester: 'hk2';
}

function rotateOptions(opts: string[], idx: number): string[] {
  const rot = idx % opts.length;
  return [...opts.slice(rot), ...opts.slice(0, rot)];
}

const TV16_RAW: Array<[number, string, string, [string, string, string, string], string]> = [
  // TUẦN 19: Tôi và các bạn (Tôi là học sinh lớp 1, Đôi tai xấu xí, Bạn của gió)
  [19, 'Trong bài "Đôi tai xấu xí", vì sao thỏ con lại tự hào về đôi tai dài của mình?', 'Vì tai thính giúp nghe rõ tiếng gọi', ['Vì tai thính giúp nghe rõ tiếng gọi', 'Vì đôi tai giúp thỏ bay lên trời', 'Vì đôi tai đổi màu theo mùa', 'Vì đôi tai che mưa thay ô'], 'Nhớ lại lợi ích đặc biệt của đôi tai dài giúp thỏ tìm về với gia đình.'],
  [19, 'Loại máy bay nào có nhiệm vụ chở hành khách đi lại giữa các vùng miền?', 'Máy bay dân sự', ['Máy bay dân sự', 'Máy bay quân sự', 'Thuyền buồm gỗ', 'Tàu ngầm biển sâu'], 'Phân biệt phương tiện hàng không phục vụ đi lại của người dân với mục đích quốc phòng.'],
  [19, 'Từ nào sau đây viết ĐÚNG chính tả trong chủ điểm Tuần 19?', 'chong chóng', ['chong chóng', 'trong tróng', 'xong xóng', 'sông sóng'], 'Nhớ lại tên món đồ chơi quay tít khi gặp gió.'],
  [19, 'Trong bài "Bạn của gió", vật nào quay tít thật vui khi gió thổi qua?', 'Chiếc chong chóng', ['Chiếc chong chóng', 'Chiếc cặp sách', 'Quyển vở ô ly', 'Cục tẩy trắng'], 'Nghĩ tới món đồ chơi nhiều cánh gắn trên que nhỏ gặp gió là quay.'],
  [19, 'Từ nào trái nghĩa với từ "xấu xí"?', 'Xinh đẹp', ['Xinh đẹp', 'Nặng nề', 'Chậm chạp', 'Lạnh lẽo'], 'Tìm từ dùng để khen ngợi vẻ ngoài dễ thương, ưa nhìn.'],
  [19, 'Trong các từ sau, từ nào chỉ hoạt động của học sinh lớp 1?', 'Đọc sách', ['Đọc sách', 'Hộp bút', 'Cái bảng', 'Quyển vở'], 'Phân biệt từ chỉ hành động với các từ chỉ đồ vật.'],
  [19, 'Câu nào dưới đây giới thiệu đúng về bản thân học sinh lớp 1?', 'Tôi là học sinh lớp 1.', ['Tôi là học sinh lớp 1.', 'Tôi là một cơn gió.', 'Tôi là chiếc máy bay.', 'Tôi là cái bàn gỗ.'], 'Chọn câu giới thiệu tự nhiên, chân thật của bạn nhỏ lớp 1.'],
  [19, 'Tiếng "gió" có âm đầu là gì?', 'Âm gi', ['Âm gi', 'Âm d', 'Âm r', 'Âm ch'], 'Quan sát kỹ chữ cái đứng trước vần "o" trong tiếng đó.'],
  [19, 'Khi thấy bạn mới còn rụt rè, em nên làm gì để bạn thấy vui?', 'Chủ động làm quen và trò chuyện', ['Chủ động làm quen và trò chuyện', 'Không chơi cùng bạn nữa', 'Cười trêu khi bạn nói nhỏ', 'Bỏ đi chỗ khác ngay'], 'Chọn cách ứng xử thân thiện, đoàn kết của học sinh lớp 1.'],
  [19, 'Cuối câu kể "Đôi tai thỏ rất thính" cần đặt dấu câu nào?', 'Dấu chấm (.)', ['Dấu chấm (.)', 'Dấu chấm hỏi (?)', 'Dấu phẩy (,)', 'Dấu hai chấm (:)'], 'Câu kể thông thường kết thúc bằng dấu câu quen thuộc nào?'],

  // TUẦN 20: Tôi và các bạn (Giải thưởng tình bạn, Sinh nhật của voi con, Ôn tập)
  [20, 'Vì sao các bạn lại cùng nhau chuẩn bị bất ngờ cho voi con?', 'Vì hôm đó là sinh nhật của voi con', ['Vì hôm đó là sinh nhật của voi con', 'Vì voi con chuẩn bị đi xa', 'Vì trời sắp có cơn bão lớn', 'Vì voi con quên mang cặp'], 'Nhớ lại dịp vui đặc biệt của voi con trong bài đọc Tuần 20.'],
  [20, 'Từ nào chỉ tình cảm đẹp gắn bó giữa những người bạn?', 'Tình bạn', ['Tình bạn', 'Bàn học', 'Cửa sổ', 'Bút chì'], 'Chọn từ ghép thể hiện sự yêu thương, chia sẻ giữa các bạn nhỏ.'],
  [20, 'Trong các từ sau, từ nào viết ĐÚNG chính tả?', 'sinh nhật', ['sinh nhật', 'xinh nhật', 'sih nhật', 'xinh nhậc'], 'Chú ý phân biệt âm đầu s và x trong từ chỉ ngày ra đời.'],
  [20, 'Khi nhận được lời chúc mừng từ bạn bè, em nên đáp lại thế nào?', 'Mỉm cười và nói lời cảm ơn', ['Mỉm cười và nói lời cảm ơn', 'Im lặng quay mặt đi', 'Đòi thêm nhiều quà nữa', 'Chê món quà của bạn nhỏ'], 'Chọn cách đáp lại lịch sự và trân trọng tấm lòng của bạn.'],
  [20, 'Câu nào dưới đây là câu chúc mừng sinh nhật phù hợp nhất?', 'Chúc bạn sinh nhật thật vui vẻ nhé!', ['Chúc bạn sinh nhật thật vui vẻ nhé!', 'Hôm nay trời có nhiều mây.', 'Chiếc cặp của em màu xanh.', 'Mời bạn lấy bút chì ra.'], 'Chọn lời chúc ấm áp dành riêng cho ngày đặc biệt của bạn.'],
  [20, 'Từ nào cùng nghĩa với "giúp đỡ" bạn bè khi gặp khó khăn?', 'Hỗ trợ', ['Hỗ trợ', 'Trêu chọc', 'Quên lãng', 'Xa lánh'], 'Chọn từ thể hiện hành động chung tay nâng đỡ người khác.'],
  [20, 'Tiếng "thưởng" trong "giải thưởng" mang thanh gì?', 'Thanh hỏi', ['Thanh hỏi', 'Thanh ngã', 'Thanh sắc', 'Thanh huyền'], 'Quan sát dấu thanh đặt trên nguyên âm "ơ" trong tiếng đó.'],
  [20, 'Điều gì làm nên một "giải thưởng tình bạn" thật sự ý nghĩa?', 'Sự quan tâm và chia sẻ chân thành', ['Sự quan tâm và chia sẻ chân thành', 'Món đồ chơi thật đắt tiền', 'Sự tranh giành phần hơn', 'Chỉ chơi khi có bánh kẹo'], 'Nghĩ về giá trị tinh thần quý nhất giữa những người bạn thân.'],
  [20, 'Trong các từ sau, từ nào chỉ hoạt động diễn ra trong tiệc sinh nhật?', 'Thổi nến', ['Thổi nến', 'Cày ruộng', 'Quét sân trường', 'Đi thi chạy'], 'Chọn hành động quen thuộc bên chiếc bánh kem ngày sinh nhật.'],
  [20, 'Nếu hai bạn trong nhóm có ý kiến khác nhau, nên xử lý ra sao?', 'Bình tĩnh lắng nghe và bàn bạc cùng nhau', ['Bình tĩnh lắng nghe và bàn bạc cùng nhau', 'Cãi nhau thật to xem ai thắng', 'Không nói chuyện với nhau nữa', 'Bỏ bài tập không làm tiếp'], 'Chọn cách giải quyết văn minh giúp giữ gìn tình bạn.'],

  // TUẦN 21: Mái ấm gia đình (Nụ hôn trên bàn tay, Làm anh, Cả nhà đi chơi núi + GDĐP Đà Nẵng)
  [21, 'Trong bài "Nụ hôn trên bàn tay", mẹ tặng gì vào bàn tay bé để bé đỡ nhớ mẹ?', 'Một nụ hôn ấm áp', ['Một nụ hôn ấm áp', 'Một viên kẹo ngọt', 'Một chiếc đồng hồ nhỏ', 'Một bông hoa giấy'], 'Nhớ lại cử chỉ âu yếm của mẹ ở nhan đề bài đọc.'],
  [21, 'Theo bài thơ "Làm anh", người anh cần đối xử với em bé như thế nào?', 'Biết nhường nhịn và dỗ dành em', ['Biết nhường nhịn và dỗ dành em', 'Tranh phần bánh to hơn', 'Không cho em chơi cùng', 'Chạy đi chơi một mình'], 'Nhớ lại lời dặn trong bài thơ về trách nhiệm yêu thương em nhỏ.'],
  [21, 'Ngọn núi nào sau đây là danh thắng nổi tiếng của thành phố Đà Nẵng?', 'Núi Bà Nà', ['Núi Bà Nà', 'Núi Phú Sĩ', 'Núi Thái Sơn', 'Đỉnh Everest'], 'Chọn tên địa danh miền núi quen thuộc thuộc GDĐP Đà Nẵng Tuần 21.'],
  [21, 'Danh thắng Ngũ Hành Sơn ở Đà Nẵng gồm bao nhiêu ngọn núi đá vôi?', '5 ngọn núi', ['5 ngọn núi', '2 ngọn núi', '8 ngọn núi', '10 ngọn núi'], 'Chú ý ý nghĩa của tiếng "Ngũ" trong tên gọi danh thắng.'],
  [21, 'Từ nào sau đây viết ĐÚNG chính tả?', 'nhường nhịn', ['nhường nhịn', 'lường lịn', 'nhừơng nhịn', 'nhường nhịng'], 'Kiểm tra kỹ âm đầu và vị trí đặt dấu thanh trên chữ "ươ".'],
  [21, 'Trong các địa danh sau, đâu cũng là ngọn núi đẹp của Đà Nẵng?', 'Sơn Trà', ['Sơn Trà', 'Hồ Hoàn Kiếm', 'Chợ Đồng Xuân', 'Cầu Long Biên'], 'Nhớ lại các ngọn núi Đà Nẵng học trong bài "Cả nhà đi chơi núi".'],
  [21, 'Từ nào chỉ người thân trong gia đình?', 'Anh trai', ['Anh trai', 'Thước kẻ', 'Cánh diều', 'Hàng cây'], 'Chọn từ gọi thành viên ruột thịt trong mái ấm của bé.'],
  [21, 'Khi đi chơi núi cùng gia đình, việc nào dưới đây là ĐÚNG nên làm?', 'Đi sát bên bố mẹ và không xả rác', ['Đi sát bên bố mẹ và không xả rác', 'Tự ý chạy vào bụi rậm một mình', 'Bẻ nhiều cành hoa mang về', 'Vứt vỏ chai xuống sườn núi'], 'Chọn hành động vừa an toàn vừa bảo vệ thiên nhiên.'],
  [21, 'Từ nào trái nghĩa với từ "lớn" khi nói về anh và em?', 'Bé', ['Bé', 'Cao', 'Khỏe', 'Vui'], 'Tìm từ chỉ kích thước hoặc tuổi tác đối lập với "lớn".'],
  [21, 'Câu nào thể hiện tình cảm yêu thương trong gia đình?', 'Cả nhà luôn yêu thương và đùm bọc nhau.', ['Cả nhà luôn yêu thương và đùm bọc nhau.', 'Chiếc bàn học đặt cạnh cửa sổ.', 'Con đường có nhiều hàng cây.', 'Quyển sách có bìa màu vàng.'], 'Chọn câu văn nói trực tiếp về sự gắn bó giữa người thân.'],

  // TUẦN 22: Mái ấm gia đình (Quạt cho bà ngủ, Bữa cơm gia đình, Ngôi nhà, Ôn tập)
  [22, 'Trong bài thơ "Quạt cho bà ngủ", bạn nhỏ làm gì bên giường của bà?', 'Ngồi quạt mát cho bà ngủ ngon', ['Ngồi quạt mát cho bà ngủ ngon', 'Bật đài thật to để nghe nhạc', 'Kéo rèm mở cửa gọi bạn', 'Chạy chơi ngoài sân suốt trưa'], 'Nhớ lại hành động hiếu thảo của bạn nhỏ dành cho bà.'],
  [22, 'Trong bài "Ngôi nhà", loài cây nào nở hoa chùm tim tím trước ngõ?', 'Hàng xoan', ['Hàng xoan', 'Cây thông', 'Cây bàng', 'Cây dừa'], 'Nhớ lại khổ thơ mở đầu bài "Ngôi nhà" tả loài cây hoa tím trước ngõ.'],
  [22, 'Việc làm nào sau đây phù hợp với sức của bé lớp 1 khi chuẩn bị bữa cơm?', 'Nhặt rau và xếp bát đũa lên bàn', ['Nhặt rau và xếp bát đũa lên bàn', 'Tự đứng rán cá bằng chảo dầu nóng', 'Bê nồi canh sôi thật nặng', 'Dùng dao lớn chặt xương'], 'Chọn việc nhà nhẹ nhàng, an toàn giúp bố mẹ.'],
  [22, 'Trước khi cầm đũa ăn cơm cùng gia đình, bé ngoan cần làm gì?', 'Khoanh tay lễ phép mời ông bà, bố mẹ', ['Khoanh tay lễ phép mời ông bà, bố mẹ', 'Ăn ngay phần ngon nhất trước', 'Vừa ăn vừa chạy quanh phòng', 'Cầm điện thoại xem phim'], 'Nhớ nét đẹp lễ phép truyền thống trong bữa cơm Việt.'],
  [22, 'Trong các từ sau, từ nào viết ĐÚNG chính tả?', 'ngôi nhà', ['ngôi nhà', 'nghôi nhà', 'ngôi là', 'ngôy nhà'], 'Nhớ quy tắc chính tả: trước "ô" viết ng hay ngh?'],
  [22, 'Trong tiếng "quạt", âm đầu là "qu", vậy phần vần là vần nào?', 'Vần at', ['Vần at', 'Vần ac', 'Vần an', 'Vần am'], 'Tách phụ âm ghép "qu" đứng đầu, quan sát hai chữ cái còn lại tạo nên vần.'],
  [22, 'Từ nào miêu tả không khí hạnh phúc của bữa cơm gia đình?', 'Ấm cúng', ['Ấm cúng', 'Lạnh lẽo', 'Ồn ã', 'Vắng tanh'], 'Chọn từ diễn tả cảm giác thân mật, gần gũi khi cả nhà quây quần.'],
  [22, 'Chú chim nào trong bài thơ "Quạt cho bà ngủ" cũng im ắng để bà ngon giấc?', 'Chích chòe', ['Chích chòe', 'Chim cánh cụt', 'Đà điểu', 'Chim ưng'], 'Nhớ tên loài chim nhỏ đang thiu thiu ngủ trên cành na ngoài vườn.'],
  [22, 'Từ nào dưới đây KHÔNG thuộc nhóm từ chỉ người thân trong gia đình?', 'Cái quạt', ['Cái quạt', 'Ông nội', 'Bà ngoại', 'Chị gái'], 'Tìm từ chỉ đồ vật khác biệt với ba từ chỉ người thân.'],
  [22, 'Vì sao ngôi nhà luôn là nơi thân thương nhất đối với mỗi bạn nhỏ?', 'Vì có người thân yêu thương và chở che', ['Vì có người thân yêu thương và chở che', 'Vì có rất nhiều đồ chơi đắt tiền', 'Vì không cần phải dọn dẹp bao giờ', 'Vì nằm ở giữa khu chợ lớn'], 'Nghĩ về điều quý giá nhất làm nên mái ấm gia đình.'],

  // TUẦN 23: Mái trường mến yêu (Tôi đi học, Đi học, Hoa yêu thương)
  [23, 'Trong bài thơ "Đi học", loại cây nào đã "xòe ô che nắng" trên đường em tới lớp?', 'Cây cọ', ['Cây cọ', 'Cây phượng', 'Cây tre', 'Cây chuối'], 'Nhớ lại câu thơ quen thuộc "Cọ xòe ô che nắng, râm mát đường em đi".'],
  [23, 'Dòng nước trong bài thơ "Đi học" chảy ra sao?', 'Thầm thì róc rách', ['Thầm thì róc rách', 'Gầm rú dữ dội', 'Đứng yên đóng băng', 'Chảy ngược lên trời'], 'Nhớ lại câu thơ "Nước suối trong thầm thì".'],
  [23, 'Ngôi trường trong bài thơ "Đi học" nằm ở đâu?', 'Lặng lẽ giữa rừng cây xanh', ['Lặng lẽ giữa rừng cây xanh', 'Trên bãi cát ngoài biển khơi', 'Giữa khu phố nhiều nhà cao tầng', 'Bên cạnh nhà ga xe lửa'], 'Nhớ câu thơ "Trường của em be bé, nằm lặng giữa rừng cây".'],
  [23, 'Từ nào sau đây viết ĐÚNG chính tả?', 'mái trường', ['mái trường', 'mái chường', 'máy trường', 'mái trườn'], 'Phân biệt âm đầu tr/ch và vần ai/ay.'],
  [23, 'Khi cô giáo đang giảng bài trên lớp, học sinh ngoan cần làm gì?', 'Ngồi ngay ngắn, chăm chú lắng nghe', ['Ngồi ngay ngắn, chăm chú lắng nghe', 'Nói chuyện riêng với bạn bên cạnh', 'Gấp máy bay giấy thả trong lớp', 'Nằm gục xuống mặt bàn'], 'Chọn tác phong học tập tốt trong giờ học.'],
  [23, 'Tiếng "suối" mang thanh điệu nào?', 'Thanh sắc', ['Thanh sắc', 'Thanh huyền', 'Thanh hỏi', 'Thanh nặng'], 'Quan sát dấu thanh đặt trên chữ "ô" trong tiếng đó.'],
  [23, 'Cụm từ "Hoa yêu thương" gợi nhắc điều đẹp đẽ nào ở mái trường?', 'Tình cảm thầy cô và bạn bè dành cho nhau', ['Tình cảm thầy cô và bạn bè dành cho nhau', 'Loài hoa chỉ mọc vào mùa đông', 'Một cửa hàng bán hoa gần chợ', 'Chiếc bình hoa bằng nhựa'], 'Suy nghĩ về ý nghĩa ấm áp của tình thầy trò, bạn bè.'],
  [23, 'Từ nào cùng nhóm với "cô giáo, thầy giáo, học sinh"?', 'Bạn cùng lớp', ['Bạn cùng lớp', 'Quả cam chín', 'Chiếc xe tải', 'Con cá chép'], 'Chọn từ chỉ người trong môi trường nhà trường.'],
  [23, 'Khi muốn phát biểu ý kiến trong giờ học, em cần làm gì?', 'Giơ tay ngay ngắn chờ cô gọi', ['Giơ tay ngay ngắn chờ cô gọi', 'Đứng lên nói chen lời cô', 'Hô thật to để cô chú ý', 'Chạy lên bục giảng ngay'], 'Nhớ nội quy lớp học văn minh, lịch sự.'],
  [23, 'Câu nào nói đúng cảm xúc háo hức của bạn nhỏ khi đến trường?', 'Mỗi ngày đến trường là một ngày thật vui!', ['Mỗi ngày đến trường là một ngày thật vui!', 'Cây thước kẻ dài hai mươi xăng-ti-mét.', 'Hôm nay gió thổi từ phía đông.', 'Bức tường lớp học sơn màu kem.'], 'Chọn câu văn bộc lộ rõ niềm vui học tập.'],

  // TUẦN 24: Mái trường mến yêu (Cây bàng và lớp học, Bác trống trường, Giờ ra chơi, Ôn tập)
  [24, 'Nhân vật nào trên sân trường kêu "tùng tùng" báo hiệu giờ học và giờ chơi?', 'Bác trống trường', ['Bác trống trường', 'Cây bàng già', 'Cổng trường xanh', 'Chiếc bảng đen'], 'Nghĩ tới nhạc cụ bằng gỗ và da quen thuộc đặt trước sân trường.'],
  [24, 'Trong bài "Cây bàng và lớp học", cây bàng thường làm gì bên khung cửa sổ?', 'Xòe tán lá mát như lắng nghe học sinh đọc bài', ['Xòe tán lá mát như lắng nghe học sinh đọc bài', 'Đi vào trong lớp viết bảng', 'Chạy thi cùng các bạn học sinh', 'Đánh trống gọi học sinh ra về'], 'Nhớ hình ảnh nhân hóa gần gũi của cây bàng cạnh lớp học.'],
  [24, 'Trò chơi nào dưới đây an toàn và phù hợp nhất vào giờ ra chơi ở sân trường?', 'Nhảy dây và đá cầu', ['Nhảy dây và đá cầu', 'Trèo lên cành cây cao', 'Ném sỏi đá về phía bạn', 'Chạy ra ngoài đường lớn'], 'Chọn trò chơi vận động lành mạnh, không gây nguy hiểm.'],
  [24, 'Trong các từ sau, từ nào viết ĐÚNG chính tả?', 'trống trường', ['trống trường', 'chống chường', 'trống chường', 'chống trường'], 'Chú ý cả hai tiếng đều dùng cùng một phụ âm đầu cong lưỡi.'],
  [24, 'Mùa hè khi học sinh nghỉ học, bác trống trường làm gì?', 'Nằm nghỉ yên lặng và nhớ tiếng học trò', ['Nằm nghỉ yên lặng và nhớ tiếng học trò', 'Kêu vang suốt ba tháng hè', 'Đi du lịch cùng học sinh', 'Chuyển sang sân bóng đá'], 'Nhớ nội dung bài đọc viết về bác trống trường dịp hè.'],
  [24, 'Lá cây bàng thay đổi màu sắc thế nào qua các mùa?', 'Xuân xanh non, thu đỏ thắm, đông rụng lá', ['Xuân xanh non, thu đỏ thắm, đông rụng lá', 'Quanh năm chỉ có màu trắng tinh', 'Mùa hè rụng hết không còn lá', 'Chỉ mọc lá vào ban đêm'], 'Nhớ đặc điểm tự nhiên thú vị của loài cây bàng sân trường.'],
  [24, 'Khi nghe tiếng trống báo hết giờ ra chơi, em cần làm gì ngay?', 'Dừng chơi và nhanh chóng xếp hàng vào lớp', ['Dừng chơi và nhanh chóng xếp hàng vào lớp', 'Chơi thêm mười phút nữa mới vào', 'Trốn sau gốc cây không vào học', 'Để đồ chơi bừa bãi giữa sân'], 'Chọn hành động đúng nội quy nhà trường.'],
  [24, 'Từ nào chỉ âm thanh quen thuộc của trống trường?', 'Tùng tùng', ['Tùng tùng', 'Róc rách', 'Xào xạc', 'Líu lo'], 'Chọn từ mô phỏng tiếng dùi gõ vào mặt trống.'],
  [24, 'Hành động nào góp phần bảo vệ cây xanh trong sân trường?', 'Tưới nước và không bẻ cành hái lá', ['Tưới nước và không bẻ cành hái lá', 'Khắc tên mình lên thân cây', 'Vặt hết lá non đem chơi đồ hàng', 'Đá bóng thật mạnh vào gốc cây'], 'Chọn việc làm yêu thiên nhiên, giữ gìn cảnh quan trường học.'],
  [24, 'Trong các từ sau, từ nào là từ chỉ trò chơi dân gian giờ ra chơi?', 'Kéo co', ['Kéo co', 'Cái trống', 'Tán lá', 'Hành lang'], 'Phân biệt tên hoạt động trò chơi với đồ vật, cảnh vật.'],

  // TUẦN 25: Điều em cần biết (Rửa tay trước khi ăn, Lời chào, Khi mẹ vắng nhà)
  [25, 'Vì sao bé cần rửa tay bằng xà phòng trước khi ăn cơm?', 'Để loại bỏ vi khuẩn và phòng tránh bệnh tật', ['Để loại bỏ vi khuẩn và phòng tránh bệnh tật', 'Để làm tay lạnh hơn trước khi ăn', 'Để làm mất mùi thơm của thức ăn', 'Chỉ để nghịch bọt cho vui'], 'Nhớ lý do khoa học giữ vệ sinh đôi bàn tay.'],
  [25, 'Khi rửa tay đúng cách, bé cần chú ý rửa những phần nào?', 'Lòng bàn tay, mu bàn tay, kẽ ngón và đầu ngón tay', ['Lòng bàn tay, mu bàn tay, kẽ ngón và đầu ngón tay', 'Chỉ nhúng hai đầu ngón tay vào nước', 'Chỉ rửa một bàn tay phải', 'Không cần dùng xà phòng'], 'Chọn cách rửa tay đầy đủ, sạch sẽ nhất.'],
  [25, 'Khi ở nhà một mình lúc mẹ vắng nhà, có người lạ gõ cửa xin vào, bé làm gì?', 'Tuyệt đối không mở cửa và gọi điện báo bố mẹ', ['Tuyệt đối không mở cửa và gọi điện báo bố mẹ', 'Mở cửa ngay mời người lạ uống nước', 'Chạy ra ngoài theo người lạ tìm mẹ', 'Đưa chìa khóa nhà cho người lạ'], 'Nhớ nguyên tắc vàng bảo vệ bản thân khi ở nhà một mình.'],
  [25, 'Lời chào lễ phép thể hiện điều gì ở một bạn học sinh lớp 1?', 'Sự ngoan ngoãn, lịch sự và tôn trọng mọi người', ['Sự ngoan ngoãn, lịch sự và tôn trọng mọi người', 'Sự nhút nhát sợ sệt người lớn', 'Sự vội vàng muốn bỏ đi nhanh', 'Chỉ cần chào khi được cho quà'], 'Nghĩ về nét đẹp giao tiếp trong bài học "Lời chào".'],
  [25, 'Trong các từ sau, từ nào viết ĐÚNG chính tả?', 'xà phòng', ['xà phòng', 'sà phòng', 'xà phồng', 'sà phồng'], 'Kiểm tra âm đầu x/s và vần ong/ông của vật dụng rửa tay.'],
  [25, 'Đồ vật nào trong nhà bé KHÔNG được tự ý nghịch khi mẹ vắng nhà?', 'Ổ cắm điện, bếp lửa và dao kéo', ['Ổ cắm điện, bếp lửa và dao kéo', 'Quyển truyện tranh thiếu nhi', 'Bút sáp màu và giấy vẽ', 'Chú gấu bông trên giường'], 'Nhận diện những nguồn nguy hiểm có thể gây tai nạn trong nhà.'],
  [25, 'Ngoài trước khi ăn, thời điểm nào sau đây bé cũng BẮT BUỘC phải rửa tay?', 'Sau khi đi vệ sinh và sau khi chơi ngoài sân về', ['Sau khi đi vệ sinh và sau khi chơi ngoài sân về', 'Ngay khi đang nằm ngủ trưa', 'Chỉ vào ngày lễ lớn trong năm', 'Khi đang ngồi nghe cô giảng'], 'Chọn các thời điểm bàn tay dễ bám bẩn và vi khuẩn.'],
  [25, 'Khi gặp ông bà hoặc thầy cô, cách chào nào là lịch sự nhất?', 'Đứng ngay ngắn, khoanh tay và chào to rõ', ['Đứng ngay ngắn, khoanh tay và chào to rõ', 'Vừa chạy vừa vẫy tay nói nhỏ', 'Nhìn xuống đất không nói lời nào', 'Quay lưng lại khi người lớn đi qua'], 'Chọn tư thế và giọng nói thể hiện sự kính trọng.'],
  [25, 'Từ nào trái nghĩa với từ "sạch sẽ"?', 'Bẩn thỉu', ['Bẩn thỉu', 'Thơm tho', 'Gọn gàng', 'Sáng bóng'], 'Tìm từ chỉ trạng thái không đảm bảo vệ sinh.'],
  [25, 'Hành động nào dưới đây là ngoan và an toàn khi mẹ vắng nhà?', 'Khóa cửa cẩn thận, tự ôn bài và đợi mẹ về', ['Khóa cửa cẩn thận, tự ôn bài và đợi mẹ về', 'Leo ra ban công nhìn xuống đường', 'Bật bếp gas tự nấu mì', 'Mở cổng chạy ra đường chơi'], 'Chọn cách ứng xử thông minh bảo đảm an toàn cho bản thân.'],

  // TUẦN 26: Điều em cần biết (Nếu không may bị lạc, Đèn giao thông, Ôn tập)
  [26, 'Nếu không may bị lạc bố mẹ ở nơi đông người, việc ĐẦU TIÊN bé nên làm là gì?', 'Bình tĩnh đứng yên tại chỗ để bố mẹ quay lại tìm', ['Bình tĩnh đứng yên tại chỗ để bố mẹ quay lại tìm', 'Chạy thật nhanh sang nhiều con phố khác', 'Đi theo người lạ hứa dẫn về nhà', 'Chui vào góc tối không cho ai thấy'], 'Nhớ kỹ kỹ năng xử lý an toàn khi bị lạc.'],
  [26, 'Khi bị lạc ở siêu thị hoặc công viên, bé có thể tin tưởng nhờ ai giúp đỡ?', 'Chú công an, bác bảo vệ hoặc cô nhân viên mặc đồng phục', ['Chú công an, bác bảo vệ hoặc cô nhân viên mặc đồng phục', 'Bất kỳ người lạ nào cho kẹo', 'Người rủ bé lên xe máy chở đi', 'Trẻ nhỏ hơn bé đi ngang qua'], 'Chọn những người có trách nhiệm hỗ trợ công cộng rõ ràng.'],
  [26, 'Đèn giao thông màu nào báo hiệu xe cộ phải DỪNG LẠI?', 'Màu đỏ', ['Màu đỏ', 'Màu xanh', 'Màu trắng', 'Màu tím'], 'Nhớ quy tắc ba màu đèn tín hiệu ở ngã tư.'],
  [26, 'Thông tin nào bé lớp 1 cần học thuộc lòng để dùng khi bị lạc?', 'Họ tên, địa chỉ nhà và số điện thoại của bố mẹ', ['Họ tên, địa chỉ nhà và số điện thoại của bố mẹ', 'Tên tất cả các loài cá ngoài biển', 'Giá tiền các món đồ chơi ở cửa hàng', 'Lịch chiếu phim hoạt hình tối thứ Bảy'], 'Chọn thông tin giúp người lớn liên lạc nhanh nhất với gia đình bé.'],
  [26, 'Đèn tín hiệu màu vàng có ý nghĩa gì đối với người tham gia giao thông?', 'Đi chậm lại và chuẩn bị dừng xe', ['Đi chậm lại và chuẩn bị dừng xe', 'Tăng tốc phóng thật nhanh qua ngã tư', 'Quay đầu xe chạy ngược chiều', 'Bấm còi thật lớn rồi đi tiếp'], 'Phân biệt ý nghĩa của màu đèn ở giữa cột đèn tín hiệu.'],
  [26, 'Trong các từ sau, từ nào viết ĐÚNG chính tả?', 'giao thông', ['giao thông', 'dao thông', 'rao thông', 'giao nông'], 'Kiểm tra âm đầu của tiếng đầu tiên trong cụm từ chỉ việc đi lại trên đường.'],
  [26, 'Khi sang đường có vạch kẻ trắng cho người đi bộ, bé cần làm gì?', 'Nắm tay người lớn, đợi đèn xanh và quan sát hai bên', ['Nắm tay người lớn, đợi đèn xanh và quan sát hai bên', 'Chạy ùa sang đường một mình thật nhanh', 'Vừa đi vừa đá quả bóng qua đường', 'Sang đường ngay khi đèn đỏ cho người đi bộ'], 'Chọn cách qua đường đúng luật và an toàn tuyệt đối.'],
  [26, 'Khi ngồi sau xe máy cùng bố mẹ, bé cần thực hiện quy tắc nào?', 'Đội mũ bảo hiểm cài quai chắc chắn và ôm lưng bố mẹ', ['Đội mũ bảo hiểm cài quai chắc chắn và ôm lưng bố mẹ', 'Đứng lên yên xe nhìn xung quanh', 'Không cần cài quai mũ cho đỡ vướng', 'Thả cả hai tay vẫy người đi đường'], 'Nhớ quy tắc an toàn khi ngồi trên xe gắn máy.'],
  [26, 'Từ nào trái nghĩa với từ "bình tĩnh"?', 'Hoảng hốt', ['Hoảng hốt', 'Cẩn thận', 'Ngay ngắn', 'Lễ phép'], 'Tìm từ chỉ tâm trạng rối trí, mất kiểm soát khi gặp sự cố.'],
  [26, 'Nếu người lạ nói "Bố mẹ nhờ chú đón cháu về" nhưng bé không quen, bé làm gì?', 'Kiên quyết từ chối và chạy về phía thầy cô, bảo vệ', ['Kiên quyết từ chối và chạy về phía thầy cô, bảo vệ', 'Tin ngay và lên xe theo chú ấy', 'Đưa cặp cho chú ấy cầm hộ rồi đi theo', 'Im lặng đi ra cổng một mình'], 'Nhớ nguyên tắc phòng tránh nguy hiểm với người lạ.'],

  // TUẦN 27: Bài học từ cuộc sống (Kiến và chim bồ câu, Câu chuyện của rễ, Câu hỏi của sói)
  [27, 'Trong truyện "Kiến và chim bồ câu", bồ câu đã cứu kiến nhỏ bằng cách nào?', 'Ngắt một chiếc lá thả xuống dòng nước làm phao', ['Ngắt một chiếc lá thả xuống dòng nước làm phao', 'Lặn xuống đáy suối đẩy kiến lên', 'Gọi bác voi ra hút cạn dòng suối', 'Ném một hòn đá xuống trước mặt kiến'], 'Nhớ lại hành động thông minh của chim bồ câu khi thấy kiến gặp nạn.'],
  [27, 'Vì sao kiến nhỏ lại dũng cảm cắn vào chân bác thợ săn?', 'Để báo động cứu chim bồ câu thoát nguy hiểm', ['Để báo động cứu chim bồ câu thoát nguy hiểm', 'Vì kiến muốn trêu đùa bác thợ săn', 'Vì kiến bị lạc đường trong rừng', 'Vì kiến muốn xin bác chiếc mũ'], 'Nhớ nghĩa cử đền ơn đáng quý của kiến nhỏ.'],
  [27, 'Trong "Câu chuyện của rễ", bộ phận nào của cây làm việc thầm lặng dưới lòng đất?', 'Bộ rễ cây', ['Bộ rễ cây', 'Những bông hoa', 'Ngọn lá non', 'Quả chín trên cành'], 'Chọn bộ phận không lộ ra ngoài nhưng nuôi sống toàn bộ cái cây.'],
  [27, 'Nhiệm vụ chính của rễ cây là gì?', 'Hút nước, chất dinh dưỡng và giữ cây đứng vững', ['Hút nước, chất dinh dưỡng và giữ cây đứng vững', 'Đón bướm ong tới khoe sắc', 'Che bóng mát cho mặt đất', 'Phát ra tiếng xào xạc khi có gió'], 'Nhớ vai trò thiết yếu của bộ rễ đối với đời sống cái cây.'],
  [27, 'Trong truyện "Câu hỏi của sói", con sói thể hiện tính cách gì?', 'Gian ác, đặt điều vô lý để bắt nạt kẻ yếu', ['Gian ác, đặt điều vô lý để bắt nạt kẻ yếu', 'Hiền lành, hay giúp đỡ muông thú', 'Thật thà, biết nhận lỗi của mình', 'Chăm chỉ trồng rau nuôi cả rừng'], 'Đánh giá đúng bản chất của nhân vật sói trong câu chuyện ngụ ngôn.'],
  [27, 'Từ nào sau đây viết ĐÚNG chính tả?', 'rễ cây', ['rễ cây', 'dễ cây', 'giễ cây', 'rể cây'], 'Chú ý cả âm đầu r/d/gi và thanh ngã của bộ phận dưới đất.'],
  [27, 'Bài học lớn nhất rút ra từ truyện "Kiến và chim bồ câu" là gì?', 'Biết yêu thương giúp đỡ nhau và ghi nhớ công ơn', ['Biết yêu thương giúp đỡ nhau và ghi nhớ công ơn', 'Không nên đến gần dòng suối mát', 'Chỉ những con vật to lớn mới giúp được nhau', 'Chim và kiến không thể làm bạn'], 'Suy ngẫm thông điệp nhân văn mà câu chuyện truyền tải.'],
  [27, 'Qua "Câu chuyện của rễ", ta hiểu mỗi bộ phận của cây đều như thế nào?', 'Đều quan trọng và gắn bó giúp đỡ nhau', ['Đều quan trọng và gắn bó giúp đỡ nhau', 'Chỉ có hoa đẹp mới đáng quý nhất', 'Rễ ở dưới đất nên không có ích gì', 'Cành lá có thể sống không cần rễ'], 'Rút ra bài học về sự trân trọng những công việc thầm lặng.'],
  [27, 'Từ nào cùng nghĩa với "dũng cảm"?', 'Gan dạ', ['Gan dạ', 'Nhút nhát', 'Lười biếng', 'Vội vàng'], 'Tìm từ khen ngợi người không ngại khó khăn để làm việc tốt.'],
  [27, 'Nếu thấy một bạn nhỏ bị rơi đồ dùng học tập giữa sân, em nên làm gì?', 'Nhặt giúp bạn và trả lại tận tay', ['Nhặt giúp bạn và trả lại tận tay', 'Giẫm qua rồi chạy thẳng vào lớp', 'Lấy cất vào cặp của riêng mình', 'Đá món đồ sang góc sân khác'], 'Vận dụng bài học giúp đỡ nhau vào tình huống hằng ngày ở trường.'],

  // TUẦN 28: Bài học từ cuộc sống (Chú bé chăn cừu, Tiếng vọng của núi, Ôn tập)
  [28, 'Vì sao khi sói đến thật, dân làng không chạy lên giúp chú bé chăn cừu nữa?', 'Vì chú bé đã nhiều lần nói dối làm mất lòng tin', ['Vì chú bé đã nhiều lần nói dối làm mất lòng tin', 'Vì dân làng không nghe thấy tiếng gọi', 'Vì trời đổ mưa quá to không đi được', 'Vì dân làng đã chuyển sang làng khác'], 'Nhớ nguyên nhân trực tiếp gây ra hậu quả buồn trong câu chuyện.'],
  [28, 'Câu chuyện "Chú bé chăn cừu" khuyên chúng ta điều gì?', 'Luôn sống trung thực, không được nói dối', ['Luôn sống trung thực, không được nói dối', 'Không nên đi chăn cừu trên đồi cao', 'Nên bày thật nhiều trò đùa cho vui', 'Chỉ nói thật khi có người lớn hỏi'], 'Chọn bài học đạo đức cốt lõi của câu chuyện ngụ ngôn nổi tiếng này.'],
  [28, 'Trong bài "Tiếng vọng của núi", vì sao cậu bé lại nghe thấy lời giận dữ dội lại?', 'Vì chính cậu đã hét lời giận dữ vào vách núi', ['Vì chính cậu đã hét lời giận dữ vào vách núi', 'Vì có bạn khác đang trốn sau tảng đá', 'Vì cơn gió tự tạo ra lời mắng', 'Vì chú chim trên cành nói theo'], 'Hiểu hiện tượng tiếng vọng nhắc lại đúng những gì ta phát ra.'],
  [28, 'Bài học sâu sắc từ câu chuyện "Tiếng vọng của núi" là gì?', 'Trao đi lời nói và việc làm tốt đẹp sẽ nhận lại yêu thương', ['Trao đi lời nói và việc làm tốt đẹp sẽ nhận lại yêu thương', 'Nên hét thật to mỗi khi lên núi chơi', 'Núi cao luôn giận dữ với mọi người', 'Không nên nói chuyện với bạn bè'], 'Liên hệ hiện tượng tiếng vọng với cách ứng xử trong cuộc sống.'],
  [28, 'Trong các từ sau, từ nào viết ĐÚNG chính tả?', 'trung thực', ['trung thực', 'chung thực', 'trung thựt', 'chung thựt'], 'Kiểm tra âm đầu tr/ch và vần ưc/ưt của đức tính thật thà.'],
  [28, 'Từ nào trái nghĩa với "trung thực"?', 'Gian dối', ['Gian dối', 'Hiền lành', 'Chăm chỉ', 'Dịu dàng'], 'Tìm từ chỉ tính cách hay nói sai sự thật.'],
  [28, 'Khi lỡ tay làm hỏng đồ chơi của bạn, hành động trung thực là gì?', 'Thật thà nhận lỗi và xin lỗi bạn', ['Thật thà nhận lỗi và xin lỗi bạn', 'Đổ lỗi cho một bạn khác gần đó', 'Giấu món đồ hỏng đi rồi chạy mất', 'Nói dối là đồ chơi tự gãy'], 'Vận dụng đức tính trung thực vào tình huống thực tế của bé.'],
  [28, 'Tiếng "vọng" trong "tiếng vọng" mang thanh điệu gì?', 'Thanh nặng', ['Thanh nặng', 'Thanh sắc', 'Thanh hỏi', 'Thanh ngã'], 'Quan sát dấu chấm đặt dưới chữ "o" trong tiếng đó.'],
  [28, 'Khi nói chuyện với mọi người, cách nói nào giúp ta nhận lại sự quý mến?', 'Nói năng dịu dàng, lễ phép và chân thành', ['Nói năng dịu dàng, lễ phép và chân thành', 'Quát tháo thật to để ai cũng nghe', 'Hay chê bai khuyết điểm của bạn', 'Cắt ngang lời khi người khác đang nói'], 'Áp dụng thông điệp của bài "Tiếng vọng của núi".'],
  [28, 'Từ nào dưới đây chỉ đức tính tốt đẹp của học sinh?', 'Thật thà', ['Thật thà', 'Nói dối', 'Kiêu ngạo', 'Gắt gỏng'], 'Chọn từ khen ngợi phẩm chất đáng quý.'],

  // TUẦN 29: Thiên nhiên kì thú (Loài chim của biển cả, Bảy sắc cầu vồng, Chúa tể rừng xanh)
  [29, 'Loài chim nào được mệnh danh là "loài chim của biển cả" trong bài học Tuần 29?', 'Chim hải âu', ['Chim hải âu', 'Chim sẻ nhà', 'Gà trống gáy', 'Vịt bầu đồng'], 'Nhớ tên loài chim trắng sải cánh dài bay trên đại dương.'],
  [29, 'Hải âu có ích gì đối với các bác ngư dân đi biển?', 'Giúp báo hiệu thời tiết, mưa bão trên biển', ['Giúp báo hiệu thời tiết, mưa bão trên biển', 'Giúp kéo lưới cá lên bờ', 'Giúp thắp sáng ngọn hải đăng', 'Giúp sơn lại thân tàu gỗ'], 'Nhớ vai trò đặc biệt của loài chim biển đối với người đi tàu.'],
  [29, 'Cầu vồng thường xuất hiện trên bầu trời vào lúc nào?', 'Sau cơn mưa khi có ánh nắng mặt trời chiếu xuống', ['Sau cơn mưa khi có ánh nắng mặt trời chiếu xuống', 'Vào lúc nửa đêm trời tối đen', 'Giữa trưa khô hạn không có giọt mưa nào', 'Khi bầu trời phủ kín mây đen dày đặc'], 'Nhớ điều kiện tự nhiên tạo nên dải màu rực rỡ trên trời.'],
  [29, 'Bảy sắc màu của cầu vồng lần lượt là những màu nào?', 'Đỏ, cam, vàng, lục, lam, chàm, tím', ['Đỏ, cam, vàng, lục, lam, chàm, tím', 'Đỏ, đen, trắng, xám, nâu, hồng, vàng', 'Xanh, trắng, vàng, đen, nâu, cam, bạc', 'Tím, hồng, đen, trắng, đỏ, nâu, xám'], 'Đọc nhẩm thứ tự 7 màu quen thuộc trong bài "Bảy sắc cầu vồng".'],
  [29, 'Loài thú nào được mệnh danh là "Chúa tể rừng xanh"?', 'Con hổ', ['Con hổ', 'Con thỏ', 'Con sóc', 'Con nhím'], 'Nhớ tên loài thú dũng mãnh có bộ lông vằn đen nổi bật.'],
  [29, 'Trong các từ sau, từ nào viết ĐÚNG chính tả?', 'rừng xanh', ['rừng xanh', 'dừng xanh', 'rừng sanh', 'giừng xanh'], 'Kiểm tra âm đầu r/d/gi và x/s.'],
  [29, 'Đặc điểm nổi bật trên bộ lông của hổ là gì?', 'Lông màu vàng cam có các vằn đen', ['Lông màu vàng cam có các vằn đen', 'Lông trắng muốt không có đốm nào', 'Lông xanh lá giống màu tán cây', 'Có đôi cánh lông vũ dài để bay'], 'Quan sát đặc điểm nhận dạng quen thuộc của loài hổ.'],
  [29, 'Loài vật nào dưới đây KHÔNG sống ngoài đại dương?', 'Con hổ', ['Con hổ', 'Chim hải âu', 'Cá heo', 'Rùa biển'], 'Phân biệt môi trường sống giữa rừng rậm và biển cả.'],
  [29, 'Cầu vồng có hình dáng giống vật nào sau đây?', 'Một chiếc cầu cong bắc ngang bầu trời', ['Một chiếc cầu cong bắc ngang bầu trời', 'Một hình vuông bốn góc nhọn', 'Một đoạn thẳng nằm dọc', 'Một hình tam giác nhỏ'], 'Liên hệ tên gọi "cầu vồng" với dáng cong mềm mại của nó.'],
  [29, 'Chúng ta cần làm gì để bảo vệ loài hổ và các động vật hoang dã quý hiếm?', 'Bảo vệ rừng xanh và không săn bắt động vật quý hiếm', ['Bảo vệ rừng xanh và không săn bắt động vật quý hiếm', 'Đốn hết cây rừng làm đồ chơi', 'Bắt thú rừng về nuôi trong lồng nhỏ', 'Xả rác nhựa vào rừng sâu'], 'Chọn hành động đúng để giữ gìn thế giới thiên nhiên.'],

  // TUẦN 30: Thiên nhiên kì thú (Cuộc thi tài năng rừng xanh, Cây liễu dẻo dai, Ôn tập)
  [30, 'Trong truyện "Cây liễu dẻo dai", vì sao cây liễu không bị cơn bão lớn quật gãy?', 'Vì thân cành mềm dẻo biết uốn mình theo gió', ['Vì thân cành mềm dẻo biết uốn mình theo gió', 'Vì có bức tường sắt che quanh cây', 'Vì cây liễu chạy vào hang trú bão', 'Vì cơn bão không thổi qua bờ hồ'], 'Nhớ đặc điểm giúp cây liễu vượt qua thử thách gió bão.'],
  [30, 'Trong "Cuộc thi tài năng rừng xanh", điều đẹp đẽ nhất các loài vật nhận ra là gì?', 'Mỗi loài đều có tài năng riêng đáng trân trọng', ['Mỗi loài đều có tài năng riêng đáng trân trọng', 'Chỉ loài vật to lớn nhất mới tài giỏi', 'Không nên tham gia cuộc thi cùng bạn', 'Chỉ cần biết bay mới là giỏi nhất'], 'Nhớ thông điệp tôn trọng điểm mạnh của từng bạn.'],
  [30, 'Trong các từ sau, từ nào viết ĐÚNG chính tả?', 'dẻo dai', ['dẻo dai', 'rẻo rai', 'giẻo giai', 'dẻo day'], 'Phân biệt âm đầu d/r/gi và vần ai/ay trong từ chỉ sự mềm bền.'],
  [30, 'Cây liễu thường mọc duyên dáng ở gần nơi nào?', 'Bên bờ hồ nước mát', ['Bên bờ hồ nước mát', 'Giữa sa mạc khô cằn', 'Trên đỉnh núi băng tuyết', 'Dưới đáy đại dương sâu'], 'Nhớ hình ảnh cành liễu rủ mềm soi bóng xuống mặt nước.'],
  [30, 'Từ nào trái nghĩa với "mềm dẻo"?', 'Cứng nhắc', ['Cứng nhắc', 'Uyển chuyển', 'Duyên dáng', 'Mảnh mai'], 'Tìm từ chỉ tính chất dễ gãy, thiếu linh hoạt.'],
  [30, 'Chú công nổi bật trong cuộc thi rừng xanh nhờ tài năng nào?', 'Xòe bộ đuôi rực rỡ múa rất đẹp', ['Xòe bộ đuôi rực rỡ múa rất đẹp', 'Đào đường hầm sâu dưới đất', 'Bơi lội thật nhanh dưới sông', 'Gõ mỏ lên thân cây gỗ'], 'Nhớ vẻ đẹp đặc trưng nhất của loài chim công.'],
  [30, 'Chim gõ kiến góp phần bảo vệ khu rừng bằng việc làm có ích nào?', 'Bắt sâu bọ ẩn trong thân cây gỗ', ['Bắt sâu bọ ẩn trong thân cây gỗ', 'Hái hết quả chín trên cành', 'Gọi cơn bão lớn kéo tới', 'Cắt đứt cành lá xanh non'], 'Nhớ ích lợi sinh thái quen thuộc của chim gõ kiến.'],
  [30, 'Tiếng "liễu" chứa âm đầu và thanh điệu nào?', 'Âm l và thanh ngã', ['Âm l và thanh ngã', 'Âm n và thanh hỏi', 'Âm l và thanh hỏi', 'Âm n và thanh ngã'], 'Quan sát chữ cái đầu tiên và dấu lượn sóng trên chữ "ê".'],
  [30, 'Nếu một bạn trong lớp hát chưa hay nhưng vẽ tranh rất đẹp, em nên ứng xử ra sao?', 'Khen ngợi tài vẽ tranh và động viên bạn cùng tiến bộ', ['Khen ngợi tài vẽ tranh và động viên bạn cùng tiến bộ', 'Chê cười vì bạn hát chưa hay', 'Không cho bạn tham gia hoạt động lớp', 'Bắt bạn bỏ hẳn việc vẽ tranh'], 'Vận dụng bài học từ "Cuộc thi tài năng rừng xanh".'],
  [30, 'Từ nào dưới đây chỉ hiện tượng thiên nhiên có gió mạnh kèm mưa to?', 'Cơn bão', ['Cơn bão', 'Nắng sớm', 'Sương mai', 'Gió nhẹ'], 'Chọn từ chỉ thời tiết khắc nghiệt thử thách cây liễu.'],

  // TUẦN 31: Thế giới trong mắt em (Tia nắng đi đâu, Trong giấc mơ buổi sáng, Ngày mới bắt đầu, Hỏi mẹ)
  [31, 'Khi buổi tối đến ở Việt Nam, những tia nắng mặt trời đã đi đâu?', 'Đi chiếu sáng cho nửa bên kia Trái Đất', ['Đi chiếu sáng cho nửa bên kia Trái Đất', 'Chui xuống đáy giếng ngủ quên', 'Tan biến hoàn toàn không quay lại', 'Bay vào trong chiếc đèn bàn'], 'Nhớ lời giải đáp thú vị về vòng quay Trái Đất và ánh nắng.'],
  [31, 'Dấu hiệu nào cho thấy một ngày mới đang bắt đầu?', 'Mặt trời ló rạng, chim hót và mọi người thức dậy', ['Mặt trời ló rạng, chim hót và mọi người thức dậy', 'Ánh trăng tròn treo cao giữa trời đêm', 'Khắp phố phường đều tắt đèn đi ngủ', 'Bầu trời tối mịt đầy sao đêm'], 'Chọn khung cảnh quen thuộc của buổi bình minh.'],
  [31, 'Trong các từ sau, từ nào viết ĐÚNG chính tả?', 'sương sớm', ['sương sớm', 'xương xớm', 'sương xớm', 'xương sớm'], 'Chú ý cả hai tiếng đều bắt đầu bằng phụ âm cong lưỡi s.'],
  [31, 'Khi bé có nhiều thắc mắc về thế giới quanh mình, bé nên làm gì?', 'Mạnh dạn hỏi bố mẹ, thầy cô hoặc đọc thêm sách', ['Mạnh dạn hỏi bố mẹ, thầy cô hoặc đọc thêm sách', 'Giữ kín trong lòng không hỏi ai', 'Tự đoán bừa rồi bỏ qua luôn', 'Không cần tìm hiểu thêm gì cả'], 'Khuyến khích tinh thần ham học hỏi như bài đọc "Hỏi mẹ".'],
  [31, 'Trong bài "Trong giấc mơ buổi sáng", giấc mơ của trẻ thơ thường có nét gì đẹp?', 'Giàu trí tưởng tượng hồn nhiên và trong sáng', ['Giàu trí tưởng tượng hồn nhiên và trong sáng', 'Toàn những bài toán rất phức tạp', 'Chỉ có màu xám buồn tẻ', 'Giống hệt công việc người lớn'], 'Cảm nhận vẻ đẹp trong trẻo của thế giới tuổi thơ.'],
  [31, 'Từ nào dùng để chỉ thời điểm sáng rất sớm khi mặt trời mới mọc?', 'Bình minh', ['Bình minh', 'Hoàng hôn', 'Nửa đêm', 'Giữa trưa'], 'Phân biệt tên gọi các thời điểm trong một ngày.'],
  [31, 'Câu nào dưới đây là câu hỏi?', 'Mẹ ơi, vì sao hoa lại có nhiều màu thế ạ?', ['Mẹ ơi, vì sao hoa lại có nhiều màu thế ạ?', 'Tia nắng chiếu qua khung cửa sổ.', 'Hạt sương đọng trên lá cỏ xanh.', 'Buổi sáng không khí thật trong lành.'], 'Nhận diện câu có từ để hỏi và dấu chấm hỏi ở cuối câu.'],
  [31, 'Tiếng "sương" có vần gì?', 'Vần ương', ['Vần ương', 'Vần ươn', 'Vần uông', 'Vần ông'], 'Đọc chậm và tách âm đầu s ra khỏi phần vần đứng sau.'],
  [31, 'Những hạt nước nhỏ li ti đọng trên lá cây vào buổi sáng sớm gọi là gì?', 'Hạt sương', ['Hạt sương', 'Hạt cát', 'Hạt gạo', 'Hạt sỏi'], 'Chọn hiện tượng tự nhiên tinh khiết buổi ban mai.'],
  [31, 'Khi mẹ kiên nhẫn giải thích câu hỏi cho bé, bé nên tỏ thái độ như thế nào?', 'Chăm chú lắng nghe và cảm ơn mẹ', ['Chăm chú lắng nghe và cảm ơn mẹ', 'Chạy đi chơi khi mẹ đang nói', 'Không nghe và đòi xem ti vi', 'Ngắt lời mẹ liên tục'], 'Chọn cách ứng xử ngoan ngoãn, lễ phép với bố mẹ.'],

  // TUẦN 32: Thế giới trong mắt em (Những cánh cò, Buổi trưa hè, Hoa phượng, Ôn tập)
  [32, 'Loài hoa nào nở đỏ rực sân trường báo hiệu mùa hè sắp về?', 'Hoa phượng', ['Hoa phượng', 'Hoa đào', 'Hoa mai', 'Hoa cúc họa mi'], 'Nhớ loài hoa quen thuộc gắn với tuổi học trò cuối năm học.'],
  [32, 'Âm thanh đặc trưng nào vang lên râm ran suốt những buổi trưa hè?', 'Tiếng ve sầu kêu', ['Tiếng ve sầu kêu', 'Tiếng pháo hoa đêm giao thừa', 'Tiếng gió bấc mùa đông', 'Tiếng chuông giao thừa'], 'Nhớ âm thanh quen thuộc dưới tán phượng vĩ mùa hạ.'],
  [32, 'Hình ảnh "những cánh cò" thường gắn liền với khung cảnh nào của quê hương?', 'Cánh đồng lúa xanh và lũy tre làng', ['Cánh đồng lúa xanh và lũy tre làng', 'Tầng hầm siêu thị lớn', 'Sân bay đông máy bay', 'Ngã tư nhiều xe tải'], 'Nhớ khung cảnh đồng quê thanh bình trong bài đọc Tuần 32.'],
  [32, 'Trong các từ sau, từ nào viết ĐÚNG chính tả?', 'trưa hè', ['trưa hè', 'chưa hè', 'trưa hẻ', 'chưa hẽ'], 'Phân biệt âm đầu tr/ch trong từ chỉ buổi giữa ngày.'],
  [32, 'Vào buổi trưa hè nắng gắt, bé cần chú ý giữ sức khỏe bằng cách nào?', 'Nghỉ trưa điều độ và đội mũ khi ra nắng', ['Nghỉ trưa điều độ và đội mũ khi ra nắng', 'Chạy chơi đầu trần giữa trời nắng chang chang', 'Uống thật nhiều nước đá lạnh liên tục', 'Không cần ngủ trưa để chơi cả ngày'], 'Chọn thói quen sinh hoạt tốt cho sức khỏe mùa hè.'],
  [32, 'Sắc hoa phượng nở rực rỡ thường được so sánh với hình ảnh nào?', 'Những chùm lửa đỏ thắm', ['Những chùm lửa đỏ thắm', 'Những bông tuyết trắng xóa', 'Những viên phấn màu trắng', 'Những đám mây màu xám'], 'Nhớ hình ảnh so sánh sinh động tả màu đỏ tươi của hoa phượng.'],
  [32, 'Từ nào chỉ màu sắc bộ lông của đàn cò quê hương?', 'Trắng muốt', ['Trắng muốt', 'Đen tuyền', 'Đỏ rực', 'Tím ngắt'], 'Nhớ màu lông tinh khôi của loài chim bay trên đồng lúa.'],
  [32, 'Tiếng "phượng" mang thanh gì?', 'Thanh nặng', ['Thanh nặng', 'Thanh huyền', 'Thanh sắc', 'Thanh hỏi'], 'Quan sát dấu thanh đặt dưới chữ "ơ" trong tên loài hoa mùa hè.'],
  [32, 'Từ nào dưới đây KHÔNG thuộc nhóm từ về mùa hè?', 'Áo bông dày', ['Áo bông dày', 'Hoa phượng đỏ', 'Tiếng ve kêu', 'Nắng trưa hè'], 'Tìm đồ vật gắn với mùa đông lạnh giá.'],
  [32, 'Cuối câu cảm thán "Chùm hoa phượng đẹp quá" ta đặt dấu câu nào?', 'Dấu chấm than (!)', ['Dấu chấm than (!)', 'Dấu chấm hỏi (?)', 'Dấu phẩy (,)', 'Dấu gạch ngang (-)'], 'Câu bộc lộ cảm xúc ngạc nhiên, khen ngợi thường dùng dấu câu nào?'],

  // TUẦN 33: Đất nước con người (Cậu bé thông minh, Lính cứu hỏa, Lớn lên bạn làm gì?)
  [33, 'Khi phát hiện có hỏa hoạn, ta cần gọi ngay số điện thoại khẩn cấp nào?', 'Số 114', ['Số 114', 'Số 108', 'Số 190', 'Số 100'], 'Nhớ số điện thoại báo cháy quan trọng học ở bài "Lính cứu hỏa".'],
  [33, 'Trong truyện "Cậu bé thông minh", nhờ đức tính nào mà cậu bé giải được câu đố khó của vua?', 'Nhanh trí, thông minh và bình tĩnh', ['Nhanh trí, thông minh và bình tĩnh', 'Sức khỏe phi thường nhấc tảng đá lớn', 'Có phép thuật biến ra vàng bạc', 'Biết bay lên bầu trời cao'], 'Nhớ phẩm chất nổi bật ở ngay nhan đề câu chuyện dân gian.'],
  [33, 'Ai là người dũng cảm mặc đồ bảo hộ lao vào dập tắt đám cháy, cứu người?', 'Chú lính cứu hỏa', ['Chú lính cứu hỏa', 'Chú đầu bếp', 'Bác nông dân', 'Cô thủ thư'], 'Chọn tên nghề nghiệp thực hiện nhiệm vụ phòng cháy chữa cháy.'],
  [33, 'Trong các từ sau, từ nào viết ĐÚNG chính tả?', 'cứu hỏa', ['cứu hỏa', 'cứu hõa', 'cíu hỏa', 'cứu hoảa'], 'Kiểm tra vần ưu và thanh hỏi trong từ chỉ nghề chữa cháy.'],
  [33, 'Nếu ở nhà thấy khói bốc lên từ bếp hoặc ổ điện, bé cần làm gì?', 'Báo ngay cho người lớn và nhanh chóng di chuyển ra ngoài an toàn', ['Báo ngay cho người lớn và nhanh chóng di chuyển ra ngoài an toàn', 'Trốn vào gầm giường đóng cửa lại', 'Tự lấy nước tạt vào ổ điện đang cháy', 'Đứng lại quay video gửi bạn'], 'Chọn kỹ năng thoát hiểm an toàn phòng cháy chữa cháy.'],
  [33, 'Người làm công việc khám bệnh và chữa trị giúp mọi người khỏe mạnh gọi là gì?', 'Bác sĩ', ['Bác sĩ', 'Phi công', 'Họa sĩ', 'Thợ mộc'], 'Nhớ tên các nghề nghiệp quen thuộc trong bài "Lớn lên bạn làm gì?".'],
  [33, 'Người làm công việc dạy chữ và truyền đạt kiến thức cho học sinh gọi là gì?', 'Thầy cô giáo', ['Thầy cô giáo', 'Chú thủy thủ', 'Bác tài xế', 'Cô thợ may'], 'Chọn nghề nghiệp gắn bó hằng ngày với em ở trường học.'],
  [33, 'Thái độ đúng đắn đối với các nghề nghiệp có ích trong xã hội là gì?', 'Yêu quý và tôn trọng mọi nghề nghiệp lương thiện', ['Yêu quý và tôn trọng mọi nghề nghiệp lương thiện', 'Chỉ tôn trọng nghề mặc áo đẹp', 'Coi nhẹ những người làm việc vất vả', 'Không cần cảm ơn người giúp mình'], 'Nhớ thông điệp nhân văn về giá trị của lao động.'],
  [33, 'Từ nào trái nghĩa với "thông minh"?', 'Chậm hiểu', ['Chậm hiểu', 'Nhanh trí', 'Sáng dạ', 'Lanh lợi'], 'Tìm từ đối lập với sự nhanh nhạy về trí tuệ.'],
  [33, 'Muốn thực hiện được ước mơ nghề nghiệp trong tương lai, ngay từ lớp 1 em cần làm gì?', 'Chăm chỉ học tập và rèn luyện hằng ngày', ['Chăm chỉ học tập và rèn luyện hằng ngày', 'Chỉ ngồi ước mà không cần học bài', 'Đợi đến lớn rồi mới bắt đầu đọc chữ', 'Chỉ chơi điện tử thật nhiều'], 'Chọn hành động thiết thực nuôi dưỡng ước mơ đẹp.'],

  // TUẦN 34: Đất nước con người (Ruộng bậc thang ở Sa Pa, Nhớ ơn, Du lịch biển Việt Nam + GDĐP Đà Nẵng)
  [34, 'Cảnh đẹp nổi tiếng với những thửa ruộng xếp tầng uốn lượn quanh sườn núi ở nước ta nằm tại đâu?', 'Sa Pa', ['Sa Pa', 'Mỹ Khê', 'Cần Thơ', 'Phú Quốc'], 'Nhớ tên thị xã miền núi phía Bắc gắn với cảnh đẹp ruộng bậc thang trong bài đọc Tuần 34.'],
  [34, 'Theo nội dung GDĐP Đà Nẵng Tuần 34, bãi biển Mỹ Khê xinh đẹp thuộc phường nào?', 'Phường An Hải', ['Phường An Hải', 'Phường Hòa Khánh', 'Phường Thanh Khê', 'Phường Cẩm Lệ'], 'Nhớ chính xác tên phường gắn với bãi biển Mỹ Khê ở thành phố Đà Nẵng.'],
  [34, 'Theo nội dung GDĐP Đà Nẵng Tuần 34, di tích lịch sử Thành Điện Hải nằm ở phường nào?', 'Phường Hải Châu', ['Phường Hải Châu', 'Phường An Hải', 'Phường Liên Chiểu', 'Phường Ngũ Hành Sơn'], 'Nhớ địa danh di tích lịch sử quan trọng ngay trung tâm Đà Nẵng.'],
  [34, 'Câu tục ngữ "Uống nước nhớ nguồn" khuyên chúng ta điều gì?', 'Biết ơn những người đã tạo dựng, giúp đỡ và hy sinh vì mình', ['Biết ơn những người đã tạo dựng, giúp đỡ và hy sinh vì mình', 'Chỉ uống nước lấy từ con suối trên núi', 'Luôn mang theo chai nước khi đi học', 'Không nên đi tắm biển vào mùa hè'], 'Hiểu ý nghĩa sâu sắc của truyền thống biết ơn dân tộc Việt Nam.'],
  [34, 'Trong các từ sau, từ nào viết ĐÚNG chính tả?', 'ruộng bậc thang', ['ruộng bậc thang', 'duộng bậc thang', 'ruộng bực thang', 'giuộng bậc thang'], 'Kiểm tra âm đầu r/d/gi và vần âc của danh thắng miền núi.'],
  [34, 'Khi đi du lịch biển cùng gia đình, việc làm nào thể hiện ý thức văn minh?', 'Bỏ rác đúng nơi quy định để bãi biển luôn sạch đẹp', ['Bỏ rác đúng nơi quy định để bãi biển luôn sạch đẹp', 'Chôn vỏ túi ni-lông xuống dưới cát', 'Bẻ san hô mang về nhà làm đồ chơi', 'Bơi ra thật xa một mình không báo bố mẹ'], 'Chọn hành động bảo vệ môi trường biển xanh sạch đẹp.'],
  [34, 'Tên riêng địa danh như "Sa Pa", "Mỹ Khê", "Đà Nẵng" phải viết như thế nào?', 'Viết hoa chữ cái đầu mỗi tiếng', ['Viết hoa chữ cái đầu mỗi tiếng', 'Viết thường toàn bộ các chữ cái', 'Chỉ viết hoa chữ cái cuối cùng', 'Không cần viết dấu thanh'], 'Nhớ quy tắc viết hoa tên riêng địa lý Việt Nam.'],
  [34, 'Ruộng bậc thang ở Sa Pa mang màu sắc nào rực rỡ nhất vào mùa lúa chín?', 'Màu vàng óng', ['Màu vàng óng', 'Màu tím biếc', 'Màu trắng tuyết', 'Màu đen tuyền'], 'Nhớ sắc màu trù phú của bông lúa khi đến vụ gặt.'],
  [34, 'Vì sao học sinh cần tìm hiểu về các di tích lịch sử như Thành Điện Hải?', 'Để hiểu lịch sử cha ông và thêm tự hào về quê hương', ['Để hiểu lịch sử cha ông và thêm tự hào về quê hương', 'Chỉ để biết chỗ đó rộng bao nhiêu mét', 'Vì gần đó có nhiều hàng kem ngon', 'Để không phải học các môn khác'], 'Nhớ ý nghĩa giáo dục truyền thống yêu quê hương đất nước.'],
  [34, 'Từ nào dùng để gọi chung các thắng cảnh nổi tiếng thu hút người đến tham quan?', 'Danh lam thắng cảnh', ['Danh lam thắng cảnh', 'Đồ dùng học tập', 'Phương tiện đi lại', 'Dụng cụ thể thao'], 'Chọn cụm từ trang trọng chỉ cảnh đẹp nổi tiếng của đất nước.'],

  // TUẦN 35: Ôn tập cuối năm học (Tổng hợp Tuần 19–34)
  [35, 'Học kì II môn Tiếng Việt lớp 1 (Kết nối tri thức) gồm tất cả bao nhiêu chủ điểm?', '8 chủ điểm', ['8 chủ điểm', '3 chủ điểm', '5 chủ điểm', '12 chủ điểm'], 'Đếm từ "Tôi và các bạn" đến "Đất nước con người".'],
  [35, 'Trong các cặp từ sau, cặp nào là hai từ TRÁI NGHĨA nhau?', 'Trung thực – Gian dối', ['Trung thực – Gian dối', 'Yêu thương – Quý mến', 'Sạch sẽ – Gọn gàng', 'Xinh đẹp – Dễ thương'], 'Phân biệt cặp từ mang nghĩa ngược nhau với các cặp đồng nghĩa.'],
  [35, 'Câu nào dưới đây viết ĐÚNG chính tả và đầy đủ dấu câu?', 'Bãi biển Mỹ Khê ở Đà Nẵng rất đẹp.', ['Bãi biển Mỹ Khê ở Đà Nẵng rất đẹp.', 'bãi biển mỹ khê ở đà nẵng rất đẹp', 'Bải biển Mỹ Khê ở Đà Nẳng rất đẹp.', 'Bãi biển Mỹ khê ở đà Nẵng rất đẹp?'], 'Kiểm tra viết hoa đầu câu, viết hoa tên riêng và dấu kết thúc câu kể.'],
  [35, 'Trong các tình huống sau, đâu là cách xử lý AN TOÀN nhất?', 'Gọi số 114 khi thấy cháy và dừng xe khi đèn đỏ', ['Gọi số 114 khi thấy cháy và dừng xe khi đèn đỏ', 'Mở cửa cho người lạ khi mẹ vắng nhà', 'Đi theo người lạ hứa dẫn đi tìm bố mẹ', 'Chạy vượt qua ngã tư lúc đèn đỏ'], 'Tổng hợp các kỹ năng sống an toàn đã học trong HK II.'],
  [35, 'Nhân vật nào dưới đây KHÔNG thuộc chương trình Tiếng Việt lớp 1 Học kì II?', 'Cậu bé người máy ngoài hành tinh', ['Cậu bé người máy ngoài hành tinh', 'Chú voi con ngày sinh nhật', 'Kiến nhỏ và chim bồ câu', 'Cậu bé thông minh giải đố vua'], 'Nhận diện nhân vật không xuất hiện trong 8 chủ điểm đã học.'],
  [35, 'Trong các từ sau, từ nào viết ĐÚNG quy tắc chính tả tiếng Việt?', 'nghỉ hè', ['nghỉ hè', 'ngỉ hè', 'ngĩ hè', 'nghĩ hẻ'], 'Nhớ quy tắc ngh đi với i, e, ê và dấu hỏi của từ chỉ kỳ nghỉ cuối năm.'],
  [35, 'Muốn hiểu rõ nội dung một đoạn văn ngắn, bước đầu tiên em cần làm gì?', 'Đọc kỹ từng câu và chú ý chi tiết chính', ['Đọc kỹ từng câu và chú ý chi tiết chính', 'Chọn bừa một đáp án dài nhất', 'Chỉ đọc tiêu đề rồi bỏ qua đoạn văn', 'Đoán đại không cần đọc chữ'], 'Nhớ phương pháp làm bài đọc hiểu hiệu quả cho học sinh lớp 1.'],
  [35, 'Câu chuyện nào dạy em bài học "Không nói dối để giữ gìn lòng tin của mọi người"?', 'Chú bé chăn cừu', ['Chú bé chăn cừu', 'Bạn của gió', 'Hoa phượng', 'Du lịch biển Việt Nam'], 'Nhớ lại các truyện ngụ ngôn thuộc chủ điểm "Bài học từ cuộc sống".'],
  [35, 'Loài vật nào gắn liền với chủ điểm "Thiên nhiên kì thú"?', 'Chim hải âu và chúa tể rừng xanh', ['Chim hải âu và chúa tể rừng xanh', 'Bác trống trường sơn đỏ', 'Chiếc đèn giao thông ngã tư', 'Chiếc quạt nan của bà'], 'Nhớ các bài đọc khám phá thiên nhiên ở Tuần 29–30.'],
  [35, 'Để chuẩn bị thật tốt cho lớp 2, trong kỳ nghỉ hè em nên làm gì?', 'Vui chơi an toàn, giúp đỡ gia đình và đọc thêm sách truyện', ['Vui chơi an toàn, giúp đỡ gia đình và đọc thêm sách truyện', 'Cất hết sách vở và không đọc chữ nào cả hè', 'Thức thật khuya xem điện thoại mỗi tối', 'Quên hết quy tắc an toàn đã học'], 'Chọn kế hoạch nghỉ hè vừa vui khỏe vừa bổ ích cho học sinh lớp 1.'],
];

export const TV16_WEEKLY_HK2: WeeklyChallengeItem[] = TV16_RAW.map(
  ([week, prompt, correctAnswer, opts, hint], idx) => ({
    id: `tvc-hk2-w${week}-${(idx % 10) + 1}`,
    prompt,
    correctAnswer,
    options: rotateOptions(opts, idx),
    hint,
    week,
    semester: 'hk2',
  })
);
