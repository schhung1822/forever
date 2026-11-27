'use client';
// src/views/projects/Projects.jsx - Kho mẫu thiệp (/mau-thiep).
// Dữ liệu là các file src/content/projects/<id>.json, thêm/sửa ở /admin → Mẫu thiệp.
import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { useI18n } from '../../i18n';
import { getProjectCategories, getProjectFilters } from '../../data/projectsData';
import { useProjects } from '../../hooks/useProjects';
import { useRawProjects } from '../../components/ProjectsProvider.jsx';
import { CONTACT } from '../../data/site';
import ConsultationSection from '../../components/ConsultationSection.jsx';
import TemplateCard from '../../components/wedding/TemplateCard.jsx';
import { DiagonalBands, MessengerIcon, Pill, SectionHeading } from '../../components/wedding/ui.jsx';

/** Bỏ dấu + viết thường để gõ "hong mong mo" vẫn tìm ra "Hồng Mộng Mơ". */
const normalize = (value = '') =>
    String(value).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[đĐ]/g, 'd').toLowerCase();

const Projects = () => {
    const { t } = useI18n();
    const rawProjects = useRawProjects();
    const { categories } = useMemo(() => getProjectFilters(rawProjects), [rawProjects]);
    const templates = useProjects();
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('all');

    const filtered = useMemo(() => {
        const keyword = normalize(search.trim());
        return templates.filter((template) => {
            const templateCategories = getProjectCategories(template);
            const matchesCategory = category === 'all' || templateCategories.includes(category);
            if (!matchesCategory) return false;
            if (!keyword) return true;
            return [template.name, template.summary, template.partner, ...templateCategories, ...(template.technologies || [])]
                .some((field) => normalize(field).includes(keyword));
        });
    }, [templates, search, category]);

    const chips = [{ value: 'all', label: t('projects.list.allCategories') }, ...categories.map((item) => ({ value: item, label: item }))];

    return (
        <>
            <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 to-white">
                <DiagonalBands className="opacity-60" />
                <div className="relative mx-auto max-w-[1440px] px-5 pb-10 pt-12 sm:px-6 lg:px-8 lg:pb-14 lg:pt-20">
                    <SectionHeading
                        as="h1"
                        badge={t('projects.list.badge')}
                        title={t('projects.list.title')}
                        description={t('projects.list.subtitle')}
                    />
                </div>
            </section>

            <section className="bg-white pb-[60px] lg:pb-[100px]">
                <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
                    {/* Bộ lọc */}
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                        <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0 lg:pb-0" role="group" aria-label={t('projects.list.categoryLabel')}>
                            {chips.map((chip) => (
                                <button
                                    key={chip.value}
                                    type="button"
                                    aria-pressed={category === chip.value}
                                    onClick={() => setCategory(chip.value)}
                                    className={`flex-none rounded-full border px-5 py-2.5 text-[14px] font-semibold transition ${
                                        category === chip.value
                                            ? 'border-brand-600 bg-brand-600 text-white shadow-soft'
                                            : 'border-brand-100 bg-white text-ink hover:border-brand-300 hover:text-brand-700'
                                    }`}
                                >
                                    {chip.label}
                                </button>
                            ))}
                        </div>

                        <label className="relative block w-full lg:w-[320px]">
                            <span className="sr-only">{t('projects.list.searchLabel')}</span>
                            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
                            <input
                                type="search"
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                                placeholder={t('projects.list.searchPlaceholder')}
                                className="w-full rounded-full border border-brand-100 bg-white py-3 pl-11 pr-4 text-[14px] text-ink placeholder:text-ink-muted/70 transition focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-200"
                            />
                        </label>
                    </div>

                    <p className="mt-6 text-[13.5px] text-ink-muted" aria-live="polite">
                        {t('projects.list.count', { count: filtered.length })}
                    </p>

                    {filtered.length > 0 ? (
                        <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-8 lg:gap-y-12">
                            {filtered.map((template, index) => (
                                <TemplateCard key={template.id} template={template} priority={index < 4} />
                            ))}
                        </div>
                    ) : (
                        <div className="mt-6 flex flex-col items-center rounded-[1.75rem] border border-dashed border-brand-200 bg-brand-50/60 px-6 py-14 text-center">
                            <p className="max-w-md text-[15px] text-ink-soft">{t('projects.list.empty')}</p>
                            <Pill href={CONTACT.messenger} icon={MessengerIcon} className="mt-6">{t('common.chatMessenger')}</Pill>
                        </div>
                    )}

                    <p className="mt-10 text-center text-[13px] text-ink-muted">{t('home.templates.sampleNote')}</p>
                </div>
            </section>

            <ConsultationSection idPrefix="templates" />
        </>
    );
};

export default Projects;
