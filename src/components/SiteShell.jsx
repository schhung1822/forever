'use client';
// src/components/SiteShell.jsx - khung chung của mọi trang public: Header + nội dung + Footer + hiệu ứng chuyển trang.
//
// `standalone`: landing page tự mang header/footer riêng (vd /dat-lich) nên ẩn header/footer chung.
import React from 'react';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import PageTransition from './PageTransition.jsx';
import { usePageTransition } from '../hooks/usePageTransition.js';
import ClickSpark from './reactbits/ClickSpark.jsx'; // React Bits

const SiteShell = ({ standalone = false, children }) => {
    const { isTransitioning, handleTransitionComplete } = usePageTransition();

    return (
        // Bấm / chạm ở đâu thì toé vài tia sáng hồng ở đó
        <ClickSpark
            sparkColor={['#FB4684', '#FCA8BD', '#D72863']}
            sparkSize={11}
            sparkRadius={26}
            sparkCount={8}
            duration={520}
            shape="star"
            className="!h-auto min-h-full"
        >
        <div className="App min-h-screen flex flex-col">
            {!standalone && <Header />}

            <main className={!standalone ? 'page-content flex-1 pt-[70px] lg:pt-[85px]' : 'flex-1'}>
                {children}
            </main>

            {!standalone && <Footer />}

            <PageTransition
                isTransitioning={isTransitioning}
                onTransitionComplete={handleTransitionComplete}
                logoSrc="/assets/images/brand/icon-192.png"
            />
        </div>
        </ClickSpark>
    );
};

export default SiteShell;
