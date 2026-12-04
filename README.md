# Landing page Mini Hippo – Sinh viên VHU

Trang tĩnh để đưa lên Vercel. Form đăng ký gửi data về Google Sheet thông qua Apps Script.

## Thư mục
- `index.html` – trang landing page
- `assets/` – hình ảnh
- `vercel.json` – cấu hình Vercel (cache ảnh)
- `Code.gs.txt` – code Apps Script (dán vào Apps Script, không cần đưa lên Vercel)

## Trước khi deploy
1. Dán `Code.gs.txt` vào Apps Script → Triển khai → Phiên bản mới.
2. Link web app đã được gắn trong `index.html` (biến `APPS_SCRIPT_URL`).

## Cập nhật sau này
Sửa file trên GitHub → Vercel tự deploy lại sau khoảng 1 phút.
