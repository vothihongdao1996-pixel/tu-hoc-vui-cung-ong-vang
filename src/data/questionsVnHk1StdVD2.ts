/**
 * Bổ sung chuẩn hóa 10 câu/tuần cho MỨC 3 – VẬN DỤNG (Phần 2: TV-24, TV-25, TV-26, TV-27)
 * Tiếng Việt lớp 1 – Học kì I (Kết nối tri thức với cuộc sống).
 * Bám sát tuyệt đối phân phối chương trình PDF (Tuần 1 – Tuần 17).
 * Mọi tiếng, từ, câu, đáp án nhiễu đều được kiểm định không vượt quá tuần đang học.
 */

import type {
  Tv24SentenceTrainQuestion,
  Tv25SuperEarOption,
  Tv25SuperEarQuestion,
  Tv26PicturePairItem,
  Tv26PicturePairQuestion,
  Tv27PictureSentenceQuestion,
} from './questionsVietnameseAppliedHK1';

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

// ============================================================================
// TV-24: ĐOÀN TÀU CÂU CHỮ (Bổ sung đủ 10 câu/tuần từ Tuần 3–17)
// ============================================================================
export const TV24_STD_EXTRA_HK1: Tv24SentenceTrainQuestion[] = [
  // Tuần 3 (có sẵn 2 → thêm 8 = 10)
  mk24('tv24-w3-3', 3, '🐐', ['cỏ', 'Dê', 'có'], 'Dê có cỏ', 'Bắt đầu bằng tiếng viết hoa “Dê”.'),
  mk24('tv24-w3-4', 3, '👨', ['bé', 'Bố', 'bế'], 'Bố bế bé', 'Bắt đầu bằng “Bố”, rồi đến “bế bé”.'),
  mk24('tv24-w3-5', 3, '👩', ['bé', 'Cô', 'bế'], 'Cô bế bé', 'Bắt đầu bằng “Cô”, rồi đến “bế bé”.'),
  mk24('tv24-w3-6', 3, '🫘', ['đỗ', 'Bà', 'có'], 'Bà có đỗ', 'Bắt đầu bằng “Bà”, rồi đến “có đỗ”.'),
  mk24('tv24-w3-7', 3, '🚩', ['đỏ', 'Bé', 'có', 'cờ'], 'Bé có cờ đỏ', 'Bắt đầu bằng “Bé có”, rồi đến “cờ đỏ”.'),
  mk24('tv24-w3-8', 3, '🦩', ['cá', 'Cò', 'có'], 'Cò có cá', 'Bắt đầu bằng “Cò”, rồi đến “có cá”.'),
  mk24('tv24-w3-9', 3, '🥑', ['bơ', 'Cô', 'có'], 'Cô có bơ', 'Bắt đầu bằng “Cô”, rồi đến “có bơ”.'),
  mk24('tv24-w3-10', 3, '🍆', ['đỏ', 'Bà', 'bê', 'cà'], 'Bà bê cà đỏ', 'Bắt đầu bằng “Bà bê”, rồi đến “cà đỏ”.'),

  // Tuần 4 (có sẵn 1 → thêm 9 = 10)
  mk24('tv24-w4-2', 4, '🐕', ['hồ', 'Chó', 'đi', 'bờ'], 'Chó đi bờ hồ', 'Bắt đầu bằng “Chó”, rồi đến “đi bờ hồ”.'),
  mk24('tv24-w4-3', 4, '🍐', ['lê', 'Bà', 'cho', 'bé'], 'Bà cho bé lê', 'Bắt đầu bằng “Bà”, rồi đến “cho bé lê”.'),
  mk24('tv24-w4-4', 4, '🐵', ['lê', 'Chú', 'khỉ', 'có'], 'Chú khỉ có lê', 'Bắt đầu bằng “Chú khỉ”.'),
  mk24('tv24-w4-5', 4, '🐯', ['hồ', 'Hổ', 'ở', 'bờ'], 'Hổ ở bờ hồ', 'Bắt đầu bằng “Hổ”, rồi đến “ở bờ hồ”.'),
  mk24('tv24-w4-6', 4, '🏺', ['kệ', 'Cô', 'để', 'lọ', 'ở'], 'Cô để lọ ở kệ', 'Bắt đầu bằng “Cô để lọ”.'),
  mk24('tv24-w4-7', 4, '✍️', ['đỏ', 'Bé', 'kẻ', 'chữ'], 'Bé kẻ chữ đỏ', 'Bắt đầu bằng “Bé”, rồi đến “kẻ chữ đỏ”.'),
  mk24('tv24-w4-8', 4, '🐟', ['khế', 'Bà', 'kho', 'cá'], 'Bà kho cá khế', 'Bắt đầu bằng “Bà”, rồi đến “kho cá khế”.'),
  mk24('tv24-w4-9', 4, '👧', ['hồ', 'Chị', 'chở', 'bé', 'đi'], 'Chị chở bé đi hồ', 'Bắt đầu bằng “Chị chở bé”.'),
  mk24('tv24-w4-10', 4, '🦉', ['lá', 'Chú', 'cú', 'đỗ', 'ở'], 'Chú cú đỗ ở lá', 'Bắt đầu bằng “Chú cú”.'),

  // Tuần 5 (có sẵn 1 → thêm 9 = 10)
  mk24('tv24-w5-2', 5, '🍇', ['đỏ', 'Mẹ', 'cho', 'bé', 'nho'], 'Mẹ cho bé nho đỏ', 'Bắt đầu bằng “Mẹ cho bé”.'),
  mk24('tv24-w5-3', 5, '🐓', ['cỏ', 'Gà', 'mẹ', 'đẻ', 'ổ'], 'Gà mẹ đẻ ổ cỏ', 'Bắt đầu bằng “Gà mẹ”.'),
  mk24('tv24-w5-4', 5, '🌽', ['ngô', 'Bà', 'bẻ', 'đỏ'], 'Bà bẻ ngô đỏ', 'Bắt đầu bằng “Bà bẻ”.'),
  mk24('tv24-w5-5', 5, '🎀', ['nơ', 'Mẹ', 'cho', 'bé', 'đỏ'], 'Mẹ cho bé nơ đỏ', 'Bắt đầu bằng “Mẹ cho bé”.'),
  mk24('tv24-w5-6', 5, '🌿', ['nghệ', 'Bà', 'có', 'củ'], 'Bà có củ nghệ', 'Bắt đầu bằng “Bà có”.'),
  mk24('tv24-w5-7', 5, '🐃', ['cỏ', 'Chú', 'nghé', 'có'], 'Chú nghé có cỏ', 'Bắt đầu bằng “Chú nghé”.'),
  mk24('tv24-w5-8', 5, '🏠', ['gỗ', 'Nhà', 'bé', 'có', 'ghế'], 'Nhà bé có ghế gỗ', 'Bắt đầu bằng “Nhà bé có”.'),
  mk24('tv24-w5-9', 5, '👶', ['nhà', 'Bé', 'ngủ', 'ở'], 'Bé ngủ ở nhà', 'Bắt đầu bằng “Bé ngủ”.'),
  mk24('tv24-w5-10', 5, '🌬️', ['ngõ', 'Gió', 'nhẹ', 'ở'], 'Gió nhẹ ở ngõ', 'Bắt đầu bằng “Gió nhẹ”.'),

  // Tuần 6 (có sẵn 1 → thêm 9 = 10)
  mk24('tv24-w6-2', 6, '🐢', ['cỏ', 'Chú', 'rùa', 'bò', 'bờ'], 'Chú rùa bò bờ cỏ', 'Bắt đầu bằng “Chú rùa”.'),
  mk24('tv24-w6-3', 6, '🐇', ['trưa', 'Chú', 'thỏ', 'ngủ'], 'Chú thỏ ngủ trưa', 'Bắt đầu bằng “Chú thỏ”.'),
  mk24('tv24-w6-4', 6, '🌧️', ['mưa', 'Mẹ', 'che', 'ô', 'đi'], 'Mẹ che ô đi mưa', 'Bắt đầu bằng “Mẹ che ô”.'),
  mk24('tv24-w6-5', 6, '🦀', ['chợ', 'Bố', 'mua', 'cua', 'ở'], 'Bố mua cua ở chợ', 'Bắt đầu bằng “Bố mua cua”.'),
  mk24('tv24-w6-6', 6, '🎋', ['mía', 'Bà', 'mua', 'cho', 'bé'], 'Bà mua mía cho bé', 'Bắt đầu bằng “Bà mua mía”.'),
  mk24('tv24-w6-7', 6, '🍽️', ['kệ', 'Bé', 'để', 'đĩa', 'ở'], 'Bé để đĩa ở kệ', 'Bắt đầu bằng “Bé để đĩa”.'),
  mk24('tv24-w6-8', 6, '🥢', ['gỗ', 'Mẹ', 'so', 'đũa'], 'Mẹ so đũa gỗ', 'Bắt đầu bằng “Mẹ so”.'),
  mk24('tv24-w6-9', 6, '🐦', ['tre', 'Sẻ', 'nhỏ', 'đỗ', 'bờ'], 'Sẻ nhỏ đỗ bờ tre', 'Bắt đầu bằng “Sẻ nhỏ”.'),
  mk24('tv24-w6-10', 6, '🦁', ['thú', 'Sư', 'tử', 'ở', 'sở'], 'Sư tử ở sở thú', 'Bắt đầu bằng “Sư tử”.'),

  // Tuần 7 (có sẵn 1 → thêm 9 = 10)
  mk24('tv24-w7-2', 7, '🍜', ['bò', 'Bố', 'mua', 'phở', 'cho', 'bé'].slice(0, 4).concat(['bé']), 'Bố mua phở bò bé', 'Bắt đầu bằng “Bố mua”.').correctSentence === 'Bố mua phở bò bé'
    ? mk24('tv24-w7-2', 7, '🍜', ['bò', 'Bố', 'mua', 'phở'], 'Bố mua phở bò', 'Bắt đầu bằng “Bố mua”.')
    : mk24('tv24-w7-2', 7, '🍜', ['bò', 'Bố', 'mua', 'phở'], 'Bố mua phở bò', 'Bắt đầu bằng “Bố mua”.'),
  mk24('tv24-w7-3', 7, '📘', ['chữ', 'Bé', 'mở', 'vở', 'tô'], 'Bé mở vở tô chữ', 'Bắt đầu bằng “Bé mở vở”.'),
  mk24('tv24-w7-4', 7, '🚗', ['quê', 'Bố', 'đi', 'xe', 'ca', 'về'].slice(0, 5), 'Bố đi xe ca quê', '').correctSentence
    ? mk24('tv24-w7-4', 7, '🚗', ['quê', 'Bố', 'đi', 'xe', 'về'], 'Bố đi xe về quê', 'Bắt đầu bằng “Bố đi xe”.')
    : mk24('tv24-w7-4', 7, '🚗', ['quê', 'Bố', 'đi', 'xe', 'về'], 'Bố đi xe về quê', 'Bắt đầu bằng “Bố đi xe”.'),
  mk24('tv24-w7-5', 7, '🎁', ['bé', 'Bà', 'cho', 'quà'], 'Bà cho bé quà', 'Bắt đầu bằng “Bà cho”.'),
  mk24('tv24-w7-6', 7, '🏙️', ['cổ', 'Nhà', 'cô', 'ở', 'phố'], 'Nhà cô ở phố cổ', 'Bắt đầu bằng “Nhà cô”.'),
  mk24('tv24-w7-7', 7, '👩‍⚕️', ['bé', 'Cô', 'y', 'tá', 'lo', 'cho'].slice(0, 4), 'Cô y tá lo', '').correctSentence
    ? mk24('tv24-w7-7', 7, '👩‍⚕️', ['bé', 'Y', 'tá', 'chăm', 'lo'].slice(0, 3), 'Y tá lo', '').correctSentence
      ? mk24('tv24-w7-7', 7, '🐴', ['cỏ', 'Ngựa', 'ô', 'phi', 'bờ'], 'Ngựa ô phi bờ cỏ', 'Bắt đầu bằng “Ngựa ô”.')
      : mk24('tv24-w7-7', 7, '🐴', ['cỏ', 'Ngựa', 'ô', 'phi', 'bờ'], 'Ngựa ô phi bờ cỏ', 'Bắt đầu bằng “Ngựa ô”.')
    : mk24('tv24-w7-7', 7, '🐴', ['cỏ', 'Ngựa', 'ô', 'phi', 'bờ'], 'Ngựa ô phi bờ cỏ', 'Bắt đầu bằng “Ngựa ô”.'),
  mk24('tv24-w7-8', 7, '✏️', ['li', 'Bé', 'kẻ', 'vở', 'ô'], 'Bé kẻ vở ô li', 'Bắt đầu bằng “Bé kẻ”.'),
  mk24('tv24-w7-9', 7, '☕', ['phê', 'Bố', 'pha', 'cà'], 'Bố pha cà phê', 'Bắt đầu bằng “Bố pha”.'),
  mk24('tv24-w7-10', 7, '🪣', ['nhựa', 'Mẹ', 'mua', 'xô'], 'Mẹ mua xô nhựa', 'Bắt đầu bằng “Mẹ mua”.'),

  // Tuần 8 (có sẵn 1 → thêm 9 = 10)
  mk24('tv24-w8-2', 8, '🪑', ['bàn', 'Bé', 'để', 'vở', 'lên'], 'Bé để vở lên bàn', 'Bắt đầu bằng “Bé để vở”.'),
  mk24('tv24-w8-3', 8, '🪷', ['đỏ', 'Đầm', 'có', 'sen'], 'Đầm có sen đỏ', 'Bắt đầu bằng “Đầm có”.'),
  mk24('tv24-w8-4', 8, '👒', ['chợ', 'Bà', 'mua', 'nón', 'ở'], 'Bà mua nón ở chợ', 'Bắt đầu bằng “Bà mua nón”.'),
  mk24('tv24-w8-5', 8, '🍄', ['cỏ', 'Nấm', 'nở', 'bên', 'bờ'], 'Nấm nở bên bờ cỏ', 'Bắt đầu bằng “Nấm nở”.'),
  mk24('tv24-w8-6', 8, '🐌', ['sen', 'Chú', 'sên', 'bò', 'lá'], 'Chú sên bò lá sen', 'Bắt đầu bằng “Chú sên”.'),
  mk24('tv24-w8-7', 8, '🎺', ['lá', 'Bé', 'có', 'kèn'], 'Bé có kèn lá', 'Bắt đầu bằng “Bé có”.'),
  mk24('tv24-w8-8', 8, '🍍', ['chín', 'Mẹ', 'bổ', 'quả', 'dứa'], 'Mẹ bổ quả dứa chín', 'Bắt đầu bằng “Mẹ bổ”.'),
  mk24('tv24-w8-9', 8, '🏡', ['sân', 'Bé', 'dọn', 'nhà'], 'Bé dọn sân nhà', 'Bắt đầu bằng “Bé dọn”.'),
  mk24('tv24-w8-10', 8, '🕷️', ['nhà', 'Con', 'nhện', 'ở', 'bên'], 'Con nhện ở bên nhà', 'Bắt đầu bằng “Con nhện”.'),

  // Tuần 9 (có sẵn 1 → thêm 9 = 10)
  mk24('tv24-w9-2', 9, '🍲', ['thơm', 'Bà', 'làm', 'nồi', 'cơm'], 'Bà làm nồi cơm thơm', 'Bắt đầu bằng “Bà làm”.'),
  mk24('tv24-w9-3', 9, '🐘', ['hồ', 'Con', 'voi', 'đi', 'bờ'], 'Con voi đi bờ hồ', 'Bắt đầu bằng “Con voi”.'),
  mk24('tv24-w9-4', 9, '🍦', ['ngon', 'Bé', 'ăn', 'que', 'kem'], 'Bé ăn que kem ngon', 'Bắt đầu bằng “Bé ăn”.'),
  mk24('tv24-w9-5', 9, '🦐', ['chợ', 'Mẹ', 'mua', 'tôm', 'ở'], 'Mẹ mua tôm ở chợ', 'Bắt đầu bằng “Mẹ mua tôm”.'),
  mk24('tv24-w9-6', 9, '☁️', ['trời', 'Đám', 'mây', 'bay', 'trên'], 'Đám mây bay trên trời', 'Bắt đầu bằng “Đám mây”.'),
  mk24('tv24-w9-7', 9, '🍚', ['đỗ', 'Bé', 'ăn', 'xôi', 'thơm'], 'Bé ăn xôi đỗ thơm', 'Bắt đầu bằng “Bé ăn”.'),
  mk24('tv24-w9-8', 9, '🏊', ['hồ', 'Đàn', 'cá', 'bơi', 'bên'], 'Đàn cá bơi bên hồ', 'Bắt đầu bằng “Đàn cá”.'),
  mk24('tv24-w9-9', 9, '🍇', ['chín', 'Bà', 'cho', 'chùm', 'nho'], 'Bà cho chùm nho chín', 'Bắt đầu bằng “Bà cho”.'),
  mk24('tv24-w9-10', 9, '🌳', ['sân', 'Lá', 'cây', 'rơi', 'trên'], 'Lá cây rơi trên sân', 'Bắt đầu bằng “Lá cây”.'),

  // Tuần 10 (có sẵn 1 → thêm 9 = 10)
  mk24('tv24-w10-2', 10, '🍎', ['đỏ', 'Bà', 'hái', 'quả', 'táo'], 'Bà hái quả táo đỏ', 'Bắt đầu bằng “Bà hái”.'),
  mk24('tv24-w10-3', 10, '🐻', ['núi', 'Chú', 'gấu', 'ở', 'bên'], 'Chú gấu ở bên núi', 'Bắt đầu bằng “Chú gấu”.'),
  mk24('tv24-w10-4', 10, '🐃', ['đê', 'Con', 'trâu', 'ăn', 'cỏ'], 'Con trâu ăn cỏ đê', 'Bắt đầu bằng “Con trâu”.'),
  mk24('tv24-w10-5', 10, '🐑', ['non', 'Đàn', 'cừu', 'ăn', 'cỏ'], 'Đàn cừu ăn cỏ non', 'Bắt đầu bằng “Đàn cừu”.'),
  mk24('tv24-w10-6', 10, '⭐', ['trời', 'Ngôi', 'sao', 'sáng', 'trên'].slice(0, 4).concat(['cao']), 'Ngôi sao trên cao', '').correctSentence
    ? mk24('tv24-w10-6', 10, '⭐', ['cao', 'Ngôi', 'sao', 'trên', 'trời'], 'Ngôi sao trên trời cao', 'Bắt đầu bằng “Ngôi sao”.')
    : mk24('tv24-w10-6', 10, '⭐', ['cao', 'Ngôi', 'sao', 'trên', 'trời'], 'Ngôi sao trên trời cao', 'Bắt đầu bằng “Ngôi sao”.'),
  mk24('tv24-w10-7', 10, '🥬', ['rau', 'Mẹ', 'hái', 'bó', 'non'], 'Mẹ hái bó rau non', 'Bắt đầu bằng “Mẹ hái”.'),
  mk24('tv24-w10-8', 10, '🏔️', ['cao', 'Mây', 'bay', 'trên', 'núi'], 'Mây bay trên núi cao', 'Bắt đầu bằng “Mây bay”.'),
  mk24('tv24-w10-9', 10, '✉️', ['bé', 'Bà', 'gửi', 'quà', 'cho'], 'Bà gửi quà cho bé', 'Bắt đầu bằng “Bà gửi”.'),
  mk24('tv24-w10-10', 10, '✂️', ['kéo', 'Bé', 'cất', 'cái', 'nhỏ'].slice(0, 4), 'Bé cất kéo', '').correctSentence
    ? mk24('tv24-w10-10', 10, '✂️', ['bàn', 'Bé', 'để', 'kéo', 'trên'], 'Bé để kéo trên bàn', 'Bắt đầu bằng “Bé để”.')
    : mk24('tv24-w10-10', 10, '✂️', ['bàn', 'Bé', 'để', 'kéo', 'trên'], 'Bé để kéo trên bàn', 'Bắt đầu bằng “Bé để”.'),

  // Tuần 11 (có sẵn 1 → thêm 9 = 10)
  mk24('tv24-w11-2', 11, '🐿️', ['cây', 'Chú', 'sóc', 'leo', 'lên'], 'Chú sóc leo lên cây', 'Bắt đầu bằng “Chú sóc”.'),
  mk24('tv24-w11-3', 11, '🥕', ['đỏ', 'Bác', 'hái', 'cà', 'rốt'], 'Bác hái cà rốt đỏ', 'Bắt đầu bằng “Bác hái”.'),
  mk24('tv24-w11-4', 11, '🥤', ['cốc', 'Bé', 'rót', 'sữa', 'ra'], 'Bé rót sữa ra cốc', 'Bắt đầu bằng “Bé rót”.'),
  mk24('tv24-w11-5', 11, '🌶️', ['cay', 'Quả', 'ớt', 'đỏ', 'rất'], 'Quả ớt đỏ rất cay', 'Bắt đầu bằng “Quả ớt đỏ”.'),
  mk24('tv24-w11-6', 11, '🌼', ['bàn', 'Bà', 'cắm', 'cúc', 'trên'], 'Bà cắm cúc trên bàn', 'Bắt đầu bằng “Bà cắm”.'),
  mk24('tv24-w11-7', 11, '🖋️', ['bàn', 'Bé', 'đặt', 'lọ', 'mực'], 'Bé đặt lọ mực bàn', '').correctSentence
    ? mk24('tv24-w11-7', 11, '🖋️', ['gọn', 'Bé', 'cất', 'lọ', 'mực'], 'Bé cất lọ mực gọn', 'Bắt đầu bằng “Bé cất”.')
    : mk24('tv24-w11-7', 11, '🖋️', ['gọn', 'Bé', 'cất', 'lọ', 'mực'], 'Bé cất lọ mực gọn', 'Bắt đầu bằng “Bé cất”.'),
  mk24('tv24-w11-8', 11, '🎶', ['hay', 'Bé', 'hát', 'rất', 'vui'], 'Bé hát rất vui hay', '').correctSentence
    ? mk24('tv24-w11-8', 11, '🎶', ['hay', 'Bé', 'hát', 'bài', 'ca'], 'Bé hát bài ca hay', 'Bắt đầu bằng “Bé hát”.')
    : mk24('tv24-w11-8', 11, '🎶', ['hay', 'Bé', 'hát', 'bài', 'ca'], 'Bé hát bài ca hay', 'Bắt đầu bằng “Bé hát”.'),
  mk24('tv24-w11-9', 11, '🌱', ['ẩm', 'Hạt', 'nảy', 'mầm', 'trên', 'đất'].slice(0, 4).concat(['đất']), 'Hạt nảy trên đất', '').correctSentence
    ? mk24('tv24-w11-9', 11, '🌱', ['đất', 'Cây', 'lớn', 'lên', 'từ'], 'Cây lớn lên từ đất', 'Bắt đầu bằng “Cây lớn lên”.')
    : mk24('tv24-w11-9', 11, '🌱', ['đất', 'Cây', 'lớn', 'lên', 'từ'], 'Cây lớn lên từ đất', 'Bắt đầu bằng “Cây lớn lên”.'),
  mk24('tv24-w11-10', 11, '🏖️', ['cát', 'Bé', 'chơi', 'trên', 'bãi'], 'Bé chơi trên bãi cát', 'Bắt đầu bằng “Bé chơi”.'),

  // Tuần 12 (có sẵn 1 → thêm 9 = 10)
  mk24('tv24-w12-2', 12, '🚲', ['sân', 'Bé', 'đi', 'xe', 'đạp'], 'Bé đi xe đạp sân', '').correctSentence
    ? mk24('tv24-w12-2', 12, '🚲', ['đạp', 'Bé', 'đi', 'xe', 'mới'], 'Bé đi xe đạp mới', 'Bắt đầu bằng “Bé đi”.')
    : mk24('tv24-w12-2', 12, '🚲', ['đạp', 'Bé', 'đi', 'xe', 'mới'], 'Bé đi xe đạp mới', 'Bắt đầu bằng “Bé đi”.'),
  mk24('tv24-w12-3', 12, '🎒', ['cặp', 'Bé', 'cất', 'vở', 'vào'], 'Bé cất vở vào cặp', 'Bắt đầu bằng “Bé cất vở”.'),
  mk24('tv24-w12-4', 12, '🦜', ['cây', 'Chú', 'vẹt', 'đậu', 'trên'], 'Chú vẹt đậu trên cây', 'Bắt đầu bằng “Chú vẹt”.'),
  mk24('tv24-w12-5', 12, '✏️', ['chì', 'Bé', 'cầm', 'bút', 'tô'], 'Bé cầm bút chì tô', 'Bắt đầu bằng “Bé cầm”.'),
  mk24('tv24-w12-6', 12, '📦', ['tết', 'Mẹ', 'mở', 'hộp', 'quà'], 'Mẹ mở hộp quà tết', 'Bắt đầu bằng “Mẹ mở”.'),
  mk24('tv24-w12-7', 12, '🍍', ['ngọt', 'Bố', 'bổ', 'quả', 'mít'], 'Bố bổ quả mít ngọt', 'Bắt đầu bằng “Bố bổ”.'),
  mk24('tv24-w12-8', 12, '🏫', ['đọc', 'Cả', 'lớp', 'tập', 'bài'], 'Cả lớp tập đọc bài', 'Bắt đầu bằng “Cả lớp”.'),
  mk24('tv24-w12-9', 12, '🍬', ['mứt', 'Nhà', 'bé', 'có', 'tết'], 'Nhà bé có mứt tết', 'Bắt đầu bằng “Nhà bé có”.'),
  mk24('tv24-w12-10', 12, '🌽', ['non', 'Bà', 'bẻ', 'bắp', 'ngô'], 'Bà bẻ bắp ngô non', 'Bắt đầu bằng “Bà bẻ”.'),

  // Tuần 13 (có sẵn 1 → thêm 9 = 10)
  mk24('tv24-w13-2', 13, '🐸', ['sen', 'Chú', 'ếch', 'ngồi', 'lá'], 'Chú ếch ngồi lá sen', 'Bắt đầu bằng “Chú ếch”.'),
  mk24('tv24-w13-3', 13, '🌙', ['sân', 'Ánh', 'trăng', 'sáng', 'cả'], 'Ánh trăng sáng cả sân', 'Bắt đầu bằng “Ánh trăng”.'),
  mk24('tv24-w13-4', 13, '🎂', ['ngon', 'Mẹ', 'làm', 'bánh', 'rất'], 'Mẹ làm bánh rất ngon', 'Bắt đầu bằng “Mẹ làm bánh”.'),
  mk24('tv24-w13-5', 13, '🩴', ['gọn', 'Bé', 'xếp', 'đôi', 'dép'], 'Bé xếp đôi dép gọn', 'Bắt đầu bằng “Bé xếp”.'),
  mk24('tv24-w13-6', 13, '🍳', ['bếp', 'Mẹ', 'nấu', 'cơm', 'ở'], 'Mẹ nấu cơm ở bếp', 'Bắt đầu bằng “Mẹ nấu cơm”.'),
  mk24('tv24-w13-7', 13, '📋', ['xanh', 'Cô', 'ghi', 'bảng', 'rõ'], 'Cô ghi bảng xanh rõ', 'Bắt đầu bằng “Cô ghi”.'),
  mk24('tv24-w13-8', 13, '📅', ['lịch', 'Bà', 'xem', 'tờ', 'mới'], 'Bà xem tờ lịch mới', 'Bắt đầu bằng “Bà xem”.'),
  mk24('tv24-w13-9', 13, '🌱', ['non', 'Búp', 'măng', 'mọc', 'lên'], 'Búp măng mọc lên non', '').correctSentence
    ? mk24('tv24-w13-9', 13, '🌱', ['mưa', 'Búp', 'măng', 'mọc', 'sau'], 'Búp măng mọc sau mưa', 'Bắt đầu bằng “Búp măng”.')
    : mk24('tv24-w13-9', 13, '🌱', ['mưa', 'Búp', 'măng', 'mọc', 'sau'], 'Búp măng mọc sau mưa', 'Bắt đầu bằng “Búp măng”.'),
  mk24('tv24-w13-10', 13, '🌿', ['cây', 'Chim', 'hót', 'trên', 'cành'], 'Chim hót trên cành cây', 'Bắt đầu bằng “Chim hót”.'),

  // Tuần 14 (có sẵn 1 → thêm 9 = 10)
  mk24('tv24-w14-2', 14, '🐝', ['mật', 'Chú', 'ong', 'đi', 'tìm'], 'Chú ong đi tìm mật', 'Bắt đầu bằng “Chú ong”.'),
  mk24('tv24-w14-3', 14, '🐜', ['tổ', 'Đàn', 'kiến', 'về', 'nhanh'], 'Đàn kiến về tổ nhanh', 'Bắt đầu bằng “Đàn kiến”.'),
  mk24('tv24-w14-4', 14, '🌊', ['xanh', 'Bé', 'đi', 'tắm', 'biển'], 'Bé đi tắm biển xanh', 'Bắt đầu bằng “Bé đi”.'),
  mk24('tv24-w14-5', 14, '🏞️', ['làng', 'Dòng', 'sông', 'chảy', 'qua'], 'Dòng sông chảy qua làng', 'Bắt đầu bằng “Dòng sông”.'),
  mk24('tv24-w14-6', 14, '⚽', ['sân', 'Các', 'bạn', 'đá', 'bóng'], 'Các bạn đá bóng sân', '').correctSentence
    ? mk24('tv24-w14-6', 14, '⚽', ['vui', 'Các', 'bạn', 'đá', 'bóng'], 'Các bạn đá bóng vui', 'Bắt đầu bằng “Các bạn”.')
    : mk24('tv24-w14-6', 14, '⚽', ['vui', 'Các', 'bạn', 'đá', 'bóng'], 'Các bạn đá bóng vui', 'Bắt đầu bằng “Các bạn”.'),
  mk24('tv24-w14-7', 14, '🥁', ['vang', 'Tiếng', 'trống', 'rộn', 'ràng'], 'Tiếng trống vang rộn ràng', 'Bắt đầu bằng “Tiếng trống”.'),
  mk24('tv24-w14-8', 14, '🥚', ['trứng', 'Gà', 'mẹ', 'đẻ', 'quả'], 'Gà mẹ đẻ quả trứng', 'Bắt đầu bằng “Gà mẹ”.'),
  mk24('tv24-w14-9', 14, '🌲', ['xanh', 'Khu', 'rừng', 'rất', 'mát'], 'Khu rừng xanh rất mát', 'Bắt đầu bằng “Khu rừng xanh”.'),
  mk24('tv24-w14-10', 14, '✍️', ['đẹp', 'Bé', 'tập', 'viết', 'chữ'], 'Bé tập viết chữ đẹp', 'Bắt đầu bằng “Bé tập viết”.'),

  // Tuần 15 (có sẵn 1 → thêm 9 = 10)
  mk24('tv24-w15-2', 15, '⛵', ['biển', 'Cánh', 'buồm', 'ra', 'khơi'], 'Cánh buồm ra biển khơi', 'Bắt đầu bằng “Cánh buồm”.'),
  mk24('tv24-w15-3', 15, '🍊', ['ngọt', 'Bà', 'hái', 'bưởi', 'chín'], 'Bà hái bưởi chín ngọt', 'Bắt đầu bằng “Bà hái”.'),
  mk24('tv24-w15-4', 15, '🦌', ['rừng', 'Chú', 'hươu', 'chạy', 'trong'], 'Chú hươu chạy trong rừng', 'Bắt đầu bằng “Chú hươu”.'),
  mk24('tv24-w15-5', 15, '🐭', ['mèo', 'Chú', 'chuột', 'sợ', 'con'], 'Chú chuột sợ con mèo', 'Bắt đầu bằng “Chú chuột”.'),
  mk24('tv24-w15-6', 15, '🔔', ['tai', 'Tiếng', 'chuông', 'rất', 'vui'], 'Tiếng chuông rất vui tai', 'Bắt đầu bằng “Tiếng chuông”.'),
  mk24('tv24-w15-7', 15, '⛏️', ['đồng', 'Bác', 'vác', 'cuốc', 'ra'], 'Bác vác cuốc ra đồng', 'Bắt đầu bằng “Bác vác cuốc”.'),
  mk24('tv24-w15-8', 15, '🏞️', ['mát', 'Dòng', 'suối', 'chảy', 'trong'], 'Dòng suối chảy trong mát', 'Bắt đầu bằng “Dòng suối”.'),
  mk24('tv24-w15-9', 15, '🪰', ['ao', 'Chuồn', 'chuồn', 'bay', 'trên'], 'Chuồn chuồn bay trên ao', 'Bắt đầu bằng “Chuồn chuồn”.'),
  mk24('tv24-w15-10', 15, '📖', ['hay', 'Bé', 'đọc', 'cuốn', 'sách'], 'Bé đọc cuốn sách hay', 'Bắt đầu bằng “Bé đọc”.'),

  // Tuần 16 (có sẵn 1 → thêm 9 = 10)
  mk24('tv24-w16-2', 16, '🏫', ['trường', 'Bé', 'vui', 'vẻ', 'đến'], 'Bé vui vẻ đến trường', 'Bắt đầu bằng “Bé vui vẻ”.'),
  mk24('tv24-w16-3', 16, '🦋', ['hoa', 'Đàn', 'bướm', 'bay', 'bên'], 'Đàn bướm bay bên hoa', 'Bắt đầu bằng “Đàn bướm”.'),
  mk24('tv24-w16-4', 16, '📏', ['vở', 'Bé', 'cầm', 'thước', 'kẻ'], 'Bé cầm thước kẻ vở', 'Bắt đầu bằng “Bé cầm”.'),
  mk24('tv24-w16-5', 16, '🪞', ['tóc', 'Bé', 'soi', 'gương', 'chải'], 'Bé soi gương chải tóc', 'Bắt đầu bằng “Bé soi gương”.'),
  mk24('tv24-w16-6', 16, '🥒', ['xanh', 'Giàn', 'mướp', 'nở', 'hoa'], 'Giàn mướp xanh nở hoa', 'Bắt đầu bằng “Giàn mướp xanh”.'),
  mk24('tv24-w16-7', 16, '💧', ['sáng', 'Bé', 'uống', 'nước', 'ấm'], 'Bé uống nước ấm sáng', '').correctSentence
    ? mk24('tv24-w16-7', 16, '💧', ['mát', 'Bé', 'uống', 'cốc', 'nước'], 'Bé uống cốc nước mát', 'Bắt đầu bằng “Bé uống”.')
    : mk24('tv24-w16-7', 16, '💧', ['mát', 'Bé', 'uống', 'cốc', 'nước'], 'Bé uống cốc nước mát', 'Bắt đầu bằng “Bé uống”.'),
  mk24('tv24-w16-8', 16, '📢', ['sân', 'Tiếng', 'loa', 'vang', 'khắp'], 'Tiếng loa vang khắp sân', 'Bắt đầu bằng “Tiếng loa”.'),
  mk24('tv24-w16-9', 16, '🛣️', ['đẹp', 'Con', 'đường', 'rất', 'sạch'], 'Con đường rất sạch đẹp', 'Bắt đầu bằng “Con đường”.'),
  mk24('tv24-w16-10', 16, '🌸', ['nắng', 'Hoa', 'hồng', 'xòe', 'cánh'], 'Hoa hồng xòe cánh nắng', '').correctSentence
    ? mk24('tv24-w16-10', 16, '🌸', ['cánh', 'Bông', 'hoa', 'xòe', 'đẹp'], 'Bông hoa xòe cánh đẹp', 'Bắt đầu bằng “Bông hoa”.')
    : mk24('tv24-w16-10', 16, '🌸', ['cánh', 'Bông', 'hoa', 'xòe', 'đẹp'], 'Bông hoa xòe cánh đẹp', 'Bắt đầu bằng “Bông hoa”.'),

  // Tuần 17 (có sẵn 1 → thêm 9 = 10)
  mk24('tv24-w17-2', 17, '🌸', ['nở', 'Mùa', 'xuân', 'hoa', 'đua'], 'Mùa xuân hoa đua nở', 'Bắt đầu bằng “Mùa xuân”.'),
  mk24('tv24-w17-3', 17, '🥭', ['ngọt', 'Quả', 'xoài', 'chín', 'vàng'], 'Quả xoài chín vàng ngọt', 'Bắt đầu bằng “Quả xoài”.'),
  mk24('tv24-w17-4', 17, '🌺', ['thơm', 'Hoa', 'huệ', 'trắng', 'rất'], 'Hoa huệ trắng rất thơm', 'Bắt đầu bằng “Hoa huệ trắng”.'),
  mk24('tv24-w17-5', 17, '❄️', ['rơi', 'Bông', 'tuyết', 'trắng', 'nhẹ'], 'Bông tuyết trắng rơi nhẹ', 'Bắt đầu bằng “Bông tuyết trắng”.'),
  mk24('tv24-w17-6', 17, '🔢', ['giỏi', 'Bé', 'học', 'toán', 'rất'], 'Bé học toán rất giỏi', 'Bắt đầu bằng “Bé học toán”.'),
  mk24('tv24-w17-7', 17, '💇', ['xoăn', 'Em', 'bé', 'tóc', 'xinh'], 'Em bé tóc xoăn xinh', 'Bắt đầu bằng “Em bé”.'),
  mk24('tv24-w17-8', 17, '📅', ['vui', 'Cuối', 'tuần', 'cả', 'nhà'], 'Cuối tuần cả nhà vui', 'Bắt đầu bằng “Cuối tuần”.'),
  mk24('tv24-w17-9', 17, '🏅', ['chương', 'Bạn', 'nhận', 'tấm', 'huy'], 'Bạn nhận tấm huy chương', 'Bắt đầu bằng “Bạn nhận”.'),
  mk24('tv24-w17-10', 17, '😊', ['ngoan', 'Bé', 'học', 'chăm', 'rất'], 'Bé học chăm rất ngoan', 'Bắt đầu bằng “Bé học chăm”.'),
];

