/**
 * Ngân hàng bài tập mở rộng cho toàn bộ 40 trò chơi GDPT 2018 Lớp 1
 * Bộ sách Kết nối tri thức với cuộc sống
 * Tỷ lệ chuẩn: Ưu tiên học vần, từ ngữ, đọc hiểu và số đến 100
 */

// ======================= CÂU HỎI MÔN TOÁN =======================

// Math 2: Tìm số còn thiếu (Chuyến tàu tri thức)
export interface MissingNumberQuestion {
  id: string;
  sequence: (number | null)[];
  missingIndex: number;
  correctAnswer: number;
  options: number[];
  prompt: string;
  hint: string;
  ruleDescription: string;
}

export const MISSING_NUMBER_QUESTIONS: MissingNumberQuestion[] = [
  {
    id: 'mn-1',
    sequence: [1, 2, null, 4, 5],
    missingIndex: 2,
    correctAnswer: 3,
    options: [2, 3, 4, 6],
    prompt: 'Tìm số còn thiếu trong dãy số: 1, 2, ?, 4, 5',
    hint: 'Dãy số đếm tăng dần từng 1 đơn vị từ 1 đến 5. Bé đếm tiếp sau số 2 nhé!',
    ruleDescription: 'Đếm thêm 1 từ 1 đến 5',
  },
  {
    id: 'mn-2',
    sequence: [6, 7, 8, null, 10],
    missingIndex: 3,
    correctAnswer: 9,
    options: [7, 8, 9, 11],
    prompt: 'Số nào đứng liền sau số 8 và liền trước số 10?',
    hint: 'Bé đếm tiếp thêm 1 bước sau số 8 nhé!',
    ruleDescription: 'Thứ tự các số đến 10',
  },
  {
    id: 'mn-3',
    sequence: [10, 20, 30, null, 50],
    missingIndex: 3,
    correctAnswer: 40,
    options: [35, 40, 45, 60],
    prompt: 'Tìm số tròn chục còn thiếu trong dãy số: 10, 20, 30, ?, 50',
    hint: 'Dãy số tăng thêm mỗi bước 1 chục (10 đơn vị). Sau 3 chục là mấy chục nhé!',
    ruleDescription: 'Dãy số tròn chục đến 50',
  },
  {
    id: 'mn-4',
    sequence: [71, 72, null, 74, 75],
    missingIndex: 2,
    correctAnswer: 73,
    options: [70, 72, 73, 76],
    prompt: 'Tìm số còn thiếu trong dãy số: 71, 72, ?, 74, 75',
    hint: 'Các số trong dãy tăng dần từng 1 đơn vị. Bé đếm tiếp sau số 72 nhé!',
    ruleDescription: 'Số có hai chữ số đến 100',
  },
  {
    id: 'mn-5',
    sequence: [96, 97, 98, 99, null],
    missingIndex: 4,
    correctAnswer: 100,
    options: [95, 99, 100, 101],
    prompt: 'Tìm số còn thiếu ở cuối dãy số: 96, 97, 98, 99, ?',
    hint: 'Bé đếm tiếp thêm 1 bước ngay sau số 99 nhé!',
    ruleDescription: 'Số 100',
  },
];

// Math 5: Điền dấu so sánh (Đảo kho báu - Phạm vi đến 100)
export interface SymbolCompareQuestion {
  id: string;
  numA: number;
  numB: number;
  correctSymbol: '>' | '<' | '=';
  prompt: string;
  hint: string;
}

export const SYMBOL_COMPARE_QUESTIONS: SymbolCompareQuestion[] = [
  {
    id: 'sc-1',
    numA: 35,
    numB: 28,
    correctSymbol: '>',
    prompt: 'So sánh hai số: 35 ... 28',
    hint: 'Bé so sánh chữ số hàng chục trước: 3 chục và 2 chục, số nào có hàng chục lớn hơn thì lớn hơn nhé!',
  },
  {
    id: 'sc-2',
    numA: 47,
    numB: 47,
    correctSymbol: '=',
    prompt: 'So sánh hai số: 47 ... 47',
    hint: 'Bé quan sát cả hàng chục và hàng đơn vị của hai số xem chúng khác nhau hay giống hệt nhau nhé!',
  },
  {
    id: 'sc-3',
    numA: 62,
    numB: 69,
    correctSymbol: '<',
    prompt: 'So sánh hai số: 62 ... 69',
    hint: 'Hàng chục đều giống nhau, bé hãy so sánh hai chữ số ở hàng đơn vị nhé!',
  },
  {
    id: 'sc-4',
    numA: 80,
    numB: 90,
    correctSymbol: '<',
    prompt: 'So sánh hai số: 80 ... 90',
    hint: 'Bé so sánh chữ số hàng chục của hai số tròn chục này nhé!',
  },
  {
    id: 'sc-5',
    numA: 99,
    numB: 100,
    correctSymbol: '<',
    prompt: 'So sánh hai số: 99 ... 100',
    hint: 'Bé so sánh số có 2 chữ số với số có 3 chữ số nhé!',
  },
];

// Math 6: Sắp xếp các số (Đường đua kiến thức)
export interface OrderNumbersQuestion {
  id: string;
  numbers: number[];
  orderType: 'asc' | 'desc'; // bé đến lớn hoặc lớn đến bé
  correctOrder: number[];
  prompt: string;
  hint: string;
}

export const ORDER_NUMBERS_QUESTIONS: OrderNumbersQuestion[] = [
  {
    id: 'on-1',
    numbers: [8, 3, 5, 1],
    orderType: 'asc',
    correctOrder: [1, 3, 5, 8],
    prompt: 'Sắp xếp các số sau theo thứ tự từ bé đến lớn: 8, 3, 5, 1',
    hint: 'Bé tìm số bé nhất đặt đầu tiên, rồi chọn lần lượt các số lớn dần lên nhé!',
  },
  {
    id: 'on-2',
    numbers: [12, 45, 23, 67],
    orderType: 'asc',
    correctOrder: [12, 23, 45, 67],
    prompt: 'Sắp xếp các số theo thứ tự từ bé đến lớn: 12, 45, 23, 67',
    hint: 'Bé so sánh chữ số hàng chục của từng số rồi xếp từ bé đến lớn nhé!',
  },
  {
    id: 'on-3',
    numbers: [70, 20, 90, 50],
    orderType: 'desc',
    correctOrder: [90, 70, 50, 20],
    prompt: 'Sắp xếp các số theo thứ tự từ lớn đến bé: 70, 20, 90, 50',
    hint: 'Bé tìm số tròn chục lớn nhất đặt trước, rồi xếp nhỏ dần nhé!',
  },
  {
    id: 'on-4',
    numbers: [84, 89, 81, 86],
    orderType: 'desc',
    correctOrder: [89, 86, 84, 81],
    prompt: 'Sắp xếp các số theo thứ tự từ lớn đến bé: 84, 89, 81, 86',
    hint: 'Các số đều có cùng hàng chục, bé so sánh chữ số hàng đơn vị để xếp từ lớn đến bé nhé!',
  },
];

