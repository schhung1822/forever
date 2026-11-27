'use client';
import { useState, useEffect, useCallback, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';

/** "/bang-gia#faq" -> ["/bang-gia", "faq"]; "/#tinh-nang" -> ["/", "tinh-nang"]. */
const splitHref = (href) => {
    const index = href.indexOf('#');
    if (index === -1) return [href, ''];
    return [href.slice(0, index) || '/', href.slice(index + 1)];
};

export const usePageTransition = () => {
    const pathname = usePathname();
    const router = useRouter();
    const [isTransitioning, setIsTransitioning] = useState(false);
    const [currentPath, setCurrentPath] = useState(pathname);
    // Đọc trạng thái mới nhất trong listener mà không phải gỡ/gắn lại nó sau mỗi lần đổi
    const transitioningRef = useRef(false);
    // Neo (#id) cần cuộn tới sau khi chuyển trang xong, vd link "/#tinh-nang" bấm từ trang khác
    const pendingHashRef = useRef('');

    // Điều hướng kèm hiệu ứng chuyển trang
    const navigateWithTransition = useCallback((path) => {
        const [targetPath, hash] = splitHref(path);
        if (targetPath === currentPath || transitioningRef.current) return;

        pendingHashRef.current = hash;
        transitioningRef.current = true;
        setIsTransitioning(true);

        // Điều hướng sau khi hiệu ứng bắt đầu
        setTimeout(() => {
            router.push(path);
        }, 150);
    }, [currentPath, router]);

    // Kết thúc hiệu ứng
    const handleTransitionComplete = useCallback(() => {
        transitioningRef.current = false;
        setIsTransitioning(false);

        // Cuộn tới neo nếu có, không thì lên đầu trang
        setTimeout(() => {
            const target = pendingHashRef.current && document.getElementById(pendingHashRef.current);
            if (target) {
                target.scrollIntoView({ behavior: 'instant', block: 'start' });
            } else {
                window.scrollTo({ top: 0, behavior: 'instant' });
            }
            // Giữ neo thêm một nhịp để effect "cuộn lên đầu" bên dưới không ghi đè
            setTimeout(() => {
                pendingHashRef.current = '';
            }, 300);
        }, 50);
    }, []);

    // Theo dõi đổi route
    useEffect(() => {
        if (pathname !== currentPath && !isTransitioning) {
            setCurrentPath(pathname);
        }
    }, [pathname, currentPath, isTransitioning]);

    // Chặn click vào link nội bộ để chèn hiệu ứng chuyển trang
    useEffect(() => {
        const handleLinkClick = (e) => {
            // Để trình duyệt tự xử lý: mở tab mới, tải file, phím bổ trợ, chuột không phải nút trái
            if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

            const link = e.target.closest('a[href]');
            if (!link || link.target === '_blank' || link.hasAttribute('download')) return;

            const href = link.getAttribute('href');
            if (!href || !href.startsWith('/') || href.startsWith('//')) return;

            // Cùng trang (kể cả link neo "/#tinh-nang" khi đang ở trang chủ): để next/link tự cuộn
            const [targetPath] = splitHref(href);
            if (targetPath === currentPath) return;

            e.preventDefault();
            e.stopPropagation();
            navigateWithTransition(href);
        };

        // Dùng capture phase để chạy trước handler của next/link
        document.addEventListener('click', handleLinkClick, true);

        return () => {
            document.removeEventListener('click', handleLinkClick, true);
        };
    }, [currentPath, navigateWithTransition]);

    // Tự cuộn lên đầu khi đổi route (dự phòng)
    useEffect(() => {
        if (!isTransitioning) {
            const timer = setTimeout(() => {
                if (pendingHashRef.current || window.location.hash) return;
                window.scrollTo({ top: 0, behavior: 'instant' });
            }, 100);

            return () => clearTimeout(timer);
        }
    }, [pathname, isTransitioning]);

    return {
        isTransitioning,
        currentPath,
        navigateWithTransition,
        handleTransitionComplete
    };
};