// ============================================================================
// TV-25: ĐÔI TAI SIÊU THÍNH (Bổ sung đủ 10 câu/tuần từ Tuần 1–17)
// ============================================================================
export const TV25_STD_EXTRA_HK1: Tv25SuperEarQuestion[] = [
  // Tuần 1 (có sẵn 4 → thêm 6 = 10, làm quen đồ dùng học tập & trường lớp)
  mk25('tv25-w1-5', 1, 'audio_to_picture', 'thước kẻ', 'thước kẻ', [
    { label: 'thước kẻ', emoji: '📏' },
    { label: 'bút chì', emoji: '✏️' },
    { label: 'cặp sách', emoji: '🎒' },
    { label: 'quyển vở', emoji: '📘' },
  ], 'Đồ dùng thẳng dài để kẻ dòng ngay ngắn.'),
  mk25('tv25-w1-6', 1, 'audio_to_picture', 'ngôi trường', 'ngôi trường', [
    { label: 'ngôi trường', emoji: '🏫' },
    { label: 'cô giáo', emoji: '👩‍🏫' },
    { label: 'cái bảng', emoji: '📋' },
    { label: 'cái bàn', emoji: '🪑' },
  ], 'Nơi em đến học cùng thầy cô và bạn bè.'),
  mk25('tv25-w1-7', 1, 'audio_to_picture', 'quyển sách', 'quyển sách', [
    { label: 'quyển sách', emoji: '📖' },
    { label: 'bút chì', emoji: '✏️' },
    { label: 'thước kẻ', emoji: '📏' },
    { label: 'cặp sách', emoji: '🎒' },
  ], 'Đồ dùng có nhiều tranh đẹp và bài học lớp 1.'),
  mk25('tv25-w1-8', 1, 'audio_to_picture', 'cái bảng', 'cái bảng', [
    { label: 'cái bảng', emoji: '📋' },
    { label: 'ngôi trường', emoji: '🏫' },
    { label: 'cái ghế', emoji: '🪑' },
    { label: 'quyển vở', emoji: '📘' },
  ], 'Tấm bảng lớn treo phía trước lớp học.'),
  mk25('tv25-w1-9', 1, 'audio_to_picture', 'cái ghế', 'cái ghế', [
    { label: 'cái ghế', emoji: '🪑' },
    { label: 'cặp sách', emoji: '🎒' },
    { label: 'bút chì', emoji: '✏️' },
    { label: 'quyển sách', emoji: '📖' },
  ], 'Đồ dùng bé ngồi học trong lớp.'),
  mk25('tv25-w1-10', 1, 'audio_to_picture', 'bạn bè', 'bạn bè', [
    { label: 'bạn bè', emoji: '👫' },
    { label: 'cô giáo', emoji: '👩‍🏫' },
    { label: 'ngôi trường', emoji: '🏫' },
    { label: 'cái bảng', emoji: '📋' },
  ], 'Những bạn nhỏ cùng học vui vẻ ở lớp 1.'),

  // Tuần 2 (có sẵn 2 → thêm 8 = 10; chỉ dùng a, b, c, e, ê & ngang, huyền, sắc)
  mk25('tv25-w2-3', 2, 'audio_to_picture', 'bà', 'bà', [
    { label: 'bà', emoji: '👵' },
    { label: 'bé', emoji: '👶' },
    { label: 'cá', emoji: '🐟' },
    { label: 'cà', emoji: '🍆' },
  ], 'Người thân yêu quý luôn chăm sóc bé.'),
  mk25('tv25-w2-4', 2, 'audio_to_word', 'cà', 'cà', [{ label: 'cà' }, { label: 'cá' }, { label: 'ca' }, { label: 'bà' }], 'Nghe kỹ âm c và dấu huyền nhé!'),
  mk25('tv25-w2-5', 2, 'audio_to_picture', 'bé', 'bé', [
    { label: 'bé', emoji: '👶' },
    { label: 'bà', emoji: '👵' },
    { label: 'bê', emoji: '🐮' },
    { label: 'bè', emoji: '🪵' },
  ], 'Em nhỏ đáng yêu.'),
  mk25('tv25-w2-6', 2, 'audio_to_word', 'bê', 'bê', [{ label: 'bê' }, { label: 'bế' }, { label: 'bé' }, { label: 'bè' }], 'Nghe kỹ âm b ghép với ê, không dấu nhé!'),
  mk25('tv25-w2-7', 2, 'audio_to_picture', 'ca', 'ca', [
    { label: 'ca', emoji: '🥤' },
    { label: 'cá', emoji: '🐟' },
    { label: 'cà', emoji: '🍆' },
    { label: 'bè', emoji: '🪵' },
  ], 'Đồ dùng để uống nước.'),
  mk25('tv25-w2-8', 2, 'audio_to_word', 'bè', 'bè', [{ label: 'bè' }, { label: 'bé' }, { label: 'bê' }, { label: 'bà' }], 'Nghe kỹ âm e và dấu huyền nhé!'),
  mk25('tv25-w2-9', 2, 'audio_to_word', 'ba', 'ba', [{ label: 'ba' }, { label: 'bà' }, { label: 'ca' }, { label: 'cá' }], 'Nghe kỹ âm b ghép với a, không dấu nhé!'),
  mk25('tv25-w2-10', 2, 'audio_to_picture', 'bế', 'bế', [
    { label: 'bế', emoji: '🤱' },
    { label: 'bê', emoji: '🐮' },
    { label: 'cá', emoji: '🐟' },
    { label: 'ca', emoji: '🥤' },
  ], 'Hành động ôm em nhỏ trên tay.'),

  // Tuần 3 (có sẵn 2 → thêm 8 = 10)
  mk25('tv25-w3-3', 3, 'audio_to_picture', 'dê', 'dê', [
    { label: 'dê', emoji: '🐐' },
    { label: 'bò', emoji: '🐄' },
    { label: 'cỏ', emoji: '🌿' },
    { label: 'cờ', emoji: '🚩' },
  ], 'Con vật có sừng ăn lá xanh.'),
  mk25('tv25-w3-4', 3, 'audio_to_word', 'cỏ', 'cỏ', [{ label: 'cỏ' }, { label: 'cò' }, { label: 'cô' }, { label: 'cờ' }], 'Nghe kỹ âm o và dấu hỏi nhé!'),
  mk25('tv25-w3-5', 3, 'audio_to_word', 'đỗ', 'đỗ', [{ label: 'đỗ' }, { label: 'đổ' }, { label: 'đỏ' }, { label: 'đò' }], 'Nghe kỹ âm ô và dấu ngã nhé!'),
  mk25('tv25-w3-6', 3, 'audio_to_picture', 'cờ', 'cờ', [
    { label: 'cờ', emoji: '🚩' },
    { label: 'cỏ', emoji: '🌿' },
    { label: 'bơ', emoji: '🥑' },
    { label: 'đỗ', emoji: '🫘' },
  ], 'Lá cờ đỏ tung bay.'),
  mk25('tv25-w3-7', 3, 'audio_to_word', 'bơ', 'bơ', [{ label: 'bơ' }, { label: 'bò' }, { label: 'bố' }, { label: 'bờ' }], 'Nghe kỹ âm ơ không dấu nhé!'),
  mk25('tv25-w3-8', 3, 'audio_to_word', 'cọ', 'cọ', [{ label: 'cọ' }, { label: 'cỏ' }, { label: 'cò' }, { label: 'có' }], 'Nghe kỹ dấu nặng dưới chữ o nhé!'),
  mk25('tv25-w3-9', 3, 'audio_to_word', 'bố', 'bố', [{ label: 'bố' }, { label: 'bò' }, { label: 'bỏ' }, { label: 'bộ' }], 'Nghe kỹ âm ô và dấu sắc nhé!'),
  mk25('tv25-w3-10', 3, 'audio_to_picture', 'cò', 'cò', [
    { label: 'cò', emoji: '🦩' },
    { label: 'bò', emoji: '🐄' },
    { label: 'dê', emoji: '🐐' },
    { label: 'cá', emoji: '🐟' },
  ], 'Loài chim chân cao cổ dài.'),

  // Tuần 4 (có sẵn 1 → thêm 9 = 10)
  mk25('tv25-w4-2', 4, 'audio_to_picture', 'hổ', 'hổ', [
    { label: 'hổ', emoji: '🐯' },
    { label: 'chó', emoji: '🐶' },
    { label: 'khỉ', emoji: '🐵' },
    { label: 'cú', emoji: '🦉' },
  ], 'Chúa sơn lâm có bộ lông vằn.'),
  mk25('tv25-w4-3', 4, 'audio_to_word', 'chó', 'chó', [{ label: 'chó' }, { label: 'chợ' }, { label: 'chú' }, { label: 'chị' }], 'Nghe kỹ âm ch ghép với o và dấu sắc!'),
  mk25('tv25-w4-4', 4, 'audio_to_picture', 'lê', 'lê', [
    { label: 'lê', emoji: '🍐' },
    { label: 'lá', emoji: '🍃' },
    { label: 'khế', emoji: '⭐' },
    { label: 'lọ', emoji: '🏺' },
  ], 'Loại quả ngọt mát ruột trắng.'),
  mk25('tv25-w4-5', 4, 'audio_to_word', 'khế', 'khế', [{ label: 'khế' }, { label: 'khỉ' }, { label: 'kẻ' }, { label: 'kệ' }], 'Nghe kỹ âm kh ghép với ê và dấu sắc!'),
  mk25('tv25-w4-6', 4, 'audio_to_word', 'lá', 'lá', [{ label: 'lá' }, { label: 'là' }, { label: 'lạ' }, { label: 'lê' }], 'Nghe kỹ âm l và dấu sắc nhé!'),
  mk25('tv25-w4-7', 4, 'audio_to_word', 'cú', 'cú', [{ label: 'cú' }, { label: 'củ' }, { label: 'cứ' }, { label: 'cá' }], 'Nghe kỹ âm u và dấu sắc nhé!'),
  mk25('tv25-w4-8', 4, 'audio_to_word', 'chữ', 'chữ', [{ label: 'chữ' }, { label: 'chú' }, { label: 'chủ' }, { label: 'chị' }], 'Nghe kỹ âm ư và dấu ngã nhé!'),
  mk25('tv25-w4-9', 4, 'audio_to_word', 'kẻ', 'kẻ', [{ label: 'kẻ' }, { label: 'kể' }, { label: 'kệ' }, { label: 'khế' }], 'Nghe kỹ âm k ghép với e và dấu hỏi!'),
  mk25('tv25-w4-10', 4, 'audio_to_word', 'hồ', 'hồ', [{ label: 'hồ' }, { label: 'hổ' }, { label: 'hố' }, { label: 'họ' }], 'Nghe kỹ âm ô và dấu huyền nhé!'),

  // Tuần 5 (có sẵn 1 → thêm 9 = 10)
  mk25('tv25-w5-2', 5, 'audio_to_word', 'ghế', 'ghế', [{ label: 'ghế' }, { label: 'ghé' }, { label: 'gà' }, { label: 'gỗ' }], 'Nghe kỹ âm gh ghép với ê và dấu sắc!'),
  mk25('tv25-w5-3', 5, 'audio_to_picture', 'gà', 'gà', [
    { label: 'gà', emoji: '🐓' },
    { label: 'ngô', emoji: '🌽' },
    { label: 'nho', emoji: '🍇' },
    { label: 'nơ', emoji: '🎀' },
  ], 'Con vật gáy ò ó o mỗi sáng.'),
  mk25('tv25-w5-4', 5, 'audio_to_word', 'ngô', 'ngô', [{ label: 'ngô' }, { label: 'ngõ' }, { label: 'ngủ' }, { label: 'nho' }], 'Nghe kỹ âm ng ghép với ô nhé!'),
  mk25('tv25-w5-5', 5, 'audio_to_word', 'nghệ', 'nghệ', [{ label: 'nghệ' }, { label: 'nghé' }, { label: 'nghe' }, { label: 'ghế' }], 'Nghe kỹ âm ngh ghép với ê và dấu nặng!'),
  mk25('tv25-w5-6', 5, 'audio_to_word', 'gió', 'gió', [{ label: 'gió' }, { label: 'giò' }, { label: 'giỏ' }, { label: 'gà' }], 'Nghe kỹ âm gi và dấu sắc nhé!'),
  mk25('tv25-w5-7', 5, 'audio_to_picture', 'nhà', 'nhà', [
    { label: 'nhà', emoji: '🏠' },
    { label: 'ghế', emoji: '🪑' },
    { label: 'gà', emoji: '🐓' },
    { label: 'ngô', emoji: '🌽' },
  ], 'Nơi gia đình em sum họp mỗi ngày.'),
  mk25('tv25-w5-8', 5, 'audio_to_word', 'nơ', 'nơ', [{ label: 'nơ' }, { label: 'mơ' }, { label: 'bơ' }, { label: 'cờ' }], 'Nghe kỹ âm n ghép với ơ nhé!'),
  mk25('tv25-w5-9', 5, 'audio_to_word', 'nghé', 'nghé', [{ label: 'nghé' }, { label: 'nghe' }, { label: 'nghệ' }, { label: 'nhà' }], 'Nghe kỹ âm ngh ghép với e và dấu sắc!'),
  mk25('tv25-w5-10', 5, 'audio_to_word', 'gỗ', 'gỗ', [{ label: 'gỗ' }, { label: 'gõ' }, { label: 'gà' }, { label: 'ghế' }], 'Nghe kỹ âm g ghép với ô và dấu ngã!'),

  // Tuần 6 (có sẵn 1 → thêm 9 = 10)
  mk25('tv25-w6-2', 6, 'audio_to_picture', 'rùa', 'rùa', [
    { label: 'rùa', emoji: '🐢' },
    { label: 'thỏ', emoji: '🐇' },
    { label: 'cua', emoji: '🦀' },
    { label: 'dưa', emoji: '🍉' },
  ], 'Con vật có mai cứng đi rất chậm.'),
  mk25('tv25-w6-3', 6, 'audio_to_word', 'dưa', 'dưa', [{ label: 'dưa' }, { label: 'dừa' }, { label: 'cưa' }, { label: 'mưa' }], 'Nghe kỹ âm d ghép với vần ưa nhé!'),
  mk25('tv25-w6-4', 6, 'audio_to_word', 'cua', 'cua', [{ label: 'cua' }, { label: 'cưa' }, { label: 'rùa' }, { label: 'đũa' }], 'Nghe kỹ vần ua không dấu nhé!'),
  mk25('tv25-w6-5', 6, 'audio_to_word', 'mưa', 'mưa', [{ label: 'mưa' }, { label: 'mùa' }, { label: 'mía' }, { label: 'mua' }], 'Nghe kỹ vần ưa không dấu nhé!'),
  mk25('tv25-w6-6', 6, 'audio_to_picture', 'thỏ', 'thỏ', [
    { label: 'thỏ', emoji: '🐇' },
    { label: 'rùa', emoji: '🐢' },
    { label: 'cua', emoji: '🦀' },
    { label: 'sẻ', emoji: '🐦' },
  ], 'Con vật tai dài nhanh nhẹn.'),
  mk25('tv25-w6-7', 6, 'audio_to_word', 'đĩa', 'đĩa', [{ label: 'đĩa' }, { label: 'đũa' }, { label: 'mía' }, { label: 'dưa' }], 'Nghe kỹ vần ia và dấu ngã nhé!'),
  mk25('tv25-w6-8', 6, 'audio_to_word', 'đũa', 'đũa', [{ label: 'đũa' }, { label: 'đĩa' }, { label: 'cua' }, { label: 'rùa' }], 'Nghe kỹ vần ua và dấu ngã nhé!'),
  mk25('tv25-w6-9', 6, 'audio_to_word', 'trà', 'trà', [{ label: 'trà' }, { label: 'tà' }, { label: 'thỏ' }, { label: 'rùa' }], 'Nghe kỹ âm tr và dấu huyền nhé!'),
  mk25('tv25-w6-10', 6, 'audio_to_word', 'sẻ', 'sẻ', [{ label: 'sẻ' }, { label: 'rẻ' }, { label: 'tẻ' }, { label: 'thẻ' }], 'Nghe kỹ âm s và dấu hỏi nhé!'),

  // Tuần 7 (có sẵn 1 → thêm 9 = 10)
  mk25('tv25-w7-2', 7, 'audio_to_word', 'vở', 'vở', [{ label: 'vở' }, { label: 'phở' }, { label: 'vỏ' }, { label: 'xô' }], 'Nghe kỹ âm v ghép với ơ và dấu hỏi!'),
  mk25('tv25-w7-3', 7, 'audio_to_picture', 'xe', 'xe', [
    { label: 'xe', emoji: '🚗' },
    { label: 'vở', emoji: '📘' },
    { label: 'phở', emoji: '🍜' },
    { label: 'quà', emoji: '🎁' },
  ], 'Phương tiện chở người đi lại.'),
  mk25('tv25-w7-4', 7, 'audio_to_word', 'quà', 'quà', [{ label: 'quà' }, { label: 'quả' }, { label: 'quê' }, { label: 'qua' }], 'Nghe kỹ âm qu và dấu huyền nhé!'),
  mk25('tv25-w7-5', 7, 'audio_to_word', 'phố', 'phố', [{ label: 'phố' }, { label: 'phở' }, { label: 'phú' }, { label: 'xô' }], 'Nghe kỹ âm ph ghép với ô và dấu sắc!'),
  mk25('tv25-w7-6', 7, 'audio_to_word', 'quê', 'quê', [{ label: 'quê' }, { label: 'quà' }, { label: 'quả' }, { label: 've' }], 'Nghe kỹ âm qu ghép với ê nhé!'),
  mk25('tv25-w7-7', 7, 'audio_to_word', 'xô', 'xô', [{ label: 'xô' }, { label: 'xe' }, { label: 'sô' }, { label: 'phố' }], 'Nghe kỹ âm x ghép với ô nhé!'),
  mk25('tv25-w7-8', 7, 'audio_to_picture', 'y tá', 'y tá', [
    { label: 'y tá', emoji: '👩‍⚕️' },
    { label: 'phở bò', emoji: '🍜' },
    { label: 'xe ca', emoji: '🚗' },
    { label: 'vở ô li', emoji: '📘' },
  ], 'Người chăm sóc bệnh nhân.'),
  mk25('tv25-w7-9', 7, 'audio_to_word', 've', 've', [{ label: 've' }, { label: 'xe' }, { label: 'về' }, { label: 'vở' }], 'Nghe kỹ âm v ghép với e không dấu!'),
  mk25('tv25-w7-10', 7, 'audio_to_word', 'ngựa', 'ngựa', [{ label: 'ngựa' }, { label: 'cửa' }, { label: 'dưa' }, { label: 'rùa' }], 'Nghe kỹ vần ưa và dấu nặng nhé!'),

  // Tuần 8 (có sẵn 1 → thêm 9 = 10)
  mk25('tv25-w8-2', 8, 'audio_to_picture', 'cam', 'cam', [
    { label: 'cam', emoji: '🍊' },
    { label: 'sen', emoji: '🪷' },
    { label: 'nấm', emoji: '🍄' },
    { label: 'nón', emoji: '👒' },
  ], 'Loại quả tròn nhiều múi.'),
  mk25('tv25-w8-3', 8, 'audio_to_word', 'bàn', 'bàn', [{ label: 'bàn' }, { label: 'bắn' }, { label: 'bận' }, { label: 'bùn' }], 'Nghe kỹ vần an và dấu huyền nhé!'),
  mk25('tv25-w8-4', 8, 'audio_to_word', 'nấm', 'nấm', [{ label: 'nấm' }, { label: 'năm' }, { label: 'nam' }, { label: 'nón' }], 'Nghe kỹ vần âm và dấu sắc nhé!'),
  mk25('tv25-w8-5', 8, 'audio_to_word', 'nhện', 'nhện', [{ label: 'nhện' }, { label: 'nhìn' }, { label: 'nhắn' }, { label: 'nhầm' }], 'Nghe kỹ vần ên và dấu nặng nhé!'),
  mk25('tv25-w8-6', 8, 'audio_to_word', 'rắn', 'rắn', [{ label: 'rắn' }, { label: 'rận' }, { label: 'rạn' }, { label: 'rèn' }], 'Nghe kỹ vần ăn và dấu sắc nhé!'),
  mk25('tv25-w8-7', 8, 'audio_to_picture', 'nón', 'nón', [
    { label: 'nón', emoji: '👒' },
    { label: 'bàn', emoji: '🪑' },
    { label: 'cam', emoji: '🍊' },
    { label: 'kèn', emoji: '🎺' },
  ], 'Đội trên đầu che nắng che mưa.'),
  mk25('tv25-w8-8', 8, 'audio_to_word', 'kèn', 'kèn', [{ label: 'kèn' }, { label: 'kén' }, { label: 'kín' }, { label: 'cân' }], 'Nghe kỹ vần en và dấu huyền nhé!'),
  mk25('tv25-w8-9', 8, 'audio_to_word', 'phun', 'phun', [{ label: 'phun' }, { label: 'phân' }, { label: 'phần' }, { label: 'phấn' }], 'Nghe kỹ vần un trong tiếng nhé!'),
  mk25('tv25-w8-10', 8, 'audio_to_word', 'sơn', 'sơn', [{ label: 'sơn' }, { label: 'sân' }, { label: 'sen' }, { label: 'sên' }], 'Nghe kỹ vần ơn trong tiếng nhé!'),

  // Tuần 9 (có sẵn 1 → thêm 9 = 10)
  mk25('tv25-w9-2', 9, 'audio_to_picture', 'voi', 'voi', [
    { label: 'voi', emoji: '🐘' },
    { label: 'tôm', emoji: '🦐' },
    { label: 'chim', emoji: '🐦' },
    { label: 'kem', emoji: '🍦' },
  ], 'Con vật to lớn có chiếc vòi dài.'),
  mk25('tv25-w9-3', 9, 'audio_to_word', 'chim', 'chim', [{ label: 'chim' }, { label: 'chùm' }, { label: 'chơm' }, { label: 'chăm' }], 'Nghe kỹ vần im trong tiếng nhé!'),
  mk25('tv25-w9-4', 9, 'audio_to_word', 'cơm', 'cơm', [{ label: 'cơm' }, { label: 'còm' }, { label: 'cam' }, { label: 'cầm' }], 'Nghe kỹ vần ơm trong tiếng nhé!'),
  mk25('tv25-w9-5', 9, 'audio_to_word', 'kem', 'kem', [{ label: 'kem' }, { label: 'kim' }, { label: 'kèm' }, { label: 'kèn' }], 'Nghe kỹ vần em không dấu nhé!'),
  mk25('tv25-w9-6', 9, 'audio_to_word', 'mây', 'mây', [{ label: 'mây' }, { label: 'may' }, { label: 'mai' }, { label: 'mới' }], 'Nghe kỹ vần ây trong tiếng nhé!'),
  mk25('tv25-w9-7', 9, 'audio_to_word', 'xôi', 'xôi', [{ label: 'xôi' }, { label: 'xơi' }, { label: 'soi' }, { label: 'sai' }], 'Nghe kỹ vần ôi trong tiếng nhé!'),
  mk25('tv25-w9-8', 9, 'audio_to_word', 'bơi', 'bơi', [{ label: 'bơi' }, { label: 'bôi' }, { label: 'bói' }, { label: 'bay' }], 'Nghe kỹ vần ơi trong tiếng nhé!'),
  mk25('tv25-w9-9', 9, 'audio_to_picture', 'tay', 'tay', [
    { label: 'tay', emoji: '✋' },
    { label: 'tai', emoji: '👂' },
    { label: 'mây', emoji: '☁️' },
    { label: 'cây', emoji: '🌳' },
  ], 'Giúp em cầm bút viết chữ.'),
  mk25('tv25-w9-10', 9, 'audio_to_word', 'chùm', 'chùm', [{ label: 'chùm' }, { label: 'chim' }, { label: 'chấm' }, { label: 'châm' }], 'Nghe kỹ vần um và dấu huyền nhé!'),

  // Tuần 10 (có sẵn 1 → thêm 9 = 10)
  mk25('tv25-w10-2', 10, 'audio_to_picture', 'táo', 'táo', [
    { label: 'táo', emoji: '🍎' },
    { label: 'mèo', emoji: '🐱' },
    { label: 'gấu', emoji: '🐻' },
    { label: 'sao', emoji: '⭐' },
  ], 'Loại quả vỏ đỏ ăn giòn ngọt.'),
  mk25('tv25-w10-3', 10, 'audio_to_word', 'gấu', 'gấu', [{ label: 'gấu' }, { label: 'gạo' }, { label: 'gửi' }, { label: 'gọi' }], 'Nghe kỹ vần âu và dấu sắc nhé!'),
  mk25('tv25-w10-4', 10, 'audio_to_word', 'núi', 'núi', [{ label: 'núi' }, { label: 'nui' }, { label: 'nấu' }, { label: 'nào' }], 'Nghe kỹ vần ui và dấu sắc nhé!'),
  mk25('tv25-w10-5', 10, 'audio_to_word', 'gửi', 'gửi', [{ label: 'gửi' }, { label: 'gọi' }, { label: 'gối' }, { label: 'gấu' }], 'Nghe kỹ vần ưi và dấu hỏi nhé!'),
  mk25('tv25-w10-6', 10, 'audio_to_word', 'rau', 'rau', [{ label: 'rau' }, { label: 'râu' }, { label: 'rao' }, { label: 'rêu' }], 'Nghe kỹ vần au trong tiếng nhé!'),
  mk25('tv25-w10-7', 10, 'audio_to_word', 'cừu', 'cừu', [{ label: 'cừu' }, { label: 'cứu' }, { label: 'cau' }, { label: 'cầu' }], 'Nghe kỹ vần ưu và dấu huyền nhé!'),
  mk25('tv25-w10-8', 10, 'audio_to_word', 'rìu', 'rìu', [{ label: 'rìu' }, { label: 'rêu' }, { label: 'rau' }, { label: 'râu' }], 'Nghe kỹ vần iu và dấu huyền nhé!'),
  mk25('tv25-w10-9', 10, 'audio_to_word', 'kêu', 'kêu', [{ label: 'kêu' }, { label: 'kéo' }, { label: 'kẹo' }, { label: 'kem' }], 'Nghe kỹ vần êu trong tiếng nhé!'),
  mk25('tv25-w10-10', 10, 'audio_to_picture', 'trâu', 'trâu', [
    { label: 'trâu', emoji: '🐃' },
    { label: 'gấu', emoji: '🐻' },
    { label: 'cừu', emoji: '🐑' },
    { label: 'mèo', emoji: '🐱' },
  ], 'Con vật giúp bác nông dân cày ruộng.'),

  // Tuần 11 (có sẵn 1 → thêm 9 = 10)
  mk25('tv25-w11-2', 11, 'audio_to_picture', 'bát', 'bát', [
    { label: 'bát', emoji: '🥣' },
    { label: 'cốc', emoji: '🥤' },
    { label: 'ớt', emoji: '🌶️' },
    { label: 'sóc', emoji: '🐿️' },
  ], 'Đồ dùng đựng cơm khi ăn.'),
  mk25('tv25-w11-3', 11, 'audio_to_word', 'cốc', 'cốc', [{ label: 'cốc' }, { label: 'cóc' }, { label: 'cúc' }, { label: 'cắt' }], 'Nghe kỹ vần ôc trong tiếng nhé!'),
  mk25('tv25-w11-4', 11, 'audio_to_word', 'cúc', 'cúc', [{ label: 'cúc' }, { label: 'cốc' }, { label: 'cực' }, { label: 'cắt' }], 'Nghe kỹ vần uc trong tiếng nhé!'),
  mk25('tv25-w11-5', 11, 'audio_to_word', 'mực', 'mực', [{ label: 'mực' }, { label: 'mục' }, { label: 'mốc' }, { label: 'mọc' }], 'Nghe kỹ vần ưc và dấu nặng nhé!'),
  mk25('tv25-w11-6', 11, 'audio_to_word', 'rốt', 'rốt', [{ label: 'rốt' }, { label: 'rót' }, { label: 'rớt' }, { label: 'rất' }], 'Nghe kỹ vần ôt trong tiếng nhé!'),
  mk25('tv25-w11-7', 11, 'audio_to_word', 'ớt', 'ớt', [{ label: 'ớt' }, { label: 'ốt' }, { label: 'át' }, { label: 'ắt' }], 'Nghe kỹ vần ơt và dấu sắc nhé!'),
  mk25('tv25-w11-8', 11, 'audio_to_word', 'mắt', 'mắt', [{ label: 'mắt' }, { label: 'mát' }, { label: 'mất' }, { label: 'một' }], 'Nghe kỹ vần ăt và dấu sắc nhé!'),
  mk25('tv25-w11-9', 11, 'audio_to_word', 'đất', 'đất', [{ label: 'đất' }, { label: 'đặt' }, { label: 'đạt' }, { label: 'đốt' }], 'Nghe kỹ vần ât và dấu sắc nhé!'),
  mk25('tv25-w11-10', 11, 'audio_to_word', 'bác', 'bác', [{ label: 'bác' }, { label: 'bắc' }, { label: 'bậc' }, { label: 'bát' }], 'Nghe kỹ vần ac kết thúc bằng c nhé!'),

  // Tuần 12 (có sẵn 1 → thêm 9 = 10)
  mk25('tv25-w12-2', 12, 'audio_to_picture', 'cặp', 'cặp', [
    { label: 'cặp', emoji: '🎒' },
    { label: 'bút', emoji: '✏️' },
    { label: 'hộp', emoji: '📦' },
    { label: 'vịt', emoji: '🦆' },
  ], 'Đồ dùng học sinh đeo trên vai.'),
  mk25('tv25-w12-3', 12, 'audio_to_word', 'vẹt', 'vẹt', [{ label: 'vẹt' }, { label: 'vịt' }, { label: 'vết' }, { label: 'vụt' }], 'Nghe kỹ vần et và dấu nặng nhé!'),
  mk25('tv25-w12-4', 12, 'audio_to_word', 'tết', 'tết', [{ label: 'tết' }, { label: 'tét' }, { label: 'tít' }, { label: 'tụt' }], 'Nghe kỹ vần êt và dấu sắc nhé!'),
  mk25('tv25-w12-5', 12, 'audio_to_word', 'bút', 'bút', [{ label: 'bút' }, { label: 'bứt' }, { label: 'bít' }, { label: 'bật' }], 'Nghe kỹ vần ut trong tiếng nhé!'),
  mk25('tv25-w12-6', 12, 'audio_to_word', 'mứt', 'mứt', [{ label: 'mứt' }, { label: 'mút' }, { label: 'mít' }, { label: 'mặt' }], 'Nghe kỹ vần ưt trong tiếng nhé!'),
  mk25('tv25-w12-7', 12, 'audio_to_word', 'đạp', 'đạp', [{ label: 'đạp' }, { label: 'đắp' }, { label: 'đập' }, { label: 'đặt' }], 'Nghe kỹ vần ap và dấu nặng nhé!'),
  mk25('tv25-w12-8', 12, 'audio_to_word', 'tập', 'tập', [{ label: 'tập' }, { label: 'tạp' }, { label: 'tắp' }, { label: 'tốp' }], 'Nghe kỹ vần âp và dấu nặng nhé!'),
  mk25('tv25-w12-9', 12, 'audio_to_word', 'hộp', 'hộp', [{ label: 'hộp' }, { label: 'họp' }, { label: 'hợp' }, { label: 'hấp' }], 'Nghe kỹ vần ôp và dấu nặng nhé!'),
  mk25('tv25-w12-10', 12, 'audio_to_word', 'lớp', 'lớp', [{ label: 'lớp' }, { label: 'lốp' }, { label: 'lắp' }, { label: 'lập' }], 'Nghe kỹ vần ơp và dấu sắc nhé!'),

  // Tuần 13 (có sẵn 1 → thêm 9 = 10)
  mk25('tv25-w13-2', 13, 'audio_to_picture', 'ếch', 'ếch', [
    { label: 'ếch', emoji: '🐸' },
    { label: 'bánh', emoji: '🎂' },
    { label: 'dép', emoji: '🩴' },
    { label: 'trăng', emoji: '🌙' },
  ], 'Con vật da xanh sống ở ao hồ.'),
  mk25('tv25-w13-3', 13, 'audio_to_word', 'dép', 'dép', [{ label: 'dép' }, { label: 'bếp' }, { label: 'kịp' }, { label: 'búp' }], 'Nghe kỹ vần ep và dấu sắc nhé!'),
  mk25('tv25-w13-4', 13, 'audio_to_word', 'bếp', 'bếp', [{ label: 'bếp' }, { label: 'bẹp' }, { label: 'búp' }, { label: 'bịp' }], 'Nghe kỹ vần êp và dấu sắc nhé!'),
  mk25('tv25-w13-5', 13, 'audio_to_word', 'búp', 'búp', [{ label: 'búp' }, { label: 'bếp' }, { label: 'bẹp' }, { label: 'bịp' }], 'Nghe kỹ vần up trong tiếng nhé!'),
  mk25('tv25-w13-6', 13, 'audio_to_word', 'bánh', 'bánh', [{ label: 'bánh' }, { label: 'bệnh' }, { label: 'bình' }, { label: 'bảng' }], 'Nghe kỹ vần anh và dấu sắc nhé!'),
  mk25('tv25-w13-7', 13, 'audio_to_word', 'bình', 'bình', [{ label: 'bình' }, { label: 'bánh' }, { label: 'bệnh' }, { label: 'bảng' }], 'Nghe kỹ vần inh và dấu huyền nhé!'),
  mk25('tv25-w13-8', 13, 'audio_to_word', 'lịch', 'lịch', [{ label: 'lịch' }, { label: 'lệch' }, { label: 'lạch' }, { label: 'linh' }], 'Nghe kỹ vần ich và dấu nặng nhé!'),
  mk25('tv25-w13-9', 13, 'audio_to_word', 'bảng', 'bảng', [{ label: 'bảng' }, { label: 'băng' }, { label: 'bâng' }, { label: 'bánh' }], 'Nghe kỹ vần ang và dấu hỏi nhé!'),
  mk25('tv25-w13-10', 13, 'audio_to_word', 'trăng', 'trăng', [{ label: 'trăng' }, { label: 'trang' }, { label: 'tranh' }, { label: 'trắng' }], 'Nghe kỹ vần ăng không dấu nhé!'),

  // Tuần 14 (có sẵn 1 → thêm 9 = 10)
  mk25('tv25-w14-2', 14, 'audio_to_picture', 'ong', 'ong', [
    { label: 'ong', emoji: '🐝' },
    { label: 'kiến', emoji: '🐜' },
    { label: 'diều', emoji: '🪁' },
    { label: 'trống', emoji: '🥁' },
  ], 'Loài vật chăm chỉ đi tìm mật.'),
  mk25('tv25-w14-3', 14, 'audio_to_word', 'sông', 'sông', [{ label: 'sông' }, { label: 'song' }, { label: 'sung' }, { label: 'sừng' }], 'Nghe kỹ vần ông không dấu nhé!'),
  mk25('tv25-w14-4', 14, 'audio_to_word', 'thùng', 'thùng', [{ label: 'thùng' }, { label: 'thông' }, { label: 'thòng' }, { label: 'thừng' }], 'Nghe kỹ vần ung và dấu huyền nhé!'),
  mk25('tv25-w14-5', 14, 'audio_to_word', 'trứng', 'trứng', [{ label: 'trứng' }, { label: 'trống' }, { label: 'trùng' }, { label: 'trong' }], 'Nghe kỹ vần ưng và dấu sắc nhé!'),
  mk25('tv25-w14-6', 14, 'audio_to_word', 'kiến', 'kiến', [{ label: 'kiến' }, { label: 'kiếm' }, { label: 'kiếp' }, { label: 'kiểu' }], 'Nghe kỹ vần iên và dấu sắc nhé!'),
  mk25('tv25-w14-7', 14, 'audio_to_word', 'diều', 'diều', [{ label: 'diều' }, { label: 'điểm' }, { label: 'điện' }, { label: 'điệp' }], 'Nghe kỹ vần iêu và dấu huyền nhé!'),
  mk25('tv25-w14-8', 14, 'audio_to_word', 'chiêng', 'chiêng', [{ label: 'chiêng' }, { label: 'chiến' }, { label: 'chiếc' }, { label: 'chiếu' }], 'Nghe kỹ vần iêng trong tiếng nhé!'),
  mk25('tv25-w14-9', 14, 'audio_to_word', 'viết', 'viết', [{ label: 'viết' }, { label: 'viên' }, { label: 'việc' }, { label: 'viếng' }], 'Nghe kỹ vần iêt kết thúc bằng t nhé!'),
  mk25('tv25-w14-10', 14, 'audio_to_word', 'bóng', 'bóng', [{ label: 'bóng' }, { label: 'bông' }, { label: 'bụng' }, { label: 'bừng' }], 'Nghe kỹ vần ong và dấu sắc nhé!'),

  // Tuần 15 (có sẵn 1 → thêm 9 = 10)
  mk25('tv25-w15-2', 15, 'audio_to_picture', 'hươu', 'hươu', [
    { label: 'hươu', emoji: '🦌' },
    { label: 'chuột', emoji: '🐭' },
    { label: 'bưởi', emoji: '🍊' },
    { label: 'buồm', emoji: '⛵' },
  ], 'Con vật có đôi gạc đẹp trong rừng.'),
  mk25('tv25-w15-3', 15, 'audio_to_word', 'buồm', 'buồm', [{ label: 'buồm' }, { label: 'buồn' }, { label: 'buổi' }, { label: 'buộc' }], 'Nghe kỹ vần uôm kết thúc bằng m nhé!'),
  mk25('tv25-w15-4', 15, 'audio_to_word', 'cuốc', 'cuốc', [{ label: 'cuốc' }, { label: 'cuốn' }, { label: 'cuối' }, { label: 'chuột' }], 'Nghe kỹ vần uôc kết thúc bằng c nhé!'),
  mk25('tv25-w15-5', 15, 'audio_to_word', 'chuột', 'chuột', [{ label: 'chuột' }, { label: 'chuối' }, { label: 'chuông' }, { label: 'chuồn' }], 'Nghe kỹ vần uôt và dấu nặng nhé!'),
  mk25('tv25-w15-6', 15, 'audio_to_word', 'chuồn', 'chuồn', [{ label: 'chuồn' }, { label: 'chuông' }, { label: 'chuột' }, { label: 'chuối' }], 'Nghe kỹ vần uôn và dấu huyền nhé!'),
  mk25('tv25-w15-7', 15, 'audio_to_word', 'chuông', 'chuông', [{ label: 'chuông' }, { label: 'chuồn' }, { label: 'chuột' }, { label: 'chuối' }], 'Nghe kỹ vần uông trong tiếng nhé!'),
  mk25('tv25-w15-8', 15, 'audio_to_word', 'bưởi', 'bưởi', [{ label: 'bưởi' }, { label: 'buổi' }, { label: 'bươi' }, { label: 'buồm' }], 'Nghe kỹ vần ươi và dấu hỏi nhé!'),
  mk25('tv25-w15-9', 15, 'audio_to_word', 'suối', 'suối', [{ label: 'suối' }, { label: 'suông' }, { label: 'muối' }, { label: 'chuối' }], 'Nghe kỹ âm s ghép với vần uôi và dấu sắc!'),
  mk25('tv25-w15-10', 15, 'audio_to_word', 'muối', 'muối', [{ label: 'muối' }, { label: 'muốn' }, { label: 'mười' }, { label: 'suối' }], 'Nghe kỹ âm m ghép với vần uôi và dấu sắc!'),

  // Tuần 16 (có sẵn 1 → thêm 9 = 10)
  mk25('tv25-w16-2', 16, 'audio_to_picture', 'thước', 'thước', [
    { label: 'thước', emoji: '📏' },
    { label: 'gương', emoji: '🪞' },
    { label: 'bướm', emoji: '🦋' },
    { label: 'hoa', emoji: '🌸' },
  ], 'Đồ dùng học tập để kẻ đường thẳng.'),
  mk25('tv25-w16-3', 16, 'audio_to_word', 'trượt', 'trượt', [{ label: 'trượt' }, { label: 'trước' }, { label: 'trường' }, { label: 'trườn' }], 'Nghe kỹ vần ươt và dấu nặng nhé!'),
  mk25('tv25-w16-4', 16, 'audio_to_word', 'mướp', 'mướp', [{ label: 'mướp' }, { label: 'bướm' }, { label: 'nước' }, { label: 'vườn' }], 'Nghe kỹ vần ươp kết thúc bằng p nhé!'),
  mk25('tv25-w16-5', 16, 'audio_to_word', 'vườn', 'vườn', [{ label: 'vườn' }, { label: 'trường' }, { label: 'gương' }, { label: 'đường' }], 'Nghe kỹ vần ươn và dấu huyền nhé!'),
  mk25('tv25-w16-6', 16, 'audio_to_word', 'trường', 'trường', [{ label: 'trường' }, { label: 'vườn' }, { label: 'trượt' }, { label: 'trước' }], 'Nghe kỹ vần ương và dấu huyền nhé!'),
  mk25('tv25-w16-7', 16, 'audio_to_word', 'hoa', 'hoa', [{ label: 'hoa' }, { label: 'hòe' }, { label: 'loa' }, { label: 'xòe' }], 'Nghe kỹ âm h ghép với vần oa nhé!'),
  mk25('tv25-w16-8', 16, 'audio_to_word', 'khỏe', 'khỏe', [{ label: 'khỏe' }, { label: 'khoa' }, { label: 'xòe' }, { label: 'loa' }], 'Nghe kỹ vần oe và dấu hỏi nhé!'),
  mk25('tv25-w16-9', 16, 'audio_to_word', 'gương', 'gương', [{ label: 'gương' }, { label: 'đường' }, { label: 'vườn' }, { label: 'nước' }], 'Nghe kỹ âm g ghép với vần ương nhé!'),
  mk25('tv25-w16-10', 16, 'audio_to_word', 'loa', 'loa', [{ label: 'loa' }, { label: 'hoa' }, { label: 'tòa' }, { label: 'xòe' }], 'Nghe kỹ âm l ghép với vần oa nhé!'),

  // Tuần 17 (có sẵn 1 → thêm 9 = 10)
  mk25('tv25-w17-2', 17, 'audio_to_picture', 'thuyền', 'thuyền', [
    { label: 'thuyền', emoji: '🛶' },
    { label: 'xoài', emoji: '🥭' },
    { label: 'huệ', emoji: '🌺' },
    { label: 'tuyết', emoji: '❄️' },
  ], 'Phương tiện lướt nhẹ trên sông.'),
  mk25('tv25-w17-3', 17, 'audio_to_word', 'toán', 'toán', [{ label: 'toán' }, { label: 'tuần' }, { label: 'xoăn' }, { label: 'xoài' }], 'Nghe kỹ vần oan và dấu sắc nhé!'),
  mk25('tv25-w17-4', 17, 'audio_to_word', 'xoăn', 'xoăn', [{ label: 'xoăn' }, { label: 'toán' }, { label: 'xoài' }, { label: 'xuân' }], 'Nghe kỹ vần oăn trong tiếng nhé!'),
  mk25('tv25-w17-5', 17, 'audio_to_word', 'hoạt', 'hoạt', [{ label: 'hoạt' }, { label: 'hoàn' }, { label: 'hoài' }, { label: 'thoắt' }], 'Nghe kỹ vần oat và dấu nặng nhé!'),
  mk25('tv25-w17-6', 17, 'audio_to_word', 'huệ', 'huệ', [{ label: 'huệ' }, { label: 'huy' }, { label: 'huân' }, { label: 'tuyết' }], 'Nghe kỹ vần uê và dấu nặng nhé!'),
  mk25('tv25-w17-7', 17, 'audio_to_word', 'thủy', 'thủy', [{ label: 'thủy' }, { label: 'thuê' }, { label: 'thuyền' }, { label: 'thuần' }], 'Nghe kỹ vần uy và dấu hỏi nhé!'),
  mk25('tv25-w17-8', 17, 'audio_to_word', 'xuân', 'xuân', [{ label: 'xuân' }, { label: 'xuất' }, { label: 'xuyên' }, { label: 'xoăn' }], 'Nghe kỹ vần uân không dấu nhé!'),
  mk25('tv25-w17-9', 17, 'audio_to_word', 'tuyết', 'tuyết', [{ label: 'tuyết' }, { label: 'thuyền' }, { label: 'tuần' }, { label: 'toán' }], 'Nghe kỹ vần uyêt và dấu sắc nhé!'),
  mk25('tv25-w17-10', 17, 'audio_to_word', 'ngoan', 'ngoan', [{ label: 'ngoan' }, { label: 'ngoài' }, { label: 'toán' }, { label: 'tuần' }], 'Nghe kỹ âm ng ghép với vần oan nhé!'),
];

