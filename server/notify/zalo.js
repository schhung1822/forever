// server/notify/zalo.js - gửi tin nhắn qua Zalo Bot (tài liệu: https://bot.zapps.me/docs/).
//
// Bot nhắn vào cuộc trò chuyện giữa bot và một tài khoản Zalo (chat_id). Cấu hình bằng biến môi trường,
// CHỈ đọc ở server - không bao giờ đặt tên biến bắt đầu bằng NEXT_PUBLIC_:
//   ZALO_BOT_TOKEN    token của bot (dạng 12345689:abc-xyz), Zalo gửi cho bạn khi tạo bot
//   ZALO_BOT_CHAT_ID  chat_id người nhận thông báo; nhiều người thì cách nhau bằng dấu phẩy
// Lấy chat_id và gửi tin thử: `npm run zalo:check` (scripts/zalo-bot.mjs).
//
// Muốn báo thêm sự kiện khác của website về Zalo: gọi `sendZaloMessage('nội dung')` từ mã chạy ở server.

const DEFAULT_API_BASE = 'https://bot-api.zaloplatforms.com';
const TIMEOUT_MS = 8000;

/** sendMessage nhận `text` dài 1 - 2000 ký tự. */
export const ZALO_TEXT_LIMIT = 2000;

export const readZaloConfig = (env = process.env) => {
    const token = (env.ZALO_BOT_TOKEN || '').trim();
    const chatIds = (env.ZALO_BOT_CHAT_ID || '').split(',').map((id) => id.trim()).filter(Boolean);
    // ZALO_BOT_API_BASE: chỉ dùng khi kiểm thử với máy chủ giả lập, bình thường để trống.
    const apiBase = (env.ZALO_BOT_API_BASE || DEFAULT_API_BASE).trim().replace(/\/+$/, '');
    return { token, chatIds, apiBase, configured: Boolean(token && chatIds.length) };
};

/** Cắt nội dung cho vừa giới hạn của Zalo, không cắt đôi một ký tự (emoji chiếm 2 đơn vị UTF-16). */
const clip = (text) => {
    const value = String(text ?? '').trim();
    if (value.length <= ZALO_TEXT_LIMIT) return value;
    let cut = value.slice(0, ZALO_TEXT_LIMIT - 1);
    const last = cut.charCodeAt(cut.length - 1);
    if (last >= 0xd800 && last <= 0xdbff) cut = cut.slice(0, -1);
    return `${cut}…`;
};

/**
 * Gọi một hàm của Zalo Bot API. Không ném lỗi: luôn trả về {ok, result} hoặc {ok: false, errorCode, description}.
 * (Token nằm trong URL nên tuyệt đối không ghi URL ra log.)
 */
export const callZaloBot = async (config, method, params = {}, { timeoutMs = TIMEOUT_MS } = {}) => {
    try {
        const response = await fetch(`${config.apiBase || DEFAULT_API_BASE}/bot${config.token}/${method}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(params),
            signal: AbortSignal.timeout(timeoutMs)
        });
        const data = await response.json().catch(() => null);
        if (data?.ok) return { ok: true, result: data.result };
        return {
            ok: false,
            errorCode: data?.error_code ?? response.status,
            description: data?.description || `HTTP ${response.status}`
        };
    } catch (error) {
        const timedOut = error?.name === 'TimeoutError' || error?.name === 'AbortError';
        return { ok: false, errorCode: timedOut ? 'timeout' : 'network', description: timedOut ? 'Zalo không phản hồi kịp' : 'Không kết nối được tới Zalo' };
    }
};

/**
 * Gửi một tin nhắn chữ tới mọi chat_id đã khai báo.
 * @returns {Promise<{ok: boolean, sent: number, failures: Array<{errorCode: any, description: string}>}>}
 *          ok = có ít nhất một người nhận được.
 */
export const sendZaloMessage = async (text, config = readZaloConfig()) => {
    if (!config.configured) {
        return { ok: false, sent: 0, failures: [{ errorCode: 'not_configured', description: 'Chưa khai báo ZALO_BOT_TOKEN / ZALO_BOT_CHAT_ID' }] };
    }
    const body = clip(text);
    const results = await Promise.all(
        config.chatIds.map((chatId) => callZaloBot(config, 'sendMessage', { chat_id: chatId, text: body }))
    );
    const failures = results.filter((result) => !result.ok).map(({ errorCode, description }) => ({ errorCode, description }));
    const sent = results.length - failures.length;
    return { ok: sent > 0, sent, failures };
};
