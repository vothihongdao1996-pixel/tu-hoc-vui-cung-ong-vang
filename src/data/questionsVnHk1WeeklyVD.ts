/**
 * Ngân hàng câu hỏi MỨC 3 – VẬN DỤNG (Tuần 1 – Tuần 17) – Tiếng Việt lớp 1 Học kì I
 * Bám sát tuyệt đối tài liệu phân phối chương trình PDF (trang 1–11), bộ sách Kết nối tri thức với cuộc sống.
 *
 * Phủ đủ 8 trò chơi Vận dụng độc lập:
 * - tv-21: Bé tinh mắt chọn từ
 * - tv-22: Mảnh ghép câu thần kỳ
 * - tv-23: Ong Vàng viết đúng (vận dụng chính tả c/k, g/gh, ng/ngh từ Tuần 4–17)
 * - tv-24: Đoàn tàu câu chữ
 * - tv-25: Đôi tai siêu thính
 * - tv-26: Tìm bạn cho tranh
 * - tv-27: Bé đọc tranh, hiểu câu
 * - tv-16: Hành trình tìm mật tri thức (tổng hợp theo tuần)
 *
 * Mọi tiếng, từ, câu, đáp án nhiễu đều được kiểm định không vượt quá tuần đang học.
 */

import type {
  Tv21SelectWordQuestion,
  Tv22CompleteSentenceQuestion,
  Tv23SpellingApplyQuestion,
  Tv24SentenceTrainQuestion,
  Tv25SuperEarOption,
  Tv25SuperEarQuestion,
  Tv26PicturePairItem,
  Tv26PicturePairQuestion,
  Tv27PictureSentenceQuestion,
} from './questionsVietnameseAppliedHK1';
import {
  TV16_STD_EXTRA_HK1,
  TV21_STD_EXTRA_HK1,
  TV22_STD_EXTRA_HK1,
  TV23_STD_EXTRA_HK1,
} from './questionsVnHk1StdVD1';
import {
  TV24_STD_EXTRA_HK1,
  TV25_STD_EXTRA_HK1,
  TV26_STD_EXTRA_HK1,
  TV27_STD_EXTRA_HK1,
} from './questionsVnHk1StdVD2';

export interface WeeklyTv16ChallengeQuestion {
  id: string;
  week: number;
  semester: 'hk1';
  prompt: string;
  options: string[];
  correctAnswer: string;
  hint: string;
}

const RULE_CK = 'Viết c trước a, ă, â, o, ô, ơ, u, ư. Viết k trước e, ê, i.';
const RULE_GGH = 'Viết g trước a, ă, â, o, ô, ơ, u, ư. Viết gh trước e, ê, i.';
const RULE_NGNGH = 'Viết ng trước a, ă, â, o, ô, ơ, u, ư. Viết ngh trước e, ê, i.';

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

function mk24(
  id: string,
  week: number,
  imageEmoji: string,
  scrambledWords: string[],
  correctSentence: string,
  hint: string
): Tv24SentenceTrainQuestion {
  return {
    id,
    week,
    subLevel: week <= 5 ? 1 : week <= 12 ? 2 : 3,
    topic: `Tuần ${week}: Sắp xếp các từ thành câu có nghĩa`,
    imageEmoji,
    prompt: 'Bé hãy xếp các toa tàu thành câu đúng nhé!',
    scrambledWords,
    correctSentence,
    hint,
    explanation: `Đúng rồi! Câu hoàn chỉnh là: “${correctSentence}”.`,
  };
}

function mk25(
  id: string,
  week: number,
  kind: 'audio_to_picture' | 'audio_to_word',
  audioText: string,
  correctAnswer: string,
  options: Tv25SuperEarOption[],
  hint: string
): Tv25SuperEarQuestion {
  return {
    id,
    week,
    subLevel: week <= 5 ? 1 : week <= 12 ? 2 : 3,
    topic: `Tuần ${week}: Nghe và chọn hình ảnh hoặc cách viết đúng`,
    kind,
    audioText,
    prompt:
      kind === 'audio_to_picture'
        ? 'Bé hãy lắng nghe và chọn hình ảnh phù hợp nhé!'
        : 'Bé hãy lắng nghe và chọn cách viết đúng nhé!',
    options,
    correctAnswer,
    hint,
    explanation: `Đúng rồi! Ong Vàng vừa đọc “${audioText}”.`,
  };
}

function mk26(
  id: string,
  week: number,
  pairs: Tv26PicturePairItem[],
  hint: string
): Tv26PicturePairQuestion {
  const shuffledWordOrder = [pairs[1].word, pairs[2].word, pairs[0].word];
  return {
    id,
    week,
    subLevel: week <= 5 ? 1 : week <= 12 ? 2 : 3,
    topic: `Tuần ${week}: Ghép cặp hình ảnh với tiếng, từ`,
    prompt: 'Bé hãy ghép mỗi bức tranh với thẻ tiếng phù hợp nhé!',
    pairs,
    shuffledWordOrder,
    hint,
    explanation: `Tuyệt vời! Bé đã ghép đúng cả 3 cặp: ${pairs.map((p) => p.word).join(', ')}.`,
  };
}

function mk27(
  id: string,
  week: number,
  sceneEmojis: string,
  sceneTitle: string,
  correctAnswer: string,
  options: string[],
  hint: string
): Tv27PictureSentenceQuestion {
  return {
    id,
    week,
    subLevel: week <= 5 ? 1 : week <= 12 ? 2 : 3,
    topic: `Tuần ${week}: Quan sát tranh và chọn câu mô tả đúng`,
    sceneEmojis,
    sceneTitle,
    prompt: 'Bé hãy quan sát tranh và chọn câu mô tả đúng nhé!',
    options,
    correctAnswer,
    hint,
    explanation: `Đúng rồi! Bức tranh vẽ cảnh “${correctAnswer}”.`,
  };
}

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

