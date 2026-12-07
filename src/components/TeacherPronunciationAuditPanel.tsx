import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Volume2,
  CheckCircle2,
  XCircle,
  Mic,
  Square,
  Upload,
  Play,
  Save,
  Trash2,
  Search,
  Filter,
  AlertTriangle,
  HardDrive,
  RefreshCw,
} from 'lucide-react';
import { sound } from '../utils/sound';
import {
  buildHk1PronunciationInventory,
  ConfusableOnsetGroup,
  getListeningGameLabel,
  hydrateTeacherPronunciationAudio,
  PronunciationCategory,
  PronunciationInventoryItem,
  removeTeacherReplacementAudio,
  resolveItemAuditSnapshot,
  savePronunciationAuditStatus,
  saveTeacherReplacementAudio,
} from '../utils/pronunciationAudit';
import { getPronunciationStorageMode } from '../utils/vietnamesePhonics';

interface TeacherPronunciationAuditPanelProps {
  teacherName?: string;
}

interface DraftRecording {
  blob: Blob;
  previewUrl: string;
  sourceLabel: string;
}

type StatusFilter = 'all' | 'needs_fix' | 'unverified' | 'approved' | 'has_teacher_audio';
type CategoryFilter = 'all' | PronunciationCategory;
type ConfusableFilter = 'all' | Exclude<ConfusableOnsetGroup, null>;

const ITEMS_PER_PAGE = 24;

