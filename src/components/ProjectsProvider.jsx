'use client';
// src/components/ProjectsProvider.jsx
//
// Đưa danh sách dự án (đọc ở server bằng src/lib/content.js) xuống các component client.
// Trang nào có dùng useProjects() / useProject() thì bọc bằng <ProjectsProvider projects={...}>.
import {createContext, useContext} from 'react';

const ProjectsContext = createContext([]);

export const ProjectsProvider = ({projects, children}) => (
    <ProjectsContext.Provider value={projects}>{children}</ProjectsContext.Provider>
);

/** Danh sách dự án gốc (chưa dịch) - dùng cho bộ lọc, đếm... */
export const useRawProjects = () => useContext(ProjectsContext);
