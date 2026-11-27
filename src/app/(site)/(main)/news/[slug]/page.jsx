// Trang chi tiết bài viết: /news/<slug>-<id>
import { notFound } from 'next/navigation';
import NewsDetailPage from '@/views/news/NewsDetailPage.jsx';
import JsonLd from '@/lib/JsonLd.jsx';
import { getNewsItem, getNewsItems, newsIdFromSlug } from '@/lib/content.js';
import { withImageDetails } from '@/lib/imageDetails.js';
import { buildMetadata, buildSchemas } from '@/lib/seo.js';
import { getNewsSeo } from '@/views/seo-configs.js';

export const generateStaticParams = () =>
    getNewsItems().map((news) => ({ slug: `${news.slug}-${news.id}` }));

/** Bài viết theo slug + cấu hình SEO (null nếu không có bài). */
const loadArticle = async (params) => {
    const { slug } = await params;
    const news = getNewsItem(newsIdFromSlug(slug));
    if (!news) return null;

    const route = getNewsSeo(news);
    return { news, route: { ...route, image: withImageDetails(route.image) } };
};

export async function generateMetadata({ params }) {
    const article = await loadArticle(params);
    return article ? buildMetadata(article.route) : {};
}

export default async function Page({ params }) {
    const article = await loadArticle(params);
    if (!article) notFound();

    return (
        <>
            <JsonLd schemas={buildSchemas(article.route)} />
            <NewsDetailPage news={article.news} items={getNewsItems()} />
        </>
    );
}
