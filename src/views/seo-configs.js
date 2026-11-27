// src/views/seo-configs.js
// Nguồn dữ liệu SEO duy nhất của toàn site.
// Dùng chung cho src/lib/seo.js (Metadata API + JSON-LD của Next.js), src/app/sitemap.js và src/app/robots.js.

import {markdownExcerpt} from '../utils/markdownExcerpt.js';
import {CONTACT, SOCIAL_PROFILES} from '../data/site.js';

// Tên miền của website: khai báo NEXT_PUBLIC_SITE_URL trong .env.local / Vercel (xem .env.example).
// Trên Vercel nếu chưa khai báo thì next.config.mjs tự lấy tên miền production của project.
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '');

export const SITE = {
    baseUrl: SITE_URL,
    name: 'Forever',
    siteName: 'Forever - Thiệp cưới online',
    locale: 'vi_VN',
    lang: 'vi',
    // Chưa có tài khoản X/Twitter -> để trống, thẻ twitter:site sẽ không được in ra
    twitterHandle: '',
    themeColor: '#FB4684',
    // Kênh mạng xã hội khai báo ở src/data/site.js
    facebook: CONTACT.facebook,
    socialProfiles: SOCIAL_PROFILES, // fanpage, TikTok, Threads... -> `sameAs` trong JSON-LD
    logo: '/assets/images/brand/logo.png',
    description:
        'Forever thiết kế thiệp cưới online: album ảnh, đếm ngược ngày cưới, bản đồ chỉ đường, xác nhận tham dự và mừng cưới qua mã QR - gửi lời mời chỉ bằng một đường link.'
};

// Ảnh thumbnail mặc định khi chia sẻ link lên mạng xã hội (Facebook, Zalo, Messenger...)
export const DEFAULT_OG_IMAGE = {
    url: '/assets/images/brand/og-cover.jpg',
    width: 1200,
    height: 630,
    type: 'image/jpeg',
    alt: 'Forever - Thiệp cưới online, kể chuyện tình yêu của bạn'
};