// ============================================================================
// TV-21: BÉ TINH MẮT CHỌN TỪ (Tuần 2–17: 32 câu)
// ============================================================================
export const TV21_WEEKLY_HK1: Tv21SelectWordQuestion[] = [
  // Tuần 2
  mk21('tv21-w2-1', 2, '🐟', 'Con vật bơi dưới nước', 'cá', ['cá', 'cà', 'ba', 'bà'], 'Tiếng có âm c ghép với a và dấu sắc.'),
  mk21('tv21-w2-2', 2, '👵', 'Người thân yêu quý', 'bà', ['bà', 'bé', 'bê', 'bè'], 'Tiếng có âm b ghép với a và dấu huyền.'),

  // Tuần 3
  mk21('tv21-w3-1', 3, '🐄', 'Con vật trên đồng cỏ', 'bò', ['bò', 'cò', 'cỏ', 'dê'], 'Con vật cho sữa, kêu ùm bò.'),
  mk21('tv21-w3-2', 3, '🐐', 'Con vật ăn lá xanh', 'dê', ['dê', 'bò', 'đỏ', 'cô'], 'Con vật có sừng, tiếng bắt đầu bằng âm d.'),

  // Tuần 4
  mk21('tv21-w4-1', 4, '🐯', 'Chúa sơn lâm trong rừng', 'hổ', ['hổ', 'chó', 'khỉ', 'cá'], 'Con vật có bộ lông vằn, tiếng bắt đầu bằng âm h.'),
  mk21('tv21-w4-2', 4, '🐵', 'Con vật leo cây giỏi', 'khỉ', ['khỉ', 'chó', 'hổ', 'lá'], 'Tiếng bắt đầu bằng âm kh và có dấu hỏi.'),

  // Tuần 5
  mk21('tv21-w5-1', 5, '🪑', 'Đồ vật để ngồi học', 'ghế gỗ', ['ghế gỗ', 'củ nghệ', 'nhà lá', 'gà mẹ'], 'Đồ dùng làm bằng gỗ có bốn chân để ngồi.'),
  mk21('tv21-w5-2', 5, '🍇', 'Chùm quả màu tím', 'nho đỏ', ['nho đỏ', 'ngô đỏ', 'lá đỏ', 'gà đỏ'], 'Loại quả mọc thành chùm, tiếng bắt đầu bằng âm nh.'),

  // Tuần 6
  mk21('tv21-w6-1', 6, '🐢', 'Con vật có mai cứng', 'chú rùa', ['chú rùa', 'chú thỏ', 'chú hổ', 'chú chó'], 'Con vật bò chậm rãi, tiếng có vần ua.'),
  mk21('tv21-w6-2', 6, '🍉', 'Quả ruột đỏ mát ngọt', 'dưa đỏ', ['dưa đỏ', 'lá mía', 'nho đỏ', 'cà chua'], 'Loại quả to tròn, tiếng đầu có vần ưa.'),

  // Tuần 7
  mk21('tv21-w7-1', 7, '🍜', 'Món ăn sáng thơm ngon', 'phở bò', ['phở bò', 'cá kho', 'chả cá', 'cà chua'], 'Món ăn có nước dùng nóng, tiếng đầu bắt đầu bằng âm ph.'),
  mk21('tv21-w7-2', 7, '📘', 'Đồ dùng học tập', 'vở ô li', ['vở ô li', 'ghế gỗ', 'xe thô sơ', 'lá cọ'], 'Quyển giấy có kẻ ô để bé tập viết.'),

  // Tuần 8
  mk21('tv21-w8-1', 8, '🍊', 'Quả tròn nhiều múi', 'quả cam', ['quả cam', 'quả na', 'quả lê', 'quả mơ'], 'Tiếng chỉ loại quả có vần am.'),
  mk21('tv21-w8-2', 8, '🪷', 'Loài hoa dưới đầm', 'lá sen', ['lá sen', 'lá mía', 'lá cọ', 'lá dứa'], 'Tiếng thứ hai có vần en.'),

  // Tuần 9
  mk21('tv21-w9-1', 9, '🐘', 'Con vật có vòi dài', 'con voi', ['con voi', 'con tôm', 'con chim', 'con cò'], 'Tiếng chỉ con vật có vần oi.'),
  mk21('tv21-w9-2', 9, '☁️', 'Trên bầu trời cao', 'đám mây', ['đám mây', 'cơn mưa', 'bờ đê', 'lá sen'], 'Tiếng thứ hai có vần ây.'),

  // Tuần 10
  mk21('tv21-w10-1', 10, '🐱', 'Con vật nuôi quen thuộc', 'con mèo', ['con mèo', 'con gấu', 'con trâu', 'con cừu'], 'Tiếng chỉ con vật có vần eo.'),
  mk21('tv21-w10-2', 10, '🍎', 'Loại quả vỏ đỏ giòn', 'quả táo', ['quả táo', 'quả cam', 'quả lê', 'quả mơ'], 'Tiếng chỉ loại quả có vần ao.'),

  // Tuần 11
  mk21('tv21-w11-1', 11, '🐿️', 'Con vật đuôi xù', 'con sóc', ['con sóc', 'con mèo', 'con gấu', 'con voi'], 'Tiếng chỉ con vật có vần oc.'),
  mk21('tv21-w11-2', 11, '🥕', 'Loại củ màu cam', 'cà rốt', ['cà rốt', 'củ cải', 'quả ớt', 'củ sắn'], 'Tiếng thứ hai có vần ôt.'),

  // Tuần 12
  mk21('tv21-w12-1', 12, '🦆', 'Con vật bơi dưới ao', 'con vịt', ['con vịt', 'con vẹt', 'con sóc', 'con gà'], 'Tiếng chỉ con vật có vần it.'),
  mk21('tv21-w12-2', 12, '🚲', 'Phương tiện hai bánh', 'xe đạp', ['xe đạp', 'xe bò', 'xe kéo', 'xe cẩu'], 'Tiếng thứ hai có vần ap.'),

  // Tuần 13
  mk21('tv21-w13-1', 13, '🐸', 'Con vật da xanh', 'con ếch', ['con ếch', 'con rùa', 'con vịt', 'con cá'], 'Tiếng chỉ con vật có vần êch.'),
  mk21('tv21-w13-2', 13, '🌙', 'Sáng trên trời đêm', 'ánh trăng', ['ánh trăng', 'đám mây', 'ngôi sao', 'cơn mưa'], 'Tiếng thứ hai có vần ăng.'),

  // Tuần 14
  mk21('tv21-w14-1', 14, '🐝', 'Loài vật chăm chỉ tìm mật', 'con ong', ['con ong', 'con kiến', 'con chim', 'con ếch'], 'Tiếng chỉ con vật có vần ong.'),
  mk21('tv21-w14-2', 14, '🪁', 'Đồ chơi bay theo gió', 'cánh diều', ['cánh diều', 'quả bóng', 'cái trống', 'con kiến'], 'Tiếng thứ hai có vần iêu.'),

  // Tuần 15
  mk21('tv21-w15-1', 15, '🍌', 'Loại quả chín vàng', 'quả chuối', ['quả chuối', 'quả bưởi', 'quả táo', 'quả cam'], 'Tiếng chỉ loại quả có vần uôi.'),
  mk21('tv21-w15-2', 15, '🦌', 'Con vật có gạc đẹp', 'con hươu', ['con hươu', 'con chuột', 'con sóc', 'con gấu'], 'Tiếng chỉ con vật có vần ươu.'),

  // Tuần 16
  mk21('tv21-w16-1', 16, '🦋', 'Côn trùng cánh sặc sỡ', 'con bướm', ['con bướm', 'con ong', 'con kiến', 'con chim'], 'Tiếng chỉ con vật có vần ươm.'),
  mk21('tv21-w16-2', 16, '📏', 'Đồ dùng kẻ đường thẳng', 'thước kẻ', ['thước kẻ', 'bút chì', 'tủ sách', 'cái cặp'], 'Tiếng đầu có vần ươc.'),

  // Tuần 17
  mk21('tv21-w17-1', 17, '🥭', 'Quả chín vàng ngọt thơm', 'quả xoài', ['quả xoài', 'quả chuối', 'quả bưởi', 'quả táo'], 'Tiếng chỉ loại quả có vần oai.'),
  mk21('tv21-w17-2', 17, '🛶', 'Lướt nhẹ trên dòng sông', 'con thuyền', ['con thuyền', 'xe đạp', 'cánh diều', 'đám mây'], 'Tiếng thứ hai có vần uyên.'),
  ...TV21_STD_EXTRA_HK1,
];

