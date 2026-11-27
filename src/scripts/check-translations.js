// src/scripts/check-translations.js
//
// Chạy: npm run check-i18n
//
// Tìm key chữ được gọi trong code (t('a.b.c'), tm('a.b')) nhưng KHÔNG có trong
// src/i18n/translations/vi.js. Loại lỗi này không làm gãy build - trang chỉ in ra đúng
// cái tên key. Thoát với mã 1 nếu có key thiếu, để cắm được vào CI.

import fs from 'node:fs';
import path from 'node:path';
import dictionary from '../i18n/translations/index.js';

/**
 * Duỗi phẳng object từ điển thành danh sách dot-path (đi vào cả trong mảng: key[0], key[1]...).
 */
const flatten = (node, prefix = '') => {
    if (Array.isArray(node)) {
        return node.flatMap((value, index) => flatten(value, `${prefix}[${index}]`));
    }
    if (node === null || typeof node !== 'object') return [prefix];
    return Object.entries(node).flatMap(([key, value]) => flatten(value, prefix ? `${prefix}.${key}` : key));
};

const baseKeys = flatten(dictionary);
const baseKeySet = new Set(baseKeys);

console.log(`Từ điển tiếng Việt: ${baseKeys.length} key.\n`);

// Bỏ qua chính thư mục i18n và scripts (ví dụ trong comment sẽ bị bắt nhầm)
const SKIP_DIRS = new Set(['i18n', 'scripts']);

const walkSource = (dir) =>
    fs.readdirSync(dir, {withFileTypes: true}).flatMap((entry) => {
        const child = path.join(dir, entry.name);
        if (entry.isDirectory()) return SKIP_DIRS.has(entry.name) ? [] : walkSource(child);
        return /\.jsx?$/.test(entry.name) ? [child] : [];
    });

// Chỉ soi key tĩnh: t('a.b.c') / tm("a.b"). Key dựng động bằng template literal thì bỏ qua.
const KEY_CALL = /\b(?:t|tm)\(\s*(['"])([a-zA-Z0-9_.[\]]+)\1/g;

const unknownKeys = new Map();
for (const file of walkSource('src')) {
    const source = fs.readFileSync(file, 'utf8');
    for (const match of source.matchAll(KEY_CALL)) {
        const key = match[2];
        if (baseKeySet.has(key)) continue;
        // Key trỏ tới cả một nhánh (mảng/object) cũng hợp lệ
        if (baseKeys.some((candidate) => candidate.startsWith(`${key}.`) || candidate.startsWith(`${key}[`))) continue;
        if (!unknownKeys.has(key)) unknownKeys.set(key, new Set());
        unknownKeys.get(key).add(file);
    }
}

if (unknownKeys.size) {
    console.log(`Key được gọi trong code nhưng không có trong từ điển (${unknownKeys.size}):`);
    for (const [key, files] of unknownKeys) {
        console.log(`    - ${key}  →  ${[...files].join(', ')}`);
    }
    console.error('\n❌ Còn key gọi trong code mà từ điển không có.');
    process.exit(1);
}

console.log('✅ Mọi key dùng trong code đều có trong từ điển.');
