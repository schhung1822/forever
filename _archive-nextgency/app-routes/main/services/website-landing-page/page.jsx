import WebsiteLandingPage from '@/views/services/WebsiteLandingPage.jsx';
import { seoConfigs } from '@/views/seo-configs.js';
import { routePage } from '@/lib/routePage.jsx';
import WithProjects from '@/components/WithProjects.jsx';

const page = routePage(seoConfigs.services['website-landing-page'], () => <WithProjects><WebsiteLandingPage /></WithProjects>);

export const generateMetadata = page.generateMetadata;
export default page.Page;
