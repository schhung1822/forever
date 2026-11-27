import GoogleAds from '@/views/services/GoogleAds.jsx';
import { seoConfigs } from '@/views/seo-configs.js';
import { routePage } from '@/lib/routePage.jsx';

const page = routePage(seoConfigs.services['google-ads'], () => <GoogleAds />);

export const generateMetadata = page.generateMetadata;
export default page.Page;
