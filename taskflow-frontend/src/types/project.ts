export interface Project {
    id: number;
    name: string;
    description: string|null;
    createdAt: string;
    updatedAt: string;
}

export interface CreateProjectInput { 
    name: string;
    description: string;
}

export interface UpdateProjectInput { 
    name: string;
    description: string;
}