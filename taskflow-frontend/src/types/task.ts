export type TaskStatus = "PENDING" | "IN_PROGRESS" | "COMPLETED";

export type TaskPriority = "LOW" | "MEDIUM" | "HIGH";

export interface Task { 
    id: number;
    title: string;
    description: string | null;
    status: TaskStatus;
    priority: TaskPriority;
    dueDate: string | null;
    projectId: number;
    projectName: string;
    createdAt: string;
    updatedAt: string;
}

export interface CreateTaskInput { 
    title: string;
    description: string;
    priority: TaskPriority;
    projectId: number;
    dueDate: string | null;
}

export interface UpdateTaskInput extends CreateTaskInput { 
    status: TaskStatus;
}

export interface TaskFilters { 
    title?: string;
    status?: TaskStatus;
    priority?: TaskPriority;
    projectId?: number;
    sortBy?: string;
    direction: "asc" | "desc";
}