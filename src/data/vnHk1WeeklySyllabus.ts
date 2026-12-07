/**
 * Phân phối chương trình chính thức Tiếng Việt lớp 1 – Học kì I (Tuần 1 – Tuần 18)
 * Bộ sách: Kết nối tri thức với cuộc sống
 * Nguồn chính thức: Tài liệu "Toan TV khoi 1.pdf" (trang 1–11) do giáo viên cung cấp.
 *
 * Nguyên tắc:
 * 1. Ghi nhận chính xác tên bài học, âm, chữ cái, dấu thanh, vần, quy tắc chính tả và điều chỉnh của từng tuần.
 * 2. Không tự ý sửa các nội dung bất thường/trùng lặp trong tài liệu PDF (ghi rõ trong PDF_SYLLABUS_ANOMALIES để báo cáo giáo viên).
 * 3. Cung cấp bộ kiểm định tự động `getSyllableRequiredWeek` / `getTextMaxRequiredWeek` đảm bảo
 *    ở Tuần W tuyệt đối KHÔNG lọt âm, vần, dấu thanh hay tiếng thuộc tuần > W.
 */

export interface VnHk1WeekSyllabus {
  week: number;
  stage: 'lam_quen' | 'am_chu' | 'hoc_van' | 'on_tap_hk1';
  title: string;
  lessons: string[];
  focusSummary: string;
  newConsonants: string[];
  newVowels: string[];
  newTones: string[];
  newRhymes: string[];
  spellingRules: string[];
  adjustments: string[];
}

export interface PdfSyllabusAnomaly {
  id: string;
  page: number;
  week: number;
  lesson: string;
  observedText: string;
  note: string;
}

/**
 * Các nội dung bất thường / trùng lặp phát hiện trực tiếp trong tài liệu PDF (trang 1–11)
 * để báo cáo giáo viên xác nhận (không tự ý sửa đổi phân phối chương trình).
 */
export const PDF_SYLLABUS_ANOMALIES: PdfSyllabusAnomaly[] = [
  {
    id: 'pdf-anom-w3-b8',
    page: 2,
    week: 3,
    lesson: 'Bài 8',
    observedText: 'Bài 8: D d Đ d',
    note: 'Chữ in thường thứ hai trong tên bài bị gõ là "d" thay vì "đ".',
  },
  {
    id: 'pdf-anom-w12-b52',
    page: 8,
    week: 12,
    lesson: 'Bài 52',
    observedText: 'Bài 52: ut ut',
    note: 'Vần thứ hai trong ảnh tài liệu bị thiếu dấu râu của chữ "ư" (đúng theo hệ thống vần là "ut, ưt").',
  },
  {
    id: 'pdf-anom-w14-b63-b64',
    page: 9,
    week: 14,
    lesson: 'Bài 63 & Bài 64',
    observedText: 'Bài 63: iêng iêm yêu | Bài 64: iêt iêu yêu',
    note: 'Vần "yêu" bị lặp ở cả Bài 63 và Bài 64 (hệ thống không tự đưa vần "yên" vào Tuần 14 cho đến khi giáo viên xác nhận).',
  },
];

/**
 * Bảng phân phối chương trình chính thức Tiếng Việt lớp 1 – Học kì I (Tuần 1 – Tuần 18)
 */
