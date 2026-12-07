/**
 * Ngân hàng câu hỏi bổ sung chuẩn hóa 10 câu/tuần – MỨC 1: NHẬN BIẾT (Tuần 1 – Tuần 17)
 * Tiếng Việt lớp 1 – Học kì I (Kết nối tri thức với cuộc sống, theo tài liệu Toan TV khoi 1.pdf).
 *
 * Bảo toàn 100% các câu hỏi hợp lệ hiện có trong `questionsVnHk1WeeklyNB.ts` và bổ sung đúng phần thiếu
 * để mỗi tuần đủ điều kiện đạt tròn 10 câu hỏi thực tế khác nhau (không cộng dồn, không lặp máy móc).
 */

import type {
  WeeklyChuCaiQuestion,
  WeeklyAudioLetterQuestion,
  WeeklyMatchLetterQuestion,
  WeeklySpellingMachineQuestion,
} from './questionsVnHk1WeeklyNB';

function mkTv1(
  id: string,
  week: number,
  targetLetter: string,
  audioPronunciation: string,
  options: string[],
  hint: string
): WeeklyChuCaiQuestion {
  return {
    id,
    week,
    targetLetter,
    targetLetterUpper: targetLetter.toLocaleUpperCase('vi-VN'),
    audioPronunciation,
    options,
    prompt: 'Bé hãy nghe và chọn bông hoa mang chữ cái vừa nghe nhé!',
    hint,
  };
}

function mkTv2(
  id: string,
  week: number,
  soundToSpeak: string,
  correctLetter: string,
  options: string[],
  hint: string,
  isWordOrRhymeMode = false
): WeeklyAudioLetterQuestion {
  return {
    id,
    week,
    soundToSpeak,
    correctLetter,
    options,
    prompt: isWordOrRhymeMode
      ? 'Bé hãy bấm loa nghe Ong Vàng đọc rồi chọn đúng tiếng vừa nghe nhé!'
      : 'Bé hãy bấm loa nghe Ong Vàng đọc âm rồi chọn đúng con chữ nhé!',
    hint,
    isWordOrRhymeMode,
  };
}

function mkTv3Initial(
  id: string,
  week: number,
  imageEmoji: string,
  itemName: string,
  correctLetter: string,
  options: string[]
): WeeklyMatchLetterQuestion {
  const lower = itemName.toLocaleLowerCase('vi-VN');
  return {
    id,
    week,
    imageEmoji,
    itemName,
    correctLetter,
    options,
    matchMode: 'initial',
    prompt: `Tiếng “${lower}” bắt đầu bằng âm nào?`,
    hint: `Con hãy đọc chậm tiếng “${lower}” và lắng nghe âm đầu tiên nhé!`,
  };
}

function mkTv3Rhyme(
  id: string,
  week: number,
  imageEmoji: string,
  itemName: string,
  correctRhyme: string,
  options: string[]
): WeeklyMatchLetterQuestion {
  const lower = itemName.toLocaleLowerCase('vi-VN');
  return {
    id,
    week,
    imageEmoji,
    itemName,
    correctLetter: correctRhyme,
    options,
    matchMode: 'rhyme',
    prompt: `Quan sát tranh và chọn vần có trong tiếng “${lower}” nhé!`,
    hint: `Con hãy đọc chậm tiếng “${lower}” và tách phần vần đứng sau âm đầu nhé!`,
  };
}

function mkTv8(
  id: string,
  week: number,
  firstSound: string,
  rhyme: string,
  tone: string,
  result: string,
  options: string[],
  imageEmoji: string
): WeeklySpellingMachineQuestion {
  const toneGuide =
    tone === 'không dấu' || tone === 'ngang'
      ? 'không thêm dấu thanh'
      : `rồi thêm dấu ${tone}`;
  return {
    id,
    week,
    firstSound,
    rhyme,
    tone,
    result,
    options,
    imageEmoji,
    prompt: 'Bé hãy ghép các âm và dấu thanh để tạo thành tiếng đúng nhé!',
    hint: firstSound
      ? `Con hãy ghép âm đầu “${firstSound}” với vần “${rhyme}”, ${toneGuide} để tìm tiếng đúng nhé!`
      : `Con hãy giữ nguyên vần “${rhyme}”, ${toneGuide} để tìm tiếng đúng nhé!`,
  };
}