// ============================================================================
// TV-22: MẢNH GHÉP CÂU THẦN KỲ (Tuần 2–17: 32 câu)
// ============================================================================
export const TV22_WEEKLY_HK1: Tv22CompleteSentenceQuestion[] = [
  // Tuần 2
  mk22('tv22-w2-1', 2, '🤱', 'Bà', 'bé.', 'bế', ['bế', 'bè', 'cá', 'cà'], 'Hành động bà ôm em nhỏ trên tay.'),
  mk22('tv22-w2-2', 2, '👶', 'Bà bế', '.', 'bé', ['bé', 'bê', 'cá', 'cà'], 'Người nhỏ tuổi được bà yêu thương ôm ấp.'),

  // Tuần 3
  mk22('tv22-w3-1', 3, '🐄', 'Bò có', '.', 'cỏ', ['cỏ', 'cô', 'đỏ', 'dê'], 'Thức ăn màu xanh của chú bò.'),
  mk22('tv22-w3-2', 3, '👩', 'Cô bế', '.', 'bé', ['bé', 'bò', 'cỏ', 'đỗ'], 'Người nhỏ được cô bế trên tay.'),

  // Tuần 4
  mk22('tv22-w4-1', 4, '🐕', 'Chó đi bờ', '.', 'hồ', ['hồ', 'lá', 'khế', 'cá'], 'Nơi có mặt nước rộng trong công viên.'),
  mk22('tv22-w4-2', 4, '🍃', 'Chị cho bé', '.', 'khế', ['khế', 'chó', 'hổ', 'kệ'], 'Loại quả có năm múi chín vàng.'),

  // Tuần 5
  mk22('tv22-w5-1', 5, '🪑', 'Bố kê', 'gỗ.', 'ghế', ['ghế', 'gà', 'nhà', 'ngô'], 'Đồ dùng bằng gỗ dùng để ngồi.'),
  mk22('tv22-w5-2', 5, '🍇', 'Mẹ cho bé', 'đỏ.', 'nho', ['nho', 'nhà', 'gà', 'ghế'], 'Chùm quả nhỏ chín ngọt.'),

  // Tuần 6
  mk22('tv22-w6-1', 6, '🐢', 'Chú', 'bò từ từ.', 'rùa', ['rùa', 'thỏ', 'mía', 'dưa'], 'Con vật có mai cứng bước đi rất chậm.'),
  mk22('tv22-w6-2', 6, '🍉', 'Mẹ bổ', 'đỏ cho bé.', 'dưa', ['dưa', 'mưa', 'rùa', 'thỏ'], 'Loại quả mát ngọt ăn vào mùa hè.'),

  // Tuần 7
  mk22('tv22-w7-1', 7, '🍜', 'Bố mua', 'bò cho bé.', 'phở', ['phở', 'vở', 'xe', 'quà'], 'Món ăn sáng thơm ngon có nước dùng.'),
  mk22('tv22-w7-2', 7, '📘', 'Bé mở', 'ra tô chữ.', 'vở', ['vở', 'phở', 'quả', 'xe'], 'Quyển giấy ô ly dùng để viết chữ.'),

  // Tuần 8
  mk22('tv22-w8-1', 8, '🪑', 'Bé để vở lên', 'gỗ.', 'bàn', ['bàn', 'sen', 'cam', 'nấm'], 'Đồ dùng để đặt vở khi ngồi học.'),
  mk22('tv22-w8-2', 8, '🍊', 'Mẹ mua quả', 'chín đỏ.', 'cam', ['cam', 'bàn', 'sen', 'rắn'], 'Loại quả nhiều múi ngọt thanh.'),

  // Tuần 9
  mk22('tv22-w9-1', 9, '🐦', 'Đàn', 'bay trên trời mây.', 'chim', ['chim', 'tôm', 'voi', 'cơm'], 'Loài vật có cánh bay lượn trên cao.'),
  mk22('tv22-w9-2', 9, '🍲', 'Bà làm nồi', 'thơm ngon.', 'cơm', ['cơm', 'kem', 'mây', 'voi'], 'Món ăn chính trong bữa ăn hằng ngày.'),

  // Tuần 10
  mk22('tv22-w10-1', 10, '🐱', 'Chú', 'nằm ngủ bên bờ rào.', 'mèo', ['mèo', 'táo', 'sao', 'núi'], 'Con vật kêu meo meo trong nhà.'),
  mk22('tv22-w10-2', 10, '⭐', 'Đêm về, ngôi', 'nhỏ trên bầu trời.', 'sao', ['sao', 'mèo', 'rau', 'trâu'], 'Chấm sáng lấp lánh trên bầu trời đêm.'),

  // Tuần 11
  mk22('tv22-w11-1', 11, '🥣', 'Bé đặt', 'lên bàn.', 'bát', ['bát', 'sóc', 'rốt', 'ớt'], 'Đồ dùng đựng cơm trong bữa ăn.'),
  mk22('tv22-w11-2', 11, '🐿️', 'Chú', 'nâu trèo lên ngọn cây.', 'sóc', ['sóc', 'bát', 'cốc', 'cúc'], 'Con vật đuôi xù leo cây rất nhanh.'),

  // Tuần 12
  mk22('tv22-w12-1', 12, '🦆', 'Đàn', 'bơi lội trên ao.', 'vịt', ['vịt', 'vẹt', 'bút', 'hộp'], 'Con vật kêu cạp cạp biết bơi.'),
  mk22('tv22-w12-2', 12, '🎒', 'Bé đặt bút vở vào', 'da.', 'cặp', ['cặp', 'vịt', 'tết', 'đạp'], 'Đồ dùng học sinh đeo trên vai đi học.'),

  // Tuần 13
  mk22('tv22-w13-1', 13, '📖', 'Bé chăm chỉ đọc', 'mỗi tối.', 'sách', ['sách', 'ếch', 'dép', 'bánh'], 'Đồ dùng có nhiều trang chữ để tập đọc.'),
  mk22('tv22-w13-2', 13, '🌙', 'Đêm rằm, ánh', 'sáng cả sân nhà.', 'trăng', ['trăng', 'bảng', 'sách', 'dép'], 'Vầng sáng tròn dịu nhẹ trên trời đêm.'),

  // Tuần 14
  mk22('tv22-w14-1', 14, '🐝', 'Chú', 'vàng chăm chỉ tìm mật.', 'ong', ['ong', 'sông', 'biển', 'diều'], 'Loài vật chăm chỉ làm mật ngọt.'),
  mk22('tv22-w14-2', 14, '🪁', 'Cánh', 'giấy bay cao trong gió.', 'diều', ['diều', 'kiến', 'ong', 'trứng'], 'Đồ chơi thả trên đồng gió lộng.'),

  // Tuần 15
  mk22('tv22-w15-1', 15, '🍌', 'Bà mua nải', 'chín vàng.', 'chuối', ['chuối', 'chuột', 'buồm', 'chuông'], 'Loại quả mọc thành nải vị ngọt thơm.'),
  mk22('tv22-w15-2', 15, '⛵', 'Cánh', 'căng gió đi trên biển.', 'buồm', ['buồm', 'chuối', 'bưởi', 'hươu'], 'Tấm vải lớn trên tàu đón gió.'),

  // Tuần 16
  mk22('tv22-w16-1', 16, '🏫', 'Sáng nay, bé vui vẻ đến', 'học.', 'trường', ['trường', 'vườn', 'thước', 'bướm'], 'Nơi có thầy cô và bạn bè học tập.'),
  mk22('tv22-w16-2', 16, '🦋', 'Đàn', 'bay lượn bên vườn hoa.', 'bướm', ['bướm', 'thước', 'trường', 'mướp'], 'Côn trùng có cánh nhiều màu bay quanh hoa.'),

  // Tuần 17
  mk22('tv22-w17-1', 17, '🌸', 'Mùa', 'đến, trăm hoa đua nở.', 'xuân', ['xuân', 'xoài', 'huệ', 'thuyền'], 'Mùa đầu năm ấm áp có Tết đến.'),
  mk22('tv22-w17-2', 17, '🛶', 'Con', 'nhỏ trôi nhẹ trên sông.', 'thuyền', ['thuyền', 'tuyết', 'toán', 'xoài'], 'Phương tiện nổi trên mặt nước.'),
  ...TV22_STD_EXTRA_HK1,
];

