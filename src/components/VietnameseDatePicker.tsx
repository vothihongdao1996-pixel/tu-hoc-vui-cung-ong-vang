import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Calendar, ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  addDaysToYmd,
  formatDateLongVi,
  formatDateVi,
  getTodayYmdVietnam,
  parseDdMmYyyyToYmd,
  parseYmdStrict,
  toYmdString,
} from '../utils/dateFormat';

interface VietnameseDatePickerProps {
  /** Standard storage format 'YYYY-MM-DD' or empty string */
  value: string;
  onChange: (nextYmd: string) => void;
  placeholder?: string;
  id?: string;
  /** Optional minimum allowed date in 'YYYY-MM-DD' (dates earlier than minYmd are disabled) */
  minYmd?: string;
  /** Custom Vietnamese message when user types a date earlier than minYmd */
  minErrorMessage?: string;
  /** Whether clearing to empty is allowed (default: true) */
  allowClear?: boolean;
  /** Label for the clear button inside calendar popover (default: 'Không hạn') */
  clearLabel?: string;
  /** Accessible label for the text input */
  ariaLabel?: string;
  /** Alignment of calendar popover on larger screens (default: 'right') */
  align?: 'left' | 'right';
}

const WEEKDAY_HEADERS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

export const VietnameseDatePicker: React.FC<VietnameseDatePickerProps> = ({
  value,
  onChange,
  placeholder = 'DD/MM/YYYY (vd: 07/12/2026)',
  id,
  minYmd,
  minErrorMessage,
  allowClear = true,
  clearLabel = 'Không hạn',
  ariaLabel = 'Chọn ngày theo định dạng DD/MM/YYYY',
  align = 'right',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const todayYmd = getTodayYmdVietnam();
  const normalizedMinYmd = useMemo(() => {
    const p = parseYmdStrict(minYmd);
    return p ? toYmdString(p.year, p.month, p.day) : undefined;
  }, [minYmd]);

  const parsedValue = useMemo(() => parseYmdStrict(value), [value]);
  const parsedToday = useMemo(() => parseYmdStrict(todayYmd)!, [todayYmd]);

  const [isOpen, setIsOpen] = useState(false);
  const [inputText, setInputText] = useState(() => (value ? formatDateVi(value, '') : ''));
  const [inputError, setInputError] = useState('');
  const [viewYear, setViewYear] = useState<number>(() => parsedValue?.year || parsedToday.year);
  const [viewMonth, setViewMonth] = useState<number>(() => parsedValue?.month || parsedToday.month);

  // Sync display text when external value changes
  useEffect(() => {
    setInputText(value ? formatDateVi(value, '') : '');
    setInputError('');
    const p = parseYmdStrict(value);
    if (p) {
      setViewYear(p.year);
      setViewMonth(p.month);
    }
  }, [value]);

  // Close popover when clicking outside or pressing Escape
  useEffect(() => {
    if (!isOpen) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const calendarCells = useMemo(() => {
    const firstDayUtc = new Date(Date.UTC(viewYear, viewMonth - 1, 1));
    // Monday-first offset: Sun(0)->6, Mon(1)->0, ..., Sat(6)->5
    const leadingEmpty = (firstDayUtc.getUTCDay() + 6) % 7;
    const daysInMonth = new Date(Date.UTC(viewYear, viewMonth, 0)).getUTCDate();
    const cells: Array<{ day: number | null; ymd: string | null }> = [];
    for (let i = 0; i < leadingEmpty; i++) {
      cells.push({ day: null, ymd: null });
    }
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push({ day: d, ymd: toYmdString(viewYear, viewMonth, d) });
    }
    while (cells.length % 7 !== 0) {
      cells.push({ day: null, ymd: null });
    }
    return cells;
  }, [viewYear, viewMonth]);

  const handlePrevMonth = () => {
    if (viewMonth === 1) {
      setViewMonth(12);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 12) {
      setViewMonth(1);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handleSelectYmd = (ymd: string) => {
    if (!ymd) {
      if (!allowClear) return;
      onChange('');
      setInputText('');
      setInputError('');
      setIsOpen(false);
      return;
    }
    if (normalizedMinYmd && ymd < normalizedMinYmd) {
      setInputError(
        minErrorMessage || `Ngày chọn không được trước ${formatDateVi(normalizedMinYmd)}.`
      );
      return;
    }
    onChange(ymd);
    setInputText(formatDateVi(ymd, ''));
    setInputError('');
    setIsOpen(false);
  };

  const handleTextCommit = () => {
    const trimmed = inputText.trim();
    if (!trimmed) {
      if (allowClear) {
        onChange('');
        setInputError('');
      } else {
        const fallbackYmd = value || todayYmd;
        setInputText(formatDateVi(fallbackYmd, ''));
        setInputError('');
      }
      return;
    }
    const parsedYmd = parseDdMmYyyyToYmd(trimmed);
    if (!parsedYmd) {
      setInputError('Nhập đúng định dạng Ngày/Tháng/Năm (DD/MM/YYYY), ví dụ: 07/12/2026.');
      return;
    }
    if (normalizedMinYmd && parsedYmd < normalizedMinYmd) {
      setInputError(
        minErrorMessage || `Ngày chọn không được trước ${formatDateVi(normalizedMinYmd)}.`
      );
      return;
    }
    setInputError('');
    onChange(parsedYmd);
    setInputText(formatDateVi(parsedYmd, ''));
  };

  const quickBaseYmd = normalizedMinYmd && normalizedMinYmd > todayYmd ? normalizedMinYmd : todayYmd;
  const quickOptions = useMemo(() => {
    const items = [
      { label: 'Hôm nay', ymd: todayYmd },
      { label: 'Ngày mai', ymd: addDaysToYmd(todayYmd, 1) },
      { label: '+3 ngày', ymd: addDaysToYmd(quickBaseYmd, 3) },
      { label: '+7 ngày', ymd: addDaysToYmd(quickBaseYmd, 7) },
    ];
    // Deduplicate and filter out dates earlier than minYmd
    const seen = new Set<string>();
    return items.filter((item) => {
      if (normalizedMinYmd && item.ymd < normalizedMinYmd) return false;
      if (seen.has(item.ymd)) return false;
      seen.add(item.ymd);
      return true;
    });
  }, [todayYmd, quickBaseYmd, normalizedMinYmd]);

  return (
    <div ref={containerRef} className="relative space-y-1">
      <div className="relative flex items-center">
        <input
          id={id}
          type="text"
          inputMode="numeric"
          value={inputText}
          onFocus={() => setIsOpen(true)}
          onChange={(e) => {
            setInputText(e.target.value);
            setInputError('');
          }}
          onBlur={handleTextCommit}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              handleTextCommit();
              setIsOpen(false);
            }
          }}
          placeholder={placeholder}
          aria-label={ariaLabel}
          className={`w-full pl-3.5 pr-16 py-2 rounded-2xl border-2 focus:outline-hidden text-xs font-bold text-slate-800 bg-white font-mono ${
            inputError
              ? 'border-rose-400 focus:border-rose-500'
              : 'border-amber-200 focus:border-amber-400'
          }`}
        />
        <div className="absolute right-2 flex items-center gap-1">
          {allowClear && value && (
            <button
              type="button"
              onClick={() => handleSelectYmd('')}
              className="p-1 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-700 cursor-pointer"
              title="Xóa ngày đã chọn"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="p-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-800 transition-colors cursor-pointer"
            title="Mở lịch tiếng Việt (DD/MM/YYYY)"
          >
            <Calendar className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {value && !inputError && (
        <p className="text-[11px] font-semibold text-amber-900">
          Đã chọn: <strong>{formatDateLongVi(value)}</strong> ({formatDateVi(value)})
        </p>
      )}
      {inputError && <p className="text-[11px] font-bold text-rose-600">{inputError}</p>}

      {isOpen && (
        <div
          className={`absolute left-0 ${
            align === 'right' ? 'sm:right-0 sm:left-auto' : 'sm:left-0'
          } z-40 mt-1 w-[min(18.5rem,calc(100vw-2rem))] bg-white rounded-2xl border-2 border-amber-300 shadow-xl p-3 space-y-2.5 animate-fade-in`}
        >
          {/* Month Navigation */}
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={handlePrevMonth}
              className="p-1.5 rounded-xl hover:bg-amber-50 text-amber-900 cursor-pointer"
              title="Tháng trước"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="text-xs font-black text-amber-950 select-none">
              Tháng {viewMonth} năm {viewYear}
            </div>
            <button
              type="button"
              onClick={handleNextMonth}
              className="p-1.5 rounded-xl hover:bg-amber-50 text-amber-900 cursor-pointer"
              title="Tháng sau"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Weekday Headers */}
          <div className="grid grid-cols-7 gap-1 text-center">
            {WEEKDAY_HEADERS.map((wd) => (
              <span key={wd} className="text-[10px] font-black text-slate-500 py-0.5">
                {wd}
              </span>
            ))}
          </div>

          {/* Day Cells */}
          <div className="grid grid-cols-7 gap-1 text-center">
            {calendarCells.map((cell, idx) => {
              if (!cell.day || !cell.ymd) {
                return <span key={`empty-${idx}`} className="h-8" />;
              }
              const isSelected = cell.ymd === value;
              const isToday = cell.ymd === todayYmd;
              const isDisabled = Boolean(normalizedMinYmd && cell.ymd < normalizedMinYmd);
              const isPast = cell.ymd < todayYmd;
              return (
                <button
                  key={cell.ymd}
                  type="button"
                  disabled={isDisabled}
                  onClick={() => handleSelectYmd(cell.ymd!)}
                  className={`h-8 rounded-xl text-xs font-bold transition-all ${
                    isDisabled
                      ? 'text-slate-300 bg-slate-50/70 cursor-not-allowed line-through'
                      : isSelected
                        ? 'bg-amber-500 text-white font-black shadow-xs cursor-pointer'
                        : isToday
                          ? 'bg-amber-100 text-amber-950 border border-amber-400 font-black cursor-pointer'
                          : isPast
                            ? 'text-slate-400 hover:bg-slate-100 cursor-pointer'
                            : 'text-slate-700 hover:bg-amber-50 cursor-pointer'
                  }`}
                  title={
                    isDisabled
                      ? `${formatDateLongVi(cell.ymd)} (không thể chọn trước ${formatDateVi(normalizedMinYmd)})`
                      : formatDateLongVi(cell.ymd)
                  }
                >
                  {cell.day}
                </button>
              );
            })}
          </div>

          {/* Quick Pick Row */}
          <div className="pt-2 border-t border-amber-100 flex flex-wrap items-center justify-between gap-1.5 text-[11px]">
            <div className="flex flex-wrap items-center gap-1">
              {quickOptions.map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => handleSelectYmd(opt.ymd)}
                  className="px-2 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-900 font-bold cursor-pointer"
                >
                  {opt.label}
                </button>
              ))}
            </div>
            {allowClear && (
              <button
                type="button"
                onClick={() => handleSelectYmd('')}
                className="px-2 py-1 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 font-bold cursor-pointer"
              >
                {clearLabel}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
