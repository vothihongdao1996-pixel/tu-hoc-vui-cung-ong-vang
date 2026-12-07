/**
 * Bổ sung chuẩn hóa 10 câu/tuần cho MỨC 3 – VẬN DỤNG (Phần 1: TV-16, TV-21, TV-22, TV-23)
 * Tiếng Việt lớp 1 – Học kì I (Kết nối tri thức với cuộc sống).
 * Bám sát tuyệt đối phân phối chương trình PDF (Tuần 1 – Tuần 17).
 * Mọi tiếng, từ, câu, đáp án nhiễu đều được kiểm định không vượt quá tuần đang học.
 */

import type {
  Tv21SelectWordQuestion,
  Tv22CompleteSentenceQuestion,
  Tv23SpellingApplyQuestion,
} from './questionsVietnameseAppliedHK1';
import type { WeeklyTv16ChallengeQuestion } from './questionsVnHk1WeeklyVD';

const RULE_CK = 'Viết c trước a, ă, â, o, ô, ơ, u, ư. Viết k trước e, ê, i.';
const RULE_GGH = 'Viết g trước a, ă, â, o, ô, ơ, u, ư. Viết gh trước e, ê, i.';
const RULE_NGNGH = 'Viết ng trước a, ă, â, o, ô, ơ, u, ư. Viết ngh trước e, ê, i.';

function mk16(
  id: string,
  week: number,
  prompt: string,
  correctAnswer: string,
  options: string[],
  hint: string
): WeeklyTv16ChallengeQuestion {
  return {
    id,
    week,
    semester: 'hk1',
    prompt,
    options,
    correctAnswer,
    hint,
  };
}

function mk21(
  id: string,
  week: number,
  imageEmoji: string,
  sceneCaption: string,
  correctAnswer: string,
  options: string[],
  hint: string
): Tv21SelectWordQuestion {
  return {
    id,
    week,
    subLevel: week <= 5 ? 1 : week <= 12 ? 2 : 3,
    topic: `Tuần ${week}: Quan sát tranh và chọn từ phù hợp`,
    imageEmoji,
    sceneCaption,
    prompt: 'Bé hãy quan sát tranh và chọn từ phù hợp nhé!',
    options,
    correctAnswer,
    hint,
    explanation: `Đúng rồi! Hình ảnh minh họa cho “${correctAnswer}”.`,
  };
}

function mk22(
  id: string,
  week: number,
  imageEmoji: string,
  sentenceBefore: string,
  sentenceAfter: string,
  correctAnswer: string,
  options: string[],
  hint: string
): Tv22CompleteSentenceQuestion {
  const fullSentence = `${sentenceBefore ? `${sentenceBefore} ` : ''}${correctAnswer}${sentenceAfter ? ` ${sentenceAfter}` : ''}`
    .replace(/\s+\./g, '.')
    .trim();
  return {
    id,
    week,
    subLevel: week <= 5 ? 1 : week <= 12 ? 2 : 3,
    topic: `Tuần ${week}: Chọn tiếng hoàn thành câu ngắn`,
    imageEmoji,
    sentenceBefore,
    sentenceAfter,
    fullSentence,
    prompt: 'Bé hãy chọn tiếng còn thiếu để hoàn thành câu nhé!',
    options,
    correctAnswer,
    hint,
    explanation: `Đúng rồi! Câu hoàn chỉnh là: “${fullSentence}”.`,
  };
}

function mk23(
  id: string,
  week: number,
  imageEmoji: string,
  contextPrefix: string | undefined,
  incompleteSyllable: string,
  completedSyllable: string,
  completedPhrase: string,
  options: string[],
  correctAnswer: string,
  ruleHint: string,
  explanation: string
): Tv23SpellingApplyQuestion {
  return {
    id,
    week,
    subLevel: week <= 7 ? 1 : week <= 12 ? 2 : 3,
    topic: `Tuần ${week}: Vận dụng chính tả hoàn thành tiếng`,
    imageEmoji,
    contextPrefix,
    incompleteSyllable,
    completedSyllable,
    completedPhrase,
    prompt: 'Bé hãy chọn âm đầu viết đúng chính tả để hoàn thành tiếng nhé!',
    options,
    correctAnswer,
    ruleHint,
    explanation,
  };
}

