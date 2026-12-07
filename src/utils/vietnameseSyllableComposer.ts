import { getPhonicsSpeechText } from './vietnamesePhonics';

export type VietnameseToneName = 'ngang' | 'sắc' | 'huyền' | 'hỏi' | 'ngã' | 'nặng';

/**
 * Chuẩn hóa tên dấu thanh từ các định dạng dữ liệu cũ/mới
 * (vd: "Thanh ngang", "ngang", "Thanh huyền", "huyền" -> 'ngang' | 'huyền' | ...)
 */
export function normalizeToneName(raw: string): VietnameseToneName {
  const s = (raw || '').normalize('NFC').trim().toLocaleLowerCase('vi-VN');
  if (s.includes('sắc')) return 'sắc';
  if (s.includes('huyền')) return 'huyền';
  if (s.includes('hỏi')) return 'hỏi';
  if (s.includes('ngã')) return 'ngã';
  if (s.includes('nặng')) return 'nặng';
  return 'ngang';
}

/**
 * Tên gọi dấu thanh bằng tiếng Việt chuẩn để đọc khi học sinh chạm vào nút dấu thanh
 */
export function getToneSpokenLabel(tone: VietnameseToneName): string {
  switch (tone) {
    case 'ngang':
      return 'không dấu';
    case 'sắc':
      return 'dấu sắc';
    case 'huyền':
      return 'dấu huyền';
    case 'hỏi':
      return 'dấu hỏi';
    case 'ngã':
      return 'dấu ngã';
    case 'nặng':
      return 'dấu nặng';
  }
}

const VOWEL_TONE_TABLE: Record<string, Record<VietnameseToneName, string>> = {
  a: { ngang: 'a', sắc: 'á', huyền: 'à', hỏi: 'ả', ngã: 'ã', nặng: 'ạ' },
  ă: { ngang: 'ă', sắc: 'ắ', huyền: 'ằ', hỏi: 'ẳ', ngã: 'ẵ', nặng: 'ặ' },
  â: { ngang: 'â', sắc: 'ấ', huyền: 'ầ', hỏi: 'ẩ', ngã: 'ẫ', nặng: 'ậ' },
  e: { ngang: 'e', sắc: 'é', huyền: 'è', hỏi: 'ẻ', ngã: 'ẽ', nặng: 'ẹ' },
  ê: { ngang: 'ê', sắc: 'ế', huyền: 'ề', hỏi: 'ể', ngã: 'ễ', nặng: 'ệ' },
  i: { ngang: 'i', sắc: 'í', huyền: 'ì', hỏi: 'ỉ', ngã: 'ĩ', nặng: 'ị' },
  o: { ngang: 'o', sắc: 'ó', huyền: 'ò', hỏi: 'ỏ', ngã: 'õ', nặng: 'ọ' },
  ô: { ngang: 'ô', sắc: 'ố', huyền: 'ồ', hỏi: 'ổ', ngã: 'ỗ', nặng: 'ộ' },
  ơ: { ngang: 'ơ', sắc: 'ớ', huyền: 'ờ', hỏi: 'ở', ngã: 'ỡ', nặng: 'ợ' },
  u: { ngang: 'u', sắc: 'ú', huyền: 'ù', hỏi: 'ủ', ngã: 'ũ', nặng: 'ụ' },
  ư: { ngang: 'ư', sắc: 'ứ', huyền: 'ừ', hỏi: 'ử', ngã: 'ữ', nặng: 'ự' },
  y: { ngang: 'y', sắc: 'ý', huyền: 'ỳ', hỏi: 'ỷ', ngã: 'ỹ', nặng: 'ỵ' },
};

const VOWEL_SET = new Set(Object.keys(VOWEL_TONE_TABLE));