// Math 8: Cao thủ trừ (Phép trừ phạm vi 10 & không nhớ đến 100)
export interface SubtractionQuestion {
  id: string;
  numA: number;
  numB: number;
  result: number;
  options: number[];
  prompt: string;
  hint: string;
  visualEmoji: string;
}

export const SUBTRACTION_QUESTIONS: SubtractionQuestion[] = [
  {
    id: 'sub-1',
    numA: 7,
    numB: 3,
    result: 4,
    options: [3, 4, 5, 6],
    prompt: 'Trên đĩa có 7 quả dâu tây, bé ăn bớt 3 quả. Hỏi trên đĩa còn lại bao nhiêu quả dâu?',
    hint: 'Bé lấy 7 rồi đếm lùi đi 3 bước để tìm số quả còn lại nhé!',
    visualEmoji: '🍓',
  },
  {
    id: 'sub-2',
    numA: 10,
    numB: 4,
    result: 6,
    options: [5, 6, 7, 8],
    prompt: 'Có 10 quả bóng bay, 4 quả bay lên trời. Hỏi còn lại bao nhiêu quả bóng?',
    hint: 'Bé lấy 10 quả bóng ban đầu bớt đi 4 quả bay lên trời nhé!',
    visualEmoji: '🎈',
  },
  {
    id: 'sub-3',
    numA: 48,
    numB: 15,
    result: 33,
    options: [31, 33, 35, 43],
    prompt: 'Thực hiện phép trừ không nhớ: 48 - 15 = ?',
    hint: 'Con lấy chữ số hàng đơn vị trừ hàng đơn vị (8 - 5), rồi lấy hàng chục trừ hàng chục (4 - 1) nhé!',
    visualEmoji: '🔢',
  },
  {
    id: 'sub-4',
    numA: 65,
    numB: 23,
    result: 42,
    options: [41, 42, 43, 52],
    prompt: 'Phép tính trừ: 65 - 23 = ?',
    hint: 'Con trừ chữ số hàng đơn vị trước rồi trừ chữ số hàng chục nhé!',
    visualEmoji: '✨',
  },
];

// Math 10: Săn tìm hình học
export interface GeometryQuestion {
  id: string;
  targetShape: 'hình vuông' | 'hình tròn' | 'hình tam giác' | 'hình chữ nhật';
  options: { label: string; shape: string; emoji: string }[];
  correctIndex: number;
  prompt: string;
  hint: string;
}

export const GEOMETRY_QUESTIONS: GeometryQuestion[] = [
  {
    id: 'geo-1',
    targetShape: 'hình tròn',
    options: [
      { label: 'Chiếc đồng hồ treo tường', shape: 'hình tròn', emoji: '⏰' },
      { label: 'Bức tranh phong cảnh', shape: 'hình chữ nhật', emoji: '🖼️' },
      { label: 'Chiếc khăn tay', shape: 'hình vuông', emoji: '🟨' },
      { label: 'Biển báo giao thông', shape: 'hình tam giác', emoji: '⚠️' },
    ],
    correctIndex: 0,
    prompt: 'Đồ vật nào dưới đây có dạng HÌNH TRÒN?',
    hint: 'Hình tròn có đường viền cong tròn khép kín và không có góc cạnh!',
  },
  {
    id: 'geo-2',
    targetShape: 'hình tam giác',
    options: [
      { label: 'Bảng lớp học', shape: 'hình chữ nhật', emoji: '📋' },
      { label: 'Lá cờ lệnh', shape: 'hình tam giác', emoji: '🚩' },
      { label: 'Mặt chiếc bánh chưng', shape: 'hình vuông', emoji: '🟩' },
      { label: 'Chiếc đĩa sứ', shape: 'hình tròn', emoji: '🍽️' },
    ],
    correctIndex: 1,
    prompt: 'Đồ vật nào dưới đây có dạng HÌNH TAM GIÁC?',
    hint: 'Hình tam giác có đúng 3 cạnh thẳng và 3 góc nhọn!',
  },
  {
    id: 'geo-3',
    targetShape: 'hình vuông',
    options: [
      { label: 'Bìa quyển vở', shape: 'hình chữ nhật', emoji: '📘' },
      { label: 'Chiếc đĩa CD', shape: 'hình tròn', emoji: '💿' },
      { label: 'Viên gạch lát hoa', shape: 'hình vuông', emoji: '🟨' },
      { label: 'Thước ê-ke', shape: 'hình tam giác', emoji: '📐' },
    ],
    correctIndex: 2,
    prompt: 'Vật nào có dạng HÌNH VUÔNG với 4 cạnh dài bằng nhau?',
    hint: 'Hình vuông có 4 cạnh thẳng dài bằng nhau và 4 góc vuông!',
  },
];

// Math 13: Xây nhà số học (Chục và Đơn vị)
export interface TensUnitsQuestion {
  id: string;
  tens: number;
  units: number;
  number: number;
  options: number[];
  prompt: string;
  hint: string;
}

export const TENS_UNITS_QUESTIONS: TensUnitsQuestion[] = [
  {
    id: 'tu-1',
    tens: 4,
    units: 5,
    number: 45,
    options: [54, 45, 40, 50],
    prompt: 'Số gồm 4 chục và 5 đơn vị viết là số nào?',
    hint: 'Bé viết chữ số hàng chục đứng trước rồi đến chữ số hàng đơn vị đứng sau nhé!',
  },
  {
    id: 'tu-2',
    tens: 6,
    units: 0,
    number: 60,
    options: [6, 16, 60, 66],
    prompt: 'Số gồm 6 chục và 0 đơn vị là số nào?',
    hint: 'Bé ghép chữ số 6 ở hàng chục và chữ số 0 ở hàng đơn vị nhé!',
  },
  {
    id: 'tu-3',
    tens: 8,
    units: 9,
    number: 89,
    options: [98, 89, 80, 90],
    prompt: 'Số gồm 8 chục và 9 đơn vị là số nào?',
    hint: 'Bé viết chữ số hàng chục đứng trước và chữ số hàng đơn vị đứng sau nhé!',
  },
];