// ============================================================================
// TV-23: ONG VÀNG VIẾT ĐÚNG (Tuần 4–17: 22 câu chính tả c/k, g/gh, ng/ngh)
// ============================================================================
export const TV23_WEEKLY_HK1: Tv23SpellingApplyQuestion[] = [
  // Tuần 4 (c/k — chỉ dùng âm Tuần 2–4)
  mk23('tv23-w4-1', 4, '🐟', undefined, '...á', 'cá', 'cá', ['c', 'k'], 'c', RULE_CK, 'Đúng rồi! Trước a ta viết chữ c: cá.'),
  mk23('tv23-w4-2', 4, '✏️', undefined, '...ẻ', 'kẻ', 'kẻ', ['c', 'k'], 'k', RULE_CK, 'Đúng rồi! Trước e ta viết chữ k: kẻ.'),

  // Tuần 5 (g/gh, ng/ngh — chỉ dùng âm Tuần 2–5)
  mk23('tv23-w5-1', 5, '🪑', undefined, '...ế', 'ghế', 'ghế gỗ', ['g', 'gh'], 'gh', RULE_GGH, 'Đúng rồi! Trước ê ta viết chữ gh: ghế.'),
  mk23('tv23-w5-2', 5, '🌿', 'củ ', '...ệ', 'nghệ', 'củ nghệ', ['ng', 'ngh'], 'ngh', RULE_NGNGH, 'Đúng rồi! Trước ê ta viết chữ ngh: củ nghệ.'),

  // Tuần 6 (c/k, g/gh kết hợp vần ia, ua, ưa)
  mk23('tv23-w6-1', 6, '🦀', undefined, '...ua', 'cua', 'cua đỏ', ['c', 'k'], 'c', RULE_CK, 'Đúng rồi! Trước u ta viết chữ c: cua.'),
  mk23('tv23-w6-2', 6, '👉', undefined, '...ìa', 'kìa', 'kìa', ['c', 'k'], 'k', RULE_CK, 'Đúng rồi! Trước i ta viết chữ k: kìa.'),

  // Tuần 7 (Bài 29 Luyện tập chính tả c/k, g/gh, ng/ngh — 100% âm ≤ Tuần 7)
  mk23('tv23-w7-1', 7, '📘', undefined, '...ẻ', 'kẻ', 'kẻ vở', ['c', 'k'], 'k', RULE_CK, 'Đúng rồi! Trước e ta viết chữ k: kẻ vở.'),
  mk23('tv23-w7-2', 7, '🐓', undefined, '...à', 'gà', 'gà gô', ['g', 'gh'], 'g', RULE_GGH, 'Đúng rồi! Trước a ta viết chữ g: gà gô.'),
  mk23('tv23-w7-3', 7, '🐴', undefined, '...ựa', 'ngựa', 'ngựa ô', ['ng', 'ngh'], 'ng', RULE_NGNGH, 'Đúng rồi! Trước ư ta viết chữ ng: ngựa ô.'),

  // Tuần 8–17 (1–2 câu/tuần)
  mk23('tv23-w8-1', 8, '🍊', 'quả ', '...am', 'cam', 'quả cam', ['c', 'k'], 'c', RULE_CK, 'Đúng rồi! Trước a ta viết chữ c: quả cam.'),
  mk23('tv23-w8-2', 8, '🎺', undefined, '...èn', 'kèn', 'kèn lá', ['c', 'k'], 'k', RULE_CK, 'Đúng rồi! Trước e ta viết chữ k: kèn lá.'),

  mk23('tv23-w9-1', 9, '🍦', 'que ', '...em', 'kem', 'que kem', ['c', 'k'], 'k', RULE_CK, 'Đúng rồi! Trước e ta viết chữ k: que kem.'),
  mk23('tv23-w10-1', 10, '✂️', 'cái ', '...éo', 'kéo', 'cái kéo', ['c', 'k'], 'k', RULE_CK, 'Đúng rồi! Trước e ta viết chữ k: cái kéo.'),
  mk23('tv23-w10-2', 10, '🐻', 'con ', '...ấu', 'gấu', 'con gấu', ['g', 'gh'], 'g', RULE_GGH, 'Đúng rồi! Trước â ta viết chữ g: con gấu.'),

  mk23('tv23-w11-1', 11, '🥤', 'cái ', '...ốc', 'cốc', 'cái cốc', ['c', 'k'], 'c', RULE_CK, 'Đúng rồi! Trước ô ta viết chữ c: cái cốc.'),
  mk23('tv23-w12-1', 12, '🎒', 'cái ', '...ặp', 'cặp', 'cái cặp', ['c', 'k'], 'c', RULE_CK, 'Đúng rồi! Trước ă ta viết chữ c: cái cặp.'),
  mk23('tv23-w13-1', 13, '🌿', undefined, '...ành', 'cành', 'cành cây', ['c', 'k'], 'c', RULE_CK, 'Đúng rồi! Trước a ta viết chữ c: cành cây.'),
  mk23('tv23-w14-1', 14, '🐜', 'con ', '...iến', 'kiến', 'con kiến', ['c', 'k'], 'k', RULE_CK, 'Đúng rồi! Trước i ta viết chữ k: con kiến.'),
  mk23('tv23-w15-1', 15, '⛏️', 'cái ', '...uốc', 'cuốc', 'cái cuốc', ['c', 'k'], 'c', RULE_CK, 'Đúng rồi! Trước u ta viết chữ c: cái cuốc.'),
  mk23('tv23-w16-1', 16, '🪞', 'cái ', '...ương', 'gương', 'cái gương', ['g', 'gh'], 'g', RULE_GGH, 'Đúng rồi! Trước ư ta viết chữ g: cái gương.'),
  mk23('tv23-w17-1', 17, '📖', undefined, '...ể', 'kể', 'kể chuyện', ['c', 'k'], 'k', RULE_CK, 'Đúng rồi! Trước ê ta viết chữ k: kể chuyện.'),
  mk23('tv23-w17-2', 17, '😊', undefined, '...ười', 'người', 'người ngoan', ['ng', 'ngh'], 'ng', RULE_NGNGH, 'Đúng rồi! Trước ư ta viết chữ ng: người ngoan.'),
  ...TV23_STD_EXTRA_HK1,
];

// ============================================================================
// TV-24: ĐOÀN TÀU CÂU CHỮ (Tuần 3–17: 16 câu)
// ============================================================================
export const TV24_WEEKLY_HK1: Tv24SentenceTrainQuestion[] = [
  // Tuần 3 (2 câu cụm 3 tiếng)
  mk24('tv24-w3-1', 3, '🤱', ['bé', 'Bà', 'bế'], 'Bà bế bé', 'Bắt đầu bằng từ chỉ người lớn “Bà”.'),
  mk24('tv24-w3-2', 3, '🐄', ['cỏ', 'Bò', 'có'], 'Bò có cỏ', 'Bắt đầu bằng tiếng viết hoa “Bò”.'),

  // Tuần 4
  mk24('tv24-w4-1', 4, '🍃', ['khế', 'Chị', 'cho', 'bé'], 'Chị cho bé khế', 'Bắt đầu bằng “Chị”, rồi đến hoạt động “cho bé”.'),

  // Tuần 5
  mk24('tv24-w5-1', 5, '🪑', ['gỗ', 'Bố', 'kê', 'ghế'], 'Bố kê ghế gỗ', 'Bắt đầu bằng “Bố”, rồi đến “kê ghế gỗ”.'),

  // Tuần 6
  mk24('tv24-w6-1', 6, '🍉', ['dưa', 'Mẹ', 'bổ', 'đỏ'], 'Mẹ bổ dưa đỏ', 'Bắt đầu bằng “Mẹ”, rồi đến “bổ dưa đỏ”.'),

  // Tuần 7
  mk24('tv24-w7-1', 7, '🏞️', ['Phú Thọ', 'Quê', 'bé', 'ở'], 'Quê bé ở Phú Thọ', 'Bắt đầu bằng “Quê bé”, rồi đến “ở Phú Thọ”.'),

  // Tuần 8
  mk24('tv24-w8-1', 8, '🍊', ['cam', 'Mẹ', 'mua', 'quả'], 'Mẹ mua quả cam', 'Bắt đầu bằng “Mẹ”, rồi đến “mua quả cam”.'),

  // Tuần 9
  mk24('tv24-w9-1', 9, '🐦', ['trên', 'Chú', 'chim', 'bay', 'cây'], 'Chú chim bay trên cây', 'Bắt đầu bằng “Chú chim”, rồi đến “bay trên cây”.'),

  // Tuần 10
  mk24('tv24-w10-1', 10, '🐱', ['mèo', 'Chú', 'leo', 'cây'], 'Chú mèo leo cây', 'Bắt đầu bằng “Chú mèo”.'),

  // Tuần 11
  mk24('tv24-w11-1', 11, '🥣', ['bát', 'Bé', 'đặt', 'lên', 'bàn'], 'Bé đặt bát lên bàn', 'Bắt đầu bằng “Bé”, rồi đến “đặt bát lên bàn”.'),

  // Tuần 12
  mk24('tv24-w12-1', 12, '🦆', ['ao', 'Đàn', 'vịt', 'bơi'], 'Đàn vịt bơi ao', 'Bắt đầu bằng “Đàn vịt”.'),

  // Tuần 13
  mk24('tv24-w13-1', 13, '📖', ['sách', 'Bé', 'chăm', 'đọc'], 'Bé chăm đọc sách', 'Bắt đầu bằng “Bé”, rồi đến “chăm đọc sách”.'),

  // Tuần 14
  mk24('tv24-w14-1', 14, '🪁', ['cao', 'Cánh', 'diều', 'bay'], 'Cánh diều bay cao', 'Bắt đầu bằng “Cánh diều”.'),

  // Tuần 15
  mk24('tv24-w15-1', 15, '🍌', ['chuối', 'Bà', 'mua', 'chín'], 'Bà mua chuối chín', 'Bắt đầu bằng “Bà”, rồi đến “mua chuối chín”.'),

  // Tuần 16
  mk24('tv24-w16-1', 16, '🌸', ['hoa', 'Vườn', 'rất', 'đẹp'], 'Vườn hoa rất đẹp', 'Bắt đầu bằng “Vườn hoa”.'),

  // Tuần 17
  mk24('tv24-w17-1', 17, '🛶', ['sông', 'Con', 'thuyền', 'trên'], 'Con thuyền trên sông', 'Bắt đầu bằng “Con thuyền”.'),
  ...TV24_STD_EXTRA_HK1,
];