function applyToneToRhyme(rhyme: string, tone: VietnameseToneName): string {
  const cleanRhyme = (rhyme || '').normalize('NFC').trim().toLocaleLowerCase('vi-VN');
  if (!cleanRhyme || tone === 'ngang') return cleanRhyme;

  const chars = Array.from(cleanRhyme);
  const vowelIndices: number[] = [];
  for (let i = 0; i < chars.length; i++) {
    if (VOWEL_SET.has(chars[i])) {
      vowelIndices.push(i);
    }
  }
  if (vowelIndices.length === 0) return cleanRhyme;

  let targetIdx = vowelIndices[0];

  if (vowelIndices.length === 1) {
    targetIdx = vowelIndices[0];
  } else {
    const firstV = chars[vowelIndices[0]];
    const secondV = chars[vowelIndices[1]];
    const hasCoda = vowelIndices[vowelIndices.length - 1] < chars.length - 1;

    // 1. Ưu tiên nguyên âm có dấu mũ/móc đặc trưng của âm chính (ê, ơ, ô, â, ă)
    const priorityIdx = vowelIndices.find((idx) => chars[idx] === 'ê' || chars[idx] === 'ơ');
    if (priorityIdx !== undefined) {
      targetIdx = priorityIdx;
    } else if (vowelIndices.length >= 3) {
      // 2. Nguyên âm ba (oai, uôi, ươi, uyên...): đặt dấu ở nguyên âm giữa
      targetIdx = vowelIndices[1];
    } else if (
      (firstV === 'o' && (secondV === 'a' || secondV === 'e' || secondV === 'ă')) ||
      (firstV === 'u' && (secondV === 'y' || secondV === 'ê' || secondV === 'ơ'))
    ) {
      // 3. Âm đệm o/u + âm chính (oa, oe, oă, uy, uê, uơ): đặt dấu ở âm chính thứ hai
      targetIdx = vowelIndices[1];
    } else if (hasCoda) {
      // 4. Nguyên âm đôi có âm cuối (iêC, uôC, ươC, oaC...): đặt dấu ở nguyên âm thứ hai
      targetIdx = vowelIndices[1];
    } else {
      // 5. Vần mở / bán nguyên âm cuối (ia, ua, ưa, ai, ao, au, ay, eo, oi, ui...): đặt ở nguyên âm đầu
      targetIdx = vowelIndices[0];
    }
  }

  const baseVowel = chars[targetIdx];
  const toned = VOWEL_TONE_TABLE[baseVowel]?.[tone];
  if (!toned) return cleanRhyme;

  chars[targetIdx] = toned;
  return chars.join('');
}

/**
 * Ghép âm đầu + vần + dấu thanh thành tiếng tiếng Việt hoàn chỉnh theo lựa chọn thực tế của học sinh.
 * Luôn hiển thị trung thực kết quả ghép, không tiết lộ đáp án đúng trước khi kiểm tra.
 */
export function composeVietnameseSyllable(
  initial: string,
  rhyme: string,
  tone: VietnameseToneName
): string {
  const cleanInit = (initial || '').normalize('NFC').trim().toLocaleLowerCase('vi-VN');
  const tonedRhyme = applyToneToRhyme(rhyme, tone);
  return `${cleanInit}${tonedRhyme}`;
}

/**
 * Kiểm tra vần kết thúc bằng phụ âm tắc (p, t, c, ch) — trong tiếng Việt chỉ đi với thanh sắc / nặng
 */
function hasStopCoda(rhyme: string): boolean {
  const r = (rhyme || '').normalize('NFC').trim().toLocaleLowerCase('vi-VN');
  return /(?:ch|[ptc])$/.test(r);
}

function capitalizeVi(text: string): string {
  if (!text) return '';
  return text.charAt(0).toLocaleUpperCase('vi-VN') + text.slice(1);
}

/**
 * Tạo chuỗi đánh vần và đọc trơn chuẩn Tiếng Việt lớp 1 sau khi học sinh ghép đúng.
 * Ví dụ:
 * - gà (g + a + huyền): "Gờ – a – ga – huyền – gà. Gà."
 * - cô (c + ô + ngang): "Cờ – ô – cô. Cô."
 * - bát (b + at + sắc): "Bờ – at – sắc – bát. Bát."
 */
