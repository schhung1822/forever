// src/data/projectsData.js
//
// Mỗi dự án là một file src/content/projects/<id>.json (thêm/sửa qua trang /admin),
// gồm phần cấu trúc (ảnh, link, ngày, công nghệ, danh mục) và chữ cho cả 3 ngôn ngữ
// trong `content.vi | en | cn`.
//
// File này chỉ chứa hàm thuần tuý trên danh sách dự án. Việc ĐỌC file nằm ở
// src/lib/content.js (server); component nhận danh sách qua <ProjectsProvider> và
// dùng useProjects() / useProject(id) để có bản đã dịch.

export const getProjectById = (projects, projectId) =>
    projects.find((project) => project.id === projectId);

export const getProjectCategories = (project) => {
    if (!project) {
        return [];
    }

    if (Array.isArray(project.category)) {
        return project.category.filter(Boolean);
    }

    return project.category ? [project.category] : [];
};

// Phong cách KHÔNG phải thiệp cưới (vd mẫu "Bé Yêu" - thiệp sinh nhật, thôi nôi). Tiêu đề trang, thẻ H1 và
// mô tả SEO của các mẫu này ghi "thiệp mời online" thay cho "thiệp cưới online" để không sai nội dung.
const NON_WEDDING_CATEGORIES = ['sinh nhật', 'thôi nôi', 'đầy tháng', 'tân gia', 'sự kiện'];

export const isWeddingTemplate = (project) =>
    !getProjectCategories(project).some((category) =>
        NON_WEDDING_CATEGORIES.includes(String(category).trim().toLowerCase())
    );

export const getProjectFilters = (projects) => {
    const categories = Array.from(
        new Set(projects.flatMap((project) => getProjectCategories(project)))
    );
    const technologies = Array.from(
        new Set(projects.flatMap((project) => project.technologies || []))
    );

    return { categories, technologies };
};
