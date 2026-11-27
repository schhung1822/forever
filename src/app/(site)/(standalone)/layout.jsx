import SiteShell from '@/components/SiteShell.jsx';

// Landing page tự mang header/footer riêng - ẩn header/footer chung của site
export default function StandaloneLayout({ children }) {
    return <SiteShell standalone>{children}</SiteShell>;
}
