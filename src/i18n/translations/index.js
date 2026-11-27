// src/i18n/translations/index.js
// Website chỉ có tiếng Việt. Chữ vẫn gom trong từ điển thay vì viết rải rác trong JSX
// để dễ sửa nội dung một chỗ.
//
//   wedding.js - nội dung của Forever (thiệp cưới online). SỬA CHỮ Ở ĐÂY.
//   vi.js      - chữ của các section mẫu cũ (trang dịch vụ, đặt lịch...) giữ lại để tái sử dụng.
//
// Hai file được ghép sâu: key nào có trong wedding.js thì đè lên vi.js (mảng thay nguyên cả mảng).
import vi from './vi.js';
import wedding from './wedding.js';

const isPlainObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);

const deepMerge = (base, override) => {
    const result = {...base};
    for (const [key, value] of Object.entries(override)) {
        result[key] = isPlainObject(value) && isPlainObject(base[key]) ? deepMerge(base[key], value) : value;
    }
    return result;
};

export default deepMerge(vi, wedding);
