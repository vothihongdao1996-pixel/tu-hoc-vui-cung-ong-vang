/**
 * Ngân hàng chuẩn hóa ≥ 30 câu hỏi / trò chơi cho 10 trò chơi Tiếng Việt lớp 1 (tv-1 → tv-10)
 * Bám sát Chương trình GDPT 2018 – Bộ sách Kết nối tri thức với cuộc sống.
 * Giữ nguyên 100% câu hỏi gốc hiện có và mở rộng lên 30 câu/trò chơi.
 */

import {
  CHU_CAI_QUESTIONS,
  ChuCaiQuestion,
  GHEP_VAN_QUESTIONS,
  GhepVanQuestion,
  GHEP_TU_QUESTIONS,
  GhepTuQuestion,
} from './questions';
import {
  AUDIO_LETTER_QUESTIONS,
  AudioLetterQuestion,
  MATCH_LETTER_IMAGE_QUESTIONS,
  MatchLetterImageQuestion,
  FIND_RHYME_QUESTIONS,
  FindRhymeQuestion,
  TV_RHYME_CHOICE_QUESTIONS,
  TV_TONE_QUESTIONS,
  TV_SPELLING_MACHINE_QUESTIONS,
  SPELLING_QUESTIONS,
  SpellingQuestion,
} from './questionsAll';

// ==================== TV-1: TÌM CHỮ CÁI BÍ MẬT (30 câu) ====================
const CHU_CAI_EXTRA_SPECS: Array<[string, string, string, string[], string]> = [
  ['ă', 'Ă', 'á', ['a', 'ă', 'â', 'o'], 'Chữ ă giống chữ a nhưng có dấu trăng khuyết nhỏ trên đầu!'],
  ['â', 'Â', 'ớ', ['a', 'ă', 'â', 'e'], 'Chữ â có chiếc mũ nhọn xinh xắn đội trên đầu!'],
  ['x', 'X', 'xờ', ['x', 's', 'v', 'k'], 'Chữ x gồm hai nét cong lưng chạm nhau ở giữa!'],
  ['d', 'D', 'dờ', ['b', 'd', 'đ', 'p'], 'Chữ d không có gạch ngang trên đầu như chữ đ!'],
  ['y', 'Y', 'i dài', ['y', 'i', 'v', 'g'], 'Chữ y có nét móc ngược và nét khuyết dưới dài!'],
  ['e', 'E', 'e', ['e', 'ê', 'c', 'o'], 'Chữ e tròn nhỏ không đội mũ!'],
  ['ch', 'CH', 'chờ', ['ch', 'tr', 'nh', 'kh'], 'Âm ghép ch gồm chữ c đứng trước chữ h!'],
  ['g', 'G', 'gờ', ['g', 'q', 'p', 'y'], 'Chữ g có nét tròn và nét khuyết kéo xuống dưới!'],
  ['h', 'H', 'hờ', ['h', 'k', 'n', 'b'], 'Chữ h có nét khuyết trên cao và nét móc hai đầu!'],
  ['i', 'I', 'i', ['i', 'l', 't', 'u'], 'Chữ i ngắn có một dấu chấm tròn nhỏ ở phía trên!'],
  ['k', 'K', 'ca', ['k', 'h', 'l', 't'], 'Chữ k có nét khuyết trên cao và nét thắt nhỏ ở giữa!'],
  ['l', 'L', 'lờ', ['l', 'i', 't', 'b'], 'Chữ l có một nét khuyết cao thẳng đứng!'],
  ['n', 'N', 'nờ', ['n', 'm', 'u', 'h'], 'Chữ n có hai nét móc xuôi, ít hơn chữ m một nét!'],
  ['o', 'O', 'o', ['o', 'ô', 'ơ', 'a'], 'O tròn như quả trứng gà, không có mũ hay râu!'],
  ['ô', 'Ô', 'ô', ['o', 'ô', 'ơ', 'â'], 'Ô thì đội chiếc mũ nhọn xinh xắn trên đầu!'],
  ['ơ', 'Ơ', 'ơ', ['o', 'ô', 'ơ', 'ư'], 'Ơ thì thêm một chiếc râu nhỏ bên phải!'],
  ['p', 'P', 'pờ', ['p', 'q', 'b', 'd'], 'Chữ p có nét thẳng kéo xuống dưới và nét bụng bên phải!'],
  ['q', 'Q', 'quờ', ['q', 'p', 'g', 'd'], 'Chữ q có vòng tròn bên trái và nét thẳng kéo xuống bên phải!'],
  ['r', 'R', 'rờ', ['r', 'n', 'v', 's'], 'Chữ r có nét thắt nhỏ ở đầu trên!'],
  ['s', 'S', 'sờ', ['s', 'x', 'c', 'r'], 'Chữ s uốn cong mềm mại như hình con rồng nhỏ!'],
  ['t', 'T', 'tờ', ['t', 'l', 'i', 'h'], 'Chữ t có nét thẳng và một nét gạch ngang nhỏ ở trên!'],
  ['u', 'U', 'u', ['u', 'ư', 'n', 'v'], 'Chữ u không có râu bên phải!'],
  ['ư', 'Ư', 'ư', ['u', 'ư', 'ơ', 'n'], 'Chữ ư giống chữ u và có thêm chiếc râu nhỏ bên phải!'],
  ['v', 'V', 'vờ', ['v', 'u', 'y', 'r'], 'Chữ v có hai nét xiên chụm nhọn ở phía dưới!'],
];

export const TV1_CHU_CAI_BANK30: ChuCaiQuestion[] = [
  ...CHU_CAI_QUESTIONS,
  ...CHU_CAI_EXTRA_SPECS.map(([low, up, pron, opts, hint], idx) => ({
    id: `cc-e${idx + 1}`,
    targetLetter: low,
    targetLetterUpper: up,
    audioPronunciation: pron,
    options: opts,
    prompt: 'Bé hãy nghe và chọn bông hoa mang chữ cái vừa nghe nhé!',
    hint,
  })),
];

