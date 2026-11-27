// src/i18n/translate.js
// Bộ tra cứu chuỗi: dot-path + nội suy {{biến}}.
import dictionary from './translations/index.js';

/** Đi theo dot-path ('nav.services.title') trong từ điển. */
const lookup = (key) =>
    key.split('.').reduce((node, segment) => {
        if (node === undefined || node === null) return undefined;
        return node[segment];
    }, dictionary);

/** Thay {{name}} bằng vars.name. */
const interpolate = (template, vars) =>
    template.replace(/\{\{\s*(\w+)\s*\}\}/g, (match, name) =>
        Object.prototype.hasOwnProperty.call(vars, name) ? String(vars[name]) : match
    );

const warned = new Set();

const warnMissing = (key) => {
    if (process.env.NODE_ENV === 'production' || warned.has(key)) return;
    warned.add(key);
    console.warn(`[i18n] Thiếu chuỗi "${key}" trong src/i18n/translations/vi.js.`);
};

/**
 * Lấy chuỗi theo key. Trả về nguyên kiểu dữ liệu gốc (chuỗi, mảng, object) để dùng được
 * cho danh sách; không có key thì trả về chính key.
 */
export const translate = (key, vars) => {
    const value = lookup(key);

    if (value === undefined) {
        warnMissing(key);
        return key;
    }

    if (typeof value === 'string' && vars) return interpolate(value, vars);
    return value;
};

/** Như translate nhưng luôn trả về mảng - dùng cho danh sách trong JSX. */
export const translateList = (key) => {
    const value = translate(key);
    return Array.isArray(value) ? value : [];
};
