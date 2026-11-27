'use client';
import React from 'react';
import { Check } from 'lucide-react';
import { useI18n } from '../../i18n';
import { useProjects } from '../../hooks/useProjects';
import { openOrderPopup } from '../../utils/orderPopup';
import { DiagonalBands, Pill } from '../wedding/ui.jsx';
import HeroPhones from './HeroPhones.jsx';
// React Bits (reactbits.dev)
import SplitText from '../reactbits/SplitText.jsx';
import BlurText from '../reactbits/BlurText.jsx';
import ShinyText from '../reactbits/ShinyText.jsx';
import Particles from '../reactbits/Particles.jsx';
import Magnet from '../reactbits/Magnet.jsx';

// Thứ tự mẫu trong "quạt thiệp" từ trái sang phải (thẻ sau đè lên thẻ trước).
// Mẫu nào không còn trong kho thì tự lấy mẫu kế tiếp.
const HERO_TEMPLATE_IDS = ['seoul', 'song-hy', 'hong-mong-mo', 'hoang-gia', 'la-xanh'];

const HeroSection = () => {
    const { t, tm } = useI18n();
    const templates = useProjects();

    const withImage = templates.filter((item) => item.slides?.[0]);
    const picked = HERO_TEMPLATE_IDS.map((id) => withImage.find((item) => item.id === id)).filter(Boolean);
    const heroTemplates = [...picked, ...withImage.filter((item) => !picked.includes(item))].slice(0, 5);

    return (
        <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white">
            <DiagonalBands className="opacity-80" />

            {/* Hạt sáng bay lên nhè nhẹ phía sau nội dung */}
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                <Particles
                    particleCount={90}
                    particleSpread={11}
                    speed={0.06}
                    particleColors={['#FB4684', '#FCA8BD', '#FB77A1']}
                    particleBaseSize={90}
                    sizeRandomness={1.2}
                    alphaParticles
                    shape="sparkle"
                    drift="up"
                    driftSpeed={0.5}
                    twinkle={0.5}
                    glow={0.2}
                    lightMode
                    opacity={0.75}
                    moveParticlesOnHover={false}
                    clickBurst={false}
                    disableRotation
                />
            </div>

            <div className="relative mx-auto grid max-w-[1440px] items-center gap-10 px-5 pb-16 pt-10 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8 lg:pb-24 lg:pt-16">
                {/* Cột chữ */}
                <div className="text-center lg:text-left">
                    <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.28em] lg:text-[12px]">
                        <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
                        <ShinyText text={t('home.hero.badge')} color="#D72863" shineColor="#FFD3DF" speed={2.6} shineWidth={50} />
                    </span>

                    <h1 className="mt-5 font-display text-[40px] font-bold leading-[1.1] text-ink sm:text-[56px] lg:text-[68px] xl:text-[78px]">
                        <SplitText
                            tag="span"
                            text={t('home.hero.titleLine1')}
                            splitType="chars"
                            effect="rise"
                            delay={38}
                            duration={0.9}
                            threshold={0}
                            rootMargin="0px"
                            textAlign="inherit"
                        />
                    </h1>
                    <BlurText
                        text={t('home.hero.titleLine2')}
                        animateBy="words"
                        direction="bottom"
                        delay={110}
                        className="mt-1 justify-center font-script text-[38px] font-bold leading-[1.15] text-brand-600 sm:text-[52px] lg:justify-start lg:text-[60px] xl:text-[68px]"
                    />

                    <p className="mx-auto mt-6 max-w-xl animate-rise-in text-[15px] leading-relaxed text-ink-soft lg:mx-0 lg:text-[18px]">
                        {t('home.hero.description')}
                    </p>

                    <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                        {/* Nút chính "hút" theo con trỏ khi tới gần */}
                        <Magnet padding={46} magnetStrength={3.2}>
                            <Pill to="/mau-thiep">{t('home.hero.ctaPrimary')}</Pill>
                        </Magnet>
                        <Pill variant="light" onClick={() => openOrderPopup()}>{t('home.hero.ctaSecondary')}</Pill>
                    </div>

                    <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 lg:justify-start">
                        {tm('home.hero.highlights').map((item) => (
                            <li key={item} className="flex items-center gap-2 text-[13.5px] font-medium text-ink-soft lg:text-[14.5px]">
                                <span className="flex h-5 w-5 flex-none items-center justify-center rounded-full bg-brand-100 text-brand-600">
                                    <Check className="h-3 w-3" strokeWidth={3.2} />
                                </span>
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Cột hình: quạt thiệp */}
                <HeroPhones templates={heroTemplates} label={t('home.hero.imageAlt')} />
            </div>
        </section>
    );
};

export default HeroSection;
