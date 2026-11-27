import SiteShell from '@/components/SiteShell.jsx';
import WithProjects from '@/components/WithProjects.jsx';

// Kho mẫu thiệp được cấp cho toàn bộ site: popup "Đặt thiệp" trong Header cần danh sách mẫu
// để khách chọn, ngoài ra trang chủ / kho mẫu / chi tiết mẫu cũng dùng chung dữ liệu này.
export default function MainLayout({ children }) {
    return (
        <WithProjects>
            <SiteShell>{children}</SiteShell>
        </WithProjects>
    );
}
