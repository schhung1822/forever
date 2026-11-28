'use client';
import React from 'react';
import { ChevronRight, Mail, MapPin, Phone } from 'lucide-react';
import { Link, useI18n } from '../i18n';
import { BRAND, CONTACT, phoneHref } from '../data/site';
import { FacebookIcon, InstagramIcon, MessengerIcon, ThreadsIcon, TikTokIcon, ZaloIcon } from './wedding/ui.jsx';

const EXPLORE_LINKS = [
    { key: 'templates', to: '/mau-thiep' },
    { key: 'pricing', to: '/bang-gia' },
    { key: 'features', to: '/#tinh-nang' },
    { key: 'process', to: '/#quy-trinh' },
    { key: 'faq', to: '/#hoi-dap' }
];

const SUPPORT_LINKS = [
    { key: 'about', to: '/about' },
    { key: 'news', to: '/news' },
    { key: 'contact', to: '/contact' },
    { key: 'privacy', to: '/chinh-sach-bao-mat' }
];

const FooterLink = ({ to, children }) => (
    <li>
        <Link to={to} className="group inline-flex items-center text-[14px] text-white/75 transition-colors hover:text-white">
            <ChevronRight className="mr-1.5 h-4 w-4 text-brand-300 transition-transform group-hover:translate-x-0.5" />
            {children}
        </Link>
    </li>
);

const Footer = () => {
    const { t } = useI18n();

    const socials = [
        { key: 'facebook', href: CONTACT.facebook, label: t('common.facebook'), icon: <FacebookIcon /> },
        { key: 'tiktok', href: CONTACT.tiktok, label: t('common.tiktok'), icon: <TikTokIcon className="h-[18px] w-[18px]" /> },
        { key: 'instagram', href: CONTACT.instagram, label: t('common.instagram'), icon: <InstagramIcon /> },
        { key: 'threads', href: CONTACT.threads, label: t('common.threads'), icon: <ThreadsIcon className="h-[18px] w-[18px]" /> },
        { key: 'messenger', href: CONTACT.messenger, label: t('common.chatMessenger'), icon: <MessengerIcon /> },
        { key: 'zalo', href: CONTACT.zalo, label: t('common.chatZalo'), icon: <ZaloIcon /> }
    ].filter((item) => item.href);

    return (
        <footer className="relative overflow-hidden bg-ink text-white">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-500/20 blur-3xl" aria-hidden="true" />
            <div className="pointer-events-none absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-brand-400/10 blur-3xl" aria-hidden="true" />

            <div className="relative mx-auto max-w-[1440px] px-6 py-[60px] lg:px-8 lg:py-[90px]">
                <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:gap-14">
                    {/* Thương hiệu */}
                    <div>
                        <Link to="/" aria-label={BRAND.fullName} className="inline-block">
                            <img src={BRAND.logoWhite} alt={BRAND.fullName} width={715} height={168} loading="lazy" className="h-10 w-auto" />
                        </Link>
                        <p className="mt-2 font-script text-[22px] text-brand-200">{BRAND.tagline}</p>
                        <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-white/75">{t('footer.description')}</p>
                    </div>

                    {/* Khám phá */}
                    <div>
                        <h3 className="mb-4 font-display text-[16px] font-bold text-white">{t('footer.exploreTitle')}</h3>
                        <ul className="space-y-3">
                            {EXPLORE_LINKS.map((link) => (
                                <FooterLink key={link.key} to={link.to}>{t(`footer.explore.${link.key}`)}</FooterLink>
                            ))}
                        </ul>
                    </div>

                    {/* Về Forever */}
                    <div>
                        <h3 className="mb-4 font-display text-[16px] font-bold text-white">{t('footer.supportTitle')}</h3>
                        <ul className="space-y-3">
                            {SUPPORT_LINKS.map((link) => (
                                <FooterLink key={link.key} to={link.to}>{t(`footer.support.${link.key}`)}</FooterLink>
                            ))}
                        </ul>
                    </div>

                    {/* Kết nối */}
                    <div>
                        <h3 className="mb-4 font-display text-[16px] font-bold text-white">{t('footer.contactTitle')}</h3>
                        <p className="text-[14px] leading-relaxed text-white/75">{t('footer.contactDescription')}</p>

                        <ul className="mt-4 space-y-2.5 text-[14px] text-white/85">
                            {CONTACT.phone && (
                                <li>
                                    <a href={phoneHref()} className="inline-flex items-center gap-2 hover:text-white">
                                        <Phone className="h-4 w-4 text-brand-300" />{CONTACT.phone}
                                    </a>
                                </li>
                            )}
                            {CONTACT.email && (
                                <li>
                                    <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-2 [overflow-wrap:anywhere] hover:text-white">
                                        <Mail className="h-4 w-4 flex-none text-brand-300" />{CONTACT.email}
                                    </a>
                                </li>
                            )}
                            {CONTACT.address && (
                                <li className="flex items-center gap-2">
                                    <MapPin className="h-4 w-4 flex-none text-brand-300" />{CONTACT.address}
                                </li>
                            )}
                        </ul>

                        <div className="mt-5 flex flex-wrap gap-3">
                            {socials.map((social) => (
                                <a
                                    key={social.key}
                                    href={social.href}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label={social.label}
                                    title={social.label}
                                    className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-brand-500"
                                >
                                    {social.icon}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="mt-12 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-8 text-[13px] text-white/60 sm:flex-row">
                    <p suppressHydrationWarning>{t('footer.copyright', { year: new Date().getFullYear() })}</p>
                    <p>{t('footer.rights')}</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
