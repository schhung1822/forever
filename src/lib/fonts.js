// src/lib/fonts.js - font của website, nạp bằng next/font (tự host, không gọi sang Google khi khách xem trang).
//
// Trước đây font được khai báo bằng `@import url(fonts.googleapis.com...)` trong index.css, nhưng dòng
// @import ngoài đó bị trình đóng gói CSS của Next bỏ đi nên font không hề được tải. Ba font dưới đây
// đều có bộ chữ tiếng Việt; chúng xuất hiện trong CSS qua biến:
//   --font-body    chữ nội dung                      (mặc định cho mọi phần tử, xem index.css)
//   --font-display tiêu đề - class `font-display`    (tailwind.config.js)
//   --font-script  chữ viết tay - class `font-script`
import { Be_Vietnam_Pro, Dancing_Script, Quicksand } from 'next/font/google';

const body = Be_Vietnam_Pro({
    subsets: ['latin', 'vietnamese'],
    weight: ['300', '400', '500', '600', '700'],
    style: ['normal', 'italic'],
    variable: '--font-body',
    display: 'swap'
});

const display = Quicksand({
    subsets: ['latin', 'vietnamese'],
    variable: '--font-display',
    display: 'swap'
});

const script = Dancing_Script({
    subsets: ['latin', 'vietnamese'],
    variable: '--font-script',
    display: 'swap'
});

/** Gắn vào thẻ <html> của layout gốc để khai báo cả ba biến font. */
export const fontVariables = `${body.variable} ${display.variable} ${script.variable}`;
