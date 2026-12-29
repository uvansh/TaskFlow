import type { Project, CreateProjectInput, UpdateProjectInput } from "../types/project";

const BASE_URL = "http://localhost:8080/api";

export async function getProjects(): Promise<Project[]> { 

    const response = await fetch(`${BASE_URL}/projects`);

    if (!response.ok) { 
        throw new Error("Failed to fetch projects");
    }

    return await response.json();
}

export async function createProject(
    input: CreateProjectInput
): Promise<Project> { 
    const response = await fetch(`${BASE_URL}/projects`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(input)
    });

    if (!response.ok) { 
        const error = await response.json().catch(() => null);

        throw new Error(
            error?.message || "Failed to create project"
        );
    }
    return await response.json();
}

export async function deleteProject(id: number): Promise<void> {

    const response = await fetch(`${BASE_URL}/projects/${id}`, {
        method: "DELETE"
    });

    if (!response.ok) {
        const error = await response.json().catch(() => null);

        throw new Error(
            error?.message || "Failed to delete project"
        );
    }
}

export async function updateProject(
    id: number,
    input: UpdateProjectInput
): Promise<Project> { 
    const response = await fetch(`${BASE_URL}/projects/${id}`,
        {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(input)
        }
    );

    if (!response.ok) { 
        const error = await response.json().catch(() => null);

        throw new Error(
            error?.message || "Failed to update project"
        );
    }

    return await response.json();
}