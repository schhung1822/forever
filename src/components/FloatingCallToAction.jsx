'use client';
// src/components/FloatingCallToAction.jsx - cụm nút liên hệ nổi ở góc phải dưới (Messenger, Zalo, gọi điện).
// Kênh nào chưa khai báo trong src/data/site.js thì không hiện.
import React, { useEffect, useState } from 'react';
import { Phone } from 'lucide-react';
import { useI18n } from '../i18n';
import { CONTACT, phoneHref } from '../data/site';
import { MessengerIcon, ZaloIcon } from './wedding/ui.jsx';

const FloatingCallToAction = () => {
    const { t } = useI18n();
    const [visible, setVisible] = useState(false);

    // Chỉ hiện sau khi khách cuộn qua màn hình đầu để không che nội dung hero
    useEffect(() => {
        const handleScroll = () => setVisible(window.scrollY > 320);
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const channels = [
        CONTACT.phone && { key: 'phone', href: phoneHref(), label: t('common.callNow'), icon: <Phone className="h-5 w-5" />, external: false },
        CONTACT.zalo && { key: 'zalo', href: CONTACT.zalo, label: t('common.chatZalo'), icon: <ZaloIcon className="h-6 w-6" />, external: true },
        CONTACT.messenger && { key: 'messenger', href: CONTACT.messenger, label: t('common.chatMessenger'), icon: <MessengerIcon className="h-6 w-6" />, external: true }
    ].filter(Boolean);

    if (!channels.length) return null;

    return (
        <div
            className={`fixed bottom-5 right-4 z-40 flex flex-col items-end gap-3 transition-all duration-500 sm:bottom-7 sm:right-6 ${
                visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
            }`}
        >
            {channels.map((channel, index) => {
                const primary = index === channels.length - 1;
                return (
                    <a
                        key={channel.key}
                        href={channel.href}
                        {...(channel.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                        aria-label={channel.label}
                        title={channel.label}
                        className={`group flex items-center gap-2 rounded-full shadow-soft transition hover:-translate-y-0.5 ${
                            primary
                                ? 'bg-brand-600 py-3 pl-4 pr-5 text-white hover:bg-brand-700'
                                : 'h-12 w-12 justify-center border border-brand-100 bg-white text-brand-600 hover:bg-brand-50'
                        }`}
                    >
                        {channel.icon}
                        {primary && <span className="hidden text-[14px] font-semibold sm:inline">{channel.label}</span>}
                    </a>
                );
            })}
        </div>
    );
};

export default FloatingCallToAction;
