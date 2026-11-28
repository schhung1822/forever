// src/views/seo-configs.js
// Nguồn dữ liệu SEO duy nhất của toàn site.
// Dùng chung cho src/lib/seo.js (Metadata API + JSON-LD của Next.js), src/app/sitemap.js và src/app/robots.js.

import {markdownExcerpt} from '../utils/markdownExcerpt.js';
import {CONTACT, SOCIAL_PROFILES} from '../data/site.js';
import {isWeddingTemplate} from '../data/projectsData.js';
import {translate} from '../i18n/translate.js';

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
    socialProfiles: SOCIAL_PROFILES, // fanpage, TikTok, Threads, Instagram -> `sameAs` trong JSON-LD
    email: CONTACT.email,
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

// Mỗi trang:
//   title       - thẻ <title>: từ khoá chính đứng đầu, tên thương hiệu ở cuối, nên dưới ~60 ký tự
//   description - đoạn mô tả hiện dưới tiêu đề trên Google, nên trong khoảng 120 - 160 ký tự
//   breadcrumb  - tên ngắn của trang trong đường dẫn (breadcrumb) hiện trên kết quả tìm kiếm
export const seoConfigs = {
    home: {
        path: '/',
        breadcrumb: 'Trang chủ',
        title: 'Thiệp cưới online đẹp, gửi qua một đường link | Forever',
        description: SITE.description,
        keywords:
            'thiệp cưới online, thiệp cưới điện tử, thiệp mời đám cưới online, website cưới, mẫu thiệp cưới online đẹp, làm thiệp cưới online, forever',
        priority: 1.0,
        changefreq: 'weekly'
    },
    templates: {
        path: '/mau-thiep',
        breadcrumb: 'Mẫu thiệp',
        title: 'Mẫu thiệp cưới online đẹp, dễ tuỳ chỉnh | Forever',
        description:
            'Kho mẫu thiệp cưới online của Forever: lãng mạn, tối giản, truyền thống, sang trọng... Mẫu nào cũng chỉnh được màu sắc, hình ảnh và nội dung theo đám cưới của bạn.',
        keywords: 'mẫu thiệp cưới online, mẫu thiệp cưới đẹp, thiệp cưới điện tử, thiệp cưới hiện đại, thiệp cưới truyền thống',
        priority: 0.9,
        changefreq: 'weekly'
    },
    pricing: {
        path: '/bang-gia',
        breadcrumb: 'Bảng giá',
        title: 'Bảng giá thiệp cưới online, thanh toán một lần | Forever',
        description:
            'Bảng giá làm thiệp cưới online tại Forever: các gói thiệp cùng quyền lợi chi tiết - album ảnh, đếm ngược, bản đồ, xác nhận tham dự, mừng cưới qua mã QR. Không phí ẩn.',
        keywords: 'giá thiệp cưới online, bảng giá thiệp cưới điện tử, làm thiệp cưới online giá bao nhiêu',
        priority: 0.9,
        changefreq: 'monthly'
    },
    about: {
        path: '/about',
        breadcrumb: 'Giới thiệu',
        title: 'Về Forever - Studio thiết kế thiệp cưới online',
        description:
            'Forever là studio thiết kế thiệp cưới online. Chúng mình giúp các cặp đôi gửi lời mời trọn vẹn và kể câu chuyện tình yêu theo cách riêng.',
        keywords: 'forever thiệp cưới online, giới thiệu forever, studio thiệp cưới online',
        priority: 0.7,
        changefreq: 'monthly'
    },
    news: {
        path: '/news',
        breadcrumb: 'Cẩm nang cưới',
        title: 'Cẩm nang cưới: kinh nghiệm chuẩn bị đám cưới | Forever',
        description:
            'Cẩm nang cưới của Forever: kinh nghiệm chuẩn bị đám cưới, cách viết lời mời cưới qua tin nhắn và mẹo dùng thiệp cưới online để hai bạn nhàn hơn trước ngày vui.',
        keywords: 'cẩm nang cưới, kinh nghiệm cưới, lời mời đám cưới, chuẩn bị đám cưới, thiệp cưới online',
        priority: 0.7,
        changefreq: 'weekly'
    },
    contact: {
        path: '/contact',
        breadcrumb: 'Liên hệ',
        title: 'Liên hệ đặt thiệp cưới online | Forever',
        description:
            'Liên hệ Forever để xem thêm mẫu, nhận tư vấn miễn phí và đặt thiệp cưới online cho ngày trọng đại của bạn.',
        keywords: 'liên hệ forever, đặt thiệp cưới online, tư vấn thiệp cưới online',
        priority: 0.7,
        changefreq: 'monthly'
    },
    privacy: {
        path: '/chinh-sach-bao-mat',
        breadcrumb: 'Chính sách bảo mật',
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
    const features = (template.technologies || []).map((item) => String(item).trim()).filter(Boolean);
    const slides = (template.slides || []).filter(Boolean);

    // Câu tóm tắt của mẫu thường chỉ ~70 ký tự -> nối thêm các tính năng chính cho đủ một đoạn mô tả
    // (Google hiện khoảng 150 - 160 ký tự; phần dài hơn tự được cắt bằng dấu "...").
    const summary = String(text.summary || text.description || '').trim();
    // Mẫu sinh nhật, thôi nôi... không phải thiệp cưới -> không ghi "thiệp cưới" / "đám cưới" vào tiêu đề, mô tả
    const wedding = isWeddingTemplate(template);
    const label = translate(wedding ? 'projects.detail.namePrefix' : 'projects.detail.namePrefixOther');
    const featureLine = features.length
        ? `Có ${features.slice(0, 3).join(', ').toLowerCase()} - tuỳ chỉnh theo ${wedding ? 'đám cưới' : 'buổi tiệc'} của bạn.`
        : '';
    const description = [summary, featureLine].filter(Boolean).join(' ') || seoConfigs.templates.description;
    const keywords = wedding
        ? [`mẫu thiệp cưới ${name}`, 'mẫu thiệp cưới online', 'thiệp cưới online', ...categories]
        : [`mẫu thiệp ${name}`, 'mẫu thiệp mời online', 'thiệp mời online', ...categories];

    return {
        path: `/mau-thiep/${template.id}`,
        title: `${label} ${name} | ${SITE.name}`,
        headline: `${label} ${name}`,
        breadcrumb: name,
        description,
        keywords: keywords.join(', '),
        image: slides[0] ? {url: slides[0], alt: `${label} ${name}`} : null,
        images: slides, // mọi màn hình của mẫu - dùng cho sitemap ảnh và JSON-LD
        categories,
        features,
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
        breadcrumb: news.title,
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
