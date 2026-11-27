import WorkflowAutomation from '@/views/projects/WorkflowAutomation.jsx';
import { seoConfigs } from '@/views/seo-configs.js';
import { routePage } from '@/lib/routePage.jsx';

const page = routePage(seoConfigs.projects.workflow, () => <WorkflowAutomation />);

export const generateMetadata = page.generateMetadata;
export default page.Page;
