import DatLich from '@/views/DatLich.jsx';
import { seoConfigs } from '@/views/seo-configs.js';
import { routePage } from '@/lib/routePage.jsx';

const page = routePage(seoConfigs.datLich, () => <DatLich />);

export const generateMetadata = page.generateMetadata;
export default page.Page;
