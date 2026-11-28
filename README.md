# Forever - Thiệp cưới online

Website bán thiệp cưới online. Next.js 16 (App Router) + React 19 + Tailwind CSS 3, giao diện tiếng Việt.
Dựng lại từ mẫu web agency (Nextgency): tái sử dụng khung trang, trang quản trị, SEO và các section có sẵn.

## Chạy

```bash
npm install
npm run dev      # http://localhost:3000  (trang quản trị: /admin)
npm run build    # build production (trang tĩnh + sitemap.xml + robots.txt)
npm run start    # chạy bản đã build
npm run lint
npm run check-i18n
```

Biến môi trường: xem `.env.example` (sao chép thành `.env.local`).

## Các trang

| Đường dẫn | Nội dung | File |
|---|---|---|
| `/` | Trang chủ | `src/views/Home.jsx` (thêm / bớt / đổi thứ tự section ở đây) |
| `/mau-thiep`, `/mau-thiep/<mã>` | Kho mẫu thiệp, chi tiết mẫu | `src/views/projects/` |
| `/bang-gia` | Bảng giá | `src/views/Pricing.jsx` |
| `/news` | Cẩm nang cưới (blog) | `src/views/news/` |
| `/about`, `/contact` | Giới thiệu, Liên hệ | `src/views/About.jsx`, `Contact.jsx` |
| `/admin` | Quản trị mẫu thiệp và bài viết | `src/admin/` |

## Sửa nội dung ở đâu

| Muốn sửa | File |
|---|---|
| Chữ trên website, **bảng giá**, câu hỏi thường gặp, cam kết | `src/i18n/translations/wedding.js` |
| Số điện thoại, Zalo, email, link fanpage / TikTok / Instagram / Threads | `src/data/site.js` (để trống mục nào thì giao diện tự ẩn mục đó) |
| Mẫu thiệp, bài viết | Trang `/admin`, hoặc file trong `src/content/` |
| Tiêu đề / mô tả SEO từng trang, tên trong breadcrumb | `src/views/seo-configs.js` |
| Mã xác minh Google Search Console / Bing | `GOOGLE_SITE_VERIFICATION`, `BING_SITE_VERIFICATION` (xem `.env.example`) |
| Màu thương hiệu, font | `tailwind.config.js` (màu `brand`, `ink`), `src/lib/fonts.js` |
| Logo, favicon, ảnh chia sẻ | `public/assets/images/brand/` |

Giá, thời gian giao thiệp và chính sách trong `wedding.js` là **nội dung mẫu** - tìm `GIÁ MẪU` / `CHÍNH SÁCH MẪU`
và chỉnh theo thực tế trước khi đưa website lên mạng. Ảnh mẫu thiệp trong `public/assets/images/templates/`
là ảnh minh hoạ; thay bằng ảnh chụp thiệp thật qua `/admin → Mẫu thiệp` (ảnh dọc, tỉ lệ 9:16).

## Form đặt thiệp báo về Zalo

Khách gửi form (popup "Đặt thiệp", cuối trang chủ, trang Liên hệ) → trình duyệt gọi `POST /api/lead` →
server nhắn nội dung vào Zalo của bạn qua Zalo Bot. Cần hai biến `ZALO_BOT_TOKEN` và `ZALO_BOT_CHAT_ID`
trong `.env.local` (và trên Vercel) - các bước lấy token và chat_id ghi trong `.env.example`.

```bash
npm run zalo:check   # kiểm tra token, lấy chat_id, gửi tin thử
```

Chưa khai báo hai biến này thì form báo lỗi cho khách và server ghi lỗi `[lead]` vào log.

## Cấu trúc

| Thư mục | Nội dung |
|---|---|
| `src/app/(site)/` | Route của website công khai |
| `src/app/(admin)/admin/` | Route trang quản trị (giao diện ở `src/admin/`) |
| `src/app/api/` | Route Handlers: `/api/admin`, `/api/news` (logic ở `server/admin/`), `/api/lead` (form đặt thiệp, logic ở `server/lead/`) |
| `server/notify/zalo.js` | Gửi thông báo về Zalo qua Zalo Bot |
| `src/views/` | Nội dung từng trang (Client Components) và cấu hình SEO |
| `src/components/home/` | Các section của trang chủ |
| `src/components/wedding/` | Thành phần dùng chung: nút, khung điện thoại, thẻ mẫu thiệp, form đặt thiệp |
| `src/components/reactbits/` | Hiệu ứng lấy từ [React Bits](https://reactbits.dev) - xem `README.md` trong thư mục đó |
| `src/lib/` | Đọc nội dung (`content.js`), Metadata/JSON-LD (`seo.js`), font (`fonts.js`) |
| `src/content/` | Mẫu thiệp (`projects/`) và bài viết (`news/`) dạng JSON/Markdown |
| `src/i18n/` | Chữ hiển thị: `wedding.js` (của Forever) ghép đè lên `vi.js` (của mẫu gốc) |
| `_archive-nextgency/` | Route, bài viết và dự án của website agency gốc - lưu lại để tham khảo, không được build |

Các section của mẫu gốc (trang dịch vụ, đặt lịch, đối tác, cảm nhận khách hàng...) vẫn nằm trong
`src/components/` và `src/views/services/` với bảng màu mới, sẵn sàng để dùng lại khi cần.

Đăng bài / sửa mẫu thiệp qua `/admin` hoặc `/api/news` tạo commit GitHub → Vercel build lại.
