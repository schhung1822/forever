import MarketingOutsource from '@/views/services/MarketingOutsource.jsx';
import { seoConfigs } from '@/views/seo-configs.js';
import { routePage } from '@/lib/routePage.jsx';

const page = routePage(seoConfigs.services['marketing-outsource'], () => <MarketingOutsource />);

export const generateMetadata = page.generateMetadata;
export default page.Page;