// ==================== TV-2: NGHE ÂM – CHỌN CHỮ (30 câu) ====================
const AUDIO_LETTER_EXTRA: Array<[string, string, string[], string]> = [
  ['a', 'a', ['a', 'ă', 'â', 'o'], 'Âm "a" mở rộng miệng, viết bằng chữ a!'],
  ['á', 'ă', ['a', 'ă', 'â', 'e'], 'Chữ ă có dấu trăng khuyết trên đầu!'],
  ['ớ', 'â', ['a', 'ă', 'â', 'ô'], 'Chữ â đội chiếc mũ nhọn!'],
  ['cờ', 'c', ['c', 'k', 'g', 'o'], 'Âm "cờ" mở vòng cung sang phải là chữ c!'],
  ['dờ', 'd', ['d', 'đ', 'b', 'p'], 'Âm "dờ" là chữ d (không có gạch ngang)!'],
  ['đờ', 'đ', ['d', 'đ', 'b', 't'], 'Âm "đờ" là chữ đ có nét gạch ngang!'],
  ['e', 'e', ['e', 'ê', 'c', 'a'], 'Âm "e" là chữ e không đội mũ!'],
  ['ê', 'ê', ['e', 'ê', 'â', 'ô'], 'Âm "ê" là chữ ê đội mũ nhọn!'],
  ['gờ', 'g', ['g', 'q', 'p', 'c'], 'Âm "gờ" viết bằng chữ g!'],
  ['hờ', 'h', ['h', 'k', 'n', 'b'], 'Âm "hờ" viết bằng chữ h!'],
  ['i ngắn', 'i', ['i', 'y', 'l', 't'], 'Âm "i ngắn" có dấu chấm tròn nhỏ ở trên!'],
  ['ca', 'k', ['k', 'c', 'h', 'l'], 'Âm "ca" đứng trước e, ê, i viết bằng chữ k!'],
  ['lờ', 'l', ['l', 'n', 'i', 't'], 'Âm "lờ" viết bằng chữ l cao thẳng!'],
  ['mờ', 'm', ['m', 'n', 'u', 'h'], 'Âm "mờ" có 3 nét móc xuôi: chữ m!'],
  ['nờ', 'n', ['n', 'm', 'u', 'h'], 'Âm "nờ" có 2 nét móc xuôi: chữ n!'],
  ['o', 'o', ['o', 'ô', 'ơ', 'a'], 'O tròn như quả trứng gà!'],
  ['ô', 'ô', ['o', 'ô', 'ơ', 'â'], 'Ô thì đội mũ trên đầu!'],
  ['ơ', 'ơ', ['o', 'ô', 'ơ', 'ư'], 'Ơ thì thêm râu bên phải!'],
  ['pờ', 'p', ['p', 'q', 'b', 'd'], 'Âm "pờ" viết bằng chữ p!'],
  ['rờ', 'r', ['r', 'd', 'n', 'v'], 'Âm "rờ" viết bằng chữ r!'],
  ['sờ', 's', ['s', 'x', 'c', 'r'], 'Âm "sờ" viết bằng chữ s uốn cong!'],
  ['tờ', 't', ['t', 'l', 'd', 'đ'], 'Âm "tờ" viết bằng chữ t có gạch ngang!'],
  ['u', 'u', ['u', 'ư', 'n', 'v'], 'Âm "u" không có râu!'],
  ['ư', 'ư', ['u', 'ư', 'ơ', 'v'], 'Âm "ư" có thêm chiếc râu nhỏ!'],
  ['vờ', 'v', ['v', 'u', 'y', 'r'], 'Âm "vờ" viết bằng chữ v nhọn đáy!'],
  ['xờ', 'x', ['x', 's', 'k', 'c'], 'Âm "xờ" viết bằng chữ x hai nét chéo!'],
  ['i dài', 'y', ['y', 'i', 'v', 'g'], 'Âm "i dài" viết bằng chữ y!'],
];

export const TV2_AUDIO_LETTER_BANK30: AudioLetterQuestion[] = [
  ...AUDIO_LETTER_QUESTIONS,
  ...AUDIO_LETTER_EXTRA.map(([spk, ans, opts, hint], idx) => ({
    id: `al-e${idx + 1}`,
    soundToSpeak: spk,
    correctLetter: ans,
    options: opts,
    prompt: 'Bé hãy bấm loa nghe Ong Vàng đọc âm rồi chọn đúng con chữ nhé:',
    hint,
  })),
];

// ==================== TV-3: GHÉP CHỮ VỚI HÌNH ẢNH (30 câu HK I - từ 1 tiếng) ====================
const MATCH_LETTER_EXTRA: Array<[string, string, string, string[]]> = [
  ['🐝', 'Ong', 'o', ['o', 'ô', 'ơ', 'a']],
  ['🍎', 'Táo', 't', ['t', 'd', 'đ', 'l']],
  ['🦆', 'Vịt', 'v', ['v', 'b', 'm', 'n']],
  ['🐻', 'Gấu', 'g', ['g', 'c', 'k', 'q']],
  ['🐱', 'Mèo', 'm', ['m', 'n', 'b', 'v']],
  ['🐶', 'Chó', 'ch', ['ch', 'tr', 'c', 't']],
  ['🐰', 'Thỏ', 'th', ['th', 't', 'tr', 'ch']],
  ['🐢', 'Rùa', 'r', ['r', 'd', 'g', 'l']],
  ['🐸', 'Ếch', 'ê', ['ê', 'e', 'a', 'i']],
  ['🦋', 'Bướm', 'b', ['b', 'd', 'p', 'm']],
  ['🐘', 'Voi', 'v', ['v', 'b', 'd', 'r']],
  ['📖', 'Sách', 's', ['s', 'x', 'c', 't']],
  ['🐵', 'Khỉ', 'kh', ['kh', 'k', 'h', 'gh']],
  ['🐷', 'Lợn', 'l', ['l', 'n', 'm', 't']],
  ['🐴', 'Ngựa', 'ng', ['ng', 'ngh', 'g', 'n']],
  ['🍌', 'Chuối', 'ch', ['ch', 'tr', 'c', 's']],
  ['🍊', 'Cam', 'c', ['c', 'k', 'g', 'q']],
  ['🍐', 'Lê', 'l', ['l', 'n', 'r', 't']],
  ['🐐', 'Dê', 'd', ['d', 'đ', 'g', 'r']],
  ['💡', 'Đèn', 'đ', ['đ', 'd', 'b', 't']],
  ['👒', 'Nón', 'n', ['n', 'l', 'm', 't']],
  ['🌸', 'Hoa', 'h', ['h', 'k', 'l', 'n']],
  ['🪑', 'Ghế', 'gh', ['gh', 'g', 'k', 'h']],
  ['🚗', 'Xe', 'x', ['x', 's', 'c', 't']],
  ['🍇', 'Nho', 'nh', ['nh', 'n', 'm', 'ng']],
  ['✏️', 'Bút', 'b', ['b', 'p', 'd', 'đ']],
  ['📘', 'Vở', 'v', ['v', 'b', 'd', 'q']],
];

export const TV3_MATCH_LETTER_BANK30: MatchLetterImageQuestion[] = [
  ...MATCH_LETTER_IMAGE_QUESTIONS,
  ...MATCH_LETTER_EXTRA.map(([emoji, name, letter, opts], idx) => {
    const lowerWord = name.toLocaleLowerCase('vi-VN');
    return {
      id: `ml-e${idx + 1}`,
      imageEmoji: emoji,
      itemName: name,
      correctLetter: letter,
      options: opts,
      prompt: `Tiếng “${lowerWord}” bắt đầu bằng âm nào?`,
      hint: `Con hãy đọc chậm tiếng “${lowerWord}” và nghe kỹ âm đầu tiên phát ra nhé!`,
    };
  }),
];

// ==================== TV-4: BÉ VUI GHÉP TIẾNG (30 câu HK I) ====================
const TONE_SET_BASIC = [
  { name: 'ngang', symbol: '' },
  { name: 'sắc', symbol: '´' },
  { name: 'huyền', symbol: '`' },
  { name: 'hỏi', symbol: '?' },
];
const TONE_SET_FULL = [
  { name: 'ngang', symbol: '' },
  { name: 'sắc', symbol: '´' },
  { name: 'huyền', symbol: '`' },
  { name: 'nặng', symbol: '.' },
];
const TONE_SET_NGA = [
  { name: 'ngang', symbol: '' },
  { name: 'sắc', symbol: '´' },
  { name: 'hỏi', symbol: '?' },
  { name: 'ngã', symbol: '~' },
];

