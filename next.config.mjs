// next.config.mjs

// Tên miền của website, dùng cho canonical / og:url / sitemap (đọc ở src/views/seo-configs.js).
//   1. NEXT_PUBLIC_SITE_URL nếu đã khai báo (vd https://tenmien.vn)
//   2. Trên Vercel: tên miền production của project
//   3. Chạy máy cá nhân: http://localhost:3000
const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '') ||
    'http://localhost:3000';

/** @type {import('next').NextConfig} */
const nextConfig = {
    poweredByHeader: false,

    // Đưa giá trị đã suy ra ở trên vào cả server lẫn trình duyệt để hai phía luôn khớp nhau
    env: {
        NEXT_PUBLIC_SITE_URL: siteUrl
    },

    async redirects() {
        return [
            // Đường dẫn của mẫu web gốc -> trang tương ứng của Forever
            {source: '/projects', destination: '/mau-thiep', permanent: true},
            {source: '/projects/all', destination: '/mau-thiep', permanent: true},
            {source: '/pricing', destination: '/bang-gia', permanent: true},
            // Trang chủ /admin chưa có nội dung riêng -> vào thẳng danh sách mẫu thiệp
            {source: '/admin', destination: '/admin/projects', permanent: false},
            {source: '/admin/docs', destination: '/admin/docs/huong-dan', permanent: false}
        ];
    }
};

export default nextConfig;
