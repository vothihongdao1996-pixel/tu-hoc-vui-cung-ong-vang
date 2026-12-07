/**
 * Bộ chuẩn hóa phát âm Tiếng Việt lớp 1 (Chương trình GDPT 2018 – Bộ sách Kết nối tri thức với cuộc sống)
 *
 * Chức năng chính:
 * 1. Bảng ánh xạ đầy đủ 29 chữ cái tiếng Việt + các âm ghép (ch, gh, gi, kh, ng, ngh, nh, ph, qu, th, tr):
 *    - Phân biệt rõ NGUYÊN ÂM: a – ă – â, e – ê, o – ô – ơ, u – ư, i – y (tuyệt đối không bỏ dấu phụ).
 *    - Chuẩn hóa PHỤ ÂM theo âm đọc lớp 1:
 *      b→bờ, c→cờ, d→dờ, đ→đờ, g→gờ, h→hờ, k→ca, l→lờ, m→mờ, n→nờ,
 *      p→pờ, q→quờ, r→rờ, s→sờ, t→tờ, v→vờ, x→xờ.
 *    - Phân biệt tách bạch "âm của chữ cái" (phoneme) và "tên chữ cái" (letter name).
 *    - Chữ in hoa và chữ in thường dùng chung 1 cách phát âm thống nhất.
 * 2. Cơ chế ghi đè âm thanh thu âm của giáo viên (Teacher Audio Override):
 *    - Cho phép gắn file thu âm (.mp3/.wav/.m4a) cho từng âm/chữ cái mà trình duyệt TTS đọc chưa chuẩn
 *      mà không cần sửa cấu trúc bất kỳ trò chơi nào.
 * 3. Bộ tiền xử lý văn bản Tiếng Việt cho Web Speech API:
 *    - Chỉ áp dụng quy tắc đọc âm phụ âm/nguyên âm ở ngữ cảnh dạy âm – vần – chính tả (không làm sai từ/câu thông thường).
 *    - Không đọc dấu ngoặc đơn, mũi tên "->", ký hiệu dấu thanh thô hoặc tên chữ cái tiếng Anh.
 */

export type PhonicsSpeechMode = 'sound' | 'name';

export interface VietnamesePhonicsEntry {
  /** Chữ thường chuẩn Unicode NFC */
  letter: string;
  /** Chữ in hoa chuẩn Unicode NFC */
  upper: string;
  /** Mã khóa không dấu ASCII để đặt tên file âm thanh thu âm (vd: aw.mp3 cho ă, dd.mp3 cho đ) */
  audioKey: string;
  /** Loại đơn vị ngữ âm */
  category: 'vowel' | 'consonant' | 'digraph';
  /** Cách phát âm theo ÂM lớp 1 dùng cho bài luyện nghe âm – nhận diện chữ */
  soundSpeech: string;
  /** Cách gọi TÊN chữ cái trong bảng chữ cái */
  letterNameSpeech: string;
  /** Cách đọc phân biệt rõ khi đặt cặp dễ nhầm (ví dụ i ngắn / i dài) */
  distinctSpeech?: string;
  /** Ghi chú kỹ thuật TTS để giáo viên dễ kiểm tra hoặc thu âm thay thế nếu cần */
  ttsLimitationNote?: string;
}

/**
 * Chuẩn hóa chuỗi đầu vào tiếng Việt:
 * - Luôn giữ nguyên toàn bộ dấu phụ (ă, â, ê, ô, ơ, ư, đ) và dấu thanh bằng Unicode NFC.
 * - Tuyệt đối không dùng NFD strip diacritics.
 */
export function normalizeVietnameseKey(input: string): string {
  return (input || '').normalize('NFC').trim().toLocaleLowerCase('vi-VN');
}

/**
 * Bảng chuẩn 29 chữ cái tiếng Việt + 11 âm ghép chương trình lớp 1
 */
