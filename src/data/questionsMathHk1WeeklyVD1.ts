/**
 * Ngân hàng câu hỏi theo từng tuần – Môn Toán lớp 1 – Học kì I (Tuần 1–18)
 * Mức độ 3 (Vận dụng) – Nhóm 1:
 *  - math-12: Chinh phục thử thách Toán (Tuần 1–18: 180 câu, 10 câu/tuần)
 *
 * Phân bổ bám sát TUYỆT ĐỐI từng tuần trong phân phối chương trình KNTT:
 *  - Tuần 1: Số 0–5 (tuyệt đối mọi số & phương án trong 0–5!)
 *  - Tuần 2: Số 0–10 (đếm, liền trước/sau, số lớn nhất/bé nhất)
 *  - Tuần 3: Nhiều hơn, ít hơn, bằng nhau (KHÔNG dùng kí hiệu >, <, =)
 *  - Tuần 4: So sánh số PV 10 (dấu >, <, =, tìm số thỏa mãn)
 *  - Tuần 5: Bài 5 – Mấy và mấy (tách – gộp số trong phạm vi 4–8)
 *  - Tuần 6: Bài 5 & Bài 6 – Tách – gộp số phạm vi 10 & Luyện tập chung
 *  - Tuần 7: Bài 7 – Đặc điểm số cạnh, số đỉnh 4 hình phẳng cơ bản
 *  - Tuần 8: Bài 8 – Thực hành lắp ghép, xếp hình phẳng (đếm cạnh/que tính/hình ghép)
 *  - Tuần 9–10: Bài 10 – Vận dụng phép cộng PV 10 (TUYỆT ĐỐI KHÔNG PHÉP TRỪ!)
 *  - Tuần 11–12: Bài 11 – Vận dụng phép trừ PV 10
 *  - Tuần 13–14: Bài 12 & 13 – Bảng cộng, bảng trừ PV 10 & bài toán điền số/2 bước nhẹ
 *  - Tuần 15: Bài 14 – Khối lập phương, khối hộp chữ nhật (số mặt, đếm khối)
 *  - Tuần 16: Bài 15 & 16 – Vị trí, định hướng không gian (đếm số bạn trước/sau/trái/phải)
 *  - Tuần 17: Bài 17 & 18 – Ôn tập các số và phép cộng trừ PV 10
 *  - Tuần 18: Bài 19 & 20 – Ôn tập tổng hợp cuối HK I
 *
 * Bảo đảm 100% đáp án số nguyên, chính xác tuyệt đối, KHÔNG lộ đáp án trong gợi ý.
 */

export interface WeeklyMathChallengeQuestion {
  id: string;
  week: number;
  semester: 'hk1';
  prompt: string;
  correctAnswer: number;
  options: number[];
  hint: string;
}

interface RawChallenge {
  prompt: string;
  ans: number;
  hint: string;
}

function makeBoundedOpts(correct: number, minVal: number, maxVal: number, seed: number): number[] {
  const set = new Set<number>([correct]);
  const offsets = seed % 2 === 0 ? [-1, 1, -2, 2, 3, -3] : [1, -1, 2, -2, -3, 3];
  for (const d of offsets) {
    const v = correct + d;
    if (v >= minVal && v <= maxVal && v !== correct) set.add(v);
    if (set.size === 4) break;
  }
  for (let v = minVal; v <= maxVal && set.size < 4; v++) set.add(v);
  return Array.from(set).sort((a, b) => a - b);
}