// ============================================================================
// TV-25: ĐÔI TAI SIÊU THÍNH (Tuần 1–17: 23 câu)
// ============================================================================
export const TV25_WEEKLY_HK1: Tv25SuperEarQuestion[] = [
  // Tuần 1 (Làm quen đồ dùng học tập & trường lớp — 4 câu nghe chọn tranh)
  mk25('tv25-w1-1', 1, 'audio_to_picture', 'bút chì', 'bút chì', [
    { label: 'bút chì', emoji: '✏️' },
    { label: 'quyển vở', emoji: '📘' },
    { label: 'cặp sách', emoji: '🎒' },
    { label: 'thước kẻ', emoji: '📏' },
  ], 'Đồ dùng nhỏ dài bé cầm tay để tập tô nét cơ bản.'),
  mk25('tv25-w1-2', 1, 'audio_to_picture', 'cặp sách', 'cặp sách', [
    { label: 'cặp sách', emoji: '🎒' },
    { label: 'bút chì', emoji: '✏️' },
    { label: 'cái bảng', emoji: '📋' },
    { label: 'cái ghế', emoji: '🪑' },
  ], 'Đồ dùng bé đeo trên vai mỗi ngày đến trường.'),
  mk25('tv25-w1-3', 1, 'audio_to_picture', 'quyển vở', 'quyển vở', [
    { label: 'quyển vở', emoji: '📘' },
    { label: 'cặp sách', emoji: '🎒' },
    { label: 'thước kẻ', emoji: '📏' },
    { label: 'cái bàn', emoji: '🪑' },
  ], 'Đồ dùng có nhiều trang giấy để bé tập viết.'),
  mk25('tv25-w1-4', 1, 'audio_to_picture', 'cô giáo', 'cô giáo', [
    { label: 'cô giáo', emoji: '👩‍🏫' },
    { label: 'ngôi trường', emoji: '🏫' },
    { label: 'cặp sách', emoji: '🎒' },
    { label: 'quyển sách', emoji: '📖' },
  ], 'Người dạy em học bài ở lớp 1.'),

  // Tuần 2 (2 câu)
  mk25('tv25-w2-1', 2, 'audio_to_picture', 'cá', 'cá', [
    { label: 'cá', emoji: '🐟' },
    { label: 'cà', emoji: '🍆' },
    { label: 'bà', emoji: '👵' },
    { label: 'bé', emoji: '👶' },
  ], 'Con vật sống dưới nước.'),
  mk25('tv25-w2-2', 2, 'audio_to_word', 'bế', 'bế', [
    { label: 'bế' },
    { label: 'bê' },
    { label: 'bé' },
    { label: 'bè' },
  ], 'Chú ý nghe âm ê và dấu sắc nhé!'),

  // Tuần 3 (2 câu)
  mk25('tv25-w3-1', 3, 'audio_to_picture', 'bò', 'bò', [
    { label: 'bò', emoji: '🐄' },
    { label: 'dê', emoji: '🐐' },
    { label: 'cá', emoji: '🐟' },
    { label: 'cỏ', emoji: '🌿' },
  ], 'Con vật ăn cỏ và cho sữa.'),
  mk25('tv25-w3-2', 3, 'audio_to_word', 'đỏ', 'đỏ', [
    { label: 'đỏ' },
    { label: 'đò' },
    { label: 'đó' },
    { label: 'đỗ' },
  ], 'Lắng nghe âm đ và dấu hỏi nhé!'),

  // Tuần 4–17 (1 câu/tuần)
  mk25('tv25-w4-1', 4, 'audio_to_word', 'khỉ', 'khỉ', [{ label: 'khỉ' }, { label: 'khế' }, { label: 'chó' }, { label: 'hổ' }], 'Nghe kỹ âm kh và dấu hỏi nhé!'),
  mk25('tv25-w5-1', 5, 'audio_to_picture', 'nho', 'nho', [
    { label: 'nho', emoji: '🍇' },
    { label: 'ngô', emoji: '🌽' },
    { label: 'gà', emoji: '🐓' },
    { label: 'ghế', emoji: '🪑' },
  ], 'Loại quả màu tím mọc thành chùm.'),
  mk25('tv25-w6-1', 6, 'audio_to_word', 'mía', 'mía', [{ label: 'mía' }, { label: 'mưa' }, { label: 'mùa' }, { label: 'rùa' }], 'Nghe kỹ vần ia và dấu sắc nhé!'),
  mk25('tv25-w7-1', 7, 'audio_to_picture', 'phở', 'phở', [
    { label: 'phở', emoji: '🍜' },
    { label: 'vở', emoji: '📘' },
    { label: 'xe', emoji: '🚗' },
    { label: 'quà', emoji: '🎁' },
  ], 'Món ăn nóng hổi rất quen thuộc.'),
  mk25('tv25-w8-1', 8, 'audio_to_word', 'sen', 'sen', [{ label: 'sen' }, { label: 'sên' }, { label: 'sân' }, { label: 'sơn' }], 'Nghe kỹ vần en trong tiếng nhé!'),
  mk25('tv25-w9-1', 9, 'audio_to_word', 'tôm', 'tôm', [{ label: 'tôm' }, { label: 'cơm' }, { label: 'kem' }, { label: 'chim' }], 'Nghe kỹ vần ôm trong tiếng nhé!'),
  mk25('tv25-w10-1', 10, 'audio_to_word', 'mèo', 'mèo', [{ label: 'mèo' }, { label: 'mào' }, { label: 'màu' }, { label: 'mây' }], 'Nghe kỹ vần eo và dấu huyền nhé!'),
  mk25('tv25-w11-1', 11, 'audio_to_word', 'sóc', 'sóc', [{ label: 'sóc' }, { label: 'sốc' }, { label: 'súc' }, { label: 'sắt' }], 'Nghe kỹ vần oc kết thúc bằng c nhé!'),
  mk25('tv25-w12-1', 12, 'audio_to_word', 'vịt', 'vịt', [{ label: 'vịt' }, { label: 'vẹt' }, { label: 'vút' }, { label: 'vật' }], 'Nghe kỹ vần it và dấu nặng nhé!'),
  mk25('tv25-w13-1', 13, 'audio_to_word', 'sách', 'sách', [{ label: 'sách' }, { label: 'sạch' }, { label: 'xích' }, { label: 'bánh' }], 'Nghe kỹ vần ach và dấu sắc nhé!'),
  mk25('tv25-w14-1', 14, 'audio_to_word', 'biển', 'biển', [{ label: 'biển' }, { label: 'biến' }, { label: 'diều' }, { label: 'kiến' }], 'Nghe kỹ vần iên và dấu hỏi nhé!'),
  mk25('tv25-w15-1', 15, 'audio_to_word', 'chuối', 'chuối', [{ label: 'chuối' }, { label: 'chuột' }, { label: 'bưởi' }, { label: 'buồm' }], 'Nghe kỹ vần uôi và dấu sắc nhé!'),
  mk25('tv25-w16-1', 16, 'audio_to_word', 'bướm', 'bướm', [{ label: 'bướm' }, { label: 'thước' }, { label: 'vườn' }, { label: 'hoa' }], 'Nghe kỹ vần ươm trong tiếng nhé!'),
  mk25('tv25-w17-1', 17, 'audio_to_word', 'xoài', 'xoài', [{ label: 'xoài' }, { label: 'toán' }, { label: 'huệ' }, { label: 'xuân' }], 'Nghe kỹ vần oai và dấu huyền nhé!'),
  ...TV25_STD_EXTRA_HK1,
];

