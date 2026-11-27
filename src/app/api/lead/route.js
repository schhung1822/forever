// /api/lead - nhận form đặt thiệp của website rồi báo về Zalo. Logic nằm ở server/lead/handler.js.
import { handleLeadRequest } from '../../../../server/lead/handler.js';
import { toNextRouteHandler } from '../../../../server/next.js';

export const dynamic = 'force-dynamic';

export const POST = toNextRouteHandler(handleLeadRequest);