// Math 16: Thước đo tài ba (Đo độ dài cm)
export interface MeasurementQuestion {
  id: string;
  itemEmoji: string;
  itemName: string;
  lengthCm: number;
  options: number[];
  prompt: string;
  hint: string;
}

export const MEASUREMENT_QUESTIONS: MeasurementQuestion[] = [
  {
    id: 'me-1',
    itemEmoji: '✏️',
    itemName: 'Chiếc bút chì',
    lengthCm: 8,
    options: [6, 7, 8, 9],
    prompt: 'Nhìn thước kẻ và cho biết chiếc bút chì dài bao nhiêu xăng-ti-mét (cm)?',
    hint: 'Đầu bút đặt ở vạch 0, bé nhìn xem đầu kia dừng ở vạch số mấy trên thước nhé!',
  },
  {
    id: 'me-2',
    itemEmoji: '🧽',
    itemName: 'Cục tẩy',
    lengthCm: 4,
    options: [3, 4, 5, 6],
    prompt: 'Cục tẩy dài bao nhiêu cm?',
    hint: 'Một đầu cục tẩy ở vạch 0, bé đọc số ở vạch nơi đầu kia dừng lại nhé!',
  },
  {
    id: 'me-3',
    itemEmoji: '🖍️',
    itemName: 'Bút sáp màu đỏ',
    lengthCm: 6,
    options: [4, 5, 6, 7],
    prompt: 'Chiếc bút sáp màu dài bao nhiêu xăng-ti-mét?',
    hint: 'Đầu bút sáp đặt tại vạch 0, bé nhìn xem đầu kia chạm vạch số mấy trên thước nhé!',
  },
];

// Math 17: Đồng hồ kỳ diệu (Xem giờ đúng)
export interface ClockQuestion {
  id: string;
  hour: number;
  options: string[];
  correctAnswer: string;
  prompt: string;
  hint: string;
}

export const CLOCK_QUESTIONS: ClockQuestion[] = [
  {
    id: 'clk-1',
    hour: 8,
    options: ['7 giờ đúng', '8 giờ đúng', '9 giờ đúng', '12 giờ đúng'],
    correctAnswer: '8 giờ đúng',
    prompt: 'Đồng hồ có kim dài chỉ số 12, kim ngắn chỉ số 8. Hỏi đồng hồ chỉ mấy giờ?',
    hint: 'Kim dài chỉ số 12 là giờ đúng, kim ngắn chỉ vào số nào thì đó là bấy nhiêu giờ nhé!',
  },
  {
    id: 'clk-2',
    hour: 10,
    options: ['10 giờ đúng', '11 giờ đúng', '12 giờ đúng', '2 giờ đúng'],
    correctAnswer: '10 giờ đúng',
    prompt: 'Đồng hồ chỉ kim ngắn vào số 10, kim dài vào số 12. Bây giờ là mấy giờ?',
    hint: 'Bé quan sát kim ngắn đang chỉ vào số nào trên mặt đồng hồ nhé!',
  },
  {
    id: 'clk-3',
    hour: 3,
    options: ['3 giờ đúng', '4 giờ đúng', '12 giờ đúng', '6 giờ đúng'],
    correctAnswer: '3 giờ đúng',
    prompt: 'Kim ngắn chỉ số 3, kim dài chỉ số 12. Là mấy giờ?',
    hint: 'Kim dài chỉ số 12, bé nhìn xem kim ngắn đang chỉ vào con số mấy nhé!',
  },
];

// Math 18: Lịch của bé (Ngày trong tuần)
export interface CalendarQuestion {
  id: string;
  prompt: string;
  hint: string;
  options: string[];
  correctAnswer: string;
}

