import React, { useMemo, useState } from 'react';
import { Download, FileSpreadsheet, KeyRound, LoaderCircle, Upload } from 'lucide-react';
import type { ClassEntity } from '../types';
import { getAuthHeaders } from '../utils/auth';

interface RosterRow {
  studentId: string;
  fullName: string;
}

interface ProvisionedRow extends RosterRow {
  pin: string;
}

interface TeacherStudentRosterPanelProps {
  classes: ClassEntity[];
  onProvisioned: () => void;
}

function normalizeNameForLogin(name: string): string {
  return name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'd').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

function columnIndex(headers: unknown[], aliases: string[]): number {
  const normalized = headers.map((value) => String(value ?? '').normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'd').trim().toLowerCase().replace(/\s+/g, ' '));
  return normalized.findIndex((value) => aliases.includes(value));
}

function parseCsvText(text: string): unknown[][] {
  const cleanText = text.replace(/^\uFEFF/, '');
  const firstLine = cleanText.split(/\r?\n/, 1)[0] || '';
  const delimiter = (firstLine.match(/;/g)?.length || 0) > (firstLine.match(/,/g)?.length || 0) ? ';' : ',';
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let insideQuotes = false;
  for (let i = 0; i < cleanText.length; i += 1) {
    const char = cleanText[i];
    if (char === '"') {
      if (insideQuotes && cleanText[i + 1] === '"') { field += '"'; i += 1; }
      else insideQuotes = !insideQuotes;
    } else if (!insideQuotes && char === delimiter) {
      row.push(field); field = '';
    } else if (!insideQuotes && (char === '\n' || char === '\r')) {
      if (char === '\r' && cleanText[i + 1] === '\n') i += 1;
      row.push(field); rows.push(row); row = []; field = '';
    } else {
      field += char;
    }
  }
  row.push(field);
  if (row.some((cell) => cell.trim())) rows.push(row);
  return rows;
}

export async function parseRoster(file: File): Promise<RosterRow[]> {
  const isCsv = file.name.toLowerCase().endsWith('.csv');
  let rows: unknown[][];
  if (isCsv) {
    rows = parseCsvText(await file.text());
  } else {
    const XLSX = await import('xlsx');
    const workbook = XLSX.read(await file.arrayBuffer(), { type: 'array', raw: true });
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    if (!sheet) throw new Error('File chưa có trang tính dữ liệu.');
    rows = XLSX.utils.sheet_to_json<unknown[]>(sheet, { header: 1, defval: '' });
  }
  if (rows.length < 2) throw new Error('File cần có hàng tiêu đề và ít nhất một học sinh.');
  const headers = rows[0] || [];
  const sttIndex = columnIndex(headers, ['stt', 'so thu tu', 'no', 'number', '#']);
  const nameIndex = columnIndex(headers, ['ho va ten', 'ho ten', 'ten hoc sinh', 'name', 'student name']);
  if (sttIndex < 0 || nameIndex < 0) {
    throw new Error('Cần có hai cột tiêu đề STT và Họ và tên.');
  }

  const parsed: RosterRow[] = [];
  const seen = new Set<string>();
  rows.slice(1).forEach((row) => {
    const rawStt = row[sttIndex];
    const fullName = String(row[nameIndex] ?? '').normalize('NFC').trim().replace(/\s+/g, ' ');
    if ((rawStt === '' || rawStt == null) && !fullName) return;
    const sttText = String(rawStt ?? '').trim();
    if (!/^\d{1,3}$/.test(sttText) || !fullName) {
      throw new Error(`Dòng ${parsed.length + 2}: thiếu STT hoặc Họ và tên hợp lệ.`);
    }
    const paddedStt = sttText.padStart(2, '0');
    const studentId = `${paddedStt}-${normalizeNameForLogin(fullName)}`.toUpperCase();
    if (studentId.length > 40) throw new Error(`Dòng ${parsed.length + 2}: tên quá dài để tạo tên đăng nhập.`);
    if (seen.has(studentId)) throw new Error(`Mã đăng nhập bị lặp trong file: ${studentId}.`);
    seen.add(studentId);
    parsed.push({ studentId, fullName });
  });
  if (!parsed.length) throw new Error('Không tìm thấy học sinh hợp lệ trong file.');
  if (parsed.length > 100) throw new Error('Mỗi lần nhập tối đa 100 học sinh.');
  return parsed;
}

