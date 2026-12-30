import type { Project, CreateProjectInput, UpdateProjectInput } from "../types/project";
import apiClient from "./apiClient";

export async function getProjects(): Promise<Project[]> { 

    const response = await apiClient.get<Project[]>("/projects");

    return response.data;
}

export async function createProject(
    input: CreateProjectInput
): Promise<Project> { 
    const response = await apiClient.post<Project>(
        "/projects",
        input
    );

    return response.data;
}

export async function deleteProject(id: number): Promise<void> {

    await apiClient.delete(`/project/${id}`);
}

export async function updateProject(
    id: number,
    input: UpdateProjectInput
): Promise<Project> { 

    const response = await apiClient.put<Project>(
        `/projects/${id}`,
        input
    );

    return response.data;
}