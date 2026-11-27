'use client';
import React from 'react';
import ServicesDivider from "../../components/tool-content-ai/ServicesDivider.jsx";
import WhyChooseUs from "../../components/tool-content-ai/WhyChooseUs.jsx";
import WebsitePackages from "../../components/tool-content-ai/WebsitePackages.jsx";
import ClientsPartnersSection from "../../components/tool-content-ai/ClientsPartnersSection.jsx";
import ProfileSection from "../../components/tool-content-ai/ProfileSection.jsx";
import ConsultationSection from "../../components/ConsultationSection.jsx";
import ServicesSection from "../../components/ServicesSection.jsx";
import Hero from "../../components/tool-content-ai/Hero.jsx";
import PainPointsSection from "../../components/tool-content-ai/PainPointsSection.jsx";
import HowItWorks from "../../components/tool-content-ai/HowItWorks.jsx";
import FinalCtaSection from "../../components/tool-content-ai/FinalCtaSection.jsx";
import OffersSection from "../../components/tool-content-ai/OffersSection.jsx";
import ForWhom from "../../components/tool-content-ai/ForWhom.jsx";
import BenefitSection from "../../components/tool-content-ai/BenefitSection.jsx";
import DevelopmentPartners from "../../components/tool-content-ai/DevelopmentPartners.jsx";
import BookingCtaSection from "../../components/BookingCtaSection.jsx";

const ToolContentAI = () => {
    return (
        <>
            <div>
                <Hero/>
                <ServicesDivider/>
                <PainPointsSection/>
                <HowItWorks/>
                <ForWhom/>
                <BenefitSection/>
                <WebsitePackages/>
                <DevelopmentPartners/>
                <ProfileSection/>
                <FinalCtaSection/>
                <ServicesSection/>
            </div>
        </>
    );
};

export default ToolContentAI;