export const VIETNAMESE_PHONICS_TABLE: Record<string, VietnamesePhonicsEntry> = {
  // ===== 12 NGUYÊN ÂM ĐƠN (GIỮ NGUYÊN DẤU PHỤ, PHÂN BIỆT RÕ TỪNG NHÓM) =====
  a: {
    letter: 'a',
    upper: 'A',
    audioKey: 'a',
    category: 'vowel',
    soundSpeech: 'a',
    letterNameSpeech: 'a',
  },
  ă: {
    letter: 'ă',
    upper: 'Ă',
    audioKey: 'aw',
    category: 'vowel',
    // TTS miễn phí của trình duyệt thường đọc "ă" đứng riêng thành "a".
    // Dùng "á" theo tên/âm ngắn phổ biến ở lớp 1 để tách biệt rõ với "a" và "â",
    // đồng thời khuyến nghị thu âm giọng giáo viên (aw.mp3) nếu cần âm "ă" ngắn chuẩn tuyệt đối.
    soundSpeech: 'á',
    letterNameSpeech: 'á',
    ttsLimitationNote: 'Nguyên âm ngắn "ă" đứng một mình dễ bị TTS trình duyệt đọc giống "a"; hiện ánh xạ "á" để phân biệt, nên kiểm tra bằng tai hoặc thay bằng file thu âm aw.mp3.',
  },
  â: {
    letter: 'â',
    upper: 'Â',
    audioKey: 'aa',
    category: 'vowel',
    // TTS miễn phí thường đọc "â" đứng riêng thành "a" hoặc "ơ".
    // Ánh xạ "ớ" giúp phân biệt rõ trong bộ ba a – ă – â.
    soundSpeech: 'ớ',
    letterNameSpeech: 'ớ',
    ttsLimitationNote: 'Nguyên âm ngắn "â" đứng một mình dễ bị TTS trình duyệt đọc giống "a" hoặc "ơ"; hiện ánh xạ "ớ" để phân biệt, nên kiểm tra bằng tai hoặc thay bằng file thu âm aa.mp3.',
  },
  e: {
    letter: 'e',
    upper: 'E',
    audioKey: 'e',
    category: 'vowel',
    soundSpeech: 'e',
    letterNameSpeech: 'e',
  },
  ê: {
    letter: 'ê',
    upper: 'Ê',
    audioKey: 'ee',
    category: 'vowel',
    soundSpeech: 'ê',
    letterNameSpeech: 'ê',
  },
  i: {
    letter: 'i',
    upper: 'I',
    audioKey: 'i',
    category: 'vowel',
    soundSpeech: 'i',
    letterNameSpeech: 'i ngắn',
    distinctSpeech: 'i ngắn',
    ttsLimitationNote: 'Khi bài tập yêu cầu phân biệt "i" và "y" qua âm thanh, hệ thống đọc "i ngắn" / "i dài" theo ngữ cảnh câu hỏi.',
  },
  o: {
    letter: 'o',
    upper: 'O',
    audioKey: 'o',
    category: 'vowel',
    soundSpeech: 'o',
    letterNameSpeech: 'o',
  },
  ô: {
    letter: 'ô',
    upper: 'Ô',
    audioKey: 'oo',
    category: 'vowel',
    soundSpeech: 'ô',
    letterNameSpeech: 'ô',
  },
  ơ: {
    letter: 'ơ',
    upper: 'Ơ',
    audioKey: 'ow',
    category: 'vowel',
    soundSpeech: 'ơ',
    letterNameSpeech: 'ơ',
    ttsLimitationNote: 'Một số giọng TTS trên iOS/Android đọc âm "ơ" đứng riêng hơi ngắn hoặc gần "ô"; nên nghe thử trên thiết bị dạy học.',
  },
  u: {
    letter: 'u',
    upper: 'U',
    audioKey: 'u',
    category: 'vowel',
    soundSpeech: 'u',
    letterNameSpeech: 'u',
  },
  ư: {
    letter: 'ư',
    upper: 'Ư',
    audioKey: 'uw',
    category: 'vowel',
    soundSpeech: 'ư',
    letterNameSpeech: 'ư',
    ttsLimitationNote: 'Âm "ư" đứng một mình có thể bị một số máy không cài gói giọng Việt chuẩn đọc nhẹ hoặc gần "u"; khuyến nghị kiểm tra trên máy điện thoại.',
  },
  y: {
    letter: 'y',
    upper: 'Y',
    audioKey: 'y',
    category: 'vowel',
    soundSpeech: 'i dài',
    letterNameSpeech: 'i dài',
    distinctSpeech: 'i dài',
    ttsLimitationNote: 'Về ngữ âm "y" cùng âm /i/ với "i"; trong bài nhận diện chữ cái đọc "i dài" để học sinh phân biệt với chữ "i".',
  },

  // ===== 17 PHỤ ÂM ĐƠN (CHUẨN PHÁT ÂM LỚP 1) =====
  b: {
    letter: 'b',
    upper: 'B',
    audioKey: 'b',
    category: 'consonant',
    soundSpeech: 'bờ',
    letterNameSpeech: 'bê',
  },
  c: {
    letter: 'c',
    upper: 'C',
    audioKey: 'c',
    category: 'consonant',
    soundSpeech: 'cờ',
    letterNameSpeech: 'xê',
  },
  d: {
    letter: 'd',
    upper: 'D',
    audioKey: 'd',
    category: 'consonant',
    soundSpeech: 'dờ',
    letterNameSpeech: 'dê',
  },
  đ: {
    letter: 'đ',
    upper: 'Đ',
    audioKey: 'dd',
    category: 'consonant',
    soundSpeech: 'đờ',
    letterNameSpeech: 'đê',
    ttsLimitationNote: 'Cần nghe thử đối chiếu giữa "dờ" và "đờ" trên giọng TTS của điện thoại/máy tính để bảo đảm độ rõ.',
  },
  g: {
    letter: 'g',
    upper: 'G',
    audioKey: 'g',
    category: 'consonant',
    soundSpeech: 'gờ',
    letterNameSpeech: 'giê',
  },
  h: {
    letter: 'h',
    upper: 'H',
    audioKey: 'h',
    category: 'consonant',
    soundSpeech: 'hờ',
    letterNameSpeech: 'hát',
  },
  k: {
    letter: 'k',
    upper: 'K',
    audioKey: 'k',
    category: 'consonant',
    soundSpeech: 'ca',
    letterNameSpeech: 'ca',
  },
  l: {
    letter: 'l',
    upper: 'L',
    audioKey: 'l',
    category: 'consonant',
    soundSpeech: 'lờ',
    letterNameSpeech: 'e-lờ',
  },
  m: {
    letter: 'm',
    upper: 'M',
    audioKey: 'm',
    category: 'consonant',
    soundSpeech: 'mờ',
    letterNameSpeech: 'em-mờ',
  },
  n: {
    letter: 'n',
    upper: 'N',
    audioKey: 'n',
    category: 'consonant',
    soundSpeech: 'nờ',
    letterNameSpeech: 'en-nờ',
  },
  p: {
    letter: 'p',
    upper: 'P',
    audioKey: 'p',
    category: 'consonant',
    soundSpeech: 'pờ',
    letterNameSpeech: 'pê',
  },
  q: {
    letter: 'q',
    upper: 'Q',
    audioKey: 'q',
    category: 'consonant',
    soundSpeech: 'quờ',
    letterNameSpeech: 'cu',
    ttsLimitationNote: 'Âm "quờ" trên một số bộ đọc TTS trình duyệt có thể nghe gần "cuờ" hoặc "quơ"; khuyến nghị kiểm tra bằng tai hoặc dùng file q.mp3.',
  },
  r: {
    letter: 'r',
    upper: 'R',
    audioKey: 'r',
    category: 'consonant',
    soundSpeech: 'rờ',
    letterNameSpeech: 'e-rờ',
  },
  s: {
    letter: 's',
    upper: 'S',
    audioKey: 's',
    category: 'consonant',
    soundSpeech: 'sờ',
    letterNameSpeech: 'ét-xì',
    ttsLimitationNote: 'Một số giọng TTS miền Bắc đọc "sờ" và "xờ" khá giống nhau; nên kiểm tra nếu dùng cho bài phân biệt s/x.',
  },
  t: {
    letter: 't',
    upper: 'T',
    audioKey: 't',
    category: 'consonant',
    soundSpeech: 'tờ',
    letterNameSpeech: 'tê',
  },
  v: {
    letter: 'v',
    upper: 'V',
    audioKey: 'v',
    category: 'consonant',
    soundSpeech: 'vờ',
    letterNameSpeech: 'vê',
  },
  x: {
    letter: 'x',
    upper: 'X',
    audioKey: 'x',
    category: 'consonant',
    soundSpeech: 'xờ',
    letterNameSpeech: 'ích-xì',
  },

  // ===== 11 ÂM GHÉP THÔNG DỤNG LỚP 1 =====
  ch: {
    letter: 'ch',
    upper: 'CH',
    audioKey: 'ch',
    category: 'digraph',
    soundSpeech: 'chờ',
    letterNameSpeech: 'chờ',
  },
  gh: {
    letter: 'gh',
    upper: 'GH',
    audioKey: 'gh',
    category: 'digraph',
    soundSpeech: 'gờ kép',
    letterNameSpeech: 'gờ ghép',
  },
  gi: {
    letter: 'gi',
    upper: 'GI',
    audioKey: 'gi',
    category: 'digraph',
    soundSpeech: 'gi',
    letterNameSpeech: 'gi',
  },
  kh: {
    letter: 'kh',
    upper: 'KH',
    audioKey: 'kh',
    category: 'digraph',
    soundSpeech: 'khờ',
    letterNameSpeech: 'khờ',
  },
  ng: {
    letter: 'ng',
    upper: 'NG',
    audioKey: 'ng',
    category: 'digraph',
    soundSpeech: 'ngờ',
    letterNameSpeech: 'ngờ đơn',
  },
  ngh: {
    letter: 'ngh',
    upper: 'NGH',
    audioKey: 'ngh',
    category: 'digraph',
    soundSpeech: 'ngờ kép',
    letterNameSpeech: 'ngờ ghép',
  },
  nh: {
    letter: 'nh',
    upper: 'NH',
    audioKey: 'nh',
    category: 'digraph',
    soundSpeech: 'nhờ',
    letterNameSpeech: 'nhờ',
  },
  ph: {
    letter: 'ph',
    upper: 'PH',
    audioKey: 'ph',
    category: 'digraph',
    soundSpeech: 'phờ',
    letterNameSpeech: 'phờ',
  },
  qu: {
    letter: 'qu',
    upper: 'QU',
    audioKey: 'qu',
    category: 'digraph',
    soundSpeech: 'quờ',
    letterNameSpeech: 'quờ',
  },
  th: {
    letter: 'th',
    upper: 'TH',
    audioKey: 'th',
    category: 'digraph',
    soundSpeech: 'thờ',
    letterNameSpeech: 'thờ',
  },
  tr: {
    letter: 'tr',
    upper: 'TR',
    audioKey: 'tr',
    category: 'digraph',
    soundSpeech: 'trờ',
    letterNameSpeech: 'trờ',
    ttsLimitationNote: 'Một số giọng TTS đọc "trờ" gần giống "chờ"; nên kiểm tra bằng tai với bài phân biệt tr/ch.',
  },
};

