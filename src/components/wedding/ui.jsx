'use client';
// src/components/wedding/ui.jsx - các mảnh giao diện dùng chung của website Forever.
import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from '../../i18n';
import GlareHover from '../reactbits/GlareHover.jsx';

/* ----------------------------------------------------------------- nút dạng viên thuốc
 * Giữ kiểu nút đặc trưng của mẫu web gốc (chữ + vòng tròn mũi tên) nhưng theo màu Forever.
 *   variant: primary (hồng đậm) | dark (navy) | light (trắng viền hồng) | onDark (trắng trên nền tối)
 * Truyền `to` -> render <Link>; `href` -> <a> mở tab mới; không có cả hai -> <button>.
 */
const PILL_VARIANTS = {
    primary: { wrap: 'bg-brand-600 text-white hover:bg-brand-700 shadow-soft', dot: 'bg-white text-brand-600' },
    dark: { wrap: 'bg-ink text-white hover:bg-[#0A2F58]', dot: 'bg-white text-ink' },
    light: { wrap: 'bg-white text-ink border border-brand-200 hover:border-brand-400', dot: 'bg-brand-600 text-white' },
    onDark: { wrap: 'bg-white text-ink hover:bg-brand-50', dot: 'bg-brand-600 text-white' }
};

export const Pill = ({ to, href, onClick, variant = 'primary', size = 'md', icon = ArrowUpRight, className = '', children, ...rest }) => {
    const Icon = icon;
    const style = PILL_VARIANTS[variant] || PILL_VARIANTS.primary;
    const sizing = size === 'sm'
        ? { wrap: 'pl-5 pr-1.5 py-1.5 text-[14px] gap-2.5', dot: 'w-8 h-8', icon: 'w-4 h-4' }
        : { wrap: 'pl-6 pr-1.5 py-1.5 text-[15px] sm:text-[16px] gap-3', dot: 'w-9 h-9 sm:w-10 sm:h-10', icon: 'w-5 h-5' };
    const classes = `group inline-flex items-center justify-between rounded-full font-semibold transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 ${style.wrap} ${sizing.wrap} ${className}`;
    const content = (
        <>
            <span className="whitespace-nowrap">{children}</span>
            <span className={`flex flex-none items-center justify-center rounded-full transition-transform duration-300 group-hover:rotate-12 ${style.dot} ${sizing.dot}`}>
                <Icon className={sizing.icon} strokeWidth={2.4} />
            </span>
        </>
    );

    if (to) return <Link to={to} className={classes} {...rest}>{content}</Link>;
    if (href) return <a href={href} target="_blank" rel="noreferrer" className={classes} {...rest}>{content}</a>;
    return <button type="button" onClick={onClick} className={classes} {...rest}>{content}</button>;
};

/* ----------------------------------------------------------------- tiêu đề section */
export const SectionHeading = ({ badge, title, description, align = 'center', tone = 'light', className = '', as = 'h2' }) => {
    const Tag = as;
    const alignment = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';
    const dark = tone === 'dark';
    return (
        <div className={`flex max-w-3xl flex-col ${alignment} ${className}`}>
            {badge && (
                <span className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] lg:text-[12px] font-semibold uppercase tracking-[0.28em] ${dark ? 'bg-white/10 text-brand-200' : 'bg-brand-50 text-brand-600'}`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${dark ? 'bg-brand-300' : 'bg-brand-500'}`} />
                    {badge}
                </span>
            )}
            <Tag className={`mt-4 font-display font-bold leading-[1.2] text-[28px] md:text-[36px] lg:text-[46px] ${dark ? 'text-white' : 'text-ink'}`}>
                {title}
            </Tag>
            {description && (
                <p className={`mt-4 text-[15px] lg:text-[17px] leading-relaxed ${dark ? 'text-white/75' : 'text-ink-soft'}`}>
                    {description}
                </p>
            )}
        </div>
    );
};

/* ----------------------------------------------------------------- khung điện thoại
 * Bọc ảnh chụp màn hình thiệp (tỉ lệ 9:16; ảnh dài hơn sẽ được cắt phần dưới).
 */
export const PhoneFrame = ({ src, alt = '', className = '', priority = false, glare = false, children }) => {
    const image = src ? (
        <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            className="h-full w-full object-cover object-top"
        />
    ) : null;

    return (
        <div className={`relative aspect-[9/16] overflow-hidden rounded-[2rem] border-[6px] border-white bg-brand-50 shadow-card ring-1 ring-ink/5 ${className}`}>
            {/* `glare`: vệt sáng lướt qua màn hình khi rê chuột (React Bits - GlareHover) */}
            {glare && image ? (
                <GlareHover
                    width="100%"
                    height="100%"
                    borderRadius="0px"
                    glareColor="#ffffff"
                    glareOpacity={0.45}
                    glareSize={36}
                    transitionDuration={750}
                    className="!block !border-0"
                >
                    {image}
                </GlareHover>
            ) : image}
            {children}
        </div>
    );
};

