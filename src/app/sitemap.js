// sitemap.xml - sinh lúc build.
import { getNewsItems, getProjects } from '@/lib/content.js';
import { withImageDetails } from '@/lib/imageDetails.js';
import { getNewsSeo, getTemplateSeo, resolveOgImage, seoRoutes, toAbsoluteUrl } from '@/views/seo-configs.js';

export default function sitemap() {
    const today = new Date().toISOString().split('T')[0];

    const templateRoutes = getProjects().map((template) => getTemplateSeo(template));

    const newsRoutes = getNewsItems({ withBody: true }).map((news) => {
        const route = getNewsSeo(news);
        return { ...route, image: withImageDetails(route.image) };
    });

    return [...seoRoutes, ...templateRoutes, ...newsRoutes].map((route) => ({
        url: toAbsoluteUrl(route.path),
        // Bài viết: ngày đăng thật; trang khác: ngày build
        lastModified: route.publishedTime || today,
        changeFrequency: route.changefreq || 'monthly',
        priority: route.priority ?? 0.5,
        // Ảnh bìa bài viết / ảnh mẫu thiệp (Google Images)
        ...((route.type === 'article' || route.template) && route.image
            ? { images: [resolveOgImage(route.image).url] }
            : {})
    }));
}