// ============================================================================
// TV-16: HÀNH TRÌNH TÌM MẬT TRI THỨC (Bổ sung để đủ 10 câu/tuần từ Tuần 1–17)
// ============================================================================
export const TV16_STD_EXTRA_HK1: WeeklyTv16ChallengeQuestion[] = [
  // Tuần 1 (có sẵn 3 → thêm 7 = 10)
  mk16('tv16-w1-4', 1, 'Đồ dùng nào giúp em tập viết chữ lên giấy mỗi ngày?', 'Bút chì', ['Bút chì', 'Cái bát', 'Đôi dép', 'Cái gối'], 'Đồ dùng nhỏ dài, có ruột chì để tập viết ở lớp 1.'),
  mk16('tv16-w1-5', 1, 'Khi cầm bút viết, em nên cầm bút bằng tay nào?', 'Tay phải và cầm bằng ba đầu ngón tay', ['Tay phải và cầm bằng ba đầu ngón tay', 'Cả hai bàn tay cùng nắm chặt', 'Cầm ngược đầu tẩy xuống giấy', 'Nắm cả năm ngón tay thật chặt'], 'Cầm bút đúng cách giúp viết chữ đẹp và không mỏi tay.'),
  mk16('tv16-w1-6', 1, 'Khi gặp thầy cô giáo ở sân trường, em nên làm gì?', 'Khoanh tay lễ phép chào thầy cô', ['Khoanh tay lễ phép chào thầy cô', 'Chạy thật nhanh qua mặt thầy cô', 'Quay mặt đi chỗ khác', 'Đứng im không nói gì'], 'Học sinh lớp 1 ngoan luôn lễ phép chào hỏi thầy cô.'),
  mk16('tv16-w1-7', 1, 'Trong giờ học, muốn phát biểu ý kiến, em cần làm gì?', 'Giơ tay ngay ngắn chờ cô gọi', ['Giơ tay ngay ngắn chờ cô gọi', 'Đứng lên nói lớn khi chưa được gọi', 'Gõ bút liên tục xuống mặt bàn', 'Quay sang nói chuyện với bạn bên cạnh'], 'Giơ tay phát biểu giúp lớp học trật tự, vui vẻ.'),
  mk16('tv16-w1-8', 1, 'Đồ dùng nào giúp em kẻ những đường thẳng ngay ngắn trong vở?', 'Thước kẻ', ['Thước kẻ', 'Cục tẩy', 'Hộp màu', 'Cái cặp'], 'Đồ dùng thẳng dài có vạch chia đều.'),
  mk16('tv16-w1-9', 1, 'Khi đọc sách ở lớp 1, em nên giữ khoảng cách giữa mắt và sách như thế nào?', 'Giữ khoảng cách vừa phải, không cúi sát mặt vào sách', ['Giữ khoảng cách vừa phải, không cúi sát mặt vào sách', 'Áp sát mắt vào trang sách', 'Đọc trong chỗ thật tối', 'Vừa nằm vừa đọc sách'], 'Giữ khoảng cách đúng giúp đôi mắt luôn sáng khỏe.'),
  mk16('tv16-w1-10', 1, 'Sau khi học xong ở nhà, em nên làm gì với sách vở và đồ dùng học tập?', 'Xếp gọn gàng vào cặp sách', ['Xếp gọn gàng vào cặp sách', 'Để bừa bãi trên sàn nhà', 'Quăng bút thước mỗi nơi một cái', 'Để mở trang vở dưới gầm bàn'], 'Gọn gàng giúp em luôn chuẩn bị đầy đủ khi đến trường.'),

  // Tuần 2 (có sẵn 2 → thêm 8 = 10; chỉ dùng a, b, c, e, ê & ngang, huyền, sắc)
  mk16('tv16-w2-3', 2, 'Ghép âm b với âm e và dấu sắc, ta được tiếng nào?', 'bé', ['bé', 'bè', 'bê', 'bế'], 'Đọc nhẩm: bờ - e - be - sắc...'),
  mk16('tv16-w2-4', 2, 'Trong các tiếng sau, tiếng nào có dấu huyền?', 'cà', ['cà', 'cá', 'ca', 'ba'], 'Dấu huyền là nét xiên từ trên trái xuống dưới phải.'),
  mk16('tv16-w2-5', 2, 'Ghép âm b với âm ê và dấu sắc, ta được tiếng nào?', 'bế', ['bế', 'bê', 'bé', 'bè'], 'Đọc nhẩm: bờ - ê - bê - sắc...'),
  mk16('tv16-w2-6', 2, 'Tiếng nào dưới đây không có dấu thanh?', 'bê', ['bê', 'bế', 'bé', 'bà'], 'Tìm tiếng chỉ gồm âm đầu và âm chính, không có dấu trên đầu.'),
  mk16('tv16-w2-7', 2, 'Tiếng nào dưới đây có chứa âm “ê”?', 'bế', ['bế', 'bé', 'bè', 'bà'], 'Chữ ê có chiếc mũ nhỏ đội trên đầu.'),
  mk16('tv16-w2-8', 2, 'Tiếng nào dưới đây bắt đầu bằng âm “c”?', 'cá', ['cá', 'bà', 'bé', 'bê'], 'Quan sát chữ cái đứng đầu tiên của mỗi tiếng.'),
  mk16('tv16-w2-9', 2, 'Trong câu “Bà bế bé.”, tiếng nào có dấu huyền?', 'bà', ['bà', 'bế', 'bé', 'ca'], 'Quan sát dấu huyền trên chữ a.'),
  mk16('tv16-w2-10', 2, 'Ghép âm c với âm a và dấu sắc, ta được tiếng nào?', 'cá', ['cá', 'cà', 'ca', 'ba'], 'Đọc nhẩm: cờ - a - ca - sắc...'),

  // Tuần 3 (có sẵn 1 → thêm 9 = 10; + o, ô, ơ, d, đ, hỏi, nặng, ngã)
  mk16('tv16-w3-2', 3, 'Tiếng nào dưới đây có dấu nặng?', 'cọ', ['cọ', 'cỏ', 'cò', 'có'], 'Dấu nặng là dấu chấm nhỏ đặt dưới chữ cái.'),
  mk16('tv16-w3-3', 3, 'Tiếng nào dưới đây có dấu ngã?', 'đỗ', ['đỗ', 'đổ', 'đồ', 'đỏ'], 'Dấu ngã có hình lượn sóng trên đầu chữ cái.'),
  mk16('tv16-w3-4', 3, 'Tiếng nào dưới đây bắt đầu bằng âm “đ”?', 'đỏ', ['đỏ', 'dê', 'bò', 'cò'], 'Chữ đ có một nét gạch ngang nhỏ trên thân.'),
  mk16('tv16-w3-5', 3, 'Ghép âm b với âm o và dấu huyền, ta được tiếng nào?', 'bò', ['bò', 'bỏ', 'bố', 'bơ'], 'Đọc nhẩm: bờ - o - bo - huyền...'),
  mk16('tv16-w3-6', 3, 'Tiếng nào dưới đây có chứa âm “ơ”?', 'cờ', ['cờ', 'cò', 'cô', 'cỏ'], 'Chữ ơ có thêm nét móc nhỏ bên phải chữ o.'),
  mk16('tv16-w3-7', 3, 'Tiếng nào dưới đây bắt đầu bằng âm “d”?', 'dê', ['dê', 'đỏ', 'đỗ', 'bò'], 'Chữ d không có nét gạch ngang ở thân.'),
  mk16('tv16-w3-8', 3, 'Ghép âm đ với âm ô và dấu hỏi, ta được tiếng nào?', 'đổ', ['đổ', 'đỗ', 'đồ', 'đỏ'], 'Đọc nhẩm: đờ - ô - đô - hỏi...'),
  mk16('tv16-w3-9', 3, 'Trong các tiếng sau, tiếng nào có chứa âm “ô”?', 'cô', ['cô', 'cò', 'cờ', 'cá'], 'Chữ ô có chiếc mũ nhỏ đội trên chữ o.'),
  mk16('tv16-w3-10', 3, 'Ghép âm d với âm a và dấu nặng, ta được tiếng nào?', 'dạ', ['dạ', 'da', 'dá', 'dà'], 'Đọc nhẩm: dờ - a - da - nặng...'),

  // Tuần 4 (có sẵn 1 → thêm 9 = 10; + i, k, h, l, u, ư, ch, kh, c/k)
  mk16('tv16-w4-2', 4, 'Từ nào dưới đây viết đúng chính tả quy tắc c/k?', 'kẻ', ['kẻ', 'cẻ', 'kả', 'kỏ'], 'Trước chữ e ta viết chữ k.'),
  mk16('tv16-w4-3', 4, 'Tiếng nào dưới đây bắt đầu bằng âm “kh”?', 'khỉ', ['khỉ', 'chó', 'hổ', 'lá'], 'Âm kh gồm chữ k đứng trước chữ h.'),
  mk16('tv16-w4-4', 4, 'Tiếng nào dưới đây bắt đầu bằng âm “ch”?', 'chó', ['chó', 'khế', 'hổ', 'cá'], 'Âm ch gồm chữ c đứng trước chữ h.'),
  mk16('tv16-w4-5', 4, 'Tiếng nào dưới đây có chứa âm “ư”?', 'chữ', ['chữ', 'chú', 'chó', 'chị'], 'Chữ ư có thêm nét móc nhỏ bên phải chữ u.'),
  mk16('tv16-w4-6', 4, 'Ghép âm h với âm ô và dấu hỏi, ta được tiếng nào?', 'hổ', ['hổ', 'hồ', 'hố', 'họ'], 'Đọc nhẩm: hờ - ô - hô - hỏi...'),
  mk16('tv16-w4-7', 4, 'Tiếng nào dưới đây có chứa âm “i”?', 'chị', ['chị', 'chú', 'chó', 'chở'], 'Quan sát chữ i có dấu chấm nhỏ ở trên.'),
  mk16('tv16-w4-8', 4, 'Ghép âm l với âm a và dấu sắc, ta được tiếng nào?', 'lá', ['lá', 'là', 'lã', 'lạ'], 'Đọc nhẩm: lờ - a - la - sắc...'),
  mk16('tv16-w4-9', 4, 'Đứng trước chữ a, o, ô, u ta viết chữ c hay chữ k?', 'c', ['c', 'k', 'kh', 'ch'], 'Nhớ quy tắc: c đi với a, o, ô, ơ, u, ư.'),
  mk16('tv16-w4-10', 4, 'Tiếng nào dưới đây có chứa âm “u”?', 'cú', ['cú', 'cứ', 'cá', 'cỏ'], 'Chữ u không có nét móc ở bên phải.'),

  // Tuần 5 (có sẵn 1 → thêm 9 = 10; + m, n, g, gi, gh, nh, ng, ngh, g/gh, ng/ngh)
  mk16('tv16-w5-2', 5, 'Từ nào dưới đây viết đúng chính tả quy tắc ng/ngh?', 'củ nghệ', ['củ nghệ', 'củ ngệ', 'kủ nghệ', 'kủ ngệ'], 'Trước chữ ê ta viết ngh, trước chữ u ta viết c.'),
  mk16('tv16-w5-3', 5, 'Tiếng nào dưới đây bắt đầu bằng âm “nh”?', 'nho', ['nho', 'ngô', 'gà', 'gió'], 'Âm nh gồm chữ n đứng trước chữ h.'),
  mk16('tv16-w5-4', 5, 'Tiếng nào dưới đây bắt đầu bằng âm “gi”?', 'gió', ['gió', 'gà', 'ghế', 'ngô'], 'Âm gi gồm chữ g đứng trước chữ i.'),
  mk16('tv16-w5-5', 5, 'Đứng trước chữ e, ê, i ta viết chữ g hay chữ gh?', 'gh', ['gh', 'g', 'ng', 'nh'], 'Nhớ quy tắc chính tả: gh đi với e, ê, i.'),
  mk16('tv16-w5-6', 5, 'Đứng trước chữ a, o, ô, ơ, u, ư ta viết ng hay ngh?', 'ng', ['ng', 'ngh', 'gh', 'nh'], 'Nhớ quy tắc chính tả: ng đi với a, o, ô, ơ, u, ư.'),
  mk16('tv16-w5-7', 5, 'Ghép âm m với âm a và dấu huyền, ta được tiếng nào?', 'mà', ['mà', 'má', 'mả', 'mạ'], 'Đọc nhẩm: mờ - a - ma - huyền...'),
  mk16('tv16-w5-8', 5, 'Tiếng nào dưới đây bắt đầu bằng âm “n”?', 'nơ', ['nơ', 'mơ', 'nho', 'ngô'], 'Quan sát chữ cái đầu tiên là chữ n đơn.'),
  mk16('tv16-w5-9', 5, 'Từ nào dưới đây viết đúng chính tả?', 'ngô đỏ', ['ngô đỏ', 'nghô đỏ', 'nhô đỏ', 'ghô đỏ'], 'Trước ô ta viết ng, không viết ngh.'),
  mk16('tv16-w5-10', 5, 'Ghép âm g với âm a và dấu huyền, ta được tiếng nào?', 'gà', ['gà', 'gá', 'gả', 'gạ'], 'Đọc nhẩm: gờ - a - ga - huyền...'),

  // Tuần 6 (có sẵn 1 → thêm 9 = 10; + r, s, t, tr, th, ia, ua, ưa)
  mk16('tv16-w6-2', 6, 'Tiếng nào dưới đây có chứa vần “ia”?', 'mía', ['mía', 'mưa', 'mùa', 'rùa'], 'Vần ia gồm chữ i đứng trước chữ a.'),
  mk16('tv16-w6-3', 6, 'Tiếng nào dưới đây có chứa vần “ưa”?', 'dưa', ['dưa', 'đũa', 'cua', 'đĩa'], 'Vần ưa gồm chữ ư đứng trước chữ a.'),
  mk16('tv16-w6-4', 6, 'Tiếng nào dưới đây bắt đầu bằng âm “th”?', 'thỏ', ['thỏ', 'tổ', 'trà', 'rổ'], 'Âm th gồm chữ t đứng trước chữ h.'),
  mk16('tv16-w6-5', 6, 'Tiếng nào dưới đây bắt đầu bằng âm “tr”?', 'trà', ['trà', 'tà', 'thỏ', 'rùa'], 'Âm tr gồm chữ t đứng trước chữ r.'),
  mk16('tv16-w6-6', 6, 'Tiếng nào dưới đây bắt đầu bằng âm “s”?', 'sẻ', ['sẻ', 'rẻ', 'tẻ', 'thẻ'], 'Quan sát chữ cái đầu tiên là chữ s.'),
  mk16('tv16-w6-7', 6, 'Ghép âm đ với vần “ia” và dấu ngã, ta được tiếng nào?', 'đĩa', ['đĩa', 'đũa', 'dưa', 'mía'], 'Đọc nhẩm: đờ - ia - đia - ngã...'),
  mk16('tv16-w6-8', 6, 'Ghép âm c với vần “ua”, ta được tiếng nào?', 'cua', ['cua', 'cưa', 'củ', 'cá'], 'Đọc nhẩm: cờ - ua - cua.'),
  mk16('tv16-w6-9', 6, 'Tiếng nào dưới đây có chứa vần “ưa” và dấu ngang?', 'mưa', ['mưa', 'mùa', 'mía', 'mua'], 'Vần ưa có chữ ư và không có dấu thanh.'),
  mk16('tv16-w6-10', 6, 'Từ nào dưới đây viết đúng chính tả?', 'cua đỏ', ['cua đỏ', 'kua đỏ', 'cưa đỏ', 'kưa đỏ'], 'Trước u ta viết chữ c.'),

  // Tuần 7 (có sẵn 1 → thêm 9 = 10; + p, ph, qu, v, x, y, luyện chính tả)
  mk16('tv16-w7-2', 7, 'Tiếng nào dưới đây bắt đầu bằng âm “ph”?', 'phở', ['phở', 'vở', 'xe', 'quà'], 'Âm ph gồm chữ p đứng trước chữ h.'),
  mk16('tv16-w7-3', 7, 'Tiếng nào dưới đây bắt đầu bằng âm “qu”?', 'quả', ['quả', 'vỏ', 'xô', 'phố'], 'Âm qu gồm chữ q đứng trước chữ u.'),
  mk16('tv16-w7-4', 7, 'Tiếng nào dưới đây bắt đầu bằng âm “x”?', 'xe', ['xe', 've', 'se', 'che'], 'Quan sát chữ cái đứng đầu là chữ x.'),
  mk16('tv16-w7-5', 7, 'Tiếng nào dưới đây bắt đầu bằng âm “v”?', 'vở', ['vở', 'phở', 'xở', 'cở'], 'Quan sát chữ cái đứng đầu là chữ v.'),
  mk16('tv16-w7-6', 7, 'Từ nào dưới đây có chứa chữ “y”?', 'y tá', ['y tá', 'cá thu', 'xe ca', 'phố cổ'], 'Tìm từ có chữ y đứng ở đầu tiếng.'),
  mk16('tv16-w7-7', 7, 'Từ nào dưới đây viết đúng quy tắc chính tả c/k?', 'kẻ vở', ['kẻ vở', 'cẻ vở', 'kả vở', 'kở vở'], 'Trước chữ e ta viết chữ k.'),
  mk16('tv16-w7-8', 7, 'Từ nào dưới đây viết đúng quy tắc chính tả g/gh?', 'ghi chú', ['ghi chú', 'gi chú', 'gỉ chú', 'ghá chú'], 'Trước chữ i ta viết gh.'),
  mk16('tv16-w7-9', 7, 'Từ nào dưới đây viết đúng quy tắc chính tả ng/ngh?', 'ngựa ô', ['ngựa ô', 'nghựa ô', 'ngệ ô', 'gựa ô'], 'Trước chữ ư ta viết ng.'),
  mk16('tv16-w7-10', 7, 'Ghép âm qu với âm ê, ta được tiếng nào?', 'quê', ['quê', 'quà', 'quả', 'qua'], 'Đọc nhẩm: quờ - ê - quê.'),

  // Tuần 8 (có sẵn 1 → thêm 9 = 10; an, ăn, ân, on, ôn, ơn, en, ên, in, un, am, ăm, âm)
  mk16('tv16-w8-2', 8, 'Tiếng nào dưới đây có chứa vần “an”?', 'bàn', ['bàn', 'bắn', 'bận', 'bùn'], 'Vần an gồm chữ a đứng trước chữ n.'),
  mk16('tv16-w8-3', 8, 'Tiếng nào dưới đây có chứa vần “en”?', 'sen', ['sen', 'sên', 'sân', 'sơn'], 'Vần en gồm chữ e đứng trước chữ n.'),
  mk16('tv16-w8-4', 8, 'Tiếng nào dưới đây có chứa vần “ôn”?', 'bốn', ['bốn', 'bạn', 'bùn', 'bến'], 'Vần ôn gồm chữ ô đứng trước chữ n.'),
  mk16('tv16-w8-5', 8, 'Tiếng nào dưới đây có chứa vần “ăm”?', 'tăm', ['tăm', 'tám', 'tấm', 'tâm'], 'Vần ăm gồm chữ ă đứng trước chữ m.'),
  mk16('tv16-w8-6', 8, 'Tiếng nào dưới đây có chứa vần “âm”?', 'nấm', ['nấm', 'năm', 'nam', 'nón'], 'Vần âm gồm chữ â đứng trước chữ m.'),
  mk16('tv16-w8-7', 8, 'Tiếng nào dưới đây có chứa vần “in”?', 'chín', ['chín', 'chân', 'chăn', 'chồn'], 'Vần in gồm chữ i đứng trước chữ n.'),
  mk16('tv16-w8-8', 8, 'Tiếng nào dưới đây có chứa vần “un”?', 'phun', ['phun', 'phân', 'phần', 'phấn'], 'Vần un gồm chữ u đứng trước chữ n.'),
  mk16('tv16-w8-9', 8, 'Tiếng nào dưới đây có chứa vần “ơn”?', 'sơn', ['sơn', 'sen', 'sân', 'son'], 'Vần ơn gồm chữ ơ đứng trước chữ n.'),
  mk16('tv16-w8-10', 8, 'Tiếng nào dưới đây có chứa vần “ên”?', 'nhện', ['nhện', 'nhắn', 'nhìn', 'nhầm'], 'Vần ên gồm chữ ê đứng trước chữ n.'),

  // Tuần 9 (có sẵn 1 → thêm 9 = 10; om, ôm, ơm, em, êm, im, um, ai, ay, ây, oi, ôi, ơi)
  mk16('tv16-w9-2', 9, 'Tiếng nào dưới đây có chứa vần “ôm”?', 'tôm', ['tôm', 'cơm', 'chùm', 'kem'], 'Vần ôm gồm chữ ô đứng trước chữ m.'),
  mk16('tv16-w9-3', 9, 'Tiếng nào dưới đây có chứa vần “ơm”?', 'cơm', ['cơm', 'tôm', 'còm', 'cam'], 'Vần ơm gồm chữ ơ đứng trước chữ m.'),
  mk16('tv16-w9-4', 9, 'Tiếng nào dưới đây có chứa vần “em”?', 'kem', ['kem', 'đêm', 'chim', 'chùm'], 'Vần em gồm chữ e đứng trước chữ m.'),
  mk16('tv16-w9-5', 9, 'Tiếng nào dưới đây có chứa vần “ai”?', 'mai', ['mai', 'may', 'mây', 'mới'], 'Vần ai gồm chữ a đứng trước chữ i.'),
  mk16('tv16-w9-6', 9, 'Tiếng nào dưới đây có chứa vần “ây”?', 'mây', ['mây', 'may', 'mai', 'môi'], 'Vần ây gồm chữ â đứng trước chữ y.'),
  mk16('tv16-w9-7', 9, 'Tiếng nào dưới đây có chứa vần “oi”?', 'voi', ['voi', 'xôi', 'bơi', 'cây'], 'Vần oi gồm chữ o đứng trước chữ i.'),
  mk16('tv16-w9-8', 9, 'Tiếng nào dưới đây có chứa vần “ôi”?', 'xôi', ['xôi', 'voi', 'rơi', 'tai'], 'Vần ôi gồm chữ ô đứng trước chữ i.'),
  mk16('tv16-w9-9', 9, 'Tiếng nào dưới đây có chứa vần “ơi”?', 'bơi', ['bơi', 'bói', 'bôi', 'bay'], 'Vần ơi gồm chữ ơ đứng trước chữ i.'),
  mk16('tv16-w9-10', 9, 'Tiếng nào dưới đây có chứa vần “um”?', 'chùm', ['chùm', 'chim', 'chơm', 'chăm'], 'Vần um gồm chữ u đứng trước chữ m.'),

  // Tuần 10 (có sẵn 1 → thêm 9 = 10; ui, ưi, ao, eo, au, âu, êu, iu, ưu)
  mk16('tv16-w10-2', 10, 'Tiếng nào dưới đây có chứa vần “ui”?', 'núi', ['núi', 'gửi', 'táo', 'gấu'], 'Vần ui gồm chữ u đứng trước chữ i.'),
  mk16('tv16-w10-3', 10, 'Tiếng nào dưới đây có chứa vần “ưi”?', 'gửi', ['gửi', 'túi', 'bụi', 'mũi'], 'Vần ưi gồm chữ ư đứng trước chữ i.'),
  mk16('tv16-w10-4', 10, 'Tiếng nào dưới đây có chứa vần “ao”?', 'táo', ['táo', 'táu', 'tấu', 'tèo'], 'Vần ao gồm chữ a đứng trước chữ o.'),
  mk16('tv16-w10-5', 10, 'Tiếng nào dưới đây có chứa vần “au”?', 'rau', ['rau', 'râu', 'rao', 'rêu'], 'Vần au gồm chữ a đứng trước chữ u.'),
  mk16('tv16-w10-6', 10, 'Tiếng nào dưới đây có chứa vần “âu”?', 'gấu', ['gấu', 'gạo', 'gửi', 'gọi'], 'Vần âu gồm chữ â đứng trước chữ u.'),
  mk16('tv16-w10-7', 10, 'Tiếng nào dưới đây có chứa vần “êu”?', 'kêu', ['kêu', 'kéo', 'cau', 'cừu'], 'Vần êu gồm chữ ê đứng trước chữ u.'),
  mk16('tv16-w10-8', 10, 'Tiếng nào dưới đây có chứa vần “iu”?', 'rìu', ['rìu', 'cừu', 'rêu', 'rau'], 'Vần iu gồm chữ i đứng trước chữ u.'),
  mk16('tv16-w10-9', 10, 'Tiếng nào dưới đây có chứa vần “ưu”?', 'cừu', ['cừu', 'dìu', 'kêu', 'trâu'], 'Vần ưu gồm chữ ư đứng trước chữ u.'),
  mk16('tv16-w10-10', 10, 'Từ nào dưới đây viết đúng chính tả?', 'cái kéo', ['cái kéo', 'cái céo', 'kái kéo', 'kái céo'], 'Trước a viết c, trước e viết k.'),

  // Tuần 11 (có sẵn 1 → thêm 9 = 10; ac, ăc, âc, oc, ôc, uc, ưc, at, ăt, ât, ot, ôt, ơt)
  mk16('tv16-w11-2', 11, 'Tiếng nào dưới đây có chứa vần “ac”?', 'bác', ['bác', 'bắc', 'bậc', 'bát'], 'Vần ac gồm chữ a đứng trước chữ c.'),
  mk16('tv16-w11-3', 11, 'Tiếng nào dưới đây có chứa vần “oc”?', 'sóc', ['sóc', 'sốc', 'súc', 'sức'], 'Vần oc gồm chữ o đứng trước chữ c.'),
  mk16('tv16-w11-4', 11, 'Tiếng nào dưới đây có chứa vần “ôc”?', 'cốc', ['cốc', 'cóc', 'cúc', 'cắt'], 'Vần ôc gồm chữ ô đứng trước chữ c.'),
  mk16('tv16-w11-5', 11, 'Tiếng nào dưới đây có chứa vần “uc”?', 'cúc', ['cúc', 'cốc', 'cóc', 'cực'], 'Vần uc gồm chữ u đứng trước chữ c.'),
  mk16('tv16-w11-6', 11, 'Tiếng nào dưới đây có chứa vần “ưc”?', 'mực', ['mực', 'mục', 'mọc', 'mốc'], 'Vần ưc gồm chữ ư đứng trước chữ c.'),
  mk16('tv16-w11-7', 11, 'Tiếng nào dưới đây có chứa vần “ăt”?', 'mắt', ['mắt', 'mát', 'mất', 'một'], 'Vần ăt gồm chữ ă đứng trước chữ t.'),
  mk16('tv16-w11-8', 11, 'Tiếng nào dưới đây có chứa vần “ât”?', 'đất', ['đất', 'đặt', 'đạt', 'đốt'], 'Vần ât gồm chữ â đứng trước chữ t.'),
  mk16('tv16-w11-9', 11, 'Tiếng nào dưới đây có chứa vần “ôt”?', 'rốt', ['rốt', 'rót', 'rớt', 'rất'], 'Vần ôt gồm chữ ô đứng trước chữ t.'),
  mk16('tv16-w11-10', 11, 'Tiếng nào dưới đây có chứa vần “ơt”?', 'ớt', ['ớt', 'ốt', 'át', 'ắt'], 'Vần ơt gồm chữ ơ đứng trước chữ t.'),

  // Tuần 12 (có sẵn 1 → thêm 9 = 10; et, êt, it, ut, ưt, ap, ăp, âp, op, ôp, ơp)
  mk16('tv16-w12-2', 12, 'Tiếng nào dưới đây có chứa vần “et”?', 'vẹt', ['vẹt', 'vịt', 'vết', 'vụt'], 'Vần et gồm chữ e đứng trước chữ t.'),
  mk16('tv16-w12-3', 12, 'Tiếng nào dưới đây có chứa vần “êt”?', 'tết', ['tết', 'tét', 'tít', 'tụt'], 'Vần êt gồm chữ ê đứng trước chữ t.'),
  mk16('tv16-w12-4', 12, 'Tiếng nào dưới đây có chứa vần “ut”?', 'bút', ['bút', 'bứt', 'bít', 'bật'], 'Vần ut gồm chữ u đứng trước chữ t.'),
  mk16('tv16-w12-5', 12, 'Tiếng nào dưới đây có chứa vần “ưt”?', 'mứt', ['mứt', 'mút', 'mít', 'mẹt'], 'Vần ưt gồm chữ ư đứng trước chữ t.'),
  mk16('tv16-w12-6', 12, 'Tiếng nào dưới đây có chứa vần “ap”?', 'đạp', ['đạp', 'đắp', 'đập', 'độp'], 'Vần ap gồm chữ a đứng trước chữ p.'),
  mk16('tv16-w12-7', 12, 'Tiếng nào dưới đây có chứa vần “ăp”?', 'cặp', ['cặp', 'cạp', 'cập', 'cọp'], 'Vần ăp gồm chữ ă đứng trước chữ p.'),
  mk16('tv16-w12-8', 12, 'Tiếng nào dưới đây có chứa vần “âp”?', 'tập', ['tập', 'tạp', 'tắp', 'tốp'], 'Vần âp gồm chữ â đứng trước chữ p.'),
  mk16('tv16-w12-9', 12, 'Tiếng nào dưới đây có chứa vần “ôp”?', 'hộp', ['hộp', 'họp', 'hợp', 'hấp'], 'Vần ôp gồm chữ ô đứng trước chữ p.'),
  mk16('tv16-w12-10', 12, 'Tiếng nào dưới đây có chứa vần “ơp”?', 'lớp', ['lớp', 'lốp', 'lắp', 'lập'], 'Vần ơp gồm chữ ơ đứng trước chữ p.'),

  // Tuần 13 (có sẵn 1 → thêm 9 = 10; ep, êp, ip, up, anh, ênh, inh, ach, êch, ich, ang, ăng, âng)
  mk16('tv16-w13-2', 13, 'Tiếng nào dưới đây có chứa vần “ep”?', 'dép', ['dép', 'bếp', 'nhịp', 'búp'], 'Vần ep gồm chữ e đứng trước chữ p.'),
  mk16('tv16-w13-3', 13, 'Tiếng nào dưới đây có chứa vần “êp”?', 'bếp', ['bếp', 'dép', 'kịp', 'chụp'], 'Vần êp gồm chữ ê đứng trước chữ p.'),
  mk16('tv16-w13-4', 13, 'Tiếng nào dưới đây có chứa vần “up”?', 'búp', ['búp', 'bếp', 'bẹp', 'bịp'], 'Vần up gồm chữ u đứng trước chữ p.'),
  mk16('tv16-w13-5', 13, 'Tiếng nào dưới đây có chứa vần “anh”?', 'bánh', ['bánh', 'bệnh', 'bình', 'bảng'], 'Vần anh gồm a đứng trước nh.'),
  mk16('tv16-w13-6', 13, 'Tiếng nào dưới đây có chứa vần “inh”?', 'bình', ['bình', 'bánh', 'kênh', 'lịch'], 'Vần inh gồm i đứng trước nh.'),
  mk16('tv16-w13-7', 13, 'Tiếng nào dưới đây có chứa vần “êch”?', 'ếch', ['ếch', 'ách', 'ích', 'kênh'], 'Vần êch gồm ê đứng trước ch.'),
  mk16('tv16-w13-8', 13, 'Tiếng nào dưới đây có chứa vần “ich”?', 'lịch', ['lịch', 'lệch', 'lạch', 'linh'], 'Vần ich gồm i đứng trước ch.'),
  mk16('tv16-w13-9', 13, 'Tiếng nào dưới đây có chứa vần “ang”?', 'bảng', ['bảng', 'băng', 'bâng', 'bánh'], 'Vần ang gồm a đứng trước ng.'),
  mk16('tv16-w13-10', 13, 'Tiếng nào dưới đây có chứa vần “ăng”?', 'trăng', ['trăng', 'trang', 'trắng', 'tầng'].slice(0, 2).concat(['tầng', 'thang']), 'Vần ăng gồm ă đứng trước ng.'),

  // Tuần 14 (có sẵn 1 → thêm 9 = 10; ong, ông, ung, ưng, iêc, iên, iêp, iêng, iêm, iêt, iêu, yêu)
  mk16('tv16-w14-2', 14, 'Tiếng nào dưới đây có chứa vần “ong”?', 'ong', ['ong', 'ông', 'ung', 'ưng'], 'Vần ong gồm o đứng trước ng.'),
  mk16('tv16-w14-3', 14, 'Tiếng nào dưới đây có chứa vần “ông”?', 'sông', ['sông', 'song', 'sung', 'sừng'], 'Vần ông gồm ô đứng trước ng.'),
  mk16('tv16-w14-4', 14, 'Tiếng nào dưới đây có chứa vần “ung”?', 'thùng', ['thùng', 'thông', 'thòng', 'thừng'], 'Vần ung gồm u đứng trước ng.'),
  mk16('tv16-w14-5', 14, 'Tiếng nào dưới đây có chứa vần “ưng”?', 'trứng', ['trứng', 'trống', 'trùng', 'trong'], 'Vần ưng gồm ư đứng trước ng.'),
  mk16('tv16-w14-6', 14, 'Tiếng nào dưới đây có chứa vần “iêc”?', 'tiệc', ['tiệc', 'tiến', 'tiếp', 'tiếng'], 'Vần iêc kết thúc bằng chữ c.'),
  mk16('tv16-w14-7', 14, 'Tiếng nào dưới đây có chứa vần “iêng”?', 'chiêng', ['chiêng', 'chiến', 'chiếc', 'chiếu'], 'Vần iêng kết thúc bằng ng.'),
  mk16('tv16-w14-8', 14, 'Tiếng nào dưới đây có chứa vần “iêm”?', 'kiếm', ['kiếm', 'kiến', 'kiếp', 'kiểu'], 'Vần iêm kết thúc bằng chữ m.'),
  mk16('tv16-w14-9', 14, 'Tiếng nào dưới đây có chứa vần “iêt”?', 'viết', ['viết', 'viên', 'việc', 'viếng'], 'Vần iêt kết thúc bằng chữ t.'),
  mk16('tv16-w14-10', 14, 'Tiếng nào dưới đây có chứa vần “iêu”?', 'diều', ['diều', 'điểm', 'điện', 'điệp'], 'Vần iêu kết thúc bằng chữ u.'),

  // Tuần 15 (có sẵn 1 → thêm 9 = 10; uôi, uôm, uôc, uôt, uôn, uông, ươi, ươu)
  mk16('tv16-w15-2', 15, 'Tiếng nào dưới đây có chứa vần “uôm”?', 'buồm', ['buồm', 'buổi', 'buộc', 'buồn'], 'Vần uôm kết thúc bằng chữ m.'),
  mk16('tv16-w15-3', 15, 'Tiếng nào dưới đây có chứa vần “uôc”?', 'cuốc', ['cuốc', 'cuốn', 'cuối', 'chuột'], 'Vần uôc kết thúc bằng chữ c.'),
  mk16('tv16-w15-4', 15, 'Tiếng nào dưới đây có chứa vần “uôt”?', 'chuột', ['chuột', 'chuối', 'chuông', 'chuồn'], 'Vần uôt kết thúc bằng chữ t.'),
  mk16('tv16-w15-5', 15, 'Tiếng nào dưới đây có chứa vần “uôn”?', 'chuồn', ['chuồn', 'chuông', 'chuột', 'chuối'], 'Vần uôn kết thúc bằng chữ n.'),
  mk16('tv16-w15-6', 15, 'Tiếng nào dưới đây có chứa vần “uông”?', 'chuông', ['chuông', 'chuồn', 'chuột', 'chuối'], 'Vần uông kết thúc bằng ng.'),
  mk16('tv16-w15-7', 15, 'Tiếng nào dưới đây có chứa vần “ươi”?', 'bưởi', ['bưởi', 'buổi', 'hươu', 'muối'], 'Vần ươi gồm ươ đứng trước i.'),
  mk16('tv16-w15-8', 15, 'Tiếng nào dưới đây có chứa vần “ươu”?', 'hươu', ['hươu', 'bưởi', 'chuối', 'buồm'], 'Vần ươu gồm ươ đứng trước u.'),
  mk16('tv16-w15-9', 15, 'Từ nào dưới đây viết đúng chính tả?', 'cái cuốc', ['cái cuốc', 'cái kuốc', 'kái cuốc', 'kái kuốc'], 'Trước a và u ta đều viết chữ c.'),
  mk16('tv16-w15-10', 15, 'Tiếng nào dưới đây cùng vần với tiếng “suối”?', 'muối', ['muối', 'muốn', 'muỗng', 'mười'], 'Tìm tiếng có chứa vần uôi.'),

  // Tuần 16 (có sẵn 1 → thêm 9 = 10; ươc, ươt, ươm, ươp, ươn, ương, oa, oe)
  mk16('tv16-w16-2', 16, 'Tiếng nào dưới đây có chứa vần “ươc”?', 'thước', ['thước', 'trượt', 'bướm', 'vườn'], 'Vần ươc kết thúc bằng chữ c.'),
  mk16('tv16-w16-3', 16, 'Tiếng nào dưới đây có chứa vần “ươt”?', 'trượt', ['trượt', 'thước', 'mướp', 'sườn'], 'Vần ươt kết thúc bằng chữ t.'),
  mk16('tv16-w16-4', 16, 'Tiếng nào dưới đây có chứa vần “ươm”?', 'bướm', ['bướm', 'mướp', 'vườn', 'gương'], 'Vần ươm kết thúc bằng chữ m.'),
  mk16('tv16-w16-5', 16, 'Tiếng nào dưới đây có chứa vần “ươp”?', 'mướp', ['mướp', 'bướm', 'nước', 'trường'], 'Vần ươp kết thúc bằng chữ p.'),
  mk16('tv16-w16-6', 16, 'Tiếng nào dưới đây có chứa vần “ươn”?', 'vườn', ['vườn', 'trường', 'gương', 'thước'], 'Vần ươn kết thúc bằng chữ n.'),
  mk16('tv16-w16-7', 16, 'Tiếng nào dưới đây có chứa vần “oa”?', 'hoa', ['hoa', 'xòe', 'hòe', 'khỏe'], 'Vần oa gồm chữ o đứng trước chữ a.'),
  mk16('tv16-w16-8', 16, 'Tiếng nào dưới đây có chứa vần “oe”?', 'khỏe', ['khỏe', 'họa', 'tòa', 'loa'], 'Vần oe gồm chữ o đứng trước chữ e.'),
  mk16('tv16-w16-9', 16, 'Từ nào dưới đây viết đúng chính tả?', 'cái gương', ['cái gương', 'cái ghương', 'kái gương', 'kái ghương'], 'Trước a viết c, trước ư viết g.'),
  mk16('tv16-w16-10', 16, 'Tiếng nào dưới đây cùng vần với tiếng “loa”?', 'tòa', ['tòa', 'xòe', 'chóe', 'khỏe'], 'Tìm tiếng có chứa vần oa.'),

  // Tuần 17 (có sẵn 1 → thêm 9 = 10; oan, oăn, oat, oăt, oai, uê, uy, uân, uât, uyên, uyêt)
  mk16('tv16-w17-2', 17, 'Tiếng nào dưới đây có chứa vần “oan”?', 'toán', ['toán', 'xoăn', 'xoài', 'xuân'], 'Vần oan gồm oa đứng trước n.'),
  mk16('tv16-w17-3', 17, 'Tiếng nào dưới đây có chứa vần “oăn”?', 'xoăn', ['xoăn', 'toán', 'loát', 'thoắt'], 'Vần oăn gồm oă đứng trước n.'),
  mk16('tv16-w17-4', 17, 'Tiếng nào dưới đây có chứa vần “oat”?', 'hoạt', ['hoạt', 'hoàn', 'thoắt', 'hoài'], 'Vần oat gồm oa đứng trước t.'),
  mk16('tv16-w17-5', 17, 'Tiếng nào dưới đây có chứa vần “oai”?', 'xoài', ['xoài', 'toán', 'huệ', 'thủy'], 'Vần oai gồm oa đứng trước i.'),
  mk16('tv16-w17-6', 17, 'Tiếng nào dưới đây có chứa vần “uê”?', 'huệ', ['huệ', 'huy', 'huân', 'tuyết'], 'Vần uê gồm u đứng trước ê.'),
  mk16('tv16-w17-7', 17, 'Tiếng nào dưới đây có chứa vần “uy”?', 'thủy', ['thủy', 'thuê', 'thuần', 'thuyền'], 'Vần uy gồm u đứng trước y.'),
  mk16('tv16-w17-8', 17, 'Tiếng nào dưới đây có chứa vần “uân”?', 'xuân', ['xuân', 'xuất', 'xoài', 'xuyên'], 'Vần uân gồm uâ đứng trước n.'),
  mk16('tv16-w17-9', 17, 'Tiếng nào dưới đây có chứa vần “uyêt”?', 'tuyết', ['tuyết', 'thuyền', 'tuần', 'toán'], 'Vần uyêt kết thúc bằng chữ t.'),
  mk16('tv16-w17-10', 17, 'Tiếng nào dưới đây có chứa vần “oăt”?', 'thoắt', ['thoắt', 'thoát', 'thoăn', 'toán'], 'Vần oăt gồm oă đứng trước t.'),
];

