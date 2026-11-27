'use client';
// src/i18n/Link.jsx
import React, {forwardRef} from 'react';
import NextLink from 'next/link';

// Bọc next/link nhưng nhận `to` (hoặc `href`) cho gọn.
export const Link = forwardRef(({to, href, ...props}, ref) => (
    <NextLink ref={ref} href={to ?? href} {...props} />
));
Link.displayName = 'Link';
