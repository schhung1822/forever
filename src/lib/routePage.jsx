// src/lib/routePage.jsx - ghép SEO + JSON-LD + nội dung cho một route tĩnh.
//
//   // src/app/(site)/(main)/about/page.jsx
//   const page = routePage(seoConfigs.about, () => <About />);
//   export const generateMetadata = page.generateMetadata;
//   export default page.Page;
//
// `render()` có thể là hàm async (để nạp dữ liệu bằng src/lib/content.js).
// `route` có thể là một hàm trả về cấu hình - dùng khi cấu hình cần đọc nội dung (vd danh sách mẫu thiệp
// cho JSON-LD), để nội dung được đọc lại ở mỗi lần render thay vì chỉ một lần lúc nạp file.
import {buildMetadata, buildSchemas} from './seo.js';
import JsonLd from './JsonLd.jsx';

export const routePage = (route, render) => {
    const resolve = () => (typeof route === 'function' ? route() : route);

    return {
        generateMetadata: async () => buildMetadata(resolve()),

        Page: async () => (
            <>
                <JsonLd schemas={buildSchemas(resolve())} />
                {await render()}
            </>
        )
    };
};
