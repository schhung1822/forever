# Chữ hiển thị (i18n)

Website chỉ có tiếng Việt. Chữ vẫn gom trong một từ điển để sửa nội dung ở một chỗ:

- `translations/vi.js` - từ điển, truy cập bằng dot-path (`nav.services.title`).
- `const {t, tm} = useI18n();` - `t(key, vars?)` lấy chuỗi (có nội suy `{{tên}}`), `tm(key)` lấy danh sách.
- `translate(key)` / `translateList(key)` - dùng ở server (metadata, sitemap...).
- `Link` (từ `../i18n`) - bọc `next/link`, nhận prop `to` hoặc `href`.

Thiếu key thì trang in ra đúng tên key (và log cảnh báo khi chạy `npm run dev`).
Chạy `npm run check-i18n` để tìm key được gọi trong code mà từ điển không có.
