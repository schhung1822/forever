'use client';
// src/components/home/PricingSection.jsx - bảng giá 3 gói (trang chủ + trang /bang-gia).
// Tên gói, giá và quyền lợi nằm ở src/i18n/translations/wedding.js → home.pricing.plans.
import React from 'react';
import { Check, Sparkles } from 'lucide-react';
import { useI18n } from '../../i18n';
import { CONTACT } from '../../data/site';
import { openOrderPopup } from '../../utils/orderPopup';
import { MessengerIcon, Pill, Reveal, SectionHeading } from '../wedding/ui.jsx';
import StarBorder from '../reactbits/StarBorder.jsx'; // React Bits

const PricingSection = ({ showHeading = true }) => {
    const { t, tm } = useI18n();
    const plans = tm('home.pricing.plans');

    return (
        <section id="bang-gia" className="relative scroll-mt-24 bg-gradient-to-b from-white via-brand-50/60 to-white py-[60px] lg:py-[100px]">
            <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8">
                {showHeading && (
                    <Reveal>
                        <SectionHeading
                            badge={t('home.pricing.badge')}
                            title={t('home.pricing.title')}
                            description={t('home.pricing.description')}
                        />
                    </Reveal>
                )}

                <div className={`grid items-stretch gap-6 lg:grid-cols-3 ${showHeading ? 'mt-10 lg:mt-14' : ''}`}>
                    {plans.map((plan, index) => {
                        const featured = Boolean(plan.highlight);
                        return (
                            <Reveal
                                key={plan.key}
                                delay={index * 100}
                                className={`relative flex flex-col rounded-[1.75rem] p-7 lg:p-8 ${
                                    featured
                                        ? 'bg-gradient-to-b from-brand-600 to-brand-700 text-white shadow-soft lg:-my-4 lg:py-12'
                                        : 'border border-brand-100 bg-white text-ink shadow-card'
                                }`}
                            >
                                {featured && (
                                    <span className="absolute -top-3.5 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-4 py-1.5 text-[12px] font-bold text-brand-600 shadow-card">
                                        <Sparkles className="h-3.5 w-3.5" />{t('home.pricing.popular')}
                                    </span>
                                )}

                                <h3 className="font-display text-[22px] font-bold">{plan.name}</h3>
                                <p className={`mt-1 text-[14px] ${featured ? 'text-white/85' : 'text-ink-soft'}`}>{plan.description}</p>

                                <p className="mt-6 flex items-end gap-2">
                                    <span className="font-display text-[44px] font-bold leading-none">{plan.price}</span>
                                    <span className={`pb-1 text-[14px] ${featured ? 'text-white/85' : 'text-ink-muted'}`}>{plan.unit}</span>
                                </p>

                                <ul className={`mt-6 flex-1 space-y-3 border-t pt-6 ${featured ? 'border-white/20' : 'border-brand-100'}`}>
                                    {plan.features.map((item) => (
                                        <li key={item} className="flex items-start gap-3 text-[14.5px] leading-snug">
                                            <span className={`mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full ${featured ? 'bg-white text-brand-600' : 'bg-brand-100 text-brand-600'}`}>
                                                <Check className="h-3 w-3" strokeWidth={3.2} />
                                            </span>
                                            {item}
                                        </li>
                                    ))}
                                </ul>

                                {featured ? (
                                    <StarBorder
                                        as="button"
                                        onClick={() => openOrderPopup({ plan: plan.name })}
                                        theme="light"
                                        color="#ffffff"
                                        trailColor="#FFD3DF"
                                        backgroundColor="#ffffff"
                                        textColor="#B81D52"
                                        borderColor="rgba(255, 255, 255, 0.35)"
                                        radius={999}
                                        thickness={2}
                                        duration={3.2}
                                        stars={2}
                                        glow={0.9}
                                        className="mt-8 w-full text-[15px] !font-semibold transition-transform hover:-translate-y-0.5"
                                    >
                                        {t('home.pricing.choose')}
                                    </StarBorder>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={() => openOrderPopup({ plan: plan.name })}
                                        className="mt-8 w-full rounded-full bg-brand-600 px-6 py-3.5 text-[15px] font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2"
                                    >
                                        {t('home.pricing.choose')}
                                    </button>
                                )}
                            </Reveal>
                        );
                    })}
                </div>

                <p className="mt-10 text-center text-[13.5px] text-ink-muted">{t('home.pricing.note')}</p>

                {/* Thiết kế riêng */}
                <Reveal className="mt-8 flex flex-col items-start justify-between gap-5 rounded-[1.75rem] border border-dashed border-brand-300 bg-white p-6 sm:flex-row sm:items-center lg:p-8">
                    <div className="max-w-2xl">
                        <h3 className="font-display text-[20px] font-bold text-ink lg:text-[22px]">{t('home.pricing.custom.title')}</h3>
                        <p className="mt-2 text-[14.5px] leading-relaxed text-ink-soft">{t('home.pricing.custom.description')}</p>
                    </div>
                    <Pill href={CONTACT.messenger} variant="dark" icon={MessengerIcon} className="flex-none">
                        {t('home.pricing.custom.cta')}
                    </Pill>
                </Reveal>
            </div>
        </section>
    );
};

export default PricingSection;
