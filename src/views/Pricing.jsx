'use client';
// src/views/Pricing.jsx - Trang bảng giá (/bang-gia): ghép lại các section có sẵn của trang chủ.
import React from 'react';
import { useI18n } from '../i18n';
import PricingSection from '../components/home/PricingSection.jsx';
import ProcessSection from '../components/home/ProcessSection.jsx';
import CommitmentSection from '../components/home/CommitmentSection.jsx';
import FaqSection from '../components/home/FaqSection.jsx';
import ConsultationSection from '../components/ConsultationSection.jsx';
import { DiagonalBands, SectionHeading } from '../components/wedding/ui.jsx';

const Pricing = () => {
    const { t } = useI18n();

    return (
        <>
            <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 to-white">
                <DiagonalBands className="opacity-60" />
                <div className="relative mx-auto max-w-[1440px] px-5 pb-4 pt-12 sm:px-6 lg:px-8 lg:pt-20">
                    <SectionHeading
                        as="h1"
                        badge={t('pricing.hero.badge')}
                        title={t('pricing.hero.title')}
                        description={t('pricing.hero.description')}
                    />
                </div>
            </section>
            <PricingSection showHeading={false} />
            <CommitmentSection />
            <ProcessSection />
            <FaqSection />
            <ConsultationSection idPrefix="pricing" />
        </>
    );
};

export default Pricing;
