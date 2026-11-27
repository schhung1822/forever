import AiData from '@/views/services/AiData.jsx';
import { seoConfigs } from '@/views/seo-configs.js';
import { routePage } from '@/lib/routePage.jsx';

const page = routePage(seoConfigs.services['ai-data'], () => <AiData />);

export const generateMetadata = page.generateMetadata;
export default page.Page;