export const VN_HK1_WEEKLY_SYLLABUS: VnHk1WeekSyllabus[] = [
  {
    week: 1,
    stage: 'lam_quen',
    title: 'Tuần 1: Làm quen với trường lớp, nét cơ bản, chữ cái & dấu thanh',
    lessons: [
      'Bài 1: Em là học sinh lớp 1 (trường lớp, bạn bè, đồ dùng học tập)',
      'Bài 2: Tư thế đọc, viết, nói, nghe',
      'Bài 3: Làm quen nét cơ bản, chữ số, bảng chữ cái, dấu thanh',
      'Ôn viết nét cơ bản, làm quen đọc âm',
    ],
    focusSummary: 'Làm quen trường lớp, đồ dùng học tập, bảng chữ cái và dấu thanh (nghe – nhìn – nhận diện)',
    newConsonants: [],
    newVowels: [],
    newTones: [],
    newRhymes: [],
    spellingRules: [],
    adjustments: ['Tuần làm quen: ưu tiên nghe – nhìn tranh – chọn chữ/dấu thanh, không ép ghép tiếng hay đọc câu dài.'],
  },
  {
    week: 2,
    stage: 'am_chu',
    title: 'Tuần 2: Âm a, b, c, e, ê & dấu huyền, sắc',
    lessons: [
      'Bài 1: A a',
      'Bài 2: B b – dấu huyền (`)',
      'Bài 3: C c – dấu sắc (/)',
      'Bài 4: E e Ê ê',
      'Bài 5: Ôn tập và kể chuyện',
    ],
    focusSummary: 'a, b, c, e, ê; dấu huyền, dấu sắc',
    newConsonants: ['b', 'c'],
    newVowels: ['a', 'e', 'ê'],
    newTones: ['ngang', 'huyền', 'sắc'],
    newRhymes: ['a', 'e', 'ê'],
    spellingRules: ['Lưu ý: c chỉ ghép với a (chưa ghép e, ê).'],
    adjustments: [],
  },
  {
    week: 3,
    stage: 'am_chu',
    title: 'Tuần 3: Âm o, ô, d, đ, ơ & dấu hỏi, nặng, ngã',
    lessons: [
      'Bài 6: O o – dấu hỏi',
      'Bài 7: Ô ô – dấu nặng',
      'Bài 8: D d Đ đ (PDF ghi: D d Đ d)',
      'Bài 9: Ơ ơ – dấu ngã',
      'Bài 10: Ôn tập và kể chuyện',
    ],
    focusSummary: 'o, ô, d, đ, ơ; dấu hỏi, nặng, ngã (đủ 6 thanh)',
    newConsonants: ['d', 'đ'],
    newVowels: ['o', 'ô', 'ơ'],
    newTones: ['hỏi', 'nặng', 'ngã'],
    newRhymes: ['o', 'ô', 'ơ'],
    spellingRules: [],
    adjustments: ['Bài 10 giảm tải phần đọc: không dùng từ "cá cờ", "bờ đê".'],
  },
  {
    week: 4,
    stage: 'am_chu',
    title: 'Tuần 4: Âm i, k, h, l, u, ư, ch, kh & chính tả c/k',
    lessons: [
      'Bài 11: I i K k',
      'Bài 12: H h L l',
      'Bài 13: U u Ư ư',
      'Bài 14: Ch ch Kh kh',
      'Bài 15: Ôn tập và kể chuyện',
    ],
    focusSummary: 'i, k, h, l, u, ư, ch, kh; bước đầu chính tả c/k',
    newConsonants: ['k', 'h', 'l', 'ch', 'kh'],
    newVowels: ['i', 'u', 'ư'],
    newTones: [],
    newRhymes: ['i', 'u', 'ư'],
    spellingRules: ['Viết k trước e, ê, i; viết c trước a, o, ô, ơ, u, ư.'],
    adjustments: ['Bài 15 giảm tải: không dùng "lá khô", "chợ cá"; thay "cá dữ" thành "cá khế".'],
  },
  {
    week: 5,
    stage: 'am_chu',
    title: 'Tuần 5: Âm m, n, g, gi, gh, nh, ng, ngh & chính tả g/gh, ng/ngh',
    lessons: [
      'Bài 16: M m N n',
      'Bài 17: G g Gi gi',
      'Bài 18: Gh gh Nh nh',
      'Bài 19: Ng ng Ngh ngh',
      'Bài 20: Ôn tập và kể chuyện',
    ],
    focusSummary: 'm, n, g, gi, gh, nh, ng, ngh; chính tả g/gh, ng/ngh',
    newConsonants: ['m', 'n', 'g', 'gi', 'gh', 'nh', 'ng', 'ngh'],
    newVowels: [],
    newTones: [],
    newRhymes: [],
    spellingRules: [
      'Viết gh trước e, ê, i; viết g trước a, o, ô, ơ, u, ư.',
      'Viết ngh trước e, ê, i; viết ng trước a, o, ô, ơ, u, ư.',
    ],
    adjustments: ['Điều chỉnh từ: "mẹ" → "mè", "nhà" → "nhì", "Nghé" → "nghề"; bỏ bớt "nghỉ hè", "giá đỗ".'],
  },
  {
    week: 6,
    stage: 'hoc_van',
    title: 'Tuần 6: Âm r, s, t, tr, th & vần ia, ua, ưa',
    lessons: [
      'Bài 21: R r S s',
      'Bài 22: T t Tr tr',
      'Bài 23: Th th ia',
      'Bài 24: ua ưa',
      'Bài 25: Ôn tập và kể chuyện',
    ],
    focusSummary: 'r, s, t, tr, th; 3 vần đầu tiên: ia, ua, ưa',
    newConsonants: ['r', 's', 't', 'tr', 'th'],
    newVowels: [],
    newTones: [],
    newRhymes: ['ia', 'ua', 'ưa'],
    spellingRules: [],
    adjustments: [],
  },
  {
    week: 7,
    stage: 'am_chu',
    title: 'Tuần 7: Âm ph, qu, v, x, y & Luyện tập chính tả',
    lessons: [
      'Bài 26: Ph ph Qu qu',
      'Bài 27: V v X x',
      'Bài 28: Y y',
      'Bài 29: Luyện tập chính tả (c/k, g/gh, ng/ngh)',
      'Bài 30: Ôn tập và kể chuyện',
    ],
    focusSummary: 'ph, qu, v, x, y; Bài 29 Luyện tập chính tả c/k, g/gh, ng/ngh',
    newConsonants: ['p', 'ph', 'qu', 'v', 'x'],
    newVowels: ['y'],
    newTones: [],
    newRhymes: ['y'],
    spellingRules: ['Luyện tập tổng hợp chính tả c/k, g/gh, ng/ngh (Bài 29).'],
    adjustments: ['Không dùng "thị xã", "quý"; có cụm ôn tập "Quê bé ở Phú Thọ".'],
  },
  {
    week: 8,
    stage: 'hoc_van',
    title: 'Tuần 8: Vần an, ăn, ân, on, ôn, ơn, en, ên, in, un, am, ăm, âm',
    lessons: [
      'Bài 31: an ăn ân',
      'Bài 32: on ôn ơn',
      'Bài 33: en ên in un',
      'Bài 34: am ăm âm',
      'Bài 35: Ôn tập và kể chuyện',
    ],
    focusSummary: 'an, ăn, ân, on, ôn, ơn, en, ên, in, un, am, ăm, âm',
    newConsonants: [],
    newVowels: ['ă', 'â'],
    newTones: [],
    newRhymes: ['an', 'ăn', 'ân', 'on', 'ôn', 'ơn', 'en', 'ên', 'in', 'un', 'am', 'ăm', 'âm'],
    spellingRules: [],
    adjustments: ['Bài 33 điều chỉnh: thay "nghển" → "nhện", "cún" → "phun".'],
  },
  {
    week: 9,
    stage: 'hoc_van',
    title: 'Tuần 9: Vần om, ôm, ơm, em, êm, im, um, ai, ay, ây, oi, ôi, ơi',
    lessons: [
      'Bài 36: om ôm ơm',
      'Bài 37: em êm im um',
      'Bài 38: ai ay ây',
      'Bài 39: oi ôi ơi',
      'Bài 40: Ôn tập và kể chuyện',
    ],
    focusSummary: 'om, ôm, ơm, em, êm, im, um, ai, ay, ây, oi, ôi, ơi',
    newConsonants: [],
    newVowels: [],
    newTones: [],
    newRhymes: ['om', 'ôm', 'ơm', 'em', 'êm', 'im', 'um', 'ai', 'ay', 'ây', 'oi', 'ôi', 'ơi'],
    spellingRules: [],
    adjustments: [],
  },
  {
    week: 10,
    stage: 'hoc_van',
    title: 'Tuần 10: Vần ui, ưi, ao, eo, au, âu, êu, iu, ưu',
    lessons: [
      'Bài 41: ui ưi',
      'Bài 42: ao eo',
      'Bài 43: au âu êu',
      'Bài 44: iu ưu',
      'Bài 45: Ôn tập và kể chuyện',
    ],
    focusSummary: 'ui, ưi, ao, eo, au, âu, êu, iu, ưu',
    newConsonants: [],
    newVowels: [],
    newTones: [],
    newRhymes: ['ui', 'ưi', 'ao', 'eo', 'au', 'âu', 'êu', 'iu', 'ưu'],
    spellingRules: [],
    adjustments: ['Bài 42 điều chỉnh: thay "kẹo" → "kéo", "đẽo" → "mèo", "ao bèo" → "chú heo / leo trèo".'],
  },
  {
    week: 11,
    stage: 'hoc_van',
    title: 'Tuần 11: Vần ac, ăc, âc, oc, ôc, uc, ưc, at, ăt, ât, ot, ôt, ơt',
    lessons: [
      'Bài 46: ac ăc âc',
      'Bài 47: oc ôc uc ưc',
      'Bài 48: at ăt ât',
      'Bài 49: ot ôt ơt',
      'Bài 50: Ôn tập và kể chuyện',
    ],
    focusSummary: 'ac, ăc, âc, oc, ôc, uc, ưc, at, ăt, ât, ot, ôt, ơt',
    newConsonants: [],
    newVowels: [],
    newTones: [],
    newRhymes: ['ac', 'ăc', 'âc', 'oc', 'ôc', 'uc', 'ưc', 'at', 'ăt', 'ât', 'ot', 'ôt', 'ơt'],
    spellingRules: [],
    adjustments: ['Gắn địa danh quen thuộc: Sa Pa, Cát Bà.'],
  },
  {
    week: 12,
    stage: 'hoc_van',
    title: 'Tuần 12: Vần et, êt, it, ut, ưt, ap, ăp, âp, op, ôp, ơp',
    lessons: [
      'Bài 51: et êt it',
      'Bài 52: ut ưt (PDF ghi: ut ut)',
      'Bài 53: ap ăp âp',
      'Bài 54: op ôp ơp',
      'Bài 55: Ôn tập và kể chuyện',
    ],
    focusSummary: 'et, êt, it, ut, ưt, ap, ăp, âp, op, ôp, ơp',
    newConsonants: [],
    newVowels: [],
    newTones: [],
    newRhymes: ['et', 'êt', 'it', 'ut', 'ưt', 'ap', 'ăp', 'âp', 'op', 'ôp', 'ơp'],
    spellingRules: [],
    adjustments: ['Báo cáo PDF Bài 52 ghi "ut ut" (thiếu dấu râu của "ư").'],
  },
  {
    week: 13,
    stage: 'hoc_van',
    title: 'Tuần 13: Vần ep, êp, ip, up, anh, ênh, inh, ach, êch, ich, ang, ăng, âng',
    lessons: [
      'Bài 56: ep êp ip up',
      'Bài 57: anh ênh inh',
      'Bài 58: ach êch ich',
      'Bài 59: ang ăng âng',
      'Bài 60: Ôn tập và kể chuyện',
    ],
    focusSummary: 'ep, êp, ip, up, anh, ênh, inh, ach, êch, ich, ang, ăng, âng',
    newConsonants: [],
    newVowels: [],
    newTones: [],
    newRhymes: ['ep', 'êp', 'ip', 'up', 'anh', 'ênh', 'inh', 'ach', 'êch', 'ich', 'ang', 'ăng', 'âng'],
    spellingRules: [],
    adjustments: [],
  },
  {
    week: 14,
    stage: 'hoc_van',
    title: 'Tuần 14: Vần ong, ông, ung, ưng, iêc, iên, iêp, iêng, iêm, iêt, iêu, yêu',
    lessons: [
      'Bài 61: ong ông ung ưng',
      'Bài 62: iêc iên iêp',
      'Bài 63: iêng iêm yêu (PDF ghi trùng yêu)',
      'Bài 64: iêt iêu yêu',
      'Bài 65: Ôn tập và kể chuyện',
    ],
    focusSummary: 'ong, ông, ung, ưng, iêc, iên, iêp, iêng, iêm, iêt, iêu, yêu',
    newConsonants: [],
    newVowels: [],
    newTones: [],
    newRhymes: ['ong', 'ông', 'ung', 'ưng', 'iêc', 'iên', 'iêp', 'iêng', 'iêm', 'iêt', 'iêu', 'yêu'],
    spellingRules: [],
    adjustments: ['Báo cáo PDF trùng vần "yêu" ở Bài 63 và Bài 64; chưa đưa "yên" vào Tuần 14 khi chưa có xác nhận.'],
  },
  {
    week: 15,
    stage: 'hoc_van',
    title: 'Tuần 15: Vần uôi, uôm, uôc, uôt, uôn, uông, ươi, ươu',
    lessons: [
      'Bài 66: uôi uôm',
      'Bài 67: uôc uôt',
      'Bài 68: uôn uông',
      'Bài 69: ươi ươu',
      'Bài 70: Ôn tập và kể chuyện',
    ],
    focusSummary: 'uôi, uôm, uôc, uôt, uôn, uông, ươi, ươu',
    newConsonants: [],
    newVowels: [],
    newTones: [],
    newRhymes: ['uôi', 'uôm', 'uôc', 'uôt', 'uôn', 'uông', 'ươi', 'ươu'],
    spellingRules: [],
    adjustments: [],
  },
  {
    week: 16,
    stage: 'hoc_van',
    title: 'Tuần 16: Vần ươc, ươt, ươm, ươp, ươn, ương, oa, oe',
    lessons: [
      'Bài 71: ươc ươt',
      'Bài 72: ươm ươp',
      'Bài 73: ươn ương',
      'Bài 74: oa oe',
      'Bài 75: Ôn tập và kể chuyện',
    ],
    focusSummary: 'ươc, ươt, ươm, ươp, ươn, ương, oa, oe',
    newConsonants: [],
    newVowels: [],
    newTones: [],
    newRhymes: ['ươc', 'ươt', 'ươm', 'ươp', 'ươn', 'ương', 'oa', 'oe'],
    spellingRules: [],
    adjustments: [],
  },
  {
    week: 17,
    stage: 'hoc_van',
    title: 'Tuần 17: Vần oan, oăn, oat, oăt, oai, uê, uy, uân, uât, uyên, uyêt',
    lessons: [
      'Bài 76: oan oăn oat oăt',
      'Bài 77: oai uê uy',
      'Bài 78: uân uât',
      'Bài 79: uyên uyêt',
      'Bài 80: Ôn tập và kể chuyện',
    ],
    focusSummary: 'oan, oăn, oat, oăt, oai, uê, uy, uân, uât, uyên, uyêt',
    newConsonants: [],
    newVowels: [],
    newTones: [],
    newRhymes: ['oan', 'oăn', 'oat', 'oăt', 'oai', 'uê', 'uy', 'uân', 'uât', 'uyên', 'uyêt'],
    spellingRules: [],
    adjustments: [],
  },
  {
    week: 18,
    stage: 'on_tap_hk1',
    title: 'Tuần 18: Ôn tập và đánh giá cuối Học kì I',
    lessons: [
      'Bài 81: Ôn tập tổng hợp cuối học kì I',
      'Bài 82: Luyện tập đọc, viết, chính tả HK I',
      'Bài 83: Ôn tập và đánh giá cuối học kì I',
    ],
    focusSummary: 'Ôn tập tổng hợp toàn bộ âm, vần, dấu thanh và chính tả Học kì I',
    newConsonants: [],
    newVowels: [],
    newTones: [],
    newRhymes: [],
    spellingRules: ['Tổng hợp quy tắc chính tả c/k, g/gh, ng/ngh của Học kì I.'],
    adjustments: [],
  },
];

