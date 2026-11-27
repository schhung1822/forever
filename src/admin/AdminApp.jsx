'use client';
// src/admin/AdminApp.jsx
//
// Khung của trang quản trị /admin (đăng tin tức và dự án mà không cần sửa code): giữ phiên đăng nhập,
// danh sách đã tải, màn hình đăng nhập và thanh điều hướng. Từng trang con (tin tức, dự án, hướng dẫn)
// là route riêng dưới src/app/(admin)/admin/ và được render vào `children`.
import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {Loader2} from 'lucide-react';
import {adminApi} from './api.js';
import {AdminContext} from './context.js';
import AdminLayout from './pages/AdminLayout.jsx';
import LoginPage from './pages/LoginPage.jsx';
import './admin.css';

// Chặn công cụ tìm kiếm index: metadata noindex ở src/app/(admin)/admin/layout.jsx, robots.txt cũng Disallow /admin/
const AdminApp = ({children}) => {
    const [session, setSession] = useState(null);
    const [sessionError, setSessionError] = useState('');
    const [lists, setLists] = useState({news: null, projects: null});
    const [listErrors, setListErrors] = useState({});

    const refreshSession = useCallback(async () => {
        try {
            setSession(await adminApi.session());
            setSessionError('');
        } catch (error) {
            setSessionError(error.message);
        }
    }, []);

    useEffect(() => {
        refreshSession();
        const onUnauthorized = () => setSession((current) => (current ? {...current, authenticated: false} : current));
        window.addEventListener('nextgency-admin:unauthorized', onUnauthorized);
        return () => window.removeEventListener('nextgency-admin:unauthorized', onUnauthorized);
    }, [refreshSession]);

    // Danh sách đã tải (hoặc đang tải) - giữ trong ref để loadList không phải đổi theo state
    const loadedRef = useRef(new Set());

    const loadList = useCallback(async (type, {force = false} = {}) => {
        if (loadedRef.current.has(type) && !force) return;
        loadedRef.current.add(type);

        try {
            const items = await adminApi.list(type);
            setLists((current) => ({...current, [type]: items}));
            setListErrors((current) => ({...current, [type]: ''}));
        } catch (error) {
            loadedRef.current.delete(type);
            setListErrors((current) => ({...current, [type]: error.message}));
        }
    }, []);

    // Cập nhật danh sách tại chỗ sau khi lưu/xoá, không cần tải lại
    const upsertItem = useCallback((type, item) => {
        setLists((current) => {
            if (!current[type]) return current;
            const exists = current[type].some((entry) => entry.id === item.id);
            return {
                ...current,
                [type]: exists ? current[type].map((entry) => (entry.id === item.id ? item : entry)) : [item, ...current[type]]
            };
        });
    }, []);

    const removeItem = useCallback((type, id) => {
        setLists((current) =>
            current[type] ? {...current, [type]: current[type].filter((entry) => entry.id !== id)} : current
        );
    }, []);

    const logout = useCallback(async () => {
        await adminApi.logout().catch(() => {});
        loadedRef.current.clear();
        setLists({news: null, projects: null});
        setSession((current) => ({...current, authenticated: false}));
    }, []);

    const contextValue = useMemo(
        () => ({session, lists, listErrors, loadList, upsertItem, removeItem, logout}),
        [session, lists, listErrors, loadList, upsertItem, removeItem, logout]
    );

    if (!session) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-slate-50 text-slate-500">
                {sessionError ? (
                    <div className="text-center">
                        <p className="text-rose-600">{sessionError}</p>
                        <button type="button" onClick={refreshSession} className="mt-3 text-sm font-semibold text-indigo-600">
                            Thử lại
                        </button>
                    </div>
                ) : (
                    <Loader2 className="h-6 w-6 animate-spin" />
                )}
            </div>
        );
    }

    if (!session.authenticated) {
        return <LoginPage configured={session.configured} onLoggedIn={refreshSession} />;
    }

    return (
        <AdminContext.Provider value={contextValue}>
            <AdminLayout>{children}</AdminLayout>
        </AdminContext.Provider>
    );
};

export default AdminApp;
