// src/data/site.js
//
// Thông tin thương hiệu và kênh liên hệ của Forever - sửa MỘT chỗ này là Header, Footer,
// popup đặt thiệp, trang Liên hệ và nút nổi đều đổi theo.
//
// Mục nào để chuỗi rỗng ('') thì giao diện tự ẩn mục đó (không hiện số điện thoại / email giả).

export const BRAND = {
    name: 'Forever',
    fullName: 'Forever - Thiệp cưới online',
    tagline: 'Kể chuyện tình yêu của bạn',
    logo: '/assets/images/brand/logo.png',            // chữ hồng - dùng trên nền sáng
    logoWhite: '/assets/images/brand/logo-white.png', // chữ trắng - dùng trên nền tối
    icon: '/assets/images/brand/icon-192.png',
    cover: '/assets/images/brand/cover.webp',
    // Nửa phải của ảnh bìa (chỉ phần các mẫu thiệp, không có chữ) - dùng ở hero trang Giới thiệu
    coverPhones: '/assets/images/brand/cover-phones.webp',
    avatar: '/assets/images/brand/avatar.webp',
    // Biểu tượng cỡ lớn (960px) làm nền hero trang Giới thiệu
    iconLarge: '/assets/images/brand/icon-hero.webp'
};

export const CONTACT = {
    facebook: 'https://www.facebook.com/thiepcuoionline.forever',
    messenger: 'https://m.me/thiepcuoionline.forever',
    tiktok: 'https://www.tiktok.com/@thiepcuoionline.forever',
    threads: 'https://www.threads.com/@thiepcuoi.forever',
    instagram: 'https://www.instagram.com/thiepcuoi.forever/',
    email: 'thiepcuoiforever.contact@gmail.com',
    // TODO: bổ sung khi có - để trống thì không hiển thị
    phone: '',        // ví dụ: '0912 345 678'
    zalo: '',         // ví dụ: 'https://zalo.me/0912345678'
    address: 'Hà Nội, Việt Nam'
};

/** Các trang mạng xã hội của Forever - dùng cho `sameAs` trong dữ liệu có cấu trúc (JSON-LD). */
export const SOCIAL_PROFILES = [CONTACT.facebook, CONTACT.tiktok, CONTACT.threads, CONTACT.instagram].filter(Boolean);

/** Số điện thoại dạng bấm gọi được: "0912 345 678" -> "tel:0912345678". */
export const phoneHref = (phone = CONTACT.phone) => (phone ? `tel:${phone.replace(/[^\d+]/g, '')}` : '');
