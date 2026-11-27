import MiniAppBeautyVerse from '@/views/projects/MiniAppBeautyVerse.jsx';
import { seoConfigs } from '@/views/seo-configs.js';
import { routePage } from '@/lib/routePage.jsx';

const page = routePage(seoConfigs.projects['miniapp-beautysummit-2026'], () => <MiniAppBeautyVerse />);

export const generateMetadata = page.generateMetadata;
export default page.Page;
