# Hiệu ứng từ React Bits

Các file trong thư mục này được chép từ thư viện [React Bits](https://reactbits.dev) (bản **JS + Tailwind**).
React Bits không cài qua npm như một gói: mỗi component là một file tự đứng, chép về rồi sửa tuỳ ý.
Điều khoản sử dụng: xem trang giấy phép của React Bits.

| Component | Đang dùng ở | Tác dụng |
|---|---|---|
| `SplitText` | Hero - dòng "Thiệp cưới online" | Từng chữ cái trồi lên |
| `BlurText` | Hero - dòng chữ viết tay | Từng từ hiện ra từ mờ tới rõ |
| `ShinyText` | Hero - nhãn nhỏ | Vệt sáng lướt qua chữ |
| `Particles` | Hero - nền | Hạt sáng bay lên nhè nhẹ (WebGL) |
| `BounceCards` | Hero - `home/HeroPhones.jsx` | Quạt thiệp nảy vào, rê chuột thì xoè ra, bấm để xem mẫu |
| `CircularText` | Hero - con dấu xoay | Chữ chạy vòng tròn |
| `Magnet` | Nút chính ở hero và header | Nút "hút" theo con trỏ |
| `CurvedLoop` | `home/KeywordMarquee.jsx` | Dải ruy băng chữ gợn sóng chạy ngang, kéo được |
| `GlareHover` | Thẻ mẫu thiệp (`wedding/ui.jsx` → `PhoneFrame glare`) | Vệt sáng lướt qua màn hình khi rê chuột |
| `TiltedCard` | Trang chi tiết mẫu thiệp | Thẻ nghiêng 3D theo con trỏ |
| `Aurora` | Section Quy trình - nền | Cực quang hồng (WebGL) |
| `SpotlightCard` | Thẻ Quy trình, thẻ Cam kết | Quầng sáng bám theo con trỏ |
| `StarBorder` | Bảng giá - nút của gói nổi bật | Đốm sáng chạy quanh viền nút |
| `GradientText` | Tiêu đề "trọn vẹn lời mời", trang Giới thiệu | Chữ gradient chuyển động |
| `ScrollReveal` | Trang Giới thiệu - câu dẫn | Chữ rõ dần theo nhịp cuộn |
| `ClickSpark` | Toàn site (`SiteShell.jsx`) | Tia sáng toé ra ở chỗ bấm chuột |

`DriftWall.jsx` là file có sẵn của mẫu web gốc, hiện chưa dùng.

## Thêm component mới

1. Mở component trên reactbits.dev, chọn bản **JS + Tailwind**, chép mã vào thư mục này.
2. Cài gói phụ thuộc nếu trang đó yêu cầu. Dự án đã có sẵn `gsap`, `@gsap/react` và `motion`.
3. Dự án dùng **Tailwind 3**, còn React Bits viết cho Tailwind 4. Phần lớn class chạy bình thường,
   riêng các class số tuỳ ý của Tailwind 4 thì phải đổi sang dạng ngoặc vuông, ví dụ
   `-z-1` → `-z-[1]`, `outline-offset-3` → `outline-offset-[3px]`.

## Những chỗ đã sửa so với bản gốc

Mỗi file đã sửa đều có dòng `// ĐÃ SỬA` ở đầu file:

- `BounceCards` - thêm prop `cardAspect` để thẻ có dáng màn hình điện thoại 9:16 (bản gốc chỉ có thẻ vuông).
- `CurvedLoop` - bỏ `min-h-screen` ở khung ngoài để dải chữ không chiếm trọn chiều cao màn hình;
  `separatorColor` tô màu mọi dấu phân cách trong chuỗi (bản gốc chỉ tô dấu cuối mỗi vòng lặp);
  thêm prop `separatorGap` (số khoảng trắng hai bên dấu phân cách).
- `StarBorder` - đổi hai class Tailwind 4 sang cú pháp Tailwind 3.

## Lưu ý khi dùng

- Hiệu ứng chỉ chạy ở trình duyệt nên file nào dùng chúng cũng cần `'use client'`.
- `Particles` và `Aurora` vẽ bằng WebGL: mỗi trang chỉ nên đặt một vài cái.
- Chữ đi qua `SplitText` / `BlurText` được tách thành nhiều thẻ con. Font phải đặt bằng class trên
  chính component đó (đã được kế thừa xuống thẻ con - xem ghi chú về font trong `src/index.css`).