const GHEP_VAN_EXTRA_SPECS: Array<{
  init: string;
  rhyme: string;
  tone: string;
  toneSymbol: string;
  result: string;
  meaning: string;
  emoji: string;
  initOpts: string[];
  rhymeOpts: string[];
  tones: { name: string; symbol: string }[];
}> = [
  { init: 'gh', rhyme: 'ê', tone: 'sắc', toneSymbol: '´', result: 'ghế', meaning: 'chiếc ghế để ngồi', emoji: '🪑', initOpts: ['gh', 'g', 'k', 'h'], rhymeOpts: ['ê', 'e', 'ô', 'a'], tones: TONE_SET_BASIC },
  { init: 'c', rhyme: 'ô', tone: 'ngang', toneSymbol: '', result: 'cô', meaning: 'cô giáo dạy em', emoji: '👩‍🏫', initOpts: ['c', 'k', 'd', 'm'], rhymeOpts: ['ô', 'o', 'a', 'ơ'], tones: TONE_SET_BASIC },
  { init: 'b', rhyme: 'ô', tone: 'sắc', toneSymbol: '´', result: 'bố', meaning: 'người cha yêu quý', emoji: '👨', initOpts: ['b', 'c', 'm', 'l'], rhymeOpts: ['ô', 'o', 'a', 'e'], tones: TONE_SET_BASIC },
  { init: 'l', rhyme: 'a', tone: 'sắc', toneSymbol: '´', result: 'lá', meaning: 'chiếc lá xanh trên cây', emoji: '🍃', initOpts: ['l', 'n', 'b', 'c'], rhymeOpts: ['a', 'o', 'u', 'i'], tones: TONE_SET_BASIC },
  { init: 'k', rhyme: 'eo', tone: 'nặng', toneSymbol: '.', result: 'kẹo', meaning: 'viên kẹo ngọt thơm', emoji: '🍬', initOpts: ['k', 'c', 'g', 't'], rhymeOpts: ['eo', 'ao', 'e', 'o'], tones: TONE_SET_FULL },
  { init: 'n', rhyme: 'ơ', tone: 'ngang', toneSymbol: '', result: 'nơ', meaning: 'chiếc nơ xinh cài tóc', emoji: '🎀', initOpts: ['n', 'm', 'l', 'b'], rhymeOpts: ['ơ', 'o', 'ô', 'a'], tones: TONE_SET_BASIC },
  { init: 'c', rhyme: 'o', tone: 'hỏi', toneSymbol: '?', result: 'cỏ', meaning: 'thảm cỏ xanh mượt', emoji: '🌿', initOpts: ['c', 'k', 'd', 'g'], rhymeOpts: ['o', 'a', 'ô', 'ơ'], tones: TONE_SET_BASIC },
  { init: 'b', rhyme: 'o', tone: 'huyền', toneSymbol: '`', result: 'bò', meaning: 'chú bò sữa trên đồng', emoji: '🐄', initOpts: ['b', 'c', 'd', 'm'], rhymeOpts: ['o', 'a', 'ô', 'u'], tones: TONE_SET_BASIC },
  { init: 'v', rhyme: 'ơ', tone: 'hỏi', toneSymbol: '?', result: 'vở', meaning: 'quyển vở ô ly viết chữ', emoji: '📘', initOpts: ['v', 'b', 'd', 'm'], rhymeOpts: ['ơ', 'o', 'ô', 'a'], tones: TONE_SET_BASIC },
  { init: 'm', rhyme: 'u', tone: 'ngã', toneSymbol: '~', result: 'mũ', meaning: 'chiếc mũ đội che nắng', emoji: '👒', initOpts: ['m', 'n', 'b', 'c'], rhymeOpts: ['u', 'ư', 'o', 'a'], tones: TONE_SET_NGA },
  { init: 'th', rhyme: 'o', tone: 'hỏi', toneSymbol: '?', result: 'thỏ', meaning: 'chú thỏ trắng tai dài', emoji: '🐰', initOpts: ['th', 't', 'ch', 'nh'], rhymeOpts: ['o', 'a', 'ô', 'ơ'], tones: TONE_SET_BASIC },
  { init: 'ch', rhyme: 'o', tone: 'sắc', toneSymbol: '´', result: 'chó', meaning: 'chú chó nhỏ giữ nhà', emoji: '🐶', initOpts: ['ch', 'tr', 'th', 'c'], rhymeOpts: ['o', 'a', 'ô', 'u'], tones: TONE_SET_BASIC },
  { init: 'kh', rhyme: 'i', tone: 'hỏi', toneSymbol: '?', result: 'khỉ', meaning: 'chú khỉ leo cây nhanh', emoji: '🐵', initOpts: ['kh', 'k', 'h', 'ch'], rhymeOpts: ['i', 'a', 'e', 'u'], tones: TONE_SET_BASIC },
  { init: 'ng', rhyme: 'ưa', tone: 'nặng', toneSymbol: '.', result: 'ngựa', meaning: 'chú ngựa chạy rất nhanh', emoji: '🐴', initOpts: ['ng', 'ngh', 'g', 'nh'], rhymeOpts: ['ưa', 'ua', 'ia', 'a'], tones: TONE_SET_FULL },
  { init: 'r', rhyme: 'ua', tone: 'huyền', toneSymbol: '`', result: 'rùa', meaning: 'chú rùa nhỏ mang mai cứng', emoji: '🐢', initOpts: ['r', 'd', 'l', 'n'], rhymeOpts: ['ua', 'ưa', 'u', 'a'], tones: TONE_SET_BASIC },
  { init: 'm', rhyme: 'ưa', tone: 'ngang', toneSymbol: '', result: 'mưa', meaning: 'hạt mưa rơi mát lành', emoji: '🌧️', initOpts: ['m', 'n', 'b', 'c'], rhymeOpts: ['ưa', 'ua', 'ia', 'ơ'], tones: TONE_SET_BASIC },
  { init: 'c', rhyme: 'am', tone: 'ngang', toneSymbol: '', result: 'cam', meaning: 'quả cam mọng nước ngọt', emoji: '🍊', initOpts: ['c', 'k', 'm', 'n'], rhymeOpts: ['am', 'an', 'at', 'ap'], tones: TONE_SET_BASIC },
  { init: 'ngh', rhyme: 'e', tone: 'sắc', toneSymbol: '´', result: 'nghé', meaning: 'con nghé nhỏ đi theo trâu mẹ', emoji: '🐃', initOpts: ['ngh', 'ng', 'nh', 'gh'], rhymeOpts: ['e', 'ê', 'a', 'o'], tones: TONE_SET_BASIC },
  { init: 'b', rhyme: 'at', tone: 'sắc', toneSymbol: '´', result: 'bát', meaning: 'cái bát ăn cơm trắng', emoji: '🥣', initOpts: ['b', 'c', 'm', 't'], rhymeOpts: ['at', 'an', 'am', 'ac'], tones: TONE_SET_FULL },
  { init: 'm', rhyme: 'eo', tone: 'huyền', toneSymbol: '`', result: 'mèo', meaning: 'chú mèo con bắt chuột', emoji: '🐱', initOpts: ['m', 'n', 'b', 'c'], rhymeOpts: ['eo', 'ao', 'êu', 'em'], tones: TONE_SET_BASIC },
  { init: 't', rhyme: 'ao', tone: 'sắc', toneSymbol: '´', result: 'táo', meaning: 'quả táo đỏ thơm giòn', emoji: '🍎', initOpts: ['t', 'b', 'c', 'd'], rhymeOpts: ['ao', 'eo', 'an', 'am'], tones: TONE_SET_BASIC },
  { init: 'v', rhyme: 'it', tone: 'nặng', toneSymbol: '.', result: 'vịt', meaning: 'chú vịt vàng bơi dưới ao', emoji: '🦆', initOpts: ['v', 'b', 'm', 't'], rhymeOpts: ['it', 'in', 'im', 'ip'], tones: TONE_SET_FULL },
  { init: 'ch', rhyme: 'im', tone: 'ngang', toneSymbol: '', result: 'chim', meaning: 'chú chim hót líu lo', emoji: '🐦', initOpts: ['ch', 'tr', 'c', 'th'], rhymeOpts: ['im', 'in', 'it', 'em'], tones: TONE_SET_BASIC },
  { init: 's', rhyme: 'en', tone: 'ngang', toneSymbol: '', result: 'sen', meaning: 'hoa sen hồng trong đầm', emoji: '🪷', initOpts: ['s', 'x', 't', 'l'], rhymeOpts: ['en', 'em', 'et', 'an'], tones: TONE_SET_BASIC },
  { init: 'b', rhyme: 'ong', tone: 'sắc', toneSymbol: '´', result: 'bóng', meaning: 'quả bóng tròn lăn trên sân', emoji: '⚽', initOpts: ['b', 'c', 'm', 's'], rhymeOpts: ['ong', 'ông', 'ang', 'ung'], tones: TONE_SET_BASIC },
];

