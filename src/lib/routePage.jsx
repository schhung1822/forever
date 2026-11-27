// src/lib/routePage.jsx - ghép SEO + JSON-LD + nội dung cho một route tĩnh.
//
//   // src/app/(site)/(main)/about/page.jsx
//   const page = routePage(seoConfigs.about, () => <About />);
//   export const generateMetadata = page.generateMetadata;
//   export default page.Page;
//
// `render()` có thể là hàm async (để nạp dữ liệu bằng src/lib/content.js).
import {buildMetadata, buildSchemas} from './seo.js';
import JsonLd from './JsonLd.jsx';

export const routePage = (route, render) => ({
    generateMetadata: async () => buildMetadata(route),

    Page: async () => (
        <>
            <JsonLd schemas={buildSchemas(route)} />
            {await render()}
        </>
    )
});
