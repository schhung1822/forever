'use client';
import React from 'react';
import ServicesDivider from "../../components/googleads/ServicesDivider.jsx";
import PainPointsSection from "../../components/googleads/PainPointsSection.jsx";
import WhyChooseUs from "../../components/googleads/WhyChooseUs.jsx";
import ClientsPartnersSection from "../../components/googleads/ClientsPartnersSection.jsx";
import CommitmentSection from "../../components/googleads/CommitmentSection.jsx";
import WebsitePackages from "../../components/googleads/WebsitePackages.jsx";
import ServicesSection from "../../components/ServicesSection.jsx";
import Hero from "../../components/googleads/Hero.jsx";
import AdvertisingFormsSection from "../../components/googleads/AdvertisingFormsSection.jsx";
import OffersSection from "../../components/googleads/OffersSection.jsx";
import ConsultationSection from "../../components/ConsultationSection.jsx";
import GoogleAdsProcess from "../../components/googleads/GoogleAdsProcess.jsx";
import BookingCtaSection from "../../components/BookingCtaSection.jsx";

const GoogleAds = () => {
    return (
        <>
            <div>
                <Hero/>
                <ServicesDivider/>
                <PainPointsSection/>
                <WhyChooseUs/>
                <WebsitePackages/>
                <AdvertisingFormsSection/>
                <OffersSection/>
                <GoogleAdsProcess/>
                <ClientsPartnersSection/>
                <CommitmentSection/>
                <BookingCtaSection/>
                <ServicesSection/>
            </div>
        </>
    );
};

export default GoogleAds;