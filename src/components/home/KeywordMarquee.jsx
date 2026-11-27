'use client';
// src/components/home/KeywordMarquee.jsx - dải ruy băng mảnh chạy ngang liệt kê tính năng của thiệp.
// Dựng trên React Bits - CurvedLoop (shape="wave"): chữ gợn sóng nhẹ, kéo được bằng chuột / ngón tay,
// cuộn trang thì chạy nhanh hơn. (Thay cho dải logo đối tác của mẫu web gốc - InfiniteLogoSlider.jsx.)
import React, { useEffect, useRef, useState } from 'react';
import { useI18n } from '../../i18n';
import CurvedLoop from '../reactbits/CurvedLoop.jsx';

const VIEW_WIDTH = 1440; // bề ngang hệ toạ độ SVG của CurvedLoop
const HEART = '♥';
const HEART_GAP = 2;     // số khoảng trắng hai bên trái tim
const HEART_COLOR = '#FFD3DF'; // brand-200

// Cỡ chữ, độ gợn sóng, tốc độ chạy - tính bằng PIXEL trên màn hình.
// Muốn dải to / nhỏ hơn: sửa ở đây và chiều cao `h-[..]` của khung bên dưới.
const SIZES = {
    mobile: { font: 13.5, wave: 3, speed: 30 },
    desktop: { font: 17, wave: 5, speed: 40 }
};

const KeywordMarquee = () => {
    const { t, tm } = useI18n();
    const items = tm('home.marquee.items');
    const bandRef = useRef(null);
    const [width, setWidth] = useState(0);

    // CurvedLoop vẽ trong hệ toạ độ SVG rộng 1440 rồi co giãn theo bề ngang khung, nên chữ sẽ phình to
    // trên màn hình rộng. Đo bề ngang để quy đổi pixel -> đơn vị SVG, giữ cỡ chữ cố định ở mọi màn hình.
    useEffect(() => {
        const node = bandRef.current;
        if (!node) return undefined;
        const measure = () => setWidth(Math.round(node.getBoundingClientRect().width));
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(node);
        return () => observer.disconnect();
    }, []);

    const size = width < 768 ? SIZES.mobile : SIZES.desktop;
    const unit = width ? VIEW_WIDTH / width : 1; // 1 pixel màn hình = bao nhiêu đơn vị SVG
    const gap = ' '.repeat(HEART_GAP);

    return (
        <div
            ref={bandRef}
            className="relative h-[44px] overflow-hidden bg-gradient-to-r from-brand-600 via-brand-500 to-brand-600 text-white md:h-[58px]"
            role="region"
            aria-label={t('home.marquee.label')}
        >
            {/* Hai đường chỉ may chạy dọc mép ruy băng */}
            <div className="pointer-events-none absolute inset-x-0 top-[4px] border-t border-dashed border-white/30 md:top-[5px]" aria-hidden="true" />
            <div className="pointer-events-none absolute inset-x-0 bottom-[4px] border-t border-dashed border-white/30 md:bottom-[5px]" aria-hidden="true" />

            {/* Khung SVG của CurvedLoop cao 12% bề ngang, đường chữ nằm giữa khung -> canh giữa theo chiều dọc
                rồi để khung ruy băng (overflow-hidden) cắt phần thừa trên dưới. */}
            {width > 0 && (
                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2">
                    <CurvedLoop
                        marqueeText={items.join(`${gap}${HEART}${gap}`)}
                        separator={HEART}
                        separatorGap={HEART_GAP}
                        separatorColor={HEART_COLOR}
                        shape="wave"
                        curveAmount={-4 * size.wave * unit} // biên độ sóng = curveAmount / 4
                        fontSize={size.font * unit}
                        fontWeight={700}
                        letterSpacing={size.font * 0.14 * unit}
                        speed={(size.speed / 60) * unit}
                        scrollBoost={0.8 * unit}
                        interactive
                        className="font-display"
                    />
                </div>
            )}

            {/* Mờ dần hai mép. (Không dùng prop edgeFade của CurvedLoop: nó che bằng mask nên cắt mất
                phần dấu tiếng Việt nhô lên trên khung SVG, vd chữ "Ổ".) */}
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-brand-600 to-transparent md:w-20" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-brand-600 to-transparent md:w-20" />
        </div>
    );
};

export default KeywordMarquee;
