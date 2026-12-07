/**
 * Question Bank - Standardized Grade 1 Vietnamese & Math Questions
 * Vetted according to GDPT 2018
 */

// Math Game 1: Bé vui đếm số (Counting up to 10 & 20)
export type DemSoItemType =
  | 'bee'
  | 'strawberry'
  | 'carrot'
  | 'flower'
  | 'star'
  | 'apple'
  | 'banana'
  | 'orange'
  | 'watermelon'
  | 'grape'
  | 'butterfly'
  | 'fish'
  | 'duck'
  | 'chick'
  | 'rabbit'
  | 'balloon'
  | 'pencil'
  | 'book'
  | 'leaf'
  | 'cupcake';

export interface DemSoQuestion {
  id: string;
  itemType: DemSoItemType;
  count: number;
  options: number[];
  prompt: string;
  hint: string;
}

export const DEM_SO_QUESTIONS: DemSoQuestion[] = [
  {
    id: 'ds-0',
    itemType: 'bee',
    count: 0,
    options: [0, 1, 2, 3],
    prompt: 'Trên chiếc lá sen có bao nhiêu chú ong vàng?',
    hint: 'Bé quan sát kỹ chiếc lá sen xem có chú ong nào đang đậu không nhé!',
  },
  {
    id: 'ds-1b',
    itemType: 'apple',
    count: 1,
    options: [1, 2, 3, 4],
    prompt: 'Có bao nhiêu quả táo?',
    hint: 'Bé chạm vào từng quả táo trong hình để đếm nhé!',
  },
  {
    id: 'ds-2b',
    itemType: 'carrot',
    count: 2,
    options: [1, 2, 3, 4],
    prompt: 'Có bao nhiêu củ cà rốt?',
    hint: 'Bé chạm vào từng củ cà rốt trong hình để đếm nhé!',
  },
  {
    id: 'ds-1',
    itemType: 'bee',
    count: 3,
    options: [2, 3, 4, 5],
    prompt: 'Có bao nhiêu chú ong vàng?',
    hint: 'Bé chạm vào từng chú ong để đếm lần lượt nhé!',
  },
  {
    id: 'ds-2',
    itemType: 'strawberry',
    count: 5,
    options: [4, 5, 6, 7],
    prompt: 'Có bao nhiêu quả dâu tây?',
    hint: 'Bé chạm vào từng quả dâu tây để đếm lần lượt nhé!',
  },
  {
    id: 'ds-2c',
    itemType: 'apple',
    count: 5,
    options: [3, 4, 5, 6],
    prompt: 'Có tất cả bao nhiêu quả táo?',
    hint: 'Bé chạm vào từng quả táo và đếm từ trái sang phải nhé!',
  },
  {
    id: 'ds-4',
    itemType: 'flower',
    count: 6,
    options: [4, 5, 6, 9],
    prompt: 'Có bao nhiêu bông hoa hướng dương?',
    hint: 'Bé chạm vào từng bông hoa hướng dương để đếm lần lượt nhé!',
  },
  {
    id: 'ds-3',
    itemType: 'carrot',
    count: 7,
    options: [5, 6, 7, 8],
    prompt: 'Có tất cả bao nhiêu củ cà rốt?',
    hint: 'Bé đếm từng củ cà rốt từ trái sang phải nhé!',
  },
  {
    id: 'ds-5',
    itemType: 'star',
    count: 8,
    options: [6, 7, 8, 9],
    prompt: 'Có bao nhiêu ngôi sao?',
    hint: 'Bé đếm lần lượt hàng trên rồi đến hàng dưới nhé!',
  },
  {
    id: 'ds-6',
    itemType: 'apple',
    count: 10,
    options: [7, 8, 9, 10],
    prompt: 'Có bao nhiêu quả táo đỏ?',
    hint: 'Bé chạm vào từng quả táo để đếm cẩn thận nhé!',
  },
];

// Math Game 2: Ai nhiều hơn, ai ít hơn? & Điền dấu so sánh
export interface SoSanhQuestion {
  id: string;
  leftCount: number;
  rightCount: number;
  leftItem: string;
  rightItem: string;
  leftEmoji: string;
  rightEmoji: string;
  correctSymbol: '>' | '<' | '=';
  questionType: 'symbol' | 'more' | 'less'; // điền dấu hoặc chọn bên nhiều/ít hơn
  prompt: string;
  hint: string;
}

