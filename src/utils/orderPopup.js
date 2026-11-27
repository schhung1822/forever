// src/utils/orderPopup.js
//
// Popup "Đặt thiệp" chỉ được render MỘT lần trong Header (nằm ngoài mọi section nên không bị
// overflow-hidden / stacking context của section làm lệch). Nơi khác muốn mở popup thì gọi
// openOrderPopup(), có thể kèm sẵn mẫu thiệp / gói khách đang xem:
//
//   openOrderPopup({ template: 'Hồng Mộng Mơ' })
//   openOrderPopup({ plan: 'Gói Trọn Vẹn' })
export const ORDER_POPUP_EVENT = 'forever:open-order-popup';

export const openOrderPopup = (detail = {}) => {
    if (typeof window === 'undefined') return;
    window.dispatchEvent(new CustomEvent(ORDER_POPUP_EVENT, { detail }));
};