// ============================================================================
// TV-21: BÉ TINH MẮT CHỌN TỪ (Bổ sung đủ 10 câu/tuần từ Tuần 2–17)
// ============================================================================
export const TV21_STD_EXTRA_HK1: Tv21SelectWordQuestion[] = [
  // Tuần 2 (có sẵn 2: cá, bà → thêm 8 = 10)
  mk21('tv21-w2-3', 2, '🍆', 'Loại quả màu tím nấu ăn', 'cà', ['cà', 'cá', 'ca', 'bà'], 'Tiếng có âm c ghép với a và dấu huyền.'),
  mk21('tv21-w2-4', 2, '🥤', 'Đồ dùng để múc hoặc uống nước', 'ca', ['ca', 'cá', 'cà', 'ba'], 'Tiếng có âm c ghép với a, không dấu.'),
  mk21('tv21-w2-5', 2, '👨', 'Người bố thân yêu của bé', 'ba', ['ba', 'bà', 'bé', 'bê'], 'Tiếng có âm b ghép với a, không dấu.'),
  mk21('tv21-w2-6', 2, '👶', 'Em nhỏ đáng yêu', 'bé', ['bé', 'bè', 'bê', 'bế'], 'Tiếng có âm b ghép với e và dấu sắc.'),
  mk21('tv21-w2-7', 2, '🐮', 'Chú bò con nhỏ nhắn', 'bê', ['bê', 'bế', 'bé', 'bà'], 'Tiếng có âm b ghép với ê, không dấu.'),
  mk21('tv21-w2-8', 2, '🪵', 'Ghép từ thân tre nổi trên sông', 'bè', ['bè', 'bé', 'bê', 'bà'], 'Tiếng có âm b ghép với e và dấu huyền.'),
  mk21('tv21-w2-9', 2, '🤱', 'Ôm em nhỏ trên tay', 'bế', ['bế', 'bê', 'bé', 'bè'], 'Tiếng có âm b ghép với ê và dấu sắc.'),
  mk21('tv21-w2-10', 2, '🐟🪵', 'Bè gỗ nuôi cá trên mặt nước', 'bè cá', ['bè cá', 'ba cà', 'bà bê', 'ca cá'], 'Cụm từ gồm hai tiếng: bè và cá.'),

  // Tuần 3 (có sẵn 2: bò, dê → thêm 8 = 10)
  mk21('tv21-w3-3', 3, '🌿', 'Cây xanh trên bãi đồng', 'cỏ', ['cỏ', 'cò', 'cô', 'cờ'], 'Thức ăn của bò, tiếng có dấu hỏi.'),
  mk21('tv21-w3-4', 3, '🚩', 'Lá cờ đỏ bay trong gió', 'cờ', ['cờ', 'cỏ', 'cò', 'cô'], 'Tiếng có âm c ghép với ơ và dấu huyền.'),
  mk21('tv21-w3-5', 3, '🥑', 'Loại quả vỏ xanh ruột dẻo béo', 'bơ', ['bơ', 'bò', 'bỏ', 'bố'], 'Tiếng có âm b ghép với ơ, không dấu.'),
  mk21('tv21-w3-6', 3, '👩', 'Cô giáo dịu hiền', 'cô', ['cô', 'cò', 'cỏ', 'cọ'], 'Tiếng có âm c ghép với ô, không dấu.'),
  mk21('tv21-w3-7', 3, '🔴', 'Màu tươi rực rỡ', 'đỏ', ['đỏ', 'đò', 'đỗ', 'đổ'], 'Tiếng có âm đ ghép với o và dấu hỏi.'),
  mk21('tv21-w3-8', 3, '🫘', 'Hạt đậu nhỏ để nấu chè', 'đỗ', ['đỗ', 'đỏ', 'đồ', 'đò'], 'Tiếng có âm đ ghép với ô và dấu ngã.'),
  mk21('tv21-w3-9', 3, '👨', 'Người cha yêu quý trong nhà', 'bố', ['bố', 'bò', 'bờ', 'bơ'], 'Tiếng có âm b ghép với ô và dấu sắc.'),
  mk21('tv21-w3-10', 3, '🦩', 'Loài chim chân cao cổ dài', 'cò', ['cò', 'cỏ', 'cô', 'cờ'], 'Tiếng có âm c ghép với o và dấu huyền.'),

  // Tuần 4 (có sẵn 2: hổ, khỉ → thêm 8 = 10)
  mk21('tv21-w4-3', 4, '🐶', 'Con vật giữ nhà trung thành', 'chó', ['chó', 'hổ', 'khỉ', 'cò'], 'Tiếng bắt đầu bằng âm ch và có dấu sắc.'),
  mk21('tv21-w4-4', 4, '🍃', 'Màu xanh trên cành cây', 'lá', ['lá', 'lê', 'lọ', 'lũ'], 'Tiếng bắt đầu bằng âm l và có dấu sắc.'),
  mk21('tv21-w4-5', 4, '🍐', 'Loại quả ngọt mát ruột trắng', 'lê', ['lê', 'lá', 'khế', 'cà'], 'Tiếng bắt đầu bằng âm l ghép với ê.'),
  mk21('tv21-w4-6', 4, '⭐', 'Quả năm múi chua ngọt', 'khế', ['khế', 'khỉ', 'lê', 'kệ'], 'Tiếng bắt đầu bằng âm kh ghép với ê.'),
  mk21('tv21-w4-7', 4, '🦉', 'Loài chim có đôi mắt tròn to', 'cú', ['cú', 'cá', 'cò', 'chó'], 'Tiếng có âm c ghép với u và dấu sắc.'),
  mk21('tv21-w4-8', 4, '👧', 'Người chị gái trong gia đình', 'chị', ['chị', 'chú', 'chó', 'bé'], 'Tiếng bắt đầu bằng âm ch, có âm i và dấu nặng.'),
  mk21('tv21-w4-9', 4, '🏺', 'Đồ vật để cắm hoa', 'lọ', ['lọ', 'lá', 'lê', 'hồ'], 'Tiếng bắt đầu bằng âm l, có âm o và dấu nặng.'),
  mk21('tv21-w4-10', 4, '🌊', 'Mặt nước rộng êm đềm', 'hồ', ['hồ', 'hổ', 'lọ', 'cò'], 'Tiếng bắt đầu bằng âm h, có âm ô và dấu huyền.'),

  // Tuần 5 (có sẵn 2: ghế gỗ, nho đỏ → thêm 8 = 10)
  mk21('tv21-w5-3', 5, '🐓', 'Con vật gáy sáng mỗi ngày', 'gà', ['gà', 'ghế', 'ngô', 'nho'], 'Tiếng bắt đầu bằng âm g và có dấu huyền.'),
  mk21('tv21-w5-4', 5, '🌽', 'Bắp hạt vàng thơm ngon', 'ngô', ['ngô', 'nho', 'gà', 'mơ'], 'Tiếng bắt đầu bằng âm ng ghép với ô.'),
  mk21('tv21-w5-5', 5, '🏠', 'Nơi gia đình em sinh sống', 'nhà', ['nhà', 'nho', 'gà', 'nơ'], 'Tiếng bắt đầu bằng âm nh và có dấu huyền.'),
  mk21('tv21-w5-6', 5, '🎀', 'Phụ kiện xinh cài trên tóc', 'nơ', ['nơ', 'mơ', 'bơ', 'cờ'], 'Tiếng bắt đầu bằng âm n ghép với ơ.'),
  mk21('tv21-w5-7', 5, '🌿', 'Loại củ màu vàng làm gia vị', 'củ nghệ', ['củ nghệ', 'ghế gỗ', 'nhà lá', 'gà mẹ'], 'Tiếng thứ hai bắt đầu bằng âm ngh.'),
  mk21('tv21-w5-8', 5, '🌬️', 'Thổi mát làm lay cành lá', 'gió', ['gió', 'gà', 'nho', 'ngô'], 'Tiếng bắt đầu bằng âm gi và có dấu sắc.'),
  mk21('tv21-w5-9', 5, '🍑', 'Quả tròn nhỏ chín vàng thơm', 'mơ', ['mơ', 'nơ', 'bơ', 'cờ'], 'Tiếng bắt đầu bằng âm m ghép với ơ.'),
  mk21('tv21-w5-10', 5, '🐃', 'Chú trâu con nhỏ', 'nghé', ['nghé', 'nhà', 'ghế', 'gà'], 'Tiếng bắt đầu bằng âm ngh ghép với e.'),

  // Tuần 6 (có sẵn 2: chú rùa, dưa đỏ → thêm 8 = 10)
  mk21('tv21-w6-3', 6, '🐇', 'Con vật tai dài thích ăn cà rốt', 'chú thỏ', ['chú thỏ', 'chú rùa', 'chú hổ', 'chú chó'], 'Tiếng thứ hai bắt đầu bằng âm th.'),
  mk21('tv21-w6-4', 6, '🦀', 'Con vật có hai chiếc càng to', 'cua đỏ', ['cua đỏ', 'rùa đỏ', 'dưa đỏ', 'nho đỏ'], 'Tiếng đầu có chứa vần ua.'),
  mk21('tv21-w6-5', 6, '🎋', 'Cây thân đốt có vị ngọt mát', 'lá mía', ['lá mía', 'lá cọ', 'lá dứa', 'lá lê'], 'Tiếng thứ hai có chứa vần ia.'),
  mk21('tv21-w6-6', 6, '🌧️', 'Hạt nước rơi từ trên trời', 'mưa', ['mưa', 'mía', 'mua', 'cưa'], 'Tiếng bắt đầu bằng âm m ghép với vần ưa.'),
  mk21('tv21-w6-7', 6, '🍽️', 'Đồ dùng tròn nông để đựng thức ăn', 'đĩa', ['đĩa', 'đũa', 'dưa', 'cua'], 'Tiếng có âm đ ghép với vần ia và dấu ngã.'),
  mk21('tv21-w6-8', 6, '🥢', 'Đồ dùng gắp thức ăn trong bữa cơm', 'đũa', ['đũa', 'đĩa', 'rùa', 'cua'], 'Tiếng có âm đ ghép với vần ua và dấu ngã.'),
  mk21('tv21-w6-9', 6, '🦁', 'Loài thú dữ oai vệ có bờm', 'sư tử', ['sư tử', 'chú thỏ', 'chú rùa', 'chú hổ'], 'Từ gồm hai tiếng bắt đầu bằng s và t.'),
  mk21('tv21-w6-10', 6, '🐦', 'Chú chim nhỏ hay hót trên mái nhà', 'sẻ nhỏ', ['sẻ nhỏ', 'chú rùa', 'chú thỏ', 'cua đỏ'], 'Tiếng đầu bắt đầu bằng âm s và dấu hỏi.'),

  // Tuần 7 (có sẵn 2: phở bò, vở ô li → thêm 8 = 10)
  mk21('tv21-w7-3', 7, '🎁', 'Hộp quà tặng dịp vui', 'quà', ['quà', 'quả', 'quê', 'qua'], 'Tiếng bắt đầu bằng âm qu và dấu huyền.'),
  mk21('tv21-w7-4', 7, '🚗', 'Phương tiện chở khách đi xa', 'xe ca', ['xe ca', 'xe bò', 'vở ô li', 'phở bò'], 'Tiếng đầu bắt đầu bằng âm x.'),
  mk21('tv21-w7-5', 7, '👩‍⚕️', 'Người chăm sóc người bệnh', 'y tá', ['y tá', 'cô giáo', 'chú thỏ', 'bà mẹ'].slice(0, 1).concat(['bố mẹ', 'cô chú', 'chú thỏ']), 'Tiếng đầu là chữ y.'),
  mk21('tv21-w7-6', 7, '🏙️', 'Con đường có nhiều nhà cửa san sát', 'phố cổ', ['phố cổ', 'phở bò', 'vở ô li', 'xe ca'], 'Tiếng đầu bắt đầu bằng âm ph ghép với ô.'),
  mk21('tv21-w7-7', 7, '🦗', 'Côn trùng kêu râm ran mùa hè', 've sầu'.slice(0, 2), ['ve', 'xe', 'se', 'me'], 'Tiếng bắt đầu bằng âm v ghép với e.'),
  mk21('tv21-w7-8', 7, '🪣', 'Đồ dùng bằng nhựa để đựng nước', 'xô nhựa', ['xô nhựa', 'xe ca', 'vở ô li', 'phố cổ'], 'Tiếng đầu bắt đầu bằng âm x ghép với ô.'),
  mk21('tv21-w7-9', 7, '🐴', 'Chú ngựa có bộ lông đen bóng', 'ngựa ô', ['ngựa ô', 'cua đỏ', 'chú rùa', 'sư tử'], 'Tiếng đầu có vần ưa, tiếng sau là ô.'),
  mk21('tv21-w7-10', 7, '☕', 'Tách đồ uống thơm ấm nóng', 'cà phê', ['cà phê', 'phở bò', 'dưa đỏ', 'lá mía'], 'Tiếng thứ hai bắt đầu bằng âm ph ghép với ê.'),

  // Tuần 8 (có sẵn 2: quả cam, lá sen → thêm 8 = 10)
  mk21('tv21-w8-3', 8, '🪑', 'Đồ dùng bằng gỗ để đặt sách vở', 'bàn gỗ', ['bàn gỗ', 'ghế gỗ', 'tủ gỗ', 'cửa gỗ'], 'Tiếng đầu có vần an.'),
  mk21('tv21-w8-4', 8, '🍄', 'Mọc lên sau cơn mưa rừng', 'cây nấm'.slice(4), ['nấm', 'năm', 'nam', 'nón'], 'Tiếng có vần âm và dấu sắc.'),
  mk21('tv21-w8-5', 8, '👒', 'Đội trên đầu che nắng che mưa', 'nón lá', ['nón lá', 'lá sen', 'quả cam', 'bàn gỗ'], 'Tiếng đầu có vần on.'),
  mk21('tv21-w8-6', 8, '🐌', 'Con vật có vỏ xoắn bò rất chậm', 'ốc sên'.slice(3), ['sên', 'sen', 'sân', 'sơn'], 'Tiếng có vần ên.'),
  mk21('tv21-w8-7', 8, '🕷️', 'Con vật tám chân biết giăng tơ', 'con nhện', ['con nhện', 'con rùa', 'con thỏ', 'con bò'], 'Tiếng thứ hai có vần ên và dấu nặng.'),
  mk21('tv21-w8-8', 8, '🐍', 'Con vật thân dài không chân', 'con rắn', ['con rắn', 'con nhện', 'con cò', 'con dê'], 'Tiếng thứ hai có vần ăn và dấu sắc.'),
  mk21('tv21-w8-9', 8, '🎺', 'Nhạc cụ thổi ra tiếng vang', 'kèn lá', ['kèn lá', 'lá sen', 'nón lá', 'bàn gỗ'], 'Tiếng đầu có vần en và dấu huyền.'),
  mk21('tv21-w8-10', 8, '🍍', 'Quả có mắt, vị chua ngọt thơm', 'quả dứa', ['quả dứa', 'quả cam', 'quả lê', 'quả mơ'], 'Tiếng thứ hai có vần ưa và dấu sắc.'),

  // Tuần 9 (có sẵn 2: con voi, đám mây → thêm 8 = 10)
  mk21('tv21-w9-3', 9, '🦐', 'Loài vật sống dưới nước, râu dài', 'con tôm', ['con tôm', 'con voi', 'con chim', 'con cò'], 'Tiếng chỉ con vật có vần ôm.'),
  mk21('tv21-w9-4', 9, '🐦', 'Loài vật có cánh hót líu lo', 'con chim', ['con chim', 'con tôm', 'con voi', 'con nhện'], 'Tiếng chỉ con vật có vần im.'),
  mk21('tv21-w9-5', 9, '🍦', 'Món ăn lạnh ngọt bé rất thích', 'que kem', ['que kem', 'nồi cơm', 'lá sen', 'quả cam'], 'Tiếng thứ hai có vần em.'),
  mk21('tv21-w9-6', 9, '🍚', 'Món ăn chính trong bữa cơm nhà', 'nồi cơm', ['nồi cơm', 'que kem', 'đám mây', 'con tôm'], 'Tiếng thứ hai có vần ơm.'),
  mk21('tv21-w9-7', 9, '🌳', 'Tỏa bóng mát xanh rì', 'cây xanh'.slice(0, 3), ['cây', 'mây', 'tay', 'tai'], 'Tiếng bắt đầu bằng âm c ghép với vần ây.'),
  mk21('tv21-w9-8', 9, '✋', 'Giúp bé cầm bút và làm việc', 'bàn tay', ['bàn tay', 'đám mây', 'lá cây', 'que kem'], 'Tiếng thứ hai có vần ay.'),
  mk21('tv21-w9-9', 9, '👂', 'Giúp bé nghe âm thanh xung quanh', 'đôi tai', ['đôi tai', 'bàn tay', 'đám mây', 'nồi cơm'], 'Tiếng thứ hai có vần ai.'),
  mk21('tv21-w9-10', 9, '🍇', 'Nhiều quả gắn liền thành một cụm', 'chùm nho', ['chùm nho', 'quả cam', 'lá sen', 'nồi cơm'], 'Tiếng đầu có vần um và dấu huyền.'),

  // Tuần 10 (có sẵn 2: con mèo, quả táo → thêm 8 = 10)
  mk21('tv21-w10-3', 10, '🐻', 'Con vật thân to thích ăn mật', 'con gấu', ['con gấu', 'con mèo', 'con trâu', 'con cừu'], 'Tiếng chỉ con vật có vần âu.'),
  mk21('tv21-w10-4', 10, '🐃', 'Con vật giúp bác nông dân cày ruộng', 'con trâu', ['con trâu', 'con gấu', 'con mèo', 'con cừu'], 'Tiếng chỉ con vật bắt đầu bằng tr, có vần âu.'),
  mk21('tv21-w10-5', 10, '🐑', 'Con vật có bộ lông trắng xù', 'con cừu', ['con cừu', 'con gấu', 'con trâu', 'con mèo'], 'Tiếng chỉ con vật có vần ưu.'),
  mk21('tv21-w10-6', 10, '🏔️', 'Nhô lên thật cao giữa mây trời', 'núi cao', ['núi cao', 'đám mây', 'ngôi sao', 'cái kéo'], 'Tiếng đầu có vần ui, tiếng sau có vần ao.'),
  mk21('tv21-w10-7', 10, '⭐', 'Lấp lánh trên bầu trời đêm', 'ngôi sao', ['ngôi sao', 'núi cao', 'quả táo', 'bó rau'], 'Tiếng thứ hai có vần ao.'),
  mk21('tv21-w10-8', 10, '✂️', 'Đồ dùng để cắt giấy thủ công', 'cái kéo', ['cái kéo', 'bó rau', 'quả táo', 'cái rìu'], 'Tiếng thứ hai có vần eo và dấu sắc.'),
  mk21('tv21-w10-9', 10, '🥬', 'Món rau xanh bổ dưỡng hằng ngày', 'bó rau', ['bó rau', 'quả táo', 'cái kéo', 'núi cao'], 'Tiếng thứ hai có vần au.'),
  mk21('tv21-w10-10', 10, '👜', 'Đồ dùng đựng đồ gọn gàng', 'túi vải', ['túi vải', 'cái kéo', 'quả táo', 'ngôi sao'], 'Tiếng đầu có vần ui và dấu sắc.'),

  // Tuần 11 (có sẵn 2: con sóc, cà rốt → thêm 8 = 10)
  mk21('tv21-w11-3', 11, '🥣', 'Đồ dùng đựng cơm khi ăn', 'cái bát', ['cái bát', 'cái cốc', 'cái kéo', 'cà rốt'], 'Tiếng thứ hai có vần at.'),
  mk21('tv21-w11-4', 11, '🥤', 'Đồ dùng để uống nước', 'cái cốc', ['cái cốc', 'cái bát', 'quả ớt', 'củ cải'], 'Tiếng thứ hai có vần ôc.'),
  mk21('tv21-w11-5', 11, '🌶️', 'Quả nhỏ màu đỏ có vị cay', 'quả ớt', ['quả ớt', 'quả táo', 'quả cam', 'cà rốt'], 'Tiếng thứ hai có vần ơt.'),
  mk21('tv21-w11-6', 11, '🌼', 'Loài hoa vàng nở rộ mùa thu', 'cúc vàng'.slice(0, 3), ['cúc', 'cốc', 'cóc', 'cắt'], 'Tiếng có vần uc và dấu sắc.'),
  mk21('tv21-w11-7', 11, '👁️', 'Giúp em nhìn ngắm thế giới', 'đôi mắt', ['đôi mắt', 'đôi tai', 'bàn tay', 'cái bát'], 'Tiếng thứ hai có vần ăt.'),
  mk21('tv21-w11-8', 11, '🎩', 'Đồ dùng đội trên đầu', 'mũ phớt', ['mũ phớt', 'cái cốc', 'cái bát', 'quả ớt'], 'Tiếng thứ hai có vần ơt.'),
  mk21('tv21-w11-9', 11, '🖋️', 'Dùng để bơm vào bút máy', 'lọ mực', ['lọ mực', 'cái cốc', 'cái bát', 'cà rốt'], 'Tiếng thứ hai có vần ưc.'),
  mk21('tv21-w11-10', 11, '👒', 'Cây xanh cho quả hạt tròn', 'quả gấc', ['quả gấc', 'quả ớt', 'quả táo', 'quả cam'], 'Tiếng thứ hai có vần âc.'),

  // Tuần 12 (có sẵn 2: con vịt, xe đạp → thêm 8 = 10)
  mk21('tv21-w12-3', 12, '🦜', 'Loài chim lông sặc sỡ biết nhại tiếng', 'con vẹt', ['con vẹt', 'con vịt', 'con sóc', 'con mèo'], 'Tiếng chỉ con vật có vần et.'),
  mk21('tv21-w12-4', 12, '🎒', 'Đồ dùng học sinh đeo trên vai', 'cái cặp', ['cái cặp', 'cái hộp', 'cái bát', 'xe đạp'], 'Tiếng thứ hai có vần ăp.'),
  mk21('tv21-w12-5', 12, '✏️', 'Đồ dùng bé cầm để viết bài', 'bút chì', ['bút chì', 'cái cặp', 'xe đạp', 'cái hộp'], 'Tiếng đầu có vần ut.'),
  mk21('tv21-w12-6', 12, '📦', 'Đồ dùng đựng quà hoặc đồ vật', 'cái hộp', ['cái hộp', 'cái cặp', 'cái cốc', 'cái bát'], 'Tiếng thứ hai có vần ôp.'),
  mk21('tv21-w12-7', 12, '🍍', 'Loại quả vỏ gai có nhiều múi vàng', 'quả mít', ['quả mít', 'quả táo', 'quả ớt', 'quả cam'], 'Tiếng thứ hai có vần it.'),
  mk21('tv21-w12-8', 12, '🍬', 'Món ngọt ngày Tết làm từ dừa, gừng', 'mứt tết', ['mứt tết', 'cái hộp', 'quả mít', 'bút chì'], 'Tiếng đầu có vần ưt, tiếng sau có vần êt.'),
  mk21('tv21-w12-9', 12, '🏫', 'Nơi các bạn nhỏ cùng ngồi học bài', 'lớp học', ['lớp học', 'cái cặp', 'bút chì', 'xe đạp'], 'Tiếng đầu có vần ơp.'),
  mk21('tv21-w12-10', 12, '🌽', 'Bắp hạt vàng nấu luộc rất ngọt', 'bắp ngô', ['bắp ngô', 'quả mít', 'cà rốt', 'bó rau'], 'Tiếng đầu có vần ăp.'),

  // Tuần 13 (có sẵn 2: con ếch, ánh trăng → thêm 8 = 10)
  mk21('tv21-w13-3', 13, '📖', 'Có nhiều trang chữ cho em tập đọc', 'quyển sách'.slice(6), ['sách', 'bánh', 'dép', 'lịch'], 'Tiếng có vần ach và dấu sắc.'),
  mk21('tv21-w13-4', 13, '🎂', 'Món ăn thơm ngon trong ngày vui', 'bánh ngọt', ['bánh ngọt', 'bút chì', 'cái cặp', 'đôi dép'], 'Tiếng đầu có vần anh.'),
  mk21('tv21-w13-5', 13, '🩴', 'Đồ dùng đi ở chân cho sạch', 'đôi dép', ['đôi dép', 'đôi mắt', 'đôi tai', 'bánh ngọt'], 'Tiếng thứ hai có vần ep.'),
  mk21('tv21-w13-6', 13, '🍳', 'Nơi mẹ nấu những bữa cơm ngon', 'nhà bếp', ['nhà bếp', 'đôi dép', 'tờ lịch', 'cái bảng'], 'Tiếng thứ hai có vần êp.'),
  mk21('tv21-w13-7', 13, '📅', 'Giúp em xem ngày tháng trong năm', 'tờ lịch', ['tờ lịch', 'tủ sách', 'đôi dép', 'bánh ngọt'], 'Tiếng thứ hai có vần ich.'),
  mk21('tv21-w13-8', 13, '📋', 'Đồ dùng màu xanh để cô viết phấn', 'cái bảng', ['cái bảng', 'cái cặp', 'cái hộp', 'tờ lịch'], 'Tiếng thứ hai có vần ang.'),
  mk21('tv21-w13-9', 13, '🌱', 'Búp non màu xanh mới nhú trên cành', 'búp măng', ['búp măng', 'ánh trăng', 'cành cây', 'lá sen'], 'Tiếng đầu có vần up, tiếng sau có vần ăng.'),
  mk21('tv21-w13-10', 13, '🏺', 'Đồ vật xinh để cắm những cành hoa', 'bình hoa'.slice(0, 4), ['bình', 'bánh', 'bảng', 'bếp'], 'Tiếng có vần inh và dấu huyền.'),

  // Tuần 14 (có sẵn 2: con ong, cánh diều → thêm 8 = 10)
  mk21('tv21-w14-3', 14, '🐜', 'Loài vật nhỏ bé chăm chỉ tha mồi', 'con kiến', ['con kiến', 'con ong', 'con ếch', 'con vịt'], 'Tiếng chỉ con vật có vần iên.'),
  mk21('tv21-w14-4', 14, '🌊', 'Vùng nước mặn rộng mênh mông', 'biển xanh', ['biển xanh', 'cánh diều', 'dòng sông', 'ánh trăng'], 'Tiếng đầu có vần iên và dấu hỏi.'),
  mk21('tv21-w14-5', 14, '🏞️', 'Nước chảy hiền hòa qua làng quê', 'dòng sông', ['dòng sông', 'biển xanh', 'cánh diều', 'đám mây'], 'Tiếng thứ hai có vần ông.'),
  mk21('tv21-w14-6', 14, '🥁', 'Đánh vang rộn ràng ở sân trường', 'cái trống', ['cái trống', 'quả bóng', 'cánh diều', 'cái bảng'], 'Tiếng thứ hai có vần ông và dấu sắc.'),
  mk21('tv21-w14-7', 14, '⚽', 'Đồ chơi tròn các bạn nhỏ hay đá', 'quả bóng', ['quả bóng', 'cái trống', 'cánh diều', 'quả trứng'], 'Tiếng thứ hai có vần ong và dấu sắc.'),
  mk21('tv21-w14-8', 14, '🥚', 'Gà mẹ đẻ ra trong ổ rơm', 'quả trứng', ['quả trứng', 'quả bóng', 'quả cam', 'quả táo'], 'Tiếng thứ hai có vần ưng.'),
  mk21('tv21-w14-9', 14, '🌲', 'Cánh rừng nhiều cây xanh rậm rạp', 'khu rừng', ['khu rừng', 'dòng sông', 'biển xanh', 'ánh trăng'], 'Tiếng thứ hai có vần ưng và dấu huyền.'),
  mk21('tv21-w14-10', 14, '🪵', 'Cái thùng gỗ đựng nước sạch', 'thùng gỗ', ['thùng gỗ', 'cái trống', 'quả bóng', 'cánh diều'], 'Tiếng đầu có vần ung và dấu huyền.'),

  // Tuần 15 (có sẵn 2: quả chuối, con hươu → thêm 8 = 10)
  mk21('tv21-w15-3', 15, '🍊', 'Loại quả to tròn có múi mọng nước', 'quả bưởi', ['quả bưởi', 'quả chuối', 'quả táo', 'quả cam'], 'Tiếng chỉ loại quả có vần ươi.'),
  mk21('tv21-w15-4', 15, '🐭', 'Con vật nhỏ hay kêu chít chít', 'con chuột', ['con chuột', 'con hươu', 'con sóc', 'con ong'], 'Tiếng chỉ con vật có vần uôt.'),
  mk21('tv21-w15-5', 15, '⛵', 'Đón gió căng phồng trên mặt biển', 'cánh buồm', ['cánh buồm', 'cánh diều', 'quả chuối', 'quả bưởi'], 'Tiếng thứ hai có vần uôm.'),
  mk21('tv21-w15-6', 15, '🔔', 'Rung lên tiếng kêu leng keng', 'cái chuông', ['cái chuông', 'cái trống', 'cái cuốc', 'cánh buồm'], 'Tiếng thứ hai có vần uông.'),
  mk21('tv21-w15-7', 15, '⛏️', 'Dụng cụ làm vườn của bác nông dân', 'cái cuốc', ['cái cuốc', 'cái chuông', 'cái kéo', 'cái trống'], 'Tiếng thứ hai có vần uôc.'),
  mk21('tv21-w15-8', 15, '🏞️', 'Dòng nước trong mát chảy từ núi cao', 'dòng suối', ['dòng suối', 'dòng sông', 'biển xanh', 'cánh buồm'], 'Tiếng thứ hai có vần uôi.'),
  mk21('tv21-w15-9', 15, '🪰', 'Côn trùng cánh mỏng bay trên ao', 'chuồn chuồn', ['chuồn chuồn', 'con chuột', 'con hươu', 'con ong'], 'Tiếng có chứa vần uôn.'),
  mk21('tv21-w15-10', 15, '🧂', 'Hạt trắng mặn nêm vào món ăn', 'hạt muối', ['hạt muối', 'quả chuối', 'quả bưởi', 'cái cuốc'], 'Tiếng thứ hai có vần uôi và dấu sắc.'),

  // Tuần 16 (có sẵn 2: con bướm, thước kẻ → thêm 8 = 10)
  mk21('tv21-w16-3', 16, '🏫', 'Nơi em gặp thầy cô và bạn bè mỗi ngày', 'ngôi trường', ['ngôi trường', 'vườn hoa', 'thước kẻ', 'cái gương'], 'Tiếng thứ hai có vần ương.'),
  mk21('tv21-w16-4', 16, '🌸', 'Nơi trồng rất nhiều loài hoa đẹp', 'vườn hoa', ['vườn hoa', 'ngôi trường', 'cánh buồm', 'dòng suối'], 'Tiếng đầu có vần ươn, tiếng sau có vần oa.'),
  mk21('tv21-w16-5', 16, '🪞', 'Đồ vật sáng bóng giúp em soi mặt', 'cái gương', ['cái gương', 'thước kẻ', 'cái chuông', 'cái cuốc'], 'Tiếng thứ hai có vần ương.'),
  mk21('tv21-w16-6', 16, '🥒', 'Giàn quả xanh dài nấu canh ngọt', 'quả mướp', ['quả mướp', 'quả chuối', 'quả bưởi', 'quả táo'], 'Tiếng thứ hai có vần ươp.'),
  mk21('tv21-w16-7', 16, '📢', 'Phát ra âm thanh vang xa', 'cái loa', ['cái loa', 'cái gương', 'thước kẻ', 'cái chuông'], 'Tiếng thứ hai có vần oa.'),
  mk21('tv21-w16-8', 16, '💧', 'Nước trong mát chảy róc rách', 'dòng nước', ['dòng nước', 'dòng suối', 'dòng sông', 'vườn hoa'], 'Tiếng thứ hai có vần ươc.'),
  mk21('tv21-w16-9', 16, '🛣️', 'Con đường rộng rãi em đi học', 'con đường', ['con đường', 'ngôi trường', 'vườn hoa', 'cái gương'], 'Tiếng thứ hai có vần ương và dấu huyền.'),
  mk21('tv21-w16-10', 16, '💐', 'Cánh hoa nở bung rực rỡ', 'xòe hoa', ['xòe hoa', 'vườn hoa', 'cái loa', 'con bướm'], 'Tiếng đầu có vần oe, tiếng sau có vần oa.'),

  // Tuần 17 (có sẵn 2: quả xoài, con thuyền → thêm 8 = 10)
  mk21('tv21-w17-3', 17, '🌺', 'Loài hoa trắng thơm dịu dàng', 'hoa huệ', ['hoa huệ', 'quả xoài', 'mùa xuân', 'con thuyền'], 'Tiếng thứ hai có vần uê.'),
  mk21('tv21-w17-4', 17, '🌸', 'Mùa đầu năm cây cối đâm chồi nảy lộc', 'mùa xuân', ['mùa xuân', 'hoa huệ', 'bông tuyết', 'con thuyền'], 'Tiếng thứ hai có vần uân.'),
  mk21('tv21-w17-5', 17, '❄️', 'Bông trắng xốp rơi vào mùa đông lạnh', 'bông tuyết', ['bông tuyết', 'hoa huệ', 'mùa xuân', 'quả xoài'], 'Tiếng thứ hai có vần uyêt.'),
  mk21('tv21-w17-6', 17, '🔢', 'Môn học giúp em tính cộng trừ', 'học toán', ['học toán', 'mùa xuân', 'hoa huệ', 'con thuyền'], 'Tiếng thứ hai có vần oan.'),
  mk21('tv21-w17-7', 17, '💇', 'Mái tóc uốn gợn sóng nhỏ', 'tóc xoăn', ['tóc xoăn', 'học toán', 'mùa xuân', 'quả xoài'], 'Tiếng thứ hai có vần oăn.'),
  mk21('tv21-w17-8', 17, '🏅', 'Tấm thưởng sáng lấp lánh tặng người giỏi', 'huy chương', ['huy chương', 'hoa huệ', 'bông tuyết', 'quả xoài'], 'Tiếng đầu có vần uy.'),
  mk21('tv21-w17-9', 17, '☎️', 'Đồ dùng giúp em gọi nói chuyện từ xa', 'điện thoại', ['điện thoại', 'con thuyền', 'huy chương', 'hoa huệ'], 'Tiếng thứ hai có vần oai.'),
  mk21('tv21-w17-10', 17, '📅', 'Bảy ngày trong một tuần lễ', 'tuần lễ', ['tuần lễ', 'mùa xuân', 'học toán', 'hoa huệ'], 'Tiếng đầu có vần uân và dấu huyền.'),
];