export function getVnHk1WeekSyllabus(week: number): VnHk1WeekSyllabus | undefined {
  return VN_HK1_WEEKLY_SYLLABUS.find((w) => w.week === week);
}

// ==================== BẢN ĐỒ TRA CỨU TUẦN HỌC THEO ÂM / VẦN / DẤU THANH ====================

export const ONSET_WEEK_MAP: Record<string, number> = {
  '': 2,
  b: 2,
  c: 2,
  d: 3,
  đ: 3,
  k: 4,
  h: 4,
  l: 4,
  ch: 4,
  kh: 4,
  m: 5,
  n: 5,
  g: 5,
  gi: 5,
  gh: 5,
  nh: 5,
  ng: 5,
  ngh: 5,
  r: 6,
  s: 6,
  t: 6,
  tr: 6,
  th: 6,
  p: 7,
  ph: 7,
  q: 7,
  qu: 7,
  v: 7,
  x: 7,
};

export const TONE_WEEK_MAP: Record<string, number> = {
  ngang: 2,
  huyền: 2,
  sắc: 2,
  hỏi: 3,
  nặng: 3,
  ngã: 3,
};

export const RHYME_WEEK_MAP: Record<string, number> = {
  // Tuần 2
  a: 2, e: 2, ê: 2,
  // Tuần 3
  o: 3, ô: 3, ơ: 3,
  // Tuần 4
  i: 4, u: 4, ư: 4,
  // Tuần 6
  ia: 6, ua: 6, ưa: 6,
  // Tuần 7
  y: 7,
  // Tuần 8
  an: 8, ăn: 8, ân: 8, on: 8, ôn: 8, ơn: 8, en: 8, ên: 8, in: 8, un: 8, am: 8, ăm: 8, âm: 8,
  // Tuần 9
  om: 9, ôm: 9, ơm: 9, em: 9, êm: 9, im: 9, um: 9, ai: 9, ay: 9, ây: 9, oi: 9, ôi: 9, ơi: 9,
  // Tuần 10
  ui: 10, ưi: 10, ao: 10, eo: 10, au: 10, âu: 10, êu: 10, iu: 10, ưu: 10,
  // Tuần 11
  ac: 11, ăc: 11, âc: 11, oc: 11, ôc: 11, uc: 11, ưc: 11, at: 11, ăt: 11, ât: 11, ot: 11, ôt: 11, ơt: 11,
  // Tuần 12
  et: 12, êt: 12, it: 12, ut: 12, ưt: 12, ap: 12, ăp: 12, âp: 12, op: 12, ôp: 12, ơp: 12,
  // Tuần 13
  ep: 13, êp: 13, ip: 13, up: 13, anh: 13, ênh: 13, inh: 13, ach: 13, êch: 13, ich: 13, ang: 13, ăng: 13, âng: 13,
  // Tuần 14
  ong: 14, ông: 14, ung: 14, ưng: 14, iêc: 14, iên: 14, iêp: 14, iêng: 14, iêm: 14, iêt: 14, iêu: 14, yêu: 14,
  // Tuần 15
  uôi: 15, uôm: 15, uôc: 15, uôt: 15, uôn: 15, uông: 15, ươi: 15, ươu: 15,
  // Tuần 16
  ươc: 16, ươt: 16, ươm: 16, ươp: 16, ươn: 16, ương: 16, oa: 16, oe: 16,
  // Tuần 17
  oan: 17, oăn: 17, oat: 17, oăt: 17, oai: 17, uê: 17, uy: 17, uân: 17, uât: 17, uyên: 17, uyêt: 17,
};

