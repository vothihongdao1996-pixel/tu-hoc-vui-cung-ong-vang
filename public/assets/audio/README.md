# Hướng dẫn bổ sung file thu âm giọng giáo viên (Tiếng Việt lớp 1)

Hệ thống phát âm của **Học Vui Cùng Ong Vàng** hoạt động theo thứ tự ưu tiên 3 lớp:

1. **Ưu tiên 1 – File thu âm của giáo viên** (nếu đã khai báo trong `teacher-audio-manifest.json`).
2. **Ưu tiên 2 – Giọng Tiếng Việt chuẩn miễn phí qua máy chủ (`/api/tts`)** (ổn định, đồng nhất trên mọi thiết bị).
3. **Ưu tiên 3 – Web Speech API (`vi-VN`, cao độ chuẩn `pitch = 1.0`)** tự động dự phòng khi mất mạng.

## Cách thay giọng đọc cho bất kỳ tiếng/từ hoặc âm/chữ nào (không cần sửa mã nguồn)

1. Thu âm tiếng/từ bằng giọng giáo viên (định dạng `.mp3`, `.wav` hoặc `.m4a`, rõ âm đầu – vần – dấu thanh, cắt gọn khoảng lặng đầu/cuối).
2. Chép file vào thư mục:
   - `public/assets/audio/words/` (cho tiếng/từ như `trời`, `nồi`, `sông`, `xông`, `rừng`, `dừng`, `gió`…)
   - `public/assets/audio/phonics/` (cho chữ cái/âm ghép như `ă`, `â`, `tr`, `ch`, `s`, `x`, `n`, `l`…)
3. Mở file `public/assets/audio/teacher-audio-manifest.json` và thêm dòng tương ứng (giữ nguyên chính tả tiếng Việt có dấu):

```json
{
  "phonics": {
    "tr": "/assets/audio/phonics/tr.mp3"
  },
  "words": {
    "trời": "/assets/audio/words/troi-huyen.mp3",
    "nồi": "/assets/audio/words/noi-huyen.mp3"
  }
}
```

4. Tải lại trang — hệ thống sẽ tự động phát đúng file thu âm của giáo viên 2 lần có khoảng nghỉ rõ ràng, không ảnh hưởng giao diện hay ngân hàng câu hỏi.