export const SO_SANH_QUESTIONS: SoSanhQuestion[] = [
  {
    id: 'ss-1',
    leftCount: 5,
    rightCount: 3,
    leftItem: 'quả táo đỏ',
    rightItem: 'quả lê vàng',
    leftEmoji: '🍎',
    rightEmoji: '🍐',
    correctSymbol: '>',
    questionType: 'symbol',
    prompt: 'So sánh số lượng 5 quả táo và 3 quả lê:',
    hint: 'Bé so sánh số ở bên trái với số ở bên phải xem bên nào nhiều hơn, ít hơn hay bằng nhau nhé!',
  },
  {
    id: 'ss-2',
    leftCount: 4,
    rightCount: 6,
    leftItem: 'chú bướm',
    rightItem: 'bông hoa',
    leftEmoji: '🦋',
    rightEmoji: '🌸',
    correctSymbol: '<',
    questionType: 'symbol',
    prompt: 'So sánh số lượng 4 chú bướm và 6 bông hoa:',
    hint: 'Bé đếm hai nhóm rồi nhớ: đầu nhọn của dấu so sánh luôn hướng về phía số bé hơn nhé!',
  },
  {
    id: 'ss-3',
    leftCount: 7,
    rightCount: 7,
    leftItem: 'ngôi sao',
    rightItem: 'trái tim',
    leftEmoji: '⭐',
    rightEmoji: '💖',
    correctSymbol: '=',
    questionType: 'symbol',
    prompt: 'So sánh số lượng 7 ngôi sao và 7 trái tim:',
    hint: 'Bé quan sát số lượng hai bên xem có nhiều hơn, ít hơn hay bằng nhau nhé!',
  },
  {
    id: 'ss-4',
    leftCount: 8,
    rightCount: 4,
    leftItem: 'hũ mật ong',
    rightItem: 'bánh mì',
    leftEmoji: '🍯',
    rightEmoji: '🍞',
    correctSymbol: '>',
    questionType: 'symbol',
    prompt: 'So sánh số lượng 8 hũ mật ong và 4 chiếc bánh mì:',
    hint: 'Bé so sánh số ở bên trái và bên phải, miệng mở rộng của dấu hướng về phía số lớn hơn nhé!',
  },
  {
    id: 'ss-5',
    leftCount: 3,
    rightCount: 9,
    leftItem: 'quả dâu tây',
    rightItem: 'quả dưa hấu',
    leftEmoji: '🍓',
    rightEmoji: '🍉',
    correctSymbol: '<',
    questionType: 'symbol',
    prompt: 'So sánh số lượng 3 quả dâu tây và 9 miếng dưa hấu:',
    hint: 'Bé so sánh 3 với 9 xem số bên trái lớn hơn, bé hơn hay bằng số bên phải nhé!',
  },
];

// Math Game 3: Thử tài cộng trong phạm vi 10 và không nhớ đến 100
export interface PhepCongQuestion {
  id: string;
  numA: number;
  numB: number;
  result: number;
  options: number[];
  prompt: string;
  hint: string;
  visualEmoji: string;
}

