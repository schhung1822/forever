// Kho mẫu thiệp: /mau-thiep
import Projects from '@/views/projects/Projects.jsx';
import { seoConfigs } from '@/views/seo-configs.js';
import { routePage } from '@/lib/routePage.jsx';

const page = routePage(seoConfigs.templates, () => <Projects />);

export const generateMetadata = page.generateMetadata;
export default page.Page;