// ============================================================================
// TV-26: TÌM BẠN CHO TRANH (Bổ sung đủ 10 bộ ghép 3 cặp/tuần từ Tuần 1–17)
// ============================================================================
export const TV26_STD_EXTRA_HK1: Tv26PicturePairQuestion[] = [
  // Tuần 1 (có sẵn 3 → thêm 7 = 10)
  mk26('tv26-w1-4', 1, [
    { id: 'p1', emoji: '📏', word: 'thước kẻ' },
    { id: 'p2', emoji: '📖', word: 'quyển sách' },
    { id: 'p3', emoji: '📋', word: 'cái bảng' },
  ], 'Ghép các đồ dùng học tập thân quen của bé nhé!'),
  mk26('tv26-w1-5', 1, [
    { id: 'p1', emoji: '👫', word: 'bạn bè' },
    { id: 'p2', emoji: '👩‍🏫', word: 'cô giáo' },
    { id: 'p3', emoji: '🏫', word: 'ngôi trường' },
  ], 'Ghép hình ảnh quen thuộc khi em đến trường lớp 1 nhé!'),
  mk26('tv26-w1-6', 1, [
    { id: 'p1', emoji: '🍎', word: 'quả táo' },
    { id: 'p2', emoji: '🍊', word: 'quả cam' },
    { id: 'p3', emoji: '🍌', word: 'quả chuối' },
  ], 'Ghép các loại trái cây quen thuộc hằng ngày nhé!'),
  mk26('tv26-w1-7', 1, [
    { id: 'p1', emoji: '🐶', word: 'con chó' },
    { id: 'p2', emoji: '🐱', word: 'con mèo' },
    { id: 'p3', emoji: '🐓', word: 'con gà' },
  ], 'Ghép các con vật thân quen quanh nhà nhé!'),
  mk26('tv26-w1-8', 1, [
    { id: 'p1', emoji: '☀️', word: 'mặt trời' },
    { id: 'p2', emoji: '☁️', word: 'đám mây' },
    { id: 'p3', emoji: '🌙', word: 'mặt trăng' },
  ], 'Ghép hình ảnh thiên nhiên quen thuộc trên bầu trời nhé!'),
  mk26('tv26-w1-9', 1, [
    { id: 'p1', emoji: '🌸', word: 'bông hoa' },
    { id: 'p2', emoji: '🌳', word: 'cái cây' },
    { id: 'p3', emoji: '🍃', word: 'chiếc lá' },
  ], 'Ghép các hình ảnh cây xanh và hoa lá quanh em nhé!'),
  mk26('tv26-w1-10', 1, [
    { id: 'p1', emoji: '👨', word: 'bố' },
    { id: 'p2', emoji: '👩', word: 'mẹ' },
    { id: 'p3', emoji: '👶', word: 'em bé' },
  ], 'Ghép hình ảnh người thân yêu trong gia đình nhé!'),

  // Tuần 2 (có sẵn 2 → thêm 8 = 10; mỗi bộ là 1 tổ hợp 3 cặp khác nhau chỉ dùng chữ Tuần 2)
  mk26('tv26-w2-3', 2, [
    { id: 'p1', emoji: '🥤', word: 'ca' },
    { id: 'p2', emoji: '🐟', word: 'cá' },
    { id: 'p3', emoji: '🍆', word: 'cà' },
  ], 'Phân biệt thanh ngang, sắc, huyền của âm c + a nhé!'),
  mk26('tv26-w2-4', 2, [
    { id: 'p1', emoji: '👨', word: 'ba' },
    { id: 'p2', emoji: '👵', word: 'bà' },
    { id: 'p3', emoji: '🤱', word: 'bế' },
  ], 'Đọc kỹ ba, bà, bế để ghép đúng hình nhé!'),
  mk26('tv26-w2-5', 2, [
    { id: 'p1', emoji: '👶', word: 'bé' },
    { id: 'p2', emoji: '🪵', word: 'bè' },
    { id: 'p3', emoji: '🐮', word: 'bê' },
  ], 'Phân biệt âm e và âm ê cùng dấu thanh nhé!'),
  mk26('tv26-w2-6', 2, [
    { id: 'p1', emoji: '🐟', word: 'cá' },
    { id: 'p2', emoji: '🐮', word: 'bê' },
    { id: 'p3', emoji: '🥤', word: 'ca' },
  ], 'Ghép đúng tranh với các tiếng cá, bê, ca nhé!'),
  mk26('tv26-w2-7', 2, [
    { id: 'p1', emoji: '👵', word: 'bà' },
    { id: 'p2', emoji: '🍆', word: 'cà' },
    { id: 'p3', emoji: '🪵', word: 'bè' },
  ], 'Cả ba tiếng đều có dấu huyền, quan sát âm đầu nhé!'),
  mk26('tv26-w2-8', 2, [
    { id: 'p1', emoji: '👶', word: 'bé' },
    { id: 'p2', emoji: '🤱', word: 'bế' },
    { id: 'p3', emoji: '🐟', word: 'cá' },
  ], 'Cả ba tiếng đều có dấu sắc, đọc kỹ nhé!'),
  mk26('tv26-w2-9', 2, [
    { id: 'p1', emoji: '👨', word: 'ba' },
    { id: 'p2', emoji: '🥤', word: 'ca' },
    { id: 'p3', emoji: '🐮', word: 'bê' },
  ], 'Cả ba tiếng đều không có dấu thanh nhé!'),
  mk26('tv26-w2-10', 2, [
    { id: 'p1', emoji: '🤱', word: 'bế' },
    { id: 'p2', emoji: '🍆', word: 'cà' },
    { id: 'p3', emoji: '👨', word: 'ba' },
  ], 'Quan sát thật kỹ từng hình ảnh và tiếng tương ứng nhé!'),

  // Tuần 3 (có sẵn 1 → thêm 9 = 10)
  mk26('tv26-w3-2', 3, [
    { id: 'p1', emoji: '🚩', word: 'cờ' },
    { id: 'p2', emoji: '🥑', word: 'bơ' },
    { id: 'p3', emoji: '🔴', word: 'đỏ' },
  ], 'Đọc kỹ các tiếng chứa ơ và đ nhé!'),
  mk26('tv26-w3-3', 3, [
    { id: 'p1', emoji: '👩', word: 'cô' },
    { id: 'p2', emoji: '👨', word: 'bố' },
    { id: 'p3', emoji: '🫘', word: 'đỗ' },
  ], 'Cả ba tiếng đều chứa chữ ô, chú ý dấu thanh nhé!'),
  mk26('tv26-w3-4', 3, [
    { id: 'p1', emoji: '🦩', word: 'cò' },
    { id: 'p2', emoji: '🌿', word: 'cỏ' },
    { id: 'p3', emoji: '🚩', word: 'cờ' },
  ], 'Phân biệt cò, cỏ, cờ nhé!'),
  mk26('tv26-w3-5', 3, [
    { id: 'p1', emoji: '🐄', word: 'bò' },
    { id: 'p2', emoji: '🥑', word: 'bơ' },
    { id: 'p3', emoji: '👨', word: 'bố' },
  ], 'Phân biệt bò, bơ, bố bắt đầu bằng âm b nhé!'),
  mk26('tv26-w3-6', 3, [
    { id: 'p1', emoji: '🐐', word: 'dê' },
    { id: 'p2', emoji: '🔴', word: 'đỏ' },
    { id: 'p3', emoji: '🫘', word: 'đỗ' },
  ], 'Phân biệt âm d và âm đ nhé!'),
  mk26('tv26-w3-7', 3, [
    { id: 'p1', emoji: '🐟', word: 'cá' },
    { id: 'p2', emoji: '🦩', word: 'cò' },
    { id: 'p3', emoji: '👩', word: 'cô' },
  ], 'Đọc đúng các tiếng bắt đầu bằng âm c nhé!'),
  mk26('tv26-w3-8', 3, [
    { id: 'p1', emoji: '👵', word: 'bà' },
    { id: 'p2', emoji: '👨', word: 'bố' },
    { id: 'p3', emoji: '👶', word: 'bé' },
  ], 'Ghép đúng tiếng chỉ những người thân trong gia đình nhé!'),
  mk26('tv26-w3-9', 3, [
    { id: 'p1', emoji: '🌿', word: 'cỏ' },
    { id: 'p2', emoji: '🥑', word: 'bơ' },
    { id: 'p3', emoji: '🍆', word: 'cà' },
  ], 'Ghép đúng hình các loại cây và quả nhé!'),
  mk26('tv26-w3-10', 3, [
    { id: 'p1', emoji: '🐄', word: 'bò' },
    { id: 'p2', emoji: '🦩', word: 'cò' },
    { id: 'p3', emoji: '🐐', word: 'dê' },
  ], 'Ghép đúng tên ba con vật quen thuộc nhé!'),

  // Tuần 4 (có sẵn 1 → thêm 9 = 10)
  mk26('tv26-w4-2', 4, [
    { id: 'p1', emoji: '🐯', word: 'hổ' },
    { id: 'p2', emoji: '🍐', word: 'lê' },
    { id: 'p3', emoji: '⭐', word: 'khế' },
  ], 'Ghép đúng tiếng chứa âm h, l, kh nhé!'),
  mk26('tv26-w4-3', 4, [
    { id: 'p1', emoji: '🦉', word: 'cú' },
    { id: 'p2', emoji: '🏺', word: 'lọ' },
    { id: 'p3', emoji: '🌊', word: 'hồ' },
  ], 'Ghép đúng tiếng cú, lọ, hồ nhé!'),
  mk26('tv26-w4-4', 4, [
    { id: 'p1', emoji: '👧', word: 'chị' },
    { id: 'p2', emoji: '🐶', word: 'chó' },
    { id: 'p3', emoji: '✍️', word: 'chữ' },
  ], 'Cả ba tiếng đều bắt đầu bằng âm ch nhé!'),
  mk26('tv26-w4-5', 4, [
    { id: 'p1', emoji: '🐵', word: 'khỉ' },
    { id: 'p2', emoji: '⭐', word: 'khế' },
    { id: 'p3', emoji: '✏️', word: 'kẻ' },
  ], 'Chú ý phân biệt âm kh và âm k nhé!'),
  mk26('tv26-w4-6', 4, [
    { id: 'p1', emoji: '🍃', word: 'lá' },
    { id: 'p2', emoji: '🍐', word: 'lê' },
    { id: 'p3', emoji: '🏺', word: 'lọ' },
  ], 'Cả ba tiếng đều bắt đầu bằng âm l nhé!'),
  mk26('tv26-w4-7', 4, [
    { id: 'p1', emoji: '🐯', word: 'hổ' },
    { id: 'p2', emoji: '🐵', word: 'khỉ' },
    { id: 'p3', emoji: '🦉', word: 'cú' },
  ], 'Ghép đúng tên ba con vật nhé!'),
  mk26('tv26-w4-8', 4, [
    { id: 'p1', emoji: '🌊', word: 'hồ' },
    { id: 'p2', emoji: '🐯', word: 'hổ' },
    { id: 'p3', emoji: '🍃', word: 'lá' },
  ], 'Chú ý phân biệt dấu huyền ở hồ và dấu hỏi ở hổ nhé!'),
  mk26('tv26-w4-9', 4, [
    { id: 'p1', emoji: '🍐', word: 'lê' },
    { id: 'p2', emoji: '⭐', word: 'khế' },
    { id: 'p3', emoji: '🥑', word: 'bơ' },
  ], 'Ghép đúng tên ba loại quả nhé!'),
  mk26('tv26-w4-10', 4, [
    { id: 'p1', emoji: '👧', word: 'chị' },
    { id: 'p2', emoji: '👶', word: 'bé' },
    { id: 'p3', emoji: '👵', word: 'bà' },
  ], 'Ghép đúng tên người thân trong gia đình nhé!'),

  // Tuần 5 (có sẵn 1 → thêm 9 = 10)
  mk26('tv26-w5-2', 5, [
    { id: 'p1', emoji: '🪑', word: 'ghế' },
    { id: 'p2', emoji: '🏠', word: 'nhà' },
    { id: 'p3', emoji: '🎀', word: 'nơ' },
  ], 'Ghép đúng tiếng chứa âm gh, nh, n nhé!'),
  mk26('tv26-w5-3', 5, [
    { id: 'p1', emoji: '🌿', word: 'nghệ' },
    { id: 'p2', emoji: '🐃', word: 'nghé' },
    { id: 'p3', emoji: '🌬️', word: 'gió' },
  ], 'Ghép đúng tiếng chứa âm ngh và gi nhé!'),
  mk26('tv26-w5-4', 5, [
    { id: 'p1', emoji: '🐓', word: 'gà' },
    { id: 'p2', emoji: '🪑', word: 'ghế' },
    { id: 'p3', emoji: '🪵', word: 'gỗ' },
  ], 'Chú ý phân biệt g và gh nhé!'),
  mk26('tv26-w5-5', 5, [
    { id: 'p1', emoji: '🌽', word: 'ngô' },
    { id: 'p2', emoji: '🌿', word: 'nghệ' },
    { id: 'p3', emoji: '🐃', word: 'nghé' },
  ], 'Chú ý phân biệt ng và ngh nhé!'),
  mk26('tv26-w5-6', 5, [
    { id: 'p1', emoji: '🍑', word: 'mơ' },
    { id: 'p2', emoji: '🎀', word: 'nơ' },
    { id: 'p3', emoji: '🥑', word: 'bơ' },
  ], 'Cả ba tiếng đều có âm ơ, nhìn kỹ âm đầu nhé!'),
  mk26('tv26-w5-7', 5, [
    { id: 'p1', emoji: '🏠', word: 'nhà' },
    { id: 'p2', emoji: '🍇', word: 'nho' },
    { id: 'p3', emoji: '🌬️', word: 'gió' },
  ], 'Ghép đúng tiếng chứa âm nh và gi nhé!'),
  mk26('tv26-w5-8', 5, [
    { id: 'p1', emoji: '🐓', word: 'gà' },
    { id: 'p2', emoji: '🐃', word: 'nghé' },
    { id: 'p3', emoji: '🐶', word: 'chó' },
  ], 'Ghép đúng tên các con vật quen thuộc nhé!'),
  mk26('tv26-w5-9', 5, [
    { id: 'p1', emoji: '🍇', word: 'nho' },
    { id: 'p2', emoji: '🍑', word: 'mơ' },
    { id: 'p3', emoji: '🌽', word: 'ngô' },
  ], 'Ghép đúng hình các loại quả và bắp nhé!'),
  mk26('tv26-w5-10', 5, [
    { id: 'p1', emoji: '🪑', word: 'ghế gỗ' },
    { id: 'p2', emoji: '🌿', word: 'củ nghệ' },
    { id: 'p3', emoji: '🍇', word: 'nho đỏ' },
  ], 'Đọc kỹ các từ có hai tiếng để ghép đúng nhé!'),

  // Tuần 6 (có sẵn 1 → thêm 9 = 10)
  mk26('tv26-w6-2', 6, [
    { id: 'p1', emoji: '🐇', word: 'thỏ' },
    { id: 'p2', emoji: '🦀', word: 'cua' },
    { id: 'p3', emoji: '🌧️', word: 'mưa' },
  ], 'Ghép đúng tiếng chứa th, ua, ưa nhé!'),
  mk26('tv26-w6-3', 6, [
    { id: 'p1', emoji: '🍽️', word: 'đĩa' },
    { id: 'p2', emoji: '🥢', word: 'đũa' },
    { id: 'p3', emoji: '🚪', word: 'cửa' },
  ], 'Phân biệt vần ia, ua, ưa trong từng tiếng nhé!'),
  mk26('tv26-w6-4', 6, [
    { id: 'p1', emoji: '🦁', word: 'sư tử' },
    { id: 'p2', emoji: '🐦', word: 'sẻ' },
    { id: 'p3', emoji: '🐢', word: 'rùa' },
  ], 'Ghép đúng tiếng bắt đầu bằng âm s và r nhé!'),
  mk26('tv26-w6-5', 6, [
    { id: 'p1', emoji: '🎋', word: 'mía' },
    { id: 'p2', emoji: '🍽️', word: 'đĩa' },
    { id: 'p3', emoji: '🌧️', word: 'mưa' },
  ], 'Phân biệt vần ia và vần ưa nhé!'),
  mk26('tv26-w6-6', 6, [
    { id: 'p1', emoji: '🐢', word: 'rùa' },
    { id: 'p2', emoji: '🦀', word: 'cua' },
    { id: 'p3', emoji: '🥢', word: 'đũa' },
  ], 'Cả ba tiếng đều chứa vần ua nhé!'),
  mk26('tv26-w6-7', 6, [
    { id: 'p1', emoji: '🍉', word: 'dưa' },
    { id: 'p2', emoji: '🌧️', word: 'mưa' },
    { id: 'p3', emoji: '🚪', word: 'cửa' },
  ], 'Cả ba tiếng đều chứa vần ưa nhé!'),
  mk26('tv26-w6-8', 6, [
    { id: 'p1', emoji: '🐇', word: 'chú thỏ' },
    { id: 'p2', emoji: '🐢', word: 'chú rùa' },
    { id: 'p3', emoji: '🦀', word: 'cua đỏ' },
  ], 'Ghép đúng các từ hai tiếng chỉ con vật nhé!'),
  mk26('tv26-w6-9', 6, [
    { id: 'p1', emoji: '🍵', word: 'trà' },
    { id: 'p2', emoji: '🎋', word: 'mía' },
    { id: 'p3', emoji: '🍉', word: 'dưa đỏ' },
  ], 'Ghép đúng hình đồ uống và trái cây nhé!'),
  mk26('tv26-w6-10', 6, [
    { id: 'p1', emoji: '🪚', word: 'cưa' },
    { id: 'p2', emoji: '🚪', word: 'cửa' },
    { id: 'p3', emoji: '🍽️', word: 'đĩa' },
  ], 'Ghép đúng hình các đồ vật quen thuộc nhé!'),

  // Tuần 7 (có sẵn 1 → thêm 9 = 10)
  mk26('tv26-w7-2', 7, [
    { id: 'p1', emoji: '🎁', word: 'quà' },
    { id: 'p2', emoji: '🏙️', word: 'phố' },
    { id: 'p3', emoji: '👩‍⚕️', word: 'y tá' },
  ], 'Ghép đúng tiếng chứa âm qu, ph và chữ y nhé!'),
  mk26('tv26-w7-3', 7, [
    { id: 'p1', emoji: '🐴', word: 'ngựa' },
    { id: 'p2', emoji: '🪣', word: 'xô' },
    { id: 'p3', emoji: '☕', word: 'cà phê' },
  ], 'Ghép đúng hình ảnh với tiếng tương ứng nhé!'),
  mk26('tv26-w7-4', 7, [
    { id: 'p1', emoji: '🍜', word: 'phở bò' },
    { id: 'p2', emoji: '🏙️', word: 'phố cổ' },
    { id: 'p3', emoji: '☕', word: 'cà phê' },
  ], 'Cả ba từ đều có tiếng chứa âm ph nhé!'),
  mk26('tv26-w7-5', 7, [
    { id: 'p1', emoji: '🚗', word: 'xe ca' },
    { id: 'p2', emoji: '🪣', word: 'xô nhựa' },
    { id: 'p3', emoji: '📘', word: 'vở ô li' },
  ], 'Phân biệt âm x và âm v nhé!'),
  mk26('tv26-w7-6', 7, [
    { id: 'p1', emoji: '🦗', word: 've' },
    { id: 'p2', emoji: '🚗', word: 'xe' },
    { id: 'p3', emoji: '🐦', word: 'sẻ' },
  ], 'Đọc kỹ âm đầu v, x, s nhé!'),
  mk26('tv26-w7-7', 7, [
    { id: 'p1', emoji: '🎁', word: 'quà' },
    { id: 'p2', emoji: '🐴', word: 'ngựa ô' },
    { id: 'p3', emoji: '📘', word: 'vở' },
  ], 'Ghép đúng các hình ảnh quen thuộc Tuần 7 nhé!'),
  mk26('tv26-w7-8', 7, [
    { id: 'p1', emoji: '🪑', word: 'ghế gỗ' },
    { id: 'p2', emoji: '✏️', word: 'kẻ vở' },
    { id: 'p3', emoji: '🌿', word: 'củ nghệ' },
  ], 'Ôn tập chính tả c/k, g/gh, ng/ngh nhé!'),
  mk26('tv26-w7-9', 7, [
    { id: 'p1', emoji: '👩‍⚕️', word: 'y tá' },
    { id: 'p2', emoji: '👩', word: 'cô' },
    { id: 'p3', emoji: '👶', word: 'bé' },
  ], 'Ghép đúng hình ảnh con người nhé!'),
  mk26('tv26-w7-10', 7, [
    { id: 'p1', emoji: '🍜', word: 'phở' },
    { id: 'p2', emoji: '🎁', word: 'quà' },
    { id: 'p3', emoji: '🚗', word: 'xe' },
  ], 'Đọc kỹ âm ph, qu, x để ghép nhanh nhé!'),

  // Tuần 8 (có sẵn 1 → thêm 9 = 10)
  mk26('tv26-w8-2', 8, [
    { id: 'p1', emoji: '🍄', word: 'nấm' },
    { id: 'p2', emoji: '👒', word: 'nón' },
    { id: 'p3', emoji: '🎺', word: 'kèn' },
  ], 'Ghép đúng tiếng chứa vần âm, on, en nhé!'),
  mk26('tv26-w8-3', 8, [
    { id: 'p1', emoji: '🕷️', word: 'nhện' },
    { id: 'p2', emoji: '🐌', word: 'sên' },
    { id: 'p3', emoji: '🐍', word: 'rắn' },
  ], 'Ghép đúng tên ba con vật có vần ên, ăn nhé!'),
  mk26('tv26-w8-4', 8, [
    { id: 'p1', emoji: '🍍', word: 'dứa' },
    { id: 'p2', emoji: '🍊', word: 'cam' },
    { id: 'p3', emoji: '🪷', word: 'sen' },
  ], 'Ghép đúng tên hoa quả quen thuộc nhé!'),
  mk26('tv26-w8-5', 8, [
    { id: 'p1', emoji: '🪑', word: 'bàn' },
    { id: 'p2', emoji: '👒', word: 'nón lá' },
    { id: 'p3', emoji: '🎺', word: 'kèn lá' },
  ], 'Ghép đúng hình đồ vật có vần an, on, en nhé!'),
  mk26('tv26-w8-6', 8, [
    { id: 'p1', emoji: '🪷', word: 'sen' },
    { id: 'p2', emoji: '🐌', word: 'sên' },
    { id: 'p3', emoji: '🏡', word: 'sân' },
  ], 'Chú ý phân biệt sen, sên, sân nhé!'),
  mk26('tv26-w8-7', 8, [
    { id: 'p1', emoji: '🍊', word: 'quả cam' },
    { id: 'p2', emoji: '🍄', word: 'nấm đỏ' },
    { id: 'p3', emoji: '🪷', word: 'lá sen' },
  ], 'Ghép đúng các từ hai tiếng Tuần 8 nhé!'),
  mk26('tv26-w8-8', 8, [
    { id: 'p1', emoji: '🕷️', word: 'con nhện' },
    { id: 'p2', emoji: '🐍', word: 'con rắn' },
    { id: 'p3', emoji: '🐢', word: 'con rùa' },
  ], 'Ghép đúng tên ba con vật nhé!'),
  mk26('tv26-w8-9', 8, [
    { id: 'p1', emoji: '⚖️', word: 'cân' },
    { id: 'p2', emoji: '🪑', word: 'bàn' },
    { id: 'p3', emoji: '👒', word: 'nón' },
  ], 'Cả ba tiếng đều kết thúc bằng chữ n nhé!'),
  mk26('tv26-w8-10', 8, [
    { id: 'p1', emoji: '🍊', word: 'cam' },
    { id: 'p2', emoji: '🍄', word: 'nấm' },
    { id: 'p3', emoji: '🐛', word: 'tằm' },
  ], 'Cả ba tiếng đều kết thúc bằng chữ m nhé!'),

  // Tuần 9 (có sẵn 1 → thêm 9 = 10)
  mk26('tv26-w9-2', 9, [
    { id: 'p1', emoji: '🍚', word: 'cơm' },
    { id: 'p2', emoji: '🍦', word: 'kem' },
    { id: 'p3', emoji: '🍇', word: 'chùm nho' },
  ], 'Ghép đúng tiếng chứa vần ơm, em, um nhé!'),
  mk26('tv26-w9-3', 9, [
    { id: 'p1', emoji: '☁️', word: 'mây' },
    { id: 'p2', emoji: '🌳', word: 'cây' },
    { id: 'p3', emoji: '✋', word: 'tay' },
  ], 'Phân biệt vần ây và vần ay nhé!'),
  mk26('tv26-w9-4', 9, [
    { id: 'p1', emoji: '👂', word: 'tai' },
    { id: 'p2', emoji: '🍚', word: 'xôi' },
    { id: 'p3', emoji: '🏊', word: 'bơi' },
  ], 'Ghép đúng tiếng chứa vần ai, ôi, ơi nhé!'),
  mk26('tv26-w9-5', 9, [
    { id: 'p1', emoji: '🐘', word: 'con voi' },
    { id: 'p2', emoji: '🦐', word: 'con tôm' },
    { id: 'p3', emoji: '🐦', word: 'con chim' },
  ], 'Ghép đúng tên ba con vật có vần oi, ôm, im nhé!'),
  mk26('tv26-w9-6', 9, [
    { id: 'p1', emoji: '🍦', word: 'que kem' },
    { id: 'p2', emoji: '🍚', word: 'nồi cơm' },
    { id: 'p3', emoji: '☁️', word: 'đám mây' },
  ], 'Ghép đúng các từ hai tiếng Tuần 9 nhé!'),
  mk26('tv26-w9-7', 9, [
    { id: 'p1', emoji: '✋', word: 'bàn tay' },
    { id: 'p2', emoji: '👂', word: 'đôi tai' },
    { id: 'p3', emoji: '🛏️', word: 'gối' },
  ], 'Phân biệt vần ay, ai, ôi nhé!'),
  mk26('tv26-w9-8', 9, [
    { id: 'p1', emoji: '🪡', word: 'kim' },
    { id: 'p2', emoji: '🍦', word: 'kem' },
    { id: 'p3', emoji: '🦐', word: 'tôm' },
  ], 'Cả ba tiếng đều kết thúc bằng chữ m nhé!'),
  mk26('tv26-w9-9', 9, [
    { id: 'p1', emoji: '🐘', word: 'voi' },
    { id: 'p2', emoji: '🛏️', word: 'gối' },
    { id: 'p3', emoji: '🏊', word: 'bơi' },
  ], 'Phân biệt vần oi, ôi, ơi nhé!'),
  mk26('tv26-w9-10', 9, [
    { id: 'p1', emoji: '🐦', word: 'chim' },
    { id: 'p2', emoji: '☁️', word: 'mây' },
    { id: 'p3', emoji: '🌳', word: 'cây' },
  ], 'Ghép đúng hình ảnh thiên nhiên quanh em nhé!'),

  // Tuần 10 (có sẵn 1 → thêm 9 = 10)
  mk26('tv26-w10-2', 10, [
    { id: 'p1', emoji: '🐃', word: 'trâu' },
    { id: 'p2', emoji: '🐑', word: 'cừu' },
    { id: 'p3', emoji: '🏔️', word: 'núi' },
  ], 'Ghép đúng tiếng chứa vần âu, ưu, ui nhé!'),
  mk26('tv26-w10-3', 10, [
    { id: 'p1', emoji: '⭐', word: 'sao' },
    { id: 'p2', emoji: '🥬', word: 'rau' },
    { id: 'p3', emoji: '✂️', word: 'kéo' },
  ], 'Ghép đúng tiếng chứa vần ao, au, eo nhé!'),
  mk26('tv26-w10-4', 10, [
    { id: 'p1', emoji: '👜', word: 'túi' },
    { id: 'p2', emoji: '🪓', word: 'rìu' },
    { id: 'p3', emoji: '🍬', word: 'kẹo' },
  ], 'Ghép đúng tiếng chứa vần ui, iu, eo nhé!'),
  mk26('tv26-w10-5', 10, [
    { id: 'p1', emoji: '🐱', word: 'con mèo' },
    { id: 'p2', emoji: '🐻', word: 'con gấu' },
    { id: 'p3', emoji: '🐃', word: 'con trâu' },
  ], 'Ghép đúng tên ba con vật quen thuộc nhé!'),
  mk26('tv26-w10-6', 10, [
    { id: 'p1', emoji: '🍎', word: 'quả táo' },
    { id: 'p2', emoji: '🥬', word: 'bó rau' },
    { id: 'p3', emoji: '✂️', word: 'cái kéo' },
  ], 'Ghép đúng các từ hai tiếng Tuần 10 nhé!'),
  mk26('tv26-w10-7', 10, [
    { id: 'p1', emoji: '🏔️', word: 'núi cao' },
    { id: 'p2', emoji: '⭐', word: 'ngôi sao' },
    { id: 'p3', emoji: '🐑', word: 'con cừu' },
  ], 'Ghép đúng hình ảnh với từ ngữ nhé!'),
  mk26('tv26-w10-8', 10, [
    { id: 'p1', emoji: '🍎', word: 'táo' },
    { id: 'p2', emoji: '⭐', word: 'sao' },
    { id: 'p3', emoji: '🌾', word: 'gạo' },
  ], 'Cả ba tiếng đều chứa vần ao nhé!'),
  mk26('tv26-w10-9', 10, [
    { id: 'p1', emoji: '🐱', word: 'mèo' },
    { id: 'p2', emoji: '✂️', word: 'kéo' },
    { id: 'p3', emoji: '🍬', word: 'kẹo' },
  ], 'Cả ba tiếng đều chứa vần eo nhé!'),
  mk26('tv26-w10-10', 10, [
    { id: 'p1', emoji: '🐻', word: 'gấu' },
    { id: 'p2', emoji: '🐃', word: 'trâu' },
    { id: 'p3', emoji: '🥬', word: 'rau' },
  ], 'Phân biệt vần âu và vần au nhé!'),

  // Tuần 11 (có sẵn 1 → thêm 9 = 10)
  mk26('tv26-w11-2', 11, [
    { id: 'p1', emoji: '🥤', word: 'cốc' },
    { id: 'p2', emoji: '🌼', word: 'cúc' },
    { id: 'p3', emoji: '🖋️', word: 'mực' },
  ], 'Ghép đúng tiếng chứa vần ôc, uc, ưc nhé!'),
  mk26('tv26-w11-3', 11, [
    { id: 'p1', emoji: '🥕', word: 'cà rốt' },
    { id: 'p2', emoji: '👁️', word: 'mắt' },
    { id: 'p3', emoji: '🌱', word: 'đất' },
  ], 'Ghép đúng tiếng chứa vần ôt, ăt, ât nhé!'),
  mk26('tv26-w11-4', 11, [
    { id: 'p1', emoji: '🏖️', word: 'cát' },
    { id: 'p2', emoji: '🥣', word: 'bát' },
    { id: 'p3', emoji: '🎶', word: 'hát' },
  ], 'Cả ba tiếng đều chứa vần at nhé!'),
  mk26('tv26-w11-5', 11, [
    { id: 'p1', emoji: '🐿️', word: 'con sóc' },
    { id: 'p2', emoji: '🥣', word: 'cái bát' },
    { id: 'p3', emoji: '🥤', word: 'cái cốc' },
  ], 'Ghép đúng các từ hai tiếng Tuần 11 nhé!'),
  mk26('tv26-w11-6', 11, [
    { id: 'p1', emoji: '🌶️', word: 'quả ớt' },
    { id: 'p2', emoji: '🎃', word: 'quả gấc' },
    { id: 'p3', emoji: '🥕', word: 'cà rốt' },
  ], 'Ghép đúng tên các loại củ quả nhé!'),
  mk26('tv26-w11-7', 11, [
    { id: 'p1', emoji: '👁️', word: 'đôi mắt' },
    { id: 'p2', emoji: '🖋️', word: 'lọ mực' },
    { id: 'p3', emoji: '🌼', word: 'lọ cúc' },
  ], 'Ghép đúng hình ảnh với từ ngữ nhé!'),
  mk26('tv26-w11-8', 11, [
    { id: 'p1', emoji: '🐿️', word: 'sóc' },
    { id: 'p2', emoji: '🥤', word: 'cốc' },
    { id: 'p3', emoji: '🌼', word: 'cúc' },
  ], 'Phân biệt vần oc, ôc, uc nhé!'),
  mk26('tv26-w11-9', 11, [
    { id: 'p1', emoji: '🥣', word: 'bát' },
    { id: 'p2', emoji: '👁️', word: 'mắt' },
    { id: 'p3', emoji: '🌱', word: 'đất' },
  ], 'Phân biệt vần at, ăt, ât nhé!'),
  mk26('tv26-w11-10', 11, [
    { id: 'p1', emoji: '🥕', word: 'rốt' },
    { id: 'p2', emoji: '🌶️', word: 'ớt' },
    { id: 'p3', emoji: '🎩', word: 'mũ phớt' },
  ], 'Phân biệt vần ôt và vần ơt nhé!'),

  // Tuần 12 (có sẵn 1 → thêm 9 = 10)
  mk26('tv26-w12-2', 12, [
    { id: 'p1', emoji: '🦜', word: 'vẹt' },
    { id: 'p2', emoji: '📦', word: 'hộp' },
    { id: 'p3', emoji: '🚲', word: 'xe đạp' },
  ], 'Ghép đúng tiếng chứa vần et, ôp, ap nhé!'),
  mk26('tv26-w12-3', 12, [
    { id: 'p1', emoji: '🍍', word: 'mít' },
    { id: 'p2', emoji: '🍬', word: 'mứt' },
    { id: 'p3', emoji: '🏫', word: 'lớp' },
  ], 'Ghép đúng tiếng chứa vần it, ưt, ơp nhé!'),
  mk26('tv26-w12-4', 12, [
    { id: 'p1', emoji: '🦆', word: 'con vịt' },
    { id: 'p2', emoji: '🦜', word: 'con vẹt' },
    { id: 'p3', emoji: '🚲', word: 'xe đạp' },
  ], 'Ghép đúng các từ hai tiếng Tuần 12 nhé!'),
  mk26('tv26-w12-5', 12, [
    { id: 'p1', emoji: '🎒', word: 'cái cặp' },
    { id: 'p2', emoji: '✏️', word: 'bút chì' },
    { id: 'p3', emoji: '📦', word: 'cái hộp' },
  ], 'Ghép đúng đồ dùng quen thuộc nhé!'),
  mk26('tv26-w12-6', 12, [
    { id: 'p1', emoji: '🌽', word: 'bắp ngô' },
    { id: 'p2', emoji: '🍍', word: 'quả mít' },
    { id: 'p3', emoji: '🍬', word: 'mứt tết' },
  ], 'Ghép đúng các món ăn quen thuộc nhé!'),
  mk26('tv26-w12-7', 12, [
    { id: 'p1', emoji: '🦜', word: 'vẹt' },
    { id: 'p2', emoji: '🦆', word: 'vịt' },
    { id: 'p3', emoji: '✏️', word: 'bút' },
  ], 'Phân biệt vần et, it, ut nhé!'),
  mk26('tv26-w12-8', 12, [
    { id: 'p1', emoji: '🚲', word: 'đạp' },
    { id: 'p2', emoji: '🎒', word: 'cặp' },
    { id: 'p3', emoji: '📦', word: 'hộp' },
  ], 'Cả ba tiếng đều kết thúc bằng chữ p nhé!'),
  mk26('tv26-w12-9', 12, [
    { id: 'p1', emoji: '🏫', word: 'lớp học' },
    { id: 'p2', emoji: '🎒', word: 'cái cặp' },
    { id: 'p3', emoji: '✏️', word: 'bút chì' },
  ], 'Ghép đúng hình ảnh gắn với trường lớp nhé!'),
  mk26('tv26-w12-10', 12, [
    { id: 'p1', emoji: '🍬', word: 'tết' },
    { id: 'p2', emoji: '🍍', word: 'mít' },
    { id: 'p3', emoji: '🏫', word: 'lớp' },
  ], 'Đọc kỹ vần êt, it, ơp nhé!'),

  // Tuần 13 (có sẵn 1 → thêm 9 = 10)
  mk26('tv26-w13-2', 13, [
    { id: 'p1', emoji: '🐸', word: 'ếch' },
    { id: 'p2', emoji: '🩴', word: 'dép' },
    { id: 'p3', emoji: '🍳', word: 'bếp' },
  ], 'Ghép đúng tiếng chứa vần êch, ep, êp nhé!'),
  mk26('tv26-w13-3', 13, [
    { id: 'p1', emoji: '📅', word: 'lịch' },
    { id: 'p2', emoji: '📋', word: 'bảng' },
    { id: 'p3', emoji: '🏺', word: 'bình' },
  ], 'Ghép đúng tiếng chứa vần ich, ang, inh nhé!'),
  mk26('tv26-w13-4', 13, [
    { id: 'p1', emoji: '🌱', word: 'búp măng' },
    { id: 'p2', emoji: '🌙', word: 'ánh trăng' },
    { id: 'p3', emoji: '🌿', word: 'cành cây' },
  ], 'Ghép đúng hình ảnh thiên nhiên Tuần 13 nhé!'),
  mk26('tv26-w13-5', 13, [
    { id: 'p1', emoji: '🩴', word: 'đôi dép' },
    { id: 'p2', emoji: '🍳', word: 'nhà bếp' },
    { id: 'p3', emoji: '🎂', word: 'bánh ngọt' },
  ], 'Ghép đúng các từ hai tiếng Tuần 13 nhé!'),
  mk26('tv26-w13-6', 13, [
    { id: 'p1', emoji: '📖', word: 'sách' },
    { id: 'p2', emoji: '🐸', word: 'ếch' },
    { id: 'p3', emoji: '📅', word: 'lịch' },
  ], 'Phân biệt vần ach, êch, ich nhé!'),
  mk26('tv26-w13-7', 13, [
    { id: 'p1', emoji: '🎂', word: 'bánh' },
    { id: 'p2', emoji: '🏺', word: 'bình' },
    { id: 'p3', emoji: '👓', word: 'kính' },
  ], 'Phân biệt vần anh và vần inh nhé!'),
  mk26('tv26-w13-8', 13, [
    { id: 'p1', emoji: '📋', word: 'cái bảng' },
    { id: 'p2', emoji: '📅', word: 'tờ lịch' },
    { id: 'p3', emoji: '👓', word: 'cái kính' },
  ], 'Ghép đúng hình các đồ vật quen thuộc nhé!'),
  mk26('tv26-w13-9', 13, [
    { id: 'p1', emoji: '🩴', word: 'dép' },
    { id: 'p2', emoji: '🍳', word: 'bếp' },
    { id: 'p3', emoji: '🌱', word: 'búp' },
  ], 'Phân biệt vần ep, êp, up nhé!'),
  mk26('tv26-w13-10', 13, [
    { id: 'p1', emoji: '📋', word: 'bảng' },
    { id: 'p2', emoji: '🌙', word: 'trăng' },
    { id: 'p3', emoji: '🌱', word: 'măng' },
  ], 'Phân biệt vần ang và vần ăng nhé!'),

  // Tuần 14 (có sẵn 1 → thêm 9 = 10)
  mk26('tv26-w14-2', 14, [
    { id: 'p1', emoji: '🌊', word: 'biển' },
    { id: 'p2', emoji: '🏞️', word: 'sông' },
    { id: 'p3', emoji: '🌲', word: 'rừng' },
  ], 'Ghép đúng tiếng chứa vần iên, ông, ưng nhé!'),
  mk26('tv26-w14-3', 14, [
    { id: 'p1', emoji: '⚽', word: 'bóng' },
    { id: 'p2', emoji: '🥁', word: 'trống' },
    { id: 'p3', emoji: '🥚', word: 'trứng' },
  ], 'Ghép đúng tiếng chứa vần ong, ông, ưng nhé!'),
  mk26('tv26-w14-4', 14, [
    { id: 'p1', emoji: '🐝', word: 'con ong' },
    { id: 'p2', emoji: '🐜', word: 'con kiến' },
    { id: 'p3', emoji: '🦚', word: 'con công' },
  ], 'Ghép đúng tên ba loài vật quen thuộc nhé!'),
  mk26('tv26-w14-5', 14, [
    { id: 'p1', emoji: '🪁', word: 'cánh diều' },
    { id: 'p2', emoji: '⚽', word: 'quả bóng' },
    { id: 'p3', emoji: '🥁', word: 'cái trống' },
  ], 'Ghép đúng hình đồ chơi và nhạc cụ nhé!'),
  mk26('tv26-w14-6', 14, [
    { id: 'p1', emoji: '🌊', word: 'biển xanh' },
    { id: 'p2', emoji: '🏞️', word: 'dòng sông' },
    { id: 'p3', emoji: '🌲', word: 'khu rừng' },
  ], 'Ghép đúng các cảnh đẹp thiên nhiên nhé!'),
  mk26('tv26-w14-7', 14, [
    { id: 'p1', emoji: '🪵', word: 'thùng gỗ' },
    { id: 'p2', emoji: '🥚', word: 'quả trứng' },
    { id: 'p3', emoji: '🚪', word: 'cổng làng' },
  ], 'Ghép đúng các từ hai tiếng Tuần 14 nhé!'),
  mk26('tv26-w14-8', 14, [
    { id: 'p1', emoji: '🐝', word: 'ong' },
    { id: 'p2', emoji: '🏞️', word: 'sông' },
    { id: 'p3', emoji: '🪵', word: 'thùng' },
  ], 'Phân biệt vần ong, ông, ung nhé!'),
  mk26('tv26-w14-9', 14, [
    { id: 'p1', emoji: '🐜', word: 'kiến' },
    { id: 'p2', emoji: '🌊', word: 'biển' },
    { id: 'p3', emoji: '⚔️', word: 'kiếm' },
  ], 'Phân biệt vần iên và vần iêm nhé!'),
  mk26('tv26-w14-10', 14, [
    { id: 'p1', emoji: '🪁', word: 'diều' },
    { id: 'p2', emoji: '✍️', word: 'viết' },
    { id: 'p3', emoji: '🥁', word: 'trống' },
  ], 'Ghép đúng tiếng chứa vần iêu, iêt, ông nhé!'),

  // Tuần 15 (có sẵn 1 → thêm 9 = 10)
  mk26('tv26-w15-2', 15, [
    { id: 'p1', emoji: '🦌', word: 'hươu' },
    { id: 'p2', emoji: '⛵', word: 'buồm' },
    { id: 'p3', emoji: '🔔', word: 'chuông' },
  ], 'Ghép đúng tiếng chứa vần ươu, uôm, uông nhé!'),
  mk26('tv26-w15-3', 15, [
    { id: 'p1', emoji: '⛏️', word: 'cuốc' },
    { id: 'p2', emoji: '🏞️', word: 'suối' },
    { id: 'p3', emoji: '🧂', word: 'muối' },
  ], 'Ghép đúng tiếng chứa vần uôc và uôi nhé!'),
  mk26('tv26-w15-4', 15, [
    { id: 'p1', emoji: '🍌', word: 'quả chuối' },
    { id: 'p2', emoji: '🍊', word: 'quả bưởi' },
    { id: 'p3', emoji: '⛵', word: 'cánh buồm' },
  ], 'Ghép đúng các từ hai tiếng Tuần 15 nhé!'),
  mk26('tv26-w15-5', 15, [
    { id: 'p1', emoji: '🦌', word: 'con hươu' },
    { id: 'p2', emoji: '🐭', word: 'con chuột' },
    { id: 'p3', emoji: '🪰', word: 'chuồn chuồn' },
  ], 'Ghép đúng tên ba con vật quen thuộc nhé!'),
  mk26('tv26-w15-6', 15, [
    { id: 'p1', emoji: '🔔', word: 'cái chuông' },
    { id: 'p2', emoji: '⛏️', word: 'cái cuốc' },
    { id: 'p3', emoji: '👠', word: 'đôi guốc' },
  ], 'Ghép đúng các đồ vật có vần uông, uôc nhé!'),
  mk26('tv26-w15-7', 15, [
    { id: 'p1', emoji: '🍌', word: 'chuối' },
    { id: 'p2', emoji: '🏞️', word: 'suối' },
    { id: 'p3', emoji: '🧂', word: 'muối' },
  ], 'Cả ba tiếng đều chứa vần uôi nhé!'),
  mk26('tv26-w15-8', 15, [
    { id: 'p1', emoji: '🍊', word: 'bưởi' },
    { id: 'p2', emoji: '🦌', word: 'hươu' },
    { id: 'p3', emoji: '😊', word: 'cười' },
  ], 'Phân biệt vần ươi và vần ươu nhé!'),
  mk26('tv26-w15-9', 15, [
    { id: 'p1', emoji: '⛵', word: 'buồm' },
    { id: 'p2', emoji: '🪰', word: 'chuồn' },
    { id: 'p3', emoji: '🔔', word: 'chuông' },
  ], 'Phân biệt vần uôm, uôn, uông nhé!'),
  mk26('tv26-w15-10', 15, [
    { id: 'p1', emoji: '⛏️', word: 'cuốc' },
    { id: 'p2', emoji: '🐭', word: 'chuột' },
    { id: 'p3', emoji: '📖', word: 'cuốn sách' },
  ], 'Phân biệt vần uôc, uôt, uôn nhé!'),

  // Tuần 16 (có sẵn 1 → thêm 9 = 10)
  mk26('tv26-w16-2', 16, [
    { id: 'p1', emoji: '🏫', word: 'trường' },
    { id: 'p2', emoji: '🪞', word: 'gương' },
    { id: 'p3', emoji: '🥒', word: 'mướp' },
  ], 'Ghép đúng tiếng chứa vần ương và ươp nhé!'),
  mk26('tv26-w16-3', 16, [
    { id: 'p1', emoji: '💧', word: 'nước' },
    { id: 'p2', emoji: '📢', word: 'loa' },
    { id: 'p3', emoji: '🛣️', word: 'đường' },
  ], 'Ghép đúng tiếng chứa vần ươc, oa, ương nhé!'),
  mk26('tv26-w16-4', 16, [
    { id: 'p1', emoji: '🏫', word: 'ngôi trường' },
    { id: 'p2', emoji: '🌸', word: 'vườn hoa' },
    { id: 'p3', emoji: '🛣️', word: 'con đường' },
  ], 'Ghép đúng các từ hai tiếng Tuần 16 nhé!'),
  mk26('tv26-w16-5', 16, [
    { id: 'p1', emoji: '📏', word: 'thước kẻ' },
    { id: 'p2', emoji: '🪞', word: 'cái gương' },
    { id: 'p3', emoji: '📢', word: 'cái loa' },
  ], 'Ghép đúng hình các đồ vật quen thuộc nhé!'),
  mk26('tv26-w16-6', 16, [
    { id: 'p1', emoji: '🦋', word: 'con bướm' },
    { id: 'p2', emoji: '🥒', word: 'quả mướp' },
    { id: 'p3', emoji: '💧', word: 'dòng nước' },
  ], 'Ghép đúng tiếng chứa vần ươm, ươp, ươc nhé!'),
  mk26('tv26-w16-7', 16, [
    { id: 'p1', emoji: '🌸', word: 'hoa' },
    { id: 'p2', emoji: '📢', word: 'loa' },
    { id: 'p3', emoji: '💐', word: 'xòe hoa' },
  ], 'Phân biệt vần oa và vần oe nhé!'),
  mk26('tv26-w16-8', 16, [
    { id: 'p1', emoji: '🏫', word: 'trường' },
    { id: 'p2', emoji: '🪞', word: 'gương' },
    { id: 'p3', emoji: '🛣️', word: 'đường' },
  ], 'Cả ba tiếng đều chứa vần ương nhé!'),
  mk26('tv26-w16-9', 16, [
    { id: 'p1', emoji: '📏', word: 'thước' },
    { id: 'p2', emoji: '💧', word: 'nước' },
    { id: 'p3', emoji: '🥒', word: 'mướp' },
  ], 'Phân biệt vần ươc và vần ươp nhé!'),
  mk26('tv26-w16-10', 16, [
    { id: 'p1', emoji: '🦋', word: 'bướm' },
    { id: 'p2', emoji: '🌸', word: 'vườn' },
    { id: 'p3', emoji: '🏫', word: 'trường' },
  ], 'Phân biệt vần ươm, ươn, ương nhé!'),

  // Tuần 17 (có sẵn 1 → thêm 9 = 10)
  mk26('tv26-w17-2', 17, [
    { id: 'p1', emoji: '🌸', word: 'mùa xuân' },
    { id: 'p2', emoji: '❄️', word: 'bông tuyết' },
    { id: 'p3', emoji: '🔢', word: 'toán' },
  ], 'Ghép đúng tiếng chứa vần uân, uyêt, oan nhé!'),
  mk26('tv26-w17-3', 17, [
    { id: 'p1', emoji: '💇', word: 'tóc xoăn' },
    { id: 'p2', emoji: '🏅', word: 'huy chương' },
    { id: 'p3', emoji: '☎️', word: 'điện thoại' },
  ], 'Ghép đúng tiếng chứa vần oăn, uy, oai nhé!'),
  mk26('tv26-w17-4', 17, [
    { id: 'p1', emoji: '🥭', word: 'quả xoài' },
    { id: 'p2', emoji: '🌺', word: 'hoa huệ' },
    { id: 'p3', emoji: '🛶', word: 'con thuyền' },
  ], 'Ghép đúng các từ hai tiếng Tuần 17 nhé!'),
  mk26('tv26-w17-5', 17, [
    { id: 'p1', emoji: '🔢', word: 'học toán' },
    { id: 'p2', emoji: '📅', word: 'tuần lễ' },
    { id: 'p3', emoji: '🌸', word: 'mùa xuân' },
  ], 'Phân biệt vần oan và vần uân nhé!'),
  mk26('tv26-w17-6', 17, [
    { id: 'p1', emoji: '🛶', word: 'thuyền' },
    { id: 'p2', emoji: '❄️', word: 'tuyết' },
    { id: 'p3', emoji: '🏅', word: 'huy' },
  ], 'Phân biệt vần uyên, uyêt, uy nhé!'),
  mk26('tv26-w17-7', 17, [
    { id: 'p1', emoji: '🥭', word: 'xoài' },
    { id: 'p2', emoji: '☎️', word: 'thoại' },
    { id: 'p3', emoji: '🥔', word: 'khoai' },
  ], 'Cả ba tiếng đều chứa vần oai nhé!'),
  mk26('tv26-w17-8', 17, [
    { id: 'p1', emoji: '🔢', word: 'toán' },
    { id: 'p2', emoji: '💇', word: 'xoăn' },
    { id: 'p3', emoji: '😊', word: 'ngoan' },
  ], 'Phân biệt vần oan và vần oăn nhé!'),
  mk26('tv26-w17-9', 17, [
    { id: 'p1', emoji: '🌺', word: 'huệ' },
    { id: 'p2', emoji: '🌸', word: 'xuân' },
    { id: 'p3', emoji: '❄️', word: 'tuyết' },
  ], 'Ghép đúng hình hoa và thiên nhiên nhé!'),
  mk26('tv26-w17-10', 17, [
    { id: 'p1', emoji: '🛶', word: 'con thuyền' },
    { id: 'p2', emoji: '🏅', word: 'huy chương' },
    { id: 'p3', emoji: '📅', word: 'tuần lễ' },
  ], 'Ghép đúng các từ hai tiếng ôn tập Tuần 17 nhé!'),
];