export const PHEP_CONG_QUESTIONS: PhepCongQuestion[] = [
  {
    id: 'pc-1',
    numA: 3,
    numB: 2,
    result: 5,
    options: [4, 5, 6, 7],
    prompt: 'Ong Vàng có 3 hũ mật ong, được tặng thêm 2 hũ nữa. Hỏi có tất cả bao nhiêu hũ mật ong?',
    hint: 'Bé bắt đầu từ 3 rồi đếm thêm 2 bước nữa để tìm tổng nhé!',
    visualEmoji: '🍯',
  },
  {
    id: 'pc-2',
    numA: 4,
    numB: 4,
    result: 8,
    options: [6, 7, 8, 9],
    prompt: 'Trên cành có 4 chú chim, 4 chú chim khác bay tới đậu cùng. Hỏi có tất cả bao nhiêu chú chim?',
    hint: 'Bé gộp 4 và 4 lại, hoặc đếm thêm 4 bước từ 4 nhé!',
    visualEmoji: '🐦',
  },
  {
    id: 'pc-3',
    numA: 6,
    numB: 3,
    result: 9,
    options: [8, 9, 10, 7],
    prompt: 'Thực hiện phép tính: 6 + 3 = ?',
    hint: 'Bé lấy 6 rồi đếm thêm 3 bước nữa nhé!',
    visualEmoji: '🌸',
  },
  {
    id: 'pc-4',
    numA: 5,
    numB: 5,
    result: 10,
    options: [9, 10, 8, 11],
    prompt: 'Bàn tay trái có 5 ngón, bàn tay phải có 5 ngón. Hai bàn tay có tất cả bao nhiêu ngón?',
    hint: 'Bé đếm gộp số ngón tay của cả hai bàn tay lại nhé!',
    visualEmoji: '✋',
  },
  {
    id: 'pc-5',
    numA: 20,
    numB: 30,
    result: 50,
    options: [40, 50, 60, 35],
    prompt: 'Kho hàng có 2 chục (20) bao ngô và 3 chục (30) bao gạo. Hỏi có tất cả bao nhiêu bao?',
    hint: 'Bé nhẩm tính: 2 chục cộng 3 chục bằng bao nhiêu chục nhé!',
    visualEmoji: '🌾',
  },
  {
    id: 'pc-6',
    numA: 32,
    numB: 14,
    result: 46,
    options: [44, 45, 46, 56],
    prompt: 'Phép tính cộng không nhớ: 32 + 14 = ?',
    hint: 'Cộng hàng đơn vị với hàng đơn vị, rồi cộng hàng chục với hàng chục nhé!',
    visualEmoji: '🔢',
  },
];

// Vietnamese Game 1: Tìm chữ cái bí mật
export interface ChuCaiQuestion {
  id: string;
  targetLetter: string;
  targetLetterUpper: string;
  audioPronunciation: string;
  options: string[];
  prompt: string;
  hint: string;
}

export const CHU_CAI_QUESTIONS: ChuCaiQuestion[] = [
  {
    id: 'cc-1',
    targetLetter: 'a',
    targetLetterUpper: 'A',
    audioPronunciation: 'a',
    options: ['a', 'b', 'c', 'd'],
    prompt: 'Bé hãy nghe và chọn bông hoa mang chữ cái vừa nghe nhé!',
    hint: 'Chữ a gồm một nét cong tròn khép kín và một nét móc ngược!',
  },
  {
    id: 'cc-2',
    targetLetter: 'b',
    targetLetterUpper: 'B',
    audioPronunciation: 'bờ',
    options: ['d', 'b', 'p', 'q'],
    prompt: 'Bé hãy nghe và chọn bông hoa mang chữ cái vừa nghe nhé!',
    hint: 'Chữ b có nét sổ thẳng dài bên trái và nét cong tròn phía dưới bên phải!',
  },
  {
    id: 'cc-3',
    targetLetter: 'c',
    targetLetterUpper: 'C',
    audioPronunciation: 'cờ',
    options: ['c', 'o', 'e', 'u'],
    prompt: 'Bé hãy nghe và chọn bông hoa mang chữ cái vừa nghe nhé!',
    hint: 'Chữ c như một vầng trăng khuyết hướng về phía bên phải!',
  },
  {
    id: 'cc-4',
    targetLetter: 'đ',
    targetLetterUpper: 'Đ',
    audioPronunciation: 'đờ',
    options: ['d', 'đ', 't', 'l'],
    prompt: 'Bé hãy nghe và chọn bông hoa mang chữ cái vừa nghe nhé!',
    hint: 'Chữ đ giống chữ d nhưng có thêm một gạch ngang nhỏ xinh trên đầu!',
  },
  {
    id: 'cc-5',
    targetLetter: 'ê',
    targetLetterUpper: 'Ê',
    audioPronunciation: 'ê',
    options: ['e', 'ê', 'o', 'ô'],
    prompt: 'Bé hãy nghe và chọn bông hoa mang chữ cái vừa nghe nhé!',
    hint: 'Chữ ê giống chữ e nhưng có chiếc mũ xinh hình nón úp ngược!',
  },
  {
    id: 'cc-6',
    targetLetter: 'm',
    targetLetterUpper: 'M',
    audioPronunciation: 'mờ',
    options: ['n', 'm', 'u', 'h'],
    prompt: 'Bé hãy nghe và chọn bông hoa mang chữ cái vừa nghe nhé!',
    hint: 'Chữ m gồm một nét móc xuôi và hai nét móc hai đầu liền nhau!',
  },
];

