import Contact from '@/views/Contact.jsx';
import { seoConfigs } from '@/views/seo-configs.js';
import { routePage } from '@/lib/routePage.jsx';

const page = routePage(seoConfigs.contact, () => <Contact />);

export const generateMetadata = page.generateMetadata;
export default page.Page;
