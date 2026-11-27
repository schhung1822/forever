'use client';
// src/views/About.jsx - Trang giới thiệu Forever (/about).
// Chữ: src/i18n/translations/wedding.js → about.hero, about.story.
import React from 'react';
import { HeartHandshake, Sparkles, Sprout } from 'lucide-react';
import { useI18n } from '../i18n';
import { BRAND } from '../data/site';
import WordmarkHero from '../components/aboutus/WordmarkHero.jsx';
import TemplatesShowcase from '../components/home/TemplatesShowcase.jsx';
import CommitmentSection from '../components/home/CommitmentSection.jsx';
import ConsultationSection from '../components/ConsultationSection.jsx';
import { Reveal } from '../components/wedding/ui.jsx';
// React Bits (reactbits.dev)
import GradientText from '../components/reactbits/GradientText.jsx';
import ScrollReveal from '../components/reactbits/ScrollReveal.jsx';

const VALUE_CARDS = [
    { key: 'innovation', icon: HeartHandshake },
    { key: 'strategy', icon: Sparkles },
    { key: 'partnership', icon: Sprout }
];

const About = () => {
    const { t } = useI18n();

    return (
        <>
            {/* Mở đầu: hero kiểu mẫu web gốc - chữ thương hiệu khổ lớn + thẻ kính mờ */}
            <WordmarkHero />

            {/* Ba giá trị */}
            <section className="relative bg-white">
                <div className="relative mx-auto grid max-w-[1280px] gap-5 px-5 pb-[60px] pt-10 sm:grid-cols-3 sm:px-6 lg:gap-6 lg:px-8 lg:pb-[90px] lg:pt-14">
                    {VALUE_CARDS.map((card, index) => {
                        const Icon = card.icon;
                        return (
                            <Reveal key={card.key} delay={index * 100} className="rounded-[1.75rem] border border-brand-100 bg-white p-6 shadow-card lg:p-7">
                                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-100 text-brand-600">
                                    <Icon className="h-5 w-5" />
                                </span>
                                <h2 className="mt-4 font-display text-[20px] font-bold text-ink">{t(`about.hero.cards.${card.key}.subtitle`)}</h2>
                                <p className="mt-1 text-[14.5px] leading-relaxed text-ink-soft">{t(`about.hero.cards.${card.key}.description`)}</p>
                            </Reveal>
                        );
                    })}
                </div>
            </section>

            {/* Câu chuyện */}
            <section className="bg-white py-[60px] lg:py-[100px]">
                <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-5 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
                    {/* Ảnh đại diện fanpage (ảnh bìa đã dùng ở hero phía trên) */}
                    <Reveal className="relative mx-auto w-full max-w-[460px]">
                        <div className="absolute -bottom-4 -left-4 h-full w-full rounded-[2.5rem] bg-brand-100" aria-hidden="true" />
                        <img
                            src={BRAND.avatar}
                            alt={BRAND.fullName}
                            width={640}
                            height={640}
                            loading="lazy"
                            className="relative aspect-square w-full rounded-[2.5rem] object-cover shadow-card"
                        />
                    </Reveal>

                    <Reveal delay={100}>
                        <span className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.28em] text-brand-600 lg:text-[12px]">
                            <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
                            {t('about.story.badge')}
                        </span>
                        <h2 className="mt-4 font-display text-[28px] font-bold leading-[1.2] text-ink md:text-[36px] lg:text-[46px]">
                            {t('about.story.titleLine1')}{' '}
                            <GradientText colors={['#D72863', '#FB77A1', '#FCA8BD', '#D72863']} animationSpeed={6}>
                                {t('about.story.titleLine2')}
                            </GradientText>
                        </h2>
                        {/* Câu dẫn hiện dần từng chữ theo nhịp cuộn trang */}
                        <ScrollReveal
                            baseOpacity={0.15}
                            baseRotation={0}
                            blurStrength={4}
                            containerClassName="!mb-0 !mt-4"
                            textClassName="font-display !text-[19px] !font-bold !leading-snug text-brand-600 lg:!text-[23px]"
                        >
                            {t('about.story.subtitle')}
                        </ScrollReveal>
                        <p className="mt-4 text-[15px] leading-relaxed text-ink-soft lg:text-[16.5px]">{t('about.story.paragraph1')}</p>
                        <p className="mt-4 text-[15px] leading-relaxed text-ink-soft lg:text-[16.5px]">{t('about.story.paragraph2')}</p>
                    </Reveal>
                </div>
            </section>

            <CommitmentSection />
            <TemplatesShowcase />
            <ConsultationSection idPrefix="about" />
        </>
    );
};

export default About;