export const TV4_GHEP_VAN_BANK30: GhepVanQuestion[] = [
  ...GHEP_VAN_QUESTIONS,
  ...GHEP_VAN_EXTRA_SPECS.map((s, idx) => {
    const rotInit = (idx + 1) % s.initOpts.length;
    const rotRhyme = (idx + 2) % s.rhymeOpts.length;
    return {
      id: `gv-e${idx + 1}`,
      initialSound: s.init,
      rhyme: s.rhyme,
      tone: s.tone,
      toneSymbol: s.toneSymbol,
      resultWord: s.result,
      meaning: s.meaning,
      imageEmoji: s.emoji,
      prompt: `Em hãy ghép tiếng “${s.result}”.`,
      hint: `Con hãy đọc chậm tiếng “${s.result}” để chọn đúng âm đầu, vần và dấu thanh nhé!`,
      initialSoundOptions: [...s.initOpts.slice(rotInit), ...s.initOpts.slice(0, rotInit)],
      rhymeOptions: [...s.rhymeOpts.slice(rotRhyme), ...s.rhymeOpts.slice(0, rotRhyme)],
      toneOptions: s.tones,
    };
  }),
];

// ==================== TV-5: TÌM VẦN PHÙ HỢP (30 câu HK I) ====================
const FIND_RHYME_EXTRA: Array<[string, string, string, string, string[]]> = [
  ['cây đ...', 'Nhạc cụ có dây, khi gảy lên phát ra âm thanh rất vui tai.', '🎸', 'àn', ['àn', 'át', 'ám', 'áp']],
  ['cái b...', 'Đồ dùng quen thuộc trên mâm cơm, dùng để đựng cơm ăn hằng ngày.', '🥣', 'át', ['át', 'àn', 'ám', 'ác']],
  ['quả c...', 'Loại quả tròn, bên trong có nhiều múi mọng nước và vị ngọt thanh.', '🍊', 'am', ['am', 'an', 'at', 'ap']],
  ['quả t...', 'Loại quả vỏ đỏ tươi, ăn giòn và có vị ngọt thơm.', '🍎', 'áo', ['áo', 'éo', 'án', 'ám']],
  ['con m...', 'Con vật nhỏ nuôi trong nhà, kêu meo meo và thích bắt chuột.', '🐱', 'èo', ['èo', 'ào', 'èn', 'èm']],
  ['con ch...', 'Loài vật có đôi cánh, biết bay lượn và hót líu lo trên cành cây.', '🐦', 'im', ['im', 'in', 'it', 'ip']],
  ['con c...', 'Con vật có tám cẳng, hai càng kẹp và hay bò ngang.', '🦀', 'ua', ['ua', 'ưa', 'ia', 'au']],
  ['hoa s...', 'Loài hoa màu hồng tươi, thường mọc trên mặt nước dưới đầm.', '🪷', 'en', ['en', 'em', 'et', 'ep']],
  ['con b...', 'Loài côn trùng có đôi cánh sặc sỡ, hay bay rập rờn bên khóm hoa.', '🦋', 'ướm', ['ướm', 'ướn', 'ướt', 'ướp']],
  ['quả ch...', 'Loại quả mọc thành nải, chín có vỏ màu vàng và vị ngọt thơm.', '🍌', 'uối', ['uối', 'ưới', 'uốn', 'uốt']],
  ['con ...', 'Con vật da xanh, nhảy rất giỏi và hay kêu ộp ộp sau cơn mưa.', '🐸', 'ếch', ['ếch', 'ách', 'ích', 'ốc']],
  ['quyển s...', 'Đồ dùng học tập có nhiều trang giấy in chữ và tranh để em đọc bài.', '📖', 'ách', ['ách', 'ếch', 'ích', 'ắt']],
  ['mặt tr...', 'Quả cầu lửa rực rỡ trên cao, chiếu ánh nắng ấm áp vào ban ngày.', '☀️', 'ời', ['ời', 'ồi', 'ùi', 'ài']],
  ['ánh tr...', 'Ánh sáng dịu nhẹ tỏa xuống mặt đất vào buổi đêm có vầng sáng tròn.', '🌙', 'ăng', ['ăng', 'ang', 'âng', 'ong']],
  ['dòng s...', 'Dòng nước rộng lớn chảy dài qua làng quê rồi đổ ra biển.', '🌊', 'ông', ['ông', 'ong', 'ung', 'ăng']],
  ['đám m...', 'Những cụm trắng xốp trôi bồng bềnh trên bầu trời cao.', '☁️', 'ây', ['ây', 'ay', 'ai', 'oi']],
  ['hoa đ...', 'Loài hoa màu hồng phớt rất đẹp, thường nở rộ mỗi dịp Tết đến.', '🌸', 'ào', ['ào', 'èo', 'àn', 'àm']],
  ['ngôi s...', 'Chấm sáng nhỏ lấp lánh trên bầu trời đêm cùng vầng trăng.', '⭐', 'ao', ['ao', 'eo', 'au', 'âu']],
  ['bút ch...', 'Đồ dùng học tập có lõi than, em dùng để tập viết và vẽ tranh.', '✏️', 'ì', ['ì', 'à', 'ò', 'ù']],
  ['cái gh...', 'Đồ vật có bốn chân, em thường dùng để ngồi khi học bài.', '🪑', 'ế', ['ế', 'é', 'ố', 'ớ']],
  ['con k...', 'Loài côn trùng nhỏ xíu, sống thành đàn và rất chăm chỉ tha mồi.', '🐜', 'iến', ['iến', 'iết', 'iếm', 'iếng']],
  ['con g...', 'Con vật to lớn có bộ lông dày màu nâu và rất thích ăn mật ong.', '🐻', 'ấu', ['ấu', 'áu', 'ếu', 'íu']],
  ['đồng h...', 'Đồ vật có mặt số và kim quay giúp em xem giờ mỗi ngày.', '⏰', 'ồ', ['ồ', 'ò', 'ờ', 'ù']],
  ['xe đ...', 'Phương tiện quen thuộc có hai bánh tròn và bàn chân đẩy để chạy.', '🚲', 'ạp', ['ạp', 'ạt', 'ạn', 'ạm']],
  ['cái c...', 'Đồ dùng học sinh đeo trên vai để đựng sách vở khi đến lớp.', '🎒', 'ặp', ['ặp', 'ặt', 'ặn', 'ặm']],
  ['con r...', 'Con vật bước đi rất chậm, trên lưng có chiếc mai cứng bảo vệ.', '🐢', 'ùa', ['ùa', 'ừa', 'ìa', 'ùi']],
];

export const TV5_FIND_RHYME_BANK30: FindRhymeQuestion[] = [
  ...FIND_RHYME_QUESTIONS,
  ...FIND_RHYME_EXTRA.map(([inc, meaning, emoji, rhyme, opts], idx) => {
    const rot = (idx + 1) % opts.length;
    const rotated = [...opts.slice(rot), ...opts.slice(0, rot)];
    return {
      id: `fr-e${idx + 1}`,
      incompleteWord: inc,
      meaning,
      imageEmoji: emoji,
      correctRhyme: rhyme,
      options: rotated,
      prompt: `Quan sát tranh và chọn vần phù hợp điền vào chỗ chấm: “${inc}”`,
      hint: meaning,
    };
  }),
];

