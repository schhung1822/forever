import Portfolio from '@/views/projects/Portfolio.jsx';
import { seoConfigs } from '@/views/seo-configs.js';
import { routePage } from '@/lib/routePage.jsx';

const page = routePage(seoConfigs.projects.portfolio, () => <Portfolio />);

export const generateMetadata = page.generateMetadata;
export default page.Page;