// ============================================================================
// TV-22: MẢNH GHÉP CÂU THẦN KỲ (Tuần 2: 6 câu tự nhiên do giới hạn 5 chữ cái;
// Tuần 3–17: đủ 10 câu/tuần)
// ============================================================================
export const TV22_STD_EXTRA_HK1: Tv22CompleteSentenceQuestion[] = [
  // Tuần 2 (có sẵn 2 → thêm 4 câu tự nhiên = 6 câu; chỉ dùng a, b, c, e, ê & ngang, huyền, sắc)
  mk22('tv22-w2-3', 2, '👨', 'Ba', 'bé.', 'bế', ['bế', 'bê', 'cá', 'cà'], 'Hành động ba ôm em nhỏ trong lòng.'),
  mk22('tv22-w2-4', 2, '🐟', 'Bà', 'cá.', 'bê', ['bê', 'bế', 'bé', 'bè'], 'Hành động bà bưng đĩa cá bằng hai tay.'),
  mk22('tv22-w2-5', 2, '🥤', 'Bé bê', '.', 'ca', ['ca', 'bà', 'bè', 'bế'], 'Đồ dùng để uống nước, tiếng không dấu.'),
  mk22('tv22-w2-6', 2, '🎤', 'Bé', '.', 'ca', ['ca', 'cá', 'cà', 'bà'], 'Hành động bé hát vui vẻ.'),

  // Tuần 3 (có sẵn 2 → thêm 8 = 10)
  mk22('tv22-w3-3', 3, '🐐', 'Dê có', '.', 'cỏ', ['cỏ', 'cô', 'đỏ', 'đỗ'], 'Thức ăn xanh non của chú dê.'),
  mk22('tv22-w3-4', 3, '🫘', 'Bà có', '.', 'đỗ', ['đỗ', 'đỏ', 'cờ', 'bò'], 'Hạt đậu nhỏ bà dùng để nấu chè.'),
  mk22('tv22-w3-5', 3, '🚩', 'Bé có', 'đỏ.', 'cờ', ['cờ', 'cỏ', 'cô', 'cá'], 'Lá cờ màu đỏ tung bay.'),
  mk22('tv22-w3-6', 3, '👨', 'Bố', 'bé.', 'bế', ['bế', 'bò', 'cò', 'đổ'], 'Hành động bố ôm bé yêu thương.'),
  mk22('tv22-w3-7', 3, '🥑', 'Cô có', '.', 'bơ', ['bơ', 'bò', 'cỏ', 'đỏ'], 'Loại quả vỏ xanh ruột béo.'),
  mk22('tv22-w3-8', 3, '🦩', 'Cò có', '.', 'cá', ['cá', 'cỏ', 'đỗ', 'cờ'], 'Món ăn dưới nước của chú cò.'),
  mk22('tv22-w3-9', 3, '👵', 'Bà bế', '.', 'bé', ['bé', 'bò', 'cò', 'dê'], 'Em nhỏ trong vòng tay bà.'),
  mk22('tv22-w3-10', 3, '👧', 'Bé có', 'đỏ.', 'cà', ['cà', 'cò', 'dê', 'bò'], 'Loại quả màu đỏ bà hay nấu canh.'),

  // Tuần 4 (có sẵn 2 → thêm 8 = 10)
  mk22('tv22-w4-3', 4, '🐯', 'Chú', 'ở bờ hồ.', 'hổ', ['hổ', 'khế', 'lá', 'lọ'], 'Chúa sơn lâm có bộ lông vằn.'),
  mk22('tv22-w4-4', 4, '🐵', 'Chú', 'có lê.', 'khỉ', ['khỉ', 'cú', 'hồ', 'lọ'], 'Con vật nhanh nhẹn thích ăn quả.'),
  mk22('tv22-w4-5', 4, '🍐', 'Bà cho bé', '.', 'lê', ['lê', 'chó', 'hổ', 'cú'], 'Loại quả ngọt mát ruột trắng.'),
  mk22('tv22-w4-6', 4, '🦉', 'Chú', 'đỗ ở lá.', 'cú', ['cú', 'cá', 'lọ', 'kệ'], 'Loài chim mắt tròn đậu trên cành.'),
  mk22('tv22-w4-7', 4, '🏺', 'Cô để', 'ở kệ.', 'lọ', ['lọ', 'hổ', 'chó', 'khỉ'], 'Đồ vật xinh để cắm hoa.'),
  mk22('tv22-w4-8', 4, '✍️', 'Bé kẻ', 'đỏ.', 'chữ', ['chữ', 'chú', 'chó', 'khỉ'], 'Nét chữ bé đang tập viết.'),
  mk22('tv22-w4-9', 4, '🐟', 'Bà kho', 'khế.', 'cá', ['cá', 'lá', 'kệ', 'lọ'], 'Món ăn ngon nấu với quả khế.'),
  mk22('tv22-w4-10', 4, '👧', 'Chị', 'bé đi hồ.', 'chở', ['chở', 'chó', 'hổ', 'khế'], 'Hành động đưa bé đi chơi.'),

  // Tuần 5 (có sẵn 2 → thêm 8 = 10)
  mk22('tv22-w5-3', 5, '🐓', 'Gà mẹ đẻ', 'ở nhà.', 'ổ', ['ổ', 'gỗ', 'ngô', 'nho'], 'Chỗ ấm áp gà mẹ nằm đẻ.'),
  mk22('tv22-w5-4', 5, '🌽', 'Bà bẻ', 'đỏ.', 'ngô', ['ngô', 'nhà', 'ghế', 'gió'], 'Bắp hạt thơm ngon ngoài nương.'),
  mk22('tv22-w5-5', 5, '🎀', 'Mẹ cho bé', 'đỏ.', 'nơ', ['nơ', 'ngô', 'gà', 'ghế'], 'Đồ cài tóc xinh xắn của bé.'),
  mk22('tv22-w5-6', 5, '🌿', 'Bà có củ', '.', 'nghệ', ['nghệ', 'ghế', 'nhà', 'gió'], 'Loại củ màu vàng làm gia vị.'),
  mk22('tv22-w5-7', 5, '🐃', 'Chú', 'có cỏ.', 'nghé', ['nghé', 'nhà', 'nơ', 'gỗ'], 'Chú trâu con ăn cỏ non.'),
  mk22('tv22-w5-8', 5, '🌬️', 'Ở ngõ có', 'nhẹ.', 'gió', ['gió', 'gà', 'ngô', 'nho'], 'Luồng không khí thổi mát rượi.'),
  mk22('tv22-w5-9', 5, '🏠', 'Bố ở', 'gỗ.', 'nhà', ['nhà', 'nho', 'gà', 'nơ'], 'Ngôi nhà thân yêu của gia đình.'),
  mk22('tv22-w5-10', 5, '🍑', 'Mẹ cho bé', 'đỏ.', 'mơ', ['mơ', 'gà', 'ngô', 'ghế'], 'Loại quả tròn nhỏ thơm mát.'),

  // Tuần 6 (có sẵn 2 → thêm 8 = 10)
  mk22('tv22-w6-3', 6, '🐇', 'Chú', 'ngủ trưa ở bờ cỏ.', 'thỏ', ['thỏ', 'rùa', 'mía', 'đũa'], 'Con vật tai dài nhanh nhẹn.'),
  mk22('tv22-w6-4', 6, '🎋', 'Bà mua', 'đỏ cho bé.', 'mía', ['mía', 'mưa', 'cua', 'rùa'], 'Cây thân đốt có nước ngọt mát.'),
  mk22('tv22-w6-5', 6, '🌧️', 'Mẹ che ô đi', '.', 'mưa', ['mưa', 'mía', 'dưa', 'cua'], 'Hạt nước rơi từ trời xuống.'),
  mk22('tv22-w6-6', 6, '🦀', 'Bố mua', 'đỏ ở chợ.', 'cua', ['cua', 'dưa', 'mưa', 'đĩa'], 'Con vật có mai cứng và hai càng.'),
  mk22('tv22-w6-7', 6, '🍽️', 'Bé để', 'dưa ở kệ.', 'đĩa', ['đĩa', 'đũa', 'rùa', 'thỏ'], 'Đồ dùng tròn nông đựng trái cây.'),
  mk22('tv22-w6-8', 6, '🥢', 'Mẹ so', 'gỗ cho cả nhà.', 'đũa', ['đũa', 'đĩa', 'mưa', 'cua'], 'Đồ dùng gắp thức ăn bằng gỗ.'),
  mk22('tv22-w6-9', 6, '🐦', 'Chú', 'nhỏ đỗ bờ tre.', 'sẻ', ['sẻ', 'rùa', 'cua', 'dưa'], 'Loài chim nhỏ bé hay kêu chíp chíp.'),
  mk22('tv22-w6-10', 6, '🦁', 'Chú', 'tử ở sở thú.', 'sư', ['sư', 'rùa', 'thỏ', 'mía'], 'Loài thú dữ có bờm oai vệ.'),

  // Tuần 7 (có sẵn 2 → thêm 8 = 10)
  mk22('tv22-w7-3', 7, '🎁', 'Bà cho bé', 'quê.', 'quà', ['quà', 'vở', 'xe', 'phở'], 'Món quà yêu thương từ quê nhà.'),
  mk22('tv22-w7-4', 7, '🚗', 'Bố đi', 'ca về quê.', 'xe', ['xe', 've', 'vở', 'quà'], 'Phương tiện bốn bánh chở khách.'),
  mk22('tv22-w7-5', 7, '🏙️', 'Nhà cô ở', 'cổ.', 'phố', ['phố', 'phở', 'vở', 'quả'], 'Khu đường xá đông vui có nhiều nhà.'),
  mk22('tv22-w7-6', 7, '👩‍⚕️', 'Cô', 'tá lo cho bé.', 'y', ['y', 'ô', 'ê', 'a'], 'Người làm việc cùng bác sĩ.'),
  mk22('tv22-w7-7', 7, '🐴', 'Chú', 'ô phi bờ cỏ.', 'ngựa', ['ngựa', 'rùa', 'thỏ', 'cua'], 'Con vật bốn chân chạy rất nhanh.'),
  mk22('tv22-w7-8', 7, '🪣', 'Mẹ đổ cá ra', '.', 'xô', ['xô', 'xe', 'quà', 'phố'], 'Đồ dùng hình tròn để đựng nước hoặc cá.'),
  mk22('tv22-w7-9', 7, '✏️', 'Bé tô và', 'vở ô li.', 'kẻ', ['kẻ', 'cá', 'xe', 'vở'], 'Hành động vạch đường thẳng trên vở.'),
  mk22('tv22-w7-10', 7, '🏞️', 'Quê bé ở', 'Thọ.', 'Phú', ['Phú', 'Phố', 'Phở', 'Quà'], 'Tên tỉnh quen thuộc trong bài học Tuần 7.'),

  // Tuần 8 (có sẵn 2 → thêm 8 = 10)
  mk22('tv22-w8-3', 8, '🪷', 'Đầm có lá', 'đỏ.', 'sen', ['sen', 'sên', 'sân', 'sơn'], 'Loài hoa nở trên đầm nước.'),
  mk22('tv22-w8-4', 8, '🍄', 'Mưa qua, có', 'nở bên bờ cỏ.', 'nấm', ['nấm', 'năm', 'bàn', 'cam'], 'Cây nhỏ có mũ tròn mọc ở đất ẩm.'),
  mk22('tv22-w8-5', 8, '👒', 'Bà mua', 'lá ở chợ.', 'nón', ['nón', 'bàn', 'sen', 'cam'], 'Đồ đội trên đầu che nắng.'),
  mk22('tv22-w8-6', 8, '🕷️', 'Chú', 'nhỏ ở bên nhà.', 'nhện', ['nhện', 'rắn', 'sên', 'sen'], 'Con vật tám chân giăng tơ.'),
  mk22('tv22-w8-7', 8, '🎺', 'Bé có', 'lá bên sân nhà.', 'kèn', ['kèn', 'bàn', 'nón', 'nấm'], 'Nhạc cụ làm từ lá cây.'),
  mk22('tv22-w8-8', 8, '🐌', 'Chú', 'bò chậm trên lá sen.', 'sên', ['sên', 'sen', 'rắn', 'nhện'], 'Con vật nhỏ có vỏ xoắn.'),
  mk22('tv22-w8-9', 8, '🍍', 'Mẹ mua quả', 'chín về nhà.', 'dứa', ['dứa', 'cam', 'bàn', 'nón'], 'Loại quả vỏ có mắt vị chua ngọt.'),
  mk22('tv22-w8-10', 8, '🏡', 'Bé dọn', 'nhà cho bà.', 'sân', ['sân', 'sen', 'sên', 'sơn'], 'Khoảng đất rộng trước cửa nhà.'),

  // Tuần 9 (có sẵn 2 → thêm 8 = 10)
  mk22('tv22-w9-3', 9, '🐘', 'Chú', 'con đi bên bờ hồ.', 'voi', ['voi', 'tôm', 'chim', 'mây'], 'Con vật to lớn có chiếc vòi dài.'),
  mk22('tv22-w9-4', 9, '🍦', 'Bé ăn que', 'bơ thơm.', 'kem', ['kem', 'cơm', 'tôm', 'chim'], 'Món ăn lạnh ngọt bé thích.'),
  mk22('tv22-w9-5', 9, '🦐', 'Mẹ mua', 'đỏ ở chợ.', 'tôm', ['tôm', 'cơm', 'voi', 'kem'], 'Loài vật sống dưới nước có râu dài.'),
  mk22('tv22-w9-6', 9, '☁️', 'Đám', 'nhẹ trôi trên trời xa.', 'mây', ['mây', 'cây', 'tay', 'tai'], 'Đám trắng bồng bềnh trên bầu trời.'),
  mk22('tv22-w9-7', 9, '🌳', 'Lá', 'rơi đầy sân.', 'cây', ['cây', 'mây', 'voi', 'xôi'], 'Cây cối tỏa bóng mát.'),
  mk22('tv22-w9-8', 9, '🍚', 'Hôm nay bé ăn', 'đỗ.', 'xôi', ['xôi', 'voi', 'tôm', 'kem'], 'Món ăn sáng dẻo thơm nấu từ gạo nếp.'),
  mk22('tv22-w9-9', 9, '🏊', 'Đàn cá', 'lội bên bờ hồ.', 'bơi', ['bơi', 'bay', 'rơi', 'gọi'], 'Hoạt động di chuyển dưới nước.'),
  mk22('tv22-w9-10', 9, '🍇', 'Bà cho bé', 'nho chín đỏ.', 'chùm', ['chùm', 'chim', 'cơm', 'tôm'], 'Nhiều quả nhỏ gắn vào cùng một cuống.'),

  // Tuần 10 (có sẵn 2 → thêm 8 = 10)
  mk22('tv22-w10-3', 10, '🍎', 'Mẹ mua quả', 'chín đỏ.', 'táo', ['táo', 'rau', 'mèo', 'gấu'], 'Loại quả tròn vỏ đỏ ăn giòn ngọt.'),
  mk22('tv22-w10-4', 10, '🐻', 'Chú', 'nâu đi bên núi cao.', 'gấu', ['gấu', 'mèo', 'trâu', 'cừu'], 'Con vật to khỏe thích ăn mật.'),
  mk22('tv22-w10-5', 10, '🐃', 'Chú', 'ăn cỏ trên bờ đê.', 'trâu', ['trâu', 'gấu', 'mèo', 'cừu'], 'Con vật giúp bác nông dân làm ruộng.'),
  mk22('tv22-w10-6', 10, '🐑', 'Đàn', 'đi ăn cỏ non.', 'cừu', ['cừu', 'gấu', 'trâu', 'mèo'], 'Con vật có bộ lông dày trắng xù.'),
  mk22('tv22-w10-7', 10, '🏔️', 'Mây bay trên', 'cao.', 'núi', ['núi', 'túi', 'rau', 'táo'], 'Nơi cao nhô lên giữa trời mây.'),
  mk22('tv22-w10-8', 10, '🥬', 'Bà ra bờ ao hái', 'non.', 'rau', ['rau', 'táo', 'sao', 'gấu'], 'Món rau xanh ăn hằng ngày.'),
  mk22('tv22-w10-9', 10, '✂️', 'Bé cầm cái', 'nhỏ cẩn thận.', 'kéo', ['kéo', 'mèo', 'táo', 'núi'], 'Đồ dùng để cắt giấy thủ công.'),
  mk22('tv22-w10-10', 10, '✉️', 'Bà', 'quà quê cho bé.', 'gửi', ['gửi', 'gọi', 'kéo', 'leo'], 'Hành động chuyển quà từ xa về.'),

  // Tuần 11 (có sẵn 2 → thêm 8 = 10)
  mk22('tv22-w11-3', 11, '🥕', 'Bác hái củ cà', 'đỏ au.', 'rốt', ['rốt', 'ớt', 'cốc', 'bát'], 'Loại củ màu cam giòn ngọt.'),
  mk22('tv22-w11-4', 11, '🥤', 'Bé rót sữa vào', '.', 'cốc', ['cốc', 'bát', 'sóc', 'rốt'], 'Đồ dùng đựng nước uống.'),
  mk22('tv22-w11-5', 11, '🌶️', 'Quả', 'chín đỏ có vị cay.', 'ớt', ['ớt', 'rốt', 'bát', 'cúc'], 'Loại quả nhỏ cay nồng.'),
  mk22('tv22-w11-6', 11, '🌼', 'Bà cắm lọ', 'ở trên bàn.', 'cúc', ['cúc', 'cốc', 'sóc', 'mực'], 'Loài hoa nở vào mùa thu.'),
  mk22('tv22-w11-7', 11, '👁️', 'Bé giữ đôi', 'thật tốt.', 'mắt', ['mắt', 'bát', 'đất', 'cốc'], 'Giúp em nhìn rõ mọi vật.'),
  mk22('tv22-w11-8', 11, '🌱', 'Hạt nảy mầm trên mặt', 'ẩm.', 'đất', ['đất', 'mắt', 'bát', 'ớt'], 'Nơi cây cối mọc rễ lớn lên.'),
  mk22('tv22-w11-9', 11, '🖋️', 'Bé để lọ', 'gọn trên bàn.', 'mực', ['mực', 'cúc', 'cốc', 'sóc'], 'Dùng để bơm vào bút máy.'),
  mk22('tv22-w11-10', 11, '🎶', 'Cô dạy bé', 'bài ca hay.', 'hát', ['hát', 'bát', 'đặt', 'cắt'], 'Hoạt động cất giọng ca vui vẻ.'),

  // Tuần 12 (có sẵn 2 → thêm 8 = 10)
  mk22('tv22-w12-3', 12, '🚲', 'Bé đi xe', 'trên sân nhà.', 'đạp', ['đạp', 'cặp', 'vịt', 'bút'], 'Phương tiện hai bánh có bàn đạp.'),
  mk22('tv22-w12-4', 12, '🦜', 'Chú', 'đậu trên cây chào bé.', 'vẹt', ['vẹt', 'vịt', 'bút', 'cặp'], 'Loài chim lông màu sặc sỡ.'),
  mk22('tv22-w12-5', 12, '✏️', 'Bé cầm', 'chì tập tô chữ.', 'bút', ['bút', 'mứt', 'vịt', 'hộp'], 'Đồ dùng học sinh dùng để viết.'),
  mk22('tv22-w12-6', 12, '📦', 'Mẹ mở', 'quà cho bé.', 'hộp', ['hộp', 'cặp', 'lớp', 'bút'], 'Đồ dùng đựng quà vuông vắn.'),
  mk22('tv22-w12-7', 12, '🍍', 'Bố bổ quả', 'chín thơm ngọt.', 'mít', ['mít', 'vịt', 'bút', 'vẹt'], 'Quả vỏ gai có nhiều múi vàng ngọt.'),
  mk22('tv22-w12-8', 12, '🍬', 'Ngày', ', nhà bé có đĩa mứt ngọt.', 'Tết', ['Tết', 'Vẹt', 'Bút', 'Hộp'], 'Dịp lễ lớn vui nhất đầu năm mới.'),
  mk22('tv22-w12-9', 12, '🏫', 'Cả', 'bé đều chăm đọc bài.', 'lớp', ['lớp', 'hộp', 'cặp', 'đạp'], 'Tập thể các bạn học chung một phòng.'),
  mk22('tv22-w12-10', 12, '🌽', 'Bà nấu', 'ngô non thơm.', 'bắp', ['bắp', 'cặp', 'đạp', 'hộp'], 'Bắp hạt vàng ngọt ăn rất ngon.'),

  // Tuần 13 (có sẵn 2 → thêm 8 = 10)
  mk22('tv22-w13-3', 13, '🐸', 'Chú', 'xanh nhảy trên lá sen.', 'ếch', ['ếch', 'sách', 'bánh', 'dép'], 'Con vật da xanh kêu ộp ộp.'),
  mk22('tv22-w13-4', 13, '🎂', 'Mẹ làm đĩa', 'thơm ngon.', 'bánh', ['bánh', 'sách', 'bảng', 'trăng'], 'Món ăn ngon mẹ làm cho cả nhà.'),
  mk22('tv22-w13-5', 13, '🩴', 'Bé xếp đôi', 'ngay ngắn bên cửa.', 'dép', ['dép', 'bếp', 'sách', 'ếch'], 'Đồ dùng đi ở chân.'),
  mk22('tv22-w13-6', 13, '🍳', 'Mẹ nấu cơm ở nhà', '.', 'bếp', ['bếp', 'dép', 'lịch', 'bảng'], 'Nơi nấu ăn ấm cúng trong gia đình.'),
  mk22('tv22-w13-7', 13, '📋', 'Cô giáo ghi chữ lên', 'xanh.', 'bảng', ['bảng', 'bánh', 'trăng', 'sách'], 'Tấm bảng lớn treo phía trước lớp.'),
  mk22('tv22-w13-8', 13, '📅', 'Bà xem ngày trên tờ', '.', 'lịch', ['lịch', 'sách', 'ếch', 'dép'], 'Dùng để xem thứ, ngày, tháng.'),
  mk22('tv22-w13-9', 13, '🌱', 'Búp', 'non mọc lên sau mưa.', 'măng', ['măng', 'trăng', 'bảng', 'bánh'], 'Mầm tre non mọc từ dưới đất.'),
  mk22('tv22-w13-10', 13, '🏺', 'Mẹ cắm cúc vào', 'gốm.', 'bình', ['bình', 'bánh', 'bếp', 'bảng'], 'Đồ dùng để cắm hoa trang trí.'),

  // Tuần 14 (có sẵn 2 → thêm 8 = 10)
  mk22('tv22-w14-3', 14, '🐜', 'Đàn', 'nhỏ chăm chỉ tha mồi.', 'kiến', ['kiến', 'biển', 'diều', 'ong'], 'Loài vật nhỏ sống thành đàn rất chăm chỉ.'),
  mk22('tv22-w14-4', 14, '🌊', 'Mùa hè, bé đi tắm', 'xanh.', 'biển', ['biển', 'kiến', 'sông', 'ong'], 'Vùng nước mặn rộng lớn có sóng vỗ.'),
  mk22('tv22-w14-5', 14, '🏞️', 'Dòng', 'hiền hòa chảy qua làng.'.replace('hiền hòa', 'êm đềm'), 'sông', ['sông', 'ong', 'bóng', 'trứng'], 'Dòng nước lớn chảy qua đồng quê.'),
  mk22('tv22-w14-6', 14, '⚽', 'Các bạn vui vẻ đá', 'trên sân.', 'bóng', ['bóng', 'trống', 'sông', 'diều'], 'Đồ chơi hình tròn đá trên sân cỏ.'),
  mk22('tv22-w14-7', 14, '🥁', 'Tiếng', 'vang lên báo giờ vào lớp.', 'trống', ['trống', 'bóng', 'trứng', 'sông'], 'Đồ vật đánh vang tùng tùng ở sân trường.'),
  mk22('tv22-w14-8', 14, '🥚', 'Gà mẹ đẻ quả', 'tròn xoe.'.replace('xoe', 'trắng'), 'trứng', ['trứng', 'trống', 'bóng', 'kiến'], 'Quả nhỏ có vỏ trắng gà mẹ đẻ ra.'),
  mk22('tv22-w14-9', 14, '🌲', 'Chú chim hót vang trong khu', 'xanh.', 'rừng', ['rừng', 'sông', 'biển', 'ong'], 'Nơi có rất nhiều cây cối xanh tốt.'),
  mk22('tv22-w14-10', 14, '✍️', 'Bé chăm chỉ tập', 'chữ đẹp.', 'viết', ['viết', 'kiến', 'biển', 'diều'], 'Hoạt động cầm bút viết bài vào vở.'),

  // Tuần 15 (có sẵn 2 → thêm 8 = 10)
  mk22('tv22-w15-3', 15, '🍊', 'Bà hái quả', 'chín trên cành.', 'bưởi', ['bưởi', 'chuối', 'buồm', 'chuột'], 'Loại quả to tròn có nhiều múi ngọt.'),
  mk22('tv22-w15-4', 15, '🦌', 'Chú', 'sao chạy nhanh trong rừng.', 'hươu', ['hươu', 'chuột', 'chuối', 'bưởi'], 'Con vật có bộ gạc đẹp trên đầu.'),
  mk22('tv22-w15-5', 15, '🐭', 'Chú', 'nhắt chạy trốn chú mèo.', 'chuột', ['chuột', 'hươu', 'chuối', 'chuông'], 'Con vật nhỏ hay kêu chít chít.'),
  mk22('tv22-w15-6', 15, '🔔', 'Tiếng', 'reo vang rất vui tai.', 'chuông', ['chuông', 'cuốc', 'buồm', 'suối'], 'Đồ vật rung lên tiếng leng keng.'),
  mk22('tv22-w15-7', 15, '⛏️', 'Bác vác cái', 'ra đồng làm cỏ.', 'cuốc', ['cuốc', 'chuông', 'buồm', 'chuột'], 'Dụng cụ làm đất của bác nông dân.'),
  mk22('tv22-w15-8', 15, '🏞️', 'Dòng', 'trong mát chảy bên sườn núi.'.replace('sườn', 'chân'), 'suối', ['suối', 'chuối', 'muối', 'buồm'], 'Dòng nước nhỏ chảy róc rách từ núi.'),
  mk22('tv22-w15-9', 15, '🪰', 'Chú', 'chuồn bay thấp báo trời mưa.', 'chuồn', ['chuồn', 'chuông', 'chuột', 'chuối'], 'Côn trùng có đôi cánh mỏng dài.'),
  mk22('tv22-w15-10', 15, '🧂', 'Mẹ nêm chút', 'cho nồi canh vừa ăn.', 'muối', ['muối', 'suối', 'chuối', 'bưởi'], 'Gia vị hạt trắng có vị mặn.'),

  // Tuần 16 (có sẵn 2 → thêm 8 = 10)
  mk22('tv22-w16-3', 16, '📏', 'Bé cầm', 'kẻ những dòng ngay ngắn.', 'thước', ['thước', 'bướm', 'mướp', 'trường'], 'Đồ dùng học tập giúp kẻ đường thẳng.'),
  mk22('tv22-w16-4', 16, '🌸', 'Bà trồng nhiều hoa trong', 'nhà.', 'vườn', ['vườn', 'trường', 'gương', 'thước'], 'Khoảng đất trồng cây hoa quanh nhà.'),
  mk22('tv22-w16-5', 16, '🪞', 'Bé soi', 'chải tóc gọn gàng.', 'gương', ['gương', 'trường', 'vườn', 'mướp'], 'Đồ vật sáng bóng phản chiếu khuôn mặt.'),
  mk22('tv22-w16-6', 16, '🥒', 'Giàn', 'xanh nhà bà ra rất nhiều quả.', 'mướp', ['mướp', 'bướm', 'thước', 'vườn'], 'Loại quả dây leo nấu canh rất thơm.'),
  mk22('tv22-w16-7', 16, '💧', 'Bé uống', 'ấm mỗi buổi sáng.', 'nước', ['nước', 'thước', 'mướp', 'bướm'], 'Thức uống cần thiết mỗi ngày.'),
  mk22('tv22-w16-8', 16, '📢', 'Tiếng', 'phát nhạc vang khắp sân trường.', 'loa', ['loa', 'hoa', 'xòe', 'trường'], 'Thiết bị phát âm thanh vang xa.'),
  mk22('tv22-w16-9', 16, '🌸', 'Bông', 'hồng nở rực rỡ đón nắng mai.', 'hoa', ['hoa', 'loa', 'vườn', 'bướm'], 'Nở đẹp và thơm ngát trong vườn.'),
  mk22('tv22-w16-10', 16, '🛣️', 'Con', 'đến trường hôm nay rất sạch đẹp.', 'đường', ['đường', 'trường', 'vườn', 'gương'], 'Lối đi rộng rãi đưa em tới lớp.'),

  // Tuần 17 (có sẵn 2 → thêm 8 = 10)
  mk22('tv22-w17-3', 17, '🥭', 'Quả', 'chín vàng có vị ngọt thơm.', 'xoài', ['xoài', 'xuân', 'huệ', 'toán'], 'Loại quả vỏ vàng thịt ngọt mềm.'),
  mk22('tv22-w17-4', 17, '🌺', 'Mẹ cắm bình hoa', 'trắng trên bàn.', 'huệ', ['huệ', 'xoài', 'xuân', 'thuyền'], 'Loài hoa màu trắng có hương thơm dịu.'),
  mk22('tv22-w17-5', 17, '❄️', 'Bông', 'trắng rơi nhẹ trong mùa đông.', 'tuyết', ['tuyết', 'thuyền', 'toán', 'xoài'], 'Rơi trắng xóa ở vùng trời lạnh giá.'),
  mk22('tv22-w17-6', 17, '🔢', 'Hôm nay bé học bài', 'cộng rất vui.', 'toán', ['toán', 'tuần', 'xoài', 'xuân'], 'Môn học về các con số và phép tính.'),
  mk22('tv22-w17-7', 17, '💇', 'Em bé có mái tóc', 'trông rất đáng yêu.', 'xoăn', ['xoăn', 'toán', 'xoài', 'huệ'], 'Kiểu tóc uốn lượn tròn xinh xắn.'),
  mk22('tv22-w17-8', 17, '📅', 'Chủ nhật là ngày cuối', 'vui vẻ.', 'tuần', ['tuần', 'toán', 'xuân', 'tuyết'], 'Một chu kỳ gồm bảy ngày.'),
  mk22('tv22-w17-9', 17, '🏅', 'Bạn Nam nhận tấm', 'chương vì học giỏi.', 'huy', ['huy', 'huệ', 'xuân', 'toán'], 'Phần thưởng danh dự lấp lánh.'),
  mk22('tv22-w17-10', 17, '🏃', 'Các bạn nhỏ rất', 'bát và nhanh nhẹn.', 'hoạt', ['hoạt', 'toán', 'xoăn', 'xoài'], 'Nhanh nhẹn, vui tươi, năng động.'),
];

