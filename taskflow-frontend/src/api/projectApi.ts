import type { Project } from "../types/project";

const BASE_URL = "http://localhost:8080/api";

export async function getProjects(): Promise<Project[]> { 

    const response = await fetch(`${BASE_URL}/projects`);

    if (!response.ok) { 
        throw new Error("Failed to fetch projects");
    }

    return await response.json();
}