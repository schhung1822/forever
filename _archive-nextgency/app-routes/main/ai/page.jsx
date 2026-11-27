import ToolContentAI from '@/views/services/ToolContentAI.jsx';
import { seoConfigs } from '@/views/seo-configs.js';
import { routePage } from '@/lib/routePage.jsx';

const page = routePage(seoConfigs.services['tool-content-ai'], () => <ToolContentAI />);

export const generateMetadata = page.generateMetadata;
export default page.Page;