// Bản đồ tách thanh điệu từ nguyên âm có dấu tiếng Việt
const VOWEL_TONE_DECOMPOSE: Record<string, { base: string; tone: string }> = {
  à: { base: 'a', tone: 'huyền' }, á: { base: 'a', tone: 'sắc' }, ả: { base: 'a', tone: 'hỏi' }, ã: { base: 'a', tone: 'ngã' }, ạ: { base: 'a', tone: 'nặng' },
  ằ: { base: 'ă', tone: 'huyền' }, ắ: { base: 'ă', tone: 'sắc' }, ẳ: { base: 'ă', tone: 'hỏi' }, ẵ: { base: 'ă', tone: 'ngã' }, ặ: { base: 'ă', tone: 'nặng' },
  ầ: { base: 'â', tone: 'huyền' }, ấ: { base: 'â', tone: 'sắc' }, ẩ: { base: 'â', tone: 'hỏi' }, ẫ: { base: 'â', tone: 'ngã' }, ậ: { base: 'â', tone: 'nặng' },
  è: { base: 'e', tone: 'huyền' }, é: { base: 'e', tone: 'sắc' }, ẻ: { base: 'e', tone: 'hỏi' }, ẽ: { base: 'e', tone: 'ngã' }, ẹ: { base: 'e', tone: 'nặng' },
  ề: { base: 'ê', tone: 'huyền' }, ế: { base: 'ê', tone: 'sắc' }, ể: { base: 'ê', tone: 'hỏi' }, ễ: { base: 'ê', tone: 'ngã' }, ệ: { base: 'ê', tone: 'nặng' },
  ì: { base: 'i', tone: 'huyền' }, í: { base: 'i', tone: 'sắc' }, ỉ: { base: 'i', tone: 'hỏi' }, ĩ: { base: 'i', tone: 'ngã' }, ị: { base: 'i', tone: 'nặng' },
  ò: { base: 'o', tone: 'huyền' }, ó: { base: 'o', tone: 'sắc' }, ỏ: { base: 'o', tone: 'hỏi' }, õ: { base: 'o', tone: 'ngã' }, ọ: { base: 'o', tone: 'nặng' },
  ồ: { base: 'ô', tone: 'huyền' }, ố: { base: 'ô', tone: 'sắc' }, ổ: { base: 'ô', tone: 'hỏi' }, ỗ: { base: 'ô', tone: 'ngã' }, ộ: { base: 'ô', tone: 'nặng' },
  ờ: { base: 'ơ', tone: 'huyền' }, ớ: { base: 'ơ', tone: 'sắc' }, ở: { base: 'ơ', tone: 'hỏi' }, ỡ: { base: 'ơ', tone: 'ngã' }, ợ: { base: 'ơ', tone: 'nặng' },
  ù: { base: 'u', tone: 'huyền' }, ú: { base: 'u', tone: 'sắc' }, ủ: { base: 'u', tone: 'hỏi' }, ũ: { base: 'u', tone: 'ngã' }, ụ: { base: 'u', tone: 'nặng' },
  ừ: { base: 'ư', tone: 'huyền' }, ứ: { base: 'ư', tone: 'sắc' }, ử: { base: 'ư', tone: 'hỏi' }, ữ: { base: 'ư', tone: 'ngã' }, ự: { base: 'ư', tone: 'nặng' },
  ỳ: { base: 'y', tone: 'huyền' }, ý: { base: 'y', tone: 'sắc' }, ỷ: { base: 'y', tone: 'hỏi' }, ỹ: { base: 'y', tone: 'ngã' }, ỵ: { base: 'y', tone: 'nặng' },
};

