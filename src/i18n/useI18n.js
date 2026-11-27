// src/i18n/useI18n.js
// `const {t, tm} = useI18n();` - t(key, vars?) lấy chuỗi, tm(key) lấy danh sách.
// Không còn state theo ngôn ngữ nên không cần Provider; giữ dạng hook để component không phải đổi.
import {translate, translateList} from './translate.js';

const value = {
    t: translate,
    tm: translateList
};

export const useI18n = () => value;