// ==================== TV-6: CHỌN TIẾNG CÓ VẦN ĐÃ HỌC (30 câu) ====================
const TV6_EXTRA: Array<[string, string, string[], string]> = [
  ['an', 'cái bàn', ['cái bàn', 'quả táo', 'con mèo', 'bông hoa'], 'Tiếng "bàn" có vần an!'],
  ['at', 'cái bát', ['cái bát', 'hoa hồng', 'con cá', 'quả lê'], 'Tiếng "bát" có vần at!'],
  ['am', 'quả cam', ['quả cam', 'con gà', 'cây tre', 'bút chì'], 'Tiếng "cam" có vần am!'],
  ['ap', 'xe đạp', ['xe đạp', 'ô tô', 'tàu hỏa', 'máy bay'], 'Tiếng "đạp" có vần ap!'],
  ['ao', 'ngôi sao', ['ngôi sao', 'mặt trăng', 'đám mây', 'cơn mưa'], 'Tiếng "sao" có vần ao!'],
  ['eo', 'con mèo', ['con mèo', 'con chó', 'con vịt', 'con thỏ'], 'Tiếng "mèo" có vần eo!'],
  ['em', 'que kem', ['que kem', 'bánh mì', 'hộp sữa', 'củ khoai'], 'Tiếng "kem" có vần em!'],
  ['en', 'hoa sen', ['hoa sen', 'hoa cúc', 'hoa mai', 'hoa đào'], 'Tiếng "sen" có vần en!'],
  ['im', 'con chim', ['con chim', 'con ong', 'con bướm', 'con cá'], 'Tiếng "chim" có vần im!'],
  ['it', 'con vịt', ['con vịt', 'con gà', 'con lợn', 'con bò'], 'Tiếng "vịt" có vần it!'],
  ['on', 'tròn xoe', ['tròn xoe', 'vuông vức', 'dài lắm', 'nhỏ xíu'], 'Tiếng "tròn" có vần on!'],
  ['ôt', 'cà rốt', ['cà rốt', 'củ cải', 'quả bí', 'rau xanh'], 'Tiếng "rốt" có vần ôt!'],
  ['ông', 'dòng sông', ['dòng sông', 'ngọn núi', 'bãi biển', 'cánh đồng'], 'Tiếng "sông" có vần ông!'],
  ['ăng', 'ánh trăng', ['ánh trăng', 'tia nắng', 'hạt mưa', 'cơn gió'], 'Tiếng "trăng" có vần ăng!'],
  ['anh', 'bánh chưng', ['bánh chưng', 'xôi gấc', 'mứt dừa', 'dưa hấu'], 'Tiếng "bánh" có vần anh!'],
  ['ach', 'quyển sách', ['quyển sách', 'cục tẩy', 'bút chì', 'thước kẻ'], 'Tiếng "sách" có vần ach!'],
  ['êch', 'con ếch', ['con ếch', 'con rùa', 'con cá', 'con tôm'], 'Tiếng "ếch" có vần êch!'],
  ['ua', 'con rùa', ['con rùa', 'con sóc', 'con nai', 'con gấu'], 'Tiếng "rùa" có vần ua!'],
  ['ưa', 'cơn mưa', ['cơn mưa', 'tia nắng', 'làn gió', 'đám mây'], 'Tiếng "mưa" có vần ưa!'],
  ['ia', 'cái thìa', ['cái thìa', 'cái bát', 'đôi đũa', 'cái cốc'], 'Tiếng "thìa" có vần ia!'],
  ['ai', 'hoa mai', ['hoa mai', 'hoa sen', 'hoa cúc', 'hoa hồng'], 'Tiếng "mai" có vần ai!'],
  ['ay', 'máy bay', ['máy bay', 'tàu thủy', 'xe đạp', 'xe lửa'], 'Tiếng "bay" có vần ay!'],
  ['ây', 'đám mây', ['đám mây', 'ngôi sao', 'cầu vồng', 'mặt trời'], 'Tiếng "mây" có vần ây!'],
  ['oi', 'con voi', ['con voi', 'con hổ', 'con báo', 'con hươu'], 'Tiếng "voi" có vần oi!'],
  ['ôi', 'nồi cơm', ['nồi cơm', 'cái chảo', 'cái rổ', 'cái mâm'], 'Tiếng "nồi" có vần ôi!'],
  ['ơi', 'bầu trời', ['bầu trời', 'mặt đất', 'đại dương', 'rừng xanh'], 'Tiếng "trời" có vần ơi!'],
  ['ui', 'ngọn núi', ['ngọn núi', 'dòng sông', 'cánh đồng', 'bờ hồ'], 'Tiếng "núi" có vần ui!'],
  ['ươi', 'quả bưởi', ['quả bưởi', 'quả na', 'quả ổi', 'quả mít'], 'Tiếng "bưởi" có vần ươi!'],
];

export const TV6_RHYME_CHOICE_BANK30 = [
  ...TV_RHYME_CHOICE_QUESTIONS,
  ...TV6_EXTRA.map(([rhyme, ans, opts, hint], idx) => {
    const rot = idx % opts.length;
    const rotated = [...opts.slice(rot), ...opts.slice(0, rot)];
    return {
      id: `rc-e${idx + 1}`,
      targetRhyme: rhyme,
      prompt: `Từ nào dưới đây có tiếng chứa vần "${rhyme}"?`,
      options: rotated,
      correctAnswer: ans,
      hint,
    };
  }),
];

