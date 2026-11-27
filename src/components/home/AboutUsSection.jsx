'use client';
import React from 'react';
import { HeartHandshake, Send, Wallet } from 'lucide-react';
import { useI18n } from '../../i18n';
import { BRAND } from '../../data/site';
import { Pill, Reveal } from '../wedding/ui.jsx';
import GradientText from '../reactbits/GradientText.jsx'; // React Bits

const POINT_ICONS = [Send, Wallet, HeartHandshake];

// Section "Vì sao nên dùng thiệp online" - bố cục 2 cột của section giới thiệu trong mẫu gốc.
const AboutUsSection = () => {
    const { t, tm } = useI18n();
    const points = tm('home.about.points');

    return (
        <section className="relative bg-white py-[60px] lg:py-[100px]">
            <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-5 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
                {/* Ảnh bìa thương hiệu */}
                <Reveal className="relative order-2 lg:order-1">
                    <div className="absolute -left-4 -top-4 h-full w-full rounded-[2rem] bg-brand-100" aria-hidden="true" />
                    <div className="relative overflow-hidden rounded-[2rem] shadow-card">
                        <img
                            src={BRAND.cover}
                            alt={t('home.about.imageAlt')}
                            width={1672}
                            height={941}
                            loading="lazy"
                            className="aspect-[16/9] w-full object-cover"
                        />
                    </div>
                </Reveal>

                <div className="order-1 lg:order-2">
                    <Reveal>
                        <span className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.28em] text-brand-600 lg:text-[12px]">
                            <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
                            {t('home.about.badge')}
                        </span>
                        <h2 className="mt-4 font-display text-[28px] font-bold leading-[1.2] text-ink md:text-[36px] lg:text-[46px]">
                            {t('home.about.titleLine1')}
                            <span className="block">
                                <GradientText colors={['#D72863', '#FB77A1', '#FCA8BD', '#D72863']} animationSpeed={6}>
                                    {t('home.about.titleLine2')}
                                </GradientText>
                            </span>
                        </h2>
                        <p className="mt-4 text-[15px] leading-relaxed text-ink-soft lg:text-[17px]">{t('home.about.description')}</p>
                    </Reveal>

                    <ul className="mt-8 space-y-5">
                        {points.map((point, index) => {
                            const Icon = POINT_ICONS[index % POINT_ICONS.length];
                            return (
                                <Reveal as="li" key={point.title} delay={index * 90} className="flex gap-4">
                                    <span className="flex h-12 w-12 flex-none items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                                        <Icon className="h-5 w-5" />
                                    </span>
                                    <div>
                                        <h3 className="font-display text-[17px] font-bold text-ink">{point.title}</h3>
                                        <p className="mt-1 text-[14.5px] leading-relaxed text-ink-soft">{point.description}</p>
                                    </div>
                                </Reveal>
                            );
                        })}
                    </ul>

                    <Reveal className="mt-8" delay={200}>
                        <Pill to="/about" variant="dark">{t('home.about.cta')}</Pill>
                    </Reveal>
                </div>
            </div>
        </section>
    );
};

export default AboutUsSection;
