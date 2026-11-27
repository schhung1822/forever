import { SITE } from '@/views/seo-configs.js';

export default function robots() {
    return {
        rules: {
            userAgent: '*',
            allow: '/',
            disallow: ['/admin/', '/api/']
        },
        sitemap: `${SITE.baseUrl}/sitemap.xml`
    };
}
