// Trang chi tiết một mẫu thiệp: /mau-thiep/<id>
// Dữ liệu: src/content/projects/<id>.json (quản lý ở /admin → Mẫu thiệp).
import { notFound } from 'next/navigation';
import ProjectDetail from '@/views/projects/ProjectDetail.jsx';
import JsonLd from '@/lib/JsonLd.jsx';
import { getProjects } from '@/lib/content.js';
import { withImageDetails } from '@/lib/imageDetails.js';
import { buildMetadata, buildSchemas } from '@/lib/seo.js';
import { getTemplateSeo } from '@/views/seo-configs.js';

export const generateStaticParams = () => getProjects().map((template) => ({ slug: template.id }));

/** Cấu hình SEO của mẫu thiệp theo slug (null nếu không có mẫu). */
const loadRoute = async (params) => {
    const { slug } = await params;
    const template = getProjects().find((item) => item.id === slug);
    if (!template) return null;

    const route = getTemplateSeo(template);
    return { slug, route: { ...route, image: withImageDetails(route.image) } };
};

export async function generateMetadata({ params }) {
    const loaded = await loadRoute(params);
    return loaded ? buildMetadata(loaded.route) : {};
}

export default async function Page({ params }) {
    const loaded = await loadRoute(params);
    if (!loaded) notFound();

    return (
        <>
            <JsonLd schemas={buildSchemas(loaded.route)} />
            <ProjectDetail slug={loaded.slug} />
        </>
    );
}