// Vietnamese Game 2: Ghép âm thành tiếng & Dấu thanh kỳ diệu
export interface GhepVanQuestion {
  id: string;
  initialSound: string; // Âm đầu: b, c, m, n, th, l...
  rhyme: string; // Vần: a, o, ô, an, at, ong...
  tone: string; // Dấu thanh: ngang, huyền, sắc, hỏi, ngã, nặng
  toneSymbol: string; // '', '`', '´', '?', '~', '.'
  resultWord: string; // b + a + sắc = bá (hoặc cá, mẹ, nhà, hoa...)
  meaning: string;
  imageEmoji: string;
  prompt: string;
  hint: string;
  initialSoundOptions: string[];
  rhymeOptions: string[];
  toneOptions: { name: string; symbol: string }[];
}

export const GHEP_VAN_QUESTIONS: GhepVanQuestion[] = [
  {
    id: 'gv-1',
    initialSound: 'c',
    rhyme: 'a',
    tone: 'sắc',
    toneSymbol: '´',
    resultWord: 'cá',
    meaning: 'con cá bơi dưới nước',
    imageEmoji: '🐟',
    prompt: 'Em hãy ghép tiếng “cá”.',
    hint: 'Con hãy đọc chậm tiếng “cá” để chọn đúng âm đầu, vần và dấu thanh nhé!',
    initialSoundOptions: ['b', 'c', 'm', 'n'],
    rhymeOptions: ['o', 'a', 'e', 'u'],
    toneOptions: [
      { name: 'ngang', symbol: '' },
      { name: 'huyền', symbol: '`' },
      { name: 'sắc', symbol: '´' },
      { name: 'hỏi', symbol: '?' },
    ],
  },
  {
    id: 'gv-2',
    initialSound: 'b',
    rhyme: 'a',
    tone: 'huyền',
    toneSymbol: '`',
    resultWord: 'bà',
    meaning: 'người bà kính yêu',
    imageEmoji: '👵',
    prompt: 'Em hãy ghép tiếng “bà”.',
    hint: 'Con hãy đọc chậm tiếng “bà” để chọn đúng âm đầu, vần và dấu thanh nhé!',
    initialSoundOptions: ['c', 'd', 'b', 't'],
    rhymeOptions: ['o', 'i', 'a', 'ê'],
    toneOptions: [
      { name: 'ngang', symbol: '' },
      { name: 'sắc', symbol: '´' },
      { name: 'huyền', symbol: '`' },
      { name: 'nặng', symbol: '.' },
    ],
  },
  {
    id: 'gv-3',
    initialSound: 'm',
    rhyme: 'e',
    tone: 'nặng',
    toneSymbol: '.',
    resultWord: 'mẹ',
    meaning: 'người mẹ hiền yêu quý',
    imageEmoji: '👩‍👧',
    prompt: 'Em hãy ghép tiếng “mẹ”.',
    hint: 'Con hãy đọc chậm tiếng “mẹ” để chọn đúng âm đầu, vần và dấu thanh nhé!',
    initialSoundOptions: ['b', 'm', 'l', 'ch'],
    rhymeOptions: ['a', 'ê', 'e', 'o'],
    toneOptions: [
      { name: 'ngang', symbol: '' },
      { name: 'sắc', symbol: '´' },
      { name: 'hỏi', symbol: '?' },
      { name: 'nặng', symbol: '.' },
    ],
  },
  {
    id: 'gv-4',
    initialSound: 'g',
    rhyme: 'a',
    tone: 'huyền',
    toneSymbol: '`',
    resultWord: 'gà',
    meaning: 'con gà trống gáy sáng',
    imageEmoji: '🐓',
    prompt: 'Em hãy ghép tiếng “gà”.',
    hint: 'Con hãy đọc chậm tiếng “gà” để chọn đúng âm đầu, vần và dấu thanh nhé!',
    initialSoundOptions: ['c', 'h', 'g', 'gh'],
    rhymeOptions: ['o', 'a', 'an', 'at'],
    toneOptions: [
      { name: 'ngang', symbol: '' },
      { name: 'huyền', symbol: '`' },
      { name: 'sắc', symbol: '´' },
      { name: 'hỏi', symbol: '?' },
    ],
  },
  {
    id: 'gv-5',
    initialSound: 'nh',
    rhyme: 'a',
    tone: 'huyền',
    toneSymbol: '`',
    resultWord: 'nhà',
    meaning: 'ngôi nhà ấm cúng',
    imageEmoji: '🏡',
    prompt: 'Em hãy ghép tiếng “nhà”.',
    hint: 'Con hãy đọc chậm tiếng “nhà” để chọn đúng âm đầu, vần và dấu thanh nhé!',
    initialSoundOptions: ['ng', 'ch', 'th', 'nh'],
    rhymeOptions: ['am', 'a', 'an', 'e'],
    toneOptions: [
      { name: 'ngang', symbol: '' },
      { name: 'sắc', symbol: '´' },
      { name: 'huyền', symbol: '`' },
      { name: 'ngã', symbol: '~' },
    ],
  },
];