export const TeacherPronunciationAuditPanel: React.FC<TeacherPronunciationAuditPanelProps> = ({
  teacherName,
}) => {
  const inventory = useMemo(() => buildHk1PronunciationInventory(), []);

  const [isLoading, setIsLoading] = useState(true);
  const [revision, setRevision] = useState(0);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [confusableFilter, setConfusableFilter] = useState<ConfusableFilter>('all');
  const [searchText, setSearchText] = useState('');
  const [page, setPage] = useState(1);

  const [bannerMessage, setBannerMessage] = useState<{
    tone: 'emerald' | 'amber' | 'rose';
    text: string;
  } | null>(null);
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [playingKey, setPlayingKey] = useState<string | null>(null);

  // Microphone recording state (1 active item at a time)
  const [recordingKey, setRecordingKey] = useState<string | null>(null);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const recordChunksRef = useRef<Blob[]>([]);
  const recordTimerRef = useRef<number | null>(null);

  // Staged draft recordings/uploads per item key (preview before saving)
  const [drafts, setDrafts] = useState<Record<string, DraftRecording>>({});
  const draftsRef = useRef<Record<string, DraftRecording>>({});
  draftsRef.current = drafts;

  useEffect(() => {
    let mounted = true;
    hydrateTeacherPronunciationAudio(true).finally(() => {
      if (mounted) {
        setIsLoading(false);
        setRevision((r) => r + 1);
      }
    });

    return () => {
      mounted = false;
      stopRecordingCleanup();
      sound.stopAll();
      Object.values(draftsRef.current).forEach((d) => {
        try {
          URL.revokeObjectURL(d.previewUrl);
        } catch {
          // Ignore
        }
      });
    };
  }, []);

  const stopRecordingCleanup = () => {
    if (recordTimerRef.current !== null) {
      window.clearInterval(recordTimerRef.current);
      recordTimerRef.current = null;
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      try {
        mediaRecorderRef.current.stop();
      } catch {
        // Ignore
      }
    }
    mediaRecorderRef.current = null;
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((t) => t.stop());
      mediaStreamRef.current = null;
    }
    setRecordingKey(null);
    setRecordingSeconds(0);
  };

  const storageMode = useMemo(() => getPronunciationStorageMode(), [revision, isLoading]);

  // Compute live audit snapshots for all inventory items
  const enrichedItems = useMemo(() => {
    return inventory.map((item) => ({
      item,
      snapshot: resolveItemAuditSnapshot(item),
    }));
  }, [inventory, revision]);

  // Summary counters
  const stats = useMemo(() => {
    let phonicsCount = 0;
    let rhymeCount = 0;
    let wordCount = 0;
    let approvedCount = 0;
    let needsFixCount = 0;
    let unverifiedCount = 0;
    let teacherAudioCount = 0;

    for (const { item, snapshot } of enrichedItems) {
      if (item.category === 'phonics') phonicsCount++;
      else if (item.category === 'rhyme') rhymeCount++;
      else wordCount++;

      if (snapshot.teacherAudioUrl) teacherAudioCount++;
      if (snapshot.status === 'approved') approvedCount++;
      else if (snapshot.status === 'needs_fix') needsFixCount++;
      else unverifiedCount++;
    }
    return {
      total: enrichedItems.length,
      phonicsCount,
      rhymeCount,
      wordCount,
      approvedCount,
      needsFixCount,
      unverifiedCount,
      teacherAudioCount,
    };
  }, [enrichedItems]);

  const filteredItems = useMemo(() => {
    const q = searchText.normalize('NFC').trim().toLocaleLowerCase('vi-VN');
    return enrichedItems.filter(({ item, snapshot }) => {
      if (categoryFilter !== 'all' && item.category !== categoryFilter) return false;
      if (confusableFilter !== 'all' && item.confusableGroup !== confusableFilter) return false;
      if (statusFilter === 'needs_fix' && snapshot.status !== 'needs_fix') return false;
      if (statusFilter === 'unverified' && snapshot.status !== 'unverified') return false;
      if (statusFilter === 'approved' && snapshot.status !== 'approved') return false;
      if (statusFilter === 'has_teacher_audio' && !snapshot.teacherAudioUrl) return false;

      if (q) {
        const matchText = item.text.includes(q);
        const matchTts = item.ttsSpeechText.toLocaleLowerCase('vi-VN').includes(q);
        const matchWeek = item.weeks.some((w) => `tuần ${w}`.includes(q) || `tuan ${w}`.includes(q));
        if (!matchText && !matchTts && !matchWeek) return false;
      }
      return true;
    });
  }, [enrichedItems, categoryFilter, confusableFilter, statusFilter, searchText]);

  useEffect(() => {
    setPage(1);
  }, [statusFilter, categoryFilter, confusableFilter, searchText]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / ITEMS_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filteredItems.slice((safePage - 1) * ITEMS_PER_PAGE, safePage * ITEMS_PER_PAGE);

  const handleAudition = (item: PronunciationInventoryItem) => {
    if (!sound.isSoundEnabled()) {
      sound.setSoundEnabled(true);
    }
    setPlayingKey(item.key);
    const onDone = () => setPlayingKey((curr) => (curr === item.key ? null : curr));

    if (item.category === 'phonics') {
      sound.speakPhonicsSound(item.text, {
        repeat: 2,
        pauseMs: 800,
        allowBlockedForTeacherAudit: true,
        onEnd: onDone,
      });
    } else {
      sound.speakPhonicsSound(item.text, {
        overrideSpeechText: item.text,
        repeat: 2,
        pauseMs: 800,
        allowBlockedForTeacherAudit: true,
        onEnd: onDone,
      });
    }
  };

  const handleMarkStatus = async (item: PronunciationInventoryItem, status: 'approved' | 'needs_fix') => {
    setBusyKey(item.key);
    try {
      const res = await savePronunciationAuditStatus(item, status, teacherName);
      setRevision((r) => r + 1);
      setBannerMessage({
        tone: res.ok ? (status === 'needs_fix' ? 'amber' : 'emerald') : 'rose',
        text: res.message,
      });
    } finally {
      setBusyKey(null);
    }
  };

  const setDraftForItem = (itemKey: string, blob: Blob, sourceLabel: string) => {
    const previewUrl = URL.createObjectURL(blob);
    setDrafts((prev) => {
      const old = prev[itemKey];
      if (old) {
        try {
          URL.revokeObjectURL(old.previewUrl);
        } catch {
          // Ignore
        }
      }
      return {
        ...prev,
        [itemKey]: { blob, previewUrl, sourceLabel },
      };
    });
  };

  const clearDraftForItem = (itemKey: string) => {
    setDrafts((prev) => {
      const old = prev[itemKey];
      if (!old) return prev;
      try {
        URL.revokeObjectURL(old.previewUrl);
      } catch {
        // Ignore
      }
      const next = { ...prev };
      delete next[itemKey];
      return next;
    });
  };

  const handleStartRecording = async (item: PronunciationInventoryItem) => {
    if (recordingKey === item.key) {
      // Stop current recording
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        mediaRecorderRef.current.stop();
      }
      return;
    }

    stopRecordingCleanup();
    sound.stopAll();

    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      setBannerMessage({
        tone: 'rose',
        text: 'Trình duyệt hiện tại chưa hỗ trợ thu âm trực tiếp qua micro. Thầy/cô có thể thu bằng điện thoại rồi bấm "Tải tệp" (.mp3, .m4a, .wav).',
      });
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;

      const preferredTypes = [
        'audio/webm;codecs=opus',
        'audio/webm',
        'audio/ogg;codecs=opus',
        'audio/mp4',
      ];
      const chosenMime = preferredTypes.find((t) => MediaRecorder.isTypeSupported(t)) || '';
      const recorder = chosenMime ? new MediaRecorder(stream, { mimeType: chosenMime }) : new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;
      recordChunksRef.current = [];

      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) {
          recordChunksRef.current.push(ev.data);
        }
      };

      recorder.onstop = () => {
        if (recordTimerRef.current !== null) {
          window.clearInterval(recordTimerRef.current);
          recordTimerRef.current = null;
        }
        stream.getTracks().forEach((t) => t.stop());
        mediaStreamRef.current = null;
        mediaRecorderRef.current = null;
        setRecordingKey(null);
        setRecordingSeconds(0);

        const mime = (recorder.mimeType || chosenMime || 'audio/webm').split(';')[0];
        const blob = new Blob(recordChunksRef.current, { type: mime });
        recordChunksRef.current = [];

        if (blob.size > 0) {
          setDraftForItem(item.key, blob, `Bản thu micro (${Math.max(1, Math.round(blob.size / 1024))} KB)`);
          setBannerMessage({
            tone: 'emerald',
            text: `Đã thu âm xong cho “${item.text}”. Bấm "Nghe lại bản thu" để kiểm tra rồi bấm "Lưu bản thu".`,
          });
        }
      };

      recorder.start();
      setRecordingKey(item.key);
      setRecordingSeconds(0);
      recordTimerRef.current = window.setInterval(() => {
        setRecordingSeconds((s) => {
          if (s >= 8) {
            // Tự động dừng sau 8 giây để giữ tệp gọn nhẹ cho âm/tiếng đơn
            if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
              mediaRecorderRef.current.stop();
            }
            return s;
          }
          return s + 1;
        });
      }, 1000);
    } catch {
      stopRecordingCleanup();
      setBannerMessage({
        tone: 'rose',
        text: 'Không thể truy cập micro. Vui lòng cấp quyền micro cho trình duyệt hoặc sử dụng nút "Tải tệp" để tải tệp âm thanh thay thế.',
      });
    }
  };

  const handleUploadFile = (item: PronunciationInventoryItem, file: File | null) => {
    if (!file) return;
    if (file.size > 1200 * 1024) {
      setBannerMessage({
        tone: 'rose',
        text: `Tệp "${file.name}" vượt quá giới hạn 1,2 MB. Vui lòng chọn tệp âm thanh ngắn hơn.`,
      });
      return;
    }

    const ext = file.name.split('.').pop()?.toLowerCase() || '';
    const inferredMime =
      file.type ||
      (ext === 'mp3'
        ? 'audio/mpeg'
        : ext === 'wav'
        ? 'audio/wav'
        : ext === 'm4a'
        ? 'audio/mp4'
        : ext === 'ogg'
        ? 'audio/ogg'
        : ext === 'webm'
        ? 'audio/webm'
        : '');

    if (!inferredMime.startsWith('audio/')) {
      setBannerMessage({
        tone: 'rose',
        text: 'Vui lòng chọn tệp âm thanh hợp lệ (.mp3, .wav, .m4a, .ogg hoặc .webm).',
      });
      return;
    }

    const normalizedBlob = new Blob([file], { type: inferredMime });
    setDraftForItem(
      item.key,
      normalizedBlob,
      `${file.name} (${Math.max(1, Math.round(file.size / 1024))} KB)`
    );
    setBannerMessage({
      tone: 'emerald',
      text: `Đã nạp tệp thay thế cho “${item.text}”. Bấm "Nghe lại bản thu" trước khi bấm "Lưu bản thu".`,
    });
  };

  const handlePreviewDraft = (itemKey: string) => {
    const draft = drafts[itemKey];
    if (!draft) return;
    if (!sound.isSoundEnabled()) {
      sound.setSoundEnabled(true);
    }
    setPlayingKey(`draft:${itemKey}`);
    sound.playAudioUrlPreview(draft.previewUrl, () => {
      setPlayingKey((curr) => (curr === `draft:${itemKey}` ? null : curr));
    });
  };

  const handleSaveDraft = async (item: PronunciationInventoryItem) => {
    const draft = drafts[item.key];
    if (!draft) return;
    setBusyKey(item.key);
    try {
      const res = await saveTeacherReplacementAudio(item, draft.blob, teacherName);
      if (res.ok) {
        clearDraftForItem(item.key);
        setRevision((r) => r + 1);
      }
      setBannerMessage({
        tone: res.ok ? (res.persistedToProjectDisk ? 'emerald' : 'amber') : 'rose',
        text: res.message,
      });
    } finally {
      setBusyKey(null);
    }
  };

  const handleDeleteTeacherAudio = async (item: PronunciationInventoryItem) => {
    setBusyKey(item.key);
    try {
      const res = await removeTeacherReplacementAudio(item);
      setRevision((r) => r + 1);
      setBannerMessage({ tone: 'amber', text: res.message });
    } finally {
      setBusyKey(null);
    }
  };

  const handleRefreshManifest = async () => {
    setIsLoading(true);
    await hydrateTeacherPronunciationAudio(true);
    setIsLoading(false);
    setRevision((r) => r + 1);
  };

  const categoryLabel = (cat: PronunciationCategory) =>
    cat === 'phonics' ? 'Âm / Chữ cái' : cat === 'rhyme' ? 'Vần' : 'Tiếng / Từ';

  const confusableLabel = (grp: ConfusableOnsetGroup) => {
    if (grp === 'r-d-gi') return 'Cặp r – d – gi';
    if (grp === 'ch-tr') return 'Cặp ch – tr';
    if (grp === 's-x') return 'Cặp s – x';
    if (grp === 'n-l') return 'Cặp n – l';
    return null;
  };

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header & Storage Transparency Card */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border-3 border-amber-300 shadow-md space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-lg sm:text-xl font-black text-slate-800 flex items-center gap-2">
              <span>🎙️</span> Kiểm tra phát âm Tiếng Việt lớp 1 – Học kì I
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1">
              Nghe thử nhanh toàn bộ âm, vần và tiếng dùng trong các trò chơi luyện nghe HK I, đánh dấu mục đọc sai và thu âm/tải tệp giọng chuẩn thay thế đồng bộ cho mọi trò chơi.
            </p>
          </div>
          <button
            type="button"
            onClick={handleRefreshManifest}
            disabled={isLoading}
            className="px-3.5 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            Làm mới danh sách
          </button>
        </div>

        {/* TTS & Storage Info Boxes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950 space-y-1">
            <div className="font-black flex items-center gap-1.5 text-amber-900">
              <Volume2 className="w-4 h-4 shrink-0" />
              Giọng đọc tự động hiện tại (miễn phí)
            </div>
            <p className="leading-relaxed text-amber-900/90">
              Đang dùng <strong>TinyVoca-Vi</strong>, tổng hợp ngay trong trình duyệt trên thiết bị; câu chữ không gửi tới dịch vụ tạo giọng. Lần đầu cần tải mô hình khoảng 14 MB, sau đó trình duyệt lưu để dùng lại. Giọng mẫu miền Bắc vẫn có thể lẫn một số cặp âm như <strong>r–d–gi</strong>, <strong>tr–ch</strong>, <strong>s–x</strong>; mục bị đánh dấu <strong>“Đọc sai”</strong> sẽ bị khóa khỏi tiếng mẫu học sinh cho đến khi có bản thu thay thế.
            </p>
          </div>

          <div
            className={`p-3.5 rounded-2xl border space-y-1 ${
              storageMode === 'project_disk'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                : 'bg-sky-50 border-sky-200 text-sky-950'
            }`}
          >
            <div className="font-black flex items-center gap-1.5">
              <HardDrive className="w-4 h-4 shrink-0" />
              Trạng thái lưu trữ bản thu âm (miễn phí 100%)
            </div>
            {storageMode === 'project_disk' ? (
              <p className="leading-relaxed">
                <strong>Lưu bền vững trực tiếp vào kho dự án</strong> (<code>public/assets/audio/</code> và{' '}
                <code>teacher-audio-manifest.json</code>). Bản thu không bị mất khi tải lại trang và được đóng gói sẵn khi triển khai ứng dụng, đồng bộ ngay cho toàn bộ trò chơi.
              </p>
            ) : (
              <p className="leading-relaxed">
                <strong>Môi trường máy chủ chỉ đọc (Serverless):</strong> Bản thu lưu ngay trên trình duyệt này (IndexedDB, bền khi tải lại trang) nhưng không ghi được lên hệ thống tệp Vercel miễn phí. Để đồng bộ vĩnh viễn cho mọi máy học sinh, hãy thu âm trên bản AI Studio trước khi triển khai.
              </p>
            )}
          </div>
        </div>

        {/* Summary KPI Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200">
            <div className="text-[11px] font-bold text-slate-500">Tổng mục HK I</div>
            <div className="text-xl font-black text-slate-800">{stats.total}</div>
            <div className="text-[10px] text-slate-500 font-semibold">
              {stats.wordCount} tiếng • {stats.phonicsCount} âm • {stats.rhymeCount} vần
            </div>
          </div>
          <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200">
            <div className="text-[11px] font-bold text-rose-700">Đọc sai (cần xử lý)</div>
            <div className="text-xl font-black text-rose-700">{stats.needsFixCount}</div>
            <div className="text-[10px] text-rose-600 font-semibold">Đang khóa giọng máy</div>
          </div>
          <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200">
            <div className="text-[11px] font-bold text-emerald-700">Đã có bản thu GV</div>
            <div className="text-xl font-black text-emerald-700">{stats.teacherAudioCount}</div>
            <div className="text-[10px] text-emerald-600 font-semibold">Ưu tiên phát số 1</div>
          </div>
          <div className="p-3 rounded-2xl bg-teal-50 border border-teal-200">
            <div className="text-[11px] font-bold text-teal-700">Đã duyệt Đọc đúng</div>
            <div className="text-xl font-black text-teal-700">{stats.approvedCount}</div>
            <div className="text-[10px] text-teal-600 font-semibold">Giáo viên xác nhận</div>
          </div>
          <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200">
            <div className="text-[11px] font-bold text-amber-700">Chưa kiểm tra</div>
            <div className="text-xl font-black text-amber-800">{stats.unverifiedCount}</div>
            <div className="text-[10px] text-amber-700 font-semibold">Chờ giáo viên nghe thử</div>
          </div>
        </div>

        {/* Action feedback banner */}
        {bannerMessage && (
          <div
            className={`p-3 rounded-2xl border text-xs sm:text-sm font-bold flex items-center justify-between gap-2 ${
              bannerMessage.tone === 'emerald'
                ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                : bannerMessage.tone === 'amber'
                ? 'bg-amber-50 border-amber-300 text-amber-950'
                : 'bg-rose-50 border-rose-300 text-rose-900'
            }`}
          >
            <span>{bannerMessage.text}</span>
            <button
              type="button"
              onClick={() => setBannerMessage(null)}
              className="text-xs font-black opacity-70 hover:opacity-100 cursor-pointer px-2"
            >
              Đóng
            </button>
          </div>
        )}
      </div>

      {/* Filters & Search Bar */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border-2 border-slate-200 shadow-sm space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-black text-slate-600 flex items-center gap-1 mr-1">
            <Filter className="w-3.5 h-3.5" /> Trạng thái:
          </span>
          {(
            [
              ['all', `Tất cả (${stats.total})`],
              ['needs_fix', `Đọc sai (${stats.needsFixCount})`],
              ['unverified', `Chưa kiểm tra (${stats.unverifiedCount})`],
              ['approved', `Đọc đúng (${stats.approvedCount})`],
              ['has_teacher_audio', `Có bản thu GV (${stats.teacherAudioCount})`],
            ] as [StatusFilter, string][]
          ).map(([val, label]) => (
            <button
              key={val}
              type="button"
              onClick={() => setStatusFilter(val)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                statusFilter === val
                  ? val === 'needs_fix'
                    ? 'bg-rose-600 text-white shadow-sm'
                    : 'bg-amber-500 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {/* Search */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Tìm nhanh (vd: rau, trời, nồi, tuần 10...)"
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>

          {/* Category filter */}
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value as CategoryFilter)}
            className="px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-amber-400"
          >
            <option value="all">Loại: Tất cả (Âm, Vần, Tiếng)</option>
            <option value="word">Chỉ Tiếng / Từ ({stats.wordCount})</option>
            <option value="phonics">Chỉ Âm / Chữ cái ({stats.phonicsCount})</option>
            <option value="rhyme">Chỉ Vần ({stats.rhymeCount})</option>
          </select>

          {/* Confusable onset filter */}
          <select
            value={confusableFilter}
            onChange={(e) => setConfusableFilter(e.target.value as ConfusableFilter)}
            className="px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-amber-400"
          >
            <option value="all">Nhóm âm dễ nhầm: Tất cả</option>
            <option value="r-d-gi">Chỉ nhóm r – d – gi (rau, rừng, dê, gió...)</option>
            <option value="ch-tr">Chỉ nhóm ch – tr (trời, trâu, chim, chuối...)</option>
            <option value="s-x">Chỉ nhóm s – x (sông, sen, xe, xoài...)</option>
            <option value="n-l">Chỉ nhóm n – l (nồi, nón, lớp, lều...)</option>
          </select>
        </div>
      </div>

      {/* Inventory List */}
      <div className="space-y-2.5">
        {filteredItems.length === 0 ? (
          <div className="bg-white rounded-3xl p-8 border-2 border-dashed border-slate-300 text-center text-slate-500 font-bold text-sm">
            Không tìm thấy âm, vần hoặc tiếng nào khớp bộ lọc hiện tại.
          </div>
        ) : (
          pageItems.map(({ item, snapshot }) => {
            const draft = drafts[item.key];
            const isRecordingThis = recordingKey === item.key;
            const isBusy = busyKey === item.key;
            const isPlayingThis = playingKey === item.key;
            const isPlayingDraft = playingKey === `draft:${item.key}`;
            const confLabel = confusableLabel(item.confusableGroup);

            return (
              <div
                key={item.key}
                className={`bg-white rounded-2xl p-4 border-2 shadow-sm transition-all space-y-3 ${
                  snapshot.status === 'needs_fix'
                    ? 'border-rose-300 bg-rose-50/30'
                    : snapshot.teacherAudioUrl
                    ? 'border-emerald-300 bg-emerald-50/20'
                    : 'border-slate-200'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  {/* Left: Word / Phoneme / Rhyme + Metadata */}
                  <div className="flex items-center gap-3 min-w-[200px]">
                    <div className="min-w-[84px] px-3.5 py-2 rounded-2xl bg-amber-50 border-2 border-amber-300 text-center">
                      <span className="text-2xl font-black text-slate-900 leading-none">
                        {item.text}
                      </span>
                    </div>
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="px-2 py-0.5 rounded-lg bg-slate-100 text-slate-700 text-[11px] font-bold">
                          {categoryLabel(item.category)}
                        </span>
                        {confLabel && (
                          <span className="px-2 py-0.5 rounded-lg bg-orange-100 text-orange-800 text-[11px] font-bold">
                            {confLabel}
                          </span>
                        )}
                        {item.weeks.length > 0 && (
                          <span className="text-[11px] font-semibold text-slate-500">
                            Tuần {item.weeks.slice(0, 4).join(', ')}
                            {item.weeks.length > 4 ? '…' : ''}
                          </span>
                        )}
                      </div>

                      <div className="text-[11px] text-slate-500 font-medium">
                        Trò chơi: {item.games.map(getListeningGameLabel).join(', ')}
                      </div>

                      {/* Audio source badge */}
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[11px] font-bold ${
                            snapshot.sourceBadgeTone === 'emerald'
                              ? 'bg-emerald-100 text-emerald-800'
                              : snapshot.sourceBadgeTone === 'sky'
                              ? 'bg-sky-100 text-sky-800'
                              : snapshot.sourceBadgeTone === 'rose'
                              ? 'bg-rose-100 text-rose-800'
                              : 'bg-amber-100 text-amber-900'
                          }`}
                        >
                          {snapshot.status === 'needs_fix' && <AlertTriangle className="w-3 h-3" />}
                          Nguồn: {snapshot.sourceBadgeText}
                        </span>
                        {snapshot.status === 'approved' && !snapshot.teacherAudioUrl && (
                          <span className="px-2 py-0.5 rounded-lg bg-teal-100 text-teal-800 text-[11px] font-bold">
                            Đã duyệt Đọc đúng
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right: Action Controls */}
                  <div className="flex flex-wrap items-center gap-2">
                    {/* 1. Nghe thử */}
                    <button
                      type="button"
                      onClick={() => handleAudition(item)}
                      disabled={isBusy}
                      className={`px-3 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer ${
                        isPlayingThis
                          ? 'bg-sky-700 text-white shadow'
                          : 'bg-sky-100 hover:bg-sky-200 text-sky-900'
                      }`}
                    >
                      <Volume2 className="w-4 h-4" />
                      {isPlayingThis ? 'Đang phát…' : 'Nghe thử'}
                    </button>

                    {/* 2. Đánh dấu Đọc đúng */}
                    <button
                      type="button"
                      onClick={() => handleMarkStatus(item, 'approved')}
                      disabled={isBusy}
                      className={`px-3 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer ${
                        snapshot.status === 'approved'
                          ? 'bg-emerald-600 text-white shadow-sm'
                          : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      Đọc đúng
                    </button>

                    {/* 3. Đánh dấu Đọc sai */}
                    <button
                      type="button"
                      onClick={() => handleMarkStatus(item, 'needs_fix')}
                      disabled={isBusy}
                      className={`px-3 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer ${
                        snapshot.status === 'needs_fix'
                          ? 'bg-rose-600 text-white shadow-sm'
                          : 'bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-200'
                      }`}
                    >
                      <XCircle className="w-4 h-4" />
                      Đọc sai
                    </button>

                    {/* 4. Thu âm trực tiếp bằng micro */}
                    <button
                      type="button"
                      onClick={() => handleStartRecording(item)}
                      disabled={isBusy || (recordingKey !== null && !isRecordingThis)}
                      className={`px-3 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer disabled:opacity-40 ${
                        isRecordingThis
                          ? 'bg-rose-600 text-white animate-pulse shadow'
                          : 'bg-indigo-100 hover:bg-indigo-200 text-indigo-900'
                      }`}
                    >
                      {isRecordingThis ? (
                        <>
                          <Square className="w-3.5 h-3.5 fill-current" />
                          Dừng ({recordingSeconds}s)
                        </>
                      ) : (
                        <>
                          <Mic className="w-4 h-4" />
                          Thu âm
                        </>
                      )}
                    </button>

                    {/* 5. Tải lên tệp âm thanh thay thế */}
                    <label
                      className={`px-3 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer bg-amber-100 hover:bg-amber-200 text-amber-950 ${
                        isBusy ? 'opacity-50 pointer-events-none' : ''
                      }`}
                    >
                      <Upload className="w-4 h-4" />
                      Tải tệp
                      <input
                        type="file"
                        accept=".mp3,.wav,.m4a,.ogg,.webm,audio/*"
                        className="hidden"
                        onChange={(e) => {
                          const f = e.target.files?.[0] || null;
                          handleUploadFile(item, f);
                          e.target.value = '';
                        }}
                      />
                    </label>

                    {/* 6. Xóa bản thu thay thế (nếu đang có) */}
                    {snapshot.teacherAudioUrl && (
                      <button
                        type="button"
                        onClick={() => handleDeleteTeacherAudio(item)}
                        disabled={isBusy}
                        title="Xóa bản thu giáo viên hiện tại"
                        className="p-2 rounded-xl bg-slate-100 hover:bg-rose-100 text-slate-600 hover:text-rose-700 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Inline Draft Preview & Save Bar (before saving) */}
                {draft && (
                  <div className="p-3 rounded-xl bg-indigo-50 border border-indigo-200 flex flex-wrap items-center justify-between gap-2">
                    <div className="text-xs font-bold text-indigo-950">
                      Bản thu chờ lưu cho <span className="font-black">“{item.text}”</span>: {draft.sourceLabel}
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handlePreviewDraft(item.key)}
                        className="px-3 py-1.5 rounded-xl bg-white hover:bg-indigo-100 text-indigo-900 border border-indigo-300 text-xs font-black flex items-center gap-1.5 cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        {isPlayingDraft ? 'Đang nghe lại…' : 'Nghe lại bản thu'}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSaveDraft(item)}
                        disabled={isBusy}
                        className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black flex items-center gap-1.5 shadow-sm cursor-pointer disabled:opacity-50"
                      >
                        <Save className="w-3.5 h-3.5" />
                        {isBusy ? 'Đang lưu…' : 'Lưu bản thu'}
                      </button>
                      <button
                        type="button"
                        onClick={() => clearDraftForItem(item.key)}
                        disabled={isBusy}
                        className="px-3 py-1.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-bold cursor-pointer"
                      >
                        Hủy
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between bg-white rounded-2xl p-3 border border-slate-200">
          <div className="text-xs font-bold text-slate-600">
            Hiển thị {(safePage - 1) * ITEMS_PER_PAGE + 1}–
            {Math.min(safePage * ITEMS_PER_PAGE, filteredItems.length)} / {filteredItems.length} mục
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-xs font-bold text-slate-700 cursor-pointer"
            >
              Trang trước
            </button>
            <span className="text-xs font-black text-slate-700">
              {safePage} / {totalPages}
            </span>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-xs font-bold text-slate-700 cursor-pointer"
            >
              Trang sau
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
