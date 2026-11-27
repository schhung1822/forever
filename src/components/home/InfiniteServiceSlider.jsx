'use client';


import React from 'react';

const InfiniteServiceSlider = () => {
    // Dữ liệu mẫu cho các dự án
    const projects = [
        {
            id: 1,
            image: "/assets/images/test.webp",
            title: "Digital Marketing Platform"
        },
        {
            id: 2,
            image: "/assets/images/test.webp",
            title: "E-commerce Solution"
        },
        {
            id: 3,
            image: "/assets/images/test.webp",
            title: "Corporate Website"
        },
        {
            id: 4,
            image: "/assets/images/test.webp",
            title: "Mobile Application"
        },
        {
            id: 5,
            image: "/assets/images/test.webp",
            title: "Data Analytics Dashboard"
        },
        {
            id: 6,
            image: "/assets/images/test.webp",
            title: "Brand Identity Design"
        }
    ];

    // Nhân đôi array để tạo hiệu ứng infinite
    const duplicatedProjects = [...projects, ...projects];

    return (
        <div className="w-full bg-ink/90 overflow-hidden relative py-2">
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
                                <div className="relative h-[160px] md:h-[260px] lg:h-[300px] w-[200px] sm:w-[280px] md:w-[360px] lg:w-[440px]">
                                    {/* Image container với aspect ratio cố định */}
                                    <div className="relative h-full w-full overflow-hidden rounded-md">
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            className="h-full w-full object-cover"
                                        />

                                        {/* Title với glassmorphism effect */}
                                        <div className="absolute bottom-0 left-0 right-0 p-2">
                                            <div className="backdrop-blur-sm bg-white/10 border border-white/20 rounded-sm p-2">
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

export default InfiniteServiceSlider;