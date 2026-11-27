import TiktokAds from '@/views/services/TiktokAds.jsx';
import { seoConfigs } from '@/views/seo-configs.js';
import { routePage } from '@/lib/routePage.jsx';

const page = routePage(seoConfigs.services['tiktok-ads'], () => <TiktokAds />);

export const generateMetadata = page.generateMetadata;
export default page.Page;
