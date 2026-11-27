// /api/news - GET danh sách, POST đăng bài (xem docs/news-api.md)
import { handleNewsApiRequest } from '../../../../server/admin/newsApi.js';
import { toNextRouteHandler } from '../../../../server/next.js';

export const dynamic = 'force-dynamic';

const handler = toNextRouteHandler((input) => handleNewsApiRequest({ ...input, id: null }));

export const GET = handler;
export const POST = handler;
export const PUT = handler;
export const PATCH = handler;
export const DELETE = handler;
export const OPTIONS = handler;
