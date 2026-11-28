'use client';
// src/views/Contact.jsx - Trang liên hệ (/contact).
// Kênh liên hệ lấy từ src/data/site.js; kênh nào để trống thì không hiện.
import React from 'react';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { useI18n } from '../i18n';
import { CONTACT, phoneHref } from '../data/site';
import OrderForm from '../components/wedding/OrderForm.jsx';
import FaqSection from '../components/home/FaqSection.jsx';
import { DiagonalBands, FacebookIcon, InstagramIcon, MessengerIcon, Reveal, SectionHeading, ThreadsIcon, TikTokIcon, ZaloIcon } from '../components/wedding/ui.jsx';

export default function Contact() {
    const { t } = useI18n();
    // Email dài: trên màn hình hẹp cho xuống dòng ngay trước "@" thay vì ngắt giữa chữ
    const [emailUser, emailDomain] = CONTACT.email.split('@');

    const channels = [
        CONTACT.messenger && {
            key: 'messenger', href: CONTACT.messenger, title: t('common.chatMessenger'),
            description: t('contact.messengerDescription'), icon: <MessengerIcon className="h-6 w-6" />, external: true
        },
        CONTACT.zalo && {
            key: 'zalo', href: CONTACT.zalo, title: t('common.chatZalo'),
            description: t('contact.zaloDescription'), icon: <ZaloIcon className="h-6 w-6" />, external: true
        },
        CONTACT.facebook && {
            key: 'facebook', href: CONTACT.facebook, title: t('common.facebook'),
            description: t('contact.facebookDescription'), icon: <FacebookIcon className="h-6 w-6" />, external: true
        },
        CONTACT.tiktok && {
            key: 'tiktok', href: CONTACT.tiktok, title: t('common.tiktok'),
            description: t('contact.tiktokDescription'), icon: <TikTokIcon className="h-5 w-5" />, external: true
        },
        CONTACT.instagram && {
            key: 'instagram', href: CONTACT.instagram, title: t('common.instagram'),
            description: t('contact.instagramDescription'), icon: <InstagramIcon className="h-[22px] w-[22px]" />, external: true
        },
        CONTACT.threads && {
            key: 'threads', href: CONTACT.threads, title: t('common.threads'),
            description: t('contact.threadsDescription'), icon: <ThreadsIcon className="h-5 w-5" />, external: true
        },
        CONTACT.phone && {
            key: 'phone', href: phoneHref(), title: CONTACT.phone,
            description: t('contact.phoneDescription'), icon: <Phone className="h-5 w-5" />
        },
        CONTACT.email && {
            key: 'email', href: `mailto:${CONTACT.email}`, title: <>{emailUser}<wbr />@{emailDomain}</>,
            description: t('contact.emailDescription'), icon: <Mail className="h-5 w-5" />
        },
        CONTACT.address && {
            key: 'address', title: CONTACT.address,
            description: t('contact.addressDescription'), icon: <MapPin className="h-5 w-5" />
        }
    ].filter(Boolean);

    return (
        <>
            <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 to-white">
                <DiagonalBands className="opacity-60" />
                <div className="relative mx-auto max-w-[1280px] px-5 pb-[60px] pt-12 sm:px-6 lg:px-8 lg:pb-[100px] lg:pt-20">
                    <SectionHeading
                        as="h1"
                        badge={t('contact.badge')}
                        title={t('contact.title')}
                        description={t('contact.description')}
                    />

                    <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
                        {/* Kênh liên hệ */}
                        <div>
                            <h2 className="font-display text-[20px] font-bold text-ink">{t('contact.channelsTitle')}</h2>
                            <ul className="mt-4 space-y-3">
                                {channels.map((channel, index) => {
                                    const body = (
                                        <>
                                            <span className="flex h-12 w-12 flex-none items-center justify-center rounded-2xl bg-brand-100 text-brand-600 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-white">
                                                {channel.icon}
                                            </span>
                                            <span className="min-w-0 flex-1">
                                                <span className="block font-display text-[16px] font-bold leading-snug text-ink [overflow-wrap:anywhere]">{channel.title}</span>
                                                <span className="mt-0.5 block text-[13.5px] leading-snug text-ink-soft">{channel.description}</span>
                                            </span>
                                            {channel.href && <ArrowUpRight className="h-4 w-4 flex-none text-ink-muted transition-transform duration-300 group-hover:rotate-12 group-hover:text-brand-600" />}
                                        </>
                                    );
                                    const classes = 'group flex items-center gap-4 rounded-2xl border border-brand-100 bg-white p-4 transition-all duration-300';
                                    return (
                                        <Reveal as="li" key={channel.key} delay={index * 70}>
                                            {channel.href ? (
                                                <a
                                                    href={channel.href}
                                                    {...(channel.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                                                    className={`${classes} hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-card`}
                                                >
                                                    {body}
                                                </a>
                                            ) : (
                                                <div className={classes}>{body}</div>
                                            )}
                                        </Reveal>
                                    );
                                })}
                            </ul>
                        </div>

                        {/* Form */}
                        <Reveal delay={120} className="rounded-[1.75rem] border border-brand-100 bg-white p-6 shadow-soft sm:p-8">
                            <h2 className="font-display text-[22px] font-bold text-ink">{t('popup.title')}</h2>
                            <p className="mt-1 text-[14px] text-ink-soft">{t('popup.subtitle')}</p>
                            <OrderForm idPrefix="contact" className="mt-6" />
                        </Reveal>
                    </div>
                </div>
            </section>

            <FaqSection />
        </>
    );
}
