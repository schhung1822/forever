'use client';
// src/components/home/HeroPhones.jsx - cụm "quạt thiệp" ở hero: các mẫu thiệp xoè ra, nảy vào khi tải trang,
// rê chuột thì các thẻ bên cạnh dạt sang hai bên, bấm vào để xem mẫu. Dựng trên React Bits - BounceCards.
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import BounceCards from '../reactbits/BounceCards.jsx';
import CircularText from '../reactbits/CircularText.jsx';
import { BRAND } from '../../data/site';

const CARD_ASPECT = 9 / 16; // rộng / cao - dáng màn hình điện thoại

const HeroPhones = ({ templates, label }) => {
    const router = useRouter();
    const wrapRef = useRef(null);
    const [width, setWidth] = useState(0);

    // BounceCards nhận kích thước theo pixel -> đo bề ngang khung để tính lại khi đổi cỡ màn hình
    useEffect(() => {
        const node = wrapRef.current;
        if (!node) return undefined;
        const measure = () => setWidth(Math.round(node.getBoundingClientRect().width));
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(node);
        return () => observer.disconnect();
    }, []);

    const layout = useMemo(() => {
        if (!width) return null;
        // Màn hình hẹp chỉ xoè 3 thẻ cho đủ to; rộng thì 5 thẻ
        const count = Math.min(templates.length, width < 440 ? 3 : 5);
        const spreadRatio = count <= 3 ? 0.56 : 0.44;
        const cardSize = Math.min(236, Math.floor((width / (1 + (count - 1) * spreadRatio)) * 0.93));
        const cardHeight = cardSize / CARD_ASPECT;
        const middle = (count - 1) / 2;
        const arc = cardSize * 0.16;
        const transforms = Array.from({ length: count }, (_, index) => {
            const offset = index - middle;
            const x = Math.round(offset * cardSize * spreadRatio);
            const y = Math.round(arc * (offset / Math.max(1, middle)) ** 2);
            return `rotate(${(offset * 6.5).toFixed(1)}deg) translate(${x}px, ${y}px)`;
        });
        return { count, cardSize, transforms, height: Math.round(cardHeight + arc + 56) };
    }, [width, templates.length]);

    const shown = layout ? templates.slice(0, layout.count) : [];

    return (
        <div ref={wrapRef} className="relative mx-auto w-full max-w-[600px]" style={{ minHeight: layout ? layout.height : 420 }}>
            <div className="absolute left-1/2 top-1/2 h-[82%] w-[82%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-b from-brand-200/80 to-brand-100/20 blur-2xl" aria-hidden="true" />

            {layout && (
                <BounceCards
                    className="mx-auto"
                    images={shown.map((item) => ({ src: item.slides[0], alt: `Mẫu thiệp ${item.name}` }))}
                    containerWidth="100%"
                    containerHeight={layout.height}
                    cardSize={layout.cardSize}
                    cardAspect={CARD_ASPECT}
                    transformStyles={layout.transforms}
                    animationDelay={0.35}
                    animationStagger={0.09}
                    bounciness={0.55}
                    pushDistance={Math.round(layout.cardSize * 0.62)}
                    hoverScale={1.05}
                    borderWidth={6}
                    radius={Math.round(layout.cardSize * 0.16)}
                    onCardClick={(index) => router.push(`/mau-thiep/${shown[index].id}`)}
                />
            )}

            {/* Con dấu chữ xoay - React Bits CircularText */}
            <div className="absolute -bottom-6 right-1 z-20 hidden rounded-full bg-white/95 shadow-card backdrop-blur md:block" aria-hidden="true">
                <CircularText
                    text="FOREVER ✦ THIỆP CƯỚI ONLINE ✦ "
                    size={124}
                    fontSize={11.5}
                    fontWeight={700}
                    letterSpacing={0.5}
                    spinDuration={22}
                    onHover="speedUp"
                    color="#D72863"
                    className="font-display"
                >
                    <img src={BRAND.icon} alt="" width={44} height={44} className="h-11 w-11" />
                </CircularText>
            </div>

            <span className="sr-only">{label}</span>
        </div>
    );
};

export default HeroPhones;
