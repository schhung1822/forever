// scripts/zalo-bot.mjs - kiểm tra cấu hình Zalo Bot, lấy chat_id và gửi tin thử.
//
//   npm run zalo:check
//
// Đọc ZALO_BOT_TOKEN / ZALO_BOT_CHAT_ID từ .env.local (rồi tới .env) ở thư mục gốc dự án.
//   - Chưa có ZALO_BOT_CHAT_ID: chờ bạn nhắn một tin cho bot rồi in ra chat_id để chép vào .env.local.
//   - Đã có ZALO_BOT_CHAT_ID: gửi một tin thử tới (các) chat_id đó.
import { existsSync } from 'node:fs';
import { callZaloBot, readZaloConfig, sendZaloMessage } from '../server/notify/zalo.js';

for (const file of ['.env.local', '.env']) {
    if (existsSync(file)) process.loadEnvFile(file);
}

const config = readZaloConfig();

if (!config.token) {
    console.error('Chưa có ZALO_BOT_TOKEN.\n' +
        '  1. Mở Zalo, tìm OA "Zalo Bot Manager", chọn "Tạo bot" (tên bot phải bắt đầu bằng "Bot").\n' +
        '  2. Zalo nhắn cho bạn Bot Token (dạng 12345689:abc-xyz).\n' +
        '  3. Ghi vào file .env.local:  ZALO_BOT_TOKEN=<token>   rồi chạy lại lệnh này.');
    process.exit(1);
}

const me = await callZaloBot(config, 'getMe');
if (!me.ok) {
    console.error(`Token không dùng được (${me.errorCode}: ${me.description}). Kiểm tra lại ZALO_BOT_TOKEN.`);
    process.exit(1);
}
console.log(`Token hợp lệ - bot: ${me.result?.account_name || me.result?.id || '(không rõ tên)'}`);

if (config.chatIds.length) {
    const time = new Intl.DateTimeFormat('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', timeStyle: 'short', dateStyle: 'short' }).format(new Date());
    const sent = await sendZaloMessage(`✅ Forever - bot Zalo đã kết nối với website.\nTin thử gửi lúc ${time}.`, config);
    console.log(`Đã gửi tin thử tới ${sent.sent}/${config.chatIds.length} chat_id.`);
    for (const failure of sent.failures) console.error(`  Lỗi ${failure.errorCode}: ${failure.description}`);
    process.exit(sent.ok ? 0 : 1);
}

console.log('\nChưa có ZALO_BOT_CHAT_ID. Hãy mở Zalo và NHẮN MỘT TIN BẤT KỲ cho bot của bạn.');
console.log('Đang chờ tin nhắn (tối đa khoảng 90 giây)...');

for (let attempt = 0; attempt < 3; attempt++) {
    const update = await callZaloBot(config, 'getUpdates', { timeout: '30' }, { timeoutMs: 40000 });
    if (update.ok) {
        const events = (Array.isArray(update.result) ? update.result : [update.result]).filter((event) => event?.message?.chat?.id);
        if (events.length) {
            for (const event of events) {
                console.log(`\nNhận được tin từ: ${event.message.from?.display_name || '(không rõ tên)'}`);
                console.log(`chat_id: ${event.message.chat.id}`);
            }
            console.log('\nGhi vào .env.local:  ZALO_BOT_CHAT_ID=<chat_id ở trên>   (nhiều người nhận thì cách nhau bằng dấu phẩy)');
            console.log('rồi chạy lại `npm run zalo:check` để gửi tin thử.');
            process.exit(0);
        }
    } else if (update.errorCode !== 408 && update.errorCode !== 'timeout') {
        // 408 = hết thời gian chờ mà chưa có tin nào -> chờ tiếp; lỗi khác thì dừng.
        console.error(`getUpdates lỗi ${update.errorCode}: ${update.description}`);
        console.error('Lưu ý: getUpdates không chạy được nếu bot đang đặt Webhook (phải xoá webhook trước).');
        process.exit(1);
    }
}

console.error('\nChưa thấy tin nhắn nào. Nhắn cho bot rồi chạy lại `npm run zalo:check`.');
process.exit(1);
