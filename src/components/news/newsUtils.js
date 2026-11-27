// src/components/news/newsUtils.js - hàm dùng chung cho trang danh sách và chi tiết tin tức

// Ngày lưu dạng YYYY-MM-DD; thêm giờ để không bị lệch ngày theo múi giờ khi parse
export const toDate = (value) => new Date(`${value}T00:00:00`);

export const newsPath = (item) => `/news/${item.slug}-${item.id}`;

const dateFormatter = new Intl.DateTimeFormat('vi', {day: 'numeric', month: 'short', year: 'numeric'});

/** Định dạng ngày kiểu Việt Nam: "5 thg 6, 2026". */
export const formatNewsDate = (value) => dateFormatter.format(toDate(value));