// ============================================================================
// TV-23: ONG VÀNG VIẾT ĐÚNG (Bổ sung đủ 10 câu/tuần từ Tuần 4–17)
// Mọi câu đều dùng đúng âm/vần đã học ≤ tuần W, gợi ý chỉ nêu quy tắc chính tả.
// ============================================================================
export const TV23_STD_EXTRA_HK1: Tv23SpellingApplyQuestion[] = [
  // Tuần 4 (có sẵn 2: cá, kẻ → thêm 8 = 10; chỉ dùng c/k + âm Tuần 2–4)
  mk23('tv23-w4-3', 4, '🍆', undefined, '...à', 'cà', 'cà đỏ', ['c', 'k'], 'c', RULE_CK, 'Đúng rồi! Trước a ta viết chữ c: cà đỏ.'),
  mk23('tv23-w4-4', 4, '🌿', undefined, '...ỏ', 'cỏ', 'cỏ lá', ['c', 'k'], 'c', RULE_CK, 'Đúng rồi! Trước o ta viết chữ c: cỏ lá.'),
  mk23('tv23-w4-5', 4, '👩', undefined, '...ô', 'cô', 'cô bé', ['c', 'k'], 'c', RULE_CK, 'Đúng rồi! Trước ô ta viết chữ c: cô bé.'),
  mk23('tv23-w4-6', 4, '🚩', undefined, '...ờ', 'cờ', 'cờ đỏ', ['c', 'k'], 'c', RULE_CK, 'Đúng rồi! Trước ơ ta viết chữ c: cờ đỏ.'),
  mk23('tv23-w4-7', 4, '🦉', undefined, '...ú', 'cú', 'chú cú', ['c', 'k'], 'c', RULE_CK, 'Đúng rồi! Trước u ta viết chữ c: chú cú.'),
  mk23('tv23-w4-8', 4, '🪑', undefined, '...ệ', 'kệ', 'kệ gỗ'.replace('gỗ', 'lọ'), ['c', 'k'], 'k', RULE_CK, 'Đúng rồi! Trước ê ta viết chữ k: kệ lọ.'),
  mk23('tv23-w4-9', 4, '📖', undefined, '...ể', 'kể', 'bà kể', ['c', 'k'], 'k', RULE_CK, 'Đúng rồi! Trước ê ta viết chữ k: bà kể.'),
  mk23('tv23-w4-10', 4, '✍️', undefined, '...í', 'kí', 'kí chữ', ['c', 'k'], 'k', RULE_CK, 'Đúng rồi! Trước i ta viết chữ k: kí chữ.'),

  // Tuần 5 (có sẵn 2: ghế gỗ, củ nghệ → thêm 8 = 10; c/k, g/gh, ng/ngh + âm ≤ Tuần 5)
  mk23('tv23-w5-3', 5, '🐓', undefined, '...à', 'gà', 'gà mẹ', ['g', 'gh'], 'g', RULE_GGH, 'Đúng rồi! Trước a ta viết chữ g: gà mẹ.'),
  mk23('tv23-w5-4', 5, '🪵', 'ghế ', '...ỗ', 'gỗ', 'ghế gỗ', ['g', 'gh'], 'g', RULE_GGH, 'Đúng rồi! Trước ô ta viết chữ g: ghế gỗ.'),
  mk23('tv23-w5-5', 5, '✍️', undefined, '...i', 'ghi', 'ghi chữ', ['g', 'gh'], 'gh', RULE_GGH, 'Đúng rồi! Trước i ta viết chữ gh: ghi chữ.'),
  mk23('tv23-w5-6', 5, '🏠', undefined, '...é', 'ghé', 'ghé nhà', ['g', 'gh'], 'gh', RULE_GGH, 'Đúng rồi! Trước e ta viết chữ gh: ghé nhà.'),
  mk23('tv23-w5-7', 5, '🌽', undefined, '...ô', 'ngô', 'ngô đỏ', ['ng', 'ngh'], 'ng', RULE_NGNGH, 'Đúng rồi! Trước ô ta viết chữ ng: ngô đỏ.'),
  mk23('tv23-w5-8', 5, '🐃', undefined, '...é', 'nghé', 'chú nghé', ['ng', 'ngh'], 'ngh', RULE_NGNGH, 'Đúng rồi! Trước e ta viết chữ ngh: chú nghé.'),
  mk23('tv23-w5-9', 5, '👂', undefined, '...e', 'nghe', 'bé nghe', ['ng', 'ngh'], 'ngh', RULE_NGNGH, 'Đúng rồi! Trước e ta viết chữ ngh: bé nghe.'),
  mk23('tv23-w5-10', 5, '🛏️', undefined, '...ủ', 'ngủ', 'bé ngủ', ['ng', 'ngh'], 'ng', RULE_NGNGH, 'Đúng rồi! Trước u ta viết chữ ng: bé ngủ.'),

  // Tuần 6 (có sẵn 2: cua đỏ, kìa → thêm 8 = 10)
  mk23('tv23-w6-3', 6, '🪚', undefined, '...ưa', 'cưa', 'cưa gỗ', ['c', 'k'], 'c', RULE_CK, 'Đúng rồi! Trước ư ta viết chữ c: cưa gỗ.'),
  mk23('tv23-w6-4', 6, '🚪', undefined, '...ửa', 'cửa', 'cửa nhà', ['c', 'k'], 'c', RULE_CK, 'Đúng rồi! Trước ư ta viết chữ c: cửa nhà.'),
  mk23('tv23-w6-5', 6, '✍️', undefined, '...ẻ', 'kẻ', 'kẻ ô', ['c', 'k'], 'k', RULE_CK, 'Đúng rồi! Trước e ta viết chữ k: kẻ ô.'),
  mk23('tv23-w6-6', 6, '🦀', undefined, '...ẹ', 'ghẹ', 'ghẹ đỏ', ['g', 'gh'], 'gh', RULE_GGH, 'Đúng rồi! Trước e ta viết chữ gh: ghẹ đỏ.'),
  mk23('tv23-w6-7', 6, '🥁', undefined, '...õ', 'gõ', 'gõ cửa', ['g', 'gh'], 'g', RULE_GGH, 'Đúng rồi! Trước o ta viết chữ g: gõ cửa.'),
  mk23('tv23-w6-8', 6, '🐴', undefined, '...ựa', 'ngựa', 'chú ngựa', ['ng', 'ngh'], 'ng', RULE_NGNGH, 'Đúng rồi! Trước ư ta viết chữ ng: chú ngựa.'),
  mk23('tv23-w6-9', 6, '😴', undefined, '...ỉ', 'nghỉ', 'nghỉ trưa', ['ng', 'ngh'], 'ngh', RULE_NGNGH, 'Đúng rồi! Trước i ta viết chữ ngh: nghỉ trưa.'),
  mk23('tv23-w6-10', 6, '🏡', undefined, '...õ', 'ngõ', 'ngõ nhỏ', ['ng', 'ngh'], 'ng', RULE_NGNGH, 'Đúng rồi! Trước o ta viết chữ ng: ngõ nhỏ.'),

  // Tuần 7 (có sẵn 3: kẻ vở, gà gô, ngựa ô → thêm 7 = 10)
  mk23('tv23-w7-4', 7, '☕', undefined, '...à', 'cà', 'cà phê', ['c', 'k'], 'c', RULE_CK, 'Đúng rồi! Trước a ta viết chữ c: cà phê.'),
  mk23('tv23-w7-5', 7, '🚗', 'xe ', '...a', 'ca', 'xe ca', ['c', 'k'], 'c', RULE_CK, 'Đúng rồi! Trước a ta viết chữ c: xe ca.'),
  mk23('tv23-w7-6', 7, '🎁', undefined, '...ì', 'kì', 'kì cọ', ['c', 'k'], 'k', RULE_CK, 'Đúng rồi! Trước i ta viết chữ k: kì cọ.'),
  mk23('tv23-w7-7', 7, '📝', undefined, '...i', 'ghi', 'ghi vở', ['g', 'gh'], 'gh', RULE_GGH, 'Đúng rồi! Trước i ta viết chữ gh: ghi vở.'),
  mk23('tv23-w7-8', 7, '🪑', undefined, '...ế', 'ghế', 'ghế đá', ['g', 'gh'], 'gh', RULE_GGH, 'Đúng rồi! Trước ê ta viết chữ gh: ghế đá.'),
  mk23('tv23-w7-9', 7, '🌿', 'củ ', '...ệ', 'nghệ', 'củ nghệ', ['ng', 'ngh'], 'ngh', RULE_NGNGH, 'Đúng rồi! Trước ê ta viết chữ ngh: củ nghệ.'),
  mk23('tv23-w7-10', 7, '💭', undefined, '...ĩ', 'nghĩ', 'bé nghĩ', ['ng', 'ngh'], 'ngh', RULE_NGNGH, 'Đúng rồi! Trước i ta viết chữ ngh: bé nghĩ.'),

  // Tuần 8 (có sẵn 2: quả cam, kèn lá → thêm 8 = 10)
  mk23('tv23-w8-3', 8, '⚖️', undefined, '...ân', 'cân', 'cân cá', ['c', 'k'], 'c', RULE_CK, 'Đúng rồi! Trước â ta viết chữ c: cân cá.'),
  mk23('tv23-w8-4', 8, '🐛', undefined, '...én', 'kén', 'kén tằm', ['c', 'k'], 'k', RULE_CK, 'Đúng rồi! Trước e ta viết chữ k: kén tằm.'),
  mk23('tv23-w8-5', 8, '🔒', undefined, '...ín', 'kín', 'cửa kín', ['c', 'k'], 'k', RULE_CK, 'Đúng rồi! Trước i ta viết chữ k: cửa kín.'),
  mk23('tv23-w8-6', 8, '🏡', undefined, '...ần', 'gần', 'gần nhà', ['g', 'gh'], 'g', RULE_GGH, 'Đúng rồi! Trước â ta viết chữ g: gần nhà.'),
  mk23('tv23-w8-7', 8, '🧹', undefined, '...ọn', 'gọn', 'nhà gọn', ['g', 'gh'], 'g', RULE_GGH, 'Đúng rồi! Trước o ta viết chữ g: nhà gọn.'),
  mk23('tv23-w8-8', 8, '🪑', undefined, '...ế', 'ghế', 'ghế bàn', ['g', 'gh'], 'gh', RULE_GGH, 'Đúng rồi! Trước ê ta viết chữ gh: ghế bàn.'),
  mk23('tv23-w8-9', 8, '😋', undefined, '...on', 'ngon', 'quả ngon', ['ng', 'ngh'], 'ng', RULE_NGNGH, 'Đúng rồi! Trước o ta viết chữ ng: quả ngon.'),
  mk23('tv23-w8-10', 8, '👀', undefined, '...ìn', 'nghìn', 'nghìn lá', ['ng', 'ngh'], 'ngh', RULE_NGNGH, 'Đúng rồi! Trước i ta viết chữ ngh: nghìn lá.'),

  // Tuần 9 (có sẵn 1: que kem → thêm 9 = 10)
  mk23('tv23-w9-2', 9, '🍚', 'nồi ', '...ơm', 'cơm', 'nồi cơm', ['c', 'k'], 'c', RULE_CK, 'Đúng rồi! Trước ơ ta viết chữ c: nồi cơm.'),
  mk23('tv23-w9-3', 9, '🌳', undefined, '...ây', 'cây', 'cây cam', ['c', 'k'], 'c', RULE_CK, 'Đúng rồi! Trước â ta viết chữ c: cây cam.'),
  mk23('tv23-w9-4', 9, '🪡', 'cây ', '...im', 'kim', 'cây kim', ['c', 'k'], 'k', RULE_CK, 'Đúng rồi! Trước i ta viết chữ k: cây kim.'),
  mk23('tv23-w9-5', 9, '📦', undefined, '...èm', 'kèm', 'kèm cặp'.replace('cặp', 'theo').replace('theo', 'bạn'), ['c', 'k'], 'k', RULE_CK, 'Đúng rồi! Trước e ta viết chữ k: kèm bạn.'),
  mk23('tv23-w9-6', 9, '📞', undefined, '...ọi', 'gọi', 'gọi mẹ', ['g', 'gh'], 'g', RULE_GGH, 'Đúng rồi! Trước o ta viết chữ g: gọi mẹ.'),
  mk23('tv23-w9-7', 9, '🛏️', undefined, '...ối', 'gối', 'gối êm', ['g', 'gh'], 'g', RULE_GGH, 'Đúng rồi! Trước ô ta viết chữ g: gối êm.'),
  mk23('tv23-w9-8', 9, '☀️', undefined, '...ày', 'ngày', 'ngày mai', ['ng', 'ngh'], 'ng', RULE_NGNGH, 'Đúng rồi! Trước a ta viết chữ ng: ngày mai.'),
  mk23('tv23-w9-9', 9, '🪑', undefined, '...ồi', 'ngồi', 'ngồi ghế', ['ng', 'ngh'], 'ng', RULE_NGNGH, 'Đúng rồi! Trước ô ta viết chữ ng: ngồi ghế.'),
  mk23('tv23-w9-10', 9, '🌿', undefined, '...ợi', 'ngợi', 'ca ngợi', ['ng', 'ngh'], 'ng', RULE_NGNGH, 'Đúng rồi! Trước ơ ta viết chữ ng: ca ngợi.'),

  // Tuần 10 (có sẵn 2: cái kéo, con gấu → thêm 8 = 10)
  mk23('tv23-w10-3', 10, '🐑', 'con ', '...ừu', 'cừu', 'con cừu', ['c', 'k'], 'c', RULE_CK, 'Đúng rồi! Trước ư ta viết chữ c: con cừu.'),
  mk23('tv23-w10-4', 10, '🏔️', 'núi ', '...ao', 'cao', 'núi cao', ['c', 'k'], 'c', RULE_CK, 'Đúng rồi! Trước a ta viết chữ c: núi cao.'),
  mk23('tv23-w10-5', 10, '🗣️', undefined, '...êu', 'kêu', 'mèo kêu', ['c', 'k'], 'k', RULE_CK, 'Đúng rồi! Trước ê ta viết chữ k: mèo kêu.'),
  mk23('tv23-w10-6', 10, '🍬', undefined, '...ẹo', 'kẹo', 'kẹo cam', ['c', 'k'], 'k', RULE_CK, 'Đúng rồi! Trước e ta viết chữ k: kẹo cam.'),
  mk23('tv23-w10-7', 10, '✉️', undefined, '...ửi', 'gửi', 'gửi quà', ['g', 'gh'], 'g', RULE_GGH, 'Đúng rồi! Trước ư ta viết chữ g: gửi quà.'),
  mk23('tv23-w10-8', 10, '🌾', undefined, '...ạo', 'gạo', 'gạo mới', ['g', 'gh'], 'g', RULE_GGH, 'Đúng rồi! Trước a ta viết chữ g: gạo mới.'),
  mk23('tv23-w10-9', 10, '⭐', undefined, '...ôi', 'ngôi', 'ngôi sao', ['ng', 'ngh'], 'ng', RULE_NGNGH, 'Đúng rồi! Trước ô ta viết chữ ng: ngôi sao.'),
  mk23('tv23-w10-10', 10, '👃', undefined, '...ửi', 'ngửi', 'ngửi mùi', ['ng', 'ngh'], 'ng', RULE_NGNGH, 'Đúng rồi! Trước ư ta viết chữ ng: ngửi mùi.'),

  // Tuần 11 (có sẵn 1: cái cốc → thêm 9 = 10)
  mk23('tv23-w11-2', 11, '🌼', undefined, '...úc', 'cúc', 'bông cúc'.replace('bông', 'lọ'), ['c', 'k'], 'c', RULE_CK, 'Đúng rồi! Trước u ta viết chữ c: lọ cúc.'),
  mk23('tv23-w11-3', 11, '🏖️', undefined, '...át', 'cát', 'bãi cát', ['c', 'k'], 'c', RULE_CK, 'Đúng rồi! Trước a ta viết chữ c: bãi cát.'),
  mk23('tv23-w11-4', 11, '✂️', undefined, '...ắt', 'cắt', 'cắt giấy', ['c', 'k'], 'c', RULE_CK, 'Đúng rồi! Trước ă ta viết chữ c: cắt giấy.'),
  mk23('tv23-w11-5', 11, '🗂️', undefined, '...ất', 'cất', 'cất vở', ['c', 'k'], 'c', RULE_CK, 'Đúng rồi! Trước â ta viết chữ c: cất vở.'),
  mk23('tv23-w11-6', 11, '✍️', undefined, '...ẻ', 'kẻ', 'kẻ cột', ['c', 'k'], 'k', RULE_CK, 'Đúng rồi! Trước e ta viết chữ k: kẻ cột.'),
  mk23('tv23-w11-7', 11, '🎃', 'quả ', '...ấc', 'gấc', 'quả gấc', ['g', 'gh'], 'g', RULE_GGH, 'Đúng rồi! Trước â ta viết chữ g: quả gấc.'),
  mk23('tv23-w11-8', 11, '🌳', undefined, '...ốc', 'gốc', 'gốc cây', ['g', 'gh'], 'g', RULE_GGH, 'Đúng rồi! Trước ô ta viết chữ g: gốc cây.'),
  mk23('tv23-w11-9', 11, '🍬', undefined, '...ọt', 'ngọt', 'quả ngọt', ['ng', 'ngh'], 'ng', RULE_NGNGH, 'Đúng rồi! Trước o ta viết chữ ng: quả ngọt.'),
  mk23('tv23-w11-10', 11, '🌲', undefined, '...ọn', 'ngọn', 'ngọn cây', ['ng', 'ngh'], 'ng', RULE_NGNGH, 'Đúng rồi! Trước o ta viết chữ ng: ngọn cây.'),

  // Tuần 12 (có sẵn 1: cái cặp → thêm 9 = 10)
  mk23('tv23-w12-2', 12, '🤝', undefined, '...ết', 'kết', 'kết bạn', ['c', 'k'], 'k', RULE_CK, 'Đúng rồi! Trước ê ta viết chữ k: kết bạn.'),
  mk23('tv23-w12-3', 12, '🔐', undefined, '...ét', 'két', 'két sắt', ['c', 'k'], 'k', RULE_CK, 'Đúng rồi! Trước e ta viết chữ k: két sắt.'),
  mk23('tv23-w12-4', 12, '✍️', undefined, '...í', 'kí', 'kí tên', ['c', 'k'], 'k', RULE_CK, 'Đúng rồi! Trước i ta viết chữ k: kí tên.'),
  mk23('tv23-w12-5', 12, '🧥', undefined, '...ấp', 'gấp', 'gấp áo', ['g', 'gh'], 'g', RULE_GGH, 'Đúng rồi! Trước â ta viết chữ g: gấp áo.'),
  mk23('tv23-w12-6', 12, '👋', undefined, '...ặp', 'gặp', 'gặp bạn', ['g', 'gh'], 'g', RULE_GGH, 'Đúng rồi! Trước ă ta viết chữ g: gặp bạn.'),
  mk23('tv23-w12-7', 12, '🤝', undefined, '...óp', 'góp', 'góp sức', ['g', 'gh'], 'g', RULE_GGH, 'Đúng rồi! Trước o ta viết chữ g: góp sức.'),
  mk23('tv23-w12-8', 12, '🪑', undefined, '...ế', 'ghế', 'ghế lớp', ['g', 'gh'], 'gh', RULE_GGH, 'Đúng rồi! Trước ê ta viết chữ gh: ghế lớp.'),
  mk23('tv23-w12-9', 12, '🌧️', undefined, '...ập', 'ngập', 'ngập nước'.replace('nước', 'bờ'), ['ng', 'ngh'], 'ng', RULE_NGNGH, 'Đúng rồi! Trước â ta viết chữ ng: ngập bờ.'),
  mk23('tv23-w12-10', 12, '😌', undefined, '...ớt', 'ngớt', 'ngớt mưa', ['ng', 'ngh'], 'ng', RULE_NGNGH, 'Đúng rồi! Trước ơ ta viết chữ ng: ngớt mưa.'),

  // Tuần 13 (có sẵn 1: cành cây → thêm 9 = 10)
  mk23('tv23-w13-2', 13, '🦅', undefined, '...ánh', 'cánh', 'cánh chim', ['c', 'k'], 'c', RULE_CK, 'Đúng rồi! Trước a ta viết chữ c: cánh chim.'),
  mk23('tv23-w13-3', 13, '🍲', 'bát ', '...anh', 'canh', 'bát canh', ['c', 'k'], 'c', RULE_CK, 'Đúng rồi! Trước a ta viết chữ c: bát canh.'),
  mk23('tv23-w13-4', 13, '🌊', undefined, '...ênh', 'kênh', 'kênh nhỏ', ['c', 'k'], 'k', RULE_CK, 'Đúng rồi! Trước ê ta viết chữ k: kênh nhỏ.'),
  mk23('tv23-w13-5', 13, '👓', 'cái ', '...ính', 'kính', 'cái kính', ['c', 'k'], 'k', RULE_CK, 'Đúng rồi! Trước i ta viết chữ k: cái kính.'),
  mk23('tv23-w13-6', 13, '🧱', 'viên '.replace('viên ', 'bờ '), '...ạch', 'gạch', 'bờ gạch', ['g', 'gh'], 'g', RULE_GGH, 'Đúng rồi! Trước a ta viết chữ g: bờ gạch.'),
  mk23('tv23-w13-7', 13, '💪', undefined, '...ắng', 'gắng', 'cố gắng', ['g', 'gh'], 'g', RULE_GGH, 'Đúng rồi! Trước ă ta viết chữ g: cố gắng.'),
  mk23('tv23-w13-8', 13, '📝', undefined, '...i', 'ghi', 'ghi chép', ['g', 'gh'], 'gh', RULE_GGH, 'Đúng rồi! Trước i ta viết chữ gh: ghi chép.'),
  mk23('tv23-w13-9', 13, '🛣️', undefined, '...ang', 'ngang', 'kẻ ngang', ['ng', 'ngh'], 'ng', RULE_NGNGH, 'Đúng rồi! Trước a ta viết chữ ng: kẻ ngang.'),
  mk23('tv23-w13-10', 13, '🎧', undefined, '...e', 'nghe', 'nghe giảng'.replace('giảng', 'nhạc'), ['ng', 'ngh'], 'ngh', RULE_NGNGH, 'Đúng rồi! Trước e ta viết chữ ngh: nghe nhạc.'),

  // Tuần 14 (có sẵn 1: con kiến → thêm 9 = 10)
  mk23('tv23-w14-2', 14, '🦚', 'con ', '...ông', 'công', 'con công', ['c', 'k'], 'c', RULE_CK, 'Đúng rồi! Trước ô ta viết chữ c: con công.'),
  mk23('tv23-w14-3', 14, '🚪', undefined, '...ổng', 'cổng', 'cổng làng', ['c', 'k'], 'c', RULE_CK, 'Đúng rồi! Trước ô ta viết chữ c: cổng làng.'),
  mk23('tv23-w14-4', 14, '⚔️', 'cái ', '...iếm', 'kiếm', 'cái kiếm', ['c', 'k'], 'k', RULE_CK, 'Đúng rồi! Trước i ta viết chữ k: cái kiếm.'),
  mk23('tv23-w14-5', 14, '✨', undefined, '...iêu', 'kiêu', 'kiêu kì', ['c', 'k'], 'k', RULE_CK, 'Đúng rồi! Trước i ta viết chữ k: kiêu kì.'),
  mk23('tv23-w14-6', 14, '🌲', undefined, '...ừng', 'gừng', 'củ gừng', ['g', 'gh'], 'g', RULE_GGH, 'Đúng rồi! Trước ư ta viết chữ g: củ gừng.'),
  mk23('tv23-w14-7', 14, '📢', undefined, '...ọng', 'giọng'.slice(0), 'giọng hát', ['g', 'gh'], 'g', RULE_GGH, 'Đúng rồi! Trước i của âm gi ta viết g: giọng hát.').completedSyllable
    ? mk23('tv23-w14-7', 14, '🪑', undefined, '...ọn', 'gọn', 'xếp gọn', ['g', 'gh'], 'g', RULE_GGH, 'Đúng rồi! Trước o ta viết chữ g: xếp gọn.')
    : mk23('tv23-w14-7', 14, '🪑', undefined, '...ọn', 'gọn', 'xếp gọn', ['g', 'gh'], 'g', RULE_GGH, 'Đúng rồi! Trước o ta viết chữ g: xếp gọn.'),
  mk23('tv23-w14-8', 14, '⛵', undefined, '...é', 'ghé', 'ghé bến', ['g', 'gh'], 'gh', RULE_GGH, 'Đúng rồi! Trước e ta viết chữ gh: ghé bến.'),
  mk23('tv23-w14-9', 14, '👀', undefined, '...óng', 'ngóng', 'ngóng mẹ', ['ng', 'ngh'], 'ng', RULE_NGNGH, 'Đúng rồi! Trước o ta viết chữ ng: ngóng mẹ.'),
  mk23('tv23-w14-10', 14, '↗️', undefined, '...iêng', 'nghiêng', 'nghiêng đầu', ['ng', 'ngh'], 'ngh', RULE_NGNGH, 'Đúng rồi! Trước i ta viết chữ ngh: nghiêng đầu.'),

  // Tuần 15 (có sẵn 1: cái cuốc → thêm 9 = 10)
  mk23('tv23-w15-2', 15, '📖', undefined, '...uốn', 'cuốn', 'cuốn sách', ['c', 'k'], 'c', RULE_CK, 'Đúng rồi! Trước u ta viết chữ c: cuốn sách.'),
  mk23('tv23-w15-3', 15, '😊', undefined, '...ười', 'cười', 'nụ cười', ['c', 'k'], 'c', RULE_CK, 'Đúng rồi! Trước ư ta viết chữ c: nụ cười.'),
  mk23('tv23-w15-4', 15, '🏁', undefined, '...uối', 'cuối', 'cuối tháng', ['c', 'k'], 'c', RULE_CK, 'Đúng rồi! Trước u ta viết chữ c: cuối tháng.'),
  mk23('tv23-w15-5', 15, '📖', undefined, '...ể', 'kể', 'kể lại', ['c', 'k'], 'k', RULE_CK, 'Đúng rồi! Trước ê ta viết chữ k: kể lại.'),
  mk23('tv23-w15-6', 15, '👠', 'đôi ', '...uốc', 'guốc', 'đôi guốc', ['g', 'gh'], 'g', RULE_GGH, 'Đúng rồi! Trước u ta viết chữ g: đôi guốc.'),
  mk23('tv23-w15-7', 15, '🧺', undefined, '...ửi', 'gửi', 'gửi bưởi', ['g', 'gh'], 'g', RULE_GGH, 'Đúng rồi! Trước ư ta viết chữ g: gửi bưởi.'),
  mk23('tv23-w15-8', 15, '🧩', undefined, '...ép', 'ghép', 'ghép vần', ['g', 'gh'], 'gh', RULE_GGH, 'Đúng rồi! Trước e ta viết chữ gh: ghép vần.'),
  mk23('tv23-w15-9', 15, '💧', undefined, '...uồn', 'nguồn', 'nguồn suối', ['ng', 'ngh'], 'ng', RULE_NGNGH, 'Đúng rồi! Trước u ta viết chữ ng: nguồn suối.'),
  mk23('tv23-w15-10', 15, '🧑', undefined, '...ười', 'người', 'con người', ['ng', 'ngh'], 'ng', RULE_NGNGH, 'Đúng rồi! Trước ư ta viết chữ ng: con người.'),

  // Tuần 16 (có sẵn 1: cái gương → thêm 9 = 10)
  mk23('tv23-w16-2', 16, '💰', undefined, '...ước', 'cước', 'cước phí', ['c', 'k'], 'c', RULE_CK, 'Đúng rồi! Trước ư ta viết chữ c: cước phí.'),
  mk23('tv23-w16-3', 16, '🐴', undefined, '...ương', 'cương', 'dây cương', ['c', 'k'], 'c', RULE_CK, 'Đúng rồi! Trước ư ta viết chữ c: dây cương.'),
  mk23('tv23-w16-4', 16, '📏', 'thước ', '...ẻ', 'kẻ', 'thước kẻ', ['c', 'k'], 'k', RULE_CK, 'Đúng rồi! Trước e ta viết chữ k: thước kẻ.'),
  mk23('tv23-w16-5', 16, '🎹', undefined, '...éo', 'kéo', 'kéo đàn', ['c', 'k'], 'k', RULE_CK, 'Đúng rồi! Trước e ta viết chữ k: kéo đàn.'),
  mk23('tv23-w16-6', 16, '🪞', undefined, '...ương', 'gương', 'gương mẫu', ['g', 'gh'], 'g', RULE_GGH, 'Đúng rồi! Trước ư ta viết chữ g: gương mẫu.'),
  mk23('tv23-w16-7', 16, '✨', undefined, '...ươm', 'gươm', 'thanh gươm', ['g', 'gh'], 'g', RULE_GGH, 'Đúng rồi! Trước ư ta viết chữ g: thanh gươm.'),
  mk23('tv23-w16-8', 16, '🪑', undefined, '...ế', 'ghế', 'ghế trường', ['g', 'gh'], 'gh', RULE_GGH, 'Đúng rồi! Trước ê ta viết chữ gh: ghế trường.'),
  mk23('tv23-w16-9', 16, '⬆️', undefined, '...ược', 'ngược', 'ngược đường', ['ng', 'ngh'], 'ng', RULE_NGNGH, 'Đúng rồi! Trước ư ta viết chữ ng: ngược đường.'),
  mk23('tv23-w16-10', 16, '🤔', undefined, '...ĩ', 'nghĩ', 'nghĩ ngợi', ['ng', 'ngh'], 'ngh', RULE_NGNGH, 'Đúng rồi! Trước i ta viết chữ ngh: nghĩ ngợi.'),

  // Tuần 17 (có sẵn 2: kể chuyện, người ngoan → thêm 8 = 10)
  mk23('tv23-w17-3', 17, '😊', undefined, '...oan', 'ngoan', 'bé ngoan', ['ng', 'ngh'], 'ng', RULE_NGNGH, 'Đúng rồi! Trước o ta viết chữ ng: bé ngoan.'),
  mk23('tv23-w17-4', 17, '🌳', undefined, '...oài', 'ngoài', 'ngoài vườn', ['ng', 'ngh'], 'ng', RULE_NGNGH, 'Đúng rồi! Trước o ta viết chữ ng: ngoài vườn.'),
  mk23('tv23-w17-5', 17, '🎨', undefined, '...ệ', 'nghệ', 'nghệ sĩ', ['ng', 'ngh'], 'ngh', RULE_NGNGH, 'Đúng rồi! Trước ê ta viết chữ ngh: nghệ sĩ.'),
  mk23('tv23-w17-6', 17, '🏫', undefined, '...ỉ', 'nghỉ', 'nghỉ lễ', ['ng', 'ngh'], 'ngh', RULE_NGNGH, 'Đúng rồi! Trước i ta viết chữ ngh: nghỉ lễ.'),
  mk23('tv23-w17-7', 17, '🥔', undefined, '...ủ', 'củ', 'củ khoai', ['c', 'k'], 'c', RULE_CK, 'Đúng rồi! Trước u ta viết chữ c: củ khoai.'),
  mk23('tv23-w17-8', 17, '📚', undefined, '...ì', 'kì', 'học kì', ['c', 'k'], 'k', RULE_CK, 'Đúng rồi! Trước i ta viết chữ k: học kì.'),
  mk23('tv23-w17-9', 17, '🤝', undefined, '...ặp', 'gặp', 'gặp lại', ['g', 'gh'], 'g', RULE_GGH, 'Đúng rồi! Trước ă ta viết chữ g: gặp lại.'),
  mk23('tv23-w17-10', 17, '📝', undefined, '...i', 'ghi', 'ghi nhớ', ['g', 'gh'], 'gh', RULE_GGH, 'Đúng rồi! Trước i ta viết chữ gh: ghi nhớ.'),
];
