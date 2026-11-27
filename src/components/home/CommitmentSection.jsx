'use client';
// src/components/home/CommitmentSection.jsx - "Cam kết của Forever".
import React from 'react';
import { Headset, RefreshCw, ShieldCheck, Zap } from 'lucide-react';
import { useI18n } from '../../i18n';
import { Reveal, SectionHeading } from '../wedding/ui.jsx';
import SpotlightCard from '../reactbits/SpotlightCard.jsx'; // React Bits

const ICONS = [Zap, RefreshCw, Headset, ShieldCheck];

const CommitmentSection = () => {
    const { t, tm } = useI18n();
    const items = tm('home.commitment.items');

    return (
        <section className="bg-white py-[60px] lg:py-[100px]">
            <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
                <Reveal>
                    <SectionHeading badge={t('home.commitment.badge')} title={t('home.commitment.title')} />
                </Reveal>

                <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-6">
                    {items.map((item, index) => {
                        const Icon = ICONS[index % ICONS.length];
                        return (
                            <Reveal key={item.title} delay={index * 90}>
                                <SpotlightCard
                                    theme="light"
                                    spotlightColor="#FB4684"
                                    intensity={0.2}
                                    spotlightSize={260}
                                    className="group h-full !rounded-[1.75rem] !p-6 lg:!p-7"
                                    style={{
                                        '--spotlight-card-surface': '#ffffff',
                                        '--spotlight-card-border': 'rgba(251, 70, 132, 0.2)',
                                        '--spotlight-card-shadow': '0 10px 30px -18px rgba(215, 40, 99, 0.35)'
                                    }}
                                >
                                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-100 text-brand-600 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-white">
                                    <Icon className="h-6 w-6" />
                                </span>
                                <h3 className="mt-5 font-display text-[19px] font-bold text-ink">{item.title}</h3>
                                <p className="mt-2 text-[14.5px] leading-relaxed text-ink-soft">{item.description}</p>
                                </SpotlightCard>
                            </Reveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default CommitmentSection;