/** Danh sách đúng 29 chữ cái tiếng Việt theo thứ tự chuẩn */
export const VIETNAMESE_29_LETTERS: string[] = [
  'a', 'ă', 'â', 'b', 'c', 'd', 'đ', 'e', 'ê', 'g', 'h', 'i', 'k', 'l', 'm',
  'n', 'o', 'ô', 'ơ', 'p', 'q', 'r', 's', 't', 'u', 'ư', 'v', 'x', 'y',
];

/**
 * Tra cứu mục ngữ âm chuẩn (chữ hoa và chữ thường dùng chung 1 mục duy nhất)
 */
export function getPhonicsEntry(letterOrSound: string): VietnamesePhonicsEntry | null {
  const key = normalizeVietnameseKey(letterOrSound);
  if (!key) return null;
  return VIETNAMESE_PHONICS_TABLE[key] || null;
}

/**
 * Lấy chuỗi văn bản phát âm chuẩn cho 1 chữ cái/âm ghép theo mục tiêu bài học:
 * - mode = 'sound' (mặc định): đọc theo ÂM lớp 1 (g → gờ, l → lờ, a/ă/â → a/á/ớ...)
 * - mode = 'name': đọc theo TÊN chữ cái (b → bê, c → xê, g → giê, l → e-lờ...)
 * - distinctIY: nếu bài đang đối chiếu trực tiếp cặp i / y thì đọc "i ngắn" / "i dài"
 */
export function getPhonicsSpeechText(
  letterOrSound: string,
  options?: {
    mode?: PhonicsSpeechMode;
    distinctIY?: boolean;
    distinctGGh?: boolean;
    distinctNgNgh?: boolean;
  }
): string {
  const mode = options?.mode ?? 'sound';
  const entry = getPhonicsEntry(letterOrSound);
  if (!entry) {
    return (letterOrSound || '').normalize('NFC').trim();
  }
  if (mode === 'name') {
    return entry.letterNameSpeech;
  }
  if (options?.distinctIY && entry.distinctSpeech) {
    return entry.distinctSpeech;
  }
  if (options?.distinctGGh && entry.letter === 'g') {
    return 'gờ đơn';
  }
  if (options?.distinctNgNgh && entry.letter === 'ng') {
    return 'ngờ đơn';
  }
  return entry.soundSpeech;
}

// ============================================================================
// CƠ CHẾ GHI ĐÈ FILE ÂM THANH THU ÂM CỦA GIÁO VIÊN (TEACHER AUDIO OVERRIDE)
// ============================================================================

/**
 * Bảng đăng ký file âm thanh thu âm thay thế theo từng chữ cái / âm ghép.
 *
 * HƯỚNG DẪN THAY THẾ BẰNG FILE THU ÂM CỦA GIÁO VIÊN (không cần sửa mã nguồn trò chơi):
 * 1. Đặt file thu âm (.mp3, .wav hoặc .m4a) vào thư mục `public/assets/audio/phonics/`
 *    theo mã khóa `audioKey` chuẩn:
 *    - Nguyên âm: a.mp3, aw.mp3 (ă), aa.mp3 (â), e.mp3, ee.mp3 (ê), i.mp3,
 *                 o.mp3, oo.mp3 (ô), ow.mp3 (ơ), u.mp3, uw.mp3 (ư), y.mp3
 *    - Phụ âm:    b.mp3, c.mp3, d.mp3, dd.mp3 (đ), g.mp3, h.mp3, k.mp3, l.mp3,
 *                 m.mp3, n.mp3, p.mp3, q.mp3, r.mp3, s.mp3, t.mp3, v.mp3, x.mp3
 *    - Âm ghép:   ch.mp3, gh.mp3, gi.mp3, kh.mp3, ng.mp3, ngh.mp3, nh.mp3, ph.mp3, qu.mp3, th.mp3, tr.mp3
 * 2. Khai báo đường dẫn tương ứng trong `TEACHER_PHONICS_AUDIO_OVERRIDES` bên dưới
 *    (ví dụ: `aw: '/assets/audio/phonics/aw.mp3', aa: '/assets/audio/phonics/aa.mp3'`),
 *    hoặc gọi `registerPhonicsAudioOverride('ă', '/assets/audio/phonics/aw.mp3')` lúc chạy.
 * 3. Hệ thống sẽ ưu tiên phát file thu âm đó; nếu file lỗi hoặc chưa khai báo thì tự động
 *    dự phòng về Web Speech API tiếng Việt (vi-VN) mượt mà, không gây lỗi cho học sinh.
 */
export const TEACHER_PHONICS_AUDIO_OVERRIDES: Record<string, string> = {
  // Ví dụ khi giáo viên bổ sung file thu âm giọng thật:
  // aw: '/assets/audio/phonics/aw.mp3', // âm ă
  // aa: '/assets/audio/phonics/aa.mp3', // âm â
  // ow: '/assets/audio/phonics/ow.mp3', // âm ơ
  // uw: '/assets/audio/phonics/uw.mp3', // âm ư
  // q:  '/assets/audio/phonics/q.mp3',  // âm quờ
};

const runtimeAudioOverrides: Record<string, string> = {};

const STORAGE_OVERRIDES_KEY = 'ongvang_teacher_phonics_audio_overrides_v1';

