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
    generateItemListSchema,
    generateServiceSchema,
    organizationSchema,
    websiteSchema
} from '../components/SEO/schemas.js';
import {translateList} from '../i18n/translate.js';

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

/** Dịch vụ chính của Forever (trang chủ). Chưa khai báo giá: bảng giá hiện là nội dung mẫu. */
const serviceSchema = () =>
    generateServiceSchema({
        serviceName: 'Thiết kế thiệp cưới online',
        serviceType: 'Thiệp cưới online',
        description: SITE.description,
        url: '/'
    });

/** Tên ngắn của trang trong breadcrumb (không lấy thẻ <title> vì có kèm tên thương hiệu). */
const crumbName = (route) => route.breadcrumb || route.headline || route.title;

const homeCrumb = () => ({name: seoConfigs.home.breadcrumb, url: '/'});

/** Structured data (JSON-LD) của một route. */
export const buildSchemas = (route) => {
    // Bài viết
    if (route.type === 'article' && route.headline) {
        return [
            generateBreadcrumbSchema([
                homeCrumb(),
                {name: seoConfigs.news.breadcrumb, url: seoConfigs.news.path},
                {name: crumbName(route), url: route.path}
            ]),
            generateArticleSchema(route)
        ];
    }

    // Một mẫu thiệp
    if (route.template) {
        const images = route.images?.length ? route.images : [resolveOgImage(route.image).url];
        return [
            generateBreadcrumbSchema([
                homeCrumb(),
                {name: seoConfigs.templates.breadcrumb, url: seoConfigs.templates.path},
                {name: crumbName(route), url: route.path}
            ]),
            {
                '@context': 'https://schema.org',
                '@type': 'CreativeWork',
                name: route.headline,
                description: route.description,
                url: toAbsoluteUrl(route.path),
                image: images.map((image) => toAbsoluteUrl(image)),
                inLanguage: SITE.lang,
                ...(route.categories?.length ? {genre: route.categories} : {}),
                ...(route.features?.length ? {keywords: route.features.join(', ')} : {}),
                creator: {'@id': organizationSchema['@id']}
            }
        ];
    }

    // Trang chủ
    if (route.path === '/') {
        return [organizationSchema, websiteSchema, serviceSchema(), faqSchema()];
    }

    const breadcrumb = generateBreadcrumbSchema([homeCrumb(), {name: crumbName(route), url: route.path}]);

    // Kho mẫu thiệp: liệt kê các mẫu để công cụ tìm kiếm thấy đủ trang con
    if (route.path === seoConfigs.templates.path && route.items?.length) {
        return [
            breadcrumb,
            generateItemListSchema({
                name: route.title,
                items: route.items.map((item) => ({name: item.headline, url: item.path}))
            })
        ];
    }

    if (route.path === seoConfigs.pricing.path) return [breadcrumb, faqSchema()];

    return [breadcrumb];
};
