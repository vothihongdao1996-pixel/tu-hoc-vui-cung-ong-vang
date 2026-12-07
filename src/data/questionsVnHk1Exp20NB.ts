/**
 * Mở rộng ngân hàng lên 20 câu/tuần cho các tuần giàu kiến thức – MỨC 1: NHẬN BIẾT
 * Tiếng Việt lớp 1 – Học kì I (Kết nối tri thức với cuộc sống, bám sát Toan TV khoi 1.pdf).
 *
 * - tv-1: Mở rộng Tuần 1 (→20), Tuần 4 (→17, đúng 17 chữ đã học), Tuần 5–17 (→20/tuần), mỗi tuần không trùng chữ mục tiêu.
 * - tv-2: Mở rộng Tuần 8–17 (→20/tuần) với 10 tiếng mới mỗi tuần bám sát các vần của tuần đó.
 * - tv-8: Mở rộng Tuần 8–17 (→20/tuần) với 10 tiếng ghép mới mỗi tuần chuẩn cấu tạo âm đầu + vần + thanh.
 * Tuyệt đối không vượt chương trình và không lặp cơ học với các câu đã có.
 */

import type {
  WeeklyChuCaiQuestion,
  WeeklyAudioLetterQuestion,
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

function mkTv2Word(
  id: string,
  week: number,
  correctWord: string,
  options: string[],
  rhymeHint: string
): WeeklyAudioLetterQuestion {
  return {
    id,
    week,
    soundToSpeak: correctWord,
    correctLetter: correctWord,
    options,
    prompt: 'Bé hãy bấm loa nghe Ong Vàng đọc rồi chọn đúng tiếng vừa nghe nhé!',
    hint: `Con hãy lắng nghe kĩ âm đầu, vần “${rhymeHint}” và dấu thanh của tiếng vừa đọc nhé!`,
    isWordOrRhymeMode: true,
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
    hint: `Con hãy ghép âm đầu “${firstSound}” với vần “${rhyme}”, ${toneGuide} nhé!`,
  };
}

// Danh mục chữ cái/âm ghép chuẩn SGK kèm mô tả trực quan cho tv-1
const TV1_META: Record<string, [string, string]> = {
  a: ['a', 'Chữ a có nét cong kín và nét móc ngược bên phải.'],
  ă: ['á', 'Chữ ă giống chữ a và có dấu trăng nhỏ phía trên.'],
  â: ['ớ', 'Chữ â giống chữ a và có chiếc mũ nhọn phía trên.'],
  b: ['bờ', 'Chữ b có nét khuyết trên cao và nét bụng tròn bên phải.'],
  c: ['cờ', 'Chữ c có một nét cong hở sang bên phải.'],
  d: ['dờ', 'Chữ d có nét cong kín và nét sổ thẳng bên phải, không có gạch ngang.'],
  đ: ['đờ', 'Chữ đ giống chữ d nhưng có thêm nét gạch ngang nhỏ phía trên.'],
  e: ['e', 'Chữ e có nét cong tròn không có mũ trên đầu.'],
  ê: ['ê', 'Chữ ê giống chữ e và đội thêm chiếc mũ nhọn trên đầu.'],
  g: ['gờ', 'Chữ g có nét cong kín và nét khuyết dưới kéo xuống.'],
  h: ['hờ', 'Chữ h có nét khuyết trên cao và nét móc hai đầu.'],
  i: ['i', 'Chữ i có nét thẳng ngắn và một dấu chấm nhỏ trên đầu.'],
  k: ['ca', 'Chữ k có nét khuyết trên và nét thắt nhỏ ở giữa.'],
  l: ['lờ', 'Chữ l là một nét khuyết trên cao và thanh mảnh.'],
  m: ['mờ', 'Chữ m có ba nét móc liền nhau.'],
  n: ['nờ', 'Chữ n có hai nét móc liền nhau.'],
  o: ['o', 'Chữ o tròn xoe như quả trứng gà.'],
  ô: ['ô', 'Chữ ô tròn như chữ o và đội thêm chiếc mũ nhọn.'],
  ơ: ['ơ', 'Chữ ơ tròn như chữ o và có thêm chiếc râu nhỏ bên phải.'],
  p: ['pờ', 'Chữ p có nét sổ thẳng kéo xuống và nét móc hai đầu.'],
  q: ['cu', 'Chữ q có nét cong kín và nét thẳng kéo xuống bên phải.'],
  r: ['rờ', 'Chữ r có nét thắt nhỏ ở trên và nét móc ngược.'],
  s: ['sờ', 'Chữ s có nét thắt trên và nét cong mềm mại.'],
  t: ['tờ', 'Chữ t có nét thẳng đứng và nét gạch ngang nhỏ.'],
  u: ['u', 'Chữ u có hai nét móc ngược mở lên phía trên.'],
  ư: ['ư', 'Chữ ư giống chữ u và có thêm chiếc râu nhỏ bên phải.'],
  v: ['vờ', 'Chữ v gồm hai nét xiên gặp nhau ở phía dưới.'],
  x: ['xờ', 'Chữ x gồm hai nét cong lưng chạm nhau ở giữa.'],
  y: ['i dài', 'Chữ y có nét móc ngược và nét khuyết dưới dài.'],
  ch: ['chờ', 'Âm ghép ch gồm chữ c đứng trước chữ h.'],
  gh: ['gờ kép', 'Âm ghép gh gồm chữ g đứng trước chữ h.'],
  gi: ['di', 'Âm ghép gi gồm chữ g đứng trước chữ i.'],
  kh: ['khờ', 'Âm ghép kh gồm chữ k đứng trước chữ h.'],
  ng: ['ngờ đơn', 'Âm ghép ng gồm chữ n đứng trước chữ g.'],
  ngh: ['ngờ kép', 'Âm ghép ngh gồm ba chữ n, g và h ghép lại.'],
  nh: ['nhờ', 'Âm ghép nh gồm chữ n đứng trước chữ h.'],
  ph: ['phờ', 'Âm ghép ph gồm chữ p đứng trước chữ h.'],
  qu: ['quờ', 'Âm ghép qu gồm chữ q đứng trước chữ u.'],
  th: ['thờ', 'Âm ghép th gồm chữ t đứng trước chữ h.'],
  tr: ['trờ', 'Âm ghép tr gồm chữ t đứng trước chữ r.'],
};

function buildTv1Batch(
  week: number,
  items: Array<[string, string[]]>
): WeeklyChuCaiQuestion[] {
  return items.map(([target, options], idx) => {
    const [audio, hint] = TV1_META[target] || [target, `Con hãy nhìn kĩ mặt chữ “${target}” nhé!`];
    return mkTv1(`tv1-exp20-w${week}-${idx + 1}`, week, target, audio, options, hint);
  });
}

// ============================================================================
// TV-1: MỞ RỘNG LÊN 20 CÂU/TUẦN (Tuần 1, 4→17, 5–17)
// ============================================================================
export const TV1_EXP20_HK1: WeeklyChuCaiQuestion[] = [
  // Tuần 1 (Làm quen bảng chữ cái): đã có a, b, c, o, e, i, m, n, u, d -> thêm 10 chữ mới
  ...buildTv1Batch(1, [
    ['ă', ['a', 'ă', 'â', 'o']],
    ['â', ['a', 'ă', 'â', 'ê']],
    ['đ', ['b', 'd', 'đ', 'p']],
    ['ê', ['e', 'ê', 'c', 'o']],
    ['g', ['g', 'q', 'y', 'p']],
    ['h', ['h', 'k', 'l', 'b']],
    ['k', ['k', 'h', 'c', 'l']],
    ['l', ['l', 'i', 't', 'h']],
    ['ô', ['o', 'ô', 'ơ', 'a']],
    ['ơ', ['o', 'ô', 'ơ', 'e']],
  ]),
  // Tuần 4 (18 chữ/âm đã học: a,b,c,e,ê,o,ô,d,đ,ơ,i,k,h,l,u,ư,ch,kh; đã có k,h,l,ư,i,u,ch,kh,c,đ -> thêm đủ 8 chữ còn lại = 18 câu)
  ...buildTv1Batch(4, [
    ['a', ['a', 'o', 'e', 'c']],
    ['b', ['b', 'd', 'đ', 'h']],
    ['d', ['d', 'đ', 'b', 'o']],
    ['e', ['e', 'ê', 'c', 'o']],
    ['ê', ['e', 'ê', 'o', 'ô']],
    ['o', ['o', 'ô', 'ơ', 'a']],
    ['ô', ['o', 'ô', 'ơ', 'ê']],
    ['ơ', ['o', 'ô', 'ơ', 'ư']],
  ]),
  // Tuần 5 (đã có m,n,g,i,gi,gh,nh,ng,ngh,h -> thêm 10 chữ mới trong tập T1–T5)
  ...buildTv1Batch(5, [
    ['a', ['a', 'e', 'o', 'u']],
    ['b', ['b', 'd', 'đ', 'h']],
    ['c', ['c', 'e', 'o', 'k']],
    ['d', ['d', 'đ', 'b', 'g']],
    ['đ', ['d', 'đ', 'b', 'l']],
    ['ê', ['e', 'ê', 'o', 'ô']],
    ['k', ['k', 'h', 'l', 'c']],
    ['l', ['l', 'h', 'i', 'k']],
    ['ch', ['ch', 'kh', 'nh', 'gh']],
    ['kh', ['ch', 'kh', 'gh', 'nh']],
  ]),
  // Tuần 6 (đã có r,s,t,u,tr,th,gh,nh,ng,ngh -> thêm 10 chữ mới trong tập T1–T6)
  ...buildTv1Batch(6, [
    ['m', ['m', 'n', 'u', 'h']],
    ['n', ['m', 'n', 'u', 'r']],
    ['g', ['g', 'd', 'đ', 'c']],
    ['gi', ['gi', 'gh', 'ch', 'kh']],
    ['ch', ['ch', 'tr', 'th', 'kh']],
    ['kh', ['kh', 'ch', 'th', 'gh']],
    ['ư', ['u', 'ư', 'o', 'ơ']],
    ['ô', ['o', 'ô', 'ơ', 'ê']],
    ['ơ', ['o', 'ô', 'ơ', 'ư']],
    ['đ', ['d', 'đ', 'b', 't']],
  ]),
  // Tuần 7 (đã có p,v,x,y,ph,qu,s,r,tr,th -> thêm 10 chữ mới trong tập T1–T7)
  ...buildTv1Batch(7, [
    ['q', ['q', 'p', 'g', 'd']],
    ['g', ['g', 'q', 'y', 'p']],
    ['k', ['k', 'h', 'l', 't']],
    ['m', ['m', 'n', 'v', 'u']],
    ['n', ['n', 'm', 'u', 'r']],
    ['ch', ['ch', 'tr', 'kh', 'nh']],
    ['gh', ['gh', 'gi', 'ng', 'ph']],
    ['nh', ['nh', 'ng', 'ch', 'th']],
    ['ng', ['ng', 'ngh', 'gh', 'nh']],
    ['ngh', ['ng', 'ngh', 'gh', 'ph']],
  ]),
  // Tuần 8 (đã có ă,â,a,o,ô,ơ,e,ê,u,ư -> thêm 10 phụ âm/âm ghép)
  ...buildTv1Batch(8, [
    ['b', ['b', 'd', 'đ', 'p']],
    ['c', ['c', 'k', 'g', 's']],
    ['d', ['d', 'đ', 'b', 'q']],
    ['đ', ['d', 'đ', 't', 'b']],
    ['m', ['m', 'n', 'r', 'v']],
    ['n', ['n', 'm', 'h', 'l']],
    ['r', ['r', 's', 't', 'v']],
    ['s', ['s', 'x', 'c', 'r']],
    ['t', ['t', 'l', 'đ', 'k']],
    ['nh', ['nh', 'ng', 'ch', 'th']],
  ]),
  // Tuần 9 (đã có b,d,đ,p,q,m,n,v,i,y -> thêm 10 chữ khác)
  ...buildTv1Batch(9, [
    ['a', ['a', 'ă', 'â', 'o']],
    ['ă', ['a', 'ă', 'â', 'u']],
    ['â', ['a', 'ă', 'â', 'ê']],
    ['e', ['e', 'ê', 'c', 'o']],
    ['ê', ['e', 'ê', 'ô', 'â']],
    ['o', ['o', 'ô', 'ơ', 'a']],
    ['ô', ['o', 'ô', 'ơ', 'â']],
    ['ơ', ['o', 'ô', 'ơ', 'ư']],
    ['u', ['u', 'ư', 'n', 'v']],
    ['ư', ['u', 'ư', 'ơ', 'o']],
  ]),
  // Tuần 10 (đã có ch,tr,th,kh,nh,ng,ngh,gh,gi,ph -> thêm 10 chữ đơn khác)
  ...buildTv1Batch(10, [
    ['qu', ['qu', 'ph', 'gh', 'gi']],
    ['ă', ['a', 'ă', 'â', 'o']],
    ['â', ['a', 'ă', 'â', 'ô']],
    ['ê', ['e', 'ê', 'â', 'ô']],
    ['ô', ['o', 'ô', 'ơ', 'â']],
    ['ơ', ['o', 'ô', 'ơ', 'ư']],
    ['ư', ['u', 'ư', 'ơ', 'n']],
    ['đ', ['d', 'đ', 'b', 't']],
    ['x', ['x', 's', 'v', 'r']],
    ['y', ['y', 'i', 'g', 'v']],
  ]),
  // Tuần 11 (đã có c,t,s,x,k,l,r,ă,â,ơ -> thêm 10 chữ khác)
  ...buildTv1Batch(11, [
    ['b', ['b', 'd', 'đ', 'p']],
    ['d', ['d', 'đ', 'b', 'q']],
    ['đ', ['d', 'đ', 't', 'l']],
    ['g', ['g', 'q', 'p', 'y']],
    ['h', ['h', 'k', 'b', 'n']],
    ['m', ['m', 'n', 'u', 'v']],
    ['n', ['n', 'm', 'h', 'u']],
    ['p', ['p', 'q', 'b', 'd']],
    ['v', ['v', 'x', 'y', 'u']],
    ['ch', ['ch', 'tr', 'th', 'nh']],
  ]),
  // Tuần 12 (đã có p,t,v,b,h,đ,l,n,g,k -> thêm 10 chữ khác)
  ...buildTv1Batch(12, [
    ['a', ['a', 'ă', 'â', 'o']],
    ['ă', ['a', 'ă', 'â', 'e']],
    ['â', ['a', 'ă', 'â', 'ê']],
    ['c', ['c', 'e', 'o', 's']],
    ['d', ['d', 'đ', 'q', 'b']],
    ['m', ['m', 'n', 'r', 'u']],
    ['q', ['q', 'p', 'g', 'd']],
    ['r', ['r', 's', 'x', 'v']],
    ['s', ['s', 'x', 'c', 'r']],
    ['x', ['x', 's', 'v', 'y']],
  ]),
  // Tuần 13 (đã có d,s,tr,ch,nh,ng,b,ê,m,t -> thêm 10 chữ khác)
  ...buildTv1Batch(13, [
    ['ă', ['a', 'ă', 'â', 'o']],
    ['â', ['a', 'ă', 'â', 'ê']],
    ['c', ['c', 'k', 'g', 's']],
    ['đ', ['d', 'đ', 't', 'b']],
    ['g', ['g', 'q', 'p', 'y']],
    ['gh', ['gh', 'gi', 'ng', 'ch']],
    ['h', ['h', 'k', 'l', 'n']],
    ['k', ['k', 'h', 'c', 'l']],
    ['l', ['l', 't', 'h', 'i']],
    ['ph', ['ph', 'qu', 'th', 'kh']],
  ]),
  // Tuần 14 (đã có o,ô,u,ư,k,y,ngh,t,d,th -> thêm 10 chữ khác)
  ...buildTv1Batch(14, [
    ['a', ['a', 'ă', 'â', 'e']],
    ['ă', ['a', 'ă', 'â', 'o']],
    ['â', ['a', 'ă', 'â', 'ô']],
    ['b', ['b', 'd', 'đ', 'p']],
    ['đ', ['d', 'đ', 'b', 't']],
    ['e', ['e', 'ê', 'c', 'o']],
    ['ê', ['e', 'ê', 'â', 'ô']],
    ['i', ['i', 'y', 'l', 't']],
    ['ng', ['ng', 'ngh', 'nh', 'gh']],
    ['tr', ['tr', 'ch', 'th', 'kh']],
  ]),
  // Tuần 15 (đã có ch,h,b,c,ng,m,r,s,n,th -> thêm 10 chữ khác)
  ...buildTv1Batch(15, [
    ['d', ['d', 'đ', 'b', 'q']],
    ['đ', ['d', 'đ', 't', 'l']],
    ['g', ['g', 'q', 'p', 'y']],
    ['k', ['k', 'h', 'l', 'c']],
    ['l', ['l', 'h', 't', 'i']],
    ['ô', ['o', 'ô', 'ơ', 'â']],
    ['ơ', ['o', 'ô', 'ơ', 'ư']],
    ['ư', ['u', 'ư', 'ơ', 'o']],
    ['v', ['v', 'x', 'r', 'y']],
    ['qu', ['qu', 'ph', 'gh', 'gi']],
  ]),
  // Tuần 16 (đã có th,tr,g,v,h,x,kh,l,m,ph -> thêm 10 chữ khác)
  ...buildTv1Batch(16, [
    ['a', ['a', 'ă', 'â', 'o']],
    ['ă', ['a', 'ă', 'â', 'u']],
    ['â', ['a', 'ă', 'â', 'ô']],
    ['b', ['b', 'd', 'đ', 'p']],
    ['c', ['c', 'k', 's', 'g']],
    ['đ', ['d', 'đ', 'b', 't']],
    ['ê', ['e', 'ê', 'â', 'ô']],
    ['ơ', ['o', 'ô', 'ơ', 'ư']],
    ['ư', ['u', 'ư', 'ơ', 'o']],
    ['nh', ['nh', 'ng', 'ch', 'gh']],
  ]),
  // Tuần 17 (đã có t,x,th,qu,h,ng,k,gh,ngh,ch -> thêm 10 chữ khác)
  ...buildTv1Batch(17, [
    ['ă', ['a', 'ă', 'â', 'o']],
    ['â', ['a', 'ă', 'â', 'ô']],
    ['b', ['b', 'd', 'đ', 'p']],
    ['đ', ['d', 'đ', 'b', 't']],
    ['ê', ['e', 'ê', 'â', 'o']],
    ['nh', ['nh', 'ng', 'ch', 'tr']],
    ['ph', ['ph', 'qu', 'kh', 'th']],
    ['r', ['r', 's', 'v', 'x']],
    ['tr', ['tr', 'ch', 'th', 'nh']],
    ['y', ['y', 'i', 'v', 'g']],
  ]),
];

// ============================================================================
// TV-2: MỞ RỘNG LÊN 20 CÂU/TUẦN CHO CÁC TUẦN HỌC VẦN (Tuần 8 – Tuần 17)
// ============================================================================
export const TV2_EXP20_HK1: WeeklyAudioLetterQuestion[] = [
  // Tuần 8 (an, ăn, ân, on, ôn, ơn, en, ên, in, un, am, ăm, âm)
  mkTv2Word('tv2-exp20-w8-1', 8, 'đàn', ['đàn', 'đần', 'đèn', 'đồn'], 'an'),
  mkTv2Word('tv2-exp20-w8-2', 8, 'khăn', ['khăn', 'khân', 'khen', 'khôn'], 'ăn'),
  mkTv2Word('tv2-exp20-w8-3', 8, 'chân', ['chân', 'chăn', 'chén', 'chín'], 'ân'),
  mkTv2Word('tv2-exp20-w8-4', 8, 'con', ['con', 'côn', 'cơn', 'can'], 'on'),
  mkTv2Word('tv2-exp20-w8-5', 8, 'bốn', ['bốn', 'bón', 'bắn', 'bún'], 'ôn'),
  mkTv2Word('tv2-exp20-w8-6', 8, 'sơn', ['sơn', 'son', 'sân', 'sen'], 'ơn'),
  mkTv2Word('tv2-exp20-w8-7', 8, 'đèn', ['đèn', 'đền', 'đàn', 'đồn'], 'en'),
  mkTv2Word('tv2-exp20-w8-8', 8, 'nến', ['nến', 'nén', 'nón', 'nấm'], 'ên'),
  mkTv2Word('tv2-exp20-w8-9', 8, 'tăm', ['tăm', 'tâm', 'tam', 'tín'], 'ăm'),
  mkTv2Word('tv2-exp20-w8-10', 8, 'phun', ['phun', 'phân', 'phèn', 'phần'], 'un'),

  // Tuần 9 (om, ôm, ơm, em, êm, im, um, ai, ay, ây, oi, ôi, ơi)
  mkTv2Word('tv2-exp20-w9-1', 9, 'xóm', ['xóm', 'xôm', 'xem', 'xơi'], 'om'),
  mkTv2Word('tv2-exp20-w9-2', 9, 'thơm', ['thơm', 'thêm', 'thăm', 'thôi'], 'ơm'),
  mkTv2Word('tv2-exp20-w9-3', 9, 'tim', ['tim', 'tem', 'tôm', 'tím'], 'im'),
  mkTv2Word('tv2-exp20-w9-4', 9, 'chùm', ['chùm', 'chìm', 'chơm', 'chôm'], 'um'),
  mkTv2Word('tv2-exp20-w9-5', 9, 'tai', ['tai', 'tay', 'tây', 'toi'], 'ai'),
  mkTv2Word('tv2-exp20-w9-6', 9, 'máy', ['máy', 'mái', 'mây', 'mới'], 'ay'),
  mkTv2Word('tv2-exp20-w9-7', 9, 'cây', ['cây', 'cay', 'cai', 'coi'], 'ây'),
  mkTv2Word('tv2-exp20-w9-8', 9, 'còi', ['còi', 'cồi', 'cời', 'cài'], 'oi'),
  mkTv2Word('tv2-exp20-w9-9', 9, 'chổi', ['chổi', 'chơi', 'chải', 'chảy'], 'ôi'),
  mkTv2Word('tv2-exp20-w9-10', 9, 'bơi', ['bơi', 'bôi', 'bói', 'bay'], 'ơi'),

  // Tuần 10 (ui, ưi, ao, eo, au, âu, êu, iu, ưu)
  mkTv2Word('tv2-exp20-w10-1', 10, 'túi', ['túi', 'táo', 'tâu', 'từu'], 'ui'),
  mkTv2Word('tv2-exp20-w10-2', 10, 'ngửi', ['ngửi', 'ngùi', 'ngồi', 'ngợi'], 'ưi'),
  mkTv2Word('tv2-exp20-w10-3', 10, 'báo', ['báo', 'béo', 'báu', 'bầu'], 'ao'),
  mkTv2Word('tv2-exp20-w10-4', 10, 'kéo', ['kéo', 'kêu', 'cáo', 'cầu'], 'eo'),
  mkTv2Word('tv2-exp20-w10-5', 10, 'cau', ['cau', 'câu', 'cao', 'cừu'], 'au'),
  mkTv2Word('tv2-exp20-w10-6', 10, 'cầu', ['cầu', 'cau', 'cào', 'cừu'], 'âu'),
  mkTv2Word('tv2-exp20-w10-7', 10, 'lều', ['lều', 'lèo', 'lầu', 'lưu'], 'êu'),
  mkTv2Word('tv2-exp20-w10-8', 10, 'dìu', ['dìu', 'dừu', 'dều', 'dầu'], 'iu'),
  mkTv2Word('tv2-exp20-w10-9', 10, 'lựu', ['lựu', 'lìu', 'lều', 'lầu'], 'ưu'),
  mkTv2Word('tv2-exp20-w10-10', 10, 'chào', ['chào', 'chèo', 'chầu', 'chùi'], 'ao'),

  // Tuần 11 (ac, ăc, âc, oc, ôc, uc, ưc, at, ăt, ât, ot, ôt, ơt)
  mkTv2Word('tv2-exp20-w11-1', 11, 'hạc', ['hạc', 'học', 'hạt', 'hộc'], 'ac'),
  mkTv2Word('tv2-exp20-w11-2', 11, 'bắc', ['bắc', 'bác', 'bậc', 'bắt'], 'ăc'),
  mkTv2Word('tv2-exp20-w11-3', 11, 'bậc', ['bậc', 'bắc', 'bác', 'bật'], 'âc'),
  mkTv2Word('tv2-exp20-w11-4', 11, 'cóc', ['cóc', 'cốc', 'cúc', 'cát'], 'oc'),
  mkTv2Word('tv2-exp20-w11-5', 11, 'gốc', ['gốc', 'góc', 'gấc', 'gót'], 'ôc'),
  mkTv2Word('tv2-exp20-w11-6', 11, 'chúc', ['chúc', 'chức', 'chóc', 'chốt'], 'uc'),
  mkTv2Word('tv2-exp20-w11-7', 11, 'sức', ['sức', 'súc', 'sóc', 'sắt'], 'ưc'),
  mkTv2Word('tv2-exp20-w11-8', 11, 'hát', ['hát', 'hắt', 'hất', 'hót'], 'at'),
  mkTv2Word('tv2-exp20-w11-9', 11, 'đất', ['đất', 'đắt', 'đạt', 'đốt'], 'ât'),
  mkTv2Word('tv2-exp20-w11-10', 11, 'bột', ['bột', 'bọt', 'bợt', 'bật'], 'ôt'),

  // Tuần 12 (et, êt, it, ut, ưt, ap, ăp, âp, op, ôp, ơp)
  mkTv2Word('tv2-exp20-w12-1', 12, 'mét', ['mét', 'mết', 'mít', 'mứt'], 'et'),
  mkTv2Word('tv2-exp20-w12-2', 12, 'kết', ['kết', 'két', 'cút', 'cất'], 'êt'),
  mkTv2Word('tv2-exp20-w12-3', 12, 'mít', ['mít', 'mét', 'mứt', 'mút'], 'it'),
  mkTv2Word('tv2-exp20-w12-4', 12, 'cút', ['cút', 'cứt', 'kết', 'cáp'], 'ut'),
  mkTv2Word('tv2-exp20-w12-5', 12, 'nứt', ['nứt', 'nút', 'nết', 'nắp'], 'ưt'),
  mkTv2Word('tv2-exp20-w12-6', 12, 'tháp', ['tháp', 'thắp', 'thấp', 'thóp'], 'ap'),
  mkTv2Word('tv2-exp20-w12-7', 12, 'bắp', ['bắp', 'bấp', 'bóp', 'bộp'], 'ăp'),
  mkTv2Word('tv2-exp20-w12-8', 12, 'gấp', ['gấp', 'gặp', 'góp', 'gộp'], 'âp'),
  mkTv2Word('tv2-exp20-w12-9', 12, 'họp', ['họp', 'hộp', 'hợp', 'hấp'], 'op'),
  mkTv2Word('tv2-exp20-w12-10', 12, 'lợp', ['lợp', 'lớp', 'lộp', 'lắp'], 'ơp'),

  // Tuần 13 (ep, êp, ip, up, ang, ăng, âng, anh, ênh, inh, ach, êch, ich)
  mkTv2Word('tv2-exp20-w13-1', 13, 'kẹp', ['kẹp', 'kịp', 'cặp', 'cúp'], 'ep'),
  mkTv2Word('tv2-exp20-w13-2', 13, 'nếp', ['nếp', 'nép', 'nịp', 'nắp'], 'êp'),
  mkTv2Word('tv2-exp20-w13-3', 13, 'nhịp', ['nhịp', 'nhép', 'nhấp', 'nhích'], 'ip'),
  mkTv2Word('tv2-exp20-w13-4', 13, 'cúp', ['cúp', 'cặp', 'cấp', 'cách'], 'up'),
  mkTv2Word('tv2-exp20-w13-5', 13, 'vàng', ['vàng', 'vầng', 'vành', 'vách'], 'ang'),
  mkTv2Word('tv2-exp20-w13-6', 13, 'nắng', ['nắng', 'nâng', 'nánh', 'nách'], 'ăng'),
  mkTv2Word('tv2-exp20-w13-7', 13, 'tầng', ['tầng', 'tăng', 'tàng', 'tình'], 'âng'),
  mkTv2Word('tv2-exp20-w13-8', 13, 'kênh', ['kênh', 'kính', 'cành', 'cách'], 'ênh'),
  mkTv2Word('tv2-exp20-w13-9', 13, 'bình', ['bình', 'bệnh', 'bánh', 'bạch'], 'inh'),
  mkTv2Word('tv2-exp20-w13-10', 13, 'gạch', ['gạch', 'gếch', 'gánh', 'găng'], 'ach'),

  // Tuần 14 (ong, ông, ung, ưng, iên, iêng, iêm, iêt, iêu, iêp, yêu)
  mkTv2Word('tv2-exp20-w14-1', 14, 'vòng', ['vòng', 'vồng', 'vùng', 'vừng'], 'ong'),
  mkTv2Word('tv2-exp20-w14-2', 14, 'bông', ['bông', 'bóng', 'bưng', 'bùng'], 'ông'),
  mkTv2Word('tv2-exp20-w14-3', 14, 'rừng', ['rừng', 'rồng', 'ròng', 'rùng'], 'ưng'),
  mkTv2Word('tv2-exp20-w14-4', 14, 'sung', ['sung', 'sưng', 'sông', 'song'], 'ung'),
  mkTv2Word('tv2-exp20-w14-5', 14, 'tiền', ['tiền', 'tiếng', 'tiêm', 'tiết'], 'iên'),
  mkTv2Word('tv2-exp20-w14-6', 14, 'chiêng', ['chiêng', 'chiến', 'chiêm', 'chiếu'], 'iêng'),
  mkTv2Word('tv2-exp20-w14-7', 14, 'kiếm', ['kiếm', 'kiến', 'kiết', 'kiêu'], 'iêm'),
  mkTv2Word('tv2-exp20-w14-8', 14, 'biết', ['biết', 'biển', 'biếu', 'biếng'], 'iêt'),
  mkTv2Word('tv2-exp20-w14-9', 14, 'chiếu', ['chiếu', 'chiến', 'chiếc', 'chiêng'], 'iêu'),
  mkTv2Word('tv2-exp20-w14-10', 14, 'thiệp', ['thiệp', 'thiết', 'thiếu', 'thiêng'], 'iêp'),

  // Tuần 15 (uôn, uông, uôm, uôt, uôc, uôi, ươu, ươi)
  mkTv2Word('tv2-exp20-w15-1', 15, 'cuộn', ['cuộn', 'cuốc', 'cuối', 'cuồng'], 'uôn'),
  mkTv2Word('tv2-exp20-w15-2', 15, 'luống', ['luống', 'luôn', 'luộc', 'luốt'], 'uông'),
  mkTv2Word('tv2-exp20-w15-3', 15, 'nhuộm', ['nhuộm', 'nhuốm', 'nhuốt', 'nhuôi'], 'uôm'),
  mkTv2Word('tv2-exp20-w15-4', 15, 'tuốt', ['tuốt', 'tuộc', 'tuổi', 'tuôn'], 'uôt'),
  mkTv2Word('tv2-exp20-w15-5', 15, 'thuốc', ['thuốc', 'thuộc', 'thuốt', 'thuôn'], 'uôc'),
  mkTv2Word('tv2-exp20-w15-6', 15, 'muối', ['muối', 'muốn', 'muỗng', 'muộn'], 'uôi'),
  mkTv2Word('tv2-exp20-w15-7', 15, 'suối', ['suối', 'suốt', 'suôn', 'sưởi'], 'uôi'),
  mkTv2Word('tv2-exp20-w15-8', 15, 'rượu', ['rượu', 'rười', 'ruộng', 'ruột'], 'ươu'),
  mkTv2Word('tv2-exp20-w15-9', 15, 'tươi', ['tươi', 'tuổi', 'tuốt', 'tươu'], 'ươi'),
  mkTv2Word('tv2-exp20-w15-10', 15, 'guốc', ['guốc', 'gươu', 'guồng', 'gửi'], 'uôc'),

  // Tuần 16 (ươn, ương, ươm, ươt, ươc, ươp, oa, oe)
  mkTv2Word('tv2-exp20-w16-1', 16, 'lươn', ['lươn', 'lương', 'lướt', 'lược'], 'ươn'),
  mkTv2Word('tv2-exp20-w16-2', 16, 'đường', ['đường', 'đượm', 'được', 'đượn'], 'ương'),
  mkTv2Word('tv2-exp20-w16-3', 16, 'gươm', ['gươm', 'gương', 'gược', 'gươn'], 'ươm'),
  mkTv2Word('tv2-exp20-w16-4', 16, 'trượt', ['trượt', 'trường', 'trước', 'trườn'], 'ươt'),
  mkTv2Word('tv2-exp20-w16-5', 16, 'lược', ['lược', 'lướt', 'lươn', 'lương'], 'ươc'),
  mkTv2Word('tv2-exp20-w16-6', 16, 'hương', ['hương', 'hường', 'hưởng', 'hướng'], 'ương'),
  mkTv2Word('tv2-exp20-w16-7', 16, 'loa', ['loa', 'loe', 'lươn', 'lược'], 'oa'),
  mkTv2Word('tv2-exp20-w16-8', 16, 'họa', ['họa', 'hòe', 'hươu', 'hương'], 'oa'),
  mkTv2Word('tv2-exp20-w16-9', 16, 'hòe', ['hòe', 'hoa', 'khỏe', 'xoe'], 'oe'),
  mkTv2Word('tv2-exp20-w16-10', 16, 'sườn', ['sườn', 'sương', 'sướt', 'sưởi'], 'ươn'),

  // Tuần 17 (oai, oan, oăn, oat, oăt, uân, uât, uê, uy, uyên, uyêt)
  mkTv2Word('tv2-exp20-w17-1', 17, 'ngoài', ['ngoài', 'ngoan', 'nguyên', 'nguệ'], 'oai'),
  mkTv2Word('tv2-exp20-w17-2', 17, 'đoàn', ['đoàn', 'đoài', 'đoạt', 'đoăn'], 'oan'),
  mkTv2Word('tv2-exp20-w17-3', 17, 'thoăn', ['thoăn', 'thoát', 'thoải', 'thuận'], 'oăn'),
  mkTv2Word('tv2-exp20-w17-4', 17, 'thoát', ['thoát', 'thoăn', 'thoắt', 'thuật'], 'oat'),
  mkTv2Word('tv2-exp20-w17-5', 17, 'thoắt', ['thoắt', 'thoát', 'thoăn', 'thuật'], 'oăt'),
  mkTv2Word('tv2-exp20-w17-6', 17, 'tuần', ['tuần', 'toàn', 'tuyền', 'tuất'], 'uân'),
  mkTv2Word('tv2-exp20-w17-7', 17, 'luật', ['luật', 'loạt', 'luân', 'luyện'], 'uât'),
  mkTv2Word('tv2-exp20-w17-8', 17, 'quê', ['quê', 'quy', 'quên', 'quạt'], 'uê'),
  mkTv2Word('tv2-exp20-w17-9', 17, 'huy', ['huy', 'huệ', 'huyên', 'huyết'], 'uy'),
  mkTv2Word('tv2-exp20-w17-10', 17, 'chuyện', ['chuyện', 'chuyết', 'chuẩn', 'chuyển'], 'uyên'),
];

// ============================================================================
// TV-8: MỞ RỘNG LÊN 20 CÂU/TUẦN CHO CÁC TUẦN HỌC VẦN (Tuần 8 – Tuần 17)
// ============================================================================
export const TV8_EXP20_HK1: WeeklySpellingMachineQuestion[] = [
  // Tuần 8
  mkTv8('tv8-exp20-w8-1', 8, 'đ', 'an', 'huyền', 'đàn', ['đàn', 'đán', 'đần', 'đèn'], '🎸'),
  mkTv8('tv8-exp20-w8-2', 8, 'kh', 'ăn', 'ngang', 'khăn', ['khăn', 'khân', 'khen', 'khắn'], '🧣'),
  mkTv8('tv8-exp20-w8-3', 8, 'ch', 'ân', 'ngang', 'chân', ['chân', 'chăn', 'chán', 'chín'], '🦶'),
  mkTv8('tv8-exp20-w8-4', 8, 'c', 'on', 'ngang', 'con', ['con', 'côn', 'cơn', 'còn'], '🐣'),
  mkTv8('tv8-exp20-w8-5', 8, 'b', 'ôn', 'sắc', 'bốn', ['bốn', 'bón', 'bồn', 'bún'], '4️⃣'),
  mkTv8('tv8-exp20-w8-6', 8, 's', 'ơn', 'ngang', 'sơn', ['sơn', 'son', 'sân', 'sờn'], '🎨'),
  mkTv8('tv8-exp20-w8-7', 8, 'đ', 'en', 'huyền', 'đèn', ['đèn', 'đền', 'đàn', 'đến'], '💡'),
  mkTv8('tv8-exp20-w8-8', 8, 'n', 'ên', 'sắc', 'nến', ['nến', 'nén', 'nền', 'nón'], '🕯️'),
  mkTv8('tv8-exp20-w8-9', 8, 't', 'ăm', 'ngang', 'tăm', ['tăm', 'tâm', 'tắm', 'tam'], '🥢'),
  mkTv8('tv8-exp20-w8-10', 8, 'ph', 'un', 'ngang', 'phun', ['phun', 'phân', 'phèn', 'phún'], '⛲'),

  // Tuần 9
  mkTv8('tv8-exp20-w9-1', 9, 'x', 'om', 'sắc', 'xóm', ['xóm', 'xom', 'xồm', 'xem'], '🏘️'),
  mkTv8('tv8-exp20-w9-2', 9, 'th', 'ơm', 'ngang', 'thơm', ['thơm', 'thêm', 'thôm', 'thớm'], '🍍'),
  mkTv8('tv8-exp20-w9-3', 9, 't', 'im', 'ngang', 'tim', ['tim', 'tím', 'tem', 'tôm'], '❤️'),
  mkTv8('tv8-exp20-w9-4', 9, 'ch', 'um', 'huyền', 'chùm', ['chùm', 'chúm', 'chìm', 'chôm'], '🍇'),
  mkTv8('tv8-exp20-w9-5', 9, 't', 'ai', 'ngang', 'tai', ['tai', 'tài', 'tay', 'tây'], '👂'),
  mkTv8('tv8-exp20-w9-6', 9, 'm', 'ay', 'sắc', 'máy', ['máy', 'mái', 'may', 'mây'], '✈️'),
  mkTv8('tv8-exp20-w9-7', 9, 'c', 'ây', 'ngang', 'cây', ['cây', 'cay', 'cấy', 'cai'], '🌳'),
  mkTv8('tv8-exp20-w9-8', 9, 'c', 'oi', 'huyền', 'còi', ['còi', 'cói', 'cồi', 'cời'], '📣'),
  mkTv8('tv8-exp20-w9-9', 9, 'ch', 'ôi', 'hỏi', 'chổi', ['chổi', 'chối', 'chơi', 'chải'], '🧹'),
  mkTv8('tv8-exp20-w9-10', 9, 'b', 'ơi', 'ngang', 'bơi', ['bơi', 'bời', 'bôi', 'bói'], '🏊'),

  // Tuần 10
  mkTv8('tv8-exp20-w10-1', 10, 't', 'ui', 'sắc', 'túi', ['túi', 'tùi', 'táo', 'tâu'], '👜'),
  mkTv8('tv8-exp20-w10-2', 10, 'ng', 'ưi', 'hỏi', 'ngửi', ['ngửi', 'ngùi', 'ngừi', 'ngồi'], '👃'),
  mkTv8('tv8-exp20-w10-3', 10, 'b', 'ao', 'sắc', 'báo', ['báo', 'bào', 'béo', 'báu'], '📰'),
  mkTv8('tv8-exp20-w10-4', 10, 'k', 'eo', 'sắc', 'kéo', ['kéo', 'kèo', 'kêu', 'kẻo'], '✂️'),
  mkTv8('tv8-exp20-w10-5', 10, 'c', 'au', 'ngang', 'cau', ['cau', 'câu', 'cáu', 'cao'], '🌴'),
  mkTv8('tv8-exp20-w10-6', 10, 'c', 'âu', 'huyền', 'cầu', ['cầu', 'cấu', 'càu', 'cào'], '🌉'),
  mkTv8('tv8-exp20-w10-7', 10, 'l', 'êu', 'huyền', 'lều', ['lều', 'lếu', 'lèo', 'lầu'], '⛺'),
  mkTv8('tv8-exp20-w10-8', 10, 'd', 'iu', 'huyền', 'dìu', ['dìu', 'díu', 'dều', 'dầu'], '🤝'),
  mkTv8('tv8-exp20-w10-9', 10, 'l', 'ưu', 'nặng', 'lựu', ['lựu', 'lưu', 'lìu', 'lều'], '🍎'),
  mkTv8('tv8-exp20-w10-10', 10, 'ch', 'ao', 'huyền', 'chào', ['chào', 'cháo', 'chèo', 'chầu'], '👋'),

  // Tuần 11
  mkTv8('tv8-exp20-w11-1', 11, 'h', 'ac', 'nặng', 'hạc', ['hạc', 'hác', 'học', 'hạt'], '🦢'),
  mkTv8('tv8-exp20-w11-2', 11, 'b', 'ăc', 'sắc', 'bắc', ['bắc', 'bác', 'bậc', 'bắt'], '🧭'),
  mkTv8('tv8-exp20-w11-3', 11, 'b', 'âc', 'nặng', 'bậc', ['bậc', 'bấc', 'bắc', 'bật'], '🪜'),
  mkTv8('tv8-exp20-w11-4', 11, 'c', 'oc', 'sắc', 'cóc', ['cóc', 'cọc', 'cốc', 'cúc'], '🐸'),
  mkTv8('tv8-exp20-w11-5', 11, 'g', 'ôc', 'sắc', 'gốc', ['gốc', 'gộc', 'góc', 'gấc'], '🪵'),
  mkTv8('tv8-exp20-w11-6', 11, 'ch', 'uc', 'sắc', 'chúc', ['chúc', 'chục', 'chức', 'chóc'], '🎉'),
  mkTv8('tv8-exp20-w11-7', 11, 's', 'ưc', 'sắc', 'sức', ['sức', 'sực', 'súc', 'sóc'], '💪'),
  mkTv8('tv8-exp20-w11-8', 11, 'h', 'at', 'sắc', 'hát', ['hát', 'hạt', 'hắt', 'hót'], '🎤'),
  mkTv8('tv8-exp20-w11-9', 11, 'đ', 'ât', 'sắc', 'đất', ['đất', 'đật', 'đắt', 'đạt'], '🌱'),
  mkTv8('tv8-exp20-w11-10', 11, 'b', 'ôt', 'nặng', 'bột', ['bột', 'bốt', 'bọt', 'bật'], '🥣'),

  // Tuần 12
  mkTv8('tv8-exp20-w12-1', 12, 'm', 'et', 'sắc', 'mét', ['mét', 'mẹt', 'mết', 'mít'], '📏'),
  mkTv8('tv8-exp20-w12-2', 12, 'k', 'êt', 'sắc', 'kết', ['kết', 'kệt', 'két', 'kít'], '🤝'),
  mkTv8('tv8-exp20-w12-3', 12, 'm', 'it', 'sắc', 'mít', ['mít', 'mịt', 'mét', 'mứt'], '🍈'),
  mkTv8('tv8-exp20-w12-4', 12, 'c', 'ut', 'sắc', 'cút', ['cút', 'cụt', 'cắt', 'cất'], '🐦'),
  mkTv8('tv8-exp20-w12-5', 12, 'n', 'ưt', 'sắc', 'nứt', ['nứt', 'nựt', 'nút', 'nết'], '🪨'),
  mkTv8('tv8-exp20-w12-6', 12, 'th', 'ap', 'sắc', 'tháp', ['tháp', 'thạp', 'thắp', 'thấp'], '🗼'),
  mkTv8('tv8-exp20-w12-7', 12, 'b', 'ăp', 'sắc', 'bắp', ['bắp', 'bặp', 'bấp', 'bóp'], '🌽'),
  mkTv8('tv8-exp20-w12-8', 12, 'g', 'âp', 'sắc', 'gấp', ['gấp', 'gập', 'gặp', 'góp'], '📄'),
  mkTv8('tv8-exp20-w12-9', 12, 'h', 'op', 'nặng', 'họp', ['họp', 'hóp', 'hộp', 'hợp'], '🗣️'),
  mkTv8('tv8-exp20-w12-10', 12, 'l', 'ơp', 'nặng', 'lợp', ['lợp', 'lớp', 'lộp', 'lắp'], '🏠'),

  // Tuần 13
  mkTv8('tv8-exp20-w13-1', 13, 'k', 'ep', 'nặng', 'kẹp', ['kẹp', 'kép', 'kịp', 'cặp'], '📎'),
  mkTv8('tv8-exp20-w13-2', 13, 'n', 'êp', 'sắc', 'nếp', ['nếp', 'nệp', 'nép', 'nịp'], '🌾'),
  mkTv8('tv8-exp20-w13-3', 13, 'nh', 'ip', 'nặng', 'nhịp', ['nhịp', 'nhíp', 'nhép', 'nhấp'], '🎵'),
  mkTv8('tv8-exp20-w13-4', 13, 'c', 'up', 'sắc', 'cúp', ['cúp', 'cụp', 'cặp', 'cấp'], '🏆'),
  mkTv8('tv8-exp20-w13-5', 13, 'v', 'ang', 'huyền', 'vàng', ['vàng', 'váng', 'vầng', 'vành'], '🌟'),
  mkTv8('tv8-exp20-w13-6', 13, 't', 'âng', 'huyền', 'tầng', ['tầng', 'tấng', 'tăng', 'tàng'], '🏢'),
  mkTv8('tv8-exp20-w13-7', 13, 'k', 'ênh', 'ngang', 'kênh', ['kênh', 'kềnh', 'kính', 'cành'], '🌊'),
  mkTv8('tv8-exp20-w13-8', 13, 'b', 'inh', 'huyền', 'bình', ['bình', 'bính', 'bệnh', 'bánh'], '🏺'),
  mkTv8('tv8-exp20-w13-9', 13, 'g', 'ach', 'nặng', 'gạch', ['gạch', 'gách', 'gếch', 'gánh'], '🧱'),
  mkTv8('tv8-exp20-w13-10', 13, 'x', 'inh', 'ngang', 'xinh', ['xinh', 'xính', 'xanh', 'xích'], '🌸'),

  // Tuần 14
  mkTv8('tv8-exp20-w14-1', 14, 'v', 'ong', 'huyền', 'vòng', ['vòng', 'vóng', 'vồng', 'vùng'], '⭕'),
  mkTv8('tv8-exp20-w14-2', 14, 'b', 'ông', 'ngang', 'bông', ['bông', 'bống', 'bóng', 'bưng'], '🌼'),
  mkTv8('tv8-exp20-w14-3', 14, 'r', 'ưng', 'huyền', 'rừng', ['rừng', 'rứng', 'rồng', 'ròng'], '🌲'),
  mkTv8('tv8-exp20-w14-4', 14, 's', 'ung', 'ngang', 'sung', ['sung', 'súng', 'sưng', 'sông'], '🌳'),
  mkTv8('tv8-exp20-w14-5', 14, 't', 'iên', 'huyền', 'tiền', ['tiền', 'tiến', 'tiếng', 'tiêm'], '🪙'),
  mkTv8('tv8-exp20-w14-6', 14, 'ch', 'iêng', 'ngang', 'chiêng', ['chiêng', 'chiếng', 'chiến', 'chiêm'], '🥁'),
  mkTv8('tv8-exp20-w14-7', 14, 'k', 'iêm', 'sắc', 'kiếm', ['kiếm', 'kiềm', 'kiến', 'kiết'], '⚔️'),
  mkTv8('tv8-exp20-w14-8', 14, 'b', 'iêt', 'sắc', 'biết', ['biết', 'biệt', 'biển', 'biếu'], '💡'),
  mkTv8('tv8-exp20-w14-9', 14, 'ch', 'iêu', 'sắc', 'chiếu', ['chiếu', 'chiều', 'chiến', 'chiêng'], '🛏️'),
  mkTv8('tv8-exp20-w14-10', 14, 'th', 'iêp', 'nặng', 'thiệp', ['thiệp', 'thiếp', 'thiết', 'thiếu'], '💌'),

  // Tuần 15
  mkTv8('tv8-exp20-w15-1', 15, 'c', 'uôn', 'nặng', 'cuộn', ['cuộn', 'cuốn', 'cuốc', 'cuối'], '🧶'),
  mkTv8('tv8-exp20-w15-2', 15, 'l', 'uông', 'sắc', 'luống', ['luống', 'luồng', 'luôn', 'luộc'], '🥬'),
  mkTv8('tv8-exp20-w15-3', 15, 'nh', 'uôm', 'nặng', 'nhuộm', ['nhuộm', 'nhuốm', 'nhuốt', 'nhuôi'], '🎨'),
  mkTv8('tv8-exp20-w15-4', 15, 't', 'uôt', 'sắc', 'tuốt', ['tuốt', 'tuột', 'tuộc', 'tuổi'], '🌾'),
  mkTv8('tv8-exp20-w15-5', 15, 'th', 'uôc', 'sắc', 'thuốc', ['thuốc', 'thuộc', 'thuốt', 'thuôn'], '💊'),
  mkTv8('tv8-exp20-w15-6', 15, 's', 'uôi', 'sắc', 'suối', ['suối', 'suồi', 'suốt', 'sưởi'], '🏞️'),
  mkTv8('tv8-exp20-w15-7', 15, 'r', 'ươu', 'nặng', 'rượu', ['rượu', 'rướu', 'rười', 'ruộng'], '🏺'),
  mkTv8('tv8-exp20-w15-8', 15, 't', 'ươi', 'ngang', 'tươi', ['tươi', 'tưới', 'tuổi', 'tươu'], '🌺'),
  mkTv8('tv8-exp20-w15-9', 15, 'g', 'uôc', 'sắc', 'guốc', ['guốc', 'guộc', 'gươu', 'guồng'], '👡'),
  mkTv8('tv8-exp20-w15-10', 15, 'b', 'uôn', 'huyền', 'buồn', ['buồn', 'buốn', 'buồm', 'buộc'], '😢'),

  // Tuần 16
  mkTv8('tv8-exp20-w16-1', 16, 'l', 'ươn', 'ngang', 'lươn', ['lươn', 'lườn', 'lương', 'lướt'], '🐍'),
  mkTv8('tv8-exp20-w16-2', 16, 'đ', 'ương', 'huyền', 'đường', ['đường', 'đướng', 'được', 'đượm'], '🛣️'),
  mkTv8('tv8-exp20-w16-3', 16, 'g', 'ươm', 'ngang', 'gươm', ['gươm', 'gườm', 'gương', 'gược'], '🗡️'),
  mkTv8('tv8-exp20-w16-4', 16, 'l', 'ươt', 'sắc', 'lướt', ['lướt', 'lượt', 'lược', 'lươn'], '🏄'),
  mkTv8('tv8-exp20-w16-5', 16, 'l', 'ươc', 'nặng', 'lược', ['lược', 'lước', 'lướt', 'lương'], '🪮'),
  mkTv8('tv8-exp20-w16-6', 16, 'h', 'ương', 'ngang', 'hương', ['hương', 'hường', 'hưởng', 'hướng'], '🌸'),
  mkTv8('tv8-exp20-w16-7', 16, 'l', 'oa', 'ngang', 'loa', ['loa', 'lòa', 'loe', 'lươn'], '📢'),
  mkTv8('tv8-exp20-w16-8', 16, 'kh', 'oa', 'ngang', 'khoa', ['khoa', 'khoe', 'khỏe', 'hoa'], '📚'),
  mkTv8('tv8-exp20-w16-9', 16, 'kh', 'oe', 'ngang', 'khoe', ['khoe', 'khoa', 'hoa', 'loa'], '🌟'),
  mkTv8('tv8-exp20-w16-10', 16, 's', 'ươn', 'huyền', 'sườn', ['sườn', 'sướn', 'sương', 'sướt'], '⛰️'),

  // Tuần 17
  mkTv8('tv8-exp20-w17-1', 17, 'ng', 'oai', 'huyền', 'ngoài', ['ngoài', 'ngoái', 'ngoan', 'nguyên'], '🌳'),
  mkTv8('tv8-exp20-w17-2', 17, 'đ', 'oan', 'huyền', 'đoàn', ['đoàn', 'đoán', 'đoài', 'đoạt'], '🚂'),
  mkTv8('tv8-exp20-w17-3', 17, 'th', 'oăn', 'ngang', 'thoăn', ['thoăn', 'thoắn', 'thoát', 'thoắt'], '⚡'),
  mkTv8('tv8-exp20-w17-4', 17, 'th', 'oat', 'sắc', 'thoát', ['thoát', 'thoạt', 'thoắt', 'thoăn'], '🏃'),
  mkTv8('tv8-exp20-w17-5', 17, 'th', 'oăt', 'sắc', 'thoắt', ['thoắt', 'thoặt', 'thoát', 'thoăn'], '🐇'),
  mkTv8('tv8-exp20-w17-6', 17, 't', 'uân', 'huyền', 'tuần', ['tuần', 'tuấn', 'toàn', 'tuyền'], '📅'),
  mkTv8('tv8-exp20-w17-7', 17, 'l', 'uât', 'nặng', 'luật', ['luật', 'luất', 'loạt', 'luân'], '⚖️'),
  mkTv8('tv8-exp20-w17-8', 17, 'h', 'uy', 'ngang', 'huy', ['huy', 'hùy', 'huệ', 'huyên'], '🏅'),
  mkTv8('tv8-exp20-w17-9', 17, 'ch', 'uyên', 'nặng', 'chuyện', ['chuyện', 'chuyến', 'chuyết', 'chuẩn'], '📖'),
  mkTv8('tv8-exp20-w17-10', 17, 'd', 'uyêt', 'nặng', 'duyệt', ['duyệt', 'duyết', 'duyên', 'duy'], '✅'),
];
