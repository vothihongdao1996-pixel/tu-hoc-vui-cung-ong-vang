# Học vui cùng Ong Vàng

Ứng dụng trò chơi học tập Toán và Tiếng Việt lớp 1. Dự án dùng React, Vite, Express, Firebase và triển khai frontend cùng API serverless trên Vercel.

## Chạy trên máy

Yêu cầu Node.js 22 trở lên.

```powershell
npm install
Copy-Item .env.example .env.local
npm run dev
```

Mở địa chỉ local mà terminal in ra. Điền `GEMINI_API_KEY` trong `.env.local` nếu cần các tính năng dùng Gemini. Các chức năng tạo tài khoản học sinh cho giáo viên cần cấu hình `FIREBASE_ADMIN_SERVICE_ACCOUNT_JSON`.

## Cấu hình Firebase

`firebase-applet-config.json` là cấu hình Firebase Web App phía trình duyệt. Tệp này không chứa service-account private key. Khi bàn giao cho project Firebase khác, thay các giá trị trong tệp bằng cấu hình Web App của project đó.

Trong Firebase của khách:

1. Bật Authentication Email/Password và tạo Firestore database.
2. Rà soát rồi triển khai `firestore.rules` cho project.
3. Tạo service account có quyền cần thiết với Authentication và Firestore. Đặt JSON service account trong secret `FIREBASE_ADMIN_SERVICE_ACCOUNT_JSON`; không commit hoặc gửi secret qua ZIP.

Backend tự đọc `projectId` từ `firebase-applet-config.json`. Có thể đặt `FIREBASE_PROJECT_ID` để ghi đè giá trị này.

## Đưa lên GitHub và Vercel

`vercel.json` đã cấu hình build command `npm run build`, thư mục output `dist`, API serverless và rewrite cho ứng dụng. `package.json` khai báo Node.js 22.

1. Clone repository GitHub khách đang dùng, giải nén ZIP rồi chép nội dung thư mục dự án vào đúng thư mục gốc của repository. Giữ các file ẩn như `.gitignore` và `.env.example`; không thêm `.env.local`, service-account JSON, `node_modules` hoặc `server_data`.
2. Commit và push lên nhánh production (thường là `main`). Nếu Vercel project đã kết nối nhánh này, Vercel sẽ tự build và deploy; nếu chưa, import đúng repository và nối với project Vercel đang phục vụ tên miền khách.
3. Đặt Root Directory trong Vercel là thư mục chứa `package.json` và `vercel.json`.
4. Trong **Project → Settings → Environment Variables**, thêm các biến:
   - `SESSION_SECRET`: chuỗi ngẫu nhiên dài ít nhất 32 ký tự, giữ ổn định giữa các lần deploy.
   - `FIREBASE_ADMIN_SERVICE_ACCOUNT_JSON`: JSON service account một dòng của Firebase project.
   - `GEMINI_API_KEY`: chỉ cần nếu khách bật tính năng Gemini.
   - `FIREBASE_PROJECT_ID`: chỉ cần nếu muốn ghi đè `projectId` trong cấu hình Firebase.
5. Chọn Node.js 22 nếu Vercel không tự nhận từ `package.json`; lưu cấu hình rồi redeploy để áp dụng environment variables.
6. Kiểm tra trang chủ, đăng nhập, dữ liệu Firestore, API teacher và log Functions sau khi deploy.

Không đặt private key, Gemini key hoặc secret khác trong GitHub hay ZIP. Mỗi Vercel project cần được cấp các biến môi trường riêng trong Dashboard.

## Giọng đọc

Giọng TinyVoca-Vi được tổng hợp trong trình duyệt; câu chữ không gửi lên dịch vụ TTS. Lần phát đầu tải mô hình khoảng 14 MB cùng WebAssembly runtime, rồi lưu mô hình trong trình duyệt để dùng lại. Máy cần Internet ở lần tải đầu.

## Kiểm tra mã nguồn

```powershell
npm run lint
npm run build
```
