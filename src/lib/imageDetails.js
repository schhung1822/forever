// src/lib/imageDetails.js - CHỈ DÙNG TRÊN SERVER
//
// Facebook chỉ hiện ảnh ngay lần chia sẻ đầu tiên khi biết trước kích thước ảnh, nên với
// ảnh nằm trong public/ ta đọc sẵn width/height/type từ header file rồi gắn vào og:image.
import fs from 'node:fs';
import path from 'node:path';

const publicDir = path.join(process.cwd(), 'public');

const IMAGE_TYPES = {
    '.webp': 'image/webp',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif'
};

/** Đọc kích thước ảnh từ header file (PNG, GIF, WebP, JPEG). Không nhận ra thì trả về null. */
const readImageSize = (buffer) => {
    if (buffer.length >= 24 && buffer.readUInt32BE(0) === 0x89504e47) {
        return {width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20)};
    }
    if (buffer.length >= 10 && buffer.toString('ascii', 0, 3) === 'GIF') {
        return {width: buffer.readUInt16LE(6), height: buffer.readUInt16LE(8)};
    }
    if (buffer.length >= 30 && buffer.toString('ascii', 0, 4) === 'RIFF' && buffer.toString('ascii', 8, 12) === 'WEBP') {
        const chunk = buffer.toString('ascii', 12, 16);
        if (chunk === 'VP8X') return {width: buffer.readUIntLE(24, 3) + 1, height: buffer.readUIntLE(27, 3) + 1};
        if (chunk === 'VP8 ') return {width: buffer.readUInt16LE(26) & 0x3fff, height: buffer.readUInt16LE(28) & 0x3fff};
        if (chunk === 'VP8L') {
            const bits = buffer.readUInt32LE(21);
            return {width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1};
        }
    }
    if (buffer[0] === 0xff && buffer[1] === 0xd8) {
        let offset = 2;
        while (offset + 9 < buffer.length) {
            if (buffer[offset] !== 0xff) {
                offset += 1;
                continue;
            }
            const marker = buffer[offset + 1];
            // SOF0-SOF15 (trừ DHT, JPG, DAC) chứa kích thước ảnh
            if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
                return {height: buffer.readUInt16BE(offset + 5), width: buffer.readUInt16BE(offset + 7)};
            }
            offset += 2 + buffer.readUInt16BE(offset + 2);
        }
    }
    return null;
};

/** Bổ sung type / width / height cho ảnh `{url, alt}`; ảnh ngoài hoặc không đọc được thì giữ nguyên. */
export const withImageDetails = (image) => {
    if (!image) return image;
    const pathname = image.url.split(/[?#]/)[0];
    const type = IMAGE_TYPES[path.extname(pathname).toLowerCase()];
    if (!pathname.startsWith('/')) return type ? {...image, type} : image;

    const filePath = path.join(publicDir, decodeURIComponent(pathname));
    if (!fs.existsSync(filePath)) {
        console.warn(`⚠️  Không tìm thấy ảnh bìa ${pathname} trong public/`);
        return image;
    }
    const size = readImageSize(fs.readFileSync(filePath));
    return {...image, ...(type ? {type} : {}), ...(size || {})};
};
