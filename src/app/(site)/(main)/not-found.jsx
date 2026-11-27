import NotFound from '@/views/NotFound.jsx';
import { buildNoindexMetadata } from '@/lib/seo.js';
import { translate } from '@/i18n/translate.js';

export const metadata = buildNoindexMetadata({
    title: translate('notFound.seoTitle'),
    description: translate('notFound.seoDescription')
});

export default function NotFoundPage() {
    return <NotFound />;
}