// ============================================================================
// TV-1 BỔ SUNG: HÁI HOA CHỮ CÁI
// - Tuần 1: +5 -> 10 câu (làm quen bảng chữ cái)
// - Tuần 2: +1 -> 5 câu (giới hạn chuyên môn: Tuần 2 mới học đúng 5 chữ a, b, c, e, ê)
// - Tuần 3–7: +6 mỗi tuần -> 10 câu/tuần (đủ chữ mới + chữ nền đã học)
// - Tuần 8–17: +10 mỗi tuần -> 10 câu củng cố nhận diện chữ cái & âm dễ nhầm theo tiến độ
// ============================================================================
export const TV1_STD_EXTRA_HK1: WeeklyChuCaiQuestion[] = [
  // Tuần 1 (+5 -> 10 câu)
  mkTv1('tv1-w1-6', 1, 'i', 'i', ['i', 'u', 'o', 'a'], 'Chữ này có một nét sổ thẳng nhỏ và dấu chấm tròn ở trên đầu.'),
  mkTv1('tv1-w1-7', 1, 'm', 'mờ', ['m', 'n', 'b', 'c'], 'Chữ này có ba chân thẳng đều nhau đứng cạnh nhau.'),
  mkTv1('tv1-w1-8', 1, 'n', 'nờ', ['n', 'm', 'u', 'o'], 'Chữ này giống cánh cổng nhỏ có hai chân đứng vững.'),
  mkTv1('tv1-w1-9', 1, 'u', 'u', ['u', 'n', 'o', 'i'], 'Chữ này mở cong lên phía trên như chiếc cốc nhỏ.'),
  mkTv1('tv1-w1-10', 1, 'd', 'dờ', ['d', 'b', 'a', 'o'], 'Chữ này có nét cong tròn bên trái và nét thẳng cao bên phải.'),

  // Tuần 2 (+1 -> 5 câu: đủ trọn 5 chữ cái chính thức Tuần 2 là a, b, c, e, ê)
  mkTv1('tv1-w2-5', 2, 'e', 'e', ['e', 'ê', 'a', 'c'], 'Chữ này không đội mũ, có nét cong mềm như vòng xoắn nhỏ.'),

  // Tuần 3 (+6 -> 10 câu: trọn 10 chữ cái đã học a, b, c, e, ê, o, ô, d, đ, ơ)
  mkTv1('tv1-w3-5', 3, 'd', 'dờ', ['d', 'đ', 'b', 'o'], 'Chữ này có nét cao bên phải và KHÔNG có gạch ngang trên đầu.'),
  mkTv1('tv1-w3-6', 3, 'a', 'a', ['a', 'o', 'ô', 'ơ'], 'Chữ có nét cong tròn bên trái và nét móc nhỏ bên phải.'),
  mkTv1('tv1-w3-7', 3, 'b', 'bờ', ['b', 'd', 'đ', 'c'], 'Chữ có nét khuyết cao bên trái và nét bụng tròn bên phải.'),
  mkTv1('tv1-w3-8', 3, 'c', 'cờ', ['c', 'o', 'e', 'ê'], 'Chữ cong mở sang phải, đọc nhẹ là cờ.'),
  mkTv1('tv1-w3-9', 3, 'e', 'e', ['e', 'ê', 'c', 'ơ'], 'Chữ nằm gọn trong ô li, không có chiếc mũ trên đầu.'),
  mkTv1('tv1-w3-10', 3, 'ê', 'ê', ['ê', 'e', 'ô', 'ơ'], 'Chữ có chiếc mũ nhọn xinh xắn đội ngay phía trên.'),

  // Tuần 4 (+6 -> 10 câu: i, k, h, l, u, ư, ch, kh + nền c, đ)
  mkTv1('tv1-w4-5', 4, 'i', 'i', ['i', 'l', 'u', 'ư'], 'Chữ nhỏ nhắn có dấu chấm tròn xinh ở phía trên.'),
  mkTv1('tv1-w4-6', 4, 'u', 'u', ['u', 'ư', 'o', 'i'], 'Chữ mở cong lên trên và không có chiếc râu nhỏ bên phải.'),
  mkTv1('tv1-w4-7', 4, 'ch', 'chờ', ['ch', 'kh', 'c', 'h'], 'Âm ghép mới Tuần 4 gồm hai chữ đứng cạnh nhau, bắt đầu bằng nét cong mở phải.'),
  mkTv1('tv1-w4-8', 4, 'kh', 'khờ', ['kh', 'ch', 'k', 'h'], 'Âm ghép mới Tuần 4 bắt đầu bằng chữ có hai nét xiên chụm lại.'),
  mkTv1('tv1-w4-9', 4, 'c', 'cờ', ['c', 'k', 'e', 'o'], 'Chữ chỉ gồm một nét cong hở sang phải, đứng trước a, o, ô, ơ, u, ư.'),
  mkTv1('tv1-w4-10', 4, 'đ', 'đờ', ['đ', 'd', 'b', 'l'], 'Chữ có gạch ngang nhỏ ở đầu nét thẳng cao bên phải.'),

  // Tuần 5 (+6 -> 10 câu: m, n, g, gi, gh, nh, ng, ngh + nền h, i)
  mkTv1('tv1-w5-5', 5, 'gi', 'di', ['gi', 'g', 'gh', 'nh'], 'Âm ghép gồm hai con chữ, con chữ thứ hai có dấu chấm tròn trên đầu.'),
  mkTv1('tv1-w5-6', 5, 'gh', 'gờ ghép', ['gh', 'g', 'gi', 'ng'], 'Âm ghép mới gồm hai con chữ, đứng trước e, ê, i.'),
  mkTv1('tv1-w5-7', 5, 'nh', 'nhờ', ['nh', 'ng', 'ch', 'kh'], 'Âm ghép gồm chữ hai chân đứng trước chữ cao có một nhịp móc.'),
  mkTv1('tv1-w5-8', 5, 'ng', 'ngờ đơn', ['ng', 'ngh', 'nh', 'g'], 'Âm ghép gồm hai con chữ, có đuôi vòng xuống dưới dòng kẻ.'),
  mkTv1('tv1-w5-9', 5, 'ngh', 'ngờ ghép', ['ngh', 'ng', 'gh', 'nh'], 'Âm ghép dài nhất gồm ba con chữ đứng cạnh nhau.'),
  mkTv1('tv1-w5-10', 5, 'h', 'hờ', ['h', 'n', 'k', 'l'], 'Chữ có nét cao thẳng bên trái và một nhịp móc bên phải.'),

  // Tuần 6 (+6 -> 10 câu: r, s, t, tr, th + nền gh, nh, ng, ngh, u)
  mkTv1('tv1-w6-5', 6, 'tr', 'trờ', ['tr', 'th', 'ch', 'r'], 'Âm ghép mới Tuần 6 gồm chữ có gạch ngang đứng trước chữ có nút thắt nhỏ.'),
  mkTv1('tv1-w6-6', 6, 'th', 'thờ', ['th', 'tr', 'kh', 'nh'], 'Âm ghép mới Tuần 6 gồm chữ có gạch ngang đứng trước chữ cao một móc.'),
  mkTv1('tv1-w6-7', 6, 'gh', 'gờ ghép', ['gh', 'g', 'ng', 'tr'], 'Âm ghép luôn đứng trước e, ê, i trong tiếng Việt.'),
  mkTv1('tv1-w6-8', 6, 'nh', 'nhờ', ['nh', 'ng', 'th', 'ch'], 'Âm đầu quen thuộc trong tiếng “nho”, gồm hai con chữ.'),
  mkTv1('tv1-w6-9', 6, 'ng', 'ngờ đơn', ['ng', 'ngh', 'nh', 'g'], 'Âm đầu trong tiếng “ngô”, gồm hai con chữ.'),
  mkTv1('tv1-w6-10', 6, 'ngh', 'ngờ ghép', ['ngh', 'ng', 'gh', 'th'], 'Âm ghép ba chữ, luôn đứng trước e, ê, i.'),

  // Tuần 7 (+6 -> 10 câu: p, ph, qu, v, x, y + nền r, s, tr, th)
  mkTv1('tv1-w7-5', 7, 'ph', 'phờ', ['ph', 'p', 'th', 'kh'], 'Âm ghép mới Tuần 7 mở đầu tiếng “phở”.'),
  mkTv1('tv1-w7-6', 7, 'qu', 'quờ', ['qu', 'p', 'g', 'v'], 'Âm ghép mới Tuần 7 gồm hai chữ luôn đi liền nhau trong tiếng “quả”.'),
  mkTv1('tv1-w7-7', 7, 's', 'sờ', ['s', 'x', 'r', 'c'], 'Chữ uốn cong mềm mại như con giun nhỏ, khác với chữ hai nét chéo nhau.'),
  mkTv1('tv1-w7-8', 7, 'r', 'rờ', ['r', 's', 'v', 't'], 'Chữ có nét thắt nhỏ ở góc trên bên trái, đứng đầu tiếng “rùa”.'),
  mkTv1('tv1-w7-9', 7, 'tr', 'trờ', ['tr', 'ch', 'th', 'ph'], 'Âm ghép đứng đầu tiếng “tre”, đọc cong lưỡi nhẹ.'),
  mkTv1('tv1-w7-10', 7, 'th', 'thờ', ['th', 'tr', 'ph', 'kh'], 'Âm ghép đứng đầu tiếng “thỏ”.'),

  // Tuần 8 (10 câu củng cố nhóm nguyên âm có mũ/râu gắn với vần an, ăn, ân, on, ôn, ơn, en, ên, in, un)
  mkTv1('tv1-w8-1', 8, 'ă', 'á', ['ă', 'a', 'â', 'o'], 'Chữ có dấu trăng khuyết ngửa lên trên, gặp trong vần “ăn”.'),
  mkTv1('tv1-w8-2', 8, 'â', 'ớ', ['â', 'a', 'ă', 'ô'], 'Chữ có chiếc mũ nhọn đội trên đầu, gặp trong vần “ân”.'),
  mkTv1('tv1-w8-3', 8, 'a', 'a', ['a', 'ă', 'â', 'o'], 'Chữ không đội mũ cũng không có trăng khuyết, gặp trong vần “an”.'),
  mkTv1('tv1-w8-4', 8, 'o', 'o', ['o', 'ô', 'ơ', 'a'], 'Chữ tròn xoe không mũ không râu, gặp trong vần “on”.'),
  mkTv1('tv1-w8-5', 8, 'ô', 'ô', ['ô', 'o', 'ơ', 'â'], 'Chữ tròn có chiếc mũ nhọn trên đầu, gặp trong vần “ôn”.'),
  mkTv1('tv1-w8-6', 8, 'ơ', 'ơ', ['ơ', 'o', 'ô', 'ư'], 'Chữ tròn có thêm nét râu nhỏ bên phải, gặp trong vần “ơn”.'),
  mkTv1('tv1-w8-7', 8, 'e', 'e', ['e', 'ê', 'c', 'a'], 'Chữ không đội mũ, gặp trong vần “en”.'),
  mkTv1('tv1-w8-8', 8, 'ê', 'ê', ['ê', 'e', 'ô', 'â'], 'Chữ có mũ nhọn trên đầu, gặp trong vần “ên”.'),
  mkTv1('tv1-w8-9', 8, 'u', 'u', ['u', 'ư', 'n', 'o'], 'Chữ mở lên trên không có râu, gặp trong vần “un”.'),
  mkTv1('tv1-w8-10', 8, 'ư', 'ư', ['ư', 'u', 'ơ', 'i'], 'Chữ mở lên trên và có chiếc râu nhỏ xinh bên phải.'),

  // Tuần 9 (10 câu củng cố cặp chữ dễ nhầm hình dáng b/d/đ/p/q, m/n, u/ư/v)
  mkTv1('tv1-w9-1', 9, 'b', 'bờ', ['b', 'd', 'đ', 'p'], 'Chữ có nét cao bên trái, bụng tròn bên phải.'),
  mkTv1('tv1-w9-2', 9, 'd', 'dờ', ['d', 'b', 'đ', 'q'], 'Chữ có bụng tròn bên trái, nét cao bên phải, không gạch ngang.'),
  mkTv1('tv1-w9-3', 9, 'đ', 'đờ', ['đ', 'd', 'b', 't'], 'Chữ có nét cao bên phải kèm gạch ngang nhỏ trên đầu.'),
  mkTv1('tv1-w9-4', 9, 'p', 'pờ', ['p', 'b', 'q', 'd'], 'Chữ có nét sổ thẳng kéo xuống dưới ở bên trái.'),
  mkTv1('tv1-w9-5', 9, 'q', 'cu', ['q', 'p', 'g', 'd'], 'Chữ có vòng tròn bên trái và nét thẳng kéo xuống dưới bên phải.'),
  mkTv1('tv1-w9-6', 9, 'm', 'mờ', ['m', 'n', 'u', 'v'], 'Chữ có ba chân đứng đều nhau, gặp trong tiếng “mây”.'),
  mkTv1('tv1-w9-7', 9, 'n', 'nờ', ['n', 'm', 'u', 'h'], 'Chữ có hai chân đứng đều nhau, gặp trong tiếng “nồi”.'),
  mkTv1('tv1-w9-8', 9, 'v', 'vờ', ['v', 'u', 'y', 'r'], 'Chữ có góc nhọn hướng xuống dưới, gặp trong tiếng “voi”.'),
  mkTv1('tv1-w9-9', 9, 'i', 'i', ['i', 'y', 'l', 't'], 'Chữ ngắn có dấu chấm nhỏ trên đầu, gặp trong vần “im”.'),
  mkTv1('tv1-w9-10', 9, 'y', 'y dài', ['y', 'i', 'v', 'g'], 'Chữ có nét đuôi kéo cong xuống dưới, gặp trong vần “ay”.'),

  // Tuần 10 (10 câu củng cố toàn bộ 10 phụ âm ghép đã học)
  mkTv1('tv1-w10-1', 10, 'ch', 'chờ', ['ch', 'tr', 'kh', 'nh'], 'Âm ghép đứng đầu tiếng “chào”.'),
  mkTv1('tv1-w10-2', 10, 'tr', 'trờ', ['tr', 'ch', 'th', 'ph'], 'Âm ghép đứng đầu tiếng “trâu”.'),
  mkTv1('tv1-w10-3', 10, 'th', 'thờ', ['th', 'tr', 'ph', 'kh'], 'Âm ghép đứng đầu tiếng “thêu”.'),
  mkTv1('tv1-w10-4', 10, 'kh', 'khờ', ['kh', 'ch', 'ph', 'th'], 'Âm ghép đứng đầu tiếng “khâu”.'),
  mkTv1('tv1-w10-5', 10, 'nh', 'nhờ', ['nh', 'ng', 'ch', 'gh'], 'Âm ghép đứng đầu tiếng “nhau”.'),
  mkTv1('tv1-w10-6', 10, 'ng', 'ngờ đơn', ['ng', 'ngh', 'nh', 'g'], 'Âm ghép đứng đầu tiếng “ngửi”.'),
  mkTv1('tv1-w10-7', 10, 'ngh', 'ngờ ghép', ['ngh', 'ng', 'gh', 'nh'], 'Âm ghép ba con chữ luôn đi với e, ê, i.'),
  mkTv1('tv1-w10-8', 10, 'gh', 'gờ ghép', ['gh', 'g', 'gi', 'ng'], 'Âm ghép hai con chữ luôn đi với e, ê, i.'),
  mkTv1('tv1-w10-9', 10, 'gi', 'di', ['gi', 'g', 'gh', 'd'], 'Âm ghép đứng đầu tiếng “giàu”.'),
  mkTv1('tv1-w10-10', 10, 'ph', 'phờ', ['ph', 'th', 'kh', 'p'], 'Âm ghép đứng đầu tiếng “pháo”.'),

  // Tuần 11 (10 câu củng cố âm đầu & nguyên âm gắn vần kết thúc bằng c, t)
  mkTv1('tv1-w11-1', 11, 'c', 'cờ', ['c', 'k', 't', 'o'], 'Chữ đứng cuối các vần ac, ăc, âc, oc, ôc, uc, ưc.'),
  mkTv1('tv1-w11-2', 11, 't', 'tờ', ['t', 'c', 'l', 'đ'], 'Chữ có nét ngang nhỏ ở trên, đứng cuối các vần at, ăt, ât, ot, ôt, ơt.'),
  mkTv1('tv1-w11-3', 11, 's', 'sờ', ['s', 'x', 'c', 'r'], 'Âm đầu của tiếng “sóc”.'),
  mkTv1('tv1-w11-4', 11, 'x', 'xờ', ['x', 's', 'k', 'v'], 'Chữ gồm hai nét xiên cắt chéo nhau ở giữa.'),
  mkTv1('tv1-w11-5', 11, 'k', 'ca', ['k', 'c', 'h', 'kh'], 'Chữ luôn đứng trước e, ê, i.'),
  mkTv1('tv1-w11-6', 11, 'l', 'lờ', ['l', 'i', 't', 'h'], 'Chữ cao mảnh như ngọn nến, không có gạch ngang.'),
  mkTv1('tv1-w11-7', 11, 'r', 'rờ', ['r', 's', 'd', 'v'], 'Âm đầu trong tiếng “rốt”.'),
  mkTv1('tv1-w11-8', 11, 'ă', 'á', ['ă', 'â', 'a', 'o'], 'Nguyên âm có nét cong nhỏ hướng lên trên, gặp trong vần “ăc, ăt”.'),
  mkTv1('tv1-w11-9', 11, 'â', 'ớ', ['â', 'ă', 'ô', 'ê'], 'Nguyên âm có chiếc mũ nhọn, gặp trong vần “âc, ât”.'),
  mkTv1('tv1-w11-10', 11, 'ơ', 'ơ', ['ơ', 'ô', 'o', 'ư'], 'Nguyên âm có nét râu bên phải, gặp trong tiếng “ớt”.'),

  // Tuần 12 (10 câu củng cố cặp phụ âm dễ nhầm s/x, l/n, r/d/gi, c/k, g/gh)
  mkTv1('tv1-w12-1', 12, 'p', 'pờ', ['p', 'b', 'q', 't'], 'Chữ đứng cuối các vần ap, ăp, âp, op, ôp, ơp.'),
  mkTv1('tv1-w12-2', 12, 't', 'tờ', ['t', 'p', 'c', 'd'], 'Chữ đứng cuối các vần et, êt, it, ut, ưt.'),
  mkTv1('tv1-w12-3', 12, 'v', 'vờ', ['v', 'r', 'd', 'u'], 'Âm đầu trong tiếng “vịt”.'),
  mkTv1('tv1-w12-4', 12, 'b', 'bờ', ['b', 'p', 'd', 'đ'], 'Âm đầu trong tiếng “bút”.'),
  mkTv1('tv1-w12-5', 12, 'h', 'hờ', ['h', 'k', 'n', 'l'], 'Âm đầu trong tiếng “hộp”.'),
  mkTv1('tv1-w12-6', 12, 'đ', 'đờ', ['đ', 'd', 't', 'b'], 'Âm đầu trong tiếng “đạp”.'),
  mkTv1('tv1-w12-7', 12, 'l', 'lờ', ['l', 'n', 'i', 't'], 'Âm đầu trong tiếng “lớp”.'),
  mkTv1('tv1-w12-8', 12, 'n', 'nờ', ['n', 'l', 'm', 'u'], 'Âm đầu trong tiếng “nút”.'),
  mkTv1('tv1-w12-9', 12, 'g', 'gờ đơn', ['g', 'gh', 'q', 'ng'], 'Âm đầu trong tiếng “gặp”.'),
  mkTv1('tv1-w12-10', 12, 'k', 'ca', ['k', 'c', 'kh', 'h'], 'Âm đầu trong tiếng “kết”.'),

  // Tuần 13 (10 câu củng cố nhóm chữ đơn & chữ ghép mở rộng)
  mkTv1('tv1-w13-1', 13, 'd', 'dờ', ['d', 'đ', 'b', 'gi'], 'Âm đầu trong tiếng “dép”.'),
  mkTv1('tv1-w13-2', 13, 's', 'sờ', ['s', 'x', 'c', 'r'], 'Âm đầu trong tiếng “sách”.'),
  mkTv1('tv1-w13-3', 13, 'tr', 'trờ', ['tr', 'ch', 't', 'r'], 'Âm đầu trong tiếng “trăng”.'),
  mkTv1('tv1-w13-4', 13, 'ch', 'chờ', ['ch', 'tr', 'nh', 'kh'], 'Âm đầu trong tiếng “chanh”.'),
  mkTv1('tv1-w13-5', 13, 'nh', 'nhờ', ['nh', 'ng', 'ch', 'n'], 'Âm ghép đứng cuối các vần anh, ênh, inh.'),
  mkTv1('tv1-w13-6', 13, 'ng', 'ngờ đơn', ['ng', 'nh', 'ngh', 'g'], 'Âm ghép đứng cuối các vần ang, ăng, âng.'),
  mkTv1('tv1-w13-7', 13, 'b', 'bờ', ['b', 'p', 'd', 'đ'], 'Âm đầu trong tiếng “bánh, bảng”.'),
  mkTv1('tv1-w13-8', 13, 'ê', 'ê', ['ê', 'e', 'ô', 'â'], 'Nguyên âm đầu của tiếng “ếch”.'),
  mkTv1('tv1-w13-9', 13, 'm', 'mờ', ['m', 'n', 'b', 'p'], 'Âm đầu trong tiếng “măng”.'),
  mkTv1('tv1-w13-10', 13, 't', 'tờ', ['t', 'tr', 'th', 'đ'], 'Âm đầu trong tiếng “tầng”.'),

  // Tuần 14 (10 câu củng cố chữ cái gắn vần ong, ông, ung, ưng, iê...)
  mkTv1('tv1-w14-1', 14, 'o', 'o', ['o', 'ô', 'ơ', 'a'], 'Chữ mở đầu tiếng “ong”.'),
  mkTv1('tv1-w14-2', 14, 'ô', 'ô', ['ô', 'o', 'ơ', 'â'], 'Nguyên âm giữa của tiếng “sông”.'),
  mkTv1('tv1-w14-3', 14, 'u', 'u', ['u', 'ư', 'o', 'n'], 'Nguyên âm giữa của tiếng “thùng”.'),
  mkTv1('tv1-w14-4', 14, 'ư', 'ư', ['ư', 'u', 'ơ', 'i'], 'Nguyên âm giữa của tiếng “trứng”.'),
  mkTv1('tv1-w14-5', 14, 'k', 'ca', ['k', 'c', 'kh', 'h'], 'Âm đầu đứng trước vần “iên” trong tiếng “kiến”.'),
  mkTv1('tv1-w14-6', 14, 'y', 'y dài', ['y', 'i', 'v', 'u'], 'Chữ bắt đầu tiếng “yêu”.'),
  mkTv1('tv1-w14-7', 14, 'ngh', 'ngờ ghép', ['ngh', 'ng', 'gh', 'nh'], 'Âm đầu trong tiếng “nghiêng”.'),
  mkTv1('tv1-w14-8', 14, 't', 'tờ', ['t', 'tr', 'th', 'l'], 'Âm đầu trong tiếng “tiếng, tiệc”.'),
  mkTv1('tv1-w14-9', 14, 'd', 'dờ', ['d', 'đ', 'gi', 'r'], 'Âm đầu trong tiếng “diều”.'),
  mkTv1('tv1-w14-10', 14, 'th', 'thờ', ['th', 'tr', 'ph', 'kh'], 'Âm đầu trong tiếng “thiệp”.'),

  // Tuần 15 (10 câu củng cố chữ cái gắn vần uôi, uôm, uôc, uôt, uôn, uông, ươi, ươu)
  mkTv1('tv1-w15-1', 15, 'ch', 'chờ', ['ch', 'tr', 'kh', 'nh'], 'Âm đầu trong tiếng “chuối, chuột, chuông”.'),
  mkTv1('tv1-w15-2', 15, 'h', 'hờ', ['h', 'k', 'n', 'l'], 'Âm đầu trong tiếng “hươu”.'),
  mkTv1('tv1-w15-3', 15, 'b', 'bờ', ['b', 'd', 'p', 'đ'], 'Âm đầu trong tiếng “buồm, bưởi”.'),
  mkTv1('tv1-w15-4', 15, 'c', 'cờ', ['c', 'k', 'o', 'g'], 'Âm đầu trong tiếng “cuốc, cười”.'),
  mkTv1('tv1-w15-5', 15, 'ng', 'ngờ đơn', ['ng', 'ngh', 'nh', 'g'], 'Âm đầu trong tiếng “người, nguồn”.'),
  mkTv1('tv1-w15-6', 15, 'm', 'mờ', ['m', 'n', 'u', 'b'], 'Âm đầu trong tiếng “muối, mười”.'),
  mkTv1('tv1-w15-7', 15, 'r', 'rờ', ['r', 's', 'v', 'd'], 'Âm đầu trong tiếng “ruộng”.'),
  mkTv1('tv1-w15-8', 15, 's', 'sờ', ['s', 'x', 'r', 'c'], 'Âm đầu trong tiếng “suối”.'),
  mkTv1('tv1-w15-9', 15, 'n', 'nờ', ['n', 'm', 'l', 'u'], 'Âm đầu trong tiếng “nước, nụ cười”.'),
  mkTv1('tv1-w15-10', 15, 'th', 'thờ', ['th', 'tr', 'ph', 'kh'], 'Âm đầu trong tiếng “thuốc”.'),

  // Tuần 16 (10 câu củng cố chữ cái gắn vần ươc, ươt, ươm, ươp, ươn, ương, oa, oe)
  mkTv1('tv1-w16-1', 16, 'th', 'thờ', ['th', 'tr', 'ch', 'ph'], 'Âm đầu trong tiếng “thước”.'),
  mkTv1('tv1-w16-2', 16, 'tr', 'trờ', ['tr', 'ch', 'th', 't'], 'Âm đầu trong tiếng “trường, trượt”.'),
  mkTv1('tv1-w16-3', 16, 'g', 'gờ đơn', ['g', 'gh', 'ng', 'q'], 'Âm đầu trong tiếng “gương”.'),
  mkTv1('tv1-w16-4', 16, 'v', 'vờ', ['v', 'd', 'r', 'u'], 'Âm đầu trong tiếng “vườn, vượn”.'),
  mkTv1('tv1-w16-5', 16, 'h', 'hờ', ['h', 'k', 'kh', 'nh'], 'Âm đầu trong tiếng “hoa, họa”.'),
  mkTv1('tv1-w16-6', 16, 'x', 'xờ', ['x', 's', 'k', 'v'], 'Âm đầu trong tiếng “xoe”.'),
  mkTv1('tv1-w16-7', 16, 'kh', 'khờ', ['kh', 'h', 'ch', 'ph'], 'Âm đầu trong tiếng “khỏe”.'),
  mkTv1('tv1-w16-8', 16, 'l', 'lờ', ['l', 'n', 'i', 't'], 'Âm đầu trong tiếng “loa, lướt”.'),
  mkTv1('tv1-w16-9', 16, 'm', 'mờ', ['m', 'n', 'b', 'p'], 'Âm đầu trong tiếng “mướp”.'),
  mkTv1('tv1-w16-10', 16, 'ph', 'phờ', ['ph', 'p', 'th', 'kh'], 'Âm đầu trong tiếng “phượng”.'),

  // Tuần 17 (10 câu củng cố tổng hợp chữ cái & âm đầu trước khi vào Tuần 18)
  mkTv1('tv1-w17-1', 17, 't', 'tờ', ['t', 'tr', 'th', 'đ'], 'Âm đầu trong tiếng “toán, tuyết”.'),
  mkTv1('tv1-w17-2', 17, 'x', 'xờ', ['x', 's', 'c', 'v'], 'Âm đầu trong tiếng “xoài, xuân, xoăn”.'),
  mkTv1('tv1-w17-3', 17, 'th', 'thờ', ['th', 'tr', 'ph', 'ch'], 'Âm đầu trong tiếng “thuyền”.'),
  mkTv1('tv1-w17-4', 17, 'qu', 'quờ', ['qu', 'g', 'p', 'k'], 'Âm đầu trong tiếng “quần, quả”.'),
  mkTv1('tv1-w17-5', 17, 'h', 'hờ', ['h', 'k', 'n', 'l'], 'Âm đầu trong tiếng “huệ, huy”.'),
  mkTv1('tv1-w17-6', 17, 'ng', 'ngờ đơn', ['ng', 'ngh', 'nh', 'g'], 'Âm đầu trong tiếng “ngoan”.'),
  mkTv1('tv1-w17-7', 17, 'k', 'ca', ['k', 'c', 'kh', 'h'], 'Chữ viết trước e, ê, i.'),
  mkTv1('tv1-w17-8', 17, 'gh', 'gờ ghép', ['gh', 'g', 'gi', 'ng'], 'Âm ghép viết trước e, ê, i.'),
  mkTv1('tv1-w17-9', 17, 'ngh', 'ngờ ghép', ['ngh', 'ng', 'gh', 'nh'], 'Âm ghép ba chữ viết trước e, ê, i.'),
  mkTv1('tv1-w17-10', 17, 'ch', 'chờ', ['ch', 'tr', 'th', 'nh'], 'Âm đầu trong tiếng “chuyện”.'),
];

