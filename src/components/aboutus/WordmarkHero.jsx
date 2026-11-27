'use client';
// src/components/aboutus/WordmarkHero.jsx - hero mở đầu trang Giới thiệu (/about).
//
// Dựng lại từ hero trang chủ của mẫu web gốc (Nextgency): chữ thương hiệu khổ lớn, biểu tượng mờ phía sau
// và một thẻ "kính mờ" chứa lời giới thiệu. Khi cuộn trang, ba lớp trôi lệch tốc độ nhau (GSAP ScrollTrigger):
// biểu tượng chìm chậm, chữ lớn bay lên nhanh, thẻ kính lùi xuống và thu nhỏ nhẹ.
// Chữ: src/i18n/translations/wedding.js → about.hero.
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useI18n } from '../../i18n';
import { BRAND } from '../../data/site';
import { openOrderPopup } from '../../utils/orderPopup';
import { Pill } from '../wedding/ui.jsx';
import GradientText from '../reactbits/GradientText.jsx'; // React Bits

gsap.registerPlugin(ScrollTrigger);

// Dải hồng của chữ lớn: brand-700 → 600 → 500 → 600. Cố ý đậm hơn dải màu của tiêu đề "có Forever"
// (#D72863 → #FCA8BD): chữ nằm đè lên biểu tượng hồng, dùng tông nhạt thì chữ chìm vào nền.
const WORDMARK_COLORS = ['#B81D52', '#D72863', '#FB4684', '#D72863'];

const WordmarkHero = () => {
    const { t } = useI18n();
    const sectionRef = useRef(null);
    const markRef = useRef(null);
    const titleRef = useRef(null);
    const cardRef = useRef(null);

    // Hiệu ứng trôi theo cuộn. Hiệu ứng hiện dần lúc mở trang làm bằng CSS (class `animate-hero-rise`)
    // và đặt ở phần tử CON, để không tranh thuộc tính transform với GSAP ở phần tử cha.
    useEffect(() => {
        const media = gsap.matchMedia();
        media.add('(prefers-reduced-motion: no-preference)', () => {
            const onScroll = (scrub) => ({
                trigger: sectionRef.current,
                start: 0, // từ đầu trang (section nằm ngay dưới header cố định)
                end: 'bottom top',
                scrub,
                invalidateOnRefresh: true
            });
            gsap.to(markRef.current, { yPercent: 75, ease: 'none', scrollTrigger: onScroll(1.5) });
            gsap.to(titleRef.current, { yPercent: -80, ease: 'none', scrollTrigger: onScroll(1) });
            gsap.to(cardRef.current, { yPercent: 30, scale: 0.95, ease: 'none', scrollTrigger: onScroll(1.2) });
        });
        return () => media.revert();
    }, []);

    return (
        <section ref={sectionRef} className="relative w-full overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white">
            {/* Biểu tượng Forever cỡ lớn làm nền */}
            <div
                ref={markRef}
                className="pointer-events-none absolute inset-0 top-20 flex justify-center will-change-transform lg:top-0 lg:items-center"
                aria-hidden="true"
            >
                <div className="h-80 w-80 animate-hero-rise [animation-delay:200ms] md:h-[600px] md:w-[600px] xl:h-[720px] xl:w-[720px]">
                    <img
                        src={BRAND.iconLarge}
                        alt=""
                        width={960}
                        height={960}
                        className="h-full w-full object-contain opacity-50"
                    />
                </div>
            </div>

            <div className="relative mx-auto flex max-w-[1440px] flex-col items-center px-4 pb-8 pt-8 sm:px-6 lg:px-8 lg:pb-12 lg:pt-6">
                {/* Chữ thương hiệu khổ lớn */}
                <h1 ref={titleRef} className="will-change-transform">
                    <span
                        aria-hidden="true"
                        className="block animate-hero-rise select-none whitespace-nowrap font-display font-bold leading-[0.85] [animation-delay:600ms]"
                        // Chữ "Forever" (Quicksand đậm) rộng khoảng 3,7 lần cỡ chữ -> 21vw cho dòng chữ chiếm ~80% bề ngang
                        style={{ fontSize: 'clamp(4rem, 21vw, 19rem)' }}
                    >
                        {/* Chữ gradient hồng chuyển màu - React Bits GradientText, cùng hiệu ứng với tiêu đề "có Forever" */}
                        <GradientText colors={WORDMARK_COLORS} animationSpeed={6}>
                            {BRAND.name}
                        </GradientText>
                    </span>
                    <span className="sr-only">{BRAND.name} - {t('about.hero.titleLine2')}</span>
                </h1>

                {/* Thẻ kính mờ */}
                <div ref={cardRef} className="mt-3 w-full will-change-transform lg:mt-5">
                    <div className="animate-hero-rise rounded-[1.75rem] border-2 border-white bg-white/30 px-4 py-6 shadow-soft backdrop-blur-md [animation-delay:350ms] md:px-6">
                        <div className="grid items-center gap-8 md:grid-cols-2">
                            <div>
                                <span className="font-display text-[11px] font-bold uppercase tracking-[0.4rem] text-brand-600 lg:text-[13px]">
                                    {t('about.hero.badge')}
                                </span>
                                <p className="mt-4 font-script text-[32px] font-bold leading-[1.15] text-brand-600 sm:text-[38px] lg:mt-6 lg:text-[46px]">
                                    {t('about.hero.titleLine2')}
                                </p>
                                <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ink lg:mt-6 lg:text-[18px]">
                                    {t('about.hero.description')}
                                </p>
                                <div className="mt-7 flex flex-wrap gap-3 lg:mt-9">
                                    <Pill variant="dark" onClick={() => openOrderPopup()}>{t('about.hero.cta')}</Pill>
                                    <Pill to="/mau-thiep" variant="light">{t('common.viewTemplates')}</Pill>
                                </div>
                            </div>

                            {/* Nửa phải của ảnh bìa: chỉ phần các mẫu thiệp, để không lặp lại chữ "FOREVER" */}
                            <div className="relative h-64 overflow-hidden rounded-[1.25rem] md:h-96">
                                <img
                                    src={BRAND.coverPhones}
                                    alt={t('home.about.imageAlt')}
                                    width={986}
                                    height={941}
                                    className="h-full w-full object-cover"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WordmarkHero;
