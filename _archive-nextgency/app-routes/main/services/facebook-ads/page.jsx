import FacebookAds from '@/views/services/FacebookAds.jsx';
import { seoConfigs } from '@/views/seo-configs.js';
import { routePage } from '@/lib/routePage.jsx';

const page = routePage(seoConfigs.services['facebook-ads'], () => <FacebookAds />);

export const generateMetadata = page.generateMetadata;
export default page.Page;
