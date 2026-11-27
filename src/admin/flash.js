// src/admin/flash.js - thông báo "Đã lưu" hiện ở trang kế tiếp sau khi điều hướng.
// (react-router cho truyền `state` khi điều hướng; Next.js thì không, nên dùng sessionStorage.)
//
// Đọc (peekFlash) và xoá (clearFlash) tách riêng: React StrictMode chạy hàm khởi tạo state
// hai lần, nếu vừa đọc vừa xoá thì lần chạy được giữ lại có thể là lần đã bị xoá mất.
const KEY = 'nextgency-admin:flash';

export const setFlash = (message) => {
    try {
        window.sessionStorage.setItem(KEY, message);
    } catch {
        // trình duyệt chặn storage - chỉ mất dòng thông báo, không ảnh hưởng dữ liệu đã lưu
    }
};

/** Thông báo đang chờ ('' nếu không có). */
export const peekFlash = () => {
    try {
        return window.sessionStorage.getItem(KEY) || '';
    } catch {
        return '';
    }
};

export const clearFlash = () => {
    try {
        window.sessionStorage.removeItem(KEY);
    } catch {
        // bỏ qua
    }
};
