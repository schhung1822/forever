// /api/news/{id} - GET / PATCH / PUT / DELETE một bài (xem docs/news-api.md)
import { handleNewsApiRequest } from '../../../../../server/admin/newsApi.js';
import { toNextRouteHandler } from '../../../../../server/next.js';

export const dynamic = 'force-dynamic';

const handler = toNextRouteHandler(handleNewsApiRequest, async ({ params }) => ({ id: (await params).id }));

export const GET = handler;
export const PUT = handler;
export const PATCH = handler;
export const DELETE = handler;
export const OPTIONS = handler;
