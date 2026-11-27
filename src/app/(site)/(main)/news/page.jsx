import NewsListPage from '@/views/news/NewsListPage.jsx';
import { seoConfigs } from '@/views/seo-configs.js';
import { routePage } from '@/lib/routePage.jsx';
import { getNewsItems } from '@/lib/content.js';

// Danh sách không cần nội dung từng bài -> không truyền `context` xuống client cho nhẹ trang
const page = routePage(seoConfigs.news, () => <NewsListPage items={getNewsItems()} />);

export const generateMetadata = page.generateMetadata;
export default page.Page;