// ==================== TV-7: DẤU THANH KỲ DIỆU (30 câu HK I) ====================
const TV7_EXTRA: Array<[string, string, string, string[], string]> = [
  ['la', 'phần màu xanh mọc trên cành cây', 'lá (dấu sắc)', ['lá (dấu sắc)', 'là (dấu huyền)', 'lả (dấu hỏi)', 'lạ (dấu nặng)'], 'Con hãy thử ghép từng dấu thanh vào tiếng “la” rồi đọc nhẩm nhé!'],
  ['co', 'cây nhỏ màu xanh mọc thấp trên sân', 'cỏ (dấu hỏi)', ['cỏ (dấu hỏi)', 'có (dấu sắc)', 'cò (dấu huyền)', 'cọ (dấu nặng)'], 'Con hãy thử ghép từng dấu thanh vào tiếng “co” rồi đọc nhẩm nhé!'],
  ['bo', 'con vật cho sữa, thích ăn cỏ', 'bò (dấu huyền)', ['bò (dấu huyền)', 'bó (dấu sắc)', 'bỏ (dấu hỏi)', 'bọ (dấu nặng)'], 'Con hãy thử ghép từng dấu thanh vào tiếng “bo” rồi đọc nhẩm nhé!'],
  ['ga', 'con vật gáy ò ó o vào buổi sáng', 'gà (dấu huyền)', ['gà (dấu huyền)', 'gá (dấu sắc)', 'gả (dấu hỏi)', 'gạ (dấu nặng)'], 'Con hãy thử ghép từng dấu thanh vào tiếng “ga” rồi đọc nhẩm nhé!'],
  ['me', 'người sinh ra và chăm sóc em', 'mẹ (dấu nặng)', ['mẹ (dấu nặng)', 'mé (dấu sắc)', 'mè (dấu huyền)', 'mẻ (dấu hỏi)'], 'Con hãy thử ghép từng dấu thanh vào tiếng “me” rồi đọc nhẩm nhé!'],
  ['bô', 'người cha yêu quý của em', 'bố (dấu sắc)', ['bố (dấu sắc)', 'bồ (dấu huyền)', 'bổ (dấu hỏi)', 'bộ (dấu nặng)'], 'Con hãy thử ghép từng dấu thanh vào tiếng “bô” rồi đọc nhẩm nhé!'],
  ['nha', 'nơi gia đình em cùng sinh sống', 'nhà (dấu huyền)', ['nhà (dấu huyền)', 'nhá (dấu sắc)', 'nhả (dấu hỏi)', 'nhã (dấu ngã)'], 'Con hãy thử ghép từng dấu thanh vào tiếng “nha” rồi đọc nhẩm nhé!'],
  ['vơ', 'quyển giấy ô ly bé dùng viết bài', 'vở (dấu hỏi)', ['vở (dấu hỏi)', 'vớ (dấu sắc)', 'vờ (dấu huyền)', 'vỡ (dấu ngã)'], 'Con hãy thử ghép từng dấu thanh vào tiếng “vơ” rồi đọc nhẩm nhé!'],
  ['mu', 'đồ vật đội trên đầu che nắng', 'mũ (dấu ngã)', ['mũ (dấu ngã)', 'mú (dấu sắc)', 'mù (dấu huyền)', 'mủ (dấu hỏi)'], 'Con hãy thử ghép từng dấu thanh vào tiếng “mu” rồi đọc nhẩm nhé!'],
  ['tho', 'con vật lông trắng, có đôi tai dài', 'thỏ (dấu hỏi)', ['thỏ (dấu hỏi)', 'thó (dấu sắc)', 'thò (dấu huyền)', 'thọ (dấu nặng)'], 'Con hãy thử ghép từng dấu thanh vào tiếng “tho” rồi đọc nhẩm nhé!'],
  ['cho', 'con vật trung thành trông giữ nhà', 'chó (dấu sắc)', ['chó (dấu sắc)', 'chò (dấu huyền)', 'chỏ (dấu hỏi)', 'chọ (dấu nặng)'], 'Con hãy thử ghép từng dấu thanh vào tiếng “cho” rồi đọc nhẩm nhé!'],
  ['khi', 'con vật leo trèo giỏi, thích ăn chuối', 'khỉ (dấu hỏi)', ['khỉ (dấu hỏi)', 'khí (dấu sắc)', 'khì (dấu huyền)', 'khị (dấu nặng)'], 'Con hãy thử ghép từng dấu thanh vào tiếng “khi” rồi đọc nhẩm nhé!'],
  ['rua', 'con vật có mai cứng, bò chậm rãi', 'rùa (dấu huyền)', ['rùa (dấu huyền)', 'rúa (dấu sắc)', 'rủa (dấu hỏi)', 'rụa (dấu nặng)'], 'Con hãy thử ghép từng dấu thanh vào tiếng “rua” rồi đọc nhẩm nhé!'],
  ['ban', 'đồ vật đặt sách vở khi em ngồi học', 'bàn (dấu huyền)', ['bàn (dấu huyền)', 'bán (dấu sắc)', 'bản (dấu hỏi)', 'bạn (dấu nặng)'], 'Con hãy thử ghép từng dấu thanh vào tiếng “ban” rồi đọc nhẩm nhé!'],
  ['ban', 'người cùng học, cùng chơi với em', 'bạn (dấu nặng)', ['bạn (dấu nặng)', 'bàn (dấu huyền)', 'bán (dấu sắc)', 'bản (dấu hỏi)'], 'Con hãy thử ghép từng dấu thanh vào tiếng “ban” rồi đọc nhẩm nhé!'],
  ['bat', 'đồ dùng đựng cơm trong bữa ăn hằng ngày', 'bát (dấu sắc)', ['bát (dấu sắc)', 'bạt (dấu nặng)', 'bàn (dấu huyền)', 'bản (dấu hỏi)'], 'Con hãy thử ghép từng dấu thanh vào tiếng “bat” rồi đọc nhẩm nhé!'],
  ['meo', 'con vật kêu meo meo, hay bắt chuột', 'mèo (dấu huyền)', ['mèo (dấu huyền)', 'méo (dấu sắc)', 'mẻo (dấu hỏi)', 'mẹo (dấu nặng)'], 'Con hãy thử ghép từng dấu thanh vào tiếng “meo” rồi đọc nhẩm nhé!'],
  ['tao', 'loại quả tròn màu đỏ, ăn giòn ngọt', 'táo (dấu sắc)', ['táo (dấu sắc)', 'tào (dấu huyền)', 'tảo (dấu hỏi)', 'tạo (dấu nặng)'], 'Con hãy thử ghép từng dấu thanh vào tiếng “tao” rồi đọc nhẩm nhé!'],
  ['vit', 'con vật kêu cạp cạp, bơi lội dưới ao', 'vịt (dấu nặng)', ['vịt (dấu nặng)', 'vít (dấu sắc)', 'vìn (dấu huyền)', 'vỉn (dấu hỏi)'], 'Con hãy thử ghép từng dấu thanh vào tiếng “vit” rồi đọc nhẩm nhé!'],
  ['sưa', 'thức uống màu trắng giúp bé cao lớn', 'sữa (dấu ngã)', ['sữa (dấu ngã)', 'sửa (dấu hỏi)', 'sứa (dấu sắc)', 'sừa (dấu huyền)'], 'Con hãy thử ghép từng dấu thanh vào tiếng “sưa” rồi đọc nhẩm nhé!'],
  ['co', 'loài chim lông trắng, chân cao trên đồng', 'cò (dấu huyền)', ['cò (dấu huyền)', 'có (dấu sắc)', 'cỏ (dấu hỏi)', 'cọ (dấu nặng)'], 'Con hãy thử ghép từng dấu thanh vào tiếng “co” rồi đọc nhẩm nhé!'],
  ['ghê', 'đồ vật dùng để ngồi khi học bài', 'ghế (dấu sắc)', ['ghế (dấu sắc)', 'ghề (dấu huyền)', 'ghể (dấu hỏi)', 'ghệ (dấu nặng)'], 'Con hãy thử ghép từng dấu thanh vào tiếng “ghê” rồi đọc nhẩm nhé!'],
  ['but', 'đồ dùng học sinh cầm để viết chữ', 'bút (dấu sắc)', ['bút (dấu sắc)', 'bụt (dấu nặng)', 'bùn (dấu huyền)', 'bủn (dấu hỏi)'], 'Con hãy thử ghép từng dấu thanh vào tiếng “but” rồi đọc nhẩm nhé!'],
  ['ngưa', 'con vật có bờm, chạy rất nhanh', 'ngựa (dấu nặng)', ['ngựa (dấu nặng)', 'ngứa (dấu sắc)', 'ngừa (dấu huyền)', 'ngửa (dấu hỏi)'], 'Con hãy thử ghép từng dấu thanh vào tiếng “ngưa” rồi đọc nhẩm nhé!'],
  ['năng', 'ánh sáng ấm áp của mặt trời buổi sáng', 'nắng (dấu sắc)', ['nắng (dấu sắc)', 'nằng (dấu huyền)', 'nẳng (dấu hỏi)', 'nặng (dấu nặng)'], 'Con hãy thử ghép từng dấu thanh vào tiếng “năng” rồi đọc nhẩm nhé!'],
  ['hô', 'con vật có vằn vện sống trong rừng', 'hổ (dấu hỏi)', ['hổ (dấu hỏi)', 'hố (dấu sắc)', 'hồ (dấu huyền)', 'hộ (dấu nặng)'], 'Con hãy thử ghép từng dấu thanh vào tiếng “hô” rồi đọc nhẩm nhé!'],
  ['đua', 'đôi que tre dùng gắp thức ăn khi ăn cơm', 'đũa (dấu ngã)', ['đũa (dấu ngã)', 'đúa (dấu sắc)', 'đùa (dấu huyền)', 'đủa (dấu hỏi)'], 'Con hãy thử ghép từng dấu thanh vào tiếng “đua” rồi đọc nhẩm nhé!'],
  ['cưa', 'lối mở ra vào đón ánh sáng và gió mát', 'cửa (dấu hỏi)', ['cửa (dấu hỏi)', 'cứa (dấu sắc)', 'cừa (dấu huyền)', 'cựa (dấu nặng)'], 'Con hãy thử ghép từng dấu thanh vào tiếng “cưa” rồi đọc nhẩm nhé!'],
];

export const TV7_TONE_BANK30 = [
  ...TV_TONE_QUESTIONS,
  ...TV7_EXTRA.map(([base, meaning, ans, opts, hint], idx) => {
    const rot = idx % opts.length;
    const rotated = [...opts.slice(rot), ...opts.slice(0, rot)];
    const capitalizedMeaning = meaning.charAt(0).toLocaleUpperCase('vi-VN') + meaning.slice(1);
    return {
      id: `tone-e${idx + 1}`,
      baseWord: base,
      targetMeaning: capitalizedMeaning,
      options: rotated,
      correctAnswer: ans,
      prompt: `Thêm dấu thanh vào tiếng “${base}” để được tiếng chỉ ${meaning}.`,
      hint,
    };
  }),
];

