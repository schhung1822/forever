// Layout gốc riêng của /admin: không header/footer, không đa ngôn ngữ, không SEO.
import '@/index.css';
import { fontVariables } from '@/lib/fonts.js';
import AdminApp from '@/admin/AdminApp.jsx';

export const metadata = {
    title: { absolute: 'Quản trị nội dung | Forever' },
    // Lớp thứ hai chặn index (robots.txt đã Disallow /admin/)
    robots: { index: false, follow: false },
    icons: { icon: '/assets/images/brand/favicon-32.png' }
};

export default function AdminRootLayout({ children }) {
    return (
        <html lang="vi" className={fontVariables}>
            <body>
                <AdminApp>{children}</AdminApp>
            </body>
        </html>
    );
}
