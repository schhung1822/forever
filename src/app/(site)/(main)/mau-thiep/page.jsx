// Kho mẫu thiệp: /mau-thiep
import Projects from '@/views/projects/Projects.jsx';
import { getProjects } from '@/lib/content.js';
import { getTemplateSeo, seoConfigs } from '@/views/seo-configs.js';
import { routePage } from '@/lib/routePage.jsx';

// `items`: các mẫu thiệp đang có - in thành danh sách (ItemList) trong JSON-LD của trang
const page = routePage(
    () => ({ ...seoConfigs.templates, items: getProjects().map((template) => getTemplateSeo(template)) }),
    () => <Projects />
);

export const generateMetadata = page.generateMetadata;
export default page.Page;
