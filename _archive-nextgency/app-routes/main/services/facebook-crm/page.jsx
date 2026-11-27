import FacebookCrm from '@/views/services/FacebookCrm.jsx';
import { seoConfigs } from '@/views/seo-configs.js';
import { routePage } from '@/lib/routePage.jsx';

const page = routePage(seoConfigs.services['facebook-crm'], () => <FacebookCrm />);

export const generateMetadata = page.generateMetadata;
export default page.Page;
