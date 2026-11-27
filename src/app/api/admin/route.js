// /api/admin?action=<tên> - API của trang /admin. Logic nằm ở server/admin/handler.js.
import { handleAdminRequest } from '../../../../server/admin/handler.js';
import { toNextRouteHandler } from '../../../../server/next.js';

export const dynamic = 'force-dynamic';

const handler = toNextRouteHandler(handleAdminRequest);

export const GET = handler;
export const POST = handler;