// ============================================================================
// TV-2 BỔ SUNG: NGHE ÂM TÌM CHỮ (Mỗi tuần đủ tròn 10 câu thực tế từ Tuần 1–17)
// ============================================================================
export const TV2_STD_EXTRA_HK1: WeeklyAudioLetterQuestion[] = [
  // Tuần 1 (+5 -> 10 câu làm quen chữ cái)
  mkTv2('tv2-w1-6', 1, 'dờ', 'd', ['d', 'b', 'c', 'o'], 'Lắng nghe âm đầu của tiếng “dê” rồi chọn đúng chữ.'),
  mkTv2('tv2-w1-7', 1, 'đờ', 'đ', ['đ', 'd', 'b', 'a'], 'Chữ có nét gạch ngang ở trên đầu nét thẳng.'),
  mkTv2('tv2-w1-8', 1, 'e', 'e', ['e', 'ê', 'a', 'o'], 'Chữ không đội mũ trên đầu.'),
  mkTv2('tv2-w1-9', 1, 'ê', 'ê', ['ê', 'e', 'ô', 'o'], 'Chữ có chiếc mũ nhỏ đội trên đầu.'),
  mkTv2('tv2-w1-10', 1, 'ơ', 'ơ', ['ơ', 'o', 'ô', 'a'], 'Chữ tròn có thêm nét râu xinh bên phải.'),

  // Tuần 2 (+6 -> 10 câu: chữ ê + 5 tiếng thật Tuần 2)
  mkTv2('tv2-w2-5', 2, 'ê', 'ê', ['ê', 'e', 'a', 'c'], 'Chữ mới học ở Bài 4, có chiếc mũ nhọn trên đầu.'),
  mkTv2('tv2-w2-6', 2, 'ba', 'ba', ['ba', 'bà', 'ca', 'be'], 'Nghe thật kỹ tiếng không có dấu thanh nhé!', true),
  mkTv2('tv2-w2-7', 2, 'bà', 'bà', ['bà', 'ba', 'cà', 'bè'], 'Nghe giọng đọc đi xuống (dấu huyền) nhé!', true),
  mkTv2('tv2-w2-8', 2, 'cá', 'cá', ['cá', 'ca', 'cà', 'bé'], 'Nghe giọng đọc đi lên (dấu sắc) với âm cờ nhé!', true),
  mkTv2('tv2-w2-9', 2, 'bé', 'bé', ['bé', 'bè', 'bế', 'bê'], 'Tiếng có âm bờ, âm e và dấu sắc.', true),
  mkTv2('tv2-w2-10', 2, 'bê', 'bê', ['bê', 'bế', 'bé', 'ba'], 'Tiếng có âm bờ ghép với âm ê, không có dấu thanh.', true),

  // Tuần 3 (+6 -> 10 câu: o + 5 tiếng thật Tuần 3, tránh "cá cờ", "bờ đê")
  mkTv2('tv2-w3-5', 3, 'o', 'o', ['o', 'ô', 'ơ', 'a'], 'Chữ tròn xoe như quả trứng gà, học ở Bài 6.'),
  mkTv2('tv2-w3-6', 3, 'bò', 'bò', ['bò', 'bó', 'bỏ', 'cò'], 'Tiếng có âm bờ, âm o và dấu huyền.', true),
  mkTv2('tv2-w3-7', 3, 'dê', 'dê', ['dê', 'dế', 'đê', 'bê'], 'Tiếng có âm dờ ghép với âm ê.', true),
  mkTv2('tv2-w3-8', 3, 'đỏ', 'đỏ', ['đỏ', 'đó', 'đò', 'cỏ'], 'Tiếng có âm đờ, âm o và dấu hỏi.', true),
  mkTv2('tv2-w3-9', 3, 'đỗ', 'đỗ', ['đỗ', 'đổ', 'độ', 'cỗ'], 'Tiếng có âm đờ, âm ô và dấu ngã.', true),
  mkTv2('tv2-w3-10', 3, 'bơ', 'bơ', ['bơ', 'bờ', 'bở', 'cơ'], 'Tiếng có âm bờ ghép với âm ơ.', true),

  // Tuần 4 (+6 -> 10 câu: k, h, l, ư + 2 tiếng thật Tuần 4, tránh "lá khô", "chợ cá", "cá dữ")
  mkTv2('tv2-w4-5', 4, 'ca', 'k', ['k', 'c', 'h', 'l'], 'Chữ mới học Bài 11, luôn đứng trước e, ê, i.'),
  mkTv2('tv2-w4-6', 4, 'hờ', 'h', ['h', 'k', 'l', 'ch'], 'Chữ mới học Bài 12, đứng đầu tiếng “hổ”.'),
  mkTv2('tv2-w4-7', 4, 'lờ', 'l', ['l', 'i', 'h', 'k'], 'Chữ mới học Bài 12, đứng đầu tiếng “lá”.'),
  mkTv2('tv2-w4-8', 4, 'ư', 'ư', ['ư', 'u', 'ơ', 'i'], 'Chữ mới học Bài 13, có chiếc râu nhỏ bên phải.'),
  mkTv2('tv2-w4-9', 4, 'chó', 'chó', ['chó', 'chò', 'khó', 'hó'], 'Tiếng có âm chờ, âm o và dấu sắc.', true),
  mkTv2('tv2-w4-10', 4, 'khế', 'khế', ['khế', 'khê', 'chế', 'kế'], 'Tiếng có âm khờ, âm ê và dấu sắc.', true),

  // Tuần 5 (+6 -> 10 câu: m, n, g, ngh + 2 tiếng thật Tuần 5)
  mkTv2('tv2-w5-5', 5, 'mờ', 'm', ['m', 'n', 'g', 'nh'], 'Chữ mới học Bài 16, có ba chân đều nhau.'),
  mkTv2('tv2-w5-6', 5, 'nờ', 'n', ['n', 'm', 'h', 'nh'], 'Chữ mới học Bài 16, có hai chân đều nhau.'),
  mkTv2('tv2-w5-7', 5, 'gờ đơn', 'g', ['g', 'gh', 'gi', 'ng'], 'Chữ mới học Bài 17, đứng đầu tiếng “gà”.'),
  mkTv2('tv2-w5-8', 5, 'ngờ ghép', 'ngh', ['ngh', 'ng', 'gh', 'nh'], 'Âm ghép ba con chữ học ở Bài 19.'),
  mkTv2('tv2-w5-9', 5, 'nho', 'nho', ['nho', 'nhỏ', 'ngô', 'cho'], 'Tiếng có âm nhờ ghép với âm o.', true),
  mkTv2('tv2-w5-10', 5, 'ghế', 'ghế', ['ghế', 'ghê', 'nghé', 'khế'], 'Tiếng có âm gờ ghép, âm ê và dấu sắc.', true),

  // Tuần 6 (+6 -> 10 câu: r, s, t + 3 tiếng vần ia, ua, ưa)
  mkTv2('tv2-w6-5', 6, 'rờ', 'r', ['r', 's', 't', 'tr'], 'Chữ mới học Bài 21, đứng đầu tiếng “rùa”.'),
  mkTv2('tv2-w6-6', 6, 'sờ', 's', ['s', 'r', 't', 'c'], 'Chữ mới học Bài 21, đứng đầu tiếng “sẻ”.'),
  mkTv2('tv2-w6-7', 6, 'tờ', 't', ['t', 'tr', 'th', 'đ'], 'Chữ mới học Bài 22, đứng đầu tiếng “tổ”.'),
  mkTv2('tv2-w6-8', 6, 'mưa', 'mưa', ['mưa', 'mua', 'mía', 'dưa'], 'Tiếng chứa vần ưa học ở Bài 24.', true),
  mkTv2('tv2-w6-9', 6, 'dưa', 'dưa', ['dưa', 'đưa', 'mưa', 'đũa'], 'Tiếng có âm dờ ghép với vần ưa.', true),
  mkTv2('tv2-w6-10', 6, 'cua', 'cua', ['cua', 'cưa', 'rùa', 'lúa'], 'Tiếng có âm cờ ghép với vần ua.', true),

  // Tuần 7 (+6 -> 10 câu: y + 5 tiếng thật Tuần 7, tránh "thị xã", "quý")
  mkTv2('tv2-w7-5', 7, 'y dài', 'y', ['y', 'i', 'v', 'u'], 'Chữ mới học Bài 28, có nét đuôi cong xuống dưới.'),
  mkTv2('tv2-w7-6', 7, 'phở', 'phở', ['phở', 'phờ', 'vở', 'thở'], 'Tiếng có âm phờ, âm ơ và dấu hỏi.', true),
  mkTv2('tv2-w7-7', 7, 'quả', 'quả', ['quả', 'quà', 'quá', 'cả'], 'Tiếng có âm quờ, âm a và dấu hỏi.', true),
  mkTv2('tv2-w7-8', 7, 'vở', 'vở', ['vở', 'vờ', 'vỡ', 'phở'], 'Tiếng có âm vờ, âm ơ và dấu hỏi.', true),
  mkTv2('tv2-w7-9', 7, 'xe', 'xe', ['xe', 'xẻ', 'sẻ', 've'], 'Tiếng có âm xờ ghép với âm e.', true),
  mkTv2('tv2-w7-10', 7, 'quê', 'quê', ['quê', 'quế', 'về', 'phê'], 'Tiếng có âm quờ ghép với âm ê.', true),

  // Tuần 8 (+5 -> 10 câu: phủ đủ an, ăn, ân, on, ôn, ơn, en, ên, in, un, am, ăm, âm)
  mkTv2('tv2-w8-6', 8, 'sân', 'sân', ['sân', 'san', 'săn', 'sơn'], 'Nghe kỹ vần ân trong tiếng vừa đọc nhé!', true),
  mkTv2('tv2-w8-7', 8, 'nón', 'nón', ['nón', 'nôn', 'non', 'nắn'], 'Nghe kỹ vần on và dấu sắc nhé!', true),
  mkTv2('tv2-w8-8', 8, 'chín', 'chín', ['chín', 'chin', 'chìn', 'chùn'], 'Nghe kỹ vần in và dấu sắc nhé!', true),
  mkTv2('tv2-w8-9', 8, 'bún', 'bún', ['bún', 'bùn', 'bán', 'bến'], 'Nghe kỹ vần un và dấu sắc nhé!', true),
  mkTv2('tv2-w8-10', 8, 'nấm', 'nấm', ['nấm', 'năm', 'nằm', 'nắm'], 'Nghe kỹ vần âm và dấu sắc nhé!', true),

  // Tuần 9 (+5 -> 10 câu: om, ôm, ơm, em, êm, im, um, ai, ay, ây, oi, ôi, ơi)
  mkTv2('tv2-w9-6', 9, 'cơm', 'cơm', ['cơm', 'com', 'côm', 'kem'], 'Nghe kỹ vần ơm nhé!', true),
  mkTv2('tv2-w9-7', 9, 'đêm', 'đêm', ['đêm', 'đem', 'đếm', 'đệm'], 'Nghe kỹ vần êm không dấu nhé!', true),
  mkTv2('tv2-w9-8', 9, 'mai', 'mai', ['mai', 'may', 'mây', 'mới'], 'Nghe kỹ vần ai nhé!', true),
  mkTv2('tv2-w9-9', 9, 'nồi', 'nồi', ['nồi', 'nơi', 'ngồi', 'mồi'], 'Nghe kỹ vần ôi và dấu huyền nhé!', true),
  mkTv2('tv2-w9-10', 9, 'trời', 'trời', ['trời', 'trồi', 'chơi', 'rơi'], 'Nghe kỹ vần ơi và dấu huyền nhé!', true),

  // Tuần 10 (+5 -> 10 câu: ui, ưi, ao, eo, au, âu, êu, iu, ưu)
  mkTv2('tv2-w10-6', 10, 'sao', 'sao', ['sao', 'sau', 'sâu', 'xèo'], 'Nghe kỹ vần ao nhé!', true),
  mkTv2('tv2-w10-7', 10, 'rau', 'rau', ['rau', 'rao', 'râu', 'đau'], 'Nghe kỹ vần au nhé!', true),
  mkTv2('tv2-w10-8', 10, 'trâu', 'trâu', ['trâu', 'trau', 'trao', 'châu'], 'Nghe kỹ vần âu nhé!', true),
  mkTv2('tv2-w10-9', 10, 'kêu', 'kêu', ['kêu', 'keo', 'kéo', 'cầu'], 'Nghe kỹ vần êu nhé!', true),
  mkTv2('tv2-w10-10', 10, 'gửi', 'gửi', ['gửi', 'gùi', 'ngửi', 'túi'], 'Nghe kỹ vần ưi và dấu hỏi nhé!', true),

  // Tuần 11 (+5 -> 10 câu: ac, ăc, âc, oc, ôc, uc, ưc, at, ăt, ât, ot, ôt, ơt)
  mkTv2('tv2-w11-6', 11, 'mắt', 'mắt', ['mắt', 'mát', 'mất', 'mặt'], 'Nghe kỹ vần ăt và dấu sắc nhé!', true),
  mkTv2('tv2-w11-7', 11, 'ớt', 'ớt', ['ớt', 'ót', 'ốt', 'ợt'], 'Nghe kỹ vần ơt và dấu sắc nhé!', true),
  mkTv2('tv2-w11-8', 11, 'cốc', 'cốc', ['cốc', 'cóc', 'cúc', 'cấc'], 'Nghe kỹ vần ôc và dấu sắc nhé!', true),
  mkTv2('tv2-w11-9', 11, 'mực', 'mực', ['mực', 'mục', 'mặc', 'mắc'], 'Nghe kỹ vần ưc và dấu nặng nhé!', true),
  mkTv2('tv2-w11-10', 11, 'ngọt', 'ngọt', ['ngọt', 'ngót', 'ngột', 'nhọt'], 'Nghe kỹ vần ot và dấu nặng nhé!', true),

  // Tuần 12 (+5 -> 10 câu: et, êt, it, ut, ưt, ap, ăp, âp, op, ôp, ơp)
  mkTv2('tv2-w12-6', 12, 'vẹt', 'vẹt', ['vẹt', 'vét', 'vệt', 'vịt'], 'Nghe kỹ vần et và dấu nặng nhé!', true),
  mkTv2('tv2-w12-7', 12, 'mứt', 'mứt', ['mứt', 'mút', 'mít', 'mất'], 'Nghe kỹ vần ưt và dấu sắc nhé!', true),
  mkTv2('tv2-w12-8', 12, 'đạp', 'đạp', ['đạp', 'đáp', 'đập', 'đắp'], 'Nghe kỹ vần ap và dấu nặng nhé!', true),
  mkTv2('tv2-w12-9', 12, 'tập', 'tập', ['tập', 'táp', 'tắp', 'tốp'], 'Nghe kỹ vần âp và dấu nặng nhé!', true),
  mkTv2('tv2-w12-10', 12, 'lớp', 'lớp', ['lớp', 'lốp', 'lọp', 'lập'], 'Nghe kỹ vần ơp và dấu sắc nhé!', true),

  // Tuần 13 (+5 -> 10 câu: ep, êp, ip, up, anh, ênh, inh, ach, êch, ich, ang, ăng, âng)
  mkTv2('tv2-w13-6', 13, 'bếp', 'bếp', ['bếp', 'bép', 'búp', 'bịp'], 'Nghe kỹ vần êp và dấu sắc nhé!', true),
  mkTv2('tv2-w13-7', 13, 'búp', 'búp', ['búp', 'bếp', 'bíp', 'bụp'], 'Nghe kỹ vần up và dấu sắc nhé!', true),
  mkTv2('tv2-w13-8', 13, 'xinh', 'xinh', ['xinh', 'xanh', 'sênh', 'xích'], 'Nghe kỹ vần inh nhé!', true),
  mkTv2('tv2-w13-9', 13, 'bảng', 'bảng', ['bảng', 'bằng', 'bâng', 'bánh'], 'Nghe kỹ vần ang và dấu hỏi nhé!', true),
  mkTv2('tv2-w13-10', 13, 'lịch', 'lịch', ['lịch', 'lệch', 'lạch', 'linh'], 'Nghe kỹ vần ich và dấu nặng nhé!', true),

  // Tuần 14 (+5 -> 10 câu: ong, ông, ung, ưng, iêc, iên, iêp, iêng, iêm, iêt, iêu, yêu)
  mkTv2('tv2-w14-6', 14, 'bóng', 'bóng', ['bóng', 'bông', 'bống', 'bỏng'], 'Nghe kỹ vần ong và dấu sắc nhé!', true),
  mkTv2('tv2-w14-7', 14, 'trứng', 'trứng', ['trứng', 'trùng', 'trống', 'trọng'], 'Nghe kỹ vần ưng và dấu sắc nhé!', true),
  mkTv2('tv2-w14-8', 14, 'thùng', 'thùng', ['thùng', 'thủng', 'thừng', 'thông'], 'Nghe kỹ vần ung và dấu huyền nhé!', true),
  mkTv2('tv2-w14-9', 14, 'kiến', 'kiến', ['kiến', 'kiếm', 'kiết', 'kiêu'], 'Nghe kỹ vần iên và dấu sắc nhé!', true),
  mkTv2('tv2-w14-10', 14, 'viết', 'viết', ['viết', 'viện', 'việc', 'viêm'], 'Nghe kỹ vần iêt và dấu sắc nhé!', true),

  // Tuần 15 (+5 -> 10 câu: uôi, uôm, uôc, uôt, uôn, uông, ươi, ươu)
  mkTv2('tv2-w15-6', 15, 'chuông', 'chuông', ['chuông', 'chuồn', 'chuồng', 'chuột'], 'Nghe kỹ vần uông không dấu nhé!', true),
  mkTv2('tv2-w15-7', 15, 'cuốc', 'cuốc', ['cuốc', 'cuộc', 'cuốn', 'cuối'], 'Nghe kỹ vần uôc và dấu sắc nhé!', true),
  mkTv2('tv2-w15-8', 15, 'ruộng', 'ruộng', ['ruộng', 'ruột', 'ruồi', 'ruốc'], 'Nghe kỹ vần uông và dấu nặng nhé!', true),
  mkTv2('tv2-w15-9', 15, 'cười', 'cười', ['cười', 'cưỡi', 'cuối', 'cưới'], 'Nghe kỹ vần ươi và dấu huyền nhé!', true),
  mkTv2('tv2-w15-10', 15, 'muốn', 'muốn', ['muốn', 'muối', 'muộn', 'muỗng'], 'Nghe kỹ vần uôn và dấu sắc nhé!', true),

  // Tuần 16 (+5 -> 10 câu: ươc, ươt, ươm, ươp, ươn, ương, oa, oe)
  mkTv2('tv2-w16-6', 16, 'vườn', 'vườn', ['vườn', 'vươn', 'vương', 'vượn'], 'Nghe kỹ vần ươn và dấu huyền nhé!', true),
  mkTv2('tv2-w16-7', 16, 'mướp', 'mướp', ['mướp', 'mướt', 'mượn', 'mương'], 'Nghe kỹ vần ươp và dấu sắc nhé!', true),
  mkTv2('tv2-w16-8', 16, 'nước', 'nước', ['nước', 'nướt', 'nướng', 'ngược'], 'Nghe kỹ vần ươc và dấu sắc nhé!', true),
  mkTv2('tv2-w16-9', 16, 'gương', 'gương', ['gương', 'gươm', 'gượng', 'vương'], 'Nghe kỹ vần ương không dấu nhé!', true),
  mkTv2('tv2-w16-10', 16, 'khỏe', 'khỏe', ['khỏe', 'khóa', 'khóe', 'khoe'], 'Nghe kỹ vần oe và dấu hỏi nhé!', true),

  // Tuần 17 (+5 -> 10 câu: oan, oăn, oat, oăt, oai, uê, uy, uân, uât, uyên, uyêt)
  mkTv2('tv2-w17-6', 17, 'tuyết', 'tuyết', ['tuyết', 'tuyền', 'tuyệt', 'toát'], 'Nghe kỹ vần uyêt và dấu sắc nhé!', true),
  mkTv2('tv2-w17-7', 17, 'ngoan', 'ngoan', ['ngoan', 'ngoặt', 'ngoài', 'ngon'], 'Nghe kỹ vần oan không dấu nhé!', true),
  mkTv2('tv2-w17-8', 17, 'xoăn', 'xoăn', ['xoăn', 'xoan', 'xoài', 'xuân'], 'Nghe kỹ vần oăn không dấu nhé!', true),
  mkTv2('tv2-w17-9', 17, 'hoạt', 'hoạt', ['hoạt', 'hoát', 'hoặt', 'hoàn'], 'Nghe kỹ vần oat và dấu nặng nhé!', true),
  mkTv2('tv2-w17-10', 17, 'thủy', 'thủy', ['thủy', 'thuế', 'thuyền', 'thúy'], 'Nghe kỹ vần uy và dấu hỏi nhé!', true),
];