export const CALENDAR_QUESTIONS: CalendarQuestion[] = [
  {
    id: 'cal-1',
    prompt: 'Một tuần lễ có bao nhiêu ngày?',
    hint: 'Bé đếm các ngày từ Thứ Hai, Thứ Ba, Thứ Tư, Thứ Năm, Thứ Sáu, Thứ Bảy đến Chủ Nhật nhé!',
    options: ['5 ngày', '6 ngày', '7 ngày', '8 ngày'],
    correctAnswer: '7 ngày',
  },
  {
    id: 'cal-2',
    prompt: 'Nếu hôm nay là Thứ Hai, thì ngày mai là thứ mấy?',
    hint: 'Bé hãy đếm tiếp ngày liền sau ngày Thứ Hai trong tuần lễ nhé!',
    options: ['Thứ Ba', 'Thứ Tư', 'Chủ Nhật', 'Thứ Bảy'],
    correctAnswer: 'Thứ Ba',
  },
  {
    id: 'cal-3',
    prompt: 'Ngày nghỉ cuối tuần bé được ở nhà với bố mẹ thường là ngày nào?',
    hint: 'Sau ngày Thứ Bảy sẽ đến ngày cuối cùng của tuần lễ, bé được nghỉ học nhé!',
    options: ['Chủ Nhật', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm'],
    correctAnswer: 'Chủ Nhật',
  },
];

// Math 20: Siêu thị Ong Vàng (Toán thực tế)
export interface MarketQuestion {
  id: string;
  itemA: string;
  priceA: number;
  itemB: string;
  priceB: number;
  total: number;
  options: number[];
  prompt: string;
  hint: string;
}

export const MARKET_QUESTIONS: MarketQuestion[] = [
  {
    id: 'mkt-1',
    itemA: 'Quyển vở ô ly',
    priceA: 5,
    itemB: 'Chiếc bút chì',
    priceB: 3,
    total: 8,
    options: [6, 7, 8, 9],
    prompt: 'Ong Vàng mua quyển vở 5 đồng và chiếc bút chì 3 đồng. Hỏi Ong Vàng phải trả tất cả bao nhiêu đồng?',
    hint: 'Muốn tìm tổng số tiền, bé cộng giá quyển vở và giá chiếc bút chì lại nhé!',
  },
  {
    id: 'mkt-2',
    itemA: 'Hộp sáp màu',
    priceA: 20,
    itemB: 'Chiếc thước kẻ',
    priceB: 10,
    total: 30,
    options: [25, 30, 35, 40],
    prompt: 'Mua hộp sáp màu 20 đồng và thước kẻ 10 đồng. Hỏi tổng số tiền là bao nhiêu đồng?',
    hint: 'Bé nhẩm tính 2 chục cộng 1 chục nhé!',
  },
];

// ======================= CÂU HỎI MÔN TIẾNG VIỆT =======================

// TV 2: Nghe âm – chọn chữ
export interface AudioLetterQuestion {
  id: string;
  soundToSpeak: string;
  correctLetter: string;
  options: string[];
  prompt: string;
  hint: string;
}

export const AUDIO_LETTER_QUESTIONS: AudioLetterQuestion[] = [
  {
    id: 'al-1',
    soundToSpeak: 'bờ',
    correctLetter: 'b',
    options: ['b', 'd', 'p', 'q'],
    prompt: 'Bé hãy lắng nghe âm mẫu và chọn đúng con chữ vừa nghe nhé!',
    hint: 'Chữ b (bờ) có nét sổ thẳng bên trái và nét cong bên phải phía dưới!',
  },
  {
    id: 'al-2',
    soundToSpeak: 'cờ',
    correctLetter: 'c',
    options: ['c', 'o', 'e', 'u'],
    prompt: 'Bé hãy lắng nghe âm mẫu và chọn đúng con chữ vừa nghe nhé!',
    hint: 'Chữ c (cờ) cong như vầng trăng khuyết!',
  },
  {
    id: 'al-3',
    soundToSpeak: 'đờ',
    correctLetter: 'đ',
    options: ['d', 'đ', 't', 'l'],
    prompt: 'Bé hãy lắng nghe âm mẫu và chọn đúng con chữ vừa nghe nhé!',
    hint: 'Chữ đ có nét gạch ngang trên đầu chữ d!',
  },
];

// TV 3: Ghép chữ với hình ảnh
export interface MatchLetterImageQuestion {
  id: string;
  imageEmoji: string;
  itemName: string;
  correctLetter: string;
  options: string[];
  prompt: string;
  hint: string;
}

export const MATCH_LETTER_IMAGE_QUESTIONS: MatchLetterImageQuestion[] = [
  {
    id: 'ml-1',
    imageEmoji: '🐟',
    itemName: 'Cá',
    correctLetter: 'c',
    options: ['c', 'b', 'm', 'n'],
    prompt: 'Tiếng “cá” bắt đầu bằng âm nào?',
    hint: 'Con hãy đọc chậm tiếng “cá” và nghe kỹ âm đầu tiên phát ra nhé!',
  },
  {
    id: 'ml-2',
    imageEmoji: '🐓',
    itemName: 'Gà',
    correctLetter: 'g',
    options: ['g', 'k', 'h', 'd'],
    prompt: 'Tiếng “gà” bắt đầu bằng âm nào?',
    hint: 'Con hãy đọc chậm tiếng “gà” và nghe kỹ âm đầu tiên phát ra nhé!',
  },
  {
    id: 'ml-3',
    imageEmoji: '🏡',
    itemName: 'Nhà',
    correctLetter: 'nh',
    options: ['nh', 'ng', 'ch', 'th'],
    prompt: 'Tiếng “nhà” bắt đầu bằng âm nào?',
    hint: 'Con hãy đọc chậm tiếng “nhà” và nghe kỹ âm đầu tiên phát ra nhé!',
  },
];

// TV 5: Tìm vần phù hợp (Học vần lớp 1)
export interface FindRhymeQuestion {
  id: string;
  incompleteWord: string; // e.g. "hoa l..."
  meaning: string;
  imageEmoji: string;
  correctRhyme: string;
  options: string[];
  prompt: string;
  hint: string;
}

export const FIND_RHYME_QUESTIONS: FindRhymeQuestion[] = [
  {
    id: 'fr-1',
    incompleteWord: 'hoa l...',
    meaning: 'Loài hoa đẹp, có nhiều cánh mềm và tỏa hương thơm dịu.',
    imageEmoji: '💐',
    correctRhyme: 'an',
    options: ['at', 'an', 'am', 'ap'],
    prompt: 'Quan sát tranh và chọn vần phù hợp điền vào chỗ chấm: “hoa l...”',
    hint: 'Loài hoa đẹp, có nhiều cánh mềm và tỏa hương thơm dịu.',
  },
  {
    id: 'fr-2',
    incompleteWord: 'con v...',
    meaning: 'Con vật có mỏ dẹt, biết bơi dưới ao và kêu cạp cạp.',
    imageEmoji: '🦆',
    correctRhyme: 'ịt',
    options: ['ịch', 'ịt', 'ịn', 'ịm'],
    prompt: 'Quan sát tranh và chọn vần phù hợp điền vào chỗ chấm: “con v...”',
    hint: 'Con vật có mỏ dẹt, biết bơi dưới ao và kêu cạp cạp.',
  },
  {
    id: 'fr-3',
    incompleteWord: 'chuông v...',
    meaning: 'Chiếc chuông màu rực rỡ như ánh nắng, kêu leng keng vui tai.',
    imageEmoji: '🔔',
    correctRhyme: 'àng',
    options: ['àn', 'át', 'àng', 'ành'],
    prompt: 'Quan sát tranh và chọn vần phù hợp điền vào chỗ chấm: “chuông v...”',
    hint: 'Chiếc chuông màu rực rỡ như ánh nắng, kêu leng keng vui tai.',
  },
  {
    id: 'fr-4',
    incompleteWord: 'quả b...',
    meaning: 'Đồ chơi hình tròn, lăn trên sân cỏ để các bạn đá hoặc tung bắt.',
    imageEmoji: '⚽',
    correctRhyme: 'óng',
    options: ['óc', 'óm', 'óp', 'óng'],
    prompt: 'Quan sát tranh và chọn vần phù hợp điền vào chỗ chấm: “quả b...”',
    hint: 'Đồ chơi hình tròn, lăn trên sân cỏ để các bạn đá hoặc tung bắt.',
  },
];

// TV 9: Bắt lỗi chính tả
export interface SpellingQuestion {
  id: string;
  wrongWord: string;
  correctWord: string;
  options: string[];
  prompt: string;
  hint: string;
  ruleExplanation: string;
}

export const SPELLING_QUESTIONS: SpellingQuestion[] = [
  {
    id: 'sp-1',
    wrongWord: 'cẹo mút',
    correctWord: 'kẹo mút',
    options: ['kẹo mút', 'cẹo mút', 'qẹo mút'],
    prompt: 'Từ nào dưới đây viết ĐÚNG CHÍNH TẢ?',
    hint: 'Viết c trước a, ă, â, o, ô, ơ, u, ư. Viết k trước e, ê, i.',
    ruleExplanation: 'Viết c trước a, ă, â, o, ô, ơ, u, ư. Viết k trước e, ê, i.',
  },
  {
    id: 'sp-2',
    wrongWord: 'con ghà',
    correctWord: 'con gà',
    options: ['con gà', 'con ghà'],
    prompt: 'Chọn từ viết đúng chính tả chỉ con vật nuôi gia đình:',
    hint: 'Viết g trước a, ă, â, o, ô, ơ, u, ư. Viết gh trước e, ê, i.',
    ruleExplanation: 'Viết g trước a, ă, â, o, ô, ơ, u, ư. Viết gh trước e, ê, i.',
  },
  {
    id: 'sp-3',
    wrongWord: 'ngỉ ngơi',
    correctWord: 'nghỉ ngơi',
    options: ['nghỉ ngơi', 'ngỉ ngơi'],
    prompt: 'Từ nào viết đúng chính tả:',
    hint: 'Viết ng trước a, ă, â, o, ô, ơ, u, ư. Viết ngh trước e, ê, i.',
    ruleExplanation: 'Viết ng trước a, ă, â, o, ô, ơ, u, ư. Viết ngh trước e, ê, i.',
  },
];

// TV 13: Điền từ vào câu
export interface FillWordSentenceQuestion {
  id: string;
  incompleteSentence: string;
  correctWord: string;
  options: string[];
  prompt: string;
  hint: string;
}

export const FILL_SENTENCE_QUESTIONS: FillWordSentenceQuestion[] = [
  {
    id: 'fws-1',
    incompleteSentence: 'Mặt trời chiếu ánh ... rực rỡ buổi sớm mai.',
    correctWord: 'nắng',
    options: ['nắng', 'mưa', 'gió', 'tối'],
    prompt: 'Chọn từ thích hợp điền vào chỗ trống để câu văn hoàn chỉnh:',
    hint: 'Mặt trời buổi sáng mang lại ánh nắng ấm áp!',
  },
  {
    id: 'fws-2',
    incompleteSentence: 'Chú chim non hót ... trên cành cây.',
    correctWord: 'líu lo',
    options: ['líu lo', 'gầm rú', 'chầm chậm', 'ồ ạt'],
    prompt: 'Chọn từ miêu tả tiếng chim hót:',
    hint: 'Tiếng chim hót líu lo vui tai!',
  },
  {
    id: 'fws-3',
    incompleteSentence: 'Bé giúp mẹ quét ... thật sạch sẽ.',
    correctWord: 'nhà',
    options: ['nhà', 'trời', 'sông', 'mây'],
    prompt: 'Bé giúp mẹ quét gì?',
    hint: 'Quét nhà cho sạch sẽ gọn gàng!',
  },
];

// TV 14: Xếp từ thành câu
export interface ArrangeSentenceQuestion {
  id: string;
  scrambledWords: string[];
  correctSentence: string;
  prompt: string;
  hint: string;
}

export const ARRANGE_SENTENCE_QUESTIONS: ArrangeSentenceQuestion[] = [
  {
    id: 'as-1',
    scrambledWords: ['học', 'Bé', 'chăm', 'chỉ'],
    correctSentence: 'Bé chăm chỉ học',
    prompt: 'Xếp các từ sau thành câu có nghĩa:',
    hint: 'Bắt đầu bằng từ "Bé", tiếp theo là "chăm chỉ học"!',
  },
  {
    id: 'as-2',
    scrambledWords: ['nở', 'Hoa', 'vườn', 'trong'],
    correctSentence: 'Hoa nở trong vườn',
    prompt: 'Xếp các từ sau thành câu văn hoàn chỉnh:',
    hint: 'Chủ ngữ "Hoa", hoạt động "nở", nơi chốn "trong vườn"!',
  },
  {
    id: 'as-3',
    scrambledWords: ['yêu', 'Bé', 'bà', 'rất'],
    correctSentence: 'Bé rất yêu bà',
    prompt: 'Sắp xếp thành câu bày tỏ tình cảm của bé:',
    hint: '"Bé" -> "rất" -> "yêu" -> "bà"!',
  },
];

// TV 17: Thám tử đọc hiểu
export interface ReadingComprehensionQuestion {
  id: string;
  passageText: string;
  questionText: string;
  options: string[];
  correctAnswer: string;
  prompt: string;
  hint: string;
}

export const READING_QUESTIONS: ReadingComprehensionQuestion[] = [
  {
    id: 'rc-1',
    passageText: 'Nam có một chú cún con rất ngoan. Chú cún có bộ lông màu vàng và đôi tai vểnh.',
    questionText: 'Chú cún con của bạn Nam có bộ lông màu gì?',
    options: ['Màu vàng', 'Màu đen', 'Màu trắng', 'Màu nâu'],
    correctAnswer: 'Màu vàng',
    prompt: 'Đọc đoạn văn ngắn và trả lời câu hỏi:',
    hint: 'Đọc kỹ câu thứ hai: "Chú cún có bộ lông màu vàng..."!',
  },
  {
    id: 'rc-2',
    passageText: 'Hôm nay là Chủ nhật. Mai được mẹ đưa đi công viên ngắm hoa và chơi đu quay.',
    questionText: 'Mẹ đưa bạn Mai đi đâu vào ngày Chủ nhật?',
    options: ['Đi công viên', 'Đi siêu thị', 'Đi biển', 'Đi sở thú'],
    correctAnswer: 'Đi công viên',
    prompt: 'Đọc đoạn văn và chọn đáp án chính xác:',
    hint: 'Câu văn ghi rõ: "Mai được mẹ đưa đi công viên..."!',
  },
];

// ======================= THÊM BÀI TẬP BỔ SUNG MÔN TOÁN =======================

// Math 3: Ghép số với nhóm đồ vật (3 nhóm đồ vật - 3 thẻ số xáo trộn)
export interface GroupMatchItem {
  emoji: string;
  label: string;
  count: number;
}

export interface GroupMatchQuestion {
  id: string;
  itemsEmoji: string;
  count: number;
  label: string;
  options: number[];
  prompt: string;
  hint: string;
  groups?: GroupMatchItem[];
}

export const MATH_GROUP_MATCH_QUESTIONS: GroupMatchQuestion[] = [
  {
    id: 'gm-1',
    itemsEmoji: '🐠',
    count: 7,
    label: 'con cá vàng',
    options: [4, 7, 9],
    prompt: 'Bé hãy đếm mỗi nhóm rồi ghép đúng 3 thẻ số vào ô trống nhé!',
    hint: 'Bé đếm lần lượt từng nhóm đồ vật rồi kéo hoặc chạm thẻ số vào ô trống bên cạnh nhé!',
    groups: [
      { emoji: '🐠', label: 'con cá vàng', count: 7 },
      { emoji: '🍎', label: 'quả táo đỏ', count: 4 },
      { emoji: '⭐', label: 'ngôi sao vàng', count: 9 },
    ],
  },
  {
    id: 'gm-2',
    itemsEmoji: '🍓',
    count: 8,
    label: 'quả dâu tây',
    options: [3, 6, 8],
    prompt: 'Bé hãy đếm mỗi nhóm rồi ghép đúng 3 thẻ số vào ô trống nhé!',
    hint: 'Bé đếm từng nhóm từ trên xuống dưới rồi ghép thẻ số tương ứng vào ô trống nhé!',
    groups: [
      { emoji: '🍓', label: 'quả dâu tây', count: 8 },
      { emoji: '🐝', label: 'chú ong vàng', count: 3 },
      { emoji: '🌻', label: 'bông hoa hướng dương', count: 6 },
    ],
  },
  {
    id: 'gm-3',
    itemsEmoji: '⭐',
    count: 9,
    label: 'ngôi sao',
    options: [5, 9, 10],
    prompt: 'Bé hãy đếm mỗi nhóm rồi ghép đúng 3 thẻ số vào ô trống nhé!',
    hint: 'Bé đếm kỹ từng nhóm hình rồi ghép đúng cả 3 thẻ số bên dưới vào 3 ô trống nhé!',
    groups: [
      { emoji: '⭐', label: 'ngôi sao', count: 9 },
      { emoji: '🎈', label: 'quả bóng bay', count: 5 },
      { emoji: '🍪', label: 'chiếc bánh quy', count: 10 },
    ],
  },
];

// Math 9: Tìm phép tính đúng
export interface EquationChoiceQuestion {
  id: string;
  story: string;
  icon: string;
  correctEquation: string;
  options: string[];
  prompt: string;
  hint: string;
}

export const MATH_EQUATION_CHOICE_QUESTIONS: EquationChoiceQuestion[] = [
  {
    id: 'ec-1',
    story: 'Có 30 chú ong vàng, sau đó có thêm 15 chú ong nữa cùng bay tới làm mật.',
    icon: '🐝',
    correctEquation: '30 + 15 = 45',
    options: ['30 + 15 = 45', '30 - 15 = 15', '30 + 5 = 35', '45 - 30 = 10'],
    prompt: 'Chọn phép tính đúng để tìm tổng số chú ong:',
    hint: 'Có thêm nghĩa là bé làm phép tính cộng (+) giữa số ong ban đầu và số ong mới tới nhé!',
  },
  {
    id: 'ec-2',
    story: 'Bác nông dân hái được 48 bắp ngô, bác đem bán đi 18 bắp ngô.',
    icon: '🌽',
    correctEquation: '48 - 18 = 30',
    options: ['48 - 18 = 30', '48 + 18 = 66', '48 - 8 = 40', '18 + 30 = 50'],
    prompt: 'Phép tính nào tìm số bắp ngô còn lại?',
    hint: 'Bán đi thì số bắp ngô giảm xuống, bé hãy làm phép tính trừ (-) giữa số bắp ban đầu và số bắp đã bán nhé!',
  },
];

// Math 11: Giải toán qua tranh
export interface PictureWordMathQuestion {
  id: string;
  imageEmoji: string;
  story: string;
  question: string;
  correctAnswer: number;
  options: number[];
  prompt: string;
  hint: string;
}

export const MATH_PICTURE_WORD_QUESTIONS: PictureWordMathQuestion[] = [
  {
    id: 'pwm-1',
    imageEmoji: '🦆',
    story: 'Trong ao đang có 25 chú vịt bơi, lát sau có thêm 4 chú vịt nhảy xuống ao.',
    question: 'Hỏi trong ao có tất cả bao nhiêu chú vịt?',
    correctAnswer: 29,
    options: [27, 28, 29, 30],
    prompt: 'Bé hãy đọc bài toán tranh và chọn đáp số đúng:',
    hint: 'Bé lấy số vịt ban đầu trong ao cộng thêm số vịt mới nhảy xuống ao nhé!',
  },
  {
    id: 'pwm-2',
    imageEmoji: '🍎',
    story: 'Đĩa quả có 36 quả táo, cả nhà cùng ăn hết 6 quả táo.',
    question: 'Hỏi trên đĩa còn lại bao nhiêu quả táo?',
    correctAnswer: 30,
    options: [26, 30, 32, 42],
    prompt: 'Chọn đáp số đúng cho bài toán tranh:',
    hint: 'Ăn hết tức là bớt đi, bé lấy số táo ban đầu trừ đi số táo đã ăn nhé!',
  },
];

// Math 12: Chinh phục thử thách Toán
export const MATH_CHALLENGE_QUESTIONS = [
  {
    id: 'mc-1',
    prompt: 'Số tròn chục lớn nhất có 2 chữ số là số nào?',
    correctAnswer: 90,
    options: [80, 90, 99, 100],
    hint: 'Bé đếm các số tròn chục có 2 chữ số: 10, 20, 30... đến số tròn chục lớn nhất trước 100 nhé!',
  },
  {
    id: 'mc-2',
    prompt: 'Số liền sau của số 79 là số nào?',
    correctAnswer: 80,
    options: [78, 80, 81, 89],
    hint: 'Muốn tìm số liền sau, bé lấy số đó cộng thêm 1 đơn vị (đếm tiếp 1 bước) nhé!',
  },
];

// Math 14: Chuyến tàu số đến 100
export const MATH_TRAIN_100_QUESTIONS = [
  {
    id: 't100-1',
    prompt: 'Số liền trước của số 60 là số nào?',
    correctAnswer: 59,
    options: [58, 59, 61, 69],
    hint: 'Muốn tìm số liền trước, bé lấy số đó bớt đi 1 đơn vị (đếm lùi 1 bước) nhé!',
  },
  {
    id: 't100-2',
    prompt: 'Số liền sau của số 99 là số nào?',
    correctAnswer: 100,
    options: [98, 99, 100, 101],
    hint: 'Bé hãy đếm tiếp 1 đơn vị ngay sau số 99 xem đến số nào nhé!',
  },
];

// Math 15: Bé làm kiến trúc sư - Nhận biết hình khối
export const MATH_3D_SHAPES_QUESTIONS = [
  {
    id: 'shape-1',
    targetShapeName: 'Khối lập phương',
    icon: '',
    hasCardOptions: true,
    options: [
      { emoji: '🎲', label: 'Con xúc xắc' },
      { emoji: '⚽', label: 'Quả bóng đá' },
      { emoji: '🥫', label: 'Lon sữa bột' },
      { emoji: '📐', label: 'Thước ê-ke' },
    ],
    correctIndex: 0,
    prompt: 'Đồ vật nào dưới đây có dạng khối lập phương?',
    hint: 'Con hãy quan sát hình dạng các đồ vật và tìm vật có 6 mặt đều là hình vuông bằng nhau nhé!',
    explanation: 'Đúng rồi! Con xúc xắc có 6 mặt đều là hình vuông bằng nhau nên có dạng khối lập phương.',
  },
  {
    id: 'shape-2',
    targetShapeName: 'Khối hộp chữ nhật',
    icon: '📦',
    hasCardOptions: true,
    options: [
      { emoji: '🎁', label: 'Hộp quà chữ nhật' },
      { emoji: '🍽️', label: 'Chiếc đĩa sứ' },
      { emoji: '🍉', label: 'Quả dưa hấu' },
      { emoji: '⚠️', label: 'Biển báo giao thông' },
    ],
    correctIndex: 0,
    prompt: 'Đồ vật nào có dạng KHỐI HỘP CHỮ NHẬT?',
    hint: 'Bé hãy tìm đồ vật có các mặt là hình chữ nhật nhé!',
    explanation: 'Đúng rồi! Hộp quà chữ nhật có các mặt là hình chữ nhật nên có dạng khối hộp chữ nhật.',
  },
];

// Math 19: Robot tìm đường
export const MATH_ROBOT_PATH_QUESTIONS = [
  {
    id: 'rp-1',
    prompt: 'Tổ ong mật đang ở BÊN PHẢI chú Ong Vàng. Ong Vàng cần bay sang hướng nào?',
    situation: 'Tổ ong mật đang ở BÊN PHẢI chú Ong Vàng',
    icon: '➡️',
    options: ['Sang trái', 'Sang phải', 'Đi thẳng lên', 'Lùi lại'],
    correctAnswer: 'Sang phải',
    hint: 'Bé giơ tay cầm bút lên để xác định phía đó và chọn hướng tương ứng nhé!',
  },
  {
    id: 'rp-2',
    prompt: 'Bông hoa hướng dương ở PHÍA TRƯỚC mặt Ong Vàng. Ong Vàng đi hướng nào?',
    situation: 'Bông hoa ở PHÍA TRƯỚC',
    icon: '⬆️',
    options: ['Tiến về phía trước', 'Đi lùi phía sau', 'Rẽ trái', 'Rẽ phải'],
    correctAnswer: 'Tiến về phía trước',
    hint: 'Bé quan sát vị trí bông hoa so với mặt Ong Vàng để chọn hướng đi phù hợp nhé!',
  },
];

// ======================= THÊM BÀI TẬP BỔ SUNG MÔN TIẾNG VIỆT =======================

// TV 6: Chọn tiếng có vần đã học
export const TV_RHYME_CHOICE_QUESTIONS = [
  {
    id: 'rc-q1',
    targetRhyme: 'ong',
    prompt: 'Tiếng nào dưới đây chứa vần "ong"?',
    options: ['con ong', 'bông hoa', 'cây chuối', 'con mèo'],
    correctAnswer: 'con ong',
    hint: 'Tiếng "ong" có âm o đứng trước, âm ng đứng sau!',
  },
  {
    id: 'rc-q2',
    targetRhyme: 'ang',
    prompt: 'Tìm từ có tiếng chứa vần "ang":',
    options: ['ngôi sao', 'ánh trăng sáng', 'dòng suối', 'búp sen'],
    correctAnswer: 'ánh trăng sáng',
    hint: 'Tiếng "sáng" gồm s-ang-sắc!',
  },
];

// TV 7: Dấu thanh kỳ diệu
export const TV_TONE_QUESTIONS = [
  {
    id: 'tone-1',
    baseWord: 'ca',
    targetMeaning: 'Con vật sống dưới nước, có vây và đuôi',
    options: ['cá (dấu sắc)', 'cà (dấu huyền)', 'cả (dấu hỏi)', 'cạ (dấu nặng)'],
    correctAnswer: 'cá (dấu sắc)',
    prompt: 'Thêm dấu thanh vào tiếng “ca” để được tiếng chỉ con vật sống dưới nước, có vây và đuôi.',
    hint: 'Con hãy thử ghép từng dấu thanh vào tiếng “ca” rồi đọc nhẩm xem tiếng nào đúng nhé!',
  },
  {
    id: 'tone-2',
    baseWord: 'ba',
    targetMeaning: 'Người sinh ra bố hoặc mẹ của em',
    options: ['bà (dấu huyền)', 'bá (dấu sắc)', 'bả (dấu hỏi)', 'bạ (dấu nặng)'],
    correctAnswer: 'bà (dấu huyền)',
    prompt: 'Thêm dấu thanh vào tiếng “ba” để được tiếng chỉ người sinh ra bố hoặc mẹ của em.',
    hint: 'Con hãy thử ghép từng dấu thanh vào tiếng “ba” rồi đọc nhẩm xem tiếng nào đúng nhé!',
  },
];

// TV 8: Bé vui ghép tiếng
export const TV_SPELLING_MACHINE_QUESTIONS: Array<{
  id: string;
  firstSound: string;
  rhyme: string;
  tone: string;
  result: string;
  options: string[];
  prompt: string;
  hint: string;
  imageEmoji?: string;
}> = [
  {
    id: 'sm-1',
    firstSound: 'b',
    rhyme: 'an',
    tone: 'hỏi',
    result: 'bản',
    options: ['bàn', 'bản', 'bán', 'bạn'],
    prompt: 'Bé hãy ghép các âm và dấu thanh để tạo thành tiếng đúng nhé!',
    hint: 'Con hãy ghép âm đầu “b” với vần “an”, rồi thêm dấu hỏi để tìm tiếng đúng nhé!',
    imageEmoji: '🗺️',
  },
  {
    id: 'sm-2',
    firstSound: 'm',
    rhyme: 'ưa',
    tone: 'không dấu',
    result: 'mưa',
    options: ['múa', 'mùa', 'mưa', 'mựa'],
    prompt: 'Bé hãy ghép các âm và dấu thanh để tạo thành tiếng đúng nhé!',
    hint: 'Con hãy ghép âm đầu “m” với vần “ưa”, không thêm dấu thanh để tìm tiếng đúng nhé!',
    imageEmoji: '🌧️',
  },
];

// TV 11: Lật mảnh ghép đoán từ
export const TV_PUZZLE_WORD_QUESTIONS = [
  {
    id: 'pw-1',
    imageEmoji: '🌈',
    clue: 'Hiện tượng lung linh nhiều màu sắc sau cơn mưa',
    correctAnswer: 'cầu vồng',
    options: ['cầu vồng', 'mặt trời', 'đám mây', 'gió lốc'],
    prompt: 'Mảnh ghép hé lộ bức tranh thiên nhiên tuyệt đẹp. Bé đoán xem đây là gì?',
    hint: 'Có 7 sắc màu rực rỡ sau cơn mưa: cầu vồng!',
  },
  {
    id: 'pw-2',
    imageEmoji: '🎒',
    clue: 'Đồ vật bé đeo sau lưng mỗi ngày đến trường',
    correctAnswer: 'cặp sách',
    options: ['cặp sách', 'hộp bút', 'bàn học', 'chiếc mũ'],
    prompt: 'Mảnh ghép mở ra người bạn thân thiết của học sinh lớp 1:',
    hint: 'Bé đựng sách vở mang đi học: chiếc cặp sách!',
  },
];

// TV 12: Tìm từ theo tranh
export const TV_PICTURE_WORD_QUESTIONS = [
  {
    id: 'piw-1',
    imageEmoji: '🌻',
    options: ['Hoa hướng dương', 'Hoa hồng', 'Hoa sen', 'Hoa đào'],
    correctAnswer: 'Hoa hướng dương',
    prompt: 'Quan sát tranh và chọn tên loài hoa luôn hướng về mặt trời:',
    hint: 'Loài hoa cánh vàng rực rỡ hướng về phía mặt trời: Hoa hướng dương!',
  },
  {
    id: 'piw-2',
    imageEmoji: '🚲',
    options: ['Xe đạp', 'Xe máy', 'Ô tô', 'Tàu hỏa'],
    correctAnswer: 'Xe đạp',
    prompt: 'Bức tranh vẽ phương tiện giao thông nào?',
    hint: 'Bé dùng hai chân để đạp pê-đan: Xe đạp!',
  },
];

// TV 15: Luyện đọc câu ngắn
export const TV_READING_SENTENCE_QUESTIONS = [
  {
    id: 'rs-1',
    sentence: 'Mặt trời mọc đỏ rực ở đằng đông.',
    options: ['Mặt trời', 'Mặt trăng', 'Đám mây', 'Ngôi sao'],
    correctAnswer: 'Mặt trời',
    prompt: 'Bé lắng nghe Ong Vàng đọc mẫu và chọn từ đứng đầu câu:',
    hint: 'Câu bắt đầu bằng từ "Mặt trời"!',
  },
  {
    id: 'rs-2',
    sentence: 'Mùa xuân đến, muôn hoa đua nở khoe sắc.',
    options: ['Mùa xuân', 'Mùa hè', 'Mùa thu', 'Mùa đông'],
    correctAnswer: 'Mùa xuân',
    prompt: 'Câu văn nói về mùa nào trong năm?',
    hint: 'Mùa xuân ấm áp, hoa mai hoa đào nở rộ!',
  },
];

// TV 16: Vượt thử thách Tiếng Việt
export const TV_CHALLENGE_QUESTIONS = [
  {
    id: 'tvc-1',
    prompt: 'Chữ cái nào đứng đầu trong bảng chữ cái tiếng Việt?',
    correctAnswer: 'A',
    options: ['A', 'Ă', 'Â', 'B'],
    hint: 'Chữ A là chữ cái đầu tiên!',
  },
  {
    id: 'tvc-2',
    prompt: 'Tiếng "ong" có bao nhiêu chữ cái?',
    correctAnswer: '3 chữ cái',
    options: ['2 chữ cái', '3 chữ cái', '4 chữ cái', '5 chữ cái'],
    hint: 'Gồm chữ o, chữ n, chữ g -> Có 3 chữ cái!',
  },
];

// TV 18: Tai nghe tinh tường (Lắng nghe & trả lời)
export const TV_LISTENING_STORY_QUESTIONS = [
  {
    id: 'ls-1',
    audioText: 'Mỗi buổi sáng, chú Ong Vàng thức dậy thật sớm, bay đến vườn hoa để tìm mật ngọt giúp ích cho đời.',
    question: 'Buổi sáng thức dậy, chú Ong Vàng bay đi đâu?',
    options: ['Đến vườn hoa', 'Về tổ ngủ', 'Ra bờ sông', 'Lên đỉnh núi'],
    correctAnswer: 'Đến vườn hoa',
    prompt: 'Bấm nghe câu chuyện của Ong Vàng và chọn đáp án đúng nhé:',
    hint: 'Ong Vàng bay đến vườn hoa ngát hương thơm để tìm mật ngọt!',
  },
];

// TV 19: Sắp xếp tranh kể chuyện
export const TV_STORY_ORDER_QUESTIONS = [
  {
    id: 'so-1',
    title: 'Câu chuyện: Hạt đỗ nảy mầm',
    steps: [
      { num: '1', desc: 'Gieo hạt đỗ xuống đất ẩm 🌱' },
      { num: '2', desc: 'Tưới nước, mầm xanh nhú lên 🌿' },
      { num: '3', desc: 'Cây đỗ ra hoa và kết trái 🌸' },
    ],
    prompt: 'Bước đầu tiên để trồng cây đỗ là bước nào?',
    options: ['Gieo hạt đỗ xuống đất', 'Tưới nước cho mầm', 'Hái quả đỗ chín'],
    correctAnswer: 'Gieo hạt đỗ xuống đất',
    hint: 'Đầu tiên chúng ta phải gieo hạt xuống đất thì hạt mới mọc thành cây!',
  },
];

// TV 20: Bưu thiếp yêu thương
export const TV_POSTCARD_QUESTIONS = [
  {
    id: 'pc-1',
    receiver: 'Cô giáo yêu quý',
    prompt: 'Bé hãy chọn câu chúc ấm áp nhất gửi đến Cô giáo nhân ngày Nhà giáo Việt Nam 20/11 nhé:',
    options: [
      'Em kính chúc cô luôn vui vẻ và mạnh khỏe!',
      'Hôm nay trời nhiều mây.',
      'Cây cối trong sân trường rất xanh tốt.',
    ],
    correctAnswer: 'Em kính chúc cô luôn vui vẻ và mạnh khỏe!',
    hint: 'Lời chúc bày tỏ lòng biết ơn và lời chúc sức khỏe đến cô giáo!',
  },
];

