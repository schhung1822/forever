'use client';
// src/components/home/FeaturesSection.jsx - "Tính năng thiệp": chọn một tính năng để xem minh hoạ.
// Dựng lại từ section Dịch vụ dạng tab của mẫu web gốc (home/ServicesSection.jsx).
import React, { useState } from 'react';
import { CalendarCheck, Check, Gift, Images, MapPin, MessageSquareHeart, Music, Timer, UserRoundCheck } from 'lucide-react';
import { useI18n } from '../../i18n';
import { useProjects } from '../../hooks/useProjects';
import { PhoneFrame, Reveal, SectionHeading } from '../wedding/ui.jsx';

const ICONS = {
    album: Images,
    countdown: Timer,
    map: MapPin,
    rsvp: CalendarCheck,
    wishes: MessageSquareHeart,
    gift: Gift,
    music: Music,
    guest: UserRoundCheck
};

// Ảnh minh hoạ cho từng tính năng: [id mẫu thiệp, vị trí ảnh trong `slides`].
// Mẫu không còn trong kho thì tự lấy ảnh của mẫu đầu tiên.
const SHOTS = {
    album: ['hong-mong-mo', 2],
    countdown: ['hong-mong-mo', 1],
    map: ['la-xanh', 1],
    rsvp: ['seoul', 2],
    wishes: ['bien-xanh', 2],
    gift: ['hoang-gia', 2],
    music: ['thuoc-phim', 0],
    guest: ['song-hy', 0]
};

const FeaturesSection = () => {
    const { t, tm } = useI18n();
    const templates = useProjects();
    const features = tm('home.features.items');
    const [active, setActive] = useState(0);
    const feature = features[active] || features[0];

    const shotOf = (key) => {
        const [id, index] = SHOTS[key] || [];
        const source = templates.find((item) => item.id === id) || templates[0];
        return source?.slides?.[index] || source?.slides?.[0] || '';
    };

    if (!feature) return null;

    return (
        <section id="tinh-nang" className="relative scroll-mt-24 overflow-hidden bg-brand-50/70 py-[60px] lg:py-[100px]">
            <div className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-brand-200/40 blur-3xl" aria-hidden="true" />
            <div className="relative mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
                <Reveal>
                    <SectionHeading
                        badge={t('home.features.badge')}
                        title={t('home.features.title')}
                        description={t('home.features.description')}
                    />
                </Reveal>

                <div className="mt-10 grid items-center gap-8 lg:mt-14 lg:grid-cols-[1fr_auto_1fr] lg:gap-12">
                    {/* Danh sách tính năng */}
                    <Reveal className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 lg:mx-0 lg:grid lg:grid-cols-2 lg:gap-3 lg:overflow-visible lg:px-0 lg:pb-0" role="tablist" aria-label={t('home.features.badge')}>
                        {features.map((item, index) => {
                            const Icon = ICONS[item.key] || Check;
                            const selected = index === active;
                            return (
                                <button
                                    key={item.key}
                                    type="button"
                                    role="tab"
                                    aria-selected={selected}
                                    onClick={() => setActive(index)}
                                    className={`flex flex-none items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-all duration-300 lg:px-5 lg:py-4 ${
                                        selected
                                            ? 'border-brand-600 bg-brand-600 text-white shadow-soft'
                                            : 'border-brand-100 bg-white text-ink hover:border-brand-300'
                                    }`}
                                >
                                    <span className={`flex h-10 w-10 flex-none items-center justify-center rounded-xl ${selected ? 'bg-white/20' : 'bg-brand-50 text-brand-600'}`}>
                                        <Icon className="h-5 w-5" />
                                    </span>
                                    <span className="whitespace-nowrap font-display text-[15px] font-bold lg:whitespace-normal lg:text-[16px]">{item.name}</span>
                                </button>
                            );
                        })}
                    </Reveal>

                    {/* Điện thoại minh hoạ */}
                    <Reveal delay={100} className="mx-auto w-[230px] sm:w-[260px] lg:w-[280px]">
                        <PhoneFrame key={feature.key} src={shotOf(feature.key)} alt={feature.title} className="animate-slide-swap shadow-soft" />
                    </Reveal>

                    {/* Mô tả tính năng đang chọn */}
                    <Reveal delay={180}>
                        <div key={feature.key} className="animate-rise-in rounded-[1.75rem] border border-brand-100 bg-white p-6 shadow-card lg:p-8" role="tabpanel">
                            <h3 className="font-display text-[22px] font-bold leading-snug text-ink lg:text-[28px]">{feature.title}</h3>
                            <p className="mt-3 text-[15px] leading-relaxed text-ink-soft lg:text-[16px]">{feature.description}</p>
                            <ul className="mt-5 space-y-3">
                                {feature.points.map((point) => (
                                    <li key={point} className="flex items-start gap-3 text-[14.5px] text-ink lg:text-[15.5px]">
                                        <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-brand-100 text-brand-600">
                                            <Check className="h-3 w-3" strokeWidth={3.2} />
                                        </span>
                                        {point}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
};

export default FeaturesSection;