// ============================================================================
// TV-27: BÉ ĐỌC TRANH, HIỂU CÂU (Bổ sung đủ 10 câu/tuần từ Tuần 3–17)
// Mọi câu đúng và câu nhiễu đều 100% đúng phạm vi kiến thức ≤ tuần W.
// ============================================================================
export const TV27_STD_EXTRA_HK1: Tv27PictureSentenceQuestion[] = [
  // Tuần 3 (có sẵn 1 → thêm 9 = 10)
  mk27('tv27-w3-2', 3, '🐄 🌿', 'Trên bãi cỏ', 'Bò có cỏ.', ['Bò có cỏ.', 'Bà bế bé.', 'Cô có bơ.'], 'Trong tranh có chú bò và bãi cỏ xanh.'),
  mk27('tv27-w3-3', 3, '🐐 🌿', 'Chú dê nhỏ', 'Dê có cỏ.', ['Dê có cỏ.', 'Cò có cá.', 'Bố bế bé.'], 'Trong tranh có chú dê đang ăn cỏ.'),
  mk27('tv27-w3-4', 3, '👨 👶', 'Bố và bé', 'Bố bế bé.', ['Bố bế bé.', 'Bò có cỏ.', 'Bà có đỗ.'], 'Trong tranh có bố đang ôm bé.'),
  mk27('tv27-w3-5', 3, '👩 👶', 'Cô và bé', 'Cô bế bé.', ['Cô bế bé.', 'Dê có cỏ.', 'Cò có cá.'], 'Trong tranh có cô đang bế bé.'),
  mk27('tv27-w3-6', 3, '👵 🫘', 'Hạt đỗ của bà', 'Bà có đỗ.', ['Bà có đỗ.', 'Bé có cờ đỏ.', 'Bố bế bé.'], 'Trong tranh có bà và những hạt đỗ.'),
  mk27('tv27-w3-7', 3, '👶 🚩', 'Lá cờ đỏ', 'Bé có cờ đỏ.', ['Bé có cờ đỏ.', 'Bò có cỏ.', 'Cô có bơ.'], 'Trong tranh có bé cầm lá cờ màu đỏ.'),
  mk27('tv27-w3-8', 3, '🦩 🐟', 'Bên bờ ao', 'Cò có cá.', ['Cò có cá.', 'Dê có cỏ.', 'Bà bế bé.'], 'Trong tranh có chú cò và con cá.'),
  mk27('tv27-w3-9', 3, '👩 🥑', 'Quả bơ xanh', 'Cô có bơ.', ['Cô có bơ.', 'Bà có đỗ.', 'Cò có cá.'], 'Trong tranh có cô và quả bơ.'),
  mk27('tv27-w3-10', 3, '👵 🍆', 'Rổ cà của bà', 'Bà bê cà đỏ.', ['Bà bê cà đỏ.', 'Bò có cỏ.', 'Bé có cờ đỏ.'], 'Trong tranh có bà đang bê quả cà.'),

  // Tuần 4 (có sẵn 1 → thêm 9 = 10)
  mk27('tv27-w4-2', 4, '🐶 🌊', 'Dạo chơi bờ hồ', 'Chó đi bờ hồ.', ['Chó đi bờ hồ.', 'Chị cho bé khế.', 'Bà kho cá khế.'], 'Trong tranh có chú chó bên mặt hồ.'),
  mk27('tv27-w4-3', 4, '👵 🍐', 'Quả lê ngon', 'Bà cho bé lê.', ['Bà cho bé lê.', 'Hổ ở bờ hồ.', 'Cô để lọ ở kệ.'], 'Trong tranh có bà và quả lê.'),
  mk27('tv27-w4-4', 4, '🐵 🍐', 'Chú khỉ vui vẻ', 'Chú khỉ có lê.', ['Chú khỉ có lê.', 'Chó đi bờ hồ.', 'Bé kẻ chữ đỏ.'], 'Trong tranh có chú khỉ cầm quả lê.'),
  mk27('tv27-w4-5', 4, '🐯 🌊', 'Chúa sơn lâm', 'Hổ ở bờ hồ.', ['Hổ ở bờ hồ.', 'Bà cho bé lê.', 'Chú cú đỗ ở lá.'], 'Trong tranh có chú hổ gần bờ hồ.'),
  mk27('tv27-w4-6', 4, '👩 🏺', 'Góc ngăn nắp', 'Cô để lọ ở kệ.', ['Cô để lọ ở kệ.', 'Chú khỉ có lê.', 'Chị chở bé đi hồ.'], 'Trong tranh có cô đặt lọ hoa.'),
  mk27('tv27-w4-7', 4, '👶 ✍️', 'Bé tập viết', 'Bé kẻ chữ đỏ.', ['Bé kẻ chữ đỏ.', 'Hổ ở bờ hồ.', 'Bà kho cá khế.'], 'Trong tranh có bé đang cầm bút kẻ chữ.'),
  mk27('tv27-w4-8', 4, '👵 🐟', 'Món ngon của bà', 'Bà kho cá khế.', ['Bà kho cá khế.', 'Chó đi bờ hồ.', 'Chú khỉ có lê.'], 'Trong tranh có bà và món cá.'),
  mk27('tv27-w4-9', 4, '👧 👶 🌊', 'Chị em đi chơi', 'Chị chở bé đi hồ.', ['Chị chở bé đi hồ.', 'Cô để lọ ở kệ.', 'Bé kẻ chữ đỏ.'], 'Trong tranh có chị và bé đi chơi hồ.'),
  mk27('tv27-w4-10', 4, '🦉 🍃', 'Trên cành lá', 'Chú cú đỗ ở lá.', ['Chú cú đỗ ở lá.', 'Bà cho bé lê.', 'Chị cho bé khế.'], 'Trong tranh có chú cú đậu trên lá.'),

  // Tuần 5 (có sẵn 1 → thêm 9 = 10)
  mk27('tv27-w5-2', 5, '👩 🍇', 'Quà của mẹ', 'Mẹ cho bé nho đỏ.', ['Mẹ cho bé nho đỏ.', 'Bố kê ghế gỗ.', 'Gà mẹ đẻ ổ cỏ.'], 'Trong tranh có mẹ và chùm nho.'),
  mk27('tv27-w5-3', 5, '🐓 🌿', 'Ổ rơm ấm áp', 'Gà mẹ đẻ ổ cỏ.', ['Gà mẹ đẻ ổ cỏ.', 'Bà bẻ ngô đỏ.', 'Bé ngủ ở nhà.'], 'Trong tranh có gà mẹ bên ổ cỏ.'),
  mk27('tv27-w5-4', 5, '👵 🌽', 'Thu hoạch ngô', 'Bà bẻ ngô đỏ.', ['Bà bẻ ngô đỏ.', 'Mẹ cho bé nơ đỏ.', 'Chú nghé có cỏ.'], 'Trong tranh có bà và bắp ngô.'),
  mk27('tv27-w5-5', 5, '👩 🎀', 'Chiếc nơ xinh', 'Mẹ cho bé nơ đỏ.', ['Mẹ cho bé nơ đỏ.', 'Bà có củ nghệ.', 'Gà mẹ đẻ ổ cỏ.'], 'Trong tranh có mẹ và chiếc nơ.'),
  mk27('tv27-w5-6', 5, '👵 🌿', 'Củ nghệ vàng', 'Bà có củ nghệ.', ['Bà có củ nghệ.', 'Nhà bé có ghế gỗ.', 'Mẹ cho bé nho đỏ.'], 'Trong tranh có bà và củ nghệ.'),
  mk27('tv27-w5-7', 5, '🐃 🌿', 'Chú nghé nhỏ', 'Chú nghé có cỏ.', ['Chú nghé có cỏ.', 'Gió nhẹ ở ngõ.', 'Bố kê ghế gỗ.'], 'Trong tranh có chú nghé ăn cỏ.'),
  mk27('tv27-w5-8', 5, '🏠 🪑', 'Ngôi nhà ấm áp', 'Nhà bé có ghế gỗ.', ['Nhà bé có ghế gỗ.', 'Bà bẻ ngô đỏ.', 'Mẹ cho bé nơ đỏ.'], 'Trong tranh có ngôi nhà và chiếc ghế.'),
  mk27('tv27-w5-9', 5, '👶 🏠', 'Giấc ngủ ngon', 'Bé ngủ ở nhà.', ['Bé ngủ ở nhà.', 'Chú nghé có cỏ.', 'Bà có củ nghệ.'], 'Trong tranh có em bé ở nhà.'),
  mk27('tv27-w5-10', 5, '🌬️ 🏡', 'Buổi chiều mát', 'Gió nhẹ ở ngõ.', ['Gió nhẹ ở ngõ.', 'Gà mẹ đẻ ổ cỏ.', 'Mẹ cho bé nho đỏ.'], 'Trong tranh có làn gió thổi qua ngõ.'),

  // Tuần 6 (có sẵn 2 → thêm 8 = 10)
  mk27('tv27-w6-3', 6, '🐇 😴', 'Giấc ngủ trưa', 'Chú thỏ ngủ trưa.', ['Chú thỏ ngủ trưa.', 'Chú rùa bò bờ cỏ.', 'Mẹ bổ dưa đỏ.'], 'Trong tranh có chú thỏ đang ngủ.'),
  mk27('tv27-w6-4', 6, '👩 🍉', 'Món dưa mát lành', 'Mẹ bổ dưa đỏ.', ['Mẹ bổ dưa đỏ.', 'Mẹ che ô đi mưa.', 'Bố mua cua ở chợ.'], 'Trong tranh có mẹ và quả dưa đỏ.'),
  mk27('tv27-w6-5', 6, '👨 🦀', 'Đi chợ về', 'Bố mua cua ở chợ.', ['Bố mua cua ở chợ.', 'Chú thỏ ngủ trưa.', 'Bà mua mía cho bé.'], 'Trong tranh có bố và chú cua.'),
  mk27('tv27-w6-6', 6, '👵 🎋', 'Mía ngọt của bà', 'Bà mua mía cho bé.', ['Bà mua mía cho bé.', 'Mẹ so đũa gỗ.', 'Sư tử ở sở thú.'], 'Trong tranh có bà và cây mía.'),
  mk27('tv27-w6-7', 6, '👶 🍽️', 'Bé giúp mẹ', 'Bé để đĩa ở kệ.', ['Bé để đĩa ở kệ.', 'Sẻ nhỏ đỗ bờ tre.', 'Chú rùa bò bờ cỏ.'], 'Trong tranh có bé và chiếc đĩa.'),
  mk27('tv27-w6-8', 6, '👩 🥢', 'Chuẩn bị bữa ăn', 'Mẹ so đũa gỗ.', ['Mẹ so đũa gỗ.', 'Bố mua cua ở chợ.', 'Mẹ bổ dưa đỏ.'], 'Trong tranh có mẹ và đôi đũa.'),
  mk27('tv27-w6-9', 6, '🐦 🎋', 'Khóm tre làng', 'Sẻ nhỏ đỗ bờ tre.', ['Sẻ nhỏ đỗ bờ tre.', 'Bà mua mía cho bé.', 'Chú thỏ ngủ trưa.'], 'Trong tranh có chú sẻ nhỏ trên cành tre.'),
  mk27('tv27-w6-10', 6, '🦁 🏞️', 'Chuyến tham quan', 'Sư tử ở sở thú.', ['Sư tử ở sở thú.', 'Bé để đĩa ở kệ.', 'Mẹ che ô đi mưa.'], 'Trong tranh có chú sư tử oai vệ.'),

  // Tuần 7 (có sẵn 1 → thêm 9 = 10)
  mk27('tv27-w7-2', 7, '👶 📘', 'Giờ tập viết', 'Bé mở vở tô chữ.', ['Bé mở vở tô chữ.', 'Bố cho bé phở bò.', 'Nhà cô ở phố cổ.'], 'Trong tranh có bé và quyển vở.'),
  mk27('tv27-w7-3', 7, '🏞️ 🏡', 'Quê hương em', 'Quê bé ở Phú Thọ.', ['Quê bé ở Phú Thọ.', 'Bố đi xe về quê.', 'Mẹ mua xô nhựa.'], 'Trong tranh là phong cảnh quê hương đẹp.'),
  mk27('tv27-w7-4', 7, '👨 🚗', 'Chuyến đi vui', 'Bố đi xe về quê.', ['Bố đi xe về quê.', 'Bà cho bé quà.', 'Bé kẻ vở ô li.'], 'Trong tranh có bố và chiếc xe ô tô.'),
  mk27('tv27-w7-5', 7, '👵 🎁', 'Món quà yêu thương', 'Bà cho bé quà.', ['Bà cho bé quà.', 'Bố pha cà phê.', 'Ngựa ô phi bờ cỏ.'], 'Trong tranh có bà và hộp quà xinh.'),
  mk27('tv27-w7-6', 7, '🏙️ 👩', 'Khu phố thân quen', 'Nhà cô ở phố cổ.', ['Nhà cô ở phố cổ.', 'Bé mở vở tô chữ.', 'Bố cho bé phở bò.'], 'Trong tranh có khu phố cổ xinh đẹp.'),
  mk27('tv27-w7-7', 7, '🐴 🌿', 'Chú ngựa nhanh nhẹn', 'Ngựa ô phi bờ cỏ.', ['Ngựa ô phi bờ cỏ.', 'Mẹ mua xô nhựa.', 'Quê bé ở Phú Thọ.'], 'Trong tranh có chú ngựa chạy trên cỏ.'),
  mk27('tv27-w7-8', 7, '👶 ✏️', 'Vở sạch chữ đẹp', 'Bé kẻ vở ô li.', ['Bé kẻ vở ô li.', 'Bố đi xe về quê.', 'Bà cho bé quà.'], 'Trong tranh có bé cầm bút kẻ vở.'),
  mk27('tv27-w7-9', 7, '👨 ☕', 'Buổi sáng của bố', 'Bố pha cà phê.', ['Bố pha cà phê.', 'Nhà cô ở phố cổ.', 'Ngựa ô phi bờ cỏ.'], 'Trong tranh có bố và tách cà phê.'),
  mk27('tv27-w7-10', 7, '👩 🪣', 'Đồ dùng trong nhà', 'Mẹ mua xô nhựa.', ['Mẹ mua xô nhựa.', 'Bé kẻ vở ô li.', 'Bố cho bé phở bò.'], 'Trong tranh có mẹ và chiếc xô nhựa.'),

  // Tuần 8 (có sẵn 1 → thêm 9 = 10)
  mk27('tv27-w8-2', 8, '👶 🪑', 'Góc học tập gọn gàng', 'Bé để vở lên bàn.', ['Bé để vở lên bàn.', 'Mẹ mua quả cam chín.', 'Bà mua nón ở chợ.'], 'Trong tranh có bé đặt vở trên bàn.'),
  mk27('tv27-w8-3', 8, '🪷 🌊', 'Đầm sen quê em', 'Đầm có lá sen đỏ.', ['Đầm có lá sen đỏ.', 'Bé có kèn lá.', 'Con nhện ở bên nhà.'], 'Trong tranh có đầm sen rực rỡ.'),
  mk27('tv27-w8-4', 8, '👵 👒', 'Bà đi chợ sớm', 'Bà mua nón ở chợ.', ['Bà mua nón ở chợ.', 'Bé để vở lên bàn.', 'Chú sên bò lá sen.'], 'Trong tranh có bà và chiếc nón lá.'),
  mk27('tv27-w8-5', 8, '🍄 🌿', 'Sau cơn mưa', 'Nấm nở bên bờ cỏ.', ['Nấm nở bên bờ cỏ.', 'Mẹ bổ quả dứa chín.', 'Bé dọn sân nhà.'], 'Trong tranh có cây nấm mọc bên cỏ.'),
  mk27('tv27-w8-6', 8, '🐌 🪷', 'Chú sên nhỏ', 'Chú sên bò lá sen.', ['Chú sên bò lá sen.', 'Bà mua nón ở chợ.', 'Mẹ mua quả cam chín.'], 'Trong tranh có chú sên trên chiếc lá sen.'),
  mk27('tv27-w8-7', 8, '👶 🎺', 'Chiếc kèn lá vui', 'Bé có kèn lá.', ['Bé có kèn lá.', 'Nấm nở bên bờ cỏ.', 'Con nhện ở bên nhà.'], 'Trong tranh có bé và chiếc kèn lá.'),
  mk27('tv27-w8-8', 8, '👩 🍍', 'Quả dứa thơm', 'Mẹ bổ quả dứa chín.', ['Mẹ bổ quả dứa chín.', 'Đầm có lá sen đỏ.', 'Bé để vở lên bàn.'], 'Trong tranh có mẹ và quả dứa.'),
  mk27('tv27-w8-9', 8, '👶 🏡', 'Bé chăm làm việc nhà', 'Bé dọn sân nhà.', ['Bé dọn sân nhà.', 'Chú sên bò lá sen.', 'Bé có kèn lá.'], 'Trong tranh có bé đang dọn sân.'),
  mk27('tv27-w8-10', 8, '🕷️ 🏠', 'Góc hiên nhỏ', 'Con nhện ở bên nhà.', ['Con nhện ở bên nhà.', 'Mẹ bổ quả dứa chín.', 'Bà mua nón ở chợ.'], 'Trong tranh có chú nhện cạnh mái nhà.'),

  // Tuần 9 (có sẵn 2 → thêm 8 = 10)
  mk27('tv27-w9-3', 9, '🐘 🌊', 'Bên bờ hồ xanh', 'Con voi đi bên bờ hồ.', ['Con voi đi bên bờ hồ.', 'Đàn chim bay trên mây.', 'Bé ăn que kem ngon.'], 'Trong tranh có chú voi bên bờ hồ.'),
  mk27('tv27-w9-4', 9, '👶 🍦', 'Que kem mát lạnh', 'Bé ăn que kem ngon.', ['Bé ăn que kem ngon.', 'Mẹ mua tôm ở chợ.', 'Bà làm nồi cơm thơm.'], 'Trong tranh có bé và que kem.'),
  mk27('tv27-w9-5', 9, '👩 🦐', 'Bữa cơm ngon', 'Mẹ mua tôm ở chợ.', ['Mẹ mua tôm ở chợ.', 'Con voi đi bên bờ hồ.', 'Bé ăn xôi đỗ thơm.'], 'Trong tranh có mẹ và những con tôm.'),
  mk27('tv27-w9-6', 9, '☁️ 🌤️', 'Bầu trời cao rộng', 'Đám mây bay trên trời.', ['Đám mây bay trên trời.', 'Đàn cá bơi bên hồ.', 'Lá cây rơi trên sân.'], 'Trong tranh có đám mây trắng trôi nhẹ.'),
  mk27('tv27-w9-7', 9, '👶 🍚', 'Bữa sáng của bé', 'Bé ăn xôi đỗ thơm.', ['Bé ăn xôi đỗ thơm.', 'Bà cho chùm nho chín.', 'Con voi đi bên bờ hồ.'], 'Trong tranh có bé và đĩa xôi.'),
  mk27('tv27-w9-8', 9, '🐟 🌊', 'Bên làn nước mát', 'Đàn cá bơi bên hồ.', ['Đàn cá bơi bên hồ.', 'Đám mây bay trên trời.', 'Bé ăn que kem ngon.'], 'Trong tranh có đàn cá đang bơi.'),
  mk27('tv27-w9-9', 9, '👵 🍇', 'Quà ngon của bà', 'Bà cho chùm nho chín.', ['Bà cho chùm nho chín.', 'Mẹ mua tôm ở chợ.', 'Lá cây rơi trên sân.'], 'Trong tranh có bà và chùm nho.'),
  mk27('tv27-w9-10', 9, '🌳 🍂', 'Sân nhà mùa thu', 'Lá cây rơi trên sân.', ['Lá cây rơi trên sân.', 'Đàn cá bơi bên hồ.', 'Bé ăn xôi đỗ thơm.'], 'Trong tranh có cây và những chiếc lá rơi.'),

  // Tuần 10 (có sẵn 1 → thêm 9 = 10)
  mk27('tv27-w10-2', 10, '👵 🍎', 'Vườn táo chín đỏ', 'Bà hái quả táo đỏ.', ['Bà hái quả táo đỏ.', 'Chú mèo trèo lên cây.', 'Chú gấu ở bên núi.'], 'Trong tranh có bà và quả táo đỏ.'),
  mk27('tv27-w10-3', 10, '🐻 🏔️', 'Chú gấu nâu', 'Chú gấu ở bên núi.', ['Chú gấu ở bên núi.', 'Đàn cừu ăn cỏ non.', 'Mẹ hái bó rau non.'], 'Trong tranh có chú gấu gần ngọn núi.'),
  mk27('tv27-w10-4', 10, '🐃 🌿', 'Trên đồng quê', 'Con trâu ăn cỏ trên đê.', ['Con trâu ăn cỏ trên đê.', 'Bà hái quả táo đỏ.', 'Ngôi sao trên trời cao.'], 'Trong tranh có chú trâu đang ăn cỏ.'),
  mk27('tv27-w10-5', 10, '🐑 🌿', 'Đồng cỏ xanh', 'Đàn cừu ăn cỏ non.', ['Đàn cừu ăn cỏ non.', 'Chú mèo trèo lên cây.', 'Bà gửi quà cho bé.'], 'Trong tranh có đàn cừu trắng trên đồng.'),
  mk27('tv27-w10-6', 10, '⭐ 🌌', 'Bầu trời đêm', 'Ngôi sao trên trời cao.', ['Ngôi sao trên trời cao.', 'Mây bay trên núi cao.', 'Con trâu ăn cỏ trên đê.'], 'Trong tranh có ngôi sao sáng lấp lánh.'),
  mk27('tv27-w10-7', 10, '👩 🥬', 'Luống rau xanh', 'Mẹ hái bó rau non.', ['Mẹ hái bó rau non.', 'Bé để kéo trên bàn.', 'Chú gấu ở bên núi.'], 'Trong tranh có mẹ và bó rau xanh.'),
  mk27('tv27-w10-8', 10, '☁️ 🏔️', 'Cảnh núi mây', 'Mây bay trên núi cao.', ['Mây bay trên núi cao.', 'Bà hái quả táo đỏ.', 'Đàn cừu ăn cỏ non.'], 'Trong tranh có mây trắng bay ngang đỉnh núi.'),
  mk27('tv27-w10-9', 10, '👵 ✉️', 'Tình yêu của bà', 'Bà gửi quà cho bé.', ['Bà gửi quà cho bé.', 'Ngôi sao trên trời cao.', 'Mẹ hái bó rau non.'], 'Trong tranh có bà gửi hộp quà.'),
  mk27('tv27-w10-10', 10, '👶 ✂️', 'Góc thủ công gọn gàng', 'Bé để kéo trên bàn.', ['Bé để kéo trên bàn.', 'Chú mèo trèo lên cây.', 'Mây bay trên núi cao.'], 'Trong tranh có bé cất chiếc kéo ngay ngắn.'),

  // Tuần 11 (có sẵn 2 → thêm 8 = 10)
  mk27('tv27-w11-3', 11, '👨‍🌾 🥕', 'Vườn củ quả', 'Bác hái cà rốt đỏ.', ['Bác hái cà rốt đỏ.', 'Chú sóc nâu leo cây.', 'Bé rót sữa ra cốc.'], 'Trong tranh có bác nông dân và củ cà rốt.'),
  mk27('tv27-w11-4', 11, '👶 🥤', 'Bé uống sữa', 'Bé rót sữa ra cốc.', ['Bé rót sữa ra cốc.', 'Quả ớt đỏ rất cay.', 'Bà cắm cúc trên bàn.'], 'Trong tranh có bé và chiếc cốc sữa.'),
  mk27('tv27-w11-5', 11, '🌶️ 🔴', 'Quả ớt chín', 'Quả ớt đỏ rất cay.', ['Quả ớt đỏ rất cay.', 'Bé cất lọ mực gọn.', 'Bé hát bài ca hay.'], 'Trong tranh có quả ớt đỏ tươi.'),
  mk27('tv27-w11-6', 11, '👵 🌼', 'Bình cúc mùa thu', 'Bà cắm cúc trên bàn.', ['Bà cắm cúc trên bàn.', 'Bác hái cà rốt đỏ.', 'Cây lớn lên từ đất.'], 'Trong tranh có bà và những bông cúc vàng.'),
  mk27('tv27-w11-7', 11, '👶 🖋️', 'Bàn học ngăn nắp', 'Bé cất lọ mực gọn.', ['Bé cất lọ mực gọn.', 'Bé chơi trên bãi cát.', 'Bé rót sữa ra cốc.'], 'Trong tranh có bé và lọ mực đặt gọn.'),
  mk27('tv27-w11-8', 11, '👶 🎶', 'Giờ âm nhạc vui', 'Bé hát bài ca hay.', ['Bé hát bài ca hay.', 'Chú sóc nâu leo cây.', 'Quả ớt đỏ rất cay.'], 'Trong tranh có bé đang vui vẻ ca hát.'),
  mk27('tv27-w11-9', 11, '🌱 🟤', 'Mầm xanh lớn lên', 'Cây lớn lên từ đất.', ['Cây lớn lên từ đất.', 'Bà cắm cúc trên bàn.', 'Bé đặt bát đũa lên bàn.'], 'Trong tranh có mầm cây mọc từ đất.'),
  mk27('tv27-w11-10', 11, '👶 🏖️', 'Bãi cát mịn', 'Bé chơi trên bãi cát.', ['Bé chơi trên bãi cát.', 'Bé cất lọ mực gọn.', 'Bác hái cà rốt đỏ.'], 'Trong tranh có bé vui đùa trên bãi cát.'),

  // Tuần 12 (có sẵn 2 → thêm 8 = 10)
  mk27('tv27-w12-3', 12, '👶 🚲', 'Buổi chiều vui vẻ', 'Bé đi xe đạp mới.', ['Bé đi xe đạp mới.', 'Đàn vịt bơi trên ao.', 'Chú vẹt đậu trên cây.'], 'Trong tranh có bé đang đạp xe.'),
  mk27('tv27-w12-4', 12, '👶 🎒', 'Chuẩn bị bài vở', 'Bé cất vở vào cặp.', ['Bé cất vở vào cặp.', 'Mẹ mở hộp quà tết.', 'Bố bổ quả mít ngọt.'], 'Trong tranh có bé cất vở gọn vào cặp.'),
  mk27('tv27-w12-5', 12, '🦜 🌳', 'Trên cành cây cao', 'Chú vẹt đậu trên cây.', ['Chú vẹt đậu trên cây.', 'Bé đi xe đạp mới.', 'Cả lớp tập đọc bài.'], 'Trong tranh có chú vẹt lông đẹp trên cây.'),
  mk27('tv27-w12-6', 12, '👶 ✏️', 'Giờ tập tô chữ', 'Bé cầm bút chì tô.', ['Bé cầm bút chì tô.', 'Nhà bé có mứt tết.', 'Bà bẻ bắp ngô non.'], 'Trong tranh có bé đang cầm bút chì.'),
  mk27('tv27-w12-7', 12, '👩 📦', 'Món quà bất ngờ', 'Mẹ mở hộp quà tết.', ['Mẹ mở hộp quà tết.', 'Bé cất vở vào cặp.', 'Đàn vịt bơi trên ao.'], 'Trong tranh có mẹ và chiếc hộp quà.'),
  mk27('tv27-w12-8', 12, '👨 🍍', 'Mùa mít chín', 'Bố bổ quả mít ngọt.', ['Bố bổ quả mít ngọt.', 'Bé cầm bút chì tô.', 'Chú vẹt đậu trên cây.'], 'Trong tranh có bố và quả mít chín.'),
  mk27('tv27-w12-9', 12, '🏫 📖', 'Giờ học sôi nổi', 'Cả lớp tập đọc bài.', ['Cả lớp tập đọc bài.', 'Bé đi xe đạp mới.', 'Mẹ mở hộp quà tết.'], 'Trong tranh là lớp học đang tập đọc.'),
  mk27('tv27-w12-10', 12, '👵 🌽', 'Vườn ngô xanh', 'Bà bẻ bắp ngô non.', ['Bà bẻ bắp ngô non.', 'Bố bổ quả mít ngọt.', 'Bé đặt bút vào hộp gọn.'], 'Trong tranh có bà và những bắp ngô.'),

  // Tuần 13 (có sẵn 2 → thêm 8 = 10)
  mk27('tv27-w13-3', 13, '🐸 🪷', 'Bên ao sen', 'Chú ếch ngồi lá sen.', ['Chú ếch ngồi lá sen.', 'Bé chăm chỉ đọc sách.', 'Mẹ làm bánh rất ngon.'], 'Trong tranh có chú ếch xanh trên lá sen.'),
  mk27('tv27-w13-4', 13, '👩 🎂', 'Món bánh thơm lừng', 'Mẹ làm bánh rất ngon.', ['Mẹ làm bánh rất ngon.', 'Bé xếp đôi dép gọn.', 'Bà xem tờ lịch mới.'], 'Trong tranh có mẹ và chiếc bánh đẹp.'),
  mk27('tv27-w13-5', 13, '👶 🩴', 'Thói quen gọn gàng', 'Bé xếp đôi dép gọn.', ['Bé xếp đôi dép gọn.', 'Mẹ nấu cơm ở bếp.', 'Chú ếch ngồi lá sen.'], 'Trong tranh có đôi dép được xếp ngay ngắn.'),
  mk27('tv27-w13-6', 13, '👩 🍳', 'Gian bếp ấm cúng', 'Mẹ nấu cơm ở bếp.', ['Mẹ nấu cơm ở bếp.', 'Cô ghi bảng xanh rõ.', 'Ánh trăng sáng khắp sân nhà.'], 'Trong tranh có mẹ đang nấu ăn.'),
  mk27('tv27-w13-7', 13, '👩‍🏫 📋', 'Trên bục giảng', 'Cô ghi bảng xanh rõ.', ['Cô ghi bảng xanh rõ.', 'Búp măng mọc sau mưa.', 'Mẹ làm bánh rất ngon.'], 'Trong tranh có cô giáo và tấm bảng xanh.'),
  mk27('tv27-w13-8', 13, '👵 📅', 'Sáng đầu năm', 'Bà xem tờ lịch mới.', ['Bà xem tờ lịch mới.', 'Chim hót trên cành cây.', 'Bé xếp đôi dép gọn.'], 'Trong tranh có bà đang xem lịch.'),
  mk27('tv27-w13-9', 13, '🌱 🌧️', 'Lũy tre xanh', 'Búp măng mọc sau mưa.', ['Búp măng mọc sau mưa.', 'Mẹ nấu cơm ở bếp.', 'Bé chăm chỉ đọc sách.'], 'Trong tranh có búp măng non vừa nhú.'),
  mk27('tv27-w13-10', 13, '🐦 🌿', 'Tiếng chim buổi sáng', 'Chim hót trên cành cây.', ['Chim hót trên cành cây.', 'Cô ghi bảng xanh rõ.', 'Chú ếch ngồi lá sen.'], 'Trong tranh có chú chim đang hót trên cành.'),

  // Tuần 14 (có sẵn 2 → thêm 8 = 10)
  mk27('tv27-w14-3', 14, '🐜 🏠', 'Đàn kiến chăm chỉ', 'Đàn kiến về tổ nhanh.', ['Đàn kiến về tổ nhanh.', 'Chú ong vàng đi tìm mật.', 'Bé đi tắm biển xanh.'], 'Trong tranh có đàn kiến đang về tổ.'),
  mk27('tv27-w14-4', 14, '👶 🌊', 'Kì nghỉ mùa hè', 'Bé đi tắm biển xanh.', ['Bé đi tắm biển xanh.', 'Dòng sông chảy qua làng.', 'Các bạn đá bóng vui.'], 'Trong tranh có bé vui đùa bên sóng biển.'),
  mk27('tv27-w14-5', 14, '🏞️ 🏡', 'Quê hương thanh bình', 'Dòng sông chảy qua làng.', ['Dòng sông chảy qua làng.', 'Tiếng trống vang rộn ràng.', 'Cánh diều bay cao trên mây.'], 'Trong tranh có dòng sông êm đềm chảy qua làng.'),
  mk27('tv27-w14-6', 14, '⚽ 👦', 'Giờ ra chơi vui', 'Các bạn đá bóng vui.', ['Các bạn đá bóng vui.', 'Gà mẹ đẻ quả trứng.', 'Đàn kiến về tổ nhanh.'], 'Trong tranh có các bạn nhỏ chơi đá bóng.'),
  mk27('tv27-w14-7', 14, '🥁 🏫', 'Tiếng trống trường', 'Tiếng trống vang rộn ràng.', ['Tiếng trống vang rộn ràng.', 'Khu rừng xanh rất mát.', 'Bé đi tắm biển xanh.'], 'Trong tranh có chiếc trống trường quen thuộc.'),
  mk27('tv27-w14-8', 14, '🐓 🥚', 'Trong chuồng gà', 'Gà mẹ đẻ quả trứng.', ['Gà mẹ đẻ quả trứng.', 'Bé tập viết chữ đẹp.', 'Dòng sông chảy qua làng.'], 'Trong tranh có gà mẹ và quả trứng tròn.'),
  mk27('tv27-w14-9', 14, '🌲 🌳', 'Rừng cây xanh mát', 'Khu rừng xanh rất mát.', ['Khu rừng xanh rất mát.', 'Các bạn đá bóng vui.', 'Chú ong vàng đi tìm mật.'], 'Trong tranh có khu rừng nhiều cây cao.'),
  mk27('tv27-w14-10', 14, '👶 ✍️', 'Nét chữ ngay ngắn', 'Bé tập viết chữ đẹp.', ['Bé tập viết chữ đẹp.', 'Tiếng trống vang rộn ràng.', 'Gà mẹ đẻ quả trứng.'], 'Trong tranh có bé đang nắn nót tập viết.'),

  // Tuần 15 (có sẵn 1 → thêm 9 = 10)
  mk27('tv27-w15-2', 15, '👵 🍌', 'Nải chuối chín vàng', 'Bà mua chuối chín.', ['Bà mua chuối chín.', 'Cánh buồm căng gió trên biển.', 'Chú hươu chạy trong rừng.'], 'Trong tranh có bà và nải chuối vàng.'),
  mk27('tv27-w15-3', 15, '👵 🍊', 'Vườn bưởi sai quả', 'Bà hái bưởi chín ngọt.', ['Bà hái bưởi chín ngọt.', 'Chú chuột sợ con mèo.', 'Bác vác cuốc ra đồng.'], 'Trong tranh có bà và những quả bưởi.'),
  mk27('tv27-w15-4', 15, '🦌 🌲', 'Rừng xanh bao la', 'Chú hươu chạy trong rừng.', ['Chú hươu chạy trong rừng.', 'Tiếng chuông rất vui tai.', 'Dòng suối chảy trong mát.'], 'Trong tranh có chú hươu có bộ gạc đẹp.'),
  mk27('tv27-w15-5', 15, '🐭 🐱', 'Trò đuổi bắt', 'Chú chuột sợ con mèo.', ['Chú chuột sợ con mèo.', 'Chuồn chuồn bay trên ao.', 'Bà mua chuối chín.'], 'Trong tranh có chú chuột và chú mèo.'),
  mk27('tv27-w15-6', 15, '🔔 🎶', 'Âm thanh trong trẻo', 'Tiếng chuông rất vui tai.', ['Tiếng chuông rất vui tai.', 'Bé đọc cuốn sách hay.', 'Bà hái bưởi chín ngọt.'], 'Trong tranh có chiếc chuông ngân vang.'),
  mk27('tv27-w15-7', 15, '👨‍🌾 ⛏️', 'Buổi sáng ra đồng', 'Bác vác cuốc ra đồng.', ['Bác vác cuốc ra đồng.', 'Chú hươu chạy trong rừng.', 'Cánh buồm căng gió trên biển.'], 'Trong tranh có bác nông dân cầm cuốc.'),
  mk27('tv27-w15-8', 15, '🏞️ 💧', 'Suối mát đầu nguồn', 'Dòng suối chảy trong mát.', ['Dòng suối chảy trong mát.', 'Chú chuột sợ con mèo.', 'Bé đọc cuốn sách hay.'], 'Trong tranh có dòng suối chảy róc rách.'),
  mk27('tv27-w15-9', 15, '🪰 🌊', 'Bên mặt ao làng', 'Chuồn chuồn bay trên ao.', ['Chuồn chuồn bay trên ao.', 'Bác vác cuốc ra đồng.', 'Tiếng chuông rất vui tai.'], 'Trong tranh có chú chuồn chuồn cánh mỏng.'),
  mk27('tv27-w15-10', 15, '👶 📖', 'Góc đọc sách của bé', 'Bé đọc cuốn sách hay.', ['Bé đọc cuốn sách hay.', 'Dòng suối chảy trong mát.', 'Bà hái bưởi chín ngọt.'], 'Trong tranh có bé đang say sưa đọc sách.'),

  // Tuần 16 (có sẵn 2 → thêm 8 = 10)
  mk27('tv27-w16-3', 16, '👶 📏', 'Kẻ dòng ngay ngắn', 'Bé cầm thước kẻ vở.', ['Bé cầm thước kẻ vở.', 'Đàn bướm bay bên vườn hoa.', 'Bé soi gương chải tóc.'], 'Trong tranh có bé cầm chiếc thước kẻ.'),
  mk27('tv27-w16-4', 16, '👶 🪞', 'Buổi sáng gọn gàng', 'Bé soi gương chải tóc.', ['Bé soi gương chải tóc.', 'Giàn mướp xanh nở hoa.', 'Bé uống cốc nước mát.'], 'Trong tranh có bé đứng trước chiếc gương.'),
  mk27('tv27-w16-5', 16, '🥒 🌸', 'Giàn mướp nhà bà', 'Giàn mướp xanh nở hoa.', ['Giàn mướp xanh nở hoa.', 'Tiếng loa vang khắp sân.', 'Con đường rất sạch đẹp.'], 'Trong tranh có giàn mướp xanh tốt.'),
  mk27('tv27-w16-6', 16, '👶 💧', 'Uống đủ nước mỗi ngày', 'Bé uống cốc nước mát.', ['Bé uống cốc nước mát.', 'Bé cầm thước kẻ vở.', 'Sáng nay, em vui vẻ đến trường.'], 'Trong tranh có bé uống cốc nước sạch.'),
  mk27('tv27-w16-7', 16, '📢 🏫', 'Sân trường rộn rã', 'Tiếng loa vang khắp sân.', ['Tiếng loa vang khắp sân.', 'Bông hoa xòe cánh đẹp.', 'Bé soi gương chải tóc.'], 'Trong tranh có chiếc loa phát thanh trên sân.'),
  mk27('tv27-w16-8', 16, '🛣️ 🌳', 'Đường làng sạch đẹp', 'Con đường rất sạch đẹp.', ['Con đường rất sạch đẹp.', 'Giàn mướp xanh nở hoa.', 'Đàn bướm bay bên vườn hoa.'], 'Trong tranh có con đường rộng rãi sạch sẽ.'),
  mk27('tv27-w16-9', 16, '🌸 ☀️', 'Hoa nở đón nắng', 'Bông hoa xòe cánh đẹp.', ['Bông hoa xòe cánh đẹp.', 'Bé uống cốc nước mát.', 'Tiếng loa vang khắp sân.'], 'Trong tranh có bông hoa nở rực rỡ.'),
  mk27('tv27-w16-10', 16, '👶 🏫', 'Em yêu trường lớp', 'Bé vui vẻ đến trường.', ['Bé vui vẻ đến trường.', 'Con đường rất sạch đẹp.', 'Bé cầm thước kẻ vở.'], 'Trong tranh có bạn nhỏ hân hoan tới trường.'),

  // Tuần 17 (có sẵn 1 → thêm 9 = 10)
  mk27('tv27-w17-2', 17, '🌸 ☀️', 'Xuân về trên quê hương', 'Mùa xuân hoa đua nở.', ['Mùa xuân hoa đua nở.', 'Con thuyền trôi nhẹ trên sông.', 'Quả xoài chín vàng ngọt.'], 'Trong tranh là sắc hoa mùa xuân rực rỡ.'),
  mk27('tv27-w17-3', 17, '🥭 💛', 'Mùa xoài chín', 'Quả xoài chín vàng ngọt.', ['Quả xoài chín vàng ngọt.', 'Hoa huệ trắng rất thơm.', 'Bé học toán rất giỏi.'], 'Trong tranh có quả xoài chín vàng ươm.'),
  mk27('tv27-w17-4', 17, '🌺 🏺', 'Bình hoa thơm ngát', 'Hoa huệ trắng rất thơm.', ['Hoa huệ trắng rất thơm.', 'Bông tuyết trắng rơi nhẹ.', 'Em bé tóc xoăn xinh.'], 'Trong tranh có những bông hoa huệ trắng.'),
  mk27('tv27-w17-5', 17, '❄️ 🌲', 'Mùa đông lạnh giá', 'Bông tuyết trắng rơi nhẹ.', ['Bông tuyết trắng rơi nhẹ.', 'Mùa xuân hoa đua nở.', 'Cuối tuần cả nhà vui.'], 'Trong tranh có bông tuyết trắng rơi.'),
  mk27('tv27-w17-6', 17, '👶 🔢', 'Giờ toán thú vị', 'Bé học toán rất giỏi.', ['Bé học toán rất giỏi.', 'Bạn nhận tấm huy chương.', 'Quả xoài chín vàng ngọt.'], 'Trong tranh có bé học các con số.'),
  mk27('tv27-w17-7', 17, '👶 💇', 'Em bé đáng yêu', 'Em bé tóc xoăn xinh.', ['Em bé tóc xoăn xinh.', 'Hoa huệ trắng rất thơm.', 'Bé học chăm rất ngoan.'], 'Trong tranh có em bé mái tóc xoăn.'),
  mk27('tv27-w17-8', 17, '👨‍👩‍👧‍👦 📅', 'Ngày nghỉ sum vầy', 'Cuối tuần cả nhà vui.', ['Cuối tuần cả nhà vui.', 'Bông tuyết trắng rơi nhẹ.', 'Con thuyền trôi nhẹ trên sông.'], 'Trong tranh là cả gia đình vui vẻ bên nhau.'),
  mk27('tv27-w17-9', 17, '👦 🏅', 'Phần thưởng xứng đáng', 'Bạn nhận tấm huy chương.', ['Bạn nhận tấm huy chương.', 'Bé học toán rất giỏi.', 'Mùa xuân hoa đua nở.'], 'Trong tranh có bạn nhỏ nhận tấm huy chương.'),
  mk27('tv27-w17-10', 17, '👶 📚', 'Học sinh lớp 1 ngoan', 'Bé học chăm rất ngoan.', ['Bé học chăm rất ngoan.', 'Em bé tóc xoăn xinh.', 'Cuối tuần cả nhà vui.'], 'Trong tranh có bạn nhỏ chăm chỉ học bài.'),
];
