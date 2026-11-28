// sitemap.xml - sinh lúc build.
import { getNewsItems, getProjects } from '@/lib/content.js';
import { getNewsSeo, getTemplateSeo, seoRoutes, toAbsoluteUrl } from '@/views/seo-configs.js';

export default function sitemap() {
    const templateRoutes = getProjects().map((template) => getTemplateSeo(template));
    const newsRoutes = getNewsItems({ withBody: true }).map((news) => getNewsSeo(news));

    return [...seoRoutes, ...templateRoutes, ...newsRoutes].map((route) => {
        // Ảnh cho Google Images: mọi màn hình của mẫu thiệp / ảnh bìa bài viết
        const images = route.template ? route.images : route.type === 'article' && route.image ? [route.image.url] : [];

        return {
            url: toAbsoluteUrl(route.path),
            // Chỉ khai <lastmod> khi biết ngày sửa thật (bài viết: ngày đăng). Google bỏ qua <lastmod> của cả
            // sitemap nếu thấy nó không đáng tin - vd mọi trang đều ghi ngày build mới nhất dù không đổi nội dung.
            ...(route.publishedTime ? { lastModified: route.publishedTime } : {}),
            changeFrequency: route.changefreq || 'monthly',
            priority: route.priority ?? 0.5,
            ...(images?.length ? { images: images.map((image) => toAbsoluteUrl(image)) } : {})
        };
    });
}