export const TeacherStudentRosterPanel: React.FC<TeacherStudentRosterPanelProps> = ({ classes, onProvisioned }) => {
  const [classId, setClassId] = useState(classes[0]?.id || '');
  const [preview, setPreview] = useState<RosterRow[]>([]);
  const [created, setCreated] = useState<ProvisionedRow[]>([]);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [isReading, setIsReading] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const selectedClass = useMemo(() => classes.find((item) => item.id === classId), [classes, classId]);

  const handleFile = async (file?: File) => {
    setError(''); setNotice(''); setCreated([]); setPreview([]);
    if (!file) return;
    setIsReading(true);
    try {
      setPreview(await parseRoster(file));
    } catch (err: any) {
      setError(err?.message || 'Không đọc được file danh sách.');
    } finally {
      setIsReading(false);
    }
  };

  const createAccounts = async () => {
    if (!classId || !preview.length || isCreating) return;
    setIsCreating(true); setError(''); setNotice('');
    try {
      const response = await fetch('/api/teacher/students/bulk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
        body: JSON.stringify({ classId, students: preview }),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload?.error || 'Chưa tạo được tài khoản học sinh.');
      const newAccounts: ProvisionedRow[] = payload.created || [];
      setCreated(newAccounts);
      const failedCount = (payload.failed || []).length;
      setNotice(`Đã tạo ${newAccounts.length} tài khoản${failedCount ? `; ${failedCount} dòng chưa tạo được` : ''}. Tải file PIN trước khi đóng mục này.`);
      if (newAccounts.length) onProvisioned();
      if (failedCount) setError((payload.failed as Array<{ studentId: string; error: string }>).map((item) => `${item.studentId}: ${item.error}`).join('\n'));
    } catch (err: any) {
      setError(err?.message || 'Không thể kết nối máy chủ.');
    } finally {
      setIsCreating(false);
    }
  };

  const downloadPins = async () => {
    if (!created.length) return;
    const XLSX = await import('xlsx');
    const sheet = XLSX.utils.aoa_to_sheet([
      ['STT', 'Họ và tên', 'Tên đăng nhập', 'Mã PIN'],
      ...created.map((student) => [student.studentId.split('-')[0], student.fullName, student.studentId, student.pin]),
    ]);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, sheet, 'Tai khoan hoc sinh');
    XLSX.writeFile(workbook, `tai-khoan-${selectedClass?.name || 'lop'}-${new Date().toISOString().slice(0, 10)}.xlsx`);
    setCreated([]);
    setPreview([]);
    setNotice('Đã tải file. PIN không được lưu lại; nếu thất lạc, hãy đặt lại PIN cho từng học sinh.');
  };

  return (
    <section className="rounded-3xl border-2 border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-amber-50 p-4 sm:p-6 space-y-4">
      <div className="flex items-start gap-3">
        <div className="rounded-2xl bg-emerald-100 p-3 text-emerald-800"><FileSpreadsheet className="h-5 w-5" /></div>
        <div>
          <h3 className="font-black text-slate-900">Tạo tài khoản từ danh sách lớp</h3>
          <p className="mt-1 text-xs sm:text-sm text-slate-600">Chọn lớp, nhập file CSV/XLSX có cột STT và Họ và tên. Tên đăng nhập tạo theo dạng 01-nguyen-minh-an.</p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-[minmax(180px,1fr)_minmax(220px,1fr)_auto] sm:items-end">
        <label className="space-y-1 text-xs font-bold text-slate-700">
          <span>Lớp</span>
          <select value={classId} onChange={(event) => setClassId(event.target.value)} className="w-full rounded-xl border border-emerald-200 bg-white px-3 py-2.5 text-sm">
            {classes.map((item) => <option key={item.id} value={item.id}>{item.name} — {item.schoolName}</option>)}
          </select>
        </label>
        <label className="space-y-1 text-xs font-bold text-slate-700">
          <span>Danh sách (.xlsx, .csv)</span>
          <input type="file" accept=".xlsx,.csv,text/csv" disabled={!classes.length || isReading} onChange={(event) => void handleFile(event.target.files?.[0])} className="block w-full rounded-xl border border-emerald-200 bg-white px-3 py-2 text-xs file:mr-2 file:rounded-lg file:border-0 file:bg-emerald-100 file:px-2 file:py-1.5 file:font-bold file:text-emerald-900" />
        </label>
        <button type="button" onClick={() => void createAccounts()} disabled={!classId || !preview.length || isCreating} className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-black text-white hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50">
          {isCreating ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <KeyRound className="h-4 w-4" />}
          Tạo tài khoản & PIN
        </button>
      </div>

      {isReading && <p className="text-sm text-slate-600">Đang đọc danh sách…</p>}
      {preview.length > 0 && <p className="text-sm font-bold text-emerald-900">Đã đọc {preview.length} học sinh. Hệ thống sẽ tạo PIN 6 số ngẫu nhiên.</p>}
      {notice && <p role="status" className="rounded-xl bg-emerald-100 px-3 py-2 text-sm font-semibold text-emerald-900">{notice}</p>}
      {error && <pre role="alert" className="whitespace-pre-wrap rounded-xl bg-rose-50 px-3 py-2 text-sm font-semibold text-rose-800">{error}</pre>}
      {created.length > 0 && <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-3">
        <p className="text-sm font-bold text-amber-950">PIN chỉ được hiện một lần. Tải file và lưu ở nơi an toàn trước khi tiếp tục.</p>
        <button type="button" onClick={() => void downloadPins()} className="inline-flex items-center gap-2 rounded-xl bg-amber-600 px-4 py-2.5 text-sm font-black text-white hover:bg-amber-700"><Download className="h-4 w-4" />Tải danh sách tài khoản</button>
      </div>}
    </section>
  );
};