// Vietnamese Game 3: Ghép tiếng thành từ & Tìm từ theo tranh
export interface GhepTuQuestion {
  id: string;
  imageEmoji: string;
  labelDescription: string;
  correctWord: string; // e.g. "bông hoa"
  syllables: string[]; // ["hoa", "bông"] to be rearranged
  options: string[]; // for quick pick or multiple choice alternative
  prompt: string;
  hint: string;
}

export const GHEP_TU_QUESTIONS: GhepTuQuestion[] = [
  {
    id: 'gt-1',
    imageEmoji: '🌸',
    labelDescription: 'Đoá hoa nở rộ tươi thắm trong vườn',
    correctWord: 'bông hoa',
    syllables: ['hoa', 'bông'],
    options: ['bông hoa', 'hoa lá', 'cành hoa'],
    prompt: 'Quan sát tranh và ghép các tiếng thành từ đúng chỉ hình ảnh:',
    hint: 'Từ này có hai tiếng: tiếng "bông" đứng trước, tiếng "hoa" đứng sau!',
  },
  {
    id: 'gt-2',
    imageEmoji: '🏠',
    labelDescription: 'Ngôi nhà xinh xắn nơi gia đình sum vầy',
    correctWord: 'ngôi nhà',
    syllables: ['nhà', 'ngôi'],
    options: ['ngôi nhà', 'mái nhà', 'nhà cửa'],
    prompt: 'Ghép hai tiếng rời rạc thành từ hoàn chỉnh chỉ nơi ở của gia đình bé:',
    hint: 'Tiếng "ngôi" ghép với tiếng "nhà" tạo thành từ "ngôi nhà"!',
  },
  {
    id: 'gt-3',
    imageEmoji: '☀️',
    labelDescription: 'Mặt trời chiếu sáng ban mai ấm áp',
    correctWord: 'mặt trời',
    syllables: ['trời', 'mặt'],
    options: ['mặt trời', 'bầu trời', 'nắng ấm'],
    prompt: 'Ghép tiếng thành từ chỉ ông mặt trời chiếu rọi ánh sáng:',
    hint: 'Tiếng "mặt" đi trước, tiếng "trời" đi sau thành "mặt trời"!',
  },
  {
    id: 'gt-4',
    imageEmoji: '🐝',
    labelDescription: 'Chú ong vàng chăm chỉ tìm hoa hút mật',
    correctWord: 'ong vàng',
    syllables: ['vàng', 'ong'],
    options: ['ong vàng', 'con ong', 'ong mật'],
    prompt: 'Ghép hai tiếng thành tên bạn thân thiết đồng hành cùng chúng mình:',
    hint: 'Bạn "ong" mang màu áo "vàng" -> từ "ong vàng"!',
  },
  {
    id: 'gt-5',
    imageEmoji: '🍉',
    labelDescription: 'Quả dưa hấu ruột đỏ ngọt mát',
    correctWord: 'dưa hấu',
    syllables: ['hấu', 'dưa'],
    options: ['dưa hấu', 'quả dưa', 'dưa lê'],
    prompt: 'Ghép tiếng thành từ gọi tên loại quả mùa hè ruột đỏ ngọt lịm:',
    hint: 'Bắt đầu bằng tiếng "dưa", tiếp theo là tiếng "hấu"!',
  },
];
