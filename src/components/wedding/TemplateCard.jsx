'use client';
// src/components/wedding/TemplateCard.jsx - thẻ một mẫu thiệp (trang chủ + kho mẫu thiệp).
import React from 'react';
import { Eye } from 'lucide-react';
import { Link, useI18n } from '../../i18n';
import { getProjectCategories } from '../../data/projectsData';
import { openOrderPopup } from '../../utils/orderPopup';
import { PhoneFrame } from './ui.jsx';

export const templatePath = (template) => `/mau-thiep/${template.id}`;

const TemplateCard = ({ template, priority = false }) => {
    const { t } = useI18n();
    const category = getProjectCategories(template)[0];
    const href = templatePath(template);

    return (
        <article className="group flex h-full flex-col">
            <Link to={href} className="relative block" aria-label={`${t('projects.list.viewDetail')}: ${template.name}`}>
                <PhoneFrame
                    src={template.slides?.[0]}
                    alt={`Mẫu thiệp ${template.name}`}
                    priority={priority}
                    glare
                    className="transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-soft"
                >
                    {category && (
                        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-brand-700 shadow-sm backdrop-blur">
                            {category}
                        </span>
                    )}
                    <span className="absolute inset-x-0 bottom-0 flex translate-y-2 items-center justify-center gap-2 bg-gradient-to-t from-ink/75 to-transparent pb-5 pt-12 text-[13px] font-semibold text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                        <Eye className="h-4 w-4" />{t('projects.list.viewDetail')}
                    </span>
                </PhoneFrame>
            </Link>

            <div className="mt-4 flex flex-1 flex-col px-1">
                <h3 className="font-display text-[18px] font-bold leading-snug text-ink">
                    <Link to={href} className="transition-colors hover:text-brand-600">{template.name}</Link>
                </h3>
                <p className="mt-1 line-clamp-2 text-[13.5px] leading-relaxed text-ink-soft">{template.summary}</p>
                <button
                    type="button"
                    onClick={() => openOrderPopup({ template: template.name })}
                    className="mt-3 self-start rounded-full border border-brand-200 px-4 py-2 text-[13px] font-semibold text-brand-600 transition hover:border-brand-500 hover:bg-brand-600 hover:text-white"
                >
                    {t('projects.list.order')}
                </button>
            </div>
        </article>
    );
};

export default TemplateCard;
