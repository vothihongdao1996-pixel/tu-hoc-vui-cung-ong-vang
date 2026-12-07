/**
 * Sound and Speech Engine for Ong Vàng
 * Vietnamese Grade 1 Pronunciation Architecture:
 * 1. Teacher pre-recorded audio overrides.
 * 2. TinyVoca-Vi inference in a local Web Worker; text stays on this device.
 * 3. Browser Web Speech API fallback if model assets cannot load.
 */

import { formatMathTextForSpeech } from './mathSpeech';
import { stripDuplicateLeadPraise } from './gameAudioPolicy';
import { hydrateTeacherPronunciationAudio } from './pronunciationAudit';
import {
  formatVietnameseTextForSpeech,
  getPhonicsSpeechText,
  getWordAudioOverride,
  getWordOrPhonicsAudioOverride,
  isPronunciationBlockedForStudents,
  PhonicsSpeechMode,
} from './vietnamesePhonics';

export interface SpeakVietnameseOptions {
  rate?: number;
  pitch?: number;
  skipMathFormatting?: boolean;
  skipVietnamesePhonicsFormatting?: boolean;
}

export interface PhonicsSpeakOptions {
  /** 'sound' (âm lớp 1: g→gờ, l→lờ...) hoặc 'name' (tên chữ cái) */
  mode?: PhonicsSpeechMode;
  /** Bật đọc phân biệt "i ngắn" / "i dài" khi cần đối chiếu trực tiếp i và y */
  distinctIY?: boolean;
  /** Bật đọc phân biệt "gờ đơn" / "gờ kép" khi câu hỏi có cả g và gh */
  distinctGGh?: boolean;
  /** Bật đọc phân biệt "ngờ đơn" / "ngờ kép" khi câu hỏi có cả ng và ngh */
  distinctNgNgh?: boolean;
  /** Ghi đè nội dung đọc cụ thể (dùng cho bài nghe tiếng/từ) */
  overrideSpeechText?: string;
  /** Câu hướng dẫn đọc trước âm/tiếng mẫu (tách biệt với mẫu cần nghe) */
  introText?: string;
  /** Số lần phát âm mẫu (mặc định 2 lần có khoảng nghỉ rõ ràng cho học sinh lớp 1) */
  repeat?: number;
  /** Khoảng dừng giữa các lần phát âm mẫu (ms, mặc định 850ms) */
  pauseMs?: number;
  /** Khoảng dừng giữa câu hướng dẫn và âm mẫu (ms, mặc định 500ms) */
  introPauseMs?: number;
  /** Tốc độ đọc âm mẫu */
  rate?: number;
  /** Chỉ dùng trong công cụ "Kiểm tra phát âm" của giáo viên để nghe thử giọng máy kể cả khi đã đánh dấu đọc sai */
  allowBlockedForTeacherAudit?: boolean;
  /** Callback khi hoàn tất toàn bộ chuỗi phát âm */
  onEnd?: () => void;
}

class SoundManager {
  private ctx: AudioContext | null = null;
  private soundEnabled: boolean = true;

  private cachedViVoice: SpeechSynthesisVoice | null = null;
  private unlockListenersAttached: boolean = false;

  // Token tuần tự chống chồng chéo khi chuyển câu hoặc bấm "Nghe lại" liên tiếp
  private playbackToken: number = 0;
  private activeAudio: HTMLAudioElement | null = null;
  private pendingTimers: Set<number> = new Set();

  // TinyVoca-Vi runs inference in a local Web Worker; only the model/runtime assets are downloaded.
  private localTtsWorker: Worker | null = null;
  private localTtsReady: Promise<void> | null = null;
  private localTtsRequestId = 0;
  private localTtsActiveId: number | null = null;
  private localTtsChunks: Float32Array[] = [];
  private localTtsResolve: ((audio: Blob | null) => void) | null = null;

  // Chống lặp cùng một lời khen / động viên liên tiếp giữa các câu hỏi
  private lastPraiseIndex: number = -1;
  private lastEncourageIndex: number = -1;
  private lastEncourageSecondIndex: number = -1;
  private lastRetryIndex: number = -1;

