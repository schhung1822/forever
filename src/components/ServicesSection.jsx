'use client';


import React from 'react';
import { useI18n } from '../i18n';

const ServicesSection = () => {
    const { t } = useI18n();
    // Ảnh giữ nguyên trong code, tên dự án lấy từ từ điển
    const projects = [
        { id: 1, image: "/assets/images/projects/Web_Ecomerce.webp", title: t('projectSlider.ecommerce') },
        { id: 2, image: "/assets/images/projects/Web_elearning.webp", title: t('projectSlider.elearning') },
        { id: 3, image: "/assets/images/projects/webgioithieu.webp", title: t('projectSlider.corporate') },
        { id: 4, image: "/assets/images/projects/websukien.webp", title: t('projectSlider.event') },
        { id: 5, image: "/assets/images/projects/payment_checkin.webp", title: t('projectSlider.payment') },
        { id: 6, image: "/assets/images/projects/CRM_dashboard.webp", title: t('projectSlider.crm') },
        { id: 7, image: "/assets/images/projects/thiepmoi.webp", title: t('projectSlider.invitation') },
        { id: 8, image: "/assets/images/projects/bonhandienthuonghieu.webp", title: t('projectSlider.branding') },
        { id: 9, image: "/assets/images/projects/dataset.webp", title: t('projectSlider.dataset') }
    ];

    // Nhân đôi array để tạo hiệu ứng infinite
    const duplicatedProjects = [...projects, ...projects];

    return (
        <div className="w-full bg-white overflow-hidden relative py-[60px] lg:py-[90px]">
            {/* Overlay gradient bên trái */}
            <div className="absolute left-0 top-0 z-10 h-full w-12 md:w-32 bg-gradient-to-r from-white/60 to-transparent pointer-events-none" />

            {/* Overlay gradient bên phải */}
            <div className="absolute right-0 top-0 z-10 h-full w-12 md:w-32 bg-gradient-to-l from-white/60 to-transparent pointer-events-none" />
            {/* Container với chiều cao responsive */}
            <div className="relative h-[160px] md:h-[260px] lg:h-[300px]">
                {/* Slider container */}
                <div className="flex h-full">
                    {/* Track với animation */}
                    <div className="flex animate-scroll-left">
                        {duplicatedProjects.map((project, index) => (
                            <div
                                key={`${project.id}-${index}`}
                                className="flex-shrink-0 px-2 h-full flex items-center"
                            >
                                {/* Project card */}
                                <div className="relative h-[160px] md:h-[260px] lg:h-[300px] w-[200px] sm:w-[280px] md:w-[360px] lg:w-[440px] group">
                                    {/* Image container với aspect ratio cố định */}
                                    <div className="relative h-full w-full overflow-hidden rounded-lg">
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                        />

                                        {/* Overlay gradient subtle */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent opacity-60"></div>

                                        {/* Title với glassmorphism effect */}
                                        <div className="absolute bottom-0 left-0 right-0 p-2">
                                            <div className="backdrop-blur-sm bg-white/10 border border-white/20 rounded-lg p-2">
                                                <h3 className="text-white text-[12px] lg:text-[14px] font-light tracking-wide">
                                                    {project.title}
                                                </h3>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Styles cho animation */}
            <style>{`
                @keyframes scrollLeft {
                    0% {
                        transform: translateX(0);
                    }
                    100% {
                        transform: translateX(-50%);
                    }
                }

                .animate-scroll-left {
                    animation: scrollLeft 70s linear infinite;
                }

                /* Điều chỉnh tốc độ cho mobile */
                @media (max-width: 640px) {
                    .animate-scroll-left {
                        animation-duration: 70s;
                    }
                }

                /* Smooth animation */
                .animate-scroll-left {
                    will-change: transform;
                }
            `}</style>
        </div>
    );
};

export default ServicesSection;