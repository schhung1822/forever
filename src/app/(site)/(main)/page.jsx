import Home from '@/views/Home.jsx';
import { seoConfigs } from '@/views/seo-configs.js';
import { routePage } from '@/lib/routePage.jsx';

const page = routePage(seoConfigs.home, () => <Home />);

export const generateMetadata = page.generateMetadata;
export default page.Page;
