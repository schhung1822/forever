// Bảng giá: /bang-gia
import Pricing from '@/views/Pricing.jsx';
import { seoConfigs } from '@/views/seo-configs.js';
import { routePage } from '@/lib/routePage.jsx';

const page = routePage(seoConfigs.pricing, () => <Pricing />);

export const generateMetadata = page.generateMetadata;
export default page.Page;
