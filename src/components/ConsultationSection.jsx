'use client';
// src/components/ConsultationSection.jsx - section "Đặt thiệp" có form, đặt ở cuối các trang.
import React from 'react';
import { Check } from 'lucide-react';
import { useI18n } from '../i18n';
import { CONTACT } from '../data/site';
import OrderForm from './wedding/OrderForm.jsx';
import { DiagonalBands, MessengerIcon, Reveal, ZaloIcon } from './wedding/ui.jsx';

const ConsultationSection = ({ idPrefix = 'section' }) => {
    const { t, tm } = useI18n();

    return (
        <section id="dat-thiep" className="relative scroll-mt-24 overflow-hidden bg-gradient-to-b from-white to-brand-50 py-[60px] lg:py-[100px]">
            {/* Các trang dịch vụ cũ của mẫu web cuộn tới #lilcontact - giữ lại neo này cho chúng */}
            <span id="lilcontact" className="absolute -top-24" aria-hidden="true" />
            <DiagonalBands className="opacity-70" />

            <div className="relative mx-auto grid max-w-[1280px] items-center gap-10 px-5 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-8">
                <Reveal>
                    <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.28em] text-brand-600 shadow-sm lg:text-[12px]">
                        <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
                        {t('consultation.badge')}
                    </span>
                    <h2 className="mt-4 font-display text-[28px] font-bold leading-[1.2] text-ink md:text-[36px] lg:text-[46px]">
                        {t('consultation.title')}
                    </h2>
                    <p className="mt-4 text-[15px] leading-relaxed text-ink-soft lg:text-[17px]">{t('consultation.description')}</p>

                    <ul className="mt-6 space-y-3">
                        {tm('consultation.points').map((point) => (
                            <li key={point} className="flex items-center gap-3 text-[15px] font-medium text-ink">
                                <span className="flex h-6 w-6 flex-none items-center justify-center rounded-full bg-brand-600 text-white">
                                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                                </span>
                                {point}
                            </li>
                        ))}
                    </ul>

                    <div className="mt-8 flex flex-wrap gap-3">
                        <a href={CONTACT.messenger} target="_blank" rel="noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-5 py-3 text-[14px] font-semibold text-brand-700 transition hover:border-brand-400 hover:bg-brand-50">
                            <MessengerIcon className="h-5 w-5" />{t('common.chatMessenger')}
                        </a>
                        {CONTACT.zalo && (
                            <a href={CONTACT.zalo} target="_blank" rel="noreferrer"
                                className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-5 py-3 text-[14px] font-semibold text-brand-700 transition hover:border-brand-400 hover:bg-brand-50">
                                <ZaloIcon className="h-5 w-5" />{t('common.chatZalo')}
                            </a>
                        )}
                    </div>
                </Reveal>

                <Reveal delay={120} className="rounded-[1.75rem] border border-brand-100 bg-white p-6 shadow-soft sm:p-8">
                    <OrderForm idPrefix={idPrefix} />
                </Reveal>
            </div>
        </section>
    );
};

export default ConsultationSection;