/* ----------------------------------------------------------------- hiện dần khi cuộn tới
 * Bọc quanh một khối để nó trượt nhẹ lên khi vào khung nhìn. `delay` tính bằng mili giây.
 */
export const Reveal = ({ as = 'div', delay = 0, className = '', children, ...rest }) => {
    const Tag = as;
    const ref = React.useRef(null);
    const [shown, setShown] = React.useState(false);

    React.useEffect(() => {
        const node = ref.current;
        if (!node) return undefined;
        if (typeof IntersectionObserver === 'undefined') {
            setShown(true);
            return undefined;
        }
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setShown(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
        );
        observer.observe(node);
        return () => observer.disconnect();
    }, []);

    return (
        <Tag
            ref={ref}
            style={{ transitionDelay: shown ? `${delay}ms` : '0ms' }}
            className={`transition-all duration-700 ease-out ${shown ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'} ${className}`}
            {...rest}
        >
            {children}
        </Tag>
    );
};

/* ----------------------------------------------------------------- biểu tượng kênh chat */
export const MessengerIcon = ({ className = 'w-5 h-5' }) => (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
        <path d="M12 2C6.36 2 2 6.13 2 11.7c0 2.91 1.19 5.44 3.14 7.17.16.15.26.35.27.57l.05 1.78c.02.57.6.94 1.12.71l1.98-.87c.17-.08.36-.09.54-.04.91.25 1.88.38 2.9.38 5.64 0 10-4.13 10-9.7S17.64 2 12 2Zm6 7.46-2.94 4.66c-.47.74-1.47.93-2.17.4l-2.34-1.75a.6.6 0 0 0-.72 0l-3.16 2.4c-.42.32-.97-.18-.69-.63l2.94-4.66c.47-.74 1.47-.93 2.17-.4l2.34 1.75c.21.16.5.16.72 0l3.16-2.4c.42-.32.97.18.69.63Z" />
    </svg>
);

export const FacebookIcon = ({ className = 'w-5 h-5' }) => (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
        <path d="M13.5 21.95v-8.2h2.76l.41-3.2H13.5V8.5c0-.93.26-1.56 1.59-1.56h1.7V4.08c-.3-.04-1.3-.13-2.48-.13-2.45 0-4.13 1.5-4.13 4.24v2.36H7.4v3.2h2.78v8.2a10 10 0 1 0 3.32 0Z" />
    </svg>
);

export const TikTokIcon = ({ className = 'w-5 h-5' }) => (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07Z" />
    </svg>
);

export const ThreadsIcon = ({ className = 'w-5 h-5' }) => (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
        <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221Z" />
    </svg>
);

export const InstagramIcon = ({ className = 'w-5 h-5' }) => (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
        <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 1.9a3.6 3.6 0 0 0-3.6 3.6v9a3.6 3.6 0 0 0 3.6 3.6h9a3.6 3.6 0 0 0 3.6-3.6v-9a3.6 3.6 0 0 0-3.6-3.6h-9ZM12 7.1a4.9 4.9 0 1 1 0 9.8 4.9 4.9 0 0 1 0-9.8Zm0 1.8a3.1 3.1 0 1 0 0 6.2 3.1 3.1 0 0 0 0-6.2Zm5.4-3.5a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z"
        />
    </svg>
);

/** Chữ "Zalo" trong ô bo tròn - đủ nhận diện mà không cần nhúng logo. */
export const ZaloIcon = ({ className = 'w-5 h-5' }) => (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect x="1.5" y="3" width="21" height="18" rx="6" fill="currentColor" />
        <text x="12" y="15.4" textAnchor="middle" fontSize="7.4" fontWeight="700" fill="#fff" fontFamily="Quicksand, Arial, sans-serif">Zalo</text>
    </svg>
);

/* ----------------------------------------------------------------- hoạ tiết nền
 * Các dải chéo màu hồng lấy cảm hứng từ ảnh bìa fanpage. Đặt trong khối `relative overflow-hidden`.
 */
export const DiagonalBands = ({ className = '' }) => (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
        <div className="absolute -left-[12%] -top-[30%] h-[160%] w-[26%] rotate-[24deg] bg-gradient-to-b from-brand-200/70 via-brand-100/50 to-transparent" />
        <div className="absolute left-[20%] -top-[40%] h-[120%] w-[9%] rotate-[24deg] bg-gradient-to-b from-brand-100/80 to-transparent" />
        <div className="absolute -right-[10%] -top-[20%] h-[150%] w-[30%] rotate-[24deg] bg-gradient-to-b from-brand-300/45 via-brand-200/40 to-transparent" />
        <div className="absolute right-[26%] top-[30%] h-[110%] w-[7%] rotate-[24deg] bg-gradient-to-b from-brand-100/70 to-transparent" />
    </div>
);
