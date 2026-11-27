// src/utils/submitConsultation.js - gửi form đặt thiệp về server của chính website (POST /api/lead).
//
// Server (server/lead/handler.js) kiểm tra dữ liệu rồi báo về Zalo của chủ website qua Zalo Bot.
// Token của bot chỉ nằm ở server (biến ZALO_BOT_TOKEN), không xuất hiện trong mã chạy ở trình duyệt.

/** @returns {Promise<Response>} `response.ok` = server đã chuyển được thông tin đi. */
export const submitOrder = (form) => fetch('/api/lead', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
        customer_name: form.customer_name,
        phone: form.phone,
        couple: form.couple,
        wedding_date: form.wedding_date,
        template: form.template,
        plan: form.plan,
        note: form.note,
        website: form.website || '', // ô bẫy bot spam (xem OrderForm.jsx)
        page: window.location.pathname
    })
});
