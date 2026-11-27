import fs from 'node:fs';
import path from 'node:path';
import { redirect } from 'next/navigation';
import DocsAdmin from '@/admin/pages/DocsAdmin.jsx';

// Tài liệu đọc từ docs/*.md (một nguồn duy nhất, đọc được cả trên GitHub) lúc build
const FILES = { 'huong-dan': 'huong-dan-admin.md', api: 'news-api.md' };

export const generateStaticParams = () => Object.keys(FILES).map((doc) => ({ doc }));

export default async function Page({ params }) {
    const { doc } = await params;
    if (!FILES[doc]) redirect('/admin/docs/huong-dan');

    const guides = Object.fromEntries(
        Object.entries(FILES).map(([key, file]) => [key, fs.readFileSync(path.join(process.cwd(), 'docs', file), 'utf8')])
    );

    return <DocsAdmin guides={guides} />;
}
