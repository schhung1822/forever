'use client';
// src/admin/nav.jsx - Link / NavLink cho trang /admin trên nền next/link.
// Giữ prop `to` và className dạng hàm ({isActive}) để các trang admin viết như với react-router.
import NextLink from 'next/link';
import {usePathname} from 'next/navigation';

export const Link = ({to, href, ...props}) => <NextLink href={to ?? href} {...props} />;

export const NavLink = ({to, href, className, children, ...props}) => {
    const pathname = usePathname() || '';
    const target = to ?? href;
    const isActive = pathname === target || pathname.startsWith(`${target}/`);
    const state = {isActive};

    return (
        <NextLink
            href={target}
            className={typeof className === 'function' ? className(state) : className}
            aria-current={isActive ? 'page' : undefined}
            {...props}
        >
            {typeof children === 'function' ? children(state) : children}
        </NextLink>
    );
};
