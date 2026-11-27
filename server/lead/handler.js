// server/lead/handler.js - nhận form đặt thiệp của website (POST /api/lead) rồi báo về Zalo của chủ website.
//
// Luồng: trình duyệt -> /api/lead (file này) -> Zalo Bot (server/notify/zalo.js) -> Zalo cá nhân.
// Tuỳ chọn: nếu khai báo LEAD_ENDPOINT + LEAD_TOKEN thì đồng thời lưu một bản vào bảng NocoDB.
// Không phụ thuộc framework: nhận {method, headers, body, env}, trả {status, headers?, body} (xem server/next.js).
import { readZaloConfig, sendZaloMessage } from '../notify/zalo.js';

/** Giá trị ghi vào cột `business_field` của bảng NocoDB để lọc riêng lead của website thiệp cưới. */
const LEAD_SOURCE = 'Thiệp cưới online - Forever';

const reply = (status, body, headers) => ({ status, body, headers });
const fail = (status, code, message) => reply(status, { error: { code, message } });

/* ---------------------------------------------------------------- làm sạch dữ liệu */
// eslint-disable-next-line no-control-regex
const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

/** Cắt còn tối đa `max` ký tự, không để lại nửa emoji (cặp surrogate bị cắt đôi) ở cuối. */
const cut = (value, max) => value.slice(0, max).replace(/[\uD800-\uDBFF]$/, '');

const oneLine = (value, max) =>
    typeof value === 'string' ? cut(value.replace(CONTROL_CHARS, '').replace(/\s+/g, ' ').trim(), max) : '';

const multiLine = (value, max) =>
    typeof value === 'string'
        ? cut(value.replace(/\r\n?/g, '\n').replace(CONTROL_CHARS, '').replace(/[^\S\n]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim(), max)
        : '';

/** "2026-12-20" -> "20/12/2026"; giá trị khác định dạng thì bỏ. */
const formatDate = (value) => {
    const match = typeof value === 'string' ? value.match(/^(\d{4})-(\d{2})-(\d{2})$/) : null;
    return match ? `${match[3]}/${match[2]}/${match[1]}` : '';
};

const readLead = (body) => {
    const page = oneLine(body.page, 200);
    return {
        customer_name: oneLine(body.customer_name, 80),
        phone: oneLine(body.phone, 24),
        couple: oneLine(body.couple, 120),
        wedding_date: formatDate(body.wedding_date),
        template: oneLine(body.template, 120),
        plan: oneLine(body.plan, 80),
        note: multiLine(body.note, 1000),
        page: page.startsWith('/') ? page : ''
    };
};

/* ---------------------------------------------------------------- chống gửi dồn dập
 * Đếm trong bộ nhớ của tiến trình. Trên Vercel mỗi instance đếm riêng nên đây chỉ là lớp chặn cơ bản,
 * đủ để một người / một con bot không xả form làm cạn hạn mức tin nhắn hàng tháng của Zalo Bot.
 */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_IP = 5;
const MAX_TOTAL = 40;
const hits = new Map(); // ip -> [mốc thời gian các lần gửi]

const clientIp = (headers) => String(headers['x-forwarded-for'] || headers['x-real-ip'] || 'unknown').split(',')[0].trim();

const allowRequest = (ip, now = Date.now()) => {
    let total = 0;
    for (const [key, times] of hits) {
        const recent = times.filter((time) => now - time < WINDOW_MS);
        if (recent.length) hits.set(key, recent); else hits.delete(key);
        total += recent.length;
    }
    const mine = hits.get(ip) || [];
    if (mine.length >= MAX_PER_IP || total >= MAX_TOTAL) return false;
    hits.set(ip, [...mine, now]);
    return true;
};

/** Trình duyệt gửi kèm Origin: chỉ nhận form gửi từ chính website này. */
const isSameOrigin = (headers) => {
    if (!headers.origin) return true;
    try {
        const originHost = new URL(headers.origin).host;
        return [headers['x-forwarded-host'], headers.host].filter(Boolean).includes(originHost);
    } catch {
        return false;
    }
};

/* ---------------------------------------------------------------- nội dung tin nhắn Zalo */
const formatTime = (date) =>
    new Intl.DateTimeFormat('vi-VN', {
        timeZone: 'Asia/Ho_Chi_Minh', hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', year: 'numeric'
    }).format(date);

export const buildLeadMessage = (lead, now = new Date()) => {
    const rows = [
        ['Tên', lead.customer_name],
        ['SĐT / Zalo', lead.phone],
        ['Cô dâu & chú rể', lead.couple],
        ['Ngày cưới', lead.wedding_date],
        ['Mẫu thiệp', lead.template],
        ['Gói', lead.plan],
        ['Lời nhắn', lead.note]
    ].filter(([, value]) => value);

    return [
        '🔔 Forever - có yêu cầu đặt thiệp mới',
        '',
        ...rows.map(([label, value]) => `${label}: ${value}`),
        '',
        `Gửi từ trang: ${lead.page || '(không rõ)'}`,
        `Lúc: ${formatTime(now)}`
    ].join('\n');
};

/* ---------------------------------------------------------------- lưu NocoDB (tuỳ chọn)
 * Trả về null nếu không cấu hình, true / false nếu có cấu hình.
 * Bảng giữ cấu trúc cột của mẫu web gốc: brand_name <- cô dâu chú rể, class <- gói, consultation_request <- phần còn lại.
 */
const saveToNocoDb = async (lead, env) => {
    const endpoint = (env.LEAD_ENDPOINT || '').trim();
    const token = (env.LEAD_TOKEN || '').trim();
    if (!endpoint || !token) return null;

    const lines = [
        lead.wedding_date ? `Ngày cưới: ${lead.wedding_date}` : '',
        lead.template ? `Mẫu thiệp: ${lead.template}` : '',
        lead.plan ? `Gói: ${lead.plan}` : '',
        lead.note ? `Ghi chú: ${lead.note}` : '',
        lead.page ? `Trang gửi: ${lead.page}` : ''
    ].filter(Boolean);

    try {
        const response = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'xc-token': token },
            body: JSON.stringify({
                customer_name: lead.customer_name,
                phone: lead.phone,
                email: '',
                business_field: LEAD_SOURCE,
                brand_name: lead.couple,
                class: lead.plan || 'Chưa chọn gói',
                consultation_request: lines.join('\n'),
                created_at: new Date().toISOString(),
                status: 'New'
            }),
            signal: AbortSignal.timeout(8000)
        });
        return response.ok;
    } catch {
        return false;
    }
};

