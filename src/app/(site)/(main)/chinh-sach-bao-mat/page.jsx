import PrivacyPolicyPage from '@/views/PrivacyPolicyPage.jsx';
import { seoConfigs } from '@/views/seo-configs.js';
import { routePage } from '@/lib/routePage.jsx';

const page = routePage(seoConfigs.privacy, () => <PrivacyPolicyPage />);

export const generateMetadata = page.generateMetadata;
export default page.Page;
