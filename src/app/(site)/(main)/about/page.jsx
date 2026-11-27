import About from '@/views/About.jsx';
import { seoConfigs } from '@/views/seo-configs.js';
import { routePage } from '@/lib/routePage.jsx';

const page = routePage(seoConfigs.about, () => <About />);

export const generateMetadata = page.generateMetadata;
export default page.Page;
