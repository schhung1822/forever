// src/lib/seo.js - chuyển cấu hình SEO (src/views/seo-configs.js) thành Metadata của Next.js
// và JSON-LD. Không phụ thuộc React nên dùng được ở mọi nơi trên server.
import {
    SITE,
    resolveOgImage,
    seoConfigs,
    toAbsoluteUrl
} from '../views/seo-configs.js';
import {
    generateArticleSchema,
    generateBreadcrumbSchema,
    generateFaqSchema,
    organizationSchema,
    websiteSchema
} from '../components/SEO/schemas.js';
import {translate, translateList} from '../i18n/translate.js';

/** `route` là một object cấu hình SEO trong seo-configs.js (hoặc getNewsSeo / getTemplateSeo). */
export const buildMetadata = (route) => {
    const image = resolveOgImage(route.image);
    const canonical = toAbsoluteUrl(route.path);
    const type = route.type || 'website';

    const ogImage = {
        url: image.url,
        secureUrl: image.url,
        alt: image.alt,
        ...(image.type ? {type: image.type} : {}),
        ...(image.width ? {width: image.width} : {}),
        ...(image.height ? {height: image.height} : {})
    };

    return {
        title: {absolute: route.title},
        description: route.description,
        keywords: route.keywords || undefined,
        authors: [{name: SITE.name}],
        robots: {index: true, follow: true, 'max-image-preview': 'large'},
        alternates: {canonical},
        openGraph: {
            type,
            title: route.title,
            description: route.description,
            url: canonical,
            siteName: SITE.siteName,
            locale: SITE.locale,
            images: [ogImage],
            ...(type === 'article'
                ? {
                      ...(route.publishedTime ? {publishedTime: route.publishedTime} : {}),
                      ...(route.section ? {section: route.section} : {}),
                      ...(route.tags?.length ? {tags: route.tags} : {})
                  }
                : {})
        },
        twitter: {
            card: 'summary_large_image',
            title: route.title,
            description: route.description,
            ...(SITE.twitterHandle ? {site: SITE.twitterHandle, creator: SITE.twitterHandle} : {}),
            images: [{url: image.url, alt: image.alt}]
        },
        other: {
            language: 'Vietnamese',
            'geo.region': 'VN',
            'geo.placename': 'Hanoi'
        }
    };
};

/** Metadata cho trang không nên index (404...). */
export const buildNoindexMetadata = ({title, description}) => ({
    title: {absolute: title},
    description,
    robots: {index: false, follow: true}
});

/** Câu hỏi thường gặp (dùng chung cho trang chủ và trang bảng giá). */
const faqSchema = () => generateFaqSchema(translateList('home.faq.items'));

/** Structured data (JSON-LD) của một route. */
export const buildSchemas = (route) => {
    // Bài viết
    if (route.type === 'article' && route.headline) {
        return [
            generateBreadcrumbSchema([
                {name: translate('common.home'), url: '/'},
                {name: translate('nav.news'), url: seoConfigs.news.path},
                {name: route.headline, url: route.path}
            ]),
            generateArticleSchema(route)
        ];
    }

    // Một mẫu thiệp
    if (route.template) {
        return [
            generateBreadcrumbSchema([
                {name: translate('common.home'), url: '/'},
                {name: translate('nav.templates'), url: seoConfigs.templates.path},
                {name: route.headline, url: route.path}
            ]),
            {
                '@context': 'https://schema.org',
                '@type': 'CreativeWork',
                name: route.headline,
                description: route.description,
                url: toAbsoluteUrl(route.path),
                image: resolveOgImage(route.image).url,
                inLanguage: SITE.lang,
                creator: {'@id': organizationSchema['@id']}
            }
        ];
    }

    // Trang chủ
    if (route.path === '/') {
        return [organizationSchema, websiteSchema, faqSchema()];
    }

    const breadcrumb = generateBreadcrumbSchema([
        {name: translate('common.home'), url: '/'},
        {name: route.title, url: route.path}
    ]);

    if (route.path === seoConfigs.pricing.path) return [breadcrumb, faqSchema()];

    return [breadcrumb];
};
