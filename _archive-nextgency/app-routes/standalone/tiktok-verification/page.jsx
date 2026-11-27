import TiktokVerification from '@/views/TiktokVerification.jsx';

// Trang xác minh tên miền TikTok: không để công cụ tìm kiếm index
export const metadata = {
    title: { absolute: 'TikTok verification' },
    robots: { index: false, follow: false }
};

export default function Page() {
    return <TiktokVerification />;
}
