// src/components/SEO/schemas.js
// Structured data (JSON-LD). Các schema theo trang
// được ghép ở src/lib/seo.js (buildSchemas) và in bằng src/lib/JsonLd.jsx.

import {DEFAULT_OG_IMAGE, SITE, toAbsoluteUrl} from '../../views/seo-configs.js';

const ORGANIZATION_ID = `${SITE.baseUrl}/#organization`;

export const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: SITE.siteName,
    alternateName: SITE.name,
    url: SITE.baseUrl,
    logo: toAbsoluteUrl(SITE.logo),
    image: toAbsoluteUrl(DEFAULT_OG_IMAGE.url),
    description: SITE.description,
    sameAs: SITE.socialProfiles,
    ...(SITE.email ? {email: SITE.email} : {}),
    address: {
        '@type': 'PostalAddress',
        addressLocality: 'Hà Nội',
        addressCountry: 'VN'
    }
};

const organizationReference = {
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: SITE.name,
    url: SITE.baseUrl,
    logo: {'@type': 'ImageObject', url: organizationSchema.logo}
};

export const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE.baseUrl}/#website`,
    url: SITE.baseUrl,
    name: SITE.siteName,
    inLanguage: SITE.lang,
    publisher: {'@id': ORGANIZATION_ID}
};

export const generateServiceSchema = ({
                                          serviceName,
                                          serviceType,
                                          description,
                                          areaServed = 'Việt Nam',
                                          url,
                                          image
                                      }) => ({
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: serviceName,
    serviceType: serviceType || serviceName,
    description,
    url: toAbsoluteUrl(url),
    image: toAbsoluteUrl(image || DEFAULT_OG_IMAGE.url),
    areaServed: {'@type': 'Country', name: areaServed},
    provider: {'@id': ORGANIZATION_ID}
});

export const generateBreadcrumbSchema = (items) => ({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: toAbsoluteUrl(item.url)
    }))
});

/** Danh sách các trang con của một trang tổng hợp (vd kho mẫu thiệp): nhận [{name, url}]. */
export const generateItemListSchema = ({name, items = []}) => ({
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        url: toAbsoluteUrl(item.url)
    }))
});

/** Câu hỏi thường gặp: nhận danh sách [{q, a}] (home.faq.items trong từ điển). */
export const generateFaqSchema = (items = []) => ({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {'@type': 'Answer', text: item.a}
    }))
});

/**
 * Nhận trực tiếp kết quả getNewsSeo() (headline, path, section, tags...) hoặc các trường
 * cũ (title, url). `image` có thể là string hoặc {url, alt}.
 */
export const generateArticleSchema = ({
                                          headline,
                                          title,
                                          description,
                                          image,
                                          path,
                                          url,
                                          publishedTime,
                                          modifiedTime,
                                          section,
                                          tags = []
                                      }) => ({
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: headline || title,
    description,
    image: toAbsoluteUrl((typeof image === 'string' ? image : image?.url) || DEFAULT_OG_IMAGE.url),
    mainEntityOfPage: {'@type': 'WebPage', '@id': toAbsoluteUrl(path || url)},
    datePublished: publishedTime,
    dateModified: modifiedTime || publishedTime,
    inLanguage: SITE.lang,
    ...(section ? {articleSection: section} : {}),
    ...(tags.length ? {keywords: tags.join(', ')} : {}),
    // Google cần tên + logo publisher ngay trong Article, không chỉ @id
    author: organizationReference,
    publisher: organizationReference
});
