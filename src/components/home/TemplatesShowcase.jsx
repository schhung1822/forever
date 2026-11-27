'use client';
// src/components/home/TemplatesShowcase.jsx - "Kho mẫu thiệp" trên trang chủ.
// Dữ liệu lấy từ src/content/projects (quản lý ở /admin → Mẫu thiệp), xếp theo `order`.
import React from 'react';
import { useI18n } from '../../i18n';
import { useProjects } from '../../hooks/useProjects';
import TemplateCard from '../wedding/TemplateCard.jsx';
import { Pill, Reveal, SectionHeading } from '../wedding/ui.jsx';

const MAX_ITEMS = 8;

const TemplatesShowcase = () => {
    const { t } = useI18n();
    const templates = useProjects().slice(0, MAX_ITEMS);

    if (!templates.length) return null;

    return (
        <section id="mau-thiep" className="scroll-mt-24 bg-white py-[60px] lg:py-[100px]">
            <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
                <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
                    <Reveal>
                        <SectionHeading
                            align="left"
                            badge={t('home.templates.badge')}
                            title={t('home.templates.title')}
                            description={t('home.templates.description')}
                        />
                    </Reveal>
                    <Reveal delay={120} className="flex-none">
                        <Pill to="/mau-thiep" variant="dark">{t('home.templates.viewAll')}</Pill>
                    </Reveal>
                </div>

                <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 lg:mt-14 lg:grid-cols-4 lg:gap-x-8">
                    {templates.map((template, index) => (
                        <Reveal key={template.id} delay={(index % 4) * 80}>
                            <TemplateCard template={template} />
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TemplatesShowcase;