// ============================================================================
// TV-3 BỔ SUNG: NỐI CHỮ VỚI HÌNH
// - Tuần 1: +5 -> 10 câu (làm quen chữ đầu qua tranh)
// - Tuần 2: +5 -> 8 câu (giới hạn chuyên môn: Tuần 2 mới học đúng 2 phụ âm đầu b, c)
// - Tuần 3–7: +7 mỗi tuần -> 10 câu/tuần (nhận diện âm đầu)
// - Tuần 8–17: +5 mỗi tuần -> 10 câu/tuần (nhận diện vần mới)
// ============================================================================
export const TV3_STD_EXTRA_HK1: WeeklyMatchLetterQuestion[] = [
  // Tuần 1 (+5 -> 10 câu)
  mkTv3Initial('tv3-w1-6', 1, '🐐', 'dê', 'd', ['d', 'b', 'c', 'o']),
  mkTv3Initial('tv3-w1-7', 1, '🐓', 'gà', 'g', ['g', 'c', 'b', 'd']),
  mkTv3Initial('tv3-w1-8', 1, '🌸', 'hoa', 'h', ['h', 'a', 'o', 'g']),
  mkTv3Initial('tv3-w1-9', 1, '🍃', 'lá', 'l', ['l', 'b', 'c', 'd']),
  mkTv3Initial('tv3-w1-10', 1, '🐱', 'mèo', 'm', ['m', 'n', 'b', 'g']),

  // Tuần 2 (+5 -> 8 câu với 8 tranh/từ quen thuộc nhất của Tuần 2: cá, bà, cà, bé, bê, ca, ba, bè)
  mkTv3Initial('tv3-w2-4', 2, '👶', 'bé', 'b', ['b', 'c', 'a', 'e']),
  mkTv3Initial('tv3-w2-5', 2, '🐄', 'bê', 'b', ['b', 'c', 'e', 'ê']),
  mkTv3Initial('tv3-w2-6', 2, '🥤', 'ca', 'c', ['c', 'b', 'a', 'ê']),
  mkTv3Initial('tv3-w2-7', 2, '👨‍🦰', 'ba', 'b', ['b', 'c', 'a', 'e']),
  mkTv3Initial('tv3-w2-8', 2, '🛶', 'bè', 'b', ['b', 'c', 'e', 'ê']),

  // Tuần 3 (+7 -> 10 câu: âm đầu b, c, d, đ và nguyên âm đứng đầu ô, ơ)
  mkTv3Initial('tv3-w3-4', 3, '🌿', 'cỏ', 'c', ['c', 'b', 'd', 'đ']),
  mkTv3Initial('tv3-w3-5', 3, '🦗', 'dế', 'd', ['d', 'đ', 'b', 'c']),
  mkTv3Initial('tv3-w3-6', 3, '🫘', 'đỗ', 'đ', ['đ', 'd', 'c', 'b']),
  mkTv3Initial('tv3-w3-7', 3, '⛵', 'đò', 'đ', ['đ', 'd', 'b', 'c']),
  mkTv3Initial('tv3-w3-8', 3, '🦢', 'cò', 'c', ['c', 'd', 'đ', 'b']),
  mkTv3Initial('tv3-w3-9', 3, '🥑', 'bơ', 'b', ['b', 'c', 'd', 'đ']),
  mkTv3Initial('tv3-w3-10', 3, '☂️', 'ô', 'ô', ['ô', 'o', 'ơ', 'e']),

  // Tuần 4 (+7 -> 10 câu: k, h, l, ch, kh + nền b, c, d, đ)
  mkTv3Initial('tv3-w4-4', 4, '🐯', 'hổ', 'h', ['h', 'k', 'l', 'ch']),
  mkTv3Initial('tv3-w4-5', 4, '⭐', 'khế', 'kh', ['kh', 'ch', 'k', 'h']),
  mkTv3Initial('tv3-w4-6', 4, '🍐', 'lê', 'l', ['l', 'h', 'k', 'd']),
  mkTv3Initial('tv3-w4-7', 4, '📏', 'kẻ', 'k', ['k', 'c', 'h', 'l']),
  mkTv3Initial('tv3-w4-8', 4, '🌊', 'hồ', 'h', ['h', 'l', 'ch', 'kh']),
  mkTv3Initial('tv3-w4-9', 4, '👧', 'chị', 'ch', ['ch', 'kh', 'c', 'h']),
  mkTv3Initial('tv3-w4-10', 4, '🥕', 'củ', 'c', ['c', 'k', 'ch', 'l']),

  // Tuần 5 (+7 -> 10 câu: m, n, g, gi, gh, nh, ng, ngh)
  mkTv3Initial('tv3-w5-4', 5, '🪑', 'ghế', 'gh', ['gh', 'g', 'gi', 'nh']),
  mkTv3Initial('tv3-w5-5', 5, '🎀', 'nơ', 'n', ['n', 'm', 'nh', 'ng']),
  mkTv3Initial('tv3-w5-6', 5, '🧢', 'mũ', 'm', ['m', 'n', 'b', 'g']),
  mkTv3Initial('tv3-w5-7', 5, '🏠', 'nhà', 'nh', ['nh', 'ng', 'ngh', 'm']),
  mkTv3Initial('tv3-w5-8', 5, '🪵', 'gỗ', 'g', ['g', 'gh', 'ng', 'gi']),
  mkTv3Initial('tv3-w5-9', 5, '🐃', 'nghé', 'ngh', ['ngh', 'ng', 'gh', 'nh']),
  mkTv3Initial('tv3-w5-10', 5, '🧺', 'giỏ', 'gi', ['gi', 'g', 'd', 'gh']),

  // Tuần 6 (+7 -> 10 câu: r, s, t, tr, th + nền c, d, m, ng)
  mkTv3Initial('tv3-w6-4', 6, '🐦', 'sẻ', 's', ['s', 'r', 't', 'tr']),
  mkTv3Initial('tv3-w6-5', 6, '🧺', 'rổ', 'r', ['r', 's', 'd', 'tr']),
  mkTv3Initial('tv3-w6-6', 6, '🪺', 'tổ', 't', ['t', 'tr', 'th', 'đ']),
  mkTv3Initial('tv3-w6-7', 6, '🥄', 'thìa', 'th', ['th', 'tr', 't', 'r']),
  mkTv3Initial('tv3-w6-8', 6, '🍉', 'dưa', 'd', ['d', 'đ', 'r', 's']),
  mkTv3Initial('tv3-w6-9', 6, '🐎', 'ngựa', 'ng', ['ng', 'ngh', 'nh', 'g']),
  mkTv3Initial('tv3-w6-10', 6, '🦀', 'cua', 'c', ['c', 'k', 't', 'r']),

  // Tuần 7 (+7 -> 10 câu: ph, qu, v, x + nền th, tr, r, s)
  mkTv3Initial('tv3-w7-4', 7, '🎁', 'quà', 'qu', ['qu', 'ph', 'v', 'x']),
  mkTv3Initial('tv3-w7-5', 7, '🐘', 'vỏ', 'v', ['v', 'x', 'r', 'ph']),
  mkTv3Initial('tv3-w7-6', 7, '🏙️', 'phố', 'ph', ['ph', 'th', 'qu', 'v']),
  mkTv3Initial('tv3-w7-7', 7, '🪣', 'xô', 'x', ['x', 's', 'v', 'ph']),
  mkTv3Initial('tv3-w7-8', 7, '🍎', 'quả', 'qu', ['qu', 'c', 'k', 'ph']),
  mkTv3Initial('tv3-w7-9', 7, '🪲', 've', 'v', ['v', 'b', 'ph', 'x']),
  mkTv3Initial('tv3-w7-10', 7, '🏡', 'quê', 'qu', ['qu', 'k', 'ph', 'v']),

  // Tuần 8 (+5 -> 10 câu vần: ân, on, ôn, in, un)
  mkTv3Rhyme('tv3-w8-6', 8, '🏟️', 'sân', 'ân', ['ân', 'an', 'ăn', 'ơn']),
  mkTv3Rhyme('tv3-w8-7', 8, '👒', 'nón', 'on', ['on', 'ôn', 'ơn', 'an']),
  mkTv3Rhyme('tv3-w8-8', 8, '🍜', 'bún', 'un', ['un', 'in', 'ôn', 'ân']),
  mkTv3Rhyme('tv3-w8-9', 8, '🕷️', 'nhện', 'ên', ['ên', 'en', 'in', 'ân']),
  mkTv3Rhyme('tv3-w8-10', 8, '🪥', 'tăm', 'ăm', ['ăm', 'am', 'âm', 'ăn']),

  // Tuần 9 (+5 -> 10 câu vần: em, êm, ai, ôi, ơi)
  mkTv3Rhyme('tv3-w9-6', 9, '🍦', 'kem', 'em', ['em', 'êm', 'im', 'om']),
  mkTv3Rhyme('tv3-w9-7', 9, '🌙', 'đêm', 'êm', ['êm', 'em', 'im', 'ôm']),
  mkTv3Rhyme('tv3-w9-8', 9, '🌼', 'mai', 'ai', ['ai', 'ay', 'ây', 'oi']),
  mkTv3Rhyme('tv3-w9-9', 9, '🍲', 'nồi', 'ôi', ['ôi', 'oi', 'ơi', 'ôm']),
  mkTv3Rhyme('tv3-w9-10', 9, '🌤️', 'trời', 'ơi', ['ơi', 'ôi', 'oi', 'ơm']),

  // Tuần 10 (+5 -> 10 câu vần: ưi, ao, au, âu, êu)
  mkTv3Rhyme('tv3-w10-6', 10, '✉️', 'gửi', 'ưi', ['ưi', 'ui', 'ưu', 'iu']),
  mkTv3Rhyme('tv3-w10-7', 10, '⭐', 'sao', 'ao', ['ao', 'eo', 'au', 'âu']),
  mkTv3Rhyme('tv3-w10-8', 10, '🥬', 'rau', 'au', ['au', 'ao', 'âu', 'iu']),
  mkTv3Rhyme('tv3-w10-9', 10, '🐃', 'trâu', 'âu', ['âu', 'au', 'ao', 'êu']),
  mkTv3Rhyme('tv3-w10-10', 10, '🧵', 'thêu', 'êu', ['êu', 'eo', 'âu', 'iu']),

  // Tuần 11 (+5 -> 10 câu vần: ac, ăc, ôc, ưc, ot, ôt)
  mkTv3Rhyme('tv3-w11-6', 11, '🧑‍⚕️', 'bác', 'ac', ['ac', 'ăc', 'âc', 'at']),
  mkTv3Rhyme('tv3-w11-7', 11, '🥤', 'cốc', 'ôc', ['ôc', 'oc', 'uc', 'ưc']),
  mkTv3Rhyme('tv3-w11-8', 11, '🦑', 'mực', 'ưc', ['ưc', 'uc', 'ôc', 'ăc']),
  mkTv3Rhyme('tv3-w11-9', 11, '🥕', 'rốt', 'ôt', ['ôt', 'ot', 'ơt', 'ôc']),
  mkTv3Rhyme('tv3-w11-10', 11, '✂️', 'cắt', 'ăt', ['ăt', 'at', 'ât', 'ăc']),

  // Tuần 12 (+5 -> 10 câu vần: êt, ưt, ap, âp, ơp)
  mkTv3Rhyme('tv3-w12-6', 12, '🧧', 'tết', 'êt', ['êt', 'et', 'it', 'ôt']),
  mkTv3Rhyme('tv3-w12-7', 12, '🍬', 'mứt', 'ưt', ['ưt', 'ut', 'it', 'ơt']),
  mkTv3Rhyme('tv3-w12-8', 12, '🚲', 'đạp', 'ap', ['ap', 'ăp', 'âp', 'op']),
  mkTv3Rhyme('tv3-w12-9', 12, '📓', 'tập', 'âp', ['âp', 'ăp', 'ap', 'ơp']),
  mkTv3Rhyme('tv3-w12-10', 12, '🏫', 'lớp', 'ơp', ['ơp', 'ôp', 'op', 'âp']),

  // Tuần 13 (+5 -> 10 câu vần: êp, up, inh, ich, ang)
  mkTv3Rhyme('tv3-w13-6', 13, '🍳', 'bếp', 'êp', ['êp', 'ep', 'ip', 'up']),
  mkTv3Rhyme('tv3-w13-7', 13, '🌷', 'búp', 'up', ['up', 'ep', 'êp', 'ip']),
  mkTv3Rhyme('tv3-w13-8', 13, '✨', 'xinh', 'inh', ['inh', 'anh', 'ênh', 'ich']),
  mkTv3Rhyme('tv3-w13-9', 13, '📅', 'lịch', 'ich', ['ich', 'ach', 'êch', 'inh']),
  mkTv3Rhyme('tv3-w13-10', 13, '📋', 'bảng', 'ang', ['ang', 'ăng', 'âng', 'anh']),

  // Tuần 14 (+5 -> 10 câu vần: ông, ung, iêng, iêt, yêu)
  mkTv3Rhyme('tv3-w14-6', 14, '🌊', 'sông', 'ông', ['ông', 'ong', 'ung', 'ưng']),
  mkTv3Rhyme('tv3-w14-7', 14, '🪣', 'thùng', 'ung', ['ung', 'ưng', 'ong', 'ông']),
  mkTv3Rhyme('tv3-w14-8', 14, '🔊', 'tiếng', 'iêng', ['iêng', 'iên', 'iêm', 'iêc']),
  mkTv3Rhyme('tv3-w14-9', 14, '✍️', 'viết', 'iêt', ['iêt', 'iên', 'iêp', 'iêu']),
  mkTv3Rhyme('tv3-w14-10', 14, '❤️', 'yêu', 'yêu', ['yêu', 'iêu', 'iên', 'iêt']),

  // Tuần 15 (+5 -> 10 câu vần: uôc, uôn, ươi, uôi, uông)
  mkTv3Rhyme('tv3-w15-6', 15, '⛏️', 'cuốc', 'uôc', ['uôc', 'uôt', 'uôm', 'uôn']),
  mkTv3Rhyme('tv3-w15-7', 15, '🍊', 'bưởi', 'ươi', ['ươi', 'ươu', 'uôi', 'uôn']),
  mkTv3Rhyme('tv3-w15-8', 15, '🌾', 'ruộng', 'uông', ['uông', 'uôn', 'uôt', 'uôc']),
  mkTv3Rhyme('tv3-w15-9', 15, '🧂', 'muối', 'uôi', ['uôi', 'ươi', 'uôm', 'uôt']),
  mkTv3Rhyme('tv3-w15-10', 15, '😊', 'cười', 'ươi', ['ươi', 'uôi', 'ươu', 'uông']),

  // Tuần 16 (+5 -> 10 câu vần: ươt, ươp, oe, ươc, ương)
  mkTv3Rhyme('tv3-w16-6', 16, '🏂', 'trượt', 'ươt', ['ươt', 'ươc', 'ươn', 'ươp']),
  mkTv3Rhyme('tv3-w16-7', 16, '🥒', 'mướp', 'ươp', ['ươp', 'ươm', 'ươt', 'ươc']),
  mkTv3Rhyme('tv3-w16-8', 16, '💪', 'khỏe', 'oe', ['oe', 'oa', 'ươn', 'ươt']),
  mkTv3Rhyme('tv3-w16-9', 16, '💧', 'nước', 'ươc', ['ươc', 'ươt', 'ương', 'ươn']),
  mkTv3Rhyme('tv3-w16-10', 16, '🪞', 'gương', 'ương', ['ương', 'ươn', 'ươm', 'ươc']),

  // Tuần 17 (+5 -> 10 câu vần: oan, oăn, oat, uy, uât)
  mkTv3Rhyme('tv3-w17-6', 17, '🔢', 'toán', 'oan', ['oan', 'oăn', 'oat', 'oai']),
  mkTv3Rhyme('tv3-w17-7', 17, '🌀', 'xoăn', 'oăn', ['oăn', 'oan', 'oăt', 'uân']),
  mkTv3Rhyme('tv3-w17-8', 17, '🎬', 'hoạt', 'oat', ['oat', 'oăt', 'oan', 'uât']),
  mkTv3Rhyme('tv3-w17-9', 17, '⚓', 'thủy', 'uy', ['uy', 'uê', 'oai', 'uân']),
  mkTv3Rhyme('tv3-w17-10', 17, '⚖️', 'luật', 'uât', ['uât', 'uân', 'oat', 'uyêt']),
];