/* ---------------------------------------------------------------- handler */
export const handleLeadRequest = async ({ method, headers = {}, body, env = process.env }) => {
    if (method !== 'POST') return reply(405, { error: { code: 'method_not_allowed', message: 'Chỉ nhận POST.' } }, { Allow: 'POST' });
    if (!isSameOrigin(headers)) return fail(403, 'forbidden_origin', 'Form phải được gửi từ chính website.');
    if (!body || typeof body !== 'object' || Array.isArray(body)) return fail(400, 'invalid_body', 'Thiếu dữ liệu form.');

    // Ô bẫy: người thật không thấy ô `website`, chỉ bot spam mới điền -> trả về thành công nhưng không gửi đi đâu.
    if (oneLine(body.website, 200)) return reply(200, { ok: true });

    const lead = readLead(body);
    if (!lead.customer_name) return fail(422, 'invalid_name', 'Vui lòng nhập tên.');
    // Cùng quy tắc với thuộc tính `pattern` của ô số điện thoại trong OrderForm.jsx
    if (!/^[0-9+ .()-]{8,20}$/.test(lead.phone)) return fail(422, 'invalid_phone', 'Số điện thoại chưa đúng.');

    const zalo = readZaloConfig(env);
    const hasStore = Boolean((env.LEAD_ENDPOINT || '').trim() && (env.LEAD_TOKEN || '').trim());
    if (!zalo.configured && !hasStore) {
        console.error('[lead] Chưa cấu hình nơi nhận form: khai báo ZALO_BOT_TOKEN và ZALO_BOT_CHAT_ID (xem .env.example).');
        return fail(503, 'not_configured', 'Website chưa cấu hình nơi nhận form.');
    }

    if (!allowRequest(clientIp(headers))) return fail(429, 'too_many_requests', 'Bạn gửi hơi nhiều, vui lòng thử lại sau ít phút.');

    const [notified, stored] = await Promise.all([
        zalo.configured ? sendZaloMessage(buildLeadMessage(lead), zalo) : null,
        saveToNocoDb(lead, env)
    ]);

    // Chỉ ghi lý do lỗi, không ghi thông tin khách vào log.
    if (notified && notified.failures.length) {
        console.error('[lead] Zalo Bot báo lỗi:', notified.failures.map((item) => `${item.errorCode} ${item.description}`).join(' | '));
    }
    if (stored === false) console.error('[lead] Không lưu được vào NocoDB (LEAD_ENDPOINT).');

    if (!notified?.ok && stored !== true) return fail(502, 'delivery_failed', 'Chưa chuyển được thông tin, vui lòng thử lại.');
    return reply(200, { ok: true });
};