// ============================================================================
// TV-26: TÌM BẠN CHO TRANH (Tuần 1–17: 20 câu)
// ============================================================================
export const TV26_WEEKLY_HK1: Tv26PicturePairQuestion[] = [
  // Tuần 1 (Làm quen 3 câu)
  mk26('tv26-w1-1', 1, [
    { id: 'p1', emoji: '✏️', word: 'bút chì' },
    { id: 'p2', emoji: '📘', word: 'quyển vở' },
    { id: 'p3', emoji: '🎒', word: 'cặp sách' },
  ], 'Quan sát đồ dùng học tập thân quen của học sinh lớp 1 nhé!'),
  mk26('tv26-w1-2', 1, [
    { id: 'p1', emoji: '🏫', word: 'trường học' },
    { id: 'p2', emoji: '👩‍🏫', word: 'cô giáo' },
    { id: 'p3', emoji: '🪑', word: 'bàn ghế' },
  ], 'Ghép các hình ảnh quen thuộc ở trường lớp của em nhé!'),
  mk26('tv26-w1-3', 1, [
    { id: 'p1', emoji: '🐟', word: 'cá' },
    { id: 'p2', emoji: '🐄', word: 'bò' },
    { id: 'p3', emoji: '👵', word: 'bà' },
  ], 'Ghép hình ảnh quen thuộc với tiếng ngắn tương ứng nhé!'),

  // Tuần 2 (2 câu)
  mk26('tv26-w2-1', 2, [
    { id: 'p1', emoji: '🐟', word: 'cá' },
    { id: 'p2', emoji: '👵', word: 'bà' },
    { id: 'p3', emoji: '👶', word: 'bé' },
  ], 'Quan sát tranh và chọn đúng tiếng ghép từ a, b, c, e nhé!'),
  mk26('tv26-w2-2', 2, [
    { id: 'p1', emoji: '🍆', word: 'cà' },
    { id: 'p2', emoji: '🐄', word: 'bê' },
    { id: 'p3', emoji: '🪵', word: 'bè' },
  ], 'Chú ý phân biệt dấu huyền và không dấu nhé!'),

  // Tuần 3–17 (1 câu/tuần)
  mk26('tv26-w3-1', 3, [
    { id: 'p1', emoji: '🐄', word: 'bò' },
    { id: 'p2', emoji: '🌿', word: 'cỏ' },
    { id: 'p3', emoji: '🐐', word: 'dê' },
  ], 'Đọc kỹ các tiếng có o, ô, d, đ để ghép đúng tranh nhé!'),
  mk26('tv26-w4-1', 4, [
    { id: 'p1', emoji: '🍃', word: 'lá' },
    { id: 'p2', emoji: '🐶', word: 'chó' },
    { id: 'p3', emoji: '🐵', word: 'khỉ' },
  ], 'Ghép đúng tiếng chứa âm l, ch, kh nhé!'),
  mk26('tv26-w5-1', 5, [
    { id: 'p1', emoji: '🐓', word: 'gà' },
    { id: 'p2', emoji: '🍇', word: 'nho' },
    { id: 'p3', emoji: '🌽', word: 'ngô' },
  ], 'Ghép đúng tiếng chứa âm g, nh, ng nhé!'),
  mk26('tv26-w6-1', 6, [
    { id: 'p1', emoji: '🐢', word: 'rùa' },
    { id: 'p2', emoji: '🎋', word: 'mía' },
    { id: 'p3', emoji: '🍉', word: 'dưa' },
  ], 'Ghép đúng tiếng chứa vần ia, ua, ưa nhé!'),
  mk26('tv26-w7-1', 7, [
    { id: 'p1', emoji: '🍜', word: 'phở' },
    { id: 'p2', emoji: '📘', word: 'vở' },
    { id: 'p3', emoji: '🚗', word: 'xe' },
  ], 'Ghép đúng tiếng chứa âm ph, v, x nhé!'),
  mk26('tv26-w8-1', 8, [
    { id: 'p1', emoji: '🪑', word: 'bàn' },
    { id: 'p2', emoji: '🪷', word: 'sen' },
    { id: 'p3', emoji: '🍊', word: 'cam' },
  ], 'Ghép đúng tiếng chứa vần an, en, am nhé!'),
  mk26('tv26-w9-1', 9, [
    { id: 'p1', emoji: '🦐', word: 'tôm' },
    { id: 'p2', emoji: '🐦', word: 'chim' },
    { id: 'p3', emoji: '🐘', word: 'voi' },
  ], 'Ghép đúng tiếng chứa vần ôm, im, oi nhé!'),
  mk26('tv26-w10-1', 10, [
    { id: 'p1', emoji: '🍎', word: 'táo' },
    { id: 'p2', emoji: '🐱', word: 'mèo' },
    { id: 'p3', emoji: '🐻', word: 'gấu' },
  ], 'Ghép đúng tiếng chứa vần ao, eo, âu nhé!'),
  mk26('tv26-w11-1', 11, [
    { id: 'p1', emoji: '🐿️', word: 'sóc' },
    { id: 'p2', emoji: '🥣', word: 'bát' },
    { id: 'p3', emoji: '🌶️', word: 'ớt' },
  ], 'Ghép đúng tiếng chứa vần oc, at, ơt nhé!'),
  mk26('tv26-w12-1', 12, [
    { id: 'p1', emoji: '🦆', word: 'vịt' },
    { id: 'p2', emoji: '✏️', word: 'bút' },
    { id: 'p3', emoji: '🎒', word: 'cặp' },
  ], 'Ghép đúng tiếng chứa vần it, ut, ăp nhé!'),
  mk26('tv26-w13-1', 13, [
    { id: 'p1', emoji: '🎂', word: 'bánh' },
    { id: 'p2', emoji: '📖', word: 'sách' },
    { id: 'p3', emoji: '🌙', word: 'trăng' },
  ], 'Ghép đúng tiếng chứa vần anh, ach, ăng nhé!'),
  mk26('tv26-w14-1', 14, [
    { id: 'p1', emoji: '🐝', word: 'ong' },
    { id: 'p2', emoji: '🐜', word: 'kiến' },
    { id: 'p3', emoji: '🪁', word: 'diều' },
  ], 'Ghép đúng tiếng chứa vần ong, iên, iêu nhé!'),
  mk26('tv26-w15-1', 15, [
    { id: 'p1', emoji: '🍌', word: 'chuối' },
    { id: 'p2', emoji: '🐭', word: 'chuột' },
    { id: 'p3', emoji: '🍊', word: 'bưởi' },
  ], 'Ghép đúng tiếng chứa vần uôi, uôt, ươi nhé!'),
  mk26('tv26-w16-1', 16, [
    { id: 'p1', emoji: '📏', word: 'thước' },
    { id: 'p2', emoji: '🦋', word: 'bướm' },
    { id: 'p3', emoji: '🌸', word: 'hoa' },
  ], 'Ghép đúng tiếng chứa vần ươc, ươm, oa nhé!'),
  mk26('tv26-w17-1', 17, [
    { id: 'p1', emoji: '🥭', word: 'xoài' },
    { id: 'p2', emoji: '🌺', word: 'huệ' },
    { id: 'p3', emoji: '🛶', word: 'thuyền' },
  ], 'Ghép đúng tiếng chứa vần oai, uê, uyên nhé!'),
  ...TV26_STD_EXTRA_HK1,
];

