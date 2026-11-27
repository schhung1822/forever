// server/next.js - cầu nối giữa Route Handler của Next.js và các handler không phụ thuộc
// framework trong server/admin/* (nhận {method, query, headers, body, env}, trả {status, headers, body}).
const MAX_BODY_BYTES = 6 * 1024 * 1024;

const jsonResponse = (status, body, headers = {}) =>
    new Response(body === null || body === undefined ? null : JSON.stringify(body), {
        status,
        headers: {
            ...(body === null || body === undefined ? {} : {'Content-Type': 'application/json; charset=utf-8'}),
            'Cache-Control': 'no-store',
            ...headers
        }
    });

/**
 * @param {(input: object) => Promise<{status:number, headers?:object, body?:any}>} handle
 * @param {(context: {params: object}) => Promise<object>|object} [extra] - bổ sung trường vào input (vd id từ URL)
 */
export const toNextRouteHandler = (handle, extra) => async (request, context) => {
    const url = new URL(request.url);
    const query = Object.fromEntries(url.searchParams);
    const headers = Object.fromEntries(request.headers);

    let body;
    if (['POST', 'PUT', 'PATCH'].includes(request.method)) {
        const raw = await request.text();
        if (raw.length > MAX_BODY_BYTES) {
            return jsonResponse(413, {error: {code: 'payload_too_large', message: 'Body quá lớn.'}});
        }
        try {
            body = raw ? JSON.parse(raw) : undefined;
        } catch {
            return jsonResponse(400, {error: {code: 'invalid_json', message: 'Body không phải JSON hợp lệ.'}});
        }
    }

    const more = extra ? await extra(context) : {};
    const result = await handle({method: request.method, query, headers, body, env: process.env, ...more});
    return jsonResponse(result.status, result.body, result.headers);
};
