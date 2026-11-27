// src/lib/content.js - CHỈ DÙNG TRÊN SERVER (Server Components, generateMetadata, sitemap...)
//
// Đọc nội dung do trang /admin quản lý, đều nằm trong repo:
//   src/content/news/<id>.json + <id>.md   - bài viết (thông tin + nội dung markdown)
//   src/content/projects/<id>.json         - dự án, kèm chữ cho cả 3 ngôn ngữ
//
// Trang tĩnh được render lúc `next build`; mỗi lần đăng/sửa bài qua /admin hoặc API là một
// commit -> Vercel build lại -> trang nhận nội dung mới. Chạy `next dev` thì file được đọc lại
// ở mỗi request nên sửa xong F5 là thấy.
import fs from 'node:fs';
import path from 'node:path';

const contentDir = (name) => path.join(process.cwd(), 'src', 'content', name);

const readJsonFiles = (dir) => {
    if (!fs.existsSync(dir)) return [];
    return fs
        .readdirSync(dir)
        .filter((file) => file.endsWith('.json'))
        .map((file) => ({file, data: JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'))}));
};

const readBody = (dir, file) => {
    const bodyPath = path.join(dir, file.replace(/\.json$/, '.md'));
    return fs.existsSync(bodyPath) ? fs.readFileSync(bodyPath, 'utf8') : '';
};

const sortByDateDesc = (items) =>
    [...items].sort((a, b) => new Date(`${b.date}T00:00:00`) - new Date(`${a.date}T00:00:00`));

/** Bài viết đã xuất bản, mới nhất trước. `withBody` = kèm nội dung markdown trong `context`. */
export const getNewsItems = ({withBody = false} = {}) => {
    const dir = contentDir('news');
    const items = readJsonFiles(dir)
        .filter(({data}) => data.status !== 'draft' && data.slug && data.id !== undefined)
        .map(({file, data}) => (withBody ? {...data, context: readBody(dir, file)} : data));
    return sortByDateDesc(items);
};

/** Một bài viết theo id (kèm nội dung), hoặc null nếu không có / đang là bản nháp. */
export const getNewsItem = (id) => {
    const dir = contentDir('news');
    const entry = readJsonFiles(dir).find(({data}) => String(data.id) === String(id));
    if (!entry || entry.data.status === 'draft') return null;
    return {...entry.data, context: readBody(dir, entry.file)};
};

/** Dự án đã xuất bản, xếp theo `order`. */
export const getProjects = () =>
    readJsonFiles(contentDir('projects'))
        .map(({data}) => data)
        .filter((project) => project.status !== 'draft')
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

/** Tách id ở cuối slug bài viết: "tieu-de-bai-viet-12" -> "12". */
export const newsIdFromSlug = (slug = '') => {
    const match = /-(\d+)$/.exec(slug);
    return match ? match[1] : null;
};
