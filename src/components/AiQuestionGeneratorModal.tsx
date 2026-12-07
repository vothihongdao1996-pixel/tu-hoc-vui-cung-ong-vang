import React, { useState } from 'react';
import { Sparkles, Check, RefreshCw, BookOpen, BrainCircuit, CheckCircle2, AlertCircle } from 'lucide-react';
import { Subject, DifficultyLevel, QuestionItem, Semester } from '../types';
import { saveCustomQuestion } from '../utils/storage';
import { sound } from '../utils/sound';

interface AiQuestionGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onQuestionsAdded?: () => void;
}

const getDefaultTopicForSelection = (subj: Subject, sem: Semester): string => {
  if (subj === 'math') {
    return sem === 'hk1'
      ? 'Phép cộng, trừ phạm vi 10 (Tuần 11 – HK I)'
      : 'Số đến 100 & phép tính không nhớ (Tuần 25 – HK II)';
  }
  return sem === 'hk1'
    ? 'Vần an, at (Tuần 12 – HK I)'
    : 'Đọc hiểu & mở rộng vốn từ (Tuần 24 – HK II)';
};

export const AiQuestionGeneratorModal: React.FC<AiQuestionGeneratorModalProps> = ({
  isOpen,
  onClose,
  onQuestionsAdded,
}) => {
  const [subject, setSubject] = useState<Subject>('vietnamese');
  const [semester, setSemester] = useState<Semester>('hk1');
  const [topic, setTopic] = useState('Vần an, at (Tuần 12 – HK I)');
  const [level, setLevel] = useState<DifficultyLevel>(2);
  const [quantity, setQuantity] = useState(3);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedDrafts, setGeneratedDrafts] = useState<QuestionItem[]>([]);
  const [approvedIds, setApprovedIds] = useState<string[]>([]);
  const [statusMsg, setStatusMsg] = useState('');

  if (!isOpen) return null;

  // Curated educational AI recommendation generation engine specifically tuned for Vietnamese GDPT 2018 Grade 1
  const handleGenerate = () => {
    setIsGenerating(true);
    setStatusMsg('');
    sound.playPop();

    setTimeout(() => {
      const results: QuestionItem[] = [];

      if (subject === 'vietnamese') {
        const templates =
          semester === 'hk1'
            ? [
                {
                  gameId: 'tv-5',
                  promptText: 'Bé hãy tìm tiếng có chứa vần "an" trong các từ sau:',
                  hint: 'Vần "an" gồm âm a đứng trước, âm n đứng sau (ví dụ: cái bàn, hoa lan)!',
                  data: {
                    targetRhyme: 'an',
                    options: ['cái bàn', 'quả ớt', 'con vịt', 'con cá'],
                    correctAnswer: 'cái bàn',
                    meaning: 'bàn học của bé',
                    semester: 'hk1',
                    week: 12,
                  },
                },
                {
                  gameId: 'tv-4',
                  promptText: 'Điền vần còn thiếu vào chỗ trống: "hoa l... (bông hoa lan thơm ngát)"',
                  hint: 'Bé ghép vần "an" vào âm đầu "l": l - an - lan!',
                  data: {
                    targetRhyme: 'an',
                    options: ['an', 'at', 'am', 'ap'],
                    correctAnswer: 'an',
                    wordComplete: 'hoa lan',
                    semester: 'hk1',
                    week: 12,
                  },
                },
                {
                  gameId: 'tv-8',
                  promptText: 'Chọn từ viết đúng chính tả chỉ đồ vật gia đình:',
                  hint: 'Quy tắc chính tả: vần "at" trong cái bát!',
                  data: {
                    options: ['cái bát', 'cái bác', 'cái báp'],
                    correctAnswer: 'cái bát',
                    semester: 'hk1',
                    week: 13,
                  },
                },
                {
                  gameId: 'tv-8',
                  promptText: 'Chọn từ viết đúng quy tắc chính tả c / k:',
                  hint: 'Âm k luôn đi với các nguyên âm i, e, ê!',
                  data: {
                    options: ['cái kéo', 'cái céo', 'kái kéo'],
                    correctAnswer: 'cái kéo',
                    semester: 'hk1',
                    week: 5,
                  },
                },
              ]
            : [
                {
                  gameId: 'tv-17',
                  promptText: 'Đọc câu ngắn sau và cho biết bạn Nam làm gì: "Nam xếp dọn bàn học thật gọn gàng."',
                  hint: 'Bé đọc kỹ câu văn: Nam xếp dọn bàn học!',
                  data: {
                    options: ['Dọn bàn học', 'Đi bơi', 'Xem tivi'],
                    correctAnswer: 'Dọn bàn học',
                    semester: 'hk2',
                    week: 24,
                  },
                },
                {
                  gameId: 'tv-18',
                  promptText: 'Chọn từ trái nghĩa với từ "cao" trong các từ sau:',
                  hint: 'Trái nghĩa với "cao" là "thấp"!',
                  data: {
                    options: ['thấp', 'dài', 'rộng', 'nhanh'],
                    correctAnswer: 'thấp',
                    semester: 'hk2',
                    week: 26,
                  },
                },
                {
                  gameId: 'tv-13',
                  promptText: 'Điền từ thích hợp vào chỗ trống: "Em chăm chỉ ... bài mỗi tối."',
                  hint: 'Em chăm chỉ học bài mỗi tối!',
                  data: {
                    options: ['học', 'ngủ', 'chạy'],
                    correctAnswer: 'học',
                    semester: 'hk2',
                    week: 23,
                  },
                },
                {
                  gameId: 'tv-14',
                  promptText: 'Từ nào sau đây chỉ nghề nghiệp giúp chữa bệnh cho mọi người?',
                  hint: 'Người khám và chữa bệnh ở bệnh viện là bác sĩ!',
                  data: {
                    options: ['bác sĩ', 'học sinh', 'cầu thủ'],
                    correctAnswer: 'bác sĩ',
                    semester: 'hk2',
                    week: 28,
                  },
                },
              ];

        for (let i = 0; i < Math.min(quantity, templates.length); i++) {
          results.push({
            id: `ai-tv-${semester}-${Date.now()}-${i}`,
            gameId: templates[i].gameId,
            subject: 'vietnamese',
            level,
            topic,
            promptText: templates[i].promptText,
            hint: templates[i].hint,
            data: templates[i].data,
            explanation:
              semester === 'hk1'
                ? 'Nội dung bám sát Học kì I (Tuần 1–18) – Tiếng Việt lớp 1 KNTT.'
                : 'Nội dung bám sát Học kì II (Tuần 19–35) – Tiếng Việt lớp 1 KNTT.',
          });
        }
      } else {
        // Math templates strictly separated by semester
        const mathTemplates =
          semester === 'hk1'
            ? [
                {
                  gameId: 'math-5',
                  promptText: 'Tính kết quả phép cộng trong phạm vi 10: 6 + 3 = ?',
                  hint: 'Đếm thêm 3 bắt đầu từ 6: 7, 8, 9. Vậy 6 + 3 = 9!',
                  data: {
                    options: [8, 9, 10, 7],
                    correctAnswer: 9,
                    semester: 'hk1',
                    week: 11,
                  },
                },
                {
                  gameId: 'math-6',
                  promptText: 'Tính kết quả phép trừ trong phạm vi 10: 10 - 4 = ?',
                  hint: 'Đếm lùi 4 đơn vị từ 10: 9, 8, 7, 6. Vậy 10 - 4 = 6!',
                  data: {
                    options: [5, 6, 7, 4],
                    correctAnswer: 6,
                    semester: 'hk1',
                    week: 13,
                  },
                },
                {
                  gameId: 'math-2',
                  promptText: 'Số liền sau của số 7 là số nào?',
                  hint: 'Số liền sau hơn số đã cho 1 đơn vị: 7 + 1 = 8!',
                  data: {
                    options: [6, 8, 9, 5],
                    correctAnswer: 8,
                    semester: 'hk1',
                    week: 4,
                  },
                },
                {
                  gameId: 'math-12',
                  promptText: 'Lan có 5 bông hoa, mẹ tặng Lan thêm 3 bông hoa nữa. Hỏi Lan có tất cả mấy bông hoa?',
                  hint: 'Gộp lại ta làm phép cộng: 5 + 3 = 8 bông hoa!',
                  data: {
                    options: [7, 8, 9, 6],
                    correctAnswer: 8,
                    semester: 'hk1',
                    week: 15,
                  },
                },
              ]
            : [
                {
                  gameId: 'math-13',
                  promptText: 'Số liền sau của số 49 là số nào?',
                  hint: 'Số liền sau hơn số đã cho 1 đơn vị: 49 + 1 = 50!',
                  data: {
                    options: [48, 50, 51, 60],
                    correctAnswer: 50,
                    semester: 'hk2',
                    week: 23,
                  },
                },
                {
                  gameId: 'math-14',
                  promptText: 'Số 68 gồm mấy chục và mấy đơn vị?',
                  hint: 'Chữ số 6 ở hàng chục, chữ số 8 ở hàng đơn vị (6 chục và 8 đơn vị)!',
                  data: {
                    options: ['6 chục và 8 đơn vị', '8 chục và 6 đơn vị', '60 chục và 8 đơn vị'],
                    correctAnswer: '6 chục và 8 đơn vị',
                    semester: 'hk2',
                    week: 23,
                  },
                },
                {
                  gameId: 'math-21',
                  promptText: 'Mẹ mua 35 quả cam, mẹ biếu bà 12 quả cam. Hỏi mẹ còn lại bao nhiêu quả cam?',
                  hint: 'Lấy 35 trừ 12: trừ hàng đơn vị 5 - 2 = 3; trừ hàng chục 3 - 1 = 2. Còn lại 23 quả!',
                  data: {
                    options: [23, 25, 47, 22],
                    correctAnswer: 23,
                    semester: 'hk2',
                    week: 28,
                  },
                },
                {
                  gameId: 'math-17',
                  promptText: 'Đồng hồ chỉ kim ngắn vào số 8, kim dài vào số 12. Hỏi là mấy giờ đúng?',
                  hint: 'Kim dài chỉ số 12, kim ngắn chỉ số nào thì đó là bấy nhiêu giờ đúng!',
                  data: {
                    options: ['8 giờ đúng', '12 giờ đúng', '7 giờ đúng'],
                    correctAnswer: '8 giờ đúng',
                    semester: 'hk2',
                    week: 30,
                  },
                },
              ];

        for (let i = 0; i < Math.min(quantity, mathTemplates.length); i++) {
          results.push({
            id: `ai-math-${semester}-${Date.now()}-${i}`,
            gameId: mathTemplates[i].gameId,
            subject: 'math',
            level,
            topic,
            promptText: mathTemplates[i].promptText,
            hint: mathTemplates[i].hint,
            data: mathTemplates[i].data,
            explanation:
              semester === 'hk1'
                ? 'Bám sát Học kì I (Tuần 1–18): Số và phép tính phạm vi 10 – Toán lớp 1 KNTT.'
                : 'Bám sát Học kì II (Tuần 19–35): Số đến 100 và phép tính không nhớ – Toán lớp 1 KNTT.',
          });
        }
      }

      setGeneratedDrafts(results);
      setApprovedIds([]);
      setIsGenerating(false);
      sound.playCorrect();
    }, 600);
  };

  const handleApproveDraft = (q: QuestionItem) => {
    saveCustomQuestion(q);
    setApprovedIds((prev) => [...prev, q.id]);
    sound.playCorrect();
    if (onQuestionsAdded) onQuestionsAdded();
  };

  const handleApproveAll = () => {
    generatedDrafts.forEach((q) => {
      if (!approvedIds.includes(q.id)) {
        saveCustomQuestion(q);
      }
    });
    setApprovedIds(generatedDrafts.map((q) => q.id));
    setStatusMsg(`Đã duyệt và thêm thành công ${generatedDrafts.length} câu hỏi vào ngân hàng!`);
    sound.playVictory();
    if (onQuestionsAdded) onQuestionsAdded();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-gradient-to-b from-amber-50 to-white rounded-3xl p-6 sm:p-8 shadow-2xl border-4 border-amber-300 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between pb-4 border-b border-amber-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-indigo-600 text-white flex items-center justify-center shadow-md">
              <BrainCircuit className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-800">AI Gợi Ý Bài Tập</h2>
              <p className="text-xs text-slate-500 font-medium">
                Công cụ hỗ trợ giáo viên xây dựng ngân hàng câu hỏi phân hóa GDPT 2018
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center font-bold"
          >
            ✕
          </button>
        </div>

        {/* AI Selection Parameters */}
        <div className="py-5 space-y-4">
          <div className="p-3 bg-amber-50 rounded-2xl border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span>
              <strong>Nguyên tắc sư phạm:</strong> AI chỉ đóng vai trò trợ lý đề xuất bản nháp. Giáo viên bắt buộc phải kiểm duyệt nội dung trước khi xuất bản cho học sinh luyện tập.
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Subject */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">MÔN HỌC</label>
              <select
                value={subject}
                onChange={(e) => {
                  const nextSubject = e.target.value as Subject;
                  setSubject(nextSubject);
                  setTopic(getDefaultTopicForSelection(nextSubject, semester));
                }}
                className="w-full px-3 py-2.5 rounded-xl border border-amber-300 bg-white font-semibold text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
              >
                <option value="vietnamese">Tiếng Việt Lớp 1</option>
                <option value="math">Toán Học Lớp 1</option>
              </select>
            </div>

            {/* Semester */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">HỌC KÌ (KNTT 2026–2027)</label>
              <select
                value={semester}
                onChange={(e) => {
                  const nextSem = e.target.value as Semester;
                  setSemester(nextSem);
                  setTopic(getDefaultTopicForSelection(subject, nextSem));
                }}
                className="w-full px-3 py-2.5 rounded-xl border border-amber-300 bg-white font-semibold text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
              >
                <option value="hk1">Học kì I (Tuần 1–18)</option>
                <option value="hk2">Học kì II (Tuần 19–35)</option>
              </select>
            </div>

            {/* Difficulty Level */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">MỨC ĐỘ PHÂN HÓA</label>
              <select
                value={level}
                onChange={(e) => setLevel(Number(e.target.value) as DifficultyLevel)}
                className="w-full px-3 py-2.5 rounded-xl border border-amber-300 bg-white font-semibold text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
              >
                <option value={1}>Mức 1 – Nhận biết (Trực quan, rõ ràng)</option>
                <option value={2}>Mức 2 – Thông hiểu (Phối hợp kiến thức)</option>
                <option value={3}>Mức 3 – Vận dụng (Tình huống thực tế)</option>
              </select>
            </div>

            {/* Topic */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">CHỦ ĐỀ / VẦN MỤC TIÊU</label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Ví dụ: Vần uông, uôc hoặc Số đến 100..."
                className="w-full px-3 py-2.5 rounded-xl border border-amber-300 bg-white font-semibold text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
            </div>

            {/* Quantity */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">SỐ LƯỢNG CÂU GỢI Ý</label>
              <select
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="w-full px-3 py-2.5 rounded-xl border border-amber-300 bg-white font-semibold text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
              >
                <option value={2}>2 câu hỏi</option>
                <option value={3}>3 câu hỏi</option>
                <option value={4}>4 câu hỏi</option>
              </select>
            </div>
          </div>

          <button
            type="button"
            onClick={handleGenerate}
            disabled={isGenerating}
            className="w-full py-3 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 hover:from-amber-600 hover:to-amber-600 text-amber-950 font-black text-sm shadow-md transition-all flex items-center justify-center gap-2 btn-game-3d"
          >
            {isGenerating ? (
              <RefreshCw className="w-5 h-5 animate-spin" />
            ) : (
              <Sparkles className="w-5 h-5 text-amber-900" />
            )}
            {isGenerating ? 'AI Đang Soạn Bản Nháp Sư Phạm...' : 'TẠO ĐỀ XUẤT CÂU HỎI BẰNG AI'}
          </button>

          {/* Generated Drafts List */}
          {generatedDrafts.length > 0 && (
            <div className="space-y-3 pt-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Bản nháp do AI đề xuất ({generatedDrafts.length} câu):
                </span>
                <button
                  type="button"
                  onClick={handleApproveAll}
                  className="text-xs font-bold text-emerald-700 bg-emerald-100 hover:bg-emerald-200 px-3 py-1 rounded-full transition-colors"
                >
                  Duyệt tất cả câu hỏi
                </button>
              </div>

              {generatedDrafts.map((draft, idx) => {
                const isApproved = approvedIds.includes(draft.id);
                return (
                  <div
                    key={draft.id}
                    className={`p-4 rounded-2xl border-2 transition-all ${
                      isApproved ? 'bg-emerald-50/70 border-emerald-300' : 'bg-white border-slate-200 shadow-sm'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1.5 grow">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full">
                            Câu {idx + 1}
                          </span>
                          <span
                            className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                              semester === 'hk1'
                                ? 'bg-orange-100 text-orange-800'
                                : 'bg-sky-100 text-sky-800'
                            }`}
                          >
                            {semester === 'hk1' ? 'Học kì I (Tuần 1–18)' : 'Học kì II (Tuần 19–35)'}
                          </span>
                          <span className="text-xs text-slate-500 font-semibold">{draft.topic}</span>
                        </div>
                        <p className="text-sm font-bold text-slate-800 leading-snug">{draft.promptText}</p>
                        <p className="text-xs text-slate-500 italic">💡 Gợi ý: {draft.hint}</p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleApproveDraft(draft)}
                        disabled={isApproved}
                        className={`shrink-0 px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                          isApproved
                            ? 'bg-emerald-600 text-white cursor-default'
                            : 'bg-amber-100 text-amber-900 hover:bg-amber-200'
                        }`}
                      >
                        {isApproved ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" /> Đã duyệt
                          </>
                        ) : (
                          <>
                            <Check className="w-3.5 h-3.5" /> Duyệt câu này
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {statusMsg && (
            <p className="text-xs text-emerald-900 bg-emerald-100 p-3 rounded-xl font-bold text-center">
              {statusMsg}
            </p>
          )}
        </div>

        <div className="pt-4 border-t border-amber-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
};
