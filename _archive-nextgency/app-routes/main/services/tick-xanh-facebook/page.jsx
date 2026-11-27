import Tick from '@/views/services/Tick.jsx';
import { seoConfigs } from '@/views/seo-configs.js';
import { routePage } from '@/lib/routePage.jsx';

const page = routePage(seoConfigs.services['tick-xanh-facebook'], () => <Tick />);

export const generateMetadata = page.generateMetadata;
export default page.Page;