// ==================== TV-8: BÉ VUI GHÉP TIẾNG (30 câu HK I) ====================
const TV8_EXTRA: Array<[string, string, string, string, string[], string?]> = [
  ['c', 'a', 'sắc', 'cá', ['cá', 'cà', 'cả', 'cạ'], '🐟'],
  ['b', 'a', 'huyền', 'bà', ['bà', 'bá', 'bả', 'bạ'], '👵'],
  ['m', 'e', 'nặng', 'mẹ', ['mẹ', 'mé', 'mè', 'mẻ'], '👩'],
  ['l', 'a', 'sắc', 'lá', ['lá', 'là', 'lả', 'lạ'], '🍃'],
  ['nh', 'a', 'huyền', 'nhà', ['nhà', 'nhá', 'nhả', 'nhã'], '🏠'],
  ['c', 'o', 'hỏi', 'cỏ', ['cỏ', 'có', 'cò', 'cọ'], '🌿'],
  ['b', 'o', 'huyền', 'bò', ['bò', 'bó', 'bỏ', 'bọ'], '🐄'],
  ['th', 'o', 'hỏi', 'thỏ', ['thỏ', 'thó', 'thò', 'thọ'], '🐰'],
  ['ch', 'o', 'sắc', 'chó', ['chó', 'chò', 'chỏ', 'chọ'], '🐶'],
  ['v', 'ơ', 'hỏi', 'vở', ['vở', 'vớ', 'vờ', 'vỡ'], '📘'],
  ['m', 'u', 'ngã', 'mũ', ['mũ', 'mú', 'mù', 'mủ'], '👒'],
  ['kh', 'i', 'hỏi', 'khỉ', ['khỉ', 'khí', 'khì', 'khị'], '🐵'],
  ['r', 'ua', 'huyền', 'rùa', ['rùa', 'rúa', 'rủa', 'rụa'], '🐢'],
  ['ng', 'ưa', 'nặng', 'ngựa', ['ngựa', 'ngứa', 'ngừa', 'ngửa'], '🐴'],
  ['s', 'ưa', 'ngã', 'sữa', ['sữa', 'sửa', 'sứa', 'sừa'], '🥛'],
  ['b', 'an', 'huyền', 'bàn', ['bàn', 'bán', 'bản', 'bạn']],
  ['b', 'an', 'nặng', 'bạn', ['bạn', 'bàn', 'bán', 'bản'], '🤝'],
  ['b', 'at', 'sắc', 'bát', ['bát', 'bạt', 'bàn', 'bạn'], '🥣'],
  ['c', 'am', 'không dấu', 'cam', ['cam', 'cám', 'càm', 'cảm'], '🍊'],
  ['t', 'ao', 'sắc', 'táo', ['táo', 'tào', 'tảo', 'tạo'], '🍎'],
  ['m', 'eo', 'huyền', 'mèo', ['mèo', 'méo', 'mẻo', 'mẹo'], '🐱'],
  ['ch', 'im', 'không dấu', 'chim', ['chim', 'chím', 'chìm', 'chỉm'], '🐦'],
  ['v', 'it', 'nặng', 'vịt', ['vịt', 'vít', 'vìn', 'vỉn'], '🦆'],
  ['s', 'en', 'không dấu', 'sen', ['sen', 'sén', 'sèn', 'sẻn'], '🪷'],
  ['s', 'ông', 'không dấu', 'sông', ['sông', 'sống', 'sồng', 'sổng'], '🌊'],
  ['n', 'ăng', 'sắc', 'nắng', ['nắng', 'nằng', 'nẳng', 'nặng'], '☀️'],
  ['s', 'ach', 'sắc', 'sách', ['sách', 'sạch', 'sát', 'sác'], '📖'],
  ['tr', 'ăng', 'không dấu', 'trăng', ['trăng', 'trắng', 'trằng', 'trẳng'], '🌙'],
];

export const TV8_SPELLING_MACHINE_BANK30 = [
  ...TV_SPELLING_MACHINE_QUESTIONS,
  ...TV8_EXTRA.map(([first, rhyme, tone, res, opts, imageEmoji], idx) => {
    const rot = (idx + 1) % opts.length;
    const rotated = [...opts.slice(rot), ...opts.slice(0, rot)];
    const isNoTone = tone === 'không dấu' || tone === 'ngang';
    const hintText = isNoTone
      ? `Con hãy ghép âm đầu “${first}” với vần “${rhyme}”, không thêm dấu thanh để tìm tiếng đúng nhé!`
      : `Con hãy ghép âm đầu “${first}” với vần “${rhyme}”, rồi thêm dấu ${tone} để tìm tiếng đúng nhé!`;
    return {
      id: `sm-e${idx + 1}`,
      firstSound: first,
      rhyme,
      tone,
      result: res,
      options: rotated,
      prompt: 'Bé hãy ghép các âm và dấu thanh để tạo thành tiếng đúng nhé!',
      hint: hintText,
      imageEmoji,
    };
  }),
];

// ==================== TV-9: BẮT LỖI CHÍNH TẢ (30 câu) ====================
const RULE_CK = 'Viết c trước a, ă, â, o, ô, ơ, u, ư. Viết k trước e, ê, i.';
const RULE_CK_Y = 'Viết c trước a, ă, â, o, ô, ơ, u, ư. Viết k trước e, ê, i, y.';
const RULE_GGH = 'Viết g trước a, ă, â, o, ô, ơ, u, ư. Viết gh trước e, ê, i.';
const RULE_NGNGH = 'Viết ng trước a, ă, â, o, ô, ơ, u, ư. Viết ngh trước e, ê, i.';
const RULE_BP = 'Trong tiếng Việt, âm đầu thường viết bằng chữ b; chữ p hiếm khi đứng một mình ở đầu tiếng. Con hãy đọc chậm từng tiếng để phân biệt âm đầu b và p.';
const RULE_CHTR = 'Phân biệt âm đầu ch và tr: phát âm tr cần uốn lưỡi, còn ch đọc thẳng lưỡi. Con hãy đọc chậm và nhớ cách viết đúng của từ.';
const RULE_SX = 'Phân biệt âm đầu s và x: âm s đọc uốn lưỡi, còn âm x đọc nhẹ thẳng lưỡi. Con hãy đọc chậm và nhớ cách viết đúng của từ.';

