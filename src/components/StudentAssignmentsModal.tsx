import React, { useEffect, useState } from 'react';
import {
  X,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Sparkles,
  ArrowRight,
  RotateCcw,
  UserCheck,
  School,
  AlertCircle,
} from 'lucide-react';
import { StudentProfile, AssignmentItem } from '../types';
import {
  getAssignmentsForStudent,
  getSubmissionForStudentAssignment,
  isAssignmentCompletedForStudent,
  fetchOnlineAssignments,
  fetchOnlineSubmissions,
  fetchOnlineGameResults,
} from '../utils/storage';
import { sound } from '../utils/sound';
import {
  extractAssignmentWeekScopeLabel,
  stripAssignmentWeekScopePrefix,
} from '../utils/weekFilter';
import {
  formatDateVi,
  formatDateTimeVi,
  formatDueDateVi,
  getAssignmentAssignedDateYmd,
  isDueDatePassedVietnam,
  isSubmittedAfterDueDateVietnam,
} from '../utils/dateFormat';

interface StudentAssignmentsModalProps {
  isOpen: boolean;
  onClose: () => void;
  student: StudentProfile | null;
  onOpenProfile: () => void;
  onPlayAssignment: (assignment: AssignmentItem) => void;
}

export const StudentAssignmentsModal: React.FC<StudentAssignmentsModalProps> = ({
  isOpen,
  onClose,
  student,
  onOpenProfile,
  onPlayAssignment,
}) => {
  const [syncVersion, setSyncVersion] = useState(0);
  const [syncStatus, setSyncStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [syncError, setSyncError] = useState('');
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    if (!isOpen || !student) return;
    let active = true;
    setSyncStatus('loading');
    setSyncError('');
    Promise.all([
      fetchOnlineAssignments({
        schoolId: student.schoolId,
        classId: student.classId,
        schoolName: student.schoolName,
        className: student.className,
      }, { strict: true }),
      fetchOnlineSubmissions({
        studentId: student.id,
        schoolId: student.schoolId,
        classId: student.classId,
        schoolName: student.schoolName,
        className: student.className,
      }),
      fetchOnlineGameResults({
        studentId: student.id,
        schoolId: student.schoolId,
        className: student.className,
        mode: 'assignment',
      }),
    ])
      .then(() => {
        if (active) {
          setSyncVersion((v) => v + 1);
          setSyncStatus('ready');
        }
      })
      .catch((err: any) => {
        if (active) {
          setSyncStatus('error');
          setSyncError(err?.message || 'Chưa tải được danh sách bài tập. Kiểm tra kết nối rồi thử lại.');
        }
      });
    return () => {
      active = false;
    };
  }, [isOpen, student?.id, student?.schoolId, student?.classId, student?.schoolName, student?.className, reloadCount]);

  if (!isOpen) return null;

  // syncVersion triggers fresh read after server merge
  void syncVersion;
  const assignments = getAssignmentsForStudent({
    schoolId: student?.schoolId,
    classId: student?.classId,
    schoolName: student?.schoolName,
    className: student?.className,
  });
  const pendingCount = student
    ? assignments.filter((a) => !isAssignmentCompletedForStudent(a.id, student)).length
    : 0;

  const handleStartAssignment = (assignment: AssignmentItem) => {
    sound.playPop();
    sound.speakVietnamese(`Bé bắt đầu làm bài: ${assignment.title}`);
    onPlayAssignment(assignment);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto animate-fade-in">
      <div className="relative w-full max-w-2xl bg-gradient-to-b from-amber-50 via-white to-amber-50/60 rounded-3xl p-5 sm:p-8 shadow-2xl border-4 border-amber-300 max-h-[92vh] overflow-y-auto space-y-6">
        {/* Top Header */}
        <div className="flex items-center justify-between pb-4 border-b border-amber-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-600 text-white flex items-center justify-center text-2xl shadow-md">
              🎯
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-800 tracking-tight flex items-center gap-2">
                BÀI CÔ GIAO
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 font-medium">
                Nhiệm vụ học tập do giáo viên phân công cho lớp của bé
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors cursor-pointer"
            title="Đóng"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Student identification badge */}
        {student ? (
          <div className="p-3.5 bg-white rounded-2xl border-2 border-amber-200 flex flex-wrap items-center justify-between gap-3 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-xl">
                🐝
              </div>
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase">Học sinh:</p>
                <h4 className="text-sm sm:text-base font-black text-slate-800">
                  {student.fullName} – Lớp {student.className}
                </h4>
                <p className="text-xs text-amber-900 font-semibold">{student.schoolName}</p>
              </div>
            </div>

            <button
              onClick={() => {
                onClose();
                onOpenProfile();
              }}
              className="px-3 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold transition-colors cursor-pointer"
            >
              Đổi lớp / trường
            </button>
          </div>
        ) : (
          <div className="p-4 bg-orange-50 border-2 border-orange-300 rounded-2xl text-center space-y-3">
            <AlertCircle className="w-8 h-8 text-orange-500 mx-auto" />
            <p className="text-sm font-bold text-orange-950">
              Bé chưa nhập thông tin Trường và Lớp. Hãy nhập thông tin để xem đúng bài tập cô giáo giao cho lớp mình nhé!
            </p>
            <button
              onClick={() => {
                onClose();
                onOpenProfile();
              }}
              className="px-5 py-2.5 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-black text-xs sm:text-sm shadow transition-all cursor-pointer"
            >
              Nhập thông tin bé ngay
            </button>
          </div>
        )}

        {/* Assignments List */}
        {student && (
          <div className="space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <span className="text-xs font-black uppercase tracking-wider text-slate-500">
                Danh sách bài tập ({assignments.length} bài • Còn {pendingCount} bài chưa làm)
              </span>
              <span className="text-xs font-bold text-amber-800">
                Trường: {student.schoolName} – Lớp {student.className}
              </span>
            </div>

            {syncStatus === 'loading' ? (
              <div role="status" className="p-8 text-center bg-white rounded-3xl border-2 border-dashed border-amber-200 space-y-3">
                <span className="text-3xl">🐝</span>
                <p className="text-sm font-bold text-slate-700">Ong Vàng đang tải bài cô giao…</p>
              </div>
            ) : syncStatus === 'error' ? (
              <div role="alert" className="p-6 text-center bg-rose-50 rounded-3xl border-2 border-rose-200 space-y-3">
                <AlertCircle className="w-8 h-8 text-rose-500 mx-auto" />
                <h4 className="text-base font-black text-rose-900">Chưa tải được bài tập</h4>
                <p className="text-sm text-rose-800">{syncError}</p>
                <button type="button" onClick={() => setReloadCount((value) => value + 1)} className="px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-black">Thử tải lại</button>
              </div>
            ) : assignments.length === 0 ? (
              <div className="p-8 text-center bg-white rounded-3xl border-2 border-dashed border-amber-200 space-y-3">
                <span className="text-4xl">🎉</span>
                <h4 className="text-base font-black text-slate-700">Chưa có bài tập mới!</h4>
                <p className="text-xs text-slate-500 max-w-md mx-auto">
                  Cô giáo chưa giao thêm bài mới cho Lớp {student.className}. Bé có thể tự do luyện tập các trò chơi tại Thế giới Toán học và Tiếng Việt nhé!
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {assignments.map((assign) => {
                  const sub = getSubmissionForStudentAssignment(assign.id, student);
                  const isDone = isAssignmentCompletedForStudent(assign.id, student);
                  const isOverdue = Boolean(assign.dueDate && isDueDatePassedVietnam(assign.dueDate));
                  const allowLate = assign.allowLateSubmission !== false;
                  const isBlockedAfterDue = !isDone && isOverdue && !allowLate;
                  const assignedDateYmd = getAssignmentAssignedDateYmd(assign);
                  const isSubLate = Boolean(
                    isDone &&
                      sub &&
                      (sub.isLateSubmission ||
                        (assign.dueDate && isSubmittedAfterDueDateVietnam(sub.submittedAt, assign.dueDate)))
                  );
                  const subConverted10 =
                    sub && sub.totalQuestions > 0
                      ? sub.convertedScore10 ??
                        Math.round((sub.score / sub.totalQuestions) * 100) / 10
                      : undefined;

                  return (
                    <div
                      key={assign.id}
                      className={`p-4 sm:p-5 rounded-3xl border-3 transition-all ${
                        isDone
                          ? 'bg-emerald-50/70 border-emerald-300'
                          : isBlockedAfterDue
                            ? 'bg-slate-50 border-slate-300'
                            : 'bg-white border-amber-300 hover:border-amber-400 shadow-sm'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                        <div className="space-y-1.5 grow">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[11px] font-black uppercase ${
                                assign.subject === 'math'
                                  ? 'bg-amber-100 text-amber-900 border border-amber-300'
                                  : 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                              }`}
                            >
                              {assign.subject === 'math' ? '🔢 Môn Toán' : '🌸 Tiếng Việt'}
                            </span>

                            <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[11px] font-bold">
                              Trò chơi: {assign.gameName}
                            </span>

                            <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[11px] font-bold">
                              {assign.questionCount} câu hỏi
                            </span>

                            {(() => {
                              const scopeLabel = extractAssignmentWeekScopeLabel(assign.instructions);
                              return scopeLabel ? (
                                <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300 text-[11px] font-extrabold">
                                  📅 {scopeLabel}
                                </span>
                              ) : null;
                            })()}

                            {isDone ? (
                              <>
                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500 text-white text-[11px] font-black">
                                  <CheckCircle2 className="w-3 h-3" /> Đã hoàn thành
                                </span>
                                {isSubLate && (
                                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300 text-[11px] font-black">
                                    ⏰ Nộp muộn
                                  </span>
                                )}
                              </>
                            ) : isBlockedAfterDue ? (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 border border-rose-300 text-[11px] font-black">
                                <Clock className="w-3 h-3" /> Đã hết hạn nộp
                              </span>
                            ) : isOverdue ? (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300 text-[11px] font-black">
                                <Clock className="w-3 h-3" /> Quá hạn • Vẫn được nộp
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500 text-white text-[11px] font-black">
                                <Clock className="w-3 h-3" /> Chưa làm
                              </span>
                            )}
                          </div>

                          <h3 className="text-base sm:text-lg font-black text-slate-800 leading-snug">
                            {assign.title}
                          </h3>

                          {(() => {
                            const cleanNote = stripAssignmentWeekScopePrefix(assign.instructions);
                            return cleanNote ? (
                              <p className="text-xs text-slate-600 font-medium italic">
                                💬 Lời cô nhắn: {cleanNote}
                              </p>
                            ) : null;
                          })()}

                          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 pt-1">
                            <span className="flex items-center gap-1">
                              <UserCheck className="w-3.5 h-3.5 text-amber-700" /> Cô {assign.teacherName} giao
                            </span>
                            {assignedDateYmd && (
                              <span className="flex items-center gap-1 text-slate-600 font-medium">
                                <Calendar className="w-3.5 h-3.5 text-amber-600" /> Ngày giao: {formatDateVi(assignedDateYmd)}
                              </span>
                            )}
                            {assign.dueDate && (
                              <span className="flex items-center gap-1 text-rose-600 font-semibold">
                                <Clock className="w-3.5 h-3.5" /> Hạn nộp: {formatDueDateVi(assign.dueDate)}
                              </span>
                            )}
                            {isDone && sub && (
                              <span className="font-bold text-emerald-700 flex flex-wrap items-center gap-1.5">
                                <span>
                                  ⭐ Số câu đúng: {sub.score}/{sub.totalQuestions} câu (+{sub.starsEarned} sao)
                                </span>
                                {subConverted10 !== undefined && (
                                  <span className="text-[11px] font-semibold text-amber-800 bg-amber-100 px-1.5 py-0.5 rounded-md">
                                    Điểm quy đổi (thang 10): {subConverted10}/10
                                  </span>
                                )}
                                {sub.attemptNumber && sub.attemptNumber > 1 && (
                                  <span className="text-[11px] font-semibold text-sky-800 bg-sky-100 px-1.5 py-0.5 rounded-md">
                                    Lần {sub.attemptNumber}
                                    {sub.firstAttemptScore !== undefined
                                      ? ` (Lần đầu: ${sub.firstAttemptScore}/${sub.firstAttemptTotalQuestions || sub.totalQuestions})`
                                      : ''}
                                  </span>
                                )}
                                {sub.submittedAt && (
                                  <span className="text-[11px] font-semibold text-slate-600 bg-white border border-emerald-200 px-1.5 py-0.5 rounded-md font-mono">
                                    Nộp lúc: {formatDateTimeVi(sub.submittedAt)}
                                  </span>
                                )}
                              </span>
                            )}
                          </div>
                          {isBlockedAfterDue && (
                            <p className="text-[11px] text-rose-700 font-semibold">
                              Bài tập này đã hết hạn nộp. Con hỏi cô giáo nếu cần mở bổ sung nhé!
                            </p>
                          )}
                        </div>

                        {/* Action button */}
                        <div className="shrink-0 self-end sm:self-center">
                          {isDone ? (
                            <button
                              type="button"
                              onClick={() => handleStartAssignment(assign)}
                              className="px-4 py-2 rounded-2xl bg-emerald-100 hover:bg-emerald-200 text-emerald-950 font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer shadow-xs active:scale-95 border border-emerald-300"
                            >
                              <RotateCcw className="w-3.5 h-3.5" /> Làm lại bài
                            </button>
                          ) : isBlockedAfterDue ? (
                            <button
                              type="button"
                              disabled
                              className="px-4 py-2 rounded-2xl bg-slate-200 text-slate-500 font-bold text-xs cursor-not-allowed"
                            >
                              Đã hết hạn
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handleStartAssignment(assign)}
                              className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-black text-xs sm:text-sm flex items-center gap-2 shadow-md transition-all cursor-pointer active:scale-95 hover:scale-105"
                            >
                              <span>{isOverdue ? 'NỘP BÀI BỔ SUNG' : 'VÀO LÀM BÀI'}</span>
                              <ArrowRight className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