export function buildSyllableSpellingGuide(
  initial: string,
  rhyme: string,
  tone: VietnameseToneName,
  resultWord: string
): { display: string; speech: string } {
  const cleanInit = (initial || '').normalize('NFC').trim().toLocaleLowerCase('vi-VN');
  const cleanRhyme = (rhyme || '').normalize('NFC').trim().toLocaleLowerCase('vi-VN');
  const cleanResult = (resultWord || '').normalize('NFC').trim().toLocaleLowerCase('vi-VN');

  // Tiếng không có âm đầu (chỉ gồm vần + thanh)
  if (!cleanInit) {
    if (tone === 'ngang') {
      const display = `${capitalizeVi(cleanResult)}.`;
      return { display, speech: `${cleanResult}.` };
    }
    const display = `${capitalizeVi(cleanRhyme)} – ${tone} – ${cleanResult}. ${capitalizeVi(cleanResult)}.`;
    const speech = `${cleanRhyme}, ${tone}, ${cleanResult}. ${cleanResult}.`;
    return { display, speech };
  }

  const spokenInit = getPhonicsSpeechText(cleanInit, { mode: 'sound' });
  const baseSyllable = composeVietnameseSyllable(cleanInit, cleanRhyme, 'ngang');

  if (tone === 'ngang') {
    const display = `${capitalizeVi(spokenInit)} – ${cleanRhyme} – ${cleanResult}. ${capitalizeVi(cleanResult)}.`;
    const speech = `${spokenInit}, ${cleanRhyme}, ${cleanResult}. ${cleanResult}.`;
    return { display, speech };
  }

  if (hasStopCoda(cleanRhyme)) {
    const display = `${capitalizeVi(spokenInit)} – ${cleanRhyme} – ${tone} – ${cleanResult}. ${capitalizeVi(cleanResult)}.`;
    const speech = `${spokenInit}, ${cleanRhyme}, ${tone}, ${cleanResult}. ${cleanResult}.`;
    return { display, speech };
  }

  const display = `${capitalizeVi(spokenInit)} – ${cleanRhyme} – ${baseSyllable} – ${tone} – ${cleanResult}. ${capitalizeVi(cleanResult)}.`;
  const speech = `${spokenInit}, ${cleanRhyme}, ${baseSyllable}, ${tone}, ${cleanResult}. ${cleanResult}.`;
  return { display, speech };
}

const REVERSE_VOWEL_TONE_MAP: Record<string, { base: string; tone: VietnameseToneName }> = (() => {
  const map: Record<string, { base: string; tone: VietnameseToneName }> = {};
  for (const [base, tones] of Object.entries(VOWEL_TONE_TABLE)) {
    for (const [toneName, tonedChar] of Object.entries(tones) as Array<[VietnameseToneName, string]>) {
      if (toneName !== 'ngang') {
        map[tonedChar] = { base, tone: toneName };
      }
    }
  }
  return map;
})();

/**
 * Tách một vần có mang sẵn dấu thanh (vd: "áo", "ướm", "ịt", "ếch")
 * thành vần gốc không dấu ("ao", "ươm", "it", "êch") và tên dấu thanh ("sắc", "nặng"...).
 */
export function decomposeTonedRhyme(tonedRhyme: string): {
  baseRhyme: string;
  tone: VietnameseToneName;
} {
  const clean = (tonedRhyme || '').normalize('NFC').trim().toLocaleLowerCase('vi-VN');
  let detectedTone: VietnameseToneName = 'ngang';
  const outChars = Array.from(clean).map((ch) => {
    const info = REVERSE_VOWEL_TONE_MAP[ch];
    if (info) {
      detectedTone = info.tone;
      return info.base;
    }
    return ch;
  });
  return { baseRhyme: outChars.join(''), tone: detectedTone };
}

/**
 * Tạo lời giải thích ghép tiếng & đánh vần chuẩn lớp 1 cho trò chơi "Tìm vần phù hợp" (tv-5)
 * sau khi học sinh trả lời đúng.
 */
export function buildFindRhymeExplanation(
  incompleteWord: string,
  correctRhyme: string
): {
  completedPhrase: string;
  targetSyllable: string;
  display: string;
  speech: string;
} {
  const cleanIncomplete = (incompleteWord || '').normalize('NFC').trim();
  const cleanRhyme = (correctRhyme || '').normalize('NFC').trim();
  const completedPhrase = cleanIncomplete.includes('...')
    ? cleanIncomplete.replace('...', cleanRhyme)
    : `${cleanIncomplete} ${cleanRhyme}`.trim();

  // Tách phần âm đầu của tiếng chứa dấu "..." (vd: "con ch..." -> "ch", "con ..." -> "", "cái gh..." -> "gh")
  const match = cleanIncomplete.match(/([a-zà-ỹA-ZÀ-Ỹ]*)\.{3}/u);
  const initialSound = match ? match[1].toLocaleLowerCase('vi-VN') : '';
  const targetSyllable = `${initialSound}${cleanRhyme.toLocaleLowerCase('vi-VN')}`;
  const { baseRhyme, tone } = decomposeTonedRhyme(cleanRhyme);

  const spelling = buildSyllableSpellingGuide(initialSound, baseRhyme, tone, targetSyllable);
  const display = `Từ hoàn chỉnh là “${completedPhrase}”. Đánh vần: ${spelling.display}`;
  const speech = `Từ hoàn chỉnh là ${completedPhrase}. Đánh vần: ${spelling.speech}`;

  return {
    completedPhrase,
    targetSyllable,
    display,
    speech,
  };
}

