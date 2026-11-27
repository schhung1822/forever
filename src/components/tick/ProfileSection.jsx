'use client';
import React, { useState } from 'react';
import { useI18n } from '../../i18n';
import { ChevronDown } from 'lucide-react';

const ProfileSection = () => {
    const { t, tm } = useI18n();
    const [expandedSections, setExpandedSections] = useState({ 0: true });

    const toggleSection = (index) => {
        setExpandedSections(prev => ({
            ...prev,
            [index]: !prev[index]
        }));
    };

    const requirements = tm('servicePages.tickXanh.profile.requirements');

    return (
        <section className="w-full bg-white py-[60px] lg:py-[90px]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-4 lg:mb-8">
                    <h2 className="text-[24px] md:text-[32px] lg:text-[40px] font-display font-bold text-ink leading-[1.45] mb-1 uppercase">
                        {t('servicePages.tickXanh.profile.title')}
                    </h2>
                    <p className="text-[15px] lg:text-[18px] text-ink max-w-3xl mx-auto">
                        {t('servicePages.tickXanh.profile.subtitle')}
                    </p>
                </div>

                {/* Requirements Accordion */}
                <div className="space-y-4 p-2 bg-gray-50 rounded-2xl">
                    {requirements.map((req, index) => {
                        const isExpanded = expandedSections[index];
                        return (
                            <div
                                key={index}
                                className={`group relative overflow-hidden rounded-lg border-2 border-white shadow-md transition-all duration-300 ${
                                    isExpanded
                                        ? 'bg-white border-[#D72863] shadow-lg'
                                        : 'bg-white border-gray-200 hover:border-gray-300 hover:shadow-md'
                                }`}
                            >
                                {/* Active Indicator */}
                                {isExpanded && (
                                    <div className="absolute left-0 top-0 bottom-0 w-2 bg-gradient-to-b from-ink to-[#D72863]"></div>
                                )}

                                {/* Header */}
                                <div
                                    className={`flex items-center justify-between cursor-pointer p-6 transition-all duration-300 ${
                                        isExpanded ? 'pb-4' : 'hover:bg-gray-50'
                                    }`}
                                    onClick={() => toggleSection(index)}
                                >
                                    <div className="flex items-center space-x-5 flex-1">
                                        {/* Number Badge */}
                                        <div className={`flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center font-bold text-[16px] transition-all duration-300 ${
                                            isExpanded
                                                ? 'bg-[#D72863] text-white'
                                                : 'bg-ink text-white group-hover:bg-[#D72863]'
                                        }`}>
                                            {String(index + 1).padStart(2,)}
                                        </div>

                                        {/* Title */}
                                        <h3 className={`text-[14px] md:text-[16px] font-medium transition-all duration-300 ${
                                            isExpanded ? 'text-ink' : 'text-gray-700 group-hover:text-ink'
                                        }`}>
                                            {req.title}
                                        </h3>
                                    </div>

                                    {/* Expand Icon */}
                                    <button className={`ml-4 p-2 rounded-lg transition-all duration-300 ${
                                        isExpanded
                                            ? ' text-[#D72863] rotate-180'
                                            : ' text-gray-500 hover:bg-gray-200'
                                    }`}>
                                        <ChevronDown className="w-5 h-5" />
                                    </button>
                                </div>

                                {/* Expandable Content */}
                                <div className={`transition-all duration-300 ${
                                    isExpanded ? 'opacity-100' : 'opacity-0 pointer-events-none'
                                }`} style={{
                                    maxHeight: isExpanded ? '600px' : '0px',
                                    overflow: 'hidden'
                                }}>
                                    <div className="px-6 pb-6">
                                        <div className="ml-15 space-y-4">
                                            {/* First set of items */}
                                            {req.subtitle && (
                                                <div className="border-l-2 border-[#D72863] pl-5">
                                                    <p className="text-[11px] lg:text-[13px] font-display font-semibold text-[#D72863] mb-3 uppercase tracking-widest">{req.subtitle}</p>
                                                    <ul className="space-y-2">
                                                        {req.items.map((item, idx) => (
                                                            <li key={idx} className="flex items-start group/item">
                                                                <div className="w-1.5 h-1.5 bg-[#D72863] rounded-full mt-2 mr-3 flex-shrink-0 transition-transform group-hover/item:scale-125"></div>
                                                                <span className="text-gray-600 text-[13px] lg:text-[15px] group-hover/item:text-ink transition-colors">{item}</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            )}

                                            {/* Second set of items */}
                                            {req.subtitle2 && (
                                                <div className="border-l-2 border-[#D72863] pl-5 mt-4">
                                                    <p className="text-[11px] lg:text-[13px] font-display font-semibold text-[#D72863] mb-3 uppercase tracking-widest">{req.subtitle2}</p>
                                                    <ul className="space-y-2">
                                                        {req.items2.map((item, idx) => (
                                                            <li key={idx} className="flex items-start group/item">
                                                                <div className="w-1.5 h-1.5 bg-[#D72863] rounded-full mt-2 mr-3 flex-shrink-0 transition-transform group-hover/item:scale-125"></div>
                                                                <span className="text-gray-600 text-[13px] lg:text-[15px] group-hover/item:text-ink transition-colors">{item}</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            )}

                                            {/* Single set of items */}
                                            {!req.subtitle && (
                                                <ul className="space-y-2">
                                                    {req.items.map((item, idx) => (
                                                        <li key={idx} className="flex items-start group/item">
                                                            <div className="w-1.5 h-1.5 bg-[#D72863] rounded-full mt-2 mr-3 flex-shrink-0 transition-transform group-hover/item:scale-125"></div>
                                                            <span className="text-gray-600 text-[13px] lg:text-[15px] group-hover/item:text-ink transition-colors">{item}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default ProfileSection;