const SPELLING_EXTRA: Array<[string, string, string[], string]> = [
  ['cái kéo -> cái céo', 'cái kéo', ['cái kéo', 'cái céo', 'cái quéo', 'cái ghéo'], RULE_CK],
  ['cây kẽ -> cây cẽ', 'cây kẻ', ['cây kẻ', 'cây cẻ', 'cây gẻ', 'cây qẻ'], RULE_CK],
  ['quả cam -> quả kam', 'quả cam', ['quả cam', 'quả kam', 'quả gam', 'quả qam'], RULE_CK],
  ['con kiến -> con ciến', 'con kiến', ['con kiến', 'con ciến', 'con ghiến', 'con giến'], RULE_CK],
  ['cái ghế -> cái gế', 'cái ghế', ['cái ghế', 'cái gế', 'cái kế', 'cái ngế'], RULE_GGH],
  ['ghi chép -> gi chép', 'ghi chép', ['ghi chép', 'gi chép', 'ki chép', 'ngi chép'], RULE_GGH],
  ['con gà -> con ghà', 'con gà', ['con gà', 'con ghà', 'con cà', 'con kà'], RULE_GGH],
  ['gỗ quý -> ghỗ quý', 'gỗ quý', ['gỗ quý', 'ghỗ quý', 'cỗ quý', 'ngỗ quý'], RULE_GGH],
  ['nghe nhạc -> nge nhạc', 'nghe nhạc', ['nghe nhạc', 'nge nhạc', 'ghe nhạc', 'ke nhạc'], RULE_NGNGH],
  ['nghỉ hè -> ngỉ hè', 'nghỉ hè', ['nghỉ hè', 'ngỉ hè', 'ghỉ hè', 'kỉ hè'], RULE_NGNGH],
  ['củ nghệ -> củ ngệ', 'củ nghệ', ['củ nghệ', 'củ ngệ', 'củ gệ', 'củ kệ'], RULE_NGNGH],
  ['con ngựa -> con nghựa', 'con ngựa', ['con ngựa', 'con nghựa', 'con gựa', 'con cựa'], RULE_NGNGH],
  ['ngôi sao -> nghôi sao', 'ngôi sao', ['ngôi sao', 'nghôi sao', 'gôi sao', 'côi sao'], RULE_NGNGH],
  ['con cá -> con ká', 'con cá', ['con cá', 'con ká', 'con gá', 'con qá'], RULE_CK],
  ['cô giáo -> kô giáo', 'cô giáo', ['cô giáo', 'kô giáo', 'gô giáo', 'qô giáo'], RULE_CK],
  ['kể chuyện -> cể chuyện', 'kể chuyện', ['kể chuyện', 'cể chuyện', 'gể chuyện', 'qể chuyện'], RULE_CK],
  ['kỳ diệu -> cỳ diệu', 'kỳ diệu', ['kỳ diệu', 'cỳ diệu', 'gỳ diệu', 'qỳ diệu'], RULE_CK_Y],
  ['ghé thăm -> gé thăm', 'ghé thăm', ['ghé thăm', 'gé thăm', 'ké thăm', 'cé thăm'], RULE_GGH],
  ['con ghẹ -> con gẹ', 'con ghẹ', ['con ghẹ', 'con gẹ', 'con kẹ', 'con cẹ'], RULE_GGH],
  ['nghề nghiệp -> ngề nghiệp', 'nghề nghiệp', ['nghề nghiệp', 'ngề nghiệp', 'gề nghiệp', 'kề nghiệp'], RULE_NGNGH],
  ['người bạn -> nghười bạn', 'người bạn', ['người bạn', 'nghười bạn', 'gười bạn', 'kười bạn'], RULE_NGNGH],
  ['búp bê -> búp pê', 'búp bê', ['búp bê', 'búp pê', 'búp dê', 'búp đê'], RULE_BP],
  ['con trâu -> con châu', 'con trâu', ['con trâu', 'con châu', 'con sâu', 'con xâu'], RULE_CHTR],
  ['ngôi trường -> ngôi chường', 'ngôi trường', ['ngôi trường', 'ngôi chường', 'ngôi sường', 'ngôi xường'], RULE_CHTR],
  ['mặt trời -> mặt chời', 'mặt trời', ['mặt trời', 'mặt chời', 'mặt sời', 'mặt xời'], RULE_CHTR],
  ['quyển sách -> quyển xách', 'quyển sách', ['quyển sách', 'quyển xách', 'quyển chách', 'quyển trách'], RULE_SX],
  ['dòng sông -> dòng xông', 'dòng sông', ['dòng sông', 'dòng xông', 'dòng chông', 'dòng trông'], RULE_SX],
];

export const TV9_SPELLING_BANK30: SpellingQuestion[] = [
  ...SPELLING_QUESTIONS,
  ...SPELLING_EXTRA.map(([wrong, correct, opts, rule], idx) => {
    const wrongPart = wrong.includes('->') ? wrong.split('->')[1].trim() : wrong;
    const rot = idx % opts.length;
    const rotated = [...opts.slice(rot), ...opts.slice(0, rot)];
    return {
      id: `sp-e${idx + 1}`,
      wrongWord: wrongPart,
      correctWord: correct,
      options: rotated,
      prompt: `Từ "${wrongPart}" bị viết sai chính tả. Bé hãy chọn cách viết ĐÚNG nhé:`,
      hint: rule,
      ruleExplanation: rule,
    };
  }),
];

// ==================== TV-10: GHÉP TIẾNG THÀNH TỪ (30 câu) ====================
const GHEP_TU_EXTRA: Array<[string, string, string, string[]]> = [
  ['🐝', 'Chú ong chăm chỉ làm mật', 'ong vàng', ['vàng', 'ong']],
  ['🌈', 'Bảy sắc màu sau cơn mưa', 'cầu vồng', ['vồng', 'cầu']],
  ['🎒', 'Đồ vật bé đeo đi học', 'cặp sách', ['sách', 'cặp']],
  ['✏️', 'Đồ dùng để viết vẽ', 'bút chì', ['chì', 'bút']],
  ['📏', 'Đồ dùng để kẻ thẳng', 'thước kẻ', ['kẻ', 'thước']],
  ['☀️', 'Chiếu sáng rực rỡ ban ngày', 'mặt trời', ['trời', 'mặt']],
  ['🌙', 'Tỏa sáng dịu dàng ban đêm', 'mặt trăng', ['trăng', 'mặt']],
  ['⭐', 'Lấp lánh trên bầu trời đêm', 'ngôi sao', ['sao', 'ngôi']],
  ['☁️', 'Trôi bồng bềnh trên trời cao', 'đám mây', ['mây', 'đám']],
  ['🌊', 'Dòng nước rộng chảy hiền hòa', 'dòng sông', ['sông', 'dòng']],
  ['🏫', 'Nơi bé đến học mỗi ngày', 'trường học', ['học', 'trường']],
  ['👩‍🏫', 'Người dạy bé học chữ', 'cô giáo', ['giáo', 'cô']],
  ['👫', 'Các bạn cùng học cùng chơi', 'bạn bè', ['bè', 'bạn']],
  ['🍎', 'Quả đỏ giòn ngọt', 'táo đỏ', ['đỏ', 'táo']],
  ['🍓', 'Quả chín đỏ mọng có hạt nhỏ', 'dâu tây', ['tây', 'dâu']],
  ['🍉', 'Quả vỏ xanh ruột đỏ mát lành', 'dưa hấu', ['hấu', 'dưa']],
  ['🥕', 'Loại củ màu cam thỏ rất thích', 'cà rốt', ['rốt', 'cà']],
  ['🌻', 'Hoa vàng rực hướng mặt trời', 'hoa cúc', ['cúc', 'hoa']],
  ['🪷', 'Loài hoa hồng mọc trong đầm', 'hoa sen', ['sen', 'hoa']],
  ['🚲', 'Phương tiện có hai bánh đạp', 'xe đạp', ['đạp', 'xe']],
  ['🚂', 'Đoàn tàu chạy trên đường ray', 'tàu hỏa', ['hỏa', 'tàu']],
  ['✈️', 'Phương tiện bay cao trên bầu trời', 'máy bay', ['bay', 'máy']],
  ['⏰', 'Đồ vật giúp bé xem giờ đúng', 'đồng hồ', ['hồ', 'đồng']],
  ['🏠', 'Nơi gia đình em sum vầy', 'ngôi nhà', ['nhà', 'ngôi']],
  ['🐱', 'Con vật nhỏ đáng yêu trong nhà', 'mèo con', ['con', 'mèo']],
];

export const TV10_GHEP_TU_BANK30: GhepTuQuestion[] = [
  ...GHEP_TU_QUESTIONS,
  ...GHEP_TU_EXTRA.map(([emoji, desc, word, syls], idx) => ({
    id: `gt-e${idx + 1}`,
    imageEmoji: emoji,
    labelDescription: desc,
    correctWord: word,
    syllables: syls,
    options: [word, `${syls[0]} ${syls[1]}`, 'bông hoa', 'cây xanh'],
    prompt: `Bé hãy ghép các tiếng dưới đây thành từ đúng chỉ "${desc}":`,
    hint: `Tiếng đứng trước là "${word.split(' ')[0]}", tiếng đứng sau là "${word.split(' ')[1]}" -> "${word}"!`,
  })),
];
