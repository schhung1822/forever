'use client';
import React, { useState, useEffect, useCallback } from 'react';
import { Menu, X } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { ConsultationPopup } from './ConsultationPopup.jsx';
import FloatingCallToAction from './FloatingCallToAction.jsx';
import { Link, useI18n } from '../i18n';
import { BRAND, CONTACT } from '../data/site';
import { ORDER_POPUP_EVENT } from '../utils/orderPopup';
import { Pill, MessengerIcon } from './wedding/ui.jsx';
import Magnet from './reactbits/Magnet.jsx'; // React Bits

// Menu chính. `match` là tiền tố đường dẫn để tô sáng mục đang xem (link neo thì không tô).
const NAV_ITEMS = [
    { key: 'templates', path: '/mau-thiep', match: '/mau-thiep' },
    { key: 'features', path: '/#tinh-nang' },
    { key: 'pricing', path: '/bang-gia', match: '/bang-gia' },
    { key: 'news', path: '/news', match: '/news' },
    { key: 'about', path: '/about', match: '/about' },
    { key: 'contact', path: '/contact', match: '/contact' }
];

const Header = () => {
    const { t } = useI18n();
    const pathname = usePathname();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isVisible, setIsVisible] = useState(true);
    const [isScrolled, setIsScrolled] = useState(false);
    const [popup, setPopup] = useState({ open: false, initial: null });

    // Ẩn header khi cuộn xuống, hiện lại khi cuộn lên
    useEffect(() => {
        let lastScrollY = window.scrollY;
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            setIsVisible(!(currentScrollY > lastScrollY && currentScrollY > 120));
            setIsScrolled(currentScrollY > 8);
            lastScrollY = currentScrollY;
        };
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Đổi trang thì đóng menu mobile
    useEffect(() => {
        setIsMenuOpen(false);
    }, [pathname]);

    // Khoá cuộn trang nền khi menu mobile đang mở
    useEffect(() => {
        document.body.style.overflow = isMenuOpen ? 'hidden' : 'unset';
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isMenuOpen]);

    // Nơi khác trong trang gọi openOrderPopup({template, plan}) để mở popup này
    useEffect(() => {
        const handleOpen = (event) => setPopup({ open: true, initial: event.detail || null });
        window.addEventListener(ORDER_POPUP_EVENT, handleOpen);
        return () => window.removeEventListener(ORDER_POPUP_EVENT, handleOpen);
    }, []);

    const openPopup = () => {
        setIsMenuOpen(false);
        setPopup({ open: true, initial: null });
    };
    const closePopup = useCallback(() => setPopup((prev) => ({ ...prev, open: false })), []);

    const isActive = (item) => Boolean(item.match) && pathname.startsWith(item.match);

    return (
        <>
            <header
                className={`fixed inset-x-0 top-0 z-50 border-b bg-white/95 backdrop-blur transition-all duration-500 ${
                    isScrolled ? 'border-brand-100 shadow-[0_8px_30px_-18px_rgba(215,40,99,0.45)]' : 'border-transparent'
                } ${isVisible || isMenuOpen ? 'translate-y-0' : '-translate-y-full'}`}
            >
                <div className="mx-auto flex h-[70px] max-w-[1440px] items-center justify-between px-5 sm:px-6 lg:h-[85px] lg:px-8">
                    <Link to="/" className="flex-shrink-0" aria-label={BRAND.fullName}>
                        <img src={BRAND.logo} alt={BRAND.fullName} width={670} height={168} className="h-9 w-auto lg:h-11" />
                    </Link>

                    {/* Menu desktop */}
                    <nav className="hidden items-center gap-1 xl:flex" aria-label="Menu chính">
                        {NAV_ITEMS.map((item) => (
                            <Link
                                key={item.key}
                                to={item.path}
                                className={`rounded-full px-4 py-2.5 text-[15px] font-semibold transition-colors duration-200 ${
                                    isActive(item) ? 'bg-brand-50 text-brand-700' : 'text-ink hover:bg-brand-50 hover:text-brand-700'
                                }`}
                            >
                                {t(`nav.${item.key}`)}
                            </Link>
                        ))}
                    </nav>

                    <div className="hidden items-center gap-3 xl:flex">
                        <a
                            href={CONTACT.messenger}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={t('common.chatMessenger')}
                            className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-200 text-brand-600 transition hover:border-brand-400 hover:bg-brand-50"
                        >
                            <MessengerIcon />
                        </a>
                        <Magnet padding={34} magnetStrength={4}>
                            <Pill onClick={openPopup}>{t('nav.cta')}</Pill>
                        </Magnet>
                    </div>

                    {/* Nút menu mobile */}
                    <button
                        type="button"
                        onClick={() => setIsMenuOpen((open) => !open)}
                        aria-label={isMenuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
                        aria-expanded={isMenuOpen}
                        className="flex h-11 w-11 items-center justify-center rounded-full text-ink transition hover:bg-brand-50 xl:hidden"
                    >
                        {isMenuOpen ? <X className="h-7 w-7" strokeWidth={1.8} /> : <Menu className="h-7 w-7" strokeWidth={1.8} />}
                    </button>
                </div>

                {/* Menu mobile: thả xuống ngay dưới header */}
                {isMenuOpen && (
                    <div className="absolute inset-x-0 top-full h-[calc(100dvh-70px)] overflow-y-auto border-t border-brand-100 bg-white px-5 pb-10 pt-4 animate-rise-in lg:h-[calc(100dvh-85px)] xl:hidden">
                        <nav className="flex flex-col" aria-label="Menu chính">
                            {NAV_ITEMS.map((item) => (
                                <Link
                                    key={item.key}
                                    to={item.path}
                                    onClick={() => setIsMenuOpen(false)}
                                    className={`border-b border-brand-50 py-4 font-display text-[20px] font-bold ${
                                        isActive(item) ? 'text-brand-600' : 'text-ink'
                                    }`}
                                >
                                    {t(`nav.${item.key}`)}
                                </Link>
                            ))}
                        </nav>
                        <div className="mt-8 flex flex-col gap-3">
                            <Pill onClick={openPopup} className="w-full">{t('nav.cta')}</Pill>
                            <Pill href={CONTACT.messenger} variant="light" icon={MessengerIcon} className="w-full">
                                {t('common.chatMessenger')}
                            </Pill>
                        </div>
                    </div>
                )}
            </header>

            <FloatingCallToAction />
            <ConsultationPopup isOpen={popup.open} initial={popup.initial} onClose={closePopup} />
        </>
    );
};

export default Header;