// ============================================================================
// TV-8 BỔ SUNG: BÉ VUI GHÉP TIẾNG (Tuần 2–17: mỗi tuần đủ tròn 10 câu khác nhau)
// ============================================================================
export const TV8_STD_EXTRA_HK1: WeeklySpellingMachineQuestion[] = [
  // Tuần 2 (+6 -> 10 câu: chỉ dùng b, c + a, e, ê + ngang, huyền, sắc)
  mkTv8('tv8-w2-5', 2, 'b', 'a', 'không dấu', 'ba', ['ba', 'bà', 'ca', 'be'], '👨‍🦰'),
  mkTv8('tv8-w2-6', 2, 'c', 'a', 'không dấu', 'ca', ['ca', 'cá', 'cà', 'ba'], '🥤'),
  mkTv8('tv8-w2-7', 2, 'c', 'a', 'huyền', 'cà', ['cà', 'ca', 'cá', 'bà'], '🍆'),
  mkTv8('tv8-w2-8', 2, 'b', 'ê', 'không dấu', 'bê', ['bê', 'bế', 'bé', 'be'], '🐄'),
  mkTv8('tv8-w2-9', 2, 'b', 'e', 'huyền', 'bè', ['bè', 'bé', 'bê', 'bà'], '🛶'),
  mkTv8('tv8-w2-10', 2, 'b', 'e', 'không dấu', 'be', ['be', 'bè', 'bé', 'bê'], '🐐'),

  // Tuần 3 (+6 -> 10 câu: thêm o, ô, ơ, d, đ + đủ 6 thanh; tránh "cá cờ", "bờ đê")
  mkTv8('tv8-w3-5', 3, 'b', 'ô', 'sắc', 'bố', ['bố', 'bồ', 'bổ', 'bộ'], '👨'),
  mkTv8('tv8-w3-6', 3, 'c', 'ô', 'không dấu', 'cô', ['cô', 'cổ', 'cố', 'cò'], '👩‍🏫'),
  mkTv8('tv8-w3-7', 3, 'đ', 'ô', 'ngã', 'đỗ', ['đỗ', 'đổ', 'độ', 'đó'], '🫘'),
  mkTv8('tv8-w3-8', 3, 'd', 'ê', 'sắc', 'dế', ['dế', 'dê', 'đế', 'bế'], '🦗'),
  mkTv8('tv8-w3-9', 3, 'c', 'o', 'huyền', 'cò', ['cò', 'có', 'cỏ', 'bò'], '🦢'),
  mkTv8('tv8-w3-10', 3, 'b', 'ơ', 'không dấu', 'bơ', ['bơ', 'bờ', 'bở', 'bợ'], '🥑'),

  // Tuần 4 (+6 -> 10 câu: thêm i, k, h, l, u, ư, ch, kh)
  mkTv8('tv8-w4-5', 4, 'kh', 'i', 'hỏi', 'khỉ', ['khỉ', 'khí', 'kì', 'chỉ'], '🐒'),
  mkTv8('tv8-w4-6', 4, 'k', 'e', 'hỏi', 'kẻ', ['kẻ', 'ké', 'kể', 'kệ'], '📏'),
  mkTv8('tv8-w4-7', 4, 'l', 'ê', 'không dấu', 'lê', ['lê', 'lễ', 'lệ', 'lẻ'], '🍐'),
  mkTv8('tv8-w4-8', 4, 'h', 'ô', 'huyền', 'hồ', ['hồ', 'hổ', 'hố', 'hộ'], '🌊'),
  mkTv8('tv8-w4-9', 4, 'c', 'u', 'hỏi', 'củ', ['củ', 'cũ', 'cụ', 'cú'], '🥕'),
  mkTv8('tv8-w4-10', 4, 'ch', 'i', 'nặng', 'chị', ['chị', 'chỉ', 'chí', 'kì'], '👧'),

  // Tuần 5 (+6 -> 10 câu: thêm m, n, g, gi, gh, nh, ng, ngh)
  mkTv8('tv8-w5-5', 5, 'n', 'ơ', 'không dấu', 'nơ', ['nơ', 'nở', 'nợ', 'mơ'], '🎀'),
  mkTv8('tv8-w5-6', 5, 'm', 'u', 'ngã', 'mũ', ['mũ', 'mủ', 'mù', 'mụ'], '🧢'),
  mkTv8('tv8-w5-7', 5, 'nh', 'a', 'huyền', 'nhà', ['nhà', 'nhá', 'nhả', 'ngà'], '🏠'),
  mkTv8('tv8-w5-8', 5, 'g', 'ô', 'ngã', 'gỗ', ['gỗ', 'gổ', 'gộ', 'ngô'], '🪵'),
  mkTv8('tv8-w5-9', 5, 'ngh', 'ê', 'nặng', 'nghệ', ['nghệ', 'nghé', 'nghề', 'ghế'], '🫚'),
  mkTv8('tv8-w5-10', 5, 'gi', 'o', 'hỏi', 'giỏ', ['giỏ', 'gió', 'giò', 'dỏ'], '🧺'),

  // Tuần 6 (+6 -> 10 câu: thêm r, s, t, tr, th và vần ia, ua, ưa)
  mkTv8('tv8-w6-5', 6, 'th', 'o', 'hỏi', 'thỏ', ['thỏ', 'thở', 'thó', 'trỏ'], '🐰'),
  mkTv8('tv8-w6-6', 6, 'tr', 'e', 'không dấu', 'tre', ['tre', 'trẻ', 'che', 'thẻ'], '🎋'),
  mkTv8('tv8-w6-7', 6, 'c', 'ua', 'không dấu', 'cua', ['cua', 'của', 'cưa', 'chua'], '🦀'),
  mkTv8('tv8-w6-8', 6, 'l', 'ua', 'sắc', 'lúa', ['lúa', 'lụa', 'lửa', 'múa'], '🌾'),
  mkTv8('tv8-w6-9', 6, 'th', 'ia', 'huyền', 'thìa', ['thìa', 'thía', 'chia', 'tía'], '🥄'),
  mkTv8('tv8-w6-10', 6, 's', 'ưa', 'ngã', 'sữa', ['sữa', 'sửa', 'mưa', 'cửa'], '🥛'),

  // Tuần 7 (+6 -> 10 câu: thêm ph, qu, v, x, y)
  mkTv8('tv8-w7-5', 7, 'qu', 'a', 'huyền', 'quà', ['quà', 'quả', 'quá', 'cà'], '🎁'),
  mkTv8('tv8-w7-6', 7, 'ph', 'ô', 'sắc', 'phố', ['phố', 'phở', 'phổ', 'bố'], '🏙️'),
  mkTv8('tv8-w7-7', 7, 'qu', 'ê', 'không dấu', 'quê', ['quê', 'quế', 'về', 'phê'], '🏡'),
  mkTv8('tv8-w7-8', 7, 'x', 'ô', 'không dấu', 'xô', ['xô', 'xổ', 'xố', 'sô'], '🪣'),
  mkTv8('tv8-w7-9', 7, 'v', 'o', 'hỏi', 'vỏ', ['vỏ', 'vở', 'vò', 'vỡ'], '🐚'),
  mkTv8('tv8-w7-10', 7, 'v', 'ưa', 'huyền', 'vừa', ['vừa', 'vựa', 'dừa', 'chưa'], '👍'),

  // Tuần 8 (+5 -> 10 câu: phủ đủ vần Tuần 8)
  mkTv8('tv8-w8-6', 8, 's', 'ân', 'không dấu', 'sân', ['sân', 'săn', 'san', 'sơn'], '🏟️'),
  mkTv8('tv8-w8-7', 8, 'n', 'on', 'sắc', 'nón', ['nón', 'non', 'nôn', 'nắn'], '👒'),
  mkTv8('tv8-w8-8', 8, 'b', 'un', 'sắc', 'bún', ['bún', 'bùn', 'bán', 'bến'], '🍜'),
  mkTv8('tv8-w8-9', 8, 'n', 'âm', 'sắc', 'nấm', ['nấm', 'năm', 'nằm', 'nắm'], '🍄'),
  mkTv8('tv8-w8-10', 8, 'ch', 'in', 'sắc', 'chín', ['chín', 'chin', 'chìn', 'chùn'], '🍑'),

  // Tuần 9 (+5 -> 10 câu: phủ đủ vần Tuần 9)
  mkTv8('tv8-w9-6', 9, 'k', 'em', 'không dấu', 'kem', ['kem', 'kèm', 'kém', 'kêm'], '🍦'),
  mkTv8('tv8-w9-7', 9, 'c', 'ơm', 'không dấu', 'cơm', ['cơm', 'com', 'côm', 'còm'], '🍚'),
  mkTv8('tv8-w9-8', 9, 'đ', 'êm', 'không dấu', 'đêm', ['đêm', 'đem', 'đếm', 'đệm'], '🌙'),
  mkTv8('tv8-w9-9', 9, 'v', 'oi', 'không dấu', 'voi', ['voi', 'vòi', 'vơi', 'vôi'], '🐘'),
  mkTv8('tv8-w9-10', 9, 'tr', 'ơi', 'huyền', 'trời', ['trời', 'trồi', 'chơi', 'rơi'], '🌤️'),

  // Tuần 10 (+5 -> 10 câu: phủ đủ vần Tuần 10)
  mkTv8('tv8-w10-6', 10, 't', 'ao', 'sắc', 'táo', ['táo', 'tào', 'tảo', 'tạo'], '🍎'),
  mkTv8('tv8-w10-7', 10, 'g', 'âu', 'sắc', 'gấu', ['gấu', 'gàu', 'gầu', 'gạo'], '🐻'),
  mkTv8('tv8-w10-8', 10, 'r', 'au', 'không dấu', 'rau', ['rau', 'rao', 'râu', 'ráu'], '🥬'),
  mkTv8('tv8-w10-9', 10, 'th', 'êu', 'không dấu', 'thêu', ['thêu', 'theo', 'thầu', 'thều'], '🧵'),
  mkTv8('tv8-w10-10', 10, 'g', 'ưi', 'hỏi', 'gửi', ['gửi', 'gùi', 'ngửi', 'gữi'], '✉️'),

  // Tuần 11 (+5 -> 10 câu: phủ đủ vần Tuần 11)
  mkTv8('tv8-w11-6', 11, 'c', 'ôc', 'sắc', 'cốc', ['cốc', 'cóc', 'cúc', 'cộc'], '🥤'),
  mkTv8('tv8-w11-7', 11, 'c', 'uc', 'sắc', 'cúc', ['cúc', 'cục', 'cốc', 'cóc'], '🌼'),
  mkTv8('tv8-w11-8', 11, 'm', 'ưc', 'nặng', 'mực', ['mực', 'mục', 'mặc', 'mắc'], '🦑'),
  mkTv8('tv8-w11-9', 11, 'm', 'ăt', 'sắc', 'mắt', ['mắt', 'mặt', 'mát', 'mất'], '👀'),
  mkTv8('tv8-w11-10', 11, '', 'ơt', 'sắc', 'ớt', ['ớt', 'ót', 'ốt', 'ợt'], '🌶️'),

  // Tuần 12 (+5 -> 10 câu: phủ đủ vần Tuần 12)
  mkTv8('tv8-w12-6', 12, 'v', 'et', 'nặng', 'vẹt', ['vẹt', 'vét', 'vệt', 'vịt'], '🦜'),
  mkTv8('tv8-w12-7', 12, 'm', 'ưt', 'sắc', 'mứt', ['mứt', 'mút', 'mít', 'mất'], '🍬'),
  mkTv8('tv8-w12-8', 12, 'đ', 'ap', 'nặng', 'đạp', ['đạp', 'đáp', 'đập', 'đắp'], '🚲'),
  mkTv8('tv8-w12-9', 12, 't', 'âp', 'nặng', 'tập', ['tập', 'táp', 'tắp', 'tốp'], '📓'),
  mkTv8('tv8-w12-10', 12, 'l', 'ơp', 'sắc', 'lớp', ['lớp', 'lốp', 'lọp', 'lập'], '🏫'),

  // Tuần 13 (+5 -> 10 câu: phủ đủ vần Tuần 13)
  mkTv8('tv8-w13-6', 13, 'b', 'êp', 'sắc', 'bếp', ['bếp', 'bép', 'búp', 'bịp'], '🍳'),
  mkTv8('tv8-w13-7', 13, 'b', 'up', 'sắc', 'búp', ['búp', 'bếp', 'bíp', 'bụp'], '🌷'),
  mkTv8('tv8-w13-8', 13, '', 'êch', 'sắc', 'ếch', ['ếch', 'ách', 'ích', 'ệch'], '🐸'),
  mkTv8('tv8-w13-9', 13, 'l', 'ich', 'nặng', 'lịch', ['lịch', 'lệch', 'lạch', 'linh'], '📅'),
  mkTv8('tv8-w13-10', 13, 'tr', 'ăng', 'không dấu', 'trăng', ['trăng', 'trắng', 'trang', 'trầng'], '🌙'),

  // Tuần 14 (+5 -> 10 câu: phủ đủ vần Tuần 14)
  mkTv8('tv8-w14-6', 14, '', 'ong', 'không dấu', 'ong', ['ong', 'ông', 'óng', 'ỏng'], '🐝'),
  mkTv8('tv8-w14-7', 14, 'th', 'ung', 'huyền', 'thùng', ['thùng', 'thủng', 'thừng', 'thông'], '🪣'),
  mkTv8('tv8-w14-8', 14, 'k', 'iên', 'sắc', 'kiến', ['kiến', 'kiên', 'kiện', 'kiếm'], '🐜'),
  mkTv8('tv8-w14-9', 14, 't', 'iêng', 'sắc', 'tiếng', ['tiếng', 'tiềng', 'tiến', 'tiệc'], '🔊'),
  mkTv8('tv8-w14-10', 14, 'v', 'iêt', 'sắc', 'viết', ['viết', 'việt', 'việc', 'viên'], '✍️'),

  // Tuần 15 (+5 -> 10 câu: phủ đủ vần Tuần 15)
  mkTv8('tv8-w15-6', 15, 'h', 'ươu', 'không dấu', 'hươu', ['hươu', 'hươi', 'hưu', 'huôn'], '🦌'),
  mkTv8('tv8-w15-7', 15, 'c', 'uôc', 'sắc', 'cuốc', ['cuốc', 'cuộc', 'cuốn', 'cuối'], '⛏️'),
  mkTv8('tv8-w15-8', 15, 'm', 'uôi', 'sắc', 'muối', ['muối', 'muồi', 'muỗi', 'muộn'], '🧂'),
  mkTv8('tv8-w15-9', 15, 'r', 'uông', 'nặng', 'ruộng', ['ruộng', 'ruột', 'ruồi', 'ruốc'], '🌾'),
  mkTv8('tv8-w15-10', 15, 'c', 'ươi', 'huyền', 'cười', ['cười', 'cưới', 'cưỡi', 'cuối'], '😊'),

  // Tuần 16 (+5 -> 10 câu: phủ đủ vần Tuần 16)
  mkTv8('tv8-w16-6', 16, 'n', 'ươc', 'sắc', 'nước', ['nước', 'nướt', 'ngược', 'nướng'], '💧'),
  mkTv8('tv8-w16-7', 16, 'tr', 'ươt', 'nặng', 'trượt', ['trượt', 'trước', 'trườn', 'trường'], '🏂'),
  mkTv8('tv8-w16-8', 16, 'm', 'ươp', 'sắc', 'mướp', ['mướp', 'mướt', 'mượn', 'mương'], '🥒'),
  mkTv8('tv8-w16-9', 16, 'g', 'ương', 'không dấu', 'gương', ['gương', 'gươm', 'gượng', 'vương'], '🪞'),
  mkTv8('tv8-w16-10', 16, 'kh', 'oe', 'hỏi', 'khỏe', ['khỏe', 'khoe', 'khóe', 'khóa'], '💪'),

  // Tuần 17 (+5 -> 10 câu: phủ đủ vần Tuần 17)
  mkTv8('tv8-w17-6', 17, 'ng', 'oan', 'không dấu', 'ngoan', ['ngoan', 'ngoãn', 'ngoài', 'ngon'], '🌟'),
  mkTv8('tv8-w17-7', 17, 'x', 'oăn', 'không dấu', 'xoăn', ['xoăn', 'xoan', 'xoài', 'xuân'], '🌀'),
  mkTv8('tv8-w17-8', 17, 'h', 'oat', 'nặng', 'hoạt', ['hoạt', 'hoát', 'hoặt', 'hoàn'], '🎬'),
  mkTv8('tv8-w17-9', 17, 't', 'uyêt', 'sắc', 'tuyết', ['tuyết', 'tuyệt', 'tuyền', 'toát'], '❄️'),
  mkTv8('tv8-w17-10', 17, 'th', 'uy', 'hỏi', 'thủy', ['thủy', 'thúy', 'thuế', 'thuyền'], '⚓'),
];
