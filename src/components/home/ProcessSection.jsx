'use client';
// src/components/home/ProcessSection.jsx - "Quy trình đặt thiệp" 4 bước.
import React from 'react';
import { ImagePlus, MousePointerClick, PencilLine, Share2 } from 'lucide-react';
import { useI18n } from '../../i18n';
import { openOrderPopup } from '../../utils/orderPopup';
import { Pill, Reveal, SectionHeading } from '../wedding/ui.jsx';
// React Bits (reactbits.dev)
import Aurora from '../reactbits/Aurora.jsx';
import SpotlightCard from '../reactbits/SpotlightCard.jsx';

const STEP_ICONS = [MousePointerClick, ImagePlus, PencilLine, Share2];

const ProcessSection = () => {
    const { t, tm } = useI18n();
    const steps = tm('home.process.steps');

    return (
        <section id="quy-trinh" className="relative scroll-mt-24 overflow-hidden bg-ink py-[60px] text-white lg:py-[100px]">
            {/* Dải cực quang hồng chuyển động chậm phía trên nền navy */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] opacity-60" aria-hidden="true">
                <Aurora
                    colorStops={['#FB4684', '#FCA8BD', '#D72863']}
                    amplitude={1.1}
                    blend={0.6}
                    speed={0.5}
                    mouseInteraction={false}
                />
            </div>
            <div className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-brand-400/15 blur-3xl" aria-hidden="true" />

            <div className="relative mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
                <Reveal>
                    <SectionHeading
                        tone="dark"
                        badge={t('home.process.badge')}
                        title={t('home.process.title')}
                        description={t('home.process.description')}
                    />
                </Reveal>

                <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-6">
                    {steps.map((step, index) => {
                        const Icon = STEP_ICONS[index % STEP_ICONS.length];
                        return (
                            <Reveal as="li" key={step.title} delay={index * 110}>
                                {/* Rê chuột: quầng sáng hồng bám theo con trỏ */}
                                <SpotlightCard
                                    theme="dark"
                                    spotlightColor="#FB77A1"
                                    intensity={0.24}
                                    spotlightSize={280}
                                    className="h-full !rounded-[1.75rem] !p-6 backdrop-blur-sm lg:!p-7"
                                    style={{
                                        '--spotlight-card-surface': 'rgba(255, 255, 255, 0.06)',
                                        '--spotlight-card-border': 'rgba(255, 255, 255, 0.14)',
                                        '--spotlight-card-shadow': 'none'
                                    }}
                                >
                                <div className="flex items-center justify-between">
                                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-b from-brand-400 to-brand-600 text-white shadow-soft">
                                        <Icon className="h-6 w-6" />
                                    </span>
                                    <span className="font-display text-[44px] font-bold leading-none text-white/15">0{index + 1}</span>
                                </div>
                                <h3 className="mt-5 font-display text-[19px] font-bold text-white">{step.title}</h3>
                                <p className="mt-2 text-[14.5px] leading-relaxed text-white/70">{step.description}</p>
                                </SpotlightCard>
                            </Reveal>
                        );
                    })}
                </ol>

                <Reveal className="mt-10 flex justify-center" delay={200}>
                    <Pill variant="onDark" onClick={() => openOrderPopup()}>{t('common.orderNow')}</Pill>
                </Reveal>
            </div>
        </section>
    );
};

export default ProcessSection;