  constructor() {
    try {
      if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
        const savedSound = localStorage.getItem('ongvang_sound_enabled');
        if (savedSound !== null) {
          this.soundEnabled = savedSound === 'true';
        }
      }
    } catch {
      // Ignore storage access errors in strict mobile private mode
    }
    this.setupMobileAudioUnlock();
    // Tải sẵn danh mục file thu âm giáo viên (manifest dự án + IndexedDB dự phòng) không chặn giao diện
    if (typeof window !== 'undefined') {
      void hydrateTeacherPronunciationAudio();
    }
  }

  private setupMobileAudioUnlock() {
    if (typeof window === 'undefined' || this.unlockListenersAttached) return;
    this.unlockListenersAttached = true;

    const unlock = () => {
      this.initContext();
      this.refreshVietnameseVoice();
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('touchstart', unlock);
      window.removeEventListener('keydown', unlock);
    };

    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('touchstart', unlock, { passive: true });
    window.addEventListener('keydown', unlock, { passive: true });

    if ('speechSynthesis' in window) {
      this.refreshVietnameseVoice();
      try {
        window.speechSynthesis.addEventListener?.('voiceschanged', () => {
          this.refreshVietnameseVoice();
        });
      } catch {
        // Older Safari fallback
      }
    }
  }

  /**
   * Ưu tiên chọn giọng Tiếng Việt chuẩn (vi-VN) tự nhiên và rõ phụ âm đầu/dấu thanh nhất trên mọi thiết bị
   */
  private selectBestVietnameseVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
    const viVoices = voices.filter((v) => v.lang.toLowerCase().replace('_', '-').startsWith('vi'));
    if (viVoices.length === 0) return null;

    const scoreVoice = (v: SpeechSynthesisVoice): number => {
      const name = v.name.toLowerCase();
      const lang = v.lang.toLowerCase().replace('_', '-');
      let score = 0;
      if (lang === 'vi-vn') score += 60;
      if (name.includes('hoaimy') || name.includes('hoai my')) score += 55;
      if (name.includes('namminh') || name.includes('nam minh')) score += 45;
      if (name.includes('google tiếng việt') || (name.includes('google') && lang.startsWith('vi'))) score += 42;
      if (name.includes('linh')) score += 36;
      if (name.includes('natural') || name.includes('neural') || name.includes('online')) score += 25;
      if (name.includes('microsoft an') || name.includes('an ')) score += 12;
      if (v.localService) score += 4;
      return score;
    };

    return [...viVoices].sort((a, b) => scoreVoice(b) - scoreVoice(a))[0] || viVoices[0];
  }

  private refreshVietnameseVoice() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      const voices = window.speechSynthesis.getVoices();
      const best = this.selectBestVietnameseVoice(voices);
      if (best) {
        this.cachedViVoice = best;
      }
    } catch {
      // Ignore voice enumeration errors
    }
  }

  private initContext() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  private scheduleTimer(fn: () => void, delayMs: number): number {
    const id = window.setTimeout(() => {
      this.pendingTimers.delete(id);
      fn();
    }, delayMs);
    this.pendingTimers.add(id);
    return id;
  }

  private clearAllTimers() {
    this.pendingTimers.forEach((id) => window.clearTimeout(id));
    this.pendingTimers.clear();
  }

  private stopActiveAudio() {
    if (this.activeAudio) {
      try {
        this.activeAudio.onended = null;
        this.activeAudio.onerror = null;
        this.activeAudio.pause();
        this.activeAudio.currentTime = 0;
      } catch {
        // Ignore audio cleanup errors
      }
      this.activeAudio = null;
    }
  }

  public isSoundEnabled(): boolean {
    return this.soundEnabled;
  }

  public setSoundEnabled(enabled: boolean) {
    this.soundEnabled = enabled;
    try {
      localStorage.setItem('ongvang_sound_enabled', enabled ? 'true' : 'false');
    } catch {
      // Ignore storage errors
    }
    if (!enabled) {
      this.stopAll();
    }
  }

  public toggleSound(): boolean {
    const next = !this.soundEnabled;
    this.setSoundEnabled(next);
    return next;
  }

  /**
   * Play correct answer chime (gentle cheerful major chord)
   */
  public playCorrect() {
    if (!this.soundEnabled) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6

      notes.forEach((freq, idx) => {
        const osc = this.ctx!.createOscillator();
        const gain = this.ctx!.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.08);

        gain.gain.setValueAtTime(0, now + idx * 0.08);
        gain.gain.linearRampToValueAtTime(0.18, now + idx * 0.08 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.35);

        osc.connect(gain);
        gain.connect(this.ctx!.destination);

        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 0.36);
      });
    } catch {
      // Audio fallback silent
    }
  }

  /**
   * Play gentle encourage/retry sound (soft warm tone, non-punitive)
   */
  public playTryAgain() {
    if (!this.soundEnabled) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const notes = [440, 392]; // A4, G4 gentle warm tones

      notes.forEach((freq, idx) => {
        const osc = this.ctx!.createOscillator();
        const gain = this.ctx!.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.12);

        gain.gain.setValueAtTime(0, now + idx * 0.12);
        gain.gain.linearRampToValueAtTime(0.12, now + idx * 0.12 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.12 + 0.3);

        osc.connect(gain);
        gain.connect(this.ctx!.destination);

        osc.start(now + idx * 0.12);
        osc.stop(now + idx * 0.12 + 0.32);
      });
    } catch {
      // Audio fallback silent
    }
  }

  /**
   * Play playful pop/click sound
   */
  public playPop() {
    if (!this.soundEnabled) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(400, now);
      osc.frequency.exponentialRampToValueAtTime(800, now + 0.05);

      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.09);
    } catch {
      // Audio fallback silent
    }
  }

  /**
   * Play triumphant fanfare when finishing a game round
   */
  public playVictory() {
    if (!this.soundEnabled) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const sequence = [
        { f: 523.25, t: 0.0, d: 0.15 },
        { f: 659.25, t: 0.14, d: 0.15 },
        { f: 783.99, t: 0.28, d: 0.18 },
        { f: 1046.5, t: 0.45, d: 0.5 },
      ];

      sequence.forEach((item) => {
        const osc = this.ctx!.createOscillator();
        const gain = this.ctx!.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(item.f, now + item.t);

        gain.gain.setValueAtTime(0, now + item.t);
        gain.gain.linearRampToValueAtTime(0.2, now + item.t + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + item.t + item.d);

        osc.connect(gain);
        gain.connect(this.ctx!.destination);

        osc.start(now + item.t);
        osc.stop(now + item.t + item.d + 0.02);
      });
    } catch {
      // Audio fallback silent
    }
  }

  public static readonly PRAISE_PHRASES = [
    'Đúng rồi! Giỏi quá!',
    'Tuyệt vời! Con làm đúng rồi!',
    'Hoan hô! Con giỏi lắm!',
    'Chính xác! Ong Vàng khen con!',
    'Xuất sắc! Con thông minh quá!',
    'Hay lắm! Con chọn đúng rồi!',
    'Giỏi quá! Tiếp tục nhé!',
    'Rất tốt! Con làm đúng rồi!',
  ];

  public static readonly ENCOURAGE_PHRASES = [
    'Gần đúng rồi! Con thử lại nhé!',
    'Chưa đúng rồi! Con nghĩ thêm chút nữa nhé!',
    'Không sao đâu! Con xem gợi ý và thử lại nhé!',
    'Cố lên con ơi! Thử chọn lại nhé!',
    'Suýt nữa đúng rồi! Con kiểm tra lại nhé!',
  ];

  public static readonly ENCOURAGE_SECOND_ATTEMPT_PHRASES = [
    'Con nghe kỹ gợi ý rồi chọn lại nhé!',
    'Cố lên nhé! Xem kỹ gợi ý lần nữa nào!',
    'Không sao đâu! Nghe lại gợi ý rồi thử nhé!',
  ];

  public static readonly RETRY_PHRASES = [
    'Con thử chọn lại nhé!',
    'Cố lên! Con chọn lại đáp án nào!',
    'Mình thử lại một lần nữa nhé!',
  ];

  public static readonly ENCOURAGE_INTRO = SoundManager.ENCOURAGE_PHRASES[0];

  private pickNonRepeating(list: readonly string[], lastIndex: number): { phrase: string; index: number } {
    if (list.length <= 1) return { phrase: list[0] || '', index: 0 };
    let idx = Math.floor(Math.random() * list.length);
    if (idx === lastIndex) {
      idx = (idx + 1 + Math.floor(Math.random() * (list.length - 1))) % list.length;
    }
    return { phrase: list[idx], index: idx };
  }

  public pickPraisePhrase(): string {
    const picked = this.pickNonRepeating(SoundManager.PRAISE_PHRASES, this.lastPraiseIndex);
    this.lastPraiseIndex = picked.index;
    return picked.phrase;
  }

  public pickEncouragePhrase(isSecondAttempt = false): string {
    if (isSecondAttempt) {
      const picked = this.pickNonRepeating(
        SoundManager.ENCOURAGE_SECOND_ATTEMPT_PHRASES,
        this.lastEncourageSecondIndex
      );
      this.lastEncourageSecondIndex = picked.index;
      return picked.phrase;
    }
    const picked = this.pickNonRepeating(SoundManager.ENCOURAGE_PHRASES, this.lastEncourageIndex);
    this.lastEncourageIndex = picked.index;
    return picked.phrase;
  }

  public pickRetryPhrase(): string {
    const picked = this.pickNonRepeating(SoundManager.RETRY_PHRASES, this.lastRetryIndex);
    this.lastRetryIndex = picked.index;
    return picked.phrase;
  }

  /**
   * Chuẩn hóa văn bản chung cho phát âm (giữ nguyên toàn bộ dấu phụ và dấu thanh tiếng Việt)
   */
  public prepareSpeechText(text: string, options?: SpeakVietnameseOptions): string {
    if (!text) return '';
    let processed = text.normalize('NFC');
    if (!options?.skipMathFormatting) {
      processed = formatMathTextForSpeech(processed);
    }
    if (!options?.skipVietnamesePhonicsFormatting) {
      processed = formatVietnameseTextForSpeech(processed);
    }
    return processed.trim();
  }

  private createLocalTtsWorker(): Promise<void> {
    if (this.localTtsReady) return this.localTtsReady;
    this.localTtsReady = new Promise<void>((resolve, reject) => {
      try {
        const worker = new Worker('/assets/tts/tiny-voca.worker.js');
        this.localTtsWorker = worker;
        let settled = false;
        const timeout = window.setTimeout(() => {
          if (settled) return;
          settled = true;
          reject(new Error('Quá thời gian khởi tạo giọng đọc tiếng Việt.'));
        }, 120000);
        worker.onmessage = (event: MessageEvent) => {
          const data = event.data as {
            type?: string; id?: number; text?: string; progress?: number; audio?: Float32Array;
            sampleRate?: number; message?: string;
          };
          if (data.type === 'status') {
            window.dispatchEvent(new CustomEvent('ongvang-tts-status', { detail: { text: data.text, progress: data.progress } }));
          } else if (data.type === 'ready' && !settled) {
            settled = true;
            window.clearTimeout(timeout);
            window.dispatchEvent(new CustomEvent('ongvang-tts-status', { detail: { text: 'Giọng đọc tiếng Việt đã sẵn sàng trên thiết bị.' } }));
            resolve();
          } else if (data.type === 'chunk' && data.id === this.localTtsActiveId && data.audio) {
            this.localTtsChunks.push(data.audio instanceof Float32Array ? data.audio : new Float32Array(data.audio));
          } else if (data.type === 'done' && data.id === this.localTtsActiveId) {
            const chunks = this.localTtsChunks;
            this.localTtsChunks = [];
            this.localTtsActiveId = null;
            this.localTtsResolve?.(this.encodeLocalWav(chunks, data.sampleRate || 24000));
            this.localTtsResolve = null;
          } else if (data.type === 'error') {
            if (!settled) {
              settled = true;
              window.clearTimeout(timeout);
              reject(new Error(data.message || 'Không tải được mô hình giọng đọc tiếng Việt.'));
            } else if (data.id === this.localTtsActiveId) {
              this.localTtsActiveId = null;
              this.localTtsChunks = [];
              this.localTtsResolve?.(null);
              this.localTtsResolve = null;
            }
          }
        };
        worker.onerror = () => {
          if (!settled) {
            settled = true;
            window.clearTimeout(timeout);
            reject(new Error('Không tải được mô hình giọng đọc tiếng Việt.'));
          } else {
            this.localTtsActiveId = null;
            this.localTtsChunks = [];
            this.localTtsResolve?.(null);
            this.localTtsResolve = null;
          }
        };
        worker.postMessage({
          type: 'init',
          modelUrl: 'https://huggingface.co/datmt24/tiny-voca-vi/resolve/main/onnx/tiny-voca-vi-v0.2.2-hnvocos-fp16.onnx',
        });
      } catch (error) {
        reject(error);
      }
    });
    this.localTtsReady.catch(() => {
      this.localTtsReady = null;
      this.localTtsWorker?.terminate();
      this.localTtsWorker = null;
    });
    return this.localTtsReady;
  }

  private encodeLocalWav(chunks: Float32Array[], sampleRate: number): Blob {
    const sampleCount = chunks.reduce((total, chunk) => total + chunk.length, 0);
    const buffer = new ArrayBuffer(44 + sampleCount * 2);
    const view = new DataView(buffer);
    const writeText = (offset: number, value: string) => {
      for (let i = 0; i < value.length; i += 1) view.setUint8(offset + i, value.charCodeAt(i));
    };
    writeText(0, 'RIFF');
    view.setUint32(4, 36 + sampleCount * 2, true);
    writeText(8, 'WAVE');
    writeText(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeText(36, 'data');
    view.setUint32(40, sampleCount * 2, true);
    let offset = 44;
    for (const chunk of chunks) {
      for (const rawSample of chunk) {
        const sample = Math.max(-1, Math.min(1, rawSample));
        view.setInt16(offset, sample < 0 ? sample * 32768 : sample * 32767, true);
        offset += 2;
      }
    }
    return new Blob([buffer], { type: 'audio/wav' });
  }

  private async speakLocalVietnamese(text: string, token: number, rate: number, onFinished?: () => void): Promise<boolean> {
    try {
      await this.createLocalTtsWorker();
      if (token !== this.playbackToken || !this.soundEnabled || !this.localTtsWorker) return true;
      const id = ++this.localTtsRequestId;
      this.localTtsActiveId = id;
      this.localTtsChunks = [];
      const audioBlob = await new Promise<Blob | null>((resolve) => {
        this.localTtsResolve = resolve;
        this.localTtsWorker?.postMessage({ type: 'speak', id, text, voiceId: 1, speed: Math.max(0.85, Math.min(1.15, rate)), pause: 1, stress: 1 });
      });
      if (token !== this.playbackToken || !this.soundEnabled) return true;
      if (!audioBlob) return false;
      const audioUrl = URL.createObjectURL(audioBlob);
      this.playAudioClipOrFallback(audioUrl, text, token, rate, 1, () => {
        URL.revokeObjectURL(audioUrl);
        onFinished?.();
      }, 1);
      window.setTimeout(() => URL.revokeObjectURL(audioUrl), 60000);
      return true;
    } catch (error) {
      window.dispatchEvent(new CustomEvent('ongvang-tts-status', {
        detail: { text: `Không tải được mô hình giọng đọc; đang dùng giọng dự phòng. ${error instanceof Error ? error.message : ''}` },
      }));
      return false;
    }
  }

  // ==================== BROWSER SPEECH FALLBACK ====================

  /**
   * Phát 1 câu/âm bằng Web Speech API trong cùng phiên playbackToken (dự phòng khi offline).
   * Luôn giữ pitch = 1.0 (trung tính) để KHÔNG làm méo dấu huyền, dấu nặng tiếng Việt.
   */
  private speakUtteranceWithToken(
    speechReadyText: string,
    token: number,
    rate: number,
    pitch: number,
    onFinished?: () => void
  ) {
    if (
      !this.soundEnabled ||
      token !== this.playbackToken ||
      typeof window === 'undefined' ||
      !('speechSynthesis' in window)
    ) {
      onFinished?.();
      return;
    }

    if (!speechReadyText) {
      onFinished?.();
      return;
    }

    let settled = false;
    let watchdogId: number | null = null;

    const finish = () => {
      if (settled) return;
      settled = true;
      if (watchdogId !== null) {
        window.clearTimeout(watchdogId);
        this.pendingTimers.delete(watchdogId);
        watchdogId = null;
      }
      if (token === this.playbackToken) {
        onFinished?.();
      }
    };

    try {
      const utterance = new SpeechSynthesisUtterance(speechReadyText);
      utterance.lang = 'vi-VN';
      utterance.rate = rate;
      utterance.pitch = pitch;

      const voices = window.speechSynthesis.getVoices();
      const viVoice = this.cachedViVoice || this.selectBestVietnameseVoice(voices);
      if (viVoice) {
        this.cachedViVoice = viVoice;
        utterance.voice = viVoice;
      }

      utterance.onend = finish;
      utterance.onerror = finish;

      // Dự phòng an toàn cho trường hợp Web Speech API trên mobile không gọi onend với âm đơn ngắn
      const estimatedMs = Math.max(1500, Math.min(18000, speechReadyText.length * 145 + 1200));
      watchdogId = this.scheduleTimer(finish, estimatedMs);

      window.speechSynthesis.speak(utterance);
    } catch {
      finish();
    }
  }

  /**
   * Phát file giáo viên thu sẵn hoặc WAV tổng hợp trên thiết bị qua HTMLAudioElement.
   * Giữ nguyên cao độ (preservesPitch = true) để dấu thanh tiếng Việt chuẩn xác ở tốc độ chậm vừa phải.
   * Nếu không phát được thì tự động dự phòng mượt mà về Web Speech API.
   */
  private playAudioClipOrFallback(
    audioUrl: string,
    fallbackSpeechText: string,
    token: number,
    fallbackRate: number,
    fallbackPitch: number,
    onFinished?: () => void,
    audioPlaybackRate: number = 1.0
  ) {
    if (!this.soundEnabled || token !== this.playbackToken || typeof window === 'undefined') {
      onFinished?.();
      return;
    }

    let watchdogId: number | null = null;
    const clearWatchdog = () => {
      if (watchdogId !== null) {
        window.clearTimeout(watchdogId);
        this.pendingTimers.delete(watchdogId);
        watchdogId = null;
      }
    };

    try {
      this.stopActiveAudio();
      const audio = new Audio(audioUrl);
      audio.preload = 'auto';

      // Bảo toàn cao độ thanh điệu tiếng Việt khi giảm nhẹ tốc độ đọc cho học sinh lớp 1
      const safePlaybackRate = Math.max(0.75, Math.min(1.15, audioPlaybackRate));
      audio.playbackRate = safePlaybackRate;
      try {
        (audio as any).preservesPitch = true;
        (audio as any).mozPreservesPitch = true;
        (audio as any).webkitPreservesPitch = true;
      } catch {
        // Ignore on browsers that don't expose preservesPitch
      }

      this.activeAudio = audio;

      let settled = false;
      const done = () => {
        if (settled) return;
        settled = true;
        clearWatchdog();
        if (this.activeAudio === audio) {
          this.activeAudio = null;
        }
        if (token === this.playbackToken) {
          onFinished?.();
        }
      };

      const fallbackToTTS = () => {
        if (settled) return;
        settled = true;
        clearWatchdog();
        if (this.activeAudio === audio) {
          this.activeAudio = null;
        }
        if (token === this.playbackToken) {
          this.speakUtteranceWithToken(fallbackSpeechText, token, fallbackRate, fallbackPitch, onFinished);
        }
      };

      audio.onended = done;
      audio.onerror = fallbackToTTS;

      const estimatedMs = Math.max(2600, Math.min(22000, fallbackSpeechText.length * 165 + 2200));
      watchdogId = this.scheduleTimer(done, estimatedMs);

      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(fallbackToTTS);
      }
    } catch {
      clearWatchdog();
      this.speakUtteranceWithToken(fallbackSpeechText, token, fallbackRate, fallbackPitch, onFinished);
    }
  }

  /**
   * Phát 1 đoạn tiếng Việt theo chuỗi ưu tiên:
   * 1. File thu âm giáo viên (nếu có khớp trực tiếp với tiếng/từ ngắn)
   * 2. TinyVoca-Vi tổng hợp trực tiếp trên thiết bị
   * 3. Web Speech API làm phương án dự phòng
   */
  private speakSmartWithToken(
    speechReadyText: string,
    token: number,
    options: {
      webSpeechRate: number;
      webSpeechPitch?: number;
      audioPlaybackRate: number;
      teacherAudioUrl?: string | null;
      allowWordOverrideLookup?: boolean;
      onFinished?: () => void;
    }
  ) {
    if (!this.soundEnabled || token !== this.playbackToken || typeof window === 'undefined') {
      options.onFinished?.();
      return;
    }

    if (!speechReadyText) {
      options.onFinished?.();
      return;
    }

    const webPitch = options.webSpeechPitch ?? 1.0;

    // Ưu tiên 1: File thu âm giọng giáo viên (nếu đã truyền hoặc khớp tiếng/từ ngắn)
    const teacherUrl =
      options.teacherAudioUrl ||
      (options.allowWordOverrideLookup && speechReadyText.length <= 28
        ? getWordAudioOverride(speechReadyText)
        : null);

    if (teacherUrl) {
      // File thu âm của giáo viên giữ tốc độ tự nhiên 1.0
      this.playAudioClipOrFallback(
        teacherUrl,
        speechReadyText,
        token,
        options.webSpeechRate,
        webPitch,
        options.onFinished,
        1.0
      );
      return;
    }

    // Ưu tiên đọc trực tiếp trên thiết bị bằng TinyVoca-Vi, không gửi câu chữ tới dịch vụ TTS.
    void this.speakLocalVietnamese(speechReadyText, token, options.audioPlaybackRate, options.onFinished).then((playedLocally) => {
      if (playedLocally || token !== this.playbackToken || !this.soundEnabled) return;

      // Luôn giữ đường dự phòng không gọi API tổng hợp giọng nói.
      this.speakUtteranceWithToken(speechReadyText, token, options.webSpeechRate, webPitch, options.onFinished);
    });
  }

  /**
   * Đọc văn bản Tiếng Việt chuẩn (tự động ngắt âm cũ tránh chồng tiếng)
   */
  public speakVietnamese(text: string, onEnd?: () => void, options?: SpeakVietnameseOptions) {
    this.stopAll();
    const token = this.playbackToken;

    if (!this.soundEnabled || typeof window === 'undefined') {
      if (onEnd) onEnd();
      return;
    }

    const speechReadyText = this.prepareSpeechText(text, options);
    if (!speechReadyText) {
      if (onEnd) onEnd();
      return;
    }

    const webRate = options?.rate ?? 0.88;
    // Luôn giữ pitch mặc định = 1.0 để không làm méo thanh điệu tiếng Việt (huyền, nặng, hỏi, ngã)
    const webPitch = options?.pitch ?? 1.0;
    const isShortWord = speechReadyText.split(/\s+/).length <= 3;
    const audioRate = isShortWord ? 0.88 : 0.94;

    this.speakSmartWithToken(speechReadyText, token, {
      webSpeechRate: webRate,
      webSpeechPitch: webPitch,
      audioPlaybackRate: audioRate,
      allowWordOverrideLookup: isShortWord,
      onFinished: onEnd,
    });
  }

  /**
   * Đọc lời hướng dẫn chung một lần khi bắt đầu lượt chơi, nghỉ ngắn rồi chạy hành động phát câu hỏi đầu tiên.
   * Sử dụng playbackToken nên tự động hủy an toàn nếu học sinh chuyển câu, chọn đáp án hoặc bấm nghe lại.
   */
  public speakIntroThenAction(
    introText: string,
    afterIntroAction: () => void,
    options?: { pauseAfterIntroMs?: number }
  ) {
    this.stopAll();
    const token = this.playbackToken;

    if (!this.soundEnabled || typeof window === 'undefined') {
      return;
    }

    const preparedIntro = this.prepareSpeechText(introText, { skipMathFormatting: true });
    if (!preparedIntro) {
      afterIntroAction();
      return;
    }

    const pauseMs = options?.pauseAfterIntroMs ?? 550;
    this.speakSmartWithToken(preparedIntro, token, {
      webSpeechRate: 0.9,
      webSpeechPitch: 1.0,
      audioPlaybackRate: 0.96,
      allowWordOverrideLookup: false,
      onFinished: () => {
        if (token !== this.playbackToken || !this.soundEnabled) return;
        this.scheduleTimer(() => {
          if (token !== this.playbackToken || !this.soundEnabled) return;
          afterIntroAction();
        }, pauseMs);
      },
    });
  }

  /**
   * Phát âm chuẩn chữ cái / âm / tiếng / từ cho các trò chơi luyện nghe Tiếng Việt lớp 1:
   * - Ưu tiên 1: File thu âm giọng giáo viên (hỗ trợ ĐẦY ĐỦ cả chữ cái, âm ghép lẫn tiếng/từ như "trời", "nồi"...).
   * - Ưu tiên 2: TinyVoca-Vi tổng hợp giọng tiếng Việt trực tiếp trên thiết bị.
   * - Ưu tiên 3: Web Speech API dự phòng khi không tải được mô hình.
   * - Mặc định đọc mẫu 2 lần với khoảng nghỉ rõ ràng (1000ms) giữa hai lần đọc.
   * - Tuyệt đối không sửa chính tả tiếng Việt để ép máy đọc.
   */
  public speakPhonicsSound(letterOrSound: string, options?: PhonicsSpeakOptions) {
    this.stopAll();
    const token = this.playbackToken;

    if (!this.soundEnabled || typeof window === 'undefined') {
      options?.onEnd?.();
      return;
    }

    const repeatCount = Math.max(1, options?.repeat ?? 2);
    const pauseMs = options?.pauseMs ?? 1000;
    const introPauseMs = options?.introPauseMs ?? 550;
    const isCustomWord = Boolean(options?.overrideSpeechText);
    const webSpeechRate = options?.rate ?? (isCustomWord ? 0.82 : 0.8);
    // Cao độ trung tính 1.0 để giữ trọn thanh điệu tiếng Việt
    const webSpeechPitch = 1.0;
    // Tốc độ đọc chậm vừa phải cho học sinh lớp 1.
    const targetAudioPlaybackRate = isCustomWord ? 0.88 : 0.86;

    const spokenUnit = isCustomWord
      ? this.prepareSpeechText(options!.overrideSpeechText!, {
          skipMathFormatting: true,
          skipVietnamesePhonicsFormatting: true,
        })
      : getPhonicsSpeechText(letterOrSound, {
          mode: options?.mode ?? 'sound',
          distinctIY: options?.distinctIY,
          distinctGGh: options?.distinctGGh,
          distinctNgNgh: options?.distinctNgNgh,
        });

    const startPlayback = () => {
      if (token !== this.playbackToken || !this.soundEnabled) return;

      // Luôn kiểm tra file thu âm giáo viên cho CẢ chữ cái/âm ghép LẪN tiếng/từ (vd: "rau", "trời", "nồi")
      const teacherAudioUrl = getWordOrPhonicsAudioOverride(spokenUnit, {
        isWordMode: isCustomWord,
        fallbackKey: letterOrSound,
      });

      // Kiểm soát chất lượng bắt buộc:
      // Tuyệt đối không dùng giọng TTS tự động đã bị giáo viên đánh dấu "Đọc sai" làm tiếng mẫu cho học sinh!
      if (
        !teacherAudioUrl &&
        !options?.allowBlockedForTeacherAudit &&
        isPronunciationBlockedForStudents(spokenUnit, {
          isWordMode: isCustomWord,
          fallbackKey: letterOrSound,
        })
      ) {
        options?.onEnd?.();
        return;
      }

      const playSingleTarget = (remaining: number) => {
        if (token !== this.playbackToken || !this.soundEnabled) return;
        if (remaining <= 0) {
          options?.onEnd?.();
          return;
        }

        const afterPlay = () => {
          if (token !== this.playbackToken || !this.soundEnabled) return;
          if (remaining > 1) {
            this.scheduleTimer(() => playSingleTarget(remaining - 1), pauseMs);
          } else {
            options?.onEnd?.();
          }
        };

        this.speakSmartWithToken(spokenUnit, token, {
          webSpeechRate,
          webSpeechPitch,
          audioPlaybackRate: targetAudioPlaybackRate,
          teacherAudioUrl,
          allowWordOverrideLookup: false,
          onFinished: afterPlay,
        });
      };

      if (options?.introText) {
        const preparedIntro = this.prepareSpeechText(options.introText, { skipMathFormatting: true });
        this.speakSmartWithToken(preparedIntro, token, {
          webSpeechRate: 0.88,
          webSpeechPitch: 1.0,
          audioPlaybackRate: 0.94,
          allowWordOverrideLookup: false,
          onFinished: () => {
            if (token !== this.playbackToken || !this.soundEnabled) return;
            this.scheduleTimer(() => playSingleTarget(repeatCount), introPauseMs);
          },
        });
      } else {
        playSingleTarget(repeatCount);
      }
    };

    // Đảm bảo đã nạp cả manifest dự án lẫn bản thu IndexedDB trước khi tra cứu
    void hydrateTeacherPronunciationAudio().then(startPlayback);
  }

  /**
   * Phát nghe thử trực tiếp 1 đường dẫn âm thanh (Blob URL hoặc /assets/audio/...) trong công cụ Kiểm tra phát âm giáo viên
   */
  public playAudioUrlPreview(audioUrl: string, onEnd?: () => void) {
    this.stopAll();
    const token = this.playbackToken;
    if (!this.soundEnabled || !audioUrl || typeof window === 'undefined') {
      onEnd?.();
      return;
    }
    try {
      const audio = new Audio(audioUrl);
      audio.preload = 'auto';
      this.activeAudio = audio;
      let settled = false;
      const done = () => {
        if (settled) return;
        settled = true;
        if (this.activeAudio === audio) this.activeAudio = null;
        if (token === this.playbackToken) onEnd?.();
      };
      audio.onended = done;
      audio.onerror = done;
      const p = audio.play();
      if (p && typeof p.catch === 'function') {
        p.catch(done);
      }
    } catch {
      onEnd?.();
    }
  }

  /**
   * Sequence 1: Play correct chime -> concise diverse praise -> specific explanation (without double-praise)
   */
  public playCorrectFeedback(explanation?: string, onEnd?: () => void, customPraisePhrase?: string) {
    this.stopAll();
    const token = this.playbackToken;
    this.playCorrect();

    if (!this.soundEnabled) {
      if (onEnd) onEnd();
      return;
    }

    const praise = customPraisePhrase || this.pickPraisePhrase();
    const cleanedExplanation = explanation ? stripDuplicateLeadPraise(explanation) : '';
    const fullSpeech = cleanedExplanation ? `${praise} ${cleanedExplanation}` : praise;

    this.scheduleTimer(() => {
      if (token !== this.playbackToken) return;
      const prepared = this.prepareSpeechText(fullSpeech);
      this.speakSmartWithToken(prepared, token, {
        webSpeechRate: 0.88,
        webSpeechPitch: 1.0,
        audioPlaybackRate: 0.95,
        allowWordOverrideLookup: false,
        onFinished: onEnd,
      });
    }, 260);
  }

  /**
   * Sequence 2: Play gentle chime -> concise diverse encouragement -> specific hint
   */
  public playIncorrectFeedback(
    hint?: string,
    isSecondAttempt?: boolean,
    onEnd?: () => void,
    customEncouragePhrase?: string
  ) {
    this.stopAll();
    const token = this.playbackToken;
    this.playTryAgain();

    if (!this.soundEnabled) {
      if (onEnd) onEnd();
      return;
    }

    const encourage = customEncouragePhrase || this.pickEncouragePhrase(Boolean(isSecondAttempt));
    const speech = hint ? `${encourage} ${hint}` : encourage;

    this.scheduleTimer(() => {
      if (token !== this.playbackToken) return;
      const prepared = this.prepareSpeechText(speech);
      this.speakSmartWithToken(prepared, token, {
        webSpeechRate: 0.88,
        webSpeechPitch: 1.0,
        audioPlaybackRate: 0.95,
        allowWordOverrideLookup: false,
        onFinished: onEnd,
      });
    }, 260);
  }

  /**
   * Replay just the explanation or question without chimes
   */
  public replaySpeech(text: string, onEnd?: () => void) {
    this.speakVietnamese(text, onEnd);
  }

  public stopSpeech() {
    this.playbackToken += 1;
    this.localTtsWorker?.postMessage({ type: 'stop' });
    this.localTtsActiveId = null;
    this.localTtsChunks = [];
    this.localTtsResolve?.(null);
    this.localTtsResolve = null;
    this.clearAllTimers();
    this.stopActiveAudio();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore cancel errors on legacy WebViews
      }
    }
  }

  public stopAll() {
    this.stopSpeech();
  }
}

export const sound = new SoundManager();