// ============================================================================
// TV-27: BÉ ĐỌC TRANH, HIỂU CÂU (Tuần 3–17: 22 câu — câu ngắn 100% đúng tuần)
// ============================================================================
export const TV27_WEEKLY_HK1: Tv27PictureSentenceQuestion[] = [
  // Tuần 3 (1 câu)
  mk27('tv27-w3-1', 3, '👵 👶', 'Bà và bé', 'Bà bế bé.', ['Bà bế bé.', 'Bò có cỏ.', 'Bố đổ đỗ.'], 'Trong tranh có bà đang ôm bé.'),

  // Tuần 4 (1 câu)
  mk27('tv27-w4-1', 4, '👧 👶 ⭐', 'Chị và bé', 'Chị cho bé khế.', ['Chị cho bé khế.', 'Chó đi bờ hồ.', 'Bà có cá kho.'], 'Chị đang đưa quả khế cho bé.'),

  // Tuần 5 (1 câu)
  mk27('tv27-w5-1', 5, '👨 🪑', 'Bố kê ghế', 'Bố kê ghế gỗ.', ['Bố kê ghế gỗ.', 'Mẹ có nho đỏ.', 'Gà mẹ đẻ ổ cỏ.'], 'Trong tranh có bố và chiếc ghế gỗ.'),

  // Tuần 6 (2 câu)
  mk27('tv27-w6-1', 6, '🐢 🌿', 'Chú rùa nhỏ', 'Chú rùa bò bờ cỏ.', ['Chú rùa bò bờ cỏ.', 'Chú thỏ ngủ trưa.', 'Mẹ mua dưa đỏ.'], 'Quan sát chú rùa đang bò trên cỏ.'),
  mk27('tv27-w6-2', 6, '🌧️ 🏠', 'Mùa mưa', 'Mẹ che ô đi mưa.', ['Mẹ che ô đi mưa.', 'Bố bổ dưa đỏ.', 'Chú rùa bò từ từ.'], 'Quan sát hình ảnh trời mưa nhé!'),

  // Tuần 7 (1 câu)
  mk27('tv27-w7-1', 7, '🍜 👨 👶', 'Bữa sáng vui vẻ', 'Bố cho bé phở bò.', ['Bố cho bé phở bò.', 'Bé mở vở tô chữ.', 'Quê bé ở Phú Thọ.'], 'Trong tranh có bát phở thơm ngon.'),

  // Tuần 8 (1 câu)
  mk27('tv27-w8-1', 8, '👩 🍊', 'Mẹ đi chợ', 'Mẹ mua quả cam chín.', ['Mẹ mua quả cam chín.', 'Bé để vở lên bàn.', 'Đầm có lá sen đỏ.'], 'Trong tranh có mẹ và quả cam.'),

  // Tuần 9 (2 câu)
  mk27('tv27-w9-1', 9, '🐦 ☁️', 'Bầu trời sáng', 'Đàn chim bay trên mây.', ['Đàn chim bay trên mây.', 'Con voi đi bên bờ hồ.', 'Bà làm nồi cơm ngon.'], 'Trong tranh có đàn chim và đám mây.'),
  mk27('tv27-w9-2', 9, '👵 🍲', 'Bữa cơm nhà bà', 'Bà làm nồi cơm thơm.', ['Bà làm nồi cơm thơm.', 'Bé ăn que kem ngon.', 'Đàn chim bay trên cây.'], 'Trong tranh có bà và nồi cơm nóng.'),

  // Tuần 10 (1 câu)
  mk27('tv27-w10-1', 10, '🐱 🌳', 'Chú mèo tinh nghịch', 'Chú mèo trèo lên cây.', ['Chú mèo trèo lên cây.', 'Chú gấu ngủ bên núi.', 'Bà hái quả táo đỏ.'], 'Trong tranh có chú mèo và cái cây.'),

  // Tuần 11 (2 câu)
  mk27('tv27-w11-1', 11, '🐿️ 🌳', 'Trong khu rừng', 'Chú sóc nâu leo cây.', ['Chú sóc nâu leo cây.', 'Bé đặt bát lên bàn.', 'Bác hái cà rốt đỏ.'], 'Trong tranh có chú sóc trên cây.'),
  mk27('tv27-w11-2', 11, '👶 🥣', 'Bé giúp mẹ', 'Bé đặt bát đũa lên bàn.', ['Bé đặt bát đũa lên bàn.', 'Chú sóc ăn hạt dẻ.', 'Con mèo nằm ngủ trưa.'], 'Trong tranh có bé và những chiếc bát.'),

  // Tuần 12 (2 câu)
  mk27('tv27-w12-1', 12, '🦆 🌊', 'Ao làng yên bình', 'Đàn vịt bơi trên ao.', ['Đàn vịt bơi trên ao.', 'Bé đi xe đạp trên sân.', 'Chú vẹt đậu trên cây.'], 'Trong tranh có đàn vịt đang bơi.'),
  mk27('tv27-w12-2', 12, '🎒 ✏️', 'Chuẩn bị đi học', 'Bé đặt bút vào hộp gọn.', ['Bé đặt bút vào hộp gọn.', 'Đàn vịt bơi trên ao.', 'Bố hái quả mít chín.'], 'Trong tranh có cặp sách và chiếc bút.'),

  // Tuần 13 (2 câu)
  mk27('tv27-w13-1', 13, '📖 👶', 'Góc học tập của bé', 'Bé chăm chỉ đọc sách.', ['Bé chăm chỉ đọc sách.', 'Chú ếch nhảy trên lá sen.', 'Đêm nay ánh trăng sáng.'], 'Trong tranh có bạn nhỏ đang mở sách đọc.'),
  mk27('tv27-w13-2', 13, '🌙 🏡', 'Đêm trăng sáng', 'Ánh trăng sáng khắp sân nhà.', ['Ánh trăng sáng khắp sân nhà.', 'Bé xếp bánh lên đĩa.', 'Đôi dép để rất gọn.'], 'Trong tranh có vầng trăng sáng trên mái nhà.'),

  // Tuần 14 (2 câu)
  mk27('tv27-w14-1', 14, '🐝 🌻', 'Chú ong chăm chỉ', 'Chú ong vàng đi tìm mật.', ['Chú ong vàng đi tìm mật.', 'Cánh diều bay cao trên trời.', 'Đàn kiến tha mồi về tổ.'], 'Trong tranh có chú ong đang bay bên hoa.'),
  mk27('tv27-w14-2', 14, '🪁 ☁️', 'Chiều thả diều', 'Cánh diều bay cao trên mây.', ['Cánh diều bay cao trên mây.', 'Con sông chảy qua làng.', 'Chú ong chăm chỉ tìm mật.'], 'Trong tranh có cánh diều bay giữa bầu trời.'),

  // Tuần 15 (1 câu)
  mk27('tv27-w15-1', 15, '⛵ 🌊', 'Biển khơi rộng lớn', 'Cánh buồm căng gió trên biển.', ['Cánh buồm căng gió trên biển.', 'Bà hái quả bưởi chín.', 'Chú hươu chạy trong rừng.'], 'Trong tranh có thuyền buồm lướt sóng.'),

  // Tuần 16 (2 câu)
  mk27('tv27-w16-1', 16, '🦋 🌸', 'Vườn hoa rực rỡ', 'Đàn bướm bay bên vườn hoa.', ['Đàn bướm bay bên vườn hoa.', 'Bé cầm thước kẻ vở.', 'Em vui vẻ đến trường.'], 'Trong tranh có bướm xinh và hoa nở.'),
  mk27('tv27-w16-2', 16, '🏫 🎒', 'Buổi sáng đến trường', 'Sáng nay, em vui vẻ đến trường.', ['Sáng nay, em vui vẻ đến trường.', 'Con bướm đậu trên bông hoa.', 'Bà trồng giàn mướp xanh.'], 'Trong tranh có ngôi trường và chiếc cặp sách.'),

  // Tuần 17 (1 câu)
  mk27('tv27-w17-1', 17, '🛶 🌊', 'Trên dòng sông quê', 'Con thuyền trôi nhẹ trên sông.', ['Con thuyền trôi nhẹ trên sông.', 'Mùa xuân hoa huệ nở trắng.', 'Bé thích ăn quả xoài chín.'], 'Trong tranh có con thuyền lướt trên mặt nước.'),
  ...TV27_STD_EXTRA_HK1,
];

