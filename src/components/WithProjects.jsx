// src/components/WithProjects.jsx - Server Component: nạp dự án từ src/content rồi cấp cho cây bên dưới
import {getProjects} from '../lib/content.js';
import {ProjectsProvider} from './ProjectsProvider.jsx';

export default function WithProjects({children}) {
    return <ProjectsProvider projects={getProjects()}>{children}</ProjectsProvider>;
}
