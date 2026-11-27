'use client';
// src/components/ConsultationPopup.jsx - popup "Đặt thiệp" (được Header render một lần cho cả site).
import React, { useEffect, useRef } from 'react';
import { X, Check } from 'lucide-react';
import { useI18n } from '../i18n';
import { BRAND, CONTACT } from '../data/site';
import OrderForm from './wedding/OrderForm.jsx';
import { MessengerIcon, ZaloIcon } from './wedding/ui.jsx';

export const ConsultationPopup = ({ isOpen, onClose, initial }) => {
    const { t, tm } = useI18n();
    const closeTimer = useRef(null);

    // Phím Esc để đóng + khoá cuộn trang nền khi popup đang mở
    useEffect(() => {
        if (!isOpen) return undefined;
        const handleEscape = (event) => {
            if (event.key === 'Escape') onClose();
        };
        document.addEventListener('keydown', handleEscape);
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', handleEscape);
            document.body.style.overflow = 'unset';
        };
    }, [isOpen, onClose]);

    useEffect(() => () => clearTimeout(closeTimer.current), []);

    if (!isOpen) return null;

    // Gửi xong: để khách kịp đọc lời cảm ơn rồi mới tự đóng
    const handleSuccess = () => {
        closeTimer.current = setTimeout(onClose, 2600);
    };

    return (
        <div
            className="fixed inset-0 z-[9999] flex items-end justify-center bg-ink/55 p-0 backdrop-blur-sm animate-overlay-in sm:items-center sm:p-4"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) onClose();
            }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="order-popup-title"
        >
            <div className="relative grid max-h-[94vh] w-full max-w-4xl overflow-hidden rounded-t-[1.75rem] bg-white shadow-2xl animate-panel-in sm:rounded-[1.75rem] lg:grid-cols-[0.82fr_1.18fr]">
                <button
                    type="button"
                    onClick={onClose}
                    aria-label={t('nav.closeMenu')}
                    className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-ink shadow-card transition hover:bg-brand-50"
                >
                    <X className="h-5 w-5" />
                </button>

                {/* Cột trái: lời chào + quyền lợi (ẩn trên điện thoại cho gọn) */}
                <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-b from-brand-500 via-brand-600 to-brand-700 p-8 text-white lg:flex">
                    <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10" />
                    <div className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-white/10" />
                    <div className="relative">
                        <img src={BRAND.logoWhite} alt={BRAND.fullName} className="h-9 w-auto" />
                        <p className="mt-8 font-script text-[34px] leading-tight">{BRAND.tagline}</p>
                        <ul className="mt-8 space-y-3">
                            {tm('popup.perks').map((perk) => (
                                <li key={perk} className="flex items-center gap-3 text-[15px] font-medium">
                                    <span className="flex h-6 w-6 flex-none items-center justify-center rounded-full bg-white text-brand-600">
                                        <Check className="h-3.5 w-3.5" strokeWidth={3} />
                                    </span>
                                    {perk}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="relative mt-8">
                        <p className="text-[13px] text-white/90">{t('popup.orMessage')}</p>
                        <div className="mt-3 flex flex-wrap gap-2">
                            <a href={CONTACT.messenger} target="_blank" rel="noreferrer"
                                className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[13px] font-semibold text-brand-700 transition hover:bg-brand-50">
                                <MessengerIcon className="h-4 w-4" />{t('common.chatMessenger')}
                            </a>
                            {CONTACT.zalo && (
                                <a href={CONTACT.zalo} target="_blank" rel="noreferrer"
                                    className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[13px] font-semibold text-brand-700 transition hover:bg-brand-50">
                                    <ZaloIcon className="h-4 w-4" />{t('common.chatZalo')}
                                </a>
                            )}
                        </div>
                    </div>
                </div>

                {/* Cột phải: form */}
                <div className="max-h-[94vh] overflow-y-auto p-6 sm:p-8">
                    <h2 id="order-popup-title" className="pr-10 font-display text-[24px] font-bold leading-tight text-ink sm:text-[28px]">
                        {t('popup.title')}
                    </h2>
                    <p className="mt-2 text-[14px] text-ink-soft">{t('popup.subtitle')}</p>
                    <OrderForm idPrefix="popup" initial={initial} onSuccess={handleSuccess} className="mt-6" />
                    <a href={CONTACT.messenger} target="_blank" rel="noreferrer"
                        className="mt-4 flex items-center justify-center gap-2 text-[13px] font-semibold text-brand-600 hover:text-brand-700 lg:hidden">
                        <MessengerIcon className="h-4 w-4" />{t('common.chatMessenger')}
                    </a>
                </div>
            </div>
        </div>
    );
};
