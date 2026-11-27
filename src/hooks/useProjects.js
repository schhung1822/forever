'use client';
// src/hooks/useProjects.js
//
// Trả về dự án sẵn sàng để hiển thị. Chữ của mỗi dự án nằm trong file
// src/content/projects/<id>.json (`content.vi`).
//
// Component nên dùng useProjects() / useProject(id) thay cho đọc dữ liệu thô.
import {useMemo} from 'react';
import {getProjectById} from '../data/projectsData';
import {useRawProjects} from '../components/ProjectsProvider.jsx';
import {translate} from '../i18n/translate.js';

/** Ghép một dự án với chữ hiển thị. */
const prepareProject = (project) => {
    if (!project) return project;

    const text = project.content?.vi || {};
    const labels = text.metrics || [];

    return {
        ...project,
        name: text.name || '',
        summary: text.summary || '',
        description: text.description || '',
        details: text.details || [],
        metrics: (Array.isArray(project.metrics) ? project.metrics : []).map((metric, index) => ({
            value: metric.value,
            label: labels[index] || ''
        })),
        cta: project.ctaUrl ? {url: project.ctaUrl, label: translate('projects.viewDetail')} : null
    };
};

/** Toàn bộ dự án, đã ghép chữ hiển thị. */
export const useProjects = () => {
    const projects = useRawProjects();
    return useMemo(() => projects.map(prepareProject), [projects]);
};

/** Một dự án theo id. Trả về undefined nếu không có. */
export const useProject = (projectId) => {
    const projects = useRawProjects();
    return useMemo(() => prepareProject(getProjectById(projects, projectId)), [projects, projectId]);
};
