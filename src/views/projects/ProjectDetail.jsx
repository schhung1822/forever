'use client';
// src/views/projects/ProjectDetail.jsx - Chi tiết một mẫu thiệp (/mau-thiep/<id>).
import React, { useState } from 'react';
import { Check, ChevronLeft, ChevronRight, ExternalLink, Sparkles } from 'lucide-react';
import { Link, useI18n } from '../../i18n';
import { getProjectCategories, isWeddingTemplate } from '../../data/projectsData';
import { useProject, useProjects } from '../../hooks/useProjects';
import { CONTACT } from '../../data/site';
import { openOrderPopup } from '../../utils/orderPopup';
import ConsultationSection from '../../components/ConsultationSection.jsx';
import TemplateCard from '../../components/wedding/TemplateCard.jsx';
import { MessengerIcon, Pill, SectionHeading } from '../../components/wedding/ui.jsx';
import TiltedCard from '../../components/reactbits/TiltedCard.jsx'; // React Bits

const LIST_PATH = '/mau-thiep';

const ProjectDetail = ({ slug }) => {
    const { t } = useI18n();
    const template = useProject(slug);
    const allTemplates = useProjects();
    const [activeSlide, setActiveSlide] = useState(0);

    if (!template) {
        return (
            <section className="bg-brand-50">
                <div className="mx-auto max-w-3xl px-5 py-24 text-center sm:px-6 lg:px-8">
                    <h1 className="font-display text-[30px] font-bold text-ink">{t('projects.detail.notFoundTitle')}</h1>
                    <p className="mt-4 text-ink-soft">{t('projects.detail.notFoundDescription')}</p>
                    <Pill to={LIST_PATH} className="mt-8">{t('projects.detail.backToList')}</Pill>
                </div>
            </section>
        );
    }

    const slides = template.slides || [];
    const categories = getProjectCategories(template);
    // "Mẫu thiệp cưới online" (hoặc "Mẫu thiệp mời online" với mẫu sinh nhật, thôi nôi...)
    const namePrefix = t(isWeddingTemplate(template) ? 'projects.detail.namePrefix' : 'projects.detail.namePrefixOther');
    const features = template.technologies || [];
    const metrics = (template.metrics || []).filter((metric) => metric.value || metric.label);
    const related = allTemplates.filter((item) => item.id !== template.id).slice(0, 4);
    const step = (delta) => setActiveSlide((prev) => (prev + delta + slides.length) % slides.length);

    const facts = [
        { label: t('projects.detail.category'), value: categories.join(', ') },
        { label: t('projects.detail.partner'), value: template.partner },
        { label: t('projects.detail.date'), value: template.date }
    ].filter((fact) => fact.value);

    return (
        <>
            <section className="bg-gradient-to-b from-brand-50 to-white">
                <div className="mx-auto max-w-[1280px] px-5 pb-[60px] pt-8 sm:px-6 lg:px-8 lg:pb-[90px] lg:pt-12">
                    {/* Đường dẫn */}
                    <nav className="flex flex-wrap items-center gap-1.5 text-[13px] text-ink-muted" aria-label="Breadcrumb">
                        <Link to="/" className="hover:text-brand-600">{t('common.home')}</Link>
                        <ChevronRight className="h-3.5 w-3.5" />
                        <Link to={LIST_PATH} className="hover:text-brand-600">{t('projects.detail.backShort')}</Link>
                        <ChevronRight className="h-3.5 w-3.5" />
                        <span className="font-medium text-ink">{template.name}</span>
                    </nav>

                    <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
                        {/* Ảnh mẫu */}
                        <div className="lg:sticky lg:top-28 lg:self-start">
                            <div className="relative mx-auto w-full max-w-[320px]">
                                <div className="absolute inset-0 -z-0 scale-110 rounded-full bg-brand-200/60 blur-3xl" aria-hidden="true" />
                                {/* Thẻ nghiêng 3D theo con trỏ, có vệt sáng lướt trên mặt thiệp */}
                                <TiltedCard
                                    key={slides[activeSlide]}
                                    imageSrc={slides[activeSlide]}
                                    altText={`${namePrefix} ${template.name} - ${t('projects.detail.slide', { index: activeSlide + 1 })}`}
                                    containerWidth="100%"
                                    containerHeight={540}
                                    imageWidth={300}
                                    imageHeight={533}
                                    radius={30}
                                    rotateAmplitude={10}
                                    scaleOnHover={1.04}
                                    glare={0.45}
                                    shadow={0.35}
                                    showTooltip={false}
                                    flipOnClick={false}
                                    gyroscope={false}
                                    className="relative"
                                />
                                {slides.length > 1 && (
                                    <>
                                        <button type="button" onClick={() => step(-1)} aria-label={t('projects.detail.previous')}
                                            className="absolute -left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-card transition hover:bg-brand-600 hover:text-white sm:-left-14">
                                            <ChevronLeft className="h-5 w-5" />
                                        </button>
                                        <button type="button" onClick={() => step(1)} aria-label={t('projects.detail.next')}
                                            className="absolute -right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-card transition hover:bg-brand-600 hover:text-white sm:-right-14">
                                            <ChevronRight className="h-5 w-5" />
                                        </button>
                                    </>
                                )}
                            </div>

                            {slides.length > 1 && (
                                <div className="mt-6 flex justify-center gap-3">
                                    {slides.map((slide, index) => (
                                        <button
                                            key={slide}
                                            type="button"
                                            onClick={() => setActiveSlide(index)}
                                            aria-label={t('projects.detail.slide', { index: index + 1 })}
                                            aria-current={index === activeSlide}
                                            className={`h-[86px] w-[50px] overflow-hidden rounded-xl border-2 transition ${
                                                index === activeSlide ? 'border-brand-600 shadow-soft' : 'border-transparent opacity-60 hover:opacity-100'
                                            }`}
                                        >
                                            <img src={slide} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Thông tin mẫu */}
                        <div className="min-w-0">
                            <div className="flex flex-wrap gap-2">
                                {categories.map((item) => (
                                    <span key={item} className="rounded-full bg-brand-100 px-3.5 py-1 text-[12px] font-semibold text-brand-700">{item}</span>
                                ))}
                            </div>
                            {/* H1 đọc liền là "Mẫu thiệp cưới online <tên mẫu>": dòng nhỏ phía trên mang từ khoá, tên mẫu vẫn là chữ lớn */}
                            <h1 className="mt-4 font-display text-[34px] font-bold leading-[1.15] text-ink lg:text-[48px]">
                                <span className="mb-1.5 block font-sans text-[13px] font-semibold uppercase tracking-[0.16em] text-brand-600 lg:text-[14px]">
                                    {namePrefix}{' '}
                                </span>
                                {template.name}
                            </h1>
                            <p className="mt-3 text-[16px] leading-relaxed text-ink-soft lg:text-[18px]">{template.summary}</p>

                            <div className="mt-7 flex flex-wrap gap-3">
                                <Pill onClick={() => openOrderPopup({ template: template.name })}>{t('projects.detail.order')}</Pill>
                                {template.cta?.url ? (
                                    <Pill href={template.cta.url} variant="light" icon={ExternalLink}>{t('projects.detail.experience')}</Pill>
                                ) : (
                                    <Pill href={CONTACT.messenger} variant="light" icon={MessengerIcon}>{t('projects.detail.ask')}</Pill>
                                )}
                            </div>

                            {facts.length > 0 && (
                                <dl className="mt-8 grid gap-4 rounded-[1.5rem] border border-brand-100 bg-white p-5 sm:grid-cols-3 lg:p-6">
                                    {facts.map((fact) => (
                                        <div key={fact.label}>
                                            <dt className="text-[12px] font-semibold uppercase tracking-[0.12em] text-ink-muted">{fact.label}</dt>
                                            <dd className="mt-1 font-display text-[16px] font-bold text-ink">{fact.value}</dd>
                                        </div>
                                    ))}
                                </dl>
                            )}

                            {template.description && (
                                <p className="mt-8 break-words text-[15.5px] leading-relaxed text-ink-soft lg:text-[16.5px]">{template.description}</p>
                            )}

                            {template.details?.length > 0 && (
                                <div className="mt-8">
                                    <h2 className="font-display text-[20px] font-bold text-ink">{t('projects.detail.highlightsTitle')}</h2>
                                    <ul className="mt-4 space-y-3">
                                        {template.details.map((detail) => (
                                            <li key={detail} className="flex items-start gap-3 text-[15px] leading-relaxed text-ink-soft">
                                                <Sparkles className="mt-1 h-4 w-4 flex-none text-brand-500" />
                                                <span className="break-words">{detail}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {features.length > 0 && (
                                <div className="mt-8">
                                    <h2 className="font-display text-[20px] font-bold text-ink">{t('projects.detail.technologies')}</h2>
                                    <ul className="mt-4 flex flex-wrap gap-2">
                                        {features.map((feature) => (
                                            <li key={feature} className="flex items-center gap-2 rounded-full border border-brand-100 bg-white px-4 py-2 text-[13.5px] font-medium text-ink">
                                                <Check className="h-3.5 w-3.5 text-brand-600" strokeWidth={3} />{feature}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {metrics.length > 0 && (
                                <div className="mt-8">
                                    <h2 className="font-display text-[20px] font-bold text-ink">{t('projects.detail.results')}</h2>
                                    <dl className="mt-4 grid gap-3 sm:grid-cols-3">
                                        {metrics.map((metric) => (
                                            <div key={`${metric.label}-${metric.value}`} className="rounded-2xl bg-brand-50 p-4">
                                                <dd className="font-display text-[22px] font-bold text-brand-600">{metric.value}</dd>
                                                <dt className="mt-1 text-[13px] text-ink-soft">{metric.label}</dt>
                                            </div>
                                        ))}
                                    </dl>
                                </div>
                            )}

                            <div className="mt-8 rounded-[1.5rem] bg-ink p-6 text-white lg:p-7">
                                <h2 className="font-display text-[19px] font-bold">{t('projects.detail.customTitle')}</h2>
                                <p className="mt-2 text-[14.5px] leading-relaxed text-white/75">{t('projects.detail.customDescription')}</p>
                            </div>
                        </div>
                    </div>

                    {template.videoUrl && (
                        <div className="mt-14">
                            <h2 className="font-display text-[22px] font-bold text-ink">{t('projects.detail.video')}</h2>
                            <div className="mt-4 overflow-hidden rounded-[1.5rem] border border-brand-100 shadow-card">
                                <iframe
                                    title={`video-${template.id}`}
                                    src={template.videoUrl}
                                    className="aspect-video h-full w-full"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                />
                            </div>
                        </div>
                    )}
                </div>
            </section>

            {related.length > 0 && (
                <section className="bg-white py-[60px] lg:py-[90px]">
                    <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
                        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
                            <SectionHeading align="left" title={t('projects.detail.relatedTitle')} />
                            <Pill to={LIST_PATH} variant="dark" size="sm">{t('home.templates.viewAll')}</Pill>
                        </div>
                        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-4 lg:gap-x-8">
                            {related.map((item) => <TemplateCard key={item.id} template={item} />)}
                        </div>
                    </div>
                </section>
            )}

            <ConsultationSection idPrefix="template" />
        </>
    );
};

export default ProjectDetail;