/** Đổi đường dẫn tương đối thành URL tuyệt đối (bắt buộc với og:image, og:url, canonical). */
export const toAbsoluteUrl = (value) => {
    if (!value) return SITE.baseUrl;
    if (/^https?:\/\//i.test(value)) return value;
    return `${SITE.baseUrl}${value.startsWith('/') ? value : `/${value}`}`;
};

/** Chuẩn hóa ảnh OG: nhận string hoặc object, luôn trả về object có url tuyệt đối. */
export const resolveOgImage = (image) => {
    if (!image) return {...DEFAULT_OG_IMAGE, url: toAbsoluteUrl(DEFAULT_OG_IMAGE.url)};
    if (typeof image === 'string') {
        return {url: toAbsoluteUrl(image), alt: DEFAULT_OG_IMAGE.alt};
    }
    return {...image, url: toAbsoluteUrl(image.url), alt: image.alt || DEFAULT_OG_IMAGE.alt};
};

export const seoConfigs = {
    home: {
        path: '/',
        title: 'Forever - Thiệp cưới online | Kể chuyện tình yêu của bạn',
        description: SITE.description,
        keywords:
            'thiệp cưới online, thiệp cưới điện tử, thiệp mời đám cưới online, website cưới, mẫu thiệp cưới online đẹp, làm thiệp cưới online, forever',
        priority: 1.0,
        changefreq: 'weekly'
    },
    templates: {
        path: '/mau-thiep',
        title: 'Mẫu thiệp cưới online đẹp | Forever',
        description:
            'Kho mẫu thiệp cưới online của Forever: lãng mạn, tối giản, truyền thống, sang trọng... Mẫu nào cũng chỉnh được màu sắc, hình ảnh và nội dung theo đám cưới của bạn.',
        keywords: 'mẫu thiệp cưới online, mẫu thiệp cưới đẹp, thiệp cưới điện tử, thiệp cưới hiện đại, thiệp cưới truyền thống',
        priority: 0.9,
        changefreq: 'weekly'
    },
    pricing: {
        path: '/bang-gia',
        title: 'Bảng giá thiệp cưới online | Forever',
        description:
            'Bảng giá các gói thiệp cưới online của Forever cùng quyền lợi chi tiết: album ảnh, đếm ngược, bản đồ, xác nhận tham dự, mừng cưới qua mã QR.',
        keywords: 'giá thiệp cưới online, bảng giá thiệp cưới điện tử, làm thiệp cưới online giá bao nhiêu',
        priority: 0.9,
        changefreq: 'monthly'
    },
    about: {
        path: '/about',
        title: 'Về Forever - Studio thiệp cưới online',
        description:
            'Forever là studio thiết kế thiệp cưới online. Chúng mình giúp các cặp đôi gửi lời mời trọn vẹn và kể câu chuyện tình yêu theo cách riêng.',
        keywords: 'forever thiệp cưới online, giới thiệu forever, studio thiệp cưới online',
        priority: 0.7,
        changefreq: 'monthly'
    },
    news: {
        path: '/news',
        title: 'Cẩm nang cưới | Forever',
        description:
            'Kinh nghiệm chuẩn bị đám cưới, cách viết lời mời cưới và mẹo dùng thiệp cưới online do Forever tổng hợp.',
        keywords: 'cẩm nang cưới, kinh nghiệm cưới, lời mời đám cưới, chuẩn bị đám cưới, thiệp cưới online',
        priority: 0.7,
        changefreq: 'weekly'
    },
    contact: {
        path: '/contact',
        title: 'Liên hệ đặt thiệp cưới online | Forever',
        description:
            'Liên hệ Forever để xem thêm mẫu, nhận tư vấn miễn phí và đặt thiệp cưới online cho ngày trọng đại của bạn.',
        keywords: 'liên hệ forever, đặt thiệp cưới online, tư vấn thiệp cưới online',
        priority: 0.7,
        changefreq: 'monthly'
    },
    privacy: {
        path: '/chinh-sach-bao-mat',
        title: 'Chính sách bảo mật | Forever',
        description:
            'Chính sách bảo mật của Forever: cách chúng tôi thu thập, sử dụng, lưu trữ và bảo vệ thông tin, hình ảnh của khách hàng.',
        keywords: 'chính sách bảo mật, bảo vệ dữ liệu cá nhân, forever',
        priority: 0.3,
        changefreq: 'yearly'
    }
};

/** Danh sách phẳng mọi route tĩnh - dùng cho sitemap. */
export const seoRoutes = [
    seoConfigs.home,
    seoConfigs.templates,
    seoConfigs.pricing,
    seoConfigs.about,
    seoConfigs.news,
    seoConfigs.contact,
    seoConfigs.privacy
];

/* ------------------------------------------------------------ mẫu thiệp */

/**
 * Cấu hình SEO của một mẫu thiệp (/mau-thiep/<id>), cùng dạng với các route tĩnh ở trên.
 * @param {object} template - nội dung file src/content/projects/<id>.json
 */
export const getTemplateSeo = (template) => {
    const text = template.content?.vi || {};
    const name = text.name || template.id;
    const categories = Array.isArray(template.category) ? template.category : [template.category].filter(Boolean);

    return {
        path: `/mau-thiep/${template.id}`,
        title: `Mẫu thiệp cưới online ${name} | ${SITE.name}`,
        headline: name,
        description: text.summary || text.description || seoConfigs.templates.description,
        keywords: [`mẫu thiệp ${name}`, 'thiệp cưới online', ...categories].join(', '),
        image: template.slides?.[0] ? {url: template.slides[0], alt: `Mẫu thiệp cưới online ${name}`} : null,
        template: true,
        priority: 0.7,
        changefreq: 'monthly'
    };
};

/* ------------------------------------------------------------ bài viết */

/**
 * Cấu hình SEO của một bài viết (/news/<slug>-<id>), cùng dạng với các route tĩnh ở trên.
 * Dùng chung cho trang chi tiết bài viết và sitemap, nên thẻ
 * chia sẻ Facebook / Zalo luôn là ảnh bìa + mô tả ngắn của chính bài viết.
 *
 * @param {object} news - metadata bài viết (src/content/news/<id>.json), kèm `context`
 *                        là nội dung markdown để lấy mô tả dự phòng khi thiếu description.
 */
export const getNewsSeo = (news) => {
    const description =
        String(news.description || '').trim() || markdownExcerpt(news.context) || seoConfigs.news.description;
    const tags = (news.tags || []).map((tag) => String(tag).trim()).filter(Boolean);

    return {
        path: `/news/${news.slug}-${news.id}`,
        title: `${news.title} | ${SITE.name}`,
        headline: news.title,
        description,
        keywords: tags.join(', '),
        image: news.thumbnail ? {url: news.thumbnail, alt: news.title} : null,
        type: 'article',
        publishedTime: news.date,
        section: news.categories?.[0] || '',
        tags,
        priority: 0.6,
        changefreq: 'monthly'
    };
};
