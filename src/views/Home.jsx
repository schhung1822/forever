'use client';
import React from 'react';
import HeroSection from '../components/home/HeroSection.jsx';
import KeywordMarquee from '../components/home/KeywordMarquee.jsx';
import AboutUsSection from '../components/home/AboutUsSection.jsx';
import FeaturesSection from '../components/home/FeaturesSection.jsx';
import TemplatesShowcase from '../components/home/TemplatesShowcase.jsx';
import ProcessSection from '../components/home/ProcessSection.jsx';
import PricingSection from '../components/home/PricingSection.jsx';
import CommitmentSection from '../components/home/CommitmentSection.jsx';
import FaqSection from '../components/home/FaqSection.jsx';
import ConsultationSection from '../components/ConsultationSection.jsx';

// Trang chủ Forever. Thêm / bớt / đổi thứ tự section ngay tại đây.
//
// Các section của mẫu web gốc vẫn nằm trong src/components/home/ để dùng lại khi cần:
//   TestimonialsSection        - cảm nhận khách hàng (bật lại khi đã có phản hồi thật của cô dâu chú rể)
//   InfiniteLogoSlider,
//   HomeClientsPartnersSection - dải logo / lưới đối tác
//   HomeProjectsSection        - trình chiếu dự án dạng tab
const Home = () => {
    return (
        <div className="home-page">
            <HeroSection />
            <KeywordMarquee />
            <TemplatesShowcase />
            <FeaturesSection />
            <AboutUsSection />
            <ProcessSection />
            <PricingSection />
            <CommitmentSection />
            <FaqSection />
            <ConsultationSection idPrefix="home" />
        </div>
    );
};

export default Home;