const ORDERED_ONSETS = [
  'ngh',
  'ch', 'gh', 'gi', 'kh', 'ng', 'nh', 'ph', 'qu', 'th', 'tr',
  'b', 'c', 'd', 'đ', 'g', 'h', 'k', 'l', 'm', 'n', 'p', 'r', 's', 't', 'v', 'x',
];

export interface SyllableWeekAudit {
  token: string;
  week: number; // 2..17 trong HK I; 19 nếu thuộc vần chưa học trong HK I hoặc không xác định
  onset: string;
  rhyme: string;
  tone: string;
  validHk1: boolean;
}

/**
 * Xác định tuần tối thiểu theo phân phối chương trình PDF để học sinh lớp 1 có thể đọc/viết một tiếng (hoặc âm/vần đơn lẻ).
 */
export function getSyllableRequiredWeek(rawToken: string): SyllableWeekAudit {
  const cleaned = rawToken
    .normalize('NFC')
    .toLocaleLowerCase('vi-VN')
    .replace(/^[^a-zàáảãạăằắẳẵặâầấẩẫậđèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵ]+|[^a-zàáảãạăằắẳẵặâầấẩẫậđèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵ]+$/g, '');

  if (!cleaned) {
    return { token: rawToken, week: 2, onset: '', rhyme: '', tone: 'ngang', validHk1: true };
  }

  // Trường hợp là âm đầu đơn lẻ (ví dụ trong trò chữ cái / chính tả: "b", "ch", "ngh", "qu")
  if (cleaned in ONSET_WEEK_MAP && !(cleaned in RHYME_WEEK_MAP)) {
    return {
      token: cleaned,
      week: ONSET_WEEK_MAP[cleaned],
      onset: cleaned,
      rhyme: '',
      tone: 'ngang',
      validHk1: true,
    };
  }

  // Trường hợp là chữ cái đơn ă, â đứng riêng (nhận diện bảng chữ cái)
  if (cleaned === 'ă' || cleaned === 'â') {
    return { token: cleaned, week: 8, onset: '', rhyme: cleaned, tone: 'ngang', validHk1: true };
  }

  // Tách thanh điệu
  let toneless = '';
  let tone = 'ngang';
  for (const ch of cleaned) {
    const dec = VOWEL_TONE_DECOMPOSE[ch];
    if (dec) {
      toneless += dec.base;
      tone = dec.tone;
    } else {
      toneless += ch;
    }
  }

  // Trường hợp là vần thuần (không âm đầu)
  if (toneless in RHYME_WEEK_MAP) {
    const rw = RHYME_WEEK_MAP[toneless];
    const tw = TONE_WEEK_MAP[tone] ?? 2;
    const w = Math.max(rw, tw);
    return { token: cleaned, week: w, onset: '', rhyme: toneless, tone, validHk1: w <= 17 };
  }

  // Tách âm đầu và vần
  let onset = '';
  let rhyme = toneless;

  // Xử lý đặc biệt cho "gi": "gì/gỉ" -> gi + i; "giếng/giết/giền" -> g + iêng/iêt/iên; "gia/gió/giàn" -> gi + a/o/an
  if (toneless.startsWith('gi')) {
    const rest = toneless.slice(2);
    if (rest === '') {
      onset = 'gi';
      rhyme = 'i';
    } else if (rest.startsWith('ê')) {
      onset = 'g';
      rhyme = 'i' + rest; // iêng, iêt, iên, iêm...
    } else if (rest in RHYME_WEEK_MAP) {
      onset = 'gi';
      rhyme = rest;
    } else if (('i' + rest) in RHYME_WEEK_MAP) {
      onset = 'gi';
      rhyme = 'i' + rest; // gìn -> gi + in
    } else {
      onset = 'gi';
      rhyme = rest;
    }
  } else if (toneless.startsWith('qu')) {
    const rest = toneless.slice(2);
    onset = 'qu';
    // qu + yên/yêt -> vần uyên/uyêt (Tuần 17); qu + a/e/ê/o/ô/ơ/y/an/at/ai/ân/ât...
    if (rest === 'yên') rhyme = 'uyên';
    else if (rest === 'yêt') rhyme = 'uyêt';
    else if (rest === 'y') rhyme = 'uy';
    else if (rest === 'ê') rhyme = 'ê';
    else rhyme = rest;
  } else {
    for (const candidate of ORDERED_ONSETS) {
      if (toneless.startsWith(candidate)) {
        const rest = toneless.slice(candidate.length);
        if (rest.length > 0) {
          onset = candidate;
          rhyme = rest;
          break;
        }
      }
    }
  }

  const onsetWeek = ONSET_WEEK_MAP[onset];
  const rhymeWeek = RHYME_WEEK_MAP[rhyme];
  const toneWeek = TONE_WEEK_MAP[tone] ?? 2;

  if (onsetWeek === undefined || rhymeWeek === undefined) {
    return {
      token: cleaned,
      week: 19,
      onset,
      rhyme,
      tone,
      validHk1: false,
    };
  }

  const reqWeek = Math.max(onsetWeek, rhymeWeek, toneWeek);
  return {
    token: cleaned,
    week: reqWeek,
    onset,
    rhyme,
    tone,
    validHk1: reqWeek <= 17,
  };
}

/**
 * Kiểm tra toàn bộ các tiếng trong một cụm từ / câu đọc của học sinh.
 * Trả về tuần lớn nhất bắt buộc và danh sách các tiếng vượt tuần (nếu có).
 */
export function getTextMaxRequiredWeek(text: string): {
  maxWeek: number;
  audits: SyllableWeekAudit[];
} {
  if (!text) return { maxWeek: 2, audits: [] };
  const tokens = text
    .split(/[\s,.;:!?()[\]"'“”‘’/\\–—-]+/)
    .map((t) => t.trim())
    .filter((t) => /[a-zàáảãạăằắẳẵặâầấẩẫậđèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵ]/i.test(t));

  const audits = tokens.map((t) => getSyllableRequiredWeek(t));
  const maxWeek = audits.reduce((m, a) => Math.max(m, a.week), 2);
  return { maxWeek, audits };
}

export function isTextLegalForWeek(text: string, allowedWeek: number): boolean {
  if (allowedWeek >= 18) {
    const { audits } = getTextMaxRequiredWeek(text);
    return audits.every((a) => a.validHk1);
  }
  const { maxWeek, audits } = getTextMaxRequiredWeek(text);
  return audits.every((a) => a.validHk1) && maxWeek <= allowedWeek;
}