// ============================================================================
// TV-16: HÀNH TRÌNH TÌM MẬT TRI THỨC (Tuần 1–17: 20 câu tổng hợp theo tuần)
// ============================================================================
export const TV16_WEEKLY_HK1: WeeklyTv16ChallengeQuestion[] = [
  // Tuần 1 (Làm quen trường lớp, tư thế học tập – 3 câu)
  mk16('tv16-w1-1', 1, 'Khi ngồi viết bài ở lớp 1, em cần giữ lưng như thế nào?', 'Ngồi thẳng lưng, không tì ngực vào bàn', [
    'Ngồi thẳng lưng, không tì ngực vào bàn',
    'Cúi sát mặt xuống mặt vở',
    'Nằm bò ra bàn để viết',
    'Nghiêng người sang một bên',
  ], 'Tư thế ngồi học đúng giúp bảo vệ mắt và cột sống của em.'),
  mk16('tv16-w1-2', 1, 'Khi cô giáo giảng bài hoặc bạn đang nói, em nên làm gì?', 'Chăm chú lắng nghe và giơ tay khi muốn phát biểu', [
    'Chăm chú lắng nghe và giơ tay khi muốn phát biểu',
    'Nói chuyện riêng thật to trong lớp',
    'Chạy quanh lớp học',
    'Gấp giấy nghịch trong giờ học',
  ], 'Lắng nghe là thói quen tốt của học sinh lớp 1.'),
  mk16('tv16-w1-3', 1, 'Đồ dùng nào dưới đây giúp em đựng sách vở mang đến trường mỗi ngày?', 'Cặp sách', [
    'Cặp sách',
    'Cái gối',
    'Chiếc chổi',
    'Cái nồi',
  ], 'Mỗi sáng đi học, em đeo đồ dùng này trên vai.'),

  // Tuần 2 (2 câu)
  mk16('tv16-w2-1', 2, 'Trong các tiếng sau, tiếng nào có dấu sắc?', 'cá', ['cá', 'bà', 'cà', 'bê'], 'Dấu sắc là nét xiên từ trên phải xuống dưới trái.'),
  mk16('tv16-w2-2', 2, 'Ghép âm b với âm a và dấu huyền, ta được tiếng nào?', 'bà', ['bà', 'ba', 'bá', 'bè'], 'Đọc nhẩm: bờ - a - ba - huyền...'),

  // Tuần 3
  mk16('tv16-w3-1', 3, 'Tiếng nào dưới đây có dấu hỏi?', 'cỏ', ['cỏ', 'bò', 'bố', 'đỗ'], 'Quan sát dấu móc cong nhỏ trên chữ o nhé!'),

  // Tuần 4
  mk16('tv16-w4-1', 4, 'Đứng trước chữ e, ê, i ta viết chữ c hay chữ k?', 'k', ['k', 'c', 'h', 'l'], 'Nhớ quy tắc chính tả: k đi với e, ê, i!'),

  // Tuần 5
  mk16('tv16-w5-1', 5, 'Từ nào dưới đây viết đúng chính tả?', 'ghế gỗ', ['ghế gỗ', 'gế gỗ', 'ghế ghỗ', 'gế ghỗ'], 'Viết gh trước e, ê, i và viết g trước ô.'),

  // Tuần 6
  mk16('tv16-w6-1', 6, 'Tiếng nào dưới đây có chứa vần “ua”?', 'rùa', ['rùa', 'mía', 'mưa', 'dưa'], 'Vần ua gồm chữ u đứng trước chữ a.'),

  // Tuần 7
  mk16('tv16-w7-1', 7, 'Từ nào dưới đây viết đúng quy tắc chính tả Bài 29?', 'củ nghệ', ['củ nghệ', 'củ ngệ', 'kủ nghệ', 'kủ ngệ'], 'Trước u viết c, trước ê viết ngh.'),

  // Tuần 8
  mk16('tv16-w8-1', 8, 'Tiếng nào dưới đây có chứa vần “am”?', 'cam', ['cam', 'bàn', 'sen', 'rắn'], 'Tìm tiếng có âm a đứng trước âm m.'),

  // Tuần 9
  mk16('tv16-w9-1', 9, 'Tiếng nào dưới đây có chứa vần “im”?', 'chim', ['chim', 'tôm', 'cơm', 'mây'], 'Tìm tiếng có âm i đứng trước âm m.'),

  // Tuần 10
  mk16('tv16-w10-1', 10, 'Tiếng nào dưới đây có chứa vần “eo”?', 'mèo', ['mèo', 'táo', 'gấu', 'núi'], 'Tìm tiếng có âm e đứng trước âm o.'),

  // Tuần 11
  mk16('tv16-w11-1', 11, 'Tiếng nào dưới đây có chứa vần “at”?', 'bát', ['bát', 'sóc', 'rốt', 'cúc'], 'Tìm tiếng có âm a đứng trước âm t.'),

  // Tuần 12
  mk16('tv16-w12-1', 12, 'Tiếng nào dưới đây có chứa vần “it”?', 'vịt', ['vịt', 'vẹt', 'bút', 'cặp'], 'Tìm tiếng có âm i đứng trước âm t.'),

  // Tuần 13
  mk16('tv16-w13-1', 13, 'Tiếng nào dưới đây có chứa vần “ach”?', 'sách', ['sách', 'ếch', 'bánh', 'trăng'], 'Tìm tiếng có âm a đứng trước ch.'),

  // Tuần 14
  mk16('tv16-w14-1', 14, 'Tiếng nào dưới đây có chứa vần “iên”?', 'biển', ['biển', 'diều', 'bóng', 'sông'], 'Tìm tiếng có vần iên.'),

  // Tuần 15
  mk16('tv16-w15-1', 15, 'Tiếng nào dưới đây có chứa vần “uôi”?', 'chuối', ['chuối', 'bưởi', 'chuột', 'hươu'], 'Tìm tiếng có vần uôi.'),

  // Tuần 16
  mk16('tv16-w16-1', 16, 'Tiếng nào dưới đây có chứa vần “ương”?', 'trường', ['trường', 'vườn', 'thước', 'bướm'], 'Tìm tiếng có vần ương.'),

  // Tuần 17
  mk16('tv16-w17-1', 17, 'Tiếng nào dưới đây có chứa vần “uyên”?', 'thuyền', ['thuyền', 'tuyết', 'xoài', 'xuân'], 'Tìm tiếng có vần uyên.'),
  ...TV16_STD_EXTRA_HK1,
];
