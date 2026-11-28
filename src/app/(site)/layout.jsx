// Layout gốc của website công khai (tiếng Việt).
import Script from 'next/script';
import '@/index.css';
import { fontVariables } from '@/lib/fonts.js';
import { SITE, seoConfigs } from '@/views/seo-configs.js';

// Google Analytics: khai báo NEXT_PUBLIC_GA_ID (dạng G-XXXXXXXXXX) trong .env.local / Vercel.
// Để trống thì không nạp gtag - tránh đổ số liệu của Forever vào tài khoản GA của website khác.
const GA_ID = process.env.NEXT_PUBLIC_GA_ID || '';

// Mã xác minh chủ sở hữu website với Google Search Console / Bing Webmaster Tools (xem .env.example).
// Để trống thì không in thẻ meta xác minh.
const GOOGLE_VERIFICATION = process.env.GOOGLE_SITE_VERIFICATION || '';
const BING_VERIFICATION = process.env.BING_SITE_VERIFICATION || '';

export const viewport = {
    themeColor: SITE.themeColor
};

// Giá trị mặc định - từng trang ghi đè bằng generateMetadata (xem src/lib/routePage.jsx)
export const metadata = {
    metadataBase: new URL(SITE.baseUrl),
    title: { absolute: seoConfigs.home.title },
    description: seoConfigs.home.description,
    applicationName: SITE.siteName,
    verification: {
        ...(GOOGLE_VERIFICATION ? { google: GOOGLE_VERIFICATION } : {}),
        ...(BING_VERIFICATION ? { other: { 'msvalidate.01': BING_VERIFICATION } } : {})
    },
    icons: {
        icon: [
            { url: '/assets/images/brand/favicon-32.png', sizes: '32x32', type: 'image/png' },
            { url: '/assets/images/brand/favicon-48.png', sizes: '48x48', type: 'image/png' },
            { url: '/assets/images/brand/icon-192.png', sizes: '192x192', type: 'image/png' }
        ],
        apple: [{ url: '/assets/images/brand/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }]
    }
};

export default function RootLayout({ children }) {
    return (
        <html lang="vi" data-scroll-behavior="smooth" className={fontVariables}>
            <body>
                {children}

                {/* Google tag (gtag.js) */}
                {GA_ID && (
                    <>
                        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
                        <Script id="gtag-init" strategy="afterInteractive">
                            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
                        </Script>
                    </>
                )}
            </body>
        </html>
    );
}
