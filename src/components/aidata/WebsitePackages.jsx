'use client';
import React from 'react';
import { useI18n } from '../../i18n';
import {Check, Star, Crown, ArrowRight} from 'lucide-react';

const WebsitePackages = () => {
    const { t, tm } = useI18n();
    const basicFeatures = tm('servicePages.aiData.packages.basic.features');
    const standardFeatures = tm('servicePages.aiData.packages.standard.features');
    const advancedFeatures = tm('servicePages.aiData.packages.advanced.features');

    const scrollToContact = (e) => {
        e.preventDefault();
        const contactSection = document.getElementById('lilcontact');
        if (contactSection) {
            contactSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    };

    return (
        <section className="py-[60px] lg:py-[90px] relative">
            <div className="md:max-w-[500px] lg:max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center lg:text-left mb-4 lg:mb-8">
                    <h2 className="text-[24px] md:text-[32px] lg:text-[40px] font-display font-bold text-ink uppercase leading-[1.45] mb-1">
                        {t('servicePages.aiData.packages.title')}
                    </h2>
                    <p className="text-[15px] lg:text-[18px] text-ink">
                        {t('servicePages.aiData.packages.subtitle')}
                    </p>
                </div>

                {/* Packages */}
                <div className=" bg-gray-50 p-2 rounded-2xl">
                    <div className="grid lg:grid-cols-3 gap-6 bg-white p-2 rounded-xl shadow-md">
                    {/* Gói Cơ Bản */}
                    <div className="bg-white border-2 border-white rounded-lg p-8 neu-shadow-inset-xs transition-all duration-300 relative flex flex-col justify-between">
                        {/* Decorative elements */}
                        <div className="absolute top-0 left-0 w-24 h-24 bg-gradient-to-br from-[#FB4684]/35 to-transparent rounded-full blur-xl"></div>
                        <div>
                            <div className="mb-6 pb-2 border-b border-ink">
                                <h3 className="text-[16px] lg:text-[20px] font-medium text-ink">
                                    {t('servicePages.aiData.packages.basic.title')}
                                </h3>
                            </div>

                            <div className="space-y-4 mb-8">
                                {basicFeatures.map((feature, index) => (
                                    <div key={index} className="flex items-start space-x-3">
                                        <div className="flex-shrink-0 w-5 h-5 bg-[#FB4684] rounded-full flex items-center justify-center mt-0.5">
                                            <Check className="w-3 h-3 text-white" />
                                        </div>
                                        <span className="text-gray-700 text-[13px] lg:text-[14px] text-justify">
                                            {feature}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* CTA Button */}
                        <div className="flex items-center justify-center pt-2">
                            <button
                                onClick={scrollToContact}
                                className="relative flex items-center space-x-3 px-16 py-4 bg-ink text-[15px] text-white rounded-full font-medium transition-all duration-300 hover:shadow-lg hover:shadow-gray-300 hover:scale-105 group">

                                <span>{t('shared.cta.getConsultation')}</span>
                            </button>
                        </div>
                    </div>

                    {/* Gói Tiêu Chuẩn */}
                    <div className="bg-white border-2 border-[#D72863] rounded-lg p-8 shadow-lg hover:shadow-xl transition-all duration-300 relative flex flex-col justify-between">
                        {/* Decorative elements */}
                        <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-br from-[#D72863]/35 to-transparent rounded-full blur-xl"></div>
                        {/* Popular Badge */}
                        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                            <div className="bg-gradient-to-r from-[#D72863] to-ink text-white px-6 py-2 rounded-full text-sm font-semibold flex items-center space-x-1">
                                <Star className="w-4 h-4 fill-current" />
                                <span>{t('shared.packages.popular')}</span>
                            </div>
                        </div>

                        <div>
                            <div className="mb-4 pb-2 border-b border-[#D72863]">
                                <h3 className="text-[16px] lg:text-[20px] font-medium text-ink">
                                    {t('servicePages.aiData.packages.standard.title')}
                                </h3>
                            </div>

                            {/* Subtitle */}
                            <div className="mb-6">
                                <p className="text-ink text-[14px] lg:text-[16px] font-medium text-justify">
                                    {t('servicePages.aiData.packages.includesBasic')}
                                </p>
                            </div>

                            <div className="space-y-4 mb-8">
                                {standardFeatures.map((feature, index) => (
                                    <div key={index} className="flex items-start space-x-3">
                                        <div className="flex-shrink-0 w-5 h-5 bg-[#D72863] rounded-full flex items-center justify-center mt-0.5">
                                            <Check className="w-3 h-3 text-white" />
                                        </div>
                                        <span className="text-gray-700 text-[13px] lg:text-[14px] text-justify">
                                            {feature}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* CTA Button */}
                        <div className="flex items-center justify-center pt-2">
                            <button
                                onClick={scrollToContact}
                                className="relative flex items-center space-x-3 px-16 py-4 bg-gradient-to-r from-[#D72863] to-ink text-[15px] text-white rounded-full font-medium transition-all duration-300 hover:shadow-lg hover:shadow-[#0b2f8a]/40 hover:scale-105 group">
                                <span>{t('shared.cta.getConsultation')}</span>
                            </button>
                        </div>
                    </div>

                    {/* Gói Nâng Cao */}
                    <div className="bg-ink border-2 border-ink rounded-lg p-8 shadow-xl hover:shadow-2xl transition-all duration-300 relative flex flex-col justify-between">
                        {/* Premium Badge */}
                        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                            <div className="bg-gradient-to-r from-[#FB4684] via-ink to-[#FB4684] text-white px-6 py-2 rounded-full text-sm font-semibold flex items-center space-x-1">
                                <Crown className="w-4 h-4 fill-current" />
                                <span>Premium</span>
                            </div>
                        </div>

                        <div>
                            <div className="mb-4 pb-2 border-b border-white">
                                <h3 className="text-[16px] lg:text-[20px] font-medium text-white">
                                    {t('servicePages.aiData.packages.advanced.title')}
                                </h3>
                            </div>

                            {/* Subtitle */}
                            <div className="mb-6">
                                <p className="text-white text-[14px] lg:text-[16px] font-medium text-justify">
                                    {t('servicePages.aiData.packages.includesStandard')}
                                </p>
                            </div>

                            <div className="space-y-4 mb-8">
                                {advancedFeatures.map((feature, index) => (
                                    <div key={index} className="flex items-start space-x-3">
                                        <div className="flex-shrink-0 w-5 h-5 bg-[#FB4684] rounded-full flex items-center justify-center mt-0.5">
                                            <Check className="w-3 h-3 text-white" />
                                        </div>
                                        <span className="text-gray-300 text-[13px] lg:text-[14px] text-justify">
                                            {feature}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* CTA Button */}
                        <div className="flex items-center justify-center pt-2">
                            <button
                                onClick={scrollToContact}
                                className="relative flex items-center space-x-3 px-16 py-4 bg-white text-[15px] text-ink rounded-full font-medium transition-all duration-300 hover:shadow-lg hover:shadow-gray-300 hover:scale-105 group">
                                <span>{t('shared.cta.getConsultation')}</span>
                            </button>
                        </div>
                    </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WebsitePackages;