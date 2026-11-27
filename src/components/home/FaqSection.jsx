'use client';
// src/components/home/FaqSection.jsx - "Câu hỏi thường gặp" dạng xếp mở.
// Nội dung: src/i18n/translations/wedding.js → home.faq.items (cũng được dùng cho JSON-LD FAQPage).
import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { useI18n } from '../../i18n';
import { CONTACT } from '../../data/site';
import { MessengerIcon, Pill, Reveal, SectionHeading } from '../wedding/ui.jsx';

const FaqSection = () => {
    const { t, tm } = useI18n();
    const items = tm('home.faq.items');
    const [open, setOpen] = useState(0);

    return (
        <section id="hoi-dap" className="scroll-mt-24 bg-brand-50/70 py-[60px] lg:py-[100px]">
            <div className="mx-auto grid max-w-[1280px] gap-10 px-5 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-8">
                <Reveal className="lg:sticky lg:top-28 lg:self-start">
                    <SectionHeading
                        align="left"
                        badge={t('home.faq.badge')}
                        title={t('home.faq.title')}
                        description={t('home.faq.description')}
                    />
                    <Pill href={CONTACT.messenger} icon={MessengerIcon} className="mt-7">
                        {t('common.chatMessenger')}
                    </Pill>
                </Reveal>

                <div className="space-y-3">
                    {items.map((item, index) => {
                        const expanded = open === index;
                        return (
                            <Reveal
                                key={item.q}
                                delay={Math.min(index, 4) * 60}
                                className={`rounded-2xl border bg-white transition-colors duration-300 ${expanded ? 'border-brand-300 shadow-card' : 'border-brand-100'}`}
                            >
                                <h3>
                                    <button
                                        type="button"
                                        id={`faq-button-${index}`}
                                        aria-expanded={expanded}
                                        aria-controls={`faq-panel-${index}`}
                                        onClick={() => setOpen(expanded ? -1 : index)}
                                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left lg:px-6 lg:py-5"
                                    >
                                        <span className="font-display text-[16px] font-bold text-ink lg:text-[18px]">{item.q}</span>
                                        <span className={`flex h-9 w-9 flex-none items-center justify-center rounded-full transition-all duration-300 ${expanded ? 'rotate-45 bg-brand-600 text-white' : 'bg-brand-50 text-brand-600'}`}>
                                            <Plus className="h-4 w-4" strokeWidth={2.6} />
                                        </span>
                                    </button>
                                </h3>
                                <div
                                    id={`faq-panel-${index}`}
                                    role="region"
                                    aria-labelledby={`faq-button-${index}`}
                                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${expanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                                >
                                    <div className="overflow-hidden">
                                        <p className="px-5 pb-5 text-[14.5px] leading-relaxed text-ink-soft lg:px-6 lg:pb-6 lg:text-[15.5px]">{item.a}</p>
                                    </div>
                                </div>
                            </Reveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default FaqSection;