const MATH12_WEEK_DATA: Record<number, RawChallenge[]> = {
  // Tuần 1: TUYỆT ĐỐI CHỈ SỐ 0–5
  1: [
    { prompt: 'Trong các số 0, 1, 2, 3, 4, 5, số nào lớn nhất?', ans: 5, hint: 'Bé hãy đếm từ 0 đến 5 xem số nào đứng cuối cùng nhé!' },
    { prompt: 'Trong các số 0, 1, 2, 3, 4, 5, số nào bé nhất?', ans: 0, hint: 'Số biểu thị không có đồ vật nào là số nhỏ nhất đấy bé ạ!' },
    { prompt: 'Một bàn tay của bé có bao nhiêu ngón tay?', ans: 5, hint: 'Bé xòe một bàn tay ra và đếm từng ngón tay nhé!' },
    { prompt: 'Số nào đứng liền sau số 3 khi đếm từ 0 đến 5?', ans: 4, hint: 'Bé nhẩm đếm tiến: 1, 2, 3 rồi đến số nào tiếp theo nhỉ?' },
    { prompt: 'Số nào đứng liền trước số 2 khi đếm từ 0 đến 5?', ans: 1, hint: 'Bé đếm từ 0 lên xem số nào đứng ngay trước số 2 nhé!' },
    { prompt: 'Trên đĩa không có quả táo nào cả. Ta dùng số mấy để chỉ số táo trên đĩa?', ans: 0, hint: 'Khi một nhóm không có đồ vật nào thì ta ghi bằng số nào nhỉ?' },
    { prompt: 'Số nào đứng ở giữa số 2 và số 4 trong dãy 0, 1, 2, 3, 4, 5?', ans: 3, hint: 'Bé đếm lần lượt từ 2 đến 4 xem số nào nằm ngay giữa nhé!' },
    { prompt: 'Một chiếc xe ô tô con thông thường có mấy bánh xe lăn trên đường?', ans: 4, hint: 'Xe ô tô con có 2 bánh phía trước và 2 bánh phía sau, bé đếm gộp xem mấy bánh nhé!' },
    { prompt: 'Một chú gà con có bao nhiêu cái chân?', ans: 2, hint: 'Bé nhớ hình ảnh chú gà con đi trong sân xem chú có mấy chân nhé!' },
    { prompt: 'Số nào đứng liền sau số 4 trong các số đã học tuần này?', ans: 5, hint: 'Bé đếm tiếp ngay sau số 4 là đến số nào nhỉ?' },
  ],
  // Tuần 2: Số 0–10
  2: [
    { prompt: 'Hai bàn tay của bé có tất cả bao nhiêu ngón tay?', ans: 10, hint: 'Bé xòe cả hai bàn tay ra và đếm lần lượt từng ngón nhé!' },
    { prompt: 'Số nào đứng liền sau số 8 trong dãy số từ 0 đến 10?', ans: 9, hint: 'Bé đếm tiếp từ 6, 7, 8 xem số tiếp theo là số mấy nhé!' },
    { prompt: 'Số nào đứng liền trước số 7 trong dãy số từ 0 đến 10?', ans: 6, hint: 'Bé đếm lùi 1 bước từ 7 về trước xem gặp số nào nhé!' },
    { prompt: 'Trong các số từ 0 đến 10, số lớn nhất là số nào?', ans: 10, hint: 'Số có hai chữ số đầu tiên bé vừa học ở tuần này là số mấy nhỉ?' },
    { prompt: 'Số nào nằm ngay giữa số 7 và số 9?', ans: 8, hint: 'Bé đếm lần lượt 6, 7, ..., 9 để tìm số đứng giữa nhé!' },
    { prompt: 'Số nào đứng liền sau số 5?', ans: 6, hint: 'Bé đếm tiếp ngay sau 5 trong dãy số từ 0 đến 10 nhé!' },
    { prompt: 'Trong dãy 5, 6, 7, 8, 9, 10, số nào đứng ngay trước số 10?', ans: 9, hint: 'Bé đếm từ 6 đến 10 xem số nào đọc ngay trước số 10 nhé!' },
    { prompt: 'Số nào nằm giữa số 5 và số 7?', ans: 6, hint: 'Bé đếm 4, 5, ..., 7 để tìm số ở chính giữa nhé!' },
    { prompt: 'Trong dãy số từ 1 đến 10, số bé nhất có một chữ số là số mấy?', ans: 1, hint: 'Chú ý đề bài hỏi trong dãy bắt đầu từ 1 đến 10 nhé bé!' },
    { prompt: 'Đếm lùi từ 10 về 6: 10, 9, ?, 7, 6. Số còn thiếu ở dấu hỏi chấm là số nào?', ans: 8, hint: 'Bé đếm ngược lại từ 10: 10, 9 rồi lùi 1 bước nữa là mấy nhỉ?' },
  ],
  // Tuần 3: Nhiều hơn, ít hơn, bằng nhau (KHÔNG dùng >, <, =)
  3: [
    { prompt: 'Bé An có 5 bông hoa, bé Bình có nhiều hơn An 1 bông hoa. Hỏi bé Bình có mấy bông hoa?', ans: 6, hint: 'Nhiều hơn 5 đúng 1 bông thì bé đếm tiến thêm 1 bước từ 5 nhé!' },
    { prompt: 'Giỏ cam có 8 quả, giỏ táo có ít hơn giỏ cam 1 quả. Hỏi giỏ táo có mấy quả?', ans: 7, hint: 'Ít hơn 8 đúng 1 quả thì bé đếm lùi 1 bước từ 8 nhé!' },
    { prompt: 'Trên bàn có 4 chiếc cốc, mẹ đặt số thìa bằng số cốc. Hỏi trên bàn có mấy chiếc thìa?', ans: 4, hint: 'Bằng nhau nghĩa là hai nhóm có cùng một số lượng đấy bé ạ!' },
    { prompt: 'Trong các nhóm có 3 quả, 7 quả, 5 quả, 9 quả, nhóm nhiều nhất có bao nhiêu quả?', ans: 9, hint: 'Bé tìm số lớn nhất trong bốn số 3, 7, 5, 9 nhé!' },
    { prompt: 'Trong các hộp có 6 viên bi, 2 viên bi, 8 viên bi, 4 viên bi, hộp ít nhất có mấy viên bi?', ans: 2, hint: 'Bé tìm số bé nhất trong bốn số 6, 2, 8, 4 nhé!' },
    { prompt: 'Bạn Mai có 7 cái kẹo, số kẹo của Lan bằng số kẹo của Mai. Hỏi bạn Lan có mấy cái kẹo?', ans: 7, hint: 'Hai bạn có số kẹo bằng nhau nên số kẹo của Lan giống hệt của Mai nhé!' },
    { prompt: 'Bể A có 9 con cá, bể B có ít hơn bể A 1 con cá. Hỏi bể B có mấy con cá?', ans: 8, hint: 'Ít hơn 9 một con là số đứng liền trước số 9 đấy bé ạ!' },
    { prompt: 'Đĩa trái có 6 cái bánh, đĩa phải có nhiều hơn đĩa trái 1 cái bánh. Hỏi đĩa phải có mấy cái bánh?', ans: 7, hint: 'Nhiều hơn 6 một cái là số đứng liền sau số 6 nhé!' },
    { prompt: 'Có 5 bạn nhỏ, mỗi bạn đội 1 chiếc mũ thì vừa đủ. Hỏi có tất cả bao nhiêu chiếc mũ?', ans: 5, hint: 'Mỗi bạn một chiếc vừa đủ nghĩa là số mũ bằng số bạn đấy bé ạ!' },
    { prompt: 'Rổ đỏ có 10 quả dâu, rổ xanh có ít hơn rổ đỏ 1 quả. Hỏi rổ xanh có mấy quả dâu?', ans: 9, hint: 'Số ít hơn 10 một đơn vị là số đứng liền trước 10 nhé!' },
  ],
  // Tuần 4: So sánh số PV 10 (dấu >, <, =)
  4: [
    { prompt: 'Số nào vừa lớn hơn 6 vừa bé hơn 8?', ans: 7, hint: 'Bé đếm 5, 6, ..., 8 xem số nào nằm giữa 6 và 8 nhé!' },
    { prompt: 'Trong các số 4, 9, 2, 7, số lớn nhất là số nào?', ans: 9, hint: 'Bé so sánh từng số xem số nào đứng sau cùng khi đếm từ 0 đến 10 nhé!' },
    { prompt: 'Trong các số 8, 3, 10, 5, số bé nhất là số nào?', ans: 3, hint: 'Bé xem số nào xuất hiện sớm nhất khi đếm từ 0 đến 10 nhé!' },
    { prompt: 'Tìm số thích hợp điền vào ô trống sao cho: 8 < [ ? ] < 10', ans: 9, hint: 'Bé tìm con số đứng ngay giữa số 8 và số 10 nhé!' },
    { prompt: 'Tìm số bé nhất trong các số lớn hơn 4: 5, 7, 6, 9', ans: 5, hint: 'Trong các số đã cho, số nào nhỏ nhất nhưng vẫn lớn hơn 4 nhỉ?' },
    { prompt: 'Tìm số lớn nhất trong các số bé hơn 9: 8, 5, 3, 6', ans: 8, hint: 'Bé tìm số lớn nhất trong bốn số 8, 5, 3, 6 nhé!' },
    { prompt: 'Điền số thích hợp vào chỗ chấm: 5 = [ ? ]', ans: 5, hint: 'Hai số bằng nhau thì ở hai bên dấu bằng phải là cùng một số nhé!' },
    { prompt: 'Số nào vừa lớn hơn 3 vừa bé hơn 5?', ans: 4, hint: 'Bé đếm 2, 3, ..., 5 để tìm số ở giữa nhé!' },
    { prompt: 'Có bao nhiêu số nằm giữa số 2 và số 6 (không tính 2 và 6)?', ans: 3, hint: 'Bé liệt kê các số lớn hơn 2 và bé hơn 6 rồi đếm xem có mấy số nhé!' },
    { prompt: 'Số nào lớn hơn 9 trong phạm vi các số từ 0 đến 10?', ans: 10, hint: 'Trong các số từ 0 đến 10, chỉ có một số đứng sau số 9 thôi nhé!' },
  ],
  // Tuần 5: Bài 5 – Mấy và mấy (tách – gộp số trong PV 4–8)
  5: [
    { prompt: 'Tách số 5 thành hai phần: 5 gồm 2 và mấy?', ans: 3, hint: 'Bé xòe 5 ngón tay, gập bớt 2 ngón xuống rồi đếm số ngón còn giơ lên nhé!' },
    { prompt: 'Gộp 3 quả táo và 2 quả táo lại thì được tất cả mấy quả táo?', ans: 5, hint: 'Bé xòe 3 ngón tay trái và 2 ngón tay phải rồi đếm gộp cả hai tay nhé!' },
    { prompt: 'Tách số 6 thành hai phần: 6 gồm 4 và mấy?', ans: 2, hint: 'Bé dùng 6 que tính, chia 4 que sang bên trái xem bên phải còn mấy que nhé!' },
    { prompt: 'Gộp 4 và 3 ta được số mấy?', ans: 7, hint: 'Bé đếm gộp 4 bông hoa và 3 bông hoa xem có tất cả mấy bông nhé!' },
    { prompt: 'Tách số 7 thành hai phần: 7 gồm 5 và mấy?', ans: 2, hint: 'Bé lấy 7 ngón tay, bỏ riêng 5 ngón một bàn tay xem tay kia còn mấy ngón nhé!' },
    { prompt: 'Tách số 4 thành hai phần bằng nhau: 4 gồm 2 và mấy?', ans: 2, hint: 'Chia 4 cái kẹo thành hai phần bằng nhau, mỗi phần có mấy cái nhỉ?' },
    { prompt: 'Gộp 5 và 3 ta được số mấy?', ans: 8, hint: 'Bé xòe 5 ngón một tay và 3 ngón tay kia rồi đếm hết cả hai tay nhé!' },
    { prompt: 'Tách số 8 thành hai phần: 8 gồm 4 và mấy?', ans: 4, hint: 'Bé chia đều 8 viên bi vào hai hộp giống nhau xem hộp thứ hai có mấy viên nhé!' },
    { prompt: 'Tách số 6 thành hai phần bằng nhau: 6 gồm 3 và mấy?', ans: 3, hint: 'Bé chia 6 quả dâu thành hai phần bằng nhau để tìm phần còn lại nhé!' },
    { prompt: 'Gộp 2 và 5 ta được số mấy?', ans: 7, hint: 'Bé đếm tiếp thêm 2 bước bắt đầu từ 5 nhé!' },
  ],
  // Tuần 6: Bài 5 & Bài 6 – Tách – gộp số PV 10 & Luyện tập chung
  6: [
    { prompt: 'Tách số 9 thành hai phần: 9 gồm 5 và mấy?', ans: 4, hint: 'Bé xòe 9 ngón tay, tách riêng 5 ngón một tay xem bàn tay còn lại có mấy ngón nhé!' },
    { prompt: 'Tách số 10 thành hai phần bằng nhau: 10 gồm 5 và mấy?', ans: 5, hint: 'Hai bàn tay có 10 ngón, một bàn tay có 5 ngón, vậy bàn tay kia có mấy ngón nhỉ?' },
    { prompt: 'Gộp 6 và 4 ta được số mấy?', ans: 10, hint: 'Bé đếm gộp 6 que tính với 4 que tính xem được tất cả mấy que nhé!' },
    { prompt: 'Tách số 10: 10 gồm 7 và mấy?', ans: 3, hint: 'Bé xòe đủ 10 ngón tay, gập 7 ngón xuống xem còn lại mấy ngón giơ lên nhé!' },
    { prompt: 'Tách số 9: 9 gồm 6 và mấy?', ans: 3, hint: 'Từ 6 đếm thêm mấy bước nữa thì tới đúng 9 nhỉ?' },
    { prompt: 'Gộp 7 và 2 ta được số mấy?', ans: 9, hint: 'Bé đếm tiến thêm 2 bước từ 7 nhé!' },
    { prompt: 'Tách số 10: 10 gồm 8 và mấy?', ans: 2, hint: 'Từ 8 đếm thêm mấy bước nữa để tròn 10 nhỉ?' },
    { prompt: 'Gộp 4 và 4 ta được số mấy?', ans: 8, hint: 'Bé đếm gộp hai nhóm mỗi nhóm 4 đồ vật nhé!' },
    { prompt: 'Tách số 8: 8 gồm 5 và mấy?', ans: 3, hint: 'Từ 5 đếm thêm mấy bước nữa thì được 8 nhỉ?' },
    { prompt: 'Gộp 9 và 1 ta được số mấy?', ans: 10, hint: 'Số liền sau số 9 chính là kết quả khi gộp 9 và 1 đấy bé ạ!' },
  ],
  // Tuần 7: Bài 7 – Hình phẳng (số cạnh, số đỉnh)
  7: [
    { prompt: 'Một hình tam giác có bao nhiêu cạnh thẳng?', ans: 3, hint: 'Bé nhớ hình lá cờ hay biển báo tam giác rồi đếm số cạnh xung quanh nó nhé!' },
    { prompt: 'Một hình vuông có bao nhiêu cạnh bằng nhau?', ans: 4, hint: 'Bé đếm số cạnh xung quanh chiếc khăn tay hình vuông nhé!' },
    { prompt: 'Một hình chữ nhật có bao nhiêu cạnh tất cả?', ans: 4, hint: 'Hình chữ nhật có 2 cạnh dài và 2 cạnh ngắn, bé đếm tổng số cạnh nhé!' },
    { prompt: 'Một hình tròn có bao nhiêu góc nhọn?', ans: 0, hint: 'Đường viền hình tròn cong đều khép kín, bé xem có góc nhọn nào không nhé!' },
    { prompt: 'Một hình tam giác có bao nhiêu đỉnh (góc)?', ans: 3, hint: 'Mỗi chỗ hai cạnh của hình tam giác gặp nhau tạo thành 1 đỉnh, bé đếm xem mấy đỉnh nhé!' },
    { prompt: 'Một chiếc bảng lớp hình chữ nhật có mấy cạnh dài bằng nhau?', ans: 2, hint: 'Hình chữ nhật gồm các cạnh dài ở trên – dưới và cạnh ngắn ở hai bên đấy bé ạ!' },
    { prompt: 'Một hình vuông có mấy góc vuông?', ans: 4, hint: 'Bé đếm các góc ở xung quanh tờ giấy hình vuông nhé!' },
    { prompt: 'Để xếp thành 1 hình tam giác bằng que tính, bé cần ít nhất mấy que tính?', ans: 3, hint: 'Mỗi cạnh hình tam giác dùng 1 que tính, bé đếm xem cần mấy que nhé!' },
    { prompt: 'Để xếp thành 1 hình vuông từ các que tính bằng nhau, bé cần ít nhất mấy que tính?', ans: 4, hint: 'Mỗi cạnh hình vuông cần 1 que tính bằng nhau đấy bé ạ!' },
    { prompt: 'Một hình chữ nhật có mấy cạnh ngắn bằng nhau?', ans: 2, hint: 'Bé quan sát hai cạnh ngắn ở bên trái và bên phải của quyển vở nhé!' },
  ],
  // Tuần 8: Bài 8 – Thực hành lắp ghép, xếp hình phẳng
  8: [
    { prompt: 'Bé dùng 2 hình tam giác vuông bằng nhau ghép sát cạnh chéo lại thì tạo thành 1 hình vuông. Hỏi bé đã dùng mấy hình tam giác?', ans: 2, hint: 'Bé đọc kỹ đề bài xem cần bao nhiêu mảnh tam giác ghép lại nhé!' },
    { prompt: 'Bé xếp 2 hình vuông giống nhau nằm sát cạnh nhau để tạo thành 1 hình chữ nhật dài. Cần mấy hình vuông?', ans: 2, hint: 'Đặt hai viên gạch vuông nối tiếp nhau sẽ tạo thành một hình chữ nhật dài đấy bé ạ!' },
    { prompt: 'Bé xếp 2 hình tam giác rời nhau bằng que tính (mỗi hình cần 3 que). Hỏi bé cần tất cả mấy que tính?', ans: 6, hint: 'Bé gộp 3 que tính của hình thứ nhất và 3 que tính của hình thứ hai nhé!' },
    { prompt: 'Bé vẽ ngôi nhà gồm 1 mái hình tam giác, 1 thân hình vuông và 2 cửa sổ hình vuông. Hỏi có tất cả mấy hình vuông?', ans: 3, hint: 'Bé đếm gộp 1 hình vuông làm thân nhà và 2 hình vuông nhỏ làm cửa sổ nhé!' },
    { prompt: 'Tranh chiếc xe tải vẽ 1 thùng chữ nhật, 1 đầu xe chữ nhật và 2 bánh xe tròn. Có mấy hình tròn?', ans: 2, hint: 'Bé xem bộ phận nào trên tranh xe tải có dạng hình tròn và đếm số lượng nhé!' },
    { prompt: 'Bé xếp 2 hình vuông rời nhau bằng que tính (mỗi hình dùng 4 que). Hỏi cần tất cả mấy que tính?', ans: 8, hint: 'Bé gộp 4 que của hình thứ nhất và 4 que của hình thứ hai nhé!' },
    { prompt: 'Một cây thông giấy được ghép từ 3 hình tam giác làm tán và 1 hình chữ nhật làm thân. Cây thông ghép từ tất cả mấy hình?', ans: 4, hint: 'Bé đếm gộp 3 hình tam giác và 1 hình chữ nhật nhé!' },
    { prompt: 'Bức tranh đoàn tàu có 2 toa tàu, mỗi toa gắn 2 bánh xe tròn. Hỏi đoàn tàu có tất cả mấy bánh xe tròn?', ans: 4, hint: 'Toa thứ nhất có 2 bánh, toa thứ hai có 2 bánh, bé gộp lại xem mấy bánh nhé!' },
    { prompt: 'Bé ghép 4 viên gạch vuông nhỏ thành 1 hình vuông lớn (2 hàng, mỗi hàng 2 viên). Hỏi bé đã dùng mấy viên gạch vuông nhỏ?', ans: 4, hint: 'Bé gộp 2 viên hàng trên và 2 viên hàng dưới nhé!' },
    { prompt: 'Bé gấp một tờ giấy hình vuông làm đôi theo một đường thẳng để cắt thành 2 hình chữ nhật bằng nhau. Bé thu được mấy hình chữ nhật?', ans: 2, hint: 'Cắt đôi tờ giấy theo một đường thẳng thì chia làm mấy mảnh nhỉ?' },
  ],
  // Tuần 9: Bài 10 – Vận dụng phép cộng PV 10 (TUYỆT ĐỐI CHỈ PHÉP CỘNG!)
  9: [
    { prompt: 'Tìm số còn thiếu trong phép cộng: 3 + [ ? ] = 5', ans: 2, hint: 'Bé đếm thêm từ 3 cho đến khi chạm tới 5 xem thêm mấy bước nhé!' },
    { prompt: 'Tìm số còn thiếu trong phép cộng: [ ? ] + 2 = 6', ans: 4, hint: 'Mấy gộp với 2 thì được 6 nhỉ? Bé tách 6 thành 2 và phần còn lại nhé!' },
    { prompt: 'Bé có 2 viên bi đỏ, 3 viên bi xanh và 1 viên bi vàng. Bé có tất cả mấy viên bi?', ans: 6, hint: 'Bé cộng lần lượt: 2 + 3 trước, rồi cộng thêm 1 nữa nhé!' },
    { prompt: 'Hai đĩa bánh giống nhau, mỗi đĩa có 4 cái bánh. Cả hai đĩa có tất cả mấy cái bánh?', ans: 8, hint: 'Bé tính phép cộng 4 + 4 nhé!' },
    { prompt: 'Tìm số còn thiếu trong phép cộng: 4 + [ ? ] = 7', ans: 3, hint: 'Bé đếm thêm từ 4 tới 7 xem cần thêm mấy đơn vị nhé!' },
    { prompt: 'Trong vườn có 3 con gà mái, 2 con gà trống và 2 con vịt. Có tất cả mấy con vật?', ans: 7, hint: 'Bé cộng lần lượt: 3 + 2 rồi cộng tiếp 2 nhé!' },
    { prompt: 'Tìm số thích hợp: 5 + [ ? ] = 8', ans: 3, hint: 'Bé đếm thêm từ 5 lên 8 xem thêm mấy bước nhé!' },
    { prompt: 'Bạn An có 4 quyển truyện, bạn Bình có 5 quyển truyện. Cả hai bạn có tất cả mấy quyển truyện?', ans: 9, hint: 'Bé gộp số truyện của An và Bình bằng phép cộng 4 + 5 nhé!' },
    { prompt: 'Tìm số còn thiếu: [ ? ] + 3 = 6', ans: 3, hint: 'Số nào cộng với 3 thì bằng 6 nhỉ?' },
    { prompt: 'Trên cành có 2 chim sẻ, 3 chim sâu và 4 chim chào mào. Có tất cả mấy chú chim?', ans: 9, hint: 'Bé cộng lần lượt 2 + 3 trước rồi cộng thêm 4 nhé!' },
  ],
  // Tuần 10: Bài 10 (tiếp) – Phép cộng PV 10 (kể cả +0, tổng 10; TUYỆT ĐỐI CHỈ PHÉP CỘNG!)
  10: [
    { prompt: 'Tìm số còn thiếu trong phép cộng: 6 + [ ? ] = 10', ans: 4, hint: 'Bé đếm thêm từ 6 đến 10 xem cần thêm mấy đơn vị nhé!' },
    { prompt: 'Tìm số còn thiếu trong phép cộng: 7 + [ ? ] = 7', ans: 0, hint: 'Số nào cộng vào mà kết quả vẫn giữ nguyên bằng 7 nhỉ?' },
    { prompt: 'Tìm số thích hợp: [ ? ] + 5 = 10', ans: 5, hint: 'Mấy cộng với 5 thì bằng 10 nhỉ?' },
    { prompt: 'Tính nhanh dãy cộng: 3 + 2 + 5 = ?', ans: 10, hint: 'Bé tính 3 + 2 trước, rồi lấy kết quả cộng thêm 5 nhé!' },
    { prompt: 'Tính nhanh dãy cộng: 4 + 0 + 5 = ?', ans: 9, hint: '4 cộng 0 vẫn bằng 4, rồi bé cộng tiếp với 5 nhé!' },
    { prompt: 'Túi trái có 3 quả cam, túi giữa có 3 quả cam, túi phải có 3 quả cam. Có tất cả mấy quả cam?', ans: 9, hint: 'Bé cộng lần lượt: 3 + 3 rồi cộng tiếp 3 nhé!' },
    { prompt: 'Tìm số còn thiếu: 2 + [ ? ] = 10', ans: 8, hint: 'Từ 2 cần thêm mấy đơn vị nữa để tròn 10 nhỉ?' },
    { prompt: 'Bé Nam có 5 cái kẹo, mẹ cho thêm 3 cái, bố cho thêm 2 cái. Nam có tất cả mấy cái kẹo?', ans: 10, hint: 'Bé tính 5 + 3 trước rồi cộng thêm 2 nhé!' },
    { prompt: 'Tìm số còn thiếu: [ ? ] + 0 = 9', ans: 9, hint: 'Một số cộng với 0 thì bằng chính số đó. Bé hãy quan sát kết quả ở vế phải nhé!' },
    { prompt: 'Tính tổng ba số: 1 + 4 + 3 = ?', ans: 8, hint: 'Bé cộng từ trái sang phải: 1 + 4 trước, sau đó cộng thêm 3 nhé!' },
  ],
  // Tuần 11: Bài 11 – Vận dụng phép trừ PV 10
  11: [
    { prompt: 'Tìm số còn thiếu trong phép trừ: 7 - [ ? ] = 4', ans: 3, hint: '7 bớt đi mấy thì còn lại 4 nhỉ? Bé đếm lùi từ 7 về 4 xem mấy bước nhé!' },
    { prompt: 'Tìm số còn thiếu trong phép trừ: 9 - [ ? ] = 5', ans: 4, hint: 'Bé tách 9 thành 5 và mấy để tìm số cần điền nhé!' },
    { prompt: 'Có 8 quả bóng, 2 quả bị nổ, rồi bé tặng bạn 1 quả. Hỏi bé còn lại mấy quả bóng?', ans: 5, hint: 'Bé tính lần lượt từ trái sang phải: 8 - 2 trước, rồi trừ tiếp 1 nhé!' },
    { prompt: 'Tìm số còn thiếu: 6 - [ ? ] = 2', ans: 4, hint: '6 bớt đi mấy thì còn lại 2 nhỉ?' },
    { prompt: 'Trên đĩa có 9 cái bánh, bé ăn 3 cái, em ăn 2 cái. Trên đĩa còn lại mấy cái bánh?', ans: 4, hint: 'Bé tính 9 - 3 trước, rồi lấy kết quả trừ tiếp 2 nhé!' },
    { prompt: 'Tìm số còn thiếu: [ ? ] - 2 = 5', ans: 7, hint: 'Số ban đầu bớt đi 2 thì còn 5, vậy số ban đầu bằng 5 gộp với 2 đấy bé ạ!' },
    { prompt: 'Thực hiện tính lần lượt: 8 - 3 - 2 = ?', ans: 3, hint: 'Bé tính 8 - 3 trước, rồi trừ tiếp đi 2 nhé!' },
    { prompt: 'Giỏ có 7 quả táo, mẹ lấy 2 quả ép nước và 1 quả cho bé ăn. Trong giỏ còn mấy quả táo?', ans: 4, hint: 'Bé lấy 7 trừ 2 trước, rồi trừ thêm 1 nhé!' },
    { prompt: 'Tìm số còn thiếu: 5 - [ ? ] = 1', ans: 4, hint: '5 bớt đi mấy để còn đúng 1 nhỉ?' },
    { prompt: 'Thực hiện tính lần lượt: 9 - 4 - 3 = ?', ans: 2, hint: 'Bé tính 9 - 4 trước, sau đó trừ tiếp 3 nhé!' },
  ],
  // Tuần 12: Bài 11 (tiếp) – Phép trừ PV 10 (trừ 0, số trừ chính nó, 10 trừ đi...)
  12: [
    { prompt: 'Tìm số còn thiếu: 10 - [ ? ] = 6', ans: 4, hint: '10 gồm 6 và mấy nhỉ? Số đó chính là số cần điền!' },
    { prompt: 'Tìm số còn thiếu: 8 - [ ? ] = 8', ans: 0, hint: '8 bớt đi mấy thì vẫn còn nguyên 8 nhỉ?' },
    { prompt: 'Tìm số còn thiếu: 7 - [ ? ] = 0', ans: 7, hint: '7 bớt đi hết mấy đơn vị thì không còn lại gì (bằng 0) nhỉ?' },
    { prompt: 'Tính nhanh: 10 - 3 - 2 = ?', ans: 5, hint: 'Bé tính 10 - 3 trước rồi trừ tiếp 2 nhé!' },
    { prompt: 'Bé có 10 viên kẹo, bé cho An 4 viên và cho Bình 4 viên. Bé còn lại mấy viên kẹo?', ans: 2, hint: 'Bé lấy 10 - 4 trước, rồi trừ tiếp 4 nữa nhé!' },
    { prompt: 'Tìm số ban đầu: [ ? ] - 4 = 6', ans: 10, hint: 'Số nào bớt đi 4 thì còn 6? Bé gộp 6 và 4 lại nhé!' },
    { prompt: 'Tính nhanh: 10 - 5 - 5 = ?', ans: 0, hint: '10 trừ 5 còn mấy, rồi lấy số đó trừ tiếp 5 nhé!' },
    { prompt: 'Tính nhanh: 9 - 0 - 3 = ?', ans: 6, hint: '9 trừ 0 vẫn bằng 9, sau đó bé trừ tiếp đi 3 nhé!' },
    { prompt: 'Tìm số còn thiếu: 10 - [ ? ] = 3', ans: 7, hint: 'Bé đếm lùi từ 10 về 3 hoặc nhớ 10 gồm 3 và mấy nhé!' },
    { prompt: 'Trên cành có 10 quả khế, chim ăn 2 quả, gió làm rụng 3 quả. Trên cành còn mấy quả khế?', ans: 5, hint: 'Bé tính lần lượt 10 - 2 rồi trừ tiếp 3 nhé!' },
  ],
  // Tuần 13: Bài 12 – Bảng cộng, bảng trừ trong phạm vi 10
  13: [
    { prompt: 'Tính giá trị biểu thức: 4 + 5 - 3 = ?', ans: 6, hint: 'Bé tính từ trái sang phải: 4 + 5 trước, rồi trừ đi 3 nhé!' },
    { prompt: 'Tính giá trị biểu thức: 9 - 4 + 2 = ?', ans: 7, hint: 'Bé tính 9 - 4 trước, sau đó cộng thêm 2 nhé!' },
    { prompt: 'Từ 3 số 3, 5, 8 ta có 3 + 5 = 8. Vậy 8 - 3 bằng mấy?', ans: 5, hint: 'Bé vận dụng mối liên hệ giữa phép cộng và phép trừ trong bảng nhé!' },
    { prompt: 'Tính giá trị biểu thức: 6 + 4 - 5 = ?', ans: 5, hint: 'Bé tính 6 + 4 trước rồi trừ đi 5 nhé!' },
    { prompt: 'Trên xe buýt có 6 bạn, đến trạm có 2 bạn xuống và 3 bạn lên. Trên xe lúc này có mấy bạn?', ans: 7, hint: 'Bé tính 6 - 2 trước rồi cộng thêm 3 bạn mới lên nhé!' },
    { prompt: 'Tìm số thích hợp: 3 + [ ? ] = 9', ans: 6, hint: 'Trong bảng cộng trừ PV 10, bé tính 9 - 3 để tìm số còn thiếu nhé!' },
    { prompt: 'Tính giá trị biểu thức: 10 - 6 + 4 = ?', ans: 8, hint: 'Bé tính 10 - 6 trước rồi cộng thêm 4 nhé!' },
    { prompt: 'Bé có 5 nhãn vở, mẹ cho thêm 4 nhãn vở, bé dán hết 2 nhãn vở. Bé còn lại mấy nhãn vở?', ans: 7, hint: 'Bé lấy 5 + 4 trước rồi trừ đi 2 nhãn đã dán nhé!' },
    { prompt: 'Tìm số thích hợp: [ ? ] + 4 = 10', ans: 6, hint: 'Bé lấy 10 - 4 để tìm số hạng còn thiếu nhé!' },
    { prompt: 'Tính giá trị biểu thức: 7 - 5 + 8 = ?', ans: 10, hint: 'Bé tính 7 - 5 trước rồi cộng thêm 8 nhé!' },
  ],
  // Tuần 14: Bài 13 – Luyện tập chung cộng trừ PV 10
  14: [
    { prompt: 'Tính kết quả: 8 - 3 + 5 = ?', ans: 10, hint: 'Bé tính từ trái sang phải: 8 - 3 trước rồi cộng thêm 5 nhé!' },
    { prompt: 'Tính kết quả: 5 + 4 - 6 = ?', ans: 3, hint: 'Bé tính 5 + 4 trước rồi trừ đi 6 nhé!' },
    { prompt: 'Tìm số điền vào ô trống sao cho hai bên bằng nhau: 4 + 3 = 5 + [ ? ]', ans: 2, hint: 'Bé tính 4 + 3 trước, rồi xem 5 cộng thêm mấy thì được kết quả đó nhé!' },
    { prompt: 'Tìm số điền vào ô trống: 9 - 2 = 10 - [ ? ]', ans: 3, hint: 'Bé tính 9 - 2 trước, rồi xem 10 trừ đi mấy thì bằng kết quả đó nhé!' },
    { prompt: 'Hộp bút có 7 cây bút, bé cho mượn 3 cây rồi mua thêm 4 cây mới. Hộp bút có mấy cây bút?', ans: 8, hint: 'Bé tính 7 - 3 trước rồi cộng thêm 4 cây mới mua nhé!' },
    { prompt: 'Tính kết quả: 10 - 8 + 7 = ?', ans: 9, hint: 'Bé tính 10 - 8 trước rồi cộng tiếp với 7 nhé!' },
    { prompt: 'Tìm số điền vào ô trống: 6 + 2 = 10 - [ ? ]', ans: 2, hint: 'Bé tính 6 + 2 trước rồi xem 10 bớt đi mấy để bằng kết quả đó nhé!' },
    { prompt: 'Đĩa có 10 quả nho, bé ăn 4 quả rồi ăn thêm 2 quả nữa. Trên đĩa còn lại mấy quả nho?', ans: 4, hint: 'Bé lấy 10 - 4 trước rồi trừ tiếp đi 2 nhé!' },
    { prompt: 'Tính kết quả: 2 + 7 - 4 = ?', ans: 5, hint: 'Bé tính 2 + 7 trước rồi trừ đi 4 nhé!' },
    { prompt: 'Tìm số điền vào ô trống: 8 - 5 = 1 + [ ? ]', ans: 2, hint: 'Bé tính 8 - 5 trước rồi xem 1 cộng mấy thì được kết quả đó nhé!' },
  ],
  // Tuần 15: Bài 14 – Khối lập phương, khối hộp chữ nhật (số mặt, đếm khối)
  15: [
    { prompt: 'Một khối lập phương (như con xúc xắc) có bao nhiêu mặt đều là hình vuông?', ans: 6, hint: 'Khối lập phương có mặt trên, mặt dưới và 4 mặt xung quanh, bé đếm gộp lại nhé!' },
    { prompt: 'Một khối hộp chữ nhật (như hộp sữa tươi) có bao nhiêu mặt tất cả?', ans: 6, hint: 'Khối hộp chữ nhật cũng có mặt trên, mặt dưới và 4 mặt bên xung quanh nhé!' },
    { prompt: 'Bé xếp một tháp gỗ gồm 3 khối lập phương ở tầng dưới và 2 khối lập phương ở tầng trên. Cả tháp có mấy khối?', ans: 5, hint: 'Bé cộng số khối tầng dưới với số khối tầng trên nhé!' },
    { prompt: 'Trên bàn có 4 khối lập phương và 5 khối hộp chữ nhật. Có tất cả bao nhiêu khối hình?', ans: 9, hint: 'Bé cộng số khối lập phương và số khối hộp chữ nhật lại nhé!' },
    { prompt: 'Bé có 8 khối gỗ lập phương, bé dùng 3 khối để xếp chiếc cầu. Bé còn lại mấy khối gỗ?', ans: 5, hint: 'Bé lấy số khối ban đầu trừ đi số khối đã dùng nhé!' },
    { prompt: 'Bé xếp 2 hàng khối hộp chữ nhật, mỗi hàng có 4 khối. Hỏi bé đã xếp tất cả mấy khối?', ans: 8, hint: 'Bé cộng số khối của hai hàng lại: 4 + 4 nhé!' },
    { prompt: 'Một tòa nhà đồ chơi có 6 khối hộp chữ nhật, bé tháo bớt 2 khối ở trên cùng. Tòa nhà còn lại mấy khối?', ans: 4, hint: 'Tháo bớt đi thì bé làm phép tính trừ 6 - 2 nhé!' },
    { prompt: 'Trong hộp đồ chơi có 3 khối lập phương đỏ, 3 khối lập phương xanh và 4 khối hộp chữ nhật. Có tất cả mấy khối đồ chơi?', ans: 10, hint: 'Bé cộng lần lượt 3 + 3 rồi cộng tiếp với 4 nhé!' },
    { prompt: 'Bé cần 10 khối lập phương để ghép bức tường. Bé đã có 6 khối, hỏi bé cần lấy thêm mấy khối nữa?', ans: 4, hint: 'Từ 6 cần thêm mấy khối nữa để đủ 10 khối nhỉ?' },
    { prompt: 'Trên kệ có 9 khối hình, trong đó có 4 khối lập phương, còn lại là khối hộp chữ nhật. Hỏi có mấy khối hộp chữ nhật?', ans: 5, hint: 'Bé lấy tổng số khối trừ đi số khối lập phương nhé!' },
  ],
  // Tuần 16: Bài 15 & 16 – Vị trí, định hướng không gian (tư duy vị trí kết hợp số lượng PV 10)
  16: [
    { prompt: 'Có 5 bạn xếp thành một hàng dọc. Bạn An đứng chính giữa hàng. Hỏi phía trước An có mấy bạn?', ans: 2, hint: '5 bạn gồm: phía trước An, chính bạn An ở giữa, và phía sau An bằng phía trước nhé!' },
    { prompt: 'Có 7 quyển sách xếp hàng ngang, quyển sách đỏ nằm chính giữa. Hỏi bên trái quyển sách đỏ có mấy quyển?', ans: 3, hint: 'Bỏ quyển ở giữa ra còn 6 quyển chia đều hai bên trái và phải đấy bé ạ!' },
    { prompt: 'Trong hàng dọc gồm 6 bạn, đứng trước bạn Nam có 2 bạn. Hỏi phía sau bạn Nam có mấy bạn?', ans: 3, hint: '6 bạn trừ 2 bạn đứng trước và trừ chính bạn Nam (1 bạn) xem còn mấy bạn đứng sau nhé!' },
    { prompt: 'Trên giá sách, tầng trên có 4 quyển truyện, tầng dưới có 5 quyển truyện. Cả hai tầng có mấy quyển truyện?', ans: 9, hint: 'Bé cộng số truyện tầng trên và tầng dưới lại nhé!' },
    { prompt: 'Bên trái bàn có 3 cái bút, bên phải bàn có 6 cái bút. Hỏi bên phải nhiều hơn bên trái mấy cái bút?', ans: 3, hint: 'Bé lấy số bút bên phải trừ đi số bút bên trái nhé!' },
    { prompt: 'Có 3 bạn đứng phía trước cô giáo và 5 bạn đứng phía sau cô giáo. Có tất cả mấy bạn học sinh?', ans: 8, hint: 'Bé gộp số bạn phía trước và số bạn phía sau lại nhé!' },
    { prompt: 'Trong hàng ngang 8 bông hoa, có 3 bông nằm bên trái bông hoa đỏ. Hỏi bên phải bông hoa đỏ có mấy bông?', ans: 4, hint: '8 bông trừ đi 3 bông bên trái và trừ chính bông hoa đỏ (1 bông) nhé!' },
    { prompt: 'Trên cành cây có 5 con chim, dưới gốc cây có 4 con gà. Hỏi cả phía trên và phía dưới có tất cả mấy con vật?', ans: 9, hint: 'Bé cộng số con vật ở trên cành và dưới gốc cây lại nhé!' },
    { prompt: 'Có 9 bạn xếp hàng, bạn Lan đứng ở chính giữa. Hỏi bên phải bạn Lan có mấy bạn?', ans: 4, hint: 'Bỏ bạn Lan ở giữa ra còn 8 bạn chia đều hai bên trái và phải nhé!' },
    { prompt: 'Trên bàn có 7 đồ vật, trong đó 2 đồ vật ở bên trái hộp bút, còn lại ở bên phải hộp bút. Bên phải hộp bút có mấy đồ vật?', ans: 4, hint: '7 đồ vật gồm 2 vật bên trái, 1 hộp bút ở giữa và số đồ vật bên phải đấy bé ạ!' },
  ],
  // Tuần 17: Bài 17 & 18 – Ôn tập các số và phép cộng trừ PV 10
  17: [
    { prompt: 'Số lớn nhất có một chữ số là số nào?', ans: 9, hint: 'Bé đếm các số có 1 chữ số từ 0 đến hết hàng đơn vị xem số nào lớn nhất nhé!' },
    { prompt: 'Số bé nhất có hai chữ số là số nào?', ans: 10, hint: 'Đứng ngay sau số 9 là số đầu tiên được viết bởi hai chữ số đấy bé ạ!' },
    { prompt: 'Tính nhanh: 3 + 4 + 3 = ?', ans: 10, hint: 'Bé tính 3 + 4 trước rồi cộng thêm 3 nhé!' },
    { prompt: 'Tính nhanh: 10 - 2 - 3 = ?', ans: 5, hint: 'Bé tính 10 - 2 trước rồi trừ tiếp 3 nhé!' },
    { prompt: 'Tìm số còn thiếu: 5 + [ ? ] = 9', ans: 4, hint: 'Bé lấy 9 - 5 để tìm số cần điền nhé!' },
    { prompt: 'Tìm số còn thiếu: 10 - [ ? ] = 2', ans: 8, hint: '10 gồm 2 và mấy nhỉ?' },
    { prompt: 'Tìm số thích hợp: 7 - 3 = 2 + [ ? ]', ans: 2, hint: 'Bé tính 7 - 3 trước rồi xem 2 cộng mấy thì bằng kết quả đó nhé!' },
    { prompt: 'Bạn Hoa có 6 bông hoa, Lan có 4 bông hoa. Cả hai bạn tặng cô 3 bông. Hai bạn còn lại mấy bông hoa?', ans: 7, hint: 'Bé tính tổng số hoa của hai bạn trước rồi trừ đi 3 bông đã tặng nhé!' },
    { prompt: 'Tìm số thích hợp: 6 + 3 - 5 = ?', ans: 4, hint: 'Bé tính 6 + 3 trước rồi trừ đi 5 nhé!' },
    { prompt: 'Có bao nhiêu số lớn hơn 4 và bé hơn 10?', ans: 5, hint: 'Bé đếm lần lượt các số đứng sau 4 và trước 10 xem có mấy số nhé!' },
  ],
  // Tuần 18: Bài 19 & 20 – Ôn tập tổng hợp cuối HK I
  18: [
    { prompt: 'Tổng của số bé nhất có 1 chữ số (0) và số lớn nhất có 1 chữ số (9) bằng mấy?', ans: 9, hint: 'Bé thực hiện phép cộng 0 + 9 nhé!' },
    { prompt: 'Hiệu của số 10 và số liền trước số 4 là mấy?', ans: 7, hint: 'Trước hết tìm số liền trước của 4, rồi lấy 10 trừ đi số đó nhé!' },
    { prompt: 'Một hình vuông và một hình tam giác rời nhau có tất cả bao nhiêu cạnh?', ans: 7, hint: 'Bé cộng số cạnh của hình vuông với số cạnh của hình tam giác nhé!' },
    { prompt: 'Tính nhanh: 8 - 5 + 6 = ?', ans: 9, hint: 'Bé tính 8 - 5 trước rồi cộng thêm 6 nhé!' },
    { prompt: 'Tìm số còn thiếu: 4 + [ ? ] = 10 - 1', ans: 5, hint: 'Bé tính 10 - 1 trước, rồi xem 4 cộng thêm mấy để được kết quả đó nhé!' },
    { prompt: 'Một khối lập phương có mấy mặt hình vuông?', ans: 6, hint: 'Bé đếm mặt trên, mặt dưới và 4 mặt xung quanh của viên xúc xắc nhé!' },
    { prompt: 'Xếp 7 bạn thành hàng dọc, bạn Mai đứng chính giữa hàng. Phía sau bạn Mai có mấy bạn?', ans: 3, hint: '7 bạn trừ bạn Mai ở giữa còn 6 bạn chia đều phía trước và phía sau nhé!' },
    { prompt: 'Tính nhanh: 10 - 4 - 4 = ?', ans: 2, hint: 'Bé tính 10 - 4 trước rồi trừ tiếp 4 nữa nhé!' },
    { prompt: 'An có 9 cái kẹo, An ăn 2 cái rồi cho em 3 cái. Hỏi An còn lại mấy cái kẹo?', ans: 4, hint: 'Bé tính 9 - 2 trước rồi trừ tiếp 3 nhé!' },
    { prompt: 'Tìm số thích hợp: [ ? ] - 3 = 7', ans: 10, hint: 'Số nào bớt đi 3 thì còn 7? Bé cộng 7 và 3 lại nhé!' },
  ],
};

export const MATH12_WEEKLY_HK1: WeeklyMathChallengeQuestion[] = Object.entries(
  MATH12_WEEK_DATA
).flatMap(([weekStr, items]) => {
  const week = Number(weekStr);
  const maxOpt = week === 1 ? 5 : 10;
  return items.map((item, idx) => ({
    id: `m12-hk1-w${week}-${idx + 1}`,
    week,
    semester: 'hk1' as const,
    prompt: item.prompt,
    correctAnswer: item.ans,
    options: makeBoundedOpts(item.ans, 0, maxOpt, week * 3 + idx),
    hint: item.hint,
  }));
});