function readStoredAudioOverrides(): Record<string, string> {
  if (typeof window === 'undefined' || typeof localStorage === 'undefined') return {};
  try {
    const raw = localStorage.getItem(STORAGE_OVERRIDES_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

/**
 * Quy đổi bất kỳ ký tự (hoa/thường) hoặc mã khóa (vd: "Ă", "ă", "aw") về mã audioKey chuẩn
 */
export function resolvePhonicsAudioKey(letterOrKey: string): string {
  const normalized = normalizeVietnameseKey(letterOrKey);
  if (!normalized) return '';
  const entry = VIETNAMESE_PHONICS_TABLE[normalized];
  return entry ? entry.audioKey : normalized;
}

/**
 * Đăng ký file âm thanh thu âm thay thế cho 1 chữ cái/âm (hỗ trợ cả in hoa, in thường, hoặc audioKey)
 */
export function registerPhonicsAudioOverride(letterOrKey: string, audioUrl: string, persist = false): void {
  const key = resolvePhonicsAudioKey(letterOrKey);
  if (!key || !audioUrl) return;
  runtimeAudioOverrides[key] = audioUrl;
  if (persist && typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
    try {
      const current = readStoredAudioOverrides();
      current[key] = audioUrl;
      localStorage.setItem(STORAGE_OVERRIDES_KEY, JSON.stringify(current));
    } catch {
      // Bỏ qua lỗi lưu trữ trình duyệt ở chế độ riêng tư
    }
  }
}

/**
 * Xóa ghi đè âm thanh thu âm của 1 chữ cái/âm để quay về giọng đọc TTS mặc định
 */
export function clearPhonicsAudioOverride(letterOrKey: string, persist = false): void {
  const key = resolvePhonicsAudioKey(letterOrKey);
  if (!key) return;
  delete runtimeAudioOverrides[key];
  if (persist && typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
    try {
      const current = readStoredAudioOverrides();
      delete current[key];
      localStorage.setItem(STORAGE_OVERRIDES_KEY, JSON.stringify(current));
    } catch {
      // Bỏ qua lỗi lưu trữ
    }
  }
}

/**
 * Tìm đường dẫn file thu âm của giáo viên (nếu có) cho 1 chữ cái/âm.
 * Thứ tự ưu tiên: runtime override -> localStorage override -> cấu hình tĩnh TEACHER_PHONICS_AUDIO_OVERRIDES.
 */
export function getPhonicsAudioOverride(letterOrKey: string): string | null {
  const key = resolvePhonicsAudioKey(letterOrKey);
  if (!key) return null;
  if (runtimeAudioOverrides[key]) return runtimeAudioOverrides[key];
  const stored = readStoredAudioOverrides();
  if (stored[key]) return stored[key];
  if (manifestPhonicsOverrides[key]) return manifestPhonicsOverrides[key];
  if (TEACHER_PHONICS_AUDIO_OVERRIDES[key]) return TEACHER_PHONICS_AUDIO_OVERRIDES[key];
  return null;
}

// ============================================================================
// CƠ CHẾ GHI ĐÈ FILE THU ÂM GIÁO VIÊN CHO TIẾNG / TỪ (SYLLABLE & WORD OVERRIDES)
// ============================================================================

/**
 * Bảng đăng ký file thu âm tĩnh cho các tiếng / từ tiếng Việt (đặc biệt các cặp âm dễ nhầm:
 * n – l, ch – tr, s – x, r – d – gi như "trời", "nồi", "sông", "rừng"...).
 * Không bao giờ sửa chính tả tiếng Việt để ép TTS; nếu cần giọng thật 100%, giáo viên chỉ cần
 * đặt file vào `public/assets/audio/words/` và khai báo trong `public/assets/audio/teacher-audio-manifest.json`.
 */
export type PronunciationAuditStatus = 'unverified' | 'approved' | 'needs_fix';

export interface PronunciationAuditStatusRecord {
  status: PronunciationAuditStatus;
  updatedAt: string;
  updatedBy?: string;
}

export type TeacherAudioSourceKind = 'project_file' | 'browser_idb' | null;

export const TEACHER_WORD_AUDIO_OVERRIDES: Record<string, string> = {};

const runtimeWordAudioOverrides: Record<string, string> = {};
const runtimeAudioSources: Record<string, TeacherAudioSourceKind> = {};
const manifestPhonicsOverrides: Record<string, string> = {};
const manifestRhymeOverrides: Record<string, string> = {};
const manifestWordOverrides: Record<string, string> = {};
const pronunciationAuditStatuses: Record<string, PronunciationAuditStatusRecord> = {};
const STORAGE_WORD_OVERRIDES_KEY = 'ongvang_teacher_word_audio_overrides_v1';
const STORAGE_AUDIT_STATUSES_KEY = 'ongvang_pronunciation_audit_statuses_v1';

let manifestLoadPromise: Promise<void> | null = null;
let cachedStorageMode: 'project_disk' | 'readonly_serverless' | 'unknown' = 'unknown';

function isSafeTeacherAudioUrl(url: unknown): url is string {
  if (typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed || trimmed.length > 280) return false;
  // Chỉ cho phép đường dẫn tương đối an toàn trong /assets/audio/ (có thể kèm ?v=timestamp)
  return /^\/assets\/audio\/[a-zA-Z0-9/_\-.]+\.(?:mp3|wav|m4a|ogg|webm)(?:\?v=\d+)?$/i.test(trimmed);
}

/**
 * Tạo khóa ASCII không trùng lặp, bảo toàn cả nguyên âm có dấu phụ (ă/â/ê/ô/ơ/ư/đ)
 * lẫn thanh điệu (ngang/huyen/sac/hoi/nga/nang) để đặt tên file thu âm cho từng tiếng/từ.
 * Ví dụ:
 * - "rau"  -> "rau-ngang"
 * - "trời" -> "trowi-huyen"
 * - "chơi" -> "chowi-ngang"
 * - "nồi"  -> "nooi-huyen"
 * - "nơi"  -> "nowi-ngang"
 */
export function toVietnameseAudioSlug(wordOrPhrase: string): string {
  const normalized = normalizeVietnameseKey(wordOrPhrase);
  if (!normalized) return '';

  const TONE_MAP: Record<string, string> = {
    '\u0300': 'huyen',
    '\u0301': 'sac',
    '\u0309': 'hoi',
    '\u0303': 'nga',
    '\u0323': 'nang',
  };

  const syllables = normalized.split(/\s+/).filter(Boolean);
  const encoded = syllables.map((syl) => {
    const nfd = syl.normalize('NFD');
    let tone = 'ngang';
    let stripped = '';
    for (const ch of nfd) {
      if (TONE_MAP[ch]) {
        tone = TONE_MAP[ch];
      } else {
        stripped += ch;
      }
    }
    const baseNfc = stripped
      .normalize('NFC')
      .replace(/đ/g, 'dd')
      .replace(/ă/g, 'aw')
      .replace(/â/g, 'aa')
      .replace(/ê/g, 'ee')
      .replace(/ô/g, 'oo')
      .replace(/ơ/g, 'ow')
      .replace(/ư/g, 'uw')
      .replace(/[^a-z0-9]/g, '');

    return baseNfc ? `${baseNfc}-${tone}` : '';
  });

  return encoded.filter(Boolean).join('_');
}

function readStoredWordAudioOverrides(): Record<string, string> {
  if (typeof window === 'undefined' || typeof localStorage === 'undefined') return {};
  try {
    const raw = localStorage.getItem(STORAGE_WORD_OVERRIDES_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function readStoredAuditStatuses(): Record<string, PronunciationAuditStatusRecord> {
  if (typeof window === 'undefined' || typeof localStorage === 'undefined') return {};
  try {
    const raw = localStorage.getItem(STORAGE_AUDIT_STATUSES_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function writeStoredAuditStatuses(map: Record<string, PronunciationAuditStatusRecord>): void {
  if (typeof window === 'undefined' || typeof localStorage === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_AUDIT_STATUSES_KEY, JSON.stringify(map));
  } catch {
    // Bỏ qua lỗi lưu trữ chế độ riêng tư
  }
}

export function getPronunciationStorageMode(): 'project_disk' | 'readonly_serverless' | 'unknown' {
  return cachedStorageMode;
}

function applyManifestData(data: any) {
  if (!data || typeof data !== 'object') return;

  if (data.storageCapabilities?.mode === 'project_disk' || data.storageCapabilities?.mode === 'readonly_serverless') {
    cachedStorageMode = data.storageCapabilities.mode;
  }

  for (const k of Object.keys(manifestPhonicsOverrides)) delete manifestPhonicsOverrides[k];
  for (const k of Object.keys(manifestRhymeOverrides)) delete manifestRhymeOverrides[k];
  for (const k of Object.keys(manifestWordOverrides)) delete manifestWordOverrides[k];

  if (data.phonics && typeof data.phonics === 'object') {
    for (const [k, v] of Object.entries(data.phonics)) {
      const resolvedKey = resolvePhonicsAudioKey(k);
      if (resolvedKey && isSafeTeacherAudioUrl(v)) {
        manifestPhonicsOverrides[resolvedKey] = v.trim();
      }
    }
  }

  if (data.rhymes && typeof data.rhymes === 'object') {
    for (const [k, v] of Object.entries(data.rhymes)) {
      const norm = normalizeVietnameseKey(k);
      const slug = toVietnameseAudioSlug(k);
      if (isSafeTeacherAudioUrl(v)) {
        const safeUrl = v.trim();
        if (norm) manifestRhymeOverrides[norm] = safeUrl;
        if (slug) manifestRhymeOverrides[slug] = safeUrl;
      }
    }
  }

  if (data.words && typeof data.words === 'object') {
    for (const [k, v] of Object.entries(data.words)) {
      const normWord = normalizeVietnameseKey(k);
      const slug = toVietnameseAudioSlug(k);
      if (isSafeTeacherAudioUrl(v)) {
        const safeUrl = v.trim();
        if (normWord) manifestWordOverrides[normWord] = safeUrl;
        if (slug) manifestWordOverrides[slug] = safeUrl;
      }
    }
  }

  for (const k of Object.keys(pronunciationAuditStatuses)) delete pronunciationAuditStatuses[k];
  if (data.statuses && typeof data.statuses === 'object') {
    for (const [k, v] of Object.entries(data.statuses)) {
      const normKey = k.normalize('NFC').trim().toLocaleLowerCase('vi-VN');
      const rec = v as any;
      if (rec && (rec.status === 'approved' || rec.status === 'needs_fix' || rec.status === 'unverified')) {
        pronunciationAuditStatuses[normKey] = {
          status: rec.status,
          updatedAt: typeof rec.updatedAt === 'string' ? rec.updatedAt : new Date().toISOString(),
          updatedBy: typeof rec.updatedBy === 'string' ? rec.updatedBy : undefined,
        };
      }
    }
  }

  if (cachedStorageMode !== 'project_disk') {
    const localStatuses = readStoredAuditStatuses();
    for (const [k, rec] of Object.entries(localStatuses)) {
      if (rec && (rec.status === 'approved' || rec.status === 'needs_fix')) {
        const existing = pronunciationAuditStatuses[k];
        if (!existing || rec.updatedAt >= existing.updatedAt) {
          pronunciationAuditStatuses[k] = rec;
        }
      }
    }
  }
}

/**
 * Tải bất đồng bộ cấu hình `teacher-audio-manifest.json` qua `/api/pronunciation/manifest`
 * (tự dự phòng về tệp tĩnh `/assets/audio/teacher-audio-manifest.json`).
 */
export function ensureTeacherAudioManifestLoaded(forceReload = false): Promise<void> {
  if (typeof window === 'undefined' || typeof fetch !== 'function') {
    return Promise.resolve();
  }
  if (manifestLoadPromise && !forceReload) return manifestLoadPromise;

  manifestLoadPromise = (async () => {
    try {
      const apiRes = await fetch('/api/pronunciation/manifest', { cache: 'no-cache' });
      if (apiRes.ok) {
        const data = await apiRes.json();
        applyManifestData(data);
        return;
      }
    } catch {
      // Dự phòng tải file tĩnh trực tiếp
    }

    try {
      const staticRes = await fetch('/assets/audio/teacher-audio-manifest.json', { cache: 'no-cache' });
      if (staticRes.ok) {
        const data = await staticRes.json();
        applyManifestData(data);
      }
    } catch {
      // Im lặng dự phòng nếu offline
    }
  })();

  return manifestLoadPromise;
}

/**
 * Cập nhật ngay trạng thái kiểm duyệt phát âm trong bộ nhớ (và localStorage dự phòng khi chạy serverless chỉ đọc)
 */
export function setPronunciationAuditStatusLocal(
  itemKey: string,
  status: PronunciationAuditStatus,
  updatedBy?: string,
  persistLocal = false
): void {
  const normKey = itemKey.normalize('NFC').trim().toLocaleLowerCase('vi-VN');
  if (!normKey) return;
  if (status === 'unverified') {
    delete pronunciationAuditStatuses[normKey];
  } else {
    pronunciationAuditStatuses[normKey] = {
      status,
      updatedAt: new Date().toISOString(),
      updatedBy,
    };
  }
  if (persistLocal) {
    const current = readStoredAuditStatuses();
    if (status === 'unverified') {
      delete current[normKey];
    } else {
      current[normKey] = pronunciationAuditStatuses[normKey];
    }
    writeStoredAuditStatuses(current);
  }
}

/**
 * Đọc trạng thái kiểm duyệt phát âm hiện tại cho một âm/vần/tiếng
 */
export function getPronunciationAuditStatus(
  text: string,
  category?: 'phonics' | 'rhyme' | 'word'
): PronunciationAuditStatusRecord | null {
  const norm = normalizeVietnameseKey(text);
  if (!norm) return null;
  if (category) {
    return pronunciationAuditStatuses[`${category}:${norm}`] || null;
  }
  return (
    pronunciationAuditStatuses[`word:${norm}`] ||
    pronunciationAuditStatuses[`rhyme:${norm}`] ||
    pronunciationAuditStatuses[`phonics:${norm}`] ||
    null
  );
}

/**
 * Đăng ký file âm thanh thu âm của giáo viên cho một tiếng/vần/từ cụ thể (vd: "rau", "trời", "nồi")
 */
export function registerWordAudioOverride(
  word: string,
  audioUrl: string,
  persist = false,
  source: TeacherAudioSourceKind = 'browser_idb'
): void {
  const norm = normalizeVietnameseKey(word);
  const slug = toVietnameseAudioSlug(word);
  if ((!norm && !slug) || !audioUrl) return;
  if (norm) {
    runtimeWordAudioOverrides[norm] = audioUrl;
    runtimeAudioSources[`word:${norm}`] = source;
  }
  if (slug) {
    runtimeWordAudioOverrides[slug] = audioUrl;
    runtimeAudioSources[`word:${slug}`] = source;
  }

  if (persist && typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
    try {
      const current = readStoredWordAudioOverrides();
      if (norm) current[norm] = audioUrl;
      if (slug) current[slug] = audioUrl;
      localStorage.setItem(STORAGE_WORD_OVERRIDES_KEY, JSON.stringify(current));
    } catch {
      // Bỏ qua lỗi lưu trữ
    }
  }
}

/**
 * Đánh dấu nguồn cho runtime phonics override (project_file vs browser_idb)
 */
export function registerPhonicsRuntimeSource(letterOrKey: string, source: TeacherAudioSourceKind): void {
  const key = resolvePhonicsAudioKey(letterOrKey);
  if (!key) return;
  if (source) {
    runtimeAudioSources[`phonics:${key}`] = source;
  } else {
    delete runtimeAudioSources[`phonics:${key}`];
  }
}

/**
 * Xóa file ghi đè thu âm của một tiếng/vần/từ để quay về giọng mặc định
 */
export function clearWordAudioOverride(word: string, persist = false): void {
  const norm = normalizeVietnameseKey(word);
  const slug = toVietnameseAudioSlug(word);
  if (norm) {
    delete runtimeWordAudioOverrides[norm];
    delete runtimeAudioSources[`word:${norm}`];
    delete manifestWordOverrides[norm];
    delete manifestRhymeOverrides[norm];
  }
  if (slug) {
    delete runtimeWordAudioOverrides[slug];
    delete runtimeAudioSources[`word:${slug}`];
    delete manifestWordOverrides[slug];
    delete manifestRhymeOverrides[slug];
  }

  if (persist && typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
    try {
      const current = readStoredWordAudioOverrides();
      if (norm) delete current[norm];
      if (slug) delete current[slug];
      localStorage.setItem(STORAGE_WORD_OVERRIDES_KEY, JSON.stringify(current));
    } catch {
      // Bỏ qua lỗi lưu trữ
    }
  }
}

/**
 * Xóa phonics override cả trong manifest runtime cache
 */
export function clearManifestPhonicsOverride(letterOrKey: string): void {
  const key = resolvePhonicsAudioKey(letterOrKey);
  if (!key) return;
  delete manifestPhonicsOverrides[key];
  delete runtimeAudioSources[`phonics:${key}`];
}

/**
 * Tra cứu file thu âm của giáo viên cho một tiếng/vần/từ tiếng Việt (hỗ trợ cả khóa Unicode NFC lẫn slug không trùng dấu).
 */
export function getWordAudioOverride(word: string): string | null {
  const norm = normalizeVietnameseKey(word);
  const slug = toVietnameseAudioSlug(word);
  if (!norm && !slug) return null;

  const lookup = (map: Record<string, string>): string | null => {
    if (norm && map[norm]) return map[norm];
    if (slug && map[slug]) return map[slug];
    return null;
  };

  return (
    lookup(runtimeWordAudioOverrides) ||
    lookup(manifestWordOverrides) ||
    lookup(manifestRhymeOverrides) ||
    lookup(readStoredWordAudioOverrides()) ||
    lookup(TEACHER_WORD_AUDIO_OVERRIDES)
  );
}

/**
 * Tra cứu hợp nhất file thu âm giáo viên:
 * - Nếu là tiếng/từ (custom word mode), ưu tiên tìm trong bảng thu âm tiếng/vần/từ.
 * - Nếu là chữ cái/âm ghép, tìm trong bảng thu âm phonics (và cả bảng tiếng/vần nếu giáo viên khai báo tại đó).
 */
export function getWordOrPhonicsAudioOverride(
  targetText: string,
  options?: { isWordMode?: boolean; fallbackKey?: string }
): string | null {
  if (options?.isWordMode) {
    return (
      getWordAudioOverride(targetText) ||
      (options.fallbackKey ? getWordAudioOverride(options.fallbackKey) : null)
    );
  }
  return (
    getPhonicsAudioOverride(targetText) ||
    (options?.fallbackKey ? getPhonicsAudioOverride(options.fallbackKey) : null) ||
    getWordAudioOverride(targetText)
  );
}

/**
 * Lấy metadata chi tiết nguồn âm thanh thu âm giáo viên của một mục (cho công cụ Kiểm tra phát âm)
 */
export function getTeacherAudioOverrideMeta(
  text: string,
  category: 'phonics' | 'rhyme' | 'word'
): { url: string | null; source: TeacherAudioSourceKind } {
  const norm = normalizeVietnameseKey(text);
  const slug = toVietnameseAudioSlug(text);

  if (category === 'phonics') {
    const key = resolvePhonicsAudioKey(text);
    if (!key) return { url: null, source: null };
    if (runtimeAudioOverrides[key]) {
      return {
        url: runtimeAudioOverrides[key],
        source:
          runtimeAudioSources[`phonics:${key}`] ||
          (runtimeAudioOverrides[key].startsWith('/assets/audio/') ? 'project_file' : 'browser_idb'),
      };
    }
    if (manifestPhonicsOverrides[key]) {
      return { url: manifestPhonicsOverrides[key], source: 'project_file' };
    }
    if (TEACHER_PHONICS_AUDIO_OVERRIDES[key]) {
      return { url: TEACHER_PHONICS_AUDIO_OVERRIDES[key], source: 'project_file' };
    }
    const stored = readStoredAudioOverrides();
    if (stored[key]) {
      return { url: stored[key], source: 'browser_idb' };
    }
    return { url: null, source: null };
  }

  const runtimeUrl = (norm && runtimeWordAudioOverrides[norm]) || (slug && runtimeWordAudioOverrides[slug]) || null;
  if (runtimeUrl) {
    const src =
      (norm && runtimeAudioSources[`word:${norm}`]) ||
      (slug && runtimeAudioSources[`word:${slug}`]) ||
      (runtimeUrl.startsWith('/assets/audio/') ? 'project_file' : 'browser_idb');
    return { url: runtimeUrl, source: src };
  }

  const manifestMap = category === 'rhyme' ? manifestRhymeOverrides : manifestWordOverrides;
  const manifestUrl = (norm && manifestMap[norm]) || (slug && manifestMap[slug]) || null;
  if (manifestUrl) {
    return { url: manifestUrl, source: 'project_file' };
  }

  const fallbackWordUrl = (norm && manifestWordOverrides[norm]) || (slug && manifestWordOverrides[slug]) || null;
  if (fallbackWordUrl) {
    return { url: fallbackWordUrl, source: 'project_file' };
  }

  const staticUrl = (norm && TEACHER_WORD_AUDIO_OVERRIDES[norm]) || (slug && TEACHER_WORD_AUDIO_OVERRIDES[slug]) || null;
  if (staticUrl) {
    return { url: staticUrl, source: 'project_file' };
  }

  const stored = readStoredWordAudioOverrides();
  const storedUrl = (norm && stored[norm]) || (slug && stored[slug]) || null;
  if (storedUrl) {
    return { url: storedUrl, source: 'browser_idb' };
  }

  return { url: null, source: null };
}

/**
 * Kiểm soát chất lượng bắt buộc:
 * Trả về `true` nếu âm/vần/tiếng đã bị giáo viên đánh dấu "Đọc sai" (`needs_fix`)
 * VÀ hiện CHƯA có bản thu âm thay thế của giáo viên.
 * Hệ thống tuyệt đối không dùng giọng TTS đọc sai này làm tiếng mẫu cho học sinh!
 */
export function isPronunciationBlockedForStudents(
  text: string,
  options?: { isWordMode?: boolean; fallbackKey?: string; category?: 'phonics' | 'rhyme' | 'word' }
): boolean {
  const overrideUrl = getWordOrPhonicsAudioOverride(text, {
    isWordMode: options?.isWordMode,
    fallbackKey: options?.fallbackKey,
  });
  if (overrideUrl) return false;

  const targetKey = options?.fallbackKey || text;
  const statusRec =
    getPronunciationAuditStatus(targetKey, options?.category) ||
    getPronunciationAuditStatus(text, options?.category);

  return statusRec?.status === 'needs_fix';
}

// ============================================================================
// BỘ TIỀN XỬ LÝ VĂN BẢN TIẾNG VIỆT CHO WEB SPEECH API (AN TOÀN DẤU PHỤ)
// ============================================================================

/**
 * Các âm/chữ đơn khi xuất hiện trong ngữ cảnh dạy ngữ âm (sau "chữ", "âm", "âm đầu", "bằng"...)
 */
const PHONICS_TOKEN_PATTERN =
  '(?:ngh|ch|gh|gi|kh|ng|nh|ph|qu|th|tr|[aăâbcdđeêghiklmnoôơpqrstuưvxy])';

/**
 * Ánh xạ 1 token chữ cái/âm ghép thành âm đọc chuẩn lớp 1.
 * Chỉ dùng khi đã xác nhận ngữ cảnh là chữ cái/âm (không áp dụng cho từ bình thường!).
 */
function tokenToPhonicsSound(token: string, distinctIY = false): string {
  const entry = getPhonicsEntry(token);
  if (!entry) return token;
  if (distinctIY && entry.distinctSpeech) return entry.distinctSpeech;
  return entry.soundSpeech;
}

/**
 * Chuẩn hóa đoạn văn bản Tiếng Việt trước khi gửi tới SpeechSynthesisUtterance.
 * Nguyên tắc bắt buộc:
 * - TUYỆT ĐỐI KHÔNG bỏ dấu phụ (ă, â, ê, ô, ơ, ư, đ) hay dấu thanh.
 * - KHÔNG đọc dấu ngoặc đơn/ngoặc vuông, mũi tên "->", ký hiệu dấu thanh thô (´, `, ~).
 * - Chỉ đổi chữ cái sang âm đọc (g→gờ, l→lờ, ă→á, â→ớ...) khi đang ở ngữ cảnh ngữ âm
 *   rõ ràng ("chữ g", "âm l", "công thức đánh vần g - a - huyền - gà", "phân biệt s/x"...).
 * - KHÔNG áp dụng máy móc cho từ/câu Tiếng Việt thông thường.
 */
export function formatVietnameseTextForSpeech(rawText: string): string {
  if (!rawText) return '';

  // Luôn chuẩn hóa NFC để bảo toàn nguyên vẹn dấu phụ tiếng Việt
  let text = rawText.normalize('NFC');

  // 1. Chuyển mũi tên "->" hoặc "→" trước khi bộ xử lý Toán chuyển dấu ">" thành "lớn hơn"!
  text = text.replace(/\s*(?:->|→)\s*/g, ', thành ');

  // 2. Xử lý các cặp phân biệt chính tả dạng "c/k", "g/gh", "ng/ngh", "s/x", "ch/tr", "l/n", "d/r/gi"
  text = text
    .replace(/\bc\s*\/\s*k\b/gi, 'cờ hay ca')
    .replace(/\bg\s*\/\s*gh\b/gi, 'gờ đơn hay gờ kép')
    .replace(/\bng\s*\/\s*ngh\b/gi, 'ngờ đơn hay ngờ kép')
    .replace(/\bs\s*\/\s*x\b/gi, 'sờ hay xờ')
    .replace(/\bch\s*\/\s*tr\b/gi, 'chờ hay trờ')
    .replace(/\bl\s*\/\s*n\b/gi, 'lờ hay nờ')
    .replace(/\bd\s*\/\s*r\s*\/\s*gi\b/gi, 'dờ, rờ hay gi');

  // 3. Khử các ký hiệu dấu thanh hoặc dấu câu minh họa nằm trong ngoặc đơn: (´), (`), (?), (~), (.), (,)
  text = text.replace(/\(\s*[´`~?.:,!-]\s*\)/g, '');

  // 4. Khử trùng lặp chữ hoa/chữ thường trong ngoặc đơn sau chữ cái:
  //    Ví dụ: `chữ cái G (g)` hoặc `chữ "g" (G)` hoặc `con chữ Đ (đ)` -> `chữ cái g`
  text = text.replace(
    new RegExp(
      `(["'“«]?)(${PHONICS_TOKEN_PATTERN})(["'”»]?)\\s*\\(\\s*(${PHONICS_TOKEN_PATTERN})\\s*\\)`,
      'giu'
    ),
    (full, q1, firstToken, q2, secondToken) => {
      if (normalizeVietnameseKey(firstToken) === normalizeVietnameseKey(secondToken)) {
        return `${q1}${firstToken}${q2}`;
      }
      return full;
    }
  );

  // 5. Khử các ghi chú phát âm thừa trong ngoặc đơn ngay sau chữ cái đã có ngữ cảnh:
  //    Ví dụ: `chữ b (bờ)` -> `chữ bờ`, `âm "c" (cờ)` -> `âm cờ`, `g (gờ đơn)` -> `gờ đơn`
  text = text.replace(
    new RegExp(
      `\\b(chữ\\s+cái|con\\s+chữ|chữ|âm\\s+đầu\\s+ghép|âm\\s+đầu|âm\\s+ghép|âm)\\s*["'“«]?(${PHONICS_TOKEN_PATTERN})["'”»]?\\s*\\(\\s*([^)]{1,20})\\s*\\)`,
      'giu'
    ),
    (full, label, tok, inside) => {
      const normInside = normalizeVietnameseKey(inside);
      const entry = getPhonicsEntry(tok);
      if (
        entry &&
        (normInside === entry.soundSpeech ||
          normInside === entry.letterNameSpeech ||
          normInside.startsWith(entry.soundSpeech + ' '))
      ) {
        return `${label} ${inside.trim()}`;
      }
      return full;
    }
  );

  // 6. Xử lý công thức đánh vần có dấu gạch nối:
  //    Ví dụ: "g-a-huyền-gà", "l - a - sắc - lá", "c - o - hỏi - cỏ", "nh - a - huyền - nhà"
  text = text.replace(
    new RegExp(
      `(^|[\\s:;,("“«])(${PHONICS_TOKEN_PATTERN})\\s*-\\s*([a-zà-ỹ]{1,5})\\s*-\\s*(sắc|huyền|hỏi|ngã|nặng|ngang|không\\s+dấu|[a-zà-ỹ]{1,6})(?:\\s*-\\s*(sắc|huyền|hỏi|ngã|nặng))?(?:\\s*-\\s*([a-zà-ỹ]{1,7}))?(?=$|[\\s.,!?;:)"”»])`,
      'giu'
    ),
    (_match, prefix, initTok, rhymeTok, part3, part4, part5) => {
      const spokenInit = tokenToPhonicsSound(initTok);
      const parts = [spokenInit, rhymeTok, part3, part4, part5].filter(Boolean);
      return `${prefix}${parts.join(', ')}`;
    }
  );

  // 7. Xử lý cụm "+ Vần" / "+ Thanh" / "+ Dấu" trong trò chơi ghép vần & máy đánh vần (tv-4, tv-8, tv-16):
  //    Tránh để dấu "+" bị đọc cứng nhắc hoặc bỏ sót
  text = text.replace(/\s*\+\s*(?=(?:vần|thanh|dấu|âm)\b)/giu, ' ghép với ');
  text = text.replace(
    new RegExp(`(?<=\\bâm\\s+["'“«]?${PHONICS_TOKEN_PATTERN}["'”»]?)\\s*\\+\\s*`, 'giu'),
    ' ghép với '
  );

  // 8. Chuyển đổi chữ cái đứng độc lập NGAY SAU các từ khóa ngữ âm sang âm đọc chuẩn lớp 1:
  //    Ví dụ:
  //    - `chữ cái "g"` -> `chữ cái gờ`
  //    - `chữ "l"` -> `chữ lờ`
  //    - `âm "ă"` -> `âm á`
  //    - `âm đầu "c"` -> `âm đầu cờ`
  //    - `viết bằng chữ k` -> `viết bằng chữ ca`
  //    - `viết bằng g hay gh` -> `viết bằng gờ hay gờ kép`
  //    Lưu ý: Chỉ khớp khi sau token KHÔNG phải là chữ cái khác (lookahead biên từ Unicode)
  //    để KHÔNG BAO GIỜ chạm vào các từ như "chữ cái", "âm nhạc", "chữ viết", "âm thanh".
  const phonicsLeadIn =
    '(?:chữ\\s+cái|con\\s+chữ|chữ|âm\\s+đầu\\s+ghép|âm\\s+đầu|âm\\s+ghép|âm\\s+chính|âm|viết\\s+bằng|viết\\s+là|bằng)';
  text = text.replace(
    new RegExp(
      `(^|[\\s.,!?;:("“«])(${phonicsLeadIn})\\s+(["'“«])(${PHONICS_TOKEN_PATTERN})(["'”»])`,
      'giu'
    ),
    (_m, pre, lead, _q1, tok) => `${pre}${lead} ${tokenToPhonicsSound(tok)}`
  );

  // Trường hợp không có dấu ngoặc kép: `chữ g`, `chữ l`, `chữ ă`, `chữ â`, `âm đ`, `bằng s`, `bằng tr`
  // Yêu cầu biên trái và biên phải rõ ràng theo Unicode để không bao giờ đụng vào từ thường
  text = text.replace(
    new RegExp(
      `(^|[\\s.,!?;:("“«])(${phonicsLeadIn})\\s+(${PHONICS_TOKEN_PATTERN})(?=$|[\\s.,!?;:)"”»/])`,
      'giu'
    ),
    (full, pre, lead, tok) => {
      const lowerTok = normalizeVietnameseKey(tok);
      if (lowerTok === 'y') {
        return `${pre}${lead} ${tokenToPhonicsSound(tok, true)}`;
      }
      if (getPhonicsEntry(lowerTok)) {
        return `${pre}${lead} ${tokenToPhonicsSound(tok)}`;
      }
      return full;
    }
  );

  // 9. Xử lý danh sách chữ cái ngắn trong quy tắc chính tả:
  //    Ví dụ: `g đơn đi với a, o, ô, u` -> `gờ đơn đi với a, o, ô, u`, `viết g hay gh` -> `viết gờ hay gờ kép`
  text = text.replace(
    new RegExp(`(^|[\\s:;,("“«])(${PHONICS_TOKEN_PATTERN})\\s+(đơn|kép)(?=$|[\\s.,!?;:)"”»])`, 'giu'),
    (_m, pre, tok, kind) => `${pre}${tokenToPhonicsSound(tok)} ${kind}`
  );
  text = text.replace(
    new RegExp(
      `(^|[\\s.,!?;:("“«])(viết|chọn|là|hay)\\s+(${PHONICS_TOKEN_PATTERN})(?=\\s+(?:hay|hoặc|không)\\s+${PHONICS_TOKEN_PATTERN}(?=$|[\\s.,!?;:)"”»]))`,
      'giu'
    ),
    (_m, pre, lead, tok) => `${pre}${lead} ${tokenToPhonicsSound(tok)}`
  );
  text = text.replace(
    new RegExp(
      `(^|[\\s.,!?;:("“«])(hay|hoặc)\\s+(${PHONICS_TOKEN_PATTERN})(?=$|[\\s.,!?;:)"”»])`,
      'giu'
    ),
    (_m, pre, conj, tok) => `${pre}${conj} ${tokenToPhonicsSound(tok)}`
  );

  // 10. Chuyển chỗ chấm "..." thành cụm từ tự nhiên hoặc khoảng ngắt nhẹ
  text = text.replace(/\.{3,}/g, ' chỗ chấm ');

  // 11. Loại bỏ dấu ngoặc đơn/vuông và dấu ngoặc kép thừa để TTS không bao giờ đọc "mở ngoặc / đóng ngoặc"
  //     (giữ nguyên nội dung bên trong ngoặc bằng dấu phẩy ngắt nhịp tự nhiên)
  text = text
    .replace(/\(\s*([^()]+?)\s*\)/g, ', $1, ')
    .replace(/\[\s*([^\[\]]+?)\s*\]/g, ' $1 ')
    .replace(/[()[\]“”"«»]/g, ' ');

  // 12. Chuẩn hóa khoảng trắng và dấu phẩy thừa
  text = text
    .replace(/\s*,\s*,+/g, ', ')
    .replace(/\s*,\s*([.:!?])/g, '$1')
    .replace(/^\s*,\s*/g, '')
    .replace(/\s+([.,!?:;])/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();

  return text;
}

/**
 * Tạo lời giải thích chuẩn ngữ âm (không ngoặc đơn, không đọc tên tiếng Anh) cho bài nhận biết chữ cái
 */
export function buildPhonicsLetterExplanationSpeech(
  targetLetter: string,
  options?: { distinctIY?: boolean; extraNote?: string }
): string {
  const spoken = getPhonicsSpeechText(targetLetter, {
    mode: 'sound',
    distinctIY: options?.distinctIY,
  });
  const suffix = options?.extraNote ? ` ${options.extraNote}` : ' Con ghi nhớ mặt chữ và âm đọc rất chính xác!';
  return `Đúng rồi! Đây là chữ ${spoken}.${suffix}`;
}

const STANDALONE_SPELLING_TOKEN_PATTERN =
  '(?<![a-zà-ỹA-ZÀ-Ỹ])(ngh|ch|gh|gi|kh|ng|nh|ph|qu|th|tr|[bcdđghklmnpqrstvxăây])(?![a-zà-ỹA-ZÀ-Ỹ])';

/**
 * Chuẩn hóa câu quy tắc chính tả và lời giải thích cho trò chơi "Bắt lỗi chính tả" (tv-9)
 * để đọc chuẩn âm lớp 1 (c→cờ, k→ca, g→gờ, gh→gờ kép, ng→ngờ, ngh→ngờ kép, l→lờ, ă→á, â→ớ...).
 */
export function formatSpellingRuleForSpeech(rawText: string): string {
  if (!rawText) return '';
  let text = rawText.normalize('NFC');

  // Nếu có liệt kê đồng thời "i, y" thì đọc phân biệt rõ "i ngắn, i dài"
  text = text.replace(
    /(?<![a-zà-ỹA-ZÀ-Ỹ])i\s*,\s*y(?![a-zà-ỹA-ZÀ-Ỹ])/giu,
    'i ngắn, i dài'
  );

  // Quy đổi toàn bộ phụ âm đơn, âm ghép và nguyên âm ngắn ă/â/y đứng độc lập sang âm đọc chuẩn lớp 1
  text = text.replace(
    new RegExp(STANDALONE_SPELLING_TOKEN_PATTERN, 'giu'),
    (tok) => getPhonicsSpeechText(tok, { mode: 'sound', distinctIY: true })
  );

  return formatVietnameseTextForSpeech(text);
}

